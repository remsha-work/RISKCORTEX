<template>
  <div class="col-12 col-lg-4">
    <div class="task-column" :class="columnClass" @dragover.prevent @drop="onDrop">
      <!-- HEADER -->
      <div class="column-header">
        <div class="d-flex align-items-center justify-content-between gap-3">
          <div>
            <h6 class="fw-bold mb-1 column-title">{{ title }}</h6>
            <div class="column-subtitle">
              {{ tasks.length }} {{ tasks.length === 1 ? "task" : "tasks" }}
            </div>
          </div>

          <div class="column-pill">
            {{ statusLabel }}
          </div>
        </div>
      </div>

      <!-- TASKS -->
      <div v-if="tasks.length > 0" class="task-list">
        <TaskCard
          v-for="task in tasks"
          :key="task.id"
          :task="task"
          @deleted="handleDelete"
        />
      </div>

      <!-- EMPTY STATE -->
      <div v-else class="empty-state">
        <div class="empty-icon">＋</div>
        <div class="empty-title">No tasks here</div>
        <div class="empty-text">Drag tasks into this column or create a new one.</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import TaskCard from "./TaskCard.vue";

const props = defineProps<{
  title: string;
  status: string;
  tasks: any[];
}>();

const emit = defineEmits<{
  (e: "dropTask", status: string): void;
  (e: "deleteTask", taskId: number): void;
}>();

const onDrop = () => {
  emit("dropTask", props.status);
};

const handleDelete = (taskId: number) => {
  emit("deleteTask", taskId);
};

const statusLabel = computed(() => {
  if (props.status === "todo") return "To Do";
  if (props.status === "in_progress") return "In Progress";
  if (props.status === "done") return "Done";
  return props.title;
});

const columnClass = computed(() => {
  if (props.status === "todo") return "todo-column";
  if (props.status === "in_progress") return "progress-column";
  if (props.status === "done") return "done-column";
  return "";
});
</script>

<style scoped>
.task-column {
  height: 100%;
  min-height: 70vh;
  border-radius: 24px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  background: #fff;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.task-column:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
}

.column-header {
  padding: 4px 4px 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid #eef2f7;
}

.column-title {
  color: #0f172a;
  font-size: 1rem;
  letter-spacing: -0.01em;
}

.column-subtitle {
  font-size: 0.82rem;
  color: #6b7280;
}

.column-pill {
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  color: #334155;
  font-size: 0.78rem;
  font-weight: 800;
  white-space: nowrap;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  margin-top: 8px;
  min-height: 220px;
  border: 1.5px dashed #cbd5e1;
  border-radius: 20px;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  color: #64748b;
}

.empty-icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: #eff6ff;
  color: #2563eb;
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 10px;
}

.empty-title {
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 6px;
}

.empty-text {
  font-size: 0.88rem;
  line-height: 1.5;
  max-width: 240px;
}

.todo-column {
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
}

.progress-column {
  background: linear-gradient(180deg, #ffffff 0%, #fffaf0 100%);
}

.done-column {
  background: linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%);
}

@media (max-width: 992px) {
  .task-column {
    min-height: auto;
  }
}
</style>