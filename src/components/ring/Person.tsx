/** A stock photo portrait. Decorative only: it never represents staff. */
export function Person({ tone = "a" }: { tone?: "a" | "b" | "c" }) {
  return (
    <svg
      className={`person person-${tone}`}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <rect width="80" height="80" />
      <image
        href={`/images/people/${tone}.webp`}
        width="80"
        height="80"
        preserveAspectRatio="xMidYMid slice"
      />
    </svg>
  );
}
