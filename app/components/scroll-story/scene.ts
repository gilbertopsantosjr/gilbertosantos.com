// Scroll-driven 3D scene: loose documents -> an AI network -> an ordered wall.
// Progress runs from 0 to 1. Chapters sit at 0, 0.25, 0.5, 0.75 and 1.
import * as THREE from 'three'

THREE.ColorManagement.enabled = false // colours below are display values
type Vec3 = [number, number, number]
type Link = [Vec3, Vec3, number, number]
type Uniforms = Record<string, THREE.IUniform>
type CameraKey = [progress: number, position: Vec3, target: Vec3, shiftX: number, shiftY: number]

export type SceneOptions = {
  fontFamily: string
  reducedMotion?: boolean
  /** Called after each frame with the progress and the screen position of the four block labels. */
  onFrame?: (progress: number, labels: [number, number][]) => void
}

export type StoryScene = {
  setProgress(x: number): void
  start(): void
  stop(): void
  destroy(): void
}

const GROUND = 0x160b20,
  ROSE = 0xff8fa3
const SHEET = { w: 0.78, h: 1.04 }
const TYPES = [
  {
    title: 'Support ticket',
    lines: ['Order 8812', 'Chair arrived with', 'a cracked leg.', 'Need it by Saturday!'],
    done: 'Reply drafted',
  },
  {
    title: 'Invoice 4471',
    lines: ['48 crates', '€26.50 each', 'October delivery', 'Total €1,308.00'],
    done: 'Checked',
  },
  {
    title: 'Stock count',
    lines: ['Warehouse 412', 'System 397', 'Dock 3: 15 left', 'by the driver'],
    done: 'Reconciled',
  },
  {
    title: 'Call notes',
    lines: ['3 sites, start in Porto', 'Under 40k', 'Board meets the 14th', 'Keep it short'],
    done: 'Next step set',
  },
]

function drawAtlas(fontFamily: string) {
  const W = 512,
    H = 683,
    c = document.createElement('canvas')
  c.width = W * 4
  c.height = H * 3
  const g = c.getContext('2d')!
  TYPES.forEach((t, i) =>
    [0, 1, 2].forEach((done) => {
      const x = i * W,
        y = done * H
      g.fillStyle = ['#e9e2ec', '#ffffff', '#ff8fa3'][done]
      g.fillRect(x, y, W, H)
      g.fillStyle = '#2a1836'
      g.font = `600 50px ${fontFamily}`
      g.fillText(t.title, x + 44, y + 92)
      g.fillStyle = '#b9a9c6'
      g.fillRect(x + 44, y + 122, W - 88, 4)
      t.lines.forEach((l, n) => {
        const ly = y + 196 + n * 66
        if (done && n % 2 === 1) {
          g.fillStyle = done === 2 ? '#ffc4ce' : '#ffd6dd'
          g.fillRect(x + 34, ly - 40, g.measureText(l).width * 0.78 + 28, 56)
        }
        g.fillStyle = '#4b3a58'
        g.font = `400 38px ${fontFamily}`
        g.fillText(l, x + 44, ly)
      })
      if (done) {
        g.fillStyle = '#2a1836'
        g.fillRect(x, y + H - 122, W, 122)
        g.fillStyle = '#ffffff'
        g.font = `600 44px ${fontFamily}`
        g.fillText(done === 2 ? 'Needs a person' : t.done, x + 110, y + H - 46)
        g.strokeStyle = '#ff8fa3'
        g.lineWidth = 9
        g.beginPath()
        g.moveTo(x + 44, y + H - 62)
        if (done === 2) {
          g.fillStyle = '#ff8fa3'
          g.beginPath()
          g.arc(x + 64, y + H - 61, 14, 0, 7)
          g.fill()
        } else {
          g.lineTo(x + 60, y + H - 46)
          g.lineTo(x + 88, y + H - 80)
          g.stroke()
        }
      } else {
        g.fillStyle = '#cbbdd5'
        ;[0.8, 0.62, 0.7].forEach((w, n) => g.fillRect(x + 44, y + 486 + n * 40, (W - 88) * w, 12))
      }
    }),
  )
  const tex = new THREE.CanvasTexture(c)
  tex.anisotropy = 8
  tex.colorSpace = THREE.NoColorSpace
  return tex
}

const sheetVertex = /* glsl */ `
  attribute vec3 aFrom, aTo; attribute vec4 aSeed; attribute vec2 aKind; // aKind: type, needs a person
  uniform float uP, uTime, uFlow; varying vec2 vUv; varying float vLit, vType, vFlag, vDepth, vShade, vCore;
  mat3 turn(vec3 a, float t){ a=normalize(a); float s=sin(t), c=cos(t), k=1.-c;
    return mat3(k*a.x*a.x+c,k*a.x*a.y+a.z*s,k*a.x*a.z-a.y*s,k*a.x*a.y-a.z*s,k*a.y*a.y+c,k*a.y*a.z+a.x*s,k*a.x*a.z+a.y*s,k*a.y*a.z-a.x*s,k*a.z*a.z+c); }
  void main(){
    float u = clamp((uP - (.27 + aSeed.x*.27))/.18, 0., 1.);
    float size = 1.;
    if (uFlow > .5) { u = fract(uTime*.035 + aSeed.x); size = smoothstep(.34,.44,uP)*(1.-smoothstep(.56,.66,uP))*smoothstep(0.,.1,u)*(1.-smoothstep(.8,.95,u)); }
    vec2 mid = uFlow > .5 ? vec2(.3,.7) : vec2(.44,.54); // when a sheet enters and leaves the network
    vec3 drift = vec3(sin(uTime*.16+aSeed.y*40.), cos(uTime*.13+aSeed.z*40.), sin(uTime*.11+aSeed.w*40.))*.55;
    // aFrom is (radius, angle, height) of a slow storm around (-27, 0, 0)
    float turnBy = aFrom.y + uTime*.5/(3.+aFrom.x*.35);
    vec3 a = vec3(-27. + cos(turnBy)*aFrom.x, aFrom.z + sin(turnBy)*aFrom.x*.22, sin(turnBy)*aFrom.x) + drift;
    vec3 b = vec3(-7.5, (aSeed.y-.5)*6.4, (aSeed.z-.5)*4.6), c = vec3(7.5, b.yz);
    float s1 = clamp(u/mid.x,0.,1.), s2 = clamp((u-mid.x)/(mid.y-mid.x),0.,1.), s3 = clamp((u-mid.y)/(1.-mid.y),0.,1.);
    vec3 pos = mix(mix(mix(a, b, s1*s1*(2.-s1)), c, s2), aTo, 1.-pow(1.-s3, 2.2));
    float loose = 1. - smoothstep(.08,mid.x,u);
    float angle = loose*(aSeed.w*6.28 + uTime*.12*(aSeed.y-.5)) + (1.-loose)*(1.-smoothstep(.62,1.,u))*-.55;
    mat3 r = turn(mix(vec3(0.,1.,0.), aSeed.yzx-.5+vec3(.01), loose), angle);
    vFlag = aKind.y*smoothstep(.83,.93,uP)*(1.-uFlow);
    pos.z += vFlag*2.6;
    size *= smoothstep(2., 7., -(modelViewMatrix*vec4(pos,1.)).z); // nothing brushes the lens
    vec3 p = r*(position*size*(1.+vFlag*.25)) + pos;
    vec4 mv = modelViewMatrix*vec4(p,1.);
    vUv = uv; vLit = smoothstep(mid.x,mid.y,u); vType = aKind.x; vDepth = -mv.z;
    vCore = exp(-length(pos-vec3(-27.,0.,0.))*.17)*loose*(1.-smoothstep(.2,.4,uP));
    vShade = .62 + .38*abs((r*vec3(0.,0.,1.)).z);
    gl_Position = projectionMatrix*mv;
  }`
const sheetFragment = /* glsl */ `
  uniform sampler2D uAtlas; uniform vec3 uGround, uRose; uniform float uFar;
  varying vec2 vUv; varying float vLit, vType, vFlag, vDepth, vShade, vCore;
  void main(){
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.-vUv.x, vUv.y);
    float t = floor(vType+.5);
    vec3 raw = texture2D(uAtlas, vec2((uv.x+t)/4., (2.+uv.y)/3.)).rgb*vec3(.66,.59,.71);
    vec3 done = texture2D(uAtlas, vec2((uv.x+t)/4., (1.+uv.y)/3.)).rgb;
    vec3 flag = texture2D(uAtlas, vec2((uv.x+t)/4., uv.y/3.)).rgb;
    vec3 col = mix(mix(raw, done, vLit)*vShade, flag, vFlag);
    col += uRose*vLit*(1.-vLit)*.9;
    col += col*(uRose*2.4)*vCore;
    float fog = smoothstep(uFar*.42, uFar, vDepth);
    gl_FragColor = vec4(mix(col, uGround, fog), 1.);
  }`

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Drivers that draw on the processor. The page would stutter with them, so the still picture stays instead.
const SOFTWARE_DRIVER = /swiftshader|llvmpipe|softpipe|software|basic render/i

export function createScene(
  canvas: HTMLCanvasElement,
  { fontFamily, reducedMotion = false, onFrame }: SceneOptions,
): StoryScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const gl = renderer.getContext()
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const driver = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  if (SOFTWARE_DRIVER.test(driver)) {
    renderer.dispose()
    renderer.forceContextLoss()
    throw new Error(`no graphics chip (${driver})`)
  }
  renderer.setClearColor(GROUND)
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace // colours are already display values
  const phone = window.matchMedia('(max-width: 760px)').matches
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 140)
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  // Sheets
  const cols = phone ? 9 : 13,
    rows = phone ? 9 : 12,
    layers = phone ? 3 : 4,
    gx = 0.88,
    gy = 1.16
  const bw = cols * gx,
    bh = rows * gy,
    wallX = 36
  const blocks = [0, 1, 2, 3].map((i) =>
    phone
      ? new THREE.Vector3(wallX + (i % 2 ? 1 : -1) * (bw / 2 + 0.7), (i < 2 ? 1 : -1) * (bh / 2 + 1.1), 0)
      : new THREE.Vector3(wallX + (i - 1.5) * (bw + 1.5), 0, 0),
  )
  const labels = blocks.map((b) => new THREE.Vector3(b.x - bw / 2, b.y + bh / 2 + 0.45, 0))
  const atlas = drawAtlas(fontFamily)
  const uniforms = {
    uP: { value: 0 },
    uTime: { value: 0 },
    uAtlas: { value: atlas },
    uFar: { value: 74 },
    uGround: { value: new THREE.Color(GROUND) },
    uRose: { value: new THREE.Color(ROSE) },
  }
  function sheets(count: number, flow: boolean) {
    const g = new THREE.InstancedBufferGeometry(),
      plane = new THREE.PlaneGeometry(SHEET.w, SHEET.h)
    g.index = plane.index
    g.setAttribute('position', plane.attributes.position)
    g.setAttribute('uv', plane.attributes.uv)
    const from: number[] = [],
      to: number[] = [],
      s: number[] = [],
      kind: number[] = []
    for (let i = 0; i < count; i++) {
      const block = i % 4,
        n = Math.floor(i / 4),
        layer = Math.floor(n / (cols * rows)) % layers,
        cell = n % (cols * rows)
      const b = blocks[block]
      const radius = 6 + 15 * Math.sqrt(rnd())
      from.push(radius, rnd() * 6.283, (rnd() - 0.5) * (4 + radius * 0.85))
      to.push(
        b.x - bw / 2 + ((cell % cols) + 0.5) * gx,
        b.y - bh / 2 + (Math.floor(cell / cols) + 0.5) * gy,
        -layer * 1.5,
      )
      s.push(rnd(), rnd(), rnd(), rnd())
      kind.push(block, !flow && layer === 0 && rnd() < 0.07 ? 1 : 0)
    }
    g.setAttribute('aFrom', new THREE.InstancedBufferAttribute(new Float32Array(from), 3))
    g.setAttribute('aTo', new THREE.InstancedBufferAttribute(new Float32Array(to), 3))
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array(s), 4))
    g.setAttribute('aKind', new THREE.InstancedBufferAttribute(new Float32Array(kind), 2))
    g.instanceCount = count
    const m = new THREE.ShaderMaterial({
      vertexShader: sheetVertex,
      fragmentShader: sheetFragment,
      side: THREE.DoubleSide,
      uniforms: { ...uniforms, uFlow: { value: flow ? 1 : 0 } },
    })
    const mesh = new THREE.Mesh(g, m)
    mesh.frustumCulled = false
    scene.add(mesh)
  }
  sheets(4 * cols * rows * layers, false)
  sheets(phone ? 90 : 170, true) // keeps moving through the network when the visitor stops scrolling

  // Networks: a small core inside the storm, and seven layers that the sheets pass through
  const netUniforms = { uTime: uniforms.uTime, uOn: { value: 0 }, uRose: uniforms.uRose, uScale: { value: 1 } }
  const coreUniforms = { ...netUniforms, uOn: { value: 0 } }
  const additive = (u: Uniforms) => ({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: u,
  })
  function network(nodes: Vec3[], links: Link[], u: Uniforms, dot: number) {
    // links: [node a, node b, position along the signal's path 0..1]
    const group = new THREE.Group(),
      lp: number[] = [],
      lt: number[] = [],
      ls: number[] = [],
      lg = new THREE.BufferGeometry(),
      ng = new THREE.BufferGeometry()
    links.forEach(([a, b, t, t2]) => {
      const r = rnd()
      lp.push(...a, ...b)
      lt.push(t, t2)
      ls.push(r, r)
    })
    lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3))
    lg.setAttribute('aT', new THREE.Float32BufferAttribute(lt, 1))
    lg.setAttribute('aS', new THREE.Float32BufferAttribute(ls, 1))
    group.add(
      new THREE.LineSegments(
        lg,
        new THREE.ShaderMaterial({
          ...additive(u),
          vertexShader: `attribute float aT,aS; varying float vT,vS; void main(){vT=aT;vS=aS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `uniform float uTime,uOn; uniform vec3 uRose; varying float vT,vS;
        void main(){float d=fract(uTime*.22+vS)*1.3-.15-vT; float pulse=exp(-d*d*260.); gl_FragColor=vec4(mix(uRose,vec3(1.),pulse*.7),(.3+pulse)*uOn);}`,
        }),
      ),
    )
    ng.setAttribute('position', new THREE.Float32BufferAttribute(nodes.flat(), 3))
    ng.setAttribute('aS', new THREE.Float32BufferAttribute(nodes.map(rnd), 1))
    group.add(
      new THREE.Points(
        ng,
        new THREE.ShaderMaterial({
          ...additive(u),
          vertexShader: `attribute float aS; uniform float uTime,uScale; varying float vB; void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        vB=.55+.45*sin(uTime*1.6+aS*40.); gl_PointSize=uScale*${dot.toFixed(2)}*(.34+.2*vB)/-mv.z; gl_Position=projectionMatrix*mv;}`,
          fragmentShader: `uniform float uOn; uniform vec3 uRose; varying float vB; void main(){float r=length(gl_PointCoord-.5)*2.;
        float core=smoothstep(.34,.2,r), halo=pow(max(0.,1.-r),2.4); gl_FragColor=vec4(mix(uRose,vec3(1.),core*.8),(core+halo*.55)*vB*uOn);}`,
        }),
      ),
    )
    scene.add(group)
    return group
  }
  const net: Vec3[][] = [],
    L = 7,
    NY = 8,
    NZ = 6,
    links: Link[] = []
  for (let l = 0; l < L; l++) {
    net.push([])
    for (let j = 0; j < NY; j++)
      for (let k = 0; k < NZ; k++)
        net[l].push([
          (l - 3) * 1.75,
          (j - (NY - 1) / 2) * 1.05 + (rnd() - 0.5) * 0.4,
          (k - (NZ - 1) / 2) * 1.05 + (rnd() - 0.5) * 0.4,
        ])
  }
  net.slice(0, -1).forEach((layer, l) =>
    layer.forEach((a, i) => {
      for (let q = 0; q < 4; q++) {
        const j = Math.floor(i / NZ) + Math.floor(rnd() * 5) - 2,
          k = (i % NZ) + Math.floor(rnd() * 5) - 2,
          b = k >= 0 && k < NZ && net[l + 1][j * NZ + k]
        if (b) links.push([a, b, l / L, (l + 1) / L])
      }
    }),
  )
  network(net.flat(), links, netUniforms, 1)
  const ball: Vec3[] = Array.from({ length: 150 }, (_, i) => {
    const y = 1 - (2 * i + 1) / 150,
      a = i * 2.39996,
      q = Math.sqrt(1 - y * y),
      R = 3.7 * (0.72 + 0.28 * rnd())
    return [Math.cos(a) * q * R, y * R, Math.sin(a) * q * R]
  })
  const gap = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  const ballLinks = ball.flatMap((a): Link[] =>
    ball
      .filter((b) => b !== a && gap(a, b) < 1.75)
      .slice(0, 4)
      .map((b): Link => [a, b, (a[1] + 4) / 8, (b[1] + 4) / 8]),
  )
  const core = network(ball, ballLinks, coreUniforms, 1.5)
  core.position.x = -27
  const glowMaterial = (u: Uniforms) =>
    new THREE.ShaderMaterial({
      ...additive(u),
      vertexShader: `varying vec2 v; void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float uOn; varying vec2 v; void main(){float r=max(0.,1.-length(v)*2.); gl_FragColor=vec4(.62,.27,.5,r*r*.62*uOn);}`,
    })
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(46, 30), glowMaterial(netUniforms))
  glow.position.z = -7
  const coreGlow = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), glowMaterial(coreUniforms))
  coreGlow.position.set(-27, 0, -5)
  scene.add(glow, coreGlow)

  // Camera: progress, position, target, where the subject sits on screen (x, y as a share of the window)
  const keys: CameraKey[] = phone
    ? [
        [0, [-27, 6, 40], [-27, 0, 0], 0, 0.17],
        [0.25, [-29, 2, 22], [-25, 0, 0], 0, 0.2],
        [0.5, [-3, 2, 21], [0, 0, 0], 0, 0.2],
        [0.75, [wallX, 1, 56], [wallX, 0, 0], 0, 0.17],
        [1, [wallX - 7, 7, 17], [wallX - 3, 5.5, 0], 0, 0.2],
      ]
    : [
        [0, [-27, 7, 35], [-27, 0, 0], 0.2, 0],
        [0.25, [-33, 2.5, 20], [-25, 0, 0], 0.15, 0],
        [0.4, [-15, 3, 18], [-3, 0, 0], 0.16, 0],
        [0.5, [-5, 2.4, 14.5], [0, 0, 0], 0.18, 0],
        [0.62, [10, 1.5, 22], [16, 0, 0], 0.08, 0],
        [0.75, [wallX, 0.5, 47], [wallX, 0, 0], 0, 0.12],
        [1, [wallX + 11, 1.2, 15], [wallX - 3, 0.4, 0], 0.2, 0],
      ]
  const at = new THREE.Vector3(),
    v = new THREE.Vector3()
  let w = 1,
    h = 1,
    target = 0,
    p = 0,
    raf = 0,
    clock = 0,
    last = 0
  function place() {
    let i = 0
    while (i < keys.length - 2 && p > keys[i + 1][0]) i++
    const a = keys[i],
      b = keys[i + 1],
      t = smooth(a[0], b[0], p),
      m = (x: number, y: number) => x + (y - x) * t
    camera.position.set(m(a[1][0], b[1][0]), m(a[1][1], b[1][1]), m(a[1][2], b[1][2]))
    if (!phone && w / h < 1.62) camera.position.z *= smooth(0.5, 0.72, p) * ((1.62 * h) / w - 1) + 1 // keep all four blocks in view
    at.set(m(a[2][0], b[2][0]), m(a[2][1], b[2][1]), m(a[2][2], b[2][2]))
    camera.lookAt(at)
    camera.setViewOffset(w, h, -m(a[3], b[3]) * w, m(a[4], b[4]) * h, w, h)
  }
  function render(now = 0) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0)
    last = now
    clock = reducedMotion ? 12 : clock + dt
    p = reducedMotion ? Math.round(target * 4) / 4 : p + (target - p) * (1 - Math.exp(-dt * 7))
    uniforms.uP.value = p
    uniforms.uTime.value = clock + 20
    uniforms.uFar.value = 58 + 90 * smooth(0.5, 0.72, p)
    netUniforms.uOn.value = smooth(0.16, 0.42, p) * (1 - smooth(0.6, 0.72, p))
    coreUniforms.uOn.value = 1 - smooth(0.2, 0.36, p)
    core.rotation.y = clock * 0.12
    place()
    renderer.render(scene, camera)
    onFrame?.(
      p,
      labels.map((l): [number, number] => {
        v.copy(l).project(camera)
        return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]
      }),
    )
  }
  const loop = (now: number) => {
    render(now)
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  function resize() {
    w = canvas.clientWidth
    h = canvas.clientHeight
    if (!w || !h) return
    const ratio = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = phone ? 52 : 42
    camera.updateProjectionMatrix()
    netUniforms.uScale.value = h * ratio * 1.3 // shared by both networks
    if (!raf) render(last)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()
  return {
    setProgress(x) {
      target = Math.min(1, Math.max(0, x))
      if (reducedMotion && !raf) render(last)
    },
    start() {
      if (!raf && !reducedMotion) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    },
    stop,
    destroy() {
      stop()
      ro.disconnect()
      atlas.dispose()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Points) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
