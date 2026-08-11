<script setup lang="ts">
import { computed, ref } from "vue";
import type { Transaction } from "@/types";

const props = defineProps<{
  transactions: Transaction[];
}>();

// Sorting state
const sortKey = ref<keyof Transaction>("date");
const sortOrder = ref<"asc" | "desc">("desc");

function toggleSort(key: keyof Transaction) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === "asc" ? "desc" : "asc";
  } else {
    sortKey.value = key;
    sortOrder.value = "asc";
  }
}

// Filter state
const categoryFilter = ref("");
const dateFrom = ref("");
const dateTo = ref("");

// Filtered + sorted computed list
const displayedTransactions = computed(() => {
  let list = [...props.transactions];

  // Category filter (exact match)
  if (categoryFilter.value.trim()) {
    const lower = categoryFilter.value.trim().toLowerCase();
    list = list.filter((t) => {
      return t.categoryId.toLowerCase() === lower;
    });
  }

  // Date range filter
  if (dateFrom.value) {
    list = list.filter((t) => t.date >= dateFrom.value);
  }
  if (dateTo.value) {
    list = list.filter((t) => t.date <= dateTo.value + "T23:59:59.999Z");
  }

  // Sort
  const key = sortKey.value;
  const order = sortOrder.value;
  list.sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal === undefined || aVal === null) return 1;
    if (bVal === undefined || bVal === null) return -1;

    let comparison = 0;
    if (typeof aVal === "number" && typeof bVal === "number") {
      comparison = aVal - bVal;
    } else if (typeof aVal === "string" && typeof bVal === "string") {
      comparison = aVal.localeCompare(bVal);
    }

    return order === "asc" ? comparison : -comparison;
  });

  return list;
});

const sortIndicator = (key: keyof Transaction) => {
  if (sortKey.value !== key) return "↕";
  return sortOrder.value === "asc" ? "↑" : "↓";
};
</script>

<template>
  <div class="transaction-list">
    <div class="filters">
      <label>
        Category:
        <input
          v-model="categoryFilter"
          type="text"
          placeholder="Exact category ID"
        />
      </label>
      <label>
        From:
        <input v-model="dateFrom" type="date" />
      </label>
      <label>
        To:
        <input v-model="dateTo" type="date" />
      </label>
    </div>

    <table>
      <thead>
        <tr>
          <th>
            <button type="button" class="sort-btn" @click="toggleSort('date')">
              Date {{ sortIndicator('date') }}
            </button>
          </th>
          <th>Type</th>
          <th>Category</th>
          <th>
            <button type="button" class="sort-btn" @click="toggleSort('amount')">
              Amount {{ sortIndicator('amount') }}
            </button>
          </th>
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in displayedTransactions" :key="t.id" class="transaction-row">
          <td>{{ t.date }}</td>
          <td>
            <span :class="t.type">{{ t.type }}</span>
          </td>
          <td>{{ t.categoryId }}</td>
          <td>{{ t.amount.toFixed(2) }}</td>
          <td>{{ t.description || "-" }}</td>
        </tr>
        <tr v-if="!displayedTransactions.length">
          <td colspan="5" class="empty">No transactions found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.transaction-list {
  margin-top: 1rem;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

.filters label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.filters input {
  padding: 0.4rem 0.6rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #ddd;
}

th,
td {
  padding: 0.6rem 0.8rem;
  border: 1px solid #ddd;
  text-align: left;
}

th {
  background-color: #f5f5f5;
  font-weight: 600;
}

.sort-btn {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  color: inherit;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0;
}

.sort-btn:hover {
  text-decoration: underline;
}

.transaction-row:hover {
  background-color: #fafafa;
}

.empty {
  text-align: center;
  color: #888;
  font-style: italic;
}

.income {
  color: #2e7d32;
  font-weight: 500;
}

.expense {
  color: #c62828;
  font-weight: 500;
}
</style>
