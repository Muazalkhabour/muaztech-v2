import type { Dict } from "@/lib/dict";
import { site, socials } from "@/lib/site";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Audit } from "./Audit";
import { Projects, Reviews } from "./Projects";
import { Marketing } from "./Marketing";
import { Leak, How, Services, Dev, UxUi, Library, Faq, About, FinalCta } from "./Sections";
import { Assistant } from "./Assistant";
import { BlogTeaser } from "./BlogPages";

export function HomePage({ t }: { t: Dict }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: new URL(t.path, site.url).toString(),
    description: t.meta.description,
    inLanguage: t.lang,
    image: `${site.url}/images/muaz-round.png`,
    founder: { "@type": "Person", name: t.lang === "ar" ? "معاذ" : "Muaz" },
    sameAs: socials.filter((s) => s.id !== "whatsapp").map((s) => s.href),
    availableLanguage: ["ar", "en"],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faqLd]) }} />
      <Nav lang={t.lang} />
      <main className="home">
        <Hero t={t} />
        <Marketing lang={t.lang} />
        <Leak t={t} />
        <Audit lang={t.lang} />
        <How t={t} />
        <Reviews lang={t.lang} />
        <Services t={t} />
        <Dev t={t} />
        <UxUi t={t} />
        <Projects lang={t.lang} featured />
        <Library t={t} />
        <BlogTeaser lang={t.lang} />
        <Faq t={t} />
        <About t={t} />
        <FinalCta t={t} />
      </main>
      <Assistant lang={t.lang} />
    </>
  );
}
