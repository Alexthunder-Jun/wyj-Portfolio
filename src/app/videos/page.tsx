import VideoCard from "@/components/VideoCard";
import videosData from "../../../data/videos.json";
import type { Video } from "@/types";

const videos: Video[] = videosData as Video[];

export default function VideosPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">视频分享</h1>
      <p className="text-gray-500 mb-8">分享 AI 技术相关的视频内容</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </>
  );
}
