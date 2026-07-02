import type { AnalysisReport } from "./types";

const CREDITS_KEY = "builderradar_credits";
const REPORTS_KEY = "builderradar_reports";
const FREE_CREDITS = 3;

export function getCredits(): number {
  if (typeof window === "undefined") return FREE_CREDITS;
  const stored = localStorage.getItem(CREDITS_KEY);
  if (stored === null) {
    localStorage.setItem(CREDITS_KEY, String(FREE_CREDITS));
    return FREE_CREDITS;
  }
  return parseInt(stored, 10);
}

export function useCredit(): boolean {
  const credits = getCredits();
  if (credits <= 0) return false;
  localStorage.setItem(CREDITS_KEY, String(credits - 1));
  return true;
}

export function saveReport(report: AnalysisReport): void {
  const reports = getReports();
  reports.unshift(report);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports.slice(0, 20)));
}

export function getReports(): AnalysisReport[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(REPORTS_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as AnalysisReport[];
  } catch {
    return [];
  }
}

export function getReport(id: string): AnalysisReport | null {
  return getReports().find((r) => r.id === id) ?? null;
}
