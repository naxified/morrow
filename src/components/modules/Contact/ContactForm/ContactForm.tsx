"use client";

import { useState, useTransition, type FormEvent } from "react";
import { sendContact } from "@/app/contact/_action";
import { Icon } from "@/components/shared/Icon";
import { CONTACT_TOPICS, contactPageSchema, type ContactPageInput } from "@/zod/contact.validation";

const EMPTY: ContactPageInput = { name: "", email: "", topic: "Order question", orderNumber: "", message: "" };

type Field = keyof ContactPageInput;

/** Which field a validation message belongs to, so that field can be marked. */
function fieldOf(path: PropertyKey | undefined): Field | null {
  return typeof path === "string" && path in EMPTY ? (path as Field) : null;
}

export function ContactForm() {
  const [form, setForm] = useState<ContactPageInput>(EMPTY);
  const [error, setError] = useState<{ field: Field | null; text: string } | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = <K extends Field>(k: K, v: ContactPageInput[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setError(null);
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactPageSchema.safeParse(form);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setError({ field: fieldOf(issue?.path[0]), text: issue?.message ?? "Please check the form." });
      return;
    }
    startTransition(async () => {
      const res = await sendContact(parsed.data);
      if (res.success) setSent(true);
      else setError({ field: null, text: res.message });
    });
  };

  const invalid = (f: Field) => error?.field === f || undefined;
  const showOrder = form.topic === "Order question" || form.topic === "Subscription help";

  if (sent) {
    return (
      <div className="ct-form ct-sent" role="status">
        <span className="ct-sent-ic">
          <Icon name="check" />
        </span>
        <b>Thanks, {form.name.trim().split(" ")[0]}!</b>
        <p>We got your message and will reply to {form.email} within one business day.</p>
        <button
          className="btn btn-line btn-sm"
          onClick={() => {
            setForm(EMPTY);
            setSent(false);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={send} noValidate aria-busy={pending}>
      <div className="ct-row">
        <label className="ct-field">
          <span>Your name</span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" aria-invalid={invalid("name")} />
        </label>
        <label className="ct-field">
          <span>Email</span>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" aria-invalid={invalid("email")} />
        </label>
      </div>
      <div className="ct-row">
        <label className="ct-field">
          <span>Topic</span>
          <select className="sel" value={form.topic} onChange={(e) => set("topic", e.target.value as ContactPageInput["topic"])}>
            {CONTACT_TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        {showOrder && (
          <label className="ct-field">
            <span>
              Order number <small>optional</small>
            </span>
            <input value={form.orderNumber} onChange={(e) => set("orderNumber", e.target.value)} placeholder="MR-AB12CD" aria-invalid={invalid("orderNumber")} />
          </label>
        )}
      </div>
      <label className="ct-field">
        <span>Message</span>
        <textarea value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="How can we help?" aria-invalid={invalid("message")} />
      </label>
      {error && (
        <p className="form-err" role="alert">
          {error.text}
        </p>
      )}
      <button className="btn btn-ink btn-ar ct-send" type="submit" disabled={pending} data-magnet>
        {pending ? "Sending…" : "Send message"} <Icon name="arrowRight" small />
      </button>
      <p className="small">We reply within one business day. We only use your email to answer you.</p>
    </form>
  );
}
