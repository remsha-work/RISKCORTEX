<template>
  <div>
    <h6 class="mb-3">Team Members</h6>

    <ul class="list-group">
      <li
        v-for="member in members"
        :key="member.id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        {{ getUserName(member.user_id) }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

/* =========================
   PROPS
========================= */
const props = defineProps<{
  members: any[];
}>();

/* =========================
   DUMMY USERS (LOCAL DATA)
========================= */
const usersMap = ref<Record<number, string>>({});

/* =========================
   HARD CODED USERS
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
   INIT USERS MAP
========================= */
const loadUsers = () => {
  dummyUsers.forEach((u) => {
    usersMap.value[u.id] = u.full_name;
  });
};

/* =========================
   GET USER NAME
========================= */
const getUserName = (id: number) => {
  return usersMap.value[id] || `User #${id}`;
};

/* =========================
   INIT
========================= */
onMounted(() => {
  loadUsers();
});
</script>