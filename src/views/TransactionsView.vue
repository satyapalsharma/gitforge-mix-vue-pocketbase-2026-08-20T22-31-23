<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getUserTransactions, createTransaction } from "@/services/transactionService";
import { useAuthStore } from "@/stores/auth";
import TransactionForm from "@/components/TransactionForm.vue";
import TransactionList from "@/components/TransactionList.vue";
import type { Transaction, TransactionCreate } from "@/types";

const authStore = useAuthStore();

const transactions = ref<Transaction[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

async function loadTransactions() {
  if (!authStore.user?.id) return;
  loading.value = true;
  error.value = null;
  try {
    transactions.value = await getUserTransactions(authStore.user.id);
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Failed to load transactions";
  } finally {
    loading.value = false;
  }
}

async function handleTransactionSubmit(data: TransactionCreate) {
  if (!authStore.user?.id) return;
  try {
    const created = await createTransaction(data);
    transactions.value = [created, ...transactions.value];
  } catch (e) {
    error.value = e instanceof Error ? e.message : "Failed to create transaction";
  }
}

onMounted(() => {
  loadTransactions();
});
</script>

<template>
  <div class="transactions">
    <h1>Transactions</h1>

    <div v-if="loading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <template v-else>
      <TransactionForm @submit="handleTransactionSubmit" />
      <TransactionList :transactions="transactions" />
    </template>
  </div>
</template>

<style scoped>
.transactions {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  margin-bottom: 1.5rem;
}

.loading {
  padding: 2rem;
  text-align: center;
  color: #666;
}

.error {
  padding: 1rem;
  color: #c62828;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.transaction-form {
  margin-bottom: 2rem;
}
</style>
