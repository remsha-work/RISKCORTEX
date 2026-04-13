<template>
  <div class="risk-page">
    <section class="risk-hero">
      <div class="hero-copy">
        <div class="eyebrow">
          <span class="live-dot"></span>
          Risk Intelligence Engine
        </div>

        <h1>Enterprise Risk Command Center</h1>
        <p>
          A front-end risk platform with live-style scoring, forecasting, mitigation guidance,
          scanner automation, and tab-persistent session data.
        </p>

        <div class="hero-actions">
          <button class="btn btn-primary-custom" @click="openCreate">
            + Create Risk
          </button>
          <button class="btn btn-soft" @click="refreshData">
            Refresh
          </button>
          <button class="btn btn-soft" @click="scanPrompt">
            Risk Scanner
          </button>
        </div>

        <div class="hero-meta">
          <span class="meta-chip">Live session: {{ sessionLabel }}</span>
          <span class="meta-chip">Last sync: {{ syncLabel }}</span>
        </div>
      </div>

      <div class="hero-panel">
        <div class="hero-panel-title">Quick Signals</div>
        <div class="signal-list">
          <div class="signal-item">
            <span>Total</span>
            <strong>{{ summary.total }}</strong>
          </div>
          <div class="signal-item">
            <span>Critical</span>
            <strong>{{ summary.critical }}</strong>
          </div>
          <div class="signal-item">
            <span>Open</span>
            <strong>{{ summary.open }}</strong>
          </div>
          <div class="signal-item">
            <span>Avg Score</span>
            <strong>{{ summary.avgScore }}</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Total Risks</div>
        <div class="kpi-value">{{ summary.total }}</div>
        <div class="kpi-sub">Tracked in session</div>
      </div>

      <div class="kpi-card danger">
        <div class="kpi-label">Critical Exposure</div>
        <div class="kpi-value">{{ summary.critical }}</div>
        <div class="kpi-sub">Immediate attention</div>
      </div>

      <div class="kpi-card warning">
        <div class="kpi-label">High Risks</div>
        <div class="kpi-value">{{ summary.high }}</div>
        <div class="kpi-sub">Escalation watchlist</div>
      </div>

      <div class="kpi-card success">
        <div class="kpi-label">Average Score</div>
        <div class="kpi-value">{{ summary.avgScore }}</div>
        <div class="kpi-sub">Risk pressure index</div>
      </div>
    </section>

    <section class="dashboard-grid">
      <div class="main-column">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h3>Risk Analytics</h3>
              <p>Distribution, trend, and current pressure across the risk engine.</p>
            </div>

            <div class="view-switch">
              <button
                class="switch-btn"
                :class="{ active: viewMode === 'cards' }"
                @click="viewMode = 'cards'"
              >
                Cards
              </button>
              <button
                class="switch-btn"
                :class="{ active: viewMode === 'table' }"
                @click="viewMode = 'table'"
              >
                Table
              </button>
            </div>
          </div>

          <RiskChart :risks="allRisks" />
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h3>Filters</h3>
              <p>Search and refine the risk board.</p>
            </div>

            <div class="view-switch">
              <button class="switch-btn" :class="{ active: levelFilter === 'All' }" @click="levelFilter = 'All'">All</button>
              <button class="switch-btn" :class="{ active: levelFilter === 'Critical' }" @click="levelFilter = 'Critical'">Critical</button>
              <button class="switch-btn" :class="{ active: statusFilter === 'Open' }" @click="statusFilter = 'Open'">Open</button>
            </div>
          </div>

          <div class="filter-row">
            <input
              v-model="query"
              class="filter-input"
              type="text"
              placeholder="Search by title, project, owner, tag..."
            />
            <select v-model="sortBy" class="filter-input">
              <option value="updatedAt">Latest update</option>
              <option value="score">Highest score</option>
              <option value="title">Title</option>
            </select>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h3>Risk Board</h3>
              <p>{{ filteredRisks.length }} risk(s) found</p>
            </div>
          </div>

          <div v-if="viewMode === 'cards'" class="cards-grid">
            <RiskCard
              v-for="risk in filteredRisks"
              :key="risk.id"
              :risk="risk"
              @view="viewRisk"
              @edit="editRisk"
              @delete="deleteRisk"
            />
          </div>

          <RiskTable
            v-else
            :risks="filteredRisks"
            @view="viewRisk"
            @edit="editRisk"
            @delete="deleteRisk"
          />
        </div>
      </div>

      <aside class="side-column">
        <div class="panel sticky-panel">
          <div class="panel-head">
            <div>
              <h3>Selected Risk</h3>
              <p>Deep insight panel.</p>
            </div>
          </div>

          <div v-if="selectedRisk">
            <div class="selected-risk">
              <div class="selected-title">{{ selectedRisk.title }}</div>
              <div class="selected-meta">
                <span>{{ selectedRisk.project }}</span>
                <span>{{ selectedRisk.owner }}</span>
              </div>
              <p class="selected-desc">{{ selectedRisk.description }}</p>
              <div class="selected-badges">
                <span class="pill" :class="levelClass(selectedRisk.level)">{{ selectedRisk.level }}</span>
                <span class="pill" :class="statusClass(selectedRisk.status)">{{ selectedRisk.status }}</span>
                <span class="pill neutral">Score {{ selectedRisk.score }}</span>
              </div>
            </div>
          </div>

          <div v-else class="empty-state">
            Select a risk to inspect it.
          </div>
        </div>

        <div class="panel sticky-panel">
          <RiskForecast :risk="selectedRisk" />
        </div>

        <div class="panel sticky-panel">
          <RiskMitigation :risk="selectedRisk" />
        </div>

        <div class="panel sticky-panel">
          <RiskHypothesis :risk="selectedRisk" />
        </div>

        <div class="panel sticky-panel">
          <RiskScanner @scan="handleScan" />
        </div>

        <div class="panel sticky-panel">
          <RiskTimeline :risks="recentRisks" />
        </div>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from "vue";
import { useRouter } from "vue-router";
import RiskCard from "@/components/risks/RiskCard.vue";
import RiskTable from "@/components/risks/RiskTable.vue";
import RiskChart from "@/components/risks/RiskChart.vue";
import RiskForecast from "@/components/risks/RiskForecast.vue";
import RiskMitigation from "@/components/risks/RiskMitigation.vue";
import RiskScanner from "@/components/risks/RiskScanner.vue";
import RiskHypothesis from "@/components/risks/RiskHypothesis.vue";
import RiskTimeline from "@/components/risks/RiskTimeline.vue";
import { riskStore } from "@/stores/riskStore";
import type { Risk, RiskInput, RiskLevel, RiskStatus } from "@/models/risk";

const router = useRouter();

const query = ref("");
const levelFilter = ref<RiskLevel | "All">("All");
const statusFilter = ref<RiskStatus | "All">("All");
const sortBy = ref<"updatedAt" | "score" | "title">("updatedAt");
const viewMode = ref<"cards" | "table">("cards");

const sessionLabel = ref("session storage");
const syncLabel = ref("just now");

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

const summary = computed(() => riskStore.getSummary());

const allRisks = computed(() =>
  [...riskStore.state.risks].sort((a, b) => {
    if (sortBy.value === "title") return a.title.localeCompare(b.title);
    if (sortBy.value === "score") return b.score - a.score;
    return +new Date(b.updatedAt) - +new Date(a.updatedAt);
  })
);

const filteredRisks = computed(() => {
  const term = query.value.trim().toLowerCase();

  return allRisks.value.filter((risk) => {
    const matchesTerm =
      !term ||
      risk.title.toLowerCase().includes(term) ||
      risk.description.toLowerCase().includes(term) ||
      risk.project.toLowerCase().includes(term) ||
      risk.owner.toLowerCase().includes(term) ||
      (risk.tags || []).some((tag) => tag.toLowerCase().includes(term));

    const matchesLevel = levelFilter.value === "All" || risk.level === levelFilter.value;
    const matchesStatus = statusFilter.value === "All" || risk.status === statusFilter.value;

    return matchesTerm && matchesLevel && matchesStatus;
  });
});

const selectedRisk = computed(() => riskStore.state.selectedRisk ?? filteredRisks.value[0] ?? null);

const recentRisks = computed(() =>
  [...riskStore.state.risks]
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 6)
);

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

const refreshData = () => {
  riskStore.loadRisks();
  syncLabel.value = new Date().toLocaleTimeString();
  if (!riskStore.state.selectedRisk && riskStore.state.risks.length > 0) {
    riskStore.selectRisk(riskStore.state.risks[0].id);
  }
};

const openCreate = () => {
  router.push({ name: "RiskCreate" });
};

const editRisk = (risk: Risk) => {
  riskStore.selectRisk(risk.id);
  router.push(`/app/risks/${risk.id}/edit`);
};

const viewRisk = (risk: Risk) => {
  riskStore.selectRisk(risk.id);
  router.push(`/app/risks/${risk.id}`);
};

const deleteRisk = (riskId: string) => {
  const current = riskStore.state.risks.find((risk) => risk.id === riskId);
  const ok = window.confirm(
    `Delete risk "${current?.title ?? riskId}"? This will remove it from the session.`
  );
  if (!ok) return;

  riskStore.deleteRisk(riskId);
  refreshData();
};

const handleScan = (text: string) => {
  if (!text.trim()) return;
  const count = riskStore.scanText(text);
  syncLabel.value = new Date().toLocaleTimeString();

  if (count > 0) {
    window.alert(`Scanner detected ${count} risk(s) and added them to the board.`);
  } else {
    window.alert("Scanner did not detect any obvious risk triggers.");
  }

  refreshData();
};

const scanPrompt = () => {
  const text = window.prompt(
    "Paste a project note, status update, or issue summary for risk scanning:"
  );
  if (!text) return;
  handleScan(text);
};

let liveTimer: number | undefined;

onMounted(() => {
  riskStore.loadRisks();
  if (!riskStore.state.selectedRisk && riskStore.state.risks.length > 0) {
    riskStore.selectRisk(riskStore.state.risks[0].id);
  }
  syncLabel.value = new Date().toLocaleTimeString();

  liveTimer = window.setInterval(() => {
    riskStore.loadRisks();
    syncLabel.value = new Date().toLocaleTimeString();
  }, 7000);
});

onBeforeUnmount(() => {
  if (liveTimer) window.clearInterval(liveTimer);
});
</script>

<!--<style scoped>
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
}

.hero-copy h1 {
  margin: 10px 0 12px;
  font-size: clamp(2rem, 3.8vw, 3.35rem);
  line-height: 1.02;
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

.live-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6);
  animation: pulse 2s infinite;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 999px;
  padding: 0.55rem 0.85rem;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.82rem;
  font-weight: 700;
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

.signal-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.signal-item {
  border-radius: 18px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.signal-item span {
  display: block;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.7);
}

.signal-item strong {
  display: block;
  margin-top: 8px;
  font-size: 1.55rem;
  font-weight: 900;
  color: #fff;
}

.kpi-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.kpi-card {
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
}

.kpi-card.danger {
  background: linear-gradient(180deg, #fff, #fff5f5);
}

.kpi-card.warning {
  background: linear-gradient(180deg, #fff, #fffbeb);
}

.kpi-card.success {
  background: linear-gradient(180deg, #fff, #f0fdf4);
}

.kpi-label {
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
}

.kpi-value {
  margin-top: 10px;
  font-size: 2rem;
  line-height: 1;
  font-weight: 900;
  color: #0f172a;
}

.kpi-sub {
  margin-top: 8px;
  color: #64748b;
  font-size: 0.9rem;
}

.dashboard-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(320px, 0.85fr);
  gap: 18px;
  align-items: start;
}

.main-column,
.side-column {
  min-width: 0;
}

.panel {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06);
  padding: 20px;
  margin-bottom: 18px;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
}

.panel-head h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 900;
  color: #0f172a;
}

.panel-head p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 0.92rem;
}

.view-switch {
  display: inline-flex;
  gap: 8px;
  flex-wrap: wrap;
}

.switch-btn {
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: #fff;
  color: #334155;
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.switch-btn.active {
  background: #0f172a;
  color: #fff;
  border-color: #0f172a;
}

.filter-row {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(220px, 0.7fr);
  gap: 12px;
}

.filter-input {
  width: 100%;
  border-radius: 16px;
  border: 1px solid #dbe3ee;
  padding: 0.9rem 1rem;
  outline: none;
  background: #fff;
  color: #0f172a;
}

.filter-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.12);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.sticky-panel {
  position: sticky;
  top: 18px;
}

.selected-risk {
  border-radius: 20px;
  padding: 18px;
  background: linear-gradient(180deg, #0f172a, #111827);
  color: #fff;
}

.selected-title {
  font-size: 1.15rem;
  font-weight: 900;
  margin-bottom: 8px;
}

.selected-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.86rem;
}

.selected-desc {
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.65;
  font-size: 0.95rem;
}

.selected-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.pill {
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  font-size: 0.76rem;
  font-weight: 800;
}

.pill.critical { background: rgba(239, 68, 68, 0.15); color: #fecaca; }
.pill.high { background: rgba(249, 115, 22, 0.14); color: #fed7aa; }
.pill.medium { background: rgba(234, 179, 8, 0.16); color: #fde68a; }
.pill.low { background: rgba(34, 197, 94, 0.15); color: #bbf7d0; }
.pill.open { background: rgba(59, 130, 246, 0.15); color: #bfdbfe; }
.pill.mitigated { background: rgba(16, 185, 129, 0.15); color: #a7f3d0; }
.pill.closed { background: rgba(148, 163, 184, 0.15); color: #e2e8f0; }
.pill.neutral { background: rgba(255, 255, 255, 0.08); color: #e2e8f0; }

.empty-state {
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  text-align: center;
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

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55); }
  70% { box-shadow: 0 0 0 12px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

@media (max-width: 1180px) {
  .risk-hero,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .sticky-panel {
    position: static;
  }

  .cards-grid,
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .risk-page {
    padding: 14px;
  }

  .cards-grid,
  .kpi-grid,
  .signal-list,
  .filter-row {
    grid-template-columns: 1fr;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .panel-head {
    flex-direction: column;
  }
}
</style>-->
<style scoped>
.risk-page {
  min-height: 100vh;
  padding: 22px;
  background:
    radial-gradient(circle at top left, rgba(122, 212, 245, 0.16), transparent 28%),
    radial-gradient(circle at top right, rgba(16, 185, 129, 0.12), transparent 24%),
    linear-gradient(180deg, #0f172a 0%, #111827 36%, #f8fafc 36%, #eef2ff 100%);
}

.risk-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.95fr);
  gap: 20px;
  padding: 28px;
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(82, 128, 237, 0.92), rgba(115, 134, 165, 0.88)),
    linear-gradient(135deg, #1d4ed8, #9333ea);
  color: #fff;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
}

.hero-copy h1 {
  margin: 10px 0 12px;
  font-size: clamp(2rem, 3.8vw, 3.35rem);
  line-height: 1.02;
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
  background: rgba(225, 182, 182, 0.08);
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.8rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  font-weight: 800;
}

.live-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.6);
  animation: pulse 2s infinite;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 999px;
  padding: 0.55rem 0.85rem;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.82rem;
  font-weight: 700;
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

.signal-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.signal-item {
  border-radius: 18px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.signal-item span {
  display: block;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.7);
}

.signal-item strong {
  display: block;
  margin-top: 8px;
  font-size: 1.55rem;
  font-weight: 900;
  color: #fff;
}

.kpi-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.kpi-card {
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
}

.kpi-card.danger {
  background: linear-gradient(180deg, #fff, #fff5f5);
}

.kpi-card.warning {
  background: linear-gradient(180deg, #fff, #fffbeb);
}

.kpi-card.success {
  background: linear-gradient(180deg, #fff, #f0fdf4);
}

.kpi-label {
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
}

.kpi-value {
  margin-top: 10px;
  font-size: 2rem;
  line-height: 1;
  font-weight: 900;
  color: #0f172a;
}

.kpi-sub {
  margin-top: 8px;
  color: #64748b;
  font-size: 0.9rem;
}

.dashboard-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.95fr);
  gap: 20px;
  align-items: start;
}

.main-column,
.side-column {
  min-width: 0;
  display: grid;
  gap: 18px;
  align-content: start;
}

.panel {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.06);
  padding: 20px;
  margin-bottom: 0;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
}

.panel-head h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 900;
  color: #0f172a;
}

.panel-head p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 0.92rem;
}

.view-switch {
  display: inline-flex;
  gap: 8px;
  flex-wrap: wrap;
}

.switch-btn {
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: #fff;
  color: #334155;
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.switch-btn.active {
  background: #0f172a;
  color: #fff;
  border-color: #0f172a;
}

.filter-row {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(220px, 0.7fr);
  gap: 12px;
}

.filter-input {
  width: 100%;
  border-radius: 16px;
  border: 1px solid #dbe3ee;
  padding: 0.9rem 1rem;
  outline: none;
  background: #fff;
  color: #0f172a;
}

.filter-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.12);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.sticky-panel {
  position: static;
  top: auto;
}

.selected-risk {
  border-radius: 20px;
  padding: 18px;
  background: linear-gradient(180deg, #0f172a, #111827);
  color: #fff;
}

.selected-title {
  font-size: 1.15rem;
  font-weight: 900;
  margin-bottom: 8px;
}

.selected-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.86rem;
}

.selected-desc {
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.65;
  font-size: 0.95rem;
}

.selected-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.pill {
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  font-size: 0.76rem;
  font-weight: 800;
}

.pill.critical { background: rgba(239, 68, 68, 0.15); color: #fecaca; }
.pill.high { background: rgba(249, 115, 22, 0.14); color: #fed7aa; }
.pill.medium { background: rgba(234, 179, 8, 0.16); color: #fde68a; }
.pill.low { background: rgba(34, 197, 94, 0.15); color: #bbf7d0; }
.pill.open { background: rgba(59, 130, 246, 0.15); color: #bfdbfe; }
.pill.mitigated { background: rgba(16, 185, 129, 0.15); color: #a7f3d0; }
.pill.closed { background: rgba(148, 163, 184, 0.15); color: #e2e8f0; }
.pill.neutral { background: rgba(255, 255, 255, 0.08); color: #e2e8f0; }

.empty-state {
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  text-align: center;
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
  background: rgba(80, 231, 203, 0.08);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  padding: 0.9rem 1.15rem;
  font-weight: 800;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55); }
  70% { box-shadow: 0 0 0 12px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

@media (max-width: 1180px) {
  .risk-hero,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .cards-grid,
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .risk-page {
    padding: 14px;
  }

  .cards-grid,
  .kpi-grid,
  .signal-list,
  .filter-row {
    grid-template-columns: 1fr;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .panel-head {
    flex-direction: column;
  }
}
</style>