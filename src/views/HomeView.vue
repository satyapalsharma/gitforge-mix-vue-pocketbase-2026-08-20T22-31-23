<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
</script>

<template>
  <div class="home">
    <h1>Welcome to PocketBase Personal Budget Tracker</h1>
    <p v-if="authStore.isAuthenticated">
      Hello, {{ authStore.user?.name || authStore.user?.email }}!
    </p>
    <p v-else>
      Please <router-link to="/login">log in</router-link> to get started.
    </p>
  </div>
</template>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
