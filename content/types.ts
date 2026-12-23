export interface SiteInfo {
  brandName: string;
  /** Canonical origin of the public site, no trailing slash. */
  siteUrl: string;
  /** One-line positioning used in titles and descriptions. */
  tagline: string;
  legalCity: string;
  /**
   * El NIF del titular. Lo exige la LSSI-CE (art. 10) en un sitio comercial, y
   * hasta que el estudio lo dio, el aviso legal y la política de privacidad
   * decían «pendiente de indicar por el titular» a la vista de cualquiera.
   *
   * Vive aquí y no escrito en las dos páginas por el motivo de siempre: dos
   * copias de un dato legal se separan, y la que se quede vieja es la que
   * nadie mira.
   */
  legalNif: string;
  email: string;
  instagramUrl: string;
  instagramHandle: string;
  instagramFollowers: number;
  facebookUrl: string;
  facebookName: string;
  facebookLikes: number;
  /** null = no se enlaza (ver content/site.ts). */
  tiktokUrl: string | null;
  tiktokHandle: string | null;
  /** Phone in E.164 without '+' (for wa.me links). */
  whatsappNumber: string;
  /** Phone as displayed to people. */
  phoneDisplay: string;
  addressLocality: string;
  addressCountry: string;
  streetAddress: string;
  postalCode: string;
  founderName: string;
  // Real, current stats from the studio's own Bodas.net profile -- see
  // content/site.ts for the verification note. Not a snapshot baked into
  // an image (like the trust badges), so these can be kept current by
  // updating the numbers here rather than re-exporting a graphic.
  bodasNetUrl: string;
  bodasNetRating: number;
  bodasNetReviewCount: number;
  coupleCount: number;
}

export type ServiceSlug = 'boda' | 'video';

export interface Service {
  slug: ServiceSlug;
  name: string;
  /**
   * Ruta de la página propia del servicio.
   *
   * Los dos servicios vivieron durante un tiempo en una sola URL con dos
   * anclas (`/servicios#boda`, `/servicios#video`), y eso obligaba a que las
   * dos decisiones de compra —que son distintas, y a menudo las toma gente
   * distinta— compartieran `<title>`, `description` y un único `<h1>`. Aquí
   * está el mapeo slug → ruta, y es el ÚNICO sitio donde debe estar: lo leen
   * el menú del pie, el panel de la home, el sitemap, el `Offer` del JSON-LD
   * y /llms.txt.
   */
  route: string;
  /** El `<h1>` de esa página. El `name` es la etiqueta corta de un enlace. */
  heading: string;
  /**
   * Texto del botón en el panel a pantalla completa de la home.
   *
   * No es `ctaLabel` (ese es el de la página del servicio, y lleva a
   * /contacto) ni un genérico "Ver servicio": los dos paneles de la home son
   * visualmente idénticos y con la misma etiqueta el enlace no decía a cuál
   * de los dos pertenecía, ni en pantalla ni para un lector de voz.
   */
  panelCtaLabel: string;
  /** `<title>` y `description` propios: es media razón para separarlas. */
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  includes: string[];
  /**
   * Lo que NO va en todos los packs y se contrata aparte (álbum, preboda,
   * tráiler). Separado de `includes` a propósito: mezclarlos convierte una
   * opción en una promesa, y la pareja que contrató el pack sin álbum llega
   * a la entrega esperando uno. Opcional -- un servicio sin extras no
   * declara el campo.
   */
  alsoAvailable?: string[];
  idealFor: string;
  process: { step: number; title: string; description: string }[];
  ctaLabel: string;
  // Path under public/, e.g. '/videos/posters/andrea-y-jesus-full.webp'. Not
  // every service has a matching asset yet — absent means "no image", not a
  // stock placeholder to fill the gap. See content/services.ts for which
  // services have a real vs. placeholder image and why.
  previewImage?: string;
  /** Alt text for previewImage when it is shown as content (not as a hover/decorative backdrop). */
  previewImageAlt?: string;
  /**
   * Landscape counterpart of `previewImage`, for the full-screen service
   * panel on the home (ServicioPanel, 100svh and roughly 1.9:1). The same
   * file cannot serve both surfaces: `previewImage` fills a 4:5 column, so
   * it is portrait, and a portrait photograph in a full-screen band shows
   * about a third of itself. Falls back to `previewImage` when absent.
   */
  panelImage?: string;
  /**
   * Optional looping clip for the service's image column (video service):
   * shown instead of `previewImage`, which then only serves as the poster
   * fallback under prefers-reduced-motion. Paths under public/.
   */
  previewVideo?: { src: string; poster: string; alt: string };
  /**
   * El clip que ocupa la banda a sangre entre los dos capítulos de la página
   * del servicio, en lugar de una fotografía.
   *
   * Existe porque en la página de vídeo esa banda era un FOTOGRAMA: la única
   * caja grande de una página que vende películas, ocupada por una imagen
   * quieta sacada de una de ellas. Lo pidió el estudio con estas palabras --
   * «quita el fotograma del vídeo y sustitúyelo por un trozo de vídeo».
   *
   * Cuando está, la galería entera baja al mural (no se levanta ninguna
   * pieza), y el clip NO debe tener su propio póster repetido ahí abajo: se
   * vería dos veces lo mismo, una quieta y otra en movimiento.
   */
  interludioVideo?: { src: string; poster: string; alt: string };
  /**
   * Optional strip of real work shown under the service copy -- a few
   * frames from projects already on the site, never stock. Dimensions are
   * the real intrinsic pixel sizes of the files (same rule as ProjectMedia).
   */
  gallery?: { src: string; alt: string; width: number; height: number }[];
  /**
   * Category on /trabajos this service maps to. Absent when there is not
   * yet a single published project in that category (an empty filter
   * would be a worse landing than no link at all).
   */
  relatedCategory?: ProjectCategory;
  /** Short editorial paragraph shown under the tagline. */
  intro?: string;
  /**
   * Capítulo «Nuestra forma de mirar»: bloques de texto propio del servicio.
   *
   * Existe por SEO y por las parejas a la vez. La página medía unas 285
   * palabras, contando menú y pie, frente a las 1.000 o más de las que salen
   * arriba en Google para «fotógrafo de bodas Sevilla»: no había nada que
   * leer más allá de dos listas. Todo lo que va aquí tiene que ser verdad
   * comprobable (la trayectoria de sobre-nosotros, las preguntas frecuentes,
   * cómo se trabaja de verdad). NUNCA un precio: el estudio da el precio a
   * cada pareja cuando escribe, y no lo publica en la web.
   */
  estilo?: { titulo: string; texto: string }[];
  /**
   * Párrafo del capítulo «Dónde trabajamos». Debajo se enlazan los
   * reportajes publicados de la categoría del servicio, con su lugar y año:
   * son el enlace interno que les faltaba (31 de ellos estaban en
   * «Descubierta: sin indexar» en Search Console).
   */
  zonas?: string;
  /**
   * Haciendas, fincas e iglesias en las que ha trabajado el estudio, dichas
   * por el propio estudio. Se pintan como texto corrido dentro de «Dónde
   * trabajamos»: son los nombres que una pareja escribe en Google.
   */
  lugares?: { titulo: string; nombres: string[] }[];
  /**
   * Ids de content/faq.ts que responde esta página, en orden. Se pintan y
   * van en el FAQPage de la página; las que llevan `isPendingConfirmation`
   * se quedan fuera de las dos cosas (ver faqSchema en lib/schema.ts).
   */
  faqIds?: string[];
}

export type ProjectCategory = ServiceSlug;

export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
  /**
   * Apaga el etalonado que el navegador aplica ENCIMA de la fotografía.
   *
   * Todo el sitio pinta sus imágenes con `filter: var(--photo-grade)`
   * --`saturate(1.06) contrast(1.04) brightness(1.01)`, styles/tokens.css--,
   * que es lo que le da unidad al conjunto. En una toma a contraluz sobre
   * fondo blanco ese mismo filtro es lo que la vuelve anaranjada: no hay
   * color que saturar, sólo una dominante cálida que se subraya.
   *
   * Con esto a `true`, quien renderiza la pieza le pone
   * `--photo-grade: none` en línea. Funciona porque es una PROPIEDAD
   * PERSONALIZADA y se hereda: no hay que tocar ninguna de las veinte reglas
   * que ya escriben `filter: var(--photo-grade)`.
   *
   * Es la excepción, no una opción de estilo: el fichero tiene que venir ya
   * etalonado a mano (ver scripts/desetalonar.py) o se verá plano al lado de
   * sus vecinas.
   */
  sinEtalonar?: boolean;
  poster?: string;
  alt: string;
  isPlaceholderMedia: boolean;
  sourceCredit?: string;
  /**
   * Real intrinsic dimensions in px, from the source file — never guessed.
   * Optional: `next/image`'s own `width`/`height` props already reserve
   * correct space for images (see how callers already pass those from
   * this same `src`), so this pair matters specifically for `<video>`
   * elements, which have no equivalent built-in CLS protection — a video
   * rendered without a reserved box shifts layout once its own metadata
   * loads. Absent means "not yet measured", not "no aspect ratio" —
   * callers fall back to a fixed ratio rather than assuming square/16:9.
   */
  width?: number;
  height?: number;
  /**
   * Duración real del clip en segundos, MEDIDA sobre el fichero con
   * `ffprobe -v error -show_entries format=duration -of csv=p=0 <archivo>` —
   * nunca estimada a ojo ni deducida del montaje. Misma regla que
   * `width`/`height`: ausente significa "sin medir", no "sin duración".
   *
   * Solo la llevan los clips que son el contenido principal de su página (el
   * tráiler de la boda), porque es lo que app/sitemap.ts usa para decidir qué
   * entra en la extensión de vídeo del sitemap: los loops aéreos de apoyo de
   * 5-14 s que acompañan al tráiler se quedan fuera a propósito — listarlos
   * sería declararle a Google seis vídeos donde la página ofrece uno.
   */
  durationSeconds?: number;
  /**
   * Optional per-item width for the project detail page's editorial gallery
   * flow (components/sections/ProjectGallery.tsx, A3 pattern from
   * docs/PATRONES-AWWWARDS.md): 'full' renders full-bleed across the flow's
   * whole width, 'wide'/'half' render narrower, centered columns for
   * variety ("alternando verticales a sangre y horizontales a media
   * anchura", not one rigid width). Absent means "no curated width decision
   * made for this item yet" -- which width best suits a specific real photo
   * is real curatorial judgment, out of scope for this data file to invent
   * wholesale, so the gallery flow falls back to a deterministic
   * full/wide/half cycle by index rather than guessing.
   */
  span?: 'full' | 'wide' | 'half';
  /**
   * Focal point for cover crops as a CSS object-position value
   * (e.g. '50% 15%'). Defaults to the site-wide top-biased crop.
   */
  focus?: string;
}

export interface Project {
  slug: string;
  title: string;
  /**
   * Categoría PRINCIPAL: la que se pinta como etiqueta debajo del nombre.
   * Es una sola a propósito -- un reportaje no puede llevar dos rótulos.
   */
  category: ProjectCategory;
  /**
   * Categorías ADICIONALES, solo a efectos de filtro.
   *
   * Existe porque un reportaje puede estar entregado en las dos cosas y la
   * fila de filtros dice precisamente eso: en qué se entrega. Virginia y
   * Jorge tiene dieciséis fotografías y cuatro clips con tráiler; con un
   * único campo había que elegir, y elegir significaba esconderla de una de
   * las dos pestañas y encima etiquetarla mal. Aquí se declara la segunda
   * pertenencia y el filtro la encuentra por las dos vías, sin tocar la
   * etiqueta.
   *
   * NO es una lista de temas ni un cajón de sastre: solo vale para decir
   * «esto también se entregó así».
   */
  alsoIn?: ProjectCategory[];
  year: number;
  client: string;
  location: string;
  description: string;
  impactLine?: string;
  /**
   * Fecha de publicación del vídeo del reportaje, ISO 8601 (YYYY-MM-DD).
   *
   * Es el único campo que le falta a lib/schema.ts para poder emitir un
   * `VideoObject` completo: Google exige `uploadDate` y no acepta un
   * sustituto. `year` NO sirve — es el año de la boda, no el día en que se
   * publicó la pieza —, y rellenarlo con un 1 de enero fabricado fue
   * justamente lo que se retiró de creativeWorkSchema(). Mientras esté
   * ausente, la ficha se marca como `CreativeWork` y el vídeo se descubre por
   * la extensión de vídeo del sitemap, que no pide fecha.
   *
   * TODO(cliente): fecha real de publicación de cada vídeo.
   */
  videoUploadDate?: string;
  cover: ProjectMedia;
  /**
   * Portrait stand-in for the ONE slot whose shape cannot follow the
   * photograph: /trabajos' pinned desktop preview, which crossfades
   * between projects and so has to keep a fixed box. Six of the 29 covers
   * are landscape, and a 3:2 photograph in that 3:4 frame shows half its
   * width. Where the wedding has a portrait frame worth standing in, it
   * goes here; everywhere else the cover is used directly.
   */
  thumb?: ProjectMedia;
  gallery: ProjectMedia[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  isPlaceholder: boolean;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  isPendingConfirmation?: boolean;
}
