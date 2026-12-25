export const owner = "https://github.com/sommayadeep";
export const studies = [
  {
    repo: "RoleYukti",
    title: "RoleYukti",
    slug: "roleyukti",
    category: "Developer tools",
    demo: "roleyukti",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    problem:
      "A job description can list a dozen requirements. Which projects actually demonstrate them?",
    solution:
      "I built a résumé editor that compares job requirements with a profile and GitHub evidence, then suggests projects for a one-page application.",
    flow: [
      "Job text + GitHub API",
      "Requirement groups",
      "Evidence scoring",
      "PDF / LaTeX",
    ],
    decision:
      "I separated degree and experience checks from technical coverage. The matching engine groups related requirements and scores the evidence with deterministic rules. A strong keyword match can still leave an eligibility gap.",
    detail:
      "Google sign-in connects the application tracker to a private Supabase workspace. Row policies isolate saved jobs and résumé versions. Private project evidence requires explicit inclusion.",
    test: "The repository includes regression tests for project selection, analysis and private repository handling. Match percentages describe coverage, not hiring odds.",
    next: "Compare the rankings with human selections for ambiguous job descriptions.",
    proof: "src/lib/match.ts",
  },
  {
    repo: "TrustOra",
    title: "TRUSTORA",
    slug: "trustora",
    category: "Blockchain",
    demo: "",
    stack: ["Solidity", "USDC", "Arc Testnet", "Next.js"],
    problem:
      "A freelancer needs proof of delivery while a client needs control over milestone payments.",
    solution:
      "I worked on a wallet-based escrow prototype that records the agreed milestone, its funding and the fingerprint of submitted work.",
    flow: [
      "Signed agreement",
      "USDC approval",
      "Arc escrow",
      "Work hash",
      "Client release",
    ],
    decision:
      "The contract separates funding from release. A client approves the token transfer before funding and can request a revision after submission. A hash binds the evidence to a version without putting the whole file on chain.",
    detail:
      "Separate wallet sessions identify the client and freelancer. The evaluation adapter is advisory. It cannot release funds on its own.",
    test: "The README records a two-wallet Arc Testnet demonstration through release. Mock USDC and escrow synchronisation tests cover development paths. Live 0G inference remains unconfirmed.",
    next: "Exercise interrupted wallet sessions and transaction retries in a browser harness.",
    proof: "packages/contracts/contracts/TrustoraEscrow.sol",
  },
  {
    repo: "ASTRA-powered-by-AIPOS",
    title: "ASTRA",
    slug: "astra",
    category: "AI/ML",
    demo: "astra-by-aipos",
    stack: ["Next.js", "FastAPI", "ChromaDB", "Ollama"],
    problem:
      "Switching between chat, uploaded documents and planning tools breaks the thread of a research task.",
    solution:
      "I built a workspace that routes requests to specialist agents and retrieves context from indexed documents.",
    flow: [
      "Next.js workspace",
      "FastAPI",
      "Prompt router",
      "Research / planning / code / memory",
      "Model provider",
    ],
    decision:
      "The router selects agents by prompt keywords. Research produces a model-generated brief. Provider selection supports local Ollama and hosted inference so the same workflow can run in different environments.",
    detail:
      "Document queries follow a separate path. Text is split into chunks, embedded and indexed for retrieval. Conversation history and user memory support follow-up requests.",
    test: "The deployed workspace exposes files and chat history. The retrieval service includes a hash fallback if the embedding model fails, which limits semantic matching.",
    next: "Measure retrieval recall separately for each embedding path.",
    proof: "backend/app/services/agents.py",
  },
  {
    repo: "booklens",
    title: "BookLens",
    slug: "booklens",
    category: "AI/ML",
    demo: "booklenz",
    stack: ["Next.js", "Django", "ChromaDB", "SQLite"],
    problem: "Readers need to check where a generated answer came from.",
    solution:
      "I connected book ingestion to a question-answering pipeline that returns source passages alongside answers.",
    flow: [
      "Scrape or upload",
      "Django REST",
      "Overlapping chunks",
      "ChromaDB search",
      "Cited answer",
    ],
    decision:
      "Overlap preserves sentences at chunk boundaries. Sentence Transformers encode the chunks and the service can scope retrieval to a single book.",
    detail:
      "The Next.js client requests analysis and recommendations through Django. The service caches repeated questions and can retrieve from the database when vector search is unavailable.",
    test: "The public deployment reaches sign-in. The source implements a fallback answer from retrieved chunks. Citation accuracy behind authentication was not measured.",
    next: "Evaluate citation precision against a hand-labelled question set.",
    proof: "backend/books/services/rag.py",
  },
  {
    repo: "Certi-Trust",
    title: "CertiTrust",
    slug: "certitrust",
    category: "Blockchain",
    demo: "certi-trustz",
    stack: ["Solidity", "Ethereum", "IPFS"],
    problem:
      "A certificate can look authentic even after it has been altered or withdrawn.",
    solution:
      "I built a verification workflow around document fingerprints, authorised issuers and revocation checks.",
    flow: [
      "Document",
      "Content hash",
      "Issuer contract",
      "Verification lookup",
    ],
    decision:
      "The contract checks issuer permissions separately from the public verification path. A hash lookup lets the verifier check integrity without comparing rendered documents.",
    detail:
      "The contract tracks issuance and revocation separately. Its README describes Sepolia. The current wallet interface identifies Avalanche Fuji and IPFS, so the two versions should be evaluated separately.",
    test: "The Solidity source exposes issue, revoke and verify operations. The public wallet screen was checked without signing a transaction.",
    next: "Publish network-specific contract addresses and repeatable verification fixtures.",
    proof: "contracts/CertificateVerification.sol",
  },
  {
    repo: "Purple-Beans",
    title: "Purple Beans",
    slug: "purple-beans",
    category: "Full-stack",
    demo: "purple-beans",
    stack: ["Next.js", "Supabase", "Razorpay", "NextAuth"],
    problem:
      "A coffee seller needs each storefront purchase to connect to inventory and fulfilment.",
    solution:
      "During my internship I shipped a responsive shop with payment processing, inventory management and order tracking.",
    flow: [
      "Storefront",
      "Checkout",
      "Razorpay",
      "Order record",
      "Admin orders",
    ],
    decision:
      "Product and order screens give staff separate views of what is available and what needs fulfilment. This keeps catalog edits outside the customer checkout flow.",
    detail:
      "I integrated Razorpay and worked through production build failures. The repository includes NextAuth sign-in routes and distinct administrative product and order pages.",
    test: "The public shop opens to the collection browser. The repository includes a Razorpay check script. No real payment was made during review.",
    next: "Add a replay test for duplicate payment confirmations.",
    proof: "frontend/src/app/admin/orders/page.tsx",
  },
];
export const shots = [
  "roleyukti",
  "trustora",
  "astra-powered-by-aipos",
  "booklens-eta",
  "certi-trustz",
  "purple-beans",
];
export const categories = [
  "AI/ML",
  "Full-stack",
  "Backend",
  "Blockchain",
  "Developer tools",
  "Research",
  "Academic",
  "DSA",
];
export type Project = {
  repo: string;
  title: string;
  description: string;
  category: string;
  language: string;
  stack: string[];
  stars: number;
  updated: string;
  url: string;
  demo: string;
  image: string;
  featured: boolean;
  hidden: boolean;
  slug: string;
};
export function curated(s: (typeof studies)[number]): Project {
  return {
    repo: s.repo,
    title: s.title,
    description: s.solution,
    category: s.category,
    language: "",
    stack: s.stack,
    stars: 0,
    updated: "",
    url: owner + "/" + s.repo,
    demo: s.demo ? "https://" + s.demo + ".vercel.app/" : "",
    image: "/" + shots[studies.indexOf(s)] + ".webp",
    featured: true,
    hidden: false,
    slug: s.slug,
  };
}
