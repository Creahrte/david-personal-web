"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Sparkles,
  Rocket,
  Wand2,
  Linkedin,
  Mail,
  Globe,
  Phone,
  GaugeCircle,
  Workflow,
  Shield,
  LineChart,
} from 'lucide-react';

// Motion variants for fade and stagger animations
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

/**
 * Hero section with parallax background and CTA buttons.
 */
function ParallaxHero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 400], [0, -60]);
  const y2 = useTransform(scrollY, [0, 400], [0, -120]);
  return (
    <div className="relative overflow-hidden">
      {/* soft blurred gradient blobs */}
      <motion.div
        style={{ y: y2 }}
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
      >
        <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full blur-3xl bg-gradient-to-br from-orange-500/40 via-amber-300/20 to-rose-500/20" />
        <div className="absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full blur-3xl bg-gradient-to-br from-slate-100/10 via-orange-400/20 to-amber-200/10" />
      </motion.div>
      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-10 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeIn} className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <Badge className="bg-white/10 text-white backdrop-blur border border-white/10">
                Marketing Estratégico
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80">
                Automatización
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80">
                Brand Positioning
              </Badge>
            </div>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Transformamos negocios en{' '}
              <span className="bg-gradient-to-r from-orange-300 via-amber-200 to-white bg-clip-text text-transparent">
                marcas
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Soy David Hortas, estratega de marketing para marcas premium. Conecto
              estrategia, contenido y campañas de alto impacto con sistemas de
              automatización que convierten visitas en ventas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Scroll to contact section */}
              <a href="#contact">
                <Button
                  size="lg"
                  className="group bg-white text-slate-900 hover:bg-white/90"
                >
                  Hablemos{' '}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </a>
              {/* Scroll to cases section */}
              <a href="#cases">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Ver casos
                </Button>
              </a>
              <div className="flex items-center gap-2 pl-2">
                <a
                  href="mailto:davidhortasgarcia@gmail.com"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/davidhortas"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://www.davidhortas.com"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                  aria-label="Web"
                >
                  <Globe className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y: y1 }} variants={fadeIn} className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-2 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(255,165,0,0.15),transparent_40%)]" />
              <div className="relative h-full w-full rounded-2xl bg-[url('https://images.unsplash.com/photo-1529336953121-a481d6402b51?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Simple stat card component used in the social proof section.
 */
function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="mt-1 text-sm text-white/60">{label}</div>
    </div>
  );
}

/**
 * Section title component with optional subtitle.
 */
function SectionTitle({ kicker, title, subtitle }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <motion.div
        variants={fadeIn}
        className="mb-3 text-xs uppercase tracking-[0.2em] text-white/60"
      >
        {kicker}
      </motion.div>
      <motion.h2
        variants={fadeIn}
        className="text-balance text-3xl font-bold text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeIn} className="mt-3 text-white/70">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

/**
 * Card used in cases section showing a project with tag, result and description.
 */
function CaseCard({ title, tag, result, description }) {
  return (
    <Card className="group relative overflow-hidden border-white/10 bg-white/5 backdrop-blur">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <Badge variant="outline" className="border-white/20 text-white/70">
            {tag}
          </Badge>
        </div>
        <CardTitle className="text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-white/70">{description}</p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
          <LineChart className="h-4 w-4" /> {result}
        </div>
      </CardContent>
      <div
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundImage: 'radial-gradient(600px 200px at 50% 0%, rgba(255,255,255,0.1), transparent)' }}
      />
    </Card>
  );
}

/**
 * Feature component used in the services section.
 */
function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="mt-1">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <div className="font-semibold text-white">{title}</div>
        <div className="mt-1 text-white/70">{desc}</div>
      </div>
    </div>
  );
}

/**
 * Main page component that composes all sections.
 */
export default function DavidHortasSite() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#0a0b0e] text-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0b0e]/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight">
            DAVID HORTAS
          </a>
          <nav className="hidden gap-6 text-sm text-white/70 sm:flex">
            <a href="#cases" className="hover:text-white">
              Casos
            </a>
            <a href="#services" className="hover:text-white">
              Servicios
            </a>
            <a href="#process" className="hover:text-white">
              Proceso
            </a>
            <a href="#about" className="hover:text-white">
              Sobre mí
            </a>
            <a href="#contact" className="hover:text-white">
              Contacto
            </a>
          </nav>
          {/* CTA button scrolls to contact */}
          <a href="#contact" className="hidden sm:inline-flex">
            <Button className="bg-white text-slate-900 hover:bg-white/90">
              Reserva una llamada
            </Button>
          </a>
        </div>
      </header>

      {/* HERO */}
      <div id="top" className="relative">
        <ParallaxHero />
      </div>

      {/* SOCIAL PROOF / STATS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat
            label="Sectores premium"
            value="Real Estate · Hospitality · Lifestyle"
          />
          <Stat label="Años creando impacto" value="5+" />
          <Stat label="Idiomas" value="ES · GL · EN (B2)" />
        </div>
      </section>

      {/* CASES */}
      <section id="cases" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          kicker="Casos"
          title="Estrategia que se convierte en resultados"
          subtitle="Una muestra de cómo combino contenido, medios y automatización para crecer ventas sin perder estética."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <CaseCard
            title="Venta directa de vivienda de lujo"
            tag="Real Estate"
            result="Ahorro del 5–6% en comisiones"
            description="Campaña full-funnel con landing y automatizaciones para captar leads cualificados y cerrar sin intermediarios."
          />
          <CaseCard
            title="Sistema de captación para estudio de arquitectura"
            tag="Arquitectura"
            result="Tiempo de respuesta y conversión mejorados"
            description="Workflows de email + CRM ligero con contenido editorial y anuncios de alto rendimiento."
          />
          <CaseCard
            title="Rebranding y performance para marca lifestyle"
            tag="Branding + Paid"
            result="Engagement y ventas sostenidas"
            description="Alineación de identidad, contenidos y campañas de performance con enfoque premium."
          />
          <CaseCard
            title="SEO + Contenido para tráfico orgánico"
            tag="SEO"
            result="Mejor ranking y visitas cualificadas"
            description="Arquitectura de contenidos, optimización on‑page y piezas audiovisuales integradas."
          />
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
            Ver más proyectos
          </Button>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          kicker="Servicios"
          title="De estrategia a lanzamiento: end‑to‑end premium"
          subtitle="Tu partner de crecimiento: CREAHRT (marketing estratégico) · HARQUIALL (marketing para arquitectos)."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Feature
            icon={Rocket}
            title="Lanzamientos y campañas"
            desc="Planes de medios (Google/Meta), creatividades, landing pages y medición. Obsesión por el ROI sin sacrificar marca."
          />
          <Feature
            icon={Workflow}
            title="Automatización que vende"
            desc="Captura, cualificación y nurturing con Make / n8n. Respuesta más rápida, menos fugas."
          />
          <Feature
            icon={Wand2}
            title="Contenido que posiciona"
            desc="Vídeo, foto y piezas editoriales con estética cinematográfica y SEO técnico integrado."
          />
          <Feature
            icon={GaugeCircle}
            title="Funnel & CRO"
            desc="Auditoría de embudos, analítica accionable y experimentos de conversión."
          />
          <Feature
            icon={Shield}
            title="Marca coherente"
            desc="Definición de posicionamiento, identidad verbal y guidelines aplicables a performance."
          />
          <Feature
            icon={Sparkles}
            title="IA aplicada"
            desc="Prototipado creativo, aceleradores de producción y asistentes para equipo y ventas."
          />
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle kicker="Proceso" title="Sencillo, medible y enfocado a negocio" />
        <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            'Diagnóstico & objetivo',
            'Arquitectura del plan',
            'Ejecución & optimización',
          ].map((step, i) => (
            <li
              key={i}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm">
                {i + 1}
              </div>
              <div className="font-semibold">{step}</div>
              <p className="mt-2 text-sm text-white/70">
                {i === 0 &&
                  'Análisis del contexto, ICP y quick wins. Establecemos métricas de éxito.'}
                {i === 1 &&
                  'Roadmap táctico: contenidos, medios, automatizaciones, assets y calendario.'}
                {i === 2 &&
                  'Lanzamos, medimos y ajustamos. Cadencia de reporting clara y foco en ROI.'}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          kicker="Sobre mí"
          title="Marketing & Brand Strategist"
          subtitle="5 años creando crecimiento medible en real estate, hospitality y lifestyle."
        />
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80">
            <ul className="grid gap-3">
              <li>• Estrategia de marca y posicionamiento</li>
              <li>• Gestión de campañas multicanal (Google/Meta)</li>
              <li>• Email marketing y automatización (Make, n8n)</li>
              <li>• Producción de contenido (vídeo/foto)</li>
              <li>• Diseño de landing pages y SEO técnico</li>
              <li>• Herramientas de IA y ML aplicadas</li>
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Stat label="Proyectos" value="50+" />
              <Stat label="Años de experiencia" value="5" />
              <Stat label="Ubicación" value="Madrid, ES" />
            </div>
          </div>
          <div className="space-y-4 text-white/80">
            <p>
              He trabajado como estratega de marca y marketing en{' '}
              <span className="text-white">Atmosphere Arquitectos</span> diseñando
              campañas end‑to‑end, funnels y sistemas de automatización para
              acelerar ventas sin perder la estética premium.
            </p>
            <p>
              Hoy actúo como <span className="text-white">partner de crecimiento</span>{' '}
              para negocios con margen: estudios de arquitectura, clínicas,
              interioristas, hostelería de alto nivel y marcas lifestyle.
            </p>
            <div className="flex flex-wrap gap-2 pt-2 text-sm">
              <Badge variant="outline" className="border-white/20 text-white/70">
                Google Ads
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                Meta Ads
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                Make
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                n8n
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                GA4
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                Notion
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/70">
                Figma
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl bg-gradient-to-br from-orange-400/20 to-amber-200/10" />
          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-white">
                ¿Hablamos de tu próximo lanzamiento?
              </h3>
              <p className="mt-2 max-w-xl text-white/70">
                Agenda una llamada de 15 minutos. Si encajamos, te llevo un plan
                accionable en 72 h.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {/* Email CTA */}
                <a href="mailto:davidhortasgarcia@gmail.com?subject=Reserva%20una%20llamada">
                  <Button
                    size="lg"
                    className="bg-white text-slate-900 hover:bg-white/90"
                  >
                    Reservar ahora
                  </Button>
                </a>
                {/* CV download CTA */}
                <a href="/David_Hortas_CV.pdf" download>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Descargar CV
                  </Button>
                </a>
              </div>
            </div>
            <div className="space-y-3">
              <a
                href="tel:+34646714547"
                className="flex items-center gap-2 text-white/80 hover:text-white"
              >
                <Phone className="h-4 w-4" /> +34 646 714 547
              </a>
              <a
                href="mailto:davidhortasgarcia@gmail.com"
                className="flex items-center gap-2 text-white/80 hover:text-white"
              >
                <Mail className="h-4 w-4" /> davidhortasgarcia@gmail.com
              </a>
              <a
                href="https://www.davidhortas.com"
                className="flex items-center gap-2 text-white/80 hover:text-white"
              >
                <Globe className="h-4 w-4" /> www.davidhortas.com
              </a>
              <a
                href="https://www.linkedin.com/in/davidhortas"
                className="flex items-center gap-2 text-white/80 hover:text-white"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} David Hortas. All rights reserved.
      </footer>
    </main>
  );
}