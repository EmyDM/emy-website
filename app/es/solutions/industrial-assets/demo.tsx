"use client";
import { useState } from "react";
const events = [
  {
    name: "Recepción",
    time: "01.04.2026",
    source: "Sistema contable",
    basis: "Documento de recepción",
    result: "Se creó el objeto y se vinculó al registro contable",
    id: "EV-001",
  },
  {
    name: "Traslado",
    time: "15.04.2026",
    source: "Sistema contable",
    basis: "Documento de traslado",
    result: "Se actualizó la ubicación en el sistema contable",
    id: "EV-002",
  },
  {
    name: "Inventario",
    time: "22.04.2026",
    source: "Captura móvil",
    basis: "Tarea, escaneo y foto",
    result: "Se confirmó la ubicación real y se detectó una discrepancia",
    id: "EV-003",
  },
  {
    name: "Verificación",
    time: "23.04.2026",
    source: "Especialista responsable",
    basis: "Comparación del registro y del evento",
    result: "La discrepancia se remitió al sistema contable para su resolución",
    id: "EV-004",
  },
];
export default function Demo() {
  const [i, set] = useState(2);
  const e = events[i];
  return (
    <div>
      <div
        className="timeline"
        role="group"
        aria-label="Seleccionar un evento del ciclo de vida"
      >
        {events.map((x, j) => (
          <button
            key={x.id}
            className={i === j ? "active" : ""}
            onClick={() => set(j)}
            aria-pressed={i === j}
          >
            {String(j + 1).padStart(2, "0")} {x.name}
          </button>
        ))}
      </div>
      <div className="detail" aria-live="polite">
        <span className="badge">
          {"Modelo de demostración con datos ficticios"}
        </span>
        <h3>{e.name}</h3>
        <dl>
          <dt>{"Fecha"}</dt>
          <dd>{e.time}</dd>
          <dt>{"Fuente"}</dt>
          <dd>{e.source}</dd>
          <dt>{"Fundamento"}</dt>
          <dd>{e.basis}</dd>
          <dt>{"Evento"}</dt>
          <dd>{e.id}</dd>
          <dt>{"Resultado"}</dt>
          <dd>
            <strong>{e.result}</strong>
          </dd>
        </dl>
      </div>
    </div>
  );
}
