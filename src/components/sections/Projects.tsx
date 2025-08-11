"use client";
import { useTranslations } from '@/hooks/useTranslations';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '@/data/projects';

const Projects = () => {
    const t = useTranslations();

    return (
        <section id="proyectos" className="py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
                <span dangerouslySetInnerHTML={{ __html: t.Projects.title.replace('Proyectos', '<span class="text-primary">Proyectos</span>').replace('Projects', '<span class="text-primary">Projects</span>') }} />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {PROJECTS.map((project) => {
                const projectId = String(project.id) as keyof typeof t.ProjectDetails;
                const details = t.ProjectDetails[projectId];
                
                return (
                    <ProjectCard 
                    key={project.id} 
                    project={project}
                    title={details.title}
                    description={details.description}
                    translations={t} 
                    />
                );
                })}
            </div>
        </section>
    );
};

export default Projects;