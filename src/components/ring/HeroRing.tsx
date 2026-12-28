"use client";
import { useEffect, useState } from "react";
import { Ring3D } from "@/animations";
import { getHome, type Locale } from "@/content";
import type { RibbonId } from "@/lib/ring";
import { Icon, type IconName } from "./Icon";
import { Wave } from "./ProductArt";

const icons: IconName[] = ["person", "mail", "phone", "calendar"];

/** The 3D ring and four jobs. It shows each job once, then waits for a choice. */
export function HeroRing({ locale }: { locale: Locale }) {
  const { moments, heroLabel, heroNote } = getHome(locale);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= moments.length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => {
        setIndex((value) => (value + 1) % moments.length);
        setStep((value) => value + 1);
      },
      step === 0 ? 5200 : 4200,
    );
    return () => clearTimeout(timer);
  }, [step, moments.length]);
  const moment = moments[index];
  return (
    <div className="hero-ring">
      <div className="hero-ring-stage">
        <Ring3D active={moment.id as RibbonId} />
        <div className={`moment tone-${moment.id}`} key={moment.id}>
          <span className="moment-icon">
            <Icon name={icons[index]} />
          </span>
          <strong>{moment.title}</strong>
          <span>{moment.line}</span>
          {index !== 1 ? (
            <span className="moment-extra" aria-hidden="true">
              <Wave count={11} />
            </span>
          ) : (
            <span className="moment-extra moment-dots" aria-hidden="true">
              {[1, 1, 0, 1, 1, 1, 0, 1].map((ok, dot) => (
                <i key={dot} className={ok ? "" : "is-bad"} />
              ))}
            </span>
          )}
        </div>
      </div>
      <div className="hero-jobs" role="group" aria-label={heroLabel}>
        {moments.map((item, position) => (
          <button
            key={item.id}
            type="button"
            className={`tone-${item.id}`}
            aria-pressed={position === index}
            onClick={() => {
              setIndex(position);
              setStep(moments.length);
            }}
          >
            <i aria-hidden="true" />
            {item.tab}
          </button>
        ))}
      </div>
      <p className="hero-note">{heroNote}</p>
    </div>
  );
}
