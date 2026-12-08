import { Link } from 'react-router-dom';
import { track } from '@vercel/analytics';
import { RECOMMENDED_PRODUCTS } from '../data/recommendedProducts';
import type { ModelId } from '../data/accessories';

export function ChecklistAccessories({ model, placement }: { model?: ModelId; placement: string }) {
  const picks = RECOMMENDED_PRODUCTS.filter(p => model
    ? p.models === 'all' || p.models.includes(model)
    : p.featured).slice(0, 2);
  const destination = `/tesla-delivery-day-accessories${model ? `?model=${model}` : ''}`;
  const recordClick = (item: string) => track('accessory_guide_click', {
    item, model: model ?? 'unspecified', placement,
  });
  return (
    <aside className="checklist-accessories no-print" aria-label="Optional accessories">
      <div className="kicker">After the delivery checks</div>
      <h2>A couple of useful extras.</h2>
      <p>No rush to buy. Start with something your routine actually needs.</p>
      <div className="checklist-accessory-links">
        {picks.map(p => (
          <Link key={p.id} to={`${destination}#${p.id}`} onClick={() => recordClick(p.id)}>
            <strong>{p.title} ↗</strong>
            <span>{p.tag}{!model ? ' · Model 3 / Y' : ''}</span>
          </Link>
        ))}
      </div>
      <Link className="text-link" to={destination} onClick={() => recordClick('shortlist')}>
        See fit notes and the accessory shortlist →
      </Link>
    </aside>
  );
}
