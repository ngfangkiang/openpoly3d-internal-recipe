// Asset: glowing_mana_well | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized stone mana font with hollow luminous basin, runic stone arches, and levitating core crystal.
// Zeroed rest pose on core_pivot; day/night decoupled emissives; 2-pillar & 4-pillar structural variants.

export const meta = {
  id: 'glowing_mana_well',
  name: 'Glowing Mana Well',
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
  affordances: ['placeable_floor', 'mana_restore_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mana', 'well', 'arcane', 'shrine', 'magic', 'fountain', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glowing mana pool for floating relics, orbs, or spell VFX',
    top_stack: 'Apex of the stone arch crown for beacon VFX or familiar perch',
    slot_1: 'Front stone rim ledge for placing potions, chalices, or spellbooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cobalt',
      options: ['arcane_cobalt', 'eldritch_amethyst', 'verdant_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 2
    },
    hasFloatingCrystal: {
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
      label: 'Arcane Cobalt Well',
      values: { colorway: 'arcane_cobalt', accentColor: '', basinRadius: 0.68, pillarCount: 4, hasFloatingCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ruin Well',
      values: { colorway: 'verdant_sanctum', accentColor: '', basinRadius: 0.54, pillarCount: 2, hasFloatingCrystal: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Eldritch Font',
      values: { colorway: 'eldritch_amethyst', accentColor: '', basinRadius: 0.86, pillarCount: 4, hasFloatingCrystal: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Mana Surge',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', basinRadius: 0.72, pillarCount: 4, hasFloatingCrystal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Arch Sanctuary Well',
      values: { colorway: 'verdant_sanctum', accentColor: '#FF9E2C', basinRadius: 0.64, pillarCount: 2, hasFloatingCrystal: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'mana_potion_flask',
    'stone_dungeon_brazier',
    'enchanted_spell_tome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeShockwaveRingGeo, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cobalt', 'eldritch_amethyst', 'verdant_sanctum'], 'arcane_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.54, 0.86, 0.68);
  const pillarCount = clampInt(options.pillarCount, 2, 4, 4) >= 3 ? 4 : 2;
  const hasFloatingCrystal = options.hasFloatingCrystal !== undefined ? Boolean(options.hasFloatingCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, pillarCount, hasFloatingCrystal, nightMode, scale: scaleVal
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
    arcane_cobalt:     { stone: '#76808E', stoneDark: '#4D5562', brass: '#D4A24C', iron: '#383F49', moss: '#4C8F54', wood: '#8C5E36', mana: '#00E5FF', manaDeep: '#1B6FD6' },
    eldritch_amethyst: { stone: '#686475', stoneDark: '#423E4F', brass: '#C99B52', iron: '#2F2C38', moss: '#4A6E5C', wood: '#6E472D', mana: '#E040FB', manaDeep: '#7B2CBF' },
    verdant_sanctum:   { stone: '#868A82', stoneDark: '#595F56', brass: '#D9AE5B', iron: '#3E453D', moss: '#56A846', wood: '#9C6B3F', mana: '#38F29A', manaDeep: '#1E8E68' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
  const manaHex = resolveHex(accentColor, pal.mana);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinthOuter = rBasin + 0.24 * S;
  const rPlinthInner = rBasin + 0.11 * S;
  const plinthH1 = 0.095 * S;
  const plinthH2 = 0.085 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const basinH = 0.64 * S;
  const basinTopY = plinthTopY + basinH;
  const rBasinInner = rBasin * 0.74;
  const rPool = rBasinInner + 0.015 * S;
  const poolY = basinTopY - 0.105 * S;
  const rPillarRing = rBasin * 0.87;
  const pillarH = 1.12 * S;
  const pillarTopY = basinTopY + pillarH;
  const archApexY = pillarTopY + rBasin * 0.52;
  const crystalY = basinTopY + pillarH * 0.52;

  const L = strictLayout({
    S, rBasin, rPlinthOuter, rPlinthInner, plinthH1, plinthH2, plinthTopY,
    basinH, basinTopY, rBasinInner, rPool, poolY, rPillarRing, pillarH,
    pillarTopY, archApexY, crystalY, pillarCount, hasFloatingCrystal
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_well_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatherVal
  });
  const matStoneDark = makeMat('mat_well_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: weatherVal
  });
  const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_well_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_well_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.82, metalness: 0.02
  });
  const matWood = makeMat('mat_well_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matManaPool = makeMat('mat_mana_pool', 'emissive_core', {
    color: pal.manaDeep, roughness: 0.12, metalness: 0.16,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.38,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_mana_crystal', 'emissive_core', {
    color: manaHex, roughness: 0.10, metalness: 0.18,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.45,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_mana_halo', 'glass_clear', {
    color: manaHex, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
    emissive: manaHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.22,
    nightEmissive: manaHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerMaterialEffect(matManaPool, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matCrystal, { pulseHz: 0.9, pulseAmpRange: [0.88, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
    const mHex = rHex(applied.accentColor, p.mana);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
    if (matByName.mat_well_iron) matByName.mat_well_iron.color.set(p.iron);
    if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
    if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
    if (matByName.mat_mana_pool) {
      matByName.mat_mana_pool.color.set(p.manaDeep);
      setDayEmissive(matByName.mat_mana_pool, mHex, 0.38);
      setNightEmissive(matByName.mat_mana_pool, mHex, 1.35);
    }
    if (matByName.mat_mana_crystal) {
      matByName.mat_mana_crystal.color.set(mHex);
      setDayEmissive(matByName.mat_mana_crystal, mHex, 0.45);
      setNightEmissive(matByName.mat_mana_crystal, mHex, 1.55);
    }
    if (matByName.mat_mana_halo) {
      matByName.mat_mana_halo.color.set(mHex);
      setDayEmissive(matByName.mat_mana_halo, mHex, 0.22);
      setNightEmissive(matByName.mat_mana_halo, mHex, 0.95);
    }
  });

  const baseGroup = makeGroup('well_base_group');
  animGroup.add(baseGroup);

  // 1. Stepped Octagonal Stone Plinth
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthOuter, 0],
    [L.rPlinthOuter, L.plinthH1 * 0.78],
    [L.rPlinthOuter - 0.025 * S, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinth1Mesh = markNamedPart(makeMesh('well_plinth_lower', plinth1Geo, matStoneDark));
  plinth1Mesh.rotation.y = Math.PI / 8;
  baseGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1],
    [L.rPlinthInner, L.plinthH1],
    [L.rPlinthInner, L.plinthTopY - 0.02 * S],
    [L.rPlinthInner - 0.022 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinth2Mesh = markNamedPart(makeMesh('well_plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.rotation.y = Math.PI / 8;
  baseGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  // Front entry step (+Z directional anchor)
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.plinthH1 * 1.04, 0.28 * S, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const frontStep = markNamedPart(makeMesh('well_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.plinthH1 * 0.52, L.rPlinthOuter - 0.02 * S);
  baseGroup.add(frontStep);
  stepGeo.dispose();

  // 2. Hollow Sculpted Stone Well Basin
  const yBasinBot = L.plinthTopY - 0.015 * S;
  const yBasinFloor = L.plinthTopY + L.basinH * 0.36;
  const basinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, yBasinBot],
    [L.rBasin * 0.98, yBasinBot],
    [L.rBasin * 1.02, yBasinBot + 0.06 * S],
    [L.rBasin * 0.91, L.plinthTopY + L.basinH * 0.45],
    [L.rBasin * 0.95, L.basinTopY - 0.14 * S],
    [L.rBasin * 1.04, L.basinTopY - 0.09 * S],
    [L.rBasin * 1.04, L.basinTopY],
    [L.rBasinInner, L.basinTopY],
    [L.rBasinInner - 0.014 * S, L.basinTopY - 0.03 * S],
    [L.rBasinInner - 0.03 * S, yBasinFloor],
    [0, yBasinFloor]
  ], 12)));
  const basinMesh = markNamedPart(makeMesh('well_stone_basin', basinGeo, matStone));
  basinMesh.rotation.y = Math.PI / 12;
  baseGroup.add(basinMesh);
  basinGeo.dispose();

  // Brass waist hoop around basin
  const hoopGeo = new THREE.TorusGeometry(L.rBasin * 0.925, 0.022 * S, 8, 24);
  const hoopMesh = markNamedPart(makeMesh('well_brass_hoop', hoopGeo, matBrass));
  hoopMesh.rotation.x = Math.PI / 2;
  hoopMesh.position.set(0, L.plinthTopY + L.basinH * 0.48, 0);
  baseGroup.add(hoopMesh);
  hoopGeo.dispose();

  // 8 Chunky Stone Coping Blocks + Brass Clamps & Rivets
  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * (basinRadius / 0.68), 0.095 * S, 0.18 * S, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.112 * S, 0.195 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rCoping = L.rBasin * 0.90;
    const block = makeMesh(`well_coping_block_${i + 1}`, copingGeo, i % 2 === 0 ? matStone : matStoneDark);
    block.position.set(Math.sin(ang) * rCoping, L.basinTopY + 0.022 * S, Math.cos(ang) * rCoping);
    block.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
    baseGroup.add(block);

    const clampAng = (i / 8) * Math.PI * 2;
    const rClamp = L.rBasin * 0.915;
    const clampMesh = makeMesh(`well_rim_clamp_${i + 1}`, clampGeo, matBrass);
    clampMesh.position.set(Math.sin(clampAng) * rClamp, L.basinTopY + 0.018 * S, Math.cos(clampAng) * rClamp);
    clampMesh.rotation.y = clampAng;
    baseGroup.add(clampMesh);

    const rRiv = L.rBasin * 1.015;
    const riv = makeMesh(`well_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.sin(clampAng) * rRiv, L.basinTopY + 0.022 * S, Math.cos(clampAng) * rRiv);
    baseGroup.add(riv);
  }
  copingGeo.dispose(); clampGeo.dispose(); rivetGeo.dispose();

  // 3. Glowing Mana Pool & Ripple Ring
  const poolGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rPool * 0.28, 0.004 * S],
    [L.rPool * 0.55, 0.014 * S],
    [L.rPool * 0.80, 0.005 * S],
    [L.rPool, 0.008 * S],
    [L.rPool, -0.025 * S],
    [0, -0.025 * S]
  ], 24);
  const poolMesh = markNamedPart(makeMesh('water_surface', poolGeo, matManaPool, false));
  poolMesh.position.set(0, L.poolY, 0);
  baseGroup.add(poolMesh);
  poolGeo.dispose();

  const rippleGeo = makeShockwaveRingGeo(L.rPool * 0.36, L.rPool * 0.72, 0.018 * S, {
    radialSeg: 24, ringSeg: 4, waveCount: 6, waveAmp: 0.008 * S
  });
  const rippleMesh = makeMesh('well_mana_ripple', rippleGeo, matHalo, false);
  rippleMesh.position.set(0, L.poolY + 0.016 * S, 0);
  rippleMesh.userData.allowFloat = true;
  baseGroup.add(rippleMesh);
  rippleGeo.dispose();

  // 4. Front (+Z) Arcane Medallion Escutcheon, Canvas Decal & Brass Overflow Spout
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, 0.14 * S], [0.14 * S, 0.14 * S], [0.17 * S, 0.0],
      [0.12 * S, -0.15 * S], [0, -0.20 * S], [-0.12 * S, -0.15 * S], [-0.17 * S, 0.0]
    ],
    0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const frontBoss = markNamedPart(makeMesh('well_front_escutcheon', bossGeo, matStoneDark));
  frontBoss.position.set(0, L.plinthTopY + L.basinH * 0.50, L.rBasin * 0.935);
  baseGroup.add(frontBoss);
  bossGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_well_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * h * 0.12);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E0F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.22,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  mountSurfaceDecal('well_front_rune_seal', frontBoss, matRuneDecal, [0.22 * S, 0.22 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: baseGroup
  });

  // Back (-Z) Arcane Conduit Pipe & Brass Valve Wheel (Back-3/4 Polish)
  const conduitGeo = makeTaperedTube([
    [0, L.plinthTopY + 0.04 * S, -L.rBasin * 0.88],
    [0, L.plinthTopY + 0.06 * S, -L.rBasin * 1.08],
    [0, L.plinthTopY + L.basinH * 0.62, -L.rBasin * 1.08],
    [0, L.plinthTopY + L.basinH * 0.66, -L.rBasin * 0.88]
  ], [0.036 * S, 0.032 * S, 0.032 * S, 0.036 * S], 16, 10);
  const rearConduit = markNamedPart(makeMesh('well_rear_conduit', conduitGeo, matIron));
  baseGroup.add(rearConduit);
  conduitGeo.dispose();

  const valveRim = makeMesh('well_rear_valve_wheel', new THREE.TorusGeometry(0.085 * S, 0.015 * S, 8, 16), matBrass);
  valveRim.position.set(0, L.plinthTopY + L.basinH * 0.38, -L.rBasin * 1.135);
  baseGroup.add(valveRim);
  for (let s = 0; s < 2; s++) {
    const spoke = makeStrutBetween(
      `well_valve_spoke_${s + 1}`,
      [s === 0 ? -0.08 * S : 0, L.plinthTopY + L.basinH * 0.38 + (s === 1 ? -0.08 * S : 0), -L.rBasin * 1.135],
      [s === 0 ? 0.08 * S : 0, L.plinthTopY + L.basinH * 0.38 + (s === 1 ? 0.08 * S : 0), -L.rBasin * 1.135],
      0.011 * S, matBrass, { parent: baseGroup }
    );
    spoke.castShadow = true;
  }
  makeStrutBetween(
    'well_valve_stem',
    [0, L.plinthTopY + L.basinH * 0.38, -L.rBasin * 1.06],
    [0, L.plinthTopY + L.basinH * 0.38, -L.rBasin * 1.14],
    0.02 * S, matIron, { parent: baseGroup }
  );

  // 5. Hero Asymmetry: Left Mossy Crystal Outcrop (+X, +Z) & Right Oak Mana Bucket (-X, +Z)
  const moss1Geo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.1, seed: 11 });
  const mossLeft = markNamedPart(makeMesh('well_moss_clump_l', moss1Geo, matMoss));
  mossLeft.position.set(L.rBasin * 0.78, L.plinthTopY + 0.025 * S, L.rBasin * 0.62);
  baseGroup.add(mossLeft);
  moss1Geo.dispose();

  const shardSpecs = [
    { x: 0.76, z: 0.64, h: 0.24, r: 0.048, rx: 0.18, rz: -0.22 },
    { x: 0.85, z: 0.56, h: 0.17, r: 0.036, rx: -0.14, rz: -0.34 },
    { x: 0.70, z: 0.72, h: 0.14, r: 0.032, rx: 0.28, rz: 0.12 }
  ];
  shardSpecs.forEach((sp, idx) => {
    const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.02 * S],
      [sp.r * S, 0.02 * S],
      [sp.r * 0.82 * S, sp.h * 0.68 * S],
      [0, sp.h * S]
    ], 5)));
    const shard = makeMesh(`well_plinth_crystal_${idx + 1}`, shGeo, matCrystal, false);
    shard.position.set(L.rBasin * sp.x, L.plinthTopY + 0.01 * S, L.rBasin * sp.z);
    shard.rotation.set(sp.rx, idx * 0.9, sp.rz);
    baseGroup.add(shard);
    shGeo.dispose();
  });

  // Oak Mana Bucket resting on right-front plinth (-X, +Z)
  const bx = -L.rBasin * 0.76;
  const bz = L.rBasin * 0.68;
  const bucketGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.125 * S, 0.23 * S],
    [0.105 * S, 0.23 * S],
    [0.085 * S, 0.03 * S],
    [0, 0.03 * S]
  ], 12);
  const bucketMesh = markNamedPart(makeMesh('well_oak_bucket', bucketGeo, matWood));
  bucketMesh.position.set(bx, L.plinthTopY - 0.005 * S, bz);
  baseGroup.add(bucketMesh);
  bucketGeo.dispose();

  for (const [hi, hy, hr] of [[1, 0.065, 0.105], [2, 0.185, 0.121]]) {
    const bHoop = makeMesh(`well_bucket_hoop_${hi}`, new THREE.TorusGeometry(hr * S, 0.009 * S, 6, 16), matIron);
    bHoop.rotation.x = Math.PI / 2;
    bHoop.position.set(bx, L.plinthTopY + hy * S, bz);
    baseGroup.add(bHoop);
  }
  const bucketManaGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, -0.02 * S], [0, -0.02 * S]], 12);
  const bucketMana = makeMesh('well_bucket_mana', bucketManaGeo, matManaPool, false);
  bucketMana.position.set(bx, L.plinthTopY + 0.195 * S, bz);
  baseGroup.add(bucketMana);
  bucketManaGeo.dispose();

  // 6. Carved Stone Pillars & Crossing Arcane Arch Canopy (2 or 4 Pillars)
  const canopyGroup = makeGroup('well_canopy_group');
  animGroup.add(canopyGroup);

  const pillarAngles = L.pillarCount === 4
    ? [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25]
    : [Math.PI * 0.5, -Math.PI * 0.5];

  const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.12 * S, 0.21 * S, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.90 }));
  const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.pillarH - 0.16 * S, 0.145 * S, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
  const pilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.075 * S, 0.175 * S, 0.012 * S, 1, 3.0));
  const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.22 * S, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 1.12 }));
  const runeInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.pillarH * 0.42, 0.022 * S, 0.006 * S, 1, 2.8));

  const pillarTops = [];
  pillarAngles.forEach((ang, idx) => {
    const px = Math.sin(ang) * L.rPillarRing;
    const pz = Math.cos(ang) * L.rPillarRing;
    pillarTops.push([px, L.pillarTopY, pz]);

    const pBase = makeMesh(`well_pillar_base_${idx + 1}`, pilBaseGeo, matStoneDark);
    pBase.position.set(px, L.basinTopY + 0.03 * S, pz);
    pBase.rotation.y = ang;
    canopyGroup.add(pBase);

    const pShaft = markNamedPart(makeMesh(`well_pillar_shaft_${idx + 1}`, pilShaftGeo, matStone));
    pShaft.position.set(px, L.basinTopY + 0.06 * S + (L.pillarH - 0.16 * S) * 0.5, pz);
    pShaft.rotation.y = ang;
    canopyGroup.add(pShaft);

    const pCollar = makeMesh(`well_pillar_collar_${idx + 1}`, pilCollarGeo, matBrass);
    pCollar.position.set(px, L.basinTopY + L.pillarH * 0.50, pz);
    pCollar.rotation.y = ang;
    canopyGroup.add(pCollar);

    const pCap = makeMesh(`well_pillar_cap_${idx + 1}`, pilCapGeo, matStoneDark);
    pCap.position.set(px, L.pillarTopY - 0.035 * S, pz);
    pCap.rotation.y = ang;
    canopyGroup.add(pCap);

    const rRune = L.rPillarRing + 0.068 * S;
    const pRune = makeMesh(`well_pillar_rune_${idx + 1}`, runeInlayGeo, matCrystal, false);
    pRune.position.set(Math.sin(ang) * rRune, L.basinTopY + L.pillarH * 0.50, Math.cos(ang) * rRune);
    pRune.rotation.y = ang;
    canopyGroup.add(pRune);

    if (L.pillarCount === 4) {
      const brazGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.095 * S, 0.08 * S], [0.075 * S, 0.08 * S], [0.045 * S, 0.03 * S], [0, 0.03 * S]
      ], 8);
      const brazier = makeMesh(`well_pillar_brazier_${idx + 1}`, brazGeo, matIron);
      brazier.position.set(px, L.pillarTopY + 0.015 * S, pz);
      canopyGroup.add(brazier);
      brazGeo.dispose();

      const ember = makeMesh(`well_pillar_ember_${idx + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0))), matCrystal, false);
      ember.position.set(px, L.pillarTopY + 0.095 * S, pz);
      canopyGroup.add(ember);
    }
  });
  pilBaseGeo.dispose(); pilShaftGeo.dispose(); pilCollarGeo.dispose(); pilCapGeo.dispose(); runeInlayGeo.dispose();

  // Arched Ribs Connecting Opposing Pillars
  const archPairs = L.pillarCount === 4 ? [[0, 2], [1, 3]] : [[0, 1]];
  archPairs.forEach(([iA, iB], aIdx) => {
    const pA = pillarTops[iA];
    const pB = pillarTops[iB];
    const midY = L.archApexY;
    const ribPts = [
      [pA[0], pA[1] - 0.04 * S, pA[2]],
      [pA[0] * 0.68, pA[1] + (midY - pA[1]) * 0.64, pA[2] * 0.68],
      [0, midY, 0],
      [pB[0] * 0.68, pB[1] + (midY - pB[1]) * 0.64, pB[2] * 0.68],
      [pB[0], pB[1] - 0.04 * S, pB[2]]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.072 * S, 0.062 * S, 0.068 * S, 0.062 * S, 0.072 * S], 18, 8, { profile: 'rect', aspect: 1.15 });
    const ribMesh = markNamedPart(makeMesh(`well_arch_rib_${aIdx + 1}`, ribGeo, matStone));
    canopyGroup.add(ribMesh);
    ribGeo.dispose();
  });

  // Apex Keystone Crown & Spire Finial
  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.06 * S],
    [0.14 * S, -0.03 * S],
    [0.16 * S, 0.04 * S],
    [0.11 * S, 0.11 * S],
    [0.05 * S, 0.22 * S],
    [0, 0.32 * S]
  ], 8)));
  const crownMesh = markNamedPart(makeMesh('well_arch_keystone', crownGeo, matBrass));
  crownMesh.position.set(0, L.archApexY, 0);
  canopyGroup.add(crownMesh);
  crownGeo.dispose();

  // 7. Floating Mana Core Crystal & Astrolabe Ring (Zeroed Rest Pose core_pivot)
  if (L.hasFloatingCrystal) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.26 * S],
      [0.115 * S, -0.04 * S],
      [0.13 * S, 0.06 * S],
      [0, 0.30 * S]
    ], 6)));
    const heroCrystal = markNamedPart(makeMesh('beacon_core', crystalGeo, matCrystal, false));
    heroCrystal.userData.allowFloat = true;
    corePivot.add(heroCrystal);
    crystalGeo.dispose();

    const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.09 * S], [0.042 * S, 0], [0, 0.11 * S]
    ], 5)));
    for (const [si, sx, sy, sz, rz] of [[1, 0.17, -0.04, 0.05, -0.32], [2, -0.16, 0.05, -0.06, 0.28]]) {
      const sat = makeMesh(`well_satellite_shard_${si}`, satGeo, matCrystal, false);
      sat.position.set(sx * S, sy * S, sz * S);
      sat.rotation.set(0.18 * si, si * 1.1, rz);
      sat.userData.allowFloat = true;
      corePivot.add(sat);
    }
    satGeo.dispose();

    const ringOffset = makeOffsetGroup(corePivot, 'core_ring_offset', { rot: [0.38, 0, 0.24] });
    const astroGeo = new THREE.TorusGeometry(0.24 * S, 0.016 * S, 8, 24);
    const astroRing = markNamedPart(makeMesh('well_astrolabe_ring', astroGeo, matBrass, false));
    astroRing.userData.allowFloat = true;
    ringOffset.add(astroRing);
    astroGeo.dispose();

    const nibGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let n = 0; n < 4; n++) {
      const na = (n / 4) * Math.PI * 2;
      const nib = makeMesh(`well_astrolabe_nib_${n + 1}`, nibGeo, matBrass, false);
      nib.position.set(Math.cos(na) * 0.24 * S, Math.sin(na) * 0.24 * S, 0);
      nib.userData.allowFloat = true;
      ringOffset.add(nib);
    }
    nibGeo.dispose();

    const haloGeo = makeShockwaveRingGeo(0.27 * S, 0.34 * S, 0.02 * S, {
      radialSeg: 24, ringSeg: 3, waveCount: 4, waveAmp: 0.008 * S
    });
    const haloMesh = makeMesh('well_core_halo', haloGeo, matHalo, false);
    haloMesh.userData.allowFloat = true;
    ringOffset.add(haloMesh);
    haloGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.poolY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archApexY + 0.32 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.basinTopY + 0.07 * S, L.rBasin * 0.90], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider(baseGroup, {
    name: 'col_well_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, {
    name: 'col_well_canopy',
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