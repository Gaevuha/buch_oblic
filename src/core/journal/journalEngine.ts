import type { JournalEntry } from "./types";
import { validateEntry } from "./validator";

export class JournalEngine {
  private journal: JournalEntry[] = [];

  // 🔥 POST (проводка)
  post(entry: JournalEntry) {
    validateEntry(entry);
    this.journal.push(entry);
  }

  // 🔥 ВСІ ПРОВОДКИ
  getAll(): JournalEntry[] {
    return this.journal;
  }

  // 🔥 ПО ОБ'ЄКТУ
  getByObject(objectId: string): JournalEntry[] {
    return this.journal.filter((e) => e.objectId === objectId);
  }

  // 🔥 ПО РАХУНКУ
  getByAccount(account: string): JournalEntry[] {
    return this.journal.filter(
      (e) => e.debit === account || e.credit === account
    );
  }
}
