import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import DeleteAccountFormSection from "./sections/DeleteAccountFormSection";
import ClosingSection from "./sections/ClosingSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/delete-account");

export default function DeleteAccountPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        eyebrow="Delete account"
        title={
          <>
            Close your account
            <br />
            with
            <br />
            <span className="text-muted">clarity.</span>
          </>
        }
        blurb="Submit your registered email, mobile number, and a short reason. We verify and process deletion within two working days."
      />

      <DeleteAccountFormSection />

      <ClosingSection />
    </div>
  );
}
