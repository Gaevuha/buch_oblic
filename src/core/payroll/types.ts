export type Employee = {
  id: string;
  name: string;
  salary: number; // оклад
  objectId: string;
};

export type PayrollResult = {
  employeeId: string;
  objectId: string;

  gross: number;
  advance: number;

  pdfo: number;
  vz: number;
  esv: number;

  netToPay: number;
};
