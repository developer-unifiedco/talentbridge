import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { candidateApplicationPath } from "./candidate-application";
import { CvGuide, InterviewGuide, StaffingBrief, WorkplaceGuide } from "./career-resources";
import { callLink, contactEmail, contactPhone } from "./company-contact";
import { ContactForm } from "./contact-form";
import { Icon } from "./icon-glyph";
import { Navigation } from "./navigation";
import { audiences, candidateSteps, hiringSteps, services } from "./recruitment";
import { SectorSearch } from "./sector-search";
import { sectorId, sectors } from "./sectors";

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Navigation />
      <main id="home" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title" data-enter>
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">Recruitment and staffing in&nbsp;Qatar</h1>
              <p>
                We help employers hire permanent staff, project teams and senior leaders in Qatar.
                Job seekers can check vacancies, explore {sectors.length} industries and submit a CV directly to our Doha team.
              </p>
            </div>
            <div className="hero-photo photo" data-photo>
              <Image
                src="/images/recruitment-meeting.webp"
                alt="Three professionals reviewing documents around a table"
                fill
                preload
                sizes="(max-width: 720px) 90vw, (max-width: 1400px) 47vw, 640px"
              />
            </div>
            <nav id="paths" className="audience-grid" aria-label="Recruitment shortcuts">
              {audiences.map(({ name, icon, shortcuts }) => (
                <div className="audience" key={name}>
                  <div className="audience-heading">
                    <span className="audience-icon"><Icon name={icon} /></span>
                    <h2>{name}</h2>
                  </div>
                  <ul className="audience-links">
                    {shortcuts.map(({ label, href }, index) => {
                      const Shortcut = href === candidateApplicationPath ? Link : "a";
                      return (
                        <li key={href}>
                          <Shortcut className={index === 0 ? "button primary" : "text-link"} href={href}>
                            {label}
                            {index === 0 && <Icon name="arrow-right" />}
                          </Shortcut>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </section>

        <section id="job-seekers" className="section wrap audience-feature job-feature" aria-labelledby="job-seeker-title" tabIndex={-1}>
          <div className="section-copy">
            <h2 id="job-seeker-title">Find work that fits your experience</h2>
            <p className="lead">Looking for your next role in Qatar? Start with the work you do well and the kind of team you want to join.</p>
            <p>Check current vacancies or explore roles by industry. Get your CV and interview answers ready, then submit your profile so our Doha team can consider you for suitable openings.</p>
            <div className="feature-actions">
              <Link className="button primary" href={candidateApplicationPath}>Submit your CV <Icon name="arrow-right" /></Link>
              <a className="text-link" href="#apply">Get application guidance <Icon name="arrow-right" /></a>
            </div>
          </div>
          <div className="photo feature-photo job-feature-photo" data-photo>
            <Image src="/images/workplaces/careers-event.webp" alt="Professionals talking at a careers event" fill sizes="(max-width: 720px) 90vw, 45vw" />
          </div>
        </section>

        <section id="employers" className="section employer-feature" aria-labelledby="employer-title" tabIndex={-1}>
          <div className="wrap audience-feature">
            <div className="photo feature-photo" data-photo>
              <Image src="/images/workplaces/employers.webp" alt="Employers and a recruiter discussing a hiring brief" fill sizes="(max-width: 720px) 90vw, 45vw" />
            </div>
            <div className="section-copy">
              <h2 id="employer-title">Build the team you need in Qatar</h2>
              <p className="lead">For employers and recruiters planning a new hire, bringing a project team together or filling gaps in a roster.</p>
              <p>Tell us which roles you need, how many people you’re hiring and when work starts. We’ll discuss the skills, schedule and selection process so you can review candidates against the same brief.</p>
              <div className="feature-actions">
                <a className="button primary" href="#contact">Request staff <Icon name="arrow-right" /></a>
                <a className="text-link" href="#hire">See how hiring works <Icon name="arrow-right" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section services" aria-labelledby="services-title" tabIndex={-1}>
          <div className="wrap service-layout">
            <div className="section-copy">
              <h2 id="services-title">Staffing support for businesses</h2>
              <p className="lead">
                From a single vacancy to project staffing and workforce planning, choose the recruitment service that fits your team’s needs.
              </p>
              <a className="button primary" href="#contact">Discuss your hiring needs <Icon name="arrow-up-right" /></a>
            </div>
            <ul className="service-list">
              {services.map(({ id, title, description, examples }) => (
                <li id={id} key={id} tabIndex={-1}>
                  <h3>{title}</h3>
                  <div>
                    <p>{description}</p>
                    <p className="service-examples">{examples}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="industries" className="wrap section industries" aria-labelledby="industries-title" tabIndex={-1}>
          <div className="industries-heading">
            <div className="section-copy">
              <h2 id="industries-title">Industries we recruit for</h2>
              <p className="lead">Explore {sectors.length} recruitment sectors and the types of roles we cover in Qatar.</p>
            </div>
            <SectorSearch />
          </div>
          <ul className="sector-directory" role="list">
            {sectors.map(({ name, photo, roles }) => (
              <li key={name} id={sectorId(name)} tabIndex={-1}>
                <div className="photo sector-photo" data-photo>
                  <Image src={photo} alt="" fill sizes="(max-width: 365px) 90vw, (max-width: 720px) 44vw, (max-width: 1100px) 29vw, 22vw" />
                </div>
                <div className="sector-copy">
                  <h3>{name}</h3>
                  <p>{roles}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="section wrap about" aria-labelledby="about-title" tabIndex={-1}>
          <div className="photo about-photo" data-photo>
            <Image
              src="/images/doha-waterfront.webp"
              alt="Doha’s West Bay skyline across the waterfront"
              fill
              sizes="(max-width: 720px) 140vw, (max-width: 1440px) 64vw, 900px"
            />
          </div>
          <div className="section-copy">
            <h2 id="about-title">Your recruitment team in Doha</h2>
            <p className="lead">Talent Bridge for Consulting is a recruitment and HR consultancy based in West Bay, Doha.</p>
            <p>
              We work with employers and job seekers across Qatar. A hospital ward, an engineering site and a hotel
              each call for different qualifications, schedules and experience. Our sector directory and CV guides
              show what matters in each field.
            </p>
            <a className="text-link" href="#industries">See the industries we serve <Icon name="arrow-right" /></a>
          </div>
        </section>

        <section id="apply" className="section candidates" aria-labelledby="candidate-title" tabIndex={-1}>
          <div className="wrap">
            <div className="candidate-layout">
              <div className="section-copy">
                <h2 id="candidate-title">Find work in Qatar</h2>
                <p className="lead">
                  Explore the types of roles we recruit for, prepare your application and send your CV to our Doha team.
                </p>
                <div id="jobs" className="vacancies" tabIndex={-1}>
                  <h3>Current vacancies</h3>
                  <p>No vacancies are listed at the moment. You can still submit a CV and tell us what you’re looking for.</p>
                  <Link className="text-link" href={candidateApplicationPath}>Submit your CV <Icon name="arrow-right" /></Link>
                </div>
              </div>
              <div className="photo candidate-photo" data-photo>
                <Image
                  src="/images/workplaces/interview.webp"
                  alt="A candidate talking through her portfolio in an interview"
                  fill
                  sizes="(max-width: 720px) 90vw, 46vw"
                />
              </div>
            </div>
            <div className="candidate-details">
              <div>
                <h3>How to apply</h3>
                <ol className="process-steps" role="list">
                  {candidateSteps.map(({ title, description }) => (
                    <li key={title}>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="resources">
                <h3>Application resources</h3>
                <CvGuide />
                <InterviewGuide />
                <WorkplaceGuide />
              </div>
            </div>
          </div>
        </section>

        <section id="hire" className="wrap section hiring" aria-labelledby="hiring-title" tabIndex={-1}>
          <div className="section-copy">
            <h2 id="hiring-title">How to request staff</h2>
            <p className="lead">
              Tell us what your team needs to deliver. We’ll discuss the roles, the timetable and how you want to review candidates.
            </p>
          </div>
          <ol className="process-steps hiring-steps" role="list">
            {hiringSteps.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <StaffingBrief />
          <a className="button primary" href="#contact">Request staff <Icon name="arrow-right" /></a>
        </section>

        <section id="faqs" className="section faq-section" aria-labelledby="faq-title">
          <div className="wrap">
            <h2 id="faq-title">Recruitment FAQs</h2>
            <div className="faq-layout">
              <div id="candidate-faqs" className="faq-group" tabIndex={-1}>
                <h3>Job seekers</h3>
                <details className="resource">
                  <summary>Can I submit a CV without an open vacancy? <span className="plus" aria-hidden="true" /></summary>
                  <p>Yes. <Link href={candidateApplicationPath}>Submit your CV</Link> and tell us your preferred role so our team can consider your profile for suitable openings.</p>
                </details>
                <details className="resource">
                  <summary>What should I include in my application? <span className="plus" aria-hidden="true" /></summary>
                  <p>Upload your CV as a PDF and include your contact details and preferred role. Add the vacancy title if you’re responding to a listing.</p>
                </details>
                <details className="resource">
                  <summary>What if the role requires a licence or certification? <span className="plus" aria-hidden="true" /></summary>
                  <p>List the qualifications, registrations or licences you already hold. Check the vacancy details and ask the hiring team which documents it needs before sending copies.</p>
                </details>
              </div>
              <div id="employer-faqs" className="faq-group" tabIndex={-1}>
                <h3>Employers</h3>
                <details className="resource">
                  <summary>Can I request staff for a short project? <span className="plus" aria-hidden="true" /></summary>
                  <p>Yes. Include the project dates, number of people, site and shift pattern when you <a href="#contact">send your enquiry</a>.</p>
                </details>
                <details className="resource">
                  <summary>Can I enquire about several roles at once? <span className="plus" aria-hidden="true" /></summary>
                  <p>Yes. List the job titles and headcount for each role. Indicate which positions are most urgent and whether the start dates differ.</p>
                </details>
                <details className="resource">
                  <summary>What if the job description is still a draft? <span className="plus" aria-hidden="true" /></summary>
                  <p>Start with the main responsibilities, the reporting line and why you need the hire. We can use that to discuss the role and its essential requirements.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-directory">
          <div className="footer-identity">
            <a className="brand" href="#home"><BrandLogo /></a>
            <p>Recruitment and HR consultancy<br />West Bay, Doha, Qatar</p>
          </div>
          <nav aria-label="Footer company links">
            <h2>Talent Bridge</h2>
            <a href="#about">About us</a>
            <a href="#services">Recruitment services</a>
            <a href="#industries">Industries</a>
          </nav>
          <nav aria-label="Footer recruitment links">
            <h2>Recruitment</h2>
            <a href="#jobs">Current vacancies</a>
            <Link href={candidateApplicationPath}>Submit your CV</Link>
            <a href="#apply">How to apply</a>
            <a href="#hire">How hiring works</a>
            <a href="#faqs">Recruitment FAQs</a>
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
