import { INMOBI_ACTIVO } from "@/lib/consent";
import { notFound } from "next/navigation";
import Article from "@/components/editorial/Article";
import CookieSettings from "@/components/CookieSettings";
import { BrokerPerfil, brokerPersonaLd } from "@/components/editorial/BrokerCard";
import { CONTACTO } from "@/lib/contacto";
import { LEGAL_COMPLETO, RESPONSABLE, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

const PAGES = {
  "sobre-nosotros": ["Sobre TuHipotecaFácil.es", "Qué es TuHipotecaFácil.es, quién está detrás, cómo calculamos tu presupuesto de compra y cómo se financia la web."],
  contacto: ["Contacto", "Cómo contactar con TuHipotecaFácil.es para dudas, correcciones de contenido o el ejercicio de tus derechos sobre tus datos personales."],
  "aviso-legal": ["Aviso legal", "Datos identificativos del titular de TuHipotecaFácil.es y condiciones de uso del sitio web y de la calculadora hipotecaria."],
  privacidad: ["Política de privacidad", "Qué datos personales tratamos en TuHipotecaFácil.es, con qué finalidad, durante cuánto tiempo y cómo puedes ejercer tus derechos."],
  cookies: ["Política de cookies", "Qué cookies y tecnologías similares se utilizan en TuHipotecaFácil.es y cómo gestionar tu consentimiento."],
} as const;
const ACTUALIZADO = "14 de noviembre de 2026";
type Props = { params: Promise<{ pagina: string }> };
function valid(key: string): key is keyof typeof PAGES { return Object.hasOwn(PAGES, key); }
export function generateStaticParams() { return Object.keys(PAGES).map(pagina => ({ pagina })); }
export async function generateMetadata({ params }: Props) {
  const { pagina } = await params;
  if (!valid(pagina)) notFound();
  // El aviso legal sigue accesible, pero sin indexar: así el NIF y el domicilio no aparecen en los buscadores.
  const noIndexar = pagina === "aviso-legal" || (!LEGAL_COMPLETO && pagina !== "sobre-nosotros");
  return { ...pageMetadata(PAGES[pagina][0], PAGES[pagina][1], `/${pagina}`), ...(noIndexar ? { robots: { index: false, follow: true } } : {}) };
}

const mail = <a href={`mailto:${RESPONSABLE.email}`}>{RESPONSABLE.email}</a>;
const tel = CONTACTO.telefono ? <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, "")}`}>{CONTACTO.telefono}</a> : null;

// Los datos fiscales completos (NIF y domicilio) solo figuran en el aviso legal, donde los exige la LSSI.
function Identity({ completo = false }: { completo?: boolean }) {
  return <dl>
    {completo && <><dt>Titular</dt><dd>{RESPONSABLE.nombre} (profesional autónomo)</dd></>}
    {completo && <><dt>NIF</dt><dd>{RESPONSABLE.nif}</dd></>}
    {completo && <><dt>Domicilio</dt><dd>{RESPONSABLE.domicilio}</dd></>}
    <dt>Correo electrónico</dt><dd>{mail}</dd>
    {tel && <><dt>Teléfono</dt><dd>{tel}</dd></>}
    {completo && <><dt>Sitio web</dt><dd>{SITE_URL.replace("https://", "")}</dd></>}
  </dl>;
}

function SobreNosotros() {
  return <>
    <h2>Una primera orientación, en lenguaje claro</h2>
    <p>{SITE_NAME} es un proyecto de un profesional autónomo del sector inmobiliario. Reúne una calculadora de capacidad de compra, escenarios de hipoteca y guías prácticas para quien quiere preparar su presupuesto antes de visitar viviendas o hablar con un banco.</p>
    <p>La idea nace del trabajo diario con compradores: muchas personas empiezan a buscar casa sin saber cuánto pueden gastar de verdad, qué gastos tendrán además de la entrada o qué documentación les pedirá el banco. Esta web intenta responder a esas preguntas antes de que se conviertan en un problema.</p>
    <h2>Quién atiende tu solicitud</h2>
    <p>Cuando pides una simulación gratuita, te atiende una broker hipotecaria, no un formulario automático. Esta es la persona que da la cara en {SITE_NAME}:</p>
    <BrokerPerfil id="broker-sobre-nosotros" />
    <h2>Qué hacemos y qué no hacemos</h2>
    <p>La calculadora estima tu presupuesto con un motor de cálculo determinista y unas hipótesis que puedes consultar y modificar. El asistente con inteligencia artificial ayuda a interpretar los resultados, pero no hace las cuentas ni decide nada.</p>
    <p>{SITE_NAME} no es una entidad financiera, no concede préstamos y no garantiza aprobaciones. Si quieres un estudio de tu caso real, puedes pedir una <a href="/simulacion-gratuita">simulación gratuita</a>: tu solicitud la atiende un broker hipotecario colaborador, que revisa tu situación con tu documentación y te dice si la operación es viable. La decisión final siempre corresponde a la entidad financiera.</p>
    <h2>Quién edita las guías</h2>
    <p>Las guías y las herramientas las edita {RESPONSABLE.nombre}, titular del sitio y profesional autónomo del sector inmobiliario; sus datos identificativos figuran en el <a href="/aviso-legal">aviso legal</a>. Las solicitudes de simulación las atiende {CONTACTO.nombre}, {CONTACTO.titulo.toLowerCase()}. Los textos no están firmados por expertos externos ni revisados por un profesional colegiado: son contenido informativo, no asesoramiento.</p>
    <h2>Cómo elaboramos el contenido</h2>
    <p>Las <a href="/guias">guías</a> explican conceptos y procesos con ejemplos calculados y enlazan a fuentes públicas, como el Banco de España o el BOE, para que puedas contrastarlos. No atribuimos los textos a expertos que no hayan participado ni publicamos testimonios ficticios. Los supuestos de la calculadora figuran en la <a href="/metodologia">metodología</a>.</p>
    <p>El proceso es el mismo para cada contenido: partimos de una fuente oficial, calculamos los ejemplos con el motor de la web (el mismo que usan las <a href="/herramientas">herramientas</a>), indicamos la fecha de la última revisión y señalamos los límites de cada dato. Los tipos fiscales y de interés son valores de referencia: los revisamos periódicamente y siempre recomendamos contrastarlos con la administración o la entidad correspondiente.</p>
    <p>Si detectas un error o un dato desactualizado, escríbenos a {mail} indicando la página y, si es posible, una fuente para comprobarlo. Lo revisaremos y lo corregiremos.</p>
    <h2>Cómo se financia la web</h2>
    <p>El uso de la calculadora y de las guías es gratuito y no requiere registro. La web puede mostrar publicidad de Google en las páginas de contenido, siempre identificada como tal y separada de la calculadora y de los formularios. Además, las solicitudes de simulación que envías voluntariamente se derivan a profesionales colaboradores. Ni la publicidad ni esa colaboración influyen en los resultados de la calculadora, que dependen solo de tus datos y de las hipótesis publicadas.</p>
  </>;
}

function Contacto() {
  return <>
    <h2>Datos de contacto</h2>
    <Identity />
    <p>Los datos identificativos del titular figuran en el <a href="/aviso-legal">aviso legal</a>.</p>
    <h2>Si quieres que estudien tu hipoteca</h2>
    <p>La forma más rápida es rellenar la <a href="/simulacion-gratuita">solicitud de simulación gratuita</a>: así el broker hipotecario recibe los datos que necesita para llamarte preparada.</p>
    <BrokerPerfil id="broker-contacto" compacta />

    <h2>Qué puedes escribirnos</h2>
    <ul>
      <li><strong>Correcciones de contenido:</strong> indica la dirección de la guía, la frase o cifra que consideras incorrecta y una fuente oficial (BOE, Banco de España, Agencia Tributaria o la administración autonómica) donde podamos comprobarla.</li>
      <li><strong>Errores de la calculadora o de las herramientas:</strong> cuéntanos qué datos introdujiste, qué resultado esperabas y cuál obtuviste.</li>
      <li><strong>Datos personales y cookies:</strong> para ejercer tus derechos, retirar un consentimiento o preguntar por el tratamiento de tus datos.</li>
      <li><strong>Publicidad:</strong> si un anuncio te parece engañoso o aparece en un lugar inadecuado, indícanos la página y una captura si puedes.</li>
    </ul>
    <h2>Qué hacemos con una corrección</h2>
    <p>Comprobamos lo que nos indicas con la fuente oficial. Si el error es real, corregimos el texto o el cálculo y actualizamos la fecha de revisión de la página; si no lo es, te explicamos en qué se basa la cifra. No podemos darte asesoramiento personalizado por correo: para estudiar tu caso concreto, utiliza la <a href="/simulacion-gratuita">simulación gratuita</a>.</p>
    <h2>Para comunicar un error</h2>
    <p>Indica la página, el dato que consideras incorrecto y una fuente que permita comprobarlo. Para un fallo técnico, añade el navegador y los pasos que lo reproducen. No envíes documentación bancaria, contraseñas ni datos identificativos innecesarios por correo.</p>
    <h2>Para ejercer tus derechos sobre tus datos</h2>
    <p>Escribe a {mail} indicando qué derecho quieres ejercer. Encontrarás toda la información en la <a href="/privacidad">política de privacidad</a>.</p>
  </>;
}

function AvisoLegal() {
  return <>
    <h2>Datos identificativos</h2>
    <p>En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, se informa de los datos del titular de este sitio web:</p>
    <Identity completo />
    <h2>Objeto del sitio web</h2>
    <p>{SITE_NAME} ofrece información educativa sobre la compra de vivienda y la financiación hipotecaria, una calculadora orientativa de presupuesto, cuota y gastos, y la posibilidad de solicitar que una profesional de la intermediación hipotecaria colaboradora estudie la viabilidad de tu operación.</p>
    <h2>Condiciones de uso</h2>
    <p>El acceso y uso del sitio son gratuitos y no requieren registro. El usuario se compromete a utilizarlo conforme a la ley y a estas condiciones, y a facilitar datos veraces cuando envíe una solicitud.</p>
    <p>Las simulaciones son estimaciones basadas en los datos introducidos y en hipótesis publicadas en la <a href="/metodologia">metodología</a>. No constituyen una oferta vinculante, una aprobación de financiación ni asesoramiento financiero personalizado. Las condiciones reales de cada operación las fija la entidad financiera tras estudiar el caso. {SITE_NAME} no es una entidad de crédito.</p>
    <h2>Responsabilidad</h2>
    <p>El titular procura que la información sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni se responsabiliza de las decisiones que se tomen basándose exclusivamente en los resultados de la calculadora. Se recomienda contrastar los datos con las entidades financieras y con las fuentes oficiales enlazadas.</p>
    <p>Los enlaces a sitios de terceros se facilitan para ampliar o contrastar información. El titular no controla su contenido ni responde de él, y su inclusión no implica ningún acuerdo comercial salvo que se indique expresamente.</p>
    <h2>Propiedad intelectual</h2>
    <p>Los textos, la calculadora, el diseño y los elementos gráficos propios de este sitio pertenecen a su titular o se utilizan con autorización. No se permite su reproducción con fines comerciales sin autorización previa. Se pueden citar fragmentos breves indicando la fuente y enlazando a la página original.</p>
    <h2>Legislación aplicable</h2>
    <p>Estas condiciones se rigen por la legislación española. Si el usuario tiene la condición de consumidor, serán competentes los juzgados y tribunales de su domicilio.</p>
    <p className="editorial-meta">Última actualización: {ACTUALIZADO}.</p>
  </>;
}

function Privacidad() {
  const ACTUALIZADO = INMOBI_ACTIVO ? "9 de diciembre de 2026" : "15 de noviembre de 2026";
  return <>
    <h2>Responsable del tratamiento</h2>
    <p>El responsable del tratamiento de tus datos es el titular de {SITE_NAME}. Puedes contactar con él en:</p>
    <Identity />
    <p>Sus datos identificativos completos figuran en el <a href="/aviso-legal">aviso legal</a>.</p>
    <h2>Datos que tratamos y para qué</h2>
    <h3>Calculadora</h3>
    <p>Los cálculos que haces al rellenar los campos se ejecutan en tu navegador. No necesitas registrarte ni identificarte. Puedes comparar hasta tres escenarios durante la visita. Solo si pulsas «Guardar en este dispositivo», se conservan en el almacenamiento local del navegador los datos económicos y condiciones de la simulación actual y sus comparaciones, sin incluir los datos del formulario de contacto. Guardar no envía esos datos al servidor. El guardado permanece hasta que lo borras desde la calculadora o eliminas los datos del sitio en el navegador; no uses esta opción en un dispositivo compartido. Si lo recuperas, los resultados se recalculan con las referencias de la web. Puedes imprimir un resumen o guardarlo como PDF desde tu navegador.</p>
    <h3>Asistente con inteligencia artificial y dictado</h3>
    <p>Si pulsas Rellenar con IA, Analizar o envías una pregunta, el texto y los datos necesarios se envían al servidor para responderte. Cuando el servicio está activo, se procesan con Anthropic como proveedor de inteligencia artificial. No guardamos un historial de estas consultas. El micrófono solo se activa al pulsar Dictar y con el permiso de tu navegador, que es quien realiza la transcripción. Evita escribir nombres, DNI, datos bancarios u otra información innecesaria para el cálculo.</p>
    <h3>Solicitud de simulación gratuita</h3>
    <p>Si rellenas el formulario de simulación, tratamos los datos que indiques: nombre, teléfono, provincia, ciudad y, si los aportas, email, horario preferido, precio de la vivienda, ingresos, ahorros, situación laboral, si es tu primera vivienda, el destino de la vivienda y tus comentarios.</p>
    <p>La finalidad es ponernos en contacto contigo y que un broker hipotecario colaborador estudie la viabilidad de tu hipoteca. Si además nos pides ayuda para buscar vivienda, tus datos podrán utilizarse también para ello. La base legal es tu consentimiento, que das al marcar la casilla del formulario, y la aplicación de medidas precontractuales a petición tuya. Puedes retirar tu consentimiento en cualquier momento sin que afecte a los tratamientos anteriores.</p>
    <h3>Origen de tu solicitud</h3>
    <p>Mientras navegas, guardamos en la sesión de tu navegador (se borra al cerrar la pestaña) la última guía o herramienta que has leído y la web desde la que llegaste. No usamos cookies ni identificadores para ello y no se envía a ningún sitio por sí solo. Solo acompaña a tu solicitud si rellenas el formulario o si pulsas el botón de WhatsApp (el mensaje inicial menciona la guía que acabas de leer, y puedes cambiarlo antes de enviarlo). Lo usamos para saber qué contenidos resultan útiles y mejorarlos. La base legal es nuestro interés legítimo en mejorar el sitio, y la información no te identifica por sí misma.</p>
    <h3>WhatsApp y teléfono</h3>
    <p>Si nos escribes por WhatsApp o nos llamas al número publicado, trataremos tu número de teléfono y el contenido de la conversación para atender tu consulta. WhatsApp es un servicio de Meta, que trata los datos según sus propias condiciones. La base legal es tu consentimiento, que das al iniciar la conversación.</p>
    <h3>Correo electrónico</h3>
    <p>Si nos escribes, usaremos tu dirección y el contenido del mensaje para responderte. La base legal es tu consentimiento y nuestro interés legítimo en atender las consultas que recibimos.</p>
    <h3>Consentimiento y publicidad</h3>
    {INMOBI_ACTIVO ? <p>InMobi Choice muestra el aviso de cookies y registra tus preferencias. Al cargar el aviso, InMobi recibe datos de conexión como la dirección IP, información del navegador y la dirección de la página. La publicidad está desactivada. Consulta la <a href="/cookies">política de cookies</a> y la <a href="https://www.inmobi.com/privacy-policy/">política de privacidad de InMobi</a>.</p> : <p>En las páginas de contenido pueden mostrarse anuncios de Google AdSense. Google y sus socios pueden usar cookies e identificadores para mostrar anuncios y medir su rendimiento. Cuando la ley lo exige, solo lo hacen si das tu consentimiento en el banner de cookies. Más información en la <a href="/cookies">política de cookies</a>.</p>}
    <h2>Destinatarios y proveedores</h2>
    <p>Las solicitudes de simulación las recibe el titular y se comunican al broker hipotecario colaborador que estudia tu caso. No vendemos tus datos ni los cedemos a terceros para fines distintos de los descritos.</p>
    <p>Para prestar el servicio utilizamos proveedores que tratan datos por cuenta nuestra: Vercel (alojamiento de la web), servicios de envío de correo para hacernos llegar los formularios (FormSubmit o Resend), Google (correo electrónico y, en su caso, publicidad) y Anthropic (asistente de IA, cuando está activo). Algunos están situados fuera del Espacio Económico Europeo. En esos casos, las transferencias se amparan en las garantías previstas en el Reglamento General de Protección de Datos, como decisiones de adecuación o cláusulas contractuales tipo de la Comisión Europea.</p>
    <h2>Cuánto tiempo conservamos tus datos</h2>
    <p>Conservamos los datos de las solicitudes y consultas durante el tiempo necesario para atenderlas y, si no se formaliza ninguna operación, durante un máximo de doce meses desde el último contacto. Después se suprimen, salvo que debamos conservarlos más tiempo por una obligación legal.</p>
    <h2>Tus derechos</h2>
    <p>Puedes solicitar el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, pedir su limitación o su portabilidad y retirar tu consentimiento. Para ello, escribe a {mail} indicando el derecho que quieres ejercer. Si consideras que no hemos atendido correctamente tu solicitud, puedes presentar una reclamación ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.</p>
    <h2>Menores y seguridad</h2>
    <p>Los servicios de esta web están dirigidos a mayores de edad. Aplicamos medidas técnicas razonables para proteger los datos, como la transmisión cifrada mediante HTTPS y el envío de las solicitudes solo desde el servidor.</p>
    <p className="editorial-meta">Última actualización: {ACTUALIZADO}.</p>
  </>;
}

function Cookies() {
  const ACTUALIZADO = INMOBI_ACTIVO ? "9 de diciembre de 2026" : "15 de noviembre de 2026";
  return <>
    <h2>Qué son las cookies</h2>
    <p>Las cookies son pequeños archivos que un sitio web guarda en tu navegador para recordar información sobre tu visita. Tecnologías similares, como el almacenamiento local o los identificadores de dispositivo, cumplen funciones parecidas. En esta política, «cookies» incluye todas ellas.</p>
    <h2>Cookies propias</h2>
    <p>{SITE_NAME} no utiliza cookies propias de análisis ni de publicidad. La calculadora permite comparar escenarios en la memoria de la página. Si solicitas «Guardar en este dispositivo», utiliza el almacenamiento local del navegador para conservar la simulación actual y hasta tres comparaciones, sin datos de contacto. Es una función opcional que se activa al pulsar ese botón; puedes recuperar o borrar el guardado desde la calculadora. Permanece hasta que lo eliminas o borras los datos del sitio y no se transmite al guardar. No se usa para publicidad ni para seguirte entre webs.</p>
    <p>Por separado, se guarda temporalmente en la sesión del navegador la última guía o herramienta leída y la web de procedencia. Se borra al cerrar la pestaña y solo acompaña al formulario o al mensaje de WhatsApp si utilizas esos canales. Consulta el detalle en <a href="/privacidad">Privacidad</a>.</p>
    {INMOBI_ACTIVO ? <>
      <h2>Gestor de consentimiento: InMobi Choice</h2>
      <p>InMobi recuerda y comunica tus preferencias. Según la región, puede guardar registros como euconsent-v2, addtl_consent, usprivacy o IABGPP_HDR_GppString. El panel muestra los fines, proveedores y duraciones aplicables. Estos registros también pueden guardar un rechazo. Actualmente la web no carga etiquetas de anuncios ni de analítica.</p>
      <h2>Cómo gestionar tu consentimiento</h2>
      <p>En el aviso puedes aceptar, rechazar o elegir fines concretos. Abre <CookieSettings /> para revisar tus preferencias o retirar el consentimiento con Rechazar todo. También puedes borrar los datos del sitio desde tu navegador.</p>
    </> : <>
    <h2>Cookies de terceros: Google</h2>
    <p>En las páginas de contenido (guías, cómo funciona y metodología) se pueden mostrar anuncios de Google AdSense. Para ello, Google y sus socios pueden instalar cookies con estas finalidades:</p>
    <ul>
      <li><strong>Consentimiento:</strong> guardan las preferencias que eliges en el banner de cookies de Google. Son necesarias para respetar tu decisión.</li>
      <li><strong>Publicidad:</strong> permiten mostrar anuncios, limitar cuántas veces ves uno, prevenir el fraude y medir su rendimiento.</li>
      <li><strong>Personalización de anuncios:</strong> si lo aceptas, permiten mostrarte anuncios basados en tus intereses.</li>
    </ul>
    <p>Las cookies de publicidad solo se instalan si das tu consentimiento en el banner. Si no lo das, Google puede mostrar anuncios limitados que no usan cookies con esa finalidad. La calculadora, el formulario de simulación y las páginas legales no cargan publicidad. Puedes consultar cómo usa Google la información en su página sobre <a href="https://policies.google.com/technologies/ads?hl=es">cómo utiliza Google las cookies en publicidad</a>.</p>
    <h2>Cómo gestionar tu consentimiento</h2>
    <p>Puedes aceptar, rechazar o configurar las cookies en el banner que aparece en tu primera visita a una página con publicidad, y cambiar tu decisión cuando quieras desde aquí: <CookieSettings />. También puedes bloquear o borrar las cookies desde la configuración de tu navegador; si lo haces, es posible que vuelva a aparecer el banner.</p>
    </>}
    <p>Para cualquier duda sobre esta política, escribe a {mail}.</p>
    <p className="editorial-meta">Última actualización: {ACTUALIZADO}.</p>
  </>;
}

const CONTENIDO = { "sobre-nosotros": SobreNosotros, contacto: Contacto, "aviso-legal": AvisoLegal, privacidad: Privacidad, cookies: Cookies };

export default async function Page({ params }: Props) {
  const { pagina } = await params;
  if (!valid(pagina)) notFound();
  const Contenido = CONTENIDO[pagina];
  const persona = pagina === "sobre-nosotros" ? brokerPersonaLd(SITE_URL) : null;
  return <Article title={PAGES[pagina][0]} intro={PAGES[pagina][1]} path={`/${pagina}`} category="Información del proyecto" schema={persona ? [persona] : []}>
    <Contenido />
  </Article>;
}
