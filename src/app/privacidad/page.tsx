import Link from 'next/link';

export const metadata = { title: 'Privacidad · La chimenea de deseos' };

export default function Page() {
  return (
    <main className="center-card">
      <article className="card" style={{ width: 'min(680px, 100%)', lineHeight: 1.6, color: 'var(--muted)' }}>
        <Link href="/" className="link-btn">← Inicio</Link>
        <h1 className="h1" style={{ marginTop: 16 }}>Política de privacidad</h1>
        <p><strong>[BORRADOR: Patricia debe revisarlo y completar sus datos de contacto antes del lanzamiento.]</strong></p>
        <h2 className="label">Quién es la responsable</h2>
        <p>La chimenea de deseos es un proyecto personal de Patricia (@patriandart). Contacto: [correo de contacto].</p>
        <h2 className="label">Qué datos guardamos</h2>
        <p>Si creas una chimenea: tu nombre, tu correo y la pared que eliges. Si dejas un sobre: el nombre que escribes, tu deseo y cómo es tu sobre. No guardamos tu código privado tal cual: solo una huella que sirve para comprobarlo.</p>
        <h2 className="label">Para qué</h2>
        <p>Tu correo solo se usa para enviarte tu código y el enlace para volver a tu chimenea. Si marcas la casilla, también para contarte las próximas creaciones de @patriandart. Puedes pedir que dejemos de hacerlo cuando quieras.</p>
        <h2 className="label">Quién puede leer los deseos</h2>
        <p>Solo la persona dueña de la chimenea, con su código, a partir del 1 de enero de 2027 a las 00:00.</p>
        <h2 className="label">Dónde se guardan</h2>
        <p>En servidores de Supabase en la Unión Europea (París). La web se sirve con Vercel y los correos se envían con Resend.</p>
        <h2 className="label">Cuánto tiempo</h2>
        <p>[Propuesta: se borran todos los datos el 31 de enero de 2027.]</p>
        <h2 className="label">Tus derechos</h2>
        <p>Puedes pedir ver, corregir o borrar tus datos escribiendo a [correo de contacto]. También puedes reclamar ante la Agencia Española de Protección de Datos.</p>
      </article>
    </main>
  );
}
