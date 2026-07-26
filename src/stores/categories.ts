import { defineStore } from "pinia";
import { ref } from "vue";
import { pb } from "@/lib/pocketbase";
import type { Category, CategoryCreate, CategoryUpdate } from "@/types";
import { logger } from "@/lib/logger";

export const useCategoriesStore = defineStore("categories", () => {
  const categories = ref<Category[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchCategories() {
    loading.value = true;
    error.value = null;
    try {
      const records = await pb.collection("categories").getFullList({
        sort: "name",
      });
      categories.value = records.map((r) => ({
        id: r.id,
        userId: r.userId,
        name: r.name,
        color: r.color,
        icon: r.icon,
        created: r.created,
        updated: r.updated,
      }));
      logger.info("Categories fetched", { count: categories.value.length });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to fetch categories";
      logger.error("Failed to fetch categories", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function createCategory(data: CategoryCreate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("categories").create({
        ...data,
        userId: pb.authStore.record?.id,
      });
      categories.value.push({
        id: record.id,
        userId: record.userId,
        name: record.name,
        color: record.color,
        icon: record.icon,
        created: record.created,
        updated: record.updated,
      });
      logger.info("Category created", { id: record.id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to create category";
      logger.error("Failed to create category", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function updateCategory(id: string, data: CategoryUpdate) {
    loading.value = true;
    error.value = null;
    try {
      const record = await pb.collection("categories").update(id, data);
      const index = categories.value.findIndex((c) => c.id === id);
      if (index !== -1) {
        categories.value[index] = {
          id: record.id,
          userId: record.userId,
          name: record.name,
          color: record.color,
          icon: record.icon,
          created: record.created,
          updated: record.updated,
        };
      }
      logger.info("Category updated", { id });
      return record;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to update category";
      logger.error("Failed to update category", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function deleteCategory(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await pb.collection("categories").delete(id);
      categories.value = categories.value.filter((c) => c.id !== id);
      logger.info("Category deleted", { id });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to delete category";
      logger.error("Failed to delete category", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  return {
    categories,
    loading,
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
});
