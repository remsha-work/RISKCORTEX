<template>
  <div class="projects-page">
    <!-- Header -->
    <div class="projects-hero card shadow-sm border-0 mb-4">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <div class="eyebrow">Project Workspace</div>
          <h2 class="page-title mb-2">Projects</h2>
          <p class="page-subtitle mb-0">
            Manage every project in one place — create, review, filter, and open details.
          </p>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <button class="btn btn-outline-secondary btn-sm" @click="loadProjects" :disabled="loading">
            Refresh
          </button>
          <button
            v-if="canCreateProject"
            class="btn btn-primary-custom btn-sm"
            @click="openCreatePage"
          >
            + New Project
          </button>
        </div>
      </div>
    </div>

    <!-- Summary cards -->
    <div class="row g-3 mb-4">
      <div class="col-6 col-xl-3" v-for="item in stats" :key="item.label">
        <div class="stat-card">
          <div class="stat-label">{{ item.label }}</div>
          <div class="stat-value">{{ item.value }}</div>
          <div class="stat-sub">{{ item.sub }}</div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="projects-toolbar card shadow-sm border-0 mb-4">
      <div class="row g-3 align-items-center">
        <div class="col-12 col-lg-6">
          <div class="search-wrap">
            <input
              v-model="searchQuery"
              type="text"
              class="form-control search-input"
              placeholder="Search by project name, status, or description..."
            />
          </div>
        </div>

        <div class="col-12 col-lg-3">
          <select v-model="statusFilter" class="form-select">
            <option value="all">All Statuses</option>
            <option value="planned">Planned</option>
            <option value="active">Active</option>
            <option value="in review">In Review</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div class="col-12 col-lg-3 text-lg-end">
          <span class="results-count">{{ filteredProjects.length }} projects found</span>
        </div>
      </div>
    </div>

    <!-- Loading / error -->
    <div v-if="loading" class="card shadow-sm border-0 p-4 text-center">
      Loading projects...
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <!-- Projects grid -->
    <div v-else class="row g-4">
      <div
        v-for="project in filteredProjects"
        :key="project.id"
        class="col-12 col-md-6 col-xl-4"
      >
        <div class="project-card card shadow-sm border-0 h-100">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
              <div>
                <h5 class="project-title mb-1">{{ project.name }}</h5>
                <p class="project-desc mb-0">
                  {{ project.description || "No description available." }}
                </p>
              </div>

              <span class="status-pill" :class="statusClass(project.status)">
                {{ project.status || "unknown" }}
              </span>
            </div>

            <div class="project-meta mb-3">
              <div><strong>Org:</strong> {{ project.org_id }}</div>
              <div><strong>Manager:</strong> {{ project.project_manager_name || project.project_manager_id || "N/A" }}</div>
              <div><strong>Start:</strong> {{ formatDate(project.start_date) }}</div>
              <div><strong>End:</strong> {{ formatDate(project.end_date) }}</div>
            </div>

            <div class="mt-auto d-flex gap-2">
              <button
                class="btn btn-sm btn-outline-secondary flex-grow-1"
                @click="viewProject(project.id)"
              >
                Open
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredProjects.length === 0" class="col-12">
        <div class="card shadow-sm border-0 p-5 text-center empty-state">
          <h5 class="mb-2">No projects found</h5>
          <p class="text-muted mb-0">Try changing your filters or create a new project.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/* ---------------- MOCK BACKEND RESPONSE ---------------- */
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
    stakeholders: "Data Team, Analysts",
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

/* ---------------- STATE ---------------- */
const loading = ref(false);
const error = ref("");

const searchQuery = ref("");
const statusFilter = ref("all");

/* ---------------- FILTER ---------------- */
const filteredProjects = computed(() => {
  const query = searchQuery.value.toLowerCase();

  return projects.value.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.status.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter.value === "all" ||
      project.status === statusFilter.value;

    return matchesSearch && matchesStatus;
  });
});

/* ---------------- STATS ---------------- */
const stats = computed(() => {
  return [
    {
      label: "Total Projects",
      value: projects.value.length,
      sub: "All projects",
    },
    {
      label: "Active",
      value: projects.value.filter((p) => p.status === "active").length,
      sub: "In progress",
    },
    {
      label: "Planned",
      value: projects.value.filter((p) => p.status === "planned").length,
      sub: "Upcoming",
    },
    {
      label: "Completed",
      value: projects.value.filter((p) => p.status === "completed").length,
      sub: "Finished",
    },
  ];
});

/* ---------------- ACTIONS ---------------- */
const viewProject = (id: number) => {
  router.push(`/app/projects/${id}`);
};

const openCreate = () => {
  router.push("/app/projects/create");
};

const statusClass = (status: string) => {
  if (status === "active") return "pill-active";
  if (status === "planned") return "pill-planned";
  if (status === "completed") return "pill-completed";
  return "pill-review";
};

const formatDate = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString();
};

onMounted(() => {
  console.log("Projects loaded (mock)");
});
</script>

<style scoped>
.projects-page {
  padding: 10px;
}

.projects-hero,
.projects-toolbar,
.project-card,
.stat-card {
  border-radius: 18px;
}

.projects-hero {
  padding: 22px 24px;
}

.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 10px;
}

.page-title {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
}

.page-subtitle {
  color: var(--text-light);
}

.stat-card {
  background: white;
  border: 1px solid var(--border);
  padding: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.stat-label {
  color: var(--text-light);
  font-size: 0.9rem;
  font-weight: 600;
}

.stat-value {
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--text-main);
  margin-top: 6px;
}

.stat-sub {
  color: var(--text-light);
  font-size: 0.85rem;
}

.projects-toolbar {
  padding: 18px;
  background: white;
  border: 1px solid var(--border);
}

.search-input,
.form-select,
.form-control,
textarea {
  border-radius: 12px;
  border-color: var(--border);
}

.results-count {
  color: var(--text-light);
  font-weight: 600;
}

.project-card {
  background: white;
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.project-title {
  font-weight: 800;
  color: var(--text-main);
}

.project-desc {
  color: var(--text-light);
  line-height: 1.55;
  font-size: 0.92rem;
}

.project-meta {
  display: grid;
  gap: 6px;
  color: var(--text-light);
  font-size: 0.92rem;
}

.status-pill {
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: capitalize;
}

.pill-active {
  background: rgba(79, 180, 154, 0.12);
  color: #15803d;
}

.pill-planned {
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary);
}

.pill-review {
  background: rgba(234, 179, 8, 0.12);
  color: #a16207;
}

.pill-completed {
  background: rgba(16, 185, 129, 0.12);
  color: #047857;
}

.btn-primary-custom {
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 12px;
}

.btn-primary-custom:hover {
  background-color: #a43289;
}

.empty-state {
  background: white;
  border: 1px dashed var(--border);
}
</style>