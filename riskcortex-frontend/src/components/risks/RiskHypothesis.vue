<template>
  <div>
    <div class="head">
      <h4>Hypothesis Test</h4>
      <p>Test how a scenario may change this risk.</p>
    </div>

    <div v-if="!risk" class="empty-state">Select a risk to test a hypothesis.</div>

    <div v-else class="hypothesis-wrap">
      <textarea
        v-model="scenario"
        class="scenario-input"
        rows="3"
        placeholder="Example: What if the timeline slips by 2 weeks?"
      ></textarea>

      <div class="actions">
        <button class="test-btn" @click="runTest">Test Scenario</button>
      </div>

      <div v-if="result" class="result-box">
        {{ result }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Risk } from "@/models/risk";

const props = defineProps<{
  risk: Risk | null;
}>();

const scenario = ref("");
const result = ref("");

const runTest = () => {
  if (!props.risk || !scenario.value.trim()) {
    result.value = "Enter a scenario to test.";
    return;
  }

  const text = scenario.value.toLowerCase();
  const score = props.risk.score;

  if (text.includes("delay")) {
    result.value =
      score >= 64
        ? "This delay scenario pushes the risk closer to Critical."
        : "This delay increases exposure but stays manageable.";
    return;
  }

  if (text.includes("budget")) {
    result.value =
      score >= 49
        ? "Budget pressure could escalate this risk."
        : "Budget change has a limited effect here.";
    return;
  }

  if (text.includes("scope")) {
    result.value = "Scope growth is likely to raise the risk score.";
    return;
  }

  result.value =
    score >= 56
      ? "This scenario suggests the risk is sensitive to change."
      : "This scenario keeps the risk relatively stable.";
};
</script>

<style scoped>
.head h4 {
  margin: 0;
  font-weight: 900;
  color: #0f172a;
}

.head p {
  margin: 4px 0 0;
  color: #64748b;
}

.empty-state {
  margin-top: 12px;
  padding: 14px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
}

.hypothesis-wrap {
  margin-top: 12px;
}

.scenario-input {
  width: 100%;
  border-radius: 16px;
  border: 1px solid #dbe3ee;
  padding: 0.95rem 1rem;
  outline: none;
}

.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.test-btn {
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #0f172a, #334155);
  color: #fff;
  padding: 0.8rem 1rem;
  font-weight: 800;
}

.result-box {
  margin-top: 14px;
  padding: 14px;
  border-radius: 16px;
  background: #eef2ff;
  border: 1px solid #dbe4ff;
  color: #1e293b;
  line-height: 1.6;
}
</style>