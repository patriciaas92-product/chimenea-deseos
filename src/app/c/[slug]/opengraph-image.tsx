import { card, getChimenea } from '@/lib/cards';

export const alt = 'Una chimenea encendida con sobres en la repisa';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return card(await getChimenea(slug), 'og');
}
