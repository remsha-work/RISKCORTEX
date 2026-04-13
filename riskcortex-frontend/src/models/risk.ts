export type RiskLevel = "Low" | "Medium" | "High" | "Critical";
export type RiskStatus = "Open" | "Mitigated" | "Closed";

export interface RiskInput {
  title: string;
  description: string;
  project: string;
  owner: string;
  level: RiskLevel;
  status: RiskStatus;
  probability: number; // 1–10
  impact: number; // 1–10
  mitigationPlan: string;
  tags?: string[];
}

export interface Risk extends RiskInput {
  id: string;
  score: number;
  createdAt: string;
  updatedAt: string;
}