<template>
  <aside class="sidebar" :class="{ collapsed }">
    <div class="sidebar-top">
      <div class="brand-box">
        <div class="brand-mark">RC</div>
        <div v-if="!collapsed" class="brand-text">
          <div class="brand-title">RiskCortex</div>
          <div class="brand-sub">Role-based workspace</div>
        </div>
      </div>

      <div v-if="!collapsed" class="user-card">
        <div class="user-name">{{ user?.full_name || "Guest" }}</div>
        <div class="user-role">{{ user?.role || "No role" }}</div>
      </div>
    </div>

    <nav class="menu">
      <router-link class="menu-item" to="/app/dashboard">
        <span class="menu-icon">⌂</span>
        <span v-if="!collapsed">Dashboard</span>
      </router-link>

      <router-link v-if="canSeeProjects" class="menu-item" to="/app/projects">
        <span class="menu-icon">P</span>
        <span v-if="!collapsed">Projects</span>
      </router-link>

      <router-link v-if="canSeeTasks" class="menu-item" to="/app/tasks">
        <span class="menu-icon">T</span>
        <span v-if="!collapsed">Tasks</span>
      </router-link>

      <router-link v-if="canSeeTeams" class="menu-item" to="/app/teams">
        <span class="menu-icon">M</span>
        <span v-if="!collapsed">Teams</span>
      </router-link>

      <router-link v-if="canSeeRisks" class="menu-item" to="/app/risks">
        <span class="menu-icon">R</span>
        <span v-if="!collapsed">Risks</span>
      </router-link>

      <router-link class="menu-item" to="/app/notifications">
        <span class="menu-icon">N</span>
        <span v-if="!collapsed">Notifications</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <button class="logout-btn" @click="handleLogout">
        <span class="menu-icon">⟲</span>
        <span v-if="!collapsed">Logout</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { authService } from "@/services/auth";
import { useAuthStore } from "@/stores/auth";

defineProps<{
  collapsed: boolean;
}>();

const router = useRouter();
const authStore = useAuthStore();

const user = computed(() => authStore.user || authService.getCurrentUser());

const canSeeProjects = computed(() =>
  authService.hasRole(["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"])
);

const canSeeTasks = computed(() =>
  authService.hasRole(["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST", "SENIOR_DEVELOPER", "JUNIOR_DEVELOPER"])
);

const canSeeTeams = computed(() =>
  authService.hasRole(["ADMIN", "PROJECT_MANAGER"])
);

const canSeeRisks = computed(() =>
  authService.hasRole(["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"])
);

const handleLogout = () => {
  authStore.logout();
  router.push("/");
};
</script>

<style scoped>
.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: 240px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  border-right: 1px solid #e2e8f0;
  box-shadow: 6px 0 24px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  padding: 16px;
  z-index: 50;
  transition: width 0.25s ease;
}

.sidebar.collapsed {
  width: 80px;
}

.sidebar-top {
  display: grid;
  gap: 14px;
}

.brand-box {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  font-weight: 900;
  box-shadow: 0 12px 24px rgba(79, 70, 229, 0.22);
}

.brand-title {
  font-weight: 900;
  color: #0f172a;
  line-height: 1.1;
}

.brand-sub {
  color: #64748b;
  font-size: 0.82rem;
}

.user-card {
  padding: 14px;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
}

.user-name {
  font-weight: 800;
  color: #0f172a;
}

.user-role {
  color: #64748b;
  font-size: 0.86rem;
  margin-top: 4px;
  text-transform: capitalize;
}

.menu {
  display: grid;
  gap: 8px;
  margin-top: 16px;
  overflow-y: auto;
  flex: 1;
  padding-right: 2px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  text-decoration: none;
  color: #334155;
  font-weight: 700;
  transition: all 0.2s ease;
}

.menu-item:hover,
.menu-item.router-link-active {
  background: rgba(79, 70, 229, 0.08);
  color: #1d4ed8;
}

.menu-icon {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #eef2ff;
  color: #4f46e5;
  font-size: 0.88rem;
  flex-shrink: 0;
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 14px;
}

.logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: flex-start;
  border: 1px solid #fecaca;
  background: #fff5f5;
  color: #b91c1c;
  padding: 12px 14px;
  border-radius: 14px;
  font-weight: 800;
}

.sidebar.collapsed .logout-btn {
  justify-content: center;
}

@media (max-width: 992px) {
  .sidebar {
    width: 80px;
  }
}
</style>