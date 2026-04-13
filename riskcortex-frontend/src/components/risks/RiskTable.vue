<template>
  <div class="table-responsive">
    <table class="table align-middle risk-table">
      <thead>
        <tr>
          <th>Risk</th>
          <th>Project</th>
          <th>Owner</th>
          <th>Level</th>
          <th>Status</th>
          <th>Score</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="risk in risks" :key="risk.id">
          <td>
            <div class="fw-bold">{{ risk.title }}</div>
            <div class="small text-muted">{{ risk.description }}</div>
          </td>
          <td>{{ risk.project }}</td>
          <td>{{ risk.owner }}</td>
          <td><span class="pill" :class="levelClass(risk.level)">{{ risk.level }}</span></td>
          <td><span class="pill" :class="statusClass(risk.status)">{{ risk.status }}</span></td>
          <td class="fw-bold">{{ risk.score }}</td>
          <td class="text-end">
            <button class="btn btn-sm btn-outline-primary me-2" @click="$emit('view', risk)">View</button>
            <button class="btn btn-sm btn-outline-secondary me-2" @click="$emit('edit', risk)">Edit</button>
            <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', risk.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Risk, RiskLevel, RiskStatus } from "@/models/risk";

defineProps<{
  risks: Risk[];
}>();

defineEmits<{
  (e: "view", risk: Risk): void;
  (e: "edit", risk: Risk): void;
  (e: "delete", id: string): void;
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

const statusClass = (status: RiskStatus) => {
  switch (status) {
    case "Closed":
      return "closed";
    case "Mitigated":
      return "mitigated";
    default:
      return "open";
  }
};
</script>

<style scoped>
.risk-table {
  margin-bottom: 0;
}

.risk-table thead th {
  border-bottom: 1px solid #e2e8f0;
  color: #64748b;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.pill {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.68rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 800;
}

.critical { background: rgba(239, 68, 68, 0.12); color: #b91c1c; }
.high { background: rgba(249, 115, 22, 0.12); color: #c2410c; }
.medium { background: rgba(234, 179, 8, 0.12); color: #a16207; }
.low { background: rgba(34, 197, 94, 0.12); color: #15803d; }
.open { background: rgba(59, 130, 246, 0.12); color: #1d4ed8; }
.mitigated { background: rgba(16, 185, 129, 0.12); color: #047857; }
.closed { background: rgba(148, 163, 184, 0.12); color: #475569; }
</style>