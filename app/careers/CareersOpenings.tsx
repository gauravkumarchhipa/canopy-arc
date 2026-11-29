"use client";

import { useState, type ReactNode } from "react";
import CareersApplicationForm from "../components/sections/careers/CareersApplicationForm";
import VacancyList from "../components/sections/careers/VacancyList";
import Heading from "../components/ui/Heading";
import { vacancies } from "../content/pages/careers/vacancies";
import type { FooterContact } from "../lib/footer/types";

export default function CareersOpenings({ contact, sidebar }: { contact: FooterContact; sidebar: ReactNode }) {
  const [role, setRole] = useState("");

  function handleApply(roleId: string) {
    setRole(roleId);
    const heading = document.getElementById("application-title");
    heading?.focus({ preventScroll: true });
    document.getElementById("apply")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <>
      <section className="careers-shell careers-directory" id="open-roles" aria-labelledby="open-roles-title">
        <header className="careers-section-intro">
          <Heading id="open-roles-title">Open roles</Heading>
          <p>{vacancies.length} {vacancies.length === 1 ? "position" : "positions"}</p>
        </header>
        <div className="careers-directory-grid">
          <VacancyList vacancies={vacancies} onApply={handleApply} />
          {sidebar}
        </div>
      </section>

      <section className="careers-application" id="apply" aria-labelledby="application-title">
        <div className="careers-shell careers-application-grid">
          <div className="careers-application-intro">
            <Heading id="application-title" tabIndex={-1}>Apply to Canopy Arc.</Heading>
            <p>Tell us what you&apos;ve built, what you&apos;re good at, and what you&apos;d like to do next.</p>
            <p>We review applications within five working days.</p>
            {contact.email && (
              <div className="careers-application-contact">
                <Heading level={3}>Don&apos;t see the right role?</Heading>
                <p>Send an open application to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
                {contact.hours && <p>{contact.hours}</p>}
              </div>
            )}
          </div>
          <CareersApplicationForm vacancies={vacancies} email={contact.email} role={role} onRoleChange={setRole} />
        </div>
      </section>
    </>
  );
}
