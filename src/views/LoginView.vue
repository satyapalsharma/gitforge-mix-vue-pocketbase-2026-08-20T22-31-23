<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authService } from "@/services/authService";

const router = useRouter();

const email = ref("");
const password = ref("");
const isLoginMode = ref(true);
const error = ref<string | null>(null);
const loading = ref(false);

async function handleSubmit() {
  try {
    error.value = null;
    loading.value = true;

    if (isLoginMode.value) {
      await authService.login(email.value, password.value);
    } else {
      await authService.signUp(email.value, password.value);
    }

    router.push("/transactions");
  } catch (e) {
    error.value = e instanceof Error ? e.message : "An unexpected error occurred";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login">
    <h1>{{ isLoginMode ? "Login" : "Sign Up" }}</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required />
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" required />
      </div>
      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>
      <button type="submit" :disabled="loading">
        {{ loading ? (isLoginMode ? "Logging in..." : "Signing up...") : (isLoginMode ? "Login" : "Sign Up") }}
      </button>
    </form>
    <p class="toggle">
      {{ isLoginMode ? "Don't have an account?" : "Already have an account?" }}
      <button type="button" class="link-button" @click="isLoginMode = !isLoginMode">
        {{ isLoginMode ? "Sign up" : "Login" }}
      </button>
    </p>
  </div>
</template>

<style scoped>
.login {
  max-width: 400px;
  margin: 4rem auto;
  padding: 2rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  box-sizing: border-box;
  font-size: 1rem;
}

input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.alert {
  padding: 0.75rem;
  border-radius: 0.375rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
}

.alert-error {
  background-color: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

button[type="submit"] {
  width: 100%;
  padding: 0.75rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

button[type="submit"]:hover:not(:disabled) {
  background-color: #2563eb;
}

button[type="submit"]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.toggle {
  text-align: center;
  margin-top: 1rem;
  color: #6b7280;
}

.link-button {
  background: none;
  border: none;
  color: #3b82f6;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  font-size: inherit;
}

.link-button:hover {
  color: #2563eb;
}
</style>
