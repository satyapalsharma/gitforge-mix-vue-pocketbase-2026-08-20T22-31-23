import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { pb } from "@/lib/pocketbase";
import type { Budget, BudgetCreate, BudgetUpdate } from "@/types";
import { logger } from "@/lib/logger";

export const useBudgetsStore = defineStore("budgets", () => {
  const budgets = ref<Budget[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const activeBudgets = computed(() => {
    const now = new Date().toISOString();
    return budgets.value.filter((b) => b.startDate <= now && b.endDate >= now);
  });

  async function fetchBudgets() {
    loading.value = true;
    error.value = null;
    try {
      const records = await pb.collection("budgets").getFullList({
        sort: "-startDate",
      });
      budgets.value = records.map((r) => ({
        id: r.id,
        userId: r.userId,
        categoryId: r.categoryId,
        amount: r.amount,
        period: r.period,
        startDate: r.startDate,
        endDate: r.endDate,
        created: r.created,
        updated: r.updated,
      }));
      logger.info("Budgets fetched", { count: budgets.value.length });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch budgets";
      logger.error("Failed to fetch budgets", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function createBudget(data: BudgetCreate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("budgets").create({
        ...data,
        userId: pb.authStore.record?.id,
      });
      budgets.value.push({
        id: record.id,
        userId: record.userId,
        categoryId: record.categoryId,
        amount: record.amount,
        period: record.period,
        startDate: record.startDate,
        endDate: record.endDate,
        created: record.created,
        updated: record.updated,
      });
      logger.info("Budget created", { id: record.id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to create budget";
      logger.error("Failed to create budget", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function updateBudget(id: string, data: BudgetUpdate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("budgets").update(id, data);
      const index = budgets.value.findIndex((b) => b.id === id);
      if (index !== -1) {
        budgets.value[index] = {
          id: record.id,
          userId: record.userId,
          categoryId: record.categoryId,
          amount: record.amount,
          period: record.period,
          startDate: record.startDate,
          endDate: record.endDate,
          created: record.created,
          updated: record.updated,
        };
      }
      logger.info("Budget updated", { id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to update budget";
      logger.error("Failed to update budget", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function deleteBudget(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await pb.collection("budgets").delete(id);
      budgets.value = budgets.value.filter((b) => b.id !== id);
      logger.info("Budget deleted", { id });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to delete budget";
      logger.error("Failed to delete budget", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  return {
    budgets,
    loading,
    error,
    activeBudgets,
    fetchBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
  };
});
