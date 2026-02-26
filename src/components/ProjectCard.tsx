import { Star } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-50 text-3xl mb-4 group-hover:scale-110 transition-transform">
        {project.icon}
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-1">
        {project.title}
      </h3>
      <p className="text-xs text-gray-500 mb-3 text-center line-clamp-2">
        {project.description}
      </p>
      <div className="flex items-center gap-1 text-sm text-amber-500">
        <Star size={14} fill="currentColor" />
        <span>
          {project.stars >= 1000
            ? `${(project.stars / 1000).toFixed(1)}k`
            : project.stars}
        </span>
      </div>
    </a>
  );
}
