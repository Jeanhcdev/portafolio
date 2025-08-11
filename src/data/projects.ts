export interface Project {
    id: number;
    image: string;
    tags: string[];
    liveUrl?: string;
    frontendRepoUrl?: string;
    backendRepoUrl?: string;
}

export const PROJECTS: Project[] = [
    {
        id: 1,
        image: "/images/fitfood.png",
        tags: ["React", "Django REST", "PostgreSQL", "Tailwind CSS", "Vite"],
        liveUrl: "https://fitfoodsalud.netlify.app/",
        frontendRepoUrl: "https://github.com/tu-usuario/fitfood-frontend-repo",
        backendRepoUrl: "https://github.com/tu-usuario/fitfood-backend-repo",
    },
    {
        id: 2,
        image: "/images/portafolio.png",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
        frontendRepoUrl: "https://github.com/tu-usuario/portafolio-profesional",
    },
];