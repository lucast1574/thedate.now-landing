"use client";

import { useState } from "react";
import { useTranslator } from "@/lib/i18n/react";
import ResponsiveCopy from "./responsive-copy";
import ShowcaseNotes from "./showcase-notes";
import Image from "next/image";
import Icon from "@/components/icon";
import catalog from "./template-preview-data.json";
export default function TemplateShowcase({ wedding }: { wedding: boolean }) {
  const i18n = useTranslator();
  const [active, setActive] = useState(1);

  const kind = wedding ? "wedding" : "general",
    templates = catalog.templates.filter((t) => t.kind === kind);
  const choices = wedding
    ? [
        "wedding-flyer-polaroid",
        "wedding-flyer-cinematic",
        "wedding-flyer-landscape",
      ]
    : [
        "general-flyer-polaroid",
        "general-flyer-cinematic",
        "general-flyer-landscape",
      ];
  const selected = choices.map(
    (id, n) => templates.find((t) => t.id === id) || templates[n],
  );
  const base = wedding ? "shell" : "party-shell";
  return (
    <section className={`product-templates ${base}`} id="plantillas">
      <header>
        <div>
          <h2>
            {wedding ? (
              <ResponsiveCopy mobile="Una historia. Su estilo.">
                {i18n("Una historia. Su propio estilo.")}
              </ResponsiveCopy>
            ) : (
              <ResponsiveCopy mobile="Tu plan tiene su estilo.">
                {i18n("Tu plan tiene su propio estilo.")}
              </ResponsiveCopy>
            )}
          </h2>
          <p>
            {wedding ? (
              <ResponsiveCopy mobile="24 diseños en seis colecciones. Adornos, letras y fotos que pueden hacer suyos.">
                {i18n(
                  "Jardines botánicos, lazos románticos y detalles de gala. 24 diseños en seis colecciones, con adornos editables y composiciones que acompañan su historia de principio a fin.",
                )}
              </ResponsiveCopy>
            ) : (
              <ResponsiveCopy mobile="24 diseños en seis colecciones. Cambia las letras, mueve los adornos y encuadra tus fotos.">
                {i18n(
                  "Fiesta gráfica, composiciones editoriales y noches de gala. 24 diseños en seis colecciones para cumpleaños y encuentros. Cambia las letras, mueve los adornos y encuadra tus fotos.",
                )}
              </ResponsiveCopy>
            )}
          </p>
        </div>
        <a
          href={
            wedding
              ? "/plantillas-invitaciones-de-boda"
              : "/plantillas-invitaciones-para-eventos"
          }
        >
          {i18n("Conocer las plantillas")} <Icon name="arrow" />
        </a>
      </header>
      <figure className="template-theatre">
        <div className="template-stage" aria-hidden="true">
          {selected.map((template, index) => (
            <div
              className="showcase-invitation"
              key={template.id}
              data-position={
                (index - active + selected.length) % selected.length
              }
            >
              <Image
                unoptimized
                src={template.image}
                alt=""
                width={template.width}
                height={template.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
        <div
          className="showcase-template-selector"
          role="group"
          aria-label={i18n("Plantillas")}
        >
          {selected.map((template, index) => (
            <button
              key={template.id}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {i18n(template.name)}
            </button>
          ))}
        </div>
        <figcaption>
          {i18n(
            "Composiciones del catálogo real. Nombres de ejemplo; cada persona elige sus fotografías.",
          )}
        </figcaption>
      </figure>
      <ShowcaseNotes />
    </section>
  );
}
