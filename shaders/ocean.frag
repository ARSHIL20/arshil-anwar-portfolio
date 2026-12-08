uniform float uTime;
uniform float uAspect;
uniform vec2 uRipple;
uniform float uRippleTime;
uniform float uStrength;
varying vec2 vScreen;

#include <portfolio_ripple>

float swell(vec2 coord, vec2 direction, float speed) {
  float phase = dot(coord, direction) + uTime * speed;
  return sin(phase) + .32 * sin(phase * 2.15 + .6);
}

void main() {
  vec2 uv = vec2(vScreen.x, 1.0 - vScreen.y);
  float nearWater = smoothstep(.30, .94, uv.y);
  vec2 surface = vec2((uv.x - .5) * uAspect, uv.y) / max(.30, uv.y);

  float longWave = swell(surface, vec2(17., 43.), 1.35);
  float shortWave = swell(surface, vec2(-29., 58.), 1.05);
  float crossWave = swell(surface, vec2(34., -41.), .72);
  float microWave = swell(surface, vec2(-51., -67.), 1.8);

  float impulse = ripple(uv, uRipple, uRippleTime, uStrength);
  vec3 normal = normalize(vec3(.22 * longWave + .11 * crossWave + .05 * microWave, .26 * shortWave + .06 * microWave + impulse, 1.0));
  vec3 eye = normalize(vec3(0.0, .85 - nearWater * .66, .49));
  float fresnel = pow(1.0 - max(dot(normal, eye), 0.0), 3.1);

  vec3 light = normalize(vec3(-.16, .34, .88));
  float glint = pow(max(dot(normal, light), 0.0), 18.) * (.46 + .54 * fresnel);
  float sparkle = pow(max(dot(normal, normalize(vec3(.12, .29, .92))), 0.0), 42.) * (.55 + .45 * sin(uTime * 2.4 + surface.x * 16.));

  vec3 babyBlue = vec3(.74, .88, 1.0);
  vec3 skyBlue = vec3(.46, .71, .91);
  vec3 deepOcean = vec3(.07, .32, .54);

  float foam = smoothstep(.22, .54, abs(impulse));
  float shimmer = clamp(glint + sparkle * .85 + foam, 0., 1.);
  vec3 color = mix(deepOcean, mix(skyBlue, babyBlue, shimmer), clamp(fresnel * .82 + shimmer, 0., 1.));
  float alpha = (glint * .26 + sparkle * .34 + fresnel * .12 + foam * .22 + abs(impulse) * .18) * nearWater;

  gl_FragColor = vec4(color, clamp(alpha, 0., .78));
}
