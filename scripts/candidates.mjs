import { openCandidateDatabase } from "../lib/candidates.mjs";

const [command, reference] = process.argv.slice(2);

if (command !== "list" && !(reference && (command === "show" || command === "cv"))) {
  console.error("Usage: node scripts/candidates.mjs list | show <reference> | cv <reference>");
  process.exitCode = 1;
} else {
  try {
    const database = openCandidateDatabase({ readOnly: true });
    try {
      if (command === "list") {
        const applications = database.prepare(`
          SELECT reference, received_at, name, email, role, sector
          FROM candidates ORDER BY received_at DESC
        `).all();
        console.log(JSON.stringify(applications, null, 2));
      } else if (command === "show") {
        const application = database.prepare(`
          SELECT reference, received_at, name, email, phone, role, sector, location,
            nationality, qualifications, experience, salary, cv_filename
          FROM candidates WHERE reference = ?
        `).get(reference);
        if (!application) throw new Error("Application not found");
        console.log(JSON.stringify(application, null, 2));
      } else {
        const application = database.prepare("SELECT cv FROM candidates WHERE reference = ?").get(reference);
        if (!application) throw new Error("Application not found");
        process.stdout.write(application.cv);
      }
    } finally {
      database.close();
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
