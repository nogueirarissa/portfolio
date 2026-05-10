"use client";
import Link from "next/link";
import Image from "next/image";
import logoImg from "../img/logo.png"


export default function Navbar() {
    return (
        <nav className="fixed top-10 left-1/2 -translate-x-1/2 w-full max-w-5xl z-[100] px-6 flex justify-between items-center">

            {/* Logo com o Ícone do Casco */}
            <div className="flex items-center gap-3">
                <div className="w-15 h-15 relative">
                    <Image src={logoImg} alt="Logo Casco Tartaruga" fill className="object-contain" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-black">
                    
                </div>
            </div>

            {/* Bloco de Navegação Brutalista */}
            <div className="flex gap-8 bg-white border-2 border-black px-6 py-3 shadow-[4px_4px_0px_0px_#000000]">
                <Link href="#works" className="text-[10px] font-bold uppercase tracking-widest hover:text-[#ff0080] transition-colors">
                    Works
                </Link>
                <Link href="#about" className="text-[10px] font-bold uppercase tracking-widest hover:text-[#ff0080] transition-colors">
                    About
                </Link>
                <Link href="#connect" className="text-[10px] font-bold uppercase tracking-widest text-[#ff0080] transition-colors">
                    Connect
                </Link>
            </div>
        </nav>
    );
}