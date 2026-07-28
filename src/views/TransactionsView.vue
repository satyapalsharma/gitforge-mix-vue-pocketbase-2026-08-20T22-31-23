<script setup lang="ts">
import { onMounted } from "vue";
import { useTransactionsStore } from "@/stores/transactions";
import { useCategoriesStore } from "@/stores/categories";
import { useAuthStore } from "@/stores/auth";

const transactionsStore = useTransactionsStore();
const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

onMounted(async () => {
  if (!authStore.isAuthenticated) return;
  await Promise.all([
    transactionsStore.fetchTransactions(),
    categoriesStore.fetchCategories(),
  ]);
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
  <div class="transactions">
    <h1>Transactions</h1>
    <div v-if="transactionsStore.loading">Loading...</div>
    <div v-else-if="transactionsStore.error" class="error">
      {{ transactionsStore.error }}
    </div>
    <div v-else>
      <div class="summary">
        <div class="summary-item income">
          <span>Income</span>
          <strong>{{ formatCurrency(transactionsStore.totalIncome) }}</strong>
        </div>
        <div class="summary-item expense">
          <span>Expenses</span>
          <strong>{{ formatCurrency(transactionsStore.totalExpenses) }}</strong>
        </div>
        <div class="summary-item balance">
          <span>Balance</span>
          <strong>{{ formatCurrency(transactionsStore.balance) }}</strong>
        </div>
      </div>
      <ul v-if="transactionsStore.transactions.length" class="transaction-list">
        <li v-for="t in transactionsStore.transactions" :key="t.id" class="transaction-item">
          <div class="transaction-info">
            <span class="transaction-type" :class="t.type">{{ t.type }}</span>
            <span class="transaction-category">{{ t.categoryId }}</span>
            <span class="transaction-date">{{ formatDate(t.date) }}</span>
          </div>
          <div class="transaction-amount" :class="t.type">
            {{ t.type === "income" ? "+" : "-" }}{{ formatCurrency(t.amount) }}
          </div>
        </li>
      </ul>
      <p v-else>No transactions yet.</p>
    </div>
  </div>
</template>

<style scoped>
.transactions {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}
.summary-item {
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
}
.summary-item.income {
  background: #d4edda;
}
.summary-item.expense {
  background: #f8d7da;
}
.summary-item.balance {
  background: #d1ecf1;
}
.transaction-list {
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
.error {
  color: red;
}
</style>
