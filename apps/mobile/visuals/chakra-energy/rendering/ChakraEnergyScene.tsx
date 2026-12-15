import { Canvas, useImage } from '@shopify/react-native-skia';
import { useMemo } from 'react';

import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

import { getChakraMasterKeyed } from '../fxAssets';
import {
  computeArtworkLayout,
  getChakraEnergyLayoutProfile,
} from '../fx/chakraArtworkLayout';
import { AmbientAuraLayer } from '../fx/layers/AmbientAuraLayer';
import { BackgroundLayer } from '../fx/layers/BackgroundLayer';
import { CoreRadianceLayer } from '../fx/layers/CoreRadianceLayer';
import { EmissiveArtworkLayer } from '../fx/layers/EmissiveArtworkLayer';
import { HighlightLayer } from '../fx/layers/HighlightLayer';
import { PlasmaLayer } from '../fx/layers/PlasmaLayer';
import { useMuladharaEnergyAnimation } from '../hooks/useMuladharaEnergyAnimation';
import { useMuladharaPlasmaUniforms } from '../hooks/useMuladharaPlasmaUniforms';
import type { ChakraEnergyParams } from '../types';

type Props = {
  width: number;
  height: number;
  parameters: ChakraEnergyParams;
  /** When false, skip synthetic backdrop (e.g. hero uses a photographic plate underneath). */
  includeBackground?: boolean;
};

/** Stack FX-01–03 compartido: asset keyed + paleta por `chakraId`. */
export function ChakraEnergyScene({
  width,
  height,
  parameters,
  includeBackground = true,
}: Props) {
  const canvasKitReady = useCanvasKitReady();
  const profile = getChakraEnergyLayoutProfile(parameters.chakraId);
  const artwork = useImage(getChakraMasterKeyed(parameters.chakraId));

  const effectiveArtworkScale = parameters.artworkScale * profile.artworkScaleFactor;

  const layout = useMemo(
    () => computeArtworkLayout(width, height, effectiveArtworkScale),
    [width, height, effectiveArtworkScale],
  );

  const phases = useMuladharaEnergyAnimation({
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    energyPulseSpeed: parameters.energyPulseSpeed,
    paused: parameters.paused,
  });

  const plasmaUniforms = useMuladharaPlasmaUniforms({
    width,
    height,
    layout,
    primaryColor: parameters.primaryColor,
    goldColor: parameters.goldColor,
    plasmaIntensity: parameters.plasmaIntensity,
    plasmaSpeed: parameters.plasmaSpeed,
    overallAnimationSpeed: parameters.overallAnimationSpeed,
    paused: parameters.paused,
  });

  if (!canvasKitReady || !artwork) {
    return null;
  }

  return (
    <Canvas style={{ width, height }}>
      {includeBackground ? (
        <BackgroundLayer width={width} height={height} primaryColor={parameters.primaryColor} />
      ) : null}
      <AmbientAuraLayer
        layout={layout}
        auraIntensity={parameters.auraIntensity}
        bloomIntensity={parameters.bloomIntensity}
        primaryColor={parameters.primaryColor}
        goldColor={parameters.goldColor}
        breath={phases.breath}
      />
      <CoreRadianceLayer
        layout={layout}
        ringRadius={profile.ringRadius}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
        bloomIntensity={parameters.bloomIntensity}
        auraIntensity={parameters.auraIntensity}
        primaryColor={parameters.primaryColor}
        goldColor={parameters.goldColor}
        breath={phases.breath}
      />
      <PlasmaLayer
        width={width}
        height={height}
        layout={layout}
        plasmaIntensity={parameters.plasmaIntensity}
        uniforms={plasmaUniforms}
      />
      <EmissiveArtworkLayer
        image={artwork}
        layout={layout}
        ringRadius={profile.ringRadius}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
        bloomIntensity={parameters.bloomIntensity}
        goldColor={parameters.goldColor}
        breath={phases.breath}
        coreFlicker={phases.coreFlicker}
      />
      <HighlightLayer
        layout={layout}
        energyLayout={profile}
        coreIntensity={parameters.coreIntensity}
        centerBrightnessScale={parameters.centerBrightnessScale}
        bloomIntensity={parameters.bloomIntensity}
        goldColor={parameters.goldColor}
        primaryColor={parameters.primaryColor}
        breath={phases.breath}
        ringWave={phases.ringWave}
        coreFlicker={phases.coreFlicker}
      />
    </Canvas>
  );
}