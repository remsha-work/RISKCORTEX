<template>
  <div class="card shadow-sm border-0 add-member-card">
    <div class="card-body p-4">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h5 class="fw-bold mb-1">Add Member</h5>
          <p class="text-muted small mb-0">Select a user and add them to this team.</p>
        </div>
        <span class="badge bg-light text-dark rounded-pill px-3 py-2">
          {{ users.length }} users
        </span>
      </div>

      <div v-if="loadingUsers" class="text-muted small mb-3">
        Loading users...
      </div>

      <div v-else>
        <label class="form-label">User</label>
        <select v-model="selectedUserId" class="form-select mb-3">
          <option :value="null" disabled>Select a user</option>
          <option v-for="user in availableUsers" :key="user.id" :value="user.id">
            {{ user.full_name }} ({{ user.role }})
          </option>
        </select>

        <button
          class="btn btn-primary w-100"
          :disabled="addingMember || !selectedUserId"
          @click="addMember"
        >
          <span v-if="addingMember" class="spinner-border spinner-border-sm me-2"></span>
          Add Member
        </button>

        <div v-if="errorMessage" class="alert alert-danger mt-3 mb-0 py-2">
          {{ errorMessage }}
        </div>

        <div v-if="successMessage" class="alert alert-success mt-3 mb-0 py-2">
          {{ successMessage }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";

/* =========================
   PROPS
========================= */
const props = defineProps<{
  teamId: number;
  orgId: number | null;
  existingMemberIds?: number[];
}>();

const emit = defineEmits<{
  (e: "memberAdded"): void;
}>();

/* =========================
   STATE
========================= */
const users = ref<any[]>([]);
const selectedUserId = ref<number | null>(null);
const loadingUsers = ref(false);
const addingMember = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

/* =========================
   DUMMY USERS (HARD CODE)
========================= */
const dummyUsers = [
  { id: 1, full_name: "Alice Johnson", role: "admin" },
  { id: 2, full_name: "Bob Smith", role: "team_leader" },
  { id: 3, full_name: "Charlie Brown", role: "developer" },
  { id: 4, full_name: "Diana Prince", role: "project_manager" },
  { id: 5, full_name: "Ethan Hunt", role: "developer" },
  { id: 6, full_name: "Sophia Lee", role: "team_leader" },
];

/* =========================
   LOAD USERS (FAKE)
========================= */
const fetchUsers = () => {
  loadingUsers.value = true;

  setTimeout(() => {
    users.value = dummyUsers;
    loadingUsers.value = false;
  }, 300);
};

/* =========================
   AVAILABLE USERS
========================= */
const availableUsers = computed(() => {
  const blockedIds = new Set(props.existingMemberIds ?? []);
  return users.value.filter((user) => !blockedIds.has(user.id));
});

/* =========================
   ADD MEMBER (FAKE)
========================= */
const addMember = () => {
  errorMessage.value = "";
  successMessage.value = "";

  if (!selectedUserId.value) {
    errorMessage.value = "Please select a user.";
    return;
  }

  addingMember.value = true;

  setTimeout(() => {
    successMessage.value = "Member added successfully.";
    emit("memberAdded");

    selectedUserId.value = null;
    addingMember.value = false;

    // Remove user from list (simulate backend behavior)
    users.value = users.value.filter(
      (u) => u.id !== selectedUserId.value
    );
  }, 400);
};

/* =========================
   INIT
========================= */
onMounted(() => {
  fetchUsers();
});
</script>

<style scoped>
.add-member-card {
  border-radius: 1.25rem;
}
</style>