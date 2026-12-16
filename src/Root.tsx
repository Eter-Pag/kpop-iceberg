import React from "react";
import { Composition } from "remotion";
import { KpopIceberg } from "./KpopIceberg";
import { DURACION_TOTAL_SEG, FPS } from "./escenas";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KpopIceberg"
      component={KpopIceberg}
      durationInFrames={DURACION_TOTAL_SEG * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
