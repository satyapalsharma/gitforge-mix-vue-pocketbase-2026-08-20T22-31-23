<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useTransactionsStore } from "@/stores/transactions";
import { useCategoriesStore } from "@/stores/categories";
import { useAuthStore } from "@/stores/auth";
import type { Transaction } from "@/types/transaction";
import BalanceSummary from "@/components/BalanceSummary.vue";
import TransactionList from "@/components/TransactionList.vue";

const transactionsStore = useTransactionsStore();
const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

// Reactive ref holding the currently filtered transactions
const filteredTransactions = ref<Transaction[]>([]);

onMounted(async () => {
  if (!authStore.isAuthenticated) return;
  await Promise.all([
    transactionsStore.fetchTransactions(),
    categoriesStore.fetchCategories(),
  ]);
  // Initialize with all transactions
  filteredTransactions.value = transactionsStore.transactions;
});

// Update the reactive ref whenever TransactionList emits new filtered results
function onFilteredTransactions(transactions: Transaction[]) {
  filteredTransactions.value = transactions;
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
      <BalanceSummary :transactions="filteredTransactions" />
      <TransactionList
        :transactions="transactionsStore.transactions"
        @filtered-transactions="onFilteredTransactions"
      />
    </div>
  </div>
</template>

<style scoped>
.transactions {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.error {
  color: red;
}
</style>
