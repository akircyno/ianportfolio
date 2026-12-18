import manifest from "./media-manifest.json";

interface MediaBase {
  id: string;
  title: string;
  category: string;
  description: string;
  src: string;
  width: number;
  height: number;
  tools?: string[];
  approach?: string;
}
export interface VideoProject extends MediaBase {
  type: "video";
  poster: string;
  duration: number;
  kind: string;
  aiAssisted: boolean;
  captions?: string;
}
export interface GraphicProject extends MediaBase {
  type: "image";
}
export type MediaProject = VideoProject | GraphicProject;

export const videoProjects: VideoProject[] = manifest.videos.map(item => ({ ...item, type: "video" }));
export const graphicProjects: GraphicProject[] = manifest.graphics.map(item => ({ ...item, type: "image" }));
