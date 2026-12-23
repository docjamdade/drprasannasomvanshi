/** Cover image for each blog post. No image is used twice. */
const covers: Record<string, string> = {
  "what-is-plastic-surgery": "/images/blog/covers/what-is-plastic-surgery.jpg",
  "board-certified-plastic-surgeon-mumbai": "/images/blog/covers/board-certified-plastic-surgeon-mumbai.jpg",
  "rhinoplasty-nose-job-mumbai": "/images/blog/nose-profile.jpg",
  "liposuction-mumbai-guide": "/images/blog/body-fitness.jpg",
  "cleft-lip-palate-parents-guide": "/images/blog/covers/cleft-lip-palate-parents-guide.jpg",
  "burn-scar-treatment-mumbai": "/images/blog/hospital-room.jpg",
  "gynecomastia-surgery-mumbai": "/images/blog/male-chest.jpg",
  "tummy-tuck-abdominoplasty-mumbai": "/images/blog/covers/tummy-tuck-abdominoplasty-mumbai.jpg",
  "hand-surgery-plastic-surgeon": "/images/blog/hand-bandage.jpg",
  "breast-surgery-options-mumbai": "/images/blog/doctor-consultation.jpg",
  "craniofacial-surgery-mumbai": "/images/blog/covers/craniofacial-surgery-mumbai.jpg",
  "diabetic-foot-treatment-mumbai": "/images/blog/covers/diabetic-foot-treatment-mumbai.jpg",
  "complex-wound-management-mumbai": "/images/blog/covers/complex-wound-management-mumbai.jpg",
  "vpi-surgery-speech-problems": "/images/blog/covers/vpi-surgery-speech-problems.jpg",
  "first-plastic-surgery-consultation": "/images/blog/consultation-desk.jpg",
  "post-surgical-recovery-tips": "/images/blog/covers/post-surgical-recovery-tips.jpg",
  "scar-revision-surgery-mumbai": "/images/blog/medical-equipment.jpg",
  "reconstructive-surgery-after-cancer": "/images/blog/covers/reconstructive-surgery-after-cancer.jpg",
  "paediatric-plastic-surgery-mumbai": "/images/blog/covers/paediatric-plastic-surgery-mumbai.jpg",
  "choosing-hospital-plastic-surgery-mumbai": "/images/blog/hospital-corridor.jpg",
  "non-surgical-vs-plastic-surgery": "/images/blog/covers/non-surgical-vs-plastic-surgery.jpg",
  "facial-trauma-repair-mumbai": "/images/blog/covers/facial-trauma-repair-mumbai.jpg",
  "skin-grafts-flap-surgery-guide": "/images/blog/covers/skin-grafts-flap-surgery-guide.jpg",
  "body-contouring-weight-loss-mumbai": "/images/blog/covers/body-contouring-weight-loss-mumbai.jpg",
  "ear-reconstruction-otoplasty-mumbai": "/images/blog/covers/ear-reconstruction-otoplasty-mumbai.jpg",
  "cleft-lip-revision-surgery": "/images/blog/doctor-patient.jpg",
  "blepharoplasty-eyelid-surgery-mumbai": "/images/blog/covers/blepharoplasty-eyelid-surgery-mumbai.jpg",
  "facelift-surgery-mumbai-guide": "/images/blog/face-treatment.jpg",
  "microvascular-surgery-reconstruction": "/images/blog/covers/microvascular-surgery-reconstruction.jpg",
  "plastic-surgery-burn-rehabilitation": "/images/blog/recovery-rest.jpg",
  "keloid-hypertrophic-scar-treatment": "/images/blog/skincare-beauty.jpg",
  "hand-injuries-treatment-recovery": "/images/services/hand-surgery.jpg",
  "breast-reconstruction-after-mastectomy": "/images/blog/patient-care.jpg",
  "cleft-care-speech-therapy-followup": "/images/blog/covers/cleft-care-speech-therapy-followup.jpg",
  "cosmetic-surgery-safety-guide": "/images/blog/checklist-prep.jpg",
  "male-cosmetic-surgery-mumbai": "/images/blog/covers/male-cosmetic-surgery-mumbai.jpg",
  "rhinoplasty-recovery-week-by-week": "/images/blog/covers/rhinoplasty-recovery-week-by-week.jpg",
  "liposuction-vs-tummy-tuck-comparison": "/images/blog/covers/liposuction-vs-tummy-tuck-comparison.jpg",
  "tissue-expansion-reconstructive-surgery": "/images/blog/covers/tissue-expansion-reconstructive-surgery.jpg",
  "plastic-surgery-accident-victims-mumbai": "/images/blog/covers/plastic-surgery-accident-victims-mumbai.jpg",
  "nutrition-surgical-recovery-guide": "/images/blog/healthy-food.jpg",
  "congenital-hand-deformities-children": "/images/blog/covers/congenital-hand-deformities-children.jpg",
  "pressure-garments-burn-surgery": "/images/blog/covers/pressure-garments-burn-surgery.jpg",
  "jawline-contouring-facial-implants-mumbai": "/images/blog/cosmetic-mirror.jpg",
  "mommy-makeover-mumbai": "/images/blog/covers/mommy-makeover-mumbai.jpg",
  "nerve-repair-surgery-guide": "/images/blog/covers/nerve-repair-surgery-guide.jpg",
  "advances-plastic-reconstructive-surgery": "/images/blog/covers/advances-plastic-reconstructive-surgery.jpg",
  "preparing-plastic-surgery-checklist": "/images/blog/covers/preparing-plastic-surgery-checklist.jpg",
  "fat-grafting-natural-enhancement": "/images/blog/covers/fat-grafting-natural-enhancement.jpg",
  "wound-care-home-after-surgery": "/images/blog/covers/wound-care-home-after-surgery.jpg",
  "plastic-surgery-costs-mumbai": "/images/blog/covers/plastic-surgery-costs-mumbai.jpg",
  "choose-best-plastic-surgeon-mumbai": "/images/blog/covers/choose-best-plastic-surgeon-mumbai.jpg",
};

export function getBlogCoverImage(slug: string): string {
  return covers[slug] ?? "/images/blog/stethoscope.jpg";
}

export interface PhotoCredit {
  slug: string;
  title: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
}

/** Wikimedia Commons photos. Other covers are from Pexels, which needs no credit. */
export const photoCredits: PhotoCredit[] = [
  {
    "slug": "what-is-plastic-surgery",
    "title": "Plastic Surgery Breast Procedure in Operating Room",
    "author": "Tyler Frew MD",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_Surgery_Breast_Procedure_in_Operating_Room.jpg"
  },
  {
    "slug": "board-certified-plastic-surgeon-mumbai",
    "title": "Making Medical History DVIDS165041",
    "author": "Staff Sgt. Dilia Ayala",
    "licence": "Public domain",
    "licenceUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Making_Medical_History_DVIDS165041.jpg"
  },
  {
    "slug": "cleft-lip-palate-parents-guide",
    "title": "2018-06-07 Newborn baby feet & mother",
    "author": "sergio santos",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:2018-06-07_Newborn_baby_feet_%26_mother.jpg"
  },
  {
    "slug": "tummy-tuck-abdominoplasty-mumbai",
    "title": "Top view of a woman stretching on a yoga mat",
    "author": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Top_view_of_a_woman_stretching_on_a_yoga_mat.jpg"
  },
  {
    "slug": "craniofacial-surgery-mumbai",
    "title": "Human cranium model at Nobel Prize Museum",
    "author": "Kevin Payravi",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Human_cranium_model_at_Nobel_Prize_Museum.jpg"
  },
  {
    "slug": "diabetic-foot-treatment-mumbai",
    "title": "Dijabetesno stopalo nakon amputacije prstiju IMG 0423",
    "author": "Original uploader was Intermedichbo at sr.wikipedia",
    "licence": "CC BY-SA 3.0 rs",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/rs/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Dijabetesno_stopalo_nakon_amputacije_prstiju_IMG_0423.JPG"
  },
  {
    "slug": "complex-wound-management-mumbai",
    "title": "Bandage",
    "author": "Brian Snelson",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bandage.jpg"
  },
  {
    "slug": "vpi-surgery-speech-problems",
    "title": "Child receiving oral examination at a clinic",
    "author": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Child_receiving_oral_examination_at_a_clinic.jpg"
  },
  {
    "slug": "post-surgical-recovery-tips",
    "title": "Hospital bed made by schroder",
    "author": "Fatiens",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Hospital_bed_made_by_schroder.jpg"
  },
  {
    "slug": "reconstructive-surgery-after-cancer",
    "title": "Chemotherapy iv (1)",
    "author": "Linda Bartlett (Photographer)",
    "licence": "Public domain",
    "licenceUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Chemotherapy_iv_(1).jpg"
  },
  {
    "slug": "paediatric-plastic-surgery-mumbai",
    "title": "Child receives checkup from doctor in a clinic",
    "author": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Child_receives_checkup_from_doctor_in_a_clinic.jpg"
  },
  {
    "slug": "facial-trauma-repair-mumbai",
    "title": "2026-05-16 Moscow motorcycle parade, helmet 01",
    "author": "Retired electrician",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:2026-05-16_Moscow_motorcycle_parade,_helmet_01.jpg"
  },
  {
    "slug": "skin-grafts-flap-surgery-guide",
    "title": "12.06 「繁榮南島 智慧永續」總統視察臺帛海上救援聯合操演 (54186360059)",
    "author": "總統府",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:12.06_%E3%80%8C%E7%B9%81%E6%A6%AE%E5%8D%97%E5%B3%B6_%E6%99%BA%E6%85%A7%E6%B0%B8%E7%BA%8C%E3%80%8D%E7%B8%BD%E7%B5%B1%E8%A6%96%E5%AF%9F%E8%87%BA%E5%B8%9B%E6%B5%B7%E4%B8%8A%E6%95%91%E6%8F%B4%E8%81%AF%E5%90%88%E6%93%8D%E6%BC%94_(54186360059).jpg"
  },
  {
    "slug": "body-contouring-weight-loss-mumbai",
    "title": "Weight management",
    "author": "Dr.satish.upalkar",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Weight_management.jpg"
  },
  {
    "slug": "ear-reconstruction-otoplasty-mumbai",
    "title": "Large, rounded, well-defined male ear",
    "author": "heptc",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Large,_rounded,_well-defined_male_ear.jpg"
  },
  {
    "slug": "blepharoplasty-eyelid-surgery-mumbai",
    "title": "Bridal makeup for Indian Wedding",
    "author": "Yugaljoshi",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bridal_makeup_for_Indian_Wedding.jpg"
  },
  {
    "slug": "microvascular-surgery-reconstruction",
    "title": "US Navy 080607-N-9689V-008 Cmdr. Kenneth Kubis and U.S. Air Force Capt. Tighe Richardson use an operating microscope while performing cataract eye surgery to return sight to Marylin Kansi, a 12-year-old girl from Cotabato",
    "author": "U.S. Navy photo by Mass Communication Specialist 3rd Class Joshua Valcarcel",
    "licence": "Public domain",
    "licenceUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:US_Navy_080607-N-9689V-008_Cmdr._Kenneth_Kubis_and_U.S._Air_Force_Capt._Tighe_Richardson_use_an_operating_microscope_while_performing_cataract_eye_surgery_to_return_sight_to_Marylin_Kansi,_a_12-year-old_girl_from_Cotabato.jpg"
  },
  {
    "slug": "cleft-care-speech-therapy-followup",
    "title": "20240824EJ0067 - Flickr - Library of Congress Life",
    "author": "Library of Congress Life",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:20240824EJ0067_-_Flickr_-_Library_of_Congress_Life.jpg"
  },
  {
    "slug": "male-cosmetic-surgery-mumbai",
    "title": "Young attractive man athlete doing exercise with the barbell in the gym",
    "author": "Nenad Stojkovic",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Young_attractive_man_athlete_doing_exercise_with_the_barbell_in_the_gym.jpg"
  },
  {
    "slug": "rhinoplasty-recovery-week-by-week",
    "title": "Ar points due 21",
    "author": "Color",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Ar_points_due_21.jpg"
  },
  {
    "slug": "liposuction-vs-tummy-tuck-comparison",
    "title": "Eight, going on nine - Flickr - theilr",
    "author": "theilr",
    "licence": "CC BY-SA 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Eight,_going_on_nine_-_Flickr_-_theilr.jpg"
  },
  {
    "slug": "tissue-expansion-reconstructive-surgery",
    "title": "Cardiac operating room",
    "author": "Ruhrfisch",
    "licence": "CC BY-SA 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cardiac_operating_room.jpg"
  },
  {
    "slug": "congenital-hand-deformities-children",
    "title": "Grasp reflex baby",
    "author": "Rlunaro",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Grasp_reflex_baby.jpg"
  },
  {
    "slug": "pressure-garments-burn-surgery",
    "title": "Lymphedema Compression sleeve November 2106 Second Skin 016",
    "author": "Staff photographer",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lymphedema_Compression_sleeve_November_2106_Second_Skin_016.jpg"
  },
  {
    "slug": "mommy-makeover-mumbai",
    "title": "Mother and newborn baby, Three days in life, Moscow, Russia",
    "author": "Vyacheslav Argenberg",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mother_and_newborn_baby,_Three_days_in_life,_Moscow,_Russia.jpg"
  },
  {
    "slug": "nerve-repair-surgery-guide",
    "title": "Median-Nerve",
    "author": "www.scientificanimations.com",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Median-Nerve.jpg"
  },
  {
    "slug": "advances-plastic-reconstructive-surgery",
    "title": "2014 제주여행 3일 046 (11997210945)",
    "author": "Jinho Jung from Seoul, South Korea",
    "licence": "CC BY-SA 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:2014_%EC%A0%9C%EC%A3%BC%EC%97%AC%ED%96%89_3%EC%9D%BC_046_(11997210945).jpg"
  },
  {
    "slug": "preparing-plastic-surgery-checklist",
    "title": "Doctors Items",
    "author": "Niwat via rawpixel",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Doctors_Items.jpg"
  },
  {
    "slug": "non-surgical-vs-plastic-surgery",
    "title": "200409-N-PH222-1001 (49757385527)",
    "author": "Navy Medicine from Washington, DC, USA",
    "licence": "Public domain",
    "licenceUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:200409-N-PH222-1001_(49757385527).jpg"
  },
  {
    "slug": "wound-care-home-after-surgery",
    "title": "0182jfNationwide Simultaneous Earthquake Drill Philippinesfvf 31",
    "author": "Judgefloro",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:0182jfNationwide_Simultaneous_Earthquake_Drill_Philippinesfvf_31.jpg"
  },
  {
    "slug": "plastic-surgery-costs-mumbai",
    "title": "Analyzing Financial Data (5099605109)",
    "author": "Dave Dugdale from Superior, USA",
    "licence": "CC BY-SA 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Analyzing_Financial_Data_(5099605109).jpg"
  },
  {
    "slug": "choose-best-plastic-surgeon-mumbai",
    "title": "Close-up of a stethoscope chest piece in a womans hand with a blurry background",
    "author": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Close-up_of_a_stethoscope_chest_piece_in_a_womans_hand_with_a_blurry_background.jpg"
  },
  {
    "slug": "fat-grafting-natural-enhancement",
    "title": "Amir Karam Fat Transfer Facelift 12",
    "author": "BestInPlastics",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Amir_Karam_Fat_Transfer_Facelift_12.jpg"
  },
  {
    "slug": "plastic-surgery-accident-victims-mumbai",
    "title": "Ambulance - Force Motors - Traveller - Kolkata 2015-02-06 5788",
    "author": "Biswarup Ganguly",
    "licence": "CC BY 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG"
  }
];
