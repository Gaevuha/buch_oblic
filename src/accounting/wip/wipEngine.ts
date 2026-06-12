import { JournalEngine } from "../../core/journal/journalEngine";

export class WipEngine {
  constructor(private journal: JournalEngine) {}

  getObjectWip(objectId: string) {
    return this.journal
      .getByObject(objectId)
      .filter((e) => e.debit === "231")
      .reduce((sum, e) => sum + e.amount, 0);
  }
}
