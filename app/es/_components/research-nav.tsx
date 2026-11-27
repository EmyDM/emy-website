import Link from "@/components/site-link";
export default function ResearchNav({ current }: { current: string }) {
  const links = [
    ["Panorama general", "/es/research"],
    ["Artículos", "/es/research/publications"],
    ["Capítulos de libros", "/es/research/books"],
    ["Patentes", "/es/research/patents"],
    ["Legislación de Kazajistán", "/es/research/legislation"],
  ];
  return (
    <nav className="research-nav" aria-label="Secciones de investigación">
      {links.map(([label, href]) => (
        <Link
          href={href}
          key={href}
          aria-current={current === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
