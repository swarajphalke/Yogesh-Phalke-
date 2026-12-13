import { useEffect, useRef } from "react";
import { useLang } from "../context/LangContext";

function GrainientBackground({ theme, containerRef }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl =
      canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" }) ||
      canvas.getContext("experimental-webgl", { alpha: true, antialias: false });

    if (!gl) return;

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const vertSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_mouse;
      uniform float u_dark;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec2 uv = v_uv;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

        vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
        p -= m * 0.12;

        float t = u_time * 0.25;

        vec2 q = vec2(
          sin(p.x * 2.1 + t * 0.9 + cos(p.y * 1.7 - t * 0.6)),
          cos(p.y * 2.3 - t * 0.8 + sin(p.x * 1.5 + t * 0.5))
        );
        vec2 r = vec2(
          sin(p.x * 1.6 + q.y * 1.35 + t * 0.7),
          cos(p.y * 1.8 + q.x * 1.25 - t * 0.65)
        );

        float field = dot(p + q * 0.35 + r * 0.25, vec2(0.75, 0.65));
        float wave = 0.5 + 0.5 * sin(field * 2.6 + r.x * 1.4 - t * 0.5);
        float wave2 = 0.5 + 0.5 * cos((p.x - p.y) * 2.0 + q.y * 1.6 + t * 0.4);

        vec3 l0 = vec3(0.992, 0.973, 0.953);
        vec3 l1 = vec3(0.996, 0.843, 0.667);
        vec3 l2 = vec3(0.992, 0.729, 0.455);
        vec3 l3 = vec3(0.984, 0.573, 0.235);

        vec3 lightCol = mix(l0, l1, smoothstep(0.15, 0.65, wave));
        lightCol = mix(lightCol, l2, smoothstep(0.45, 0.92, wave2) * 0.65);
        lightCol = mix(lightCol, l3, smoothstep(0.72, 1.0, wave * wave2) * 0.4);

        vec3 d0 = vec3(0.039, 0.008, 0.000);
        vec3 d1 = vec3(0.180, 0.055, 0.025);
        vec3 d2 = vec3(0.604, 0.204, 0.071);
        vec3 d3 = vec3(0.976, 0.451, 0.086);

        vec3 darkCol = mix(d0, d1, smoothstep(0.12, 0.65, wave));
        darkCol = mix(darkCol, d2, smoothstep(0.42, 0.88, wave2) * 0.7);
        darkCol = mix(darkCol, d3, smoothstep(0.70, 1.0, wave * wave2) * 0.45);

        vec3 col = mix(lightCol, darkCol, u_dark);

        float grain = (hash(gl_FragCoord.xy + fract(u_time) * 17.0) - 0.5);
        float grainAmt = mix(0.03, 0.04, u_dark);
        col = clamp(col + grain * grainAmt, 0.0, 1.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compileShader = (type, src) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const mouse = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      gl.viewport(0, 0, width, height);
    };

    const render = (time) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.05;
      mouse.sy += (mouse.y - mouse.sy) * 0.05;

      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uTime, time * 0.001);
      gl.uniform2f(uRes, width, height);
      gl.uniform2f(uMouse, mouse.sx, 1.0 - mouse.sy);
      gl.uniform1f(uDark, themeRef.current === "dark" ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (time) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      render(time);
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = (e.clientX - rect.left) / rect.width;
        mouse.y = (e.clientY - rect.top) / rect.height;
      }
    };

    const onPointerLeave = () => {
      mouse.x = 0.5;
      mouse.y = 0.5;
    };

    resize();
    render(0);

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(container);

    const visibilityObs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0 }
    );
    visibilityObs.observe(container);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      visibilityObs.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-35 dark:opacity-35"
    />
  );
}

export default function Hero() {
  const { t, lang, theme } = useLang();
  const h = t.hero;
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex items-start justify-center pt-28 pb-20 md:py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#fdf8f3] dark:bg-[#0a0200] transition-colors duration-300">
        <GrainientBackground theme={theme} containerRef={sectionRef} />
        <div className="absolute inset-0 opacity-20 dark:opacity-30 hero-gradient" />
        <div className="absolute inset-0 opacity-[0.07] dark:opacity-[0.06] hero-lines" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#fdf8f3] dark:from-[#0f0500] to-transparent pointer-events-none" />
      </div>

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-orange-600/10 blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-32 h-32 rounded-full bg-orange-500/10 blur-2xl pointer-events-none" />

      {/* Content */}
      <div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto transition-opacity duration-700"
      >
        <div className="flex flex-col items-center space-y-6">
          {/* Party Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-500/10 dark:bg-orange-500/15 border border-orange-500/30 rounded-full px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-orange-700 dark:text-orange-300 text-xs md:text-sm font-medium tracking-wider">
              {h.party}
            </span>
          </div>

          {/* Name (fixed height to avoid shift) */}
          <h1
            className={`min-h-[120px] flex items-center justify-center text-center font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#1c0f07] dark:text-white leading-tight ${lang === "mr" ? "font-deva" : ""}`}
            style={{ textShadow: "0 4px 30px rgba(249,115,22,0.22)" }}
          >
            {h.name}
          </h1>

          {/* Title */}
          <div className="text-orange-600 dark:text-orange-400 text-lg md:text-xl font-semibold">
            {h.title}
          </div>

          {/* Slogan */}
          <p className="text-[#6b5344] dark:text-white/50 text-sm md:text-base italic font-deva">
            "{h.slogan}"
          </p>

          {/* Divider */}
          <div className="saffron-divider max-w-sm mx-auto opacity-60" />

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            <Stat
              num="16+"
              label={{ en: "Years Service", mr: "वर्षे सेवा" }}
              lang={lang}
            />
            <div className="w-px h-10 bg-orange-300 dark:bg-orange-800/50 hidden sm:block" />

            <Stat
              num="35+"
              label={{ en: "Villages Served", mr: "गावे सेवित" }}
              lang={lang}
            />
            <div className="w-px h-10 bg-orange-300 dark:bg-orange-800/50 hidden sm:block" />

            <Stat
              num="7K+"
              label={{ en: "Workers Mobilized", mr: "कार्यकर्ते" }}
              lang={lang}
            />
 
            
          </div>
        </div>
      </div>

       
    </section>
  );
}

function Stat({ num, label, lang }) {
  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400 font-display">
        {num}
      </div>
      <div className="text-[#6b5344] dark:text-white/40 text-xs mt-1">
        {label[lang] || label.en}
      </div>
    </div>
  );
}
