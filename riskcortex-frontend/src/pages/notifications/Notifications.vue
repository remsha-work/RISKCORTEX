<template>
  <div class="container-fluid py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h2 class="fw-bold mb-1">Notifications</h2>
        <p class="text-muted mb-0">
          Review alerts, mark them as read, and keep an eye on recent activity.
        </p>
      </div>

      <div class="d-flex align-items-center gap-2">
        <span class="badge bg-danger rounded-pill px-3 py-2">
          {{ unreadCount }} unread
        </span>

        <button class="btn btn-outline-primary" @click="loadData" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          Refresh
        </button>
      </div>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border" role="status"></div>
      <div class="mt-3 text-muted">Loading notifications...</div>
    </div>

    <div v-else class="row g-4">
      <div class="col-12 col-xl-8">
        <div class="card shadow-sm border-0 mb-4">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 class="fw-bold mb-1">Notification Feed</h5>
                <p class="text-muted small mb-0">Latest alerts for your account.</p>
              </div>

              <div class="btn-group btn-group-sm">
                <button
                  class="btn"
                  :class="filter === 'all' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="filter = 'all'"
                >
                  All
                </button>
                <button
                  class="btn"
                  :class="filter === 'unread' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="filter = 'unread'"
                >
                  Unread
                </button>
                <button
                  class="btn"
                  :class="filter === 'read' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="filter = 'read'"
                >
                  Read
                </button>
              </div>
            </div>

            <div v-if="filteredNotifications.length === 0" class="empty-box">
              No notifications to show.
            </div>

            <div v-else class="d-grid gap-3">
              <NotificationItem
                v-for="notification in filteredNotifications"
                :key="notification.id"
                :notification="notification"
                :marking="markingId === notification.id"
                @mark-read="handleMarkRead"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-4">
        <div class="card shadow-sm border-0 mb-4">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 class="fw-bold mb-1">Recent Activity</h5>
                <p class="text-muted small mb-0">A quick look at what changed recently.</p>
              </div>
            </div>

            <div v-if="activityLoading" class="text-muted small">
              Loading recent activity...
            </div>

            <div v-else-if="activityError" class="alert alert-warning py-2 mb-0">
              {{ activityError }}
            </div>

            <div v-else-if="activityItems.length > 0" class="d-grid gap-3">
              <div
                v-for="item in activityItems"
                :key="item.key"
                class="activity-item"
              >
                <div class="fw-semibold mb-1">
                  {{ item.title }}
                </div>
                <div class="text-muted small mb-1">
                  {{ item.description }}
                </div>
                <div v-if="item.time" class="text-muted tiny">
                  {{ item.time }}
                </div>
              </div>
            </div>

            <div v-else class="empty-box">
              No recent activity found.
            </div>
          </div>
        </div>

        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h5 class="fw-bold mb-2">Summary</h5>
            <div class="summary-row">
              <span>Total notifications</span>
              <strong>{{ notifications.length }}</strong>
            </div>
            <div class="summary-row">
              <span>Unread</span>
              <strong>{{ unreadCount }}</strong>
            </div>
            <div class="summary-row">
              <span>Read</span>
              <strong>{{ readCount }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="errorMessage" class="alert alert-danger mt-4 mb-0">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import NotificationItem from "@/components/notifications/NotificationItem.vue";

/* =========================
   TYPES
========================= */
type FilterType = "all" | "read" | "unread";

type NotificationType = {
  id: number;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

/* =========================
   STATE
========================= */
const notifications = ref<NotificationType[]>([]);
const activityItems = ref<
  {
    key: string;
    title: string;
    description: string;
    time?: string;
  }[]
>([]);

const loading = ref(false);
const activityLoading = ref(false);
const errorMessage = ref("");
const activityError = ref("");
const markingId = ref<number | null>(null);
const filter = ref<FilterType>("all");

/* =========================
   DUMMY NOTIFICATIONS
========================= */
const dummyNotifications: NotificationType[] = [
  {
    id: 1,
    title: "Task Assigned",
    message: "You have been assigned a new task: API Integration",
    is_read: false,
    created_at: "2026-04-01 10:00",
  },
  {
    id: 2,
    title: "Task Completed",
    message: "Task 'Dashboard UI' has been completed",
    is_read: true,
    created_at: "2026-04-01 12:30",
  },
  {
    id: 3,
    title: "New Comment",
    message: "A new comment was added to Risk #12",
    is_read: false,
    created_at: "2026-04-02 09:15",
  },
  {
    id: 4,
    title: "Team Update",
    message: "You were added to Team Alpha",
    is_read: true,
    created_at: "2026-04-02 14:45",
  },
];

/* =========================
   DUMMY ACTIVITY
========================= */
const dummyActivity = [
  {
    key: "1",
    title: "Task Updated",
    description: "Task 'Login Page' status changed to In Progress",
    time: "2 hours ago",
  },
  {
    key: "2",
    title: "Risk Created",
    description: "New risk added to Project Alpha",
    time: "5 hours ago",
  },
  {
    key: "3",
    title: "User Added",
    description: "New member added to Team Beta",
    time: "1 day ago",
  },
  {
    key: "4",
    title: "Project Created",
    description: "Project 'Risk Cortex' was created",
    time: "2 days ago",
  },
];

/* =========================
   COMPUTED
========================= */
const unreadCount = computed(
  () => notifications.value.filter((n) => !n.is_read).length
);

const readCount = computed(
  () => notifications.value.filter((n) => n.is_read).length
);

const filteredNotifications = computed(() => {
  if (filter.value === "read") {
    return notifications.value.filter((n) => n.is_read);
  }
  if (filter.value === "unread") {
    return notifications.value.filter((n) => !n.is_read);
  }
  return notifications.value;
});

/* =========================
   LOAD DATA (FAKE)
========================= */
const fetchNotifications = async () => {
  notifications.value = dummyNotifications;
};

const fetchActivity = async () => {
  activityItems.value = dummyActivity;
};

/* =========================
   LOAD ALL
========================= */
const loadData = async () => {
  loading.value = true;
  activityLoading.value = true;
  errorMessage.value = "";
  activityError.value = "";

  try {
    await Promise.all([fetchNotifications(), fetchActivity()]);
  } catch (error) {
    console.error("Error loading dummy data:", error);
    errorMessage.value = "Failed to load data.";
  } finally {
    loading.value = false;
    activityLoading.value = false;
  }
};

/* =========================
   MARK AS READ (LOCAL ONLY)
========================= */
const handleMarkRead = async (notificationId: number) => {
  markingId.value = notificationId;

  try {
    const target = notifications.value.find((n) => n.id === notificationId);
    if (target) {
      target.is_read = true;
    }
  } catch (error) {
    console.error("Error marking as read:", error);
  } finally {
    markingId.value = null;
  }
};

/* =========================
   INIT
========================= */
onMounted(loadData);
</script>

<style scoped>
.empty-box {
  border: 1px dashed #cbd5e1;
  border-radius: 1rem;
  padding: 1.25rem;
  color: #64748b;
  text-align: center;
  background: #f8fafc;
}

.activity-item {
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  padding: 1rem;
  background: #ffffff;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.55rem 0;
  border-bottom: 1px solid #eef2f7;
}

.summary-row:last-child {
  border-bottom: none;
}

.tiny {
  font-size: 0.78rem;
}
</style>