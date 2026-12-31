export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-7xl flex-col justify-between gap-16 px-6 py-10 sm:px-14">
      <header className="text-xl font-semibold tracking-tight text-brand">
        Godami Properties
      </header>
      <section className="max-w-3xl">
        <h1 className="text-5xl font-semibold tracking-tight sm:text-8xl">
          Find your place <br />
          in Abuja.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed">
          Explore land for sale and homes or commercial spaces to buy or rent.
        </p>
        <a
          className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-brand px-6 font-medium text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition-colors"
          href="https://www.instagram.com/godami_properties/"
        >
          View properties on Instagram ↗
        </a>
      </section>
      <footer className="border-t border-slate-200 pt-6 text-sm">
        No 5, Novare Mall, Wuse Zone 5, Abuja
      </footer>
    </main>
  );
}
