<template>
  <div class="container-fluid py-4">
    <div class="d-flex align-items-center gap-2 mb-4">
      <button class="btn btn-light" @click="router.back()">← Back</button>
      <div>
        <h2 class="mb-1 fw-bold">Team Details</h2>
        <p class="text-muted mb-0">View team information and manage members.</p>
      </div>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border" role="status"></div>
      <div class="mt-3 text-muted">Loading team details...</div>
    </div>

    <div v-else-if="!team" class="card shadow-sm border-0 p-5 text-center">
      <h5 class="mb-2">Team not found</h5>
      <p class="text-muted mb-0">The team you selected does not exist.</p>
    </div>

    <div v-else class="row g-4">
      <div class="col-12 col-xl-4">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body p-4">
            <div
              class="team-hero mb-4"
              :style="{ background: getTeamGradient(team.id) }"
            >
              <div class="small text-white-50 mb-1">Team</div>
              <h4 class="text-white fw-bold mb-1">{{ team.name }}</h4>
              <div class="text-white-50 small">
                Team ID #{{ team.id }} • {{ members.length }} members
              </div>
            </div>

            <div class="detail-block mb-3">
              <div class="label">Project</div>
              <div class="value">{{ currentProject?.name ?? `Project #${team.project_id}` }}</div>
            </div>

            <div class="detail-block mb-3">
              <div class="label">Team Lead</div>
              <div class="value">{{ getUserName(team.team_lead_id) }}</div>
            </div>

            <div class="detail-block mb-3">
              <div class="label">Created At</div>
              <div class="value">{{ formatDate(team.created_at) }}</div>
            </div>

            <div class="detail-block">
              <div class="label">Organization</div>
              <div class="value">
                {{ currentProject?.org_id ? `Org #${currentProject.org_id}` : "Unknown" }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-8">
        <div class="card shadow-sm border-0 mb-4">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 class="fw-bold mb-1">Team Members</h5>
                <p class="text-muted mb-0 small">Current members listed below.</p>
              </div>
              <span class="badge bg-primary rounded-pill px-3 py-2">
                {{ members.length }} total
              </span>
            </div>

            <div v-if="members.length === 0" class="alert alert-light border mb-0">
              No members added to this team yet.
            </div>

            <div v-else class="row g-3">
              <div
                v-for="member in members"
                :key="member.id"
                class="col-12 col-md-6"
              >
                <div class="member-card">
                  <div class="d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <div class="fw-semibold">{{ getUserName(member.user_id) }}</div>
                      <div class="small text-muted">{{ getUserRole(member.user_id) }}</div>
                    </div>
                    <span class="badge bg-light text-dark">ID #{{ member.user_id }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AddMemberForm
          v-if="team"
          :team-id="team.id"
          :org-id="currentProject?.org_id ?? null"
          :existing-member-ids="members.map((m) => m.user_id)"
          @member-added="handleMemberAdded"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import AddMemberForm from "@/components/teams/AddMemberFrom.vue";

/* =========================
   TYPES
========================= */
interface Team {
  id: number;
  name: string;
  project_id: number;
  team_lead_id: number;
  created_at: string;
}

interface TeamMember {
  id: number;
  user_id: number;
}

interface User {
  id: number;
  full_name: string;
  role: string;
}

interface Project {
  id: number;
  org_id: number;
  name: string;
}

/* =========================
   ROUTE
========================= */
const route = useRoute();
const router = useRouter();

const teamId = computed(() => Number(route.params.id));

/* =========================
   STATE
========================= */
const loading = ref(false);
const team = ref<Team | null>(null);
const members = ref<TeamMember[]>([]);
const users = ref<User[]>([]);
const projects = ref<Project[]>([]);

/* =========================
   COLORS
========================= */
const colors = [
  ["#3b82f6", "#1d4ed8"],
  ["#10b981", "#047857"],
  ["#8b5cf6", "#6d28d9"],
  ["#f59e0b", "#d97706"],
  ["#ef4444", "#b91c1c"],
  ["#06b6d4", "#0891b2"],
];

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
  ];

  projects.value = [
    { id: 1, org_id: 101, name: "E-Commerce Platform" },
    { id: 2, org_id: 102, name: "AI Dashboard System" },
    { id: 3, org_id: 103, name: "Mobile Banking App" },
  ];

  const teams: Team[] = [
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
      name: "Mobile Team",
      project_id: 3,
      team_lead_id: 3,
      created_at: new Date().toISOString(),
    },
    {
      id: 4,
      name: "AI Research Team",
      project_id: 2,
      team_lead_id: 5,
      created_at: new Date().toISOString(),
    },
  ];

  const teamMembersData: Record<number, TeamMember[]> = {
    1: [
      { id: 1, user_id: 2 },
      { id: 2, user_id: 3 },
    ],
    2: [
      { id: 3, user_id: 4 },
      { id: 4, user_id: 1 },
    ],
    3: [
      { id: 5, user_id: 3 },
      { id: 6, user_id: 5 },
    ],
    4: [
      { id: 7, user_id: 5 },
      { id: 8, user_id: 1 },
    ],
  };

  const current = teams.find((t) => t.id === teamId.value);

  team.value = current ?? null;
  members.value = current ? teamMembersData[current.id] || [] : [];
};

/* =========================
   COMPUTED
========================= */
const currentProject = computed(() => {
  if (!team.value) return null;
  return projects.value.find((p) => p.id === team.value!.project_id) ?? null;
});

/* =========================
   HELPERS
========================= */
const getTeamGradient = (seed: number) => {
  const pair = colors[seed % colors.length];
  return `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`;
};

const getUserName = (userId: number | null) => {
  if (!userId) return "Not assigned";
  return users.value.find((u) => u.id === userId)?.full_name ?? `User #${userId}`;
};

const getUserRole = (userId: number | null) => {
  if (!userId) return "";
  return users.value.find((u) => u.id === userId)?.role ?? "";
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
   LOAD
========================= */
const loadData = async () => {
  loading.value = true;

  setTimeout(() => {
    initDummyData();
    loading.value = false;
  }, 400);
};

/* =========================
   EVENTS
========================= */
const handleMemberAdded = () => {
  // fake behavior for now
  if (team.value) {
    members.value.push({
      id: Date.now(),
      user_id: 1,
    });
  }
};

/* =========================
   INIT
========================= */
onMounted(loadData);
</script>
<style scoped>
.team-hero {
  border-radius: 1.25rem;
  padding: 1.25rem;
}

.detail-block .label {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.detail-block .value {
  font-weight: 600;
  color: #111827;
}

.member-card {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  padding: 1rem;
  height: 100%;
}
</style>