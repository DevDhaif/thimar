"use client";

import { useEffect, useRef, useState } from "react";

const NOISE_GLSL = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+1.0*C.xxx; vec3 x2=x0-i2+2.0*C.xxx; vec3 x3=x0-1.0+3.0*C.xxx;
  i=mod(i,289.0);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=1.0/7.0; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_time;
uniform float u_intensity;
uniform vec2 u_mouse;
${NOISE_GLSL}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = uv; p.x *= aspect;
  float t = u_time * 0.05;

  vec2 mp = u_mouse; mp.x *= aspect;
  float md = distance(p, mp);
  vec2 pull = (p - mp) * exp(-md * 2.2) * 0.35;

  vec2 warp = vec2(snoise(vec3(p*1.1 + 2.0, t)), snoise(vec3(p*1.1 - 4.0, t)));
  warp += 0.5 * vec2(snoise(vec3(p*2.4 - 1.0, t*1.4)), snoise(vec3(p*2.4 + 3.0, t*1.4)));
  float m = snoise(vec3(p*1.6 + warp*0.7 - pull, t*1.2));
  m = 0.5 + 0.5*m;

  vec3 deep   = vec3(0.031, 0.043, 0.078);
  vec3 violet = vec3(0.427, 0.353, 0.902);
  vec3 mint   = vec3(0.239, 0.960, 0.651);

  vec3 col = deep;
  col = mix(col, violet, smoothstep(0.32, 0.74, m) * 0.60 * u_intensity);
  col = mix(col, mint,   smoothstep(0.60, 0.98, m) * 0.42 * u_intensity);

  float glow = exp(-md * 3.0) * 0.18 * u_intensity;
  col += mint * glow;

  float vig = smoothstep(1.2, 0.15, length(uv - 0.5));
  col = mix(deep, col, vig);

  gl_FragColor = vec4(col, 1.0);
}`;

const VERT = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("[MeshGradient] shader compile failed:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

async function isBatterySaver(): Promise<boolean> {
  try {
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ charging: boolean; level: number }> };
    if (!nav.getBattery) return false;
    const b = await nav.getBattery();
    return !b.charging && b.level < 0.2;
  } catch {
    return false;
  }
}

export function MeshGradient({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let disposed = false;
    let gl: WebGLRenderingContext | null = null;

    const start = () => {
      gl = (canvas.getContext("webgl", { antialias: false, alpha: false, depth: false }) ||
        canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
      if (!gl) {
        console.warn("[MeshGradient] WebGL unavailable — showing static fallback");
        return;
      }

      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return;
      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.warn("[MeshGradient] program link failed:", gl.getProgramInfoLog(prog));
        return;
      }
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(prog, "u_res");
      const uTime = gl.getUniformLocation(prog, "u_time");
      const uIntensity = gl.getUniformLocation(prog, "u_intensity");
      const uMouse = gl.getUniformLocation(prog, "u_mouse");

      const mouse = { tx: 0.5, ty: 0.5, x: 0.5, y: 0.5 };
      const onPointer = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        mouse.tx = (e.clientX - r.left) / r.width;
        mouse.ty = 1 - (e.clientY - r.top) / r.height;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const resize = () => {
        if (!gl) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.floor(canvas.clientWidth * dpr);
        const h = Math.floor(canvas.clientHeight * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
        gl.uniform2f(uRes, w, h);
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const t0 = performance.now();
      let last = 0;
      const frameGap = 1000 / 30;

      const render = (now: number) => {
        if (!gl) return;
        resize();
        mouse.x += (mouse.tx - mouse.x) * 0.06;
        mouse.y += (mouse.ty - mouse.y) * 0.06;
        gl.uniform1f(uTime, (now - t0) / 1000);
        gl.uniform1f(uIntensity, intensity);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const loop = (now: number) => {
        if (disposed || !gl) return;
        raf = requestAnimationFrame(loop);
        if (now - last < frameGap) return;
        last = now;
        render(now);
      };

      raf = requestAnimationFrame(reduced ? render : loop);
      setReady(true);

      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
      };
    };

    let cleanupResize: (() => void) | undefined;
    isBatterySaver().then((saver) => {
      if (disposed || saver) return;
      cleanupResize = start() || undefined;
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanupResize?.();
      const lose = gl?.getExtension("WEBGL_lose_context");
      lose?.loseContext();
    };
  }, [intensity]);

  return (
    <div className={`mesh-fallback ${className}`} aria-hidden>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
