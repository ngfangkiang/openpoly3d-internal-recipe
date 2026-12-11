// Asset: executioner_chopping_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'executioner_chopping_block',
  name: 'Executioner Chopping Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_rack', 'customizable_colorway', 'night_light'],
  sceneTags: ['dungeon', 'medieval', 'chopping_block', 'stump', 'axe', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top chopping surface for resting weapons, helmets, or small dungeon props',
    slot_1: 'Front-right plinth corner for placing a whetstone, lantern, or bucket',
    weapon_mount: 'Upper oak wedge slot for lodging a melee axe or cleaver'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'charred_crypt', 'royal_garrison']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    ironBandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLodgedAxe: {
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
      label: 'Aged Oak Block',
      values: { colorway: 'aged_oak', accentColor: '', blockHeight: 0.78, ironBandCount: 2, hasLodgedAxe: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Stump',
      values: { colorway: 'charred_crypt', accentColor: '', blockHeight: 0.62, ironBandCount: 1, hasLodgedAxe: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Garrison Block',
      values: { colorway: 'royal_garrison', accentColor: '', blockHeight: 0.96, ironBandCount: 3, hasLodgedAxe: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember-Lit Crypt Block',
      values: { colorway: 'charred_crypt', accentColor: '#FF9E2C', blockHeight: 0.82, ironBandCount: 2, hasLodgedAxe: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Triple-Banded Garrison Stump',
      values: { colorway: 'royal_garrison', accentColor: '#00E5FF', blockHeight: 0.70, ironBandCount: 3, hasLodgedAxe: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'executioner_greataxe',
    'dungeon_iron_shackles',
    'wrought_iron_brazier',
    'stone_whetstone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'charred_crypt', 'royal_garrison'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.62, 0.96, 0.78);
  const ironBandCount = clampInt(options.ironBandCount, 1, 3, 2);
  const hasLodgedAxe = options.hasLodgedAxe !== undefined ? Boolean(options.hasLodgedAxe) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, ironBandCount, hasLodgedAxe, nightMode, scale: scaleVal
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
    aged_oak: {
      bark: '#6E4726',
      heartwood: '#9C6B3F',
      stone: '#7A828E',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      leather: '#5A3A22',
      ember: '#FF9E2C'
    },
    charred_crypt: {
      bark: '#44352B',
      heartwood: '#6B523E',
      stone: '#525964',
      iron: '#2B3038',
      steel: '#9AA6B4',
      brass: '#A88652',
      leather: '#3E2A1E',
      ember: '#FF6B2B'
    },
    royal_garrison: {
      bark: '#7B4E2D',
      heartwood: '#B07D4F',
      stone: '#8B939E',
      iron: '#363E4B',
      steel: '#C5D1DC',
      brass: '#E2B34E',
      leather: '#7D2C36',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthBotH = 0.056 * S;
  const plinthTopH = 0.044 * S;
  const plinthH = plinthBotH + plinthTopH;
  const rPlinthBot = 0.46 * S;
  const rPlinthTop = 0.39 * S;
  const stumpH = blockHeight * S;
  const stumpBaseY = plinthH - 0.014 * S;
  const stumpTopY = stumpBaseY + stumpH;
  const rStumpBot = 0.305 * S;
  const rStumpMid = 0.258 * S;
  const rStumpTop = 0.272 * S;
  const capH = 0.022 * S;
  const rCap = rStumpTop - 0.014 * S;
  const bolsterH = 0.068 * S;
  const bolsterW = 0.095 * S;
  const bolsterD = 0.24 * S;
  const cressetY = stumpBaseY + stumpH * 0.64;
  const rCresset = 0.082 * S;

  const L = strictLayout({
    S, plinthBotH, plinthTopH, plinthH, rPlinthBot, rPlinthTop,
    stumpH, stumpBaseY, stumpTopY, rStumpBot, rStumpMid, rStumpTop,
    capH, rCap, bolsterH, bolsterW, bolsterD, cressetY, rCresset,
    ironBandCount, hasLodgedAxe
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBark = makeMat('mat_block_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matHeartwood = makeMat('mat_block_heartwood', 'wood_natural', {
    color: pal.heartwood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_block_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_block_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_bark) matByName.mat_block_bark.color.set(p.bark);
    if (matByName.mat_block_heartwood) matByName.mat_block_heartwood.color.set(p.heartwood);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_steel) matByName.mat_block_steel.color.set(p.steel);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_leather) matByName.mat_block_leather.color.set(p.leather);
    if (matByName.mat_block_ember) {
      matByName.mat_block_ember.color.set(eHex);
      setDayEmissive(matByName.mat_block_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_block_ember, eHex, 1.45);
    }
  });

  const makeOctPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rPlinthBot), L.plinthBotH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('block_plinth_base', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rPlinthTop), L.plinthTopH, 0.010 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('block_plinth_step', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const evalStumpRadius = (t) => {
    if (t < 0.22) {
      const k = 1 - t / 0.22;
      return L.rStumpMid + (L.rStumpBot * 1.08 - L.rStumpMid) * k * k;
    }
    const k = (t - 0.22) / 0.78;
    return L.rStumpMid + (L.rStumpTop - L.rStumpMid) * (0.35 * k + 0.65 * k * k);
  };

  const stumpProfile = [[0, 0]];
  const stumpRings = 10;
  for (let i = 0; i <= stumpRings; i++) {
    const t = i / stumpRings;
    const y = t * L.stumpH;
    const r = evalStumpRadius(t) * (1 + (i > 1 && i < stumpRings ? Math.sin(t * Math.PI * 3) * 0.018 : 0));
    stumpProfile.push([r, y]);
  }
  stumpProfile.push([L.rStumpTop - 0.012 * S, L.stumpH]);
  stumpProfile.push([0, L.stumpH]);

  const stumpGeo = makeLatheProfile(stumpProfile, 16, [1.04, 1.0, 0.96], 28);
  const stumpMesh = markNamedPart(makeMesh('block_oak_stump', stumpGeo, matBark));
  stumpMesh.position.set(0, L.stumpBaseY, 0);
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap + 0.004 * S, L.capH * 0.6],
    [L.rCap - 0.006 * S, L.capH],
    [0, L.capH]
  ], 16, [1.04, 1.0, 0.96], 26);
  const capMesh = markNamedPart(makeMesh('block_top_heartwood', capGeo, matHeartwood));
  capMesh.position.set(0, L.stumpTopY - 0.006 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const matGrainDecal = makeCanvasDecal('mat_block_grain_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.46;
    ctx2d.fillStyle = '#A67546';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();
    for (let r = maxR * 0.92; r > 8; r -= maxR * 0.11) {
      ctx2d.strokeStyle = r > maxR * 0.65 ? '#6B4322' : '#7E512B';
      ctx2d.lineWidth = r > maxR * 0.7 ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + 3, cy - 2, r, r * 0.94, 0.25, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 4;
    for (const [ax, ay, bx, by] of [
      [cx - 42, cy - 18, cx + 48, cy - 6],
      [cx - 28, cy + 20, cx + 34, cy + 12],
      [cx - 10, cy - 45, cx + 14, cy + 28]
    ]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, ay);
      ctx2d.lineTo(bx, by);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('block_top_grain', capMesh, matGrainDecal, [L.rCap * 1.72, L.rCap * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bolsterW, L.bolsterH, L.bolsterD, 0.018 * S, 2, smoothVal, 0.88
  ));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bolsterW + 0.016 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.8
  ));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * (L.rStumpTop * 0.72);
    const bolster = markNamedPart(makeMesh(`block_cradle_bolster_${side}`, bolsterGeo, matBark));
    bolster.position.set(bx, L.stumpTopY + L.bolsterH * 0.36, 0);
    bolster.rotation.z = sx * -0.14;
    animGroup.add(bolster);

    const bStrap = makeMesh(`block_bolster_strap_${side}`, strapGeo, matIron);
    bStrap.position.set(bx, L.stumpTopY + L.bolsterH * 0.62, 0);
    bStrap.rotation.z = sx * -0.14;
    animGroup.add(bStrap);
  }
  bolsterGeo.dispose();
  strapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + 0.38;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rInner = L.rStumpMid * 0.82;
    const rOuter = L.rStumpBot * 1.18;
    const rootPts = [
      [ca * rInner, L.stumpBaseY + L.stumpH * 0.24, sa * rInner],
      [ca * (rInner + rOuter) * 0.52, L.stumpBaseY + L.stumpH * 0.08, sa * (rInner + rOuter) * 0.52],
      [ca * rOuter, L.plinthH - 0.006 * S, sa * rOuter]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.056 * S, 0.048 * S, 0.028 * S], 8, 8, {
      profile: 'round', capEnds: true
    });
    const rootMesh = makeMesh(`block_root_buttress_${i + 1}`, rootGeo, matBark);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  const bandFracs = L.ironBandCount === 1
    ? [0.54]
    : (L.ironBandCount === 2 ? [0.28, 0.76] : [0.22, 0.52, 0.80]);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.8));

  bandFracs.forEach((frac, bIdx) => {
    const bandY = L.stumpBaseY + L.stumpH * frac;
    const bandH = 0.058 * S;
    const rBase = evalStumpRadius(frac);
    const rIn = rBase - 0.008 * S;
    const rOut = rBase + 0.016 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, -bandH * 0.5],
      [rOut, -bandH * 0.45],
      [rOut, bandH * 0.45],
      [rIn, bandH * 0.5],
      [rIn, -bandH * 0.5]
    ], 18, [1.04, 1.0, 0.96], 24));
    const bandMesh = markNamedPart(makeMesh(`block_iron_band_${bIdx + 1}`, bandGeo, matIron));
    bandMesh.position.set(0, bandY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const a = (ri / 6) * Math.PI * 2 + bIdx * 0.26;
      const rx = Math.cos(a) * (rOut + 0.003 * S) * 1.04;
      const rz = Math.sin(a) * (rOut + 0.003 * S) * 0.96;
      const riv = makeMesh(`block_band_${bIdx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(rx, bandY, rz);
      animGroup.add(riv);
    }

    const clasp = makeMesh(`block_band_${bIdx + 1}_clasp`, claspGeo, matIron);
    clasp.position.set(0, bandY, -(rOut + 0.006 * S) * 0.96);
    animGroup.add(clasp);
  });
  rivetGeo.dispose();
  claspGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const haulY = L.stumpBaseY + L.stumpH * 0.50;
  const rHaul = evalStumpRadius(0.50) * 1.04;

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const staple = makeMesh(`block_haul_staple_${side}`, stapleGeo, matIron);
    staple.position.set(sx * (rHaul + 0.008 * S), haulY, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`block_haul_ring_${side}`, ringGeo, matIron));
    ring.position.set(sx * (rHaul + 0.028 * S), haulY - 0.044 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    animGroup.add(ring);
  }
  stapleGeo.dispose();
  ringGeo.dispose();

  const plaquePts = [
    [-0.072 * S, 0.068 * S],
    [0.072 * S, 0.068 * S],
    [0.062 * S, -0.042 * S],
    [0, -0.088 * S],
    [-0.062 * S, -0.042 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    plaquePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const plaqueY = L.stumpBaseY + L.stumpH * 0.50;
  const plaqueZ = evalStumpRadius(0.50) * 0.96 + 0.012 * S;
  const plaqueMesh = markNamedPart(makeMesh('block_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_block_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.74);
    ctx2d.lineTo(w * 0.72, h * 0.26);
    ctx2d.moveTo(w * 0.72, h * 0.74);
    ctx2d.lineTo(w * 0.28, h * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('block_plaque_crest', plaqueMesh, matPlaqueDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cressetAng = 2.42;
  const cressetStartR = evalStumpRadius(0.64) * 0.92;
  const cressetEndR = evalStumpRadius(0.64) + 0.14 * S;
  const armP0 = [Math.cos(cressetAng) * cressetStartR, L.cressetY - 0.04 * S, Math.sin(cressetAng) * cressetStartR];
  const armP1 = [Math.cos(cressetAng) * cressetEndR, L.cressetY, Math.sin(cressetAng) * cressetEndR];
  makeStrutBetween('block_cresset_arm', armP0, armP1, [0.016 * S, 0.014 * S], matIron, {
    embed: 0.022 * S, radialSeg: 8, parent: animGroup
  });

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCresset * 0.48, 0.010 * S],
    [L.rCresset, 0.068 * S],
    [L.rCresset * 1.08, 0.088 * S],
    [L.rCresset * 0.88, 0.092 * S],
    [L.rCresset * 0.72, 0.036 * S],
    [0, 0.032 * S]
  ], 12, null, 24));
  const cupMesh = markNamedPart(makeMesh('block_ember_cresset', cupGeo, matIron));
  cupMesh.position.set(armP1[0], L.cressetY - 0.012 * S, armP1[2]);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rCresset * 0.62, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('block_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(armP1[0], L.cressetY + 0.052 * S, armP1[2]);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
  for (const [ci, ox, oy, oz] of [[1, 0.02, 0.016, 0.01], [2, -0.022, 0.014, -0.012], [3, 0.002, 0.022, -0.018]]) {
    const coal = makeMesh(`block_ember_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(armP1[0] + ox * S, L.cressetY + 0.058 * S + oy * S, armP1[2] + oz * S);
    coal.rotation.set(ci * 0.5, ci * 0.9, ci * 0.3);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const whetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.082 * S, 0.010 * S, 2, 2.4));
  const whetMesh = markNamedPart(makeMesh('block_whetstone', whetGeo, matStone));
  whetMesh.position.set(0.28 * S, L.plinthH + 0.020 * S, 0.22 * S);
  whetMesh.rotation.y = -0.52 + (rand() - 0.5) * 0.08;
  animGroup.add(whetMesh);
  whetGeo.dispose();

  const chainLinkGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
  const chainCoords = [
    [-0.26, 0.020, 0.21, 0.0, 0.4, 0.0],
    [-0.23, 0.022, 0.24, Math.PI * 0.46, 0.2, 0.1],
    [-0.19, 0.020, 0.26, 0.0, 0.8, 0.0],
    [-0.15, 0.022, 0.27, Math.PI * 0.48, -0.3, 0.1]
  ];
  chainCoords.forEach(([cx, cy, cz, rx, ry, rz], idx) => {
    const link = makeMesh(`block_floor_chain_${idx + 1}`, chainLinkGeo, matIron);
    link.position.set(cx * S, L.plinthH + cy * S, cz * S);
    link.rotation.set(rx, ry, rz);
    animGroup.add(link);
  });
  chainLinkGeo.dispose();

  if (L.hasLodgedAxe) {
    const axeGroup = new THREE.Group();
    axeGroup.name = 'lodged_axe_group';
    axeGroup.position.set(0.02 * S, L.stumpTopY + 0.005 * S, -0.01 * S);
    axeGroup.rotation.set(0.12, -0.28, -0.34);
    animGroup.add(axeGroup);

    const bladePts = [
      [-0.048 * S, -0.068 * S],
      [0.095 * S, -0.118 * S],
      [0.148 * S, -0.055 * S],
      [0.156 * S, 0.035 * S],
      [0.118 * S, 0.112 * S],
      [-0.048 * S, 0.058 * S],
      [-0.082 * S, 0.032 * S],
      [-0.082 * S, -0.032 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      bladePts, 0.026 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    const bladeMesh = markNamedPart(makeMesh('axe_blade_head', bladeGeo, matSteel));
    bladeMesh.position.set(0.015 * S, 0.038 * S, 0);
    axeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.125 * S, 0.054 * S, 0.012 * S, 2, 2.4));
    const collarMesh = makeMesh('axe_head_collar', collarGeo, matIron);
    collarMesh.position.set(-0.045 * S, 0.048 * S, 0);
    axeGroup.add(collarMesh);
    collarGeo.dispose();

    const haftPts = [
      [-0.045 * S, -0.018 * S, 0],
      [-0.052 * S, 0.16 * S, 0],
      [-0.038 * S, 0.38 * S, 0],
      [-0.056 * S, 0.62 * S, 0]
    ];
    const haftGeo = makeTaperedTube(haftPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.023 * S], 12, 10, {
      profile: 'round', capEnds: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matHeartwood));
    axeGroup.add(haftMesh);
    haftGeo.dispose();

    const gripPts = [
      [-0.042 * S, 0.34 * S, 0],
      [-0.048 * S, 0.46 * S, 0],
      [-0.054 * S, 0.56 * S, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.023 * S, 0.024 * S, 0.025 * S], 8, 10, {
      profile: 'round', capEnds: true
    });
    const gripMesh = makeMesh('axe_leather_grip', gripGeo, matLeather);
    axeGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0.008 * S],
      [0.032 * S, 0.026 * S],
      [0.018 * S, 0.046 * S],
      [0, 0.052 * S]
    ], 12, null, 24);
    const pommelMesh = makeMesh('axe_brass_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(-0.056 * S, 0.608 * S, 0);
    pommelMesh.rotation.z = 0.08;
    axeGroup.add(pommelMesh);
    pommelGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stumpTopY + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [0.28 * S, L.plinthH, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('weapon_mount', animGroup, [0.02 * S, L.stumpTopY + 0.005 * S, -0.01 * S], [0.12, -0.28, -0.34], {
    accepts: ['weapon_melee', 'tool']
  });

  addAutoCollider(plinthBotMesh, {
    name: 'col_block_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stumpMesh, {
    name: 'col_block_stump',
    type: 'capsule',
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