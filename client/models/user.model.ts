export interface User {
  _id: string;
  name: string;
  city: string;
  email: string;
  mobile: string;
  amount: number;
  createdAt?: string;
  updatedAt?: string;
}

export type BalanceBumpDirection = "up" | "down" | null;
