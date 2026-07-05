"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Ear, Loader2, Plus } from "lucide-react";
import { Header } from "@/components/Header";
import type { Project } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Your Projects</h1>
            <p className="text-muted mt-1">Monitor customer feedback across all your products</p>
          </div>
          <Link
            href="/onboarding"
            className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-card border border-card-border rounded-2xl p-12 text-center">
            <Ear className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">No projects yet</h2>
            <p className="text-muted mb-6">Create your first project to start analyzing feedback</p>
            <Link
              href="/onboarding"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Project
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-card border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors flex items-center justify-between group"
              >
                <div>
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                  <p className="text-sm text-muted mt-1">
                    {project.subreddits.length} subreddit{project.subreddits.length !== 1 ? "s" : ""}
                    {project.appStoreUrl ? " · App Store connected" : ""}
                    {" · "}Created {formatDate(project.createdAt)}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
