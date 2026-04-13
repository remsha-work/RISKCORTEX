import { mockUsers } from "@/data/mockUsers";
import type { AuthUser, Role, SessionUser } from "@/models/auth";

const SESSION_KEY = "rc_session_user";

export const authService = {
  login(email: string, password: string): SessionUser {
    const user = mockUsers.find(
      (u) =>
        u.email.toLowerCase().trim() === email.toLowerCase().trim() &&
        u.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const sessionUser: SessionUser = {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  register(
    full_name: string,
    email: string,
    password: string,
    role: Role
  ): AuthUser {
    const existing = mockUsers.find(
      (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
    );

    if (existing) {
      throw new Error("User already exists");
    }

    const newUser: AuthUser = {
      id: mockUsers.length + 1,
      full_name,
      email,
      password,
      role,
    };

    mockUsers.push(newUser);
    return newUser;
  },

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser(): SessionUser | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  },

  hasRole(allowedRoles: Role[]): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;
    return allowedRoles.includes(user.role);
  },
};