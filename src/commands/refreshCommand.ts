export class RefreshCommand {
  constructor(private readonly refresh: () => Promise<void> | void) {}

  async run(): Promise<void> {
    await this.refresh();
  }
}
