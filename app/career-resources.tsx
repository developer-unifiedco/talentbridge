import type { ReactNode } from "react";
import { Icon } from "./icon-glyph";
import { sectors } from "./sectors";

function Resource({ id, title, group, children }: {
  id: string;
  title: string;
  group?: string;
  children: ReactNode;
}) {
  return (
    <details className="resource" name={group}>
      <summary>{title} <span className="plus" aria-hidden="true" /></summary>
      <div id={id} tabIndex={-1}>{children}</div>
    </details>
  );
}

export function CvGuide() {
  return (
    <Resource id="categories" title="CV guidance by sector" group="career-resource">
      <dl className="resource-list">
        {sectors.map(({ name, applicationTip }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{applicationTip}</dd>
          </div>
        ))}
      </dl>
    </Resource>
  );
}

export function WorkplaceGuide() {
  return (
    <Resource id="workplaces" title="Workplace questions to ask" group="career-resource">
      <dl id="care-settings" className="resource-list">
        <div>
          <dt>Ports and offshore operations</dt>
          <dd>Ask where the role is based, what the rotation looks like and how often you will travel.</dd>
        </div>
        <div>
          <dt>Schools and learning centres</dt>
          <dd>Ask about the curriculum, class size and ages of the students you will teach.</dd>
        </div>
        <div>
          <dt>Technology teams</dt>
          <dd>Ask who uses the software and how the team handles support for live systems.</dd>
        </div>
      </dl>
    </Resource>
  );
}

export function InterviewGuide() {
  return (
    <Resource id="interview" title="Interview preparation" group="career-resource">
      <dl id="clinical-interview" className="resource-list">
        <div>
          <dt>Describe your team</dt>
          <dd>Explain who you worked with and which responsibilities were yours.</dd>
        </div>
        <div>
          <dt>Bring a work example</dt>
          <dd>Pick a project or problem. Explain what you did, why you chose that approach and how you measured the result.</dd>
        </div>
        <div>
          <dt>Ask about the first month</dt>
          <dd>Find out who you will work with, what skills you will use and what the team expects you to accomplish.</dd>
        </div>
      </dl>
    </Resource>
  );
}

export function StaffingBrief() {
  return (
    <Resource id="staffing-brief" title="Example staffing brief for a retail opening">
      <dl className="resource-list">
        <div><dt>Team</dt><dd>Customer service at a new Doha store.</dd></div>
        <div><dt>Staffing need</dt><dd>One supervisor and four sales associates for opening and closing shifts.</dd></div>
        <div><dt>Experience</dt><dd>Customer enquiries, stock replenishment and point-of-sale systems.</dd></div>
        <div><dt>Start date</dt><dd>The supervisor starts first. The sales team joins for training before opening day.</dd></div>
      </dl>
      <a className="text-link" href="#contact">Discuss your brief <Icon name="arrow-right" /></a>
    </Resource>
  );
}
