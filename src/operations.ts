export interface OperationDef {
  method: string;
  path: string;
  params?: Record<string, string>;
}

export type OperationMap = Record<string, OperationDef>;
