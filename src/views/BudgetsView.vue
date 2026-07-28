<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useBudgetsStore } from "@/stores/budgets";
import { useCategoriesStore } from "@/stores/categories";
import { useAuthStore } from "@/stores/auth";

const budgetsStore = useBudgetsStore();
const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

onMounted(async () => {
  if (!authStore.isAuthenticated) return;
  await Promise.all([
    budgetsStore.fetchBudgets(),
    categoriesStore.fetchCategories(),
  ]);
});

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function getCategoryName(categoryId: string): string {
  const category = categoriesStore.categories.find((c) => c.id === categoryId);
  return category?.name || "Unknown";
}

function getBudgetPeriodLabel(period: string): string {
  return period.charAt(0).toUpperCase() + period.slice(1);
}
</script>

<template>
  <div class="budgets">
    <h1>Budgets</h1>
    <div v-if="budgetsStore.loading">Loading...</div>
    <div v-else-if="budgetsStore.error" class="error">
      {{ budgetsStore.error }}
    </div>
    <div v-else>
      <div v-if="budgetsStore.activeBudgets.length" class="budget-list">
        <div v-for="b in budgetsStore.activeBudgets" :key="b.id" class="budget-item">
          <div class="budget-header">
            <span class="budget-category">{{ getCategoryName(b.categoryId) }}</span>
            <span class="budget-period">{{ getBudgetPeriodLabel(b.period) }}</span>
          </div>
          <div class="budget-amount">
            {{ formatCurrency(b.amount) }}
          </div>
          <div class="budget-dates">
            {{ new Date(b.startDate).toLocaleDateString() }} -
            {{ new Date(b.endDate).toLocaleDateString() }}
          </div>
        </div>
      </div>
      <p v-else>No active budgets.</p>
    </div>
  </div>
</template>

<style scoped>
.budgets {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.budget-list {
  display: grid;
  gap: 1rem;
}
.budget-item {
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 0.5rem;
}
.budget-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}
.budget-category {
  font-weight: bold;
}
.budget-period {
  text-transform: capitalize;
  color: #666;
}
.budget-amount {
  font-size: 1.25rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
.budget-dates {
  font-size: 0.875rem;
  color: #666;
}
.error {
  color: red;
}
</style>
