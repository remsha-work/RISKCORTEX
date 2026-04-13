import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { authService } from "@/services/auth";
import type { SessionUser, Role } from "@/models/auth";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<SessionUser | null>(authService.getCurrentUser());

  const isLoggedIn = computed(() => !!user.value);
  const userName = computed(() => user.value?.full_name || "");
  const userRole = computed(() => user.value?.role || "");

  const refresh = () => {
    user.value = authService.getCurrentUser();
  };

  const logout = () => {
    authService.logout();
    user.value = null;
  };

  const hasRole = (roles: Role[]) => {
    if (!user.value) return false;
    return roles.includes(user.value.role);
  };

  return {
    user,
    isLoggedIn,
    userName,
    userRole,
    refresh,
    logout,
    hasRole,
  };
});