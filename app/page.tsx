import Image from "next/image";
import AppBar from "../components/AppBar";
import Section from "../components/Section";
import ContactForm from "../components/ContactForm";
import { IconBolt, IconClock, IconFlame, IconShield, IconSnow } from "../components/Icons";

function Badge(props: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-700">
      {props.children}
    </div>
  );
}

function Card(props: { title: string; text: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md p-5 shadow-sm">
      <div className="flex items-start gap-3">
        {props.icon ? (
          <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            {props.icon}
          </div>
        ) : null}
        <div>
          <div className="text-base font-semibold">{props.title}</div>
          <div className="mt-2 text-sm text-slate-600">{props.text}</div>
        </div>
      </div>
    </div>
  );
}

function PriceCard(props: { title: string; price: string; points: string[]; highlight?: boolean }) {
  return (
    <div
      className={[
        "rounded-2xl border p-6 shadow-sm",
        props.highlight ? "border-slate-900 bg-white" : "border-slate-200/70 bg-white/70 backdrop-blur-md",
      ].join(" ")}
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-lg font-semibold">{props.title}</div>
          <div className="mt-1 text-sm text-slate-600">Typical pricing</div>
        </div>
        <div className="text-2xl font-semibold">{props.price}</div>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-700">
        {props.points.map((p) => (
          <div key={p} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-900" />
            <span>{p}</span>
          </div>
        ))}
      </div>

      <a href="#contact" className={["mt-5 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold",
        props.highlight ? "bg-slate-900 text-white hover:bg-slate-800" : "border border-slate-200 bg-white hover:bg-slate-50"
      ].join(" ")}>
        Get exact quote
      </a>
    </div>
  );
}

function FaqItem(props: { q: string; a: string }) {
  return (
    <details className="group rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md p-5 shadow-sm">
      <summary className="cursor-pointer list-none font-semibold text-slate-900 flex items-center justify-between gap-3">
        <span>{props.q}</span>
        <span className="text-slate-500 group-open:rotate-45 transition-transform">+</span>
      </summary>
      <div className="mt-3 text-sm text-slate-600">{props.a}</div>
    </details>
  );
}

export default function Page() {
  return (
    <main id="top" className="min-h-screen">
      <AppBar />

      <div className="pt-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 py-10 md:grid-cols-2">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>Chicago, IL</Badge>
                <Badge>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Same day service
                </Badge>
                <Badge>Residential + Commercial</Badge>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                Heating and cooling that feels effortless
              </h1>

              <p className="mt-4 text-slate-600">
                Fast diagnostics, clean work, and clear pricing. From furnace repairs to AC installs,
                we help Chicago homes and businesses stay comfortable year-round.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                  Request a quote
                </a>
                <a href="#services" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                  View services
                </a>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-slate-700">
                <div className="rounded-xl border border-slate-200 bg-white/70 p-3">Licensed techs</div>
                <div className="rounded-xl border border-slate-200 bg-white/70 p-3">24/7 emergency</div>
                <div className="rounded-xl border border-slate-200 bg-white/70 p-3">Free estimate</div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 backdrop-blur-md shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-emerald-500/10" />
              <div className="relative p-4">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hvac-image.jpg"
                    alt="HVAC technician in Chicago"
                    width={1200}
                    height={900}
                    className="h-[320px] w-full object-cover md:h-[420px]"
                    priority
                  />
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-700">
                    Furnace repair
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-700">
                    AC install
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-700">
                    Air quality
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 grid gap-4 md:grid-cols-4">
            <Card title="Fast diagnostics" text="We arrive prepared to fix most issues on the first visit." icon={<IconBolt />} />
            <Card title="Transparent pricing" text="Clear estimate before the work starts. No surprises." icon={<IconShield />} />
            <Card title="On-time arrival" text="Text updates and arrival window so you can plan your day." icon={<IconClock />} />
            <Card title="Warranty support" text="Parts and labor support with documented service history." icon={<IconShield />} />
          </div>
        </div>

        <Section
          id="services"
          title="Services"
          subtitle="Everything you need for home and business comfort."
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card title="Heating repair" text="Furnaces, thermostats, heat pumps. Diagnostics and repair." icon={<IconFlame />} />
              <Card title="AC repair" text="No cooling, leaks, frozen coils. Quick fix with clear report." icon={<IconSnow />} />
              <Card title="Installation" text="New HVAC systems, sizing, replacement, and commissioning." icon={<IconBolt />} />
              <Card title="Maintenance" text="Seasonal tune-ups, filter replacement, efficiency checks." icon={<IconClock />} />
              <Card title="Air quality" text="Humidifiers, purifiers, duct assessment and recommendations." icon={<IconShield />} />
              <Card title="Commercial HVAC" text="Rooftop units, service plans, emergency response." icon={<IconShield />} />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl overflow-hidden border border-slate-200/70 bg-white/70 backdrop-blur-md shadow-sm">
                <Image src="/images/about-banner-image.webp" alt="Technician at work" width={1200} height={800} className="h-64 w-full object-cover" />
                <div className="p-6">
                  <div className="text-lg font-semibold">Maintenance plans</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Extend equipment life and lower energy bills. We offer seasonal checkups, priority scheduling, and discounts on repairs.
                  </div>
                  <a href="#contact" className="mt-4 inline-flex rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50">
                    Ask about plans
                  </a>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-200/70 bg-white/70 backdrop-blur-md shadow-sm">
                <Image src="/images/hvac-image.jpg" alt="Furnace system" width={1200} height={800} className="h-64 w-full object-cover" />
                <div className="p-6">
                  <div className="text-lg font-semibold">System replacement</div>
                  <div className="mt-2 text-sm text-slate-600">
                    We help you choose the right system size and efficiency level for Chicago winters and summers, then install it cleanly.
                  </div>
                  <a href="#pricing" className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                    See typical pricing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="why"
          title="Why us"
          subtitle="Simple process, transparent communication, and quality work."
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card title="Clean work" text="Protection for floors, shoe covers, and cleanup after the job." icon={<IconShield />} />
              <Card title="Clear options" text="We explain the problem and show repair vs replacement choices." icon={<IconBolt />} />
              <Card title="Trusted in Chicago" text="Repeat customers and long-term service plans." icon={<IconClock />} />
            </div>

            <div className="mt-8 rounded-3xl border border-slate-200/70 bg-white/70 backdrop-blur-md p-6 shadow-sm">
              <div className="grid gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <div className="text-lg font-semibold">Service area</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Chicago and nearby suburbs. If you are not sure, send your ZIP code in the form and we will confirm.
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-700">
                    <div className="rounded-xl border border-slate-200 bg-white/70 p-3">Downtown</div>
                    <div className="rounded-xl border border-slate-200 bg-white/70 p-3">Lincoln Park</div>
                    <div className="rounded-xl border border-slate-200 bg-white/70 p-3">Wicker Park</div>
                    <div className="rounded-xl border border-slate-200 bg-white/70 p-3">West Loop</div>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <Image src="/images/hvac-image.jpg" alt="Service van" width={1200} height={800} className="h-64 w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="pricing"
          title="Typical pricing"
          subtitle="These are common ranges. Exact price depends on diagnostics and parts."
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-4 md:grid-cols-3">
              <PriceCard
                title="Diagnostic visit"
                price="$79 - $129"
                points={[
                  "Full system check",
                  "Clear explanation",
                  "Quote before repair",
                ]}
              />
              <PriceCard
                title="Common repairs"
                price="$150 - $650"
                points={[
                  "Capacitors, igniters, sensors",
                  "Thermostat troubleshooting",
                  "Most parts on the truck",
                ]}
                highlight
              />
              <PriceCard
                title="New install"
                price="$3,500+"
                points={[
                  "Sizing and recommendations",
                  "Clean install and testing",
                  "Efficiency options",
                ]}
              />
            </div>

            <div className="mt-4 text-xs text-slate-500">
              Replace these numbers with your real pricing. They are placeholders.
            </div>
          </div>
        </Section>

        <Section
          id="faq"
          title="FAQ"
          subtitle="Quick answers to common questions."
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-3 md:grid-cols-2">
              <FaqItem q="Do you offer same-day service?" a="Often yes. Send your details and we will confirm the earliest window available." />
              <FaqItem q="Do you work with commercial HVAC?" a="Yes. Rooftop units, service plans, and emergency response for small and mid-size businesses." />
              <FaqItem q="What brands do you service?" a="Most major brands. If you share model/serial info, we can prepare parts faster." />
              <FaqItem q="How fast do you respond?" a="We usually respond quickly during business hours. For emergencies, call directly." />
            </div>
          </div>
        </Section>

        <Section
          id="contact"
          title="Get a quote"
          subtitle="Leave your contacts and describe the issue. We will reply soon."
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md p-6 shadow-sm">
                <div className="text-lg font-semibold">Contact details</div>
                <div className="mt-3 grid gap-2 text-sm text-slate-700">
                  <div>Phone: <a className="font-semibold" href="tel:+13125551234">(312) 555-1234</a></div>
                  <div>Email: <a className="font-semibold" href="mailto:hello@ondothvac.com">hello@ondothvac.com</a></div>
                  <div>Service area: Chicago and nearby suburbs</div>
                  <div>Hours: Mon-Sat, 8:00-19:00</div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
                  Emergency service: call and we will advise next steps.
                </div>

               <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
  <iframe
    title="Chicago map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d190255.50232089605!2d-87.89668641809499!3d41.83384858181037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2c3cd0f4cbed%3A0xafe0a6ad09c0c000!2z0KfQuNC60LDQs9C-LCDQmNC70LvQuNC90L7QudGBLCDQodCo0JA!5e0!3m2!1sen!2sus!4v1766684732750!5m2!1sen!2sus"
    className="h-56 w-full"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>

              </div>

              <ContactForm />
            </div>
          </div>
        </Section>

        <footer className="border-t border-slate-200/70 py-10">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-600">
                © {new Date().getFullYear()} On-Dot HVAC. All rights reserved.
              </div>
              <div className="text-sm text-slate-600">
                <a className="hover:text-slate-900" href="#top">Back to top</a>
              </div>
            </div>
          </div>
        </footer>

        <a
          href="tel:+13125551234"
          className="sm:hidden fixed bottom-4 left-4 right-4 z-50 rounded-2xl bg-slate-900 px-5 py-4 text-center text-sm font-semibold text-white shadow-lg hover:bg-slate-800"
        >
          Call now (312) 555-1234
        </a>
      </div>
    </main>
  );
}
