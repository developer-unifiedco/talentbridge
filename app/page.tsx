import Image from "next/image";
import { BrandLogo } from "./brand-logo";
import { CvGuide, InterviewGuide, StaffingBrief, WorkplaceGuide } from "./career-resources";
import { callLink, contactEmail, contactPhone, cvLink } from "./company-contact";
import { ContactForm } from "./contact-form";
import { Icon } from "./icon-glyph";
import { Navigation } from "./navigation";
import { SectorSearch } from "./sector-search";
import { sectorId, sectors } from "./sectors";

const services = [
  {
    title: "Permanent recruitment",
    description: "Fill specialist and operational roles with people whose experience fits the work and the team.",
  },
  {
    title: "Contract staffing",
    description: "Bring in staff for project work, seasonal demand or a defined period of cover.",
  },
  {
    title: "Executive search",
    description: "Find senior leaders with the sector knowledge and judgement your organisation needs.",
  },
  {
    title: "HR consulting",
    description: "Define role responsibilities, identify skills gaps and plan your next round of hiring.",
  },
];

const hiringSteps = [
  {
    title: "Share your requirements",
    description: "Tell us the roles, headcount, location and expected start date.",
  },
  {
    title: "Define the role",
    description: "Discuss the essential skills, working schedule and length of the assignment.",
  },
  {
    title: "Coordinate candidate interviews",
    description: "Agree on the next steps for reviewing candidates and arranging interviews.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Navigation />
      <main id="home" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-layout" data-enter>
            <div className="hero-copy">
              <h1 id="hero-title">Recruitment and staffing in Qatar</h1>
              <p>
                Hire for a project or build a permanent team. Find your next role
                with a Doha recruitment consultancy working across {sectors.length} sectors.
              </p>
              <div className="actions">
                <a className="button primary" href="#jobs">
                  Browse jobs <Icon name="arrow-right" />
                </a>
                <a className="button secondary" href="#contact">
                  Request staff <Icon name="arrow-up-right" />
                </a>
              </div>
            </div>
            <div className="hero-photo photo" data-photo>
              <Image
                src="/images/recruitment-meeting.webp"
                alt="Three people discussing a staffing brief in a Doha office"
                fill
                preload
                sizes="(max-width: 720px) 100vw, 49vw"
              />
            </div>
          </div>
        </section>

        <section id="paths" className="audiences" aria-label="Job seekers and employers">
          <div className="wrap audience-grid">
            <div className="audience">
              <Icon name="user-round" />
              <div>
                <h2>For job seekers</h2>
                <p>Check vacancies, prepare your application or share your CV with our team.</p>
                <a className="text-link" href="#apply">Explore candidate resources <Icon name="arrow-right" /></a>
              </div>
            </div>
            <div className="audience">
              <Icon name="briefcase-business" />
              <div>
                <h2>For employers</h2>
                <p>Get recruitment and staffing support for permanent hires and contract roles.</p>
                <a className="text-link" href="#services">Explore recruitment services <Icon name="arrow-right" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="wrap section about" aria-labelledby="about-title">
          <div className="photo about-photo" data-photo>
            <Image src="/images/doha-waterfront.webp" alt="Doha’s West Bay skyline across the waterfront" fill sizes="(max-width: 720px) 100vw, 46vw" />
          </div>
          <div className="section-copy">
            <h2 id="about-title">About Talent Bridge</h2>
            <p className="lead">Talent Bridge for Consulting is a recruitment and HR consultancy based in West Bay, Doha.</p>
            <p>
              We work with employers and job seekers across Qatar. From hospitals and engineering projects to hotels and schools,
              we consider the team, the working environment and the experience each role calls for.
            </p>
            <a className="text-link" href="#industries">See the sectors we serve <Icon name="arrow-right" /></a>
          </div>
        </section>

        <section id="services" className="section services" aria-labelledby="services-title">
          <div className="wrap service-layout">
            <div className="section-copy">
              <h2 id="services-title">Recruitment and HR services</h2>
              <p className="lead">Support for a single hire, a project team or your longer-term staffing plans.</p>
              <a className="button primary" href="#contact">Discuss your hiring needs <Icon name="arrow-up-right" /></a>
            </div>
            <ul className="service-list">
              {services.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="industries" className="wrap section industries" aria-labelledby="industries-title">
          <div className="industries-heading">
            <div className="section-copy">
              <h2 id="industries-title">Industries we serve</h2>
              <p>Explore {sectors.length} recruitment sectors and the types of roles we cover.</p>
            </div>
            <SectorSearch />
          </div>
          <ul className="industry-photos" aria-label="Featured sectors">
            {sectors.filter((sector) => "photo" in sector).map((sector) => (
              <li key={sector.name}>
                <a href={`#${sectorId(sector.name)}`}>
                  <span className="photo" data-photo>
                    <Image src={sector.photo} alt="" fill sizes="(max-width: 520px) 100vw, 32vw" />
                  </span>
                  <span>{sector.name} <Icon name="arrow-up-right" /></span>
                </a>
              </li>
            ))}
          </ul>
          <dl className="sector-directory">
            {sectors.map(({ name, roles }) => (
              <div key={name} id={sectorId(name)} tabIndex={-1}>
                <dt>{name}</dt>
                <dd>{roles}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="apply" className="section candidates" aria-labelledby="candidate-title">
          <div className="wrap">
            <div className="candidate-layout">
              <div className="section-copy">
                <h2 id="candidate-title">Careers in Qatar</h2>
                <p className="lead">
                  Send your CV with the role you are looking for, your relevant experience and when you can start.
                </p>
                <a className="button primary" href={cvLink}>Email your CV <Icon name="arrow-up-right" /></a>
                <div id="jobs" className="vacancies" tabIndex={-1}>
                  <h3>Current vacancies</h3>
                  <p>No vacancies are listed at the moment.</p>
                  <a className="text-link" href="#contact">Enquire about opportunities <Icon name="arrow-right" /></a>
                </div>
              </div>
              <div className="photo candidate-photo" data-photo>
                <Image src="/images/workplaces/interview.webp" alt="A candidate discussing a work sample during an interview" fill sizes="(max-width: 720px) 100vw, 46vw" />
              </div>
            </div>
            <div className="resources">
              <CvGuide />
              <InterviewGuide />
              <WorkplaceGuide />
            </div>
          </div>
        </section>

        <section id="hire" className="wrap section hiring" aria-labelledby="hiring-title">
          <div className="section-copy">
            <h2 id="hiring-title">How to request staff</h2>
            <p className="lead">Start with what the hire needs to do and when you need someone in place.</p>
          </div>
          <ol className="hiring-steps">
            {hiringSteps.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <StaffingBrief />
          <a className="text-link" href="#contact">Send a staffing enquiry <Icon name="arrow-right" /></a>
        </section>

        <ContactForm />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-directory">
          <div className="footer-identity">
            <a className="brand" href="#home"><BrandLogo /></a>
            <p>West Bay, Doha, Qatar</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Talent Bridge</h2>
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
          </nav>
          <nav aria-label="Footer recruitment links">
            <h2>Recruitment</h2>
            <a href="#jobs">Current vacancies</a>
            <a href="#apply">Candidate resources</a>
            <a href="#hire">Employer enquiries</a>
          </nav>
          <div className="footer-contact">
            <h2>Contact</h2>
            <a href={callLink}>{contactPhone}</a>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </div>
        <div className="wrap footer-end">© Talent Bridge for Consulting</div>
      </footer>
    </>
  );
}
