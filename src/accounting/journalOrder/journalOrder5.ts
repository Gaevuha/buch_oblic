import { JournalEngine } from "../../core/journal/journalEngine";

export class JournalOrder5 {
  constructor(private journal: JournalEngine) {}

  generate() {
    const accounts = ["661", "651", "641", "642", "685"];

    return this.journal
      .getAll()
      .filter((e) => accounts.includes(e.debit) || accounts.includes(e.credit));
  }
}
