"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container section error-page">
      <h1>Something went wrong / Une erreur est survenue</h1>
      <button className="button" onClick={reset}>
        Try again / Réessayer
      </button>
    </section>
  );
}
