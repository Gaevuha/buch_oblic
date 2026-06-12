import { getJournal } from "@/core/journal";

export function getAccountBalance(account: string) {
  return getJournal().reduce((sum, j) => {
    if (j.debit === account) return sum + j.amount;
    if (j.credit === account) return sum - j.amount;
    return sum;
  }, 0);
}
