import { BRAND } from '@/lib/catalogo';

export function Footer() {
  return (
    <div className="footer">
      <span>
        Una idea de{' '}
        <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer">@{BRAND.instagram}</a>
      </span>
      {BRAND.coffeeUrl && (
        <a href={BRAND.coffeeUrl} target="_blank" rel="noopener noreferrer">🍇 Invítame a una uva</a>
      )}
    </div>
  );
}
