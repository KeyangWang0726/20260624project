export interface WeeklyReport {
  id: string;
  author: string;
  week: string; // YYYY-Www format, e.g., 2026-W26
  done: string;
  nextPlan: string;
  risk: string;
  createdAt: string; // ISO8601
}

export type CreateReportInput = Omit<WeeklyReport, 'id' | 'createdAt' | 'risk'> & { risk?: string };
export type UpdateReportInput = Partial<Omit<WeeklyReport, 'id' | 'createdAt'>>;
