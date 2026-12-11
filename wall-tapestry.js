// Asset: wall_tapestry | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heraldic Wall Tapestry — wall-mounted medieval banner with turned oak rod, iron brackets, woven motif decal, and swaying fringe.

export const meta = {
  id: 'wall_tapestry',
  name: 'Heraldic Wall Tapestry',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_banner', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'castle', 'tapestry', 'banner', 'wall_decor', 'heraldry'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor point behind the main suspension rod',
    crest_slot: 'Upper center mount above the rod for heraldic emblems or wall sconces'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_royal',
      options: ['crimson_royal', 'emerald_forest', 'sapphire_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapestryWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    hasCrestPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tasselCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 0,
      max: 7,
      step: 1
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
      label: 'Crimson Royal Tapestry',
      values: { colorway: 'crimson_royal', accentColor: '', tapestryWidth: 1.15, hasCrestPlaque: true, tasselCount: 5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ranger Banner',
      values: { colorway: 'emerald_forest', accentColor: '', tapestryWidth: 0.80, hasCrestPlaque: false, tasselCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Great-Hall Tapestry',
      values: { colorway: 'crimson_royal', accentColor: '#FFCA3A', tapestryWidth: 1.55, hasCrestPlaque: true, tasselCount: 7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sanctum Tapestry',
      values: { colorway: 'sapphire_arcane', accentColor: '#00E5FF', tapestryWidth: 1.20, hasCrestPlaque: true, tasselCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Woodland Wall Hanging',
      values: { colorway: 'emerald_forest', accentColor: '#FF9E2C', tapestryWidth: 1.40, hasCrestPlaque: false, tasselCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'heraldic_wall_shield',
    'medieval_floor_candelabra',
    'carved_oak_banquet_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_royal', 'emerald_forest', 'sapphire_arcane'], 'crimson_royal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapestryWidth = clamp(options.tapestryWidth, 0.80, 1.55, 1.15);
  const hasCrestPlaque = options.hasCrestPlaque !== undefined ? Boolean(options.hasCrestPlaque) : true;
  const tasselCount = clampInt(options.tasselCount, 0, 7, 5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapestryWidth, hasCrestPlaque, tasselCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_royal:   { cloth: '#8E2430', backing: '#593D31', trim: '#D4A24C', wood: '#7A4E2B', brass: '#D9A74A', iron: '#3A414A', gem: '#FF9E2C', motif: 'medieval_heraldry' },
    emerald_forest:  { cloth: '#2B6847', backing: '#4B4434', trim: '#DFB65C', wood: '#6B4828', brass: '#CFA049', iron: '#3E4648', gem: '#3FB950', motif: 'elven_filigree' },
    sapphire_arcane: { cloth: '#244A85', backing: '#363C4D', trim: '#C8B06A', wood: '#5A4336', brass: '#C7B8C8', iron: '#2F3644', gem: '#00E5FF', motif: 'maritime_compass' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_royal;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const clothW = tapestryWidth * S;
  const clothH = 1.62 * S;
  const clothD = 0.024 * S;
  const rodLen = clothW + 0.30 * S;
  const rRod = 0.026 * S;
  const rodZ = 0.105 * S;
  const rodY = 0.0;
  const bracketX = clothW * 0.5 + 0.055 * S;
  const plateD = 0.024 * S;
  const trimW = 0.056 * S;
  const clothTopY = -rRod * 1.45;
  const clothCenterY = clothTopY - clothH * 0.5;
  const clothBotY = clothTopY - clothH;
  const rDowel = 0.018 * S;
  const rFinial = 0.046 * S;
  const rRivet = 0.010 * S;
  const rGem = 0.028 * S;
  const L = strictLayout({
    S, clothW, clothH, clothD, rodLen, rRod, rodZ, rodY,
    bracketX, plateD, trimW, clothTopY, clothCenterY, clothBotY,
    rDowel, rFinial, rRivet, rGem,
    hasCrestPlaque: hasCrestPlaque ? 1 : 0,
    tasselCount
  });

  const matCloth = makeMat('mat_tapestry_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matBacking = makeMat('mat_tapestry_backing', 'cloth_accent', {
    color: pal.backing, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matTrim = makeMat('mat_tapestry_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.16,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_tapestry_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_tapestry_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tapestry_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_tapestry_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_royal;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tapestry_cloth) matByName.mat_tapestry_cloth.color.set(p.cloth);
    if (matByName.mat_tapestry_backing) matByName.mat_tapestry_backing.color.set(p.backing);
    if (matByName.mat_tapestry_trim) matByName.mat_tapestry_trim.color.set(p.trim);
    if (matByName.mat_tapestry_wood) matByName.mat_tapestry_wood.color.set(p.wood);
    if (matByName.mat_tapestry_brass) matByName.mat_tapestry_brass.color.set(p.brass);
    if (matByName.mat_tapestry_iron) matByName.mat_tapestry_iron.color.set(p.iron);
    if (matByName.mat_tapestry_gem) {
      matByName.mat_tapestry_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tapestry_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_tapestry_gem, gHex, 1.40);
    }
  });

  // 1. Wall Backplates & Cantilevered Iron Brackets (flush at z = 0)
  const platePts = [
    [-0.044 * S, 0.088 * S], [0.044 * S, 0.088 * S],
    [0.052 * S, 0.025 * S], [0.036 * S, -0.068 * S],
    [0, -0.098 * S], [-0.036 * S, -0.068 * S], [-0.052 * S, 0.025 * S]
  ];
  const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cradleGeo = new THREE.TorusGeometry(L.rRod + 0.008 * S, 0.009 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bracketX;

    const plate = markNamedPart(makeMesh(`wall_plate_${tag}`, wallPlateGeo, matIron));
    plate.position.set(bx, L.rodY, L.plateD * 0.5);
    animGroup.add(plate);

    for (const [ryIdx, ry] of [[1, 0.054 * S], [2, -0.056 * S]]) {
      const rv = makeMesh(`wall_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
      rv.position.set(bx, L.rodY + ry, L.plateD + 0.004 * S);
      animGroup.add(rv);
    }

    makeStrutBetween(
      `bracket_arm_${tag}`,
      [bx, L.rodY - 0.018 * S, L.plateD * 0.5],
      [bx, L.rodY - 0.004 * S, L.rodZ],
      [0.015 * S, 0.013 * S],
      matIron,
      { embedA: 0.012 * S, embedB: 0.010 * S, radialSeg: 10, parent: animGroup }
    );

    const cradle = makeMesh(`bracket_cradle_${tag}`, cradleGeo, matBrass);
    cradle.rotation.y = Math.PI * 0.5;
    cradle.position.set(bx, L.rodY, L.rodZ);
    animGroup.add(cradle);
  }
  wallPlateGeo.dispose();
  cradleGeo.dispose();

  // 2. Main Turned Wooden Crossbar Rod & Ornate Finials
  const halfRod = L.rodLen * 0.5;
  const rodGeo = makeLatheProfile([
    [0, -halfRod],
    [L.rRod * 0.85, -halfRod],
    [L.rRod, -halfRod + 0.025 * S],
    [L.rRod, halfRod - 0.025 * S],
    [L.rRod * 0.85, halfRod],
    [0, halfRod]
  ], 16);
  const rodMesh = markNamedPart(makeMesh('hanging_rod', rodGeo, matWood));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRod * 1.18, 0.004 * S],
    [L.rRod * 1.32, 0.018 * S],
    [L.rRod * 0.82, 0.036 * S],
    [L.rFinial, 0.072 * S],
    [L.rFinial * 0.86, 0.105 * S],
    [L.rFinial * 0.36, 0.145 * S],
    [0, 0.172 * S]
  ], 16));
  const collarGeo = new THREE.TorusGeometry(L.rRod + 0.006 * S, 0.008 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = markNamedPart(makeMesh(`rod_finial_${tag}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (halfRod - 0.010 * S), L.rodY, L.rodZ);
    animGroup.add(finial);

    const collar = makeMesh(`rod_collar_${tag}`, collarGeo, matIron);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sx * (L.clothW * 0.5 + 0.015 * S), L.rodY, L.rodZ);
    animGroup.add(collar);
  }
  finialGeo.dispose();
  collarGeo.dispose();

  // 3. Optional Upper Heraldic Crest Plaque & Arcane Gem (structure knob)
  if (hasCrestPlaque) {
    const plaqueY = L.rodY + 0.165 * S;
    const shieldPts = [
      [-0.115 * S, 0.105 * S], [0.115 * S, 0.105 * S],
      [0.125 * S, 0.015 * S], [0.088 * S, -0.072 * S],
      [0, -0.122 * S], [-0.088 * S, -0.072 * S], [-0.125 * S, 0.015 * S]
    ];
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.034 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const plaque = markNamedPart(makeMesh('crest_plaque', plaqueGeo, matWood));
    plaque.position.set(0, plaqueY, 0.017 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.110 * S, 0.022 * S, 0.014 * S, 2, 2.4, 0.88));
    const boss = makeMesh('crest_boss_frame', bossGeo, matBrass);
    boss.position.set(0, plaqueY + 0.005 * S, 0.042 * S);
    animGroup.add(boss);
    bossGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gem = markNamedPart(makeMesh('crest_gem', gemGeo, matGem, false));
    gem.scale.set(0.85, 1.25, 0.72);
    gem.position.set(0, plaqueY + 0.006 * S, 0.060 * S);
    animGroup.add(gem);
    gemGeo.dispose();

    makeStrutBetween(
      'crest_rod_bridge',
      [0, plaqueY - 0.085 * S, 0.028 * S],
      [0, L.rodY, L.rodZ],
      [0.016 * S, 0.014 * S],
      matIron,
      { embedA: 0.016 * S, embedB: 0.012 * S, radialSeg: 10, parent: animGroup }
    );

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const voluteGeo = makeTaperedTube([
        [sx * 0.095 * S, plaqueY - 0.02 * S, 0.026 * S],
        [sx * 0.185 * S, plaqueY + 0.025 * S, 0.042 * S],
        [sx * 0.245 * S, plaqueY - 0.045 * S, 0.056 * S],
        [sx * 0.195 * S, plaqueY - 0.098 * S, 0.068 * S]
      ], [0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S], 14, 8, { capEnds: true });
      const volute = makeMesh(`crest_volute_${tag}`, voluteGeo, matIron);
      animGroup.add(volute);
      voluteGeo.dispose();
    }
  }

  // 4. Articulated Hanging Tapestry Assembly (Zeroed Rest Pose Pivot at Rod Axis)
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.rodY, L.rodZ], {
    role: 'banner_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 16] },
    idleMotion: { swayAmpDeg: 2.8, swayHz: 0.42 }
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'flag_sway_offset', { rot: [0.018, 0, 0] });

  // Suspension Leather/Cloth Loops wrapping over the rod into the top hem
  const loopCount = 5;
  const loopSpanW = L.clothW - 0.14 * S;
  for (let i = 0; i < loopCount; i++) {
    const t = loopCount > 1 ? i / (loopCount - 1) - 0.5 : 0;
    const lx = t * loopSpanW;
    const loopGeo = makeTaperedTube([
      [lx, L.clothTopY - 0.032 * S, -L.clothD * 0.55],
      [lx, -L.rRod * 0.25, -L.rRod * 1.18],
      [lx, L.rRod * 1.18, 0],
      [lx, -L.rRod * 0.25, L.rRod * 1.18],
      [lx, L.clothTopY - 0.032 * S, L.clothD * 0.55]
    ], 0.011 * S, 16, 8, { profile: 'strap', aspect: 2.6, normalHint: [1, 0, 0], capEnds: true });
    const loopMesh = makeMesh(`hang_loop_${i + 1}`, loopGeo, matTrim);
    flagOffset.add(loopMesh);
    loopGeo.dispose();

    const lRivet = makeMesh(`loop_rivet_${i + 1}`, rivetGeo, matBrass);
    lRivet.position.set(lx, L.clothTopY - 0.026 * S, L.clothD * 0.5 + 0.011 * S);
    flagOffset.add(lRivet);
  }
  rivetGeo.dispose();

  // Main Sculpted Tapestry Cloth
  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, L.clothD, {
    segX: 16, segY: 20,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.018 * S,
    pleatAmp: 0.012 * S,
    pleatCount: 4,
    centered: true
  });
  const clothMesh = markNamedPart(makeMesh('tapestry_cloth', clothGeo, matCloth));
  clothMesh.position.set(0, L.clothCenterY, 0);
  flagOffset.add(clothMesh);
  clothGeo.dispose();

  // Woven Gold Perimeter Trim Bars (stepped cleanly proud on both faces, zero Z-fighting)
  const trimD = L.clothD + 0.016 * S;
  const trimTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.014 * S, L.trimW, trimD, 0.008 * S, 2, 2.4));
  const trimTop = markNamedPart(makeMesh('tapestry_trim_top', trimTopGeo, matTrim));
  trimTop.position.set(0, L.clothTopY - L.trimW * 0.5, 0);
  flagOffset.add(trimTop);
  trimTopGeo.dispose();

  const trimBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW * 0.96 + 0.014 * S, L.trimW, trimD, 0.008 * S, 2, 2.4));
  const trimBot = markNamedPart(makeMesh('tapestry_trim_bot', trimBotGeo, matTrim));
  trimBot.position.set(0, L.clothBotY + L.trimW * 0.5, 0.005 * S);
  flagOffset.add(trimBot);
  trimBotGeo.dispose();

  const sideTrimH = L.clothH - L.trimW * 2.02;
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW * 0.78, sideTrimH, L.clothD + 0.013 * S, 0.007 * S, 2, 2.4));
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, trimD + 0.010 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideTrim = makeMesh(`tapestry_trim_${tag}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.clothW * 0.48 - L.trimW * 0.32), L.clothCenterY, 0.003 * S);
    sideTrim.rotation.z = sx * 0.012;
    flagOffset.add(sideTrim);

    for (const [cyTag, cy, cxScale] of [['top', L.clothTopY - L.trimW * 0.5, 0.485], ['bot', L.clothBotY + L.trimW * 0.5, 0.465]]) {
      const stud = makeMesh(`corner_stud_${tag}_${cyTag}`, studGeo, matBrass);
      stud.position.set(sx * (L.clothW * cxScale - 0.018 * S), cy, 0.003 * S);
      flagOffset.add(stud);
    }
  }
  sideTrimGeo.dispose();
  studGeo.dispose();

  // Back-3/4 Polish: Stitched Linen Backing Strip & Wooden Tension Battens on -Z
  const backStripGeo = makeRoundedBox(L.clothW * 0.78, L.clothH * 0.78, 0.008 * S, 0.003 * S, 1, 2.4);
  const backStrip = makeMesh('tapestry_back_lining', backStripGeo, matBacking);
  backStrip.position.set(0, L.clothCenterY, -L.clothD * 0.5 - 0.002 * S);
  flagOffset.add(backStrip);
  backStripGeo.dispose();

  const battenGeo = makeRoundedBox(L.clothW * 0.86, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const [bIdx, by] of [[1, L.clothTopY - L.clothH * 0.28], [2, L.clothTopY - L.clothH * 0.72]]) {
    const batten = makeMesh(`back_batten_${bIdx}`, battenGeo, matWood);
    batten.position.set(0, by, -L.clothD * 0.5 - 0.008 * S);
    flagOffset.add(batten);
  }
  battenGeo.dispose();

  // Lower Weighted Hem Dowel & Brass End Caps
  const halfDowel = L.clothW * 0.49;
  const dowelGeo = makeLatheProfile([
    [0, -halfDowel],
    [L.rDowel * 0.85, -halfDowel],
    [L.rDowel, -halfDowel + 0.018 * S],
    [L.rDowel, halfDowel - 0.018 * S],
    [L.rDowel * 0.85, halfDowel],
    [0, halfDowel]
  ], 14);
  const dowelMesh = markNamedPart(makeMesh('bottom_weight_dowel', dowelGeo, matWood));
  dowelMesh.rotation.z = -Math.PI * 0.5;
  dowelMesh.position.set(0, L.clothBotY - L.rDowel * 0.55, 0.006 * S);
  flagOffset.add(dowelMesh);
  dowelGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDowel * 1.18, 0.004 * S],
    [L.rDowel * 1.25, 0.022 * S],
    [L.rDowel * 0.70, 0.046 * S],
    [0, 0.056 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`bottom_dowel_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfDowel - 0.006 * S), L.clothBotY - L.rDowel * 0.55, 0.006 * S);
    flagOffset.add(cap);
  }
  capGeo.dispose();

  // Optional Sculpted Bottom Tassels (structure knob)
  if (tasselCount > 0) {
    const tasselGeo = makeLatheProfile([
      [0, -0.145 * S],
      [0.026 * S, -0.142 * S],
      [0.022 * S, -0.075 * S],
      [0.012 * S, -0.032 * S],
      [0.018 * S, -0.016 * S],
      [0.010 * S, 0.008 * S],
      [0, 0.012 * S]
    ], 12);
    const beadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const spanT = L.clothW * 0.80;
    for (let i = 0; i < tasselCount; i++) {
      const u = tasselCount > 1 ? i / (tasselCount - 1) - 0.5 : 0;
      const tx = u * spanT;
      const ty = L.clothBotY - L.rDowel * 1.25;
      const tiltZ = (rand() - 0.5) * 0.07;

      const bead = makeMesh(`tassel_bead_${i + 1}`, beadGeo, matBrass);
      bead.position.set(tx, ty + 0.004 * S, 0.006 * S);
      flagOffset.add(bead);

      const tassel = makeMesh(`tassel_skirt_${i + 1}`, tasselGeo, matTrim);
      tassel.position.set(tx, ty, 0.006 * S);
      tassel.rotation.z = tiltZ;
      flagOffset.add(tassel);
    }
    tasselGeo.dispose();
    beadGeo.dispose();
  }

  // 5. High-Res Woven Heraldic Artwork Decal conformed onto Front Cloth Face
  const matArtDecal = makeCanvasDecal('mat_tapestry_art_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle woven fabric warp & weft texture
    ctx2d.strokeStyle = 'rgba(255, 245, 225, 0.06)';
    ctx2d.lineWidth = 2;
    for (let y = 0; y < h; y += 8) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    // Double embroidered inner border
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    // Central Civilization Heraldic Motif
    ctx2d.save();
    ctx2d.translate(w * 0.12, h * 0.14);
    drawCivilizationMotif(ctx2d, w * 0.76, h * 0.72, pal.motif, {
      bgColor: pal.cloth,
      primaryColor: pal.trim,
      accentColor: gemHex,
      transparentBg: true
    });
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.06 });

  mountSurfaceDecal('tapestry_art_decal', clothMesh, matArtDecal, [L.clothW - L.trimW * 2.2, L.clothH - L.trimW * 2.5], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    conformSegY: 16,
    parent: flagOffset
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.rodY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('crest_slot', animGroup, [0, L.rodY + 0.165 * S, L.rodZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_wall_tapestry',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}