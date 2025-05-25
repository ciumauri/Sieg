export type UserRole = "admin" | "social_worker" | "psychologist";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}
