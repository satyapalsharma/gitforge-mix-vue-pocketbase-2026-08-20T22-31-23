<script setup lang="ts">
import { ref, computed } from "vue";
import type { Transaction } from "@/types/transaction";

const props = defineProps<{
  transactions: Transaction[];
}>();

const startDate = ref("");
const endDate = ref("");

const filteredTransactions = computed(() => {
  return props.transactions.filter((t) => {
    if (startDate.value && t.date < startDate.value) return false;
    if (endDate.value && t.date > endDate.value) return false;
    return true;
  });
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
</script>

<template>
  <div class="transaction-list">
    <div class="filters">
      <div class="filter-group">
        <label for="start-date">Start Date</label>
        <input id="start-date" type="date" v-model="startDate" />
      </div>
      <div class="filter-group">
        <label for="end-date">End Date</label>
        <input id="end-date" type="date" v-model="endDate" />
      </div>
    </div>
    <table v-if="filteredTransactions.length" class="transaction-table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Category</th>
          <th>Date</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in filteredTransactions" :key="t.id" class="transaction-row">
          <td>
            <span class="transaction-type" :class="t.type">{{ t.type }}</span>
          </td>
          <td>{{ t.categoryId }}</td>
          <td>{{ formatDate(t.date) }}</td>
          <td>
            <span class="transaction-amount" :class="t.type">
              {{ t.type === "income" ? "+" : "-" }}{{ formatCurrency(t.amount) }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="no-transactions">No transactions found.</p>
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
  margin-bottom: 1.5rem;
}
.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.filter-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #2c3e50;
}
.filter-group input {
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 0.375rem;
  font-size: 1rem;
  width: 200px;
}
.transaction-table {
  width: 100%;
  border-collapse: collapse;
}
.transaction-table th,
.transaction-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}
.transaction-table th {
  font-weight: 600;
  background: #f8f9fa;
}
.transaction-row:hover {
  background: #f8f9fa;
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
.no-transactions {
  color: #6c757d;
  text-align: center;
  padding: 2rem;
}
</style>
