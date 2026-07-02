import { Header } from "@/components/Header";
import { AnalyzeForm } from "@/components/AnalyzeForm";

export default function AnalyzePage() {
  return (
    <div className="min-h-screen gradient-radar">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Analyze Your Product</h1>
          <p className="text-muted">
            Tell us about your product and we&apos;ll find your users.
          </p>
        </div>
        <div className="bg-card border border-card-border rounded-2xl p-6 sm:p-8">
          <AnalyzeForm />
        </div>
      </main>
    </div>
  );
}
