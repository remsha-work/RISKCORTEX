<template>
  <div class="risk-card">
    <div class="risk-top">
      <div>
        <div class="risk-title">{{ risk.title }}</div>
        <div class="risk-meta">
          <span>{{ risk.project }}</span>
          <span>•</span>
          <span>{{ risk.owner }}</span>
        </div>
      </div>

      <span class="level-pill" :class="levelClass">{{ risk.level }}</span>
    </div>

    <p class="risk-desc">{{ risk.description }}</p>

    <div class="score-row">
      <div>
        <div class="score-label">Score</div>
        <div class="score-value">{{ risk.score }}</div>
      </div>

      <div class="score-track">
        <div class="score-fill" :style="{ width: `${risk.score}%` }"></div>
      </div>
    </div>

    <div class="badge-row">
      <span class="mini-pill">{{ risk.status }}</span>
      <span class="mini-pill neutral">{{ risk.probability }}/10 × {{ risk.impact }}/10</span>
    </div>

    <div class="action-row">
      <button class="btn-link" @click="$emit('view', risk)">View</button>
      <button class="btn-link" @click="$emit('edit', risk)">Edit</button>
      <button class="btn-link danger" @click="$emit('delete', risk.id)">Delete</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Risk } from "@/models/risk";

const props = defineProps<{
  risk: Risk;
}>();

defineEmits<{
  (e: "view", risk: Risk): void;
  (e: "edit", risk: Risk): void;
  (e: "delete", id: string): void;
}>();

const levelClass = computed(() => {
  switch (props.risk.level) {
    case "Critical":
      return "critical";
    case "High":
      return "high";
    case "Medium":
      return "medium";
    default:
      return "low";
  }
});
</script>

<style scoped>
.risk-card {
  border-radius: 22px;
  padding: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.05);
}

.risk-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.risk-title {
  font-weight: 900;
  color: #0f172a;
  font-size: 1.02rem;
}

.risk-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  color: #64748b;
  font-size: 0.83rem;
  margin-top: 6px;
}

.risk-desc {
  margin: 12px 0 0;
  color: #475569;
  line-height: 1.6;
  font-size: 0.93rem;
}

.level-pill,
.mini-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 0.7rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 800;
}

.critical { background: rgba(239, 168, 68, 0.12); color: #b91c1c; }
.high { background: rgba(249, 115, 22, 0.12); color: #c2410c; }
.medium { background: rgba(234, 179, 8, 0.12); color: #a16207; }
.low { background: rgba(34, 197, 94, 0.12); color: #15803d; }

.score-row {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 12px;
  align-items: center;
}

.score-label {
  color: #64748b;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 800;
}

.score-value {
  font-size: 1.55rem;
  font-weight: 900;
  color: #0f172a;
}

.score-track {
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
}

.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.mini-pill {
  background: #eef2ff;
  color: #3730a3;
}

.mini-pill.neutral {
  background: #f1f5f9;
  color: #334155;
}

.action-row {
  display: flex;
  gap: 14px;
  margin-top: 16px;
}

.btn-link {
  border: none;
  background: transparent;
  color: #4f46e5;
  font-weight: 800;
  padding: 0;
}

.btn-link.danger {
  color: #dc2626;
}
</style>