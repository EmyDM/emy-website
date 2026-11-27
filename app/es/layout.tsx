import type {Metadata} from 'next';
export const metadata:Metadata={title:{default:"EMY — arquitectura de datos verificables",template:'%s — EMY'},description:"Objetos, acontecimientos y evidencias integrados en un historial verificable.",openGraph:{locale:'es_ES'}};
export default function Layout({children}:{children:React.ReactNode}){return <div lang="es">{children}</div>}
