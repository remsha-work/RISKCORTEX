export type Role =
  | "ADMIN"
  | "PROJECT_MANAGER"
  | "RISK_ANALYST"
  | "SENIOR_DEVELOPER"
  | "JUNIOR_DEVELOPER";

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  password: string;
  role: Role;
}

export interface SessionUser {
  id: number;
  full_name: string;
  email: string;
  role: Role;
}