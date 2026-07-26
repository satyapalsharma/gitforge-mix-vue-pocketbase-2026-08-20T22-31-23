import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { pb } from "@/lib/pocketbase";
import type { Transaction, TransactionCreate, TransactionUpdate } from "@/types";
import { logger } from "@/lib/logger";
import { NotFoundError } from "@/lib/errors";

export const useTransactionsStore = defineStore("transactions", () => {
  const transactions = ref<Transaction[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const totalIncome = computed(() =>
    transactions.value
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const totalExpenses = computed(() =>
    transactions.value
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const balance = computed(() => totalIncome.value - totalExpenses.value);

  async function fetchTransactions() {
    loading.value = true;
    error.value = null;
    try {
      const records = await pb.collection("transactions").getFullList({
        sort: "-date",
      });
      transactions.value = records.map((r) => ({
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
      logger.info("Transactions fetched", { count: transactions.value.length });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch transactions";
      logger.error("Failed to fetch transactions", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function createTransaction(data: TransactionCreate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("transactions").create({
        ...data,
        userId: pb.authStore.record?.id,
      });
      transactions.value.unshift({
        id: record.id,
        userId: record.userId,
        type: record.type,
        amount: record.amount,
        categoryId: record.categoryId,
        description: record.description,
        date: record.date,
        created: record.created,
        updated: record.updated,
      });
      logger.info("Transaction created", { id: record.id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to create transaction";
      logger.error("Failed to create transaction", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function updateTransaction(id: string, data: TransactionUpdate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("transactions").update(id, data);
      const index = transactions.value.findIndex((t) => t.id === id);
      if (index !== -1) {
        transactions.value[index] = {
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
      }
      logger.info("Transaction updated", { id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to update transaction";
      logger.error("Failed to update transaction", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function deleteTransaction(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await pb.collection("transactions").delete(id);
      transactions.value = transactions.value.filter((t) => t.id !== id);
      logger.info("Transaction deleted", { id });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to delete transaction";
      logger.error("Failed to delete transaction", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  return {
    transactions,
    loading,
    error,
    totalIncome,
    totalExpenses,
    balance,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
});
