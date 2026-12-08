import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { track } from "@vercel/analytics";
import { Nav, Footer, MODELS } from "./Marketing";
import { useSeo } from "../hooks/useSeo";
import { AccessoryIllustration } from "../components/AccessoryIllustration";
import type { ModelId } from "../data/accessories";
import { RECOMMENDED_PRODUCTS, type RecommendedProduct } from "../data/recommendedProducts";

const CARD_COPY: Record<string, { title: string; benefit: string; label: string }> = {
  'mud-flaps': { title: 'Keep road spray off.', benefit: 'Help shield the lower body from slush, mud, and loose road debris.', label: 'An early upgrade' },
  'microfiber-cloths': { title: 'Keep a clean cloth handy.', benefit: 'Reusable microfiber cloths for everyday interior cleanup.', label: 'Everyday cleanup' },
  'tire-pressure-gauge': { title: 'Check before you drive.', benefit: 'A pocket-size digital gauge for a quick tire-pressure check.', label: 'Glovebox extra' },
  'floor-mats': { title: 'Less mess. Easier cleanup.', benefit: 'Raised-edge cabin mats for wet shoes and muddy weekends.', label: 'Everyday upgrade' },
  'console-organizer': { title: 'Everything in its place.', benefit: 'A simple drop-in tray for the little things you reach for daily.', label: 'Small & useful' },
  'mobile-connector': { title: 'Bring your charging along.', benefit: 'Portable charging for destinations with a suitable outlet.', label: 'For your next trip' },
  'tire-kit': { title: 'A little roadside backup.', benefit: 'An inflator and temporary puncture kit for your roadside plan.', label: 'Just in case' },
};

function PickCard({
  item,
  model,
  featured,
}: {
  item: RecommendedProduct;
  model: string;
  featured: boolean;
}) {
  const pick = item;
  const copy = CARD_COPY[item.id];
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article
      className={`accessory-pick ${featured ? "featured-pick" : "extra-pick"}`}
      id={item.id}
    >
      <figure className="product-photo">
        <span className="product-photo-badge">{copy.label}</span>
        {imageFailed || !item.image ? <AccessoryIllustration id={item.id} /> : (
          <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async"
            width="800" height="600" onError={() => setImageFailed(true)} />
        )}
        <figcaption>{imageFailed || !item.image ? "Category illustration · not a product photo" : "Photo: " + item.retailer + " · variant shown"}</figcaption>
      </figure>
      <div className="pick-copy">
        <div className="pick-tag">{pick.title}</div>
        <h3>{copy.title}</h3>
        <p className="pick-why">{copy.benefit}</p>
        <span className="product-models">{item.models === 'all' ? (item.retailer === 'Amazon' ? 'All models · general-use accessory' : 'North American Teslas') : item.models.map(id => MODELS.find(m => m.id === id)?.name).join(' / ')}</span>
        {(
          <a
            className={`btn pick-shop ${item.affiliateUrl ? "btn--primary" : ""}`}
            href={item.affiliateUrl ?? item.url}
            target="_blank"
            rel={item.affiliateUrl ? "noopener noreferrer sponsored" : "noopener noreferrer"}
            onClick={() =>
              track(item.affiliateUrl ? "affiliate_click" : "product_click", {
                retailer: item.retailer,
                item: item.id,
                model,
                category: item.category,
                placement: item.retailer === 'Amazon' ? 'amazon_small_extras' : featured ? "featured_shortlist" : "optional_extra",
              })
            }
          >
            {item.retailer === 'Amazon' ? 'View on Amazon' : `View at ${item.retailer}`} ↗
          </a>
        )}
        <details className="pick-details">
          <summary>{item.retailer === 'Amazon' ? 'Buying & use notes' : 'Check fit before buying'}</summary>
          <p>{pick.fit}</p>
          <p>{pick.detail}</p>
          <p><strong>Skip it if</strong> {pick.skip}</p>
          {item.retailer !== 'Amazon' && <a href={item.url} target="_blank" rel="noopener noreferrer">Manufacturer specifications ↗</a>}
        </details>
      </div>
    </article>
  );
}
export default function Accessories() {
  const [params, setParams] = useSearchParams();
  const model = MODELS.some((m) => m.id === params.get("model"))
    ? params.get("model")!
    : "all";
  const applicable = RECOMMENDED_PRODUCTS.filter(
    (a) =>
      model === "all" ||
      a.models === "all" ||
      a.models.includes(model as ModelId),
  );
  // Older category links remain useful without showing a category filter bar.
  const category = [
    "interior",
    "exterior",
    "organization",
    "safety",
    "charging",
  ].includes(params.get("category") ?? "")
    ? params.get("category")
    : null;
  const focused = category
    ? applicable.filter((a) => a.category === category)
    : [];
  const visible = category ? focused : applicable;
  const mainPicks = visible.filter(item => item.retailer !== 'Amazon');
  const amazonPicks = visible.filter(item => item.retailer === 'Amazon');
  useSeo({
    title: "Tesla accessories — a few useful extras for delivery day",
    description:
      "A short Tesla accessory guide: everyday picks, optional extras, reasons to skip, and fitment considerations. Start with what fits your routine.",
    canonical: "https://teslachecklistpro.com/tesla-delivery-day-accessories",
  });
  const updateModel = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all") next.delete("model");
    else next.set("model", value);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  return (
    <>
      <Nav />
      <main className="shell accessory-shortlist accessory-gallery">
        <header className="shortlist-hero">
          <div>
            <div className="kicker">Make it yours</div>
            <h1>Small upgrades.<br /><span>Better everyday drives.</span></h1>
            <p>A few useful picks for life with your Tesla.</p>
          </div>
        </header>
        <div className="shortlist-toolbar">
          <label className="model-filter">
            Your Tesla{" "}
            <select value={model} onChange={(e) => updateModel(e.target.value)}>
              <option value="all">All models</option>
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <p>
            Choose your model. Check year and trim before buying.
          </p>
        </div>
        <p className="shortlist-disclosure">
          We may earn a commission from Tesery links, at no extra cost to you.
          {' '}As an Amazon Associate I earn from qualifying purchases.
        </p>
        <section id="everyday-picks" aria-label="Recommended accessories">
          <div className="gallery-heading">
            <p role="status">{(category ? focused : applicable).length} picks{category ? ' · ' + category : ' for your routine'}</p>
            {category && <button className="btn btn--ghost" onClick={() => {
              const next = new URLSearchParams(params);
              next.delete('category');
              setParams(next, { replace: true, preventScrollReset: true });
            }}>View all accessories ×</button>}
          </div>
          <div className="shortlist-grid">
            {mainPicks.map(item => (
              <PickCard key={item.id} item={item} model={model} featured={item.featured} />
            ))}
          </div>
          {!(category ? focused : applicable).length && <p className="shortlist-empty">
            No picks for this combination yet. Try another model or view all accessories.
          </p>}
        </section>
        {amazonPicks.length > 0 && <section className="amazon-small-extras" aria-label="Amazon small extras">
          <div className="kicker">A few small things</div>
          <h2>Worth keeping in the car.</h2>
          <div className="shortlist-grid">
            {amazonPicks.map(item => <PickCard key={item.id} item={item} model={model} featured={false} />)}
          </div>
        </section>}
        <section className="shortlist-closing">
          <details>
            <summary>About these picks & photos</summary>
            <p>
              We favor straightforward accessories that solve a clear everyday
              problem. We selected these products using manufacturer descriptions
              and fitment information. Tesla and Tesery picks were checked December 5,
              2026; mud flaps and Amazon picks were added December 8, 2026. We have not
              personally tested them. Product photos come from the linked retailers;
              shapes and included pieces vary by option.
            </p>
          </details>
        </section>
      </main>
      <Footer />
    </>
  );
}
