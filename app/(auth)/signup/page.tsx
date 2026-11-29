import { PRIVATE_ROBOTS } from "../../lib/seo";
import type { Metadata } from "next";
import SignUpForm from "../components/SignUpForm";

export const metadata: Metadata = {
  robots: PRIVATE_ROBOTS,
  title: "Sign up — Canopy Arc",
  description: "Create your Canopy Arc account.",
};

export default function SignUpPage() {
  return <SignUpForm />;
}
