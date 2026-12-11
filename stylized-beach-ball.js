// Asset: stylized_beach_ball | Pack: holiday | OpenPoly3D V1.0 Recipe
// Inflatable multi-panel vinyl beach ball with heat-welded seams, silicone valve, LED party ring & optional sand nest.

export const meta = {
  id: 'stylized_beach_ball',
  name: 'Stylized Beach Ball',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'physics_prop', 'interactive_toy', 'customizable_colorway'],
  sceneTags: ['holiday', 'beach', 'summer', 'ball', 'toy', 'pool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top polar cap center for novelty hats, bows, or status VFX',
    vfx_anchor: 'Center of beach ball for splash, bounce, or glow trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_summer',
      options: ['classic_summer', 'tropical_sunset', 'neon_pool_party']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.38,
      max: 0.78,
      step: 0.04
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 6,
      max: 8,
      step: 2
    },
    hasSandBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Summer Beach Ball',
      values: { colorway: 'classic_summer', accentColor: '', ballDiameter: 0.56, panelCount: 6, hasSandBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pool Toy Ball',
      values: { colorway: 'tropical_sunset', accentColor: '', ballDiameter: 0.40, panelCount: 6, hasSandBase: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo 8-Panel Beach Ball',
      values: { colorway: 'classic_summer', accentColor: '#FF9E2C', ballDiameter: 0.76, panelCount: 8, hasSandBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon LED Pool Party Ball',
      values: { colorway: 'neon_pool_party', accentColor: '#00E5FF', ballDiameter: 0.60, panelCount: 8, hasSandBase: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tropical 6-Panel Standalone',
      values: { colorway: 'tropical_sunset', accentColor: '#FF3B6B', ballDiameter: 0.64, panelCount: 6, hasSandBase: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'striped_beach_umbrella',
    'inflatable_flamingo_ring',
    'wooden_beach_lounger',
    'sandcastle_bucket_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_summer', 'tropical_sunset', 'neon_pool_party'], 'classic_summer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.38, 0.78, 0.56);
  const rawPanels = clampInt(options.panelCount, 6, 8, 6);
  const panelCount = rawPanels >= 7 ? 8 : 6;
  const hasSandBase = options.hasSandBase !== undefined ? Boolean(options.hasSandBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, panelCount, hasSandBase, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_summer: {
      primary: '#E63946',
      accentA: '#2F6FD6',
      accentB: '#FFB703',
      white: '#FFF8EC',
      cap: '#FFB703',
      seam: '#EAE2D6',
      valve: '#F1F5F9',
      sand: '#E2C285',
      starfish: '#FF6B5B',
      glow: '#FF9E2C'
    },
    tropical_sunset: {
      primary: '#FF5D73',
      accentA: '#00B4D8',
      accentB: '#FF9F1C',
      white: '#FFF6E5',
      cap: '#FF5D73',
      seam: '#EDE3D5',
      valve: '#F4F7FA',
      sand: '#E6C992',
      starfish: '#FF8A5B',
      glow: '#FF3B6B'
    },
    neon_pool_party: {
      primary: '#7B2CBF',
      accentA: '#00BBF9',
      accentB: '#00F5D4',
      white: '#F5F9FF',
      cap: '#00BBF9',
      seam: '#D9E4F2',
      valve: '#E2E8F0',
      sand: '#DCC393',
      starfish: '#FF4D8D',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_summer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const rCore = rBall * 0.972;
  const capLatRad = (66 * Math.PI) / 180;
  const rCap = rBall * Math.cos(capLatRad);
  const sandFloorH = 0.032 * rBall;
  const ballCenterY = hasSandBase ? rBall + sandFloorH : rBall;
  const rSandOuter = rBall * 1.18;
  const rSandInner = rBall * 0.52;
  const sandRimH = rBall * 0.22;

  const L = strictLayout({
    S, rBall, rCore, rCap, capLatRad, sandFloorH, ballCenterY,
    rSandOuter, rSandInner, sandRimH, panelCount
  });

  const matPrimary = makeMat('mat_ball_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.22, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14,
    aoMode: 'warm', weathering: 'none'
  });
  const matAccentA = makeMat('mat_ball_accent_a', 'cloth_accent', {
    color: pal.accentA, roughness: 0.22, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14,
    aoMode: 'warm', weathering: 'none'
  });
  const matAccentB = makeMat('mat_ball_accent_b', 'secondary_trim', {
    color: pal.accentB, roughness: 0.24, metalness: 0.04, clearcoat: 0.62, clearcoatRoughness: 0.16,
    aoMode: 'warm', weathering: 'none'
  });
  const matWhite = makeMat('mat_ball_white', 'primary_surface', {
    color: pal.white, roughness: 0.24, metalness: 0.03, clearcoat: 0.60, clearcoatRoughness: 0.16,
    aoMode: 'warm', weathering: 'none'
  });
  const matCap = makeMat('mat_ball_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.30, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.20,
    aoMode: 'warm', weathering: 'none'
  });
  const matSeam = makeMat('mat_ball_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'rubber',
    aoMode: 'warm', weathering: 'none'
  });
  const matValve = makeMat('mat_valve_rubber', 'secondary_trim', {
    color: pal.valve, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber',
    aoMode: 'warm', weathering: 'none'
  });
  const matLedGlow = makeMat('mat_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'stone',
    aoMode: 'warm', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matStarfish = makeMat('mat_beach_starfish', 'organic_skin', {
    color: pal.starfish, roughness: 0.58, metalness: 0.02, microTexture: true, microKind: 'cork',
    aoMode: 'warm', weathering: 'none'
  });
  const matShell = makeMat('mat_beach_shell', 'stone_mineral', {
    color: '#FFF4E2', roughness: 0.48, metalness: 0.03,
    aoMode: 'warm', weathering: 'none'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_summer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_primary) matByName.mat_ball_primary.color.set(p.primary);
    if (matByName.mat_ball_accent_a) matByName.mat_ball_accent_a.color.set(p.accentA);
    if (matByName.mat_ball_accent_b) matByName.mat_ball_accent_b.color.set(p.accentB);
    if (matByName.mat_ball_white) matByName.mat_ball_white.color.set(p.white);
    if (matByName.mat_ball_cap) matByName.mat_ball_cap.color.set(p.cap);
    if (matByName.mat_ball_seam) matByName.mat_ball_seam.color.set(p.seam);
    if (matByName.mat_valve_rubber) matByName.mat_valve_rubber.color.set(p.valve);
    if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
    if (matByName.mat_beach_starfish) matByName.mat_beach_starfish.color.set(p.starfish);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_led_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_led_glow, gHex, 1.65);
    }
  });

  const ballPivot = markNamedPart(mountPivotAtLocal('ball_spin_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'prop_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));
  const ballTiltOffset = makeOffsetGroup(ballPivot, 'ball_tilt_offset', { rot: [0.22, 0.35, -0.18] });

  const corePairs = [];
  const coreSteps = 16;
  for (let i = 0; i <= coreSteps; i++) {
    const a = -Math.PI * 0.5 + (i / coreSteps) * Math.PI;
    const rx = i === 0 || i === coreSteps ? 0 : L.rCore * Math.cos(a);
    corePairs.push([rx, L.rCore * Math.sin(a)]);
  }
  const coreGeo = makeLatheProfile(corePairs, 24);
  const coreMesh = markNamedPart(makeMesh('ball_inner_core', coreGeo, matSeam));
  ballTiltOffset.add(coreMesh);
  coreGeo.dispose();

  const dTheta = (Math.PI * 2) / L.panelCount;
  const latMax = (70 * Math.PI) / 180;
  const stationCount = 9;
  const gorePath = [];
  const goreStations = [];
  for (let i = 0; i < stationCount; i++) {
    const t = i / (stationCount - 1);
    const lat = -latMax + t * 2 * latMax;
    const cosL = Math.cos(lat);
    const sinL = Math.sin(lat);
    gorePath.push([0, L.rBall * sinL, L.rBall * cosL]);

    const ringR = L.rBall * cosL;
    const halfW = Math.max(0.012 * S, ringR * Math.sin(dTheta * 0.5) * 1.025);
    const sag = (halfW * halfW) / (2 * L.rBall);
    const puff = L.rBall * 0.026 * Math.pow(Math.max(0.05, cosL), 0.72);
    const innerDepth = L.rBall * 0.052;

    const prof = [];
    const topPts = 7;
    for (let k = 0; k < topPts; k++) {
      const s = -1 + (k / (topPts - 1)) * 2;
      prof.push([s * halfW, puff * (1 - s * s) - sag * s * s]);
    }
    const botPts = 5;
    for (let k = 0; k < botPts; k++) {
      const s = 0.82 - (k / (botPts - 1)) * 1.64;
      prof.push([s * halfW * 0.92, -innerDepth - sag * s * s]);
    }
    goreStations.push({ t, profile: prof, scaleX: 1, scaleY: 1 });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 18,
    radialSeg: 12,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });

  const panelMats6 = [matPrimary, matWhite, matAccentA, matWhite, matAccentB, matWhite];
  const panelMats8 = [matPrimary, matWhite, matAccentA, matWhite, matAccentB, matWhite, matPrimary, matWhite];
  const panelMats = L.panelCount === 8 ? panelMats8 : panelMats6;

  for (let i = 0; i < L.panelCount; i++) {
    const panelMesh = makeMesh(`ball_panel_${i + 1}`, goreGeo, panelMats[i]);
    panelMesh.rotation.y = i * dTheta;
    ballTiltOffset.add(panelMesh);
  }
  goreGeo.dispose();

  const seamPts = [];
  const seamSteps = 14;
  const seamLatMax = (73 * Math.PI) / 180;
  for (let i = 0; i <= seamSteps; i++) {
    const lat = -seamLatMax + (i / seamSteps) * 2 * seamLatMax;
    seamPts.push([0, L.rBall * 1.003 * Math.sin(lat), L.rBall * 1.003 * Math.cos(lat)]);
  }
  const seamGeo = makeTaperedTube(seamPts, 0.0052 * S, 16, 6, { profile: 'round', capEnds: true });
  for (let i = 0; i < L.panelCount; i++) {
    const seamMesh = makeMesh(`ball_seam_${i + 1}`, seamGeo, matSeam);
    seamMesh.rotation.y = (i + 0.5) * dTheta;
    ballTiltOffset.add(seamMesh);
  }
  seamGeo.dispose();

  const capPairs = [
    [0, L.rBall * 0.85],
    [L.rCap * 1.02, L.rBall * 0.87],
    [L.rCap * 1.05, L.rBall * 0.912],
    [L.rCap * 0.98, L.rBall * 0.955],
    [L.rCap * 0.72, L.rBall * 0.996],
    [L.rCap * 0.36, L.rBall * 1.015],
    [0, L.rBall * 1.020]
  ];
  const capGeo = makeLatheProfile(capPairs, 24);
  const ballCapTop = markNamedPart(makeMesh('ball_cap_top', capGeo, matCap));
  ballTiltOffset.add(ballCapTop);

  const ballCapBottom = markNamedPart(makeMesh('ball_cap_bottom', capGeo, matCap));
  ballCapBottom.rotation.x = Math.PI;
  ballTiltOffset.add(ballCapBottom);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCap * 1.03, 0.0085 * S, 8, 24);
  const topCapRing = makeMesh('ball_cap_top_ring', capRingGeo, matSeam);
  topCapRing.rotation.x = Math.PI * 0.5;
  topCapRing.position.y = L.rBall * 0.916;
  ballTiltOffset.add(topCapRing);

  const botCapRing = makeMesh('ball_cap_bottom_ring', capRingGeo, matSeam);
  botCapRing.rotation.x = Math.PI * 0.5;
  botCapRing.position.y = -L.rBall * 0.916;
  ballTiltOffset.add(botCapRing);
  capRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCap * 0.84, 0.0068 * S, 8, 24);
  const ledRing = markNamedPart(makeMesh('led_glow_ring', ledRingGeo, matLedGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.y = L.rBall * 0.972;
  ballTiltOffset.add(ledRing);
  ledRingGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_ball_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFB703';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a + 0.22) * r * 0.42, cy + Math.sin(a + 0.22) * r * 0.42);
      ctx2d.lineTo(cx + Math.cos(a - 0.22) * r * 0.42, cy + Math.sin(a - 0.22) * r * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E63946';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.04 });

  mountSurfaceDecal('ball_top_emblem', ballCapTop, matEmblemDecal, [L.rCap * 1.02, L.rCap * 1.02], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: ballTiltOffset
  });

  const valveLat = (50 * Math.PI) / 180;
  const valveAz = (16 * Math.PI) / 180;
  const valveNormal = new THREE.Vector3(
    Math.cos(valveLat) * Math.sin(valveAz),
    Math.sin(valveLat),
    Math.cos(valveLat) * Math.cos(valveAz)
  ).normalize();
  const valveGroup = makeGroup('valve_assembly');
  valveGroup.position.copy(valveNormal).multiplyScalar(L.rBall * 0.992);
  valveGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), valveNormal);
  ballTiltOffset.add(valveGroup);

  const flangeGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.036 * S, -0.012 * S],
    [0.038 * S, 0.004 * S],
    [0.026 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const valveFlange = markNamedPart(makeMesh('valve_flange', flangeGeo, matSeam));
  valveGroup.add(valveFlange);
  flangeGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0.002 * S],
    [0.016 * S, 0.004 * S],
    [0.015 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const valveStem = markNamedPart(makeMesh('valve_stem', stemGeo, matValve));
  valveGroup.add(valveStem);
  stemGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, 0.016 * S],
    [0.019 * S, 0.018 * S],
    [0.020 * S, 0.026 * S],
    [0.014 * S, 0.030 * S],
    [0, 0.031 * S]
  ], 16);
  const valvePlug = markNamedPart(makeMesh('valve_plug', plugGeo, matValve));
  valveGroup.add(valvePlug);
  plugGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.007 * S], [0.022 * S, -0.006 * S], [0.026 * S, 0], [0.022 * S, 0.006 * S], [0, 0.007 * S]],
    0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const valvePullTab = makeMesh('valve_pull_tab', tabGeo, matValve);
  valvePullTab.position.set(0.015 * S, 0.025 * S, 0);
  valveGroup.add(valvePullTab);
  tabGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [-0.024 * S, 0.006 * S, 0],
    [-0.036 * S, 0.016 * S, 0.004 * S],
    [-0.028 * S, 0.026 * S, 0.002 * S],
    [-0.014 * S, 0.024 * S, 0]
  ], 0.0032 * S, 10, 6, { profile: 'strap', aspect: 0.65, capEnds: true });
  const valveTether = makeMesh('valve_tether', tetherGeo, matValve);
  valveGroup.add(valveTether);
  tetherGeo.dispose();

  if (hasSandBase) {
    const sandPairs = [
      [0, 0],
      [L.rSandOuter, 0],
      [L.rSandOuter * 0.96, L.sandRimH * 0.42],
      [L.rSandOuter * 0.78, L.sandRimH],
      [L.rSandInner * 1.12, L.sandRimH * 0.78],
      [L.rSandInner * 0.72, L.sandFloorH * 1.2],
      [0, L.sandFloorH]
    ];
    const sandGeo = makeLatheProfile(sandPairs, 28);
    const sandNest = markNamedPart(makeMesh('sand_nest_ring', sandGeo, matSand));
    animGroup.add(sandNest);
    sandGeo.dispose();

    const starPts = [];
    const rStarOut = 0.088 * S;
    const rStarIn = 0.036 * S;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rr = i % 2 === 0 ? rStarOut : rStarIn;
      starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      starPts, 0.016 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.009 * S, bevelSegments: 2 }
    ));
    const starfish = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
    starfish.position.set(L.rSandOuter * 0.62, L.sandRimH * 0.72, L.rSandOuter * 0.46);
    starfish.rotation.set(0.24, 0.42, -0.22);
    animGroup.add(starfish);
    starGeo.dispose();

    const shellGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.2, scaleX: 1.18, scaleY: 0.52, scaleZ: 1.0, seed: 19
    });
    const shell1 = makeMesh('beach_shell_1', shellGeo, matShell);
    shell1.position.set(-L.rSandOuter * 0.64, L.sandRimH * 0.76, L.rSandOuter * 0.36);
    shell1.rotation.set(0.18, -0.65, 0.15);
    animGroup.add(shell1);

    const shell2 = makeMesh('beach_shell_2', shellGeo, matShell);
    shell2.position.set(-L.rSandOuter * 0.46, L.sandRimH * 0.80, -L.rSandOuter * 0.56);
    shell2.rotation.set(-0.20, 1.15, 0.12);
    shell2.scale.setScalar(0.84);
    animGroup.add(shell2);
    shellGeo.dispose();

    addAutoCollider(sandNest, {
      name: 'col_sand_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'terrain'
    });
  }

  addSocket('top_stack', ballTiltOffset, [0, L.rBall * 1.03, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('vfx_anchor', ballPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });
  addCollider({
    name: 'col_beach_ball',
    type: 'sphere',
    parentNode: ballPivot,
    center: [0, 0, 0],
    radius: L.rBall,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}