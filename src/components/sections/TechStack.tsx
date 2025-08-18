"use client";
import { SKILL_CATEGORIES } from "@/data/skills";
import es from '@/messages/es.json'; 
import { useTranslations } from '@/hooks/useTranslations';

interface TechCardProps {
    
    translations: typeof es;
}

const TechStack = () => {
    const t = useTranslations();
    return (
        <section id="stack" className="py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
                <span dangerouslySetInnerHTML={{ __html: t.TechStack.title.replace('tecnologico', '<span class="text-primary">tecnologico</span>').replace('Tecnology', '<span class="text-primary">Tecnology</span>') }} />
            </h2>
            <div className="space-y-12">
                {SKILL_CATEGORIES.map(({ category, skills }) => (
                <div key={category}>
                    <h3 className="text-xl font-semibold mb-4 text-center md:text-left text-foreground">
                        {t.TechStack[category as keyof typeof t.TechStack]}
                    </h3>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            {skills.map((skill) => (
                            <div 
                                key={skill.name}
                                className={`flex items-center gap-3 ${skill.color || 'bg-card'} transition-colors duration-300 px-4 py-2 rounded-lg text-lg shadow-lg bg-card border border-border shadow-primary/15 `}
                            >
                            <skill.icon className={`text-2xl ${skill.IconColor}`} />
                                <span>{skill.name}</span>
                            </div>
                            ))}
                    </div>
                </div>
                ))}
            </div>
        </section>
    );
};

export default TechStack;