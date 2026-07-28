<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { registerSchema } from "@/lib/validation";
import type { RegisterCredentials } from "@/types";
import { z } from "zod";

const router = useRouter();
const authStore = useAuthStore();

const form = ref<RegisterCredentials>({
  email: "",
  password: "",
  name: "",
});
const errors = ref<Record<string, string>>({});

async function handleSubmit() {
  try {
    errors.value = {};
    registerSchema.parse(form.value);
    await authStore.register(form.value.email, form.value.password, form.value.name);
    router.push("/");
  } catch (e) {
    if (e instanceof z.ZodError) {
      errors.value = e.errors.reduce((acc, err) => {
        const key = err.path[0] as string;
        acc[key] = err.message;
        return acc;
      }, {} as Record<string, string>);
    }
  }
}
</script>

<template>
  <div class="register">
    <h1>Register</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Name</label>
        <input id="name" v-model="form.name" type="text" />
        <span v-if="errors.name" class="error">{{ errors.name }}</span>
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" required />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" v-model="form.password" type="password" required />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>
      <button type="submit" :disabled="authStore.loading">
        {{ authStore.loading ? "Registering..." : "Register" }}
      </button>
      <p v-if="authStore.error" class="error">{{ authStore.error }}</p>
    </form>
    <p>
      Already have an account? <router-link to="/login">Login</router-link>
    </p>
  </div>
</template>

<style scoped>
.register {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
}
.form-group {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input {
  width: 100%;
  padding: 0.5rem;
  box-sizing: border-box;
}
.error {
  color: red;
  font-size: 0.875rem;
}
button {
  padding: 0.5rem 1rem;
}
</style>
