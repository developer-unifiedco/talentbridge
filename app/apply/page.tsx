import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "../brand-logo";
import { ApplicationForm } from "./application-form";

export const metadata: Metadata = {
  title: "Submit Your CV | Talent Bridge Qatar",
  description: "Upload your CV and share the type of work you’re looking for with Talent Bridge’s recruitment team in Doha.",
};

export default function ApplyPage() {
  return (
    <>
      <a className="skip" href="#application">Skip to application</a>
      <header className="header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label="Talent Bridge for Consulting home"><BrandLogo /></Link>
          <Link href="/#apply" className="text-link">Back to careers</Link>
        </div>
      </header>
      <main id="application" className="application-page" tabIndex={-1}>
        <div className="wrap application-layout">
          <div className="section-copy">
            <h1>Submit your CV</h1>
            <p className="lead">Send your CV and tell our Doha recruitment team what kind of work you’re looking for.</p>
            <p>You can submit your CV at any time. If you’re responding to an opening, enter the exact vacancy title in the role field.</p>
            <Link className="text-link" href="/#categories">Read the CV guidance</Link>
          </div>
          <ApplicationForm />
        </div>
      </main>
    </>
  );
}
