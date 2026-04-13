<template>
  <div class="task-details-page">
    <div class="container-fluid py-4">
      <div class="task-topbar d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <button class="btn btn-light task-back-btn" @click="goBack">
          ← Back to Tasks
        </button>

        <div class="d-flex gap-2">
          <button class="btn btn-outline-primary" @click="toggleEdit">
            {{ isEditing ? "Cancel Edit" : "Edit Task" }}
          </button>

          <button class="btn btn-danger" @click="handleDelete" :disabled="loading">
            Delete
          </button>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div v-if="loading" class="card shadow-sm border-0 task-card-shell">
            <div class="card-body p-4 text-muted">
              Loading task...
            </div>
          </div>

          <div v-else-if="!isEditing" class="card shadow-sm border-0 task-card-shell">
            <div class="card-body p-4">
              <div class="mb-4">
                <div class="task-eyebrow mb-1">Task Details</div>
                <h3 class="fw-bold mb-2">{{ task.title || "Untitled Task" }}</h3>
                <p class="text-muted mb-0">
                  {{ task.description || "No description provided." }}
                </p>
              </div>

              <div class="row g-3 mt-1">
                <div class="col-md-6">
                  <div class="info-box">
                    <span>Status</span>
                    <strong>{{ task.status || "-" }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Priority</span>
                    <strong>{{ task.priority || "-" }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Due Date</span>
                    <strong>{{ formatDate(task.due_date) }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Project</span>
                    <strong>{{ task.project_name || task.project_id || "-" }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Team</span>
                    <strong>{{ task.team_name || task.team_id || "-" }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Assigned To</span>
                    <strong>{{ task.assigned_user_name || task.assigned_to || "-" }}</strong>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="info-box">
                    <span>Created By</span>
                    <strong>{{ task.created_by_name || task.created_by || "-" }}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="card shadow-sm border-0 task-card-shell">
            <div class="card-body p-4">
              <div class="mb-3">
                <div class="task-eyebrow mb-1">Edit Task</div>
                <h3 class="fw-bold mb-1">Update task details</h3>
                <p class="text-muted mb-0">
                  Edit the existing task and keep the same record.
                </p>
              </div>

              <TaskForm
                :mode="'edit'"
                :initial-data="task"
                :loading="saving"
                @submit="handleUpdate"
                @cancel="cancelEdit"
              />
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card shadow-sm border-0 comments-shell">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="fw-bold mb-0">Comments</h5>
                <span class="comment-count">{{ comments.length }}</span>
              </div>

              <div class="comments-list mb-3">
                <div v-if="commentsLoading" class="text-muted small">
                  Loading comments...
                </div>

                <div v-else-if="comments.length === 0" class="text-muted">
                  No comments yet.
                </div>

                <TaskComments
                  v-for="comment in comments"
                  :key="comment.id"
                  :comment="comment"
                  @delete="handleDeleteComment"
                />
              </div>

              <div class="comment-form">
                <label class="form-label">Add Comment</label>
                <textarea
                  v-model="newComment"
                  class="form-control comment-textarea"
                  rows="3"
                  placeholder="Write something..."
                ></textarea>

                <button
                  class="btn btn-primary w-100 mt-3"
                  :disabled="commentSaving"
                  @click="addComment"
                >
                  {{ commentSaving ? "Posting..." : "Post Comment" }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import api from "@/api/api"
import TaskForm from "@/components/tasks/TaskForm.vue"
import TaskComments from "@/components/tasks/TaskComments.vue"
import {
  createComment,
  deleteComment,
  deleteTask,
  getTask,
  getTaskComments,
  updateTask
} from "@/api/tasks"

const route = useRoute()
const router = useRouter()

const taskId = Number(route.params.id)

const task = ref<any>({})
const comments = ref<any[]>([])
const users = ref<any[]>([])
const projects = ref<any[]>([])
const teams = ref<any[]>([])

const newComment = ref("")
const isEditing = ref(false)

const loading = ref(false)
const saving = ref(false)
const commentsLoading = ref(false)
const commentSaving = ref(false)

const currentUserId = ref<number | null>(null)

const usersMap = computed(() => {
  const map: Record<number, string> = {}
  users.value.forEach((u: any) => {
    map[Number(u.id)] = u.full_name || u.name || u.email || `User #${u.id}`
  })
  return map
})

const projectsMap = computed(() => {
  const map: Record<number, string> = {}
  projects.value.forEach((p: any) => {
    map[Number(p.id)] = p.name || `Project #${p.id}`
  })
  return map
})

const teamsMap = computed(() => {
  const map: Record<number, string> = {}
  teams.value.forEach((t: any) => {
    map[Number(t.id)] = t.name || `Team #${t.id}`
  })
  return map
})

const enrichTask = (data: any) => {
  return {
    ...data,
    project_name: data?.project_id ? projectsMap.value[Number(data.project_id)] : "",
    team_name: data?.team_id ? teamsMap.value[Number(data.team_id)] : "",
    assigned_user_name: data?.assigned_to ? usersMap.value[Number(data.assigned_to)] : "",
    created_by_name: data?.created_by ? usersMap.value[Number(data.created_by)] : ""
  }
}

const enrichComments = (items: any[]) => {
  return (items || []).map((c: any) => ({
    ...c,
    user_name: usersMap.value[Number(c.user_id)] || `User #${c.user_id}`
  }))
}

const goBack = () => {
  router.push("/tasks")
}

const loadMasters = async () => {
  try {
    const [usersRes, projectsRes, teamsRes] = await Promise.allSettled([
      api.get("/"),
      api.get("/projects/"),
      api.get("/teams/")
    ])

    if (usersRes.status === "fulfilled") {
      users.value = Array.isArray(usersRes.value.data) ? usersRes.value.data : []
    }

    if (projectsRes.status === "fulfilled") {
      projects.value = Array.isArray(projectsRes.value.data) ? projectsRes.value.data : []
    }

    if (teamsRes.status === "fulfilled") {
      teams.value = Array.isArray(teamsRes.value.data) ? teamsRes.value.data : []
    }
  } catch (error) {
    console.error("Failed to load master data:", error)
  }
}

const loadTask = async () => {
  loading.value = true
  try {
    const res = await getTask(taskId)
    task.value = enrichTask(res || {})
  } catch (error) {
    console.error("Failed to load task:", error)
    task.value = {}
  } finally {
    loading.value = false
  }
}

const loadComments = async () => {
  commentsLoading.value = true
  try {
    const res = await getTaskComments(taskId)
    comments.value = enrichComments(Array.isArray(res) ? res : [])
  } catch (error) {
    console.error("Failed to load comments:", error)
    comments.value = []
  } finally {
    commentsLoading.value = false
  }
}

const refreshAll = async () => {
  await loadMasters()
  await loadTask()
  await loadComments()
}

const toggleEdit = () => {
  isEditing.value = !isEditing.value
}

const cancelEdit = () => {
  isEditing.value = false
}

const handleUpdate = async (payload: any) => {
  saving.value = true
  try {
    await updateTask(taskId, payload)
    await loadTask()
    isEditing.value = false
  } catch (error) {
    console.error("Failed to update task:", error)
  } finally {
    saving.value = false
  }
}

const handleDelete = async () => {
  const ok = confirm("Delete this task?")
  if (!ok) return

  try {
    await deleteTask(taskId)
    router.push("/tasks")
  } catch (error) {
    console.error("Failed to delete task:", error)
  }
}

const addComment = async () => {
  const text = newComment.value.trim()
  if (!text) return

  commentSaving.value = true
  try {
    await createComment({
      task_id: taskId,
      user_id: currentUserId.value || 1,
      comment: text
    })

    newComment.value = ""
    await loadComments()
  } catch (error) {
    console.error("Failed to add comment:", error)
  } finally {
    commentSaving.value = false
  }
}

const handleDeleteComment = async (id: number) => {
  try {
    await deleteComment(id)
    await loadComments()
  } catch (error) {
    console.error("Failed to delete comment:", error)
  }
}

const formatDate = (value: string) => {
  if (!value) return "-"
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString()
}

onMounted(async () => {
  await refreshAll()
})
</script>

<style scoped>
.task-details-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafc 0%, #eef3f9 100%);
}

.task-topbar {
  padding: 4px 0 8px;
}

.task-back-btn {
  border-radius: 12px;
  font-weight: 700;
  padding: 10px 16px;
}

.task-card-shell,
.comments-shell {
  border-radius: 20px;
  overflow: hidden;
}

.task-eyebrow {
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 700;
  color: #64748b;
}

.info-box {
  border: 1px solid #e2e8f0;
  background: #fff;
  border-radius: 14px;
  padding: 14px;
}

.info-box span {
  display: block;
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
  font-weight: 600;
}

.info-box strong {
  color: #0f172a;
  font-size: 14px;
}

.comment-count {
  background: #e2e8f0;
  color: #0f172a;
  font-weight: 700;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
}

.comments-list {
  display: grid;
  gap: 12px;
  max-height: 460px;
  overflow: auto;
  padding-right: 4px;
}

.comment-textarea {
  border-radius: 12px;
  border-color: #dbe3ee;
  resize: vertical;
}

.btn-primary,
.btn-outline-primary,
.btn-danger {
  border-radius: 12px;
  font-weight: 700;
}
</style>