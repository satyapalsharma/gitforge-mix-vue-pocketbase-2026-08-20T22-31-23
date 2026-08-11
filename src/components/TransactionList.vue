<script setup lang="ts">
import { computed, ref } from "vue";
import type { Transaction } from "@/types";

const PRESET_CATEGORIES = [
  "Food",
  "Transport",
  "Salary",
  "Entertainment",
  "Utilities",
  "Other",
] as const;

type Category = (typeof PRESET_CATEGORIES)[number];

const props = defineProps<{
  transactions: Transaction[];
}>();

const categoryFilter = ref<"All" | Category>("All");

const filteredTransactions = computed(() => {
  if (categoryFilter.value === "All") {
    return props.transactions;
  }
  return props.transactions.filter((t) => t.categoryId === categoryFilter.value);
});
</script>

<template>
  <div class="transaction-list">
    <div class="list-header">
      <h2>Transactions</h2>
      <div class="filter-group">
        <label for="category-filter">Category</label>
        <select id="category-filter" v-model="categoryFilter">
          <option value="All">All</option>
          <option v-for="cat in PRESET_CATEGORIES" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>
    </div>

    <ul v-if="filteredTransactions.length" class="items">
      <li v-for="t in filteredTransactions" :key="t.id" class="item">
        <div class="item-info">
          <span class="item-type" :class="t.type">{{ t.type }}</span>
          <span class="item-category">{{ t.categoryId }}</span>
        </div>
        <div class="item-amount" :class="t.type">
          {{ t.type === "income" ? "+" : "-" }}{{ t.amount.toFixed(2) }}
        </div>
      </li>
    </ul>
    <p v-else class="empty">No transactions found.</p>
  </div>
</template>

<style scoped>
.transaction-list {
  max-width: 800px;
  margin: 0 auto;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.list-header h2 {
  margin: 0;
  font-size: 1.25rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-group label {
  font-size: 0.875rem;
  font-weight: 500;
}

.filter-group select {
  padding: 0.4rem 0.6rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  background: #fff;
}

.items {
  list-style: none;
  padding: 0;
  margin: 0;
  border: 1px solid #dee2e6;
  border-radius: 0.5rem;
  overflow: hidden;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #eee;
}

.item:last-child {
  border-bottom: none;
}

.item-type {
  text-transform: capitalize;
  font-weight: 600;
  margin-right: 0.5rem;
}

.item-type.income {
  color: #155724;
}

.item-type.expense {
  color: #721c24;
}

.item-category {
  font-size: 0.8rem;
  color: #6c757d;
  margin-left: 0.5rem;
}

.item-amount {
  font-weight: 600;
}

.item-amount.income {
  color: #155724;
}

.item-amount.expense {
  color: #721c24;
}

.empty {
  text-align: center;
  color: #6c757d;
  padding: 2rem;
}
</style>
