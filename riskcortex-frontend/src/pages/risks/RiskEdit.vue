<template>
  <div class="risk-page">
    <section class="risk-hero">
      <div>
        <div class="eyebrow">Risk Workspace</div>
        <h1>Edit Risk</h1>
        <p>
          Update the selected risk with the same enterprise styling and session-backed behavior.
        </p>
      </div>

      <div class="hero-actions">
        <button class="btn btn-soft" @click="goBack">← Back to Risks</button>
      </div>
    </section>

    <section v-if="!risk" class="panel not-found">
      <h2>Risk not found</h2>
      <p>The selected risk is not available in the current session.</p>
      <button class="btn btn-primary-custom" @click="goBack">Go Back</button>
    </section>

    <section v-else class="content-grid">
      <div class="panel">
        <RiskForm
          mode="edit"
          :risk="risk"
          :loading="saving"
          :projects="projectOptions"
          :owners="ownerOptions"
          @submit="submitRisk"
          @cancel="goBack"
        />
      </div>

      <aside class="side-column">
        <div class="panel">
          <h3 class="side-title">Editing Snapshot</h3>
          <p class="side-copy">
            Make your update and the score will recalculate automatically using the frontend engine.
          </p>

          <div class="snapshot-box">
            <div><span>Score</span><strong>{{ risk.score }}</strong></div>
            <div><span>Level</span><strong>{{ risk.level }}</strong></div>
            <div><span>Status</span><strong>{{ risk.status }}</strong></div>
          </div>
        </div>

        <div class="panel">
          <RiskMitigation :risk="risk" />
        </div>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import RiskForm from "@/components/risks/RiskForm.vue";
import RiskMitigation from "@/components/risks/RiskMitigation.vue";
import { riskStore } from "@/stores/riskStore";
import type { Risk, RiskInput } from "@/models/risk";

const route = useRoute();
const router = useRouter();
const saving = ref(false);

const riskId = computed(() => String(route.params.id || ""));

const risk = computed<Risk | null>(() => {
  return riskStore.state.risks.find((item) => item.id === riskId.value) ?? null;
});

const projectOptions = [
  { label: "E-Commerce Platform", value: "E-Commerce Platform" },
  { label: "AI Dashboard System", value: "AI Dashboard System" },
  { label: "Mobile Banking App", value: "Mobile Banking App" },
  { label: "Risk Intelligence", value: "Risk Intelligence" },
];

const ownerOptions = [
  { label: "Alice Johnson", value: "Alice Johnson" },
  { label: "Bob Smith", value: "Bob Smith" },
  { label: "Charlie Brown", value: "Charlie Brown" },
  { label: "Diana Prince", value: "Diana Prince" },
  { label: "Ethan Hunt", value: "Ethan Hunt" },
  { label: "Sophia Lee", value: "Sophia Lee" },
];

const goBack = () => {
  router.push("/app/risks");
};

const submitRisk = (payload: RiskInput) => {
  if (!risk.value) return;

  saving.value = true;
  try {
    riskStore.updateRisk(risk.value.id, payload);
    router.push("/app/risks");
  } finally {
    saving.value = false;
  }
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
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
  padding: 28px;
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.88)),
    linear-gradient(135deg, #1d4ed8, #9333ea);
  color: #fff;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
  margin-bottom: 18px;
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

h1 {
  margin: 10px 0 12px;
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  line-height: 1.05;
  font-weight: 900;
}

p {
  max-width: 68ch;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.75;
  margin: 0;
}

.hero-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.7fr);
  gap: 18px;
  align-items: start;
}

.panel {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06);
  overflow: hidden;
}

.side-column {
  position: sticky;
  top: 18px;
}

.side-title {
  margin: 0 0 8px;
  font-weight: 900;
  color: #0f172a;
}

.side-copy {
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

.snapshot-box {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.snapshot-box > div {
  padding: 14px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.snapshot-box span {
  display: block;
  font-size: 0.8rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 800;
}

.snapshot-box strong {
  display: block;
  margin-top: 8px;
  color: #0f172a;
  font-weight: 900;
}

.not-found {
  text-align: center;
  padding: 24px;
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

@media (max-width: 1180px) {
  .risk-hero,
  .content-grid {
    grid-template-columns: 1fr;
  }

  .side-column {
    position: static;
  }
}

@media (max-width: 768px) {
  .risk-page {
    padding: 14px;
  }

  .risk-hero {
    flex-direction: column;
  }
}
</style>