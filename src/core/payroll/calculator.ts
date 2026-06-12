import type { Employee, PayrollResult } from "./types";

export function calculatePayroll(employee: Employee): PayrollResult {
  const gross = employee.salary;

  const advance = gross * 0.5; // аванс 50%

  const pdfo = gross * 0.18;
  const vz = gross * 0.05;
  const esv = gross * 0.22;

  const netToPay = gross - pdfo - vz - advance;

  return {
    employeeId: employee.id,
    objectId: employee.objectId,

    gross,
    advance,

    pdfo,
    vz,
    esv,

    netToPay,
  };
}
