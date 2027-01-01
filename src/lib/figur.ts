// Räumliche Figur: Eine Tiefenkarte verschiebt jeden Bildpunkt minimal, dazu läuft Licht an den Kanten entlang.
// Ohne WebGL oder bei reduzierter Bewegung bleibt einfach das Foto stehen.
const figur = document.querySelector<HTMLElement>('[data-figur]');
const hero = document.querySelector<HTMLElement>('.hero');
const foto = figur?.querySelector<HTMLImageElement>('img');

const V = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const F = `precision highp float;varying vec2 v;uniform sampler2D f,t;uniform vec2 b,l;uniform vec3 k,g;
void main(){vec2 p=v;for(int i=0;i<5;i++)p=v+b*(texture2D(t,p).r-.35);
vec4 c=texture2D(f,p);vec2 n=texture2D(t,p).gb*2.-1.;
float r=smoothstep(.35,1.,dot(n,l)),q=smoothstep(.4,1.,dot(n,vec2(-l.x,l.y)));
vec3 z=(k*r*1.5+g*q*.9)*(c.rgb+.035*c.a);float h=dot(c.rgb,vec3(.3,.59,.11));c.rgb+=z*(1.-smoothstep(.22,.42,h));gl_FragColor=vec4(min(c.rgb,c.aaa),c.a);}`;

function starte(figur: HTMLElement, hero: HTMLElement, foto: HTMLImageElement, karte: HTMLImageElement) {
  const c = document.createElement('canvas');
  const gl = c.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const p = gl.createProgram()!;
  for (const [art, text] of [
    [gl.VERTEX_SHADER, V],
    [gl.FRAGMENT_SHADER, F],
  ] as const) {
    const s = gl.createShader(art)!;
    gl.shaderSource(s, text);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(p, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(p, n);
  const uf = u('f'),
    ut = u('t'),
    ub = u('b'),
    ul = u('l'),
    uk = u('k'),
    ug = u('g');
  [
    [foto, uf, true],
    [karte, ut, false],
  ].forEach(([bild, ort, vor], i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, vor as boolean);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bild as HTMLImageElement);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(ort as WebGLUniformLocation, i);
  });
  const farbe = () => {
    const s = getComputedStyle(document.documentElement);
    for (const [o, n] of [
      [uk, '--licht'],
      [ug, '--gegenlicht'],
    ] as const)
      gl.uniform3fv(
        o,
        s
          .getPropertyValue(n)
          .trim()
          .split(/\s+/)
          .map((z) => +z / 255),
      );
  };
  farbe();
  document.addEventListener('farbe', farbe);

  const groesse = () => {
    const r = Math.min(devicePixelRatio || 1, 2.5),
      w = Math.min(foto.naturalWidth, Math.round(figur.clientWidth * r)),
      h = Math.round((w * figur.clientHeight) / figur.clientWidth);
    if (w && (c.width !== w || c.height !== h)) {
      c.width = w;
      c.height = h;
      gl.viewport(0, 0, w, h);
    }
  };
  new ResizeObserver(groesse).observe(figur);
  groesse();

  let zx = 0,
    zy = 0,
    x = 0,
    y = 0,
    laeuft = false,
    letzte = 0,
    gezeichnet = false;
  if (matchMedia('(pointer: fine)').matches)
    addEventListener(
      'pointermove',
      (e) => {
        zx = e.clientX / innerWidth - 0.5;
        zy = e.clientY / innerHeight - 0.5;
      },
      { passive: true },
    );
  const bild = (jetzt: number) => {
    if (!laeuft) return;
    const dt = Math.min(50, jetzt - letzte);
    letzte = jetzt;
    const s = Math.min(1, scrollY / innerHeight),
      zeit = jetzt / 1000,
      k = 1 - Math.exp(-dt / 140);
    x += (zx + Math.sin(zeit * 0.55) * 0.22 + s * 0.9 - x) * k;
    y += (zy * 0.7 + Math.cos(zeit * 0.42) * 0.12 - s * 0.5 - y) * k;
    const w = -0.65 + x * 1.5 - s * 1.4;
    gl.uniform2f(ub, -x * 0.036, -y * 0.024);
    gl.uniform2f(ul, Math.cos(w), Math.sin(w));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(bild);
    if (!gezeichnet) {
      gezeichnet = true;
      requestAnimationFrame(() => figur.classList.add('lebt'));
    } // Foto erst ausblenden, wenn die Figur wirklich zu sehen ist
  };
  // Nur zeichnen, solange die Figur zu sehen ist
  let sichtbar = false;
  const schalte = () => {
    const an = sichtbar && !document.hidden;
    if (an && !laeuft) {
      laeuft = true;
      letzte = performance.now();
      requestAnimationFrame(bild);
    }
    laeuft = an;
  };
  new IntersectionObserver((e) => {
    sichtbar = e[0].isIntersecting;
    schalte();
  }).observe(hero);
  document.addEventListener('visibilitychange', schalte);
  c.setAttribute('aria-hidden', 'true');
  c.addEventListener('webglcontextlost', () => {
    figur.classList.remove('lebt');
    laeuft = false;
  });
  figur.append(c);
}

if (figur && hero && foto && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const karte = new Image();
  karte.src = figur.dataset.tiefe!;
  // Mit srcset meldet naturalWidth nur die Anzeigebreite. Ohne srcset geladen, sind es die echten Bildpunkte, sonst wird die Figur unscharf.
  const scharf = new Image();
  Promise.all([
    foto.decode().then(() => {
      scharf.src = foto.currentSrc;
      return scharf.decode();
    }),
    karte.decode(),
  ])
    .then(() => starte(figur, hero, scharf, karte))
    .catch(() => {
      /* Foto bleibt */
    });
}

export {};
