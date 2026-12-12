import type { Metadata } from "next"
import { Lock } from "lucide-react"
import { Boton } from "@/components/Boton"
import { InnerContainer } from "@/components/site/InnerContainer"
import { H1, H2, H3 } from "@/components/Typography"
import { SITE_NAME } from "@/constants/site"
import { LAB_AVISO, LAB_CTA, LAB_NOMBRE, LAB_PATH, LAB_UNA_LINEA, LAB_URL } from "@/constants/laboratorio"

const PRUEBAS = [
   { title: "Un asistente propio, en español.", text: "Conversa con naturalidad, entiende el voseo y ayuda a redactar, resumir y explicar." },
   { title: "Ayuda para la operación.", text: "Interpretar registros y alertas, explicar procedimientos y redactar informes técnicos y comunicaciones para clientes." },
   { title: "Modelos para cada tarea.", text: "Probamos modelos rápidos para lo cotidiano y modelos más grandes para consultas complejas, y los cambiamos desde la misma pantalla con un clic." },
   { title: "Búsqueda en documentos.", text: "Subir un documento y consultarlo en lenguaje natural, con respuestas apoyadas en su contenido." },
   { title: "Hardware compacto.", text: "Medimos cuánta inteligencia entra en un equipo del tamaño de una caja de zapatos, con un procesador Intel Core Ultra y 96 GB de memoria." },
]

const PORQUE = [
   { title: "Privacidad por diseño", text: "Los modelos corren en infraestructura de Sauken; no se envían consultas a servicios de terceros." },
   { title: "Control", text: "Accesos con usuario de la empresa y solo a través de la VPN." },
   { title: "Aprender antes de ofrecer", text: "Es un laboratorio. Medimos, comparamos y ajustamos para saber qué realmente funciona antes de pensar en llevarlo a otros servicios." },
]

const SEO_TITLE = `${LAB_NOMBRE} de inteligencia artificial`

export const metadata: Metadata = {
   title: SEO_TITLE,
   description: LAB_UNA_LINEA,
   alternates: { canonical: LAB_PATH },
   openGraph: { type: "website", siteName: SITE_NAME, locale: "es_AR", url: LAB_PATH, title: SEO_TITLE, description: LAB_UNA_LINEA, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sauken" }] },
   twitter: { card: "summary_large_image", title: SEO_TITLE, description: LAB_UNA_LINEA, images: ["/og-image.png"] },
}

// Enlace común al laboratorio (pestaña nueva; sin embeber ni hacer proxy) con el aviso siempre visible al lado
const Ingreso = ({ oscuro = false }: { oscuro?: boolean }) => (
   <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
      <a href={LAB_URL} target="_blank" rel="noopener noreferrer nofollow" className="shrink-0">
         <Boton variant={oscuro ? "secondary" : "outline"} className={oscuro ? undefined : "bg-c1 text-white hover:bg-c2"}>{LAB_CTA}</Boton>
      </a>
      <p className={`flex items-start gap-2 text-sm max-w-xl ${oscuro ? "text-white" : "text-c1"}`}>
         <Lock size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
         <span>{LAB_AVISO}</span>
      </p>
   </div>
)

const LaboratorioIaPage = () => {
   return (
      <main>
         <section className="bg-c1 text-white py-16 lg:py-28">
            <div className="container">
               <InnerContainer symetric={true}>
                  <p className="text-sm uppercase tracking-wide opacity-80 mb-6">Servicio experimental · uso interno</p>
                  <H1 className="text-white max-w-4xl">{LAB_NOMBRE}</H1>
                  <p className="text-lead mt-6 mb-10 max-w-3xl">La inteligencia artificial de Sauken, puertas adentro.</p>
                  <Ingreso oscuro />
               </InnerContainer>
            </div>
         </section>

         <section className="py-16 lg:py-24">
            <div className="container">
               <InnerContainer symetric={true}>
                  <p className="font-dm text-lg leading-relaxed text-c2 max-w-3xl">Estamos probando cómo la inteligencia artificial puede hacer más simple el trabajo de infraestructura, soporte y administración. Lo hacemos en nuestro propio laboratorio: un servidor de IA que funciona dentro de la red de Sauken, con modelos de lenguaje de última generación que corren en nuestro propio equipo. Nada de lo que se consulta sale de nuestra infraestructura.</p>

                  <H2 className="mt-16">Qué estamos probando</H2>
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {PRUEBAS.map((p) => (
                        <div key={p.title} className="border border-lightblue p-6 text-c2">
                           <H3 className="text-c1 text-xl mb-3">{p.title}</H3>
                           <p className="font-dm text-base leading-relaxed">{p.text}</p>
                        </div>
                     ))}
                  </div>
               </InnerContainer>
            </div>
         </section>

         <section className="bg-[#EDF1FF] py-16 lg:py-24">
            <div className="container">
               <InnerContainer symetric={true}>
                  <H2>Por qué lo hacemos así</H2>
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                     {PORQUE.map((p) => (
                        <div key={p.title} className="bg-white p-6 text-c2">
                           <H3 className="text-c1 text-xl mb-3">{p.title}</H3>
                           <p className="font-dm text-base leading-relaxed">{p.text}</p>
                        </div>
                     ))}
                  </div>
                  <div className="mt-12">
                     <Ingreso />
                  </div>
                  <p className="mt-10 text-sm text-c2">Servicio experimental. Puede tener cortes o cambios sin aviso.</p>
                  <p className="mt-2 text-sm text-c2">¿Problemas para entrar? Escribí a <a href="mailto:soporte@sauken.com.ar" className="underline underline-offset-4">soporte@sauken.com.ar</a>.</p>
               </InnerContainer>
            </div>
         </section>
      </main>
   )
}
export default LaboratorioIaPage
