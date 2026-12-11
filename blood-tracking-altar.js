// Asset: blood_tracking_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped obsidian blood-scrying dais, hollow crimson basin, articulated tracking astrolabe, optional corner braziers & rear arcane arch.
// Rig: rotary_mechanism (ring_outer_pivot -> ring_inner_pivot, core_pivot) | Align: bottom-only.

export const meta = {
  id: 'blood_tracking_altar',
  name: 'Blood Tracking Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_ritual', 'tracking_compass', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'blood', 'ritual', 'tracking', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crimson blood scrying basin for ritual offerings or tracking relics',
    vfx_origin: 'Attached to the levitating tracking crystal for arcane pulse or blood-trail VFX',
    slot_1: 'Front-left dais offering ledge for small props, vials, or tomes',
    slot_2: 'Front-right dais offering ledge for small props, vials, or tomes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'bone_sanguine', 'gilded_ritual']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    hasRitualBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcaneArch: {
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
      label: 'Obsidian Blood Altar',
      values: { colorway: 'obsidian_crimson', accentColor: '', altarWidth: 1.28, hasRitualBraziers: true, hasArcaneArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Scrying Plinth',
      values: { colorway: 'bone_sanguine', accentColor: '', altarWidth: 1.00, hasRitualBraziers: false, hasArcaneArch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanguine Sanctum',
      values: { colorway: 'gilded_ritual', accentColor: '', altarWidth: 1.60, hasRitualBraziers: true, hasArcaneArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Blood Hunt',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF2A4B', altarWidth: 1.32, hasRitualBraziers: true, hasArcaneArch: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Ritual Compass',
      values: { colorway: 'gilded_ritual', accentColor: '#00E5FF', altarWidth: 1.40, hasRitualBraziers: true, hasArcaneArch: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blood_vial_reliquary',
    'ritual_bone_brazier',
    'crimson_tracking_compass',
    'sacrificial_rune_dagger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'bone_sanguine', 'gilded_ritual'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.00, 1.65, 1.28);
  const hasRitualBraziers = options.hasRitualBraziers !== undefined ? Boolean(options.hasRitualBraziers) : true;
  const hasArcaneArch = options.hasArcaneArch !== undefined ? Boolean(options.hasArcaneArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasRitualBraziers, hasArcaneArch, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#484D58',
      stoneDark: '#30343D',
      iron: '#3A414A',
      brass: '#C99642',
      blood: '#9E1428',
      glow: '#FF2A4B',
      parchment: '#E4D5B7'
    },
    bone_sanguine: {
      stone: '#8D877E',
      stoneDark: '#5A554E',
      iron: '#423E3B',
      brass: '#B8894A',
      blood: '#8F1222',
      glow: '#FF4057',
      parchment: '#EFE3CA'
    },
    gilded_ritual: {
      stone: '#524B5C',
      stoneDark: '#35303D',
      iron: '#3E3947',
      brass: '#E2B44B',
      blood: '#B01835',
      glow: '#FF3B6B',
      parchment: '#F2E5C9'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDais1 = altarWidth * 0.5 * S;
  const step1H = 0.14 * S;
  const rDais2 = rDais1 * 0.76;
  const step2H = 0.13 * S;
  const daisTopY = step1H + step2H;
  const pedW = Math.min(rDais2 * 1.04, 0.56 * S);
  const pedH = 0.66 * S;
  const basinBaseY = daisTopY + pedH;
  const basinH = 0.24 * S;
  const rBasinOuter = Math.max(pedW * 0.78, 0.44 * S);
  const rBasinInner = rBasinOuter * 0.76;
  const basinTopY = basinBaseY + basinH;
  const poolY = basinBaseY + basinH * 0.64;
  const rRingOuter = rBasinOuter * 0.72;
  const rRingInner = rRingOuter * 0.74;
  const ringY = basinTopY + 0.14 * S;
  const coreY = ringY + 0.11 * S;
  const rBrazierOrbit = rDais1 * 0.84;
  const archSpanX = rDais2 * 0.86;
  const archZ = -rDais2 * 0.58;
  const archPeakY = basinTopY + 0.96 * S;

  const L = strictLayout({
    S, rDais1, step1H, rDais2, step2H, daisTopY,
    pedW, pedH, basinBaseY, basinH, rBasinOuter, rBasinInner,
    basinTopY, poolY, rRingOuter, rRingInner, ringY, coreY,
    rBrazierOrbit, archSpanX, archZ, archPeakY,
    hasRitualBraziers, hasArcaneArch
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBloodPool = makeMat('mat_blood_pool', 'emissive_core', {
    color: pal.blood,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matBloodCrystal = makeMat('mat_blood_crystal', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matParchment = makeMat('mat_altar_parchment', 'cloth_accent', {
    color: pal.parchment,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matVialGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D4ECFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_parchment) matByName.mat_altar_parchment.color.set(p.parchment);
    if (matByName.mat_blood_pool) {
      matByName.mat_blood_pool.color.set(p.blood);
      setDayEmissive(matByName.mat_blood_pool, gHex, 0.20);
      setNightEmissive(matByName.mat_blood_pool, gHex, 1.05);
    }
    if (matByName.mat_blood_crystal) {
      matByName.mat_blood_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_blood_crystal, gHex, 0.32);
      setNightEmissive(matByName.mat_blood_crystal, gHex, 1.50);
    }
  });

  const octPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const dais1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rDais1), L.step1H, 0.018 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const dais1 = markNamedPart(makeMesh('altar_dais_lower', dais1Geo, matStoneDark));
  dais1.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(dais1);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rDais2), L.step2H, 0.016 * S, {
    axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const dais2 = markNamedPart(makeMesh('altar_dais_upper', dais2Geo, matStone));
  dais2.position.set(0, L.step1H + L.step2H * 0.5, 0);
  animGroup.add(dais2);
  dais2Geo.dispose();

  const runnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, L.rDais2 * 0.44, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const runnel = makeMesh(`dais_blood_runnel_${i + 1}`, runnelGeo, matIron);
    const dist = L.rDais2 * 0.66;
    runnel.position.set(Math.sin(ang) * dist, L.daisTopY + 0.005 * S, Math.cos(ang) * dist);
    runnel.rotation.y = ang;
    animGroup.add(runnel);
  }
  runnelGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.024 * S, L.pedW, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom'
  }));
  const pedestal = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedestal.position.set(0, L.daisTopY + L.pedH * 0.5 - 0.010 * S, 0);
  animGroup.add(pedestal);
  pedGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.068 * S, 0.068 * S, L.pedW + 0.068 * S, 0.016 * S, 2, 2.5));
  const collarBot = makeMesh('pedestal_base_collar', collarBotGeo, matStoneDark);
  collarBot.position.set(0, L.daisTopY + 0.032 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.96, 0.056 * S, L.pedW * 0.96, 0.014 * S, 2, 2.5));
  const collarTop = makeMesh('pedestal_neck_collar', collarTopGeo, matIron);
  collarTop.position.set(0, L.basinBaseY - 0.018 * S, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  const buttressPts = [
    [-0.042 * S, -L.pedH * 0.48],
    [0.082 * S, -L.pedH * 0.48],
    [0.058 * S, -L.pedH * 0.08],
    [0.036 * S, L.pedH * 0.46],
    [-0.042 * S, L.pedH * 0.46]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.056 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const dist = L.pedW * 0.56;
    const buttress = makeMesh(`pedestal_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.position.set(Math.sin(ang) * dist, L.daisTopY + L.pedH * 0.48, Math.cos(ang) * dist);
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const rivet = makeMesh(`pedestal_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (dist + 0.036 * S), L.daisTopY + L.pedH * 0.84, Math.cos(ang) * (dist + 0.036 * S));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();
  rivetGeo.dispose();

  const matFrontSigil = makeCanvasDecal('mat_altar_front_sigil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF2A4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF2A4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });

  mountSurfaceDecal('altar_front_sigil_decal', pedestal, matFrontSigil, [L.pedW * 0.56, L.pedW * 0.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackRunes = makeCanvasDecal('mat_altar_back_runes', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 6;
    for (let r = 0; r < 3; r++) {
      const y = 64 + r * 64;
      ctx2d.beginPath();
      ctx2d.moveTo(52, y);
      ctx2d.lineTo(w - 52, y);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, y - 16);
      ctx2d.lineTo(w * 0.5, y + 16);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('altar_back_runes_decal', pedestal, matBackRunes, [L.pedW * 0.52, L.pedW * 0.52], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const basinSegs = lodSeg(16, 8);
  const basinProfile = [
    [0, 0],
    [L.pedW * 0.46, 0],
    [L.rBasinOuter * 0.72, L.basinH * 0.22],
    [L.rBasinOuter * 0.94, L.basinH * 0.56],
    [L.rBasinOuter, L.basinH * 0.88],
    [L.rBasinOuter * 0.96, L.basinH],
    [L.rBasinInner + 0.012 * S, L.basinH],
    [L.rBasinInner, L.basinH * 0.86],
    [L.rBasinInner * 0.90, L.basinH * 0.42],
    [0, L.basinH * 0.36]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, basinSegs, null, 34));
  const basinMesh = markNamedPart(makeMesh('blood_scrying_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBaseY - 0.012 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolProfile = [
    [0, 0],
    [L.rBasinInner * 0.94, 0],
    [L.rBasinInner * 0.96, 0.022 * S],
    [L.rBasinInner * 0.88, 0.026 * S],
    [0, 0.028 * S]
  ];
  const poolGeo = makeLatheProfile(poolProfile, lodSeg(20, 12));
  const poolMesh = markNamedPart(makeMesh('crimson_blood_pool', poolGeo, matBloodPool, false));
  poolMesh.position.set(0, L.poolY, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const matPoolRipple = makeCanvasDecal('mat_blood_pool_ripple', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = 'rgba(255, 110, 130, 0.85)';
    ctx2d.lineWidth = 4;
    for (const frac of [0.16, 0.28, 0.40]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255, 200, 140, 0.65)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.14, metalness: 0.12, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });

  mountSurfaceDecal('blood_pool_ripple_decal', poolMesh, matPoolRipple, [L.rBasinInner * 1.62, L.rBasinInner * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const fangPts = [
    [-0.032 * S, -0.055 * S],
    [0.052 * S, -0.048 * S],
    [0.068 * S, 0.025 * S],
    [0.022 * S, 0.088 * S],
    [-0.022 * S, 0.038 * S]
  ];
  const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fangPts, 0.042 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const fang = makeMesh(`basin_fang_bracket_${i + 1}`, fangGeo, matIron);
    fang.position.set(Math.sin(ang) * (L.rBasinOuter * 0.94), L.basinTopY - 0.042 * S, Math.cos(ang) * (L.rBasinOuter * 0.94));
    fang.rotation.y = ang;
    animGroup.add(fang);
  }
  fangGeo.dispose();

  for (const sx of [-1, 1]) {
    const pBase = [sx * (L.rBasinOuter * 0.90), L.basinTopY - 0.025 * S, 0];
    const pMid = [sx * (L.rBasinOuter * 0.96), L.ringY - 0.035 * S, 0];
    const pTop = [sx * (L.rRingOuter + 0.042 * S), L.ringY, 0];
    const stanchionGeo = makeTaperedTube([pBase, pMid, pTop], [0.024 * S, 0.020 * S, 0.018 * S], 10, 8);
    const stanchion = makeMesh(`gimbal_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matIron);
    animGroup.add(stanchion);
    stanchionGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.046 * S, 8);
    const pin = makeMesh(`gimbal_axle_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.rRingOuter + 0.020 * S), L.ringY, 0);
    animGroup.add(pin);
    pinGeo.dispose();
  }

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.022 * S, 8, lodSeg(28, 16));
  const outerRingMesh = markNamedPart(makeMesh('tracking_ring_outer', outerRingGeo, matBrass));
  outerRingMesh.rotation.x = Math.PI * 0.5;
  ringOuterPivot.add(outerRingMesh);
  outerRingGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.034 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`outer_ring_rune_stud_${i + 1}`, studGeo, i % 2 === 0 ? matIron : matBrass);
    stud.position.set(Math.sin(a) * L.rRingOuter, 0.014 * S, Math.cos(a) * L.rRingOuter);
    stud.rotation.y = a;
    ringOuterPivot.add(stud);
  }
  studGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'tracking_compass',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -10, spinAxis: 'y' }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, 0.38, 0] });

  const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.015 * S, 8, lodSeg(24, 14));
  const innerRingMesh = markNamedPart(makeMesh('tracking_ring_inner', innerRingGeo, matIron));
  innerRingMesh.rotation.x = Math.PI * 0.5;
  ringInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const needlePts = [
    [0, L.rRingInner * 1.18],
    [0.036 * S, L.rRingInner * 0.42],
    [0.016 * S, 0],
    [0.030 * S, -L.rRingInner * 0.78],
    [0, -L.rRingInner * 0.96],
    [-0.030 * S, -L.rRingInner * 0.78],
    [-0.016 * S, 0],
    [-0.036 * S, L.rRingInner * 0.42]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.018 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const needleMesh = markNamedPart(makeMesh('blood_seeker_needle', needleGeo, matBrass));
  needleMesh.position.set(0, 0.018 * S, 0);
  ringInnerOffset.add(needleMesh);
  needleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.06 * S, 0.06 * S] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.85 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));
  crystalGeo.scale(0.68, 1.48, 0.68);
  const crystalMesh = markNamedPart(makeMesh('blood_tracking_crystal', crystalGeo, matBloodCrystal, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const crystalBandGeo = new THREE.TorusGeometry(0.064 * S, 0.009 * S, 6, 16);
  const crystalBand = makeMesh('crystal_filigree_band', crystalBandGeo, matBrass, false);
  crystalBand.rotation.x = Math.PI * 0.5;
  crystalBand.userData.allowFloat = true;
  corePivot.add(crystalBand);
  crystalBandGeo.dispose();

  if (L.hasRitualBraziers) {
    const brazierBaseProfile = [
      [0, 0],
      [0.095 * S, 0],
      [0.088 * S, 0.036 * S],
      [0.052 * S, 0.090 * S],
      [0.042 * S, 0.24 * S],
      [0.072 * S, 0.28 * S],
      [0, 0.28 * S]
    ];
    const brazierBaseGeo = makeLatheProfile(brazierBaseProfile, lodSeg(12, 8));
    const brazierBowlProfile = [
      [0, 0],
      [0.068 * S, 0],
      [0.125 * S, 0.055 * S],
      [0.135 * S, 0.105 * S],
      [0.112 * S, 0.112 * S],
      [0.092 * S, 0.045 * S],
      [0, 0.038 * S]
    ];
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierBowlProfile, lodSeg(12, 8)));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    emberGeo.scale(0.95, 1.35, 0.95);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.sin(ang) * L.rBrazierOrbit;
      const bz = Math.cos(ang) * L.rBrazierOrbit;
      const tilt = (rand() - 0.5) * 0.04;

      const bBase = markNamedPart(makeMesh(`ritual_brazier_stand_${i + 1}`, brazierBaseGeo, matIron));
      bBase.position.set(bx, L.step1H - 0.012 * S, bz);
      animGroup.add(bBase);

      const bBowl = makeMesh(`ritual_brazier_bowl_${i + 1}`, brazierBowlGeo, matIron);
      bBowl.position.set(bx, L.step1H + 0.258 * S, bz);
      bBowl.rotation.z = tilt;
      animGroup.add(bBowl);

      const bEmber = makeMesh(`ritual_brazier_flame_${i + 1}`, emberGeo, matBloodCrystal, false);
      bEmber.position.set(bx, L.step1H + 0.345 * S, bz);
      bEmber.rotation.set(0.2 * i, 0.8 * i, tilt);
      animGroup.add(bEmber);

      for (let c = 0; c < 3; c++) {
        const ca = ang + (c / 3) * Math.PI * 2;
        makeStrutBetween(
          `brazier_${i + 1}_claw_${c + 1}`,
          [bx + Math.sin(ca) * 0.056 * S, L.step1H + 0.18 * S, bz + Math.cos(ca) * 0.056 * S],
          [bx + Math.sin(ca) * 0.122 * S, L.step1H + 0.355 * S, bz + Math.cos(ca) * 0.122 * S],
          [0.012 * S, 0.008 * S],
          matBrass,
          { embed: 0.016 * S, parent: animGroup }
        );
      }
    }
    brazierBaseGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();
  }

  if (L.hasArcaneArch) {
    for (const sx of [-1, 1]) {
      const archPts = [
        [sx * L.archSpanX, L.daisTopY - 0.016 * S, L.archZ],
        [sx * (L.archSpanX * 0.96), L.basinTopY + 0.28 * S, L.archZ - 0.04 * S],
        [sx * (L.archSpanX * 0.62), L.archPeakY - 0.18 * S, L.archZ - 0.06 * S],
        [sx * 0.04 * S, L.archPeakY, L.archZ - 0.02 * S]
      ];
      const archGeo = makeTaperedTube(archPts, [0.088 * S, 0.072 * S, 0.058 * S, 0.046 * S], lodSeg(18, 10), 8, {
        profile: 'rect', squareness: 0.72, normalHint: [0, 0, 1]
      });
      const archPillar = markNamedPart(makeMesh(`arcane_arch_pillar_${sx > 0 ? 'l' : 'r'}`, archGeo, matStoneDark));
      animGroup.add(archPillar);
      archGeo.dispose();

      const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.016 * S, 1, 2.6));
      const plinth = makeMesh(`arcane_arch_base_${sx > 0 ? 'l' : 'r'}`, plinthGeo, matStone);
      plinth.position.set(sx * L.archSpanX, L.daisTopY + 0.055 * S, L.archZ);
      animGroup.add(plinth);
      plinthGeo.dispose();

      const spikeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.014 * S, 0.09 * S], [0, 0.14 * S]], 8);
      const spike = makeMesh(`arcane_arch_horn_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron);
      spike.position.set(sx * (L.archSpanX * 0.78), L.archPeakY - 0.26 * S, L.archZ - 0.05 * S);
      spike.rotation.z = -sx * 0.65;
      animGroup.add(spike);
      spikeGeo.dispose();
    }

    const crestPts = [
      [0, 0.16 * S],
      [0.095 * S, 0.04 * S],
      [0.14 * S, -0.05 * S],
      [0.045 * S, -0.10 * S],
      [0, -0.14 * S],
      [-0.045 * S, -0.10 * S],
      [-0.14 * S, -0.05 * S],
      [-0.095 * S, 0.04 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.048 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const crestMesh = markNamedPart(makeMesh('arcane_arch_keystone_crest', crestGeo, matBrass));
    crestMesh.position.set(0, L.archPeakY + 0.02 * S, L.archZ - 0.02 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const eyeGem = makeMesh('arcane_arch_eye_gem', eyeGemGeo, matBloodCrystal, false);
    eyeGem.position.set(0, L.archPeakY + 0.02 * S, L.archZ + 0.014 * S);
    animGroup.add(eyeGem);
    eyeGemGeo.dispose();

    makeStrutBetween(
      'arch_rear_censer_chain',
      [0, L.archPeakY - 0.08 * S, L.archZ - 0.04 * S],
      [0, L.archPeakY - 0.30 * S, L.archZ - 0.04 * S],
      0.010 * S,
      matIron,
      { embed: 0.015 * S, parent: animGroup }
    );
    const censerGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.02 * S], [0.048 * S, 0.06 * S], [0.022 * S, 0.10 * S], [0, 0.11 * S]
    ], 10);
    const censer = makeMesh('arch_rear_censer', censerGeo, matBrass);
    censer.position.set(0, L.archPeakY - 0.40 * S, L.archZ - 0.04 * S);
    animGroup.add(censer);
    censerGeo.dispose();
  }

  const vialX = -L.rDais2 * 0.56;
  const vialZ = L.rDais2 * 0.48;
  const vialLiquidGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.045 * S], [0.020 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);
  const vialLiquid = makeMesh('ritual_blood_vial_core', vialLiquidGeo, matBloodPool, false);
  vialLiquid.position.set(vialX, L.daisTopY + 0.004 * S, vialZ);
  animGroup.add(vialLiquid);
  vialLiquidGeo.dispose();

  const vialShellGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.052 * S], [0.018 * S, 0.088 * S], [0.022 * S, 0.115 * S], [0, 0.115 * S]
  ], 10);
  const vialShell = makeMesh('ritual_blood_vial_glass', vialShellGeo, matVialGlass, false);
  vialShell.position.set(vialX, L.daisTopY - 0.004 * S, vialZ);
  animGroup.add(vialShell);
  vialShellGeo.dispose();

  const scrollGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.18 * S, 10);
  const scrollMesh = makeMesh('tracking_lineage_scroll', scrollGeo, matParchment);
  scrollMesh.rotation.set(0, 0.42, Math.PI * 0.5);
  scrollMesh.position.set(vialX + 0.11 * S, L.daisTopY + 0.020 * S, vialZ + 0.05 * S);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.poolY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rDais2 * 0.54, L.daisTopY, L.rDais2 * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', animGroup, [-L.rDais2 * 0.54, L.daisTopY, L.rDais2 * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });

  addAutoCollider([dais1, dais2], {
    name: 'col_altar_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedestal, basinMesh], {
    name: 'col_altar_pedestal_basin',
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