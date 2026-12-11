// Asset: bamboo_knitting_needles | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted bamboo knitting needle pair with turned culm nodes, brass ferrules, wound wool yarn ball, knitted swatch & craft pouch.
export const meta = {
  id: 'bamboo_knitting_needles',
  name: 'Bamboo Knitting Needles',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'pickup_resource', 'customizable_colorway'],
  sceneTags: ['crafting', 'knitting', 'bamboo', 'yarn', 'cozy', 'textile', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the yarn bundle for small craft accents or pin cushions',
    interior_socket: 'Front-right tray deck slot for spools, scissors, or buttons',
    slot_1: 'Front-left tray deck slot for stitch markers or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_karasu', 'blossom_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    needleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasKnittedSwatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCraftCase: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Bamboo Set',
      values: { colorway: 'natural_bamboo', accentColor: '', needleLength: 0.86, hasKnittedSwatch: true, hasCraftCase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Yarn & Needles',
      values: { colorway: 'smoked_karasu', accentColor: '', needleLength: 0.68, hasKnittedSwatch: false, hasCraftCase: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Weaver Bundle',
      values: { colorway: 'blossom_lacquer', accentColor: '', needleLength: 1.08, hasKnittedSwatch: true, hasCraftCase: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Fireside Craft Glow',
      values: { colorway: 'smoked_karasu', accentColor: '#FF9E2C', needleLength: 0.90, hasKnittedSwatch: true, hasCraftCase: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rolled Pouch Studio Kit',
      values: { colorway: 'natural_bamboo', accentColor: '#3B8C5A', needleLength: 0.96, hasKnittedSwatch: false, hasCraftCase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_bowl',
    'tailor_craft_scissors',
    'woven_sewing_basket',
    'wooden_thread_spools'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_karasu', 'blossom_lacquer'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const needleLength = clamp(options.needleLength, 0.68, 1.08, 0.86);
  const hasKnittedSwatch = options.hasKnittedSwatch !== undefined ? Boolean(options.hasKnittedSwatch) : true;
  const hasCraftCase = options.hasCraftCase !== undefined ? Boolean(options.hasCraftCase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, needleLength, hasKnittedSwatch, hasCraftCase, nightMode, scale: scaleVal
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
    natural_bamboo:  { bamboo: '#D8B474', tray: '#8E5E35', yarn: '#C94B57', pouch: '#E8DCC6', strap: '#634025', brass: '#D4A24C', lacquer: '#B83A4B', charm: '#FF9E2C' },
    smoked_karasu:   { bamboo: '#A97E4A', tray: '#593C24', yarn: '#3B7A6C', pouch: '#CFC4B0', strap: '#3E2A1B', brass: '#C99A48', lacquer: '#2E5D52', charm: '#00E5FF' },
    blossom_lacquer: { bamboo: '#E3C38A', tray: '#7E4E34', yarn: '#D97B8D', pouch: '#F2E7D8', strap: '#6E4532', brass: '#E2B456', lacquer: '#C74B66', charm: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const yarnHex = resolveHex(accentColor, pal.yarn);
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rTray = 0.34 * S;
  const trayH = 0.044 * S;
  const trayFloorY = 0.022 * S;
  const rYarn = 0.142 * S;
  const yarnX = 0.015 * S;
  const yarnZ = -0.015 * S;
  const yarnY = trayFloorY + rYarn * 0.86 - 0.014 * S;
  const needleLen = needleLength * S;
  const rShaft = 0.020 * S;
  const needleAY = yarnY + 0.018 * S;
  const needleBY = yarnY + 0.048 * S;
  const tiltA = Math.min(0.24, Math.max(0.08, (needleAY - 0.046 * S) / (needleLen * 0.5)));
  const tiltB = Math.min(0.26, Math.max(0.10, (needleBY - 0.048 * S) / (needleLen * 0.5)));
  const yawA = 0.36;
  const yawB = -0.46;
  const rPouch = 0.056 * S;
  const pouchLen = 0.30 * S;
  const pouchY = trayFloorY + rPouch - 0.008 * S;
  const pouchZ = -0.175 * S;
  const rButton = 0.028 * S;

  const L = strictLayout({
    S, rTray, trayH, trayFloorY, rYarn, yarnX, yarnY, yarnZ,
    needleLen, rShaft, needleAY, needleBY, tiltA, tiltB, yawA, yawB,
    rPouch, pouchLen, pouchY, pouchZ, rButton,
    hasKnittedSwatch, hasCraftCase
  });

  const matBamboo = makeMat('mat_bamboo_shaft', 'wood_natural', {
    color: pal.bamboo, roughness: 0.54, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTray = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.tray, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matYarn = makeMat('mat_yarn_wool', 'cloth_accent', {
    color: yarnHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPouch = makeMat('mat_pouch_canvas', 'primary_surface', {
    color: pal.pouch, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matStrap = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLacquer = makeMat('mat_lacquer_cap', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.06
  });
  const matCharm = makeMat('mat_charm_glow', 'emissive_core', {
    color: charmHex, roughness: 0.12, metalness: 0.14,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.12,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const yHex = rHex(applied.accentColor, p.yarn);
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bamboo_shaft) matByName.mat_bamboo_shaft.color.set(p.bamboo);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.tray);
    if (matByName.mat_yarn_wool) matByName.mat_yarn_wool.color.set(yHex);
    if (matByName.mat_pouch_canvas) matByName.mat_pouch_canvas.color.set(p.pouch);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.strap);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lacquer_cap) matByName.mat_lacquer_cap.color.set(p.lacquer);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(cHex);
      setDayEmissive(matByName.mat_charm_glow, cHex, 0.12);
      setNightEmissive(matByName.mat_charm_glow, cHex, 1.25);
    }
  });

  // 1. Turned wooden craft tray & woven inlay mat
  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray * 0.86, 0],
    [L.rTray * 0.96, L.trayH * 0.28],
    [L.rTray, L.trayH * 0.72],
    [L.rTray * 0.97, L.trayH],
    [L.rTray * 0.90, L.trayH],
    [L.rTray * 0.86, L.trayFloorY],
    [0, L.trayFloorY]
  ], 28);
  const trayMesh = markNamedPart(makeMesh('craft_tray_base', trayGeo, matTray));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, L.trayFloorY - 0.004 * S],
    [L.rTray * 0.81, L.trayFloorY - 0.004 * S],
    [L.rTray * 0.82, L.trayFloorY + 0.005 * S],
    [L.rTray * 0.79, L.trayFloorY + 0.007 * S],
    [0, L.trayFloorY + 0.007 * S]
  ], 24);
  const inlayMesh = markNamedPart(makeMesh('craft_tray_inlay', inlayGeo, matPouch));
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const stud = makeMesh(`tray_brass_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rTray - 0.006 * S), L.trayH * 0.68, Math.sin(ang) * (L.rTray - 0.006 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Plump sculpted wool yarn ball + 4 layered wound yarn wraps + trailing yarn tail
  const yarnCoreGeo = makeSmoothBlob(L.rYarn, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 3.4, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.04, seed: 19
  });
  const yarnBall = markNamedPart(makeMesh('yarn_ball_core', yarnCoreGeo, matYarn));
  yarnBall.position.set(L.yarnX, L.yarnY, L.yarnZ);
  animGroup.add(yarnBall);
  yarnCoreGeo.dispose();

  const wrapConfigs = [
    { rx: 0.28, ry: 0.15, rz: 0.34, rScale: 0.99 },
    { rx: -0.42, ry: 0.85, rz: -0.22, rScale: 1.01 },
    { rx: 0.76, ry: -0.52, rz: 0.18, rScale: 0.98 },
    { rx: -0.68, ry: 1.38, rz: 0.45, rScale: 1.02 }
  ];
  for (let wi = 0; wi < wrapConfigs.length; wi++) {
    const cfg = wrapConfigs[wi];
    const pts = [];
    const segs = 20;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const vx = Math.cos(a) * L.rYarn * 1.05 * cfg.rScale;
      const vy = Math.sin(a) * L.rYarn * 0.84 * cfg.rScale;
      const vz = Math.sin(a * 2.0 + wi) * L.rYarn * 0.12;
      pts.push([vx, vy, vz]);
    }
    const wrapGeo = makeTaperedTube(pts, 0.017 * S, 24, 8, { closed: true, profile: 'ribbon', aspect: 0.58 });
    const wrapMesh = makeMesh(`yarn_wrap_${wi + 1}`, wrapGeo, matYarn);
    wrapMesh.position.set(L.yarnX, L.yarnY, L.yarnZ);
    wrapMesh.rotation.set(cfg.rx, cfg.ry, cfg.rz);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  const tailGeo = makeTaperedTube([
    [L.yarnX + 0.06 * S, L.yarnY - 0.04 * S, L.yarnZ + 0.07 * S],
    [L.yarnX + 0.13 * S, L.trayFloorY + 0.022 * S, L.yarnZ + 0.14 * S],
    [L.yarnX + 0.19 * S, L.trayFloorY + 0.016 * S, L.yarnZ + 0.11 * S],
    [L.yarnX + 0.21 * S, L.trayFloorY + 0.015 * S, L.yarnZ + 0.03 * S],
    [L.yarnX + 0.16 * S, L.trayFloorY + 0.014 * S, L.yarnZ - 0.03 * S]
  ], [0.011 * S, 0.010 * S, 0.009 * S, 0.0085 * S, 0.007 * S], 18, 7, { capEnds: true });
  const yarnTail = markNamedPart(makeMesh('yarn_tail', tailGeo, matYarn));
  animGroup.add(yarnTail);
  tailGeo.dispose();

  // 3. Pair of hero turned-bamboo knitting needles (bamboo nodes, tapered tip, brass ferrule, stopper bead)
  const halfLen = L.needleLen * 0.5;
  const shaftGeo = makeLatheProfile([
    [0, -halfLen + 0.038 * S],
    [L.rShaft * 0.94, -halfLen + 0.038 * S],
    [L.rShaft, -halfLen + 0.075 * S],
    [L.rShaft, -halfLen * 0.36],
    [L.rShaft * 1.10, -halfLen * 0.33],
    [L.rShaft * 0.96, -halfLen * 0.30],
    [L.rShaft, -halfLen * 0.27],
    [L.rShaft, halfLen * 0.16],
    [L.rShaft * 1.09, halfLen * 0.19],
    [L.rShaft * 0.96, halfLen * 0.22],
    [L.rShaft, halfLen * 0.25],
    [L.rShaft * 0.98, halfLen * 0.70],
    [L.rShaft * 0.72, halfLen * 0.84],
    [L.rShaft * 0.36, halfLen * 0.95],
    [L.rShaft * 0.14, halfLen * 0.99],
    [0, halfLen]
  ], 16);

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfLen + 0.028 * S],
    [L.rShaft * 1.18, -halfLen + 0.028 * S],
    [L.rShaft * 1.24, -halfLen + 0.044 * S],
    [L.rShaft * 1.18, -halfLen + 0.064 * S],
    [0, -halfLen + 0.064 * S]
  ], 14));

  const knobGeo = makeLatheProfile([
    [0, -halfLen - 0.020 * S],
    [L.rShaft * 1.12, -halfLen - 0.016 * S],
    [L.rShaft * 1.72, -halfLen - 0.002 * S],
    [L.rShaft * 1.78, -halfLen + 0.012 * S],
    [L.rShaft * 1.38, -halfLen + 0.030 * S],
    [0, -halfLen + 0.032 * S]
  ], 16);

  const capBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

  const buildNeedleAssembly = (tag, pos, yaw, rz) => {
    const grp = makeGroup(`needle_${tag}_grp`);
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.order = 'YXZ';
    grp.rotation.set(0, yaw, rz);

    const shaft = markNamedPart(makeMesh(`needle_${tag}_shaft`, shaftGeo, matBamboo));
    grp.add(shaft);

    const ferrule = makeMesh(`needle_${tag}_ferrule`, ferruleGeo, matBrass);
    grp.add(ferrule);

    const knob = markNamedPart(makeMesh(`needle_${tag}_knob`, knobGeo, matLacquer));
    grp.add(knob);

    const bead = makeMesh(`needle_${tag}_glow_bead`, capBeadGeo, matCharm, false);
    bead.position.set(0, -halfLen - 0.018 * S, 0);
    grp.add(bead);

    animGroup.add(grp);
    return grp;
  };

  buildNeedleAssembly('a', [L.yarnX - 0.012 * S, L.needleAY, L.yarnZ + 0.010 * S], L.yawA, -(Math.PI * 0.5 - L.tiltA));
  const needleBGrp = buildNeedleAssembly('b', [L.yarnX + 0.014 * S, L.needleBY, L.yarnZ - 0.012 * S], L.yawB, +(Math.PI * 0.5 - L.tiltB));

  shaftGeo.dispose();
  ferruleGeo.dispose();
  knobGeo.dispose();
  capBeadGeo.dispose();

  // 4. Optional in-progress knitted swatch + cast-on stitch loops + glowing stitch markers
  if (L.hasKnittedSwatch) {
    const stitchGeo = new THREE.TorusGeometry(L.rShaft * 1.28, 0.0085 * S, 7, 14);
    const stitchCount = 6;
    const stitchStart = 0.085 * S;
    const stitchStep = 0.022 * S;
    for (let si = 0; si < stitchCount; si++) {
      const loop = makeMesh(`swatch_stitch_${si + 1}`, stitchGeo, matYarn);
      loop.rotation.x = Math.PI * 0.5;
      loop.position.set(0, stitchStart + si * stitchStep, 0);
      needleBGrp.add(loop);
    }
    stitchGeo.dispose();

    const midLocY = stitchStart + ((stitchCount - 1) * 0.5) * stitchStep;
    const x1 = -midLocY * Math.cos(L.tiltB);
    const y1 = midLocY * Math.sin(L.tiltB);
    const anchorX = (L.yarnX + 0.014 * S) + x1 * Math.cos(L.yawB);
    const anchorY = L.needleBY + y1;
    const anchorZ = (L.yarnZ - 0.012 * S) - x1 * Math.sin(L.yawB);
    const swatchH = Math.max(0.11 * S, anchorY - (L.trayFloorY + 0.012 * S));
    const swatchW = 0.145 * S;

    const swatchGeo = makeSubdividedSheet(swatchW, swatchH, 0.014 * S, {
      segX: 10, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.08,
      curveZ: 0.022 * S, slopeZ: 0.028 * S, pleatAmp: 0.006 * S, pleatCount: 5, centered: false
    });
    const swatchMesh = markNamedPart(makeMesh('knitted_swatch', swatchGeo, matYarn));
    swatchMesh.position.set(anchorX, anchorY - 0.008 * S, anchorZ);
    swatchMesh.rotation.set(0, L.yawB, 0);
    animGroup.add(swatchMesh);
    swatchGeo.dispose();

    const markerRingGeo = new THREE.TorusGeometry(L.rShaft * 1.48, 0.0045 * S, 6, 14);
    const markerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (const [mi, mLocY] of [[1, stitchStart - 0.018 * S], [2, stitchStart + stitchCount * stitchStep]]) {
      const mRing = makeMesh(`stitch_marker_ring_${mi}`, markerRingGeo, matBrass);
      mRing.rotation.x = Math.PI * 0.5;
      mRing.position.set(0, mLocY, 0);
      needleBGrp.add(mRing);

      const mGem = makeMesh(`stitch_marker_gem_${mi}`, markerGemGeo, matCharm, false);
      mGem.position.set(0, mLocY, L.rShaft * 1.65);
      needleBGrp.add(mGem);
    }
    markerRingGeo.dispose();
    markerGemGeo.dispose();
  }

  // 5. Optional rolled canvas craft pouch + leather straps + spare double-pointed bamboo needles
  if (L.hasCraftCase) {
    const pouchGrp = makeGroup('craft_pouch_grp');
    pouchGrp.position.set(-0.02 * S, L.pouchY, L.pouchZ);
    pouchGrp.rotation.y = 0.16;

    const rollGeo = makeLatheProfile([
      [0, -L.pouchLen * 0.5],
      [L.rPouch * 0.92, -L.pouchLen * 0.5],
      [L.rPouch, -L.pouchLen * 0.44],
      [L.rPouch * 1.03, 0],
      [L.rPouch, L.pouchLen * 0.44],
      [L.rPouch * 0.92, L.pouchLen * 0.5],
      [0, L.pouchLen * 0.5]
    ], 18);
    const rollMesh = markNamedPart(makeMesh('needle_pouch_roll', rollGeo, matPouch));
    rollMesh.rotation.z = -Math.PI * 0.5;
    pouchGrp.add(rollMesh);
    rollGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(L.rPouch * 1.01, 0.008 * S, 7, 18);
    for (const [si, sx] of [[1, -L.pouchLen * 0.24], [2, L.pouchLen * 0.24]]) {
      const strap = makeMesh(`pouch_strap_${si}`, strapRingGeo, matStrap);
      strap.rotation.y = Math.PI * 0.5;
      strap.position.set(sx, 0, 0);
      pouchGrp.add(strap);
    }
    strapRingGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const buckle = makeMesh('pouch_buckle', buckleGeo, matBrass);
    buckle.position.set(L.pouchLen * 0.24, 0.006 * S, L.rPouch + 0.004 * S);
    pouchGrp.add(buckle);
    buckleGeo.dispose();

    const spareGeo = makeLatheProfile([
      [0, -0.11 * S],
      [0.006 * S, -0.095 * S],
      [0.010 * S, -0.06 * S],
      [0.010 * S, 0.08 * S],
      [0.006 * S, 0.11 * S],
      [0, 0.13 * S]
    ], 10);
    for (const [ni, ny, nz] of [[1, 0.014 * S, 0.010 * S], [2, -0.010 * S, -0.014 * S]]) {
      const spare = makeMesh(`spare_needle_${ni}`, spareGeo, matBamboo);
      spare.rotation.z = -Math.PI * 0.5;
      spare.position.set(L.pouchLen * 0.44, ny, nz);
      pouchGrp.add(spare);
    }
    spareGeo.dispose();

    animGroup.add(pouchGrp);
  }

  // 6. Front bamboo needle-size gauge ruler with engraved decal + cozy wooden buttons
  const rulerW = 0.165 * S;
  const rulerH = 0.016 * S;
  const rulerD = 0.064 * S;
  const rulerGeo = makeRoundedBox(rulerW, rulerH, rulerD, 0.005 * S, 2, 2.4);
  const gaugeRuler = markNamedPart(makeMesh('gauge_ruler_body', rulerGeo, matBamboo));
  gaugeRuler.position.set(-0.075 * S, L.trayFloorY + rulerH * 0.5 + 0.002 * S, 0.185 * S);
  animGroup.add(gaugeRuler);
  rulerGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9B87A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5C3A1E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const holes = [[42, 42, 10], [82, 42, 13], [128, 42, 16]];
    for (const [hx, hy, hr] of holes) {
      ctx2d.fillStyle = '#4B2E17';
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#4B2E17';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('5.0mm · US 8', w * 0.72, h * 0.72, w * 0.44);
    for (let t = 0; t < 12; t++) {
      const tx = 18 + t * 20;
      ctx2d.fillRect(tx, h - 18, 2, t % 2 === 0 ? 10 : 6);
    }
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.02 });
  mountSurfaceDecal('gauge_ruler_decal', gaugeRuler, matGaugeDecal, [rulerW * 0.90, rulerD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.92, 0],
    [L.rButton, 0.004 * S],
    [L.rButton, 0.009 * S],
    [L.rButton * 0.88, 0.012 * S],
    [L.rButton * 0.68, 0.009 * S],
    [0, 0.009 * S]
  ], 16);
  for (const [bi, bx, bz, rotY] of [[1, 0.14 * S, 0.17 * S, 0.2], [2, 0.185 * S, 0.125 * S, -0.4]]) {
    const btn = makeMesh(`wooden_button_${bi}`, btnGeo, matTray);
    btn.position.set(bx, L.trayFloorY + 0.003 * S, bz);
    btn.rotation.set((rand() - 0.5) * 0.04, rotY, (rand() - 0.5) * 0.04);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [L.yarnX, L.yarnY + L.rYarn * 0.86 + 0.035 * S, L.yarnZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0.12 * S, L.trayFloorY + 0.012 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-0.14 * S, L.trayFloorY + 0.012 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_knitting_bundle',
    type: 'box',
    parentNode: animGroup,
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