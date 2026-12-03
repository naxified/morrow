import Link from "next/link";
import { MEDIA } from "@/data/media";

export function StoryHero() {
  return (
    <section className="hero" aria-labelledby="st-h">
      <div className="story-hero">
        <video src={MEDIA["v-pour-beans"]} poster={MEDIA["v-pour-beans-poster"]} autoPlay muted loop playsInline aria-hidden="true" />
        <div className="in">
          <p className="eyebrow text-white/80">Our story</p>
          <h1 id="st-h" className="dx mt-4">
            Roasted for
            <br />
            <em>the morning.</em>
          </h1>
          <p>Morrow is a small roastery with one simple promise: coffee that is fresh, easy to love and shows up right when you need it.</p>
          <div className="row mt-7 flex gap-3">
            <Link className="btn btn-white" href="/shop">
              Shop coffee
            </Link>
            <a className="btn btn-line-light" href="#faq">
              Questions?
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
