'use client';
import Link from 'next/link';
import { useLang } from '@/components/Lang';
import { BRAND } from '@/lib/catalogo';

type S = { h: string; p: string[] };

const UPDATED = { es: 'Última actualización: 2 de enero de 2027.', en: 'Last updated: 2 January 2027.' };

const ES: S[] = [
  { h: 'Quién es la responsable', p: [`La chimenea de deseos es un proyecto personal y sin ánimo de lucro de ${BRAND.name}. Para cualquier cosa sobre tus datos, escribe a ${BRAND.contact}.`] },
  { h: 'Qué datos guardamos', p: [
    'Si creas una chimenea: tu nombre, tu correo, la pared que eliges, tu idioma y tu zona horaria (para abrir los sobres a tu medianoche). Tu código privado no se guarda tal cual, solo una huella que sirve para comprobarlo.',
    'Si dejas un sobre: el nombre que firmas, tu deseo y cómo es tu sobre.',
    'Si dejas tu opinión el 1 de enero: el texto y, solo si marcas que se puede publicar, tu nombre y el texto que aceptaste. No se guarda tu correo ni se asocia a tu chimenea.',
    'Si respondes a la encuesta de /opina: lo que marcas y el comentario que escribas, con las mismas reglas que la opinión. Es voluntaria.',
    'Si pulsas «Avísame» (sale a partir del 1 de enero): tu correo y tu idioma, para avisarte de la chimenea de 2028.',
    'Si marcas la casilla de próximos proyectos o pulsas «Avísame»: además, la fecha, el texto exacto que aceptaste, tu idioma, el navegador que usaste y una huella (no la dirección) de tu IP, para poder demostrar que diste tu permiso.',
    'Para frenar abusos guardamos, como mucho 48 horas, una huella de la IP y del correo. La huella es un código calculado con una clave secreta del servidor: es un dato seudonimizado, no la IP ni el correo tal cual.',
    'Para saber cómo se usa la web contamos visitas y pasos (por ejemplo, «se ha creado una chimenea» o «se ha pulsado compartir»), y qué pared, sobre y lacre se eligen (sin el texto de los deseos ni los nombres), sin cookies y sin guardar tu IP, tu correo ni ningún dato que te identifique. Las visitas las cuenta Vercel Web Analytics, al que no llega el nombre de ninguna chimenea ni ningún código.',
    'Importante: los nombres, los correos y el texto de los deseos se guardan tal cual, sin cifrar, porque la web los necesita para funcionar.',
  ] },
  { h: 'Para qué y con qué base', p: [
    'Usamos tu correo para enviarte tu código, el enlace para volver a tu chimenea, si lo pides, un enlace para recuperar tu código, el 30 o el 31 de diciembre un recordatorio para que vuelvas a compartir tu chimenea antes de que se abra y, el 1 de enero, un aviso de que ya puedes abrir tus sobres, y guardamos los sobres para entregárselos a quien los recibe el 1 de enero. La base es prestarte el servicio que pides (artículo 6.1.b del RGPD). El correo es necesario para crear la chimenea: sin él no podemos enviarte el código.',
    'Si pulsas «Avísame», para escribirte cuando se encienda la chimenea de 2028 y contarte los próximos proyectos. La base es tu consentimiento (artículo 6.1.a del RGPD), que puedes retirar cuando quieras.',
    `Si marcas que se puede publicar tu opinión, ${BRAND.name} puede mostrarla con tu nombre en sus redes y su portfolio. La base es tu consentimiento; si cambias de idea, escribe a ${BRAND.contact} y la retiramos.`,
    `Solo si marcas la casilla, también para contarte de vez en cuando los próximos proyectos de ${BRAND.name}. Es opcional, no afecta a tu chimenea y puedes retirarlo cuando quieras.`,
    'Las huellas para frenar abusos y los registros técnicos de las visitas se basan en nuestro interés legítimo en mantener la web segura (artículo 6.1.f del RGPD).',
    'No vendemos ni cedemos tus datos a nadie, ni los usamos para publicidad de terceros. No tomamos decisiones automatizadas ni hacemos perfiles.',
  ] },
  { h: 'Quién puede leer los deseos', p: [
    'Desde la web, solo la persona dueña de la chimenea, con su código, a partir del 1 de enero de 2027 a las 00:00 de su zona horaria. Hasta entonces tampoco ve quién le ha dejado cada sobre.',
    `Como responsable, ${BRAND.name} tiene acceso técnico a la base de datos para mantener la web y resolver incidencias o peticiones como las de borrado. No lee los deseos ni los usa para nada más. Los proveedores de abajo solo tratan los datos para prestar su servicio.`,
  ] },
  { h: 'Dónde se guardan y quién nos ayuda', p: [
    'Los datos se guardan en Supabase, en servidores de la Unión Europea (París). La web se sirve con Vercel y los correos se envían con Resend desde su región europea (Irlanda). Si algún día enviamos noticias de próximos proyectos, usaremos una herramienta de envío de correos y la indicaremos aquí.',
    'Vercel guarda durante un tiempo breve registros técnicos de las visitas, que incluyen la IP, por seguridad. Resend conserva durante un tiempo limitado una copia de los correos enviados, con tu código, para poder diagnosticar problemas de entrega.',
    `Si escribes a ${BRAND.contact}, tu mensaje se reenvía con ImprovMX al buzón personal de la responsable (Gmail, de Google).`,
    'Supabase, Vercel, Resend, ImprovMX y Google pueden tratar datos fuera de la Unión Europea. Lo hacen con las garantías que exige la ley (cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.).',
  ] },
  { h: 'Cuánto tiempo', p: [
    'Las chimeneas, los sobres y los deseos se borran automáticamente el 31 de enero de 2027. Antes de esa fecha puedes descargar tus deseos en PDF. Después del borrado pueden quedar unos días en las copias de seguridad automáticas del proveedor, que no se consultan y caducan solas.',
    'Si marcaste la casilla de próximos proyectos o pulsaste «Avísame», tu nombre y tu correo no se borran el 31 de enero de 2027: los conservamos para ese fin hasta que te des de baja y, como máximo, hasta el 31 de enero de 2028, cuando se borran automáticamente.',
    'Las opiniones y las respuestas de la encuesta se conservan hasta el 31 de enero de 2028, cuando se borran automáticamente.',
  ] },
  { h: 'Cómo darte de baja', p: [`Si marcaste la casilla, en el correo de bienvenida tienes un enlace para darte de baja con un clic; si pulsaste «Avísame», lo tienes en el correo de confirmación, y lo tendrás en cualquier correo de novedades que te enviemos. También puedes escribir a ${BRAND.contact}. Al darte de baja borramos tu nombre y tu correo de la lista, con todas las veces que te hubieras apuntado. Solo guardamos, como prueba y hasta el 31 de enero de 2028, las fechas en que diste y retiraste tu permiso y el texto que aceptaste.`] },
  { h: 'Menores', p: ['Si tienes menos de 14 años, pide a tu madre, padre o tutor que cree la chimenea o deje el sobre por ti.'] },
  { h: 'Cookies', p: ['No usamos cookies ni herramientas de seguimiento entre webs. Tu navegador guarda en local tu idioma y el acceso a tu chimenea para que no tengas que escribir el código cada vez. Puedes borrarlo desde «Salir de esta chimenea» o desde los ajustes del navegador.'] },
  { h: 'Tus derechos', p: [`Puedes pedir ver, corregir, borrar o llevarte tus datos, limitar u oponerte a su uso o retirar tu consentimiento escribiendo a ${BRAND.contact}. Te responderemos en menos de un mes. Si crees que no hemos respetado tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`] },
];

const EN: S[] = [
  { h: 'Who is responsible', p: [`The wishing fireplace is a personal, non-profit project by ${BRAND.name}. For anything about your data, write to ${BRAND.contact}.`] },
  { h: 'What data we keep', p: [
    'If you create a fireplace: your name, your email, the wallpaper you choose, your language and your time zone (to open the envelopes at your midnight). Your private code is not stored as is, only a fingerprint used to check it.',
    'If you leave an envelope: the name you sign with, your wish and what your envelope looks like.',
    'If you leave your opinion on 1 January: the text and, only if you tick that it can be published, your name and the text you accepted. Your email is not stored and it is not linked to your fireplace.',
    'If you answer the survey at /opina: the options you tap and any comment you write, under the same rules as the opinion. It is optional.',
    'If you tap «Let me know» (shown from 1 January): your email and language, to tell you about the 2028 fireplace.',
    'If you tick the upcoming projects box or tap «Let me know»: also the date, the exact text you accepted, your language, the browser you used and a fingerprint (not the address) of your IP, so we can prove you gave your permission.',
    'To stop abuse we keep, for up to 48 hours, a fingerprint of the IP and the email. A fingerprint is a code computed with a secret server key: it is pseudonymised data, not the IP or email itself.',
    'To understand how the website is used we count visits and steps (for example, «a fireplace was created» or «share was tapped»), and which wallpaper, envelope and seal are chosen (without the wishes or names), without cookies and without storing your IP, email or anything that identifies you. Visits are counted by Vercel Web Analytics, which never receives any fireplace name or code.',
    'Important: names, emails and the text of the wishes are stored as they are, not encrypted, because the website needs them to work.',
  ] },
  { h: 'Why, and on what basis', p: [
    'We use your email to send you your code, the link back to your fireplace, a link to recover your code if you ask for one, a reminder on 30 or 31 December to share your fireplace again before it opens and, on 1 January, a note that your envelopes are ready to open, and we keep the envelopes to deliver them to their recipient on 1 January. The basis is providing the service you ask for (Article 6.1.b GDPR). The email is required to create a fireplace: without it we cannot send you the code.',
    'If you tap «Let me know», to write when the 2028 fireplace lights up and tell you about upcoming projects. The basis is your consent (Article 6.1.a GDPR), which you can withdraw at any time.',
    `If you tick that your opinion can be published, ${BRAND.name} may show it with your name on her social media and portfolio. The basis is your consent; if you change your mind, write to ${BRAND.contact} and we will remove it.`,
    `Only if you tick the box, also to tell you now and then about upcoming projects by ${BRAND.name}. It is optional, does not affect your fireplace and you can withdraw it at any time.`,
    'Abuse-prevention fingerprints and technical visit logs are based on our legitimate interest in keeping the website secure (Article 6.1.f GDPR).',
    'We do not sell or share your data with anyone, nor use it for third-party advertising. We make no automated decisions and do no profiling.',
  ] },
  { h: 'Who can read the wishes', p: [
    'On the website, only the owner of the fireplace, with their code, from 1 January 2027 at 00:00 in their time zone. Until then they cannot see who left each envelope either.',
    `As the person responsible, ${BRAND.name} has technical access to the database to maintain the website and handle issues or requests such as deletions. She does not read the wishes or use them for anything else. The providers below only process data to provide their service.`,
  ] },
  { h: 'Where it is stored and who helps us', p: [
    'Data is stored with Supabase on servers in the European Union (Paris). The website is served by Vercel and emails are sent with Resend from its European region (Ireland). If we ever send news about upcoming projects, we will use an email sending tool and name it here.',
    'Vercel briefly keeps technical visit logs, including the IP, for security. Resend keeps a copy of sent emails, including your code, for a limited time to diagnose delivery problems.',
    `If you write to ${BRAND.contact}, your message is forwarded by ImprovMX to the responsible person\'s personal mailbox (Gmail, by Google).`,
    'Supabase, Vercel, Resend, ImprovMX and Google may process data outside the European Union. They do so with the safeguards the law requires (standard contractual clauses or the EU-US Data Privacy Framework).',
  ] },
  { h: 'How long', p: [
    'Fireplaces, envelopes and wishes are deleted automatically on 31 January 2027. Before then you can download your wishes as a PDF. After deletion they may remain for a few days in the provider’s automatic backups, which are not accessed and expire on their own.',
    'If you ticked the upcoming projects box or tapped «Let me know», your name and email are not deleted on 31 January 2027: we keep them for that purpose until you unsubscribe and, at the latest, until 31 January 2028, when they are deleted automatically.',
    'Opinions and survey answers are kept until 31 January 2028, when they are deleted automatically.',
  ] },
  { h: 'How to unsubscribe', p: [`If you ticked the box, your welcome email has a one-click unsubscribe link; if you tapped «Let me know», it is in the confirmation email, and so will any news email we send you. You can also write to ${BRAND.contact}. When you unsubscribe we delete your name and email from the list, including every time you signed up. As proof, and until 31 January 2028, we only keep the dates you gave and withdrew your permission and the text you accepted.`] },
  { h: 'Children', p: ['If you are under 14, ask a parent or guardian to create the fireplace or leave the envelope for you.'] },
  { h: 'Cookies', p: ['We use no cookies or cross-site tracking tools. Your browser stores your language and access to your fireplace locally so you do not have to type the code every time. You can clear it with "Leave this fireplace" or in your browser settings.'] },
  { h: 'Your rights', p: [`You can ask to see, correct, delete or take your data, restrict or object to its use or withdraw your consent by writing to ${BRAND.contact}. We will reply within one month. If you think we have not respected your rights, you can complain to the Spanish Data Protection Agency (aepd.es).`] },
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
