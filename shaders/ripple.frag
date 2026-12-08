float ripple(vec2 uv, vec2 origin, float time, float strength) {
  vec2 direction = (uv - origin) * vec2(uAspect, 1.9);
  float distanceToCenter = length(direction);
  float radius = time * .25;
  float envelope = exp(-abs(distanceToCenter - radius) * 29.0) * exp(-time * 1.55);
  return strength * sin((distanceToCenter - radius) * 113.0) * envelope;
}
