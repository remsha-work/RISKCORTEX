<template>
  <div class="notification-item" :class="{ unread: !notification.is_read }">
    <div class="d-flex justify-content-between align-items-start gap-3">
      <div class="flex-grow-1">
        <div class="d-flex align-items-center gap-2 mb-2">
          <span
            class="status-dot"
            :class="notification.is_read ? 'status-read' : 'status-unread'"
          ></span>
          <h6 class="mb-0 fw-bold">{{ notification.title || "Notification" }}</h6>
          <span v-if="!notification.is_read" class="badge bg-primary">Unread</span>
        </div>

        <p class="mb-2 text-muted notification-message">
          {{ notification.message || "No message available." }}
        </p>

        <div class="small text-muted">
          {{ formatNotificationTime(notification.created_at) }}
        </div>
      </div>

      <button
        v-if="!notification.is_read"
        class="btn btn-outline-primary btn-sm"
        :disabled="marking"
        @click="$emit('mark-read', notification.id)"
      >
        <span v-if="marking" class="spinner-border spinner-border-sm me-2"></span>
        Mark as read
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

/* =========================
   PROPS
========================= */
const props = defineProps<{
  notification: any;
  marking?: boolean;
}>();

defineEmits<{
  (e: "mark-read", id: number): void;
}>();

/* =========================
   FAKE TIME FORMATTER (NO API)
========================= */
const formatNotificationTime = (date: string) => {
  if (!date) return "Just now";

  const now = new Date();
  const created = new Date(date);

  if (isNaN(created.getTime())) {
    return date; // fallback if string is already formatted
  }

  const diff = Math.floor((now.getTime() - created.getTime()) / 1000);

  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

/* =========================
   NORMALIZED DATA (SAFE)
========================= */
const notificationData = computed(() => ({
  id: props.notification?.id || 0,
  title: props.notification?.title || "Notification",
  message: props.notification?.message || "No message available.",
  is_read: props.notification?.is_read ?? false,
  created_at: props.notification?.created_at || new Date().toISOString(),
}));
</script>

<style scoped>
.notification-item {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.25rem;
  padding: 1rem 1.25rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.notification-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 0.75rem 1.5rem rgba(15, 23, 42, 0.08);
}

.notification-item.unread {
  border-left: 4px solid #2563eb;
  background: #f8fbff;
}

.notification-message {
  white-space: pre-wrap;
  line-height: 1.5;
}

.status-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 999px;
  display: inline-block;
}

.status-unread {
  background: #2563eb;
}

.status-read {
  background: #9ca3af;
}
</style>