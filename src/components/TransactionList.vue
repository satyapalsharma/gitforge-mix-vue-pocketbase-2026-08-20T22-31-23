<script setup lang="ts">
import { ref, computed, watch, defineEmits, defineProps } from "vue";
import type { Transaction } from "@/types/transaction";
import { useCategoriesStore } from "@/stores/categories";

const props = defineProps<{
  transactions: Transaction[];
}>();

const emit = defineEmits<{
  (e: "filtered-transactions", transactions: Transaction[]): void;
}>();

const categoriesStore = useCategoriesStore();

// Filter state
const searchQuery = ref("");
const selectedType = ref<"" | "income" | "expense">("");
const selectedCategory = ref("");

// Computed filtered list
const filteredTransactions = computed(() => {
  let result = [...props.transactions];

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase();
    result = result.filter(
      (t) =>
        t.description?.toLowerCase().includes(q) ||
        t.categoryId.toLowerCase().includes(q)
    );
  }

  if (selectedType.value) {
    result = result.filter((t) => t.type === selectedType.value);
  }

  if (selectedCategory.value) {
    result = result.filter((t) => t.categoryId === selectedCategory.value);
  }

  return result;
});

// Emit filtered transactions whenever the computed list changes
watch(filteredTransactions, (newFiltered) => {
  emit("filtered-transactions", newFiltered);
});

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
  const category = categoriesStore.categories.find((c) => c.id === categoryId);
  return category?.name ?? categoryId;
}
</script>

<template>
  <div class="transaction-list-container">
    <div class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search transactions..."
        class="search-input"
      />
      <select v-model="selectedType" class="filter-select">
        <option value="">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select v-model="selectedCategory" class="filter-select">
        <option value="">All categories</option>
        <option
          v-for="category in categoriesStore.categories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </option>
      </select>
    </div>

    <ul v-if="filteredTransactions.length" class="transaction-list">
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
    <p v-else class="no-transactions">No transactions match your filters.</p>
  </div>
</template>

<style scoped>
.transaction-list-container {
  max-width: 800px;
  margin: 0 auto;
}

.filters {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 200px;
  padding: 0.5rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.375rem;
  font-size: 1rem;
}

.filter-select {
  padding: 0.5rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.375rem;
  font-size: 1rem;
  background: white;
}

.transaction-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.transaction-info {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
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

.transaction-category {
  color: #555;
}

.transaction-date {
  color: #888;
  font-size: 0.875rem;
}

.transaction-amount {
  font-weight: 600;
}

.transaction-amount.income {
  color: #155724;
}

.transaction-amount.expense {
  color: #721c24;
}

.no-transactions {
  text-align: center;
  color: #888;
  padding: 2rem;
}
</style>
