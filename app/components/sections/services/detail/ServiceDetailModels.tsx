"use client";

import { useRef, type ReactNode } from "react";
import CardModels from "../../../three/CardModels";
import { buildWorkCardModel } from "../../work/work-card-models";
import { buildServiceDetailModel } from "../service-card-models";

const instructionsId = "service-detail-model-instructions";

function buildModel(id: string) {
  return id.startsWith("work:") ? buildWorkCardModel(id.slice(5)) : buildServiceDetailModel(id);
}

export default function ServiceDetailModels({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <div className="service-detail-page" ref={pageRef}>
      <CardModels gridRef={pageRef} buildModel={buildModel} instructionsId={instructionsId} />
      <p id={instructionsId} className="sr-only">Drag or use the arrow keys to rotate the 3D model.</p>
      {children}
    </div>
  );
}
