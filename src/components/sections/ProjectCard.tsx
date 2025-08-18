"use client";

import type { Project } from '@/data/projects';
import { ExternalLink, Github } from 'lucide-react';
import { useTranslations } from '@/hooks/useTranslations';

interface ProjectCardProps {
    project: Project;
    title: string;
    description: string;
}

const ProjectCard = ({ project, title, description }: ProjectCardProps) => {
    const t = useTranslations();

    return (
        <div className="max-sm:w-auto flex flex-col h-full bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-primary/20 transition-all duration-300">
            <img 
                src={project.image} 
                alt={`${t.Projects.alternativeText} ${title}`}
                className="w-full h-48 object-cover flex-shrink-0" // Añadimos flex-shrink-0 para evitar que la imagen se encoja
            />
        
            <div className="p-6 flex flex-col flex-grow">
                {/* Encabezado de la tarjeta */}
                <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
                    <p className="text-muted-foreground mb-4">{description}</p>
                </div>

                {/* 👇 Pie de la tarjeta: Este es el nuevo grupo 👇 */}
                <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-2 mb-4 max-lg:justify-center">
                        {project.tags.map((tag) => (
                        <span key={tag} className="bg-border text-foreground font-semibold px-2.5 py-0.5 rounded-full text-xs transition-all hover:brightness-125">
                            {tag}
                        </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 max-lg:flex-wrap max-lg:justify-center  ">
                        {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0  rounded-lg px-2 py-1  flex items-center gap-1 bg-primary text-primary-foreground hover:brightness-110 shadow-lg hover:shadow-foreground/35 hover:bg-foreground hover:dark:text-[#0F172A] transition-all duration-300">
                            <ExternalLink size={18} />
                            {t.Buttons.demo}
                        </a>
                        )}
                        <div className="flex items-center gap-4  ">
                            {project.frontendRepoUrl && (
                                <a href={project.frontendRepoUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg flex items-center px-2 py-1 gap-1 bg-primary text-primary-foreground hover:brightness-110 shadow-lg hover:shadow-foreground/35 hover:bg-foreground hover:dark:text-[#0F172A] transition-all duration-300">
                                <Github size={18} />
                                {project.backendRepoUrl ? t.Buttons.frontend : t.Buttons.code}
                                </a>
                            )}
                            {project.backendRepoUrl && (
                                <a href={project.backendRepoUrl} target="_blank" rel="noopener noreferrer" className="   rounded-lg flex items-center gap-1 px-2 py-1 bg-primary text-primary-foreground hover:brightness-110 shadow-lg hover:shadow-foreground/35 hover:bg-foreground hover:dark:text-[#0F172A] transition-all duration-300">
                                <Github size={18} />
                                {t.Buttons.backend}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;