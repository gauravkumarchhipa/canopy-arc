"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import WorkProductIcon from "../../components/sections/work/WorkProductIcon";

const WorkCardModels = dynamic(() => import("../../components/sections/work/WorkCardModels"), { ssr: false });
const instructionsId = "project-model-instructions";

export default function ProjectModel({ id, name, icon }: { id: string; name: string; icon: string }) {
  const stage = useRef<HTMLDivElement>(null);

  return (
    <div className="project-detail-model" ref={stage}>
      <div className="project-detail-model-art" data-model-card>
        <canvas data-card-model={id} data-model-control role="img" aria-label={`${name} 3D model`} aria-hidden="true" />
        <div className="project-detail-model-fallback" aria-hidden="true"><WorkProductIcon name={icon} /></div>
      </div>
      <p id={instructionsId} className="sr-only">Drag the model or use the arrow keys to rotate it.</p>
      <WorkCardModels gridRef={stage} instructionsId={instructionsId} />
    </div>
  );
}
