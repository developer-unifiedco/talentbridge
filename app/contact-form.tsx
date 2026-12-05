"use client";

import type { FormEvent } from "react";
import { Icon } from "./icon-glyph";

const inbox = "info@talentbridgeqatar.com";

export function ContactForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name")).trim();
    const email = String(values.get("email")).trim();
    const message = String(values.get("message")).trim();
    const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n${email}`);
    window.location.assign(`mailto:${inbox}?subject=Recruitment%20enquiry&body=${body}`);
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="wrap enquiry-layout">
        <div className="enquiry-intro">
          <h2 id="contact-heading">Contact us</h2>
          <p>Tell us which role and sector interest you, or describe the people your team needs to hire.</p>
          <a href={`mailto:${inbox}`}>{inbox}</a>
        </div>
        <form aria-labelledby="contact-heading" action={`mailto:${inbox}`} method="post" encType="text/plain" onSubmit={openDraft}>
          <div className="enquiry-details">
            <label>Your name<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
            <label>Email address<input type="email" name="email" autoComplete="email" spellCheck={false} required maxLength={254} /></label>
          </div>
          <label>Your message<textarea name="message" rows={4} required maxLength={1800}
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
