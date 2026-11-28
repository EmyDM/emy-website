import styles from "./green-finance-figures.module.css";

export default function EmyEcosystemDiagram() {
  return (
    <figure className={styles.figure}>
      <figcaption><strong>Ecosistema EMY</strong></figcaption>
      <svg className={styles.diagram} viewBox="0 0 685 467" role="img" aria-labelledby="emy-diagram-title emy-diagram-desc">
        <title id="emy-diagram-title">Estructura del ecosistema EMY</title>
        <desc id="emy-diagram-desc">
          El sistema de derechos y obligaciones interactúa con el metaverso y los usuarios.
          Los datos pasan por el registro y la identificación, el código EMY y la formación
          del activo. Los módulos de control enlazan con la confirmación de derechos, la
          tokenización y los contratos inteligentes.
        </desc>
        <defs>
          <marker id="emy-ecosystem-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
            <path d="M0 0 6 3 0 6Z" fill="#33554b" />
          </marker>
        </defs>
        <rect x="165" y="18" width="365" height="431" rx="5" fill="#f0f8f4" stroke="#77998c" strokeDasharray="7 5" />
        <g fill="none" stroke="#33554b" strokeWidth="1.5" markerEnd="url(#emy-ecosystem-arrow)">
          <path d="M348 98V117 M348 147V154 M348 184V191 M348 221V228" />
          <path d="M72 180V74H192 M192 74H72V180 M612 180V74H503 M503 74H612V180" />
          <path d="M72 275V404H291 M291 404H72V275 M612 275V404H404 M404 404H612V275" />
          <path d="M245 347V386H291 M291 386H245V347 M450 347V386H404 M404 386H450V347" />
        </g>
        <path d="M348 258V280 M348 347V382" fill="none" stroke="#33554b" strokeWidth="1.5"
          markerStart="url(#emy-ecosystem-arrow)" markerEnd="url(#emy-ecosystem-arrow)" />
        <g fill="#fff" stroke="#33554b" strokeWidth="1.5">
          <rect x="192" y="51" width="311" height="47" rx="4" />
          <rect x="252" y="117" width="192" height="30" rx="4" />
          <rect x="252" y="154" width="192" height="30" rx="4" />
          <rect x="252" y="191" width="192" height="30" rx="4" />
          <rect x="252" y="228" width="192" height="30" rx="4" />
          <rect x="190" y="280" width="111" height="67" rx="4" />
          <rect x="305" y="280" width="86" height="67" rx="4" />
          <rect x="395" y="280" width="110" height="67" rx="4" />
          <rect x="291" y="382" width="113" height="51" rx="4" />
          <rect x="10" y="180" width="123" height="95" rx="4" />
          <rect x="551" y="180" width="123" height="95" rx="4" />
        </g>
        <g fill="#19392f" fontFamily="system-ui, sans-serif" fontSize="13" textAnchor="middle">
          <text x="348" y="39" fontWeight="700">Ecosistema EMY</text>
          <text x="348" y="70"><tspan x="348">Gestión de derechos y obligaciones</tspan><tspan x="348" dy="17">de las personas en línea</tspan></text>
          <text x="348" y="136">Datos digitales</text>
          <text x="348" y="173">Registro e identificación (KYC)</text>
          <text x="348" y="210">Código EMY</text>
          <text x="348" y="247">Activo digital</text>
          <text x="245" y="310"><tspan x="245">Tokenización</tspan><tspan x="245" dy="16">Token EMY</tspan></text>
          <text x="348" y="302" fontSize="11"><tspan x="348">Confirmación</tspan><tspan x="348" dy="14">y registros</tspan><tspan x="348" dy="14">de derechos</tspan></text>
          <text x="450" y="310"><tspan x="450">Contratos</tspan><tspan x="450" dy="16">inteligentes</tspan></text>
          <text x="348" y="404"><tspan x="348">Módulos</tspan><tspan x="348" dy="16">de control</tspan></text>
          <text x="72" y="232">Metaverso</text>
          <text x="612" y="232">Usuario</text>
        </g>
      </svg>
      <a href="/publications/07_Digital_rights_assets_ecosystems_2024.pdf#page=11">Consultar el diagrama original</a>.
    </figure>
  );
}
