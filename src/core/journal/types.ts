import type { ObjectID } from "@/accounting/types";

export type JournalEntry = {
  id: string;
  date: string;

  debit: string;
  credit: string;

  amount: number;

  objectId?: ObjectID;
  description?: string;
};
