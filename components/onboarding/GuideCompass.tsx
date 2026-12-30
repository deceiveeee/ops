"use client";

import { motion, useTransform } from "motion/react";
import { useBearing } from "@/components/layout/useBearing";
import { useId } from "react";
import type { FirstStepId, GuideGoal, GuideStart } from "@/lib/onboarding/types";
import styles from "./guide-compass.module.css";

type Choice = GuideGoal | GuideStart;

export const destinationNames: Record<FirstStepId, string> = {
  "finance-foundations": "Finance Foundations",
  "investment-foundations": "Investment Foundations",
  daily: "Daily puzzle",
};

// The dial is mounted 20 degrees left of vertical. All six answers correspond
// to real compass points on it. The three nameplates sit beyond the bezel.
const headings: Record<Choice | FirstStepId, number> = {
  learn: -65, company: 160, build: 70, unsure: -155,
  new: -110, some: 115,
  "finance-foundations": -35, "investment-foundations": 35, daily: 180,
};

const leaders = {
  "finance-foundations": "M283 81 224 14",
  "investment-foundations": "M741 81 800 14",
  daily: "M512 732V767",
};

function Hand() {
  const id = useId();
  return (
    <svg viewBox="-512 -512 1024 1024">
      <defs>
        <linearGradient id={id + "edge"} x2="0" y2="1">
          <stop stopColor="#ddd9ce" />
          <stop offset=".33" stopColor="#484846" />
          <stop offset=".72" stopColor="#f5f1e8" />
          <stop offset="1" stopColor="#716c62" />
        </linearGradient>
        <linearGradient id={id + "gold"} x2=".35" y2="1">
          <stop stopColor="#99473b" />
          <stop offset=".4" stopColor="#a6382c" />
          <stop offset="1" stopColor="#71201d" />
        </linearGradient>
        <linearGradient id={id + "shade"} x2="-.1" y2="1">
          <stop stopColor="#86342d" />
          <stop offset=".48" stopColor="#742019" />
          <stop offset="1" stopColor="#491b16" />
        </linearGradient>
      </defs>
      <path d="M0 -306 29 0 0 274 -29 0Z" fill="#a09b8d" stroke="#383631" strokeWidth="3" />
      <path d="M0 -306 29 0H0Z" fill={`url(#${id}gold)`} />
      <path d="M0 -306 -29 0H0Z" fill={`url(#${id}shade)`} />
      <path d="M0 274 -29 0H0Z" fill="#e4e2dc" />
      <path d="M0 -306 29 0 0 274 -29 0Z" fill="none" stroke={`url(#${id}edge)`} strokeWidth="3" />
      <path d="M0 -303V271" stroke="#d7cdb6" strokeWidth="1.4" />
    </svg>
  );
}

function Pivot() {
  const id = useId();
  return (
    <svg viewBox="-44 -44 88 88" className={styles.pivot}>
      <defs>
        <linearGradient id={id} x2=".65" y2="1">
          {["#645442", "#faf8ee", "#5a5047", "#fffbf3", "#615749", "#fffaf1", "#5d5851"].map((color, i) =>
            <stop key={i} offset={i / 6} stopColor={color} />
          )}
        </linearGradient>
        <radialGradient id={id + "cap"} cx=".35" cy=".2" r=".8">
          <stop stopColor="#fffefb" /><stop offset=".4" stopColor="#ddd8c9" />
          <stop offset=".82" stopColor="#706452" /><stop offset="1" stopColor="#eee7db" />
        </radialGradient>
      </defs>
      <circle r="31" fill={`url(#${id})`} stroke="#f7f3eb" strokeWidth="2" />
      <circle r="26" fill="#453f33" stroke="#eee9df" strokeWidth="2" />
      <circle r="21" fill={`url(#${id}cap)`} stroke="#aea497" strokeWidth="3" />
    </svg>
  );
}

export default function GuideCompass({ choice, destination }: {
  choice?: Choice; destination: FirstStepId | null;
}) {
  const bearing = destination ? headings[destination] : choice ? headings[choice] : 27;
  const angle = useBearing(bearing);
  const light = useTransform(angle, a => 1 + .15 * Math.cos((a - 25) * Math.PI / 90));
  const shine = useTransform(light, f => `brightness(${f})`);

  return (
    <div className="guide-dial" aria-hidden="true" data-heading={bearing} data-destination={destination}>
      <div className={styles.chart}>
        <div className={styles.case}>
          <div className={styles.shadow}>
            <motion.div className={styles.rotor} style={{ rotate: angle }}>
              <svg viewBox="-512 -512 1024 1024">
                <path d="M0 -304 31 0 0 274 -31 0Z" fill="#010f0e" />
              </svg>
            </motion.div>
          </div>
          <div className={styles.plane}>
            <motion.div className={styles.rotor} style={{ rotate: angle, filter: shine }}>
              <Hand />
            </motion.div>
            <Pivot />
          </div>
          {destination && (
            <div className={styles.destinations}>
              <svg viewBox="0 0 1024 768" className={styles.leaders} fill="none">
                <path d={leaders[destination]} />
              </svg>
              <span data-place={destination} data-lit="true" className={styles.name}>
                {destinationNames[destination]}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
