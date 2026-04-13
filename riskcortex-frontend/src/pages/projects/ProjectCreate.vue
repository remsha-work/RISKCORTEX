<template>
  <div class="projects-page">
    <!-- Header -->
    <div class="projects-hero card shadow-sm border-0 mb-4">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <div class="eyebrow">Project Workspace</div>
          <h2 class="page-title mb-2">Create Project</h2>
          <p class="page-subtitle mb-0">
            Add a new project with backend-matching fields and save it directly to the system.
          </p>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <button class="btn btn-outline-secondary btn-sm" @click="goBack">
            Back to Projects
          </button>
        </div>
      </div>
    </div>

    <div class="create-layout">
      <div class="create-card card shadow-sm border-0">
        <div class="card-body p-4 p-lg-5">
          <form @submit.prevent="submitProject">
            <div class="row g-4">
              <!-- Basic Info -->
            
              <div class="col-12">
                
                <div class="section-title">Project Basics</div>
              </div>

              <div class="col-12 col-md-6">
                <label class="form-label">Organization ID</label>
                <input v-model.number="form.org_id" type="number" class="form-control" min="1" required />
              </div>

              <div class="col-12 col-md-6">
                <label class="form-label">Project Manager ID</label>
                <input
                  v-model.number="form.project_manager_id"
                  type="number"
                  class="form-control"
                  min="1"
                  required
                />
              </div>

              <div class="col-12">
                <label class="form-label">Project Name</label>
                <input v-model="form.name" type="text" class="form-control" required />
              </div>

              <div class="col-12">
                <label class="form-label">Description</label>
                <textarea
                  v-model="form.description"
                  class="form-control"
                  rows="5"
                  placeholder="Write a detailed project charter / overview..."
                ></textarea>
              </div>

              <!-- Planning -->
              <div class="col-12 mt-2">
                <div class="section-title">Planning Details</div>
              </div>

              <div class="col-12 col-md-4">
                <label class="form-label">Budget</label>
                <input
                  v-model.number="form.budget"
                  type="number"
                  class="form-control"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div class="col-12 col-md-4">
                <label class="form-label">Timeline</label>
                <input
                  v-model="form.timeline"
                  type="text"
                  class="form-control"
                  placeholder="Example: 6 months / Q2 2026"
                />
              </div>

              <div class="col-12 col-md-4">
                <label class="form-label">Status</label>
                <select v-model="form.status" class="form-select">
                  <option value="planned">Planned</option>
                  <option value="active">Active</option>
                  <option value="in review">In Review</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div class="col-12">
                <label class="form-label">Stakeholders</label>
                <textarea
                  v-model="form.stakeholders"
                  class="form-control"
                  rows="3"
                  placeholder="List the key stakeholders, departments, clients, or vendors..."
                ></textarea>
              </div>

              <!-- Dates -->
              <div class="col-12 mt-2">
                <div class="section-title">Dates</div>
              </div>

              <div class="col-12 col-md-6">
                <label class="form-label">Start Date</label>
                <input v-model="form.start_date" type="date" class="form-control" />
              </div>

              <div class="col-12 col-md-6">
                <label class="form-label">End Date</label>
                <input v-model="form.end_date" type="date" class="form-control" />
              </div>
            </div>

            <div v-if="error" class="alert alert-danger mt-4 mb-0">
              {{ error }}
            </div>

            <div class="d-flex justify-content-end gap-2 mt-4 pt-2">
              <button type="button" class="btn btn-outline-secondary" @click="goBack">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary-custom" :disabled="saving">
                {{ saving ? "Saving..." : "Create Project" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/* ---------------- FORM ---------------- */
const form = ref({
  name: "",
  description: "",
  status: "active",
  org_id: 1,
  project_manager_id: 1,
  project_manager_name: "New Manager",
  budget: 0,
  timeline: "",
  stakeholders: "",
  start_date: "",
  end_date: "",
});

const loading = ref(false);
const error = ref("");

/* ---------------- CREATE PROJECT ---------------- */
const submitProject = () => {
  loading.value = true;
  error.value = "";

  try {
    const newProject = {
      id: Date.now(), // unique ID
      ...form.value,
    };

    console.log("Project Created:", newProject);

    // NOTE: we are NOT persisting (as per your request)
    // but you can add localStorage here if needed

    router.push("/app/projects");
  } catch (err) {
    error.value = "Error creating project";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.projects-page {
  padding: 10px;
}

.projects-hero,
.create-card {
  border-radius: 18px;
  
}

.projects-hero {
  padding: 22px 24px;
  margin-bottom: 18px;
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

.create-layout {
  max-width: 1100px;
}

.create-card {
  background: white;
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.section-title {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text-main);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.form-label {
  font-weight: 700;
  color: var(--text-main);
}

.search-input,
.form-select,
.form-control,
textarea {
  border-radius: 12px;
  border-color: var(--border);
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

.create-layout{
  max-width: 1400px;
  margin: 40px auto;
}
</style>