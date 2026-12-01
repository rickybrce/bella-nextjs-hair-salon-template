import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import { ArrowRightIcon, StarIcon } from "@heroicons/react/20/solid";
import { ClockIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import ColorSwitcher from "@/template-kit/ColorSwitcher";
import CategorySwitcher from "@/template-kit/CategorySwitcher";
import SiteHeader from "@/template-kit/SiteHeader";
import Photo from "@/template-kit/Photo";
import Reveal from "@/template-kit/Reveal";
import SocialLinks from "@/template-kit/SocialIcons";
import BackToTop from "@/template-kit/BackToTop";
import CookiesCont from "@/template-kit/CooliesContainer";
import { hairSalonPalettes } from "@/template-kit/palettes";
import TemplateCredit from "@/template-kit/TemplateCredit";

// Font is self-hosted via @fontsource (see globals.css .font-display-playfair)
const display = { variable: "font-display-playfair" };

export type HairSalonContent = typeof import("@/content/template.json");

type Props = {
  content: HairSalonContent;
  locale: string;
};

const infoIcons: { [key: string]: typeof ClockIcon } = {
  clock: ClockIcon,
  phone: PhoneIcon,
  map: MapPinIcon,
};

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

function Logo({ c }: { c: HairSalonContent }) {
  return (
    <a href="#" className="flex flex-col leading-none">
      <span className="font-display text-3xl italic">{c.general.companyName}</span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] opacity-70">
        {c.general.companyTagline}
      </span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-accent" : "text-brand"}`}>
      <span className={`h-px w-10 ${light ? "bg-accent" : "bg-brand"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export default function HairSalon({ content: c, locale }: Props) {
  return (
    <ColorSwitcher palettes={hairSalonPalettes} label={c.general.colorPicker}>
      <div className={`${display.variable} bg-[#FAF7F2] text-neutral-900`}>
        <CategorySwitcher locale={locale} />
        <SiteHeader
          variant="overlay"
          logo={<Logo c={c} />}
          nav={c.nav}
          cta={c.cta}
          locale={locale}
          openLabel={c.general.open}
          closeLabel={c.general.close}
          fontClassName={display.variable}
        />
        <main>
          <Hero c={c} />
          <Services c={c} />
          <About c={c} />
          <Pricing c={c} />
          <Team c={c} />
          <Testimonials c={c} />
          <Gallery c={c} />
          <Booking c={c} />
        </main>
        <Footer c={c} />
        <BackToTop label={c.general.backToTop} />
        <CookiesCont locale={locale} />
      </div>
    </ColorSwitcher>
  );
}

function Hero({ c }: { c: HairSalonContent }) {
  const hero = c.hero;
  return (
    <section className="relative -mt-20 flex min-h-[min(100svh,60rem)] items-end overflow-hidden bg-neutral-900 text-white">
      <Photo src={hero.image} label={hero.imageLabel} tone="dark" priority className="absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-neutral-950/50" />
      <div className="relative mx-auto w-full max-w-[1920px] px-6 pb-10 pt-40 lg:px-8 lg:pb-14">
        <div className="max-w-4xl motion-safe:animate-fade-up">
          <Eyebrow light>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
            {hero.titleStart} <em className="text-accent">{hero.titleHighlight}</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/80">{hero.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={hero.primaryCta.url}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-on-accent transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              {hero.primaryCta.title}
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.url}
              className="inline-flex items-center rounded-full px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-white/40 backdrop-blur transition hover:bg-white/10"
            >
              {hero.secondaryCta.title}
            </a>
          </div>
        </div>
        <dl className="mt-16 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-3 motion-safe:animate-fade-up [animation-delay:200ms]">
          {hero.info.map((item) => {
            const Icon = infoIcons[item.icon] ?? ClockIcon;
            return (
              <div key={item.label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full ring-1 ring-white/30">
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-white/60">{item.label}</dt>
                  <dd className="mt-1 font-medium">{item.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

function Services({ c }: { c: HairSalonContent }) {
  const services = c.services;
  return (
    <section id={services.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>{services.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{services.title}</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-neutral-600 lg:justify-self-end">{services.description}</p>
        </Reveal>
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="group">
                <div className="overflow-hidden rounded-3xl">
                  <Photo
                    src={item.image}
                    label={item.imageLabel}
                    className="aspect-[3/4]"
                    imageClassName="transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl">
                    <span className="mr-2 text-sm text-brand">0{index + 1}</span>
                    {item.title}
                  </h3>
                  <span className="whitespace-nowrap text-sm font-semibold text-brand">{item.price}</span>
                </div>
                <p className="mt-3 leading-7 text-neutral-600">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ c }: { c: HairSalonContent }) {
  const about = c.about;
  return (
    <section id={about.id} className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <Reveal className="relative mx-auto w-full max-w-xl pb-16 pr-12 sm:pr-24">
          <Photo
            src={about.image1}
            label={about.image1Label}
            className="aspect-[4/5] rounded-[2rem]"
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
          <Photo
            src={about.image2}
            label={about.image2Label}
            className="absolute bottom-0 right-0 aspect-square w-1/2 rounded-[2rem] ring-8 ring-white"
            sizes="(min-width: 1024px) 20vw, 45vw"
          />
          <div className="absolute left-0 top-10 grid h-28 w-28 -translate-x-1/4 place-items-center rounded-full bg-brand text-center text-on-brand shadow-xl sm:h-32 sm:w-32">
            <div>
              <p className="font-display text-3xl">{about.badge.value}</p>
              <p className="text-xs uppercase tracking-widest">{about.badge.label}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">{about.title}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lg leading-8 text-neutral-600">
              {paragraph}
            </p>
          ))}
          <p className="mt-8 font-display text-3xl italic text-brand">{about.signature}</p>
          <p className="text-sm uppercase tracking-widest text-neutral-500">{about.signatureRole}</p>
          <dl className="mt-12 grid grid-cols-3 divide-x divide-neutral-900/10 border-y border-neutral-900/10">
            {about.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl">{stat.value}</dd>
                <dd className="mt-1 text-sm text-neutral-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Pricing({ c }: { c: HairSalonContent }) {
  const pricing = c.pricing;
  return (
    <section id={pricing.id} className="scroll-mt-20 bg-neutral-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="text-center">
          <div className="flex justify-center">
            <Eyebrow light>{pricing.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl">{pricing.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-x-20 gap-y-14 md:grid-cols-2">
          {pricing.categories.map((category, index) => (
            <Reveal key={category.title} delay={(index % 2) * 0.1}>
              <h3 className="font-display text-3xl italic text-accent">{category.title}</h3>
              <ul className="mt-6 space-y-4">
                {category.items.map((item) => (
                  <li key={item.name} className="flex items-baseline gap-4">
                    <span>{item.name}</span>
                    <span aria-hidden="true" className="flex-1 -translate-y-1 border-b border-dotted border-white/25" />
                    <span className="whitespace-nowrap font-semibold">{item.price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-white/50">{pricing.note}</p>
      </div>
    </section>
  );
}

function Team({ c }: { c: HairSalonContent }) {
  const team = c.team;
  return (
    <section id={team.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <Eyebrow>{team.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl">{team.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.members.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08}>
              <article className="group">
                <div className="relative overflow-hidden rounded-[2rem]">
                  <Photo
                    src={member.image}
                    label={member.imageLabel}
                    className="aspect-[3/4]"
                    imageClassName="transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition duration-500 group-hover:scale-x-100" />
                </div>
                <h3 className="mt-5 font-display text-2xl">{member.name}</h3>
                <p className="mt-1 text-sm uppercase tracking-widest text-brand">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ c }: { c: HairSalonContent }) {
  const testimonials = c.testimonials;
  return (
    <section className="bg-brand/5 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal className="text-center">
          <div className="flex justify-center">
            <Eyebrow>{testimonials.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl">{testimonials.title}</h2>
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <figure className="flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-neutral-900/5 sm:p-10">
                <div className="flex gap-1 text-brand" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarIcon key={star} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 font-display text-xl leading-relaxed">“{item.quote}”</blockquote>
                <figcaption className="mt-8 border-t border-neutral-900/10 pt-6">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-neutral-500">{item.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ c }: { c: HairSalonContent }) {
  const gallery = c.gallery;
  return (
    <section id={gallery.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{gallery.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">{gallery.title}</h2>
          </div>
          <a href={gallery.link.url} className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
            {gallery.link.title}
            <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {gallery.images.map((item, index) => (
            <Reveal key={index} delay={index * 0.05}>
              <div className="group overflow-hidden rounded-2xl">
                <Photo
                  src={item.image}
                  label={item.imageLabel}
                  className="aspect-square"
                  imageClassName="transition duration-700 group-hover:scale-110"
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking({ c }: { c: HairSalonContent }) {
  const booking = c.booking;
  return (
    <section id={booking.id} className="scroll-mt-20 px-3 pb-24 sm:px-6 sm:pb-32 lg:px-8">
      <Reveal className="relative isolate mx-auto max-w-[1920px] overflow-hidden rounded-[2.5rem] bg-brand px-6 py-20 text-center text-on-brand sm:px-12 lg:py-28">
        <div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-20 -z-10 h-[28rem] w-[28rem] rounded-full border border-white/20" />
        <div aria-hidden="true" className="absolute -bottom-24 -right-4 -z-10 h-[20rem] w-[20rem] rounded-full border border-white/20" />
        <h2 className="mx-auto max-w-3xl font-display text-4xl sm:text-6xl">{booking.title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 opacity-80">{booking.description}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a
            href={booking.cta.url}
            className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-neutral-900 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            {booking.cta.title}
          </a>
          <a href={tel(c.footer.phone)} className="text-left">
            <span className="block text-xs uppercase tracking-widest opacity-70">{booking.phoneLabel}</span>
            <span className="font-display text-2xl">{c.footer.phone}</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer({ c }: { c: HairSalonContent }) {
  const footer = c.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="bg-neutral-950 text-white/60">
      <div className="mx-auto grid max-w-[1920px] gap-12 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="text-white">
          <Logo c={c} />
          <p className="mt-6 max-w-xs text-sm leading-6 text-white/60">{footer.description}</p>
          <SocialLinks
            items={footer.social}
            className="mt-6 flex gap-3"
            linkClassName="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-accent hover:text-on-accent hover:ring-accent"
          />
        </div>
        <div>
          <h3 className="font-display text-xl text-white">{footer.hoursTitle}</h3>
          <dl className="mt-6 space-y-3 text-sm">
            {footer.hours.map((row) => (
              <div key={row.day} className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt>{row.day}</dt>
                <dd className="text-white">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="font-display text-xl text-white">{footer.contactTitle}</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPinIcon className="h-5 w-5 flex-none text-accent" aria-hidden="true" />
              {footer.address}
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="h-5 w-5 flex-none text-accent" aria-hidden="true" />
              <a href={tel(footer.phone)} className="transition hover:text-white">{footer.phone}</a>
            </li>
            <li className="flex gap-3">
              <EnvelopeIcon className="h-5 w-5 flex-none text-accent" aria-hidden="true" />
              <a href={`mailto:${footer.email}`} className="transition hover:text-white">{footer.email}</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl text-white">{footer.navTitle}</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {c.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition hover:text-white">{item.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1920px] px-6 py-8 text-xs lg:px-8">
          &copy; {year} {c.general.copyright}<TemplateCredit />
        </p>
      </div>
    </footer>
  );
}
