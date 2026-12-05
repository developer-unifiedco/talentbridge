import Image from "next/image";
import { Icon } from "./icon-glyph";

const workplaces = [
  {
    title: "Ports and offshore operations",
    image: "port",
    alt: "A service vessel alongside a working port",
    description:
      "A shore-based role can mean daily coordination with crews and suppliers. Offshore work may follow a rotation. Ask where the role is based and how often you travel.",
    link: "Explore marine roles",
    target: "#sector-marine-and-offshore",
  },
  {
    title: "Schools and learning centres",
    image: "school",
    alt: "A teacher leading a group activity in a classroom",
    description:
      "The curriculum, class size and age group shape a teaching role as much as the subject. Bring those details into your conversation with a school.",
    link: "Explore education roles",
    target: "#sector-education",
  },
  {
    title: "Technology teams",
    image: "technology",
    alt: "Two colleagues working together at a computer",
    description:
      "Some teams build new products while others keep live systems running. Ask who uses the software and how the team shares support duties.",
    link: "Explore technology roles",
    target: "#sector-it-and-technology",
  },
];

export function WorkplaceGallery() {
  return (
    <section
      id="workplaces"
      className="wrap workplace-gallery"
      aria-labelledby="workplaces-title"
    >
      <div className="settings-intro" id="care-settings">
        <h2 id="workplaces-title">Where would you like to work?</h2>
        <p>
          A workplace shapes your day as much as a job title. Take a closer look
          at three settings where people build careers in Qatar.
        </p>
      </div>
      <div className="settings-gallery">
        {workplaces.map((place, index) => (
          <article key={place.image}>
            <div className="setting-photo">
              <Image
                src={`/images/workplaces/${place.image}.webp`}
                alt={place.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 760px) 100vw, 43vw"
                    : "(max-width: 520px) 100vw, (max-width: 760px) 50vw, 27vw"
                }
              />
            </div>
            <h3>{place.title}</h3>
            <p>{place.description}</p>
            <a className="text-link" href={place.target}>
              {place.link} <Icon name="arrow-up-right" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function InterviewGuide() {
  return (
    <section
      id="interview"
      className="wrap interview-guide"
      aria-labelledby="interview-title"
    >
      <div className="interview-photo">
        <Image
          src="/images/workplaces/interview.webp"
          alt="A candidate discussing a work sample during an interview"
          fill
          sizes="(max-width: 760px) 100vw, 42vw"
        />
      </div>
      <div className="interview-copy" id="clinical-interview">
        <h2 id="interview-title">Before your interview</h2>
        <p>
          Bring one example from your work and a few questions about the team
          you might join.
        </p>
        <dl className="interview-prompts">
          <div>
            <dt>Describe your team</dt>
            <dd>
              Who relied on your work? Explain who you worked with and which
              responsibilities were yours.
            </dd>
          </div>
          <div>
            <dt>Talk through a piece of work</dt>
            <dd>
              Choose a project, customer request or technical problem. Explain
              what you did, why you chose that approach and how you knew it
              worked.
            </dd>
          </div>
          <div>
            <dt>Ask about your first month</dt>
            <dd>
              Who will you work with first? Which skills will you use most
              often? What would a good first month look like?
            </dd>
          </div>
        </dl>
        <a className="text-link" href="#categories">
          Review the CV guide <Icon name="arrow-right" />
        </a>
      </div>
    </section>
  );
}

export function StaffingBrief() {
  return (
    <section
      id="staffing-brief"
      className="brief-section"
      aria-labelledby="brief-title"
    >
      <div className="wrap brief-layout">
        <div>
          <h2 id="brief-title">What goes into a staffing brief?</h2>
          <p>
            A job title alone leaves room for guesswork. Describe the team, the
            working pattern and the experience someone needs to step into the
            role.
          </p>
          <a className="text-link" href="#contact">
            Discuss your brief <Icon name="arrow-right" />
          </a>
        </div>
        <div className="brief-example">
          <h3>Example brief for a retail opening</h3>
          <dl>
            <div>
              <dt>Team</dt>
              <dd>Customer service at a new Doha store</dd>
            </div>
            <div>
              <dt>Staffing need</dt>
              <dd>
                One store supervisor and four sales associates for opening and
                closing shifts
              </dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>
                Customer enquiries, stock replenishment and point-of-sale
                systems
              </dd>
            </div>
            <div>
              <dt>Start date</dt>
              <dd>
                The supervisor starts first, with the sales team joining for
                product training before opening day
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
