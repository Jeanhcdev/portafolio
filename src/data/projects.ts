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
        image: "/images/fitfood.webp",
        tags: ["React", "Django REST", "PostgreSQL", "Tailwind CSS", "Vite", "Render"],
        liveUrl: "https://fitfoodsalud.netlify.app/",
        frontendRepoUrl: "https://github.com/Jeanhcdev/fitfood-frontend",
        backendRepoUrl: "https://github.com/Jeanhcdev/fitfood-backend",
    },
    {
        id: 2,
        image: "/images/portafolio.webp",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
        frontendRepoUrl: "https://github.com/Jeanhcdev/portafolio",
    },
];