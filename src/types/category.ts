/**
 * Represents a spending or income category used to classify transactions.
 */
export interface Category {
  /** Unique identifier for the category. */
  id: string;
  /** The ID of the user who owns this category. */
  userId: string;
  /** Human-readable name of the category (e.g. "Groceries"). */
  name: string;
  /** Hex color code used for visual identification. */
  color: string;
  /** Optional icon identifier (e.g. an emoji or icon font class). */
  icon?: string;
  /** ISO-8601 timestamp of when the record was created. */
  created: string;
  /** ISO-8601 timestamp of when the record was last updated. */
  updated: string;
}

/**
 * Payload for creating a new category.
 */
export interface CategoryCreate {
  /** Human-readable name of the category. */
  name: string;
  /** Hex color code used for visual identification. */
  color: string;
  /** Optional icon identifier. */
  icon?: string;
}

/**
 * Payload for updating an existing category.
 *
 * All fields are optional, allowing partial updates.
 */
export interface CategoryUpdate {
  /** Updated category name. */
  name?: string;
  /** Updated hex color code. */
  color?: string;
  /** Updated icon identifier. */
  icon?: string;
}
