// 手绘走廊：纯 WebGL2 片元着色器光线步进 + 手绘噪点。没有引擎、没有依赖。
const cv = document.getElementById('c');
const errBox = document.getElementById('err');

const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const DOOR_Z = [[-5.00,-6.20],[-8.00,-9.20]]; // [zNear, zFar]（zNear > zFar，用于 pz < zNear && pz > zFar）
const FS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;
out vec4 outColor;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=.5; } return s; }

// 走廊几何：宽 2.8（x ±1.4），高 2.6，长 14（z 0..-14）
float boxHit(vec3 ro, vec3 rd, out vec3 n){
  float t = 1e9; n = vec3(0);
  if (abs(rd.x) > 1e-4) { float t1 = ( 1.4 - ro.x)/rd.x, t2 = (-1.4 - ro.x)/rd.x;
    if (t1 > 0.05 && t1 < t) { t = t1; n = vec3(-1,0,0); }
    if (t2 > 0.05 && t2 < t) { t = t2; n = vec3( 1,0,0); } }
  if (abs(rd.y) > 1e-4) { float t1 = ( 2.6 - ro.y)/rd.y, t2 = ( 0.0 - ro.y)/rd.y;
    if (t1 > 0.05 && t1 < t) { t = t1; n = vec3(0,-1,0); }
    if (t2 > 0.05 && t2 < t) { t = t2; n = vec3(0, 1,0); } }
  if (abs(rd.z) > 1e-4) { float t1 = (-14.0 - ro.z)/rd.z;
    if (t1 > 0.05 && t1 < t) { t = t1; n = vec3(0,0,1); } }
  return t;
}

// 四扇门：左右墙各两扇，返回 0/1 是否命中门 + 门的编号
float doors(vec3 p, vec3 n, out float id){
  id = -1.;
  if (abs(n.x) < .5) return 0.;
  float side = n.x < 0. ? 0. : 1.;               // 0 左墙(-x)，1 右墙(+x)
  if (p.y < 0.28 || p.y > 2.28) return 0.;
  for (int i=0;i<2;i++){
    float zA = i==0 ? ${DOOR_Z[0][0].toFixed(2)} : ${DOOR_Z[1][0].toFixed(2)};
    float zB = i==0 ? ${DOOR_Z[0][1].toFixed(2)} : ${DOOR_Z[1][1].toFixed(2)};
    if (p.z < zA && p.z > zB){ id = side*2.0 + float(i); return 1.; }
  }
  return 0.;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - .5*uRes) / uRes.y;
  // 手绘抖动：整体轻微噪声位移，让直线不笔直
  uv += (vec2(fbm(uv*3.0+uTime*.05), fbm(uv*3.0+13.0)) - .5) * .0045;

  vec3 ro = vec3(uMouse.x*0.55, 1.5 + uMouse.y*0.22, 1.2);
  vec3 rd = normalize(vec3(uv, -1.4));

  vec3 n; float t = boxHit(ro, rd, n);
  vec3 col = vec3(0.985, 0.981, 0.972);   // 纸色
  vec3 p = ro + rd*t;
  float dist = t;
  float fog = clamp(1.0 - dist/16.0, 0., 1.);

  float id;
  float isDoor = doors(p, n, id);

  // 铅笔排线：世界坐标驱动的斜线，越远越淡
  float hatch = sin((p.x + p.z*0.6 + p.y*0.35)*46.0 + fbm(p.xz*2.0)*3.0);
  float hatch2 = sin((p.z - p.x*0.4 + p.y*0.8)*27.0);
  float lines = smoothstep(.55, .98, hatch*0.5+0.5) * 0.055
              + smoothstep(.7, 1.0, hatch2*0.5+0.5) * 0.035;

  // 面朝向决定明暗：地面略暗、天花最亮
  float shade = 0.9;
  if (abs(n.y) > .5) shade = n.y > 0. ? 1.0 : 0.82;          // 地(法线+y朝上? 实际地面 n=(0,1,0)) 
  if (abs(n.x) > .5) shade = 0.9;
  if (abs(n.z) > .5) shade = 0.86;

  col *= mix(0.62, 1.0, fog) * shade;
  col -= lines * (0.5 + 0.5*fog);

  // 踢脚线与墙缝
  if (abs(n.x) > .5) {
    float sk = smoothstep(0.10, 0.02, abs(p.y-0.14));
    col -= sk*0.10;
    float seam = smoothstep(0.012, 0.0, abs(fract(p.z*0.5)-0.5));
    col -= seam*0.03;
  }
  // 地板缝
  if (abs(n.y) > .5 && n.y > 0.) {
    float f = smoothstep(0.02, 0.0, abs(fract(p.z*0.45)-0.5));
    col -= f*0.05;
  }

  // 门：深框 + 浅门板 + 把手
  if (isDoor > .5) {
    vec2 d = vec2(fract(p.z*1.0), p.y);
    float frame = smoothstep(0.0,0.06, min(min(fract(p.z/1.35), 1.-fract(p.z/1.35))*1.35, 0.0));
    col = vec3(0.975, 0.968, 0.955) * mix(0.55, 1.0, fog);
    float edge = smoothstep(0.05,0.0, min(min(abs(fract(p.z/1.35)-0.0), abs(fract(p.z/1.35)-1.0))*1.35, 0.0));
    // 门框（上下左右四条深线）
    float zz = mod(p.z, 1.35); // 距离门左边
    float inFrame = min(min(zz, 1.35-zz), min(p.y-0.28, 2.28-p.y));
    col -= smoothstep(0.055, 0.02, inFrame) * 0.55;
    // 门把手
    float hx = abs(fract(p.z*1.35)-0.82);
    float hy = abs(p.y-1.15);
    col -= smoothstep(0.06,0.02, max(hx*0.5, hy)) * 0.5;
    // 门上小标签
    float lab = step(1.55, p.y) * step(p.y, 1.95) * step(0.35, zz) * step(zz, 1.05);
    col -= lab*0.06;
  }

  // 尽头的纸色光晕
  float glow = smoothstep(0.0, 1.0, 1.0 - dist/16.0);
  col += glow * 0.03;

  // 纸纹 + 颗粒 + 暗角
  float grain = fbm(gl_FragCoord.xy*0.9) * 0.05 - 0.025;
  col += grain;
  float vig = smoothstep(1.25, 0.35, length(uv*vec2(1.0,1.15)));
  col *= mix(0.93, 1.0, vig);

  col = clamp(col, 0., 1.);
  outColor = vec4(col, 1.0);
}`;

function fail(msg) {
  errBox.style.display = 'flex';
  errBox.innerHTML = '<div><b>3D 没能启动</b><br>' + msg + '<br><br>可以先看 <a href="https://0x101008.github.io/portfolio/">2D 手绘版</a></div>';
}

let gl;
try {
  gl = cv.getContext('webgl2', { antialias: true, alpha: false });
} catch (e) { fail('创建 WebGL2 上下文失败：' + e.message); }
if (!gl) fail('这个浏览器不支持 WebGL2。');

if (gl) {
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { fail('着色器编译失败：' + gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (vs && fs) {
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) fail('着色器链接失败：' + gl.getProgramInfoLog(prog));
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    let mx = 0, my = 0, tx = 0, ty = 0;
    addEventListener('pointermove', (e) => {
      tx = (e.clientX / innerWidth - .5) * 2;
      ty = (e.clientY / innerHeight - .5) * 2;
    }, { passive: true });

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.floor(innerWidth * dpr);
      cv.height = Math.floor(innerHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
    }
    addEventListener('resize', resize); resize();

    // —— 点击命中：把屏幕坐标变成射线，和四扇门做解析求交（不依赖 GPU）——
    function doorAt(cx, cy) {
      const ux = (cx / innerWidth - .5) * (innerWidth / innerHeight);
      const uy = -(cy / innerHeight - .5); // 屏幕 y 向下，shader 里 gl_FragCoord.y 向上
      const rd = [ux, uy * 1, -1.4];
      const len = Math.hypot(rd[0], rd[1], rd[2]); rd[0] /= len; rd[1] /= len; rd[2] /= len;
      const ro = [mx * 0.55, 1.5 + my * 0.22, 1.2];
      let best = 1e9, hit = -1;
      [-1.4, 1.4].forEach((wallX, side) => {
        const t = (wallX - ro[0]) / rd[0];
        if (t <= 0) return;
        const pz = ro[2] + rd[2] * t;
        const py = ro[1] + rd[1] * t;
        if (py < 0.28 || py > 2.28) return;
        const ranges = DOOR_Z;
        ranges.forEach(([zA, zB], i) => {
          if (pz < zA && pz > zB && t < best) { best = t; hit = side * 2 + i; }
        });
      });
      return hit;
    }
    const ROOM = ['p-about', 'p-doing', 'p-work', 'p-contact'];
    window.__doorAt = doorAt; // 供自测用 // 左近/左远/右近/右远
    cv.addEventListener('click', (e) => {
      const id = doorAt(e.clientX, e.clientY);
      if (id >= 0 && ROOM[id]) open(ROOM[id]);
    });

    const panels = [...document.querySelectorAll('.panel')];
    function open(id) {
      const el = document.getElementById(id);
      if (!el) return;
      panels.forEach(p => p.classList.remove('on'));
      el.classList.add('on');
    }
    panels.forEach(p => p.querySelector('.close').addEventListener('click', () => p.classList.remove('on')));
    addEventListener('keydown', e => { if (e.key === 'Escape') panels.forEach(p => p.classList.remove('on')); });

    let t0 = performance.now();
    function frame(now) {
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uTime, (now - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    document.documentElement.dataset.corridor = 'ready';
  }
}
