# Workflow — Portafolios 2027

Documento base con el stack tecnológico, la gestión de contenido y el flujo de trabajo acordados para el proyecto.

## 1. Stack tecnológico

| Capa | Elección |
| :--- | :--- |
| **Framework** | Astro (salida estática) |
| **Estilos** | Tailwind CSS |
| **Contenido** | Archivos locales en Markdown (`src/content/projects/*.md`) con Content Collections |
| **Imágenes** | Carpeta local `src/assets/` optimizada por Astro en build (WebP/AVIF responsive) |
| **Videos (≤ 90 s)** | Cloudflare R2 (URL externa referenciada en el `.md`) |
| **Formulario de contacto** | Cloudflare Worker (`src/worker.ts` en `/api/contact`) + Resend |
| **Hosting / Deploy** | Cloudflare Workers (Static Assets vía `wrangler.jsonc`) |
| **Control de versiones** | Git + GitHub |

## 2. Gestión de contenido

### Proyectos (`src/content/projects/*.md`)
Cada proyecto es un archivo `.md` que combina:
* **Frontmatter (arriba, entre `---`):** metadatos (título, fecha, tags, imagen de portada, galería, URL de video opcional).
* **Cuerpo (abajo):** texto opcional en Markdown para proyectos que necesiten más desarrollo o caso de estudio. En proyectos simples se puede dejar vacío.

### Imágenes (`src/assets/`)
* Se guardan en el repositorio (se recomienda no subir archivos excesivamente grandes; máx. 1600–2000 px de ancho).
* Astro las procesa automáticamente con `<Image />` en cada build (conversión a WebP/AVIF, tamaños responsive y dimensiones definidas).
* Las portadas/`poster` de los videos también van en `src/assets/`.

### Videos (hasta 1 min 30 s)
* **No se guardan en Git ni en Cloudflare Pages** (para evitar inflar el repositorio y no chocar con el límite de 25 MB por archivo de Pages).
* Se comprimen previamente a MP4 (H.264, 720p/1080p) y se suben a **Cloudflare R2**.
* Se referencian por URL en el frontmatter del `.md` y se reproducen con `<video>` nativo (`preload="metadata"`, `poster` local optimizado).

## 3. Formulario de contacto

* **Endpoint:** Cloudflare Worker en `src/worker.ts` (`POST /api/contact`).
* **Envío de correo:** Resend API (dominio verificado por DNS en Cloudflare).
* **Configuración:** la API key de Resend y el correo destino se guardan como variables de entorno/secretos en Cloudflare Workers (nunca en el repositorio).
* **Protección básica contra spam:** campo honeypot oculto (y Cloudflare Turnstile si hace falta más adelante).

## 4. Cómo trabaja cada área

### Frontend
* **Construcción:** Astro compila las páginas, componentes y estilos (Tailwind CSS) a HTML/CSS estático puro en build, con cero JavaScript en cliente salvo lo estrictamente necesario (por ejemplo, el envío del formulario).
* **Contenido y medios:** las páginas leen los `.md` en tiempo de build; Astro optimiza las imágenes de `src/assets/` y deja las URLs de video apuntando a Cloudflare R2.
* **Despliegue:** Cloudflare Pages sirve los archivos estáticos desde su red CDN global.

### Backend
* **Alcance mínimo:** no hay servidor tradicional ni base de datos. El único código de servidor es el **Cloudflare Worker** en `src/worker.ts` (`POST /api/contact`).
* **Funcionamiento:** sirve los archivos estáticos de `dist/` vía Static Assets (`wrangler.jsonc`), recibe el `POST` del formulario en `/api/contact`, valida los campos básicos y el honeypot anti-spam, y llama a la API de **Resend** para enviar el correo.
* **Secretos:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` viven únicamente en las variables de entorno/secretos de Cloudflare (y en `.dev.vars` para local).

### Dominios (DNS)
* **Gestión centralizada en Cloudflare:** el dominio principal apunta a Cloudflare Pages (ej. `tudominio.com`).
* **Subdominio de medios:** un subdominio conectado a Cloudflare R2 (ej. `media.tudominio.com`) sirve los videos sin pasar por el repositorio ni por Pages.
* **Registros de correo:** registros DNS requeridos por Resend (SPF, DKIM) configurados en Cloudflare para que los correos del formulario salgan autenticados desde tu dominio y no caigan en spam.

### Versiones y despliegues
* **Control de versiones:** Git + GitHub.
* **Rama `main`:** representa la versión publicada en producción. Cada `git push` a `main` dispara un build y despliegue automático en Cloudflare Pages.
* **Ramas de trabajo / PRs:** permiten probar cambios o proyectos nuevos con URLs de *preview* automáticas generadas por Cloudflare Pages antes de fusionar a `main`.
* **Historial y rollback:** cada commit queda como una versión trazable y Cloudflare Pages permite revertir a un despliegue anterior en un clic si algo falla.

## 5. Flujo de trabajo

### Puesta en marcha del proyecto
1. Definir estructura, secciones y diseño base.
2. Inicializar el proyecto Astro + Tailwind CSS en `d:\portfolio2027` y crear el repositorio en GitHub.
3. Configurar el bucket de Cloudflare R2 para los videos y la cuenta/dominio en Resend para el correo.
4. Cargar el contenido inicial (proyectos en `.md` e imágenes en `src/assets/`).
5. Desarrollar layout base, componentes reutilizables y páginas, probando en local (`npm run dev`).
6. Implementar `functions/api/contact.ts` y conectar el formulario.
7. Conectar el repositorio de GitHub a Cloudflare Pages (deploy automático en cada `git push` a `main`, con previews en ramas/PRs).

### Agregar un proyecto nuevo
1. Crear un nuevo archivo `nombre-del-proyecto.md` en `src/content/projects/`.
2. Guardar sus imágenes (y el `poster` si incluye video) en `src/assets/`.
3. Si lleva video: comprimirlo, subirlo a Cloudflare R2 y pegar su URL en el frontmatter del `.md`.
4. Probar en local, hacer commit y `git push` a `main` para publicar automáticamente.

## 6. Definiciones del sitio

* **Estructura:** una sola página con varias secciones, divididas en dos grupos por convención:
  * **Base del portafolios:** About (arriba de todo: info básica, skills y experiencia), Contact y Footer.
  * **Projects / Work (subsecciones una debajo de la otra en scroll):** Diseño gráfico, Redes sociales, Diseño web, Branding (y opcionales: Motion graphics y Fotografía).
* **Idioma:** español por ahora.
* **Identidad visual:** tema claro/oscuro (dark/light), paleta monótona (95% superficie clara u oscura) con **acento en naranja**.
* **Campos de cada proyecto (`.md`):** `titulo`, `seccion` (ej. diseño gráfico, redes sociales, identidad visual), `tags`, `imagen`, `video` (y cuerpo opcional en Markdown).
* **Infraestructura:** dominio en Cloudflare, repositorio en GitHub y cuenta de Resend ya disponibles.
* **SEO y analítica:** SEO básico para redes sociales (meta tags / Open Graph) y analítica ligera (Cloudflare Web Analytics).

