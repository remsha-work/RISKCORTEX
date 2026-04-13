<template>
  <div class="scanner-card">
    <div class="head">
      <div>
        <h4>Risk Scanner</h4>
        <p>Paste a note and scan for risk triggers.</p>
      </div>
    </div>

    <textarea
      v-model="query"
      rows="4"
      class="scanner-input"
      placeholder="Example: Delay in API delivery and budget pressure..."
    ></textarea>

    <div class="scanner-actions">
      <button class="scanner-btn" @click="scan">Scan</button>
    </div>

    <div v-if="suggestions.length" class="scanner-results">
      <div class="scanner-result" v-for="item in suggestions" :key="item.title">
        <strong>{{ item.title }}</strong>
        <span>{{ item.level }} • {{ item.project }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { riskService } from "@/services/riskService";

const emit = defineEmits<{
  (e: "scan", text: string): void;
}>();

const query = ref("");

const suggestions = computed(() => (query.value.trim() ? riskService.scan(query.value) : []));

const scan = () => {
  if (!query.value.trim()) return;
  emit("scan", query.value.trim());
};
</script>

<style scoped>
.scanner-card {
  border-radius: 22px;
  padding: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e2e8f0;
}

.head h4 {
  margin: 0;
  font-weight: 900;
  color: #0f172a;
}

.head p {
  margin: 4px 0 0;
  color: #64748b;
}

.scanner-input {
  width: 100%;
  margin-top: 14px;
  border-radius: 16px;
  border: 1px solid #dbe3ee;
  padding: 0.95rem 1rem;
  outline: none;
}

.scanner-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.scanner-btn {
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #0f172a, #334155);
  color: #fff;
  padding: 0.8rem 1rem;
  font-weight: 800;
}

.scanner-results {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}

.scanner-result {
  padding: 12px 14px;
  border-radius: 16px;
  background: #eef2ff;
  border: 1px solid #dbe4ff;
  display: grid;
  gap: 4px;
}

.scanner-result span {
  color: #475569;
  font-size: 0.84rem;
}
</style>