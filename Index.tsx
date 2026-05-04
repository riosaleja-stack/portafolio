import hero from "@/assets/hero.jpg";
import portrait from "@/assets/portrait.jpg";
import b1 from "@/assets/branding-1.jpg";
import b2 from "@/assets/branding-2.jpg";
import b3 from "@/assets/branding-3.jpg";
import e1 from "@/assets/editorial-1.jpg";
import e2 from "@/assets/editorial-2.jpg";
import e3 from "@/assets/editorial-3.jpg";
import p1 from "@/assets/print-1.jpg";
import p2 from "@/assets/print-2.jpg";
import p3 from "@/assets/print-3.jpg";
import s1 from "@/assets/social-1.jpg";
import s2 from "@/assets/social-2.jpg";
import s3 from "@/assets/social-3.jpg";

type Project = {
  name: string;
  date: string;
  client: string;
  image: string;
};

type Category = {
  id: string;
  label: string;
  description: string;
  projects: Project[];
};

const categories: Category[] = [
  {
    id: "branding",
    label: "Branding",
    description:
      "Identidades visuales construidas desde la estrategia: símbolos, sistemas tipográficos y aplicaciones que perduran.",
    projects: [
      { name: "Casa Lumen", date: "2024", client: "Estudio de arquitectura", image: b1 },
      { name: "Origen Café", date: "2023", client: "Tostaduría artesanal", image: b2 },
      { name: "Viña Doré", date: "2024", client: "Bodega boutique", image: b3 },
    ],
  },
  {
    id: "editorial",
    label: "Editorial",
    description:
      "Publicaciones, libros y reportes donde la tipografía y la grilla cuentan la historia.",
    projects: [
      { name: "Revista Atlas N.07", date: "2025", client: "Atlas Magazine", image: e1 },
      { name: "Antología Silente", date: "2024", client: "Editorial Páramo", image: e2 },
      { name: "Memoria Anual", date: "2023", client: "Fundación Norte", image: e3 },
    ],
  },
  {
    id: "impresos",
    label: "Impresos",
    description:
      "Piezas tangibles —papel, tinta y textura— pensadas para ser tocadas y conservadas.",
    projects: [
      { name: "Serie Carteles", date: "2024", client: "Festival Tipográfico", image: p1 },
      { name: "Suite Nupcial", date: "2025", client: "Encargo privado", image: p2 },
      { name: "Carta de Temporada", date: "2024", client: "Restaurante Hoja", image: p3 },
    ],
  },
  {
    id: "redes",
    label: "Redes Sociales",
    description:
      "Sistemas visuales para feeds, historias y campañas. Coherencia en cada formato.",
    projects: [
      { name: "Capsule SS25", date: "2025", client: "Marca de moda Lila", image: s1 },
      { name: "Lanzamiento Sérum", date: "2024", client: "Skincare Verde", image: s2 },
      { name: "Apertura Mesa 12", date: "2024", client: "Restaurante Mesa", image: s3 },
    ],
  },
];

const navItems = [
  { id: "acerca", label: "Acerca de mí" },
  ...categories.map((c) => ({ id: c.id, label: c.label })),
];

const Index = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
        <div className="container flex items-center justify-between py-5">
          <button
            onClick={() => scrollTo("inicio")}
            className="font-display text-xl tracking-tight"
          >
            Alejandra Rios<span className="text-accent">.</span>
          </button>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-mono-label text-foreground/70 hover:text-accent transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-7">
              <p className="font-mono-label text-muted-foreground mb-8">
                Portafolio · 2020 — 2025
              </p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
                Diseño con
                <br />
                <span className="italic text-accent">intención</span> y
                <br />
                compromiso.
              </h1>
            </div>
            <div className="md:col-span-5 md:pl-10">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
                Me gusta compañar a mis clientes desde el primer análisis hasta la pieza final. Para mi es importante entender la necesidad real y construir juntos la mejor solución gráfica.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => scrollTo(c.id)}
                    className="font-mono-label px-4 py-2 border border-border hover:border-accent hover:text-accent transition-colors"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 overflow-hidden">
            <img
              src={hero}
              alt="Composición editorial de proyectos de diseño gráfico"
              width={1600}
              height={1200}
              className="w-full h-[50vh] md:h-[70vh] object-cover"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="acerca" className="py-24 md:py-32 bg-secondary/40">
        <div className="container grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img
              src={portrait}
              alt="Retrato de la diseñadora en su estudio"
              loading="lazy"
              width={1024}
              height={1280}
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div className="md:col-span-7 md:pl-8">
            <p className="font-mono-label text-accent mb-6">01 — Acerca de mí</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              Hago visible lo que las marcas quieren transmitir.
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
              <p>
              Soy Alejandra Ríos, diseñadora gráfica egresada de la Universidad de Medellín con 15 años de experiencia trabajando en entidades educativas públicas, empresas del sector privado y agencias de publicidad.
              </p>
              <p>
                En ese tiempo aprendí que detrás de cada proyecto exitoso hay algo que pocas veces se nombra: claridad conceptual. Entender qué quiere decir una marca antes de decidir cómo lo va a decir. Ese es mi punto de partida — siempre.
              </p>
              <p>
                Trabajo con herramientas como Illustrator, Photoshop e InDesign, pero las herramientas no siempre son lo de más. Lo que me traje de 15 años en el oficio es criterio: la capacidad de transformar ideas en productos comunicacionales que cumplen lo que prometen.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <dt className="font-mono-label text-muted-foreground">Proyectos</dt>
                <dd className="font-display text-3xl mt-2">+60</dd>
              </div>
              <div>
                <dt className="font-mono-label text-muted-foreground">Clientes</dt>
                <dd className="font-display text-3xl mt-2">+30</dd>
              </div>
              <div>
                <dt className="font-mono-label text-muted-foreground">Años</dt>
                <dd className="font-display text-3xl mt-2">06</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.map((cat, idx) => (
        <section key={cat.id} id={cat.id} className="py-24 md:py-32 border-t border-border">
          <div className="container">
            <div className="grid md:grid-cols-12 gap-8 mb-16">
              <div className="md:col-span-5">
                <p className="font-mono-label text-accent mb-6">
                  0{idx + 2} — {cat.label}
                </p>
                <h2 className="font-display text-4xl md:text-6xl leading-tight">
                  {cat.label}
                </h2>
              </div>
              <div className="md:col-span-6 md:col-start-7 flex items-end">
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 md:gap-10">
              {cat.projects.map((p) => (
                <article key={p.name} className="group">
                  <div className="overflow-hidden bg-muted aspect-[4/5] mb-5">
                    <img
                      src={p.image}
                      alt={`${p.name} — ${p.client}`}
                      loading="lazy"
                      width={1024}
                      height={1280}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-display text-2xl">{p.name}</h3>
                    <span className="font-mono-label text-muted-foreground shrink-0">
                      {p.date}
                    </span>
                  </div>
                  <p className="font-mono-label text-muted-foreground">
                    Cliente · {p.client}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Footer / Contact */}
      <footer className="border-t border-border py-20 md:py-28 bg-secondary/40">
        <div className="container grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <p className="font-mono-label text-accent mb-6">06 — Contacto</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
              ¿Conversamos sobre tu próximo proyecto?
            </h2>
            <a
              href="mailto:hola@estudio.com"
              className="font-display text-2xl md:text-3xl italic text-accent hover:underline underline-offset-8"
            >
              hola@estudio.com
            </a>
          </div>
          <div className="md:col-span-5 md:pl-10 flex flex-col justify-end gap-4">
            <div>
              <p className="font-mono-label text-muted-foreground mb-2">Alejandra Rios</p>
              <p className="text-foreground">Ciudad de México · Disponible para encargos</p>
            </div>
            <div className="flex gap-6 font-mono-label">
              <a href="#" className="hover:text-accent transition-colors">Instagram</a>
              <a href="#" className="hover:text-accent transition-colors">Behance</a>
              <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
            </div>
            <p className="font-mono-label text-muted-foreground mt-6">
              © 2025 Alejandra Rios. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
