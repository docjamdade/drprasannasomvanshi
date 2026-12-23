export interface Hospital {
  name: string;
  slug: string;
  /** Used in the "Practising at" strips */
  shortName: string;
  /** Used in WhatsApp messages */
  place: string;
  address: string;
  focus: string;
  timings: string;
  fee: string;
  website?: string;
  mapQuery: string;
}

export const hospitals: Hospital[] = [
  {
    name: "NH SRCC Children's Hospital",
    slug: "nh-srcc",
    shortName: "NH SRCC",
    place: "NH SRCC Children's Hospital, Mahalakshmi",
    address: "Haji Ali Park, Mahalakshmi, Mumbai 400034",
    focus: "Paediatric Plastic Surgery, Cleft Lip/Palate, Craniofacial Surgery",
    timings: "Contact for timings",
    fee: "As per hospital",
    website:
      "https://www.narayanahealth.org/c/mumbai/plastic-surgery/dr-prasanna-shrikant-gulabrao-somvanshi",
    mapQuery: "NH+SRCC+Children's+Hospital+Haji+Ali+Mumbai",
  },
  {
    name: "SevenHills Hospital",
    slug: "sevenhills",
    shortName: "SevenHills",
    place: "SevenHills Hospital, Andheri",
    address: "Marol Maroshi Road, Andheri East, Mumbai 400059",
    focus: "General Plastic & Reconstructive Surgery, Cosmetic Surgery",
    timings: "Contact for timings",
    fee: "As per hospital",
    mapQuery: "SevenHills+Hospital+Andheri+East+Mumbai",
  },
  {
    name: "Surya Hospital",
    slug: "surya",
    shortName: "Surya Hospital",
    place: "Surya Hospital, Santacruz",
    address: "Mangal Ashirwad, 101-102, Swami Vivekanand Rd, Santacruz West, Mumbai 400054",
    focus: "Paediatric Surgery, Reconstructive",
    timings: "Contact for timings",
    fee: "As per hospital",
    mapQuery: "Surya+Hospital+Santacruz+West+Mumbai",
  },
  {
    name: "H.N. Reliance Foundation Hospital",
    slug: "hn-reliance",
    shortName: "HN Reliance",
    place: "H.N. Reliance Foundation Hospital, Girgaon",
    address: "Girgaon, Mumbai",
    focus: "Advanced Reconstructive Surgery",
    timings: "Contact for timings",
    fee: "As per hospital",
    website: "https://www.rfhospital.org",
    mapQuery: "HN+Reliance+Foundation+Hospital+Girgaon+Mumbai",
  },
  {
    name: "MRR Hospital",
    slug: "mrr",
    shortName: "MRR Thane",
    place: "MRR Hospital, Thane",
    address: "1st, Pokhran Rd, Shastri Nagar, Vartak Nagar, Thane West, Thane 400606",
    focus: "General Plastic Surgery",
    timings: "Contact for timings",
    fee: "As per hospital",
    mapQuery: "MRR+Hospital+Thane+West",
  },
  {
    name: "Sushrusha Hospital",
    slug: "sushrusha",
    shortName: "Sushrusha",
    place: "Sushrusha Hospital, Dadar",
    address: "Shivaji Park, Dadar West, Mumbai 400028",
    focus: "General Plastic & Reconstructive Surgery",
    timings: "Contact for timings",
    fee: "As per hospital",
    mapQuery: "Sushrusha+Hospital+Dadar+West+Mumbai",
  },
];
