import { JournalEngine } from "../../core/journal/journalEngine";

export class VatEngine {
  constructor(private journal: JournalEngine) {}

  calculate() {
    const entries = this.journal.getAll();

    const input = entries
      .filter((e) => e.debit === "643")
      .reduce((s, e) => s + e.amount, 0);

    const output = entries
      .filter((e) => e.credit === "643")
      .reduce((s, e) => s + e.amount, 0);

    return {
      input,
      output,
      payable: output - input,
    };
  }
}
