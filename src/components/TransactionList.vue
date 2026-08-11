<script setup lang="ts">
import type { Transaction } from "@/types/transaction";

defineProps<{
  transactions: Transaction[];
}>();
</script>

<template>
  <table class="transaction-table">
    <thead>
      <tr>
        <th>Date</th>
        <th>Description</th>
        <th>Category</th>
        <th>Amount</th>
        <th>Type</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="transaction in transactions" :key="transaction.id">
        <td>{{ transaction.date }}</td>
        <td>{{ transaction.description || "-" }}</td>
        <td>{{ transaction.categoryId }}</td>
        <td>{{ transaction.amount.toFixed(2) }}</td>
        <td>
          <span
            :class="[
              'badge',
              transaction.type === 'income' ? 'badge-income' : 'badge-expense',
            ]"
          >
            {{ transaction.type === 'income' ? 'Income' : 'Expense' }}
          </span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.transaction-table {
  width: 100%;
  border-collapse: collapse;
}

.transaction-table th,
.transaction-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.transaction-table th {
  font-weight: 600;
  background: #f9fafb;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.badge-income {
  background: #dcfce7;
  color: #166534;
}

.badge-expense {
  background: #fee2e2;
  color: #991b1b;
}
</style>
