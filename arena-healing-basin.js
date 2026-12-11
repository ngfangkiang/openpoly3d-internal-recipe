// Asset: arena_healing_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted arena healing basin with hollow stone bowl, animated healing water, brass buttresses, optional sanctuary arch, and floating crystal core.
export const meta = {
  id: 'arena_healing_basin',
  name: 'Arena Healing Basin',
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
  affordances: ['placeable_floor', 'healing_station', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'dungeon', 'healing', 'basin', 'fountain', 'shrine', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    basin_center: 'Center of healing water surface for aura or status VFX emitters',
    top_stack: 'Apex above the healing core or arch crest for floating beacon VFX',
    front_entry: 'Front plinth step for offering pickups or small arena props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sanctuary_marble',
      options: ['sanctuary_marble', 'obsidian_colosseum', 'emerald_glade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasSanctuaryArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHealingCrystal: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sanctuary Marble Basin',
      values: { colorway: 'sanctuary_marble', accentColor: '', basinRadius: 0.62, hasSanctuaryArch: true, hasHealingCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arena Font',
      values: { colorway: 'obsidian_colosseum', accentColor: '', basinRadius: 0.48, hasSanctuaryArch: false, hasHealingCrystal: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Glade Shrine',
      values: { colorway: 'emerald_glade', accentColor: '', basinRadius: 0.80, hasSanctuaryArch: true, hasHealingCrystal: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nighttime Arcane Basin',
      values: { colorway: 'obsidian_colosseum', accentColor: '#00E5FF', basinRadius: 0.66, hasSanctuaryArch: true, hasHealingCrystal: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Crystal Well',
      values: { colorway: 'sanctuary_marble', accentColor: '#FF9E2C', basinRadius: 0.72, hasSanctuaryArch: false, hasHealingCrystal: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_flame_brazier',
    'stone_mana_obelisk',
    'colosseum_weapon_rack',
    'healing_elixir_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sanctuary_marble', 'obsidian_colosseum', 'emerald_glade'], 'sanctuary_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.48, 0.80, 0.62);
  const hasSanctuaryArch = options.hasSanctuaryArch !== undefined ? Boolean(options.hasSanctuaryArch) : true;
  const hasHealingCrystal = options.hasHealingCrystal !== undefined ? Boolean(options.hasHealingCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasSanctuaryArch, hasHealingCrystal, nightMode, scale: scaleVal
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
    sanctuary_marble: {
      stone: '#CFC9BC',
      stoneDark: '#59616E',
      brass: '#D4A24C',
      iron: '#3D4450',
      water: '#2CE6D2',
      crystal: '#00E5FF',
      petal: '#FFF6E5'
    },
    obsidian_colosseum: {
      stone: '#484F5B',
      stoneDark: '#2E333B',
      brass: '#C98A42',
      iron: '#282D35',
      water: '#FF7B47',
      crystal: '#FF9E2C',
      petal: '#FFE4C4'
    },
    emerald_glade: {
      stone: '#8D9889',
      stoneDark: '#4D584B',
      brass: '#CFA84E',
      iron: '#3E463F',
      water: '#34E89E',
      crystal: '#56FF9F',
      petal: '#F2FFE9'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sanctuary_marble;
  const energyHex = resolveHex(accentColor, pal.crystal);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinthBot = rBasin * 1.18;
  const rPlinthTop = rBasin * 0.92;
  const plinthBotH = 0.13 * S;
  const plinthTopH = 0.10 * S;
  const plinthY = plinthBotH + plinthTopH;
  const pedestalH = 0.46 * S;
  const rPedestalBase = rBasin * 0.50;
  const rPedestalWaist = rBasin * 0.34;
  const rPedestalCap = rBasin * 0.56;
  const bowlBaseY = plinthY + pedestalH - 0.03 * S;
  const bowlH = 0.36 * S;
  const bowlRimY = bowlBaseY + bowlH;
  const rBowlInner = rBasin * 0.80;
  const waterY = bowlRimY - 0.068 * S;
  const crystalY = bowlRimY + 0.34 * S;
  const rCrystal = 0.115 * S;
  const rHalo = 0.21 * S;
  const archTopY = bowlRimY + 0.88 * S;

  const L = strictLayout({
    S,
    rBasin,
    rPlinthBot,
    rPlinthTop,
    plinthBotH,
    plinthTopH,
    plinthY,
    pedestalH,
    rPedestalBase,
    rPedestalWaist,
    rPedestalCap,
    bowlBaseY,
    bowlH,
    bowlRimY,
    rBowlInner,
    waterY,
    crystalY,
    rCrystal,
    rHalo,
    archTopY,
    hasSanctuaryArch: hasSanctuaryArch ? 1 : 0,
    hasHealingCrystal: hasHealingCrystal ? 1 : 0
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_basin_slate', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.27,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWater = makeMat('mat_healing_water', 'emissive_core', {
    color: waterHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: waterHex,
    emissiveIntensity: nightMode ? 1.05 : 0.28,
    dayEmissive: waterHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: waterHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  registerMaterialEffect(matWater, {
    scrollUV: [0.03, 0.05],
    pulseHz: 0.55,
    pulseAmpRange: [0.35, 0.78]
  });

  const matCrystal = makeMat('mat_healing_crystal', 'emissive_core', {
    color: energyHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: energyHex,
    emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: energyHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: energyHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matCrystal, {
    pulseHz: 0.8,
    pulseAmpRange: [0.55, 1.0]
  });

  const matPetal = makeMat('mat_lotus_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.44,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sanctuary_marble;
    const cHex = rHex(applied.accentColor, p.crystal);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_slate) matByName.mat_basin_slate.color.set(p.stoneDark);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.petal);
    if (matByName.mat_healing_water) {
      matByName.mat_healing_water.color.set(wHex);
      setDayEmissive(matByName.mat_healing_water, wHex, 0.28);
      setNightEmissive(matByName.mat_healing_water, wHex, 1.05);
    }
    if (matByName.mat_healing_crystal) {
      matByName.mat_healing_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_healing_crystal, cHex, 0.38);
      setNightEmissive(matByName.mat_healing_crystal, cHex, 1.45);
    }
  });

  const radialOct = 8;
  const radialSmooth = lodSeg(24, 14);

  // 1. Primary: Stepped Octagonal Stone Plinth (Watertight Lathe)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot - 0.032 * S, L.plinthBotH],
    [0, L.plinthBotH]
  ], radialOct, null, 35));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_lower', plinthBotGeo, matStoneDark));
  plinthBotMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthY - 0.022 * S],
    [L.rPlinthTop - 0.028 * S, L.plinthY],
    [0, L.plinthY]
  ], radialOct, null, 35));
  const plinthTopMesh = markNamedPart(makeMesh('plinth_upper', plinthTopGeo, matStone));
  plinthTopMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  // 2. Primary: Sculpted Pedestal Column
  const pedestalGeo = makeLatheProfile([
    [0, L.plinthY - 0.016 * S],
    [L.rPedestalBase * 1.06, L.plinthY - 0.016 * S],
    [L.rPedestalBase * 1.06, L.plinthY + 0.05 * S],
    [L.rPedestalBase * 0.88, L.plinthY + 0.10 * S],
    [L.rPedestalWaist, L.plinthY + L.pedestalH * 0.48],
    [L.rPedestalWaist * 1.12, L.plinthY + L.pedestalH * 0.76],
    [L.rPedestalCap, L.plinthY + L.pedestalH * 0.94],
    [L.rPedestalCap * 0.96, L.plinthY + L.pedestalH + 0.02 * S],
    [0, L.plinthY + L.pedestalH + 0.02 * S]
  ], radialSmooth, null, 45);
  const pedestalMesh = markNamedPart(makeMesh('pedestal_column', pedestalGeo, matStone));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // Brass waist collar ring around pedestal
  const waistCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPedestalWaist + 0.014 * S, 0.024 * S, 8, radialSmooth));
  const waistCollar = markNamedPart(makeMesh('pedestal_brass_collar', waistCollarGeo, matBrass));
  waistCollar.rotation.x = Math.PI / 2;
  waistCollar.position.set(0, L.plinthY + L.pedestalH * 0.48, 0);
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  // 3. Primary: Hollow Sculpted Stone Basin Bowl (Watertight Concave Cavity)
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBaseY],
    [L.rPedestalCap * 0.88, L.bowlBaseY],
    [L.rBasin * 0.76, L.bowlBaseY + L.bowlH * 0.22],
    [L.rBasin * 0.94, L.bowlBaseY + L.bowlH * 0.58],
    [L.rBasin, L.bowlBaseY + L.bowlH * 0.82],
    [L.rBasin * 1.04, L.bowlRimY - 0.032 * S],
    [L.rBasin * 1.02, L.bowlRimY],
    [L.rBowlInner + 0.025 * S, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY - 0.028 * S],
    [L.rBowlInner * 0.92, L.bowlBaseY + L.bowlH * 0.45],
    [L.rBowlInner * 0.56, L.bowlBaseY + 0.075 * S],
    [0, L.bowlBaseY + 0.068 * S]
  ], radialSmooth, null, 38);
  const bowlMesh = markNamedPart(makeMesh('basin_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Brass Rim Band hugging upper lip of basin
  const rimBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBasin * 1.025, 0.022 * S, 8, radialSmooth));
  const rimBand = markNamedPart(makeMesh('basin_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlRimY - 0.026 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // 4. Primary: Rippled Healing Water Surface inside Hollow Bowl
  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.03 * S],
    [L.rBowlInner * 0.985, L.waterY - 0.03 * S],
    [L.rBowlInner * 0.985, L.waterY],
    [L.rBowlInner * 0.72, L.waterY + 0.008 * S],
    [L.rBowlInner * 0.50, L.waterY - 0.004 * S],
    [L.rBowlInner * 0.28, L.waterY + 0.011 * S],
    [L.rBowlInner * 0.12, L.waterY + 0.003 * S],
    [0, L.waterY + 0.014 * S]
  ], radialSmooth, null, 60);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Floating stylized lotus flower in water center (embedded slightly in water)
  const petalGeo = makeBeveledExtrude(
    [[0, 0], [0.036 * S, 0.045 * S], [0.018 * S, 0.115 * S], [0, 0.135 * S], [-0.018 * S, 0.115 * S], [-0.036 * S, 0.045 * S]],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const petal = makeMesh(`water_lotus_petal_${i + 1}`, petalGeo, matPetal, false);
    petal.position.set(Math.sin(ang) * 0.045 * S, L.waterY + 0.002 * S, Math.cos(ang) * 0.045 * S);
    petal.rotation.set(0.18, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 5. Secondary: 4 Cardinal Brass Buttress Scroll Struts + Rim Spouts + Chunky Rivets
  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.016 * S, 2, 2.4, 0.90));
  const spoutGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.plinthTopH + 0.06 * S, 0.095 * S, 0.014 * S, 1, 2.6));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const buttressPts = [
      [sinA * (L.rPedestalBase * 0.86), L.plinthY + 0.02 * S, cosA * (L.rPedestalBase * 0.86)],
      [sinA * (L.rPedestalWaist * 1.48), L.plinthY + L.pedestalH * 0.42, cosA * (L.rPedestalWaist * 1.48)],
      [sinA * (L.rBasin * 0.86), L.bowlBaseY + L.bowlH * 0.36, cosA * (L.rBasin * 0.86)],
      [sinA * (L.rBasin * 0.96), L.bowlRimY - 0.06 * S, cosA * (L.rBasin * 0.96)]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      buttressPts,
      [0.036 * S, 0.030 * S, 0.034 * S, 0.026 * S],
      14, 8, { profile: 'rect', aspect: 1.35, capEnds: true }
    ));
    const buttress = markNamedPart(makeMesh(`basin_buttress_${i + 1}`, buttressGeo, matBrass));
    animGroup.add(buttress);
    buttressGeo.dispose();

    const spout = makeMesh(`rim_clasp_${i + 1}`, spoutGeo, matIron);
    spout.position.set(sinA * (L.rBasin * 1.01), L.bowlRimY - 0.012 * S, cosA * (L.rBasin * 1.01));
    spout.rotation.y = ang;
    animGroup.add(spout);

    const gem = makeMesh(`rim_rune_gem_${i + 1}`, spoutGemGeo, matCrystal, false);
    gem.position.set(sinA * (L.rBasin * 1.075), L.bowlRimY - 0.008 * S, cosA * (L.rBasin * 1.075));
    gem.rotation.y = ang;
    animGroup.add(gem);

    const diagAng = ang + Math.PI / 4;
    const sinD = Math.sin(diagAng);
    const cosD = Math.cos(diagAng);
    const cornerStud = makeMesh(`plinth_corner_bollard_${i + 1}`, cornerPostGeo, matStoneDark);
    cornerStud.position.set(sinD * (L.rPlinthTop * 0.92), L.plinthBotH + (L.plinthTopH + 0.06 * S) * 0.5 - 0.01 * S, cosD * (L.rPlinthTop * 0.92));
    cornerStud.rotation.y = diagAng;
    animGroup.add(cornerStud);

    const rivet = makeMesh(`plinth_corner_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(sinD * (L.rPlinthTop * 0.92), L.plinthY + 0.052 * S, cosD * (L.rPlinthTop * 0.92));
    animGroup.add(rivet);
  }
  spoutGeo.dispose();
  spoutGemGeo.dispose();
  rivetGeo.dispose();
  cornerPostGeo.dispose();

  // 6. Tertiary Front Sanctuary Emblem Plaque + Back Drain Valve (Front & Back-3/4 Polish)
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.056 * S, 0.014 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('front_emblem_plaque', frontPlaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinthY + L.pedestalH * 0.48, L.rPedestalWaist + 0.058 * S);
  animGroup.add(frontPlaque);

  const matEmblemDecal = makeCanvasDecal('mat_healing_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(cx - 20, cy - 68, 40, 136);
    ctx2d.fillRect(cx - 68, cy - 20, 136, 40);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.24,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('front_healing_crest', frontPlaque, matEmblemDecal, [0.19 * S, 0.19 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 sculpted bronze drain valve plate + pull ring
  const rearPlaque = markNamedPart(makeMesh('rear_valve_plaque', frontPlaqueGeo, matStoneDark));
  rearPlaque.position.set(0, L.plinthY + L.pedestalH * 0.48, -(L.rPedestalWaist + 0.052 * S));
  animGroup.add(rearPlaque);
  frontPlaqueGeo.dispose();

  const valveRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.055 * S, 0.013 * S, 8, 16));
  const valveRing = makeMesh('rear_drain_ring', valveRingGeo, matBrass);
  valveRing.position.set(0, L.plinthY + L.pedestalH * 0.46, -(L.rPedestalWaist + 0.088 * S));
  animGroup.add(valveRing);
  valveRingGeo.dispose();

  // 7. Structure Knob 1: Optional Sanctuary Rear Archway + Keystone Finial
  let archMesh = null;
  if (hasSanctuaryArch) {
    const archSpanX = L.rBasin * 0.90;
    const archZ = -L.rBasin * 0.38;
    const archPts = [
      [-archSpanX, L.bowlRimY - 0.08 * S, archZ],
      [-archSpanX * 1.02, L.bowlRimY + 0.38 * S, archZ - 0.04 * S],
      [-archSpanX * 0.62, L.archTopY - 0.14 * S, archZ - 0.07 * S],
      [0, L.archTopY, archZ - 0.08 * S],
      [archSpanX * 0.62, L.archTopY - 0.14 * S, archZ - 0.07 * S],
      [archSpanX * 1.02, L.bowlRimY + 0.38 * S, archZ - 0.04 * S],
      [archSpanX, L.bowlRimY - 0.08 * S, archZ]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      archPts,
      [0.068 * S, 0.058 * S, 0.054 * S, 0.062 * S, 0.054 * S, 0.058 * S, 0.068 * S],
      28, 10, { profile: 'rect', aspect: 1.2, capEnds: true }
    ));
    archMesh = markNamedPart(makeMesh('sanctuary_arch', archGeo, matStone));
    animGroup.add(archMesh);
    archGeo.dispose();

    const archTrimGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [-archSpanX * 0.88, L.bowlRimY + 0.22 * S, archZ - 0.01 * S],
        [-archSpanX * 0.56, L.archTopY - 0.20 * S, archZ - 0.04 * S],
        [0, L.archTopY - 0.065 * S, archZ - 0.05 * S],
        [archSpanX * 0.56, L.archTopY - 0.20 * S, archZ - 0.04 * S],
        [archSpanX * 0.88, L.bowlRimY + 0.22 * S, archZ - 0.01 * S]
      ],
      0.018 * S, 20, 8, { capEnds: true }
    ));
    const archTrim = markNamedPart(makeMesh('sanctuary_arch_trim', archTrimGeo, matBrass));
    animGroup.add(archTrim);
    archTrimGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0.095 * S], [0.085 * S, 0.095 * S], [0.058 * S, -0.095 * S], [-0.058 * S, -0.095 * S]],
      0.13 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matBrass));
    keystone.position.set(0, L.archTopY + 0.01 * S, archZ - 0.08 * S);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const finial = makeMesh('arch_apex_crystal', finialGeo, matCrystal, false);
    finial.position.set(0, L.archTopY + 0.145 * S, archZ - 0.08 * S);
    finial.scale.set(0.85, 1.35, 0.85);
    animGroup.add(finial);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
      const collar = makeMesh(
        `arch_base_collar_${sx > 0 ? 'l' : 'r'}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.6)),
        matBrass
      );
      collar.position.set(sx * archSpanX, L.bowlRimY + 0.01 * S, archZ);
      animGroup.add(collar);

      makeStrutBetween(
        `arch_rear_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * archSpanX * 0.96, L.bowlRimY + 0.18 * S, archZ - 0.03 * S],
        [sx * L.rBasin * 0.72, L.bowlBaseY + L.bowlH * 0.40, -L.rBasin * 0.66],
        [0.022 * S, 0.026 * S],
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );
    }
  }

  // 8. Structure Knob 2: Optional Floating Healing Crystal Core on `core_pivot`
  if (hasHealingCrystal) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.rCrystal * 1.45],
      [L.rCrystal * 0.88, -L.rCrystal * 0.18],
      [L.rCrystal, L.rCrystal * 0.22],
      [0, L.rCrystal * 1.65]
    ], 6, null, 20));
    const crystalMesh = markNamedPart(makeMesh('healing_crystal_core', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloOffset = makeOffsetGroup(corePivot, 'core_halo_offset', { rot: [0.34, 0, 0.22] });
    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHalo, 0.015 * S, 8, radialSmooth));
    const haloMesh = markNamedPart(makeMesh('core_brass_halo', haloGeo, matBrass, false));
    haloMesh.userData.allowFloat = true;
    haloOffset.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const shard = makeMesh(`core_orbit_shard_${i + 1}`, shardGeo, matCrystal, false);
      shard.position.set(Math.sin(ang) * L.rHalo, 0, Math.cos(ang) * L.rHalo);
      shard.scale.set(0.65, 1.45, 0.65);
      shard.userData.allowFloat = true;
      haloOffset.add(shard);
    }
    shardGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('basin_center', animGroup, [0, L.waterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasSanctuaryArch ? L.archTopY + 0.22 * S : L.crystalY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.plinthBotH, L.rPlinthBot * 0.84], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh, pedestalMesh, bowlMesh], {
    name: 'col_basin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archMesh) {
    addAutoCollider(archMesh, {
      name: 'col_sanctuary_arch',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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