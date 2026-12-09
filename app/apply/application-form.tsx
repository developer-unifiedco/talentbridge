"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentProps, type FormEvent } from "react";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { FileInput, FileInputTrigger } from "@ui-sdk/react/file-input";
import { Input } from "@ui-sdk/react/input";
import {
  Select, SelectContent, SelectEmpty, SelectInput, SelectItem, SelectList, SelectTrigger, SelectValue,
} from "@ui-sdk/react/select";
import { maxCvBytes, type ApplicationResult, type CandidateField } from "../candidate-application";
import { Icon } from "../icon-glyph";
import { sectors } from "../sectors";

const industryOptions = sectors.map(({ name }) => name);

function TextField({ label, error, ...props }: ComponentProps<typeof Input> & { label: string; error?: string }) {
  return (
    <Field className="application-field" invalid={Boolean(error)}>
      <FieldLabel>{label}</FieldLabel>
      <Input {...props} />
      {error && <FieldError className="application-error" match={true}>{error}</FieldError>}
    </Field>
  );
}

export function ApplicationForm() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ApplicationResult>();
  const [uploadError, setUploadError] = useState("");
  const attempt = useRef<string>(null);
  const feedback = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) feedback.current?.focus();
  }, [result]);

  function fieldError(name: CandidateField) {
    return result && "message" in result && result.field === name ? result.message : undefined;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const data = new FormData(event.currentTarget);
    setUploadError("");
    setResult(undefined);
    setPending(true);

    try {
      attempt.current ??= crypto.randomUUID();
      data.set("reference", attempt.current);
      const response = await fetch("/api/candidates", { method: "POST", body: data });
      if (response.status === 409) attempt.current = null;
      setResult(await response.json() as ApplicationResult);
    } catch {
      setResult({ message: "We couldn’t reach Talent Bridge. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  if (result && "reference" in result) {
    return (
      <div className="application-form application-confirmation" ref={feedback} tabIndex={-1} role="status">
        <h2>Application received</h2>
        <p>We’ve saved your details and CV. Our recruitment team can contact you if a suitable role comes up.</p>
        <p className="application-reference">Your application reference <strong>{result.reference}</strong></p>
        <Link className="button primary" href="/#jobs">Back to vacancies <Icon name="arrow-right" /></Link>
      </div>
    );
  }

  const cvError = uploadError || fieldError("cv");

  return (
    <form className="application-form" onSubmit={submit} method="post" encType="multipart/form-data" action="/api/candidates" aria-label="Candidate application">
      <fieldset disabled={pending}>
        <legend>Contact details</legend>
        <div className="application-fields">
          <TextField label="Full name" name="name" autoComplete="name" required maxLength={120} error={fieldError("name")} />
          <TextField label="Email address" name="email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} error={fieldError("email")} />
          <TextField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="e.g. +974 1234 5678…" required maxLength={40} error={fieldError("phone")} />
          <TextField label="Current city and country (optional)" name="location" autoComplete="off" maxLength={120} error={fieldError("location")} />
          <TextField label="Nationality (optional)" name="nationality" autoComplete="off" maxLength={100} error={fieldError("nationality")} />
        </div>
      </fieldset>

      <fieldset disabled={pending}>
        <legend>Work preferences</legend>
        <div className="application-fields">
          <TextField label="Role you’re looking for" name="role" autoComplete="off" required maxLength={160} error={fieldError("role")} />
          <Field className="application-field" invalid={Boolean(fieldError("sector"))}>
            <FieldLabel>Industry (optional)</FieldLabel>
            <Select items={industryOptions} name="sector" placeholder="Choose an industry">
              <SelectTrigger className="application-select">
                <SelectValue />
                <span className="chevron" aria-hidden="true" />
              </SelectTrigger>
              <SelectContent className="application-options" sideOffset={6}>
                <SelectInput aria-label="Search industries" placeholder="Search industries…" />
                <SelectEmpty>No industries match your search.</SelectEmpty>
                <SelectList>
                  {industryOptions.map((industry) => <SelectItem key={industry} value={industry}>{industry}</SelectItem>)}
                </SelectList>
              </SelectContent>
            </Select>
            {fieldError("sector") && <FieldError className="application-error" match={true}>{fieldError("sector")}</FieldError>}
          </Field>
          <TextField label="Years of experience (optional)" name="experience" type="number" min={0} max={70} step={1} error={fieldError("experience")} />
          <TextField label="Salary expectation (optional)" name="salary" placeholder="e.g. QAR 8,000 per month…" autoComplete="off" maxLength={120} error={fieldError("salary")} />
          <div className="application-wide">
            <TextField label="Relevant qualifications (optional)" name="qualifications" autoComplete="off" maxLength={800} error={fieldError("qualifications")} />
          </div>
        </div>
      </fieldset>

      <fieldset disabled={pending}>
        <legend>Your CV</legend>
        <p id="cv-format">Upload a PDF up to 5 MB.</p>
        <FileInput name="cv" required accept=".pdf" minSize={1} maxSize={maxCvBytes}
          onValueChange={() => setUploadError("")}
          onReject={() => setUploadError("Choose a non-empty PDF no larger than 5 MB.")}
        >
          {({ value: [file] }) => (
            <div className="application-file">
              <FileInputTrigger className="button upload-button" aria-describedby="cv-format">
                {file ? "Replace CV" : "Choose CV"}
              </FileInputTrigger>
              <span aria-live="polite">{file?.name ?? "No file chosen"}</span>
            </div>
          )}
        </FileInput>
        {cvError && <p className="application-error" role="alert">{cvError}</p>}
      </fieldset>

      {result && "message" in result && (
        <div className="application-feedback application-error" role="alert" tabIndex={-1} ref={feedback}>
          {result.field ? "Check the highlighted field and try again." : result.message}
        </div>
      )}
      <p className="application-note">Talent Bridge will use these details to consider you for recruitment opportunities and contact you about suitable roles.</p>
      <button className="button primary" type="submit" disabled={pending}>
        {pending ? "Submitting application…" : "Submit application"} <Icon name="arrow-right" />
      </button>
    </form>
  );
}
