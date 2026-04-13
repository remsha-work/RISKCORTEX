<template>
  <div>
    <div class="head">
      <h4>Forecast</h4>
      <p>Expected risk pressure for the next checkpoints.</p>
    </div>

    <div v-if="!risk" class="empty-state">Select a risk to see its forecast.</div>

    <div v-else class="forecast-wrap">
      <div class="forecast-summary">
        <div class="forecast-score">{{ risk.score }}</div>
        <div class="forecast-text">{{ forecastLabel }}</div>
      </div>

      <div class="forecast-bars">
        <div v-for="item in forecast" :key="item.label" class="forecast-row">
          <span>{{ item.label }}</span>
          <div class="forecast-track">
            <div class="forecast-fill" :style="{ width: `${Math.min(item.value, 100)}%` }"></div>
          </div>
          <strong>{{ item.value }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Risk } from "@/models/risk";

const props = defineProps<{
  risk: Risk | null;
}>();

const forecast = computed(() => {
  if (!props.risk) return [];
  const base = props.risk.score;
  return [
    { label: "Now", value: base },
    { label: "+7d", value: Math.round(base * 1.08) },
    { label: "+14d", value: Math.round(base * 1.16) },
    { label: "+30d", value: Math.round(base * 1.24) },
  ];
});

const forecastLabel = computed(() => {
  if (!props.risk) return "";
  if (props.risk.score >= 81) return "Escalation likely";
  if (props.risk.score >= 56) return "Pressure rising";
  if (props.risk.score >= 26) return "Watch closely";
  return "Stable outlook";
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

.forecast-wrap {
  margin-top: 12px;
}

.forecast-summary {
  display: flex;
  align-items: center;
  gap: 14px;
}

.forecast-score {
  width: 74px;
  height: 74px;
  border-radius: 18px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 1.4rem;
}

.forecast-text {
  font-weight: 800;
  color: #0f172a;
}

.forecast-bars {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}

.forecast-row {
  display: grid;
  grid-template-columns: 44px 1fr 40px;
  gap: 10px;
  align-items: center;
}

.forecast-track {
  height: 10px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.forecast-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
}
</style>