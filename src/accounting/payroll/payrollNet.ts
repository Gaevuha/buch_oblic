import { JournalEngine } from "../../core/journal/journalEngine";

export class PayrollNet {
  constructor(private journal: JournalEngine) {}

  payNet(employee: string, gross: number, advance: number, objectId: string) {
    // TODO: використати employee для аналітики
    const pdfo = gross * 0.18;
    const vz = gross * 0.015;
    const net = gross - pdfo - vz - advance;

    this.journal.post({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      debit: "661",
      credit: "311",
      amount: net,
      objectId,
      description: "Залишок ЗП",
    });
  }
}
