<template>
  <div class="app-shell">
    <Sidebar :collapsed="collapsed" />

    <div class="app-main" :class="{ collapsed }">
      <Navbar
        :collapsed="collapsed"
        @toggleSidebar="toggleSidebar"
      />

      <main class="app-content">
        <div class="page-frame">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import Navbar from "@/components/layout/Navbar.vue";

const collapsed = ref(false);

const toggleSidebar = () => {
  collapsed.value = !collapsed.value;
};
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
  background: #f5f7fb;
}

.app-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  margin-left: 240px;
  transition: margin-left 0.25s ease;
}

.app-main.collapsed {
  margin-left: 80px;
}

.app-content {
  flex: 1;
  padding: 24px;
  min-width: 0;
}

.page-frame {
  min-height: calc(100vh - 118px);
  background: #f5f7fb;
  border-radius: 22px;
}

@media (max-width: 992px) {
  .app-main,
  .app-main.collapsed {
    margin-left: 0;
  }

  .app-content {
    padding: 16px;
  }
}
</style>