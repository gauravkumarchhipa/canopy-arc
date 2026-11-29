"use client";

import type { RefObject } from "react";
import CardModels from "../../components/three/CardModels";
import { buildServiceDetailModel } from "../../components/sections/services/service-card-models";

type Props = { stageRef: RefObject<HTMLDivElement | null>; instructionsId: string };

export default function PostModelRenderer({ stageRef, instructionsId }: Props) {
  return <CardModels gridRef={stageRef} instructionsId={instructionsId} buildModel={buildServiceDetailModel} />;
}
