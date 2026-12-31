import Image from "next/image";
import Link from "next/link";
import { Badge } from "./Badge";
import type { Project } from "@/lib/projects";

/** Carte large du projet phare : la couverture de sa vidéo à côté du résumé. */
export function FlagshipCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-glass glow-border group grid overflow-hidden rounded-3xl transition-transform duration-300 ease-out hover:-translate-y-1 md:grid-cols-[340px_1fr]"
      style={{ "--glow-color": "var(--badge-agent-fg)" } as React.CSSProperties}
    >
      {project.video && (
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[425px]">
          <Image
            src={project.video.poster}
            alt={project.video.alt}
            fill
            sizes="(min-width: 768px) 340px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/60 pl-1 text-2xl text-foreground backdrop-blur-sm transition-transform group-hover:scale-110"
          >
            ▶
          </span>
        </div>
      )}
      <div className="flex flex-col justify-center gap-5 p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <Badge type={project.badge} />
          <span className="text-xs font-medium" style={{ color: "var(--badge-model-fg)" }}>
            ● Produit en ligne
          </span>
        </div>
        <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="text-base leading-relaxed text-muted sm:text-lg">{project.oneLiner}</p>
        <ul className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <li key={m.label} className="flex flex-col">
              <span className="text-xl font-extrabold">{m.value}</span>
              <span className="text-xs text-muted">{m.label}</span>
            </li>
          ))}
        </ul>
        <span className="text-sm font-semibold group-hover:underline" style={{ color: "var(--accent)" }}>
          Voir la vidéo et l&apos;étude de cas →
        </span>
      </div>
    </Link>
  );
}
