import { createRouter, createWebHistory } from "vue-router";

import Landing from "@/pages/marketing/Landing.vue";
import Login from "@/pages/auth/Login.vue";
import Register from "@/pages/auth/Register.vue";
import MainLayout from "@/components/layout/MainLayout.vue";
import Dashboard from "@/pages/dashboard/Dashboard.vue";
import { authService } from "@/services/auth";

const routes = [
  {
    path: "/",
    name: "Landing",
    component: Landing,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
  },
  {
    path: "/app",
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        redirect: "dashboard",
      },
      {
        path: "dashboard",
        name: "Dashboard",
        component: Dashboard,
      },

      {
        path: "projects",
        name: "Projects",
        component: () => import("@/pages/projects/Projects.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER"] },
      },
      {
        path: "projects/create",
        name: "ProjectCreate",
        component: () => import("@/pages/projects/ProjectCreate.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER"] },
      },
      {
        path: "projects/:id",
        name: "ProjectDetails",
        component: () => import("@/pages/projects/ProjectDetails.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST", "SENIOR_DEVELOPER", "JUNIOR_DEVELOPER"] },
      },

      {
        path: "tasks",
        name: "Tasks",
        component: () => import("@/pages/tasks/Tasks.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST", "SENIOR_DEVELOPER", "JUNIOR_DEVELOPER"] },
      },
      {
        path: "tasks/create",
        name: "TaskCreate",
        component: () => import("@/pages/tasks/TaskCreate.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER"] },
      },
      {
        path: "tasks/:id",
        name: "TaskDetails",
        component: () => import("@/pages/tasks/TaskDetails.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST", "SENIOR_DEVELOPER", "JUNIOR_DEVELOPER"] },
      },

      {
        path: "teams",
        name: "Teams",
        component: () => import("@/pages/teams/Teams.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER"] },
      },
      {
        path: "teams/:id",
        name: "TeamDetails",
        component: () => import("@/pages/teams/TeamDetails.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER"] },
      },

      {
        path: "notifications",
        name: "Notifications",
        component: () => import("@/pages/notifications/Notifications.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST", "SENIOR_DEVELOPER", "JUNIOR_DEVELOPER"] },
      },

      {
        path: "risks",
        name: "Risks",
        component: () => import("@/pages/risks/Risks.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"] },
      },
      {
        path: "risks/create",
        name: "RiskCreate",
        component: () => import("@/pages/risks/RiskCreate.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"] },
      },
      {
        path: "risks/:id",
        name: "RiskDetails",
        component: () => import("@/pages/risks/RiskDetails.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"] },
      },
      {
        path: "risks/:id/edit",
        name: "RiskEdit",
        component: () => import("@/pages/risks/RiskEdit.vue"),
        meta: { roles: ["ADMIN", "PROJECT_MANAGER", "RISK_ANALYST"] },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

import type { Role } from "@/models/auth";

router.beforeEach((to, from, next) => {
  const user = authService.getCurrentUser();

  const requiresAuth = Boolean(to.meta.requiresAuth);

  // 🔐 Not logged in
  if (requiresAuth && !user) {
    return next("/login");
  }

  // 🔐 Role check
  const allowedRoles = to.meta.roles as Role[] | undefined;

  if (allowedRoles && user) {
    if (!allowedRoles.includes(user.role)) {
      return next("/app/dashboard");
    }
  }

  next();
});

export default router;