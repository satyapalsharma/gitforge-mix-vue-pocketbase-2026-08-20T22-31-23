/**
 * Represents a budget cap assigned to a category over a specific time period.
 */
export interface Budget {
  /** Unique identifier for the budget. */
  id: string;
  /** The ID of the user who owns this budget. */
  userId: string;
  /** The category this budget applies to. */
  categoryId: string;
  /** The maximum allowed spending amount for the period. */
  amount: number;
  /** The time period the budget covers. */
  period: BudgetPeriod;
  /** ISO-8601 start date of the budget period. */
  startDate: string;
  /** ISO-8601 end date of the budget period. */
  endDate: string;
  /** ISO-8601 timestamp of when the record was created. */
  created: string;
  /** ISO-8601 timestamp of when the record was last updated. */
  updated: string;
}

/**
 * Supported budget period granularities.
 */
export type BudgetPeriod = "weekly" | "monthly" | "yearly";

/**
 * Payload for creating a new budget.
 */
export interface BudgetCreate {
  /** The category this budget applies to. */
  categoryId: string;
  /** The maximum allowed spending amount. */
  amount: number;
  /** The time period the budget covers. */
  period: BudgetPeriod;
  /** ISO-8601 start date of the budget period. */
  startDate: string;
  /** ISO-8601 end date of the budget period. */
  endDate: string;
}

/**
 * Payload for updating an existing budget.
 *
 * All fields are optional, allowing partial updates.
 */
export interface BudgetUpdate {
  /** Updated category ID. */
  categoryId?: string;
  /** Updated maximum spending amount. */
  amount?: number;
  /** Updated budget period. */
  period?: BudgetPeriod;
  /** Updated start date. */
  startDate?: string;
  /** Updated end date. */
  endDate?: string;
}
