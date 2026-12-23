import type { ReactNode } from "react";
import BookCTA from "./BookCTA";
import type { Hospital } from "@/lib/hospitals";
import { buildWhatsAppUrl, messages } from "@/lib/whatsapp";

/** Opens WhatsApp with a consultation request for this hospital. */
export default function HospitalLink({ hospital, className, children }: { hospital: Hospital; className?: string; children: ReactNode }) {
  const url = buildWhatsAppUrl(messages.location(hospital.place));
  return (
    <BookCTA href={url} whatsappUrl={url}>
      <a href={url} target="_blank" rel="noopener noreferrer" title={`Ask for a consultation at ${hospital.place} on WhatsApp`} className={className}>
        {children}
      </a>
    </BookCTA>
  );
}
