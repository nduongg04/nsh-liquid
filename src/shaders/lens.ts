/**
 * One pill over the effect's own children: a flat fill at rest, and a lens that bends
 * them while it is lifted. The pill sits on one of `count` equal cells along a row or a
 * column, and is worked out in (along, across) points, so one shader serves both.
 */
export const lensShader = `
struct Uniforms {
  fill: vec4f,
  /** The label color on the resting pill; alpha 0 keeps the label's own. */
  ink: vec4f,
  /** Its fast end and its slow end, in cells; the drag, in points; the lift, 0 to 1. */
  travel: vec4f,
  /** Cells, padding along, gap between cells, padding across. */
  cells: vec4f,
  radius: f32,
  grow: f32,
  column: f32,
  /** How white the lifted lens is. */
  haze: f32,
}

fn turn(v: vec2f) -> vec2f {
  return select(v, v.yx, uniforms.column > 0.5);
}

fn label(p: vec2f) -> vec4f {
  return sample_content(clamp(turn(p) / nsh.size, vec2f(0.0), vec2f(1.0)));
}

fn field(p: vec2f) -> f32 {
  let size = turn(nsh.size);
  let lift = clamp(uniforms.travel.w, 0.0, 1.2);
  let pad = uniforms.cells.y;
  let gap = uniforms.cells.z;
  let step = (size.x - 2.0 * pad + gap) / uniforms.cells.x;
  let cell = (step - gap) * 0.5;
  let first = pad + cell;
  let at = first + (uniforms.travel.x + uniforms.travel.y) * 0.5 * step + uniforms.travel.z;
  let center = vec2f(clamp(at, first, first + (uniforms.cells.x - 1.0) * step), size.y * 0.5);
  let stretch = abs(uniforms.travel.x - uniforms.travel.y) * step * 0.35;
  let extent = vec2f(cell + stretch, size.y * 0.5 - uniforms.cells.w) + vec2f(uniforms.grow * lift);
  let round = min(extent.x, extent.y);
  let r = min(mix(uniforms.radius, round, clamp(lift, 0.0, 1.0)), round);
  let q = abs(p - center) - extent + vec2f(r);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

fn over(top: vec4f, below: vec4f) -> vec4f {
  let a = top.a + below.a * (1.0 - top.a);
  return vec4f((top.rgb * top.a + below.rgb * below.a * (1.0 - top.a)) / max(a, 0.0001), a);
}

fn shade(uv: vec2f) -> vec4f {
  let p = turn(uv * nsh.size);
  let d = field(p);
  let lift = clamp(uniforms.travel.w, 0.0, 1.0);
  let cover = clamp(0.5 - d * nsh.scale, 0.0, 1.0);
  let below = turn(vec2f(0.0, 3.0));
  let shadow = vec4f(0.0, 0.0, 0.0, 0.18 * lift * exp(-max(field(p - below), 0.0) / 3.0));
  let g = vec2f(field(p + vec2f(1.0, 0.0)) - field(p - vec2f(1.0, 0.0)), field(p + vec2f(0.0, 1.0)) - field(p - vec2f(0.0, 1.0)));
  let n = g / max(length(g), 0.0001);
  let rim = 1.0 - clamp(-d / 16.0, 0.0, 1.0);
  let bend = n * (1.0 - sqrt(max(1.0 - rim * rim, 0.0))) * 26.0 * lift;

  let r = label(p - bend * 0.8);
  let m = label(p - bend);
  let b = label(p - bend * 1.2);
  let text = vec4f(mix(vec3f(r.r, m.g, b.b), uniforms.ink.rgb, uniforms.ink.a * (1.0 - lift)), m.a);

  // At the rim the three samples part, which shows as color on the glass.
  let hue = abs(vec3f(r.a - m.a, m.a - b.a, b.a - r.a));
  let body = vec4f(mix(uniforms.fill.rgb, vec3f(1.0), lift), mix(uniforms.fill.a, uniforms.haze, lift));
  let light = abs(dot(turn(n), normalize(vec2f(-0.6, -0.8))));
  let edge = vec4f(1.0, 1.0, 1.0, exp(-abs(d + 0.8) * 1.2) * (0.25 + 0.75 * light) * lift);

  var glass = over(text, body);
  glass = over(vec4f(hue, max(hue.r, max(hue.g, hue.b)) * 0.4 * lift), glass);
  glass = over(edge, glass);
  let inside = clamp(uv, vec2f(0.0), vec2f(1.0));
  let own = select(vec4f(0.0), label(p), all(inside == uv));
  let plain = over(own, shadow);
  return vec4f(mix(plain.rgb, glass.rgb, cover), mix(plain.a, glass.a, cover));
}`;
