import styles from "./edition-table.module.css";

export type EditionTableData = {
  title: string;
  headers: string[];
  rows: (string[] | { group: string })[];
  page: number;
};

export default function EditionTable({
  table,
  file,
}: {
  table: EditionTableData;
  file: string;
}) {
  return (
    <figure className={styles.figure}>
      <div className={styles.scroll} role="region" aria-label={table.title} tabIndex={0}>
        <table className={styles.table}>
          <caption>{table.title}</caption>
          <thead>
            <tr>{table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((row, index) => (
              Array.isArray(row) ? (
                <tr key={index}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((cell, column) => <td key={column}>{cell}</td>)}
                </tr>
              ) : (
                <tr key={row.group} className={styles.group}>
                  <th colSpan={table.headers.length}>{row.group}</th>
                </tr>
              )
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>
        <a href={`/publications/${file}#page=${table.page}`}>Consultar la tabla original</a>.
      </figcaption>
    </figure>
  );
}
