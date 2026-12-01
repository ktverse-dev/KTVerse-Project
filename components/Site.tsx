import Link from "next/link";
import MemberNav from "@/components/MemberNav";
export function Nav(){return <header className="nav"><Link href="/" className="brand">KTV.</Link><MemberNav /></header>}
export function Footer(){return <footer className="footer"><span>© {new Date().getFullYear()} KTVerse · An unofficial fan initiative.</span><span>Two Journeys. One Universe.</span></footer>}
export function Layout({children}:{children:React.ReactNode}){return <div className="shell"><Nav/>{children}<Footer/></div>}
