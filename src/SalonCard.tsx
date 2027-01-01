import React from "react";
import { whatsappLink, type OwnApp } from "./data/catalog";

export default function SalonCard({ app }: { app: OwnApp }) {
  const salon = app.salon;
  if (!salon) return null;
  const asset = (path: string) => import.meta.env.BASE_URL + path;

  return (
    <article
      id="salon-estetica-pro"
      data-testid={`app-card-${app.id}`}
      data-filters={app.filters.join(" ")}
      className="salon-card rounded-3xl border border-line bg-white shadow-card transition hover:shadow-card-hover md:col-span-2"
      aria-labelledby="salon-estetica-pro-title"
    >
      <div className="salon-head">
        <img
          className="salon-icon"
          src={asset(salon.icon)}
          alt=""
          width={64}
          height={64}
        />
        <div>
          <div className="salon-badges">
            <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-bold text-violet">
              {app.categoryLabel}
            </span>
            <span className="salon-available rounded-full px-3 py-1 text-xs font-bold">
              {app.status}
            </span>
          </div>
          <h3 id="salon-estetica-pro-title" className="font-display text-ink">
            {app.name}
          </h3>
        </div>
      </div>

      <div className="salon-intro">
        <p className="salon-summary text-slate">{app.summary}</p>
        <ul className="salon-highlights">
          {app.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="salon-offer">
        <div className="salon-offer-heading">
          <h4 className="font-display text-ink">Pagás con Mercado Pago</h4>
          <p className="text-slate">
            Precios en pesos uruguayos. Suscripción mensual automática con
            tarjeta de crédito o saldo de Mercado Pago.
          </p>
        </div>
        <div className="salon-plans">
          {salon.plans.map((plan, index) => (
            <div
              className={`salon-plan ${index === 1 ? "salon-plan-pro" : ""}`}
              key={plan.name}
            >
              <div className="salon-plan-top">
                <h5 className="font-display text-ink">{plan.name}</h5>
                <p className="salon-price font-display text-violet">
                  {plan.price}
                  <span>/mes</span>
                </p>
              </div>
              <p className="salon-plan-description text-slate">
                {plan.description}
              </p>
              <ul className="salon-plan-features text-slate">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="salon-actions">
          <div className="salon-trial">
            <p className="text-ink">
              <strong>30 días gratis sin tarjeta</strong>
            </p>
            <p className="text-slate">
              Durante la prueba tenés todas las funciones de Salón Pro. Tus
              datos se conservan aunque no te suscribas.
            </p>
          </div>
          <div className="salon-buttons">
            <a
              href={salon.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand salon-button"
            >
              {app.ctaLabel}
            </a>
            <a
              href={whatsappLink(app.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="salon-button salon-button-secondary"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
        <p className="salon-support text-slate">
          Asesoramiento y soporte por WhatsApp.
        </p>
      </div>

      <figure className="salon-preview bg-violet-soft">
        <img
          src={asset(salon.screenshot)}
          alt={salon.screenshotAlt}
          width={520}
          height={1125}
          loading="lazy"
          decoding="async"
        />
        <figcaption>Vista de la app con datos de ejemplo</figcaption>
      </figure>
    </article>
  );
}
