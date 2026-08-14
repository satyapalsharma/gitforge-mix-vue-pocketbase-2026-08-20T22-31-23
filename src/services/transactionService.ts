import { pb } from "@/lib/pocketbase";
import type { Transaction, TransactionCreate } from "@/types";
import { logger } from "@/lib/logger";
import { BadRequestError, UnauthorizedError } from "@/lib/errors";

/**
 * Retrieves all transactions belonging to a specific user, sorted by date descending.
 *
 * @param userId - The unique identifier of the user whose transactions to fetch.
 * @returns A promise that resolves to an array of transactions.
 * @throws {BadRequestError} If the request fails.
 */
export async function getUserTransactions(userId: string): Promise<Transaction[]> {
  try {
    const records = await pb.collection("transactions").getFullList({
      filter: `userId="${userId}"`,
      sort: "-date",
    });

    const transactions: Transaction[] = records.map((r) => ({
      id: r.id,
      userId: r.userId,
      type: r.type,
      amount: r.amount,
      categoryId: r.categoryId,
      description: r.description,
      date: r.date,
      created: r.created,
      updated: r.updated,
    }));

    logger.info("Fetched user transactions", { userId, count: transactions.length });
    return transactions;
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Failed to fetch transactions";
    logger.error("Failed to fetch user transactions", { userId, error: message });
    throw new BadRequestError(`Unable to load transactions: ${message}`);
  }
}

/**
 * Creates a new transaction for the currently authenticated user.
 *
 * @param data - The transaction creation payload.
 * @returns A promise that resolves to the newly created transaction.
 * @throws {UnauthorizedError} If no user is currently logged in.
 * @throws {BadRequestError} If the creation request fails.
 */
export async function createTransaction(
  data: TransactionCreate
): Promise<Transaction> {
  const currentUserId = pb.authStore.model?.id;

  if (!currentUserId) {
    const message = "You must be logged in to create a transaction";
    logger.error("Unauthorized transaction creation attempt");
    throw new UnauthorizedError(message);
  }

  try {
    const record = await pb.collection("transactions").create({
      ...data,
      userId: currentUserId,
    });

    const transaction: Transaction = {
      id: record.id,
      userId: record.userId,
      type: record.type,
      amount: record.amount,
      categoryId: record.categoryId,
      description: record.description,
      date: record.date,
      created: record.created,
      updated: record.updated,
    };

    logger.info("Transaction created", { id: transaction.id });
    return transaction;
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Failed to create transaction";
    logger.error("Failed to create transaction", { error: message });
    throw new BadRequestError(`Unable to create transaction: ${message}`);
  }
}
