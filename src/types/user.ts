/**
 * Represents a registered user in the PocketBase backend.
 */
export interface User {
  /** Unique identifier for the user. */
  id: string;
  /** The user's email address (used for authentication). */
  email: string;
  /** Optional display name for the user. */
  name?: string;
  /** ISO-8601 timestamp of when the record was created. */
  created: string;
  /** ISO-8601 timestamp of when the record was last updated. */
  updated: string;
}

/**
 * Response payload returned after a successful authentication call.
 */
export interface AuthResponse {
  /** JWT or session token issued by PocketBase. */
  token: string;
  /** The authenticated user record. */
  user: User;
}

/**
 * Credentials required to log in an existing user.
 */
export interface LoginCredentials {
  /** The user's registered email address. */
  email: string;
  /** The user's password. */
  password: string;
}

/**
 * Credentials required to register a new user account.
 */
export interface RegisterCredentials {
  /** The email address for the new account. */
  email: string;
  /** The password for the new account. */
  password: string;
  /** Optional display name for the new account. */
  name?: string;
}
