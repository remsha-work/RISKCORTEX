<template>
  <div class="container-fluid tasks-page py-4">
    <!-- HERO HEADER -->
    <div class="tasks-hero card border-0 shadow-sm mb-4">
      <div class="card-body p-4 p-lg-5">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
          <div>
            <div class="eyebrow mb-2">Task Workspace</div>
            <h3 class="fw-bold mb-2 page-title">Tasks Board</h3>
            <p class="text-muted mb-0 page-subtitle">
              Manage, prioritize, and move tasks across the workflow in a clean Kanban view.
            </p>
          </div>

          <router-link to="/app/tasks/create" class="btn btn-primary btn-lg create-btn">
            + Create Task
          </router-link>
        </div>

        <div class="hero-meta mt-4">
          <div class="meta-pill">
            <span class="meta-dot todo-dot"></span>
            <span>To Do</span>
          </div>
          <div class="meta-pill">
            <span class="meta-dot progress-dot"></span>
            <span>In Progress</span>
          </div>
          <div class="meta-pill">
            <span class="meta-dot done-dot"></span>
            <span>Done</span>
          </div>
        </div>
      </div>
    </div>

    <!-- BOARD WRAPPER -->
    <div class="board-shell">
      <div class="row g-4 align-items-stretch kanban-row">
        <TaskColumn
          title="To Do"
          status="todo"
          :tasks="board.todo"
          @dropTask="handleDrop"
        />

        <TaskColumn
          title="In Progress"
          status="in_progress"
          :tasks="board.in_progress"
          @dropTask="handleDrop"
        />

        <TaskColumn
          title="Done"
          status="done"
          :tasks="board.done"
          @dropTask="handleDrop"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, provide } from "vue";
import TaskColumn from "@/components/tasks/TaskColumn.vue";

/* ---------------- HARD-CODED TASK BOARD ---------------- */
const board = ref({
  todo: [
    { id: 1, title: "Design database schema", status: "todo" },
    { id: 2, title: "Create API structure", status: "todo" },
    { id: 3, title: "Define authentication flow", status: "todo" },
  ],
  in_progress: [
    { id: 4, title: "Build login page", status: "in_progress" },
    { id: 5, title: "Develop task service", status: "in_progress" },
    { id: 6, title: "Setup routing guards", status: "in_progress" },
  ],
  done: [
    { id: 7, title: "Project setup completed", status: "done" },
    { id: 8, title: "Initial UI design", status: "done" },
    { id: 9, title: "Install dependencies", status: "done" },
    { id: 10, title: "Configure linting", status: "done" },
  ],
});

/* ---------------- DRAG LOGIC ---------------- */
const draggedTask = ref<any>(null);

/* Called from TaskColumn when drag starts */
const setDraggedTask = (task: any) => {
  draggedTask.value = task;
};

/* Handle drop into another column */
const handleDrop = (newStatus: string) => {
  if (!draggedTask.value) return;

  // Remove from current column
  Object.keys(board.value).forEach((key) => {
    board.value[key as keyof typeof board.value] = board.value[
      key as keyof typeof board.value
    ].filter((t) => t.id !== draggedTask.value.id);
  });

  // Add to new column
  board.value[newStatus as keyof typeof board.value].push({
    ...draggedTask.value,
    status: newStatus,
  });

  draggedTask.value = null;
};

/* Provide drag function to child components */
provide("setDraggedTask", setDraggedTask);

/* ---------------- INIT ---------------- */
onMounted(() => {
  console.log("Task Board Loaded (Hardcoded Mode)");
});
</script>

<style scoped>
.tasks-page {
  min-height: 100%;
}

.tasks-hero {
  border-radius: 24px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 100%);
  overflow: hidden;
  position: relative;
}

.tasks-hero::after {
  content: "";
  position: absolute;
  inset: auto -80px -80px auto;
  width: 220px;
  height: 220px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, rgba(37, 99, 235, 0) 70%);
  pointer-events: none;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2563eb;
  background: #eff6ff;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
}

.page-title {
  font-size: clamp(1.7rem, 2.4vw, 2.4rem);
  color: #0f172a;
}

.page-subtitle {
  max-width: 640px;
  line-height: 1.6;
  font-size: 0.98rem;
}

.create-btn {
  border-radius: 16px;
  padding-left: 1.15rem;
  padding-right: 1.15rem;
  box-shadow: 0 14px 28px rgba(37, 99, 235, 0.18);
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.7rem 1rem;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  color: #334155;
  font-weight: 600;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.04);
}

.meta-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  display: inline-block;
}

.todo-dot {
  background: #3b82f6;
}

.progress-dot {
  background: #f59e0b;
}

.done-dot {
  background: #10b981;
}

.board-shell {
  background: linear-gradient(180deg, #f8fafc 0%, #eef4ff 100%);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 18px;
  box-shadow: 0 18px 35px rgba(15, 23, 42, 0.06);
}

.kanban-row {
  min-height: calc(100vh - 260px);
  align-items: stretch;
}

.kanban-row > :deep(*) {
  display: flex;
}

@media (max-width: 992px) {
  .board-shell {
    padding: 14px;
    border-radius: 22px;
  }

  .kanban-row {
    min-height: auto;
  }
}
</style>