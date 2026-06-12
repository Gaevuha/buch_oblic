import { calculatePayroll } from "./calculator";
import { postPayroll } from "./journalAdapter";
import type { Employee } from "./types";

export function runPayroll(employee: Employee) {
  const result = calculatePayroll(employee);
  postPayroll(result);

  return result;
}
