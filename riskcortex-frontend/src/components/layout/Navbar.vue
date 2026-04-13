<template>
  <header class="topbar">
    <div class="topbar-left">
      <button class="toggle-btn" @click="$emit('toggleSidebar')">
        ☰
      </button>

      <div class="page-info">
        <div class="page-title">RiskCortex</div>
        <div class="page-subtitle">Enterprise command workspace</div>
      </div>
    </div>

    <div class="topbar-right">
      <div class="user-pill">
        <div class="avatar">{{ initials }}</div>
        <div class="user-copy">
          <div class="name">{{ userName }}</div>
          <div class="role">{{ userRole }}</div>
        </div>
      </div>

      <button class="logout-btn" @click="handleLogout">
        Logout
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { authService } from "@/services/auth";
import { useAuthStore } from "@/stores/auth";

defineProps<{
  collapsed: boolean;
}>();

defineEmits<{
  (e: "toggleSidebar"): void;
}>();

const router = useRouter();
const authStore = useAuthStore();

const currentUser = computed(() => authStore.user || authService.getCurrentUser());

const userName = computed(() => currentUser.value?.full_name || "Guest User");
const userRole = computed(() => currentUser.value?.role || "No role");
const initials = computed(() => {
  const name = currentUser.value?.full_name || "G";
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
});

const handleLogout = () => {
  authStore.logout();
  router.push("/");
};
</script>

<style scoped>
.topbar {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 22px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.03);
}

.topbar-left,
.topbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.toggle-btn {
  width: 42px;
  height: 42px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  color: #0f172a;
  font-weight: 900;
}

.page-info {
  min-width: 0;
}

.page-title {
  font-weight: 900;
  color: #0f172a;
  line-height: 1.1;
}

.page-subtitle {
  color: #64748b;
  font-size: 0.84rem;
}

.user-pill {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  font-weight: 900;
  flex-shrink: 0;
}

.user-copy .name {
  font-weight: 800;
  color: #0f172a;
  line-height: 1.1;
}

.user-copy .role {
  color: #64748b;
  font-size: 0.82rem;
  text-transform: capitalize;
}

.logout-btn {
  border: none;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  padding: 10px 14px;
  border-radius: 14px;
  font-weight: 800;
}

@media (max-width: 768px) {
  .topbar {
    padding: 0 14px;
  }

  .user-pill {
    display: none;
  }
}
</style>