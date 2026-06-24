import { WeeklyReport, CreateReportInput, UpdateReportInput } from './types';

// In-memory storage using global singleton to survive Next.js dev mode module reloading
declare global {
  // eslint-disable-next-line no-var
  var __reportStore: Map<string, WeeklyReport> | undefined;
}

function getStore(): Map<string, WeeklyReport> {
  if (!globalThis.__reportStore) {
    globalThis.__reportStore = new Map<string, WeeklyReport>();
  }
  return globalThis.__reportStore;
}

export function validateWeekFormat(week: string): boolean {
  return /^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/.test(week);
}

export function getReports(author?: string): WeeklyReport[] {
  const all = Array.from(getStore().values());
  if (author) {
    return all.filter((r) => r.author === author).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getReportById(id: string): WeeklyReport | undefined {
  return getStore().get(id);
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
  getStore().set(id, report);
  return report;
}

export function updateReport(id: string, input: UpdateReportInput): WeeklyReport | undefined {
  const existing = getStore().get(id);
  if (!existing) return undefined;

  const updated: WeeklyReport = {
    ...existing,
    ...input,
    risk: input.risk !== undefined ? input.risk : existing.risk,
  };
  getStore().set(id, updated);
  return updated;
}

export function deleteReport(id: string): boolean {
  return getStore().delete(id);
}
