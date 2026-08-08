<script setup lang="ts">
import { reactive } from "vue";
import type { TransactionInput } from "@/types/transaction";

type TransactionType = "income" | "expense";

const CATEGORIES = [
  "Food",
  "Transport",
  "Salary",
  "Entertainment",
  "Utilities",
  "Other",
] as const;

type Category = (typeof CATEGORIES)[number];

interface FormState {
  type: TransactionType;
  amount: number;
  category: Category;
  date: string;
  note: string;
}

const today = new Date().toISOString().split("T")[0];

const form = reactive<FormState>({
  type: "expense",
  amount: 0,
  category: "Food",
  date: today,
  note: "",
});

const errors = reactive({
  amount: "",
  date: "",
});

function validate(): boolean {
  let valid = true;

  errors.amount = "";
  errors.date = "";

  if (form.amount <= 0) {
    errors.amount = "Amount must be greater than 0.";
    valid = false;
  }

  if (!form.date) {
    errors.date = "Date is required.";
    valid = false;
  }

  return valid;
}

function handleSubmit() {
  if (!validate()) return;

  const payload: TransactionInput = {
    type: form.type,
    amount: form.amount,
    category: form.category,
    date: form.date,
    ...(form.note.trim() ? { note: form.note.trim() } : {}),
  };

  emit("submit", payload);
}

const emit = defineEmits<{
  (e: "submit", value: TransactionInput): void;
}>();
</script>

<template>
  <form class="transaction-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label class="form-label">Type</label>
      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{
            'toggle-btn--active': form.type === 'expense',
            'toggle-btn--expense': form.type === 'expense',
            'toggle-btn--income': form.type === 'income',
          }"
          @click="form.type = 'expense'"
        >
          Expense
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{
            'toggle-btn--active': form.type === 'income',
            'toggle-btn--expense': form.type === 'expense',
            'toggle-btn--income': form.type === 'income',
          }"
          @click="form.type = 'income'"
        >
          Income
        </button>
      </div>
    </div>

    <div class="form-group">
      <label for="amount" class="form-label">Amount</label>
      <input
        id="amount"
        v-model.number="form.amount"
        type="number"
        step="0.01"
        min="0"
        class="form-input"
        placeholder="0.00"
      />
      <p v-if="errors.amount" class="form-error">{{ errors.amount }}</p>
    </div>

    <div class="form-group">
      <label for="category" class="form-label">Category</label>
      <select id="category" v-model="form.category" class="form-input">
        <option v-for="cat in CATEGORIES" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
    </div>

    <div class="form-group">
      <label for="date" class="form-label">Date</label>
      <input
        id="date"
        v-model="form.date"
        type="date"
        class="form-input"
      />
      <p v-if="errors.date" class="form-error">{{ errors.date }}</p>
    </div>

    <div class="form-group">
      <label for="note" class="form-label">Note (optional)</label>
      <textarea
        id="note"
        v-model="form.note"
        class="form-input form-textarea"
        rows="3"
        placeholder="Add a note..."
      ></textarea>
    </div>

    <button type="submit" class="submit-btn">
      Save Transaction
    </button>
  </form>
</template>

<style scoped>
.transaction-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 420px;
  width: 100%;
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.form-input {
  padding: 0.5rem 0.75rem;
  font-size: 0.95rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  background: #f9fafb;
  color: #111827;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.form-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}

.form-textarea {
  resize: vertical;
  min-height: 3.5rem;
}

.form-error {
  margin: 0;
  font-size: 0.8rem;
  color: #dc2626;
}

.toggle-group {
  display: flex;
  gap: 0.5rem;
}

.toggle-btn {
  flex: 1;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  cursor: pointer;
  background: #f3f4f6;
  color: #4b5563;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.toggle-btn:hover {
  background: #e5e7eb;
}

.toggle-btn--active {
  color: #ffffff;
  border-color: transparent;
}

.toggle-btn--expense.toggle-btn--active {
  background: #ef4444;
  border-color: #ef4444;
}

.toggle-btn--income.toggle-btn--active {
  background: #22c55e;
  border-color: #22c55e;
}

.submit-btn {
  margin-top: 0.5rem;
  padding: 0.65rem 1rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #ffffff;
  background: #2563eb;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background 0.15s ease;
}

.submit-btn:hover {
  background: #1d4ed8;
}

.submit-btn:active {
  background: #1e40af;
}
</style>
