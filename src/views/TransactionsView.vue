<script setup lang="ts">
import { onMounted } from "vue";
import { useTransactionsStore } from "@/stores/transactions";
import { useCategoriesStore } from "@/stores/categories";
import { useAuthStore } from "@/stores/auth";
import TransactionList from "@/components/TransactionList.vue";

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
          <strong>{{ transactionsStore.totalIncome.toFixed(2) }}</strong>
        </div>
        <div class="summary-item expense">
          <span>Expenses</span>
          <strong>{{ transactionsStore.totalExpenses.toFixed(2) }}</strong>
        </div>
        <div class="summary-item balance">
          <span>Balance</span>
          <strong>{{ transactionsStore.balance.toFixed(2) }}</strong>
        </div>
      </div>
      <TransactionList />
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
.error {
  color: red;
}
</style>
