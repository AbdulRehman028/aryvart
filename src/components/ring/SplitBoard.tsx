"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getHome, type Locale } from "@/content";
import { encodePlan } from "@/lib/plan";
import { Icon } from "./Icon";
import { Person } from "./Person";

/** Visitors divide a workflow between AI and their own people. */
export function SplitBoard({ locale }: { locale: Locale }) {
  const { split } = getHome(locale);
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [given, setGiven] = useState(() =>
    split.workflows.map((item) => item.tasks.map((task) => Boolean(task.ai))),
  );
  const workflow = split.workflows[current];
  const choice = given[current];
  const forAi = choice.filter(Boolean).length;
  const move = (task: number) =>
    setGiven((all) =>
      all.map((list, index) =>
        index === current
          ? list.map((ai, position) => (position === task ? !ai : ai))
          : list,
      ),
    );
  const plan = encodePlan(
    workflow.id,
    choice.flatMap((ai, index) => (ai ? [index] : [])),
  );
  return (
    <div className="split">
      <div className="split-tabs" role="group" aria-label={split.pick}>
        {split.workflows.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="split-board">
        <div className="split-side split-ai">
          <span className="split-badge">
            <Icon name="spark" />
          </span>
          <h3>{split.ai}</h3>
        </div>
        <div className="split-side split-people">
          <span className="split-badge">
            <Person tone="a" />
            <Person tone="b" />
          </span>
          <h3>{split.people}</h3>
        </div>
        <ul>
          {workflow.tasks.map((task, index) => {
            const ai = choice[index];
            return (
              <motion.li
                key={`${workflow.id}-${index}`}
                layout={!reduced}
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                className={ai ? "is-ai" : "is-person"}
              >
                {task.always ? (
                  <span className="split-task is-fixed">
                    <span>
                      {task.label}
                      <small>{split.always}</small>
                    </span>
                    <Icon name="lock" />
                  </span>
                ) : (
                  <button
                    type="button"
                    className="split-task"
                    onClick={() => move(index)}
                  >
                    <span>
                      {task.label}
                      <span className="sr-only">
                        : {ai ? split.toPeople : split.toAi}
                      </span>
                    </span>
                    <Icon name="arrow" />
                  </button>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
      <div className="split-foot">
        <p aria-live="polite">
          <span className="split-meter" aria-hidden="true">
            <i style={{ flexGrow: forAi }} />
            <i style={{ flexGrow: choice.length - forAi }} />
          </span>
          {split.count(forAi, choice.length - forAi)}
        </p>
        <div>
          <span>{split.actionNote}</span>
          <Link
            className="button button-yellow"
            href={`/${locale}/contact?interest=solutions&plan=${plan}`}
          >
            {split.action}
          </Link>
        </div>
      </div>
    </div>
  );
}
