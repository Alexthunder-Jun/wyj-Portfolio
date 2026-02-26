import IntroSection from "@/components/IntroSection";
import ProjectCard from "@/components/ProjectCard";
import VideoCard from "@/components/VideoCard";
import profileData from "../../data/profile.json";
import projectsData from "../../data/projects.json";
import videosData from "../../data/videos.json";
import type { Profile, Project, Video } from "@/types";

const profile: Profile = profileData as Profile;
const projects: Project[] = projectsData as Project[];
const videos: Video[] = videosData as Video[];

export default function HomePage() {
  return (
    <>
      {/* Intro */}
      <section className="mb-12">
        <IntroSection items={profile.intro} />
      </section>

      {/* Projects */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">AI作品集</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Videos */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-6">分享AI</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </>
  );
}
