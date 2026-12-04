import type { Lang } from "@/lib/dict";

export const projectsHref = (lang: Lang) => (lang === "ar" ? "/projects" : "/en/projects");
