import Link from "next/link";
import { site } from "@/lib/content";
import { SectionHead } from "./SectionHead";

export function Publications() {
  return (
    <section id="publications" className="sec">
      <SectionHead>Publications</SectionHead>
      {site.publications.map((pub) => (
        <article key={pub.url} className="pub">
          <div className="pub-meta">
            {pub.venue} {pub.year}
          </div>
          <div>
            <h3>
              {/* With an explainer on this site, the title opens it and arXiv
                  moves to the links row below. */}
              {pub.explainer ? (
                <Link href={pub.explainer}>
                  {pub.title} <span className="arrow">→</span>
                </Link>
              ) : (
                <a href={pub.url} target="_blank" rel="noopener noreferrer">
                  {pub.title} <span className="arrow">↗</span>
                </a>
              )}
            </h3>
            <div className="pub-cite">
              {pub.authors}. {pub.identifier}
            </div>
            <p>{pub.desc}</p>
            <div className="pub-links">
              {pub.explainer ? (
                <Link className="pub-url" href={pub.explainer}>
                  Illustrated version
                </Link>
              ) : null}
              <a
                className="pub-url"
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {pub.urlLabel}
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
