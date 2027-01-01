"use client";

import Image from "next/image";
import { useQuizDraft } from "@/lib/progress/quiz";
import { stories } from "./stories";
import { photographs } from "./photographs";
import styles from "./field.module.css";

export function Credit({ photo }: { photo: keyof typeof photographs }) {
  const asset = photographs[photo];
  return (
    <small className={styles.credit}>
      <a href={asset.original} target="_blank" rel="noreferrer">{asset.by}</a>
      {" · "}<a href={asset.terms} target="_blank" rel="noreferrer">{asset.license}</a>
      {" · "}{photo === "microsoft" ? "Cropped for display" : "Resized and cropped"}
    </small>
  );
}

export default function FieldCase({name}: {name: keyof typeof stories}) {
  const item = stories[name];
  const asset = photographs[item.photo];
  const { values, save } = useQuizDraft("field-v1");
  const selected = values.answer?.[0];
  const picked = selected !== undefined && item.answers[selected] !== undefined ? selected : null;
  const correct = picked === item.right;
  return (
    <section className={styles.field} id="field-case" aria-labelledby="field-title">
      <figure>
        <div className={styles.plate} style={{ position: "relative", overflow: "hidden" }}>
          <Image src={asset.src} alt={asset.description} fill sizes="(max-width: 680px) 95vw, 480px" unoptimized={item.photo !== "microsoft"} />
        </div>
        <figcaption>{asset.description}<Credit photo={item.photo} /></figcaption>
      </figure>
      <div className={styles.story}>
        <div className={styles.name}>{item.tag}</div>
        <h2 id="field-title">{item.title}</h2>
        <p>{item.body}</p>
        <div role="group" aria-label={item.title} className={styles.actions}>
          {item.answers.map((answer, i) => (
            <button type="button" key={answer} aria-pressed={picked === i} onClick={() => save("answer", [i])}>{answer}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {picked !== null && (
            <p className={styles.note}><strong>{correct ? "Yes. " : item.answers[item.right] + ". "}</strong>{item.explanation}</p>
          )}
        </div>
        <a className={styles.source} href={item.source} target="_blank" rel="noreferrer">{item.read} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
