import type { PayrollResult } from "./types";

export function buildPayrollPostings(r: PayrollResult) {
  return [
    // 🧾 НАРАХУВАННЯ ЗП
    {
      debit: "231",
      credit: "661",
      amount: r.gross,
      objectId: r.objectId,
      description: "Accrued salary",
    },

    // 🧾 ЄСВ
    {
      debit: "231",
      credit: "651",
      amount: r.esv,
      objectId: r.objectId,
      description: "ESV 22%",
    },

    // 🧾 ПДФО
    {
      debit: "661",
      credit: "641",
      amount: r.pdfo,
      objectId: r.objectId,
      description: "Income tax 18%",
    },

    // 🧾 ВЗ
    {
      debit: "661",
      credit: "642",
      amount: r.vz,
      objectId: r.objectId,
      description: "Military tax 1.5%",
    },

    // 💸 АВАНС
    {
      debit: "661",
      credit: "311",
      amount: r.advance,
      objectId: r.objectId,
      description: "Advance payment",
    },

    // 💸 ОСТАТОК
    {
      debit: "661",
      credit: "311",
      amount: r.netToPay,
      objectId: r.objectId,
      description: "Final salary payment",
    },
  ];
}
