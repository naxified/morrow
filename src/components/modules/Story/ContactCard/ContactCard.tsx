"use client";

import { useState, useTransition, type FormEvent } from "react";
import { sendMessage } from "@/app/story/_action";
import { Icon } from "@/components/shared/Icon";
import { CONTACT_TOPICS, contactSchema, type ContactInput } from "@/zod/contact.validation";

const EMPTY: ContactInput = { name: "", email: "", topic: "Order question", message: "" };

export function ContactCard() {
  const [form, setForm] = useState<ContactInput>(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = <K extends keyof ContactInput>(k: K, v: ContactInput[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setError("");
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    startTransition(async () => {
      const res = await sendMessage(parsed.data);
      if (res.success) setSent(true);
      else setError(res.message);
    });
  };

  return (
    <div className="contact-card" id="contact">
      <b className="text-lg">Send us a message</b>
      <p>
        hello@morrowcoffee.com · (503) 555-0142
        <br />
        Monday to Friday, 8 a.m. to 5 p.m. PT
      </p>
      {sent ? (
        <div className="sent-ok" role="status">
          <span>
            <Icon name="check" />
          </span>
          <div>
            <b>Thanks, {form.name.trim().split(" ")[0]}!</b>
            <p>We got your message and will reply to {form.email} within one business day.</p>
          </div>
        </div>
      ) : (
        <form className="form" onSubmit={send} noValidate>
          <label className="sr" htmlFor="c-name">
            Your name
          </label>
          <input id="c-name" placeholder="Your name" value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
          <label className="sr" htmlFor="c-email">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
            aria-invalid={error.includes("email")}
          />
          <label className="sr" htmlFor="c-topic">
            Topic
          </label>
          <select id="c-topic" className="sel" value={form.topic} onChange={(e) => set("topic", e.target.value as ContactInput["topic"])}>
            {CONTACT_TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <label className="sr" htmlFor="c-msg">
            Message
          </label>
          <textarea id="c-msg" placeholder="How can we help?" value={form.message} onChange={(e) => set("message", e.target.value)} />
          {error && (
            <p className="form-err" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-ink btn-block" type="submit" disabled={pending}>
            {pending ? "Sending" : "Send message"} <Icon name="arrowRight" small />
          </button>
        </form>
      )}
    </div>
  );
}
