import Image from "next/image";

const centres = [
  {
    city: "Philadelphia",
    name: "Children's Hospital of Philadelphia",
    role: "Clinical Observer",
    photos: [
      { src: "/images/usa-visit/taylor-chop.jpg", surgeon: "Dr. Jesse Taylor", alt: "Dr. Prasanna Somvanshi with Dr. Jesse Taylor in an operating room at Children's Hospital of Philadelphia" },
      { src: "/images/usa-visit/swanson-chop.jpg", surgeon: "Dr. Jordan Swanson (centre)", alt: "Dr. Prasanna Somvanshi with Dr. Jordan Swanson and a colleague holding skull models at Children's Hospital of Philadelphia" },
    ],
  },
  {
    city: "Chicago",
    name: "Cleft & Craniofacial Center, UI Health",
    role: "Clinical visit",
    photos: [
      { src: "/images/usa-visit/patel-ui-health.jpg", surgeon: "Dr. Pravin Patel", alt: "Dr. Prasanna Somvanshi with Dr. Pravin Patel at UI Health, Chicago" },
      { src: "/images/usa-visit/morris-ui-health.jpg", surgeon: "Dr. D. Morris", alt: "Dr. Prasanna Somvanshi with Dr. D. Morris at UI Health, Chicago" },
    ],
  },
  {
    city: "Dallas",
    name: "Dallas Plastic Surgery Institute",
    role: "Clinical visit",
    photos: [
      { src: "/images/usa-visit/rohrich-dallas.jpg", surgeon: "Dr. Rod Rohrich", alt: "Dr. Prasanna Somvanshi with Dr. Rod Rohrich at Dallas Plastic Surgery Institute" },
    ],
  },
];

type Centre = (typeof centres)[number];

function PhotoCard({ centre, photo }: { centre: Centre; photo: Centre["photos"][number] }) {
  return (
    <figure className="w-full overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-sm">
      <div className="relative aspect-square">
        <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 640px) 50vw, 360px" />
      </div>
      <figcaption className="p-3 text-left sm:p-5">
        <p className="font-bold text-text">With {photo.surgeon}</p>
        <p className="mt-1 text-sm text-gray-600">{centre.name}</p>
        <p className="mt-1 text-sm font-medium text-primary">{centre.role}, {centre.city}</p>
      </figcaption>
    </figure>
  );
}

function Heading() {
  return (
    <h2 className="text-center text-3xl font-bold text-text font-[family-name:var(--font-heading)]">
      USA Visit <span className="text-primary">2026</span>
    </h2>
  );
}

function PhotoGrid() {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5">
      {centres.flatMap((c) => c.photos.map((p) => (
        <div key={p.src} className="flex w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
          <PhotoCard centre={c} photo={p} />
        </div>
      )))}
    </div>
  );
}

/** Used on the home page and the About page. */
export default function UsaVisit() {
  return (
    <section id="usa-visit" className="scroll-mt-16 pb-14 sm:pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Heading />
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          In 2026, Dr. Somvanshi was a Clinical Observer at Children&apos;s Hospital of Philadelphia and
          visited surgeons at UI Health in Chicago and Dallas Plastic Surgery Institute.
        </p>
        <PhotoGrid />
      </div>
    </section>
  );
}
