import StudioEntry from "../studio-entry";
import { useTranslator } from "@/lib/i18n/react";
import Icon from "@/components/icon";
export default function GeneralExperience() {
  const i18n = useTranslator();

  return (
    <section className="festival-control party-shell">
      <div>
        <p>{i18n("Del chat al encuentro")}</p>
        <h2>
          {i18n("Menos «¿a qué hora?».")} <br />
          {i18n("Más «allá nos vemos».")}
        </h2>
        <p>
          {i18n(
            "La fecha, la ubicación y los detalles viven en tu invitación. Tus invitados encuentran el plan y tú puedes seguir las confirmaciones en un solo lugar.",
          )}
        </p>
        <StudioEntry className="party-link" product="general">
          {i18n("Abrir mi espacio")} <Icon name="external" />
        </StudioEntry>
      </div>
      <div className="festival-tools">
        <article>
          <Icon name="layout" />
          <h3>{i18n("Un diseño con tu ritmo")}</h3>
          <p>
            {i18n(
              "Plantillas, fotos y un editor para personalizar cada parte de tu invitación.",
            )}
          </p>
        </article>
        <article>
          <Icon name="users" />
          <h3>{i18n("Tu gente, bien organizada")}</h3>
          <p>
            {i18n(
              "Gestiona invitados, acompañantes y cupos cuando habilites tu evento.",
            )}
          </p>
        </article>
        <article>
          <Icon name="table" />
          <h3>{i18n("Cada quien en su lugar")}</h3>
          <p>
            {i18n(
              "Organiza mesas y consulta quién confirmó para preparar el encuentro.",
            )}
          </p>
        </article>
      </div>
    </section>
  );
}
