import { promises as fs } from "fs";
import path from "path";
import type {
  DashboardStats,
  FeedbackCluster,
  FeedbackItem,
  Insight,
  Project,
  SyncJob,
} from "./types";

const DATA_DIR = path.join(process.cwd(), ".data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const data = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, data: T): Promise<void> {
  await ensureDir();
  await fs.writeFile(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
}

export const DEMO_USER_ID = "demo-user-0000-0000-0000-000000000001";

export async function getProjects(userId: string): Promise<Project[]> {
  const projects = await readJson<Project[]>("projects.json", []);
  return projects.filter((p) => p.userId === userId);
}

export async function getProject(id: string): Promise<Project | null> {
  const projects = await readJson<Project[]>("projects.json", []);
  return projects.find((p) => p.id === id) ?? null;
}

export async function createProject(
  project: Omit<Project, "id" | "createdAt" | "updatedAt">
): Promise<Project> {
  const projects = await readJson<Project[]>("projects.json", []);
  const now = new Date().toISOString();
  const newProject: Project = {
    ...project,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  projects.push(newProject);
  await writeJson("projects.json", projects);
  return newProject;
}

export async function updateProject(
  id: string,
  updates: Partial<Project>
): Promise<Project | null> {
  const projects = await readJson<Project[]>("projects.json", []);
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return null;
  projects[index] = { ...projects[index], ...updates, updatedAt: new Date().toISOString() };
  await writeJson("projects.json", projects);
  return projects[index];
}

export async function deleteProject(id: string): Promise<boolean> {
  const projects = await readJson<Project[]>("projects.json", []);
  const filtered = projects.filter((p) => p.id !== id);
  if (filtered.length === projects.length) return false;
  await writeJson("projects.json", filtered);

  const feedback = await readJson<FeedbackItem[]>("feedback.json", []);
  await writeJson("feedback.json", feedback.filter((f) => f.projectId !== id));

  const clusters = await readJson<FeedbackCluster[]>("clusters.json", []);
  await writeJson("clusters.json", clusters.filter((c) => c.projectId !== id));

  const insights = await readJson<Insight[]>("insights.json", []);
  await writeJson("insights.json", insights.filter((i) => i.projectId !== id));

  return true;
}

export async function getFeedback(projectId: string): Promise<FeedbackItem[]> {
  const items = await readJson<FeedbackItem[]>("feedback.json", []);
  return items
    .filter((f) => f.projectId === projectId)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function upsertFeedback(items: FeedbackItem[]): Promise<number> {
  const existing = await readJson<FeedbackItem[]>("feedback.json", []);
  const existingKeys = new Set(existing.map((f) => `${f.projectId}:${f.source}:${f.sourceId}`));
  let newCount = 0;

  for (const item of items) {
    const key = `${item.projectId}:${item.source}:${item.sourceId}`;
    if (!existingKeys.has(key)) {
      existing.push(item);
      existingKeys.add(key);
      newCount++;
    }
  }

  await writeJson("feedback.json", existing);
  return newCount;
}

export async function getClusters(projectId: string): Promise<FeedbackCluster[]> {
  const clusters = await readJson<FeedbackCluster[]>("clusters.json", []);
  return clusters
    .filter((c) => c.projectId === projectId)
    .sort((a, b) => b.count - a.count);
}

export async function saveClusters(clusters: FeedbackCluster[]): Promise<void> {
  const existing = await readJson<FeedbackCluster[]>("clusters.json", []);
  const projectIds = new Set(clusters.map((c) => c.projectId));
  const filtered = existing.filter((c) => !projectIds.has(c.projectId));
  await writeJson("clusters.json", [...filtered, ...clusters]);
}

export async function getInsights(projectId: string): Promise<Insight[]> {
  const insights = await readJson<Insight[]>("insights.json", []);
  return insights
    .filter((i) => i.projectId === projectId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function saveInsights(insights: Insight[]): Promise<void> {
  const existing = await readJson<Insight[]>("insights.json", []);
  existing.push(...insights);
  await writeJson("insights.json", existing);
}

export async function clearInsights(projectId: string, type?: string): Promise<void> {
  const insights = await readJson<Insight[]>("insights.json", []);
  const filtered = insights.filter(
    (i) => i.projectId !== projectId || (type && i.type !== type)
  );
  await writeJson("insights.json", filtered);
}

export async function createSyncJob(job: Omit<SyncJob, "id">): Promise<SyncJob> {
  const jobs = await readJson<SyncJob[]>("sync-jobs.json", []);
  const newJob: SyncJob = { ...job, id: crypto.randomUUID() };
  jobs.push(newJob);
  await writeJson("sync-jobs.json", jobs);
  return newJob;
}

export async function updateSyncJob(
  id: string,
  updates: Partial<SyncJob>
): Promise<SyncJob | null> {
  const jobs = await readJson<SyncJob[]>("sync-jobs.json", []);
  const index = jobs.findIndex((j) => j.id === id);
  if (index === -1) return null;
  jobs[index] = { ...jobs[index], ...updates };
  await writeJson("sync-jobs.json", jobs);
  return jobs[index];
}

export async function getLatestSyncJob(projectId: string): Promise<SyncJob | null> {
  const jobs = await readJson<SyncJob[]>("sync-jobs.json", []);
  return (
    jobs
      .filter((j) => j.projectId === projectId)
      .sort((a, b) => {
        const aTime = a.startedAt ?? "";
        const bTime = b.startedAt ?? "";
        return bTime.localeCompare(aTime);
      })[0] ?? null
  );
}

export function computeDashboardStats(
  feedback: FeedbackItem[],
  clusters: FeedbackCluster[],
  recommendation?: string
): DashboardStats {
  const positiveCount = feedback.filter((f) => f.sentiment === "positive").length;
  const neutralCount = feedback.filter((f) => f.sentiment === "neutral").length;
  const negativeCount = feedback.filter((f) => f.sentiment === "negative").length;

  const featureClusters = clusters
    .filter((c) => c.category === "feature_request")
    .slice(0, 10)
    .map((c) => ({ theme: c.theme, count: c.count }));

  const problemClusters = clusters
    .filter((c) => ["bug", "complaint", "ux_problem"].includes(c.category))
    .slice(0, 10)
    .map((c) => ({ theme: c.theme, count: c.count, priority: c.priority }));

  const sentimentByDate = new Map<string, { positive: number; neutral: number; negative: number }>();
  for (const item of feedback) {
    const date = item.publishedAt.split("T")[0];
    const entry = sentimentByDate.get(date) ?? { positive: 0, neutral: 0, negative: 0 };
    entry[item.sentiment]++;
    sentimentByDate.set(date, entry);
  }

  const sentimentTrend = Array.from(sentimentByDate.entries())
    .map(([date, counts]) => ({ date, ...counts }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30);

  return {
    totalFeedback: feedback.length,
    positiveCount,
    neutralCount,
    negativeCount,
    topFeatures: featureClusters,
    topProblems: problemClusters,
    sentimentTrend,
    recommendation,
  };
}

export async function getFeedbackCountThisMonth(projectId: string): Promise<number> {
  const items = await getFeedback(projectId);
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  return items.filter((f) => new Date(f.analyzedAt) >= startOfMonth).length;
}
