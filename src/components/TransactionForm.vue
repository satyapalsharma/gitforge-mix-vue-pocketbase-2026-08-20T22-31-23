<script setup lang="ts">
import { ref, computed } from "vue";

const PRESET_CATEGORIES = [
  "Food",
  "Transport",
  "Salary",
  "Entertainment",
  "Utilities",
  "Other",
] as const;

type Category = (typeof PRESET_CATEGORIES)[number];

type TransactionInput = {
  type: "income" | "expense";
  amount: number;
  categoryId: Category;
  description?: string;
  date: string;
};

const emit = defineEmits<{
  (e: "submit", payload: TransactionInput): void;
}>();

const type = ref<"income" | "expense">("expense");
const amount = ref<number>(0);
const category = ref<Category>("Food");
const description = ref<string>("");
const date = ref<string>(new Date().toISOString().split("T")[0]);

const amountFormatted = computed({
  get: () => String(amount.value),
  set: (val: string) => {
    const parsed = parseFloat(val);
    amount.value = isNaN(parsed) ? 0 : parsed;
  },
});

function handleSubmit(): void {
  if (amount.value <= 0) return;

  emit("submit", {
    type: type.value,
    amount: amount.value,
    categoryId: category.value,
    description: description.value || undefined,
    date: date.value,
  });

  amount.value = 0;
  category.value = "Food";
  description.value = "";
  date.value = new Date().toISOString().split("T")[0];
}
</script>

<template>
  <form class="transaction-form" @submit.prevent="handleSubmit">
    <h2>Add Transaction</h2>

    <div class="form-group">
      <label for="type">Type</label>
      <select id="type" v-model="type">
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
    </div>

    <div class="form-group">
      <label for="amount">Amount</label>
      <input id="amount" v-model="amountFormatted" type="number" step="0.01" min="0" required />
    </div>

    <div class="form-group">
      <label for="category">Category</label>
      <select id="category" v-model="category" required>
        <option v-for="cat in PRESET_CATEGORIES" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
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
  max-width: 400px;
  margin: 0 auto;
  padding: 1.5rem;
  border: 1px solid #dee2e6;
  border-radius: 0.5rem;
  background: #fff;
}

.transaction-form h2 {
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
  font-size: 0.875rem;
}

.form-group select,
.form-group input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-size: 1rem;
  box-sizing: border-box;
}

.submit-btn {
  width: 100%;
  padding: 0.6rem;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 0.25rem;
  font-size: 1rem;
  cursor: pointer;
}

.submit-btn:hover {
  background: #3aa876;
}
</style>
