import { saveCandidate } from "@/lib/candidates.mjs";
import { maxCvBytes, type ApplicationResult } from "@/app/candidate-application";
import { sectors } from "@/app/sectors";

const maxRequestBytes = maxCvBytes + 64 * 1024;
const limits = {
  name: 120,
  email: 254,
  phone: 40,
  role: 160,
  sector: 80,
  location: 120,
  nationality: 100,
  qualifications: 800,
  experience: 3,
  salary: 120,
} as const;

function respond(data: ApplicationResult, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

async function readApplication(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new TypeError("Missing body");

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxRequestBytes) {
        await reader.cancel();
        throw new RangeError("Request too large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  return new Response(Buffer.concat(chunks), {
    headers: { "Content-Type": request.headers.get("content-type") ?? "" },
  }).formData();
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return respond({ message: "Open the application form on the Talent Bridge website and try again." }, 403);
  }

  const tooLarge = { field: "cv", message: "Choose a PDF no larger than 5 MB." } as const;
  if (Number(request.headers.get("content-length")) > maxRequestBytes) return respond(tooLarge, 413);

  let data: FormData;
  try {
    data = await readApplication(request);
  } catch (error) {
    if (error instanceof RangeError) return respond(tooLarge, 413);
    return respond({ message: "The application could not be read. Check your details and try again." }, 400);
  }

  const reference = data.get("reference");
  if (typeof reference !== "string" || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(reference)) {
    return respond({ message: "Reload the application page and try again." }, 400);
  }

  function value(name: keyof typeof limits) {
    const field = data.get(name);
    return typeof field === "string" ? field.trim() : "";
  }

  for (const field of Object.keys(limits) as (keyof typeof limits)[]) {
    if (value(field).length > limits[field]) {
      return respond({ field, message: `Use up to ${limits[field]} characters in this field.` }, 400);
    }
  }

  const name = value("name");
  const email = value("email");
  const phone = value("phone");
  const role = value("role");
  const sector = value("sector");
  const experience = value("experience");
  const digits = phone.replace(/\D/g, "").length;

  if (!name) return respond({ field: "name", message: "Enter your full name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return respond({ field: "email", message: "Enter a valid email address." }, 400);
  }
  if (digits < 7 || digits > 15 || !/^\+?[\d ()-]+$/.test(phone)) {
    return respond({ field: "phone", message: "Enter a phone number with 7 to 15 digits, including the country code." }, 400);
  }
  if (!role) return respond({ field: "role", message: "Enter the role you’re looking for." }, 400);
  if (sector && !sectors.some(({ name }) => name === sector)) {
    return respond({ field: "sector", message: "Choose an industry from the list." }, 400);
  }
  if (experience && (!/^\d{1,2}$/.test(experience) || Number(experience) > 70)) {
    return respond({ field: "experience", message: "Enter 0 to 70 years of experience." }, 400);
  }

  const file = data.get("cv");
  if (!(file instanceof File) || file.size === 0) {
    return respond({ field: "cv", message: "Choose your CV as a PDF." }, 400);
  }
  if (file.size > maxCvBytes) return respond(tooLarge, 413);

  const cv = Buffer.from(await file.arrayBuffer());
  if (!/\.pdf$/i.test(file.name) || cv.subarray(0, 5).toString("ascii") !== "%PDF-" ||
    !cv.subarray(-1024).includes("%%EOF")) {
    return respond({ field: "cv", message: "This file could not be read as a PDF. Save your CV as a PDF and try again." }, 400);
  }

  const filename = file.name.replaceAll("\\", "/").split("/").at(-1)?.slice(-180) ?? "cv.pdf";
  const candidate = {
    name, email, phone, role,
    sector: sector || null,
    location: value("location") || null,
    nationality: value("nationality") || null,
    qualifications: value("qualifications") || null,
    experience: experience ? Number(experience) : null,
    salary: value("salary") || null,
  };

  try {
    if (!saveCandidate(reference, candidate, filename, cv)) {
      return respond({ message: "Your application has changed. Submit it again to send the new details." }, 409);
    }
    return respond({ reference }, 201);
  } catch (error) {
    console.error("Candidate application storage failed", error instanceof Error ? error.name : "Unknown error");
    return respond({ message: "We couldn’t save your application right now. Your details are still here. Try again shortly." }, 503);
  }
}
