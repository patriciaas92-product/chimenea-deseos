'use client';
import Link from 'next/link';
import { useLang } from '@/components/Lang';
import { BRAND } from '@/lib/catalogo';

type S = { h: string; p: string[] };

const UPDATED = { es: 'Última actualización: 23 de diciembre de 2026.', en: 'Last updated: 23 December 2026.' };

const ES: S[] = [
  { h: 'Quién es la responsable', p: [`La chimenea de deseos es un proyecto personal y sin ánimo de lucro de ${BRAND.name}. Para cualquier cosa sobre tus datos, escribe a ${BRAND.contact}.`] },
  { h: 'Qué datos guardamos', p: [
    'Si creas una chimenea: tu nombre, tu correo, la pared que eliges, tu idioma y tu zona horaria (para abrir los sobres a tu medianoche). Tu código privado no se guarda tal cual, solo una huella que sirve para comprobarlo.',
    'Si dejas un sobre: el nombre que firmas, tu deseo y cómo es tu sobre.',
    'Si marcas la casilla de próximos proyectos: además, la fecha, el texto exacto que aceptaste y una huella (no la dirección) de tu IP, para poder demostrar que diste tu permiso.',
    'Para frenar abusos guardamos durante unos minutos una huella de la IP y del correo, nunca el dato tal cual.',
  ] },
  { h: 'Para qué y con qué base', p: [
    'Usamos tu correo para enviarte tu código y el enlace para volver a tu chimenea. La base es tu consentimiento al crearla.',
    `Solo si marcas la casilla, también para contarte de vez en cuando los próximos proyectos de ${BRAND.name}. Es opcional, no afecta a tu chimenea y puedes retirarlo cuando quieras.`,
    'No vendemos ni cedemos tus datos a nadie, ni los usamos para publicidad de terceros.',
  ] },
  { h: 'Quién puede leer los deseos', p: ['Solo la persona dueña de la chimenea, con su código, a partir del 1 de enero de 2027 a las 00:00 de su zona horaria.'] },
  { h: 'Dónde se guardan y quién nos ayuda', p: [
    'Los datos se guardan en Supabase, en servidores de la Unión Europea (París). La web se sirve con Vercel y los correos se envían con Resend desde su región europea (Irlanda). Si algún día enviamos noticias de próximos proyectos, usaremos una herramienta de envío de correos y la indicaremos aquí.',
    'Vercel y Resend son empresas de Estados Unidos. Cuando tratan datos fuera de la Unión Europea lo hacen con las garantías que exige la ley (cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.).',
  ] },
  { h: 'Cuánto tiempo', p: [
    'Las chimeneas, los sobres y los deseos se borran automáticamente el 31 de enero de 2027. Antes de esa fecha puedes descargar tus deseos en PDF.',
    'Si marcaste la casilla de próximos proyectos, tu nombre y tu correo no se borran el 31 de enero de 2027: los conservamos para ese fin hasta que te des de baja y, como máximo, hasta el 31 de enero de 2028, cuando se borran automáticamente.',
  ] },
  { h: 'Cómo darte de baja', p: [`En el correo de bienvenida tienes un enlace para darte de baja con un clic, y lo tendrás en cualquier correo que te enviemos. También puedes escribir a ${BRAND.contact}. Al darte de baja borramos tu nombre y tu correo de la lista; solo guardamos la fecha en que diste y retiraste tu permiso.`] },
  { h: 'Cookies', p: ['No usamos cookies ni herramientas de seguimiento. Tu navegador guarda en local tu idioma y el acceso a tu chimenea para que no tengas que escribir el código cada vez. Puedes borrarlo desde «Salir de esta chimenea» o desde los ajustes del navegador.'] },
  { h: 'Tus derechos', p: [`Puedes pedir ver, corregir, borrar o llevarte tus datos, oponerte a su uso o retirar tu consentimiento escribiendo a ${BRAND.contact}. Te responderemos en menos de un mes. Si crees que no hemos respetado tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`] },
];

const EN: S[] = [
  { h: 'Who is responsible', p: [`The wishing fireplace is a personal, non-profit project by ${BRAND.name}. For anything about your data, write to ${BRAND.contact}.`] },
  { h: 'What data we keep', p: [
    'If you create a fireplace: your name, your email, the wallpaper you choose, your language and your time zone (to open the envelopes at your midnight). Your private code is not stored as is, only a fingerprint used to check it.',
    'If you leave an envelope: the name you sign with, your wish and what your envelope looks like.',
    'If you tick the upcoming projects box: also the date, the exact text you accepted and a fingerprint (not the address) of your IP, so we can prove you gave your permission.',
    'To stop abuse we keep, for a few minutes, a fingerprint of the IP and the email, never the data itself.',
  ] },
  { h: 'Why, and on what basis', p: [
    'We use your email to send you your code and the link back to your fireplace. The basis is your consent when you create it.',
    `Only if you tick the box, also to tell you now and then about upcoming projects by ${BRAND.name}. It is optional, does not affect your fireplace and you can withdraw it at any time.`,
    'We do not sell or share your data with anyone, nor use it for third-party advertising.',
  ] },
  { h: 'Who can read the wishes', p: ['Only the owner of the fireplace, with their code, from 1 January 2027 at 00:00 in their time zone.'] },
  { h: 'Where it is stored and who helps us', p: [
    'Data is stored with Supabase on servers in the European Union (Paris). The website is served by Vercel and emails are sent with Resend from its European region (Ireland). If we ever send news about upcoming projects, we will use an email sending tool and name it here.',
    'Vercel and Resend are US companies. When they process data outside the European Union they do so with the safeguards the law requires (standard contractual clauses or the EU-US Data Privacy Framework).',
  ] },
  { h: 'How long', p: [
    'Fireplaces, envelopes and wishes are deleted automatically on 31 January 2027. Before then you can download your wishes as a PDF.',
    'If you ticked the upcoming projects box, your name and email are not deleted on 31 January 2027: we keep them for that purpose until you unsubscribe and, at the latest, until 31 January 2028, when they are deleted automatically.',
  ] },
  { h: 'How to unsubscribe', p: [`Your welcome email has a one-click unsubscribe link, and so will any email we send you. You can also write to ${BRAND.contact}. When you unsubscribe we delete your name and email from the list; we only keep the dates you gave and withdrew your permission.`] },
  { h: 'Cookies', p: ['We use no cookies or tracking tools. Your browser stores your language and access to your fireplace locally so you do not have to type the code every time. You can clear it with "Leave this fireplace" or in your browser settings.'] },
  { h: 'Your rights', p: [`You can ask to see, correct, delete or take your data, object to its use or withdraw your consent by writing to ${BRAND.contact}. We will reply within one month. If you think we have not respected your rights, you can complain to the Spanish Data Protection Agency (aepd.es).`] },
];

export function Privacidad() {
  const { lang } = useLang();
  const secs = lang === 'en' ? EN : ES;
  return (
    <main className="center-card">
      <article className="card" style={{ width: 'min(680px, 100%)', lineHeight: 1.6, color: 'var(--muted)' }}>
        <Link href="/" className="link-btn">{lang === 'en' ? '← Home' : '← Inicio'}</Link>
        <h1 className="h1" style={{ marginTop: 16 }}>{lang === 'en' ? 'Privacy policy' : 'Política de privacidad'}</h1>
        <p style={{ fontSize: 13 }}>{UPDATED[lang]}</p>
        {secs.map((s) => (
          <section key={s.h}>
            <h2 className="label">{s.h}</h2>
            {s.p.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}
          </section>
        ))}
      </article>
    </main>
  );
}
