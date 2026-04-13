import { reactive } from "vue";
import type { Risk, RiskInput } from "@/models/risk";
import { riskService } from "@/services/riskService";

const state = reactive({
  risks: [] as Risk[],
  selectedRisk: null as Risk | null,
  lastSyncedAt: "",
});

const sync = () => {
  state.risks = riskService.getAll();
  state.lastSyncedAt = new Date().toISOString();
};

export const riskStore = {
  state,

  loadRisks() {
    riskService.seedDemoRisks();
    sync();
    if (!state.selectedRisk && state.risks.length > 0) {
      state.selectedRisk = state.risks[0];
    }
  },

  seedDemoRisks() {
    riskService.seedDemoRisks();
    sync();
  },

  selectRisk(id: string) {
    state.selectedRisk = riskService.getById(id) || null;
  },

  createRisk(data: RiskInput) {
    riskService.create(data);
    sync();
  },

  updateRisk(id: string, data: Partial<RiskInput>) {
    riskService.update(id, data);
    sync();
    if (state.selectedRisk?.id === id) {
      state.selectedRisk = riskService.getById(id) || null;
    }
  },

  deleteRisk(id: string) {
    riskService.delete(id);
    sync();
    if (state.selectedRisk?.id === id) {
      state.selectedRisk = state.risks[0] || null;
    }
  },

  clearAll() {
    riskService.clearAll();
    sync();
    state.selectedRisk = null;
  },

  scanText(text: string) {
    const detected = riskService.scan(text);
    detected.forEach((risk) => riskService.create(risk));
    sync();
    return detected.length;
  },

  forecastRisk(id: string) {
    const risk = state.risks.find((item) => item.id === id);
    return risk ? riskService.forecast(risk) : [];
  },

  recommendMitigations(id: string) {
    const risk = state.risks.find((item) => item.id === id);
    return risk ? riskService.recommendMitigations(risk) : [];
  },

  testHypothesis(id: string, scenario: string) {
    const risk = state.risks.find((item) => item.id === id);
    return risk ? riskService.testHypothesis(risk, scenario) : "No risk selected.";
  },

  getSummary() {
    return riskService.getSummary();
  },
};