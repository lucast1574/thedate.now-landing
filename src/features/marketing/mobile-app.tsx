"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "@/components/icon";
import { useTranslator } from "@/lib/i18n/react";

const apps = {
  event: {
    name: "The Date",
    image: "the-date",
    appStore: "https://apps.apple.com/us/app/the-date/id6829601061",
    googlePlay: "https://play.google.com/store/apps/details?id=now.thedate.app",
  },
  wedding: {
    name: "Save the Date",
    image: "save-the-date",
    appStore:
      "https://apps.apple.com/us/app/save-the-date-invitaciones/id6829602406",
    googlePlay:
      "https://play.google.com/store/apps/details?id=now.thedate.save",
  },
};

const screens = [
  {
    id: "confirmations",
    label: "Confirmaciones",
    icon: "users",
    description:
      "Revisa quién confirmó, quién está pendiente y las respuestas de tus invitados.",
  },
  {
    id: "gifts",
    label: "Regalos",
    icon: "lucide:gift",
    description:
      "Consulta los regalos de tu lista y cuáles ya reservaron tus invitados.",
  },
  {
    id: "messages",
    label: "Mensajes",
    icon: "messages",
    description: "Lee y responde los mensajes de WhatsApp de tus invitados.",
  },
  {
    id: "account",
    label: "Tu cuenta",
    icon: "user",
    description: "Consulta tu perfil y ajusta tus preferencias desde la app.",
  },
] as const;

const screenInterval = 3_200;
const visibleThreshold = 0.25;

export default function MobileApp({ wedding = false }: { wedding?: boolean }) {
  const i18n = useTranslator();
  const app = apps[wedding ? "wedding" : "event"];
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const phoneRef = useRef<HTMLDivElement>(null);
  const screen = screens[active];

  useEffect(() => {
    const phone = phoneRef.current;
    const preview = phone?.parentElement;
    if (!phone || !preview || manual || !("IntersectionObserver" in window))
      return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let interval: number | undefined;

    const syncPlayback = () => {
      window.clearInterval(interval);
      const playing = inView && !document.hidden && !reducedMotion.matches;
      phone.toggleAttribute("data-autoplay", playing);
      if (playing) {
        interval = window.setInterval(() => {
          setActive((current) => (current + 1) % screens.length);
        }, screenInterval);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= visibleThreshold;
        if (inView) phone.setAttribute("data-in-view", "");
        syncPlayback();
      },
      { threshold: visibleThreshold },
    );
    observer.observe(preview);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      window.clearInterval(interval);
      phone.removeAttribute("data-autoplay");
    };
  }, [manual]);

  return (
    <section id="app" className="mobile-app" aria-labelledby="mobile-app-title">
      <div
        className={"mobile-app-layout " + (wedding ? "shell" : "party-shell")}
      >
        <div className="mobile-app-copy">
          <div className="mobile-app-intro">
            <p className="mobile-app-brand">
              {i18n("{v0} para iPhone y Android", { v0: app.name })}
            </p>
            <h2 id="mobile-app-title">
              {wedding
                ? i18n("Tu boda en el bolsillo")
                : i18n("Tu evento en el bolsillo")}
            </h2>
            <p>
              {i18n(
                "Revisa confirmaciones y regalos, y responde a tus invitados desde la app.",
              )}
            </p>
          </div>
          <div
            className="mobile-app-selector"
            role="group"
            aria-label={i18n("Explora la app móvil")}
            onFocus={() => setManual(true)}
          >
            {screens.map(({ id, label, icon }, index) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === index}
                aria-controls="mobile-app-preview"
                onClick={() => {
                  setManual(true);
                  setActive(index);
                }}
              >
                <Icon name={icon} />
                <span>{i18n(label)}</span>
                <Icon name="arrow" />
              </button>
            ))}
          </div>
          <div className="mobile-app-links">
            {[
              { store: "App Store", url: app.appStore },
              { store: "Google Play", url: app.googlePlay },
            ].map(({ store, url }) => (
              <a
                key={store}
                href={url}
                aria-label={i18n("Descargar {v0} en {v1}", {
                  v0: app.name,
                  v1: store,
                })}
              >
                <span>
                  <small>{i18n("Descárgala en")}</small>
                  <strong>{store}</strong>
                </span>
                <Icon name="external" />
              </a>
            ))}
          </div>
        </div>

        <figure className="mobile-app-visual" id="mobile-app-preview">
          <div
            className="mobile-app-phone"
            data-screen={screen.id}
            ref={phoneRef}
          >
            <div className="mobile-app-screen">
              {screens.map(({ id, label }, index) => (
                <Image
                  key={id}
                  unoptimized
                  src={`/previews/mobile/${app.image}${index === 0 ? "" : `-${id}`}.webp`}
                  alt={i18n("Pantalla de {v0} en {v1}", {
                    v0: i18n(label),
                    v1: app.name,
                  })}
                  aria-hidden={active !== index}
                  data-position={
                    index === active
                      ? "current"
                      : index < active
                        ? "before"
                        : "after"
                  }
                  width={600}
                  height={1301}
                />
              ))}
            </div>
          </div>
          <figcaption aria-live={manual ? "polite" : "off"}>
            <strong>{i18n(screen.label)}</strong>
            <p className="mobile-app-description">{i18n(screen.description)}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
