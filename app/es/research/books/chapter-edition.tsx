import { Fragment } from "react";
import source from "@/docs/edicion-es/sociedad-digital-y-derecho-2-1.md?raw";
import flower from "@/docs/edicion-es/figuras/flor-monetaria.svg?inline";
import participation from "@/docs/edicion-es/figuras/participacion-ciudadana.svg?inline";
import egov from "@/docs/edicion-es/figuras/servicios-egov.svg?inline";
import ods from "@/docs/edicion-es/figuras/ods-derecho-informacion.svg?inline";
import usaid from "@/docs/edicion-es/figuras/ecosistema-digital-usaid.svg?inline";
import emy from "@/docs/edicion-es/figuras/sistema-emy.svg?inline";
import eif from "@/docs/edicion-es/figuras/marco-europeo-interoperabilidad.svg?inline";
import centers from "@/docs/edicion-es/figuras/ventanilla-unica-kazajistan.svg?inline";
import dzeta from "@/docs/edicion-es/figuras/dzeta-estructura.svg?inline";
import reports from "@/docs/edicion-es/figuras/dzeta-denuncias.svg?inline";
import complaints from "@/docs/edicion-es/figuras/dzeta-inaccion.svg?inline";
import kud from "@/docs/edicion-es/figuras/kud-activos-virtuales.svg?inline";

const figures: Record<string, string> = {
  "flor-monetaria.svg": flower,
  "participacion-ciudadana.svg": participation,
  "servicios-egov.svg": egov,
  "ods-derecho-informacion.svg": ods,
  "ecosistema-digital-usaid.svg": usaid,
  "sistema-emy.svg": emy,
  "marco-europeo-interoperabilidad.svg": eif,
  "ventanilla-unica-kazajistan.svg": centers,
};
const diagrams = [
  { src: dzeta, alt: "Estructura de Dzeta KZ y relaciones entre las compañías y los depositantes." },
  { src: reports, alt: "Denuncias de las personas afectadas y remisión entre la Fiscalía, el DIE y la Policía." },
  { src: complaints, alt: "Reclamaciones por inacción dirigidas a la Presidencia, el Ministerio del Interior y la Agencia de Seguimiento Financiero." },
  { src: kud, alt: "Clasificación de Kud según la naturaleza tecnológica, económica y jurídica, e informativa y aplicada." },
];

const original = "/publications/Digital_society_and_law_chapter_2.pdf";
const notes = Array.from(source.matchAll(/^\[\^([\w-]+)\]: (.+)$/gm));
const noteNumbers = new Map(notes.map(([, id], index) => [id, index + 1]));
const main = source.slice(0, notes[0].index).trim();
const blocks = main.split(/\n{2,}/);
const contents = blocks
  .filter((block) => block.startsWith("## "))
  .map((block, index) => ({ label: block.slice(3), id: `capitulo-seccion-${index + 1}` }));

function inline(value: string) {
  const parts = value.split(/(\[\^[\w-]+\]|\[[^\]\n]+\]\([^)\n]+\)|\*\*[^*]+\*\*|\*<u>[^<]+<\/u>\*|\*[^*]+\*|~~[^~]+~~|`[^`]+`)/g);
  return parts.map((part, index) => {
    const note = part.match(/^\[\^([\w-]+)\]$/);
    if (note) return <sup key={index}><a href={`#nota-${note[1]}`} aria-label={`Nota ${noteNumbers.get(note[1])}`}>{noteNumbers.get(note[1])}</a></sup>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const sourceLink = href.startsWith("../../public/publications/")
        ? href.replace("../../public", "")
        : href;
      if (!/^https?:\/\//.test(sourceLink) && !sourceLink.startsWith("/publications/")) return label;
      return <a href={sourceLink} key={index}>{label}</a>;
    }
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*<u>")) return <em key={index}><u>{part.slice(4, -5)}</u></em>;
    if (part.startsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("~~")) return <del key={index}>{part.slice(2, -2)}</del>;
    if (part.startsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return part;
  });
}

function cells(row: string) {
  return row.trim().slice(1, -1).split("|").map((cell) => cell.trim());
}

export default function ChapterEdition() {
  let sectionIndex = 0;
  let diagramIndex = 0;
  return (
    <article className="prose article-body chapter-edition" id="capitulo-en-espanol">
      <h2>Sociedad digital y derecho</h2>
      <nav aria-label="Índice del capítulo">
        <ul>
          {contents.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          <li><a href="#notas-del-capitulo">Notas y fuentes</a></li>
        </ul>
      </nav>
      {blocks.slice(1).map((block, index) => {
        if (block.startsWith("## ")) {
          const { id, label } = contents[sectionIndex++];
          return <h3 id={id} key={id}>{label}</h3>;
        }
        const pages = block.match(/^### (Páginas? \d+(?:–\d+)?)$/);
        if (pages) {
          const printedPage = Number(pages[1].match(/\d+/)?.[0]);
          return <h4 key={index}><a href={`${original}#page=${printedPage - 67}`}>{pages[1]}</a></h4>;
        }
        const figure = block.match(/^!\[([^\]]+)\]\(figuras\/([\w.-]+)\)$/);
        if (figure || block.startsWith("```mermaid")) {
          const { src, alt } = figure ? { src: figures[figure[2]], alt: figure[1] } : diagrams[diagramIndex++];
          return <img className="chapter-figure" src={src} alt={alt} loading="lazy" key={index} />;
        }
        if (block.startsWith("| ")) {
          const [heading, , ...rows] = block.split("\n");
          return (
            <div className="chapter-table" key={index} tabIndex={0} role="region" aria-label="Tabla del capítulo">
              <table>
                <thead><tr>{cells(heading).map((cell, column) => <th key={column} scope="col">{inline(cell)}</th>)}</tr></thead>
                <tbody>{rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>{cells(row).map((cell, column) => column === 0
                    ? <th key={column} scope="row">{inline(cell)}</th>
                    : <td key={column}>{inline(cell)}</td>)}</tr>
                ))}</tbody>
              </table>
            </div>
          );
        }
        const ordered = /^\d+\. /.test(block);
        if (ordered || block.startsWith("- ")) {
          const Tag = ordered ? "ol" : "ul";
          return <Tag key={index}>{block.split("\n").map((line, row) => <li key={row}>{inline(line.replace(/^(?:\d+\.|-) /, ""))}</li>)}</Tag>;
        }
        if (block.startsWith("> ")) return <blockquote key={index}>{inline(block.slice(2))}</blockquote>;
        return <p key={index}>{inline(block)}</p>;
      })}
      <h3 id="notas-del-capitulo">Notas y fuentes</h3>
      <ol>
        {notes.map(([, id, note]) => <li id={`nota-${id}`} key={id}><Fragment>{inline(note)}</Fragment></li>)}
      </ol>
    </article>
  );
}
