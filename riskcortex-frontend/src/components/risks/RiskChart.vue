<template>
  <div class="chart-grid">
    <div class="chart-card">
      <div class="chart-head">
        <div>
          <h4>Severity Mix</h4>
          <p>How exposure is distributed across the portfolio.</p>
        </div>
      </div>

      <div class="severity-list">
        <div v-for="item in severityItems" :key="item.label" class="severity-row">
          <div class="severity-label">
            <span class="dot" :class="item.class"></span>
            {{ item.label }}
          </div>
          <div class="severity-bar-track">
            <div class="severity-bar" :class="item.class" :style="{ width: `${item.percent}%` }"></div>
          </div>
          <div class="severity-value">{{ item.count }}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <div class="chart-head">
        <div>
          <h4>Risk Trend</h4>
          <p>Recent score movement based on last updates.</p>
        </div>
      </div>

      <svg viewBox="0 0 640 250" class="trend-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.02" />
          </linearGradient>
        </defs>

        <path :d="areaPath" fill="url(#trendFill)"></path>
        <polyline :points="linePoints" fill="none" stroke="#4f46e5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>

        <g v-for="point in points" :key="point.key">
          <circle :cx="point.x" :cy="point.y" r="6" fill="#fff" stroke="#4f46e5" stroke-width="4"></circle>
        </g>
      </svg>

      <div class="trend-footer">
        <span>Min {{ minScore }}</span>
        <span>Max {{ maxScore }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Risk } from "@/models/risk";

const props = defineProps<{
  risks: Risk[];
}>();

const sorted = computed(() =>
  [...props.risks].sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt))
);

const severityItems = computed(() => {
  const total = Math.max(props.risks.length, 1);
  const count = (label: Risk["level"]) => props.risks.filter((r) => r.level === label).length;

  const items = [
    { label: "Critical", count: count("Critical"), class: "critical" },
    { label: "High", count: count("High"), class: "high" },
    { label: "Medium", count: count("Medium"), class: "medium" },
    { label: "Low", count: count("Low"), class: "low" },
  ];

  return items.map((item) => ({
    ...item,
    percent: Math.round((item.count / total) * 100),
  }));
});

const points = computed(() => {
  const list = sorted.value.slice(-8);
  const width = 600;
  const height = 250;
  const padding = 20;

  const scores = list.map((risk) => risk.score);
  const max = Math.max(...scores, 100);
  const min = Math.min(...scores, 0);

  return list.map((risk, index) => {
    const x =
      list.length === 1
        ? width / 2
        : padding + (index * (width - padding * 2)) / (list.length - 1);

    const normalized = (risk.score - min) / Math.max(1, max - min);
    const y = height - padding - normalized * (height - padding * 2);

    return {
      key: risk.id,
      x,
      y,
      score: risk.score,
    };
  });
});

const linePoints = computed(() => points.value.map((p) => `${p.x},${p.y}`).join(" "));

const areaPath = computed(() => {
  const pts = points.value;
  if (!pts.length) return "";

  const startX = pts[0].x;
  const endX = pts[pts.length - 1].x;
  const baseY = 230;

  const top = pts.map((p) => `${p.x},${p.y}`).join(" ");
  return `M ${startX} ${baseY} L ${top} L ${endX} ${baseY} Z`;
});

const maxScore = computed(() => {
  const values = props.risks.map((r) => r.score);
  return values.length ? Math.max(...values) : 0;
});

const minScore = computed(() => {
  const values = props.risks.map((r) => r.score);
  return values.length ? Math.min(...values) : 0;
});
</script>

<style scoped>
.chart-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 16px;
}

.chart-card {
  border-radius: 22px;
  padding: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e2e8f0;
}

.chart-head h4 {
  margin: 0;
  font-weight: 900;
  color: #0f172a;
}

.chart-head p {
  margin: 4px 0 0;
  color: #64748b;
}

.severity-list {
  display: grid;
  gap: 14px;
  margin-top: 16px;
}

.severity-row {
  display: grid;
  grid-template-columns: 86px 1fr 38px;
  gap: 10px;
  align-items: center;
}

.severity-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  color: #0f172a;
  font-weight: 700;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.severity-bar-track {
  height: 12px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.severity-bar {
  height: 100%;
  border-radius: 999px;
}

.critical { background: #dc2626; }
.high { background: #f97316; }
.medium { background: #eab308; }
.low { background: #22c55e; }

.severity-value {
  text-align: right;
  font-weight: 900;
  color: #0f172a;
}

.trend-svg {
  width: 100%;
  height: 250px;
  display: block;
  margin-top: 8px;
}

.trend-footer {
  display: flex;
  justify-content: space-between;
  color: #64748b;
  font-size: 0.82rem;
  margin-top: 8px;
}

@media (max-width: 992px) {
  .chart-grid {
    grid-template-columns: 1fr;
  }
}
</style>