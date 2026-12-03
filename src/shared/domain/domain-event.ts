export abstract class DomainEvent {
  abstract readonly eventName: string;
  readonly ocurredAt: Date;

  protected constructor(readonly aggregateId: string) {
    this.ocurredAt = new Date();
  }
}
