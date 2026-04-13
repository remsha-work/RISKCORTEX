<template>
  <div class="project-details-page">
    <!-- HEADER -->
    <div class="details-hero card shadow-sm border-0 mb-4">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div class="d-flex align-items-start gap-3">
          <div class="project-badge">
            {{ project?.name?.charAt(0)?.toUpperCase() || "P" }}
          </div>

          <div>
            <div class="eyebrow">Project Workspace</div>
            <h2 class="page-title mb-2">{{ project?.name || "Project Details" }}</h2>
            <p class="page-subtitle mb-0">
              {{ project?.description || "No project description available." }}
            </p>
          </div>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-2">
          <span class="status-pill" :class="statusClass(project?.status)">
            {{ project?.status || "unknown" }}
          </span>

          <button class="btn btn-outline-secondary btn-sm" @click="refreshAll" :disabled="loadingProject">
            Refresh
          </button>

          <button class="btn btn-outline-secondary btn-sm" @click="goBack">
            ← Back
          </button>
        </div>
      </div>
    </div>

    <!-- TOP SUMMARY CARDS -->
    <div class="row g-3 mb-4">
      <div class="col-6 col-xl-3">
        <div class="info-card">
          <div class="info-label">Organization</div>
          <div class="info-value">{{ project?.org_id ?? "—" }}</div>
          <div class="info-sub">Project organization</div>
        </div>
      </div>

      <div class="col-6 col-xl-3">
        <div class="info-card">
          <div class="info-label">Manager</div>
          <div class="info-value">
            {{ project?.project_manager_name || project?.project_manager_id || "—" }}
          </div>
          <div class="info-sub">Assigned project lead</div>
        </div>
      </div>

      <div class="col-6 col-xl-3">
        <div class="info-card">
          <div class="info-label">Budget</div>
          <div class="info-value">{{ formatBudget(project?.budget) }}</div>
          <div class="info-sub">Planned allocation</div>
        </div>
      </div>

      <div class="col-6 col-xl-3">
        <div class="info-card">
          <div class="info-label">Timeline</div>
          <div class="info-value">{{ project?.timeline || "—" }}</div>
          <div class="info-sub">Delivery window</div>
        </div>
      </div>
    </div>

    <!-- TAB BAR -->
    <div class="tabs-card card shadow-sm border-0 mb-4">
      <div class="d-flex flex-wrap gap-2">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="tab-btn"
          :class="{ active: activeTab === tab }"
          @click="setActiveTab(tab)"
        >
          {{ tab }}
        </button>
      </div>
    </div>

    <!-- LOADING / ERROR -->
    <div v-if="loadingProject" class="card shadow-sm border-0 p-4 text-center">
      Loading project details...
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <template v-else>
      <!-- OVERVIEW -->
      <div v-if="activeTab === 'Overview'" class="row g-4">
        <div class="col-12 col-lg-8">
          <div class="content-card card shadow-sm border-0 h-100">
            <div class="card-body p-4">
              <div class="section-head">
                <h5 class="mb-1">Project Overview</h5>
                <p class="text-muted mb-0">Core project information and delivery context.</p>
              </div>

              <div class="detail-grid mt-4">
                <div class="detail-item">
                  <span class="detail-label">Status</span>
                  <span class="detail-value">
                    <span class="status-chip" :class="statusClass(project?.status)">
                      {{ project?.status || "unknown" }}
                    </span>
                  </span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">Organization ID</span>
                  <span class="detail-value">{{ project?.org_id ?? "—" }}</span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">Project Manager</span>
                  <span class="detail-value">
                    {{ project?.project_manager_name || project?.project_manager_id || "—" }}
                  </span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">Start Date</span>
                  <span class="detail-value">{{ formatDate(project?.start_date) }}</span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">End Date</span>
                  <span class="detail-value">{{ formatDate(project?.end_date) }}</span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">Budget</span>
                  <span class="detail-value">{{ formatBudget(project?.budget) }}</span>
                </div>

                <div class="detail-item">
                  <span class="detail-label">Timeline</span>
                  <span class="detail-value">{{ project?.timeline || "—" }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-4">
          <div class="content-card card shadow-sm border-0 mb-4">
            <div class="card-body p-4">
              <div class="section-head">
                <h5 class="mb-1">Stakeholders</h5>
                <p class="text-muted mb-0">People or groups involved in this project.</p>
              </div>

              <div class="mt-3 text-muted" v-if="!project?.stakeholders">
                No stakeholders provided.
              </div>

              <div v-else class="pill-box">
                <span
                  v-for="item in splitList(project?.stakeholders)"
                  :key="item"
                  class="mini-pill"
                >
                  {{ item }}
                </span>
              </div>
            </div>
          </div>

          <div class="content-card card shadow-sm border-0">
            <div class="card-body p-4">
              <div class="section-head">
                <h5 class="mb-1">Description</h5>
                <p class="text-muted mb-0">Full project summary from the backend.</p>
              </div>

              <p class="desc-text mt-3 mb-0">
                {{ project?.description || "No description available." }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- TASKS -->
      <div v-if="activeTab === 'Tasks'" class="content-card card shadow-sm border-0">
        <div class="card-body p-4">
          <div class="section-head d-flex justify-content-between align-items-start gap-3">
            <div>
              <h5 class="mb-1">Tasks</h5>
              <p class="text-muted mb-0">Current tasks connected to this project.</p>
            </div>
            <span class="count-badge">{{ tasks.length }} total</span>
          </div>

          <div v-if="loadingTasks" class="mt-4 text-center text-muted">
            Loading tasks...
          </div>

          <div v-else-if="tasks.length === 0" class="text-muted mt-4">
            No tasks found.
          </div>

          <div v-else class="row g-3 mt-1">
            <div class="col-12 col-md-6 col-xl-4" v-for="task in tasks" :key="task.id">
              <div class="mini-card">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h6 class="mb-0 task-title">{{ task.title }}</h6>
                  <span class="mini-status" :class="taskStatusClass(task.status)">
                    {{ task.status || "unknown" }}
                  </span>
                </div>

                <div class="mini-meta">
                  <div><strong>Priority:</strong> {{ task.priority || "—" }}</div>
                  <div><strong>Assignee:</strong> {{ task.assigned_to_name || task.assigned_to || "—" }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RISKS -->
      <div v-if="activeTab === 'Risks'" class="content-card card shadow-sm border-0">
        <div class="card-body p-4">
          <div class="section-head d-flex justify-content-between align-items-start gap-3">
            <div>
              <h5 class="mb-1">Risks</h5>
              <p class="text-muted mb-0">Project risks and their current status.</p>
            </div>
            <span class="count-badge">{{ risks.length }} total</span>
          </div>

          <div v-if="loadingRisks" class="mt-4 text-center text-muted">
            Loading risks...
          </div>

          <div v-else-if="risks.length === 0" class="text-muted mt-4">
            No risks found.
          </div>

          <div v-else class="row g-3 mt-1">
            <div class="col-12 col-md-6 col-xl-4" v-for="risk in risks" :key="risk.id">
              <div class="mini-card">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h6 class="mb-0 task-title">{{ risk.title }}</h6>
                  <span class="mini-status" :class="riskSeverityClass(risk.severity)">
                    {{ risk.severity || "unknown" }}
                  </span>
                </div>

                <div class="mini-meta">
                  <div><strong>Status:</strong> {{ risk.status || "—" }}</div>
                  <div><strong>Owner:</strong> {{ risk.owner_name || risk.owner_id || "—" }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ACTIVITY -->
      <div v-if="activeTab === 'Activity'" class="content-card card shadow-sm border-0">
        <div class="card-body p-4">
          <div class="section-head d-flex justify-content-between align-items-start gap-3">
            <div>
              <h5 class="mb-1">Activity</h5>
              <p class="text-muted mb-0">Recent updates and actions for this project.</p>
            </div>
            <span class="count-badge">{{ activities.length }} total</span>
          </div>

          <div v-if="loadingActivity" class="mt-4 text-center text-muted">
            Loading activity...
          </div>

          <div v-else-if="activities.length === 0" class="text-muted mt-4">
            No activity yet.
          </div>

          <div v-else class="activity-list mt-3">
            <div class="activity-item" v-for="act in activities" :key="act.id">
              <div class="activity-dot"></div>
              <div class="activity-card">
                <div class="d-flex justify-content-between gap-3 flex-wrap">
                  <strong>{{ act.action || "Update" }}</strong>
                  <span class="text-muted small">{{ formatDateTime(act.created_at) }}</span>
                </div>
                <div class="text-muted mt-1">
                  {{  enhancedDescription|| "No description provided." }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

/* ---------------- MOCK PROJECTS ---------------- */
const projects = ref([
  {
    id: 1,
    name: "Risk Cortex Revamp",
    description: "Enterprise risk platform upgrade with advanced analytics",
    status: "active",
    org_id: 1,
    project_manager_id: 1,
    project_manager_name: "John Doe",
    budget: 500000,
    timeline: "6 months",
    stakeholders: "CEO, CTO, Dev Team",
    start_date: "2026-01-01",
    end_date: "2026-06-01",
  },
  {
    id: 2,
    name: "AI Risk Engine",
    description: "Predictive AI model for risk detection",
    status: "planned",
    org_id: 1,
    project_manager_id: 2,
    project_manager_name: "Jane Smith",
    budget: 300000,
    timeline: "4 months",
    stakeholders: "Data Team",
    start_date: "2026-02-01",
    end_date: "2026-06-01",
  },
  {
    id: 3,
    name: "Compliance Tracker",
    description: "Regulatory compliance monitoring system",
    status: "completed",
    org_id: 1,
    project_manager_id: 3,
    project_manager_name: "Mike Johnson",
    budget: 200000,
    timeline: "3 months",
    stakeholders: "Compliance Team",
    start_date: "2025-10-01",
    end_date: "2026-01-01",
  },
]);

/* ---------------- FIND CURRENT PROJECT ---------------- */
const project = computed(() => {
  const id = Number(route.params.id);
  return projects.value.find((p) => p.id === id);
});

/* ---------------- HARD-CODED DATA ---------------- */
const tasks = ref([
  {
    id: 1,
    title: "Design database schema",
    status: "completed",
    priority: "high",
    assigned_to_name: "John Doe",
  },
  {
    id: 2,
    title: "Build API endpoints",
    status: "in-progress",
    priority: "medium",
    assigned_to_name: "Jane Smith",
  },
  {
    id: 3,
    title: "Frontend UI integration",
    status: "open",
    priority: "low",
    assigned_to_name: "Mike Johnson",
  },
]);

const risks = ref([
  {
    id: 1,
    title: "Data inconsistency",
    severity: "high",
    status: "open",
    owner_name: "John Doe",
  },
  {
    id: 2,
    title: "API delay risk",
    severity: "medium",
    status: "monitoring",
    owner_name: "Jane Smith",
  },
  {
    id: 3,
    title: "UI responsiveness",
    severity: "low",
    status: "resolved",
    owner_name: "Mike Johnson",
  },
]);

const activities = ref([
  {
    id: 1,
    action: "Task created",
    created_at: "2026-04-01T10:00:00",
  },
  {
    id: 2,
    action: "Risk updated",
    created_at: "2026-04-02T12:30:00",
  },
  {
    id: 3,
    action: "Project milestone reached",
    created_at: "2026-04-03T15:45:00",
  },
]);

/* ---------------- LOADING FLAGS ---------------- */
const loadingTasks = ref(false);
const loadingRisks = ref(false);
const loadingActivity = ref(false);
const loadingProject = ref(false);
const error = ref("");

/* ---------------- TABS ---------------- */
const tabs = ["Overview", "Tasks", "Risks", "Activity"];
const activeTab = ref("Overview");

const setActiveTab = (tab: string) => {
  activeTab.value = tab;
};

/* ---------------- ENHANCED DESCRIPTION ---------------- */
const enhancedDescription = computed(() => {
  if (!project.value?.description) {
    return "No description available.";
  }

  return `
This project represents a critical initiative within the Risk Cortex ecosystem.

It focuses on enterprise-level risk management, improving decision-making through structured workflows and real-time insights.

It includes advanced capabilities like task tracking, risk categorization, and activity logging for full transparency.

Overall, it is designed to scale with reliability and performance for modern organizations.
  `;
});

/* ---------------- HELPERS ---------------- */
const formatDate = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString();
};

const formatDateTime = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleString();
};

const formatBudget = (val?: number) => {
  if (!val) return "—";
  return `$${val.toLocaleString()}`;
};

const splitList = (val?: string) => {
  if (!val) return [];
  return val.split(",").map((v) => v.trim());
};

/* ---------------- STATUS HELPERS ---------------- */
const statusClass = (status: string) => {
  if (status === "active") return "pill-active";
  if (status === "planned") return "pill-planned";
  if (status === "completed") return "pill-completed";
  return "pill-review";
};

const taskStatusClass = (status?: string) => {
  if (status === "completed") return "mini-done";
  if (status === "in-progress") return "mini-progress";
  return "mini-open";
};

const riskSeverityClass = (severity?: string) => {
  if (severity === "high") return "risk-high";
  if (severity === "medium") return "risk-medium";
  return "risk-low";
};

/* ---------------- ACTIONS ---------------- */
const goBack = () => {
  router.push("/app/projects");
};

const refreshAll = () => {
  console.log("Refreshing...");
};

onMounted(() => {
  console.log("Project details loaded");
});
</script>

<style scoped>
.project-details-page {
  padding: 10px;
}

.details-hero,
.tabs-card,
.content-card,
.info-card {
  border-radius: 18px;
}

.details-hero {
  padding: 22px 24px;
  margin-bottom: 18px;
}

.project-badge {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: var(--primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
}

.page-title {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
}

.page-subtitle {
  color: var(--text-light);
}

.status-pill,
.status-chip,
.mini-status {
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: capitalize;
  display: inline-flex;
  align-items: center;
}

.pill-active,
.status-chip.pill-active {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.pill-planned,
.status-chip.pill-planned {
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary);
}

.pill-review,
.status-chip.pill-review {
  background: rgba(234, 179, 8, 0.12);
  color: #a16207;
}

.pill-completed,
.status-chip.pill-completed {
  background: rgba(16, 185, 129, 0.12);
  color: #047857;
}

.info-card {
  background: white;
  border: 1px solid var(--border);
  padding: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.info-label {
  color: var(--text-light);
  font-size: 0.9rem;
  font-weight: 600;
}

.info-value {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-main);
  margin-top: 6px;
}

.info-sub {
  color: var(--text-light);
  font-size: 0.85rem;
  margin-top: 4px;
}

.tabs-card {
  background: white;
  border: 1px solid var(--border);
  padding: 14px;
}

.tab-btn {
  border: 1px solid var(--border);
  background: #fff;
  color: var(--text-light);
  border-radius: 999px;
  padding: 0.55rem 1rem;
  font-weight: 700;
  transition: all 0.25s ease;
}

.tab-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.content-card {
  background: white;
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.section-head h5 {
  font-weight: 800;
  color: var(--text-main);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.detail-item {
  background: #fafafa;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
}

.detail-label {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-light);
  margin-bottom: 6px;
}

.detail-value {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text-main);
}

.desc-text {
  color: var(--text-light);
  line-height: 1.75;
  white-space: pre-line;
}

.pill-box {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.mini-pill {
  background: rgba(99, 102, 241, 0.08);
  color: var(--text-main);
  border: 1px solid var(--border);
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

.count-badge {
  background: rgba(99, 102, 241, 0.08);
  color: var(--primary);
  border: 1px solid rgba(99, 102, 241, 0.18);
  border-radius: 999px;
  padding: 0.4rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 800;
}

.mini-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.03);
  height: 100%;
}

.task-title {
  font-weight: 800;
  color: var(--text-main);
}

.mini-meta {
  display: grid;
  gap: 6px;
  color: var(--text-light);
  font-size: 0.92rem;
}

.mini-status.mini-done {
  background: rgba(16, 185, 129, 0.12);
  color: #047857;
}

.mini-status.mini-progress {
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary);
}

.mini-status.mini-open {
  background: rgba(234, 179, 8, 0.12);
  color: #a16207;
}

.risk-high {
  background: rgba(239, 68, 68, 0.12);
  color: #b91c1c;
}

.risk-medium {
  background: rgba(234, 179, 8, 0.12);
  color: #a16207;
}

.risk-low {
  background: rgba(34, 197, 94, 0.12);
  color: #15803d;
}

.activity-list {
  position: relative;
  display: grid;
  gap: 16px;
}

.activity-item {
  display: grid;
  grid-template-columns: 16px 1fr;
  gap: 12px;
  align-items: start;
}

.activity-dot {
  width: 12px;
  height: 12px;
  margin-top: 10px;
  border-radius: 999px;
  background: var(--primary);
  box-shadow: 0 0 0 5px rgba(148, 52, 137, 0.1);
}

.activity-card {
  background: #fafafa;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px 16px;
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .page-title {
    font-size: 1.5rem;
  }
}
</style>