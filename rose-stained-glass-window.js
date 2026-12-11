// Asset: rose_stained_glass_window | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Monumental Gothic circular rose stained glass window with stepped splayed stone surround,
// 3D radial tracery spokes, trefoil oculus wheel, 512px leaded rose mosaic decals, and forged iron saddle bars.

export const meta = {
  id: 'rose_stained_glass_window',
  name: 'Rose Stained Glass Window',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'architectural_window', 'backlit_stained_glass', 'customizable_colorway'],
  sceneTags: ['gothic', 'cathedral', 'window', 'stained_glass', 'rose_window', 'medieval', 'dungeon', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Lower stone sill shelf for candles, chalices, or small cathedral props',
    center_light_fx: 'Front center of the rose medallion for god-ray or dust-mote VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_crimson',
      options: ['cathedral_crimson', 'celestial_sapphire', 'emerald_abbey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    windowDiameter: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.6,
      step: 0.1
    },
    petalCount: {
      type: 'select',
      group: 'structure',
      default: '12',
      options: ['8', '12', '16']
    },
    hasOuterTraceryCrown: {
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
      label: 'Cathedral Crimson Rose',
      values: { colorway: 'cathedral_crimson', accentColor: '', windowDiameter: 2.0, petalCount: '12', hasOuterTraceryCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Abbey Oculus',
      values: { colorway: 'emerald_abbey', accentColor: '', windowDiameter: 1.4, petalCount: '8', hasOuterTraceryCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sapphire Cathedral Rose',
      values: { colorway: 'celestial_sapphire', accentColor: '', windowDiameter: 2.6, petalCount: '16', hasOuterTraceryCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Midnight Vespers',
      values: { colorway: 'cathedral_crimson', accentColor: '#FF9E2C', windowDiameter: 2.1, petalCount: '12', hasOuterTraceryCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush 16-Petal Choir Wheel',
      values: { colorway: 'celestial_sapphire', accentColor: '#00E5FF', windowDiameter: 1.8, petalCount: '16', hasOuterTraceryCrown: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_cathedral_candelabra',
    'carved_stone_gargoyle_corbel',
    'vaulted_chapel_altar',
    'wrought_iron_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_crimson', 'celestial_sapphire', 'emerald_abbey'], 'cathedral_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const windowDiameter = clamp(options.windowDiameter, 1.4, 2.6, 2.0);
  const petalCountStr = pick(String(options.petalCount ?? '12'), ['8', '12', '16'], '12');
  const petalCount = parseInt(petalCountStr, 10);
  const hasOuterTraceryCrown = options.hasOuterTraceryCrown !== undefined ? Boolean(options.hasOuterTraceryCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, windowDiameter, petalCount: petalCountStr, hasOuterTraceryCrown, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cathedral_crimson: {
      stone: '#848890',
      trim: '#626770',
      iron: '#2E333B',
      brass: '#D4A24C',
      glassBase: '#2A1838',
      petalA: '#C93B4B',
      petalB: '#2F6FD6',
      petalC: '#E8A838',
      jewel: '#FF9E2C'
    },
    celestial_sapphire: {
      stone: '#7B8492',
      trim: '#555E6B',
      iron: '#2B313B',
      brass: '#D8B25C',
      glassBase: '#162544',
      petalA: '#2F6FD6',
      petalB: '#6E4BC4',
      petalC: '#4AC7E8',
      jewel: '#00E5FF'
    },
    emerald_abbey: {
      stone: '#938C7E',
      trim: '#6E685C',
      iron: '#32363A',
      brass: '#C99742',
      glassBase: '#183329',
      petalA: '#3B8C5A',
      petalB: '#D99B38',
      petalC: '#2D7B8E',
      jewel: '#66E89A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_crimson;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const rOuter = (windowDiameter * 0.5) * S;
  const rMid = rOuter * 0.87;
  const rGlass = rOuter * 0.78;
  const rMidRingOuter = rGlass * 0.56;
  const rMidRingInner = rGlass * 0.49;
  const rHubOuter = rGlass * 0.24;
  const rHubInner = rGlass * 0.16;
  const rPetalOculus = rGlass * (petalCount === 16 ? 0.105 : petalCount === 12 ? 0.128 : 0.165);
  const rOculusOrbit = (rMidRingOuter + rGlass) * 0.5;
  const rJewel = Math.max(0.022 * S, rPetalOculus * 0.34);

  const frameD = 0.22 * S;
  const revealD = 0.155 * S;
  const traceryD = 0.098 * S;
  const glassD = 0.028 * S;
  const rearCollarD = 0.055 * S;
  const frameCenterZ = frameD * 0.5 + 0.012 * S;
  const sillW = rOuter * 1.65;
  const sillH = 0.11 * S;
  const sillD = frameD + 0.09 * S;
  const sillY = -rOuter - sillH * 0.32;

  const L = strictLayout({
    S, petalCount, hasOuterTraceryCrown,
    rOuter, rMid, rGlass, rMidRingOuter, rMidRingInner,
    rHubOuter, rHubInner, rPetalOculus, rOculusOrbit, rJewel,
    frameD, revealD, traceryD, glassD, rearCollarD, frameCenterZ,
    sillW, sillH, sillD, sillY
  });

  const makeCirclePts = (radius, segs, clockwise = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_rose_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rose_stone_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_rose_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlassBase = makeMat('mat_rose_glass_base', 'glass_clear', {
    color: pal.glassBase,
    roughness: 0.10,
    metalness: 0.16,
    emissive: pal.petalA,
    emissiveIntensity: nightMode ? 0.35 : 0.05,
    dayEmissive: pal.petalA,
    dayEmissiveIntensity: 0.05,
    nightEmissive: pal.petalA,
    nightEmissiveIntensity: 0.35
  });
  const matJewel = makeMat('mat_rose_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStainedDecal = makeCanvasDecal('mat_rose_stained_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;

    const bgGrad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
    bgGrad.addColorStop(0.0, jewelHex);
    bgGrad.addColorStop(0.28, pal.petalA);
    bgGrad.addColorStop(0.62, pal.petalB);
    bgGrad.addColorStop(1.0, pal.glassBase);
    ctx2d.fillStyle = bgGrad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    const step = (Math.PI * 2) / L.petalCount;
    for (let i = 0; i < L.petalCount; i++) {
      const a0 = i * step;
      const a1 = a0 + step;
      const aMid = (a0 + a1) * 0.5;

      ctx2d.fillStyle = i % 2 === 0 ? pal.petalA : pal.petalB;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.24, cy + Math.sin(a0) * rMax * 0.24);
      ctx2d.arc(cx, cy, rMax * 0.52, a0, a1);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.24, cy + Math.sin(a1) * rMax * 0.24);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = i % 3 === 0 ? pal.petalC : (i % 2 === 0 ? pal.petalB : pal.petalA);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.56, cy + Math.sin(a0) * rMax * 0.56);
      ctx2d.arc(cx, cy, rMax * 0.94, a0, a1);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.56, cy + Math.sin(a1) * rMax * 0.56);
      ctx2d.closePath();
      ctx2d.fill();

      const ox = cx + Math.cos(aMid) * rMax * 0.76;
      const oy = cy + Math.sin(aMid) * rMax * 0.76;
      const oR = rMax * (L.petalCount === 16 ? 0.10 : L.petalCount === 12 ? 0.125 : 0.16);
      ctx2d.fillStyle = i % 2 === 0 ? pal.petalC : jewelHex;
      ctx2d.beginPath();
      ctx2d.arc(ox, oy, oR, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1B1F26';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();

      ctx2d.strokeStyle = '#1B1F26';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.16, cy + Math.sin(a0) * rMax * 0.16);
      ctx2d.lineTo(cx + Math.cos(a0) * rMax * 0.98, cy + Math.sin(a0) * rMax * 0.98);
      ctx2d.stroke();
    }

    for (const ringFrac of [0.22, 0.38, 0.54, 0.94]) {
      ctx2d.strokeStyle = '#1B1F26';
      ctx2d.lineWidth = ringFrac === 0.54 ? 8 : 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * ringFrac, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = jewelHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.17, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2;
      const rad = k % 2 === 0 ? rMax * 0.13 : rMax * 0.055;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.petalC,
    emissiveIntensity: nightMode ? 0.68 : 0.08,
    dayEmissive: pal.petalC,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.petalC,
    nightEmissiveIntensity: 0.68
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_crimson;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
    if (matByName.mat_rose_stone_trim) matByName.mat_rose_stone_trim.color.set(p.trim);
    if (matByName.mat_rose_iron) matByName.mat_rose_iron.color.set(p.iron);
    if (matByName.mat_rose_brass) matByName.mat_rose_brass.color.set(p.brass);
    if (matByName.mat_rose_glass_base) {
      matByName.mat_rose_glass_base.color.set(p.glassBase);
      setDayEmissive(matByName.mat_rose_glass_base, p.petalA, 0.05);
      setNightEmissive(matByName.mat_rose_glass_base, p.petalA, 0.35);
    }
    if (matByName.mat_rose_jewel) {
      matByName.mat_rose_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_rose_jewel, jHex, 0.22);
      setNightEmissive(matByName.mat_rose_jewel, jHex, 1.45);
    }
    if (matByName.mat_rose_stained_decal) {
      setDayEmissive(matByName.mat_rose_stained_decal, p.petalC, 0.08);
      setNightEmissive(matByName.mat_rose_stained_decal, p.petalC, 0.68);
    }
  });

  const outerFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rOuter, 32, false),
    L.frameD,
    0.018 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rMid, 32, true)] }
  ));
  const outerFrame = markNamedPart(makeMesh('window_outer_frame', outerFrameGeo, matStone));
  outerFrame.position.set(0, 0, L.frameCenterZ);
  animGroup.add(outerFrame);
  outerFrameGeo.dispose();

  const innerRevealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rMid + 0.014 * S, 32, false),
    L.revealD,
    0.014 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rGlass, 32, true)] }
  ));
  const innerReveal = markNamedPart(makeMesh('window_inner_reveal', innerRevealGeo, matTrim));
  innerReveal.position.set(0, 0, L.frameCenterZ);
  animGroup.add(innerReveal);
  innerRevealGeo.dispose();

  const rearCollarGeo = makeBeveledExtrude(
    makeCirclePts(L.rOuter + 0.032 * S, 28, false),
    L.rearCollarD,
    0.010 * S,
    { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rMid - 0.012 * S, 28, true)] }
  );
  const rearCollar = markNamedPart(makeMesh('window_rear_flange', rearCollarGeo, matTrim));
  rearCollar.position.set(0, 0, L.rearCollarD * 0.5 + 0.010 * S);
  animGroup.add(rearCollar);
  rearCollarGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rMidRingOuter, 28, false),
    L.traceryD,
    0.010 * S,
    { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rMidRingInner, 28, true)] }
  ));
  const midRing = markNamedPart(makeMesh('rose_mid_tracery_ring', midRingGeo, matTrim));
  midRing.position.set(0, 0, L.frameCenterZ);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const hubRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rHubOuter, 24, false),
    L.traceryD + 0.016 * S,
    0.010 * S,
    { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rHubInner, 24, true)] }
  ));
  const hubRing = markNamedPart(makeMesh('rose_center_hub', hubRingGeo, matStone));
  hubRing.position.set(0, 0, L.frameCenterZ);
  animGroup.add(hubRing);
  hubRingGeo.dispose();

  const brassBezelGeo = new THREE.TorusGeometry(L.rHubInner + 0.008 * S, 0.015 * S, 8, 24);
  for (const [bTag, bz] of [['front', L.frameCenterZ + L.traceryD * 0.5 + 0.012 * S], ['back', L.frameCenterZ - L.traceryD * 0.5 - 0.012 * S]]) {
    const bezel = makeMesh(`rose_center_bezel_${bTag}`, brassBezelGeo, matBrass);
    bezel.position.set(0, 0, bz);
    animGroup.add(bezel);
  }
  brassBezelGeo.dispose();

  const centerBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHubInner * 0.62, 1)));
  centerBossGeo.scale(1.0, 1.0, 0.48);
  const centerBoss = markNamedPart(makeMesh('rose_center_jewel', centerBossGeo, matJewel, false));
  centerBoss.position.set(0, 0, L.frameCenterZ + L.glassD * 0.5 + 0.018 * S);
  animGroup.add(centerBoss);
  centerBossGeo.dispose();

  const glassDiscGeo = new THREE.CylinderGeometry(L.rGlass + 0.018 * S, L.rGlass + 0.018 * S, L.glassD, 32);
  glassDiscGeo.rotateX(Math.PI * 0.5);
  const glassDisc = markNamedPart(makeMesh('rose_stained_glass_pane', glassDiscGeo, matGlassBase, false));
  glassDisc.position.set(0, 0, L.frameCenterZ);
  animGroup.add(glassDisc);
  glassDiscGeo.dispose();

  const decalDiam = L.rGlass * 2.0 * 0.97;
  mountSurfaceDecal('rose_stained_glass_front', glassDisc, matStainedDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('rose_stained_glass_back', glassDisc, matStainedDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spokeLen = L.rGlass - L.rHubOuter + 0.028 * S;
  const spokeMidR = (L.rGlass + L.rHubOuter) * 0.5;
  const spokeThick = L.petalCount === 16 ? 0.032 * S : 0.042 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeThick, spokeLen, L.traceryD - 0.012 * S, 0.009 * S, 1, 2.5));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeThick * 1.48, 0.038 * S, L.traceryD + 0.008 * S, 0.008 * S, 1, 2.5));
  const oculusGeo = new THREE.TorusGeometry(L.rPetalOculus, 0.020 * S, 6, 14);
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel, 0)));
  jewelGeo.scale(1.0, 1.0, 0.55);
  const brassStudGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const stepAng = (Math.PI * 2) / L.petalCount;
  for (let i = 0; i < L.petalCount; i++) {
    const a = i * stepAng;
    const aMid = a + stepAng * 0.5;
    const idx = i + 1;

    const spoke = makeMesh(`rose_spoke_${idx}`, spokeGeo, matTrim);
    spoke.position.set(Math.cos(a) * spokeMidR, Math.sin(a) * spokeMidR, L.frameCenterZ);
    spoke.rotation.z = a - Math.PI * 0.5;
    animGroup.add(spoke);

    const cap = makeMesh(`rose_spoke_capital_${idx}`, collarGeo, matStone);
    cap.position.set(Math.cos(a) * L.rMidRingOuter, Math.sin(a) * L.rMidRingOuter, L.frameCenterZ);
    cap.rotation.z = a - Math.PI * 0.5;
    animGroup.add(cap);

    const oculus = makeMesh(`rose_petal_oculus_${idx}`, oculusGeo, matStone);
    oculus.position.set(Math.cos(aMid) * L.rOculusOrbit, Math.sin(aMid) * L.rOculusOrbit, L.frameCenterZ + 0.012 * S);
    animGroup.add(oculus);

    if (i % 2 === 0) {
      const jewel = makeMesh(`rose_outer_jewel_${idx}`, jewelGeo, matJewel, false);
      jewel.position.set(Math.cos(aMid) * L.rOculusOrbit, Math.sin(aMid) * L.rOculusOrbit, L.frameCenterZ + L.glassD * 0.5 + 0.014 * S);
      animGroup.add(jewel);
    }

    const stud = makeMesh(`rose_frame_stud_${idx}`, brassStudGeo, matBrass);
    stud.position.set(
      Math.cos(a) * ((L.rOuter + L.rMid) * 0.5),
      Math.sin(a) * ((L.rOuter + L.rMid) * 0.5),
      L.frameCenterZ + L.frameD * 0.5 + 0.012 * S
    );
    animGroup.add(stud);
  }
  spokeGeo.dispose();
  collarGeo.dispose();
  oculusGeo.dispose();
  jewelGeo.dispose();
  brassStudGeo.dispose();

  const rearBarZ = L.frameCenterZ - L.glassD * 0.5 - 0.022 * S;
  const barSpan = L.rGlass + 0.04 * S;
  const barH = markNamedPart(makeStrutBetween('rear_saddle_bar_h', [-barSpan, 0, rearBarZ], [barSpan, 0, rearBarZ], 0.014 * S, matIron, { radialSeg: 8, parent: animGroup }));
  const barV = markNamedPart(makeStrutBetween('rear_saddle_bar_v', [0, -barSpan, rearBarZ - 0.018 * S], [0, barSpan, rearBarZ - 0.018 * S], 0.014 * S, matIron, { radialSeg: 8, parent: animGroup }));
  void barH; void barV;

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.045 * S, 0.008 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const la = (li * Math.PI * 0.5) + Math.PI * 0.25;
    const lug = makeMesh(`rear_anchor_lug_${li + 1}`, lugGeo, matIron);
    lug.position.set(Math.cos(la) * (L.rOuter + 0.020 * S), Math.sin(la) * (L.rOuter + 0.020 * S), L.rearCollarD * 0.5 + 0.014 * S);
    lug.rotation.z = la;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  if (L.hasOuterTraceryCrown) {
    const archPts = [];
    const archSegs = 20;
    const rArch = L.rOuter + 0.048 * S;
    for (let i = 0; i <= archSegs; i++) {
      const t = i / archSegs;
      const ang = -0.14 + t * (Math.PI + 0.28);
      const peakLift = Math.pow(Math.max(0, Math.sin(ang)), 4.0) * (0.14 * S);
      archPts.push([Math.cos(ang) * rArch, Math.sin(ang) * rArch + peakLift, L.frameCenterZ + 0.024 * S]);
    }
    const hoodGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.056 * S, 24, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }));
    const hoodArch = markNamedPart(makeMesh('gothic_hood_molding', hoodGeo, matStone));
    animGroup.add(hoodArch);
    hoodGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0.14 * S], [0.085 * S, 0.14 * S], [0.058 * S, -0.095 * S], [0, -0.13 * S], [-0.058 * S, -0.095 * S]],
      L.frameD + 0.055 * S,
      0.012 * S,
      { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('gothic_apex_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.rOuter + 0.16 * S, L.frameCenterZ + 0.012 * S);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const crocketGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.85, seed: 11 }));
    for (const [ci, cDeg] of [[1, 22], [2, 48], [3, 72], [4, 108], [5, 132], [6, 158]]) {
      const ca = (cDeg * Math.PI) / 180;
      const peakLift = Math.pow(Math.max(0, Math.sin(ca)), 4.0) * (0.14 * S);
      const crocket = makeMesh(`gothic_crocket_${ci}`, crocketGeo, matTrim);
      crocket.position.set(
        Math.cos(ca) * (rArch + 0.042 * S),
        Math.sin(ca) * (rArch + 0.042 * S) + peakLift,
        L.frameCenterZ + 0.024 * S
      );
      crocket.rotation.z = ca - Math.PI * 0.5 + (rand() - 0.5) * 0.06;
      animGroup.add(crocket);
    }
    crocketGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.018 * S, 2, 2.5));
    const sillMesh = markNamedPart(makeMesh('gothic_window_sill', sillGeo, matStone));
    sillMesh.position.set(0, L.sillY, L.frameCenterZ + 0.028 * S);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const sillLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.06 * S, 0.036 * S, L.sillD + 0.04 * S, 0.010 * S, 1, 2.5));
    const sillLip = makeMesh('gothic_sill_drip_lip', sillLipGeo, matTrim);
    sillLip.position.set(0, L.sillY + L.sillH * 0.5 + 0.008 * S, L.frameCenterZ + 0.036 * S);
    animGroup.add(sillLip);
    sillLipGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0.08 * S], [0.10 * S, 0.08 * S], [0.07 * S, -0.02 * S], [0.01 * S, -0.11 * S], [-0.08 * S, -0.14 * S]],
      0.11 * S,
      0.010 * S,
      { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const corbel = markNamedPart(makeMesh(`gothic_sill_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matTrim));
      corbel.position.set(sgn * (L.sillW * 0.34), L.sillY - L.sillH * 0.5 - 0.062 * S, L.frameCenterZ + 0.012 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();
  }

  const sillSocketY = L.hasOuterTraceryCrown ? (L.sillY + L.sillH * 0.5 + 0.026 * S) : (-L.rOuter);
  const sillSocketZ = L.hasOuterTraceryCrown ? (L.frameCenterZ + 0.055 * S) : (L.frameCenterZ + 0.02 * S);
  addSocket('window_sill', animGroup, [0, sillSocketY, sillSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('center_light_fx', animGroup, [0, 0, L.frameCenterZ + L.frameD * 0.5 + 0.03 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rose_window_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}