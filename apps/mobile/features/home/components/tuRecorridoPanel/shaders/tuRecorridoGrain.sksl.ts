/** Grano fino de baja opacidad — panel «Tu recorrido». */
export const TU_RECORRIDO_GRAIN_SKSL = `
uniform vec2 iResolution;
uniform float iStrength;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec4 main(vec2 fragCoord) {
  vec2 cell = floor(fragCoord * 0.92);
  float n = hash21(cell);
  float g = (n - 0.5) * iStrength;
  return vec4(g, g * 0.96, g * 0.9, iStrength * 0.85);
}
`;