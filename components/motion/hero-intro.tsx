"use client";

import { useEffect } from "react";

/**
 * The home hero's entrance (.hero-in in globals.css) plays once per visit. A visit is the browser tab's
 * session: sessionStorage survives reloads and in-site navigation, and is cleared when the tab closes.
 *
 * HERO_INTRO_SCRIPT runs inline at the top of <body>, before the hero paints: if the hero was already
 * seen, it sets data-hero-seen on <html>, which turns the animation off. HeroIntroSeen, rendered in the
 * hero, records the visit and, once the entrance has finished, sets the same attribute, so client-side
 * navigation back to the home page doesn't replay it either.
 */
const KEY = "qx-hero-seen";
const ENTRANCE_MS = 2000; // longest .hero-in delay + duration, with margin

export const HERO_INTRO_SCRIPT = `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.setAttribute("data-hero-seen","")}catch(e){}`;

export function HeroIntroSeen() {
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Storage blocked (private mode, settings): the entrance simply plays on every load.
    }
    const timer = window.setTimeout(() => document.documentElement.setAttribute("data-hero-seen", ""), ENTRANCE_MS);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
