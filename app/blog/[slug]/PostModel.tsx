"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { Blocks, Cloud, CodeXml, LayoutDashboard, Network, Shapes, Sparkles, type LucideIcon } from "lucide-react";

const PostModelRenderer = dynamic(() => import("./PostModelRenderer"), { ssr: false });
const instructionsId = "post-model-instructions";

const icons: Record<string, LucideIcon> = {
  "web-development": CodeXml,
  "ui-ux-design": Blocks,
  "ai-ml": Sparkles,
  "backend-api": Network,
  "cloud-devops": Cloud,
  pipeline: LayoutDashboard,
};

export default function PostModel({ model, title }: { model: string; title: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const Icon = icons[model] ?? Shapes;

  return (
    <div className="post-detail-visual" ref={stageRef}>
      <div className="post-detail-stage" data-model-card>
        <canvas data-card-model={model} data-model-control role="img" aria-label={`3D illustration for ${title}`} aria-hidden="true" />
        <Icon className="post-detail-model-fallback" aria-hidden="true" strokeWidth={1.05} />
      </div>
      <p className="sr-only" id={instructionsId}>Drag the model or use the arrow keys to rotate it.</p>
      <PostModelRenderer stageRef={stageRef} instructionsId={instructionsId} />
    </div>
  );
}
