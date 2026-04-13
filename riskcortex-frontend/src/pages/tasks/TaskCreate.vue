<template>
  <div class="task-page">
    <div class="task-page-shell">
      <div class="task-topbar">
        <button class="btn btn-light task-back-btn" @click="goBack">
          ← Back to Tasks
        </button>

        <span class="task-mode-badge" :class="{ edit: isEditMode }">
          {{ isEditMode ? "Edit Task" : "Create Task" }}
        </span>
      </div>

      <div class="task-hero card border-0 shadow-sm mb-4">
        <div class="card-body d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <p class="task-eyebrow mb-1">Task Workspace</p>
            <h3 class="fw-bold mb-2">
              {{ isEditMode ? "Update Task" : "Create a New Task" }}
            </h3>
            <p class="text-muted mb-0">
              Select the project, team, and assignee from live backend data.
            </p>
          </div>

          <div class="task-hero-chip">
            <div class="chip-label">System</div>
            <div class="chip-value">FastAPI + Vue</div>
          </div>
        </div>
      </div>

      <div class="task-form-card card border-0 shadow-sm">
        <div class="card-body p-4">
          <div v-if="loadingTask" class="task-loading-box">
            Loading task...
          </div>

          <TaskForm
            v-else
            :mode="isEditMode ? 'edit' : 'create'"
            :initial-data="initialData"
            :loading="saving"
            @submit="handleSubmit"
            @cancel="goBack"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import TaskForm from "@/components/tasks/TaskForm.vue";

const route = useRoute();
const router = useRouter();

/* ---------------- STATE ---------------- */
const saving = ref(false);
const loadingTask = ref(false);
const initialData = ref<any>(null);

/* ---------------- LOCAL STORAGE KEY ---------------- */
const STORAGE_KEY = "tasks";

/* ---------------- COMPUTED ---------------- */
const taskId = computed(() => {
  const raw = route.params.id;
  const id = Array.isArray(raw) ? raw[0] : raw;
  return id ? Number(id) : 0;
});

const isEditMode = computed(() => taskId.value > 0);

/* ---------------- LOCAL STORAGE HELPERS ---------------- */
const getAllTasks = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const saveAllTasks = (tasks: any[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

/* ---------------- LOAD TASK (EDIT MODE) ---------------- */
const loadTask = async () => {
  if (!isEditMode.value) return;

  loadingTask.value = true;

  try {
    const tasks = getAllTasks();
    const task = tasks.find((t: any) => t.id === taskId.value);

    if (task) {
      initialData.value = task;
    } else {
      console.warn("Task not found in localStorage");
    }
  } catch (error) {
    console.error("Failed to load task:", error);
  } finally {
    loadingTask.value = false;
  }
};

/* ---------------- HANDLE SUBMIT ---------------- */
const handleSubmit = async (payload: any) => {
  saving.value = true;

  try {
    const tasks = getAllTasks();

    if (isEditMode.value) {
      // UPDATE TASK
      const updatedTasks = tasks.map((t: any) =>
        t.id === taskId.value ? { ...t, ...payload } : t
      );

      saveAllTasks(updatedTasks);
    } else {
      // CREATE TASK
      const newTask = {
        id: Date.now(), // simple unique ID
        ...payload,
      };

      tasks.push(newTask);
      saveAllTasks(tasks);
    }

    router.push("/app/tasks");
  } catch (error) {
    console.error("Failed to save task:", error);
  } finally {
    saving.value = false;
  }
};

/* ---------------- NAVIGATION ---------------- */
const goBack = () => {
  router.push("/app/tasks");
};

/* ---------------- INIT ---------------- */
onMounted(loadTask);
</script>

<style scoped>
.task-page {
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(180deg, #f7f9fc 0%, #eef3f9 100%);
}

.task-page-shell {
  max-width: 1100px;
  margin: 0 auto;
}

.task-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  gap: 12px;
}

.task-back-btn {
  border-radius: 12px;
  font-weight: 600;
  padding: 10px 16px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
}

.task-mode-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  background: #e2e8f0;
}

.task-mode-badge.edit {
  background: #dbeafe;
  color: #1d4ed8;
}

.task-hero {
  border-radius: 20px;
  overflow: hidden;
}

.task-eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
}

.task-hero-chip {
  min-width: 150px;
  border-radius: 16px;
  padding: 14px 16px;
  background: #0f172a;
  color: #fff;
}

.chip-label {
  font-size: 12px;
  opacity: 0.75;
  margin-bottom: 4px;
}

.chip-value {
  font-weight: 700;
  font-size: 15px;
}

.task-form-card {
  border-radius: 20px;
}

.task-loading-box {
  padding: 18px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #475569;
  font-weight: 600;
}

@media (max-width: 768px) {
  .task-page {
    padding: 14px;
  }

  .task-topbar {
    flex-direction: column;
    align-items: stretch;
  }

  .task-hero-chip {
    width: 100%;
  }
}
</style>