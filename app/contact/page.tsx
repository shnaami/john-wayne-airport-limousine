import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone, Plane } from "lucide-react";
import MobileMenu from "../mobile-menu";
import { BOOKING_URL, EMAIL, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "../site-data";

export const metadata: Metadata = {
  title: { absolute: "Contact & Reservations | John Wayne Airport Limousine" },
  description: "Contact John Wayne Airport Limousine for prearranged SNA airport car service, availability and reservation assistance. Call, email or book online.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function Contact() {
  return <>
    <header className="topbar">
      <div className="shell nav">
        <Link href="/" className="brand premiumBrand">
          <span className="jwMark">JW<Plane size={15}/></span>
          <strong>JOHN WAYNE<small><svg role="img" aria-label="Airport Limousine" viewBox="0 0 200 16" preserveAspectRatio="none"><text x="0" y="12" textLength="200" lengthAdjust="spacingAndGlyphs">AIRPORT LIMOUSINE</text></svg></small></strong>
        </Link>
        <nav>
          <Link href="/#service">Airport Service</Link>
          <Link href="/private-aviation">Private Aviation</Link>
          <Link href="/fleet">Fleet</Link>
          <Link href="/service-areas">All Cities</Link>
        </nav>
        <div className="headerActions"><MobileMenu/><a className="phone" href={PHONE_HREF}><Phone size={18}/>{PHONE_DISPLAY}</a></div>
      </div>
    </header>
    <main>
      <section className="fleetHero">
        <div className="shell">
          <p className="eyebrow light">John Wayne Airport transportation</p>
          <h1>Contact &amp; reservations</h1>
          <p>For a private SNA airport transfer or help planning your ride, call, email or request a reservation online.</p>
          <div className="actions">
            <a className="btn primary" href={BOOKING_URL} target="_blank" rel="noreferrer">Book online <ArrowUpRight size={18}/></a>
            <a className="btn glass" href={PHONE_HREF}><Phone size={18}/>Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
      <section className="shell routeBody">
        <article>
          <h2>Request a quote</h2>
          <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your travel date, pickup time, pickup and drop-off locations, passenger count and luggage details.</p>
          <p>For airport arrivals, include your flight number and terminal if available. For private aviation, include the FBO or facility name.</p>
          <p>Explore our <Link href="/sna-airport-pickup">SNA pickup guide</Link> or <Link href="/service-areas">service areas</Link> for more information.</p>
        </article>
        <aside>
          <h2>Reservation assistance</h2>
          <p><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></p>
          <p>Monday–Sunday, 6:00 AM–10:00 PM</p>
          <p><a href={`mailto:${EMAIL}`}>Email reservations</a></p>
        </aside>
      </section>
    </main>
    <footer><div className="shell credits"><Link href="/">John Wayne Airport Limousine</Link> · South Coast Limousines &amp; Transportations, Inc.</div></footer>
  </>;
}
