import { post } from "@/core/journal";
import { buildPayrollPostings } from "./postings";
import type { PayrollResult } from "./types";

export function postPayroll(result: PayrollResult) {
  const entries = buildPayrollPostings(result);

  entries.forEach((e) =>
    post({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      debit: e.debit,
      credit: e.credit,
      amount: e.amount,
      objectId: e.objectId,
      description: e.description,
    })
  );
}
