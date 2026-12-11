// Asset: wizard_lantern_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted gnarled wizard timber lantern post with carved rune stone plinth,
// wrought-iron scrollwork arms, crooked witch-hat swinging crystal lantern, and arcane rune sign.

export const meta = {
  id: 'wizard_lantern_post',
  name: 'Wizard Lantern Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'arcane_beacon', 'customizable_colorway'],
  sceneTags: ['wizard', 'lantern', 'lamp', 'post', 'fantasy', 'arcane', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the primary hanging crystal lantern for arcane sparks, moths, or light motes',
    top_stack: 'Stone plinth ledge beside the shaft for small potions, candles, or scrolls',
    slot_1: 'Side mounting bracket hook on the post shaft for hanging charms or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'astral_indigo',
      options: ['astral_indigo', 'emerald_grove', 'ember_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.90,
      min: 2.40,
      max: 3.60,
      step: 0.10
    },
    lanternCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasRuneSign: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Astral Wizard Lantern',
      values: { colorway: 'astral_indigo', accentColor: '', postHeight: 2.90, lanternCount: 1, hasRuneSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Grove Lamp',
      values: { colorway: 'emerald_grove', accentColor: '', postHeight: 2.40, lanternCount: 1, hasRuneSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Twin Citadel Post',
      values: { colorway: 'ember_citadel', accentColor: '', postHeight: 3.50, lanternCount: 2, hasRuneSign: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Arcane Beacon',
      values: { colorway: 'astral_indigo', accentColor: '#00E5FF', postHeight: 3.00, lanternCount: 1, hasRuneSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Grove Crossroads',
      values: { colorway: 'emerald_grove', accentColor: '#FF9E2C', postHeight: 3.20, lanternCount: 2, hasRuneSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_crystal_brazier',
    'floating_spellbook_pedestal',
    'runic_waystone_pillar',
    'hanging_apothecary_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['astral_indigo', 'emerald_grove', 'ember_citadel'], 'astral_indigo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.90);
  const lanternCount = clampInt(options.lanternCount, 1, 2, 1);
  const hasRuneSign = options.hasRuneSign !== undefined ? Boolean(options.hasRuneSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasRuneSign, nightMode, scale: scaleVal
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
    astral_indigo: {
      stone: '#6B7284', wood: '#5C4332', iron: '#323846', brass: '#D4A24C',
      glass: '#A4DCFA', crystal: '#00E5FF', rune: '#5CE1FF', signBg: '#242A44'
    },
    emerald_grove: {
      stone: '#727B74', wood: '#6E4C2E', iron: '#353E3A', brass: '#CFA049',
      glass: '#B8F2D6', crystal: '#4AF098', rune: '#7CFFAA', signBg: '#1E3A2D'
    },
    ember_citadel: {
      stone: '#6D6769', wood: '#5A3826', iron: '#38343A', brass: '#E2A84B',
      glass: '#FFE0A6', crystal: '#FF9E2C', rune: '#FFB74D', signBg: '#3D221C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.astral_indigo;
  const crystalHex = resolveHex(accentColor, pal.crystal);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthLowerH = 0.16 * S;
  const plinthUpperH = 0.34 * S;
  const plinthTopY = 0.50 * S;
  const rPlinthBot = 0.35 * S;
  const rPlinthMid = 0.24 * S;
  const rPlinthTop = 0.18 * S;
  const postTopY = totalH - 0.36 * S;
  const rPostBot = 0.105 * S;
  const rPostMid = 0.082 * S;
  const rPostTop = 0.066 * S;
  const armMountY = postTopY - 0.16 * S;
  const armReach = 0.56 * S;
  const hookY = postTopY + 0.02 * S;
  const lanternChainLen = 0.11 * S;
  const lanternHatH = 0.22 * S;
  const lanternBodyH = 0.28 * S;
  const lanternDropH = 0.08 * S;
  const rLanternBody = 0.125 * S;
  const signBarY = plinthTopY + (postTopY - plinthTopY) * 0.52;
  const signReach = 0.44 * S;
  const signW = 0.34 * S;
  const signH = 0.23 * S;
  const signThick = 0.032 * S;

  const L = strictLayout({
    S, totalH, plinthLowerH, plinthUpperH, plinthTopY,
    rPlinthBot, rPlinthMid, rPlinthTop,
    postTopY, rPostBot, rPostMid, rPostTop,
    armMountY, armReach, hookY,
    lanternChainLen, lanternHatH, lanternBodyH, lanternDropH, rLanternBody,
    signBarY, signReach, signW, signH, signThick,
    lanternCount, hasRuneSign
  });

  const evalShaftZ = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.plinthTopY) / Math.max(0.01, L.postTopY - L.plinthTopY)));
    return Math.sin(t * Math.PI * 1.15) * (-0.042 * S) + t * t * (0.022 * S);
  };
  const evalShaftR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.plinthTopY) / Math.max(0.01, L.postTopY - L.plinthTopY)));
    return L.rPostBot * (1 - t) + L.rPostTop * t;
  };

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_arcane_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCrystal = makeMat('mat_arcane_crystal', 'emissive_core', {
    color: crystalHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRuneGlow = makeMat('mat_plinth_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
    const cHex = rHex(applied.accentColor, p.crystal);
    const rGlowHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_arcane_brass) matByName.mat_arcane_brass.color.set(p.brass);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_arcane_crystal) {
      matByName.mat_arcane_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_arcane_crystal, cHex, 0.28);
      setNightEmissive(matByName.mat_arcane_crystal, cHex, 1.65);
    }
    if (matByName.mat_plinth_rune) {
      matByName.mat_plinth_rune.color.set(rGlowHex);
      setDayEmissive(matByName.mat_plinth_rune, rGlowHex, 0.18);
      setNightEmissive(matByName.mat_plinth_rune, rGlowHex, 1.35);
    }
  });

  // ---- 1. Carved Octagonal Stone Plinth ----
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthLowerH * 0.62],
    [L.rPlinthBot * 0.86, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_stone_base', plinthLowerGeo, matStone));
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.015 * S],
    [L.rPlinthMid, L.plinthLowerH - 0.015 * S],
    [L.rPlinthMid * 0.94, L.plinthTopY - 0.07 * S],
    [L.rPlinthTop, L.plinthTopY - 0.02 * S],
    [0, L.plinthTopY - 0.02 * S]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_stone_pedestal', plinthUpperGeo, matStone));
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthTopY - 0.055 * S],
    [L.rPlinthTop * 1.18, L.plinthTopY - 0.045 * S],
    [L.rPlinthTop * 1.22, L.plinthTopY + 0.012 * S],
    [L.rPlinthTop * 1.02, L.plinthTopY + 0.042 * S],
    [0, L.plinthTopY + 0.042 * S]
  ], 8)));
  const plinthCap = markNamedPart(makeMesh('plinth_stone_collar', plinthCapGeo, matStone));
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, 0],
    [0.024 * S, 0],
    [0.018 * S, 0.24 * S],
    [0, 0.27 * S],
    [-0.018 * S, 0.24 * S]
  ], 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const runeBarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6)));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const br = makeMesh(`plinth_iron_clamp_${i + 1}`, bracketGeo, matIron);
    br.position.set(Math.sin(ang) * (L.rPlinthMid * 0.92), L.plinthLowerH + 0.01 * S, Math.cos(ang) * (L.rPlinthMid * 0.92));
    br.rotation.y = ang;
    animGroup.add(br);

    const rv = makeMesh(`plinth_clamp_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * (L.rPlinthMid * 1.01), L.plinthLowerH + 0.21 * S, Math.cos(ang) * (L.rPlinthMid * 1.01));
    animGroup.add(rv);

    const runeAng = i * Math.PI * 0.5;
    const rune = makeMesh(`plinth_rune_inlay_${i + 1}`, runeBarGeo, matRuneGlow, false);
    rune.position.set(Math.sin(runeAng) * (L.rPlinthMid * 0.92), L.plinthLowerH + 0.14 * S, Math.cos(runeAng) * (L.rPlinthMid * 0.92));
    rune.rotation.y = runeAng;
    animGroup.add(rune);
  }
  bracketGeo.dispose();
  runeBarGeo.dispose();

  for (const [ci, cx, cz, cr, sy] of [
    [1, 0.29 * S, 0.18 * S, 0.075 * S, 0.62],
    [2, -0.27 * S, -0.21 * S, 0.062 * S, 0.58]
  ]) {
    const cobGeo = makeFaceted(makeSmoothBlob(cr, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.5, scaleX: 1.2, scaleY: sy, scaleZ: 1.0, seed: 11 + ci }));
    const cob = makeMesh(`plinth_cobble_${ci}`, cobGeo, matStone);
    cob.position.set(cx, cr * sy * 0.72, cz);
    cob.rotation.y = (rand() - 0.5) * 1.2;
    animGroup.add(cob);
    cobGeo.dispose();
  }

  // ---- 2. Gnarled Wizard Timber Shaft & Collars ----
  const shaftPts = [];
  const shaftRads = [];
  const shaftSteps = 10;
  for (let i = 0; i <= shaftSteps; i++) {
    const t = i / shaftSteps;
    const y = (L.plinthTopY - 0.04 * S) + t * (L.postTopY - L.plinthTopY + 0.06 * S);
    const z = evalShaftZ(y);
    const x = Math.sin(t * Math.PI * 2.0) * 0.014 * S;
    shaftPts.push([x, y, z]);
    shaftRads.push(evalShaftR(y));
  }
  const shaftGeo = makeTaperedTube(shaftPts, shaftRads, lodSeg(16, 10), lodSeg(10, 7), {
    profile: 'round', capEnds: true
  });
  const postShaft = markNamedPart(makeMesh('post_timber_shaft', shaftGeo, matWood));
  animGroup.add(postShaft);
  shaftGeo.dispose();

  const collarHeights = [
    L.plinthTopY + 0.14 * S,
    L.plinthTopY + (L.postTopY - L.plinthTopY) * 0.48,
    L.armMountY - 0.04 * S
  ];
  for (let i = 0; i < collarHeights.length; i++) {
    const cy = collarHeights[i];
    const cz = evalShaftZ(cy);
    const rBand = evalShaftR(cy) + 0.018 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S],
      [rBand, -0.036 * S],
      [rBand + 0.008 * S, 0],
      [rBand, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(12, 8)));
    const band = makeMesh(`post_iron_collar_${i + 1}`, bandGeo, matIron);
    band.position.set(0, cy, cz);
    animGroup.add(band);
    bandGeo.dispose();

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ra = (rIdx * Math.PI) * 0.5;
      const rv = makeMesh(`post_collar_rivet_${i + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ra) * (rBand + 0.008 * S), cy, cz + Math.cos(ra) * (rBand + 0.008 * S));
      animGroup.add(rv);
    }
  }

  // Spiral brass charm ribbon around lower shaft
  const ribbonPts = [];
  const ribbonStartY = L.plinthTopY + 0.22 * S;
  const ribbonEndY = L.plinthTopY + 0.92 * S;
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const y = ribbonStartY + t * (ribbonEndY - ribbonStartY);
    const ang = t * Math.PI * 3.6;
    const r = evalShaftR(y) + 0.009 * S;
    ribbonPts.push([Math.sin(ang) * r, y, evalShaftZ(y) + Math.cos(ang) * r]);
  }
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.010 * S, lodSeg(20, 12), 6, { profile: 'strap', aspect: 1.5 });
  const shaftRibbon = makeMesh('post_brass_spiral_wrap', ribbonGeo, matBrass);
  animGroup.add(shaftRibbon);
  ribbonGeo.dispose();

  // ---- 3. Crescent Moon Spire Finial ----
  const topZ = evalShaftZ(L.postTopY);
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.03 * S],
    [L.rPostTop * 1.42, -0.02 * S],
    [L.rPostTop * 1.18, 0.04 * S],
    [L.rPostTop * 0.55, 0.14 * S],
    [0.014 * S, 0.24 * S],
    [0, 0.26 * S]
  ], lodSeg(10, 8)));
  const finialSpire = markNamedPart(makeMesh('post_finial_spire', finialBaseGeo, matIron));
  finialSpire.position.set(0, L.postTopY, topZ);
  animGroup.add(finialSpire);
  finialBaseGeo.dispose();

  const crescentPts = [
    [0.00 * S, 0.00 * S],
    [0.065 * S, 0.022 * S],
    [0.095 * S, 0.078 * S],
    [0.072 * S, 0.138 * S],
    [0.028 * S, 0.165 * S],
    [0.048 * S, 0.118 * S],
    [0.052 * S, 0.072 * S],
    [0.024 * S, 0.036 * S],
    [-0.035 * S, 0.034 * S],
    [-0.068 * S, 0.084 * S],
    [-0.046 * S, 0.142 * S],
    [-0.088 * S, 0.110 * S],
    [-0.092 * S, 0.046 * S],
    [-0.052 * S, 0.006 * S]
  ];
  const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.022 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const finialCrescent = markNamedPart(makeMesh('post_finial_crescent', crescentGeo, matBrass));
  finialCrescent.position.set(0, L.postTopY + 0.21 * S, topZ);
  animGroup.add(finialCrescent);
  crescentGeo.dispose();

  const starOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const finialStar = makeMesh('post_finial_star_orb', starOrbGeo, matRuneGlow, false);
  finialStar.position.set(0, L.postTopY + 0.305 * S, topZ);
  animGroup.add(finialStar);
  starOrbGeo.dispose();

  // ---- 4. Cantilevered Scrollwork Arm(s) & Swinging Wizard Lantern(s) ----
  let primaryLanternPivot = null;
  let primaryCrystalCenterLocal = [0, -(L.lanternChainLen + L.lanternHatH + L.lanternBodyH * 0.5), 0];

  const buildLanternAssembly = (index, dir) => {
    const tag = index === 1 ? 'primary' : 'secondary';
    const armZ0 = evalShaftZ(L.armMountY);
    const armPts = [
      [0, L.armMountY, armZ0 - dir * 0.02 * S],
      [0, L.armMountY + 0.08 * S, armZ0 + dir * L.armReach * 0.32],
      [0, L.hookY + 0.09 * S, dir * L.armReach * 0.72],
      [0, L.hookY + 0.04 * S, dir * L.armReach * 0.96],
      [0, L.hookY, dir * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S], lodSeg(14, 10), 8, {
      profile: 'rect', capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const braceStartY = L.armMountY - 0.38 * S;
    const braceZ0 = evalShaftZ(braceStartY);
    const bracePts = [
      [0, braceStartY, braceZ0 - dir * 0.015 * S],
      [0, braceStartY + 0.14 * S, braceZ0 + dir * L.armReach * 0.24],
      [0, L.armMountY + 0.03 * S, dir * L.armReach * 0.44],
      [0, L.hookY + 0.06 * S, dir * L.armReach * 0.66]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.020 * S, 0.016 * S, 0.014 * S, 0.013 * S], lodSeg(12, 8), 7, {
      profile: 'round', capEnds: true
    });
    const braceMesh = makeMesh(`lantern_brace_${tag}`, braceGeo, matIron);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const scrollRing = makeMesh(`lantern_scroll_emblem_${tag}`, new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 14), matBrass);
    scrollRing.rotation.y = Math.PI * 0.5;
    scrollRing.position.set(0, L.armMountY - 0.08 * S, dir * L.armReach * 0.30);
    animGroup.add(scrollRing);

    const hookRing = makeMesh(`lantern_hook_eye_${tag}`, new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12), matIron);
    hookRing.rotation.y = Math.PI * 0.5;
    hookRing.position.set(0, L.hookY - 0.014 * S, dir * L.armReach);
    animGroup.add(hookRing);

    const swingPivotName = index === 1 ? 'lantern_swing_pivot' : 'lantern_2_swing_pivot';
    const swingPivot = markNamedPart(mountPivotAtLocal(swingPivotName, animGroup, [0, L.hookY - 0.018 * S, dir * L.armReach], {
      role: 'lantern_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.52 }
    }));
    if (index === 1) primaryLanternPivot = swingPivot;

    // Interlocking chain links bridging hook to lantern bail
    const linkGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
    const link1 = makeMesh(`lantern_chain_a_${tag}`, linkGeo, matIron);
    link1.position.set(0, -0.026 * S, 0);
    swingPivot.add(link1);
    const link2 = makeMesh(`lantern_chain_b_${tag}`, linkGeo, matIron);
    link2.rotation.y = Math.PI * 0.5;
    link2.position.set(0, -0.062 * S, 0);
    swingPivot.add(link2);
    linkGeo.dispose();

    const bailRing = makeMesh(`lantern_bail_ring_${tag}`, new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12), matBrass);
    bailRing.position.set(0, -0.095 * S, 0);
    swingPivot.add(bailRing);

    // Crooked Wizard-Hat Lantern Roof (6-sided stylized flared cap)
    const roofTopY = -L.lanternChainLen;
    const roofBotY = roofTopY - L.lanternHatH;
    const hatGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, roofBotY],
      [L.rLanternBody * 1.62, roofBotY],
      [L.rLanternBody * 1.56, roofBotY + 0.022 * S],
      [L.rLanternBody * 0.92, roofBotY + 0.068 * S],
      [L.rLanternBody * 0.48, roofBotY + 0.145 * S],
      [0.016 * S, roofTopY + 0.012 * S],
      [0, roofTopY + 0.016 * S]
    ], 6)));
    const hatMesh = markNamedPart(makeMesh(`lantern_wizard_hat_${tag}`, hatGeo, matIron));
    hatMesh.rotation.z = (index === 1 ? 0.045 : -0.045);
    swingPivot.add(hatMesh);
    hatGeo.dispose();

    const hatBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, roofBotY + 0.022 * S],
      [L.rLanternBody * 1.15, roofBotY + 0.026 * S],
      [L.rLanternBody * 1.06, roofBotY + 0.064 * S],
      [0, roofBotY + 0.064 * S]
    ], 6)));
    const hatBand = makeMesh(`lantern_hat_brass_band_${tag}`, hatBandGeo, matBrass);
    swingPivot.add(hatBand);
    hatBandGeo.dispose();

    // Hexagonal Lantern Frame Caps & Corner Mullions
    const bodyTopY = roofBotY + 0.008 * S;
    const bodyBotY = roofBotY - L.lanternBodyH;
    const topCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, bodyTopY - 0.028 * S],
      [L.rLanternBody * 1.06, bodyTopY - 0.028 * S],
      [L.rLanternBody * 1.12, bodyTopY],
      [0, bodyTopY]
    ], 6)));
    const topCap = makeMesh(`lantern_frame_top_${tag}`, topCapGeo, matIron);
    swingPivot.add(topCap);
    topCapGeo.dispose();

    const botCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, bodyBotY - L.lanternDropH],
      [0.016 * S, bodyBotY - L.lanternDropH * 0.55],
      [L.rLanternBody * 0.55, bodyBotY - 0.028 * S],
      [L.rLanternBody * 0.96, bodyBotY],
      [L.rLanternBody * 1.02, bodyBotY + 0.024 * S],
      [0, bodyBotY + 0.024 * S]
    ], 6)));
    const botCap = makeMesh(`lantern_frame_bot_${tag}`, botCapGeo, matBrass);
    swingPivot.add(botCap);
    botCapGeo.dispose();

    for (let m = 0; m < 6; m++) {
      const a = (m * Math.PI) / 3;
      const pTop = [Math.sin(a) * (L.rLanternBody * 1.02), bodyTopY - 0.014 * S, Math.cos(a) * (L.rLanternBody * 1.02)];
      const pBot = [Math.sin(a) * (L.rLanternBody * 0.90), bodyBotY + 0.014 * S, Math.cos(a) * (L.rLanternBody * 0.90)];
      const mullion = makeStrutBetween(`lantern_mullion_${tag}_${m + 1}`, pTop, pBot, 0.011 * S, matIron, {
        embed: 0.014 * S, radialSeg: 6
      });
      swingPivot.add(mullion);
    }

    // Recessed Faceted Glass Chamber
    const glassGeo = makeFaceted(makeLatheProfile([
      [0, bodyBotY + 0.022 * S],
      [L.rLanternBody * 0.78, bodyBotY + 0.022 * S],
      [L.rLanternBody * 0.88, bodyTopY - 0.024 * S],
      [0, bodyTopY - 0.024 * S]
    ], 6));
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_chamber_${tag}`, glassGeo, matGlass, false));
    swingPivot.add(glassMesh);
    glassGeo.dispose();

    // Arcane Floating Crystal Core
    const coreY = (bodyTopY + bodyBotY) * 0.5;
    const corePivotName = index === 1 ? 'core_pivot' : 'core_2_pivot';
    const corePivot = markNamedPart(mountPivotAtLocal(corePivotName, swingPivot, [0, coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    if (index === 1) primaryCrystalCenterLocal = [0, coreY, 0];

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.072 * S],
      [0.044 * S, -0.015 * S],
      [0.048 * S, 0.018 * S],
      [0, 0.082 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh(`lantern_arcane_crystal_${tag}`, crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreRing = makeMesh(`lantern_core_ring_${tag}`, new THREE.TorusGeometry(0.064 * S, 0.005 * S, 6, 14), matBrass, false);
    coreRing.rotation.set(0.45, 0.2, 0.35);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
  };

  buildLanternAssembly(1, 1);
  if (L.lanternCount >= 2) {
    buildLanternAssembly(2, -1);
  }

  // ---- 5. Optional Asymmetric Hanging Side Rune Sign (+X) ----
  if (L.hasRuneSign) {
    const signZ = evalShaftZ(L.signBarY);
    const barPts = [
      [-0.02 * S, L.signBarY, signZ],
      [L.signReach * 0.55, L.signBarY + 0.018 * S, signZ],
      [L.signReach, L.signBarY, signZ],
      [L.signReach + 0.045 * S, L.signBarY + 0.042 * S, signZ]
    ];
    const barGeo = makeTaperedTube(barPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.010 * S], lodSeg(10, 8), 6, {
      profile: 'round', capEnds: true
    });
    const signBar = markNamedPart(makeMesh('rune_sign_crossbar', barGeo, matIron));
    animGroup.add(signBar);
    barGeo.dispose();

    const signStrut = makeStrutBetween(
      'rune_sign_brace',
      [0.02 * S, L.signBarY - 0.16 * S, signZ],
      [L.signReach * 0.48, L.signBarY + 0.01 * S, signZ],
      0.011 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 6 }
    );
    animGroup.add(signStrut);

    const signCenterX = L.rPostMid + 0.04 * S + L.signW * 0.5;
    const signCenterY = L.signBarY - 0.08 * S - L.signH * 0.5;
    const signTopY = signCenterY + L.signH * 0.5;

    for (const [si, sxOff] of [[1, -L.signW * 0.32], [2, L.signW * 0.32]]) {
      const chainX = signCenterX + sxOff;
      const chain = makeStrutBetween(
        `rune_sign_chain_${si}`,
        [chainX, L.signBarY, signZ],
        [chainX, signTopY, signZ],
        0.008 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 6 }
      );
      animGroup.add(chain);

      const eye = makeMesh(`rune_sign_ring_${si}`, new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 10), matBrass);
      eye.position.set(chainX, signTopY + 0.008 * S, signZ);
      animGroup.add(eye);
    }

    const hw = L.signW * 0.5;
    const hh = L.signH * 0.5;
    const boardPts = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh * 0.65],
      [hw * 0.78, -hh],
      [-hw * 0.78, -hh],
      [-hw, -hh * 0.65]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, L.signThick, 0.006 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const signBoard = markNamedPart(makeMesh('rune_sign_board', boardGeo, matWood));
    signBoard.position.set(signCenterX, signCenterY, signZ);
    animGroup.add(signBoard);
    boardGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.016 * S, 0.024 * S, L.signThick + 0.012 * S, 0.005 * S, 1, 2.8));
    for (const [stIdx, syOff] of [[1, hh - 0.014 * S], [2, -hh + 0.024 * S]]) {
      const strap = makeMesh(`rune_sign_strap_${stIdx}`, strapGeo, matIron);
      strap.position.set(signCenterX, signCenterY + syOff, signZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_wizard_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = crystalHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.signBg;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + 14, h * 0.38, 28, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCANA', w * 0.5, h * 0.78, w - 44);
    }, {
      width: 256,
      height: 192,
      roughness: 0.42,
      metalness: 0.15,
      dayEmissive: crystalHex,
      dayEmissiveIntensity: 0.10,
      nightEmissive: crystalHex,
      nightEmissiveIntensity: 0.55,
      nightUseAccent: true
    });

    mountSurfaceDecal('rune_sign_decal_front', signBoard, matSignDecal, [L.signW * 0.80, L.signH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('rune_sign_decal_back', signBoard, matSignDecal, [L.signW * 0.80, L.signH * 0.68], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
  if (primaryLanternPivot) {
    addSocket('vfx_emitter', primaryLanternPivot, primaryCrystalCenterLocal, [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
    addAutoCollider(primaryLanternPivot, {
      name: 'col_lantern_head',
      type: 'capsule',
      parentNode: primaryLanternPivot,
      axis: 'y',
      layer: 'prop'
    });
  }
  addSocket('top_stack', animGroup, [0, L.plinthTopY + 0.042 * S, L.rPlinthTop * 0.82], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPostMid + 0.08 * S, L.signBarY, evalShaftZ(L.signBarY)], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper, postShaft, finialSpire], {
    name: 'col_lantern_post_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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