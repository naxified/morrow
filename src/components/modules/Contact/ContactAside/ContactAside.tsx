import Link from "next/link";
import { Icon } from "@/components/shared/Icon";

/** Ways to reach the team besides the form: email and hours, order tracking, the FAQ and wholesale. */
export function ContactAside() {
  return (
    <aside className="ct-aside mo-rise-kids" aria-label="Other ways to reach us">
      <div className="ct-card">
        <span className="k">Write to us</span>
        <a className="ct-big" href="mailto:hello@morrowcoffee.com">
          hello@morrowcoffee.com
        </a>
        <span className="k mt">Hours</span>
        <p>
          Monday to Friday, 8 a.m. to 5 p.m. PT
          <br />
          Replies within one business day
        </p>
      </div>
      <Link className="ct-card ct-link" href="/orders">
        <span>
          <b>Track an order</b>
          <small>Order number and email, that is all it takes.</small>
        </span>
        <Icon name="arrowUpRight" />
      </Link>
      <Link className="ct-card ct-link" href="/story#faq">
        <span>
          <b>Questions, answered</b>
          <small>Shipping, subscriptions, brewing and returns.</small>
        </span>
        <Icon name="arrowUpRight" />
      </Link>
      <div className="ct-card ct-dark">
        <span className="k">Wholesale</span>
        <p>Cafés, offices and shops can buy any of our coffees by the 5 lb bag. Pick Wholesale as the topic and tell us a little about you.</p>
      </div>
    </aside>
  );
}
