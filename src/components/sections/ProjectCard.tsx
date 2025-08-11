import type { Project } from '@/data/projects';
import { ExternalLink, Github } from 'lucide-react';
import es from '@/messages/es.json'; 
import { useTranslations } from '@/hooks/useTranslations';

interface ProjectCardProps {
    project: Project;
    title: string;
    description: string;
    translations: typeof es;
}

const ProjectCard = ({ project, title, description, translations }: ProjectCardProps) => {
    const t = useTranslations();
    return (
        <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-primary/50 transition-all duration-300">
        <img src={project.image} alt={`${t.Projects.alternativeText}  ${title}`} className="w-full h-48 object-cover" />
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
                <p className="text-muted-foreground mb-4">{description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                    <span key={tag} className="bg-border text-foreground text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {tag}
                    </span>
                ))}
                </div>

                <div className="flex items-center gap-4 mt-4 ">
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg px-2 py-0.3 flex items-center gap-1 bg-primary text-primary-foreground hover:brightness-110 shadow-lg hover:shadow-foreground/35 transition-all">
                        <ExternalLink size={18} />
                        {translations.Buttons.demo}
                        </a>
                    )}
                    <div className="flex items-center gap-4">
                        {project.frontendRepoUrl && (
                        <a href={project.frontendRepoUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg flex items-center px-2 py-0.3 gap-1 bg-primary text-primary-foreground hover:brightness-110 shadow-lg hover:shadow-foreground/35 transition-all">
                            <Github size={18} />
                            {project.backendRepoUrl ? translations.Buttons.frontend : translations.Buttons.code}
                        </a>
                        )}
                        {project.backendRepoUrl && (
                        <a href={project.backendRepoUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg flex items-center gap-1 px-2 py-0.3 bg-primary text-primary-foreground hover:brightness-125 shadow-lg hover:shadow-foreground/35 transition-all">
                            <Github size={18} />
                            {translations.Buttons.backend}
                        </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;