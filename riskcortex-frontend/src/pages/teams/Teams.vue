<template>
  <div class="container-fluid py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h2 class="mb-1 fw-bold">Teams</h2>
        <p class="text-muted mb-0">Manage teams, leads, and members from one place.</p>
      </div>

      <button class="btn btn-primary px-4" @click="openCreateModal">
        + Create Team
      </button>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border" role="status"></div>
      <div class="mt-3 text-muted">Loading teams...</div>
    </div>

    <div v-else>
      <div v-if="teams.length === 0" class="card shadow-sm border-0 p-5 text-center">
        <h5 class="mb-2">No teams found</h5>
        <p class="text-muted mb-0">Create your first team to get started.</p>
      </div>

      <div v-else class="row g-4">
        <div
          v-for="(team, index) in teams"
          :key="team.id"
          class="col-12 col-md-6 col-xl-4"
        >
          <div class="card team-card shadow-sm border-0 h-100">
            <div
              class="team-card-header"
              :style="{ background: getTeamGradient(index) }"
            >
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <div class="small text-white-50 mb-1">Team</div>
                  <h5 class="text-white mb-1 fw-semibold">{{ team.name }}</h5>
                  <div class="text-white-50 small">
                    Created {{ formatDate(team.created_at) }}
                  </div>
                </div>

                <span class="badge bg-light text-dark rounded-pill px-3 py-2">
                  {{ getMemberCount(team.id) }} members
                </span>
              </div>
            </div>

            <div class="card-body p-4">
              <div class="mb-3">
                <div class="label">Project</div>
                <div class="value">{{ getProjectName(team.project_id) }}</div>
              </div>

              <div class="mb-3">
                <div class="label">Team Lead</div>
                <div class="value">{{ getUserName(team.team_lead_id) }}</div>
              </div>

              <div class="mb-3">
                <div class="label mb-2">Members</div>

                <div v-if="getTeamMembersList(team.id).length === 0" class="text-muted small">
                  No members added yet.
                </div>

                <div v-else class="d-flex flex-wrap gap-2">
                  <span
                    v-for="member in getTeamMembersList(team.id).slice(0, 4)"
                    :key="member.id"
                    class="member-pill"
                  >
                    {{ getUserName(member.user_id) }}
                  </span>

                  <span
                    v-if="getTeamMembersList(team.id).length > 4"
                    class="member-pill member-pill-more"
                  >
                    +{{ getTeamMembersList(team.id).length - 4 }} more
                  </span>
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center pt-2">
                <button class="btn btn-outline-primary btn-sm" @click="viewTeam(team.id)">
                  View Details
                </button>

                <span class="text-muted small">ID #{{ team.id }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CREATE TEAM MODAL -->
    <div v-if="showCreateModal" class="modal-backdrop-custom">
      <div class="card create-modal shadow-lg border-0">
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h5 class="mb-1 fw-bold">Create Team</h5>
              <p class="text-muted mb-0 small">Add a new team under a project.</p>
            </div>
            <button class="btn-close" @click="closeCreateModal"></button>
          </div>

          <div class="mb-3">
            <label class="form-label">Team Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="e.g. Backend Team"
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Project</label>
            <select v-model="form.project_id" class="form-select">
              <option :value="null" disabled>Select a project</option>
              <option v-for="project in projects" :key="project.id" :value="project.id">
                {{ project.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Team Lead</label>
            <select v-model="form.team_lead_id" class="form-select">
              <option :value="null" disabled>Select a team lead</option>
              <option v-for="user in teamLeadUsers" :key="user.id" :value="user.id">
                {{ user.full_name }} ({{ user.role }})
              </option>
            </select>
          </div>

          <div v-if="errorMessage" class="alert alert-danger py-2">
            {{ errorMessage }}
          </div>

          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-light" @click="closeCreateModal">Cancel</button>
            <button class="btn btn-primary" :disabled="saving" @click="handleCreateTeam">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/* =========================
   TYPES (SIMPLIFIED)
========================= */
interface User {
  id: number;
  full_name: string;
  role: string;
}

interface Project {
  id: number;
  name: string;
}

interface TeamMember {
  id: number;
  user_id: number;
}

interface Team {
  id: number;
  name: string;
  project_id: number;
  team_lead_id: number;
  created_at: string;
}

/* =========================
   STATE
========================= */
const loading = ref(false);
const saving = ref(false);
const teams = ref<Team[]>([]);
const users = ref<User[]>([]);
const projects = ref<Project[]>([]);
const teamMembersCache = ref<Record<number, TeamMember[]>>({});
const showCreateModal = ref(false);
const errorMessage = ref("");

const form = ref({
  name: "",
  project_id: null as number | null,
  team_lead_id: null as number | null,
});

/* =========================
   DUMMY DATA
========================= */
const initDummyData = () => {
  users.value = [
    { id: 1, full_name: "Alice Johnson", role: "admin" },
    { id: 2, full_name: "Bob Smith", role: "team_leader" },
    { id: 3, full_name: "Charlie Brown", role: "developer" },
    { id: 4, full_name: "Diana Prince", role: "project_manager" },
    { id: 5, full_name: "Ethan Hunt", role: "developer" },
    { id: 6, full_name: "Sophia Lee", role: "team_leader" },
  ];

  projects.value = [
    { id: 1, name: "E-Commerce Platform" },
    { id: 2, name: "AI Dashboard System" },
    { id: 3, name: "Mobile Banking App" },
    { id: 4, name: "Healthcare Management System" },
  ];

  teams.value = [
    {
      id: 1,
      name: "Frontend Team",
      project_id: 1,
      team_lead_id: 2,
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: "Backend Team",
      project_id: 2,
      team_lead_id: 4,
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: "AI Research Team",
      project_id: 2,
      team_lead_id: 6,
      created_at: new Date().toISOString(),
    },
    {
      id: 4,
      name: "Mobile Dev Team",
      project_id: 3,
      team_lead_id: 3,
      created_at: new Date().toISOString(),
    },
    {
      id: 5,
      name: "QA & Testing Team",
      project_id: 4,
      team_lead_id: 5,
      created_at: new Date().toISOString(),
    },
  ];

  teamMembersCache.value = {
    1: [
      { id: 1, user_id: 2 },
      { id: 2, user_id: 3 },
      { id: 3, user_id: 1 },
    ],
    2: [
      { id: 4, user_id: 4 },
      { id: 5, user_id: 1 },
    ],
    3: [
      { id: 6, user_id: 6 },
      { id: 7, user_id: 3 },
      { id: 8, user_id: 5 },
    ],
    4: [
      { id: 9, user_id: 3 },
      { id: 10, user_id: 5 },
    ],
    5: [
      { id: 11, user_id: 5 },
      { id: 12, user_id: 1 },
      { id: 13, user_id: 4 },
    ],
  };
};

/* =========================
   HELPERS
========================= */
const teamLeadUsers = computed(() => {
  return users.value.filter(
    (user) =>
      user.role === "team_leader" ||
      user.role === "project_manager" ||
      user.role === "admin"
  );
});

const colors = [
  ["#3b82f6", "#1d4ed8"],
  ["#10b981", "#047857"],
  ["#8b5cf6", "#6d28d9"],
  ["#f59e0b", "#d97706"],
  ["#ef4444", "#b91c1c"],
];

const getTeamGradient = (index: number) => {
  const pair = colors[index % colors.length];
  return `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`;
};

const getUserName = (userId: number | null) => {
  if (!userId) return "Not assigned";
  const user = users.value.find((u) => u.id === userId);
  return user?.full_name ?? `User #${userId}`;
};

const getProjectName = (projectId: number) => {
  const project = projects.value.find((p) => p.id === projectId);
  return project?.name ?? `Project #${projectId}`;
};

const getTeamMembersList = (teamId: number) => {
  return teamMembersCache.value[teamId] ?? [];
};

const getMemberCount = (teamId: number) => {
  return getTeamMembersList(teamId).length;
};

const formatDate = (value?: string | null) => {
  if (!value) return "unknown date";
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

/* =========================
   LOAD (FAKE)
========================= */
const loadData = async () => {
  loading.value = true;

  setTimeout(() => {
    initDummyData();
    loading.value = false;
  }, 500);
};

/* =========================
   MODAL
========================= */
const openCreateModal = () => {
  errorMessage.value = "";
  form.value = {
    name: "",
    project_id: projects.value[0]?.id ?? null,
    team_lead_id: teamLeadUsers.value[0]?.id ?? null,
  };
  showCreateModal.value = true;
};

const closeCreateModal = () => {
  showCreateModal.value = false;
  errorMessage.value = "";
};

/* =========================
   CREATE TEAM (LOCAL ONLY)
========================= */
const handleCreateTeam = () => {
  if (!form.value.name.trim()) {
    errorMessage.value = "Team name is required.";
    return;
  }

  if (!form.value.project_id) {
    errorMessage.value = "Please select a project.";
    return;
  }

  if (!form.value.team_lead_id) {
    errorMessage.value = "Please select a team lead.";
    return;
  }

  saving.value = true;

  const newTeam: Team = {
    id: Date.now(),
    name: form.value.name.trim(),
    project_id: form.value.project_id,
    team_lead_id: form.value.team_lead_id,
    created_at: new Date().toISOString(),
  };

  teams.value.push(newTeam);

  teamMembersCache.value[newTeam.id] = [];

  setTimeout(() => {
    saving.value = false;
    closeCreateModal();
  }, 300);
};

/* =========================
   VIEW TEAM
========================= */
const viewTeam = (teamId: number) => {
  router.push(`/app/teams/${teamId}`);
};

/* =========================
   INIT
========================= */
onMounted(async () => {
  await loadData();
});
</script>

<style scoped>
.team-card {
  overflow: hidden;
  border-radius: 1.25rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.team-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 1rem 2rem rgba(15, 23, 42, 0.12);
}

.team-card-header {
  padding: 1.25rem;
}

.label {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.value {
  font-weight: 600;
  color: #111827;
}

.member-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-size: 0.85rem;
  font-weight: 600;
}

.member-pill-more {
  background: #f3f4f6;
  color: #4b5563;
}

.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  display: grid;
  place-items: center;
  padding: 1rem;
  z-index: 1050;
}

.create-modal {
  width: 100%;
  max-width: 520px;
  border-radius: 1.25rem;
}
</style>