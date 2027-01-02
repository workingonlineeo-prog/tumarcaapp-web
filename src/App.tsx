import React from "react";
import SalonCard from "./SalonCard";
import {
  site as d,
  navLinks as f,
  appFilters as p,
  ownApps as m,
  recommended as h,
  customNeeds as g,
  customSteps as _,
  faqs as v,
  heroBadges as se,
  isPlaceholderWhatsapp,
  whatsappLink,
  hasHotmartLink,
  type AppFilterId,
} from "./data/catalog";

function AppsSection() {
  let [e, t] = React.useState(`todas`),
    n = React.useMemo(
      () => (e === `todas` ? m : m.filter((t) => t.filters.includes(e as AppFilterId))),
      [e],
    );
  return (
    <section id="apps" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
          Apps propias
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Apps y PWAs propias
            </h2>
            <p className="mt-3 text-base leading-7 text-slate">
              Aplicaciones pensadas para el celular: se instalan, se usan en el
              día a día y más adelante también pueden llegar como apps nativas
              para iPhone y Android. Para salones y estética, jardinería,
              técnicos y servicios a domicilio, finanzas personales y del
              negocio, y stock de comercios.
            </p>
          </div>
        </div>
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar apps por categoría"
        >
          {p.map((n) => {
            let r = e === n.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={r}
                data-testid={`filter-${n.id}`}
                onClick={() => t(n.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${r ? `bg-ink text-white` : `border border-line bg-white text-slate hover:border-ink hover:text-ink`}`}
                key={n.id}
              >
                {n.label}
              </button>
            );
          })}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {n.map((e) =>
            e.salon ? (
              <SalonCard app={e} key={e.id} />
            ) : (
            <article
              data-testid={`app-card-${e.id}`}
              data-filters={e.filters.join(` `)}
              className={`rounded-3xl border border-line bg-white p-6 shadow-card transition hover:shadow-card-hover ${e.featured ? `md:col-span-2 lg:p-8` : ``}`}
              key={e.id}
            >
              <div
                className={`grid gap-6 ${e.featured ? `lg:grid-cols-[1.2fr_0.8fr] lg:items-center` : ``}`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-bold text-violet">
                      {e.categoryLabel}
                    </span>
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-slate">
                      {e.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                    {e.name}
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-slate">
                    {e.summary}
                  </p>
                  <ul
                    className={`mt-5 grid gap-2 ${e.featured ? `sm:grid-cols-2` : ``}`}
                  >
                    {e.highlights.map((e) => (
                      <li
                        className="flex gap-2 text-sm leading-6 text-slate"
                        key={e}
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet"
                          aria-hidden="true"
                        />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                  {hasHotmartLink(e.hotmartUrl) ? (
                    <a
                      href={e.hotmartUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition hover:btn-brand-hover"
                    >
                      Ver en Hotmart
                    </a>
                  ) : (
                    <a
                      href={whatsappLink(e.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition hover:btn-brand-hover"
                    >
                      {e.ctaLabel}
                    </a>
                  )}
                </div>
                {e.featured ? (
                  <div className="rounded-3xl bg-paper p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet">
                      Vista de la app
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-white p-3 shadow-sm">
                        <p className="text-[11px] font-semibold text-muted">
                          Neto del día
                        </p>
                        <p className="mt-1 font-display text-xl font-bold text-ink">
                          $U 8.450
                        </p>
                      </div>
                      <div className="rounded-2xl bg-ink-raised p-3 text-white">
                        <p className="text-[11px] font-semibold text-white/70">
                          Comisión salón
                        </p>
                        <p className="mt-1 font-display text-xl font-bold">
                          $U 2.180
                        </p>
                      </div>
                    </div>
                    <div className="mt-2.5 rounded-2xl bg-violet-soft p-3">
                      <p className="text-xs font-bold text-violet">
                        Reporte listo
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        PNG y PDF para WhatsApp
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function CustomSection() {
  let [e, t] = React.useState(`app`),
    [n, r] = React.useState(``),
    i = React.useMemo(
      () =>
        (function (e, t) {
          let n = g.find((t) => t.id === e) ?? g[0];
          return `Hola Esteban, tengo ${t.trim() || `mi negocio`}. Necesito ${n.whatsappLabel}. Quiero un presupuesto a medida con Tu Marca App.`;
        })(e, n),
      [e, n],
    ),
    a = React.useMemo(() => whatsappLink(i), [i]);
  return (
    <section id="a-medida" className="bg-ink py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
          A medida
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Soluciones digitales a medida
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">
          Si tu salón, tu servicio de jardinería, tu trabajo técnico, tu
          comercio o tus finanzas necesitan una app, una web o un catálogo con
          WhatsApp, lo armamos con tu marca y lo ves funcionando en el celular
          antes de lanzarlo.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {_.map((e) => (
            <li
              className="rounded-3xl border border-white/10 bg-ink-raised p-5"
              key={e.n}
            >
              <span className="btn-brand inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold">
                {e.n}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{e.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/70">{e.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 rounded-3xl bg-white p-6 text-ink shadow-card sm:p-8">
          <h3 className="font-display text-2xl font-bold">
            Armá tu consulta en un minuto
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate">
            Elegí qué necesitás, escribí el tipo de negocio y te preparamos el
            mensaje de WhatsApp.
          </p>
          <fieldset className="mt-6">
            <legend className="text-sm font-bold text-ink">
              ¿Qué necesitás?
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {g.map((n) => {
                let r = e === n.id;
                return (
                  <button
                    type="button"
                    data-testid={`need-${n.id}`}
                    aria-pressed={r}
                    onClick={() => t(n.id)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-bold transition ${r ? `border-violet bg-violet-soft text-ink` : `border-line bg-paper text-slate hover:border-ink`}`}
                    key={n.id}
                  >
                    {n.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <label
            className="mt-5 block text-sm font-bold text-ink"
            htmlFor="tipo-negocio"
          >
            ¿Qué tipo de negocio tenés?
          </label>
          <input
            id="tipo-negocio"
            data-testid="business-type"
            value={n}
            onChange={(e) => r(e.target.value)}
            placeholder="Ejemplo: salón de uñas, jardinería, técnico, almacén"
            className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none ring-violet/30 placeholder:text-muted focus:border-violet focus:ring-4"
          />
          <div className="mt-5 rounded-2xl bg-paper p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
              Mensaje listo
            </p>
            <p
              data-testid="whatsapp-preview"
              className="mt-2 text-sm leading-6 text-slate"
            >
              {i}
            </p>
          </div>
          <a
            href={a}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-quote-link"
            className="btn-brand mt-5 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold transition hover:btn-brand-hover sm:w-auto"
          >
            Pedir presupuesto por WhatsApp
          </a>
          {isPlaceholderWhatsapp() ? (
            <p className="mt-3 text-xs leading-5 text-muted">
              El número de WhatsApp se configura en el catálogo del sitio. El
              mensaje ya queda armado con lo que elegiste.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  let [e, t] = React.useState(0);
  return (
    <section id="preguntas" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
          Preguntas
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Lo que más nos consultan
        </h2>
        <div className="mt-8 space-y-3">
          {v.map((n, r) => {
            let i = e === r;
            return (
              <article
                className="rounded-2xl border border-line bg-white shadow-sm"
                key={n.q}
              >
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-ink"
                    aria-expanded={i}
                    onClick={() => t(i ? -1 : r)}
                  >
                    {n.q}
                    <span aria-hidden="true" className="text-violet">
                      {i ? `−` : `+`}
                    </span>
                  </button>
                </h3>
                {i ? (
                  <p className="px-5 pb-5 text-sm leading-6 text-slate">
                    {n.a}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LogoMark({ className = `h-9 w-9` }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#0B0A14" />
      <rect x="8.5" y="8.5" width="10" height="10" rx="3" fill="#7C3AED" />
      <rect x="21.5" y="8.5" width="10" height="10" rx="3" fill="#A78BFA" />
      <rect x="8.5" y="21.5" width="10" height="10" rx="3" fill="#8B5CF6" />
      <rect x="21.5" y="21.5" width="10" height="10" rx="3" fill="#F3EEFF" />
    </svg>
  );
}

var ie = new Date().getFullYear();

function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <LogoMark />
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              {d.name}
            </p>
            <a
              href={d.url}
              className="text-sm font-semibold text-slate hover:text-ink"
            >
              {d.domain}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a
            href={d.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-violet hover:text-violet-hover"
          >
            Instagram {d.instagramHandle}
          </a>
          <p className="text-muted">
            © {ie} {d.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-5 sm:px-6">
        <p className="text-[11px] leading-5 text-muted">
          Algunos enlaces a herramientas externas pueden ser de afiliado, sin
          costo extra para vos.
        </p>
      </div>
    </footer>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px]">
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-violet/15 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[2.2rem] border border-ink-raised bg-ink p-2.5 shadow-2xl">
        <div className="overflow-hidden rounded-[1.7rem] bg-paper">
          <div className="flex items-center justify-between bg-white px-5 pb-2 pt-3 text-[11px] font-semibold text-slate">
            <span>9:41</span>
            <span className="h-4 w-20 rounded-full bg-ink" aria-hidden="true" />
            <span>100%</span>
          </div>
          <div className="space-y-3 px-4 pb-5 pt-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet">
                  Salón Aurora
                </p>
                <h3 className="font-display text-xl font-semibold text-ink">
                  Caja de hoy
                </h3>
                <p className="text-xs text-muted">
                  Sábado 27 · listo para cerrar
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                Sin internet
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <article className="rounded-2xl bg-white p-3 shadow-card">
                <p className="text-[11px] font-semibold text-muted">
                  Neto del día
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  $U 8.450
                </p>
                <p className="mt-1 text-[11px] text-emerald-700">
                  Ingresos − gastos
                </p>
              </article>
              <article className="rounded-2xl bg-ink-raised p-3 text-white shadow-card">
                <p className="text-[11px] font-semibold text-white/70">
                  Comisión salón
                </p>
                <p className="mt-1 font-display text-2xl font-bold">$U 2.180</p>
                <p className="mt-1 text-[11px] text-white/70">
                  Cálculo automático
                </p>
              </article>
            </div>
            <div className="rounded-2xl border border-line bg-white p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate">Ingresos</span>
                <span className="font-bold text-ink">$U 12.400</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-slate">Gastos</span>
                <span className="font-bold text-ink">$U 3.950</span>
              </div>
            </div>
            <div className="rounded-2xl bg-violet-soft p-3">
              <p className="text-xs font-bold text-violet">Reporte del día</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Listo para mandar por WhatsApp
              </p>
              <div className="mt-2 flex gap-2">
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm">
                  PNG
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm">
                  PDF
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs shadow-sm">
                <span className="font-semibold text-ink">Corte + brushing</span>
                <span className="font-bold text-slate">$U 1.800</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs shadow-sm">
                <span className="font-semibold text-ink">Color completo</span>
                <span className="font-bold text-slate">$U 3.200</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_right,_#f3eeff,_transparent_55%)]" />
      <div className="hero-layout relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-20">
        <div className="hero-copy">
          <p className="inline-flex rounded-full bg-violet-soft px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-violet">
            SOLUCIONES DIGITALES PARA OFICIOS, SERVICIOS, COMERCIOS Y FINANZAS
          </p>
          <h1 className="mt-4 max-w-xl font-display text-[2.15rem] font-bold leading-[1.08] tracking-tight text-ink sm:mt-5 sm:text-5xl lg:text-[3.4rem]">
            Apps listas para instalar, herramientas elegidas y desarrollo a
            medida para tu rubro.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate sm:mt-5 sm:text-lg">
            En Tu Marca App encontrás aplicaciones propias para iPhone y
            Android, cursos y herramientas que recomendamos, y soluciones a
            medida. Para estética y salones, jardineros, técnicos de
            mantenimiento, economía personal y de negocios, stock y ventas de
            comercios.
          </p>
        </div>
        <div className="hero-actions">
          <div className="hero-salon">
            <a
              href="https://salon.tumarcaapp.com/?ref=web"
              className="btn-brand hero-salon-button rounded-full transition hover:btn-brand-hover"
            >
              <span>Probá Salón Estética Pro</span>
              <span aria-hidden="true">→</span>
            </a>
            <p className="hero-salon-subtitle">30 días gratis · sin tarjeta</p>
          </div>
          <div className="hero-secondary">
            <a
              href="#apps"
              className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-ink"
            >
              Explorar soluciones
            </a>
            <a
              href="#a-medida"
              className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-ink"
            >
              Pedir mi app a medida
            </a>
          </div>
        </div>
        <ul className="hero-badges flex flex-wrap gap-2">
          {se.map((e) => (
            <li
              className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-slate"
              key={e}
            >
              {e}
            </li>
          ))}
        </ul>
        <PhoneMockup />
      </div>
    </section>
  );
}

function SiteHeader() {
  let [e, t] = React.useState(!1);
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <LogoMark />
          <span className="truncate font-display text-lg font-semibold tracking-tight text-ink">
            {d.name}
          </span>
        </a>
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Secciones"
        >
          {f.map((e) => (
            <a
              href={e.href}
              className="text-sm font-semibold text-slate transition hover:text-ink"
              key={e.href}
            >
              {e.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#a-medida"
            className="btn-brand inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-bold shadow-sm transition hover:btn-brand-hover"
          >
            Pedir a medida
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
            aria-expanded={e}
            aria-controls="menu-movil"
            onClick={() => t((e) => !e)}
          >
            <span className="sr-only">{e ? `Cerrar menú` : `Abrir menú`}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              {e ? (
                <span className="text-lg leading-none">×</span>
              ) : (
                <>
                  <span className="block h-0.5 w-4 rounded-full bg-ink" />
                  <span className="block h-0.5 w-4 rounded-full bg-ink" />
                  <span className="block h-0.5 w-4 rounded-full bg-ink" />
                </>
              )}
            </span>
          </button>
        </div>
      </div>
      {e ? (
        <nav
          id="menu-movil"
          className="border-t border-line bg-white px-4 py-3 md:hidden"
          aria-label="Secciones en celular"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {f.map((e) => (
              <a
                href={e.href}
                className="rounded-xl px-3 py-3 text-base font-semibold text-ink hover:bg-paper"
                onClick={() => t(!1)}
                key={e.href}
              >
                {e.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function RecommendedSection() {
  return (
    <section id="recomendados" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
          Herramientas y cursos
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Recomendados para hacer crecer tu negocio
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate">
          Una selección de herramientas, plantillas y cursos para emprendedores,
          oficios, servicios y comercios. Cuando el enlace esté listo, el botón te lleva a Hotmart
          para ver el detalle y comprar con cobro seguro; mientras tanto, podés
          consultar por WhatsApp.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {h.map((e) => {
            let t = hasHotmartLink(e.hotmartUrl);
            return (
              <article
                data-testid={`affiliate-card-${e.id}`}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card"
                key={e.id}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-bold text-violet">
                    {e.category}
                  </span>
                  {e.isPlaceholder ? (
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-muted">
                      Ejemplo · espacio disponible
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate">
                  {e.audience}
                </p>
                <ul className="mt-4 space-y-2">
                  {e.benefits.map((e) => (
                    <li
                      className="flex gap-2 text-sm leading-6 text-slate"
                      key={e}
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet"
                        aria-hidden="true"
                      />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <p className="text-sm font-bold text-ink">{e.priceLabel}</p>
                  {t ? (
                    <a
                      href={e.hotmartUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand mt-3 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition hover:btn-brand-hover"
                    >
                      Ver en Hotmart
                    </a>
                  ) : (
                    <a
                      href={whatsappLink(e.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand mt-3 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition hover:btn-brand-hover"
                    >
                      {e.ctaLabel}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="min-h-svh bg-white text-ink">
      <a
        href="#apps"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <AppsSection />
        <RecommendedSection />
        <CustomSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
