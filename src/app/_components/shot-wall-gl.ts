// Draws the wall of shots with WebGL, so it can bend around the mouse. The shape
// and the speeds match the plain version in shot-wall.css (.wl-shots), which
// shows first and stays on phones, with less motion, and without WebGL.

const SHOT_RATIO = 354 / 524;
// Every shot is a small mesh, so it can bend.
const CELLS = { x: 14, y: 10 };
const PER_COLUMN = 9;

const VERTEX = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uShot;
uniform float uTime;
uniform int uStarts[5];
uniform int uColumns;
uniform vec3 uMouse; // Pixels from the middle, and how strongly the wall swells.
uniform float uReach;
out vec2 vUv;
out vec2 vAt;
flat out vec2 vShift;
flat out float vLayer;

const vec2 CELLS = vec2(${CELLS.x}.0, ${CELLS.y}.0);
const vec2 CORNERS[6] = vec2[6](vec2(0, 0), vec2(1, 0), vec2(0, 1), vec2(0, 1), vec2(1, 0), vec2(1, 1));
const float STEP = radians(13.0);
const float SLANT = radians(-9.0);

// From a place on the curved surface to pixels on the screen, and its depth.
vec3 project(float across, float down) {
  float tall = uShot * 3.18;
  float wide = uShot * 4.61;
  float z = tall * (1.0 - cos(down));
  vec2 p = vec2((wide - z) * sin(across), tall * sin(down));
  z = wide - (wide - z) * cos(across);
  p = vec2(p.x * cos(SLANT) - p.y * sin(SLANT), p.x * sin(SLANT) + p.y * cos(SLANT));
  float depth = 1.0 - z / (uShot * 4.0);
  return vec3(p / depth, depth);
}

void main() {
  int column = gl_InstanceID / ${PER_COLUMN};
  int row = gl_InstanceID % ${PER_COLUMN};
  int cell = gl_VertexID / 6;
  vec2 at = vec2(float(cell % ${CELLS.x}), float(cell / ${CELLS.x}));
  vUv = (at + CORNERS[gl_VertexID % 6]) / CELLS;

  bool sinks = column % 2 == 1;
  float loop = sinks ? 172.0 : column % 3 == 2 ? 156.0 : 140.0;
  float turn = fract(uTime / loop + float(row) / ${PER_COLUMN}.0);
  float down = (sinks ? turn - 0.5 : 0.5 - turn) * STEP * ${PER_COLUMN}.0;
  float across = (float(column) - float(uColumns - 1) * 0.5) * STEP;

  vec2 local = vUv - 0.5;
  vec3 p = project(across + local.x / 4.61, down + local.y * ${SHOT_RATIO.toFixed(5)} / 3.18);

  // The swell: shots move away from the mouse, most of all close to it.
  vec2 away = p.xy - uMouse.xy;
  p.xy += away * uMouse.z * exp(-dot(away, away) / (uReach * uReach));

  // The picture inside its frame leans towards the mouse.
  vec2 middle = project(across, down).xy;
  vShift = clamp((uMouse.xy - middle) / uReach, -1.0, 1.0) * uMouse.z * 0.12;
  vLayer = float((uStarts[column] + row) % ${PER_COLUMN});
  vAt = p.xy;
  gl_Position = vec4(p.xy / (uSize * 0.5) * vec2(1.0, -1.0) * p.z, 0.0, p.z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uShots;
uniform float uShot;
uniform vec3 uLight; // Pixels from the middle, and how far it spreads.
uniform vec2 uLevels; // How strongly shots show away from the light, and in it.
uniform float uEnergy;
in vec2 vUv;
in vec2 vAt;
flat in vec2 vShift;
flat in float vLayer;
out vec4 color;

const vec3 NIGHT = vec3(10.0, 10.0, 14.0) / 255.0;

void main() {
  float corner = 12.0 / uShot;
  vec2 box = vec2(0.5, ${(SHOT_RATIO / 2).toFixed(5)});
  vec2 q = abs((vUv - 0.5) * box * 2.0) - box + corner;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  float pixel = fwidth(outside);
  float cover = clamp(-outside / pixel, 0.0, 1.0);

  vec2 toLight = vAt - uLight.xy;
  float light = exp(-dot(toLight, toLight) / (uLight.z * uLight.z));
  light = max(light, uEnergy * 0.3);
  vec3 shot = texture(uShots, vec3((vUv - 0.5) * 0.94 + 0.5 - vShift, vLayer)).rgb;
  shot = mix(NIGHT, shot, mix(uLevels.x, uLevels.y, light));
  shot += (0.05 + 0.12 * light) * (1.0 - smoothstep(1.0, 2.0, -outside / pixel));
  color = vec4(shot * cover, cover);
}`;

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const load = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Starts drawing inside `wall` and returns a function that stops and tidies up. */
export function startShotWall(
  wall: HTMLElement,
  { shots, columns, rest, lightFrom }: {
    shots: string[];
    columns: number[];
    rest: { x: number; y: number };
    lightFrom: number;
  },
) {
  const canvas = document.createElement("canvas");
  canvas.className = "wl-shots-canvas";
  const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
  const program = gl && compile(gl);
  // The copy sits in front of the wall, so the whole section listens.
  const section = wall.closest<HTMLElement>("section, footer");
  if (!gl || !program || !section) return () => {};

  let stopped = false;
  let frame = 0;
  let visible = false;
  let ready = false;
  let before = 0;
  let time = 0;
  let width = 1;
  let height = 1;
  let shot = 1;

  // Where things are heading, and where they are now. Pixels from the middle.
  let hovered = false;
  const pointer = { x: 0, y: 0 };
  const mouse = { x: 0, y: 0, swell: 0 };
  const light = { x: 0, y: 0, spread: 1 };
  let energy = 0;

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    size: uniform("uSize"),
    shot: uniform("uShot"),
    time: uniform("uTime"),
    mouse: uniform("uMouse"),
    reach: uniform("uReach"),
    light: uniform("uLight"),
    energy: uniform("uEnergy"),
  };
  const waiting = () => ({ x: (rest.x / 100 - 0.5) * width, y: (rest.y / 100 - 0.5) * height });

  const measure = () => {
    width = wall.clientWidth;
    height = wall.clientHeight;
    shot = wall.querySelector<HTMLElement>(".wl-shot")?.offsetWidth || width / 3;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = (now: number) => {
    frame = 0;
    if (stopped || !visible || !ready) return;
    const step = Math.min((now - before) / 1000, 0.05);
    before = now;
    if ("live" in wall.dataset) {
      time += step;
    } else {
      // Carries on from where the plain version is, so the swap can't be seen.
      const running = wall.querySelector(".wl-shot")?.getAnimations()[0]?.currentTime;
      time = typeof running === "number" ? running / 1000 : 0;
      wall.dataset.live = "";
    }
    // Everything glides to its goal; the light takes longer than the swell.
    const glide = (from: number, to: number, speed: number) => from + (to - from) * (1 - Math.exp(-speed * step));
    const home = waiting();

    energy = glide(energy, hovered ? clamp(Math.hypot(pointer.x - mouse.x, pointer.y - mouse.y) / 260, 0, 1) : 0, 5);
    mouse.x = glide(mouse.x, pointer.x, 6);
    mouse.y = glide(mouse.y, pointer.y, 6);
    mouse.swell = glide(mouse.swell, hovered ? 0.24 : 0, 3.5);
    // Some shots always stay lit, also while the mouse is on the copy.
    light.x = glide(light.x, hovered ? Math.max(pointer.x, (lightFrom / 100 - 0.5) * width) : home.x, 3.2);
    light.y = glide(light.y, hovered ? pointer.y : home.y, 3.2);
    light.spread = glide(light.spread, hovered ? 1 : 2.4, 3);

    gl.uniform2f(at.size, width, height);
    gl.uniform1f(at.shot, shot);
    gl.uniform1f(at.time, time);
    gl.uniform3f(at.mouse, mouse.x, mouse.y, mouse.swell);
    gl.uniform1f(at.reach, clamp(height * 0.55, 280, 460));
    gl.uniform3f(at.light, light.x, light.y, light.spread * shot);
    gl.uniform1f(at.energy, energy);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, CELLS.x * CELLS.y * 6, columns.length * PER_COLUMN);
    frame = requestAnimationFrame(draw);
  };
  const play = () => {
    if (frame || stopped || !visible || !ready) return;
    before = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const box = wall.getBoundingClientRect();
    pointer.x = event.clientX - box.left - width / 2;
    pointer.y = event.clientY - box.top - height / 2;
    // Coming in, the swell grows where the mouse is instead of flying there.
    if (!hovered && mouse.swell < 0.02) Object.assign(mouse, pointer);
    hovered = true;
  };
  const leave = () => {
    hovered = false;
  };
  const lost = () => {
    delete wall.dataset.live;
    stop();
  };

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  const sized = new ResizeObserver(measure);

  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    seen.disconnect();
    sized.disconnect();
    section!.removeEventListener("pointermove", move);
    section!.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("webglcontextlost", lost);
    gl!.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
    delete wall.dataset.live;
  }

  Promise.all(shots.map(load))
    .then((images) => {
      if (stopped) return;
      gl.useProgram(program);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
      const { naturalWidth: w, naturalHeight: h } = images[0];
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(w, h))) + 1, gl.RGBA8, w, h, images.length);
      images.forEach((image, i) =>
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, image),
      );
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const style = getComputedStyle(wall);
      const shade = (name: string) => 1 - (parseFloat(style.getPropertyValue(name)) || 0);
      gl.uniform2f(uniform("uLevels"), shade("--unlit"), shade("--lit"));
      gl.uniform1iv(uniform("uStarts"), [...columns, 0, 0, 0, 0, 0].slice(0, 5));
      gl.uniform1i(uniform("uColumns"), columns.length);

      measure();
      Object.assign(light, waiting(), { spread: 2.4 });
      ready = true;
      wall.append(canvas);
      sized.observe(wall);
      seen.observe(wall);
      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", leave);
      canvas.addEventListener("webglcontextlost", lost);
    })
    .catch(stop);

  return stop;
}
