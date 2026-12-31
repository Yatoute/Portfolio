export type Badge = "model" | "orchestration" | "infra" | "agent";

export const badgeLabels: Record<Badge, string> = {
  model: "Modèle open-weight fine-tuné",
  orchestration: "Orchestration API",
  infra: "Infra ML production",
  agent: "Agent autonome",
};

export type ProjectStatus = "case-study" | "live-demo" | "write-up" | "live-product";

export type Metric = { value: string; label: string };

/** Vidéo verticale 9:16 servie depuis /public. */
export type ProjectVideo = { src: string; poster: string; alt: string; caption: string };

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  badge: Badge;
  status: ProjectStatus;
  metrics: Metric[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  /** Produit en ligne : adresse du site et de ses réalisations publiques. */
  siteUrl?: string;
  galleryUrl?: string;
  video?: ProjectVideo;
  group: "opsci" | "perso";
};

export const projects: Project[] = [
  {
    slug: "vidiane",
    title: "Vidiane — l'agent IA qui écrit, filme et monte des publicités vidéo",
    oneLiner:
      "Mon agent IA reçoit le lien d'une plateforme et rend une publicité finie : il écrit, filme les vrais écrans, anime, monte et se relit. Sa voix vient d'un modèle que j'ai affiné et que j'héberge sur GPU.",
    badge: "agent",
    status: "live-product",
    metrics: [
      { value: "En ligne", label: "sur vidiane.com" },
      { value: "LoRA", label: "voix affinée maison, auto-hébergée sur RunPod" },
      { value: "Agent", label: "du lien à la vidéo finie" },
    ],
    stack: [
      "Claude Code (Opus & Sonnet 5.5)",
      "OmniVoice + LoRA (PEFT)",
      "PyTorch",
      "RunPod Serverless",
      "Python",
      "Playwright",
      "FFmpeg",
      "Next.js",
      "PostgreSQL",
      "Docker",
    ],
    siteUrl: "https://vidiane.com",
    galleryUrl: "https://vidiane.com/galerie",
    video: {
      src: "/videos/vidiane-228-colis-express.mp4",
      poster: "/videos/vidiane-228-colis-express.jpg",
      alt: "Publicité réalisée par Vidiane pour 228 Colis Express : une jeune femme cherche un voyageur pour Lomé",
      caption: "Publicité réalisée par Vidiane pour 228 Colis Express, un bon plan 228 Connect.",
    },
    group: "perso",
  },
  {
    slug: "detection-images-ia",
    title: "Détection d'images générées par IA — rappel ×6, en production",
    oneLiner:
      "J'ai trouvé les angles morts d'un détecteur ViT face aux générateurs récents, puis je les ai corrigés par un fine-tuning LoRA en deux étages. En production chez Opsci.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "89.8%", label: "rappel (vs 14.4% avant)" },
      { value: "0.971", label: "AUC (vs 0.779)" },
      { value: "Prod", label: "chez Opsci, ~5$/M posts" },
    ],
    stack: ["ViT-Small (Community Forensics)", "PEFT/LoRA", "PyTorch", "LP-FT"],
    demoUrl: "/demos/detection-images",
    group: "opsci",
  },
  {
    slug: "detection-videos-ia",
    title: "Détection de vidéos générées par IA — tête d'attention temporelle",
    oneLiner:
      "Mon détecteur d'images, moyenné image par image, ne retrouvait que 44.7% des vidéos IA. Une tête d'attention temporelle entraînée sur 50k vidéos porte le rappel à 84.8%.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "84.8%", label: "rappel (vs 44.7% moyenne)" },
      { value: "0.939", label: "AUC" },
      { value: "50 123", label: "vidéos d'entraînement" },
    ],
    stack: ["ViT-Small (Community Forensics)", "Transformer (tête temporelle)", "PEFT/LoRA", "Lambda Cloud (A10)"],
    demoUrl: "/demos/detection-videos",
    group: "opsci",
  },
  {
    slug: "asr-langues-togolaises",
    title: "ASR pour l'éwé, le kabiyè et le moba",
    oneLiner:
      "J'ai appris à Whisper trois langues nationales du Togo qu'aucun modèle ne connaissait, en constituant les corpus et en ajoutant leurs jetons de langue.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "8.9%", label: "WER (éwé, solo)" },
      { value: "16.3%", label: "WER multilingue joint" },
      { value: "3", label: "langues zéro-ressource" },
    ],
    stack: ["Whisper (medium)", "PyTorch", "Silero VAD", "MMS forced alignment"],
    demoUrl: "/demos/asr-togolais",
    group: "perso",
  },
  {
    slug: "traduction-langues-togolaises",
    title: "Traduction éwé/kabiyè/moba ↔ français",
    oneLiner:
      "J'ai trouvé un défaut systématique de NLLB (accents français perdus), puis affiné un modèle unique qui traduit entre le français et trois langues togolaises, sur 6 Go de VRAM.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "BLEU 19.0", label: "moba → français" },
      { value: "95%", label: "bug d'accents détecté puis corrigé" },
      { value: "6 Go", label: "VRAM (Adafactor + fp16)" },
    ],
    stack: ["NLLB-200 (600M)", "Adafactor", "Hugging Face Transformers"],
    demoUrl: "/demos/traduction-togolais",
    group: "perso",
  },
  {
    slug: "translation-cost-optimization",
    title: "Moteur de traduction — -90% de coût, ×77 plus rapide",
    oneLiner:
      "J'ai remplacé un service de traduction externe par un moteur intégré sur GPU (CTranslate2), qui regroupe les requêtes en batchs. Même qualité, 50 langues, 90% de coût en moins.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "-90%", label: "de coût infra" },
      { value: "×77", label: "plus rapide" },
      { value: "30.7ms", label: "par document" },
    ],
    stack: ["CTranslate2", "Argos Translate", "PyTorch", "GCP Cloud Functions", "Cloud Tasks"],
    demoUrl: "/demos/video-mining",
    group: "opsci",
  },
  {
    slug: "video-mining-pipeline",
    title: "Pipeline de video mining à grande échelle",
    oneLiner:
      "J'ai construit le pipeline qui découpe les vidéos collectées en scènes, en choisit les images clés et les transcrit, à un millier de vidéos par heure.",
    badge: "infra",
    status: "live-demo",
    metrics: [
      { value: "~1000", label: "vidéos/h (scènes)" },
      { value: "~500", label: "vidéos/h (transcription)" },
      { value: "×2.3", label: "moins d'appels GPU" },
    ],
    stack: ["PySceneDetect", "OpenCLIP", "WhisperX", "GCP Cloud Functions"],
    demoUrl: "/demos/video-mining",
    group: "opsci",
  },
  {
    slug: "monitoring-agent",
    title: "Agent de monitoring des Cloud Functions de scraping",
    oneLiner:
      "J'ai conçu un agent qui diagnostique et corrige lui-même les Cloud Functions de scraping en production, avec des garde-fous stricts.",
    badge: "agent",
    status: "case-study",
    metrics: [
      { value: "Auto-fix", label: "du code d'extraction" },
      { value: "Sessions", label: "reconnectées en parallèle" },
      { value: "Cloud Run", label: "service et jobs" },
    ],
    stack: ["Claude Code CLI", "Playwright", "Cloud Tasks", "Cloud Run Jobs"],
    group: "opsci",
  },
  {
    slug: "gptlight",
    title: "GPT-Light — GPT-2 from scratch + fine-tuning",
    oneLiner:
      "J'ai réimplémenté GPT-2 en PyTorch, chargé à la main les poids officiels d'OpenAI, puis affiné le modèle pour classer des spams.",
    badge: "model",
    status: "live-demo",
    metrics: [
      { value: "96.96%", label: "accuracy (spam)" },
      { value: "124M/355M", label: "params chargés" },
      { value: "48%→97%", label: "après fine-tuning" },
    ],
    stack: ["PyTorch", "tiktoken", "GPT-2 (OpenAI checkpoints)"],
    demoUrl: "/demos/spam-classifier",
    repoUrl: "https://github.com/Yatoute/gpt-light",
    group: "perso",
  },
  {
    slug: "chatpdf",
    title: "ChatPDF — agent RAG agentique",
    oneLiner:
      "Mon agent LangGraph choisit lui-même comment chercher dans un document : recherche sémantique, passages voisins, lecture d'une page entière.",
    badge: "orchestration",
    status: "live-demo",
    metrics: [
      { value: "5", label: "outils agent" },
      { value: "OCR", label: "intégré" },
      { value: "Auto", label: "résumé de contexte" },
    ],
    stack: ["LangGraph", "FastAPI", "FAISS", "Streamlit"],
    demoUrl: "/demos/chatpdf",
    group: "perso",
  },
  {
    slug: "queryrewriter",
    title: "QueryRewriter — fine-tuning QLoRA de Qwen",
    oneLiner:
      "J'ai généré 15k exemples synthétiques et affiné Qwen 9B par QLoRA pour reformuler les questions de suivi dans un assistant RAG.",
    badge: "model",
    status: "write-up",
    metrics: [
      { value: "15 391", label: "exemples générés" },
      { value: "r16/α32", label: "QLoRA" },
      { value: "A100", label: "RunPod" },
    ],
    stack: ["LLaMA-Factory", "PEFT/QLoRA", "Qwen", "sentence-transformers"],
    group: "perso",
  },
  {
    slug: "watchagent",
    title: "WatchAgent — surveillance vidéo par VLM local",
    oneLiner:
      "Un flux vidéo découpé en scènes par vision classique, puis décrit par un VLM local (Qwen2.5-VL) qui se souvient des scènes précédentes.",
    badge: "agent",
    status: "write-up",
    metrics: [
      { value: "Tri", label: "par vision classique avant le VLM" },
      { value: "Qwen2.5-VL", label: "local (Ollama)" },
      { value: "3", label: "scènes de mémoire" },
    ],
    stack: ["OpenCV", "Ollama", "Qwen2.5-VL", "FFmpeg"],
    group: "perso",
  },
];

/** Projet mis en avant sur l'accueil et en tête de la page Projets. */
export const flagship: Project = projects[0];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
