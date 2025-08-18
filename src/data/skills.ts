import type { IconType } from "react-icons";
import PythonIcon from "@/components/icons/PythonIcon"; 
import SqlLiteIcon from "@/components/icons/SqlLiteIcon"; 
import NetlifyIcon from "@/components/icons/NetlifyIcon"
import RenderIcon from "@/components/icons/RenderIcon"
import PostgreSqlIcon from "@/components/icons/PostgreSqlIcon"
import {
    SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
    SiTailwindcss, SiDjango, SiNodedotjs,
    SiGit, SiGithub, SiVercel,SiDocker
    } from "react-icons/si";
    interface Skill {
    name: string;
    icon: IconType;
    IconColor?: string ;
    color: string;
    className?: string;
    }

    interface SkillCategory {
    category: string ;
    skills: Skill[];
    }

    export const SKILL_CATEGORIES: SkillCategory[] = [
        
    {
        
        category: "Frontend",
        skills: [
            { name: "HTML", icon: SiHtml5, color: "hover:bg-[#F1692F]/30 " ,IconColor: "fill-[#F1692F]" },
            { name: "CSS", icon: SiCss3, color: " hover:bg-[#2864F0]/30",IconColor: "fill-[#2864F0]" },
            { name: "JavaScript", icon: SiJavascript, color: " hover:bg-[#F7E025]/30",IconColor: "fill-[#F7E025]" },
            { name: "TypeScript", icon: SiTypescript, color: " hover:bg-sky-600/30" ,IconColor: "fill-[#377CC7]"},
            { name: "React", icon: SiReact, color: " hover:bg-cyan-500/30",IconColor: "fill-[#08D9FF]" },
            { name: "Next.js", icon: SiNextdotjs, color: "hover:bg-foreground/30" ,IconColor: "fill-foreground"},
            { name: "Tailwind CSS", icon: SiTailwindcss, color: " hover:bg-[#3EBFF8]/30" ,IconColor: "fill-[#3EBFF8]"},
        ],
    },
    {
        category: "Backend",
        skills: [
            { name: "Python", icon: PythonIcon, color: " hover:bg-blue-600/30", className: 'pythonIcon'},
            { name: "Django", icon: SiDjango, color: " hover:bg-green-600/50",IconColor: "fill-foreground" },
            { name: "Node.js", icon: SiNodedotjs, color: " hover:bg-[#81CC27]/30",IconColor: "fill-[#81CC27]" },
        ],
    },
    {
        category: "Databases",
            skills: [
            { name: "PostgreSQL", icon: PostgreSqlIcon, color: " hover:bg-[#336791]/45"},
            { name: "SQLite", icon: SqlLiteIcon, color: " hover:bg-[#0F80CC]/45" },
            ],
    },
    {
        category: "ToolsDevOps",
            skills: [
            { name: "Git", icon: SiGit, color: " hover:bg-[#F05539]/30",IconColor: "fill-[#F05539]" },
            { name: "GitHub", icon: SiGithub, color: " hover:bg-foreground/30" ,IconColor: "fill-foreground"},
            { name: "Vercel", icon: SiVercel, color: " hover:bg-foreground/30",IconColor: "fill-foreground" },
            { name: "Netlify", icon: NetlifyIcon, color: " hover:bg-[#05BDBA]/50" },
            { name: "Render", icon: RenderIcon, color: " hover:bg-foreground/30", IconColor: "fill-foreground" },
            { name: "Docker", icon: SiDocker, color: " hover:bg-[#2A99ED]/30" , IconColor:"fill-[#2A99ED]"},
            ],
    },
];