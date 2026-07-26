import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { pb } from "@/lib/pocketbase";
import type { User } from "@/types";
import { logger } from "@/lib/logger";
import { UnauthorizedError } from "@/lib/errors";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value && !!user.value);

  async function login(email: string, password: string) {
    loading.value = true;
    error.value = null;
    try {
      const authData = await pb.collection("users").authWithPassword(email, password);
      token.value = authData.token;
      user.value = {
        id: authData.record.id,
        email: authData.record.email,
        name: authData.record.name,
        created: authData.record.created,
        updated: authData.record.updated,
      };
      logger.info("User logged in", { userId: user.value.id });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Login failed";
      logger.error("Login failed", e);
      throw new UnauthorizedError(error.value);
    } finally {
      loading.value = false;
    }
  }

  async function register(email: string, password: string, name?: string) {
    loading.value = true;
    error.value = null;
    try {
      const authData = await pb.collection("users").create({ email, password, name });
      await login(email, password);
      logger.info("User registered", { userId: authData.id });
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Registration failed";
      logger.error("Registration failed", e);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function logout() {
    loading.value = true;
    try {
      pb.authStore.clear();
      token.value = null;
      user.value = null;
      logger.info("User logged out");
    } catch (e) {
      logger.error("Logout failed", e);
    } finally {
      loading.value = false;
    }
  }

  async function fetchUser() {
    if (!pb.authStore.isValid) return;
    try {
      const authData = await pb.collection("users").authRefresh();
      token.value = authData.token;
      user.value = {
        id: authData.record.id,
        email: authData.record.email,
        name: authData.record.name,
        created: authData.record.created,
        updated: authData.record.updated,
      };
    } catch (e) {
      logger.error("Failed to refresh user", e);
      await logout();
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser,
  };
});
