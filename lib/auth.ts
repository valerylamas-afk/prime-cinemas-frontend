export type AuthRole = "ADMIN" | "CLIENT";

export type AuthUser = {
  userId: number;
  id?: number;
  name?: string;
  fullName?: string;
  email: string;
  role: AuthRole;
  token: string;
};

const AUTH_USER_KEY = "prime_cinemas_auth_user";
const AUTH_TOKEN_KEY = "prime_cinemas_auth_token";

function normalizeRole(role: string | undefined | null): AuthRole {
  if (!role) {
    return "CLIENT";
  }

  const cleanedRole = role.replace("ROLE_", "").toUpperCase();

  return cleanedRole === "ADMIN" ? "ADMIN" : "CLIENT";
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split(".")[1];

    if (!payload) {
      return null;
    }

    const normalizedPayload = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decodedPayload = atob(normalizedPayload);

    return JSON.parse(decodedPayload) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function saveAuthUser(user: AuthUser): void {
  if (typeof window === "undefined") {
    return;
  }

  const normalizedUser: AuthUser = {
    ...user,
    userId: user.userId ?? user.id ?? 1,
    role: normalizeRole(user.role),
  };

  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(normalizedUser));
  localStorage.setItem(AUTH_TOKEN_KEY, normalizedUser.token);
}

export function saveAuth(user: AuthUser): void {
  saveAuthUser(user);
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawUser = localStorage.getItem(AUTH_USER_KEY);

  if (rawUser) {
    try {
      const parsedUser = JSON.parse(rawUser) as AuthUser;

      return {
        ...parsedUser,
        userId: parsedUser.userId ?? parsedUser.id ?? 1,
        role: normalizeRole(parsedUser.role),
      };
    } catch {
      localStorage.removeItem(AUTH_USER_KEY);
    }
  }

  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (!token) {
    return null;
  }

  const payload = decodeJwtPayload(token);

  if (!payload) {
    return null;
  }

  const email = String(payload.email ?? payload.sub ?? payload.username ?? "");
  const role = String(payload.role ?? payload.authority ?? payload.roles ?? "CLIENT");
  const name = String(payload.name ?? payload.fullName ?? "");
  const userId = Number(payload.userId ?? payload.id ?? 1);

  if (!email) {
    return null;
  }

  return {
    userId,
    email,
    name,
    role: normalizeRole(role),
    token,
  };
}

export function getStoredAuth(): AuthUser | null {
  return getAuthUser();
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const user = getAuthUser();

  if (user?.token) {
    return user.token;
  }

  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

export function isAdmin(): boolean {
  const user = getAuthUser();

  return user?.role === "ADMIN";
}

export function logout(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(AUTH_USER_KEY);
  localStorage.removeItem(AUTH_TOKEN_KEY);
}