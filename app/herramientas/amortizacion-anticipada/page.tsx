import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { CalculadoraAmortizacion } from "@/components/herramientas/Herramientas";
import { amortizacionAnticipada } from "@/lib/herramientas";
import { eur } from "@/lib/hipoteca/calculo";
import { pageMetadata } from "@/lib/site";

const TITULO = "Calculadora de amortización anticipada de hipoteca";
const DESC = "Descubre si te compensa reducir la cuota o el plazo al amortizar parte de tu hipoteca: intereses que ahorras, nueva cuota y efecto de la comisión.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/amortizacion-anticipada");

const preguntas = [
  { p: "¿Es mejor reducir la cuota o el plazo?", r: "Reducir el plazo suele ahorrar más intereses porque terminas de pagar antes. Reducir la cuota te da más margen cada mes y es preferible si tu prioridad es la liquidez o la seguridad ante imprevistos. La calculadora te muestra el ahorro neto de las dos opciones para que compares con tus números." },
  { p: "¿Cuánto puede cobrarme el banco por amortizar antes?", r: "La Ley 5/2019 limita la comisión: en hipotecas variables, hasta el 0,25 % del capital amortizado durante los tres primeros años o el 0,15 % durante los cinco primeros, según lo pactado; en hipotecas fijas, hasta el 2 % los diez primeros años y el 1,5 % después, y solo si el banco acredita una pérdida financiera. Las hipotecas anteriores a la ley pueden tener condiciones distintas, así que revisa tu contrato." },
  { p: "¿Puedo amortizar solo una parte?", r: "Sí. La amortización parcial permite entregar una cantidad concreta (por ejemplo, la paga extra o un ahorro) y decidir si se reduce la cuota o el plazo. Pide a la entidad que te confirme por escrito la opción elegida, porque algunas la aplican por defecto de una forma u otra." },
  { p: "¿Compensa amortizar si tengo otras deudas o inversiones?", r: "Compara el tipo de tu hipoteca con el coste de tus otras deudas y con la rentabilidad segura que podrías conseguir con ese dinero. Conviene amortizar antes las deudas más caras, como tarjetas o préstamos personales, y mantener un fondo de emergencia antes de destinar ahorros a la hipoteca." },
  { p: "¿Qué pasa en una hipoteca variable?", r: "La calculadora supone un tipo constante. En una variable, el ahorro real de intereses será mayor si el euríbor sube y menor si baja. Aun así, el orden de magnitud sirve para decidir entre reducir cuota o plazo." },
];

export default function Page() {
  const r = amortizacionAnticipada({ capitalPendiente: 150000, tin: 3, anosRestantes: 25, importe: 10000, comision: 0 });
  return <PaginaHerramienta slug="amortizacion-anticipada" titulo={TITULO} intro="Indica lo que te queda por pagar y cuánto quieres amortizar: la herramienta compara reducir la cuota con reducir el plazo y descuenta la comisión."
    herramienta={<CalculadoraAmortizacion />}
    explicacion={<>
      <h2>Qué ocurre cuando amortizas una parte de la hipoteca</h2>
      <p>Cuando entregas dinero extra al banco, ese importe se resta del capital pendiente. Como los intereses se calculan sobre lo que debes, cada euro amortizado deja de generar intereses durante el resto de la vida del préstamo. Después tienes dos opciones: mantener la cuota y acabar de pagar antes, o mantener el plazo y pagar una cuota menor.</p>
      <h2>Un ejemplo con números</h2>
      <p>Supón una hipoteca con {eur(150000)} pendientes, un 3 % de interés y 25 años por delante: la cuota es de {eur(r.cuotaActual, 2)} al mes y todavía pagarías {eur(r.interesesActuales)} en intereses. Si amortizas {eur(10000)} sin comisión y mantienes la cuota, acortarías el préstamo a {Math.floor(r.reducirPlazo.meses / 12)} años y {r.reducirPlazo.meses % 12} meses y te ahorrarías {eur(r.reducirPlazo.ahorroBruto)}. Si prefieres mantener el plazo, la cuota bajaría a {eur(r.reducirCuota.cuota, 2)} y el ahorro sería de {eur(r.reducirCuota.ahorroBruto)}.</p>
      <p>La opción de reducir el plazo ahorra más porque sigues amortizando capital al ritmo anterior, mientras que bajar la cuota reparte el beneficio en cuotas pequeñas. A cambio, la cuota más baja te deja más flexibilidad si tus ingresos cambian.</p>
      <h2>La comisión puede cambiar la decisión</h2>
      <p>En una hipoteca fija, la comisión puede llegar al 2 % del importe amortizado. Sobre {eur(10000)}, eso son {eur(200)}, que se descuentan del ahorro. Si la cantidad amortizada es pequeña o queda poco plazo, el ahorro de intereses puede no compensar. Por eso la herramienta muestra el ahorro neto, ya con la comisión restada.</p>
      <h2>Cómo usar bien la calculadora</h2>
      <p>Consulta en tu último recibo o en la banca online el capital pendiente y el tipo de interés actual, y calcula los años que te quedan con la fecha de vencimiento. Prueba distintos importes: a veces amortizar la mitad de lo previsto ya consigue buena parte del ahorro. Antes de hacerlo, confirma con tu entidad las condiciones, los plazos de la operación y cómo quedará el cuadro de amortización.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
      { label: "Banco de España: cuota hipotecaria", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html" },
      { label: "Banco de España: plazo de amortización", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Plazo_de_amortizacion.html" },
    ]}
    guias={["amortizar-hipoteca-cuota-o-plazo", "comision-amortizacion-anticipada-hipoteca", "subrogacion-novacion-hipoteca", "tin-tae-diferencias"]}
  />;
}
