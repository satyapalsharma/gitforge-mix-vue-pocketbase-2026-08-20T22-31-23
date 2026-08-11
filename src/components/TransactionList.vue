<script setup lang="ts">
import { computed, ref } from "vue";
import { useTransactionsStore } from "@/stores/transactions";
import { useCategoriesStore } from "@/stores/categories";
import type { Transaction } from "@/types/transaction";
import { exportTransactionsToCSV } from "@/utils/csv";

const transactionsStore = useTransactionsStore();
const categoriesStore = useCategoriesStore();

const filterType = ref<"all" | "income" | "expense">("all");
const filterCategory = ref("all");

const categories = computed(() => categoriesStore.categories);

const filteredTransactions = computed(() => {
  return transactionsStore.transactions.filter((t: Transaction) => {
    const typeMatch = filterType.value === "all" || t.type === filterType.value;
    const categoryMatch =
      filterCategory.value === "all" || t.categoryId === filterCategory.value;
    return typeMatch && categoryMatch;
  });
});

function handleExport() {
  exportTransactionsToCSV(filteredTransactions.value);
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString();
}

function getCategoryName(categoryId: string): string {
  const category = categories.value.find((c) => c.id === categoryId);
  return category?.name || categoryId;
}
</script>

<template>
  <div class="transaction-list">
    <div class="filters">
      <select v-model="filterType">
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select v-model="filterCategory">
        <option value="all">All Categories</option>
        <option v-for="category in categories" :key="category.id" :value="category.id">
          {{ category.name }}
        </option>
      </select>
      <button class="export-btn" @click="handleExport">Export CSV</button>
    </div>
    <ul v-if="filteredTransactions.length" class="transaction-items">
      <li v-for="t in filteredTransactions" :key="t.id" class="transaction-item">
        <div class="transaction-info">
          <span class="transaction-type" :class="t.type">{{ t.type }}</span>
          <span class="transaction-category">{{ getCategoryName(t.categoryId) }}</span>
          <span class="transaction-date">{{ formatDate(t.date) }}</span>
        </div>
        <div class="transaction-amount" :class="t.type">
          {{ t.type === "income" ? "+" : "-" }}{{ formatCurrency(t.amount) }}
        </div>
      </li>
    </ul>
    <p v-else>No transactions found.</p>
  </div>
</template>

<style scoped>
.transaction-list {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  align-items: center;
}
.filters select {
  padding: 0.5rem;
  border-radius: 0.25rem;
  border: 1px solid #ccc;
}
.export-btn {
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 1rem;
}
.export-btn:hover {
  background-color: #0056b3;
}
.transaction-items {
  list-style: none;
  padding: 0;
}
.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}
.transaction-type {
  text-transform: capitalize;
  font-weight: bold;
}
.transaction-type.income {
  color: #155724;
}
.transaction-type.expense {
  color: #721c24;
}
.transaction-amount.income {
  color: #155724;
}
.transaction-amount.expense {
  color: #721c24;
}
</style>
