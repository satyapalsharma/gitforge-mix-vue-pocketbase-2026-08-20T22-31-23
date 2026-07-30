<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
</script>

<template>
  <div id="app">
    <nav v-if="authStore.isAuthenticated" class="navbar">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/transactions">Transactions</RouterLink>
      <RouterLink to="/categories">Categories</RouterLink>
      <RouterLink to="/budgets">Budgets</RouterLink>
      <button @click="authStore.logout">Logout</button>
    </nav>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}
.navbar {
  display: flex;
  gap: 1rem;
  padding: 1rem 2rem;
  background: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  align-items: center;
}
.navbar a {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
}
.navbar a.router-link-exact-active {
  color: #42b983;
}
.navbar button {
  margin-left: auto;
  padding: 0.5rem 1rem;
  cursor: pointer;
}
main {
  padding: 2rem;
}
</style>
