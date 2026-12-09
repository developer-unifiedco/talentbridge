export const candidateApplicationPath = "/apply";
export const maxCvBytes = 5 * 1024 * 1024;

export type CandidateField = "name" | "email" | "phone" | "role" | "sector" | "location" | "nationality" | "qualifications" | "experience" | "salary" | "cv";

export type ApplicationResult =
  | { reference: string }
  | { message: string; field?: CandidateField };
