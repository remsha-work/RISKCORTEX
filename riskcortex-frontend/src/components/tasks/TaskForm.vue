<template>
  <form class="task-form" @submit.prevent="submitForm">
    <div class="task-form-grid">
      <div class="task-form-main">
        <div class="form-section card border-0 shadow-sm">
          <div class="card-body p-4">
            <div class="section-head mb-4">
              <h5 class="fw-bold mb-1">{{ mode === "edit" ? "Edit Task" : "Task Information" }}</h5>
              <p class="text-muted mb-0">Fill in the task details carefully.</p>
            </div>

            <div class="row g-3">
              <div class="col-lg-8">
                <label class="form-label">Title *</label>
                <input
                  v-model="form.title"
                  type="text"
                  class="form-control task-input"
                  placeholder="Enter task title"
                  required
                />
              </div>

              <div class="col-lg-4">
                <label class="form-label">Priority *</label>
                <select v-model="form.priority" class="form-select task-input" required>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div class="col-12">
                <label class="form-label">Description</label>
                <textarea
                  v-model="form.description"
                  class="form-control task-input"
                  rows="4"
                  placeholder="Enter task description"
                />
              </div>

              <div class="col-md-6">
                <label class="form-label">Project *</label>
                <select v-model="form.project_id" class="form-select task-input" required>
                  <option value="" disabled>Select project</option>
                  <option
                    v-for="project in projects"
                    :key="project.value"
                    :value="project.value"
                  >
                    {{ project.label }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">Team</label>
                <select v-model="form.team_id" class="form-select task-input">
                  <option value="" disabled>Select team</option>
                  <option
                    v-for="team in teams"
                    :key="team.value"
                    :value="team.value"
                  >
                    {{ team.label }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">Assign To</label>
                <select v-model="form.assigned_to" class="form-select task-input">
                  <option value="" disabled>Select user</option>
                  <option
                    v-for="user in users"
                    :key="user.value"
                    :value="user.value"
                  >
                    {{ user.label }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">Due Date</label>
                <input
                  v-model="form.due_date"
                  type="date"
                  class="form-control task-input"
                />
              </div>

              <div class="col-md-6">
                <label class="form-label">Status</label>
                <select v-model="form.status" class="form-select task-input">
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">Created By</label>
                <input
                  v-model="createdByLabel"
                  type="text"
                  class="form-control task-input"
                  disabled
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="task-form-side">
        <div class="card border-0 shadow-sm side-card mb-3">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3">Quick Guide</h6>
            <ul class="side-list mb-0">
              <li>Use the project to link the task to a real workstream.</li>
              <li>Assign the team and user so ownership is clear.</li>
              <li>Set a due date and priority before saving.</li>
            </ul>
          </div>
        </div>

        <div class="card border-0 shadow-sm side-card">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3">Actions</h6>

            <div class="d-grid gap-2">
              <button type="submit" class="btn btn-primary btn-lg" :disabled="loading || optionLoading">
                <span v-if="loading">
                  {{ mode === "edit" ? "Updating..." : "Creating..." }}
                </span>
                <span v-else>
                  {{ mode === "edit" ? "Update Task" : "Create Task" }}
                </span>
              </button>

              <button type="button" class="btn btn-light btn-lg" @click="$emit('cancel')">
                Cancel
              </button>
            </div>

            <div v-if="optionLoading" class="small text-muted mt-3">
              Loading projects, teams and users...
            </div>

            <div v-if="optionError" class="alert alert-warning mt-3 mb-0">
              {{ optionError }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

type Mode = "create" | "edit"

interface TaskFormData {
  title: string
  description: string
  project_id: number | string | null
  team_id: number | string | null
  assigned_to: number | string | null
  priority: string
  status: string
  due_date: string
  created_by: number | string | null
}

const props = withDefaults(
  defineProps<{
    initialData?: Record<string, any> | null
    mode?: Mode
    loading?: boolean
  }>(),
  {
    initialData: null,
    mode: "create",
    loading: false
  }
)

const emit = defineEmits<{
  (e: "submit", payload: Record<string, any>): void
  (e: "cancel"): void
}>()

/* ---------------- FORM ---------------- */
const form = reactive<TaskFormData>({
  title: "",
  description: "",
  project_id: "",
  team_id: "",
  assigned_to: "",
  priority: "medium",
  status: "todo",
  due_date: "",
  created_by: ""
})

/* ---------------- FAKE DATA ---------------- */
const projects = ref([
  { label: "Project Alpha", value: 1 },
  { label: "Project Beta", value: 2 },
  { label: "Project Gamma", value: 3 },
  { label: "Project Delta", value: 4 },
  { label: "Project Omega", value: 5 },
  { label: "Project X", value: 6 },
  { label: "Project Y", value: 7 },
  { label: "Project Z", value: 8 }
])

const teams = ref([
  { label: "Frontend Team", value: 1 },
  { label: "Backend Team", value: 2 },
  { label: "QA Team", value: 3 },
  { label: "DevOps Team", value: 4 },
  { label: "Mobile Team", value: 5 },
  { label: "Design Team", value: 6 },
  { label: "Support Team", value: 7 },
  { label: "AI Team", value: 8 }
])

const users = ref([
  { label: "John Doe", value: 1 },
  { label: "Jane Smith", value: 2 },
  { label: "Mike Johnson", value: 3 },
  { label: "Sarah Lee", value: 4 },
  { label: "David Brown", value: 5 },
  { label: "Emily Davis", value: 6 },
  { label: "Chris Wilson", value: 7 },
  { label: "Anna Taylor", value: 8 }
])

/* ---------------- USER ---------------- */
const currentUserId = ref<number | null>(1)

/* ---------------- HELPERS ---------------- */
const mode = computed(() => props.mode)

const toNumberOrEmpty = (value: any) => {
  const n = Number(value)
  return Number.isNaN(n) ? "" : n
}

const toDateInput = (value: any) => {
  if (!value) return ""
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10)
}

const toPayloadDate = (dateValue: string) => {
  return dateValue ? `${dateValue}T00:00:00.000Z` : null
}

/* ---------------- SYNC ---------------- */
const syncForm = () => {
  const data = props.initialData

  if (!data) {
    form.title = ""
    form.description = ""
    form.project_id = ""
    form.team_id = ""
    form.assigned_to = ""
    form.priority = "medium"
    form.status = "todo"
    form.due_date = ""
    form.created_by = currentUserId.value || ""
    return
  }

  form.title = data.title || ""
  form.description = data.description || ""
  form.project_id = toNumberOrEmpty(data.project_id)
  form.team_id = toNumberOrEmpty(data.team_id)
  form.assigned_to = toNumberOrEmpty(data.assigned_to)
  form.priority = data.priority || "medium"
  form.status = data.status || "todo"
  form.due_date = toDateInput(data.due_date)
  form.created_by = data.created_by || currentUserId.value || ""
}

watch(
  () => props.initialData,
  () => syncForm(),
  { immediate: true, deep: true }
)

/* ---------------- PAYLOAD ---------------- */
const buildPayload = () => {
  return {
    title: form.title.trim(),
    description: form.description?.trim() || "",
    project_id: Number(form.project_id),
    team_id: form.team_id ? Number(form.team_id) : null,
    assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
    priority: form.priority,
    status: form.status,
    due_date: toPayloadDate(form.due_date),
    created_by: Number(form.created_by || currentUserId.value)
  }
}

/* ---------------- SUBMIT ---------------- */
const submitForm = () => {
  emit("submit", buildPayload())
}

/* ---------------- FIX: CANCEL + BACK BUTTON ---------------- */
const goToTasks = () => {
  // ALWAYS go to task page (not landing)
  router.push("/app/tasks")
}

const handleCancel = () => {
  router.replace({ path: "/app/tasks" }) // ✅ use replace (prevents fallback issues)
  emit("cancel")
}

/* ---------------- INIT ---------------- */
onMounted(() => {
  syncForm()
})
</script>

<style scoped>
.task-form {
  width: 100%;
}

.task-form-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.9fr) minmax(280px, 0.9fr);
  gap: 20px;
}

.form-section,
.side-card {
  border-radius: 18px;
  overflow: hidden;
}

.section-head h5 {
  font-size: 1.05rem;
}

.task-input {
  border-radius: 12px;
  padding: 11px 14px;
  border: 1px solid #dbe3ee;
  box-shadow: none;
}

.task-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 0.2rem rgba(79, 70, 229, 0.12);
}

.form-label {
  font-weight: 600;
  margin-bottom: 8px;
  color: #334155;
}

.side-list {
  padding-left: 18px;
  color: #475569;
}

.side-list li {
  margin-bottom: 10px;
}

.btn-primary {
  border-radius: 12px;
  font-weight: 700;
  padding: 12px 16px;
}

.btn-light {
  border-radius: 12px;
  font-weight: 700;
  padding: 12px 16px;
}

@media (max-width: 992px) {
  .task-form-grid {
    grid-template-columns: 1fr;
  }
}
</style>