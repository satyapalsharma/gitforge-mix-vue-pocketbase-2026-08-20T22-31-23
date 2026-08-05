<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { authService } from "@/services/authService";

const router = useRouter();

onMounted(() => {
  authService.logout();
  router.push("/login");
});
</script>

<template>
  <div class="logout">
    <p>Logging out...</p>
  </div>
</template>

<style scoped>
.logout {
  max-width: 400px;
  margin: 4rem auto;
  padding: 2rem;
  text-align: center;
}
</style>
