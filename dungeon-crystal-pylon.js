// Asset: dungeon_crystal_pylon | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped chiseled basalt plinth, 4 buttress piers, levitating faceted crystal core,
// dual orbital brass astrolabe rings, corner ember braziers, and carved rune decals.

export const meta = {
  id: 'dungeon_crystal_pylon',
  name: 'Dungeon Crystal Pylon',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'arcane_beacon', 'waypoint_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crystal', 'pylon', 'arcane', 'obelisk', 'prop', 'fantasy', 'light'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of levitating crystal spire for arcane aura or beam VFX',
    top_stack: 'Apex above upper focusing crown for floating quest signifiers or status VFX',
    slot_1: 'Front altar offering ledge for placing relics, keys, or rune stones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cyan',
      options: ['arcane_cyan', 'crimson_ritual', 'emerald_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pylonHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.0,
      max: 3.4,
      step: 0.1
    },
    hasRunicRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
      label: 'Arcane Cyan Pylon',
      values: {
        colorway: 'arcane_cyan',
        accentColor: '',
        pylonHeight: 2.6,
        hasRunicRings: true,
        hasCornerBraziers: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Crypt Waystone',
      values: {
        colorway: 'emerald_relic',
        accentColor: '',
        pylonHeight: 2.0,
        hasRunicRings: false,
        hasCornerBraziers: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Crimson Spire',
      values: {
        colorway: 'crimson_ritual',
        accentColor: '',
        pylonHeight: 3.4,
        hasRunicRings: true,
        hasCornerBraziers: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Night Beacon',
      values: {
        colorway: 'arcane_cyan',
        accentColor: '#00E5FF',
        pylonHeight: 2.8,
        hasRunicRings: true,
        hasCornerBraziers: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Orbital Emerald Obelisk',
      values: {
        colorway: 'emerald_relic',
        accentColor: '#FF9E2C',
        pylonHeight: 2.4,
        hasRunicRings: true,
        hasCornerBraziers: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'dungeon_rune_pedestal',
    'wall_mounted_brazier',
    'arcane_portal_arch',
    'dungeon_mana_shard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cyan', 'crimson_ritual', 'emerald_relic'], 'arcane_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pylonHeight = clamp(options.pylonHeight, 2.0, 3.4, 2.6);
  const hasRunicRings = options.hasRunicRings !== undefined ? Boolean(options.hasRunicRings) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pylonHeight, hasRunicRings, hasCornerBraziers, nightMode, scale: scaleVal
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
    arcane_cyan: {
      stone: '#6D7684',
      stoneDark: '#4B525E',
      iron: '#363D47',
      brass: '#D4A24C',
      crystal: '#00E5FF',
      coreInner: '#A8F6FF'
    },
    crimson_ritual: {
      stone: '#5E5862',
      stoneDark: '#3E3942',
      iron: '#2E2B33',
      brass: '#C98A3E',
      crystal: '#FF3B6B',
      coreInner: '#FFA6BC'
    },
    emerald_relic: {
      stone: '#66756D',
      stoneDark: '#44504A',
      iron: '#353F3B',
      brass: '#D8B254',
      crystal: '#36E28B',
      coreInner: '#B4FFDA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
  const crystalHex = resolveHex(accentColor, pal.crystal);
  const innerHex = resolveHex(accentColor, pal.coreInner);

  const S = scaleVal;
  const totalH = pylonHeight * S;
  const tier1H = 0.22 * S;
  const tier2H = 0.18 * S;
  const rPlinth1 = 0.78 * S;
  const rPlinth2 = 0.60 * S;
  const tier2TopY = tier1H + tier2H;

  const pedestalW = 0.74 * S;
  const pedestalH = 0.56 * S;
  const pedestalTopY = tier2TopY + pedestalH;

  const chamberBaseY = pedestalTopY;
  const crystalH = Math.max(0.72 * S, (totalH - pedestalTopY) * 0.64);
  const rCrystal = 0.19 * S;
  const crystalCenterY = chamberBaseY + (totalH - chamberBaseY) * 0.52;
  const crownY = chamberBaseY + (totalH - chamberBaseY) * 0.78;
  const crownTopY = crownY + 0.14 * S;

  const rButtressBot = 0.48 * S;
  const rButtressTop = 0.36 * S;
  const rRingOuter = 0.44 * S;
  const rRingInner = 0.32 * S;
  const rBrazier = 0.085 * S;

  const L = strictLayout({
    S,
    totalH,
    tier1H,
    tier2H,
    rPlinth1,
    rPlinth2,
    tier2TopY,
    pedestalW,
    pedestalH,
    pedestalTopY,
    chamberBaseY,
    crystalH,
    rCrystal,
    crystalCenterY,
    crownY,
    crownTopY,
    rButtressBot,
    rButtressTop,
    rRingOuter,
    rRingInner,
    rBrazier,
    hasRunicRings,
    hasCornerBraziers
  });

  const matStone = makeMat('mat_pylon_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_pylon_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_pylon_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pylon_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_pylon_crystal', 'emissive_core', {
    color: crystalHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCoreInner = makeMat('mat_pylon_core_inner', 'emissive_core', {
    color: innerHex,
    roughness: 0.10,
    metalness: 0.10,
    emissive: innerHex,
    emissiveIntensity: nightMode ? 1.75 : 0.38,
    dayEmissive: innerHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: innerHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matRuneGlow = makeMat('mat_pylon_rune_glow', 'emissive_core', {
    color: crystalHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.20 : 0.16,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
    const cHex = rHex(applied.accentColor, p.crystal);
    const iHex = rHex(applied.accentColor, p.coreInner);
    if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
    if (matByName.mat_pylon_stone_dark) matByName.mat_pylon_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_pylon_iron) matByName.mat_pylon_iron.color.set(p.iron);
    if (matByName.mat_pylon_brass) matByName.mat_pylon_brass.color.set(p.brass);
    if (matByName.mat_pylon_crystal) {
      matByName.mat_pylon_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_pylon_crystal, cHex, 0.26);
      setNightEmissive(matByName.mat_pylon_crystal, cHex, 1.45);
    }
    if (matByName.mat_pylon_core_inner) {
      matByName.mat_pylon_core_inner.color.set(iHex);
      setDayEmissive(matByName.mat_pylon_core_inner, iHex, 0.38);
      setNightEmissive(matByName.mat_pylon_core_inner, iHex, 1.75);
    }
    if (matByName.mat_pylon_rune_glow) {
      matByName.mat_pylon_rune_glow.color.set(cHex);
      setDayEmissive(matByName.mat_pylon_rune_glow, cHex, 0.16);
      setNightEmissive(matByName.mat_pylon_rune_glow, cHex, 1.20);
    }
  });

  const plinthGroup = makeGroup('pylon_plinth_group');
  animGroup.add(plinthGroup);

  const tier1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1, L.tier1H * 0.72],
    [L.rPlinth1 * 0.92, L.tier1H],
    [0, L.tier1H]
  ], 8)));
  const tier1Mesh = markNamedPart(makeMesh('pylon_plinth_tier1', tier1Geo, matStoneDark));
  tier1Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth2, 0],
    [L.rPlinth2, L.tier2H * 0.74],
    [L.rPlinth2 * 0.90, L.tier2H],
    [0, L.tier2H]
  ], 8)));
  const tier2Mesh = markNamedPart(makeMesh('pylon_plinth_tier2', tier2Geo, matStone));
  tier2Mesh.position.set(0, L.tier1H - 0.012 * S, 0);
  tier2Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pedestalW, L.pedestalH, L.pedestalW, 0.032 * S,
    { segments: 2, smoothness: roleProfile.smoothness || 2.45, taper: 0.86 }
  ));
  const pedestalMesh = markNamedPart(makeMesh('pylon_altar_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, L.tier2TopY + L.pedestalH * 0.5 - 0.014 * S, 0);
  plinthGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pedestalW * 0.90, 0.068 * S, L.pedestalW * 0.90, 0.016 * S, 2, 2.5
  ));
  const collarMesh = markNamedPart(makeMesh('pylon_pedestal_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.pedestalTopY - 0.022 * S, 0);
  plinthGroup.add(collarMesh);
  collarGeo.dispose();

  const emitterCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.26 * S, 0.05 * S],
    [0.19 * S, 0.11 * S],
    [0.13 * S, 0.07 * S],
    [0, 0.06 * S]
  ], lodSeg(12, 8)));
  const emitterCup = markNamedPart(makeMesh('pylon_emitter_basin', emitterCupGeo, matBrass));
  emitterCup.position.set(0, L.pedestalTopY - 0.006 * S, 0);
  plinthGroup.add(emitterCup);
  emitterCupGeo.dispose();

  const basinCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
  const basinCore = makeMesh('pylon_basin_focus_gem', basinCoreGeo, matRuneGlow, false);
  basinCore.scale.set(1.0, 0.55, 1.0);
  basinCore.position.set(0, L.pedestalTopY + 0.068 * S, 0);
  plinthGroup.add(basinCore);
  basinCoreGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_pylon_rune_tablet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = crystalHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.2);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.8);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.2);
    ctx2d.lineTo(w * 0.5, h * 0.8);
    ctx2d.moveTo(w * 0.34, h * 0.38);
    ctx2d.lineTo(w * 0.66, h * 0.38);
    ctx2d.moveTo(w * 0.34, h * 0.62);
    ctx2d.lineTo(w * 0.66, h * 0.62);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.20,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matTopSeal = makeCanvasDecal('mat_pylon_top_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363D47';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = crystalHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.24,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  for (const [fIdx, face] of ['+z', '-z', '+x', '-x'].entries()) {
    mountSurfaceDecal(`pylon_rune_tablet_${fIdx + 1}`, pedestalMesh, matRuneDecal, [0.24 * S, 0.28 * S], {
      face,
      surfaceOffset: 0.005 * S,
      parent: plinthGroup
    });
  }
  mountSurfaceDecal('pylon_top_rune_seal', collarMesh, matTopSeal, [L.pedestalW * 0.68, L.pedestalW * 0.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const upperGroup = makeGroup('pylon_upper_frame');
  animGroup.add(upperGroup);

  const buttressFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, 0],
    [0.08 * S, 0],
    [0.055 * S, (L.crownY - L.tier2TopY) * 0.55],
    [0.038 * S, L.crownY - L.tier2TopY + 0.04 * S],
    [-0.052 * S, L.crownY - L.tier2TopY + 0.04 * S],
    [-0.068 * S, (L.crownY - L.tier2TopY) * 0.45]
  ], 0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const capStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const pier = markNamedPart(makeMesh(`pylon_buttress_${i + 1}`, buttressFinGeo, matStoneDark));
    pier.position.set(cx * L.rButtressBot, L.tier2TopY - 0.02 * S, cz * L.rButtressBot);
    pier.rotation.y = -ang + Math.PI / 2;
    upperGroup.add(pier);

    makeStrutBetween(
      `pylon_buttress_brace_${i + 1}`,
      [cx * (L.rButtressBot * 0.92), L.pedestalTopY + 0.02 * S, cz * (L.rButtressBot * 0.92)],
      [cx * L.rButtressTop, L.crownY, cz * L.rButtressTop],
      [0.032 * S, 0.026 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: upperGroup }
    );

    makeStrutBetween(
      `pylon_crown_claw_${i + 1}`,
      [cx * L.rButtressTop, L.crownY + 0.01 * S, cz * L.rButtressTop],
      [cx * (L.rButtressTop * 0.62), L.crownTopY + 0.07 * S, cz * (L.rButtressTop * 0.62)],
      [0.028 * S, 0.014 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: upperGroup }
    );

    const rivet = makeMesh(`pylon_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(cx * (L.pedestalW * 0.56), L.pedestalTopY - 0.022 * S, cz * (L.pedestalW * 0.56));
    upperGroup.add(rivet);

    const capStud = makeMesh(`pylon_buttress_rune_${i + 1}`, capStudGeo, matRuneGlow, false);
    capStud.position.set(cx * (L.rButtressTop * 1.06), L.crownY + 0.02 * S, cz * (L.rButtressTop * 1.06));
    upperGroup.add(capStud);
  }
  buttressFinGeo.dispose();
  rivetGeo.dispose();
  capStudGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rButtressTop, 0.034 * S, 8, lodSeg(16, 12));
  const crownRing = markNamedPart(makeMesh('pylon_crown_ring', crownRingGeo, matIron));
  crownRing.rotation.x = Math.PI / 2;
  crownRing.position.set(0, L.crownY, 0);
  upperGroup.add(crownRing);
  crownRingGeo.dispose();

  const crownTrimGeo = new THREE.TorusGeometry(L.rButtressTop + 0.016 * S, 0.014 * S, 6, lodSeg(16, 12));
  const crownTrim = makeMesh('pylon_crown_brass_trim', crownTrimGeo, matBrass);
  crownTrim.rotation.x = Math.PI / 2;
  crownTrim.position.set(0, L.crownY + 0.026 * S, 0);
  upperGroup.add(crownTrim);
  crownTrimGeo.dispose();

  // Asymmetric forged-iron rune talisman hanging on front-left buttress (+X, +Z)
  const hookAng = Math.PI / 4;
  const hookX = Math.cos(hookAng) * (L.rButtressBot + 0.06 * S);
  const hookZ = Math.sin(hookAng) * (L.rButtressBot + 0.06 * S);
  makeStrutBetween(
    'pylon_talisman_arm',
    [Math.cos(hookAng) * (L.rButtressBot * 0.85), L.pedestalTopY + 0.34 * S, Math.sin(hookAng) * (L.rButtressBot * 0.85)],
    [hookX, L.pedestalTopY + 0.38 * S, hookZ],
    [0.016 * S, 0.012 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 6, parent: upperGroup }
  );
  makeStrutBetween(
    'pylon_talisman_chain',
    [hookX, L.pedestalTopY + 0.38 * S, hookZ],
    [hookX, L.pedestalTopY + 0.22 * S, hookZ],
    [0.008 * S, 0.008 * S],
    matBrass,
    { embed: 0.01 * S, radialSeg: 6, parent: upperGroup }
  );
  const censerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const censerMesh = markNamedPart(makeMesh('pylon_hanging_talisman', censerGeo, matBrass));
  censerMesh.scale.set(0.85, 1.35, 0.85);
  censerMesh.position.set(hookX, L.pedestalTopY + 0.18 * S, hookZ);
  upperGroup.add(censerMesh);
  censerGeo.dispose();

  if (L.hasCornerBraziers) {
    const brazierCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.55, 0],
      [L.rBrazier * 0.48, 0.08 * S],
      [L.rBrazier, 0.14 * S],
      [L.rBrazier * 0.86, 0.16 * S],
      [0, 0.12 * S]
    ], 8));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.58, 0)));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const bx = Math.cos(ang) * (L.rPlinth1 * 0.79);
      const bz = Math.sin(ang) * (L.rPlinth1 * 0.79);

      const cup = markNamedPart(makeMesh(`pylon_brazier_cup_${i + 1}`, brazierCupGeo, matIron));
      cup.position.set(bx, L.tier1H - 0.018 * S, bz);
      plinthGroup.add(cup);

      const ember = makeMesh(`pylon_brazier_ember_${i + 1}`, emberGeo, matRuneGlow, false);
      ember.position.set(bx, L.tier1H + 0.14 * S, bz);
      ember.rotation.set(0.25 * (i + 1), 0.6 * i, 0.18);
      plinthGroup.add(ember);
    }
    brazierCupGeo.dispose();
    emberGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.7 }
  }));

  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.5],
    [L.rCrystal * 0.72, -L.crystalH * 0.18],
    [L.rCrystal, L.crystalH * 0.10],
    [L.rCrystal * 0.64, L.crystalH * 0.32],
    [0, L.crystalH * 0.5]
  ], 6)));
  const spireMesh = markNamedPart(makeMesh('pylon_hero_crystal', spireGeo, matCrystal));
  spireMesh.userData.allowFloat = true;
  corePivot.add(spireMesh);
  spireGeo.dispose();

  const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.28],
    [L.rCrystal * 0.44, 0],
    [0, L.crystalH * 0.28]
  ], 6)));
  const innerCoreMesh = makeMesh('pylon_crystal_heart', innerCoreGeo, matCoreInner, false);
  innerCoreMesh.userData.allowFloat = true;
  corePivot.add(innerCoreMesh);
  innerCoreGeo.dispose();

  const claspRingGeo = new THREE.TorusGeometry(L.rCrystal * 1.06, 0.018 * S, 6, 6);
  const claspRing = markNamedPart(makeMesh('pylon_crystal_clasp', claspRingGeo, matBrass));
  claspRing.rotation.x = Math.PI / 2;
  claspRing.position.set(0, -L.crystalH * 0.06, 0);
  claspRing.userData.allowFloat = true;
  corePivot.add(claspRing);
  claspRingGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.14 * S],
    [0.048 * S, 0],
    [0, 0.18 * S]
  ], 5)));
  const shardSpecs = [
    { name: 'pylon_shard_l', pos: [0.24 * S, 0.16 * S, 0.06 * S], rot: [0.18, 0.4, -0.22] },
    { name: 'pylon_shard_r', pos: [-0.22 * S, -0.12 * S, -0.08 * S], rot: [-0.14, 1.1, 0.24] }
  ];
  for (const sp of shardSpecs) {
    const shard = makeMesh(sp.name, shardGeo, matCrystal);
    shard.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    shard.rotation.set(
      sp.rot[0] + (rand() - 0.5) * 0.08,
      sp.rot[1],
      sp.rot[2] + (rand() - 0.5) * 0.08
    );
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  if (L.hasRunicRings) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.crystalCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const ringOuterTilt = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt', { rot: [0.30, 0, 0.22] });

    const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.020 * S, 8, lodSeg(24, 16));
    const outerRingMesh = markNamedPart(makeMesh('pylon_outer_astrolabe', outerTorusGeo, matBrass));
    outerRingMesh.rotation.x = Math.PI / 2;
    outerRingMesh.userData.allowFloat = true;
    ringOuterTilt.add(outerRingMesh);
    outerTorusGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const node = makeMesh(`pylon_outer_node_${i + 1}`, nodeGeo, matRuneGlow, false);
      node.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
      node.userData.allowFloat = true;
      ringOuterTilt.add(node);
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.crystalCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -20, spinAxis: 'y' }
    }));
    const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt', { rot: [-0.42, 0.35, -0.26] });

    const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.014 * S, 6, lodSeg(20, 14));
    const innerRingMesh = markNamedPart(makeMesh('pylon_inner_astrolabe', innerTorusGeo, matIron));
    innerRingMesh.rotation.x = Math.PI / 2;
    innerRingMesh.userData.allowFloat = true;
    ringInnerTilt.add(innerRingMesh);
    innerTorusGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const node = makeMesh(`pylon_inner_node_${i + 1}`, nodeGeo, matBrass);
      node.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
      node.userData.allowFloat = true;
      ringInnerTilt.add(node);
    }
    nodeGeo.dispose();
  }

  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.pedestalTopY + 0.01 * S, L.pedestalW * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_pylon_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperGroup, corePivot], {
    name: 'col_pylon_spire',
    type: 'capsule',
    axis: 'y',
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