import * as T from "three";

// Each deck repeats a 36 m patch. Bake paint and surface detail once so the
// painted lines, aggregate and tyre wear stay fixed as the camera moves.
const laneCenters = [8.5, 12.25, 16];
function makeAsphalt() {
  const tile = document.createElement("canvas");
  tile.width = 2048;
  tile.height = 1024;
  const ctx = tile.getContext("2d");
  const pixels = ctx.createImageData(tile.width, tile.height);
  let seed = 1915;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let j = 0; j < tile.height; j++) {
    const z = 4.5 + (j / tile.height) * 18;
    const distance = Math.min(...laneCenters.map((c) => Math.abs(z - c)));
    const wear = Math.exp(-(((distance - 0.92) / 0.3) ** 2));
    const line = Math.abs(z - 6.625) < 0.085 || Math.abs(z - 17.875) < 0.085;
    const broken = Math.abs(z - 10.375) < 0.075 || Math.abs(z - 14.125) < 0.075;
    const edge = Math.min(z - 4.5, 22.5 - z);
    const base =
      82 -
      9 * wear +
      4 * Math.cos(z * 7.8) +
      3 * random() -
      24 * Math.exp(-edge) -
      (z > 18 || z < 6.5 ? 7 : 0);
    for (let i = 0; i < tile.width; i++) {
      const x = (i / tile.width) * 36;
      const offset = 4 * (j * tile.width + i);
      const paint = line || (broken && x % 12 < 4);
      const grain = random() + random() - 1;
      const mottling = Math.sin(x * 0.9 + z * 3) * Math.cos(2.4 * x - z * 4);
      const v = paint
        ? 216 + 40 * grain - (random() < 0.05 ? 68 : 0)
        : base + 60 * grain + 5 * mottling;
      pixels.data[offset] = v;
      pixels.data[offset + 1] = v + 2;
      pixels.data[offset + 2] = v + 6;
      pixels.data[offset + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  // Longitudinal construction seams, patches and worn shoulder grooves.
  const metres = tile.width / 36;
  ctx.scale(metres, tile.height / 18);
  for (const z of [5.875, 9.625, 13.375]) {
    ctx.strokeStyle = "rgba(20,24,29,.35)";
    ctx.lineWidth = 0.035;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) ctx.lineTo(i / 5, z + 0.012 * random());
    ctx.stroke();
  }
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = "rgba(21,23,25,.38)";
    ctx.fillRect(i * 0.3, 13.68, 0.115, 0.32);
    ctx.fillStyle = "rgba(204,204,186,.2)";
    ctx.fillRect(i * 0.3, 13.68, 0.018, 0.32);
  }
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle =
      random() < 0.5 ? "rgba(0,0,0,.055)" : "rgba(255,242,215,.032)";
    ctx.fillRect(
      random() * 36,
      random() * 18,
      0.4 + random() * 2,
      0.02 + random() * 0.09,
    );
  }
  const map = new T.CanvasTexture(tile);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.RepeatWrapping;
  map.repeat.x = 105;
  map.anisotropy = 8;
  return map;
}
// Distances in metres. The deck follows X, with Y pointing up.
export function createCrossing(canvas) {
  const r = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "low-power",
  });
  const s = new T.Scene(),
    cam = new T.PerspectiveCamera(49, 16 / 9, 1, 14000);
  s.fog = new T.FogExp2(0xeeb497, 0.00066);
  const time = { value: 0 };
  // Procedural sky, distant hills and sea, projected along each camera ray.
  const env = new T.ShaderMaterial({
    side: T.BackSide,
    uniforms: { t: time },
    vertexShader: `
varying vec3 ray;
void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
varying vec3 ray;uniform float t;
float hash(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float n(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);}
float noise(vec2 p){return .5*n(p)+.25*n(p*2.1)+.125*n(p*4.2)+.0625*n(p*8.6)+.031*n(p*17.);}
void main(){
vec3 d=normalize(ray);float h=d.y; float x=atan(d.z,d.x)+.405;
float dist=length(vec2(x,h-.084));float sun=exp(-3.*dist);
vec3 col=mix(vec3(1.,.49,.22),vec3(.13,.255,.415),smoothstep(-.06,.37,h));
vec2 q=vec2(x*4.,h*24.)+5.;
float cloud=noise(q+noise(vec2(x*6.,h*14.))*.75);
cloud+=.14*(noise(q*3.4)-.5);
float haze=exp(-abs(h)*10.);
col=mix(col,vec3(.96,.66,.47),haze*.42);
col+=vec3(.29,.12,.035)*smoothstep(.43,.54,cloud)*exp(-h*h*40.);
col=mix(col,vec3(.42,.28,.33)+vec3(.52,.24,.09)*sun,.56*smoothstep(.48,.68,cloud));
col+=vec3(.84,.54,.22)*sun*sun+vec3(.5,.35,.38)*exp(-15.*dist)+.86*(1.-smoothstep(.019,.021,dist));
for(int i=0;i<4;i++){
float j=float(i);float hill=noise(vec2(x*6.+j*33.,5.))*(.145-.024*j)-.036-.009*j;
float terrain=noise(vec2(78.*x,45.*h));
hill+=.011*(terrain-.5);
vec3 ridge=mix(vec3(.82,.46,.32),vec3(.10,.13,.22),j*.29)+vec3(.32,.19,.07)*sun;
ridge+=.09*(terrain-.5)+.06*exp(-max(hill-h,0.)*80.);
col=mix(col,ridge,1.-smoothstep(hill-.001,hill+.001,h));
}
if(h<-.047){
vec2 world=cameraPosition.xz+d.xz*cameraPosition.y/(-h);
vec2 w=world*vec2(.23,.057);
float a=noise(w+vec2(t*.18,-t*.23));float f=noise(w*2.-t*.21);
float path=abs(x+(a-.5)*.27);
col=mix(vec3(.035,.135,.21),vec3(.77,.44,.31),exp(4.*h))*(.58+.85*a);
col+=vec3(.9,.44,.12)*exp(-path*4.)*(a+.2);
// Intersect the reflected ray with the tower and deck planes.
vec3 mirror=vec3(d.x,-d.y,d.z);
float reach=-world.x/max(.001,mirror.x);
vec2 pier=vec2(world.y,0.)+reach*mirror.zy+vec2(a-.5,f-.5)*vec2(38.,55.);
float edge=abs(abs(pier.x)-(32.-pier.y*.025));
if(reach>0. && pier.y<318.) col=mix(col,vec3(.24,.082,.076),.58*(1.-smoothstep(4.,14.,edge)));
float deck=abs(world.y+mirror.z*73./mirror.y+(a-.5)*40.);
col*=1.-.45*(1.-smoothstep(14.,32.,deck));
col*=1.-.32*(1.-smoothstep(16.,30.,abs(world.y-34.)));
float sparkle=smoothstep(.49,.69,f*.45+a*.55);
col+=vec3(1.,.83,.49)*sparkle*exp(-path*15.)*1.65;
col=mix(col,vec3(.84,.53,.39),.36*exp(9.*h));
}
gl_FragColor=vec4(col+(hash(gl_FragCoord.xy)-.5)*.006,1.);}`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(10000, 64, 48), env);
  s.add(sky);
  s.add(new T.HemisphereLight(0xdbe5ff, 0x697288, 1.48));
  const light = new T.DirectionalLight(0xffb161, 3.1);
  light.position.set(4, 0.82, -1.72);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, {
    left: -39,
    right: 39,
    top: 22,
    bottom: -22,
    near: 1,
    far: 270,
  });
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.normalBias = 0.035;
  s.add(light, light.target);
  // Small luminous elements stay visible even on the unlit face of a tower.
  const marker = 0xff4114,
    lamp = 0xffec88;
  // Static structural elements share a small set of instanced materials.
  const boxG = new T.BoxGeometry(),
    mats = {},
    statics = [],
    cars = [];
  mats[marker] = new T.MeshBasicMaterial({ color: marker });
  mats[lamp] = new T.MeshBasicMaterial({ color: lamp });
  function box(x, y, z, w, h, l, c, parent = s) {
    const o = new T.Mesh(
      boxG,
      (mats[c] ??= new T.MeshLambertMaterial({ color: c })),
    );
    o.position.set(x, y, z);
    o.scale.set(w, h, l);
    o.castShadow = parent !== s;
    parent.add(o);
    if (parent === s) statics.push(o);
    return o;
  }
  function line(x, y, z, X, Y, Z, w, c) {
    const a = new T.Vector3(X - x, Y - y, Z - z),
      o = box((x + X) / 2, (y + Y) / 2, (z + Z) / 2, w, a.length(), w, c);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), a.normalize());
  }
  const red = 0xd72226,
    white = 0xffedde,
    steel = 0x273242;

  const asphalt = makeAsphalt();
  const road = new T.Mesh(
    new T.PlaneGeometry(3780, 18),
    new T.MeshPhongMaterial({
      map: asphalt,
      bumpMap: asphalt,
      bumpScale: 0.016,
      specular: 0x453e35,
      shininess: 13,
    }),
  );
  road.rotation.x = -Math.PI / 2;
  road.receiveShadow = true;
  // Resolve the distant slats into an average opacity to prevent flicker.
  const screenGeometry = new T.PlaneGeometry(3780, 2.4);
  const screenMaterial = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 coords;
      void main() {
        coords = uv * vec2(1260.,12.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 coords;
      void main() {
        vec2 blur = smoothstep(vec2(.03),vec2(.9),fwidth(coords));
        vec2 bars = mix(step(fract(coords),vec2(.045,.32)),vec2(.045,.32),blur);
        gl_FragColor = vec4(.36,.39,.42,max(bars.x,bars.y*.48)+.055);
      }`,
  });
  for (const side of [1, -1]) {
    const screen = new T.Mesh(screenGeometry, screenMaterial);
    screen.position.set(990, 77.12, side * 22.33);
    s.add(screen);
    const lane = side === 1 ? road : road.clone();
    lane.position.set(990, 75.7, 13.5 * side);
    if (side < 0) lane.rotateZ(Math.PI);
    s.add(lane);
    box(990, 73.4, side * 13.5, 3780, 4.5, 18, steel);
    // Edge girders and the maintenance walkway outside the traffic barrier.
    for (const z of [4.55, 22.45]) {
      box(990, 74.65, side * z, 3780, 1.9, 0.17, 0x808891);
      box(990, 75.62, side * z, 3780, 0.24, 0.58, 0xb6bcc0);
      box(990, 73.65, side * z, 3780, 0.21, 0.42, 0x465264);
    }
    box(990, 75.72, side * 21.34, 3780, 0.06, 2.28, 0x7b8186);
    for (const z of [5.1, 20.1, 22.36]) {
      const outer = z > 22;
      box(990, 75.85, side * z, 3780, 0.31, 0.48, 0xaeb1b1);
      for (const h of [76.31, 76.69, 77.04]) {
        box(990, h, side * z, 3780, outer ? 0.065 : 0.16, 0.16, 0x9ca7b1);
        if (!outer) box(990, h + 0.084, side * z, 3780, 0.032, 0.2, 0xd0d4d4);
      }
      for (let x = -700; x < 900; x += 3) {
        box(x, 76.46, side * z, 0.092, 1.25, 0.12, 0x555f6b);
        if (!outer && (x + 700) % 12 === 0) {
          box(x, 76.92, side * z, 0.14, 0.36, 0.24, steel);
          box(
            x - side * 0.077,
            76.96,
            side * z,
            0.025,
            0.18,
            0.17,
            z < 10 ? 0xf5e5ad : 0xf04c26,
          );
        }
      }
    }
    for (let x = -700; x < 900; x += 12) {
      for (const z of [6.4, 18.06])
        box(x, 75.725, side * z, 0.15, 0.05, 0.1, 0xffdea0);
      box(x, 74.7, side * 22.6, 0.15, 1.96, 0.2, 0x626c77);
    }
    for (let x = -720; x < 2300; x += 40) {
      const z = 20.1 * side;
      box(x, 76.66, z, 0.36, 1.85, 0.34, steel);
      line(x, 77, z, x, 86.8, z, 0.16, 0x7a8795);
      line(x, 86.74, z, x, 87.55, z - side * 2.6, 0.13, 0x7a8795);
      box(x, 87.53, z - side * 2.84, 0.45, 0.15, 1.12, steel);
      box(x, 87.43, z - side * 2.84, 0.39, 0.075, 1.01, lamp);
    }
  }
  for (let x = -900; x < 2880; x += 20.23) {
    box(x, 73.5, 0, 1.1, 2.2, 9.6, steel);
    box(x, 74.62, 0, 1.4, 0.12, 9.6, 0x91969c);
  }
  const capGeometry = new T.SphereGeometry(1, 20, 16);
  for (const X of [0, 2023]) {
    box(X, 1, 0, 57, 12, 103, 0x676269);
    box(X, 6.78, 0, 58, 0.65, 104, 0xb0a499);
    box(X, 0.86, 0, 57.2, 1.75, 103.2, 0x363e47);
    for (const side of [-1, 1]) {
      for (let i = -46; i <= 46; i += 6)
        box(X + side * 28.6, 3, i, 0.9, 5.6, 1.8, steel);
    }
    for (const z of [-1, 1]) {
      box(X, 12, z * 32, 32, 22, 32, 0x837e7b);
      line(X, 18, z * 32, X, 318, z * 24, 14, red);
      // The legs taper inward. All corner ribs follow the same rake.
      for (const dx of [-6.75, 6.75])
        for (const dz of [-6.75, 6.75])
          line(
            X + dx,
            18,
            z * 32 + dz,
            X + dx,
            318,
            z * 24 + dz,
            0.72,
            0xf13a30,
          );
      for (let y = 26; y < 318; y += 9) {
        const center = z * (32 - (8 * (y - 18)) / 300);
        box(X, y, center, 14.16, 0.14, 14.16, 0xa21d21);
        box(X, y + 0.11, center, 14.1, 0.07, 14.1, 0xed3932);
      }
      box(X, 318, z * 24, 16, 5, 16, red);
      box(X, 320.5, z * 24, 16.8, 0.6, 16.8, steel);
      box(X, 336.95, z * 24, 1.25, 0.85, 1.25, marker);
      box(X, 22, z * 32, 33, 1.1, 33, 0xb3a99b);
      box(X, 23, z * 32, 17, 1.1, 17, 0x5d5550);
      const cap = new T.Mesh(
        capGeometry,
        (mats[0xa96c42] ??= new T.MeshPhongMaterial({
          color: 0xa96c42,
          shininess: 42,
        })),
      );
      cap.scale.set(5, 15, 5);
      cap.position.set(X, 322, z * 24);
      s.add(cap);
    }
    for (const y of [60, 155, 236, 302]) {
      const span = 64 - (16 * (y - 18)) / 300;
      box(X, y, 0, 11, 11, span, y === 60 ? red : white);
      for (const dy of [-5.4, 5.4])
        box(X, y + dy, 0, 11.45, 0.63, span, 0x969fa2);
      for (let dz = -18; dz <= 18; dz += 3)
        box(X, y, dz, 11.16, 10.3, 0.12, 0xb0acaa);
    }
  }
  function height(x) {
    return x < 0 || x > 2023
      ? 318 -
          289 *
            (1 -
              Math.pow(
                1 - Math.min(Math.abs(x), Math.abs(x - 2023)) / 910,
                1.6,
              ))
      : 99 + 219 * ((x - 1011.5) / 1011.5) ** 2;
  }
  for (const z of [-23, 23])
    for (let i = -40; i < 140; i++) {
      let x = i * 20.23,
        X = x + 20.23;
      line(x, height(x), z, X, height(X), z, 1.66, white);
      if (height(x) > 80) {
        const top = height(x);
        box(x, top, z, 1.48, 2.22, 2.1, 0x808a98);
        for (const offset of [-0.38, 0.38]) {
          line(x + offset, 75, z, x + offset, top, z, 0.175, white);
          box(x + offset, 77, z, 0.42, 3, 0.42, steel);
        }
        box(x, 75.12, z, 2.9, 1.75, 2.1, 0x5c6877);
      }
    }
  // Contact shade keeps distant traffic grounded beyond the shadow-map range.
  const footprint = new T.PlaneGeometry(1, 1);
  const shade = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      "varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:
      "varying vec2 p; void main(){vec2 f=1.-smoothstep(vec2(.55,.36),vec2(1.),abs(p)); gl_FragColor=vec4(.025,.024,.043,.76*f.x*f.y);}",
  });
  const wheelGeometry = new T.CylinderGeometry(0.56, 0.56, 2.72, 24);
  const tyre = new T.MeshLambertMaterial({ color: 0x17181a });
  const hubGeometry = new T.CylinderGeometry(0.34, 0.34, 2.75, 24);
  const alloy = new T.MeshPhongMaterial({ color: 0xb0b4b6, shininess: 38 });
  const tail = new T.MeshBasicMaterial({ color: 0xff3815 });
  const glass = new T.MeshPhongMaterial({ color: 0x24354a, shininess: 70 });
  const haloMaterial = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(position.xy*1.4,0.,0.));
      }`,
    fragmentShader: `
      varying vec2 p;
      void main(){gl_FragColor=vec4(1.,.045,.004,.64*pow(max(0.,1.-length(p)),3.));}`,
  });
  const leadIndex = 9;
  const leadStart = -740 + 47 * leadIndex;
  const logo = new T.TextureLoader().load("/images/aksiyon-src-logo.webp");
  logo.colorSpace = T.SRGBColorSpace;
  const plaque = new T.Mesh(
    new T.PlaneGeometry(2.32, 0.945),
    new T.MeshBasicMaterial({ map: logo }),
  );
  plaque.rotation.y = -Math.PI / 2;
  plaque.position.set(-9.106, 3.05, 0);
  for (let k = 0; k < 40; k++) {
    const car = new T.Group(),
      sign = k % 2 ? 1 : -1,
      truck = k % 4 < 2;
    s.add(car);
    const contact = new T.Mesh(footprint, shade);
    contact.rotation.x = -Math.PI / 2;
    contact.position.set(-0.2, -0.078, 0.05);
    contact.scale.set(truck ? 21 : 6.4, truck ? 4.4 : 3.5, 1);
    car.add(contact);
    cars.push({
      car, sign,
      speed: truck ? 24 : 26 + (k % 3),
      start: -740 + 47 * k,
    });
    car.position.set(
      0,
      75.8,
      sign * (truck ? laneCenters[2] : laneCenters[k % 3 ? 1 : 0]),
    );
    car.rotation.y = sign < 0 ? Math.PI : 0;
    box(
      0,
      0.88,
      0,
      truck ? 18 : 5,
      truck ? 0.43 : 0.86,
      truck ? 2.25 : 2.1,
      steel,
      car,
    );
    box(
      truck ? -2 : 0,
      truck ? 2.8 : 1.2,
      0,
      truck ? 14 : 2.9,
      truck ? 3.6 : 0.9,
      truck ? 2.62 : 1.86,
      [white, 0xf5dcc5, 0xc22419, 0x263649, 0xfbfafa][k % 5],
      car,
    );
    if (truck) {
      box(7, 2, 0, 3.8, 3.8, 2.8, k % 3 ? white : red, car);
      box(7.62, 2.7, 0, 2.83, 1, 2.83, steel, car).material = glass;
      box(7, 4, 0, 3.3, 0.4, 2.64, white, car);
      box(8.95, 1.26, 0, 0.12, 1.3, 1.95, steel, car);
      for (const side of [-1, 1]) {
        box(8.98, 0.93, side * 1.06, 0.15, 0.19, 0.47, lamp, car);
        box(8.58, 2.71, side * 1.416, 0.13, 1.09, 0.07, steel, car);
      }
      for (let i = 0; i < 4; i++)
        box(9.03, 0.88 + i * 0.22, 0, 0.065, 0.035, 1.74, 0x9aa1a5, car);
    } else {
      box(0, 1.44, 0, 3, 0.39, 1.92, steel, car).material = glass;
      for (const side of [-1, 1]) {
        box(2.51, 0.92, side * 0.77, 0.08, 0.15, 0.44, lamp, car);
        box(-2.51, 0.96, side * 0.77, 0.08, 0.15, 0.44, marker, car);
      }
    }
    if (k === leadIndex) {
      car.add(plaque);
      // Aluminium extrusion, recessed door seal and locking gear.
      box(-9.02, 2.8, 0, 0.05, 3.6, 0.04, steel, car);
      box(-9.05, 1.16, 0, 0.1, 0.12, 2.66, white, car);
      for (let i = 0; i < 40; i++)
        box(-8.8 + i * 0.35, 2.93, -1.314, 0.045, 3.23, 0.034, 0xd6cfbc, car);
      box(-2, 4.55, -1.32, 14, 0.1, 0.06, white, car);
      box(-2, 0.66, -1.26, 7, 0.36, 0.12, 0xa3a3a3, car);
      for (const side of [-1, 1]) {
        for (const y of [1.42, 2.1, 3.76, 4.24])
          box(-9.07, y, side * 1.12, 0.08, 0.1, 0.35, 0x90969c, car);
        for (const z of [0.22, 0.91]) {
          box(-9.06, 2.8, side * z, 0.055, 3.32, 0.052, 0x848990, car);
          box(-9.1, 1.75, side * (z - 0.09), 0.08, 0.08, 0.26, steel, car);
        }
        const glow = new T.Mesh(footprint, haloMaterial);
        glow.position.set(-9.35, .8, side * .94);
        car.add(glow);
        box(-9.12, 0.8, side * 0.94, 0.19, 0.36, 0.74, 0x15181d, car);
        for (let j = 0; j < 3; j++)
          box(
            -9.23,
            0.8,
            side * (0.74 + j * 0.2),
            0.06,
            0.17,
            0.155,
            red,
            car,
          ).material = tail;
        box(-9.1, 4.48, side * 1.14, 0.06, 0.09, 0.18, red, car).material =
          tail;
        box(-7.85, 0.44, side * 1.12, 0.12, 0.78, 0.56, 0x181b23, car);
        box(-9.02, 2.8, side * 1.26, 0.06, 3.6, 0.09, red, car);
        box(-2, 1.3, side * 1.32, 14, 0.12, 0.04, red, car);
        for (let i = 0; i < 7; i++)
          box(-8 + 2 * i, 1.3, side * 1.35, 0.45, 0.1, 0.03, white, car);
        box(7.5, 2.6, side * 1.58, 0.3, 0.64, 0.15, steel, car);
      }
      box(-9.04, 4.53, 0, 0.1, 0.13, 2.62, red, car);
      box(-9.04, 0.48, 0, 0.22, 0.19, 2.65, white, car);
      box(-9.04, 0.9, 0, 0.1, 0.22, 0.85, white, car);
    }
    for (const axle of truck ? [-7, -5.65, -4.3, 4.5, 7.7] : [-1.6, 1.6]) {
      const wheel = new T.Mesh(wheelGeometry, tyre);
      wheel.castShadow = true;
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(axle, truck ? 0.47 : 0.29, 0);
      if (!truck) wheel.scale.setScalar(0.72);
      if (k === leadIndex) {
        const hub = new T.Mesh(hubGeometry, alloy);
        wheel.add(hub);
        const center = new T.Mesh(hubGeometry, tyre);
        center.scale.set(0.52, 1.02, 0.52);
        wheel.add(center);
      }
      car.add(wheel);
    }
    for (const z of [-1, 1])
      box(truck ? -9 : -2.54, 1, z, 0.2, 0.35, 0.45, 0xff1800, car);
  }
  for (const mat of Object.values(mats)) {
    const objects = statics.filter((o) => o.material === mat);
    if (!objects.length) continue;
    const mesh = new T.InstancedMesh(boxG, mat, objects.length);
    mesh.castShadow = true;
    objects.forEach((o, i) => {
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      s.remove(o);
    });
    s.add(mesh);
  }

  let width = 0,
    heightPx = 0;
  return {
    render(p, w, h) {
      if (width !== w || heightPx !== h) {
        width = w;
        heightPx = h;
        const ratio = Math.min(1.5, devicePixelRatio, 1440 / w, 1080 / h);
        r.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
        cam.aspect = w / h;
        cam.fov = T.MathUtils.clamp((49 * 1.78) / cam.aspect, 43, 62);
        cam.updateProjectionMatrix();
      }
      const portrait = Math.min(1, cam.aspect / 1.65);
      const t = p * 16;
      time.value = t;
      // Fly down to the carriageway while keeping the tower on the right.
      const approach = Math.min(t / 10, 1);
      const follow = Math.max(0, (t - 10) / 6);
      const blend = T.MathUtils.smoothstep(follow, 0, 0.84);
      const narrow = 1 - T.MathUtils.smoothstep(cam.aspect, 0.6, 1.5);
      // Close the gap at the initial approach speed, then match the truck.
      const gap = 17.7 + 30.3 * (1 - follow) ** 3.86;
      const x = t < 10 ? -560 + 435 * approach : leadStart + t * 24 - gap;
      const z = 302 * (1 - approach) ** 1.55 + 8 + blend * (2 + 5.3 * narrow);
      const y = 164 - 73 * approach - 9 * (1 - (1 - follow) ** 4.86);
      cam.position.set(x, y, z);
      light.castShadow = t > 8;
      light.target.position.set(x + 30, 76, z);
      light.position.set(x + 150, 100.6, z - 51.6);
      const angle = T.MathUtils.lerp(
        Math.atan2(-z, 560 - 435 * approach) - 0.36 * portrait,
        0.16 - 0.11 * narrow,
        blend,
      );
      cam.lookAt(
        x + 200 * Math.cos(angle),
        y - 10 + 14 * approach - blend * (59 + 58 * narrow),
        z + 200 * Math.sin(angle),
      );
      sky.position.copy(cam.position);
      for (const { car, sign, speed, start } of cars)
        car.position.x = start + sign * t * speed;
      r.render(s, cam);
    },
    dispose() {
      s.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
      });
      for (const mat of Object.values(mats)) mat.dispose();
      boxG.dispose();
      capGeometry.dispose();
      shade.dispose();
      haloMaterial.dispose();
      screenMaterial.dispose();
      screenGeometry.dispose();
      footprint.dispose();
      wheelGeometry.dispose();
      hubGeometry.dispose();
      for (const material of [tyre, alloy, tail, glass, road.material])
        material.dispose();
      asphalt.dispose();
      road.geometry.dispose();
      light.shadow.dispose();
      plaque.geometry.dispose();
      plaque.material.dispose();
      logo.dispose();
      sky.geometry.dispose();
      env.dispose();
      r.dispose();
    },
  };
}
