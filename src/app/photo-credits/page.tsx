import type { Metadata } from "next";
import { photoCredits } from "@/lib/blog-images";

export const metadata: Metadata = {
  title: "Photo Credits",
  alternates: { canonical: "https://drprasannasomvanshi.com/photo-credits" },
  robots: { index: false, follow: true },
};

export default function PhotoCreditsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-text font-[family-name:var(--font-heading)]">Photo credits</h1>
        <p className="mt-4 text-gray-600">
          Blog photos are illustrative and do not show Dr. Somvanshi&apos;s patients. The photos below are from
          Wikimedia Commons and have been cropped and resized. Each remains under its own licence. Other stock photos are from Pexels.
        </p>
        <ul className="mt-8 space-y-4 text-sm text-gray-600">
          {photoCredits.map((c) => (
            <li key={c.slug} className="break-words">
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">{c.title}</a>
              {" by "}{c.author}{", "}
              {c.licenceUrl ? (
                <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer" className="underline">{c.licence}</a>
              ) : c.licence}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
