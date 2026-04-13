<template>
  <div class="row g-3">

    <TaskColumn
      title="To Do"
      status="todo"
      :tasks="board.todo"
      @dropTask="handleDrop"
      @deleteTask="handleDelete"
    />

    <TaskColumn
      title="In Progress"
      status="in_progress"
      :tasks="board.in_progress"
      @dropTask="handleDrop"
      @deleteTask="handleDelete"
    />

    <TaskColumn
      title="Done"
      status="done"
      :tasks="board.done"
      @dropTask="handleDrop"
      @deleteTask="handleDelete"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, provide } from "vue"
import TaskColumn from "./TaskColumn.vue"
import { getTaskBoard, updateTask, deleteTask } from "@/api/tasks"

const board = ref({
  todo: [],
  in_progress: [],
  done: []
})

const draggedTask = ref<any>(null)

/* ======================
   LOAD BOARD
====================== */
const loadBoard = async () => {
  const res = await getTaskBoard()

  board.value = {
    todo: res?.todo || [],
    in_progress: res?.in_progress || [],
    done: res?.done || []
  }
}

/* ======================
   DRAG HANDLER
====================== */
const setDraggedTask = (task: any) => {
  draggedTask.value = task
}

provide("setDraggedTask", setDraggedTask)

/* ======================
   DROP HANDLER
====================== */
const handleDrop = async (status: string) => {
  if (!draggedTask.value) return

  await updateTask(draggedTask.value.id, {
    ...draggedTask.value,
    status
  })

  await loadBoard()
}

/* ======================
   DELETE HANDLER
====================== */
const handleDelete = async (taskId: number) => {
  try {
    await deleteTask(taskId)
    await loadBoard()
  } catch (error) {
    console.error("Delete failed:", error)
  }
}

onMounted(loadBoard)
</script>

<style scoped>
.row {
  padding: 10px;
}

.task-column {
  transition: all 0.2s ease;
}

.task-column:hover {
  background: #eef2f7;
}
</style>