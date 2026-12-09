export const sectors = [
  {
    name: "Engineering",
    photo: "/images/sectors/engineering.webp",
    roles:
      "Civil, mechanical and electrical engineers, project engineers and technical leads.",
    applicationTip:
      "Describe a project you delivered, the engineering tools you used and which decisions you owned.",
  },
  {
    name: "Healthcare",
    photo: "/images/sectors/healthcare.webp",
    roles:
      "Registered nurses, doctors, nursing assistants, medical technicians and allied health professionals.",
    applicationTip:
      "List your clinical specialty, patient groups and the wards or clinics where you have worked.",
  },
  {
    name: "Hospitality and tourism",
    photo: "/images/sectors/hospitality.webp",
    roles:
      "Chefs, hotel managers, guest relations staff and event coordinators.",
    applicationTip:
      "Describe the type of property or venue, the guests you served and your responsibilities during peak service.",
  },
  {
    name: "IT and technology",
    photo: "/images/workplaces/technology.webp",
    roles:
      "Software developers, data analysts, cybersecurity specialists and cloud architects.",
    applicationTip:
      "Name the systems you built or supported, your technical stack and one problem you solved for users.",
  },
  {
    name: "Finance and accounting",
    photo: "/images/sectors/finance.webp",
    roles: "Accountants, auditors, finance managers and financial analysts.",
    applicationTip:
      "Include the reporting cycles you managed, the accounting systems you used and the scope of your budget or portfolio.",
  },
  {
    name: "Legal",
    photo: "/images/sectors/legal.webp",
    roles: "Lawyers, legal assistants, paralegals and compliance officers.",
    applicationTip:
      "Describe your practice areas, jurisdictions and responsibilities while keeping client details confidential.",
  },
  {
    name: "Marketing and sales",
    photo: "/images/sectors/marketing.webp",
    roles:
      "Brand managers, digital marketers, account executives and sales representatives.",
    applicationTip:
      "Describe your audience, the channels you managed and a campaign or account result you can explain.",
  },
  {
    name: "Education",
    photo: "/images/workplaces/school.webp",
    roles:
      "Teachers, lecturers, school administrators and curriculum specialists.",
    applicationTip:
      "Specify your subjects, learners’ age groups, curricula and any programme or classroom responsibilities.",
  },
  {
    name: "Construction and real estate",
    photo: "/images/architect.webp",
    roles: "Site managers, architects, quantity surveyors and property agents.",
    applicationTip:
      "Identify the project type, delivery stage and your part in site coordination, cost control or property transactions.",
  },
  {
    name: "Retail and sales",
    photo: "/images/sectors/retail.webp",
    roles: "Store managers, sales associates, buyers and merchandisers.",
    applicationTip:
      "Include the store format, product range and responsibilities for stock, sales or team supervision.",
  },
  {
    name: "Oil and gas",
    photo: "/images/sectors/oil-and-gas.webp",
    roles:
      "Petroleum engineers, field operators, drilling engineers and safety specialists.",
    applicationTip:
      "List your site environments, equipment experience, safety training and rotation history.",
  },
  {
    name: "Marine and offshore",
    photo: "/images/workplaces/port.webp",
    roles:
      "Marine engineers, deck officers, offshore technicians and marine surveyors.",
    applicationTip:
      "Specify vessel or platform types, time offshore and the technical duties you carried out.",
  },
] as const;

export function sectorId(name: string) {
  return "sector-" + name.toLowerCase().replaceAll(" ", "-");
}
