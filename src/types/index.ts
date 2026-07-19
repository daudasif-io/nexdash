export type UserRole = "ADMIN" | "MEMBER";

export interface JwtPayload {
  userId: string;
  role: UserRole;
}

export interface AuthResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  accessToken: string;
  refreshToken: string;
}