<template>
  <div>
    <div class="head">
      <h4>Mitigation</h4>
      <p>Suggested actions to reduce exposure.</p>
    </div>

    <div v-if="!risk" class="empty-state">Select a risk to see mitigation steps.</div>

    <ul v-else class="mitigation-list">
      <li v-for="step in steps" :key="step">{{ step }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Risk } from "@/models/risk";

const props = defineProps<{
  risk: Risk | null;
}>();

const steps = computed(() => {
  if (!props.risk) return [];
  const base = [
    "Assign clear ownership and review dates.",
    "Track trigger conditions every week.",
    "Keep a fallback response ready.",
  ];

  if (props.risk.level === "Critical") {
    base.unshift("Escalate to leadership immediately.");
    base.push("Run daily mitigation checkpoints.");
  } else if (props.risk.level === "High") {
    base.unshift("Add active monitoring and alerting.");
  } else if (props.risk.level === "Medium") {
    base.unshift("Review status in each standup.");
  } else {
    base.unshift("Keep as a watch item in the board.");
  }

  return base;
});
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

.mitigation-list {
  margin: 14px 0 0;
  padding-left: 18px;
  color: #334155;
  display: grid;
  gap: 10px;
  line-height: 1.6;
}
</style>