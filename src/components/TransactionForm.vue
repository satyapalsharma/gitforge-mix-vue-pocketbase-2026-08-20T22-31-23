<script setup lang="ts">
import { ref } from "vue";
import type { TransactionCreate } from "@/types/transaction";

type TransactionInput = TransactionCreate;

type TransactionType = "income" | "expense";

const type = ref<TransactionType>("expense");
const amount = ref<number>(0);
const categoryId = ref<string>("");
const description = ref<string>("");
const date = ref<string>(new Date().toISOString().slice(0, 10));

function setType(t: TransactionType) {
  type.value = t;
}

function submit() {
  const payload: TransactionInput = {
    type: type.value,
    amount: amount.value,
    categoryId: categoryId.value,
    description: description.value || undefined,
    date: date.value,
  };
  emit("submit", payload);
}

const emit = defineEmits<{
  (e: "submit", value: TransactionInput): void;
}>();
</script>

<template>
  <form @submit.prevent="submit" class="transaction-form">
    <div class="form-group">
      <label>Type</label>
      <div class="type-toggle">
        <button
          type="button"
          data-type="income"
          :class="['type-btn', { 'type-btn--active': type === 'income' }]"
          @click="setType('income')"
        >
          Income
        </button>
        <button
          type="button"
          data-type="expense"
          :class="['type-btn', { 'type-btn--active': type === 'expense' }]"
          @click="setType('expense')"
        >
          Expense
        </button>
      </div>
    </div>

    <div class="form-group">
      <label for="amount">Amount</label>
      <input id="amount" v-model.number="amount" type="number" step="0.01" min="0" required />
    </div>

    <div class="form-group">
      <label for="categoryId">Category</label>
      <input id="categoryId" v-model="categoryId" type="text" required />
    </div>

    <div class="form-group">
      <label for="description">Description</label>
      <input id="description" v-model="description" type="text" />
    </div>

    <div class="form-group">
      <label for="date">Date</label>
      <input id="date" v-model="date" type="date" required />
    </div>

    <button type="submit" class="submit-btn">Add Transaction</button>
  </form>
</template>

<style scoped>
.transaction-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.form-group label {
  font-weight: 600;
  font-size: 0.875rem;
}

.form-group input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.type-toggle {
  display: flex;
  gap: 0.5rem;
}

.type-btn {
  flex: 1;
  padding: 0.5rem 1rem;
  border: 2px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  background: #f3f4f6;
  color: #374151;
  transition: all 0.2s ease;
}

.type-btn:hover {
  opacity: 0.9;
}

.type-btn--active[data-type="income"] {
  background: #22c55e;
  color: #ffffff;
  border-color: #16a34a;
}

.type-btn--active[data-type="expense"] {
  background: #ef4444;
  color: #ffffff;
  border-color: #dc2626;
}

.submit-btn {
  padding: 0.75rem;
  background: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.submit-btn:hover {
  background: #2563eb;
}
</style>
