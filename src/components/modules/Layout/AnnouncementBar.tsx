"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/shared/Icon";

const MESSAGES = ["Free US shipping on orders over $40", "Subscribe and save 15% on every bag", "New: Morning Chai loose leaf tea is here"];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [key, setKey] = useState(0);

  const step = (d: number) => {
    setI((n) => (n + d + MESSAGES.length) % MESSAGES.length);
    setKey((k) => k + 1);
  };

  useEffect(() => {
    const t = setInterval(() => step(1), 5000);
    return () => clearInterval(t);
  }, [key]);

  return (
    <div className="announce" role="region" aria-label="Announcements">
      <div className="wrap">
        <div className="ann-side">
          <span>Roasted every Tuesday</span>
          <span>Ships in 48 hours</span>
        </div>
        <div className="ann-mid">
          <button className="ann-btn" aria-label="Previous announcement" onClick={() => step(-1)}>
            <Icon name="chevLeft" />
          </button>
          <span className="ann-msg" key={key}>
            {MESSAGES[i]}
          </span>
          <button className="ann-btn" aria-label="Next announcement" onClick={() => step(1)}>
            <Icon name="chevRight" />
          </button>
        </div>
        <div className="ann-side r">
          <Link href="/story#faq">Help &amp; FAQ</Link>
          <Link href="/orders">Track order</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </div>
  );
}
