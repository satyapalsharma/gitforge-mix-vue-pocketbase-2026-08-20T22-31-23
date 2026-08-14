import { pb } from "../lib/pocketbase";
import type { User } from "../types/user";

/** Type alias representing the authentication model used throughout the app. */
export type AuthModel = User;

/**
 * Extracts a human-readable error message from a PocketBase error object.
 *
 * @param error - The raw error thrown by a PocketBase call.
 * @returns A user-friendly error message string.
 */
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

/**
 * Authentication service providing sign-up, login, logout, and current-user retrieval.
 *
 * @remarks All methods interact with the PocketBase `users` collection.
 */
export const authService = {
  /**
   * Registers a new user account.
   *
   * @param email - The email address for the new account.
   * @param password - The password for the new account.
   * @returns The created user record.
   * @throws {Error} If the email already exists or registration fails.
   */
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

  /**
   * Authenticates an existing user.
   *
   * @param email - The user's email address.
   * @param password - The user's password.
   * @returns The authenticated user record.
   * @throws {Error} If credentials are invalid or login fails.
   */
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

  /**
   * Logs out the currently authenticated user by clearing the auth store.
   */
  logout(): void {
    pb.authStore.clear();
  },

  /**
   * Returns the currently authenticated user, if any.
   *
   * @returns The current user model or `null` if not authenticated.
   */
  getCurrentUser(): AuthModel | null {
    return pb.authStore.model as AuthModel | null;
  },
};
