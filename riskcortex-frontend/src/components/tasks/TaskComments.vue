<template>
  <div class="comment-card">
    <div class="d-flex justify-content-between align-items-start gap-2">
      <div>
        <div class="comment-user">
          {{ comment.user_name || `User #${comment.user_id}` }}
        </div>
        <div class="comment-time">
          {{ formatDate(comment.created_at) }}
        </div>
      </div>

      <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', comment.id)">
        Delete
      </button>
    </div>

    <p class="comment-text mb-0">
      {{ comment.comment }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  comment: any
}>()

defineEmits<{
  (e: "delete", id: number): void
}>()

const formatDate = (value: string) => {
  if (!value) return "-"
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? value : d.toLocaleString()
}
</script>

<style scoped>
.comment-card {
  border: 1px solid #e2e8f0;
  background: #fff;
  border-radius: 14px;
  padding: 14px;
  transition: all 0.2s ease;
}

.comment-card:hover {
  border-color: #cbd5f5;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
}

.comment-user {
  font-weight: 700;
  color: #0f172a;
}

.comment-time {
  font-size: 12px;
  color: #64748b;
}

.comment-text {
  margin-top: 10px;
  color: #334155;
  line-height: 1.5;
  white-space: pre-wrap;
}
</style>