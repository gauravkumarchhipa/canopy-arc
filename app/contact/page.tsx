import { ContactHero, ContactSidebar } from "./ContactSections";
import { publicPageMetadata } from "../lib/seo";
import ContactForm from "../components/sections/contact/ContactForm";
import { getFooterContact } from "../lib/footer/get-footer-data";
import { getFooterFallback } from "../lib/footer/fallback";
import "./contact-overview.css";

export const metadata = publicPageMetadata("/contact");

export default async function ContactPage() {
  const contact = await getFooterContact();
  const email = contact.email || getFooterFallback().contact.email;
  return (
    <div className="contact-page">
      <ContactHero />

      <div className="contact-shell">
        <div className="contact-layout" id="contact-inquiry">
          {email && <ContactForm email={email} />}
          <ContactSidebar contact={contact} email={email} />
        </div>
      </div>
    </div>
  );
}
