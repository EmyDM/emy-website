import styles from "./green-finance-figures.module.css";

const figures = {
  1: {
    title: "Transformación de los instrumentos financieros de la economía",
    page: 5,
    center: "Arquitectura de las finanzas verdes",
    groups: [
      ["Taxonomía verde", "Objetivos y parámetros generales de los proyectos financiables con bonos y préstamos verdes."],
      ["Estándares verdes", "Certificación conforme a los aspectos ambientales, económicos y sociales de los ODS."],
      ["Seguros verdes", "Tipos, condiciones y procedimiento de los seguros ambientales obligatorios y voluntarios."],
      ["Bonos verdes", "Estos bonos y otros instrumentos requieren confirmación independiente conforme a los criterios ESG, los estándares y la taxonomía."],
      ["Criterios verdes para proyectos", "Evaluación según la taxonomía aprobada, los estándares y los criterios ESG."],
    ],
  },
  2: {
    title: "Clasificación ampliada de los instrumentos financieros",
    page: 6,
    groups: [
      ["Instrumentos primarios", "Contrato de préstamo, contrato de depósito bancario, acuerdo de préstamo, cesión de un crédito dinerario, instrumentos de patrimonio y dinero, contrato de cuenta bancaria, arrendamiento financiero, fianza y garantía bancaria."],
      ["Derivados", "Contratos a plazo, futuros, permutas de intereses, permutas de divisas, opciones financieras y operaciones de recompra (repo)."],
      ["Opciones de carácter especulativo", "Opciones de compra (call) y de venta (put)."],
      ["Opciones de carácter inversor", "Warrants y derechos de adquisición preferente de acciones."],
    ],
  },
  3: {
    title: "Participantes en el mercado de finanzas verdes e inversión responsable",
    page: 7,
    groups: [
      ["Sector público", "Autoridades reguladoras, examen y emisiones."],
      ["Sector no gubernamental · Evaluación", "Examen, análisis, investigación, evaluación, admisión a cotización y calificaciones."],
      ["Sector no gubernamental · Financiación", "Inversores, bancos, aseguradoras y empresas de arrendamiento financiero."],
      ["Sector no gubernamental · Empresas y clientes", "Empresas, emisores, prestatarios y consumidores de productos financieros."],
    ],
  },
  4: {
    title: "Proyección de las fuentes de financiación, porcentaje de beneficios para los bancos de segundo nivel y justificación de su asignación",
    page: 8,
    groups: [
      ["Criterios del esquema", "Formato electrónico, emisión por el banco central, acceso público e intercambio entre pares (P2P)."],
      ["Instrumentos del esquema", "Monedas virtuales, cuentas de reserva y de depósito, moneda local, efectivo, depósitos bancarios y dinero móvil, moneda digital de banco central (CBDC) para uso interinstitucional y para el público, y criptomonedas de uso interinstitucional y general."],
    ],
  },
  5: {
    title: "Enfoque regulatorio sobre los criterios ESG",
    page: 9,
    steps: [
      "Regulación supranacional de las asociaciones políticas o económicas de Estados.",
      "Códigos nacionales de administración responsable y de gobierno corporativo.",
      "Regulación nacional del derecho societario y de las cuestiones ambientales y sociales.",
      "Iniciativas voluntarias de divulgación ESG de los participantes del mercado.",
    ],
  },
  6: {
    title: "Instrumentos financieros vinculados a ESG",
    page: 10,
    groups: [
      ["Bonos verdes", "Fondos destinados a proyectos ambientales o climáticos."],
      ["Bonos sociales", "Fondos destinados a proyectos sociales."],
      ["Bonos azules", "Fondos destinados a proyectos marinos o relacionados con el agua."],
      ["Bonos sostenibles", "Fondos destinados a proyectos de impacto social o ambiental alineados con los ODS de las Naciones Unidas."],
    ],
  },
  7: {
    title: "Préstamos vinculados al desarrollo sostenible o a ESG",
    page: 10,
    groups: [
      ["Préstamos verdes", "Financian proyectos ambientales o climáticos."],
      ["Préstamos sociales", "Financian proyectos de impacto social."],
      ["Préstamos de sostenibilidad", "Financian proyectos ambientales y sociales."],
      ["Préstamos vinculados a objetivos de sostenibilidad (SLL o SIL)", "Por lo general son líneas de crédito renovables (RCF). Su tipo de interés se ajusta parcialmente según el desempeño del prestatario en los indicadores de desarrollo sostenible."],
    ],
  },
} as const;

const moneyLabels = [
  { x: 284, y: 49, lines: ["Monedas", "virtuales"] },
  { x: 361, y: 120, lines: ["Cuentas de reserva"] },
  { x: 462, y: 133, lines: ["Moneda local"] },
  { x: 294, y: 169, lines: ["Cuentas de", "depósito"] },
  { x: 412, y: 174, lines: ["CBDC", "(interinstitucional)"] },
  { x: 341, y: 221, lines: ["CBDC", "(público)"] },
  { x: 309, y: 266, lines: ["Efectivo"] },
  { x: 444, y: 243, lines: ["Criptomonedas", "(interinstitucionales)"] },
  { x: 60, y: 296, lines: ["Depósitos bancarios", "y dinero móvil"] },
  { x: 577, y: 331, lines: ["Criptomonedas"] },
];

function MoneyClassification() {
  return (
    <svg className={styles.diagram} viewBox="0 0 666 380" role="img" aria-labelledby="finanzas-verdes-monedas-title">
      <title id="finanzas-verdes-monedas-title">Clasificación de formas de dinero conforme a cuatro criterios</title>
      <g fill="none" strokeWidth="4">
        <ellipse cx="342.5" cy="152.1" rx="176.3" ry="85.6" transform="rotate(49.4 342.5 152.1)" stroke="#a97903" />
        <ellipse cx="366.2" cy="156.5" rx="181.5" ry="80.3" transform="rotate(-40.6 366.2 156.5)" stroke="#255cbb" />
        <ellipse cx="253.3" cy="217" rx="172" ry="102.3" transform="rotate(48.1 253.3 217)" stroke="#bb3838" />
        <ellipse cx="438.2" cy="230.8" rx="171.5" ry="103.2" transform="rotate(-36.7 438.2 230.8)" stroke="#278154" />
      </g>
      <g fill="none" stroke="#526164">
        <path d="M135 303H243V121" />
        <path d="M510 267H578V314" />
      </g>
      <g className={styles.criteria}>
        <text x="165" y="26" fill="#795500">Electrónico</text>
        <text x="480" y="41" fill="#174598">Emitido por el banco central</text>
        <text x="40" y="120" fill="#992626">Público</text>
        <text x="586" y="120" fill="#1d683f">P2P</text>
      </g>
      <g className={styles.labels}>
        {moneyLabels.map(({ x, y, lines }) => (
          <text key={lines.join(" ")} x={x} y={y} textAnchor="middle">
            {lines.map((line, i) => (
              <tspan key={line} x={x} dy={i === 0 ? 0 : 15}>{line}</tspan>
            ))}
          </text>
        ))}
      </g>
    </svg>
  );
}

export default function GreenFinanceFigure({ number }: { number: number }) {
  const figure = figures[number as keyof typeof figures];
  if (!figure) return null;

  return (
    <figure className={styles.figure} id={`finanzas-verdes-figura-${number}`}>
      <figcaption><strong>Figura {number}. {figure.title}</strong></figcaption>
      {"center" in figure && <strong className={styles.center}>{figure.center}</strong>}
      {number === 4 && <MoneyClassification />}
      {"groups" in figure && (
        <dl className={styles.groups}>
          {figure.groups.map(([term, detail]) => (
            <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      )}
      {"steps" in figure && (
        <ol className={styles.steps}>
          {figure.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      )}
      {number === 4 && <p>El rótulo del original alude a porcentajes. El esquema publicado no aporta cifras de reparto.</p>}
      <small>
        Elaboración de las autoras.{" "}
        <a href={`/publications/05_Digital_future_green_finance_2024.pdf#page=${figure.page}`}>
          Consultar la figura original
        </a>.
      </small>
    </figure>
  );
}
