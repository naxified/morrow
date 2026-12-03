import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { COLLECTION_LABEL } from "@/data/collections";
import type { Collection } from "@/types/product.types";
import { shopHref } from "./MegaMenu";

const SHOP: Collection[] = ["all", "blends", "single", "flavored", "pods", "tea"];
const HELP: [label: string, href: string][] = [
  ["FAQ", "/story#faq"],
  ["Shipping & returns", "/story#faq"],
  ["Track your order", "/orders"],
  ["Manage subscription", "/subscriptions"],
  ["Your wishlist", "/wishlist"],
  ["Contact us", "/contact"],
];
const COMPANY = ["Our story", "Brew guides & blog", "Rewards", "Refer a friend", "Wholesale"];
const SOCIAL: { name: IconName; label: string }[] = [
  { name: "instagram", label: "Instagram" },
  { name: "tiktok", label: "TikTok" },
  { name: "facebook", label: "Facebook" },
  { name: "youtube", label: "YouTube" },
];
/* Card and wallet marks from activemerchant/payment_icons (MIT, © Shopify Inc; see public/images/pay/LICENSE.txt),
   used unchanged in their official colours on 38 × 24 badges. */
export const PAYMENTS = [
  { name: "Visa", file: "visa" },
  { name: "Mastercard", file: "master" },
  { name: "American Express", file: "american_express" },
  { name: "PayPal", file: "paypal" },
  { name: "Apple Pay", file: "apple_pay" },
  { name: "Google Pay", file: "google_pay" },
  { name: "Shop Pay", file: "shopify_pay" },
];

export function PayRow() {
  return (
    <ul className="pay" aria-label="Accepted payments">
      {PAYMENTS.map((p) => (
        <li key={p.file}>
          <img src={`/images/pay/${p.file}.svg`} alt={p.name} title={p.name} width={38} height={24} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <Logo />
            <p className="about">Small-batch coffee, flavored blends, pods and tea. Roasted to order and shipped fresh across the US.</p>
            <p className="contact">
              hello@morrowcoffee.com
              <br />
              (503) 555-0142 · Mon to Fri, 8am to 5pm PT
            </p>
            <div className="socials">
              {SOCIAL.map((s) => (
                <a key={s.name} href="#" aria-label={s.label}>
                  <Icon name={s.name} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              {SHOP.map((c) => (
                <li key={c}>
                  <Link href={shopHref(c)}>{COLLECTION_LABEL[c]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Help</h5>
            <ul>
              {HELP.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              {COMPANY.map((l) => (
                <li key={l}>
                  <Link href={l === "Wholesale" ? "/contact" : "/story"}>{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ftr-mid">
          <span>© 2026 Morrow Coffee Roasters</span>
          <nav aria-label="Legal">
            <a href="#">Privacy policy</a>
            <a href="#">Terms of service</a>
            <a href="#">Accessibility</a>
            <a href="#">Do not sell my info</a>
          </nav>
          <PayRow />
        </div>
      </div>
      <div className="ftr-word" aria-hidden="true">
        {[..."Morrow"].map((ch, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {ch}
          </span>
        ))}
      </div>
      <p className="ftr-note">Design concept by Naxified. Morrow is a fictional brand; products, prices and reviews are sample content.</p>
    </footer>
  );
}
