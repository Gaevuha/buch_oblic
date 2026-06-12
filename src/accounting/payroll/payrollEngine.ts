import type { JournalEngine } from "../../core/journal/journalEngine";

export class PayrollEngine {
  constructor(private journal: JournalEngine) {}

  // 🔹 НАРАХУВАННЯ ЗП
  accrue(employee: string, amount: number, objectId: string) {
    // TODO: використати employee для аналітики
    const esv = amount * 0.22;

    this.journal.post({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      debit: objectId === "ADM" ? "92" : "231",
      credit: "661",
      amount,
      objectId,
      description: "Нарахування ЗП",
    });

    this.journal.post({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      debit: objectId === "ADM" ? "92" : "231",
      credit: "651",
      amount: esv,
      objectId,
      description: "ЄСВ 22%",
    });
  }
}
