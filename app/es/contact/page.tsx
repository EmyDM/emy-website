import BlockPhoto from "@/components/block-photo";
import { spanishMetadata } from "@/app/es/metadata";
import { Header, Footer } from "../chrome";
import ContactForm from "./form";
export const metadata = spanishMetadata(
  "/contact",
  "Contacto",
  "Contacte con el equipo de EMY para consultar cómo aplicar el modelo a su proceso o preparar un proyecto piloto.",
);
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="wrap">
            <div className="eyebrow">{"Contacto"}</div>
            <h1>{"Hablemos de cómo aplicar EMY"}</h1>
            <p className="lead">
              {
                "Describa el proceso, el objeto y los sistemas de origen. La solicitud se guardará para que el equipo del proyecto la revise. Evite incluir información confidencial o datos personales de terceros."
              }
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap split">
            <div>
              <div
                className="contact-messengers"
                aria-label="Servicios de mensajería"
              >
                <dl>
                  {["WhatsApp", "Telegram", "WeChat"].map((name) => (
                    <div className="contact-messenger" key={name}>
                      <dt>{name}:</dt>
                      <dd aria-label="Espacio para el número de teléfono">
                        <span className="contact-number-space" />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p style={{ marginTop: 28 }}>
                  <a
                    className="btn ghost"
                    href="https://astanahub.com/account/v2/company/22216/profile/activity/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Perfil de EMY en Astana Hub ↗"}
                  </a>
                </p>
              </div>
              <h2>{"Cuéntenos cómo funciona su proceso"}</h2>
              <p>
                {
                  "¿Qué cadena de eventos reconstruye hoy a mano? ¿En qué punto necesita verificar la procedencia de un registro, el fundamento de un evento o quién fue responsable de una actuación?"
                }
              </p>
              <p className="hint">
                {
                  "El correo profesional y el mensaje son obligatorios. El correo de notificaciones se habilitará cuando el equipo del proyecto confirme la dirección."
                }
              </p>
            </div>
            <ContactForm />
            <BlockPhoto name="cat" position="50% 30%" />
          </div>
        </section>
        <section className="section tint" aria-labelledby="qr-title">
          <div className="wrap contact-qr">
            <div>
              <div className="eyebrow">{"Compartir el proyecto"}</div>
              <h2 id="qr-title">{"Acceda a EMY con el código QR"}</h2>
              <p className="lead">
                {
                  "Escanee el código con la cámara del teléfono para abrir la portada en español."
                }
              </p>
              <p>
                {
                  "Puede guardar el código QR para una tarjeta de presentación, una presentación de diapositivas o un mensaje."
                }
              </p>
              <div className="contact-qr-actions">
                <a
                  className="btn"
                  href="/share/emy-website-qr-es.png"
                  download="EMY-QR.png"
                >
                  {"Descargar el código QR en PNG"}
                </a>
                <a
                  className="btn ghost"
                  href="/share/emy-website-qr-es.svg"
                  download="EMY-QR.svg"
                >
                  {"Descargar SVG para impresión"}
                </a>
              </div>
            </div>
            <figure>
              <a
                href="https://emymeta.com/es"
                aria-label="Abrir la portada de EMY en español"
              >
                <img
                  src="/share/emy-website-qr-es.png"
                  width="888"
                  height="888"
                  loading="lazy"
                  alt="Código QR que enlaza con la portada de EMY en español"
                />
              </a>
              <figcaption>emymeta.com/es</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
