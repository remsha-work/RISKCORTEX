<template>
  <form class="risk-form" @submit.prevent="submit">
    <div class="form-head">
      <div>
        <h2>{{ mode === "edit" ? "Update Risk" : "Create Risk" }}</h2>
        <p>Enter the risk details like a real engine.</p>
      </div>

      <button type="button" class="btn-close-like" @click="$emit('cancel')">×</button>
    </div>

    <div class="form-grid">
      <div class="field wide">
        <label>Title</label>
        <input v-model="form.title" type="text" placeholder="Risk title" required />
      </div>

      <div class="field wide">
        <label>Description</label>
        <textarea v-model="form.description" rows="4" placeholder="Describe the risk..." required></textarea>
      </div>

      <div class="field">
        <label>Project</label>
        <select v-model="form.project" required>
          <option v-for="p in projectList" :key="p.value" :value="p.value">{{ p.label }}</option>
        </select>
      </div>

      <div class="field">
        <label>Owner</label>
        <select v-model="form.owner" required>
          <option v-for="o in ownerList" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
      </div>

      <div class="field">
        <label>Level</label>
        <select v-model="form.level" required>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>

      <div class="field">
        <label>Status</label>
        <select v-model="form.status" required>
          <option>Open</option>
          <option>Mitigated</option>
          <option>Closed</option>
        </select>
      </div>

      <div class="field">
        <label>Probability (1-10)</label>
        <input v-model.number="form.probability" type="number" min="1" max="10" required />
      </div>

      <div class="field">
        <label>Impact (1-10)</label>
        <input v-model.number="form.impact" type="number" min="1" max="10" required />
      </div>

      <div class="field wide">
        <label>Tags</label>
        <input v-model="tagsText" type="text" placeholder="payments, delay, security" />
      </div>

      <div class="field wide">
        <label>Mitigation Plan</label>
        <textarea v-model="form.mitigationPlan" rows="4" placeholder="Mitigation strategy..." required></textarea>
      </div>
    </div>

    <div class="actions">
      <button class="btn-secondary-like" type="button" @click="$emit('cancel')">Cancel</button>
      <button class="btn-primary-like" type="submit" :disabled="loading">
        <span v-if="loading">Saving...</span>
        <span v-else>{{ mode === "edit" ? "Update Risk" : "Create Risk" }}</span>
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue";
import type { Risk, RiskInput } from "@/models/risk";

const props = withDefaults(
  defineProps<{
    mode?: "create" | "edit";
    loading?: boolean;
    risk?: Risk | null;
    projects?: { label: string; value: string }[];
    owners?: { label: string; value: string }[];
  }>(),
  {
    mode: "create",
    loading: false,
    risk: null,
    projects: () => [],
    owners: () => [],
  }
);

const emit = defineEmits<{
  (e: "submit", payload: RiskInput): void;
  (e: "cancel"): void;
}>();

const defaultProjects = [
  { label: "E-Commerce Platform", value: "E-Commerce Platform" },
  { label: "AI Dashboard System", value: "AI Dashboard System" },
  { label: "Mobile Banking App", value: "Mobile Banking App" },
  { label: "Risk Intelligence", value: "Risk Intelligence" },
];

const defaultOwners = [
  { label: "Alice Johnson", value: "Alice Johnson" },
  { label: "Bob Smith", value: "Bob Smith" },
  { label: "Charlie Brown", value: "Charlie Brown" },
  { label: "Diana Prince", value: "Diana Prince" },
  { label: "Ethan Hunt", value: "Ethan Hunt" },
  { label: "Sophia Lee", value: "Sophia Lee" },
];

const projectList = computed(() => props.projects?.length ? props.projects : defaultProjects);
const ownerList = computed(() => props.owners?.length ? props.owners : defaultOwners);

const form = reactive<RiskInput>({
  title: "",
  description: "",
  project: defaultProjects[0].value,
  owner: defaultOwners[0].value,
  level: "Medium",
  status: "Open",
  probability: 5,
  impact: 5,
  mitigationPlan: "",
  tags: [],
});

const tagsText = ref("");

const sync = () => {
  const risk = props.risk;
  if (!risk) {
    form.title = "";
    form.description = "";
    form.project = projectList.value[0]?.value ?? "Risk Intelligence";
    form.owner = ownerList.value[0]?.value ?? "System";
    form.level = "Medium";
    form.status = "Open";
    form.probability = 5;
    form.impact = 5;
    form.mitigationPlan = "";
    form.tags = [];
    tagsText.value = "";
    return;
  }

  form.title = risk.title;
  form.description = risk.description;
  form.project = risk.project;
  form.owner = risk.owner;
  form.level = risk.level;
  form.status = risk.status;
  form.probability = risk.probability;
  form.impact = risk.impact;
  form.mitigationPlan = risk.mitigationPlan;
  form.tags = risk.tags || [];
  tagsText.value = (risk.tags || []).join(", ");
};

watch(
  () => props.risk,
  () => sync(),
  { immediate: true, deep: true }
);

const submit = () => {
  emit("submit", {
    title: form.title.trim(),
    description: form.description.trim(),
    project: form.project,
    owner: form.owner,
    level: form.level,
    status: form.status,
    probability: Number(form.probability),
    impact: Number(form.impact),
    mitigationPlan: form.mitigationPlan.trim(),
    tags: tagsText.value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  });
};
</script>

<style scoped>
.risk-form {
  padding: 26px;
}

.form-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: start;
  margin-bottom: 20px;
}

.form-head h2 {
  margin: 0;
  font-weight: 900;
  color: #0f172a;
}

.form-head p {
  margin: 6px 0 0;
  color: #64748b;
}

.btn-close-like {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #fff;
  font-size: 1.5rem;
  line-height: 1;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.field {
  display: grid;
  gap: 8px;
}

.field.wide {
  grid-column: 1 / -1;
}

label {
  font-size: 0.84rem;
  font-weight: 800;
  color: #334155;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

input, select, textarea {
  width: 100%;
  border-radius: 16px;
  border: 1px solid #dbe3ee;
  padding: 0.9rem 1rem;
  outline: none;
  background: #fff;
}

input:focus, select:focus, textarea:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.12);
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 18px;
}

.btn-primary-like,
.btn-secondary-like {
  border-radius: 14px;
  padding: 0.9rem 1.15rem;
  font-weight: 800;
  border: none;
}

.btn-primary-like {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff;
}

.btn-secondary-like {
  background: #e2e8f0;
  color: #0f172a;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .actions {
    flex-direction: column;
  }
}
</style>