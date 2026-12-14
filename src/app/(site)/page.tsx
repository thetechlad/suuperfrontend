import Link from "next/link";
import { DEMO, getPage, plans, shared } from "@/content/site";
import { pageMetadata } from "@/lib/page";
import { JsonLd, pageSchemas } from "@/lib/schema";
import { Conversation, Tour } from "./Experience";
import "./landing.css";

export const metadata = pageMetadata("home", "/");

export default function HomePage() {
  const faq = getPage("home")?.find(s => s.type === "faq");
  const starter = plans[0];

  return (
    <div className="su-landing" id="top">
      <JsonLd data={pageSchemas("home", "/")} />
      <section className="su-hero">
        <div className="su-wrap su-grid">
          <div className="su-intro">
            <p className="su-tag">AI customer assistant</p>
            <h1>Answer once.<br /><em>Help every<br />customer.</em></h1>
            <p className="su-body">Give Suuper your FAQs, prices and policies. It answers questions on WhatsApp, Telegram and your website, then passes requests to your team.</p>
            <div className="su-actions">
              <Link className="su-primary" href={DEMO}>Book a demo</Link>
              <a href="#how">See how it works</a>
            </div>
            <p className="su-meta">From ${starter.n} USD/month · <Link href="/pricing">Compare plans</Link></p>
          </div>
          <Conversation />
        </div>
      </section>
      <div className="su-assurances">
        <div className="su-wrap">
          {[
            ["/knowledge", "You choose the sources"],
            ["/chat", "Test answers before launch"],
            ["/inbox", "Your team can step in"],
          ].map(([href, label]) => <Link key={href} href={href}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><path d="m7 12 3.5 3.5L17 9"/>
            </svg>{label}
          </Link>)}
        </div>
      </div>
      <Tour />
      <section id="setup" className="su-price">
        <div className="su-wrap su-grid">
          <div>
            <p className="su-tag">Assisted setup</p>
            <h2>Start with one <em>question.</em></h2>
            <p className="su-body">Bring a question your customers ask every day. We’ll show you how Suuper answers it and when your team takes over.</p>
            <Link className="su-primary" href={DEMO}>Book a demo</Link>
          </div>
          <div className="su-plan">
            <p>{starter.name} plan</p>
            <p><strong>${starter.n}</strong> USD / month</p>
            <p>{starter.seats} team seats · {starter.bots} assistants · {starter.replies.toLocaleString("en-US")} replies per month</p>
            <p className="su-meta">Includes {starter.credits.toLocaleString("en-US")} monthly AI credits. {shared.qualifier}</p>
            <Link href="/pricing">Compare plans and limits</Link>
          </div>
        </div>
      </section>
      <section className="su-wrap su-faq">
        <div><h2>Common <em>questions</em></h2><Link href="/security">Security</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/contact">Contact us</Link></div>
        <div>{faq?.items.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}</div>
      </section>
    </div>
  );
}
