import { ToolSection } from "@/components/ToolSection";
import { Sparkles, BrainCircuit, Target, Zap, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg">ResumeLens</span>
          </div>
          <nav className="flex items-center gap-4 text-sm text-muted-fg">
            <a href="#tool">Try It</a>
            <a href="#features">Features</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
          <Sparkles className="w-3 h-3" /> AI-Powered Resume Coach
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
          Make Your Resume Sound <span className="text-primary">Human Again</span>
        </h1>
        <p className="text-lg text-muted-fg max-w-xl mx-auto mb-8">
          Detect AI-generated fluff in your resume. Get specific, actionable rewrites
          that sound authentic, credible, and unmistakably human.
        </p>

        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-12">
          <div className="rounded-xl border border-danger/20 bg-danger/5 p-4">
            <p className="text-xs font-semibold text-danger mb-2">❌ AI-Generated Sound</p>
            <ul className="space-y-2 text-sm">
              <li className="line-through text-muted-fg">Spearheaded cross-functional initiatives to synergize operational workflows</li>
              <li className="line-through text-muted-fg">Orchestrated end-to-end project lifecycles leveraging agile methodologies</li>
              <li className="line-through text-muted-fg">Championed stakeholder engagement through strategic communication frameworks</li>
            </ul>
          </div>
          <div className="rounded-xl border border-success/20 bg-success/5 p-4">
            <p className="text-xs font-semibold text-success mb-2">✅ Authentic Human Voice</p>
            <ul className="space-y-2 text-sm">
              <li><span className="font-medium">Led a 4-person team</span> to redesign checkout, cutting cart abandonment by 18%</li>
              <li><span className="font-medium">Managed 12 projects</span> end-to-end in 2025, shipping 8 on time</li>
              <li><span className="font-medium">Presented results</span> to 50+ stakeholders, translating technical details</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Tool */}
      <ToolSection />

      {/* Features */}
      <section id="features" className="border-t border-border bg-muted/50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">Why ResumeLens?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { Icon: BrainCircuit, title: "AI-Fluff Detection", desc: "Spot templated, vague, and AI-sounding phrases that make recruiters roll their eyes." },
              { Icon: Target, title: "JD Match Analysis", desc: "Compare your resume against the job description — keyword by keyword, skill by skill." },
              { Icon: Zap, title: "Keep Your Voice", desc: "Rewrites that add specificity and evidence, not robotic jargon. Your experience, your style." },
            ].map((f, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6 text-center">
                <f.Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-fg">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-3">
          <Shield className="w-5 h-5 text-success shrink-0 mt-0.5" />
          <div className="text-sm text-muted-fg">
            <p className="font-medium text-foreground mb-1">Privacy First</p>
            <p>
              Your resume and job description are processed in memory only. Nothing is stored on our servers.
              Nothing is used for model training. Your data is discarded immediately after analysis.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-fg">
        <p>ResumeLens · Built for job seekers who want to sound human</p>
      </footer>
    </div>
  );
}
