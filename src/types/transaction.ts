/**
 * The type of a transaction, indicating the direction of funds.
 *
 * - `income` — money received.
 * - `expense` — money spent.
 */
export type TransactionType = "income" | "expense";

/**
 * Represents a single financial transaction record.
 */
export interface Transaction {
  /** Unique identifier for the transaction. */
  id: string;
  /** Whether the transaction is income or expense. */
  type: TransactionType;
  /** The monetary amount of the transaction. */
  amount: number;
  /** The category this transaction belongs to. */
  category: string;
  /** Optional free-text note attached to the transaction. */
  note?: string;
  /** The ID of the user who owns this transaction. */
  userId: string;
  /** ISO-8601 timestamp of when the record was created. */
  created: string;
  /** ISO-8601 timestamp of when the record was last updated. */
  updated: string;
}

/**
 * Input shape for creating a new transaction.
 *
 * Omits system-managed fields (`id`, `created`, `updated`, `userId`).
 */
export type TransactionInput = Omit<Transaction, "id" | "created" | "updated" | "userId">;

// Backward-compatible aliases used across the app

/** Alias for {@link TransactionInput}. Kept for backward compatibility. */
export type TransactionCreate = TransactionInput;

/**
 * Input shape for updating an existing transaction.
 *
 * All fields are optional, allowing partial updates.
 */
export interface TransactionUpdate extends Partial<TransactionInput> {}
