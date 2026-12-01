import Link from "next/link";
export function Nav(){return <header className="nav"><Link href="/" className="brand">KTV.</Link><nav className="navlinks"><Link href="/#stories">STORIES</Link><Link href="/community">COMMUNITY</Link><Link href="/updates">UPDATES</Link><Link href="/login" className="gold">SIGN IN ↗</Link></nav></header>}
export function Footer(){return <footer className="footer"><span>© {new Date().getFullYear()} KTVerse · An unofficial fan initiative.</span><span>Two Journeys. One Universe.</span></footer>}
export function Layout({children}:{children:React.ReactNode}){return <div className="shell"><Nav/>{children}<Footer/></div>}
