"use client";

import { useId, useState } from "react";
import styles from "./cinema.module.css";

// The same $100, ten-year illustration used in Finance Foundations.
// Every position is an annual balance on one fixed scale.
const years = 10;
const principal = 100;
const rate = .05;
const value = (year: number) => principal * (1 + rate) ** year;
const balance = (year: number) => "$" + value(year).toFixed(2);
const position = (year: number) => (value(year) - principal) / (value(years) - principal);
const points = Array.from({ length: years + 1 }, (_, i) => [i * 100 / years, 100 - position(i) * 100]);
const curve = points.map(([x, y]) => x + "," + y).join(" ");

export default function InvestmentHorizon() {
  const [year, setYear] = useState(5);
  const id = useId();
  const [x, y] = points[year];
  const period = year === 1 ? "1 year" : year + " years";
  return (
    <div className={styles.example}>
      <div className={styles.readout}>
        <label htmlFor={id}>Investment horizon <span>{period}</span></label>
        <span aria-hidden="true">$100 <span>→</span> <strong>{balance(year)}</strong></span>
      </div>
      <div className={styles.plot}>
        <svg className={styles.curve} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={curve} strokeDasharray="3 5" stroke="#fff9" />
          <polyline points={curve} stroke="currentColor" clipPath={`inset(0 ${100 - x}% 0 0)`} />
          <line x1={x} x2={x} y1={y} y2={100} stroke="currentColor" strokeOpacity=".7" />
        </svg>
        <div className={styles.scale} aria-hidden="true">
          {points.map((_, i) => <i key={i} />)}
        </div>
        <div key={year} className={styles.glint} style={{ left: x + "%", top: y + "%" }} aria-hidden="true">
          <svg viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="m7 6-4 4 4 4m26-8 4 4-4 4" />
            <circle cx="20" cy="10" r="6" fill="currentColor" />
          </svg>
        </div>
        <input type="range" id={id} min={0} max={years} step={1} value={year}
          aria-label="Investment horizon"
          aria-valuetext={period + ". " + balance(year) + " from $100 at 5% annual growth in this example."}
          onChange={event => setYear(event.currentTarget.valueAsNumber)} />
      </div>
      <div className={styles.axis} aria-hidden="true">
        <span>Now</span><span>Example at 5% a year</span><span>{years} years</span>
      </div>
    </div>
  );
}
