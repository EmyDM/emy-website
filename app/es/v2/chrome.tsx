"use client";
import LanguageSwitcher from "@/components/language-switcher";
import { useState } from "react";
import Link from "@/components/site-link";
const links = [["Investigación", "/es/research"], ["Producto", "/es/products"], ["El proyecto", "/es/about"], ["Contacto", "/es/contact"]];
export function V2Header() {
    const [open, setOpen] = useState(false);
    return <header className="v2-header"><div className="wrap v2-nav">
    <Link className="v2-brand" href="/es" aria-label="EMY — inicio"><img src="/emy-logo.png" alt="EMY"/><span>{"Investigación / Producto"}</span></Link>
    <nav className="v2-links" aria-label="Navegación principal">{links.map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</nav>
    <button type="button" className="v2-menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Cerrar" : "Menú"}</button>
  </div>{open && <nav className="v2-mobile" aria-label="Navegación móvil">{links.map(([name, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{name}</Link>)}</nav>}<div className="wrap language-bar"><LanguageSwitcher /></div></header>;
}
export function V2Footer() { return <footer className="v2-footer"><div className="wrap v2-footer-inner"><div><strong>EMY</strong><p>{"Investigación y fundamentos de los datos verificables."}</p></div><div><Link href="/es/research">{"Investigación"}</Link><Link href="/es/products">{"Producto"}</Link><Link href="/es/author">{"Autora del proyecto"}</Link><Link href="/es/research/legislation">{"Legislación de Kazajistán"}</Link><Link href="/es/contact">{"Contacto"}</Link></div></div></footer>; }
