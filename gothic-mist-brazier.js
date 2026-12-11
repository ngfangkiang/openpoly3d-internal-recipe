// Asset: gothic_mist_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic stone-and-iron standing mist brazier with flying buttress ribs, optional spire canopy, and animated mist vortex.
export const meta = {
  id: 'gothic_mist_brazier',
  name: 'Gothic Mist Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'mist_emitter', 'customizable_colorway'],
  sceneTags: ['gothic', 'brazier', 'mist', 'dungeon', 'lamp', 'arcane', 'lighting', 'cathedral'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of brazier hearth bowl for arcane embers, incense relics, or flame VFX',
    top_stack: 'Crown apex above the brazier bowl or spire finial for status VFX or floating sigils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_slate',
      options: ['cathedral_slate', 'cursed_amethyst', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hasSpireCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMistPlume: {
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
      label: 'Cathedral Mist Brazier',
      values: { colorway: 'cathedral_slate', accentColor: '', brazierHeight: 1.55, hasSpireCanopy: true, hasMistPlume: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Firebowl',
      values: { colorway: 'cathedral_slate', accentColor: '', brazierHeight: 1.15, hasSpireCanopy: false, hasMistPlume: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Beacon',
      values: { colorway: 'gilded_reliquary', accentColor: '', brazierHeight: 2.05, hasSpireCanopy: true, hasMistPlume: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Night Mist',
      values: { colorway: 'cursed_amethyst', accentColor: '#9B5CFF', brazierHeight: 1.65, hasSpireCanopy: true, hasMistPlume: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Reliquary Brazier',
      values: { colorway: 'gilded_reliquary', accentColor: '#00E5FF', brazierHeight: 1.45, hasSpireCanopy: false, hasMistPlume: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'iron_hanging_censer',
    'cathedral_stone_pillar',
    'arcane_rune_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeErodedVortexGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_slate', 'cursed_amethyst', 'gilded_reliquary'], 'cathedral_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.15, 2.05, 1.55);
  const hasSpireCanopy = options.hasSpireCanopy !== undefined ? Boolean(options.hasSpireCanopy) : true;
  const hasMistPlume = options.hasMistPlume !== undefined ? Boolean(options.hasMistPlume) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasSpireCanopy, hasMistPlume, nightMode, scale: scaleVal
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
    cathedral_slate:  { stone: '#68707D', iron: '#353B45', brass: '#C99B4E', coal: '#2A2B30', glow: '#4DE8D6', mist: '#8EF7EC' },
    cursed_amethyst:  { stone: '#4E4B5C', iron: '#282634', brass: '#9E85B8', coal: '#221E2A', glow: '#B85CFF', mist: '#D9A6FF' },
    gilded_reliquary: { stone: '#7C7468', iron: '#3B3532', brass: '#DFA94B', coal: '#2C2624', glow: '#FF9E2C', mist: '#FFD28A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
  const glowHex = resolveHex(accentColor, pal.glow);
  const mistHex = resolveHex(accentColor, pal.mist);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = totalH * 0.22;
  const shaftH = totalH * 0.44;
  const bowlH = totalH * 0.20;
  const bowlBaseY = plinthH + shaftH;
  const bowlRimY = bowlBaseY + bowlH;
  const bowlInnerY = bowlBaseY + bowlH * 0.56;
  const emberY = bowlInnerY + 0.045 * S;
  const spireH = totalH * 0.34;
  const spireTopY = bowlRimY + spireH;

  const rPlinth = 0.36 * S;
  const rShaft = 0.145 * S;
  const rBowl = 0.34 * S;
  const rRim = 0.38 * S;
  const rSpire = 0.068 * S;
  const rMedallion = 0.072 * S;
  const rMistBot = 0.15 * S;
  const rMistTop = 0.26 * S;
  const mistH = 0.44 * S;

  const L = strictLayout({
    S, totalH, plinthH, shaftH, bowlH, bowlBaseY, bowlRimY, bowlInnerY, emberY,
    spireH, spireTopY, rPlinth, rShaft, rBowl, rRim, rSpire, rMedallion,
    rMistBot, rMistTop, mistH, hasSpireCanopy, hasMistPlume
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matCoal = makeMat('mat_brazier_coal', 'primary_surface', {
    color: pal.coal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const mistCoreTex = makeVfxAlphaGradient('vertical_fade', {
    size: 128,
    wrap: 'repeat',
    steps: 4,
    seed: 19,
    colorRamp: [glowHex, mistHex, '#FFFFFF']
  });
  const mistHaloTex = makeVfxAlphaGradient('soft_smoke_puff', {
    size: 128,
    wrap: 'repeat',
    steps: 5,
    seed: 31,
    colorRamp: [glowHex, mistHex, '#EAFBFF']
  });

  const matMistCore = makeMat('mat_brazier_mist_core', 'emissive_core', {
    color: mistHex,
    map: mistCoreTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.22,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matMistHalo = makeMat('mat_brazier_mist_halo', 'glass_clear', {
    color: mistHex,
    map: mistHaloTex,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    roughness: 0.16,
    metalness: 0.04,
    renderOrder: 6,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 0.92 : 0.20,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  registerMaterialEffect(matMistCore, {
    scrollUV: [0.12, -0.32],
    pulseHz: 0.72,
    pulseAmpRange: [0.82, 1.18]
  });
  registerMaterialEffect(matMistHalo, {
    scrollUV: [-0.08, -0.24],
    pulseHz: 0.55,
    pulseAmpRange: [0.75, 1.25]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    const mHex = rHex(applied.accentColor, p.mist);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(gHex);
      setDayEmissive(matByName.mat_brazier_ember, gHex, 0.32);
      setNightEmissive(matByName.mat_brazier_ember, gHex, 1.45);
    }
    if (matByName.mat_brazier_mist_core) {
      matByName.mat_brazier_mist_core.color.set(mHex);
      setDayEmissive(matByName.mat_brazier_mist_core, gHex, 0.28);
      setNightEmissive(matByName.mat_brazier_mist_core, gHex, 1.15);
    }
    if (matByName.mat_brazier_mist_halo) {
      matByName.mat_brazier_mist_halo.color.set(mHex);
      setDayEmissive(matByName.mat_brazier_mist_halo, mHex, 0.20);
      setNightEmissive(matByName.mat_brazier_mist_halo, mHex, 0.92);
    }
  });

  const plinthGroup = [];
  const plinthPts = [
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.88, L.plinthH * 0.36],
    [L.rPlinth * 0.86, L.plinthH * 0.68],
    [L.rPlinth * 0.72, L.plinthH * 0.78],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthPts, 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGroup.push(plinthMesh);
  plinthGeo.dispose();

  const shaftPts = [
    [0, L.plinthH - 0.015 * S],
    [L.rShaft * 1.42, L.plinthH - 0.015 * S],
    [L.rShaft * 1.32, L.plinthH + L.shaftH * 0.14],
    [L.rShaft * 0.92, L.plinthH + L.shaftH * 0.28],
    [L.rShaft * 0.84, L.plinthH + L.shaftH * 0.54],
    [L.rShaft * 1.06, L.plinthH + L.shaftH * 0.76],
    [L.rShaft * 1.48, L.plinthH + L.shaftH * 0.92],
    [L.rShaft * 1.62, L.bowlBaseY + 0.025 * S],
    [0, L.bowlBaseY + 0.025 * S]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftPts, 8)));
  const shaftMesh = markNamedPart(makeMesh('brazier_pedestal_shaft', shaftGeo, matStone));
  shaftMesh.rotation.y = Math.PI / 8;
  animGroup.add(shaftMesh);
  plinthGroup.push(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rShaft * 1.24, -0.028 * S],
    [L.rShaft * 1.34, 0],
    [L.rShaft * 1.24, 0.028 * S],
    [0, 0.028 * S]
  ], 8));
  const midCollar = markNamedPart(makeMesh('brazier_shaft_collar', collarGeo, matBrass));
  midCollar.position.set(0, L.plinthH + L.shaftH * 0.50, 0);
  midCollar.rotation.y = Math.PI / 8;
  animGroup.add(midCollar);
  collarGeo.dispose();

  const ribProfile = [
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, L.shaftH * 0.26],
    [0.065 * S, L.shaftH * 0.52],
    [0.125 * S, L.shaftH * 0.84],
    [0.18 * S, L.shaftH + L.bowlH * 0.55],
    [0.11 * S, L.shaftH + L.bowlH * 0.72],
    [0.02 * S, L.shaftH + L.bowlH * 0.42],
    [-0.015 * S, L.shaftH * 0.80],
    [-0.015 * S, 0.02 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile, 0.044 * S, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.048 * S, 0.035 * S],
    [0.024 * S, 0.088 * S],
    [0, 0.135 * S]
  ], 6)));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rib = markNamedPart(makeMesh(`brazier_buttress_${i + 1}`, buttressGeo, matIron));
    rib.position.set(Math.sin(ang) * (L.rShaft * 0.78), L.plinthH * 0.82, Math.cos(ang) * (L.rShaft * 0.78));
    rib.rotation.y = ang;
    animGroup.add(rib);

    const fAng = ang + Math.PI / 4;
    const fx = Math.sin(fAng) * (L.rPlinth * 0.80);
    const fz = Math.cos(fAng) * (L.rPlinth * 0.80);
    const finial = makeMesh(`brazier_plinth_finial_${i + 1}`, finialGeo, matStone);
    finial.position.set(fx, L.plinthH * 0.66, fz);
    finial.rotation.set((rand() - 0.5) * 0.04, fAng, (rand() - 0.5) * 0.04);
    animGroup.add(finial);
  }
  buttressGeo.dispose();
  finialGeo.dispose();

  const bowlGroup = [];
  const bowlPts = [
    [0, L.bowlBaseY - 0.012 * S],
    [L.rShaft * 1.42, L.bowlBaseY - 0.012 * S],
    [L.rBowl * 0.76, L.bowlBaseY + L.bowlH * 0.18],
    [L.rBowl * 0.96, L.bowlBaseY + L.bowlH * 0.56],
    [L.rRim, L.bowlBaseY + L.bowlH * 0.88],
    [L.rRim * 1.03, L.bowlRimY],
    [L.rRim * 0.88, L.bowlRimY],
    [L.rBowl * 0.82, L.bowlInnerY + 0.04 * S],
    [L.rBowl * 0.58, L.bowlInnerY - 0.02 * S],
    [0, L.bowlInnerY - 0.03 * S]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, lodSeg(16, 12)));
  const bowlMesh = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGroup.push(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rRim * 1.045, -0.022 * S],
    [L.rRim * 1.065, 0],
    [L.rRim * 1.045, 0.022 * S],
    [L.rRim * 0.92, 0.022 * S],
    [L.rRim * 0.92, -0.022 * S],
    [0, -0.022 * S]
  ], lodSeg(16, 12)));
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.position.set(0, L.bowlRimY - 0.032 * S, 0);
  animGroup.add(rimBand);
  bowlGroup.push(rimBand);
  rimBandGeo.dispose();

  const prongProfile = [
    [-0.038 * S, 0],
    [0.038 * S, 0],
    [0.028 * S, 0.065 * S],
    [0.044 * S, 0.088 * S],
    [0, 0.145 * S],
    [-0.044 * S, 0.088 * S],
    [-0.028 * S, 0.065 * S]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongProfile, 0.022 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const px = Math.sin(ang) * (L.rRim * 0.95);
    const pz = Math.cos(ang) * (L.rRim * 0.95);
    const prong = makeMesh(`brazier_crown_prong_${i + 1}`, prongGeo, i % 2 === 0 ? matIron : matBrass);
    prong.position.set(px, L.bowlRimY - 0.015 * S, pz);
    prong.rotation.y = ang;
    prong.rotation.x = 0.16;
    animGroup.add(prong);

    const rAng = ang + Math.PI / 8;
    const rivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(rAng) * (L.rRim * 1.06), L.bowlRimY - 0.032 * S, Math.cos(rAng) * (L.rRim * 1.06));
    animGroup.add(rivet);
  }
  prongGeo.dispose();
  rivetGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const angA = (i * Math.PI) / 2;
    const angB = ((i + 1) * Math.PI) / 2;
    const angMid = (angA + angB) * 0.5;
    const rChain = L.rBowl * 0.94;
    const yTop = L.bowlBaseY + L.bowlH * 0.62;
    const ySag = L.bowlBaseY + L.bowlH * 0.10;
    const chainPts = [
      [Math.sin(angA) * rChain, yTop, Math.cos(angA) * rChain],
      [Math.sin(angA + 0.35) * (rChain * 0.98), yTop - 0.065 * S, Math.cos(angA + 0.35) * (rChain * 0.98)],
      [Math.sin(angMid) * (rChain * 0.96), ySag, Math.cos(angMid) * (rChain * 0.96)],
      [Math.sin(angB - 0.35) * (rChain * 0.98), yTop - 0.065 * S, Math.cos(angB - 0.35) * (rChain * 0.98)],
      [Math.sin(angB) * rChain, yTop, Math.cos(angB) * rChain]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.013 * S, 12, 6);
    const chainMesh = makeMesh(`brazier_chain_swag_${i + 1}`, chainGeo, matIron);
    animGroup.add(chainMesh);
    chainGeo.dispose();
  }

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rMedallion, -0.012 * S],
    [L.rMedallion * 1.06, 0],
    [L.rMedallion * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ], 16));
  const matSigilDecal = makeCanvasDecal('mat_brazier_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.44;
    ctx2d.fillStyle = '#252932';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx - Math.cos(a) * rad * 0.72, cy - Math.sin(a) * rad * 0.72);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.52);
    ctx2d.lineTo(cx + rad * 0.52, cy);
    ctx2d.lineTo(cx, cy + rad * 0.52);
    ctx2d.lineTo(cx - rad * 0.52, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const med = markNamedPart(makeMesh(`brazier_medallion_${tag}`, medallionGeo, matBrass));
    med.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
    med.position.set(0, L.plinthH * 0.52, sz * (L.rPlinth * 0.79));
    animGroup.add(med);
    mountSurfaceDecal(`brazier_sigil_${tag}`, med, matSigilDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  medallionGeo.dispose();

  const coalGeo = makeSmoothBlob(L.rBowl * 0.68, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const coalBed = markNamedPart(makeMesh('brazier_coal_bed', coalGeo, matCoal));
  coalBed.position.set(0, L.bowlInnerY + 0.015 * S, 0);
  animGroup.add(coalBed);
  coalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.8 }
  }));

  const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
  const heroCrystal = markNamedPart(makeMesh('brazier_ember_core', heroCrystalGeo, matEmber, false));
  heroCrystal.scale.set(0.85, 1.42, 0.85);
  heroCrystal.position.set(0, 0.055 * S, 0);
  corePivot.add(heroCrystal);
  heroCrystalGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + 0.25;
    const rDist = (0.115 + (i % 2) * 0.045) * S;
    const shard = makeMesh(`brazier_ember_shard_${i + 1}`, shardGeo, matEmber, false);
    shard.position.set(Math.cos(a) * rDist, (0.015 + (i % 3) * 0.012) * S, Math.sin(a) * rDist);
    shard.rotation.set(0.35 * i, a, 0.25 * (i % 2 ? 1 : -1));
    corePivot.add(shard);
  }
  shardGeo.dispose();

  if (L.hasSpireCanopy) {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const archPts = [
        [sx * (L.rRim * 0.90), L.bowlRimY - 0.02 * S, sz * (L.rRim * 0.90)],
        [sx * (L.rRim * 0.96), L.bowlRimY + L.spireH * 0.34, sz * (L.rRim * 0.96)],
        [sx * (L.rRim * 0.56), L.bowlRimY + L.spireH * 0.72, sz * (L.rRim * 0.56)],
        [sx * (L.rSpire * 0.65), L.bowlRimY + L.spireH * 0.90, sz * (L.rSpire * 0.65)]
      ];
      const archGeo = makeTaperedTube(archPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S], 14, 8);
      const archMesh = markNamedPart(makeMesh(`brazier_spire_arch_${i + 1}`, archGeo, matIron));
      animGroup.add(archMesh);
      bowlGroup.push(archMesh);
      archGeo.dispose();
    }

    const crownPts = [
      [0, L.bowlRimY + L.spireH * 0.80],
      [L.rSpire * 1.15, L.bowlRimY + L.spireH * 0.84],
      [L.rSpire * 1.35, L.bowlRimY + L.spireH * 0.90],
      [L.rSpire * 0.72, L.bowlRimY + L.spireH * 0.98],
      [L.rSpire * 0.28, L.spireTopY + 0.08 * S],
      [0, L.spireTopY + 0.14 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crownPts, 8)));
    const crownMesh = markNamedPart(makeMesh('brazier_spire_finial', crownGeo, matBrass));
    animGroup.add(crownMesh);
    bowlGroup.push(crownMesh);
    crownGeo.dispose();

    const dropRod = makeStrutBetween(
      'brazier_censer_stem',
      [0, L.bowlRimY + L.spireH * 0.84, 0],
      [0, L.bowlRimY + L.spireH * 0.56, 0],
      0.010 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    bowlGroup.push(dropRod);

    const censerOrbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.052 * S],
      [0.038 * S, -0.025 * S],
      [0.052 * S, 0],
      [0.038 * S, 0.028 * S],
      [0, 0.052 * S]
    ], 8)));
    const censerOrb = markNamedPart(makeMesh('brazier_hanging_censer', censerOrbGeo, matBrass));
    censerOrb.position.set(0, L.bowlRimY + L.spireH * 0.52, 0);
    animGroup.add(censerOrb);
    bowlGroup.push(censerOrb);
    censerOrbGeo.dispose();
  }

  if (L.hasMistPlume) {
    const mistPivot = markNamedPart(mountPivotAtLocal('mist_vortex_pivot', animGroup, [0, L.bowlInnerY + 0.05 * S, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.65 }
    }));

    const vortexGeo = makeErodedVortexGeo(L.rMistBot, L.rMistTop, L.mistH, {
      radialSeg: lodSeg(18, 12),
      heightSeg: 10,
      twistTurns: 1.35,
      waistPinch: 0.72,
      vfxFadeEnds: true
    });
    const mistPair = makeVolumetricShellPair('brazier_mist_vortex', vortexGeo, matMistCore, matMistHalo, {
      coreScale: 0.78,
      coreRenderOrder: 5,
      haloRenderOrder: 6
    });
    mistPair.coreMesh.userData.allowFloat = true;
    mistPair.haloMesh.userData.allowFloat = true;
    mistPair.group.position.set(0, L.mistH * 0.44, 0);
    mistPivot.add(mistPair.group);
    vortexGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a0 = (i * Math.PI * 2) / 3;
      const rW = (0.14 + i * 0.045) * S;
      const wPts = [
        [Math.cos(a0) * rW, 0.04 * S, Math.sin(a0) * rW],
        [Math.cos(a0 + 0.9) * (rW * 1.16), L.mistH * 0.36, Math.sin(a0 + 0.9) * (rW * 1.16)],
        [Math.cos(a0 + 1.8) * (rW * 0.92), L.mistH * 0.74, Math.sin(a0 + 1.8) * (rW * 0.92)]
      ];
      const wispGeo = makeTaperedTube(wPts, [0.012 * S, 0.024 * S, 0.006 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 0.45,
        vfxFadeEnds: true
      });
      const wisp = makeMesh(`brazier_mist_wisp_${i + 1}`, wispGeo, matMistCore, false);
      wisp.userData.allowFloat = true;
      mistPivot.add(wisp);
      wispGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.bowlInnerY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hasSpireCanopy ? L.spireTopY + 0.14 * S : L.bowlRimY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_brazier_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlGroup, {
    name: 'col_brazier_bowl',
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