import { Star, ExternalLink } from "lucide-react";
import projectsData from "../../../data/projects.json";
import type { Project } from "@/types";

const projects: Project[] = projectsData as Project[];

export default function ProjectsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">个人项目</h1>
      <p className="text-gray-500 mb-8">我参与开发的 AI 相关项目</p>

      <div className="space-y-4">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-5 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gray-50 text-2xl shrink-0 group-hover:scale-110 transition-transform">
              {project.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-semibold text-gray-900">
                  {project.title}
                </h2>
                <ExternalLink
                  size={14}
                  className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="text-sm text-gray-500 mb-2">
                {project.description}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm text-amber-500">
                  <Star size={14} fill="currentColor" />
                  <span>
                    {project.stars >= 1000
                      ? `${(project.stars / 1000).toFixed(1)}k`
                      : project.stars}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
