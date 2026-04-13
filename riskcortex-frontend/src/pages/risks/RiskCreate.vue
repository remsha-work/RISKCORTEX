<template>
  <div class="risk-page">
    <section class="risk-hero">
      <div>
        <div class="eyebrow">Risk Workspace</div>
        <h1>Create Risk</h1>
        <p>
          Add a new risk to the session-backed engine. The data stays available until the tab closes.
        </p>
      </div>

      <div class="hero-actions">
        <button class="btn btn-soft" @click="goBack">← Back to Risks</button>
      </div>
    </section>

    <section class="content-grid">
      <div class="panel">
        <RiskForm
          mode="create"
          :loading="saving"
          :projects="projectOptions"
          :owners="ownerOptions"
          @submit="submitRisk"
          @cancel="goBack"
        />
      </div>

      <aside class="side-column">
        <div class="panel">
          <h3 class="side-title">Create Guide</h3>
          <p class="side-copy">
            Use this form to define the risk clearly, assign ownership, calculate severity,
            and record the mitigation plan.
          </p>

          <div class="guide-box">
            <div class="guide-item">
              <span>1</span>
              <p>Set title, project, and owner.</p>
            </div>
            <div class="guide-item">
              <span>2</span>
              <p>Choose level, status, probability, and impact.</p>
            </div>
            <div class="guide-item">
              <span>3</span>
              <p>Add mitigation and tags for scanning/search.</p>
            </div>
          </div>
        </div>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import RiskForm from "@/components/risks/RiskForm.vue";
import { riskStore } from "@/stores/riskStore";
import type { RiskInput } from "@/models/risk";

const router = useRouter();
const saving = ref(false);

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
  saving.value = true;

  try {
    riskStore.createRisk(payload);
    router.push("/app/risks");
  } finally {
    saving.value = false;
  }
};

onMounted(() => {
  riskStore.loadRisks();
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

.guide-box {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.guide-item {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.guide-item span {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
  font-weight: 900;
}

.guide-item p {
  color: #334155;
  margin: 0;
  line-height: 1.5;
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