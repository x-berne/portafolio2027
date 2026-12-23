import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const SECCIONES = [
  "Diseño gráfico",
  "Redes sociales",
  "Diseño web",
  "Branding",
  "Motion graphics",
  "Fotografía",
] as const;

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      seccion: z.enum(SECCIONES),
      tags: z.array(z.string()).default([]),
      imagen: image().optional(),
      video: z.string().url().optional(),
    }),
});

export const collections = { projects };
