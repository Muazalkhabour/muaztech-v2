import type { Metadata } from "next";
import { Projects } from "@/components/Projects";
import { projectsHref } from "@/lib/projectsHref";
import { Nav } from "@/components/Nav";
import { FinalCta } from "@/components/Sections";
import { Assistant } from "@/components/Assistant";
import { dicts } from "@/lib/dict";

const LANG = "ar" as const;
const t = dicts[LANG];
const title = `${t.projects.all.page} | MUAZ TECH`;
const description = t.projects.lead;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: projectsHref(LANG), languages: { ar: projectsHref("ar"), en: projectsHref("en"), "x-default": projectsHref("ar") } },
  openGraph: {
    type: "website", siteName: "MUAZ TECH", locale: t.meta.locale, title, description, url: projectsHref(LANG),
    images: [{ url: t.meta.ogImage, width: 1200, height: 630, alt: t.meta.ogAlt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [t.meta.ogImage] },
};

export default function Page() {
  return (
    <>
      <Nav lang={LANG} home={false} switchHref={projectsHref("en")} />
      <main style={{ paddingTop: 72 }}>
        <Projects lang={LANG} />
        <FinalCta t={t} />
      </main>
      <Assistant lang={LANG} />
    </>
  );
}
