import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Plane } from "lucide-react";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF, ROUTES } from "../site-data";
import MobileMenu from "../mobile-menu";

export const metadata: Metadata = {
  title: { absolute: "John Wayne Airport Limousine Service Areas" },
  description: "Browse direct John Wayne Airport limousine and private car service routes across Orange County and Los Angeles County.",
  alternates: { canonical: "/service-areas" }
};

const orange = ROUTES.filter(r=>r.county==="Orange County");
const la = ROUTES.filter(r=>r.county==="Los Angeles County");

function Brand(){return <Link href="/" className="brand premiumBrand"><span className="jwMark">JW<Plane size={15}/></span><strong>JOHN WAYNE<small><svg role="img" aria-label="Airport Limousine" viewBox="0 0 200 16" preserveAspectRatio="none"><text x="0" y="12" textLength="200" lengthAdjust="spacingAndGlyphs">AIRPORT LIMOUSINE</text></svg></small></strong></Link>}

export default function ServiceAreas(){
  return <>
    <header className="topbar"><div className="shell nav"><Brand/><nav><Link href="/">Airport Service</Link><Link href="/private-aviation">Private Aviation</Link><Link href="/fleet">Fleet</Link><Link href="/service-areas">All Cities</Link><Link href="/#why">Why Us</Link></nav><div className="headerActions"><MobileMenu/><a className="phone" href={PHONE_HREF}><Phone size={18}/>{PHONE_DISPLAY}</a></div></div></header>
    <main>
      <section className="routeHero"><div className="shell"><p className="kicker">SNA SERVICE AREA DIRECTORY</p><h1>John Wayne Airport limousine service areas</h1><p className="lead">Find private John Wayne Airport transportation for your home, hotel, office or meeting. Choose a destination below for route planning, then request a quote with your flight details, passenger count and luggage. Avalon trips require a separate ferry crossing from a mainland terminal.</p><p>Need help with the airport meeting point? Read our <Link href="/sna-airport-pickup">John Wayne Airport pickup guide</Link>. For flights connecting between airports, see <Link href="/airport-transfers/sna-to-lax">SNA to LAX transfers</Link> and <Link href="/airport-transfers/sna-to-long-beach-airport">SNA to Long Beach Airport transfers</Link>.</p><p><a className="btn primary" href={BOOKING_URL} target="_blank" rel="noreferrer">Request an Airport Transfer Quote</a> <a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a></p></div></section>
      <section className="directory shell">
        <div className="directoryGroup"><p className="eyebrow">Orange County</p><h2>Cities we serve in Orange County</h2><div className="cityGrid">{orange.map(r=><Link key={r.slug} href={`/routes/${r.slug}`}>{r.city}<ArrowRight size={14}/></Link>)}</div></div>
        <div className="directoryGroup"><p className="eyebrow">Los Angeles County</p><h2>Cities we serve in Los Angeles County</h2><div className="cityGrid">{la.map(r=><Link key={r.slug} href={`/routes/${r.slug}`}>{r.city}<ArrowRight size={14}/></Link>)}</div></div>
      </section>
    </main>
    <footer><div className="shell credits">John Wayne Airport Limousine · SNA private airport transportation · <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> · <Link href="/contact">Contact</Link></div></footer>
  </>;
}
