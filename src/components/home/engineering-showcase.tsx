import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";

const capabilityItems = [
  {
    id: "01",
    category: "Engineering & intelligent systems",
    title: "Understand complex systems before building them.",
    description: "Solensa brings aerospace and intelligent systems together with engineering analysis, simulation, modelling and technical visualization.",
    details: ["Aerospace systems", "Engineering simulation"],
    image: "/images/solensa/showcase/silver-wire-mesh.webp",
    imageAlt: "Fine silver strands forming a sculptural engineering mesh",
    href: "/services/artificial-intelligence/ai-application-development",
    linkLabel: "Explore intelligent systems",
  },
  {
    id: "02",
    category: "AI & intelligent automation",
    title: "Apply intelligence to real workflows.",
    description: "Design and integrate AI capabilities around specific information, workflow and decision-support needs.",
    details: ["AI applications", "Workflow automation"],
    image: "/images/solensa/showcase/silver-flow.webp",
    imageAlt: "A flowing silver line across a dark surface",
    href: "/services/ai-intelligent-automation",
    linkLabel: "Explore AI services",
  },
  {
    id: "03",
    category: "Software & digital systems",
    title: "Turn complex workflows into intelligent systems.",
    description: "Explore software engineering, intelligent applications and connected business systems shaped around real operating needs.",
    details: ["Software engineering", "Connected systems"],
    image: "/images/solensa/showcase/silver-ribbon.webp",
    imageAlt: "A polished silver ribbon shaped into a continuous form",
    href: "/services/software-development/custom-software-engineering",
    linkLabel: "Explore software engineering",
  },
  {
    id: "04",
    category: "Enterprise platforms",
    title: "Bring business systems into one operating picture.",
    description: "Plan and develop business platforms that connect operational information, workflows and teams.",
    details: ["ERP & CRM platforms", "Workflow systems"],
    image: "/images/solensa/showcase/silver-systems.webp",
    imageAlt: "Layered silver panels representing connected business systems",
    href: "/services/management-systems/enterprise-resource-planning-erp-systems",
    linkLabel: "Explore enterprise systems",
  },
];

const capabilityRows = [
  [capabilityItems[0], capabilityItems[1]],
  [capabilityItems[2], capabilityItems[3]],
];

export function EngineeringShowcase() {
  return (
    <section id="engineering-showcase" className="engineering-showcase" aria-labelledby="engineering-showcase-title">
      <div className="engineering-showcase-intro">
        <Container className="engineering-showcase-intro-grid">
          <Eyebrow className="engineering-showcase-kicker">SOLENSA / CONNECTED CAPABILITIES</Eyebrow>
          <h2 id="engineering-showcase-title">Technology shaped around the work.</h2>
          <p>Engineering, intelligent systems, software and enterprise platforms brought together to solve practical business challenges.</p>
        </Container>
      </div>

      <div className="engineering-showcase-dark">
        <Container>
          <div className="engineering-showcase-grid">
            {capabilityRows.map((row, rowIndex) => (
              <div key={rowIndex} className="engineering-showcase-row" data-row={rowIndex + 1}>
                {row.map((item) => (
                  <article key={item.id} className="engineering-showcase-card">
                    <figure className="engineering-showcase-card-visual">
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 42vw, 22vw" />
                      <span className="engineering-showcase-card-index">{item.id} / 04</span>
                    </figure>
                    <div className="engineering-showcase-card-copy">
                      <div className="engineering-showcase-card-meta"><Eyebrow>{item.category}</Eyebrow></div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <ul className="engineering-showcase-card-details">
                        {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                      </ul>
                      <Link className="engineering-showcase-card-link" href={item.href}>{item.linkLabel}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
