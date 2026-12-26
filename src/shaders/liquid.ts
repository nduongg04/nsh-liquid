/**
 * Two rounded boxes that melt into each other, drawn as glass over the effect's own children.
 * Boxes are (center x, center y, half width, half height) in points from `origin`, a fraction of the view.
 */
export const liquidShader = `
struct Uniforms { a: vec4f, b: vec4f, tint: vec4f, radius: vec2f, origin: vec2f, blend: f32, amount: f32 }

fn box(p: vec2f, s: vec4f, radius: f32) -> f32 {
  let half = max(s.zw, vec2f(0.0));
  let r = min(radius, min(half.x, half.y));
  let q = abs(p - s.xy) - half + vec2f(r);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

fn field(p: vec2f) -> f32 {
  let a = box(p, uniforms.a, uniforms.radius.x);
  let b = box(p, uniforms.b, uniforms.radius.y);
  let k = max(uniforms.blend, 0.001);
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

fn behind(p: vec2f) -> vec3f {
  return sample_content(clamp(p / nsh.size + uniforms.origin, vec2f(0.0), vec2f(1.0))).rgb;
}

fn shade(uv: vec2f) -> vec4f {
  let p = (uv - uniforms.origin) * nsh.size;
  let d = field(p);
  let amount = clamp(uniforms.amount, 0.0, 1.0);
  let shadow = 0.16 * amount * exp(-max(field(p - vec2f(0.0, 5.0)), 0.0) / 7.0);
  let cover = clamp(0.5 - d * nsh.scale, 0.0, 1.0);
  let g = vec2f(field(p + vec2f(1.0, 0.0)) - field(p - vec2f(1.0, 0.0)), field(p + vec2f(0.0, 1.0)) - field(p - vec2f(0.0, 1.0)));
  let n = g / max(length(g), 0.0001);

  // A round bevel: flat in the middle, steep at the rim.
  let rim = 1.0 - clamp(-d / 18.0, 0.0, 1.0);
  let bend = (1.0 - sqrt(max(1.0 - rim * rim, 0.0))) * 38.0 * uniforms.amount;
  let spread = 5.0 * amount * (1.0 - rim * 0.7);

  var c = vec3f(0.0);
  for (var i = 0; i < 16; i++) {
    let t = f32(i) + 0.5;
    let q = p + vec2f(cos(t * 2.39996), sin(t * 2.39996)) * sqrt(t / 16.0) * spread;
    c += vec3f(behind(q - n * bend * 0.88).r, behind(q - n * bend).g, behind(q - n * bend * 1.12).b);
  }
  c = mix(c / 16.0, uniforms.tint.rgb, uniforms.tint.a * amount);

  let light = abs(dot(n, normalize(vec2f(-0.6, -0.8))));
  c += vec3f(exp(-abs(d + 0.8) * 1.3) * (0.15 + 0.6 * light) * amount);

  let scene = sample_content(uv);
  return vec4f(mix(scene.rgb * (1.0 - shadow), clamp(c, vec3f(0.0), vec3f(1.0)), cover), max(scene.a, cover));
}`;
