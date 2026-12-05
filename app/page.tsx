import Image from "next/image";
import { BrandLogo } from "./brand-logo";
import {
  WorkplaceGallery,
  InterviewGuide,
  StaffingBrief,
} from "./career-resources";
import { ContactForm } from "./contact-form";
import { SectorSearch } from "./sector-search";
import { sectorId, sectors } from "./sectors";
import { Navigation } from "./navigation";
import { Icon } from "./icon-glyph";

const photographedSectors = sectors.filter((sector) => "photo" in sector);
const directorySectors = sectors.filter((sector) => !("photo" in sector));

const services = [
  [
    "Recruitment",
    "Build permanent teams or bring in contract staff for a project or busy season.",
  ],
  [
    "Executive search",
    "Find leaders with the sector experience and judgement your organisation needs.",
  ],
  [
    "HR consulting",
    "Define responsibilities, identify skills gaps and plan your next round of hiring.",
  ],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Navigation />
      <main id="home">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="hero-intro">
              <h1 id="hero-title">Find your next role in Qatar.</h1>
              <p>
                From engineering and healthcare to hospitality and finance, we
                connect people with employers across {sectors.length} sectors in
                Qatar.
              </p>
              <SectorSearch />
            </div>
            <div className="hero-sectors">
              <h2>For candidates</h2>
              <div className="sector-chips">
                <a href="#industries">
                  Recruitment sectors <Icon name="arrow-up-right" />
                </a>
                <a href="#jobs">
                  Current vacancies <Icon name="arrow-up-right" />
                </a>
                <a href="#apply">
                  How to apply <Icon name="arrow-up-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <Image
              src="/images/workplaces/careers-event.webp"
              alt="A recruiter and candidates in conversation at a careers event"
              fill
              preload
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <a className="guide-card" href="#hire">
              <span>
                <strong>Hiring in Qatar?</strong>
                Discuss your staffing needs
              </span>
              <Icon name="arrow-up-right" />
            </a>
          </div>
        </section>

        <section id="about" className="wrap introduction">
          <h2>
            Your recruitment team
            <br />
            in West Bay.
          </h2>
          <p>
            Our team in Doha works with candidates and employers across Qatar.
            Tell us about the projects, customers or teams you’ve worked with,
            or the skills you’re looking to hire.
          </p>
          <div className="about-gallery">
            <div className="gallery-side">
              <Image
                src="/images/architect.webp"
                fill
                alt="An architect carrying drawings through a colonnade"
                sizes="20vw"
              />
            </div>
            <div className="gallery-main">
              <Image
                src="/images/recruitment-meeting.webp"
                fill
                alt="A recruitment team reviewing a staffing brief"
                sizes="(max-width: 760px) 65vw, 42vw"
              />
            </div>
            <div className="gallery-side">
              <Image
                src="/images/doha-waterfront.webp"
                fill
                alt="West Bay across the Doha waterfront"
                sizes="20vw"
              />
            </div>
          </div>
          <a className="text-link" href="#services">
            Our services <Icon name="arrow-right" />
          </a>
        </section>

        <section
          id="paths"
          className="wrap paths"
          aria-label="Job seeker and recruiter resources"
        >
          <a href="#apply">
            <Icon name="user-round" />
            <div>
              <h3>For job seekers</h3>
              <p>
                Prepare a CV that shows what you do and what you have delivered
                in your field.
              </p>
            </div>
            <Icon name="arrow-up-right" />
          </a>
          <a href="#hire">
            <Icon name="briefcase-business" />
            <div>
              <h3>For employers</h3>
              <p>Describe the role, location and experience your team needs.</p>
            </div>
            <Icon name="arrow-up-right" />
          </a>
        </section>

        <section
          id="industries"
          className="sectors"
          aria-labelledby="sectors-heading"
        >
          <div className="wrap">
            <div className="sectors-heading">
              <h2 id="sectors-heading">Sectors we recruit for</h2>
              <a className="text-link" href="#contact">
                Discuss a staffing need <Icon name="arrow-right" />
              </a>
            </div>
            <dl className="sector-features">
              {photographedSectors.map((sector, index) => (
                <div
                  className="sector-feature"
                  key={sector.name}
                  id={sectorId(sector.name)}
                  tabIndex={-1}
                >
                  <dt>
                    <span className="sector-photo">
                      <Image
                        src={sector.photo}
                        alt=""
                        fill
                        sizes={
                          index === 0
                            ? "(max-width: 860px) 95vw, 50vw"
                            : "(max-width: 860px) 43vw, 24vw"
                        }
                      />
                    </span>
                    {sector.name}
                  </dt>
                  <dd>{sector.roles}</dd>
                </div>
              ))}
            </dl>
            <dl className="sector-list">
              {directorySectors.map((sector) => (
                <div key={sector.name} id={sectorId(sector.name)} tabIndex={-1}>
                  <dt>{sector.name}</dt>
                  <dd>{sector.roles}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <WorkplaceGallery />

        <div className="opportunities">
          <div className="wrap opportunity-grid">
            <section id="categories">
              <h2>Prepare your CV.</h2>
              <p className="lead">
                Choose your field to see what to highlight in your application.
              </p>
              <div className="categories">
                {sectors.map((field) => (
                  <details key={field.name} name="job-category">
                    <summary>
                      {field.name}
                      <i className="plus" aria-hidden="true" />
                    </summary>
                    <p>
                      {field.applicationTip} <a href="#apply">How to apply</a>
                    </p>
                  </details>
                ))}
              </div>
            </section>
            <section id="jobs" className="jobs">
              <h2>Current vacancies</h2>
              <p>
                No vacancies are listed at the moment. Contact our Doha team
                about opportunities in your field.
              </p>
              <a className="text-link" href="#contact">
                Enquire about a role <Icon name="arrow-right" />
              </a>
            </section>
          </div>
        </div>

        <InterviewGuide />

        <section id="services" className="services">
          <div className="wrap">
            <h2>How we help employers hire.</h2>
            <div className="service-list">
              {services.map(([name, detail]) => (
                <div className="service" key={name}>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <StaffingBrief />

        <div className="guides wrap">
          <section id="apply">
            <h2>How to apply</h2>
            <ol>
              <li>
                Choose the role, sector and type of workplace you are interested
                in.
              </li>
              <li>
                Include your qualifications, recent responsibilities and a
                relevant achievement in your CV.
              </li>
              <li>Contact the team to discuss opportunities.</li>
            </ol>
            <a className="text-link" href="#contact">
              Candidate enquiries <Icon name="arrow-right" />
            </a>
          </section>
          <section id="hire">
            <h2>How to request staff</h2>
            <ol>
              <li>
                Tell us which team is hiring, how many people you need and which
                skills are essential.
              </li>
              <li>
                Include the work location, schedule and expected start date.
              </li>
              <li>Discuss the staffing brief with our recruitment team.</li>
            </ol>
            <a className="text-link" href="#contact">
              Staffing enquiries <Icon name="arrow-right" />
            </a>
          </section>
        </div>
        <ContactForm />
      </main>
      <footer className="site-footer">
        <section className="footer-contact" aria-labelledby="contact-title">
          <Image src="/images/doha-blue-hour.webp" alt="" fill sizes="100vw" />
          <div className="wrap footer-contact-inner">
            <h2 id="contact-title">
              Talk to our
              <br />
              Doha team.
            </h2>
            <a className="button footer-call" href="tel:+97450218892">
              <Icon name="phone" /> +974 5021 8892
            </a>
          </div>
        </section>
        <div className="wrap footer-directory">
          <div className="footer-identity">
            <a
              className="brand"
              aria-label="Talent Bridge for Consulting home"
              href="#home"
            >
              <BrandLogo />
            </a>
            <address>West Bay, Doha, Qatar</address>
          </div>
          <nav aria-label="Job seeker footer links">
            <h3>For job seekers</h3>
            <a href="#jobs">Current vacancies</a>
            <a href="#categories">CV guide by sector</a>
            <a href="#interview">Interview preparation</a>
            <a href="#apply">How to apply</a>
          </nav>
          <nav aria-label="Recruiter footer links">
            <h3>For employers</h3>
            <a href="#services">Hiring services</a>
            <a href="#industries">Recruitment sectors</a>
            <a href="#staffing-brief">Example staffing brief</a>
            <a href="#hire">Request staff</a>
          </nav>
        </div>
        <div className="wrap footer-base">
          <small>© Talent Bridge for Consulting</small>
          <a className="text-link" href="#home">
            Back to top <Icon name="arrow-up-right" />
          </a>
        </div>
      </footer>
    </>
  );
}
