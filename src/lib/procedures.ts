export interface Reference {
  text: string;
  url: string;
}

export interface Procedure {
  slug: string;
  /** Slugs in services.ts that this page covers */
  services: string[];
  name: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
  references: Reference[];
}

const pubmed = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;

export const handReferences: Reference[] = [
  { text: "Peters SE, Jha B, Ross M. Rehabilitation following surgery for flexor tendon injuries of the hand. Cochrane Database Syst Rev. 2021;1:CD012479.", url: pubmed("33434949") },
  { text: "Dunlop RLE, Wormald JCR, Jain A. Outcome of surgical repair of adult digital nerve injury: a systematic review. BMJ Open. 2019;9(3):e025443.", url: pubmed("30872549") },
  { text: "Lusa V, Karjalainen TV, Pääkkönen M, et al. Surgical versus non-surgical treatment for carpal tunnel syndrome. Cochrane Database Syst Rev. 2024;1:CD001552.", url: pubmed("38189479") },
  { text: "Braun TL, Trost JG, Pederson WC. Syndactyly release. Semin Plast Surg. 2016;30(4):162-170.", url: pubmed("27895538") },
  { text: "Wong S, Banhidy N, Kanapathy M, Nikkhah D. Outcomes of single digit replantation for amputation proximal to the flexor digitorum superficialis insertion: a systematic review with meta-analysis. Microsurgery. 2023;43(4):408-417.", url: pubmed("36285787") },
];

export const procedures: Procedure[] = [
  {
    slug: "hand-surgery",
    services: ["hand-surgery"],
    name: "Hand Surgery",
    metaTitle: "Hand Surgery in Mumbai | Dr. Prasanna Somvanshi",
    metaDescription: "Hand surgery in Mumbai for cut tendons and nerves, fractures, finger injuries, carpal tunnel and children's hand differences. Know when to seek urgent care.",
    image: "/images/services/hand-surgery.jpg",
    imageAlt: "Hand surgery",
    intro: "Hand surgery treats injuries, nerve compression and birth differences of the hand and fingers. The aim is a hand that moves, feels and grips as well as possible. Dr. Prasanna Somvanshi, MCh (Plastic Surgery), sees adults and children with hand problems at hospitals in Mumbai and Thane.",
    sections: [
      { heading: "When a hand injury is urgent", paragraphs: ["Go to the nearest hospital emergency department straight away if you have:"], list: ["A finger or part of a finger that has been cut off", "A deep cut with a finger that will not bend or straighten", "Numbness beyond a cut", "A finger that is pale, blue or cold", "A crushed hand, or a wound with bone showing", "Spreading redness, swelling and fever after a hand wound"] },
      { heading: "If a finger has been cut off", paragraphs: ["Wrap the part in clean, damp gauze and seal it in a plastic bag. Place that bag on ice mixed with water. Do not put the part directly on ice, and take it with you.", "Reattachment is not possible or advisable in every case. It depends on the level and type of injury, the condition of the part and the patient's health. In a review of single-finger reattachment at the more difficult level near the base of the finger, movement was reduced, but patients reported better hand scores than after amputation [5]."] },
      { heading: "Conditions treated", list: ["Tendon injuries that stop a finger bending or straightening", "Nerve injuries that cause numbness or weakness", "Hand and finger fractures", "Skin loss and crush injuries that need grafts or flaps", "Carpal tunnel syndrome and trigger finger", "Dupuytren's contracture and ganglion cysts", "Joined fingers (syndactyly) and extra fingers (polydactyly) in children"] },
      { heading: "Tendon repair and hand therapy", paragraphs: ["A cut tendon does not usually rejoin by itself, because its ends pull apart. Surgery stitches the ends together. A splint and guided exercises follow, because the repair needs protection while the finger is kept from becoming stiff.", "Research has not shown that one exercise programme is clearly best [1]. The plan is therefore set for the individual repair, and it is important not to change it without advice."] },
      { heading: "Nerve repair: what to expect", paragraphs: ["Nerves recover slowly, often over months. In a review of finger nerve injuries in adults, repair gave better fine touch than no repair, but fewer than one in four repaired nerves returned to normal. The quality of the evidence was low [2]. It is better to know this before surgery than after it."] },
      { heading: "Carpal tunnel: surgery is not always the first step", paragraphs: ["Splints or an injection are reasonable first options when symptoms are tolerable. Surgery probably leads to improvement more often than splinting in the long term, although the average difference in symptoms and hand function is small [3]. Severe or lasting symptoms need an examination, and sometimes nerve tests."] },
      { heading: "Hand differences in children", paragraphs: ["Joined fingers are among the most common hand differences present at birth. Surgery separates the fingers and creates a natural web space, sometimes with a skin graft. Results are usually good when only skin is joined. When bones are also joined, surgery is harder and complications are more common [4]. The right age depends on which fingers are involved, so an early opinion is useful even if surgery is later."] },
      { heading: "Risks to discuss", list: ["Infection, bleeding and scarring", "Stiffness", "Lasting numbness or sensitivity", "A repaired tendon coming apart", "The need for another operation"] },
    ],
    faqs: [
      { q: "Can a plastic surgeon operate on the hand?", a: "Yes. Hand surgery is part of plastic surgery training in India, along with repair of skin, tendons and nerves. Orthopaedic surgeons also treat many hand conditions." },
      { q: "How long does recovery take?", a: "It depends on what was repaired. A small skin repair may heal in a couple of weeks, while tendon and nerve injuries can take months. You will be given a timeline for your own operation." },
      { q: "What should I bring to the consultation?", a: "Bring any X-rays, nerve test reports, discharge papers and a list of your medicines. Tell the doctor which hand you use most and what work you do." },
    ],
    references: handReferences,
  },
  {
    slug: "cleft-lip-palate-surgery",
    services: ["cleft-lip-repair", "cleft-palate-repair", "vpi-surgery"],
    name: "Cleft Lip & Palate Surgery",
    metaTitle: "Cleft Lip & Palate Surgery Mumbai | Dr. Somvanshi",
    metaDescription: "Cleft lip and palate surgery in Mumbai by Dr. Prasanna Somvanshi, MCh, with a Smile Train cleft fellowship. Timing, feeding, speech and follow-up explained.",
    image: "/images/services/cleft-lip-repair.jpg",
    imageAlt: "Cleft lip and palate care",
    intro: "A cleft is a gap in the lip, the roof of the mouth, or both, that is present at birth. It can be treated. Dr. Prasanna Somvanshi, MCh (Plastic Surgery), completed a Comprehensive Cleft Fellowship under Smile Train India and treats children at hospitals including NH SRCC Children's Hospital.",
    sections: [
      { heading: "First steps for parents", paragraphs: ["Clefts affect about 1.7 in every 1,000 babies born worldwide [1]. In the first days, feeding matters most. Babies with a cleft palate often need a special bottle or feeding position, so ask for feeding help early and have your baby's weight checked regularly.", "Get medical help promptly if your baby has trouble breathing, cannot feed or is not gaining weight."] },
      { heading: "The usual stages of care", list: ["Cleft lip repair, usually in the first months of life", "Cleft palate repair, usually within the first 12 to 18 months", "Hearing checks and speech assessment as your child grows", "Dental and orthodontic care", "Further surgery to the gum, lip, nose or palate if needed"] },
      { heading: "When should the palate be repaired?", paragraphs: ["A trial of 558 babies with cleft palate alone compared surgery at 6 months with surgery at 12 months. At age 5, a problem with closing off the nose during speech was seen in 8.9% of the 6-month group and 15.0% of the 12-month group [2].", "The trial included medically fit babies in well-resourced hospitals. It did not study babies with cleft lip and palate together. Your baby's weight, health and type of cleft all affect the right time."] },
      { heading: "Speech after palate repair", paragraphs: ["Some children still have air escaping through the nose when they speak. This is called velopharyngeal insufficiency, or VPI. A speech assessment shows whether therapy, surgery or both are needed."] },
      { heading: "Why follow-up matters", paragraphs: ["Clefts can affect speech, hearing, appearance and confidence, so children usually need care from several specialists as they grow [1]. Surgery is one part of that care."] },
      { heading: "Risks to discuss", list: ["Bleeding, infection and breathing problems after surgery", "A small opening in the palate (fistula)", "Visible scarring", "Speech problems that need therapy or more surgery", "The effects of surgery on facial growth"] },
    ],
    faqs: [
      { q: "Did I do something to cause the cleft?", a: "Usually no single cause can be found. Clefts result from a mix of genetic and environmental factors. A doctor can advise if genetic counselling would help." },
      { q: "Will my child need more than one operation?", a: "Often, yes, especially when both the lip and palate are involved. The number depends on the type of cleft and how your child grows." },
      { q: "Can we meet the surgeon before the baby is born?", a: "Yes. If a scan has shown a cleft, a consultation during pregnancy can help you plan feeding and early care." },
    ],
    references: [
      { text: "Mossey PA, Little J, Munger RG, Dixon MJ, Shaw WC. Cleft lip and palate. Lancet. 2009;374(9703):1773-1785.", url: pubmed("19747722") },
      { text: "Gamble C, Persson C, Willadsen E, et al. Timing of primary surgery for cleft palate. N Engl J Med. 2023;389(9):795-807.", url: pubmed("37646677") },
    ],
  },
  {
    slug: "craniofacial-surgery",
    services: ["craniofacial-surgery"],
    name: "Craniofacial Surgery",
    metaTitle: "Craniofacial Surgery in Mumbai | Dr. Somvanshi",
    metaDescription: "Craniofacial surgery in Mumbai for skull and facial differences in children and adults, including craniosynostosis. Signs to look for, treatment and risks.",
    image: "/images/services/craniofacial-surgery.jpg",
    imageAlt: "Skull model used to explain craniofacial surgery",
    intro: "Craniofacial surgery treats differences in the shape of the skull and face, whether present at birth or caused by injury. Dr. Prasanna Somvanshi, MCh (Plastic Surgery), sees children and adults with these conditions in Mumbai.",
    sections: [
      { heading: "Conditions assessed", list: ["Craniosynostosis, where skull joints close too early", "Facial differences linked to genetic syndromes", "Facial clefts", "Differences in the size or position of the jaws", "Deformity after facial fractures"] },
      { heading: "Is my baby's head shape normal?", paragraphs: ["Many babies have a flat area from lying in one position, and this is different from craniosynostosis. An examination can usually tell them apart, and a scan is used when needed.", "Ask for an early opinion if you notice a ridge along the skull, a head shape that is getting worse, or a head that is not growing as expected. Seek urgent care for repeated vomiting, unusual sleepiness, a bulging soft spot or fits."] },
      { heading: "How craniosynostosis is treated", paragraphs: ["Options range from open reshaping of the skull to smaller operations that release the closed joint. The choice depends on which joint is affected, the child's age, whether other procedures are needed and whether there are signs of raised pressure around the brain [1].", "In a review of 30 studies of endoscopic surgery, the typical age at operation was about 3 months, and helmet treatment afterwards was common. Most studies looked back at past cases, and there was no agreement on the best timing or technique [2]. Early referral keeps more options open."] },
      { heading: "A team decision", paragraphs: ["Surgery on the skull needs a team that includes a neurosurgeon, a children's anaesthetist and intensive care. Eye, hearing, dental and genetic specialists may also be involved. Not every hospital offers every operation, so the place of treatment is part of the plan."] },
      { heading: "Risks to discuss", list: ["Blood loss and transfusion", "Infection", "Leakage of fluid from around the brain", "Uneven shape or a need for more surgery", "Risks of anaesthesia in young children"] },
    ],
    faqs: [
      { q: "When should we see a specialist?", a: "As soon as there is a concern about skull shape. Some treatments are only suitable in the first months of life." },
      { q: "Does every unusual head shape need surgery?", a: "No. Flattening from lying in one position is usually managed without surgery." },
      { q: "Do adults have craniofacial surgery?", a: "Yes. Adults may need it after facial injury or for differences that were not fully treated in childhood." },
    ],
    references: [
      { text: "Sullivan LE, Li R, Tong VS, et al. Craniosynostosis: current evaluation and management. Ann Plast Surg. 2024;93(6S Suppl 3):S144-S149.", url: pubmed("39527402") },
      { text: "Porto Junior S, Meira DA, da Cunha BLB, et al. Endoscopic surgery for craniosynostosis: a systematic review and single-arm meta analysis. Clin Neurol Neurosurg. 2024;242:108296.", url: pubmed("38749357") },
    ],
  },
  {
    slug: "rhinoplasty",
    services: ["rhinoplasty"],
    name: "Rhinoplasty (Nose Surgery)",
    metaTitle: "Rhinoplasty in Mumbai | Dr. Prasanna Somvanshi",
    metaDescription: "Rhinoplasty in Mumbai with Dr. Prasanna Somvanshi, MCh (Plastic Surgery). Who it suits, breathing problems, recovery week by week, limits and risks.",
    image: "/images/services/rhinoplasty.jpg",
    imageAlt: "Rhinoplasty consultation",
    intro: "Rhinoplasty changes the shape of the nose, improves breathing, or does both. A good result suits your face and still lets you breathe well. Dr. Prasanna Somvanshi, MCh (Plastic Surgery), offers rhinoplasty at hospitals in Mumbai and Thane.",
    sections: [
      { heading: "What it can address", list: ["A bump on the bridge", "A wide, drooping or uneven tip", "A crooked nose, including after injury", "Blocked breathing caused by the nose's structure", "Nose differences linked to a cleft lip"] },
      { heading: "What happens at the consultation", paragraphs: ["You will be asked what bothers you, why you want surgery now and what result you expect. Your nose is examined inside and out. Tell the doctor about sleep apnoea, bleeding problems, nasal sprays, past surgery and any distress about your appearance. Published guidelines recommend covering these points before surgery [1].", "It is reasonable to take time to decide. You should also hear clearly if surgery is unlikely to give you what you want."] },
      { heading: "Recovery", list: ["Week 1: a splint is usually worn, with swelling and bruising", "Week 2: the splint is usually off and many people return to desk work", "Weeks 3 to 6: light activity returns in stages, but contact sport must wait", "Up to 12 months or longer: swelling settles, slowest at the tip"] },
      { heading: "Are patients satisfied?", paragraphs: ["A review of eight studies found that satisfaction and quality of life scores improved after rhinoplasty. These were observational studies with very mixed results, so they cannot predict how you will feel [2]."] },
      { heading: "Risks to discuss", list: ["Bleeding and infection", "Difficulty breathing through the nose", "Unevenness or a result you do not like", "Numbness, usually temporary", "The possible need for further nose surgery"] },
    ],
    faqs: [
      { q: "What is the right age for rhinoplasty?", a: "For cosmetic reasons, surgeons usually wait until the nose has finished growing, in the mid to late teens. Surgery after injury or for a cleft may be planned differently." },
      { q: "Can shape and breathing be treated together?", a: "Often, yes. The examination shows whether the breathing problem comes from the nose's structure or from another cause such as allergy." },
      { q: "When will I see the final result?", a: "Much of the swelling settles in the first few months, but the final shape can take a year or longer." },
    ],
    references: [
      { text: "Ishii LE, Tollefson TT, Basura GJ, et al. Clinical practice guideline: improving nasal form and function after rhinoplasty. Otolaryngol Head Neck Surg. 2017;156(2_suppl):S1-S30.", url: pubmed("28145823") },
      { text: "Yang F, Liu Y, Xiao H, et al. Evaluation of preoperative and postoperative patient satisfaction and quality of life in patients undergoing rhinoplasty: a systematic review and meta-analysis. Plast Reconstr Surg. 2018;141(3):603-611.", url: pubmed("29135891") },
    ],
  },
  {
    slug: "burn-scar-treatment",
    services: ["burn-scar-treatment"],
    name: "Burn & Scar Treatment",
    metaTitle: "Burn & Scar Treatment Mumbai | Dr. Somvanshi",
    metaDescription: "Burn and scar treatment in Mumbai for tight burn scars, keloids and raised scars. First aid, treatment choices and realistic results, by Dr. Somvanshi, MCh.",
    image: "/images/services/burn-scar-treatment.jpg",
    imageAlt: "Burn and scar treatment",
    intro: "Burn and scar treatment aims to restore movement, ease symptoms and make scars less noticeable. No treatment can remove a scar completely. Dr. Prasanna Somvanshi, MCh (Plastic Surgery), treats new and long-standing burn scars in adults and children.",
    sections: [
      { heading: "First aid for a new burn", paragraphs: ["Cool the burn under cool running water for 20 minutes. Remove jewellery and loose clothing, but not anything stuck to the skin. Cover it with cling film or a clean cloth. Do not use ice, toothpaste, butter or turmeric.", "Go to hospital urgently for burns that are large, deep, electrical or chemical, for burns of the face, hands, feet, genitals or a joint, and for any burn in a baby or older person."] },
      { heading: "Scars that can be treated", list: ["Contractures, where tight scars limit movement", "Hypertrophic scars, which are raised but stay within the wound", "Keloids, which grow beyond the wound", "Wide, sunken or uneven scars after injury or surgery"] },
      { heading: "Tight burn scars", paragraphs: ["Surgery releases the tight scar and fills the gap with a skin graft, a flap of nearby or distant tissue, or a skin substitute. A review of 17 studies could not show that one technique is best [1]. The choice depends on the joint, the depth of the scar and the healthy skin available. Splints and physiotherapy afterwards help protect the movement gained."] },
      { heading: "Raised scars and keloids", paragraphs: ["Expert recommendations favour combining treatments for raised scars and keloids [2]. Options include silicone, pressure garments, injections, laser and, in selected cases, surgery. Keloids can return, so removing one without further treatment is often not enough."] },
      { heading: "Risks to discuss", list: ["Infection and slow healing", "Part or all of a graft or flap not surviving", "Tightness or a keloid coming back", "Colour or texture that does not match", "The need for more than one stage"] },
    ],
    faqs: [
      { q: "Can an old burn scar still be treated?", a: "Often, yes. Tight scars that limit movement can be assessed even years after the burn." },
      { q: "Can a scar be removed completely?", a: "No. Surgery replaces one scar with another that is intended to be less tight or less noticeable." },
      { q: "When should I ask about a scar?", a: "Ask early if it is tightening across a joint, growing, painful or itchy. Do not wait for it to mature." },
    ],
    references: [
      { text: "Stekelenburg CM, Marck RE, Tuinebreijer WE, et al. A systematic review on burn scar contracture treatment: searching for evidence. J Burn Care Res. 2015;36(3):e153-e161.", url: pubmed("25051521") },
      { text: "Gold MH, McGuire M, Mustoe TA, et al. Updated international clinical recommendations on scar management: part 2. Algorithms for scar prevention and treatment. Dermatol Surg. 2014;40(8):825-831.", url: pubmed("25068544") },
    ],
  },
];

export const getProcedure = (slug: string) => procedures.find((p) => p.slug === slug);

/** Link for a service: its own page if there is one, otherwise its card on /services. */
export function serviceHref(serviceSlug: string): string {
  const p = procedures.find((x) => x.services.includes(serviceSlug));
  return p ? `/services/${p.slug}` : `/services#${serviceSlug}`;
}
