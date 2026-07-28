<script setup lang="ts">
import { onMounted } from "vue";
import { useCategoriesStore } from "@/stores/categories";
import { useAuthStore } from "@/stores/auth";

const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();

onMounted(async () => {
  if (!authStore.isAuthenticated) return;
  await categoriesStore.fetchCategories();
});
</script>

<template>
  <div class="categories">
    <h1>Categories</h1>
    <div v-if="categoriesStore.loading">Loading...</div>
    <div v-else-if="categoriesStore.error" class="error">
      {{ categoriesStore.error }}
    </div>
    <div v-else>
      <ul v-if="categoriesStore.categories.length" class="category-list">
        <li v-for="c in categoriesStore.categories" :key="c.id" class="category-item">
          <span class="category-color" :style="{ backgroundColor: c.color }"></span>
          <span class="category-name">{{ c.name }}</span>
        </li>
      </ul>
      <p v-else>No categories yet.</p>
    </div>
  </div>
</template>

<style scoped>
.categories {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.category-list {
  list-style: none;
  padding: 0;
}
.category-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}
.category-color {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  display: inline-block;
}
.error {
  color: red;
}
</style>
