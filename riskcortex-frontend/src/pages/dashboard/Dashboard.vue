<template>
  <div class="dashboard-shell">
    <!-- HERO / HEADER -->
    <div class="hero-card mb-4">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <div class="eyebrow">Command Center</div>
          <h2 class="page-title mb-2">Dashboard</h2>
          <p class="page-subtitle mb-0">
            A single view of projects, tasks, risks, teams, and activity across the system.
          </p>
        </div>

        
      </div>
    </div>

    <!-- KPI ROW -->
    <div class="row g-3 mb-4">
      <div class="col-12 col-sm-6 col-xl-3" v-for="card in kpis" :key="card.title">
        <div class="metric-card">
          <div class="metric-top">
            <span class="metric-label">{{ card.title }}</span>
            <span class="metric-chip" :class="card.trendClass">{{ card.delta }}</span>
          </div>
          <div class="metric-bottom">
            <h3 class="metric-value">{{ card.value }}</h3>
            <span class="metric-subtitle">{{ card.subtitle }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- CHARTS -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-xl-8">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Task Distribution</h5>
              <p class="panel-subtitle">Weekly task status breakdown across active work.</p>
            </div>
            <span class="panel-badge">Live Overview</span>
          </div>

          <div class="chart-wrap chart-histogram">
            <Bar :data="barData" :options="barOptions" />
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-4">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Risk Exposure</h5>
              <p class="panel-subtitle">Current risk distribution by severity.</p>
            </div>
            <span class="panel-badge danger">Attention</span>
          </div>

          <div class="chart-wrap chart-donut">
            <Doughnut :data="riskData" :options="donutOptions" />
          </div>

          <div class="mini-metrics">
            <div class="mini-item">
              <span class="dot dot-high"></span>
              <div>
                <strong>High</strong>
                
              </div>
            </div>
            <div class="mini-item">
              <span class="dot dot-medium"></span>
              <div>
                <strong>Medium</strong>
    
              </div>
            </div>
            <div class="mini-item">
              <span class="dot dot-low"></span>
              <div>
                <strong>Low</strong>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- WORKLOAD / FOCUS -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-lg-6">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Workload by Status</h5>
              <p class="panel-subtitle">How tasks are distributed across the pipeline.</p>
            </div>
          </div>

          <div class="status-stack">
            <div v-for="item in workload" :key="item.label" class="status-row">
              <div class="status-head">
                <span class="status-label">{{ item.label }}</span>
                <span class="status-value">{{ item.value }}%</span>
              </div>
              <div class="progress progress-soft">
                <div
                  class="progress-bar"
                  :class="item.barClass"
                  role="progressbar"
                  :style="{ width: item.value + '%' }"
                  :aria-valuenow="item.value"
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-6">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Portfolio Health</h5>
              <p class="panel-subtitle">Quick summary for managers and executives.</p>
            </div>
            <span class="panel-badge success">Healthy</span>
          </div>

          <div class="health-grid">
            <div class="health-card">
              <span class="health-kpi">87%</span>
              <span class="health-label">On-track projects</span>
            </div>
            <div class="health-card">
              <span class="health-kpi">14</span>
              <span class="health-label">Open dependencies</span>
            </div>
            <div class="health-card">
              <span class="health-kpi">6</span>
              <span class="health-label">Critical blockers</span>
            </div>
            <div class="health-card">
              <span class="health-kpi">92%</span>
              <span class="health-label">Team coverage</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- LOWER SECTION -->
    <div class="row g-4">
      <!-- PROJECTS -->
      <div class="col-12 col-xl-5">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Recent Projects</h5>
              <p class="panel-subtitle">Most active projects in the workspace.</p>
            </div>
          </div>

          <div class="table-responsive">
            <table class="table project-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="project in projects" :key="project.name">
                  <td>
                    <div class="project-name">{{ project.name }}</div>
                    <div class="project-meta">{{ project.description }}</div>
                  </td>
                  <td>
                    <span class="status-pill" :class="project.statusClass">
                      {{ project.status }}
                    </span>
                  </td>
                  <td>
                    <div class="owner-name">{{ project.owner }}</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- ACTIVITY -->
      <div class="col-12 col-xl-4">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Recent Activity</h5>
              <p class="panel-subtitle">Latest system actions and updates.</p>
            </div>
          </div>

          <div class="timeline">
            <div v-for="item in activities" :key="item.id" class="timeline-item">
              <div class="timeline-dot" :class="item.dotClass"></div>
              <div class="timeline-content">
                <div class="timeline-top">
                  <strong>{{ item.action }}</strong>
                  <span>{{ item.time }}</span>
                </div>
                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- NOTIFICATIONS -->
      <div class="col-12 col-xl-3">
        <div class="panel-card h-100">
          <div class="panel-header">
            <div>
              <h5 class="panel-title">Notifications</h5>
              <p class="panel-subtitle">Unread items requiring attention.</p>
            </div>
          </div>

          <div class="notification-list">
            <div v-for="note in notifications" :key="note.id" class="notification-item">
              <div class="notification-head">
                <strong>{{ note.title }}</strong>
                <span class="notification-badge" :class="note.typeClass">{{ note.type }}</span>
              </div>
              <p>{{ note.message }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut } from "vue-chartjs";

/* Register Chart.js */
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement
);

/* =========================
   STATE
========================= */
const kpis = ref<any[]>([]);
const projects = ref<any[]>([]);
const activities = ref<any[]>([]);
const notifications = ref<any[]>([]);
const workload = ref<any[]>([]);

const barData = ref<any>({
  labels: [],
  datasets: [],
});

const riskData = ref<any>({
  labels: ["High", "Medium", "Low"],
  datasets: [],
});

/* =========================
   OPTIONS
========================= */
const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

const donutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "70%",
  plugins: { legend: { position: "bottom" as const } },
};

/* =========================
   MOCK DATA (NO BACKEND)
========================= */

kpis.value = [
  {
    title: "Projects",
    value: 12,
    subtitle: "Active projects",
    delta: "+2",
    trendClass: "trend-up",
  },
  {
    title: "Tasks",
    value: 48,
    subtitle: "Total tasks",
    delta: "+5",
    trendClass: "trend-up",
  },
  {
    title: "Open Risks",
    value: 7,
    subtitle: "Need attention",
    delta: "-1",
    trendClass: "trend-down",
  },
  {
    title: "Teams",
    value: 4,
    subtitle: "Active users",
    delta: "0",
    trendClass: "trend-neutral",
  },
];

projects.value = [
  {
    name: "Project Alpha",
    description: "AI system development for automation",
    status: "Active",
    statusClass: "pill-active",
    owner: "John Doe",
  },
  {
    name: "Project Beta",
    description: "Mobile application development",
    status: "Planned",
    statusClass: "pill-planned",
    owner: "Jane Smith",
  },
];

activities.value = [
  {
    id: 1,
    action: "Task Created",
    description: "New task added to Project Alpha",
    time: "Just now",
    dotClass: "dot-accent",
  },
  {
    id: 2,
    action: "Risk Updated",
    description: "Risk severity changed to High",
    time: "2h ago",
    dotClass: "dot-warning",
  },
  {
    id: 3,
    action: "Project Updated",
    description: "Project Beta updated",
    time: "Yesterday",
    dotClass: "dot-success",
  },
];

notifications.value = [
  {
    id: 1,
    title: "New Task Assigned",
    message: "You have been assigned a new task",
    type: "task",
    typeClass: "tag-task",
  },
  {
    id: 2,
    title: "Risk Alert",
    message: "High risk detected in Project Alpha",
    type: "risk",
    typeClass: "tag-risk",
  },
  {
    id: 3,
    title: "Update",
    message: "System update completed",
    type: "update",
    typeClass: "tag-update",
  },
];

/* =========================
   WORKLOAD
========================= */
workload.value = [
  { label: "To Do", value: 30, barClass: "bar-todo" },
  { label: "In Progress", value: 40, barClass: "bar-progress" },
  { label: "Review", value: 20, barClass: "bar-review" },
  { label: "Done", value: 10, barClass: "bar-done" },
];

/* =========================
   CHART DATA
========================= */
barData.value = {
  labels: workload.value.map((w) => w.label),
  datasets: [
    {
      data: workload.value.map((w) => w.value),
      backgroundColor: "#4fb49a",
      borderRadius: 8,
    },
  ],
};

riskData.value = {
  labels: ["High", "Medium", "Low"],
  datasets: [
    {
      data: [3, 2, 2],
      backgroundColor: ["#e11d48", "#eab308", "#4fb49a"],
      borderWidth: 0,
    },
  ],
};
</script>

<style scoped>
.dashboard-shell {
  padding: 18px;
  background:
    radial-gradient(circle at top left, rgba(79, 180, 154, 0.08), transparent 22%),
    radial-gradient(circle at top right, rgba(193, 61, 160, 0.06), transparent 24%),
    var(--bg-light);
}

.hero-card,
.metric-card,
.panel-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.hero-card {
  padding: 22px 24px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 800;
}

.page-title {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
}

.page-subtitle {
  color: var(--text-light);
  max-width: 60ch;
}

.metric-card {
  position: relative;
  overflow: hidden;
  padding: 18px 18px 16px;
  min-height: 132px;
}

.metric-card::before {
  content: "";
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--accent));
}

.metric-top,
.panel-header,
.notification-head,
.timeline-top,
.status-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.metric-label {
  color: var(--text-light);
  font-weight: 600;
  font-size: 0.92rem;
}

.metric-chip {
  font-size: 0.78rem;
  padding: 0.35rem 0.55rem;
  border-radius: 999px;
  font-weight: 700;
}

.trend-up {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.trend-down {
  background: rgba(225, 29, 72, 0.12);
  color: #b91c1c;
}

.trend-neutral {
  background: rgba(107, 114, 128, 0.12);
  color: #475569;
}

.metric-bottom {
  margin-top: 18px;
}

.metric-value {
  margin: 0;
  font-size: 2.05rem;
  font-weight: 800;
  color: var(--text-main);
}

.metric-subtitle {
  display: inline-block;
  margin-top: 4px;
  color: var(--text-light);
  font-size: 0.9rem;
}

.panel-card {
  padding: 18px;
}

.panel-header {
  margin-bottom: 14px;
  align-items: flex-start;
}

.panel-title {
  margin: 0;
  font-weight: 800;
  color: var(--text-main);
}

.panel-subtitle {
  margin: 4px 0 0;
  color: var(--text-light);
  font-size: 0.92rem;
}

.panel-badge {
  border-radius: 999px;
  padding: 0.4rem 0.7rem;
  font-size: 0.76rem;
  font-weight: 800;
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary);
  white-space: nowrap;
}

.panel-badge.danger {
  background: rgba(225, 29, 72, 0.1);
  color: #be123c;
}

.panel-badge.success {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.chart-wrap {
  position: relative;
  width: 100%;
}

.chart-histogram {
  height: 450px;
  margin-top: 4px;
}

.chart-donut {
  height: 250px;
}

:deep(.chart-histogram canvas),
:deep(.chart-donut canvas) {
  width: 100% !important;
  height: 100% !important;
}

.mini-metrics {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}

.mini-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--bg-light);
}

.mini-item strong {
  display: block;
  color: var(--text-main);
}

.mini-item p {
  margin: 0;
  color: var(--text-light);
  font-size: 0.86rem;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex: 0 0 12px;
}

.dot-high {
  background: #e11d48;
}

.dot-medium {
  background: #eab308;
}

.dot-low {
  background: #4fb49a;
}

.status-stack {
  display: grid;
  gap: 14px;
}

.status-row {
  display: grid;
  gap: 8px;
}

.status-label,
.status-value {
  font-weight: 700;
  color: var(--text-main);
}

.progress-soft {
  height: 11px;
  background: #edf2f7;
  border-radius: 999px;
  overflow: hidden;
}

.bar-todo {
  background: #94a3b8;
}

.bar-progress {
  background: var(--accent);
}

.bar-review {
  background: #eab308;
}

.bar-done {
  background: var(--primary);
}

.health-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 8px;
}

.health-card {
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 18px;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.health-kpi {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
}

.health-label {
  margin-top: 8px;
  color: var(--text-light);
  font-weight: 600;
  font-size: 0.92rem;
}

.project-table thead th {
  border-bottom: 1px solid var(--border);
  color: var(--text-light);
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding-top: 10px;
  padding-bottom: 10px;
}

.project-table tbody tr {
  border-color: var(--border);
}

.project-table td {
  padding-top: 14px;
  padding-bottom: 14px;
}

.project-name {
  font-weight: 700;
  color: var(--text-main);
}

.project-meta,
.owner-name {
  color: var(--text-light);
  font-size: 0.9rem;
}

.status-pill,
.notification-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.34rem 0.65rem;
  font-size: 0.75rem;
  font-weight: 800;
}

.pill-active {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.pill-planned {
  background: rgba(107, 114, 128, 0.12);
  color: #475569;
}

.pill-review {
  background: rgba(234, 179, 8, 0.12);
  color: #a16207;
}

.timeline {
  position: relative;
  display: grid;
  gap: 18px;
  padding-left: 4px;
}

.timeline::before {
  content: "";
  position: absolute;
  left: 10px;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: rgba(148, 163, 184, 0.18);
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: 12px;
}

.timeline-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  z-index: 1;
  box-shadow: 0 0 0 4px #fff;
}

.dot-accent {
  background: var(--accent);
}

.dot-warning {
  background: #eab308;
}

.dot-success {
  background: var(--primary);
}

.dot-muted {
  background: #94a3b8;
}

.timeline-content {
  padding-bottom: 2px;
}

.timeline-content p {
  margin: 6px 0 0;
  color: var(--text-light);
  font-size: 0.92rem;
  line-height: 1.55;
}

.timeline-top span {
  color: var(--text-light);
  font-size: 0.82rem;
}

.notification-list {
  display: grid;
  gap: 12px;
}

.notification-item {
  padding: 14px;
  border-radius: 16px;
  background: var(--bg-light);
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.notification-item p {
  margin: 8px 0 0;
  color: var(--text-light);
  font-size: 0.92rem;
  line-height: 1.5;
}

.tag-task {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.tag-risk {
  background: rgba(225, 29, 72, 0.12);
  color: #be123c;
}

.tag-update {
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary);
}

.hero-actions .btn-outline-secondary {
  border-color: var(--border);
  color: var(--text-main);
  background: #fff;
}

.hero-actions .btn-outline-secondary:hover {
  background: var(--bg-light);
}

.btn-primary-custom {
  background-color: var(--primary);
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
}

.btn-primary-custom:hover {
  background-color: #a43289;
}

@media (max-width: 992px) {
  .health-grid {
    grid-template-columns: 1fr;
  }

  .chart-histogram {
    height: 240px;
  }

  .chart-donut {
    height: 220px;
  }
}
</style>