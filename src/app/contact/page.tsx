import type { Metadata } from "next";
import { ContactAside } from "@/components/modules/Contact/ContactAside/ContactAside";
import { ContactForm } from "@/components/modules/Contact/ContactForm/ContactForm";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";

export const metadata: Metadata = {
  title: "Contact · Morrow Coffee Roasters",
  description: "Questions about an order, a subscription or wholesale? Write to the Morrow team. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <section className="pg ct" aria-labelledby="ct-h">
      <div className="wrap">
        <div className="ct-head mo-seq">
          <Eyebrow>Contact</Eyebrow>
          <RiseTitle id="ct-h" className="ct-h1" text="Talk to a" accent="real person." />
          <p className="lead">Orders, subscriptions, brewing help or wholesale: the people who roast your coffee read every message.</p>
        </div>
        <div className="ct-grid mo-rise-kids">
          <ContactForm />
          <ContactAside />
        </div>
      </div>
    </section>
  );
}
