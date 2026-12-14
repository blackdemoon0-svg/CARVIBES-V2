import { useCallback, useEffect, useRef, useState } from "react";
import { useOverlay } from "../../lib/useOverlay";
import type { Lang } from "../../lib/i18n";
import "./veyvro-ad.css";

interface Props {
  lang: Lang;
  onClose: () => void;
}

const COPY = {
  fr: {
    eyebrow: "PUBLICITÉ · PARTENAIRE IA AUTOMOBILE",
    title: "L’IA qui comprend vraiment votre voiture.",
    description:
      "Veyvro met l’intelligence artificielle au service de l’automobile : des réponses plus claires, des décisions plus éclairées et une nouvelle façon de vivre votre passion.",
    cta: "Découvrir Veyvro",
    close: "Fermer la publicité Veyvro",
    visualLabel: "Vue éclatée photoréaliste d’une automobile moderne dans une ambiance hivernale",
    note: "L’automobile, avec un coup d’avance.",
  },
  en: {
    eyebrow: "ADVERTISEMENT · AUTOMOTIVE AI PARTNER",
    title: "AI that truly understands your car.",
    description:
      "Veyvro puts artificial intelligence to work for automotive enthusiasts — with clearer answers, smarter decisions, and a whole new way to experience your passion.",
    cta: "Discover Veyvro",
    close: "Close the Veyvro advertisement",
    visualLabel: "Photorealistic exploded view of a modern car in a premium winter setting",
    note: "A smarter way to move forward.",
  },
};

export default function VeyvroAdModal({ lang, onClose }: Props) {
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const copy = lang === "fr" ? COPY.fr : COPY.en;

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 360);
  }, [closing, onClose]);

  useOverlay(close, true);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <div
      className={`veyvro-ad-backdrop${closing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="veyvro-ad-title"
      aria-describedby="veyvro-ad-description"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section className="veyvro-ad-card">
        <button
          type="button"
          className="veyvro-ad-close"
          aria-label={copy.close}
          onClick={close}
          autoFocus
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="veyvro-ad-copy">
          <div className="veyvro-ad-brand" aria-label="Veyvro">
            <span className="veyvro-ad-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 30 30">
                <path d="M5 8.5 12.3 22h5.2L25 8.5h-5.4l-4.7 8.9-4.6-8.9H5Z" />
                <path d="M21.4 20.7h4.2" />
              </svg>
            </span>
            <span>veyvro</span>
          </div>

          <p className="veyvro-ad-eyebrow"><span />{copy.eyebrow}</p>
          <h2 id="veyvro-ad-title">{copy.title}</h2>
          <p id="veyvro-ad-description" className="veyvro-ad-description">
            {copy.description}
          </p>
          <div className="veyvro-ad-offer" aria-label="AI OFFER – 100% FREE; OFFRE IA – 100 % GRATUITE; AI 优惠 – 100% 免费">
            <p className="veyvro-ad-offer-line veyvro-ad-offer-primary">
              <span>EN</span><strong>AI OFFER <i>–</i> 100% FREE</strong>
            </p>
            <p className="veyvro-ad-offer-line">
              <span>FR</span><strong>OFFRE IA <i>–</i> 100 % GRATUITE</strong>
            </p>
            <p className="veyvro-ad-offer-line veyvro-ad-offer-chinese" lang="zh">
              <span>中文</span><strong>AI 优惠 <i>–</i> 100% 免费</strong>
            </p>
          </div>
          <a
            className="veyvro-ad-cta"
            href="https://www.veyvro.dev"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            {copy.cta}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11M10 5l5 5-5 5" />
            </svg>
          </a>
          <p className="veyvro-ad-footnote">{copy.note}</p>
        </div>

        <div className="veyvro-ad-art" role="img" aria-label={copy.visualLabel}>
          <img
            className="veyvro-ad-photo"
            src="/images/veyvro-exploded-winter.jpg"
            alt=""
            width="1536"
            height="1024"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="veyvro-ad-winter-wash" aria-hidden="true" />
          <div className="veyvro-ad-snow" aria-hidden="true" />
          <div className="veyvro-ad-lights" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i /><i /><i />
          </div>
          <div className="veyvro-ad-art-topline">
            <span>VEYVRO&nbsp; / &nbsp;INTELLIGENCE</span>
            <span className="veyvro-ad-live"><i /> WINTER EDITION</span>
          </div>
          <div className="veyvro-ad-art-caption">{copy.note}</div>
        </div>
      </section>
    </div>
  );
}
