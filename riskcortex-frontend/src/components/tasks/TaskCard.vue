<template>
  <div
    class="task-card"
    :class="priorityClass"
    draggable="true"
    @dragstart="onDragStart"
    @click="goToDetails"
  >
    <!-- TOP ROW -->
    <div class="d-flex justify-content-between align-items-start gap-3">
      <div class="flex-grow-1">
        <div class="task-meta mb-2">
          <span class="task-badge" :class="priorityClass">
            {{ task.priority || "low" }}
          </span>
          <span class="task-id">#{{ task.id }}</span>
        </div>

        <h6 class="mb-2 task-title">
          {{ task.title }}
        </h6>
      </div>

      <button class="delete-btn" @click.stop="handleDelete" title="Delete task">
        ✕
      </button>
    </div>

    <!-- DESCRIPTION -->
    <p class="task-desc mb-3">
      {{ task.description || "No description available." }}
    </p>

    <!-- FOOTER -->
    <div class="task-footer">
      <div class="task-footer-item">
        <span class="footer-label">Status</span>
        <span class="footer-value">{{ formatStatus(task.status) }}</span>
      </div>

      <div class="task-footer-item">
        <span class="footer-label">Comments</span>
        <span class="footer-value">💬 {{ task.comments_count || 0 }}</span>
      </div>
    </div>

    <!-- PROGRESS BAR -->
    <div class="progress-track mt-3">
      <div class="progress-fill" :class="priorityClass"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from "vue";
import { useRouter } from "vue-router";

const props = defineProps<{
  task: any;
}>();

const emit = defineEmits<{
  (e: "deleted", id: number): void;
}>();

const router = useRouter();
const setDraggedTask = inject("setDraggedTask") as ((task: any) => void) | undefined;

const onDragStart = () => {
  setDraggedTask?.(props.task);
};

const goToDetails = () => {
  router.push(`/tasks/${props.task.id}`);
};

const handleDelete = async () => {
  const confirmDelete = confirm("Are you sure you want to delete this task?");
  if (!confirmDelete) return;

  try {
    await deleteTask(props.task.id);
    emit("deleted", props.task.id);
  } catch (error) {
    console.error("Delete failed:", error);
  }
};

const formatStatus = (status: string) => {
  if (!status) return "Unknown";
  if (status === "todo") return "To Do";
  if (status === "in_progress") return "In Progress";
  if (status === "done") return "Done";
  return status;
};

const priorityClass = computed(() => {
  const p = String(props.task?.priority || "").toLowerCase();
  if (p === "high") return "priority-high";
  if (p === "medium") return "priority-medium";
  if (p === "low") return "priority-low";
  return "priority-low";
});
</script>

<style scoped>
.task-card {
  border-radius: 20px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  cursor: grab;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.04);
  position: relative;
  overflow: hidden;
}

.task-card::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 5px;
  background: #cbd5e1;
}

.task-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 34px rgba(15, 23, 42, 0.10);
  border-color: #dbe4f0;
}

.task-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.task-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.task-id {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 700;
}

.task-title {
  font-size: 1rem;
  line-height: 1.35;
  font-weight: 800;
  color: #0f172a;
  cursor: pointer;
  margin-bottom: 0;
}

.task-title:hover {
  color: #2563eb;
}

.task-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: #64748b;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.delete-btn {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  border: 1px solid #fecaca;
  background: #fff;
  color: #dc2626;
  display: grid;
  place-items: center;
  font-size: 0.9rem;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: #fef2f2;
  border-color: #fca5a5;
  transform: scale(1.03);
}

.task-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}

.task-footer-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.footer-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #94a3b8;
  font-weight: 800;
}

.footer-value {
  font-size: 0.86rem;
  color: #334155;
  font-weight: 700;
}

.progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: #eef2f7;
  overflow: hidden;
}

.progress-fill {
  width: 42%;
  height: 100%;
  border-radius: 999px;
}

.priority-high::before {
  background: linear-gradient(180deg, #ef4444, #dc2626);
}

.priority-medium::before {
  background: linear-gradient(180deg, #f59e0b, #d97706);
}

.priority-low::before {
  background: linear-gradient(180deg, #10b981, #059669);
}

.priority-high .task-badge {
  background: #fef2f2;
  color: #b91c1c;
}

.priority-medium .task-badge {
  background: #fff7ed;
  color: #c2410c;
}

.priority-low .task-badge {
  background: #ecfdf5;
  color: #047857;
}

.priority-high .progress-fill {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.priority-medium .progress-fill {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.priority-low .progress-fill {
  background: linear-gradient(135deg, #10b981, #059669);
}
</style>