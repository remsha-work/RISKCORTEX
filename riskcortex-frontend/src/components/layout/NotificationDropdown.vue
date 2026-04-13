<template>
  <div class="dropdown">
    <button class="btn btn-light" @click="toggle">
      🔔
      <span v-if="unreadCount > 0" class="badge">
        {{ unreadCount }}
      </span>
    </button>

    <div v-if="open" class="dropdown-menu show">
      <div v-if="loading" class="p-3 text-muted">Loading...</div>

      <div v-else-if="items.length === 0" class="p-3 text-muted">
        No notifications
      </div>

      <div v-else>
        <div
          v-for="item in items"
          :key="item.id"
          class="dropdown-item"
          @click="$emit('mark-read', item.id)"
        >
          {{ item.title || "Notification" }}
        </div>
      </div>

      <div class="dropdown-footer">
        <button class="btn btn-link" @click="$emit('open-page')">
          View All
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineProps<{
  items: any[];
  unreadCount: number;
  loading?: boolean;
}>();

defineEmits(["refresh", "open-page", "mark-read"]);

const open = ref(false);

const toggle = () => {
  open.value = !open.value;
};
</script>

<style scoped>
.dropdown {
  position: relative;
}

.badge {
  background: red;
  color: white;
  font-size: 10px;
  border-radius: 50%;
  padding: 2px 6px;
  margin-left: 5px;
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: 40px;
  width: 250px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.dropdown-footer {
  border-top: 1px solid #eee;
  padding: 5px;
  text-align: center;
}
</style>