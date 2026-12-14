// ============================================================
// CARVIBES — reusable feature-announcement system
//
// One hook + two helpers drive every launch modal on the site:
// each announcement has a stable id, a version (bump to re-show),
// and a quiet period after dismissal. Local state only.
// ============================================================

import { useEffect, useState } from "react";

export interface AnnouncementConfig {
  /** Stable id, e.g. "analyze-launch". */
  id: string;
  /** Bump to show again to users who dismissed a previous version. */
  version: number;
  /** Days to stay quiet after dismissal. */
  quietDays: number;
}

const keyOf = (a: AnnouncementConfig) => `carvibes.announce.${a.id}.v${a.version}`;

function readStamp(key: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

/** True when the announcement may be shown right now. */
export function shouldShowAnnouncement(
  config: AnnouncementConfig,
  now: number = Date.now()
): boolean {
  const dismissedAt = readStamp(keyOf(config));
  if (dismissedAt == null) return true;
  const quietMs = config.quietDays * 24 * 60 * 60 * 1000;
  return now - dismissedAt >= quietMs;
}

/** Persist a dismissal (close button or CTA click). */
export function dismissAnnouncement(
  config: AnnouncementConfig,
  now: number = Date.now()
): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(keyOf(config), String(now));
  } catch {
    // Private mode — the modal simply shows again next visit.
  }
}

/** For tests / debugging: forget a dismissal. */
export function resetAnnouncement(config: AnnouncementConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(keyOf(config));
  } catch {
    // Best-effort.
  }
}

// ------------------------------------------------------------
// Registered announcements — one line per campaign.
// ------------------------------------------------------------

export const ANALYZE_LAUNCH: AnnouncementConfig = {
  id: "analyze-launch",
  version: 1,
  quietDays: 60,
};

/** Veyvro partner campaign — a quiet period keeps the ad from feeling repetitive.
 * Incrementing the version re-surfaces the refreshed campaign to visitors who
 * had dismissed an earlier artwork, without clearing their browser storage.
 */
export const VEYVRO_PARTNER: AnnouncementConfig = {
  id: "veyvro-partner",
  version: 4,
  quietDays: 30,
};

/**
 * Homepage controller for the Analyse launch modal: opens once,
 * shortly after first paint, unless dismissed (quiet period) or the
 * visitor is already on /analyze. Returns [open, setOpen].
 */
export function useAnalyzeLaunch(
  pathname: string,
  anotherAnnouncementOpen = false,
): [boolean, (v: boolean) => void] {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/analyze" || anotherAnnouncementOpen) return;
    if (!shouldShowAnnouncement(ANALYZE_LAUNCH)) return;
    const id = window.setTimeout(() => setOpen(true), 1400);
    return () => window.clearTimeout(id);
  }, [pathname, anotherAnnouncementOpen]);

  return [open, setOpen];
}

/**
 * Homepage-only partner ad. It opens on the homepage's first React render
 * when eligible, so it is not held behind below-the-fold page sections. Its
 * lazy-loaded UI keeps the initial site bundle lean. One dismissal suppresses
 * it for 30 days.
 */
export function useVeyvroAd(pathname: string): [boolean, (v: boolean) => void] {
  const [open, setOpen] = useState(
    () => pathname === "/" && shouldShowAnnouncement(VEYVRO_PARTNER),
  );
  return [open, setOpen];
}
