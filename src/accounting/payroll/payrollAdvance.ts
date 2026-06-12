import type { JournalEngine } from "../../core/journal/journalEngine";

export class PayrollAdvance {
  constructor(private journal: JournalEngine) {}

  payAdvance(employee: string, gross: number, objectId: string) {
    // TODO: використати employee для аналітики
    const pdfo = gross * 0.18;
    const vz = gross * 0.05;
    const net = gross - pdfo - vz;

    this.journal.post({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      debit: "661",
      credit: "311",
      amount: net,
      objectId,
      description: "Аванс (нетто)",
    });
  }
}
