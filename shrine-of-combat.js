// Asset: shrine_of_combat | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive RPG combat shrine with tiered carved basalt plinth, crossed war blades,
// levitating faceted combat core, flanking iron braziers, and asymmetric war banner.

export const meta = {
  id: 'shrine_of_combat',
  name: 'Shrine of Combat',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'combat_shrine', 'night_glow', 'customizable_colorway'],
  sceneTags: ['shrine', 'combat', 'altar', 'dungeon', 'trigger', 'fantasy', 'roguelike'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front activation zone in front of the shrine steps for player interaction',
    top_stack: 'Crown altar deck beneath the levitating combat crystal for status VFX or relics',
    slot_1: 'Center of the levitating combat core for aura or combat-wave VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_basalt',
      options: ['crimson_basalt', 'gilded_marble', 'obsidian_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.8,
      max: 2.8,
      step: 0.1
    },
    hasFlankingBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarBanner: {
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
      label: 'Crimson Basalt Shrine',
      values: { colorway: 'crimson_basalt', accentColor: '', shrineHeight: 2.3, hasFlankingBraziers: true, hasWarBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Wayshrine',
      values: { colorway: 'gilded_marble', accentColor: '', shrineHeight: 1.8, hasFlankingBraziers: false, hasWarBanner: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Warlord Altar',
      values: { colorway: 'crimson_basalt', accentColor: '#FF9E2C', shrineHeight: 2.8, hasFlankingBraziers: true, hasWarBanner: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Awakened Runic Shrine',
      values: { colorway: 'obsidian_runic', accentColor: '#FF3B6B', shrineHeight: 2.4, hasFlankingBraziers: true, hasWarBanner: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Marble Banner Monolith',
      values: { colorway: 'gilded_marble', accentColor: '#00E5FF', shrineHeight: 2.1, hasFlankingBraziers: false, hasWarBanner: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'combat_rune_pedestal',
    'warrior_weapon_rack',
    'arcane_loot_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeDiamondBlade, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_basalt', 'gilded_marble', 'obsidian_runic'], 'crimson_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.8, 2.8, 2.3);
  const hasFlankingBraziers = options.hasFlankingBraziers !== undefined ? Boolean(options.hasFlankingBraziers) : true;
  const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, hasFlankingBraziers, hasWarBanner, nightMode, scale: scaleVal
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
    crimson_basalt: {
      stone: '#5E6570', stoneDark: '#3E444E', iron: '#2F353E', brass: '#D4A24C',
      blade: '#BCC8D4', cloth: '#B83242', wood: '#6E4726', core: '#FF3B6B', ember: '#FF9E2C'
    },
    gilded_marble: {
      stone: '#CFC9BE', stoneDark: '#8F8A82', iron: '#464E59', brass: '#E0B24C',
      blade: '#CFD9E3', cloth: '#2F6FD6', wood: '#8B5A32', core: '#FF9E2C', ember: '#FFB347'
    },
    obsidian_runic: {
      stone: '#3A3E4A', stoneDark: '#262933', iron: '#22262E', brass: '#B68D40',
      blade: '#9FB0C2', cloth: '#6D2E7A', wood: '#4D3322', core: '#00E5FF', ember: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_basalt;
  const coreHex = resolveHex(accentColor, pal.core);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const step1W = 1.24 * S;
  const step1D = 1.06 * S;
  const step1H = 0.16 * S;
  const step2W = 0.92 * S;
  const step2D = 0.78 * S;
  const step2H = 0.18 * S;
  const step2TopY = step1H + step2H;
  const pillarW = 0.58 * S;
  const pillarD = 0.46 * S;
  const pillarH = Math.max(0.75 * S, totalH * 0.48);
  const pillarTopY = step2TopY + pillarH;
  const capW = pillarW + 0.16 * S;
  const capD = pillarD + 0.14 * S;
  const capH = 0.12 * S;
  const capTopY = pillarTopY + capH;
  const rCrystal = 0.125 * S;
  const rRing = 0.255 * S;
  const coreY = capTopY + 0.34 * S;
  const archSpanX = 0.36 * S;
  const archTopY = coreY + 0.24 * S;
  const rBrazier = 0.18 * S;
  const brazierX = step1W * 0.5 + rBrazier + 0.14 * S;
  const brazierH = 0.74 * S;
  const rPole = 0.022 * S;

  const L = strictLayout({
    S, totalH,
    step1W, step1D, step1H,
    step2W, step2D, step2H, step2TopY,
    pillarW, pillarD, pillarH, pillarTopY,
    capW, capD, capH, capTopY,
    rCrystal, rRing, coreY, archSpanX, archTopY,
    rBrazier, brazierX, brazierH, rPole,
    hasFlankingBraziers, hasWarBanner
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_shrine_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matWood = makeMat('mat_shrine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_shrine_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.32 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_basalt;
    const cHex = rHex(applied.accentColor, p.core);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_blade) matByName.mat_shrine_blade.color.set(p.blade);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.28);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.45);
    }
    if (matByName.mat_shrine_ember) {
      matByName.mat_shrine_ember.color.set(eHex);
      setDayEmissive(matByName.mat_shrine_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_shrine_ember, eHex, 1.32);
    }
  });

  // 1. Tiered Octagonal-Chamfered Stone Plinth
  const makeChamferOctPts = (hw, hd, ch) => [
    [-hw + ch, -hd], [hw - ch, -hd],
    [hw, -hd + ch], [hw, hd - ch],
    [hw - ch, hd], [-hw + ch, hd],
    [-hw, hd - ch], [-hw, -hd + ch]
  ];

  const step1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeChamferOctPts(L.step1W * 0.5, L.step1D * 0.5, 0.16 * S),
    L.step1H, 0.018 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.014 * S }
  ));
  const step1Mesh = markNamedPart(makeMesh('plinth_step_lower', step1Geo, matStoneDark));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeChamferOctPts(L.step2W * 0.5, L.step2D * 0.5, 0.12 * S),
    L.step2H + 0.014 * S, 0.016 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.012 * S }
  ));
  const step2Mesh = markNamedPart(makeMesh('plinth_step_upper', step2Geo, matStone));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5 - 0.007 * S, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  // Front stone offering slab protruding from step 1
  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.step1H * 0.72, 0.24 * S, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const frontStep = makeMesh('plinth_front_threshold', frontStepGeo, matStone);
  frontStep.position.set(0, L.step1H * 0.36, L.step1D * 0.5 + 0.07 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  // 2. Central Monolithic Altar Pillar & Cornice Crown
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pillarW, L.pillarH + 0.025 * S, L.pillarD, 0.028 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.88 }
  ));
  const pillarMesh = markNamedPart(makeMesh('shrine_altar_pillar', pillarGeo, matStone));
  pillarMesh.position.set(0, L.step2TopY + L.pillarH * 0.5 - 0.012 * S, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // Recessed rune tablet frames (front +Z and back -Z for 4-view polish)
  const recessW = L.pillarW * 0.68;
  const recessH = L.pillarH * 0.58;
  const recessD = 0.055 * S;
  const frontRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(recessW, recessH, recessD, 0.042 * S, 0.024 * S, 0.009 * S, { upAxis: '+z' }));
  const frontRecess = markNamedPart(makeMesh('altar_rune_tablet_front', frontRecessGeo, matStoneDark));
  frontRecess.position.set(0, L.step2TopY + L.pillarH * 0.50, L.pillarD * 0.465);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(recessW * 0.92, recessH * 0.88, recessD, 0.040 * S, 0.022 * S, 0.009 * S, { upAxis: '-z' }));
  const backRecess = markNamedPart(makeMesh('altar_rune_tablet_back', backRecessGeo, matStoneDark));
  backRecess.position.set(0, L.step2TopY + L.pillarH * 0.50, -L.pillarD * 0.465);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  // Glowing inlaid rune channel strips on pillar flanks (+/-X)
  const sideRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.pillarH * 0.52, 0.048 * S, 0.006 * S, 1, 2.6));
  const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.pillarH * 0.60, 0.095 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const frame = makeMesh(`altar_side_frame_${tag}`, sideFrameGeo, matIron);
    frame.position.set(sx * (L.pillarW * 0.465), L.step2TopY + L.pillarH * 0.50, 0);
    animGroup.add(frame);

    const rune = makeMesh(`altar_side_rune_${tag}`, sideRuneGeo, matCore, false);
    rune.position.set(sx * (L.pillarW * 0.482), L.step2TopY + L.pillarH * 0.50, 0);
    animGroup.add(rune);
  }
  sideRuneGeo.dispose();
  sideFrameGeo.dispose();

  // Cornice collar + cap slab
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.98, 0.055 * S, L.pillarD * 0.98, 0.014 * S, { segments: 2, smoothness: 2.6, taper: 1.08 }));
  const collarMesh = makeMesh('altar_crown_collar', collarGeo, matIron);
  collarMesh.position.set(0, L.pillarTopY - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeChamferOctPts(L.capW * 0.5, L.capD * 0.5, 0.095 * S),
    L.capH, 0.016 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.012 * S }
  ));
  const capMesh = markNamedPart(makeMesh('altar_crown_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.pillarTopY + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // 4 Corner Buttresses + Iron Clamps + Chunky 1.5x Brass Rivets
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pillarH * 0.46, 0.14 * S, 0.018 * S, { segments: 2, smoothness: smoothVal, taper: 0.72 }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const idTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.pillarW * 0.46 + 0.045 * S);
      const bz = sz * (L.pillarD * 0.46 + 0.035 * S);
      const bMesh = makeMesh(`altar_buttress_${idTag}`, buttressGeo, matStoneDark);
      bMesh.position.set(bx, L.step2TopY + L.pillarH * 0.22 - 0.012 * S, bz);
      bMesh.rotation.set(sz * -0.08 + (rand() - 0.5) * 0.02, 0, sx * 0.08);
      animGroup.add(bMesh);

      const cMesh = makeMesh(`altar_clamp_${idTag}`, clampGeo, matIron);
      cMesh.position.set(bx * 0.96, L.step2TopY + L.pillarH * 0.34, bz * 0.96);
      animGroup.add(cMesh);

      const rv = makeMesh(`altar_rivet_${idTag}`, rivetGeo, matBrass);
      rv.position.set(bx * 1.06, L.step2TopY + L.pillarH * 0.34, bz * 1.12);
      animGroup.add(rv);
    }
  }
  buttressGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  // 3. Sculpted Crown Horn Cradle Arms Framing the Levitating Combat Core
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hornPts = [
      [sx * (L.capW * 0.34), L.capTopY - 0.03 * S, 0],
      [sx * (L.archSpanX * 1.02), L.capTopY + 0.14 * S, 0],
      [sx * (L.archSpanX * 1.08), L.coreY + 0.02 * S, 0],
      [sx * (L.archSpanX * 0.72), L.archTopY, 0]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hornPts, [0.056 * S, 0.048 * S, 0.038 * S, 0.018 * S], 14, 8,
      { profile: 'rect', squareness: 0.55, capEnds: true }
    ));
    const hornMesh = markNamedPart(makeMesh(`shrine_crown_horn_${tag}`, hornGeo, matIron));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const hornBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, 0.095 * S, 0.010 * S, 1, 2.8));
    const hornBand = makeMesh(`shrine_horn_collar_${tag}`, hornBandGeo, matBrass);
    hornBand.position.set(sx * (L.archSpanX * 1.03), L.capTopY + 0.14 * S, 0);
    hornBand.rotation.z = sx * -0.18;
    animGroup.add(hornBand);
    hornBandGeo.dispose();
  }

  // 4. Hero Crossed War Blades & Forged Emblem Medallion
  const yokeY = L.capTopY + 0.06 * S;
  const yokeZ = -0.055 * S;
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.10 * S], [0.14 * S, 0.10 * S], [0.11 * S, -0.08 * S], [0, -0.15 * S], [-0.11 * S, -0.08 * S]],
    0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S }
  ));
  const yokeMesh = markNamedPart(makeMesh('combat_crest_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, yokeY, yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const bladeLen = 0.68 * S;
  const swordBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.058 * S, 0.072 * S, 0.018 * S, 0.24));
  const swordGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const swordGripGeo = makeLatheProfile([
    [0, -0.18 * S], [0.026 * S, -0.17 * S], [0.028 * S, -0.14 * S],
    [0.016 * S, -0.12 * S], [0.019 * S, -0.02 * S], [0.024 * S, 0], [0, 0]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const swordGrp = new THREE.Group();
    swordGrp.name = `crossed_war_sword_${tag}`;
    swordGrp.position.set(0, yokeY + 0.02 * S, yokeZ + sx * 0.018 * S);
    swordGrp.rotation.z = sx * 0.62;

    const bMesh = makeMesh(`war_sword_blade_${tag}`, swordBladeGeo, matBlade);
    bMesh.position.set(0, 0.01 * S, 0);
    swordGrp.add(bMesh);

    const gMesh = makeMesh(`war_sword_guard_${tag}`, swordGuardGeo, matBrass);
    gMesh.position.set(0, 0, 0);
    swordGrp.add(gMesh);

    const hMesh = makeMesh(`war_sword_grip_${tag}`, swordGripGeo, matWood);
    hMesh.position.set(0, -0.01 * S, 0);
    swordGrp.add(hMesh);

    animGroup.add(swordGrp);
  }
  swordBladeGeo.dispose();
  swordGuardGeo.dispose();
  swordGripGeo.dispose();

  // 5. Levitating Faceted Combat Core & Orbital Rune Ring (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.85 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_pose_offset', { rot: [0.10, 0.35, 0.06] });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  crystalGeo.scale(0.86, 1.48, 0.86);
  const crystalMesh = markNamedPart(makeMesh('combat_core_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 8, 24);
  const ringMesh = markNamedPart(makeMesh('combat_core_rune_ring', ringGeo, matBrass, false));
  ringMesh.rotation.x = Math.PI * 0.42;
  ringMesh.userData.allowFloat = true;
  coreOffset.add(ringMesh);
  ringGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const shard = makeMesh(`combat_ring_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing * 0.25, Math.sin(ang) * L.rRing * 0.96);
    shard.userData.allowFloat = true;
    coreOffset.add(shard);
  }
  shardGeo.dispose();

  // 6. Optional Flanking War Braziers (Structure Knob: hasFlankingBraziers)
  const brazierGroups = [];
  if (L.hasFlankingBraziers) {
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0], [0.085 * S, 0.05 * S],
      [L.rBrazier * 0.96, 0.14 * S], [L.rBrazier, 0.19 * S],
      [L.rBrazier * 0.82, 0.19 * S], [L.rBrazier * 0.64, 0.10 * S], [0, 0.08 * S]
    ], 14);
    const brazierBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeChamferOctPts(L.rBrazier * 0.92, L.rBrazier * 0.92, 0.05 * S),
      0.16 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const emberMoundGeo = makeSmoothBlob(L.rBrazier * 0.56, {
      wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 19
    });
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    flameGeo.scale(0.75, 1.55, 0.75);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bGrp = new THREE.Group();
      bGrp.name = `flanking_brazier_${tag}`;
      const bx = sx * L.brazierX;
      const bz = 0.08 * S;

      const bBase = markNamedPart(makeMesh(`brazier_base_${tag}`, brazierBaseGeo, matStoneDark));
      bBase.position.set(bx, 0.08 * S, bz);
      bGrp.add(bBase);

      const bowlY = L.brazierH - 0.18 * S;
      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, bowlY, bz);
      bGrp.add(bowl);

      // 3 forged iron legs bridging base to bowl
      for (let li = 0; li < 3; li++) {
        const a = (li * Math.PI * 2) / 3 + (sx > 0 ? 0.3 : -0.3);
        makeStrutBetween(
          `brazier_leg_${tag}_${li + 1}`,
          [bx + Math.cos(a) * L.rBrazier * 0.62, 0.12 * S, bz + Math.sin(a) * L.rBrazier * 0.62],
          [bx + Math.cos(a) * L.rBrazier * 0.58, bowlY + 0.07 * S, bz + Math.sin(a) * L.rBrazier * 0.58],
          [0.024 * S, 0.018 * S], matIron, { embed: 0.025 * S, parent: bGrp }
        );
      }

      // Iron bridge strut anchoring brazier to upper plinth
      makeStrutBetween(
        `brazier_bridge_${tag}`,
        [sx * (L.step2W * 0.44), L.step1H + L.step2H * 0.55, bz * 0.5],
        [bx - sx * (L.rBrazier * 0.55), 0.12 * S, bz],
        [0.026 * S, 0.022 * S], matIron, { embed: 0.03 * S, parent: bGrp }
      );

      const ember = makeMesh(`brazier_ember_${tag}`, emberMoundGeo, matEmber, false);
      ember.position.set(bx, bowlY + 0.13 * S, bz);
      bGrp.add(ember);

      const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matCore, false);
      flame.position.set(bx, bowlY + 0.26 * S, bz);
      flame.rotation.y = sx * 0.5;
      bGrp.add(flame);

      animGroup.add(bGrp);
      brazierGroups.push(bGrp);
    }
    bowlGeo.dispose();
    brazierBaseGeo.dispose();
    emberMoundGeo.dispose();
    flameGeo.dispose();
  }

  // 7. Optional Asymmetric War Banner & Propped Battle-Axe (Structure Knob: hasWarBanner)
  if (L.hasWarBanner) {
    const poleX = L.pillarW * 0.5 + 0.15 * S;
    const poleZ = -0.06 * S;
    const poleBotY = L.step1H * 0.85;
    const poleTopY = L.capTopY + 0.56 * S;

    const poleMesh = markNamedPart(makeStrutBetween(
      'war_banner_pole',
      [poleX, poleBotY, poleZ],
      [poleX + 0.04 * S, poleTopY, poleZ],
      [L.rPole * 1.15, L.rPole], matWood, { embed: 0.02 * S, parent: animGroup }
    ));

    // Twin iron mounting brackets anchoring pole to altar pillar
    for (const [bi, by] of [[1, L.step2TopY + L.pillarH * 0.30], [2, L.step2TopY + L.pillarH * 0.78]]) {
      makeStrutBetween(
        `banner_bracket_${bi}`,
        [L.pillarW * 0.42, by, poleZ],
        [poleX + 0.02 * S, by, poleZ],
        0.018 * S, matIron, { embed: 0.025 * S, parent: animGroup }
      );
    }

    // Crossbar + brass spearhead finial
    const barY = poleTopY - 0.14 * S;
    makeStrutBetween(
      'war_banner_crossbar',
      [poleX - 0.06 * S, barY, poleZ],
      [poleX + 0.34 * S, barY - 0.02 * S, poleZ],
      0.014 * S, matBrass, { embed: 0.015 * S, parent: animGroup }
    );

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.16 * S, 0.032 * S, 0.042 * S, 0.012 * S, 0.35));
    const finial = makeMesh('war_banner_finial', finialGeo, matBrass);
    finial.position.set(poleX + 0.04 * S, poleTopY - 0.01 * S, poleZ);
    animGroup.add(finial);
    finialGeo.dispose();

    const bannerGeo = makeSubdividedSheet(0.32 * S, 0.72 * S, 0.012 * S, {
      segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
      curveZ: 0.045 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('war_banner_cloth', bannerGeo, matCloth));
    bannerMesh.position.set(poleX + 0.16 * S, barY - 0.01 * S, poleZ);
    bannerMesh.rotation.y = 0.22;
    bannerMesh.receiveShadow = false;
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    // Propped ritual battle-axe resting on lower step (-X front side)
    const axeGrp = new THREE.Group();
    axeGrp.name = 'propped_war_axe';
    const axeX = -L.step2W * 0.5 - 0.06 * S;
    const axeZ = L.step2D * 0.36;
    axeGrp.position.set(axeX, L.step1H + 0.01 * S, axeZ);
    axeGrp.rotation.set(-0.14, 0.32, -0.26);

    makeStrutBetween('war_axe_haft', [0, 0, 0], [0, 0.72 * S, 0], [0.018 * S, 0.020 * S], matWood, { embed: 0.01 * S, parent: axeGrp });
    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14 * S, 0.10 * S], [0.14 * S, 0.10 * S], [0.08 * S, 0.02 * S], [0.14 * S, -0.09 * S], [-0.14 * S, -0.09 * S], [-0.08 * S, 0.02 * S]],
      0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.008 * S }
    ));
    const axeHead = makeMesh('war_axe_head', axeHeadGeo, matBlade);
    axeHead.position.set(0, 0.60 * S, 0);
    axeGrp.add(axeHead);
    axeHeadGeo.dispose();
    animGroup.add(axeGrp);

    void poleMesh;
  }

  // 8. Front Rune Tablet, Back Ward Seal & Top-Down Altar Deck Decals
  const matFrontRuneDecal = makeCanvasDecal('mat_shrine_front_rune', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.22);
    ctx2d.lineTo(w * 0.75, h * 0.72);
    ctx2d.moveTo(w * 0.75, h * 0.22);
    ctx2d.lineTo(w * 0.25, h * 0.72);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.47, w * 0.18, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COMBAT', w * 0.5, h * 0.88, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.25,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });
  mountSurfaceDecal('shrine_front_sigil', frontRecess, matFrontRuneDecal, [recessW * 0.72, recessH * 0.74], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackWardDecal = makeCanvasDecal('mat_shrine_back_ward', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.stoneDark,
      primaryColor: pal.brass,
      accentColor: coreHex,
      transparentBg: true
    });
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.22
  });
  mountSurfaceDecal('shrine_back_ward_seal', backRecess, matBackWardDecal, [recessW * 0.62, recessW * 0.62], {
    face: '-z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopDeckDecal = makeCanvasDecal('mat_shrine_top_rune', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('shrine_top_rune_circle', capMesh, matTopDeckDecal, [Math.min(L.capW, L.capD) * 0.72, Math.min(L.capW, L.capD) * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.step1D * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([step1Mesh, step2Mesh, pillarMesh, capMesh], {
    name: 'col_shrine_altar',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (brazierGroups.length > 0) {
    brazierGroups.forEach((grp, idx) => {
      addAutoCollider(grp, {
        name: `col_brazier_${idx === 0 ? 'r' : 'l'}`,
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'prop'
      });
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}