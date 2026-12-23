import type { BlogPost } from "./blog-types";
import { serviceHref, handReferences, type Reference } from "./procedures";

interface Topic {
  label: string;
  service: string | null;
  posts: string[];
}

/** Groups posts by treatment, so each links to its treatment page and to related posts. */
const topics: Topic[] = [
  { label: "Hand Surgery", service: "hand-surgery", posts: ["hand-surgery-plastic-surgeon", "hand-injuries-treatment-recovery", "nerve-repair-surgery-guide", "congenital-hand-deformities-children"] },
  { label: "Cleft Lip & Palate Surgery", service: "cleft-lip-repair", posts: ["cleft-lip-palate-parents-guide", "cleft-care-speech-therapy-followup", "vpi-surgery-speech-problems", "cleft-lip-revision-surgery"] },
  { label: "Craniofacial Surgery", service: "craniofacial-surgery", posts: ["craniofacial-surgery-mumbai", "paediatric-plastic-surgery-mumbai", "ear-reconstruction-otoplasty-mumbai", "advances-plastic-reconstructive-surgery"] },
  { label: "Rhinoplasty", service: "rhinoplasty", posts: ["rhinoplasty-nose-job-mumbai", "rhinoplasty-recovery-week-by-week", "jawline-contouring-facial-implants-mumbai", "facelift-surgery-mumbai-guide", "blepharoplasty-eyelid-surgery-mumbai"] },
  { label: "Burn & Scar Treatment", service: "burn-scar-treatment", posts: ["burn-scar-treatment-mumbai", "plastic-surgery-burn-rehabilitation", "keloid-hypertrophic-scar-treatment", "pressure-garments-burn-surgery", "scar-revision-surgery-mumbai", "skin-grafts-flap-surgery-guide", "tissue-expansion-reconstructive-surgery"] },
  { label: "Liposuction", service: "liposuction", posts: ["liposuction-mumbai-guide", "liposuction-vs-tummy-tuck-comparison", "gynecomastia-surgery-mumbai", "fat-grafting-natural-enhancement", "male-cosmetic-surgery-mumbai"] },
  { label: "Tummy Tuck", service: "tummy-tuck", posts: ["tummy-tuck-abdominoplasty-mumbai", "mommy-makeover-mumbai", "body-contouring-weight-loss-mumbai"] },
  { label: "Breast Surgery", service: "breast-surgery", posts: ["breast-surgery-options-mumbai", "breast-reconstruction-after-mastectomy"] },
  { label: "Cancer Reconstruction", service: "onco-reconstruction", posts: ["reconstructive-surgery-after-cancer", "microvascular-surgery-reconstruction"] },
  { label: "Trauma Repair", service: "trauma-repair", posts: ["facial-trauma-repair-mumbai", "plastic-surgery-accident-victims-mumbai"] },
  { label: "Complex Wound Management", service: "complex-wound-management", posts: ["complex-wound-management-mumbai", "wound-care-home-after-surgery"] },
  { label: "Diabetic Foot Treatment", service: "diabetic-foot", posts: ["diabetic-foot-treatment-mumbai"] },
];

/** Shown when a topic has fewer than three other posts. */
const general = ["first-plastic-surgery-consultation", "choose-best-plastic-surgeon-mumbai", "post-surgical-recovery-tips", "preparing-plastic-surgery-checklist"];

export function getBlogLinks(slug: string, published: BlogPost[]) {
  const topic = topics.find((t) => t.posts.includes(slug));
  const related = [...new Set([...(topic?.posts ?? []), ...general])]
    .filter((s) => s !== slug)
    .map((s) => published.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p))
    .slice(0, 3);
  return {
    treatment: topic?.service
      ? { label: topic.label, href: serviceHref(topic.service) }
      : { label: "All Treatments", href: "/services" },
    related,
  };
}

/** Sources checked on PubMed. Only posts whose text cites them are listed. */
export const blogReferences: Record<string, Reference[]> = {
  "hand-surgery-plastic-surgeon": handReferences.slice(0, 4),
};

/** Shorter titles for search results. The heading on the page stays the same. */
const shortTitles: Record<string, string> = {
  "what-is-plastic-surgery": "What Is Plastic Surgery? Cosmetic vs Reconstructive",
  "gynecomastia-surgery-mumbai": "Gynecomastia Surgery in Mumbai: Treatment & Recovery",
  "tummy-tuck-abdominoplasty-mumbai": "Tummy Tuck in Mumbai: Who Is the Right Candidate?",
  "breast-surgery-options-mumbai": "Breast Surgery Options in Mumbai: A Patient's Guide",
  "craniofacial-surgery-mumbai": "Craniofacial Surgery for Skull & Facial Deformities",
  "vpi-surgery-speech-problems": "VPI Surgery for Speech Problems After Cleft Palate",
  "scar-revision-surgery-mumbai": "Scar Revision Surgery in Mumbai: Minimising Scars",
  "reconstructive-surgery-after-cancer": "Reconstructive Surgery After Cancer: What to Know",
  "paediatric-plastic-surgery-mumbai": "Paediatric Plastic Surgery: Specialised Care for Children",
  "non-surgical-vs-plastic-surgery": "Non-Surgical Treatments vs Plastic Surgery",
  "facial-trauma-repair-mumbai": "Facial Trauma Repair After Accidents",
  "microvascular-surgery-reconstruction": "Microvascular Surgery in Reconstruction Explained",
  "cleft-care-speech-therapy-followup": "Cleft Care After Surgery: Speech Therapy & Follow-Up",
  "mommy-makeover-mumbai": "Mommy Makeover in Mumbai: Combining Procedures",
};

export function getSearchTitle(post: BlogPost): string {
  const title = shortTitles[post.slug] ?? post.title;
  const branded = `${title} | Dr. Somvanshi`;
  return branded.length <= 60 ? branded : title;
}
