import Image from "next/image";
import { getHome, type Locale } from "@/content";
import type { ProductName } from "@/content/products";
import { Icon } from "./Icon";
import { Person } from "./Person";

const bars = [34, 62, 88, 50, 72, 100, 58, 82, 40, 66, 92, 48, 74, 36, 60, 30];
export function Wave({ count = bars.length }: { count?: number }) {
  return (
    <span className="wave">
      {bars.slice(0, count).map((height, index) => (
        <i
          key={index}
          style={{ height: `${height}%`, animationDelay: `${index * -0.19}s` }}
        />
      ))}
    </span>
  );
}

/** Decorative scenes. They illustrate the idea, not real people or results. */
export function ProductArt({
  name,
  locale,
}: {
  name: ProductName;
  locale: Locale;
}) {
  const { art } = getHome(locale);
  if (name === "Easy Interviewer")
    return (
      <div className="art art-interview" aria-hidden="true">
        <div className="interview-frame">
          <Image
            className="interview-person"
            src="/images/people/candidate.webp"
            alt=""
            width={712}
            height={720}
            sizes="280px"
          />
          <span className="interview-question">{art.question}</span>
          <span className="interview-bar">
            <Icon name="voice" />
            <Wave count={14} />
          </span>
        </div>
        <div className="interview-notes">
          <span>
            <Icon name="check" />
            {art.answer}
          </span>
          <i />
          <i />
          <i />
          <span>
            <Icon name="person" />
            {art.review}
          </span>
        </div>
      </div>
    );
  if (name === "Email Validation")
    return (
      <div className="art art-email" aria-hidden="true">
        {(
          [
            ["marie@example.com", "valid"],
            ["info@exmaple", "invalid"],
            ["sales@example.org", "risky"],
            ["luc@example.net", "valid"],
          ] as const
        ).map(([address, state]) => (
          <span className={`email-row is-${state}`} key={address}>
            <Icon name="mail" />
            <b>{address}</b>
            <em>{art[state]}</em>
          </span>
        ))}
        <span className="email-frame" />
      </div>
    );
  if (name === "AI Sales Calling")
    return (
      <div className="art art-sales" aria-hidden="true">
        <span className="sales-call">
          <span className="sales-ring">
            <Icon name="phone" />
          </span>
          <span>
            <b>{art.call}</b>
            <Wave count={12} />
          </span>
        </span>
        <span className="sales-line" />
        <span className="sales-result">
          <Icon name="check" />
          {art.interested}
        </span>
        <span className="sales-line" />
        <span className="sales-next">
          <Person tone="c" />
          {art.next}
        </span>
      </div>
    );
  if (name === "AI Receptionist")
    return (
      <div className="art art-reception" aria-hidden="true">
        <div className="week">
          {art.days.map((day, index) => (
            <div className="week-day" key={day}>
              <b>{day}</b>
              {[0, 1, 2, 3].map((slot) => (
                <i
                  key={slot}
                  className={
                    index === 3 && slot === 1
                      ? "is-new"
                      : (index * 3 + slot * 2) % 5 < 2
                        ? "is-busy"
                        : ""
                  }
                />
              ))}
            </div>
          ))}
        </div>
        <span className="week-tag">
          <Icon name="phone" />
          <span>
            <b>10:30</b>
            {art.booked}
          </span>
        </span>
      </div>
    );
  return (
    <span className="art-icon" aria-hidden="true">
      <Icon
        name={
          name === "CRM"
            ? "people"
            : name === "BestKaam"
              ? "briefcase"
              : "chart"
        }
      />
    </span>
  );
}
