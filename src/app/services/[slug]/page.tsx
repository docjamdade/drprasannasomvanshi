import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import References from "@/components/References";
import WhatsAppButton from "@/components/WhatsAppButton";
import { allBlogPosts } from "@/lib/blog-posts";
import { getPublishedPosts } from "@/lib/blog-types";
import { getBlogLinks } from "@/lib/blog-links";
import { getProcedure, procedures } from "@/lib/procedures";
import { messages } from "@/lib/whatsapp";

const BASE_URL = "https://drprasannasomvanshi.com";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return procedures.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProcedure((await params).slug);
  if (!p) return {};
  const url = `${BASE_URL}/services/${p.slug}`;
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url, type: "website", images: [{ url: p.image, alt: p.imageAlt }] },
  };
}

export default async function ProcedurePage({ params }: Props) {
  const p = getProcedure((await params).slug);
  if (!p) notFound();

  const url = `${BASE_URL}/services/${p.slug}`;
  const posts = getPublishedPosts(allBlogPosts).filter(
    (post) => getBlogLinks(post.slug, []).treatment.href === `/services/${p.slug}`,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: p.metaTitle,
        description: p.metaDescription,
        about: { "@type": "MedicalProcedure", name: p.name },
        author: { "@type": "Person", name: "Dr. Prasanna Somvanshi", url: `${BASE_URL}/about` },
        citation: p.references.map((r) => r.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-primary">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-text">{p.name}</span>
          </nav>

          <h1 className="text-3xl font-extrabold text-text font-[family-name:var(--font-heading)] sm:text-4xl leading-tight">
            {p.name} <span className="text-primary">in Mumbai</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{p.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary-dark transition-colors">
              Book Consultation
            </Link>
            <WhatsAppButton message={messages.service(p.name)} label="Ask on WhatsApp" variant="secondary" />
          </div>

          <div className="relative mt-10 h-64 w-full overflow-hidden rounded-2xl sm:h-80">
            <Image src={p.image} alt={p.imageAlt} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <div className="prose sm:prose-lg mt-10 max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-text prose-p:text-gray-600 prose-li:text-gray-600">
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
            <h2>Common questions</h2>
            {p.faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <References items={p.references} />

          {posts.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-text font-[family-name:var(--font-heading)]">Read more</h2>
              <ul className="mt-4 space-y-3">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="block rounded-xl border border-cream-dark bg-white p-4 text-sm font-semibold text-text hover:border-primary/40 hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="mt-10 text-sm text-gray-500">
            This page gives general information and does not replace an examination. In an emergency, go to the nearest hospital.
          </p>
        </div>
      </article>
    </>
  );
}
