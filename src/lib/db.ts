import { WeeklyReport, CreateReportInput, UpdateReportInput } from './types';

// In-memory storage (Map keyed by id)
const store = new Map<string, WeeklyReport>();

export function validateWeekFormat(week: string): boolean {
  return /^\d{4}-W\d{2}$/.test(week);
}

export function getReports(author?: string): WeeklyReport[] {
  const all = Array.from(store.values());
  if (author) {
    return all.filter((r) => r.author === author).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getReportById(id: string): WeeklyReport | undefined {
  return store.get(id);
}

export function createReport(input: CreateReportInput): WeeklyReport {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const report: WeeklyReport = {
    id,
    author: input.author,
    week: input.week,
    done: input.done,
    nextPlan: input.nextPlan,
    risk: input.risk || '',
    createdAt,
  };
  store.set(id, report);
  return report;
}

export function updateReport(id: string, input: UpdateReportInput): WeeklyReport | undefined {
  const existing = store.get(id);
  if (!existing) return undefined;

  const updated: WeeklyReport = {
    ...existing,
    ...input,
    risk: input.risk !== undefined ? input.risk : existing.risk,
  };
  store.set(id, updated);
  return updated;
}

export function deleteReport(id: string): boolean {
  return store.delete(id);
}
