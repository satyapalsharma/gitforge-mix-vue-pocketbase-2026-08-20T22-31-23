<script setup lang="ts">
import { ref, reactive } from "vue";
import type { TransactionType } from "@/types";

type TransactionFormData = {
  type: TransactionType;
  amount: number;
  categoryId: string;
  description?: string;
  date: string;
};

const emit = defineEmits<{
  (e: "submit", data: TransactionFormData): void;
}>();

const form = reactive<TransactionFormData>({
  type: "expense",
  amount: 0,
  categoryId: "",
  description: "",
  date: new Date().toISOString().slice(0, 10),
});

const submitting = ref(false);

async function handleSubmit(event: Event) {
  event.preventDefault();
  if (submitting.value) return;

  if (!form.categoryId.trim()) {
    alert("Category is required");
    return;
  }
  if (form.amount <= 0) {
    alert("Amount must be greater than 0");
    return;
  }
  if (!form.date) {
    alert("Date is required");
    return;
  }

  submitting.value = true;
  try {
    emit("submit", { ...form });
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <form class="transaction-form" @submit="handleSubmit">
    <h2>Add Transaction</h2>
    <div class="form-row">
      <label>
        Type
        <select v-model="form.type">
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>
      <label>
        Amount
        <input v-model.number="form.amount" type="number" step="0.01" min="0" />
      </label>
      <label>
        Category
        <input v-model="form.categoryId" type="text" placeholder="Category ID" />
      </label>
      <label>
        Date
        <input v-model="form.date" type="date" />
      </label>
      <label>
        Description
        <input v-model="form.description" type="text" placeholder="Optional" />
      </label>
    </div>
    <button type="submit" :disabled="submitting">
      {{ submitting ? "Saving..." : "Add Transaction" }}
    </button>
  </form>
</template>

<style scoped>
.transaction-form {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  background: #fff;
}

.transaction-form h2 {
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
}

.form-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-bottom: 1rem;
}

.form-row label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
}

.form-row input,
.form-row select {
  padding: 0.4rem 0.6rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
  min-width: 140px;
}

button[type="submit"] {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  background: #0d6efd;
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
}

button[type="submit"]:hover:not(:disabled) {
  background: #0b5ed7;
}

button[type="submit"]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
