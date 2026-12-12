import { SOCIAL } from "@/constants/site"
import { LAB_AVISO_CORTO, LAB_CTA, LAB_NOMBRE, LAB_PATH, LAB_TARJETA, LAB_URL } from "@/constants/laboratorio"

export interface Acceso {
   title: string
   description: string
   href: string
   cta: string
   badge?: string
   external?: boolean
   /** Páginas de ingreso con usuario: no deben seguirse ni posicionarse */
   nofollow?: boolean
   /** Aviso de acceso visible en la tarjeta */
   note?: string
   /** Página que explica el servicio: la tarjeta muestra dos enlaces (ingresar y qué es) */
   info?: { href: string; cta: string }
}

export interface GrupoAccesos {
   title: string
   items: Acceso[]
}

export const ACCESOS: GrupoAccesos[] = [
   {
      title: "Aplicaciones y comercio exterior",
      items: [
         {
            title: "S-BRM · Plataforma de Negocios",
            description: "Directorio de empresas, rondas de negocios, agenda internacional y biblioteca digital de comercio exterior.",
            href: "https://app.sauken.com.ar/cgi-bin/wspd_cgi.sh/WService=Sauken/app/login_w.w?init=1&app=BRM&mod=SAUKEN-BRM",
            cta: "Ingresar",
            external: true,
         },
         {
            title: "S-COD · Certificados de Origen",
            description: "Entidades habilitadas para emitir Certificados de Origen Digital y acceso a sus portales.",
            href: "/landing",
            cta: "Ver entidades",
         },
         {
            title: "Visualizador de COD",
            description: "Visualizá un Certificado de Origen Digital ALADI/MERCOSUR a partir de su archivo XML.",
            href: "https://viewcod.certificadoorigen.com.ar/",
            cta: "Abrir visualizador",
            external: true,
         },
         {
            title: "Visualizador de DJO",
            description: "Visualizá y verificá Declaraciones Juradas de Origen digitales.",
            href: "https://viewdjo.certificadoorigen.com.ar/",
            cta: "Abrir visualizador",
            external: true,
         },
         {
            title: "S-FiDE · Firma Digital",
            description: "Firmá y verificá documentos XML y PDF con tu certificado digital. Software libre.",
            href: "/landing#s-fide",
            cta: "Conocer S-FiDE",
         },
      ],
   },
   {
      title: "Espacio de trabajo Sauken",
      items: [
         {
            title: "Sauken Mail",
            description: "Tu correo de trabajo en la infraestructura propia de Grupo Sauken: simple, seguro y siempre disponible.",
            href: "https://webmail.sauken.com.ar/",
            nofollow: true,
            cta: "Ingresar al correo",
            external: true,
         },
         {
            title: "Sauken Nube",
            description: "El espacio de trabajo de Grupo Sauken: archivos, calendario y colaboración en la nube propia.",
            href: "https://nextcloud.sauken.com.ar/",
            nofollow: true,
            cta: "Ingresar a la nube",
            external: true,
         },
         {
            title: "Sauken Acceso",
            description: "Escritorios remotos desde el navegador. Solo funciona desde la red de Sauken o con una conexión VPN: pedí tu acceso VPN a soporte@sauken.com.ar.",
            href: "https://guacamole.sauken.com.ar/",
            nofollow: true,
            cta: "Ver cómo ingresar",
            badge: "Requiere VPN",
            external: true,
         },
         {
            title: LAB_NOMBRE,
            description: LAB_TARJETA,
            note: LAB_AVISO_CORTO,
            href: LAB_URL,
            cta: LAB_CTA,
            badge: "Requiere VPN",
            external: true,
            nofollow: true,
            info: { href: LAB_PATH, cta: "Qué es" },
         },
      ],
   },
   {
      title: "Equipo técnico y código abierto",
      items: [
         {
            title: "Sauken en GitHub",
            description: "Código abierto de Sauken: S-FiDE, COD-Viewer y DJO-Viewer, bajo licencia GPL.",
            href: SOCIAL.github,
            cta: "Ver repositorios",
            external: true,
         },
         {
            title: "Infraestructura Sauken",
            description: "Cómo operamos, protegemos y respaldamos la plataforma donde corren las aplicaciones de nuestros clientes.",
            href: "https://sauken.com.ar/infra/",
            nofollow: true,
            cta: "Ingresar",
            badge: "Con usuario",
            external: true,
         },
         {
            title: "LAM · Administración de cuentas",
            description: "Herramienta web para administrar las cuentas de usuario de Sauken. Solo funciona desde la red local o por VPN.",
            href: "https://lam.lan.sauken.com.ar/lam/",
            cta: "Ingresar",
            badge: "Solo LAN o VPN",
            nofollow: true,
            external: true,
         },
      ],
   },
]

// Accesos principales del menú "Ingresar" del encabezado
export const INGRESAR_ITEMS: Pick<Acceso, "title" | "href" | "badge" | "external" | "nofollow">[] = [
   { title: "S-BRM · Plataforma de Negocios", href: ACCESOS[0].items[0].href, external: true },
   { title: "S-COD · Certificados de Origen", href: "/landing" },
   { title: "Sauken Mail", href: "https://webmail.sauken.com.ar/", external: true, nofollow: true },
   { title: "Sauken Nube", href: "https://nextcloud.sauken.com.ar/", external: true, nofollow: true },
   { title: "Sauken Acceso", href: "https://guacamole.sauken.com.ar/", badge: "Requiere VPN", external: true, nofollow: true },
   // Va a la página que lo explica, para que el aviso de VPN se vea antes de entrar
   { title: LAB_NOMBRE, href: LAB_PATH, badge: "Requiere VPN" },
]
