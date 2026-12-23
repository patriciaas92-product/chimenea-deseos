'use client';
import Link from 'next/link';
import { useLang } from '@/components/Lang';
import { BRAND, MAX_SOBRES } from '@/lib/catalogo';

type Q = { q: string; a: string };

const ES: { h: string; items: Q[] }[] = [
  { h: 'Tu chimenea', items: [
    { q: '¿Qué es La chimenea de deseos?', a: 'Una chimenea que enciendes y compartes con tus amigos para que te dejen sus deseos para 2027 en sobres. Los sobres se quedan cerrados hasta el 1 de enero, como las 12 uvas.' },
    { q: '¿Cuesta algo?', a: 'No. Es gratis y no necesitas crear una cuenta: solo tu nombre y tu correo, donde te llega tu código privado.' },
    { q: '¿Cuándo se abren los sobres?', a: 'El 1 de enero de 2027 a las 00:00, a la medianoche de tu zona horaria. Antes puedes ver cuántos sobres tienes y quién te los ha dejado, pero no lo que dicen.' },
    { q: '¿Cuántos sobres caben?', a: `Hasta ${MAX_SOBRES}. Los 12 primeros van en la repisa, uno por cada uva, y el resto en la cesta, que se abre después.` },
    { q: '¿Puedo cambiar la pared de mi chimenea?', a: 'Sí, cuando quieras, desde «Mi chimenea». Los sobres no cambian.' },
    { q: '¿Cómo la comparto?', a: 'Desde «Mi chimenea» la puedes enviar por WhatsApp o correo, subirla a tu historia de Instagram o descargar una imagen con tu enlace. Comparte siempre el enlace, nunca tu código.' },
    { q: 'He perdido mi código', a: 'Entra en «Ya tengo una» y pulsa «¿Has perdido el código?». Te mandamos un correo con un enlace para crear uno nuevo. El enlace sirve una sola vez y caduca en 30 minutos.' },
    { q: 'No me ha llegado el correo', a: 'Mira en spam y en «Promociones». Llega desde hola@chimeneadedeseos.app. Si no aparece, pide un código nuevo como en la pregunta anterior.' },
    { q: '¿Qué pasa con mis deseos después?', a: 'Puedes leerlos online desde el 1 de enero y descargarlos todos en un PDF de recuerdo. El 31 de enero de 2027 se borra todo, así que descárgalo antes.' },
  ] },
  { h: 'Si vas a dejar un deseo', items: [
    { q: '¿Quién puede leer mi deseo?', a: 'Solo la persona dueña de la chimenea, y solo a partir del 1 de enero. Nadie más puede verlo, ni siquiera quien tenga el enlace.' },
    { q: '¿Cuánto puedo escribir?', a: 'Hasta 500 caracteres. Lo justo para explayarte sin que sea una carta enorme.' },
    { q: '¿Puedo cambiar o borrar mi sobre?', a: `Una vez dejado, no se puede cambiar desde la web. Si te has equivocado, escribe a ${BRAND.contact} y lo borramos.` },
    { q: '¿Puedo dejar un sobre después del 1 de enero?', a: 'No. A medianoche la chimenea se cierra y empiezan a abrirse los sobres.' },
    { q: 'Pone que la chimenea está llena', a: `Cada chimenea admite ${MAX_SOBRES} sobres como máximo. Siempre puedes encender la tuya.` },
  ] },
  { h: 'Privacidad', items: [
    { q: '¿Qué hacéis con mi correo?', a: 'Solo lo usamos para enviarte tu código y el enlace a tu chimenea. Si marcas la casilla, también para contarte los próximos proyectos de Patricia Álvarez; puedes darte de baja con un clic. Lo tienes todo en la política de privacidad.' },
    { q: '¿Quién está detrás?', a: `${BRAND.name}. Es un proyecto personal. Si tienes cualquier duda, escribe a ${BRAND.contact}.` },
  ] },
];

const EN: { h: string; items: Q[] }[] = [
  { h: 'Your fireplace', items: [
    { q: 'What is The wishing fireplace?', a: 'A fireplace you light and share with your friends so they can leave you their wishes for 2027 in envelopes. The envelopes stay sealed until 1 January.' },
    { q: 'Does it cost anything?', a: 'No. It is free and you do not need an account: just your name and your email, where your private code arrives.' },
    { q: 'When do the envelopes open?', a: 'On 1 January 2027 at 00:00, at midnight in your time zone. Before that you can see how many envelopes you have and who left them, but not what they say.' },
    { q: 'How many envelopes fit?', a: `Up to ${MAX_SOBRES}. The first 12 go on the mantelpiece, one per grape (a Spanish New Year tradition), and the rest in the basket, which opens afterwards.` },
    { q: 'Can I change my wallpaper?', a: 'Yes, whenever you like, from "My fireplace". The envelopes stay the same.' },
    { q: 'How do I share it?', a: 'From "My fireplace" you can send it by WhatsApp or email, post it to your Instagram story or download an image with your link. Always share the link, never your code.' },
    { q: 'I lost my code', a: 'Go to "I already have one" and press "Lost your code?". We will email you a link to create a new one. The link works once and expires in 30 minutes.' },
    { q: 'I did not get the email', a: 'Check your spam and "Promotions" folders. It comes from hola@chimeneadedeseos.app. If it is not there, ask for a new code as above.' },
    { q: 'What happens to my wishes afterwards?', a: 'You can read them online from 1 January and download them all as a keepsake PDF. Everything is deleted on 31 January 2027, so download it before then.' },
  ] },
  { h: 'If you are leaving a wish', items: [
    { q: 'Who can read my wish?', a: 'Only the owner of the fireplace, and only from 1 January. Nobody else can see it, not even someone with the link.' },
    { q: 'How much can I write?', a: 'Up to 500 characters. Enough to say what you mean without writing a whole letter.' },
    { q: 'Can I change or delete my envelope?', a: `Once it is left, it cannot be changed on the website. If you made a mistake, write to ${BRAND.contact} and we will delete it.` },
    { q: 'Can I leave an envelope after 1 January?', a: 'No. At midnight the fireplace closes and the envelopes start opening.' },
    { q: 'It says the fireplace is full', a: `Each fireplace holds up to ${MAX_SOBRES} envelopes. You can always light your own.` },
  ] },
  { h: 'Privacy', items: [
    { q: 'What do you do with my email?', a: 'We only use it to send you your code and the link to your fireplace. If you tick the box, also to tell you about upcoming projects by Patricia Álvarez; you can unsubscribe with one click. Everything is in the privacy policy.' },
    { q: 'Who is behind this?', a: `${BRAND.name}. It is a personal project. For any question, write to ${BRAND.contact}.` },
  ] },
];

export function Preguntas() {
  const { lang } = useLang();
  const groups = lang === 'en' ? EN : ES;
  return (
    <main className="center-card">
      <article className="card faq" style={{ width: 'min(680px, 100%)', lineHeight: 1.6, color: 'var(--muted)' }}>
        <Link href="/" className="link-btn">{lang === 'en' ? '← Home' : '← Inicio'}</Link>
        <h1 className="h1" style={{ marginTop: 16 }}>{lang === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}</h1>
        {groups.map((g) => (
          <section key={g.h}>
            <h2 className="label">{g.h}</h2>
            {g.items.map((it) => (
              <details key={it.q}>
                <summary>{it.q}</summary>
                <p>{it.a}</p>
              </details>
            ))}
          </section>
        ))}
        <p style={{ marginTop: 24 }}>
          <Link href="/privacidad">{lang === 'en' ? 'Privacy policy' : 'Política de privacidad'}</Link>
        </p>
      </article>
    </main>
  );
}
