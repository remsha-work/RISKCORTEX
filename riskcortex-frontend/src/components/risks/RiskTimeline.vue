<template>
  <div>
    <div class="head">
      <h4>Timeline</h4>
      <p>Recent risk activity in session order.</p>
    </div>

    <div v-if="!risks.length" class="empty-state">No recent risk activity yet.</div>

    <div v-else class="timeline">
      <div v-for="risk in risks" :key="risk.id" class="timeline-item">
        <div class="dot" :class="levelClass(risk.level)"></div>
        <div class="content">
          <strong>{{ risk.title }}</strong>
          <div class="muted">{{ risk.project }} • {{ risk.status }}</div>
          <div class="time">{{ formatDate(risk.updatedAt) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Risk, RiskLevel } from "@/models/risk";

const props = defineProps<{
  risks: Risk[];
}>();

const levelClass = (level: RiskLevel) => {
  switch (level) {
    case "Critical":
      return "critical";
    case "High":
      return "high";
    case "Medium":
      return "medium";
    default:
      return "low";
  }
};

const formatDate = (value: string) => {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};
</script>

<style scoped>
.head h4 {
  margin: 0;
  font-weight: 900;
  color: #0f172a;
}

.head p {
  margin: 4px 0 0;
  color: #64748b;
}

.empty-state {
  margin-top: 12px;
  padding: 14px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
}

.timeline {
  margin-top: 12px;
  display: grid;
  gap: 14px;
}

.timeline-item {
  display: grid;
  grid-template-columns: 14px 1fr;
  gap: 12px;
  align-items: start;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  margin-top: 6px;
}

.critical { background: #dc2626; }
.high { background: #f97316; }
.medium { background: #eab308; }
.low { background: #22c55e; }

.content strong {
  display: block;
  color: #0f172a;
}

.muted {
  color: #64748b;
  font-size: 0.88rem;
  margin-top: 4px;
}

.time {
  color: #94a3b8;
  font-size: 0.78rem;
  margin-top: 4px;
}
</style>