import { useMemo } from 'react';

import { ChakraEnergyScene } from './rendering/ChakraEnergyScene';
import {
  resolveChakraEnergyParams,
  type ChakraEnergyIntensity,
} from './resolveChakraEnergyParams';
import type { ChakraEnergyId } from './types';

export type { ChakraEnergyIntensity } from './resolveChakraEnergyParams';

export type ChakraEnergyVisualProps = {
  programId: ChakraEnergyId;
  intensity?: ChakraEnergyIntensity;
  width: number;
  height: number;
  paused?: boolean;
  includeBackground?: boolean;
};

export function ChakraEnergyVisual({
  programId,
  intensity = 'definitive',
  width,
  height,
  paused = false,
  includeBackground = true,
}: ChakraEnergyVisualProps) {
  const parameters = useMemo(
    () => resolveChakraEnergyParams(programId, intensity, paused),
    [programId, intensity, paused],
  );

  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <ChakraEnergyScene
      width={width}
      height={height}
      parameters={parameters}
      includeBackground={includeBackground}
    />
  );
}