import { LaunchHeader } from "@/components/ProductRadarHeader";
import { AnalyzeForm } from "@/components/launch/AnalyzeForm";

export default function LaunchAnalyzePage() {
  return (
    <div className="min-h-screen gradient-hero">
      <LaunchHeader />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <p className="text-sm text-launch font-medium mb-2">BuilderRadar</p>
          <h1 className="text-3xl font-bold mb-2">Find Your First Users</h1>
          <p className="text-muted">
            Tell us about your product and get communities, positioning feedback, and a launch plan.
          </p>
        </div>
        <div className="bg-card border border-card-border rounded-2xl p-6 sm:p-8">
          <AnalyzeForm />
        </div>
      </main>
    </div>
  );
}
