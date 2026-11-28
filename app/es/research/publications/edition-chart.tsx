import styles from "./edition-chart.module.css";

export type EditionChartData = {
  title: string;
  slices: { label: string; value: number }[];
  page: number;
};

const colors = ["#006d7a", "#b1b4b1", "#234e78", "#597e3d"];

export default function EditionChart({ chart, file }: { chart: EditionChartData; file: string }) {
  let cursor = 0;
  const stops = chart.slices.map(({ value }, index) => {
    const start = cursor;
    cursor += value;
    return `${colors[index]} ${start}% ${cursor}%`;
  });

  return (
    <figure className={styles.figure}>
      <figcaption>{chart.title}</figcaption>
      <div className={styles.body}>
        <div aria-hidden="true" className={styles.pie} style={{ background: `conic-gradient(${stops.join(", ")})` }} />
        <ul className={styles.legend}>
          {chart.slices.map(({ label, value }, i) => (
            <li key={label}>
              <span aria-hidden="true" className={styles.swatch} style={{ backgroundColor: colors[i] }} />
              <span>{label}</span>
              <strong>{value} %</strong>
            </li>
          ))}
        </ul>
      </div>
      <small>Elaboración de los autores. <a href={`/publications/${file}#page=${chart.page}`}>Consultar la figura original</a>.</small>
    </figure>
  );
}
