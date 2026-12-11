// Asset: mandrake | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Potted Magical Mandrake — vinyl_chibi articulated botanical root creature in a brass-banded terracotta alchemy pot.

export const meta = {
  id: 'mandrake',
  name: 'Potted Magical Mandrake',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harvestable_resource', 'customizable_colorway', 'interactive_pull'],
  sceneTags: ['mandrake', 'alchemy', 'herb', 'fantasy', 'botanical', 'creature', 'crafting', 'pot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside the terracotta pot rim for soil charms, fertilizer crystals, or status VFX',
    top_stack: 'Above the mandrake leafy crown for shriek rings, status icons, or dewdrop VFX',
    slot_1: 'Right-side brass pot ring for hanging potion vials or botanical name tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_herb',
      options: ['terracotta_herb', 'moonlit_alchemy', 'golden_ginger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    leafTier: {
      type: 'select',
      group: 'structure',
      default: 'lush_crown',
      options: ['sprout', 'lush_crown', 'blooming_berry']
    },
    pullAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Terracotta Mandrake',
      values: { colorway: 'terracotta_herb', accentColor: '', potWidth: 0.44, leafTier: 'lush_crown', pullAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Nestled Sprout',
      values: { colorway: 'golden_ginger', accentColor: '', potWidth: 0.34, leafTier: 'sprout', pullAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Blooming Mandrake',
      values: { colorway: 'terracotta_herb', accentColor: '', potWidth: 0.56, leafTier: 'blooming_berry', pullAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Mandrake',
      values: { colorway: 'moonlit_alchemy', accentColor: '#00E5FF', potWidth: 0.46, leafTier: 'blooming_berry', pullAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Uprooted Ginger Sprout',
      values: { colorway: 'golden_ginger', accentColor: '#FF3B6B', potWidth: 0.50, leafTier: 'sprout', pullAmount: 0.9, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alchemist_mortar_pestle',
    'glowing_mana_herb_bundle',
    'crystal_distillation_flask',
    'potted_glow_mushroom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, applyWarmVinylAO, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_herb', 'moonlit_alchemy', 'golden_ginger'], 'terracotta_herb');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.34, 0.56, 0.44);
  const leafTier = pick(options.leafTier, ['sprout', 'lush_crown', 'blooming_berry'], 'lush_crown');
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, leafTier, pullAmount, nightMode, scale: scaleVal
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
    terracotta_herb: {
      pot: '#B85A3A', potRim: '#9E482C', soil: '#4A3323', stone: '#7A828E',
      root: '#D8B284', rootDark: '#9A6F46', blush: '#FF8A80', iris: '#2E5B2E',
      leaf: '#469E4B', leafLight: '#76C45A', metal: '#D4A24C', strap: '#5A3A22',
      glow: '#FF9E2C', tagBg: '#FFF4DC', tagInk: '#4A2E16'
    },
    moonlit_alchemy: {
      pot: '#4E4764', potRim: '#3B3450', soil: '#312B3B', stone: '#687082',
      root: '#D4C7BA', rootDark: '#8F7F72', blush: '#E87CA8', iris: '#2A4D7A',
      leaf: '#2D8A7B', leafLight: '#52B8A6', metal: '#9AA6B8', strap: '#3E2E42',
      glow: '#00E5FF', tagBg: '#EAE6F4', tagInk: '#262038'
    },
    golden_ginger: {
      pot: '#D4BE9B', potRim: '#B99F79', soil: '#523824', stone: '#868077',
      root: '#E0AC5C', rootDark: '#A67232', blush: '#FF7E6B', iris: '#5E3A1E',
      leaf: '#68AD3E', leafLight: '#97D158', metal: '#E6B84C', strap: '#6E4726',
      glow: '#FF3B6B', tagBg: '#FFF6E5', tagInk: '#4A3114'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_herb;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPotTop = potWidth * 0.5 * S;
  const rPotBelly = rPotTop * 0.90;
  const rPotBase = rPotTop * 0.66;
  const potH = 0.34 * S;
  const rimH = 0.068 * S;
  const soilY = potH - 0.042 * S;
  const bandY = potH * 0.54;
  const maxPullLift = 0.22 * S;
  const pullLift = pullAmount * maxPullLift;
  const rBody = rPotTop * 0.56;
  const bodyH = 0.34 * S;
  const bodyCenterY = 0.145 * S;
  const bodyTopY = bodyCenterY + bodyH * 0.50;
  const rEye = 0.036 * S;
  const rBerry = 0.022 * S;
  const hasLushLeaves = leafTier === 'lush_crown' || leafTier === 'blooming_berry';
  const hasBerries = leafTier === 'blooming_berry';

  const L = strictLayout({
    S, rPotTop, rPotBelly, rPotBase, potH, rimH, soilY, bandY,
    maxPullLift, pullLift, rBody, bodyH, bodyCenterY, bodyTopY,
    rEye, rBerry, hasLushLeaves, hasBerries
  });

  const matPot = makeMat('mat_mandrake_pot', 'stone_mineral', {
    color: pal.pot, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matPotRim = makeMat('mat_mandrake_pot_rim', 'stone_mineral', {
    color: pal.potRim, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'stone', normalScale: 0.22
  });
  const matSoil = makeMat('mat_mandrake_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone', normalScale: 0.40
  });
  const matStone = makeMat('mat_mandrake_pebble', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matRoot = makeMat('mat_mandrake_root', 'organic_skin', {
    color: pal.root, roughness: 0.52, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.18,
    aoMode: 'warm'
  });
  const matRootDark = makeMat('mat_mandrake_root_dark', 'wood_natural', {
    color: pal.rootDark, roughness: 0.66, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.24
  });
  const matBlush = makeMat('mat_mandrake_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.44, metalness: 0.0
  });
  const matMouth = makeMat('mat_mandrake_mouth', 'organic_skin', {
    color: '#5C262E', roughness: 0.48, metalness: 0.0
  });
  const matTongue = makeMat('mat_mandrake_tongue', 'organic_skin', {
    color: '#E86A7A', roughness: 0.36, metalness: 0.0
  });
  const matLeaf = makeMat('mat_mandrake_leaf', 'primary_surface', {
    color: pal.leaf, roughness: 0.44, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.16,
    aoMode: 'warm'
  });
  const matLeafLight = makeMat('mat_mandrake_leaf_light', 'secondary_trim', {
    color: pal.leafLight, roughness: 0.42, metalness: 0.03,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_mandrake_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_mandrake_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.22
  });
  const matGlow = makeMat('mat_mandrake_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_herb;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mandrake_pot) matByName.mat_mandrake_pot.color.set(p.pot);
    if (matByName.mat_mandrake_pot_rim) matByName.mat_mandrake_pot_rim.color.set(p.potRim);
    if (matByName.mat_mandrake_soil) matByName.mat_mandrake_soil.color.set(p.soil);
    if (matByName.mat_mandrake_pebble) matByName.mat_mandrake_pebble.color.set(p.stone);
    if (matByName.mat_mandrake_root) matByName.mat_mandrake_root.color.set(p.root);
    if (matByName.mat_mandrake_root_dark) matByName.mat_mandrake_root_dark.color.set(p.rootDark);
    if (matByName.mat_mandrake_blush) matByName.mat_mandrake_blush.color.set(p.blush);
    if (matByName.mat_mandrake_leaf) matByName.mat_mandrake_leaf.color.set(p.leaf);
    if (matByName.mat_mandrake_leaf_light) matByName.mat_mandrake_leaf_light.color.set(p.leafLight);
    if (matByName.mat_mandrake_metal) matByName.mat_mandrake_metal.color.set(p.metal);
    if (matByName.mat_mandrake_strap) matByName.mat_mandrake_strap.color.set(p.strap);
    if (matByName.mat_mandrake_glow) {
      matByName.mat_mandrake_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mandrake_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_mandrake_glow, gHex, 1.45);
    }
  });

  // ---- 1. TERRACOTTA ALCHEMY POT & SOIL BED ----
  const potProfile = [
    [0, 0],
    [L.rPotBase * 0.96, 0],
    [L.rPotBase * 1.02, 0.018 * S],
    [L.rPotBase * 0.96, 0.042 * S],
    [L.rPotBelly * 0.94, L.potH * 0.42],
    [L.rPotBelly * 1.00, L.potH - L.rimH - 0.008 * S],
    [L.rPotTop * 0.94, L.potH - L.rimH * 0.5],
    [L.rPotTop * 0.84, L.potH - 0.006 * S],
    [L.rPotTop * 0.78, L.soilY - 0.025 * S],
    [0, L.soilY - 0.025 * S]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(26, 16), null, 34);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  const rimProfile = [
    [L.rPotBelly * 0.97, L.potH - L.rimH],
    [L.rPotTop * 1.04, L.potH - L.rimH + 0.010 * S],
    [L.rPotTop * 1.06, L.potH - L.rimH * 0.45],
    [L.rPotTop * 1.01, L.potH],
    [L.rPotTop * 0.88, L.potH],
    [L.rPotTop * 0.83, L.potH - 0.014 * S],
    [L.rPotTop * 0.83, L.potH - L.rimH],
    [L.rPotBelly * 0.97, L.potH - L.rimH]
  ];
  const rimGeo = makeLatheProfile(rimProfile, lodSeg(26, 16), null, 38);
  const rimMesh = markNamedPart(makeMesh('pot_rim', rimGeo, matPotRim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const bandR = L.rPotBelly * 0.965;
  const bandH = 0.036 * S;
  const bandProfile = [
    [bandR - 0.010 * S, L.bandY - bandH * 0.5],
    [bandR + 0.011 * S, L.bandY - bandH * 0.42],
    [bandR + 0.013 * S, L.bandY + bandH * 0.42],
    [bandR - 0.010 * S, L.bandY + bandH * 0.5]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(26, 16), null, 45));
  const bandMesh = markNamedPart(makeMesh('pot_brass_band', bandGeo, matMetal));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`pot_rivet_${i + 1}`, rivetGeo, matMetal);
    rv.position.set(Math.sin(ang) * (bandR + 0.014 * S), L.bandY, Math.cos(ang) * (bandR + 0.014 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const handleBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`pot_handle_boss_${tag}`, handleBossGeo, matMetal);
    boss.position.set(sx * (bandR + 0.008 * S), L.bandY, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`pot_handle_ring_${tag}`, handleRingGeo, matMetal));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.18;
    ring.position.set(sx * (bandR + 0.026 * S), L.bandY - 0.028 * S, 0);
    animGroup.add(ring);
  }
  handleBossGeo.dispose();
  handleRingGeo.dispose();

  // Front brass nameplate + high-contrast botanical canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.042 * S], [0.088 * S, 0.042 * S], [0.074 * S, -0.042 * S], [-0.074 * S, -0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('pot_front_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.bandY, bandR + 0.012 * S);
  plaqueMesh.rotation.x = -0.10;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_mandrake_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.leaf;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.30, 14, 7, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 + 10, h * 0.30, 12, 6, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.tagInk;
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MANDRAGORA', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });
  mountSurfaceDecal('pot_plaque_label', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Glowing alchemy rune gem centered beneath the front plaque
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const runeGem = markNamedPart(makeMesh('pot_rune_gem', runeGemGeo, matGlow, false));
  runeGem.position.set(0, L.bandY - 0.044 * S, bandR + 0.018 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // Back-3/4 storytelling detail: leather strap loop & wax alchemy seal on rear -Z
  const backStrapGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.022 * S, 0.008 * S, 1, 2.6);
  const backStrap = makeMesh('pot_back_strap', backStrapGeo, matStrap);
  backStrap.position.set(0, L.bandY - 0.018 * S, -(bandR + 0.010 * S));
  backStrap.rotation.x = 0.10;
  animGroup.add(backStrap);
  backStrapGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
  ], 12, null, 45));
  const sealMesh = makeMesh('pot_back_seal', sealGeo, matBlush);
  sealMesh.rotation.x = -Math.PI * 0.5 + 0.10;
  sealMesh.position.set(0, L.bandY - 0.036 * S, -(bandR + 0.018 * S));
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // Soil mound + embedded pebbles & mossy tufts
  const soilGeo = makeSmoothBlob(L.rPotTop * 0.86, {
    wSeg: 16, hSeg: 10, amp: 0.065, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0)));
  const pebbleCoords = [
    [0.54, 0.36, 1.05], [-0.52, 0.38, 0.90], [0.42, -0.48, 0.95], [-0.46, -0.42, 1.15], [0.08, -0.58, 0.85]
  ];
  for (const [idx, [px, pz, psc]] of pebbleCoords.entries()) {
    const peb = makeMesh(`pot_soil_pebble_${idx + 1}`, pebbleGeo, matStone);
    peb.scale.set(psc * 1.15, psc * 0.65, psc);
    peb.position.set(px * L.rPotTop, L.soilY + 0.024 * S, pz * L.rPotTop);
    peb.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.5);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const mossGeo = makeSmoothBlob(0.038 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.05, seed: 23
  });
  for (const [mIdx, [mx, mz]] of [[-0.56, 0.12], [0.52, -0.18], [-0.14, -0.56]].entries()) {
    const moss = makeMesh(`pot_moss_tuft_${mIdx + 1}`, mossGeo, matLeaf);
    moss.position.set(mx * L.rPotTop, L.soilY + 0.028 * S, mz * L.rPotTop);
    moss.rotation.y = rand() * Math.PI * 2;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // ---- 2. ARTICULATED MANDRAKE ROOT CREATURE (PRISMATIC PULL RIG) ----
  const mandrakePivot = markNamedPart(mountPivotAtLocal('mandrake_pivot', animGroup, [0, L.soilY, 0], {
    role: 'mandrake_pull',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxPullLift] },
    defaultOpenRatio: pullAmount
  }));
  const mandrakeOffset = makeOffsetGroup(mandrakePivot, 'mandrake_pull_offset', { pos: [0, L.pullLift, 0] });

  // Plump vinyl-chibi turnip/root torso-head
  const bodyProfile = [
    [0, L.bodyCenterY - L.bodyH * 0.52],
    [L.rBody * 0.52, L.bodyCenterY - L.bodyH * 0.44],
    [L.rBody * 0.94, L.bodyCenterY - L.bodyH * 0.22],
    [L.rBody * 1.02, L.bodyCenterY - L.bodyH * 0.02],
    [L.rBody * 0.92, L.bodyCenterY + L.bodyH * 0.20],
    [L.rBody * 0.80, L.bodyCenterY + L.bodyH * 0.36],
    [L.rBody * 0.54, L.bodyCenterY + L.bodyH * 0.48],
    [0, L.bodyTopY]
  ];
  const bodyGeo = applyWarmVinylAO(makeLatheProfile(bodyProfile, lodSeg(26, 16), [1.0, 1.0, 0.94], 32), 0.82, 1.04);
  const bodyMesh = markNamedPart(makeMesh('mandrake_body', bodyGeo, matRoot));
  mandrakeOffset.add(bodyMesh);
  bodyGeo.dispose();

  // Organic root-bark belly bands & glowing sap nodes on flanks
  for (const [rIdx, yFrac, radScale, tiltZ] of [[1, -0.22, 0.95, 0.08], [2, -0.06, 1.01, -0.06]]) {
    const ringPts = [];
    const ringR = L.rBody * radScale;
    const segs = 14;
    for (let j = 0; j < segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      ringPts.push([
        Math.sin(a) * ringR,
        L.bodyCenterY + L.bodyH * yFrac + Math.sin(a * 2 + rIdx) * 0.008 * S,
        Math.cos(a) * ringR * 0.94
      ]);
    }
    const barkRingGeo = makeTaperedTube(ringPts, 0.009 * S, 22, 7, { closed: true, profile: 'round' });
    const barkRing = makeMesh(`mandrake_bark_ring_${rIdx}`, barkRingGeo, matRootDark);
    barkRing.rotation.z = tiltZ;
    mandrakeOffset.add(barkRing);
    barkRingGeo.dispose();
  }

  const sapNodeGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [sIdx, sx, sy, sz] of [[1, 0.88, -0.08, 0.34], [2, -0.86, -0.14, 0.36], [3, 0.62, -0.10, -0.74], [4, -0.58, -0.02, -0.76]]) {
    const sap = makeMesh(`mandrake_sap_node_${sIdx}`, sapNodeGeo, matGlow, false);
    sap.position.set(sx * L.rBody, L.bodyCenterY + sy * L.bodyH, sz * L.rBody * 0.94);
    mandrakeOffset.add(sap);
  }
  sapNodeGeo.dispose();

  // Expressive vinyl-chibi face on front +Z
  const faceY = L.bodyCenterY + L.bodyH * 0.14;
  const faceZ = L.rBody * 0.86;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = buildStylizedEye(`mandrake_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.58,
      showLash: true
    });
    eye.group.position.set(sx * L.rBody * 0.38, faceY + 0.012 * S, faceZ * 0.92);
    eye.group.rotation.y = sx * 0.28;
    eye.group.rotation.x = -0.08;
    mandrakeOffset.add(eye.group);

    // Rosy blush cheek pad
    const blushGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45, seed: sx > 0 ? 3 : 5
    });
    const blush = makeMesh(`mandrake_blush_${tag}`, blushGeo, matBlush, false);
    blush.position.set(sx * L.rBody * 0.54, faceY - 0.028 * S, faceZ * 0.86);
    blush.rotation.y = sx * 0.44;
    mandrakeOffset.add(blush);
    blushGeo.dispose();

    // Expressive little root eyebrow
    const browGeo = makeTaperedTube([
      [sx * (L.rBody * 0.20), faceY + 0.056 * S, faceZ * 0.92],
      [sx * (L.rBody * 0.42), faceY + 0.068 * S + pullAmount * 0.008 * S, faceZ * 0.88],
      [sx * (L.rBody * 0.56), faceY + 0.054 * S, faceZ * 0.78]
    ], [0.007 * S, 0.009 * S, 0.005 * S], 10, 6);
    const brow = makeMesh(`mandrake_brow_${tag}`, browGeo, matRootDark);
    mandrakeOffset.add(brow);
    browGeo.dispose();
  }

  // Cute button nose
  const noseGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.95, seed: 9
  });
  const nose = makeMesh('mandrake_nose', noseGeo, matRootDark);
  nose.position.set(0, faceY - 0.012 * S, faceZ + 0.012 * S);
  mandrakeOffset.add(nose);
  noseGeo.dispose();

  // Playful open shriek/smile mouth + tiny tongue
  const mouthOpenScale = 0.72 + pullAmount * 0.55;
  const mouthGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.10, scaleY: mouthOpenScale, scaleZ: 0.42, seed: 13
  });
  const mouth = markNamedPart(makeMesh('mandrake_mouth', mouthGeo, matMouth, false));
  mouth.position.set(0, faceY - 0.052 * S, faceZ * 0.96);
  mandrakeOffset.add(mouth);
  mouthGeo.dispose();

  const tongueGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.62, scaleZ: 0.55, seed: 17
  });
  const tongue = makeMesh('mandrake_tongue', tongueGeo, matTongue, false);
  tongue.position.set(0, faceY - 0.062 * S, faceZ * 0.99);
  mandrakeOffset.add(tongue);
  tongueGeo.dispose();

  // Articulated stubby root arms (arm_l_pivot / arm_r_pivot)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, mandrakeOffset, [
      sx * L.rBody * 0.88,
      L.bodyCenterY + 0.012 * S,
      0.012 * S
    ], {
      role: `arm_${tag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-65, 45], z: sx > 0 ? [-25, 65] : [-65, 25] }
    }));
    const armLiftZ = sx * (0.28 + pullAmount * 0.62);
    const armSwingX = -0.22 - pullAmount * 0.38;
    const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { rot: [armSwingX, 0, armLiftZ] });

    const armGeo = makeTaperedTube([
      [-sx * 0.020 * S, 0, 0],
      [sx * 0.048 * S, -0.018 * S, 0.018 * S],
      [sx * 0.092 * S, -0.008 * S, 0.038 * S]
    ], [0.026 * S, 0.020 * S, 0.012 * S], 12, 8);
    const armMesh = makeMesh(`mandrake_arm_${tag}`, armGeo, matRoot);
    armOffset.add(armMesh);
    armGeo.dispose();

    // Two tiny root-finger twigs per hand
    for (const [fIdx, fy, fz] of [[1, 0.014, 0.010], [2, -0.014, 0.006]]) {
      const twigGeo = makeTaperedTube([
        [sx * 0.084 * S, -0.008 * S, 0.034 * S],
        [sx * 0.114 * S, (-0.008 + fy) * S, (0.046 + fz) * S]
      ], [0.008 * S, 0.003 * S], 6, 6);
      const twig = makeMesh(`mandrake_twig_${tag}_${fIdx}`, twigGeo, matRootDark);
      armOffset.add(twig);
      twigGeo.dispose();
    }
  }

  // Forked root legs & soil-anchored root tendrils (always embedded into soil at all pullAmount presets!)
  const soilDropLocal = -(L.pullLift + 0.045 * S);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const legGeo = makeTaperedTube([
      [sx * L.rBody * 0.34, L.bodyCenterY - L.bodyH * 0.32, 0.010 * S],
      [sx * L.rBody * 0.44, L.bodyCenterY - L.bodyH * 0.52, 0.024 * S],
      [sx * L.rBody * 0.38, Math.min(L.bodyCenterY - L.bodyH * 0.68, soilDropLocal * 0.45), 0.012 * S],
      [sx * L.rBody * 0.26, soilDropLocal, -0.006 * S]
    ], [0.034 * S, 0.026 * S, 0.017 * S, 0.008 * S], 14, 8);
    const legMesh = markNamedPart(makeMesh(`mandrake_root_leg_${tag}`, legGeo, matRoot));
    mandrakeOffset.add(legMesh);
    legGeo.dispose();
  }

  const tendrilSpecs = [
    [0.0, 0.02, 0.06, -0.04],
    [0.05, -0.05, 0.10, -0.08],
    [-0.06, -0.04, -0.09, -0.07],
    [0.03, 0.06, 0.05, 0.09]
  ];
  for (const [tIdx, [x0, z0, x1, z1]] of tendrilSpecs.entries()) {
    const tenGeo = makeTaperedTube([
      [x0 * S, L.bodyCenterY - L.bodyH * 0.36, z0 * S],
      [(x0 + x1) * 0.55 * S, soilDropLocal * 0.45, (z0 + z1) * 0.55 * S],
      [x1 * S, soilDropLocal, z1 * S]
    ], [0.012 * S, 0.008 * S, 0.004 * S], 10, 6);
    const tenMesh = makeMesh(`mandrake_tendril_${tIdx + 1}`, tenGeo, matRootDark);
    mandrakeOffset.add(tenMesh);
    tenGeo.dispose();
  }

  // ---- 3. ARTICULATED LEAFY BOTANICAL CROWN ----
  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', mandrakeOffset, [0, L.bodyTopY - 0.014 * S, 0], {
    role: 'crown_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
  }));
  const crownOffset = makeOffsetGroup(crownPivot, 'crown_offset', { rot: [-pullAmount * 0.08, 0, 0.04] });

  // Central calyx stem collar
  const calyxGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.046 * S, -0.010 * S],
    [0.052 * S, 0.012 * S],
    [0.036 * S, 0.036 * S],
    [0.024 * S, 0.054 * S],
    [0, 0.056 * S]
  ], 14, null, 36);
  const calyxMesh = markNamedPart(makeMesh('mandrake_calyx', calyxGeo, matLeaf));
  crownOffset.add(calyxMesh);
  calyxGeo.dispose();

  // Primary whorl of 5 sculpted arched botanical leaves + central midribs
  const leafCount = 5;
  const baseLeafLen = (leafTier === 'sprout' ? 0.165 : 0.215) * S;
  const baseLeafW = (leafTier === 'sprout' ? 0.095 : 0.120) * S;
  for (let i = 0; i < leafCount; i++) {
    const yaw = (i / leafCount) * Math.PI * 2 + 0.22;
    const spreadTilt = 0.62 + pullAmount * 0.14 + (rand() - 0.5) * 0.12;
    const len = baseLeafLen * (0.90 + rand() * 0.22);
    const w = baseLeafW * (0.92 + rand() * 0.16);

    const leafGroup = new THREE.Group();
    leafGroup.name = `mandrake_leaf_outer_${i + 1}_grp`;
    leafGroup.position.set(0, 0.022 * S, 0);
    leafGroup.rotation.set(0, yaw, 0);

    const bladeGeo = makeSubdividedSheet(w, len, 0.010 * S, {
      segX: 6, segY: 8,
      topWidthRatio: 0.14, bottomWidthRatio: 0.34,
      curveZ: 0.048 * S, slopeZ: 0.022 * S,
      wrapCurvX: 1.4, pleatAmp: 0.005 * S, pleatCount: 2,
      centered: false
    });
    const blade = makeMesh(`mandrake_leaf_outer_${i + 1}`, bladeGeo, i % 2 === 0 ? matLeaf : matLeafLight);
    blade.rotation.x = spreadTilt;
    leafGroup.add(blade);
    bladeGeo.dispose();

    const ribGeo = makeTaperedTube([
      [0, -0.006 * S, 0],
      [0, len * 0.48, 0.030 * S],
      [0, len * 0.90, 0.024 * S]
    ], [0.007 * S, 0.005 * S, 0.0025 * S], 8, 6);
    const rib = makeMesh(`mandrake_leaf_rib_${i + 1}`, ribGeo, matLeafLight);
    rib.rotation.x = spreadTilt;
    leafGroup.add(rib);
    ribGeo.dispose();

    crownOffset.add(leafGroup);
  }

  // Hero asymmetric accent: playful curled vine tendril leaning left (+X)
  const curlGeo = makeTaperedTube([
    [0.010 * S, 0.036 * S, 0],
    [0.042 * S, 0.115 * S, 0.014 * S],
    [0.088 * S, 0.162 * S, 0.006 * S],
    [0.105 * S, 0.140 * S, -0.016 * S],
    [0.082 * S, 0.122 * S, -0.012 * S]
  ], [0.008 * S, 0.0065 * S, 0.005 * S, 0.004 * S, 0.0025 * S], 16, 6);
  const curlMesh = markNamedPart(makeMesh('mandrake_hero_tendril', curlGeo, matLeafLight));
  crownOffset.add(curlMesh);
  curlGeo.dispose();

  // Secondary inner upright leaf whorl (lush_crown & blooming_berry)
  if (L.hasLushLeaves) {
    const innerCount = 4;
    for (let j = 0; j < innerCount; j++) {
      const yaw = (j / innerCount) * Math.PI * 2 + 0.65;
      const innerLen = 0.165 * S * (0.90 + rand() * 0.18);
      const innerW = 0.088 * S;
      const inGrp = new THREE.Group();
      inGrp.position.set(0, 0.034 * S, 0);
      inGrp.rotation.set(0, yaw, 0);

      const inGeo = makeSubdividedSheet(innerW, innerLen, 0.009 * S, {
        segX: 5, segY: 7,
        topWidthRatio: 0.16, bottomWidthRatio: 0.36,
        curveZ: 0.032 * S, slopeZ: 0.014 * S,
        wrapCurvX: 1.6, centered: false
      });
      const inLeaf = makeMesh(`mandrake_leaf_inner_${j + 1}`, inGeo, matLeafLight);
      inLeaf.rotation.x = 0.32 + pullAmount * 0.08;
      inGrp.add(inLeaf);
      inGeo.dispose();
      crownOffset.add(inGrp);
    }
  }

  // Glowing magical berry stalks (blooming_berry)
  if (L.hasBerries) {
    const berrySpecs = [
      [0.0, 0.23, 0.03, 1.05],
      [0.075, 0.19, -0.04, 0.90],
      [-0.070, 0.20, -0.02, 0.95]
    ];
    const berryGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rBerry, 1)));
    const capGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.004 * S], [0.018 * S, 0.014 * S], [0.008 * S, 0.016 * S], [0, 0.010 * S]
    ], 10);
    for (const [bIdx, [bx, by, bz, bsc]] of berrySpecs.entries()) {
      const stalkGeo = makeTaperedTube([
        [0, 0.038 * S, 0],
        [bx * 0.55 * S, by * 0.62 * S, bz * 0.55 * S],
        [bx * S, by * S, bz * S]
      ], [0.006 * S, 0.005 * S, 0.004 * S], 10, 6);
      const stalk = makeMesh(`mandrake_berry_stalk_${bIdx + 1}`, stalkGeo, matLeaf);
      crownOffset.add(stalk);
      stalkGeo.dispose();

      const cap = makeMesh(`mandrake_berry_cap_${bIdx + 1}`, capGeo, matLeaf);
      cap.position.set(bx * S, by * S - 0.006 * S, bz * S);
      crownOffset.add(cap);

      const berry = markNamedPart(makeMesh(`mandrake_glow_berry_${bIdx + 1}`, berryGeo, matGlow, false));
      berry.scale.setScalar(bsc);
      berry.position.set(bx * S, by * S + L.rBerry * 0.85 * bsc, bz * S);
      crownOffset.add(berry);
    }
    berryGeo.dispose();
    capGeo.dispose();
  }

  // ---- 4. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', crownOffset, [0, (L.hasBerries ? 0.27 : 0.22) * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(bandR + 0.045 * S), L.bandY - 0.038 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(potMesh, {
    name: 'col_pot_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mandrakeOffset, {
    name: 'col_mandrake_body',
    type: 'capsule',
    parentNode: mandrakeOffset,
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