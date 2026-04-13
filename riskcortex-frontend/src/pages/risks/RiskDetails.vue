<template>
  <div class="risk-page">
    <section class="risk-hero" v-if="risk">
      <div class="hero-copy">
        <div class="eyebrow">Risk Workspace</div>
        <h1>{{ risk.title }}</h1>
        <p>{{ risk.description }}</p>

        <div class="hero-actions">
          <button class="btn btn-primary-custom" @click="goEdit">Edit Risk</button>
          <button class="btn btn-soft" @click="goBack">← Back to Risks</button>
        </div>
      </div>

      <div class="hero-panel">
        <div class="hero-panel-title">Snapshot</div>
        <div class="snapshot-grid">
          <div class="snapshot-item">
            <span>Project</span>
            <strong>{{ risk.project }}</strong>
          </div>
          <div class="snapshot-item">
            <span>Owner</span>
            <strong>{{ risk.owner }}</strong>
          </div>
          <div class="snapshot-item">
            <span>Level</span>
            <strong>{{ risk.level }}</strong>
          </div>
          <div class="snapshot-item">
            <span>Status</span>
            <strong>{{ risk.status }}</strong>
          </div>
        </div>
      </div>
    </section>

    <section v-else class="panel not-found">
      <h2>Risk not found</h2>
      <p>The selected risk does not exist in the current session.</p>
      <button class="btn btn-primary-custom" @click="goBack">Go Back</button>
    </section>

    <section v-if="risk" class="details-grid">
      <div class="panel">
        <h3 class="section-title">Overview</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span>Score</span>
            <strong>{{ risk.score }}</strong>
          </div>
          <div class="detail-item">
            <span>Probability</span>
            <strong>{{ risk.probability }}/10</strong>
          </div>
          <div class="detail-item">
            <span>Impact</span>
            <strong>{{ risk.impact }}/10</strong>
          </div>
          <div class="detail-item">
            <span>Updated</span>
            <strong>{{ formatDate(risk.updatedAt) }}</strong>
          </div>
        </div>

        <div class="info-block">
          <h4>Mitigation Plan</h4>
          <p>{{ risk.mitigationPlan }}</p>
        </div>

        <div class="tag-row" v-if="risk.tags?.length">
          <span class="tag-pill" v-for="tag in risk.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>

      <div class="panel">
        <RiskForecast :risk="risk" />
      </div>

      <div class="panel">
        <RiskMitigation :risk="risk" />
      </div>

      <div class="panel">
        <RiskHypothesis :risk="risk" />
      </div>
    </section>

    <section v-if="risk" class="panel mt-panel">
      <RiskTimeline :risks="recentRisks" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import RiskForecast from "@/components/risks/RiskForecast.vue";
import RiskMitigation from "@/components/risks/RiskMitigation.vue";
import RiskHypothesis from "@/components/risks/RiskHypothesis.vue";
import RiskTimeline from "@/components/risks/RiskTimeline.vue";
import { riskStore } from "@/stores/riskStore";
import type { Risk } from "@/models/risk";

const route = useRoute();
const router = useRouter();

const riskId = computed(() => String(route.params.id || ""));

const risk = computed<Risk | null>(() => {
  return riskStore.state.risks.find((item) => item.id === riskId.value) ?? null;
});

const recentRisks = computed(() =>
  [...riskStore.state.risks]
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 6)
);

const goBack = () => {
  router.push("/app/risks");
};

const goEdit = () => {
  if (!risk.value) return;
  router.push(`/app/risks/${risk.value.id}/edit`);
};

const formatDate = (value: string) => {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

onMounted(() => {
  riskStore.loadRisks();
  if (risk.value) {
    riskStore.selectRisk(risk.value.id);
  }
});
</script>

<style scoped>
.risk-page {
  min-height: 100vh;
  padding: 22px;
  background:
    radial-gradient(circle at top left, rgba(99, 102, 241, 0.16), transparent 28%),
    radial-gradient(circle at top right, rgba(16, 185, 129, 0.12), transparent 24%),
    linear-gradient(180deg, #0f172a 0%, #111827 36%, #f8fafc 36%, #eef2ff 100%);
}

.risk-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(280px, 0.8fr);
  gap: 20px;
  padding: 28px;
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.88)),
    linear-gradient(135deg, #1d4ed8, #9333ea);
  color: #fff;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
  margin-bottom: 18px;
}

.hero-copy h1 {
  margin: 10px 0 12px;
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  line-height: 1.05;
  font-weight: 900;
}

.hero-copy p {
  max-width: 68ch;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.75;
  margin: 0;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.8rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  font-weight: 800;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.hero-panel {
  padding: 20px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(16px);
}

.hero-panel-title {
  font-weight: 800;
  margin-bottom: 16px;
  color: #fff;
}

.snapshot-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.snapshot-item {
  padding: 14px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
}

.snapshot-item span {
  display: block;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.7);
}

.snapshot-item strong {
  display: block;
  margin-top: 8px;
  color: #fff;
  font-weight: 900;
}

.details-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.65fr) minmax(280px, 0.65fr) minmax(280px, 0.65fr);
  gap: 18px;
  align-items: start;
}

.panel {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06);
  padding: 20px;
}

.section-title {
  margin: 0 0 16px;
  font-size: 1.05rem;
  font-weight: 900;
  color: #0f172a;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.detail-item {
  padding: 14px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.detail-item span {
  display: block;
  font-size: 0.8rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 800;
}

.detail-item strong {
  display: block;
  margin-top: 8px;
  color: #0f172a;
  font-weight: 900;
}

.info-block {
  margin-top: 18px;
  padding: 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
}

.info-block h4 {
  margin: 0 0 10px;
  font-weight: 900;
  color: #0f172a;
}

.info-block p {
  margin: 0;
  color: #475569;
  line-height: 1.7;
  white-space: pre-line;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.tag-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.38rem 0.7rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-size: 0.76rem;
  font-weight: 800;
}

.not-found {
  text-align: center;
}

.not-found h2 {
  margin: 0 0 8px;
  font-weight: 900;
  color: #0f172a;
}

.not-found p {
  color: #64748b;
  margin-bottom: 16px;
}

.mt-panel {
  margin-top: 18px;
}

.btn-primary-custom {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 0.9rem 1.15rem;
  font-weight: 800;
  box-shadow: 0 16px 26px rgba(79, 70, 229, 0.24);
}

.btn-soft {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  padding: 0.9rem 1.15rem;
  font-weight: 800;
}

@media (max-width: 1280px) {
  .risk-hero,
  .details-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .risk-page {
    padding: 14px;
  }

  .detail-grid,
  .snapshot-grid {
    grid-template-columns: 1fr;
  }

  .risk-hero {
    gap: 14px;
  }
}
</style>