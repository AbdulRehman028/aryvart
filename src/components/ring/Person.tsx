/** A simple, invented figure. Tones are decorative and never represent staff. */
export function Person({ tone = "a" }: { tone?: "a" | "b" | "c" }) {
  return (
    <svg
      className={`person person-${tone}`}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <path className="person-top" d="M8 82c1-19 13-29 32-29s31 10 32 29Z" />
      <path className="person-skin" d="M32 44h16v13a8 8 0 0 1-16 0Z" />
      <circle className="person-skin" cx="40" cy="33" r="15" />
      <path
        className="person-face"
        d="M34.500 33v1.500M45.500 33v1.500M35.500 40.500c2.500 2.600 6.500 2.600 9 0"
      />
      {tone === "b" ? (
        <path
          className="person-hair"
          d="M22 48c-3-9-3-32 18-32s21 23 18 32c-3 1-5 0-5-2V32c-8 1-14-1-17-6-1 5-5 7-9 8v12c0 2-2 3-5 2Z"
        />
      ) : (
        <path
          className="person-hair"
          d="M24 34c-3-12 4-19 16-19 11 0 19 6 16 19-2-1-3-3-3-6-9 1-16-1-20-4-2 4-5 7-9 10Z"
        />
      )}
    </svg>
  );
}
