import type { AuthUser } from "@/models/auth";

export const mockUsers: AuthUser[] = [
  {
    id: 1,
    full_name: "Admin User",
    email: "admin@riskcortex.com",
    password: "admin123",
    role: "ADMIN",
  },
  {
    id: 2,
    full_name: "Project Manager",
    email: "pm@riskcortex.com",
    password: "pm123",
    role: "PROJECT_MANAGER",
  },
  {
    id: 3,
    full_name: "Risk Analyst",
    email: "risk@riskcortex.com",
    password: "risk123",
    role: "RISK_ANALYST",
  },
  {
    id: 4,
    full_name: "Senior Developer",
    email: "senior@riskcortex.com",
    password: "senior123",
    role: "SENIOR_DEVELOPER",
  },
  {
    id: 5,
    full_name: "Junior Developer",
    email: "junior@riskcortex.com",
    password: "junior123",
    role: "JUNIOR_DEVELOPER",
  },
];