"use client";

import { useState } from "react";
import { Services } from "./Services";
import { ContactSection } from "./ContactSection";

/**
 * Lightweight client coordinator allowing Services CTAs to pre-select
 * the matching service in the Contact enquiry form and scroll smoothly.
 */
export function InteractiveStudioSections({
  middleContent,
}: {
  middleContent: React.ReactNode;
}) {
  const [selectedService, setSelectedService] = useState("");

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Services onSelectService={handleSelectService} />
      {middleContent}
      <ContactSection preselectedService={selectedService} />
    </>
  );
}
