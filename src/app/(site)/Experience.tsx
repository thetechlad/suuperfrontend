"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const examples = [
  {
    channel: "WhatsApp", business: "Bloom Studio", person: "Maya",
    question: "Can you deliver flowers on Sunday?",
    answer: "Yes! We deliver on Sundays from 9 am to 2 pm. What would you like to send?",
    reply: "A bouquet of pink tulips, please.",
    status: "Order request", note: "Pending team confirmation",
    icon: <><path d="M4 17a9.5 9.5 0 1 1 3.5 3L3 21z"/><path d="M8 7q-2 2 2 6t6 2l-2-2-1.6.7-2.7-2.8.6-1.5Z"/></>,
  },
  {
    channel: "Website", business: "Studio Pilates", person: "Alex",
    question: "How much is a first class?",
    answer: "Your first class is £12. We have beginner sessions on Tuesdays and Fridays.",
    reply: "Can I join the Friday session?",
    status: "Class request", note: "Awaiting instructor review",
    icon: <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h1m2 0h1"/></>,
  },
  {
    channel: "Telegram", business: "Oak & Co.", person: "Sam",
    question: "Do you make custom desks?",
    answer: "Yes, we make oak desks to measure. What size do you have in mind?",
    reply: "I need 180 cm. Can I talk to someone?",
    status: "Handed to the team", note: "Conversation ready in the inbox",
    icon: <path d="m2 11 19-8-4 18-7-6 7-8-9 7z"/>,
  },
];

export function Conversation() {
  const [selected, select] = useState(0);
  const x = examples[selected];
  return (
    <div className="su-stage">
      <svg className="su-wave" viewBox="0 0 820 700" fill="none" aria-hidden="true">
        <defs><linearGradient id="su-tide" x1="0" x2="1" y1="0" y2=".6">
          <stop stopColor="#00c2a8" stopOpacity="0"/><stop offset=".32" stopColor="#00c2a8"/>
          <stop offset=".65" stopColor="#b6ffe7"/><stop offset="1" stopColor="#00c2a8" stopOpacity=".28"/>
        </linearGradient></defs>
        {Array.from({ length: 68 }, (_, i) =>
          <path key={i} stroke="url(#su-tide)" strokeWidth="1.3"
            d={`M-60 ${420+i*4} C${250+i*2} ${370-i*8} ${120+i*3} ${910-i*5} 450 ${510-i*3} S${655-i*2} ${-40+i*6} 920 ${80+i*4}`}/>)}
      </svg>
      <div className="su-switch" role="group" aria-label="Choose a sample conversation">
        {examples.map((item, i) => <button key={item.channel} type="button" aria-pressed={selected === i} onClick={() => select(i)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">{item.icon}</svg>
          {item.channel}
        </button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="su-chat">
        <div key={x.channel}>
          <div className="su-chathead">
            <span className="su-avatar" aria-hidden="true">{x.person[0]}</span>
            <div><b>{x.person}</b><small>{x.business} · {x.channel}</small></div>
            <small>Sample chat</small>
          </div>
          <div className="su-thread">
            <p>{x.question}</p>
            <div className="su-author"><Image alt="" width={18} height={18} src="/logos/suuper.png"/>Suuper AI</div>
            <p>{x.answer}</p>
            <p>{x.reply}</p>
          </div>
          <div className="su-outcome">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="3"/><path d="M9 2v5m6-5v5M8 13l3 3 5-6"/></svg>
            <div><b>{x.status}</b><small>{x.note}</small></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const steps = [
  ["Choose your sources", "Add your FAQs, documents or product catalogue. Decide which information each assistant can use.", "knowledge", "Create a knowledge base from files, FAQs or a store catalogue"],
  ["Try a customer question", "Ask about weekend delivery or a return policy. Review the reply and fill in missing details before going live.", "home", "Website chat answering a question about weekend delivery"],
  ["Organise the follow-up", "Pick an app for leads, tickets or appointments. Your team reviews each request before confirming it.", "apps", "App library showing customer support and sales apps"],
];

export function Tour() {
  const [active, setActive] = useState(0);
  const [, , id, alt] = steps[active];
  return (
    <section className="su-tour su-wrap" id="how">
      <p className="su-tag">How it works</p>
      <h2>From the first message <em>to follow-up.</em></h2>
      <div className="su-tourgrid" id="product">
        <div role="group" aria-label="Explore the product">
          {steps.map(([title, body], i) => <button type="button" key={title} aria-pressed={i === active} onClick={() => setActive(i)}>
            {title}{active === i && <span>{body}</span>}
          </button>)}
          <Link href={id === "home" ? "/chat" : "/" + id}>{["Explore knowledge sources", "Explore the assistant", "Explore business apps"][active]}</Link>
        </div>
        <figure aria-live="polite">
          <Image unoptimized src={`/loops/loop-${id}.jpg`} width={1280} height={720} alt={alt} />
          <figcaption>Demo workspace · Sample data</figcaption>
        </figure>
      </div>
    </section>
  );
}
