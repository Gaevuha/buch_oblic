import type { JournalEntry } from "./types";

export function validateEntry(e: JournalEntry) {
  if (!e.debit || !e.credit) {
    throw new Error("Debit/Credit required");
  }

  if (e.debit === e.credit) {
    throw new Error("Debit cannot equal Credit");
  }

  if (e.amount <= 0) {
    throw new Error("Amount must be > 0");
  }

  if (!e.objectId) {
    throw new Error("Object_ID is required (NO FREE POSTINGS)");
  }
}
