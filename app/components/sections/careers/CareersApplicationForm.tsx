"use client";

import { useState, type FormEvent } from "react";
import Button from "../../ui/Button";
import Dropdown from "../../ui/Dropdown";
import ArrowIcon from "../../ui/ArrowIcon";
import type { Vacancy } from "../../../content/pages/careers/vacancies";

type Props = {
  vacancies: Vacancy[];
  email?: string;
  role: string;
  onRoleChange: (role: string) => void;
};

export default function CareersApplicationForm({ vacancies, email, role, onRoleChange }: Props) {
  const [status, setStatus] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const applicantEmail = String(form.get("email") ?? "").trim();
    const portfolio = String(form.get("portfolio") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const selectedRole = vacancies.find((vacancy) => vacancy.id === role);

    if (name.length < 2 || message.length < 20 || !selectedRole) {
      setStatus("Enter your name, select a role, and include a cover note of at least 20 characters.");
      return;
    }

    const subject = encodeURIComponent(`Canopy Arc application — ${selectedRole.title}`);
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Email: ${applicantEmail}`,
      `Role: ${selectedRole.title}`,
      ...(portfolio ? [`Portfolio / LinkedIn: ${portfolio}`] : []),
      "",
      message,
    ].join("\r\n"));

    setStatus("Review and send the draft in your email app.");
    window.location.assign(`mailto:${email}?subject=${subject}&body=${body}`);
  }

  if (!email || vacancies.length === 0) {
    return (
      <div className="careers-form">
        <p>{vacancies.length ? "Get in touch for help with your application." : "You can still send us an open application."}</p>
        <Button variant="header-primary" href={email ? `mailto:${email}` : "/contact"}>
          {email ? "Email Canopy Arc" : "Contact Canopy Arc"} <ArrowIcon />
        </Button>
      </div>
    );
  }

  return (
    <form
      className="careers-form"
      aria-labelledby="application-title"
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={openDraft}
      onChange={() => setStatus("")}
    >
      <div className="careers-form-pair">
        <label>
          <span>Name</span>
          <input name="name" required minLength={2} autoComplete="name" placeholder="Your full name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" />
        </label>
      </div>

      <label>
        <span id="careers-role-label">Role</span>
        <Dropdown aria-labelledby="careers-role-label" name="role" required value={role} onChange={(event) => onRoleChange(event.target.value)} className="careers-role-select" size="lg">
          <option value="" disabled>Select an open role</option>
          {vacancies.map((vacancy) => <option key={vacancy.id} value={vacancy.id}>{vacancy.title}</option>)}
        </Dropdown>
      </label>

      <label>
        <span>Portfolio or LinkedIn <small>Optional</small></span>
        <input name="portfolio" type="url" autoComplete="url" placeholder="https://…" />
      </label>

      <label>
        <span>Cover note</span>
        <textarea name="message" required minLength={20} rows={4} placeholder="Tell us about your experience and why this role interests you." />
      </label>

      <div className="careers-form-footer">
        <Button variant="header-primary" type="submit">Open email draft <ArrowIcon /></Button>
        <p role="status">{status || "Send your application from your email app."}</p>
      </div>
    </form>
  );
}
