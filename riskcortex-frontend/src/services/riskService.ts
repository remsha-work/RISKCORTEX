import type { Risk, RiskInput, RiskLevel, RiskStatus } from "@/models/risk";

const STORAGE_KEY = "rc_risk_engine_session";

const read = (): Risk[] => {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as Risk[]) : [];
};

const write = (risks: Risk[]) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(risks));
};

const uid = () => Math.random().toString(36).slice(2, 10);

const clamp = (value: number, min = 1, max = 10) =>
  Math.max(min, Math.min(max, value));

const scoreOf = (probability: number, impact: number) =>
  clamp(probability) * clamp(impact);

const levelOf = (score: number): RiskLevel => {
  if (score >= 81) return "Critical";
  if (score >= 56) return "High";
  if (score >= 26) return "Medium";
  return "Low";
};

const demoSeed: RiskInput[] = [
  {
    title: "Payment Gateway Delay",
    description: "Third-party payment provider may cause checkout slowdown during peak traffic.",
    project: "E-Commerce Platform",
    owner: "Alice Johnson",
    level: "High",
    status: "Open",
    probability: 8,
    impact: 8,
    mitigationPlan: "Introduce retry logic, fallback provider, and alerting.",
    tags: ["payments", "third-party", "latency"],
  },
  {
    title: "Scope Creep in Dashboard",
    description: "Additional reporting requests could extend the delivery window.",
    project: "AI Dashboard System",
    owner: "Bob Smith",
    level: "Medium",
    status: "Open",
    probability: 6,
    impact: 5,
    mitigationPlan: "Freeze scope, approvals for new requests, weekly review.",
    tags: ["scope", "delivery", "planning"],
  },
  {
    title: "Mobile Crash on Low RAM Devices",
    description: "Older Android devices may crash when opening analytics-heavy screens.",
    project: "Mobile Banking App",
    owner: "Diana Prince",
    level: "Critical",
    status: "Open",
    probability: 9,
    impact: 9,
    mitigationPlan: "Profile memory usage, optimize bundles, and add graceful fallback views.",
    tags: ["mobile", "performance", "crash"],
  },
  {
    title: "Delayed QA Signoff",
    description: "Testing queue may delay approval for release candidate.",
    project: "QA Release Cycle",
    owner: "Charlie Brown",
    level: "Low",
    status: "Mitigated",
    probability: 3,
    impact: 4,
    mitigationPlan: "Use parallel test execution and daily defect triage.",
    tags: ["qa", "release", "testing"],
  },
];

export const riskService = {
  getAll(): Risk[] {
    return read();
  },

  getById(id: string): Risk | undefined {
    return read().find((risk) => risk.id === id);
  },

  seedDemoRisks(): Risk[] {
    const existing = read();
    if (existing.length > 0) return existing;

    const now = new Date();
    const seeded: Risk[] = demoSeed.map((item, index) => {
      const createdAt = new Date(now.getTime() - index * 86400000).toISOString();
      const score = scoreOf(item.probability, item.impact);
      return {
        ...item,
        id: uid(),
        score,
        createdAt,
        updatedAt: createdAt,
      };
    });

    write(seeded);
    return seeded;
  },

  create(risk: RiskInput): Risk {
    const risks = read();
    const now = new Date().toISOString();

    const created: Risk = {
      ...risk,
      probability: clamp(risk.probability),
      impact: clamp(risk.impact),
      level: levelOf(scoreOf(risk.probability, risk.impact)),
      id: uid(),
      score: scoreOf(risk.probability, risk.impact),
      createdAt: now,
      updatedAt: now,
      tags: risk.tags ?? [],
    };

    risks.unshift(created);
    write(risks);
    return created;
  },

  update(id: string, patch: Partial<RiskInput>): Risk | null {
    const risks = read();
    const index = risks.findIndex((risk) => risk.id === id);
    if (index === -1) return null;

    const current = risks[index];
    const probability = patch.probability ?? current.probability;
    const impact = patch.impact ?? current.impact;
    const score = scoreOf(probability, impact);

    const updated: Risk = {
      ...current,
      ...patch,
      probability: clamp(probability),
      impact: clamp(impact),
      score,
      level: levelOf(score),
      updatedAt: new Date().toISOString(),
      tags: patch.tags ?? current.tags ?? [],
    };

    risks[index] = updated;
    write(risks);
    return updated;
  },

  delete(id: string): void {
    const risks = read().filter((risk) => risk.id !== id);
    write(risks);
  },

  clearAll(): void {
    sessionStorage.removeItem(STORAGE_KEY);
  },

  getSummary() {
    const risks = read();
    const total = risks.length;
    const open = risks.filter((r) => r.status === "Open").length;
    const mitigated = risks.filter((r) => r.status === "Mitigated").length;
    const closed = risks.filter((r) => r.status === "Closed").length;
    const critical = risks.filter((r) => r.level === "Critical").length;
    const high = risks.filter((r) => r.level === "High").length;
    const avgScore = total
      ? Math.round(risks.reduce((sum, r) => sum + r.score, 0) / total)
      : 0;

    return { total, open, mitigated, closed, critical, high, avgScore };
  },

  forecast(risk: Risk) {
    const base = risk.score;
    return [
      base,
      Math.round(base * 1.08),
      Math.round(base * 1.16),
      Math.round(base * 1.24),
    ];
  },

  recommendMitigations(risk: Risk) {
    const base = [
      "Assign a clear owner and review cadence.",
      "Define a fallback or rollback plan.",
      "Add early warning indicators and thresholds.",
    ];

    if (risk.level === "Critical") {
      base.unshift("Escalate to leadership immediately.");
      base.push("Create a weekly mitigation checkpoint.");
    } else if (risk.level === "High") {
      base.unshift("Add a risk response owner.");
    } else if (risk.level === "Medium") {
      base.unshift("Monitor closely and track triggers.");
    } else {
      base.unshift("Track as a watch item in the dashboard.");
    }

    return base;
  },

  testHypothesis(risk: Risk, scenario: string) {
    const text = scenario.toLowerCase();
    const score = risk.score;

    if (text.includes("delay") || text.includes("late")) {
      return score >= 64
        ? "The risk is likely to increase sharply if the schedule slips."
        : "A delay may increase the score, but the risk remains manageable.";
    }

    if (text.includes("budget") || text.includes("cost")) {
      return score >= 49
        ? "Cost pressure can push this risk into a higher severity band."
        : "Budget change has limited impact in this scenario.";
    }

    if (text.includes("scope")) {
      return "Scope expansion is a clear amplifier for this risk.";
    }

    return score >= 56
      ? "The hypothesis indicates this risk is sensitive to change."
      : "The hypothesis suggests this risk is relatively stable.";
  },

  scan(text: string): RiskInput[] {
    const value = text.toLowerCase();
    const found: RiskInput[] = [];

    const pushIf = (condition: boolean, risk: RiskInput) => {
      if (condition) found.push(risk);
    };

    pushIf(
      value.includes("delay") || value.includes("late"),
      {
        title: "Delivery Delay Risk",
        description: "The text suggests a potential schedule slippage risk.",
        project: "Risk Intelligence",
        owner: "System Scanner",
        level: "High",
        status: "Open",
        probability: 7,
        impact: 8,
        mitigationPlan: "Add buffer time, review dependencies, and monitor milestones.",
        tags: ["scanner", "schedule"],
      }
    );

    pushIf(
      value.includes("cost") || value.includes("budget"),
      {
        title: "Budget Overrun Risk",
        description: "The text indicates possible budget pressure.",
        project: "Risk Intelligence",
        owner: "System Scanner",
        level: "Medium",
        status: "Open",
        probability: 6,
        impact: 6,
        mitigationPlan: "Review scope, approve spending thresholds, and track burn rate.",
        tags: ["scanner", "budget"],
      }
    );

    pushIf(
      value.includes("crash") || value.includes("error"),
      {
        title: "System Stability Risk",
        description: "Potential application stability issues were detected.",
        project: "Risk Intelligence",
        owner: "System Scanner",
        level: "Critical",
        status: "Open",
        probability: 8,
        impact: 9,
        mitigationPlan: "Add logging, fallback handling, and fix high-priority defects.",
        tags: ["scanner", "stability"],
      }
    );

    pushIf(
      value.includes("scope") || value.includes("change request"),
      {
        title: "Scope Creep Risk",
        description: "Uncontrolled requirement changes may affect delivery.",
        project: "Risk Intelligence",
        owner: "System Scanner",
        level: "Medium",
        status: "Open",
        probability: 6,
        impact: 5,
        mitigationPlan: "Use change control and confirm approvals before accepting scope changes.",
        tags: ["scanner", "scope"],
      }
    );

    return found;
  },
};