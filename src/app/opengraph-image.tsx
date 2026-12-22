import { card } from '@/lib/cards';

export const alt = 'La chimenea de deseos 2027';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return card(null, 'og');
}
