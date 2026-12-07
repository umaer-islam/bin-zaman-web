import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { BlurText } from "../motion-brew/BlurText";
import { HighlightText } from "../motion-brew/HighlightText";
import { ATTRIBUTION_META, SITE_ROUTE_HUB } from "../../data/pages-data";
import { SITE_INFO } from "../../data/site-data";
import { AnimatedHairline } from "../motion/ScrollSettle";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  summary: string;
  highlights?: string[];
  breadcrumbs: readonly { label: string; to?: string }[];
  showAttribution?: boolean;
}

export function PageHeader({
  eyebrow,
  title,
  summary,
  highlights = [],
  breadcrumbs,
  showAttribution = true,
}: PageHeaderProps) {
  return (
    <section className="page-hero ground-surface">
      <div className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="breadcrumbs__item">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <Link to={crumb.to}>{crumb.label}</Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="hero__kicker">
          <span className="dot" aria-hidden="true" />
          {eyebrow}
        </p>

        <BlurText
          as="h1"
          text={title}
          by="word"
          blur={6}
          duration={0.5}
          stagger={0.04}
          trigger="mount"
          className="page-hero__title"
        />

        <div className="aeo-summary" aria-label="Direct Summary">
          <HighlightText
            text={summary}
            highlights={highlights}
            color="rgba(35, 60, 85, 0.12)"
            duration={0.6}
            className="aeo-summary__text"
          />
        </div>

        {showAttribution && (
          <div className="page-meta-bar">
            <span>By {ATTRIBUTION_META.author}</span>
            <span aria-hidden="true">·</span>
            <span>
              Published{" "}
              <time dateTime={ATTRIBUTION_META.datePublished}>
                {ATTRIBUTION_META.datePublished}
              </time>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Updated{" "}
              <time dateTime={ATTRIBUTION_META.dateModified}>
                {ATTRIBUTION_META.dateModified}
              </time>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export function GoogleMapEmbed({
  title = "Shuchona Model Town, Mohammadpur, Dhaka-1207 Map",
}: {
  title?: string;
}) {
  return (
    <div className="map-card">
      <div className="map-card__bar">
        <span className="map-card__title">
          <MapPin size={15} aria-hidden="true" />
          {SITE_INFO.officeAddress}
        </span>
        <a
          href={SITE_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          Open Shuchona Model Town on map
        </a>
      </div>
      <div className="map-card__frame">
        <iframe
          title={title}
          src={SITE_INFO.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export function RelatedRoutes({
  currentPath,
  heading = "Continue exploring Bin Zaman Group",
}: {
  currentPath: string;
  heading?: string;
}) {
  return (
    <section className="section ground-surface">
      <div className="wrap">
        <AnimatedHairline />
        <div className="related-hub">
          <div className="related-hub__head">
            <h2>{heading}</h2>
            <p className="muted">
              Verified resources for residential land share buyers in Dhaka.
            </p>
          </div>
          <div className="related-hub__grid">
            {SITE_ROUTE_HUB.map((col) => (
              <div key={col.group} className="related-hub__col">
                <h3>{col.group}</h3>
                <ul>
                  {col.links
                    .filter((item) => item.to !== currentPath)
                    .map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="related-hub__link">
                          <span>{item.label}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
