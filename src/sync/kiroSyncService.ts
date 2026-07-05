import * as path from "path";
import { promises as fs } from "fs";
import type { Feature } from "../model/feature";
import type { SynchronizationCheck, SynchronizationOperation, SyncTargetMapping } from "../model/sync";
import { deriveSyncActionState } from "../model/sync";
import { compareSpecFiles } from "./artifactComparer";

export class KiroSyncService {
  private readonly checks = new Map<string, SynchronizationCheck>();
  private readonly running = new Map<string, SynchronizationOperation>();

  getCheck(featureId: string): SynchronizationCheck | undefined {
    return this.checks.get(featureId);
  }

  hydrate(feature: Feature): Feature {
    if (!feature.sync) return feature;
    const check = this.checks.get(feature.id);
    const operation = this.running.get(feature.id);
    feature.sync.check = check;
    feature.sync.operation = operation;
    feature.sync.actionState = deriveSyncActionState(check, Boolean(operation));
    return feature;
  }

  invalidate(featureId?: string): void {
    if (featureId) {
      this.checks.delete(featureId);
      return;
    }
    this.checks.clear();
  }

  async verify(feature: Feature): Promise<SynchronizationCheck> {
    const mappings = this.requireMappings(feature);
    const comparedSpecs = [];
    const differences: string[] = [];
    const failures: string[] = [];

    for (const mapping of mappings) {
      const comparison = await compareSpecFiles(mapping.sourceSpec, mapping.targetSpec);
      comparedSpecs.push({
        sourcePath: comparison.sourcePath,
        targetPath: comparison.targetPath,
        targetConvention: mapping.targetConvention,
        equal: comparison.equal
      });

      if (comparison.error) {
        const message = comparison.missing
          ? `${mapping.targetConvention} target spec missing: ${mapping.targetSpec}`
          : `${mapping.targetConvention} comparison failed: ${comparison.error}`;
        failures.push(message);
      } else if (!comparison.equal) {
        differences.push(`${mapping.targetConvention} spec differs: ${mapping.targetSpec}`);
      }
    }

    const state = failures.some((failure) => failure.includes("missing"))
      ? "missing-target"
      : failures.length > 0
        ? "failed"
        : differences.length > 0
          ? "out-of-sync"
          : "synchronized";

    const check: SynchronizationCheck = {
      artifactSetId: feature.id,
      checkedAt: Date.now(),
      state,
      comparedSpecs,
      differences,
      failures
    };
    this.checks.set(feature.id, check);
    return check;
  }

  async synchronize(feature: Feature): Promise<SynchronizationOperation> {
    const check = this.checks.get(feature.id);
    if (!check) {
      throw new Error("Run verification before synchronization.");
    }
    if (check.state === "synchronized") {
      throw new Error("Artifact set is already synchronized.");
    }
    if (this.running.has(feature.id)) {
      throw new Error("Synchronization already running for this artifact set.");
    }

    const mappings = this.requireMappings(feature);
    const operation: SynchronizationOperation = {
      operationId: `${feature.id}-${Date.now()}`,
      artifactSetId: feature.id,
      startedAt: Date.now(),
      targets: mappings.map((mapping) => mapping.targetConvention),
      state: "running",
      copiedArtifacts: [],
      errors: []
    };
    this.running.set(feature.id, operation);

    try {
      for (const mapping of mappings) {
        await copyMapping(mapping, operation);
      }
      operation.state = "succeeded";
      operation.completedAt = Date.now();
      await this.verify(feature);
      return operation;
    } catch (error) {
      operation.state = "failed";
      operation.completedAt = Date.now();
      operation.errors.push(error instanceof Error ? error.message : String(error));
      throw error;
    } finally {
      this.running.delete(feature.id);
    }
  }

  private requireMappings(feature: Feature): SyncTargetMapping[] {
    if (feature.format !== "kiro" || !feature.sync || feature.sync.targetMappings.length === 0) {
      throw new Error("A Kiro artifact set with target mappings is required.");
    }
    return feature.sync.targetMappings;
  }
}

async function copyMapping(mapping: SyncTargetMapping, operation: SynchronizationOperation): Promise<void> {
  await fs.mkdir(mapping.targetRoot, { recursive: true });
  for (const artifact of mapping.artifactMappings) {
    if (!path.resolve(artifact.sourcePath).startsWith(path.resolve(mapping.sourceRoot))) {
      throw new Error(`Refusing to copy source outside Kiro root: ${artifact.sourcePath}`);
    }
    await fs.mkdir(path.dirname(artifact.targetPath), { recursive: true });
    await fs.copyFile(artifact.sourcePath, artifact.targetPath);
    operation.copiedArtifacts.push(artifact);
  }
}
