"use client";

import type { FormEvent } from "react";
import { Icon } from "./icon-glyph";
import { callLink, contactEmail, contactPhone } from "./company-contact";

export function ContactForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name")).trim();
    const email = String(values.get("email")).trim();
    const message = String(values.get("message")).trim();
    const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n${email}`);
    window.location.assign(`mailto:${contactEmail}?subject=Recruitment%20enquiry&body=${body}`);
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="wrap enquiry-layout">
        <div className="section-copy">
          <h2 id="contact-heading">Talk to our Doha team</h2>
          <p className="lead">Tell us who you need to hire or what kind of role you’re looking for.</p>
          <p>For staffing requests, include the job title, required headcount and preferred start date. For career enquiries, tell us the roles you’re interested in and when you’re available.</p>
          <div className="contact-methods">
            <a className="text-link" href={callLink}><Icon name="phone" /> {contactPhone}</a>
            <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </div>
        <form aria-labelledby="contact-heading" action={`mailto:${contactEmail}`} method="post" encType="text/plain" onSubmit={openDraft}>
          <div className="enquiry-details">
            <label>Your name<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
            <label>Email address<input type="email" name="email" autoComplete="email" spellCheck={false} required maxLength={254} /></label>
          </div>
          <label>How can we help?<textarea name="message" rows={4} required maxLength={1800}
            onInput={(event) => {
              const field = event.currentTarget;
              field.setCustomValidity(field.value && !field.value.trim() ? "Enter your message." : "");
            }}
          /></label>
          <div className="enquiry-submit">
            <button className="button primary" type="submit" aria-describedby="draft-note">Open email draft <Icon name="arrow-up-right" /></button>
            <p id="draft-note">Review and send from your email app.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
