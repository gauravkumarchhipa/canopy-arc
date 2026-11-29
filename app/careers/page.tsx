import { publicPageMetadata } from "../lib/seo";
import { getFooterContact } from "../lib/footer/get-footer-data";
import CareersPageContent from "./CareersPageContent";

export const metadata = publicPageMetadata("/careers");

export default async function CareersPage() {
  const contact = await getFooterContact();
  return <CareersPageContent contact={contact} />;
}
