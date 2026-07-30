<script setup lang="ts">
import { computed } from 'vue';
import type { Transaction } from '../types/transaction';

const props = defineProps<{
  transactions: Transaction[];
}>();

const totalIncome = computed(() =>
  props.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
);

const totalExpenses = computed(() =>
  props.transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
);

const netBalance = computed(() => totalIncome.value - totalExpenses.value);

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
</script>

<template>
  <div class="balance-summary">
    <div class="card income">
      <h3>Income</h3>
      <p class="amount">{{ formatCurrency(totalIncome) }}</p>
    </div>
    <div class="card expenses">
      <h3>Expenses</h3>
      <p class="amount">{{ formatCurrency(totalExpenses) }}</p>
    </div>
    <div class="card balance" :class="{ positive: netBalance >= 0, negative: netBalance < 0 }">
      <h3>Net Balance</h3>
      <p class="amount">{{ formatCurrency(netBalance) }}</p>
    </div>
  </div>
</template>

<style scoped>
.balance-summary {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.card {
  flex: 1;
  min-width: 200px;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card h3 {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.8;
}

.card .amount {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.income {
  background-color: #e6f4ea;
  color: #1e7e34;
}

.expenses {
  background-color: #fce8e8;
  color: #c82333;
}

.balance {
  background-color: #e7f1ff;
  color: #004085;
}

.balance.positive {
  background-color: #e6f4ea;
  color: #1e7e34;
}

.balance.negative {
  background-color: #fce8e8;
  color: #c82333;
}
</style>
