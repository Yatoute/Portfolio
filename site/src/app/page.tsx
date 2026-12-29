import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { FlagshipCard } from "@/components/FlagshipCard";
import { HeroMetric } from "@/components/HeroMetric";
import { flagship, projects } from "@/lib/projects";

const modelLevelSkills = [
  "LoRA sur un modèle de voix (OmniVoice) — diction publicitaire, en production",
  "ViT fine-tuning (LoRA, LP-FT) — détection de contenu généré par IA",
  "Whisper / NLLB — ASR et traduction en contexte bas-ressource",
  "CTranslate2 — optimisation d'inférence GPU",
  "QLoRA / LoRA fine-tuning (LLaMA-Factory)",
  "GPT-2 from scratch + chargement de checkpoints officiels",
  "OpenCLIP — embeddings & sélection de keyframes",
];

const agentSkills = [
  "Agents autonomes multi-phases — planification, exécution, contrôle (Claude Code)",
  "Conception d'outils et de skills pour agents, contrôles déterministes",
  "Garde-fous : validation humaine, conteneurs isolés, sorties réseau filtrées",
  "Évaluation de modèles, choix par phase, optimisation du cache et des coûts",
  "Modèles auto-hébergés sur GPU serverless (image Docker, poids intégrés)",
  "LangGraph — agents RAG multi-outils",
];

export default function Home() {
  const featured = projects.filter((p) => p !== flagship).slice(0, 4);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-28 px-6 py-20 sm:py-28">
      {/* Hero */}
      <section className="animate-fade-up flex flex-col gap-8">
        <p
          className="text-sm font-bold uppercase tracking-[0.2em]"
          style={{ color: "var(--accent)" }}
        >
          AI Engineer
        </p>
        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Je construis des{" "}
          <span className="text-gradient">agents IA autonomes</span> et je{" "}
          <span className="whitespace-nowrap">fine-tune</span> des modèles, jusqu&apos;en production.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          J&apos;ai créé <strong className="font-semibold text-foreground">Vidiane</strong>,
          un agent IA en ligne qui part du lien d&apos;une plateforme et rend une
          publicité vidéo finie : il écrit, filme, anime, monte et se relit. Chez
          Opsci AI, je développe la détection d&apos;images et de vidéos générées
          par IA (rappel ×6 sur l&apos;image, en production) et j&apos;ai conçu un
          agent qui diagnostique et corrige des Cloud Functions. J&apos;ai aussi fine-tuné Whisper et NLLB pour trois langues
          togolaises sans ressources numériques.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/projects"
            className="rounded-full px-6 py-3 text-sm font-bold text-background transition-transform hover:scale-105"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
          >
            Voir les projets
          </Link>
          <Link
            href="/cv"
            className="card-glass rounded-full px-6 py-3 text-sm font-bold transition-colors hover:border-border-strong"
          >
            Télécharger le CV
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <HeroMetric
            value="1 lien → 1 pub"
            label="agent IA de production vidéo, en ligne"
            projectSlug="vidiane"
            projectName="Vidiane"
          />
          <HeroMetric
            value="89.8%"
            label="rappel détection images IA (vs 14.4%)"
            projectSlug="detection-images-ia"
            projectName="Détection d'images IA"
          />
          <HeroMetric
            value="8.9%"
            label="WER éwé (Whisper fine-tuné)"
            projectSlug="asr-langues-togolaises"
            projectName="ASR langues togolaises"
          />
          <HeroMetric
            value="-90%"
            label="de coût infra (traduction)"
            projectSlug="translation-cost-optimization"
            projectName="Moteur de traduction"
          />
        </div>
      </section>

      {/* Flagship project */}
      <section className="flex flex-col gap-8">
        <h2 className="text-3xl font-extrabold tracking-tight">Projet phare</h2>
        <FlagshipCard project={flagship} />
      </section>

      {/* Positioning: agents & systems vs model-level */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div
          className="card-glass glow-border flex flex-col gap-4 rounded-3xl p-7"
          style={{ "--glow-color": "var(--badge-agent-fg)" } as React.CSSProperties}
        >
          <h2 className="text-sm font-bold uppercase tracking-wide" style={{ color: "var(--badge-agent-fg)" }}>
            Agents IA &amp; systèmes
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm text-muted">
            {agentSkills.map((s) => (
              <li key={s} className="flex gap-2.5">
                <span style={{ color: "var(--badge-agent-fg)" }}>▸</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="card-glass glow-border flex flex-col gap-4 rounded-3xl p-7"
          style={{ "--glow-color": "var(--badge-model-fg)" } as React.CSSProperties}
        >
          <h2 className="text-sm font-bold uppercase tracking-wide" style={{ color: "var(--badge-model-fg)" }}>
            Travail au niveau modèle
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm text-muted">
            {modelLevelSkills.map((s) => (
              <li key={s} className="flex gap-2.5">
                <span style={{ color: "var(--badge-model-fg)" }}>▸</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured projects */}
      <section className="flex flex-col gap-8">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight">Autres projets à fort impact</h2>
          <Link href="/projects" className="text-sm font-semibold hover:underline" style={{ color: "var(--accent)" }}>
            Tous les projets →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
