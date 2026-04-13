<template>
  <div class="card shadow-sm border-0 h-100">
    <div class="card-body">
      <h5 class="card-title">{{ team.name }}</h5>

      <p class="mb-1">
        <strong>Team Lead:</strong> {{ teamLeadName }}
      </p>

      <p class="mb-2">
        <strong>Members:</strong> {{ memberCount }}
      </p>

      <button class="btn btn-primary btn-sm me-2" @click="$emit('view', team)">
        View Details
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

/* =========================
   ROUTER
========================= */
const router = useRouter();

/* =========================
   PROPS
========================= */
const props = defineProps<{
  team: any;
}>();

/* =========================
   STATE
========================= */
const users = ref<any[]>([]);
const teamMembers = ref<any[]>([]);

/* =========================
   DUMMY USERS
========================= */
const dummyUsers = [
  { id: 1, full_name: "Alice Johnson" },
  { id: 2, full_name: "Bob Smith" },
  { id: 3, full_name: "Charlie Brown" },
  { id: 4, full_name: "Diana Prince" },
  { id: 5, full_name: "Ethan Hunt" },
  { id: 6, full_name: "Sophia Lee" },
];

/* =========================
   DUMMY TEAM MEMBERS
========================= */
const dummyTeamMembers: Record<number, any[]> = {
  1: [
    { id: 1, user_id: 2 },
    { id: 2, user_id: 3 },
  ],
  2: [
    { id: 3, user_id: 1 },
    { id: 4, user_id: 4 },
    { id: 5, user_id: 5 },
  ],
  3: [
    { id: 6, user_id: 3 },
  ],
  4: [
    { id: 7, user_id: 5 },
    { id: 8, user_id: 6 },
  ],
};

/* =========================
   LOAD DATA
========================= */
const loadData = () => {
  users.value = dummyUsers;
  teamMembers.value = dummyTeamMembers[props.team.id] || [];
};

/* =========================
   HELPERS
========================= */
const getUserName = (id: number) => {
  const user = users.value.find((u) => u.id === id);
  return user ? user.full_name : "Unknown";
};

const teamLeadName = computed(() =>
  getUserName(props.team.team_lead_id)
);

const memberCount = computed(() => teamMembers.value.length);

/* =========================
   NAVIGATION (FIX)
========================= */
const goToTeamDetails = () => {
  router.push(`/app/teams/${props.team.id}`);
};

/* =========================
   INIT
========================= */
onMounted(() => {
  loadData();
});
</script>