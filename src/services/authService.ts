import { pb } from "../lib/pocketbase";
import type { User } from "../types/user";

export type AuthModel = User;

function getPocketBaseErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) {
      return response.data.message;
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred";
}

export const authService = {
  async signUp(email: string, password: string): Promise<AuthModel> {
    try {
      const record = await pb.collection("users").create({ email, password });
      return record as AuthModel;
    } catch (error) {
      const message = getPocketBaseErrorMessage(error);
      if (
        message.toLowerCase().includes("already exists") ||
        message.toLowerCase().includes("already taken")
      ) {
        throw new Error("Email already exists");
      }
      throw new Error(message || "Failed to sign up");
    }
  },

  async login(email: string, password: string): Promise<AuthModel> {
    try {
      const authData = await pb.collection("users").authWithPassword(email, password);
      return authData.record as AuthModel;
    } catch (error) {
      const message = getPocketBaseErrorMessage(error);
      if (
        message.toLowerCase().includes("invalid") ||
        message.toLowerCase().includes("credentials")
      ) {
        throw new Error("Invalid email or password");
      }
      throw new Error(message || "Failed to log in");
    }
  },

  logout(): void {
    pb.authStore.clear();
  },

  getCurrentUser(): AuthModel | null {
    return pb.authStore.model as AuthModel | null;
  },
};
