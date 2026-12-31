"use client";
import Link from "next/link";
import { Suspense, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  Menu,
  X,
  MapPin,
  House,
  Coins,
  Search,
  ArrowUpRight,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { projects, plots, money, instagram, whatsapp } from "@/data/projects";

export default function Website({ route }: { route: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const links = ["Buy", "Rent", "Projects", "About"].map((name) => (
    <Link
      key={name}
      aria-current={
        route.split("/")[0] === name.toLowerCase() ? "page" : undefined
      }
      href={"/" + name.toLowerCase()}
    >
      {name}
    </Link>
  ));
  const schedule = (
    <Link className="btn" href="/inspection">
      Schedule inspection
    </Link>
  );
  return (
    <>
      <header className="wrap">
        <Link href="/" className="logo" aria-label="Godami Properties home" />
        <nav>{links}</nav>
        {schedule}
        <button
          className="burger"
          aria-label="Menu"
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog ref={menu} aria-label="Navigation">
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        <nav onClick={() => menu.current?.close()}>
          {links}
          {schedule}
        </nav>
      </dialog>
      <main>
        <Suspense fallback={<p className="wrap">Loading…</p>}>
          <Content route={route} />
        </Suspense>
      </main>
      <footer>
        <div className="wrap">
          <div>
            <h3>Godami Properties</h3>
            <p>No 5, Novare Mall, Wuse Zone 5, Abuja</p>
          </div>
          <Link href="/land">Land for sale</Link>
          <a href="tel:+2348148991334">0814 899 1334</a>
          <a href={instagram}>
            Instagram <ArrowUpRight />
          </a>
        </div>
      </footer>
    </>
  );
}

function Content({ route }: { route: string }) {
  const q = useSearchParams();
  const project = projects.findIndex((p) => route === "projects/" + p.slug);
  if (project >= 0) return <Detail index={project} />;
  if (route === "inspection") return <Inspection />;
  if (route === "about")
    return (
      <article className="wrap split">
        <div>
          <h1>About Godami Properties</h1>
          <p>
            From our office in Wuse Zone 5, we help people buy and rent homes
            and commercial spaces in Abuja. We also help buyers compare land
            options and arrange site visits.
          </p>
          <p>
            Tell us your preferred district, budget and property type so we can
            narrow down the options together.
          </p>
          <a
            className="btn"
            href={whatsapp("I’d like help finding a property in Abuja.")}
          >
            Contact us on WhatsApp
          </a>
        </div>
        <div className="landscape" />
      </article>
    );
  const rent = route === "rent",
    listing = ["land", "buy", "rent"].includes(route);
  const area = q.get("area") || "",
    type = route === "land" ? "Land" : q.get("type") || "",
    budget = Number(q.get("budget")) || 0;
  const list = projects.filter(
    (p) =>
      !listing ||
      (!rent &&
        (!area || p.area === area) &&
        (!type || type === "Land") &&
        (!budget || (p === projects[0] && budget >= 6))),
  );
  return (
    <>
      {!route && (
        <section className="hero">
          <div className="wrap">
            <h1>
              Find your place
              <br />
              in Abuja.
            </h1>
            <p>
              Explore land for sale and homes or commercial spaces to buy or
              rent.
            </p>
          </div>
        </section>
      )}
      {route !== "projects" && (
        <SearchForm
          key={route + q.toString()}
          rent={rent}
          area={area}
          type={type}
          budget={budget}
        />
      )}
      <article className="wrap">
        <div className="row">
          <h2>
            {listing
              ? (rent ? "Rent" : type === "Land" ? "Land for sale" : "Buy") +
                " in Abuja"
              : route
                ? "Projects"
                : "Featured projects"}
          </h2>
          {listing ? (
            <Link href={"/" + route}>Clear filters</Link>
          ) : (
            !route && (
              <Link href="/projects">
                View all <ArrowRight />
              </Link>
            )
          )}
        </div>
        {listing && (
          <p role="status">
            {list.length} {list.length === 1 ? "result" : "results"}
          </p>
        )}
        {list.length ? (
          <>
            <div className="cards">
              {list.map((p) => (
                <Link key={p.slug} href={"/projects/" + p.slug}>
                  <div className={"art pic" + projects.indexOf(p)} />
                  <h3>
                    {p.name}
                    <ArrowUpRight />
                  </h3>
                  <small>
                    <MapPin />
                    {p.area}
                    {p.area !== "Abuja" && ", Abuja"}
                  </small>
                  {listing && (
                    <strong>
                      {p === projects[0] ? "From ₦6,000,000" : "Ask for price"}
                    </strong>
                  )}
                </Link>
              ))}
            </div>
            <p className="note">
              Images are illustrative. Confirm advertised prices and
              availability with Godami.
            </p>
          </>
        ) : (
          <>
            <p>
              No matching listings yet. Tell our team what you’re looking for.
            </p>
            <a
              className="btn"
              href={whatsapp(
                "I want to " +
                  route +
                  " " +
                  type +
                  " in " +
                  (area || "Abuja") +
                  (budget ? " up to " + money(budget) : ""),
              )}
            >
              Enquire on WhatsApp
            </a>
          </>
        )}
      </article>
    </>
  );
}
function SearchForm({
  rent,
  area,
  type,
  budget,
}: {
  rent: boolean;
  area: string;
  type: string;
  budget: number;
}) {
  const [mode, setMode] = useState(rent ? "Rent" : "Buy");
  return (
    <form className="search wrap" action={"/" + mode.toLowerCase()}>
      <div className="switch">
        {["Buy", "Rent"].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={m === mode}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      {[
        ["area", "Location", MapPin, area, ["Apo Wasa", "Airport Road"]],
        [
          "type",
          "Property type",
          House,
          type,
          ["Land", "Residential", "Commercial"],
        ],
        ["budget", "Budget", Coins, budget || "", [6, 10, 14, 20, 60]],
      ].map(([name, title, Icon, value, options]) => {
        const SymbolIcon = Icon as typeof House;
        return (
          <label key={String(name)}>
            <SymbolIcon />
            <select
              name={String(name)}
              aria-label={String(title)}
              defaultValue={String(value)}
            >
              <option value="">{String(title)}</option>
              {(options as (string | number)[]).map((o) => (
                <option key={o} value={o}>
                  {typeof o === "number" ? "Up to ₦" + o + "m" : o}
                </option>
              ))}
            </select>
            <ChevronDown />
          </label>
        );
      })}
      <button className="btn">
        <Search />
        Search
      </button>
    </form>
  );
}
function Detail({ index }: { index: number }) {
  const p = projects[index],
    q = useSearchParams();
  const plot = plots.find(([s]) => s === Number(q.get("size"))) || plots[0];
  return (
    <article className="wrap">
      <Link href="/projects">← All projects</Link>
      <div className="split">
        <div>
          <div className={"art pic" + index} />
          <p className="note">
            Illustration ·{" "}
            <a href={instagram + p.post + "/"}>View original post ↗</a>
          </p>
        </div>
        <div>
          <h1>{p.name}</h1>
          <small>
            <MapPin />
            {p.area}
          </small>
          <p>{p.description}</p>
          {index === 0 && (
            <>
              <b>Select plot size</b>
              <div className="choices">
                {plots.map(([s]) => (
                  <button
                    key={s}
                    aria-pressed={plot[0] === s}
                    onClick={() => history.replaceState(null, "", "?size=" + s)}
                  >
                    {s} m²
                  </button>
                ))}
              </div>
              Advertised price<h2 aria-live="polite">{money(plot[1])}</h2>
            </>
          )}
          <div className="actions">
            <Link
              className="btn"
              href={
                "/inspection?project=" +
                p.slug +
                (index ? "" : "&size=" + plot[0])
              }
            >
              Schedule inspection
            </Link>
            <a
              href={whatsapp(
                "please confirm availability for " +
                  p.name +
                  (index ? "" : " " + plot[0] + " m²"),
              )}
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
function Inspection() {
  const q = useSearchParams();
  const [slug, setSlug] = useState(q.get("project") || "");
  return (
    <article className="wrap split">
      <div>
        <h1>Schedule inspection</h1>
        <p>
          Choose a preferred time in Abuja (WAT). Send your details on WhatsApp
          and wait for Godami to confirm the appointment.
        </p>
      </div>
      <form
        className="booking"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const time = data.get("time");
          if (!(Date.parse(time + ":00+01:00") > Date.now())) {
            const input = e.currentTarget.querySelector("input")!;
            input.setCustomValidity("Choose a future time in Abuja.");
            input.reportValidity();
            return;
          }
          location.assign(
            whatsapp(
              "I’d like a " +
                data.get("mode") +
                " inspection of " +
                projects.find((p) => p.slug === slug)?.name +
                (data.has("size") ? " (" + data.get("size") + " m²)" : "") +
                " on " +
                String(time).replace("T", " at ") +
                " WAT. Please confirm.",
            ),
          );
        }}
      >
        <label>
          Project
          <select
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          >
            <option value="">Choose project</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        {slug === projects[0].slug && (
          <label>
            Plot size
            <select name="size" defaultValue={q.get("size") || 150}>
              {plots.map(([s]) => (
                <option key={s} value={s}>
                  {s} m²
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          Visit type
          <select name="mode">
            <option>site</option>
            <option>video</option>
          </select>
        </label>
        <label>
          Preferred date and time
          <input
            type="datetime-local"
            name="time"
            required
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <button className="btn">
          Continue on WhatsApp <ArrowUpRight />
        </button>
      </form>
    </article>
  );
}
