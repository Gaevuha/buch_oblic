export type AccountCode = string;

export type Account = {
  code: AccountCode;
  name: string;
  type: "A" | "P" | "A/P";
};

export type ObjectID = string;
