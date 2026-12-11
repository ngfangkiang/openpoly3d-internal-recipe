// Asset: chained_demon_bone_pillar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted demon-spine bone column bound in forged iron chains on a rune-carved obsidian plinth
// Supports height, chain wrap density, crown horns/skull relief, colorway, and night emissive state

export const meta = {
  id: 'chained_demon_bone_pillar',
  name: 'Chained Demon Bone Pillar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['dungeon', 'demon', 'bone', 'pillar', 'chains', 'dark_fantasy', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top capital basin or rune plate for braziers, skulls, or relic pickups',
    slot_1: 'Front-left forged iron shackle ring for hanging lanterns or dungeon keys',
    slot_2: 'Front-right forged iron shackle ring for hanging lanterns or dungeon keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hellfire_bone',
      options: ['hellfire_bone', 'abyssal_crypt', 'blood_altar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.2,
      max: 4.0,
      step: 0.2
    },
    chainWraps: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasCrownHorns: {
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
      label: 'Hellfire Demon Pillar',
      values: { colorway: 'hellfire_bone', accentColor: '', pillarHeight: 3.1, chainWraps: 3, hasCrownHorns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Chained Totem',
      values: { colorway: 'abyssal_crypt', accentColor: '', pillarHeight: 2.2, chainWraps: 1, hasCrownHorns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Colossal Abyssal Obelisk',
      values: { colorway: 'blood_altar', accentColor: '', pillarHeight: 4.0, chainWraps: 4, hasCrownHorns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Hellfire Pillar',
      values: { colorway: 'hellfire_bone', accentColor: '#FF4500', pillarHeight: 3.3, chainWraps: 3, hasCrownHorns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hornless Binding Column',
      values: { colorway: 'abyssal_crypt', accentColor: '#00E5FF', pillarHeight: 2.8, chainWraps: 4, hasCrownHorns: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_dungeon_brazier',
    'chained_prisoner_cage',
    'demon_skull_altar',
    'wall_mounted_shackle_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hellfire_bone', 'abyssal_crypt', 'blood_altar'], 'hellfire_bone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.2, 4.0, 3.1);
  const chainWraps = clampInt(options.chainWraps, 1, 4, 3);
  const hasCrownHorns = options.hasCrownHorns !== undefined ? Boolean(options.hasCrownHorns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, chainWraps, hasCrownHorns, nightMode, scale: scaleVal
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
    hellfire_bone: { stone: '#363942', bone: '#DFD2B8', boneDark: '#9A886D', iron: '#2F343D', brass: '#C89242', glow: '#FF5E2B' },
    abyssal_crypt: { stone: '#3D4450', bone: '#C9CFD6', boneDark: '#7C8594', iron: '#262D38', brass: '#94A3B8', glow: '#00E5FF' },
    blood_altar:   { stone: '#32292E', bone: '#D6BFA0', boneDark: '#876B55', iron: '#3A2E2E', brass: '#D49A4A', glow: '#FF2E63' }
  };
  const pal = PALETTES[colorway] || PALETTES.hellfire_bone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pillarHeight * S;
  const baseW = 1.12 * S;
  const plinthStep1H = 0.18 * S;
  const plinthStep2H = 0.28 * S;
  const plinthH = plinthStep1H + plinthStep2H;
  const capH = 0.28 * S;
  const capW = 0.86 * S;
  const shaftH = Math.max(1.15 * S, totalH - plinthH - capH);
  const shaftBotY = plinthH - 0.02 * S;
  const shaftTopY = shaftBotY + shaftH;
  const capBotY = shaftTopY - 0.02 * S;
  const capTopY = capBotY + capH;
  const rShaftBase = 0.28 * S;
  const rShaftMid = 0.22 * S;
  const rShaftTop = 0.26 * S;
  const coreY = capTopY + 0.12 * S;
  const topSocketY = hasCrownHorns ? capTopY + 0.28 * S : capTopY + 0.01 * S;

  const L = strictLayout({
    S, totalH, baseW, plinthStep1H, plinthStep2H, plinthH,
    capH, capW, shaftH, shaftBotY, shaftTopY, capBotY, capTopY,
    rShaftBase, rShaftMid, rShaftTop, coreY, topSocketY,
    chainWraps, hasCrownHorns
  });

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matBone = makeMat('mat_demon_bone', 'primary_surface', {
    color: pal.bone,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matBoneDark = makeMat('mat_demon_bone_dark', 'secondary_trim', {
    color: pal.boneDark,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_demon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlinthRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.66, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.34, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matTopRuneDecal = makeCanvasDecal('mat_top_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#23262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter + 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.25, cy + Math.sin(a) * rOuter * 0.25);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.96, cy + Math.sin(a) * rOuter * 0.96);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hellfire_bone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_demon_bone) matByName.mat_demon_bone.color.set(p.bone);
    if (matByName.mat_demon_bone_dark) matByName.mat_demon_bone_dark.color.set(p.boneDark);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_demon_glow) {
      matByName.mat_demon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_demon_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_demon_glow, gHex, 1.55);
    }
    if (matByName.mat_plinth_rune_decal) {
      setDayEmissive(matByName.mat_plinth_rune_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_plinth_rune_decal, gHex, 1.25);
    }
    if (matByName.mat_top_rune_decal) {
      setDayEmissive(matByName.mat_top_rune_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_top_rune_decal, gHex, 1.35);
    }
  });

  // 1. Stepped Obsidian Plinth & Corner Buttress Claws
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthStep1H, L.baseW, 0.028 * S, 2, 2.5, 0.94));
  const plinth1 = markNamedPart(makeMesh('plinth_base_slab', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthStep1H * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2W = L.baseW * 0.78;
  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(plinth2W, L.plinthStep2H, plinth2W, 0.024 * S, 2, 2.45, 0.90));
  const plinth2 = markNamedPart(makeMesh('plinth_pedestal', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthStep1H + L.plinthStep2H * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  mountSurfaceDecal('plinth_rune_front', plinth2, matPlinthRuneDecal, [plinth2W * 0.56, L.plinthStep2H * 0.54], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plinth_rune_back', plinth2, matPlinthRuneDecal, [plinth2W * 0.56, L.plinthStep2H * 0.54], {
    face: '-z',
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.06 * S, 0.36 * S], [0, 0.38 * S]],
    0.11 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const anchorRingGeo = new THREE.TorusGeometry(0.056 * S, 0.016 * S, 6, 12);
  const anchorPinGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.08 * S, 8);
  const anchorPoints = [];

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const claw = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStone);
    claw.position.set(cx * plinth2W * 0.42, L.plinthStep1H * 0.65, cz * plinth2W * 0.42);
    claw.rotation.y = -ang;
    animGroup.add(claw);

    const rAnchor = L.baseW * 0.44;
    const ax = cx * rAnchor;
    const az = cz * rAnchor;
    const ay = L.plinthStep1H + 0.02 * S;
    anchorPoints.push([ax, ay + 0.03 * S, az]);

    const pin = makeMesh(`plinth_anchor_pin_${i + 1}`, anchorPinGeo, matIron);
    pin.position.set(ax, ay - 0.01 * S, az);
    animGroup.add(pin);

    const ring = makeMesh(`plinth_anchor_ring_${i + 1}`, anchorRingGeo, matIron);
    ring.position.set(ax, ay + 0.032 * S, az);
    ring.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(ring);
  }
  buttressGeo.dispose();
  anchorRingGeo.dispose();
  anchorPinGeo.dispose();

  // 2. Sculpted Demon Bone Vertebral Shaft (Watertight Lathe Profile)
  const shaftProfile = [
    [0, 0],
    [L.rShaftBase * 1.14, 0],
    [L.rShaftBase * 1.18, L.shaftH * 0.05],
    [L.rShaftBase * 0.98, L.shaftH * 0.14],
    [L.rShaftMid * 1.10, L.shaftH * 0.26],
    [L.rShaftMid * 0.94, L.shaftH * 0.38],
    [L.rShaftMid * 1.08, L.shaftH * 0.50],
    [L.rShaftMid * 0.93, L.shaftH * 0.63],
    [L.rShaftMid * 1.10, L.shaftH * 0.76],
    [L.rShaftTop * 0.98, L.shaftH * 0.88],
    [L.rShaftTop * 1.16, L.shaftH * 0.96],
    [L.rShaftTop * 1.12, L.shaftH],
    [0, L.shaftH]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 16);
  const shaftMesh = markNamedPart(makeMesh('bone_pillar_shaft', shaftGeo, matBone));
  shaftMesh.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Dorsal Vertebrae Ridge along Back (-Z) for 4-view detail
  const vertebraCount = Math.max(4, Math.round(L.shaftH / (0.36 * S)));
  const vertebraGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.055 * S], [0.16 * S, -0.015 * S], [0.18 * S, 0.045 * S], [0, 0.075 * S]],
    0.075 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (let v = 0; v < vertebraCount; v++) {
    const t = (v + 0.5) / vertebraCount;
    const vy = L.shaftBotY + L.shaftH * (0.10 + t * 0.80);
    const vert = makeMesh(`dorsal_vertebra_${v + 1}`, vertebraGeo, matBoneDark);
    vert.position.set(0, vy, -(L.rShaftMid * 0.94));
    vert.rotation.set(0.18 + (rand() - 0.5) * 0.06, Math.PI, (rand() - 0.5) * 0.05);
    animGroup.add(vert);
  }
  vertebraGeo.dispose();

  // Curved Demon Ribcage Buttresses wrapping the Bone Shaft
  const ribPairs = Math.min(4, Math.max(2, Math.round(L.shaftH / (0.68 * S))));
  for (let r = 0; r < ribPairs; r++) {
    const t = (r + 0.5) / ribPairs;
    const ry = L.shaftBotY + L.shaftH * (0.18 + t * 0.64);
    const flare = (1.0 + Math.sin(t * Math.PI) * 0.22);
    for (const sgn of [-1, 1]) {
      const ribPts = [
        [sgn * 0.04 * S, ry + 0.04 * S, -(L.rShaftMid * 0.85)],
        [sgn * L.rShaftMid * 1.38 * flare, ry + 0.06 * S, -(L.rShaftMid * 0.42)],
        [sgn * L.rShaftMid * 1.48 * flare, ry - 0.02 * S, L.rShaftMid * 0.42],
        [sgn * L.rShaftMid * 0.86, ry - 0.08 * S, L.rShaftMid * 0.98]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.044 * S, 0.052 * S, 0.042 * S, 0.024 * S], 12, 8, {
        profile: 'd_trim',
        aspect: 0.78,
        capEnds: true
      });
      const ribMesh = makeMesh(`demon_rib_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBone);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 3. Forged Iron Binding Collars, Spiral Chain Links & Anchor Chains (chainWraps structure knob)
  const collarH = 0.095 * S;
  const rCollar = L.rShaftMid * 1.24;
  const collarProfile = [
    [0, 0],
    [rCollar * 0.85, 0],
    [rCollar, 0.015 * S],
    [rCollar + 0.016 * S, collarH * 0.5],
    [rCollar, collarH - 0.015 * S],
    [rCollar * 0.85, collarH],
    [0, collarH]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 16);
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const collarYs = [];

  for (let c = 0; c < L.chainWraps; c++) {
    const frac = L.chainWraps === 1 ? 0.48 : (0.18 + (c / (L.chainWraps - 1)) * 0.64);
    const cy = L.shaftBotY + L.shaftH * frac;
    collarYs.push(cy);

    const collar = markNamedPart(makeMesh(`iron_collar_${c + 1}`, collarGeo, matIron));
    collar.position.set(0, cy - collarH * 0.5, 0);
    animGroup.add(collar);

    for (let rv = 0; rv < 6; rv++) {
      const ra = (rv / 6) * Math.PI * 2 + (c * 0.35);
      const rivet = makeMesh(`collar_${c + 1}_rivet_${rv + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(ra) * (rCollar + 0.015 * S), cy, Math.sin(ra) * (rCollar + 0.015 * S));
      animGroup.add(rivet);
    }
  }
  collarGeo.dispose();
  rivetGeo.dispose();

  // Interlocking Helical Forged Chain Links wrapping around the Pillar
  const rLinkMajor = 0.052 * S;
  const rLinkTube = 0.016 * S;
  const linkGeo = new THREE.TorusGeometry(rLinkMajor, rLinkTube, 6, 10);
  linkGeo.scale(1.28, 0.82, 1.0);

  const helixStartY = L.shaftBotY + L.shaftH * 0.14;
  const helixSpanY = L.shaftH * 0.72;
  const totalChainLinks = L.chainWraps * 9;
  const rChainOrbit = rCollar + 0.042 * S;

  for (let k = 0; k < totalChainLinks; k++) {
    const u = k / Math.max(1, totalChainLinks - 1);
    const theta = u * L.chainWraps * Math.PI * 2 + 0.4;
    const ly = helixStartY + u * helixSpanY;
    const lx = Math.cos(theta) * rChainOrbit;
    const lz = Math.sin(theta) * rChainOrbit;

    const link = makeMesh(`wrap_chain_link_${k + 1}`, linkGeo, matIron);
    link.position.set(lx, ly, lz);
    link.rotation.y = -theta;
    link.rotation.x = (k % 2 === 0) ? 0.22 : (Math.PI * 0.5 + 0.18);
    animGroup.add(link);
  }

  // 4 Taut Diagonal Anchor Chains binding lowest collar to the 4 plinth corner rings
  const lowestCollarY = collarYs[0];
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const topAnchor = [Math.cos(ang) * rCollar, lowestCollarY, Math.sin(ang) * rCollar];
    const botAnchor = anchorPoints[i];
    const chainStrut = makeStrutBetween(`anchor_chain_${i + 1}`, topAnchor, botAnchor, [0.022 * S, 0.024 * S], matIron, {
      embed: 0.018 * S,
      radialSeg: 8,
      parent: animGroup
    });
    const midPt = [
      (topAnchor[0] + botAnchor[0]) * 0.5,
      (topAnchor[1] + botAnchor[1]) * 0.5,
      (topAnchor[2] + botAnchor[2]) * 0.5
    ];
    const midLink = makeMesh(`anchor_chain_link_${i + 1}`, linkGeo, matIron);
    midLink.position.set(midPt[0], midPt[1], midPt[2]);
    midLink.rotation.set(0.55, -ang, 0.35);
    animGroup.add(midLink);
    void chainStrut;
  }

  // Hero Asymmetry: Hanging Broken Shackle Chain draped off Front-Left (+X, +Z) collar
  const shackleY = collarYs[collarYs.length - 1];
  const shackleMount = [Math.cos(0.55) * (rCollar + 0.01 * S), shackleY, Math.sin(0.55) * (rCollar + 0.01 * S)];
  for (let d = 0; d < 4; d++) {
    const dropLink = makeMesh(`dangling_shackle_link_${d + 1}`, linkGeo, d === 3 ? matBrass : matIron);
    dropLink.position.set(
      shackleMount[0] + 0.032 * S + d * 0.008 * S,
      shackleMount[1] - 0.045 * S - d * 0.088 * S,
      shackleMount[2] + 0.028 * S
    );
    dropLink.rotation.y = (d % 2 === 0) ? 0.55 : (0.55 + Math.PI * 0.5);
    dropLink.rotation.z = 0.06 * d;
    animGroup.add(dropLink);
  }
  linkGeo.dispose();

  // 4. Stepped Stone Capital with Recessed Upper Brazier/Rune Basin
  const capGeo = makeRecessedPanel(L.capW, L.capH, L.capW, 0.11 * S, L.capH * 0.42, 0.024 * S, { upAxis: '+y' });
  const capMesh = markNamedPart(makeMesh('pillar_capital', capGeo, matStone));
  capMesh.position.set(0, L.capBotY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.048 * S, 0.16 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const spike = makeMesh(`capital_spike_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matIron);
      spike.position.set(sx * (L.capW * 0.42), L.capTopY + 0.06 * S, sz * (L.capW * 0.42));
      spike.rotation.set(sz * 0.24, 0, -sx * 0.24);
      animGroup.add(spike);
    }
  }
  spikeGeo.dispose();

  // 5. Optional Crown Horns, Front Demon Skull Medallion & Floating Core Crystal (hasCrownHorns structure knob)
  if (L.hasCrownHorns) {
    for (const sgn of [-1, 1]) {
      const asymLift = sgn > 0 ? 0.04 * S : -0.02 * S;
      const hornPts = [
        [sgn * (L.capW * 0.34), L.capBotY + L.capH * 0.55, 0.02 * S],
        [sgn * (L.capW * 0.68), L.capTopY + 0.08 * S, 0.06 * S],
        [sgn * (L.capW * 0.80), L.capTopY + 0.36 * S + asymLift, 0.02 * S],
        [sgn * (L.capW * 0.64), L.capTopY + 0.58 * S + asymLift, -0.04 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.095 * S, 0.072 * S, 0.044 * S, 0.012 * S], 14, 10, {
        profile: 'round',
        capEnds: true
      });
      const horn = markNamedPart(makeMesh(`demon_crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
      animGroup.add(horn);
      hornGeo.dispose();

      const hornBandGeo = new THREE.TorusGeometry(0.082 * S, 0.018 * S, 6, 12);
      const hornBand = makeMesh(`horn_iron_band_${sgn > 0 ? 'l' : 'r'}`, hornBandGeo, matIron);
      hornBand.position.set(sgn * (L.capW * 0.54), L.capTopY - 0.01 * S, 0.04 * S);
      hornBand.rotation.set(0.15, Math.PI * 0.5, -sgn * 0.42);
      animGroup.add(hornBand);
      hornBandGeo.dispose();
    }

    // Front Sculpted Demon Skull Relief on +Z Capital Face
    const skullY = L.capBotY + L.capH * 0.48;
    const skullZ = L.capW * 0.50;
    const craniumGeo = makeSmoothBlob(0.16 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.78, seed: 13
    });
    const cranium = markNamedPart(makeMesh('demon_skull_cranium', craniumGeo, matBone));
    cranium.position.set(0, skullY + 0.04 * S, skullZ + 0.04 * S);
    animGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.11 * S, 0.13 * S, 0.022 * S, 2, 2.4, 0.84));
    const jaw = makeMesh('demon_skull_jaw', jawGeo, matBoneDark);
    jaw.position.set(0, skullY - 0.08 * S, skullZ + 0.03 * S);
    animGroup.add(jaw);
    jawGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.09 * S, 0.016 * S, 1, 2.6));
    const brow = makeMesh('demon_skull_brow', browGeo, matBone);
    brow.position.set(0, skullY + 0.08 * S, skullZ + 0.11 * S);
    animGroup.add(brow);
    browGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.062 * S, 5)));
    for (const sgn of [-1, 1]) {
      const eye = makeMesh(`demon_skull_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
      eye.position.set(sgn * 0.062 * S, skullY + 0.028 * S, skullZ + 0.145 * S);
      animGroup.add(eye);

      const fang = makeMesh(`demon_skull_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone);
      fang.position.set(sgn * 0.052 * S, skullY - 0.125 * S, skullZ + 0.085 * S);
      fang.rotation.x = Math.PI;
      animGroup.add(fang);
    }
    eyeGeo.dispose();
    fangGeo.dispose();

    // Iron Cradle & Glowing Demon Energy Core inside Capital Basin
    const cradleGeo = new THREE.TorusGeometry(0.15 * S, 0.026 * S, 6, 12);
    const cradle = makeMesh('core_iron_cradle', cradleGeo, matIron);
    cradle.rotation.x = Math.PI * 0.5;
    cradle.position.set(0, L.capTopY - 0.05 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.75 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.13 * S, 0)));
    coreGeo.scale(0.82, 1.38, 0.82);
    const coreMesh = markNamedPart(makeMesh('demon_ember_core', coreGeo, matGlow, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.18 * S, 0.016 * S, 6, 14);
    const coreRing = makeMesh('demon_core_ring', coreRingGeo, matBrass);
    coreRing.rotation.set(Math.PI * 0.36, 0, 0.25);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();
  } else {
    // Hornless Alternate Silhouette: Heavy Iron-Bound Rune Capstone + Top Circular Rune Decal
    const capPlateW = L.capW * 0.68;
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(capPlateW, 0.065 * S, capPlateW, 0.016 * S, 2, 2.5));
    const capPlate = markNamedPart(makeMesh('capstone_rune_plate', capPlateGeo, matIron));
    capPlate.position.set(0, L.capTopY - 0.04 * S, 0);
    animGroup.add(capPlate);
    capPlateGeo.dispose();

    mountSurfaceDecal('capstone_top_rune', capPlate, matTopRuneDecal, [capPlateW * 0.84, capPlateW * 0.84], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 6. Standard Interactive Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [rCollar + 0.06 * S, shackleY, 0.14 * S], [0, 0.45, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-(rCollar + 0.06 * S), shackleY, 0.14 * S], [0, -0.45, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_demon_bone_pillar',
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