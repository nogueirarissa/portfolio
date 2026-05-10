"use client";
import { motion } from "framer-motion";

interface ProjectProps {
    title: string;
    description: string;
    tags: string[];
    color: string;
    id: string;
}

export default function ProjectCard({ title, description, tags, color, id }: ProjectProps) {
    return (
        <motion.div
            whileHover={{ y: -10, x: -10, boxShadow: `15px 15px 0px 0px ${color}` }}
            className="bg-white border-[3px] border-black p-8 flex flex-col gap-6 transition-all relative group h-full"
        >
            {/* Header do Card */}
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                PROJECT_{id}
            </span>

            {/* Título - Forçando a cor PRETA absoluta para não apagar */}
            <h3 className="text-3xl font-black text-black leading-none uppercase">
                {title}
            </h3>

            {/* Descrição */}
            <p className="text-sm text-slate-700 font-medium leading-relaxed">
                {description}
            </p>

            {/* Tags com Alto Contraste (Estilo Brutalista) */}
            <div className="flex flex-wrap gap-2 mt-auto pt-4">
                {tags.map(tag => (
                    <span
                        key={tag}
                        className="text-[10px] font-black border-2 border-black text-black px-2 py-1 uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}