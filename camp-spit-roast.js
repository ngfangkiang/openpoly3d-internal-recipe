// Asset: camp_spit_roast | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan camp spit roast with river-stone firepit, twin A-frame timber supports,
// rotary forged-iron spit rod & crank (`rotor_pivot`), swappable roasts, and asymmetric kettle prep stump.

export const meta = {
  id: 'camp_spit_roast',
  name: 'Camp Spit Roast',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'crafting_station', 'cooking_fire', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['camp', 'campfire', 'spit', 'roast', 'outdoor', 'cooking', 'cozy', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of firepit embers for rising smoke, heat shimmer, or campfire spark VFX',
    interior_socket: 'Center of rotary spit rod for mounting custom skewered food or prop items',
    slot_1: 'Prep stump tabletop (or ground side slot) for placing mugs, plates, or seasoning props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_oak',
      options: ['ranger_oak', 'iron_forge', 'alpine_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spitWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasSideKettle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    roastStyle: {
      type: 'select',
      group: 'structure',
      default: 'boar_haunch',
      options: ['boar_haunch', 'skewered_feast', 'wild_fowl']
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
      label: 'Ranger Camp Feast',
      values: { colorway: 'ranger_oak', accentColor: '', spitWidth: 1.15, hasSideKettle: true, roastStyle: 'boar_haunch', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trail Solo Spit',
      values: { colorway: 'alpine_birch', accentColor: '', spitWidth: 0.85, hasSideKettle: false, roastStyle: 'wild_fowl', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Outpost Grill',
      values: { colorway: 'iron_forge', accentColor: '', spitWidth: 1.45, hasSideKettle: true, roastStyle: 'skewered_feast', nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Ember Roast',
      values: { colorway: 'ranger_oak', accentColor: '#FF6B1A', spitWidth: 1.20, hasSideKettle: true, roastStyle: 'boar_haunch', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Iron Skewer Campfire',
      values: { colorway: 'iron_forge', accentColor: '#FF9E2C', spitWidth: 1.05, hasSideKettle: false, roastStyle: 'skewered_feast', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_canvas_tent',
    'camp_log_bench',
    'camp_brass_lantern',
    'camp_wood_chopping_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_oak', 'iron_forge', 'alpine_birch'], 'ranger_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spitWidth = clamp(options.spitWidth, 0.85, 1.45, 1.15);
  const hasSideKettle = options.hasSideKettle !== undefined ? Boolean(options.hasSideKettle) : true;
  const roastStyle = pick(options.roastStyle, ['boar_haunch', 'skewered_feast', 'wild_fowl'], 'boar_haunch');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spitWidth, hasSideKettle, roastStyle, nightMode, scale: scaleVal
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
    ranger_oak:   { wood: '#8B5A32', cutWood: '#C99862', stone: '#78808C', ash: '#383432', iron: '#3A414A', brass: '#D4A24C', leather: '#5A361E', roast: '#B55B2B', bone: '#EFE5D1', herb: '#4B8B3B', ember: '#FF8A24' },
    iron_forge:   { wood: '#5E422C', cutWood: '#A88058', stone: '#5F6670', ash: '#2B2929', iron: '#2C323B', brass: '#C7923E', leather: '#472B19', roast: '#A64B24', bone: '#E6DCC8', herb: '#3E7A38', ember: '#FF6E1A' },
    alpine_birch: { wood: '#B8946E', cutWood: '#DEC29B', stone: '#8B94A0', ash: '#443F3C', iron: '#464E59', brass: '#E0B25A', leather: '#6D4325', roast: '#C26733', bone: '#F4ECDC', herb: '#5AA048', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const spanW = spitWidth * S;
  const halfSpan = spanW * 0.5;
  const pitRx = Math.min(spanW * 0.37, 0.43 * S);
  const pitRz = 0.35 * S;
  const stoneH = 0.105 * S;
  const spitY = 0.64 * S;
  const postTopY = 0.96 * S;
  const ridgeY = 0.89 * S;
  const aFrameFootZ = 0.25 * S;
  const rPost = 0.036 * S;
  const rSpitRod = 0.015 * S;
  const crankArmLen = 0.155 * S;
  const roastLen = spanW * 0.52;
  const rRoast = 0.12 * S;
  const rStump = 0.165 * S;
  const stumpH = 0.34 * S;
  const stumpX = -(halfSpan + 0.35 * S);
  const stumpZ = 0.07 * S;
  const rLog = 0.036 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, spanW, halfSpan, pitRx, pitRz, stoneH, spitY, postTopY, ridgeY,
    aFrameFootZ, rPost, rSpitRod, crankArmLen, roastLen, rRoast,
    rStump, stumpH, stumpX, stumpZ, rLog, smoothVal
  });

  const matWood = makeMat('mat_spit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matCutWood = makeMat('mat_spit_cut_wood', 'wood_natural', {
    color: pal.cutWood, roughness: 0.72, metalness: 0.02
  });
  const matStone = makeMat('mat_pit_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matAsh = makeMat('mat_ash_bed', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_lash', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matRoast = makeMat('mat_roast_glaze', 'organic_skin', {
    color: pal.roast, roughness: 0.36, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBone = makeMat('mat_roast_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.62, metalness: 0.02
  });
  const matHerb = makeMat('mat_herb_accent', 'cloth_accent', {
    color: pal.herb, roughness: 0.54, metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.30, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_spit_wood) matByName.mat_spit_wood.color.set(p.wood);
    if (matByName.mat_spit_cut_wood) matByName.mat_spit_cut_wood.color.set(p.cutWood);
    if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.ash);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_lash) matByName.mat_leather_lash.color.set(p.leather);
    if (matByName.mat_roast_glaze) matByName.mat_roast_glaze.color.set(p.roast);
    if (matByName.mat_roast_bone) matByName.mat_roast_bone.color.set(p.bone);
    if (matByName.mat_herb_accent) matByName.mat_herb_accent.color.set(p.herb);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.55);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
  });

  // 1. Grounded Ash Bed & Cobblestone Firepit Ring
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.pitRx * 0.96, 0],
    [L.pitRx * 0.93, 0.048 * S],
    [L.pitRx * 0.58, 0.072 * S],
    [0, 0.082 * S]
  ], 18, [1, 1, L.pitRz / L.pitRx]);
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const stoneCount = 12;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const rStone = (0.068 + rand() * 0.016) * S;
    const rawStone = makeSmoothBlob(rStone, {
      wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.6,
      scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 30 + i * 7
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
    const stone = makeMesh(`firepit_stone_${i + 1}`, stoneGeo, matStone);
    stone.position.set(
      Math.cos(ang) * L.pitRx,
      rStone * 0.58,
      Math.sin(ang) * L.pitRz
    );
    stone.rotation.set((rand() - 0.5) * 0.14, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.14);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  // Crisscrossed Firewood Logs inside Firepit
  const logConfigs = [
    [[-0.24, 0.065, -0.11], [0.22, 0.135, 0.09]],
    [[0.23, 0.065, -0.10], [-0.21, 0.145, 0.10]],
    [[-0.14, 0.070, 0.18], [0.16, 0.150, -0.15]],
    [[0.13, 0.068, 0.17], [-0.15, 0.130, -0.16]]
  ];
  logConfigs.forEach(([a, b], idx) => {
    const pA = [a[0] * S, a[1] * S, a[2] * S];
    const pB = [b[0] * S, b[1] * S, b[2] * S];
    const mid = [(pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5 + 0.012 * S, (pA[2] + pB[2]) * 0.5];
    const logGeo = makeTaperedTube([pA, mid, pB], [0.034 * S, 0.031 * S, 0.028 * S], 6, 7, { capEnds: true });
    const logMesh = makeMesh(`firepit_log_${idx + 1}`, logGeo, idx % 2 === 0 ? matWood : matAsh);
    animGroup.add(logMesh);
    logGeo.dispose();
  });

  // Glowing Coal Embers & Stylized Flame Tongues (localized <= 10% surface accent)
  const emberCoords = [
    [0.0, 0.088, 0.0, 0.042],
    [-0.08, 0.080, 0.05, 0.034],
    [0.09, 0.082, -0.04, 0.036],
    [-0.06, 0.078, -0.07, 0.030],
    [0.07, 0.076, 0.06, 0.032]
  ];
  emberCoords.forEach(([ex, ey, ez, er], idx) => {
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(er * S, 0)));
    const coal = makeMesh(`firepit_ember_${idx + 1}`, coalGeo, matEmber, false);
    coal.position.set(ex * S, ey * S, ez * S);
    coal.scale.set(1.25, 0.65, 1.1);
    coal.rotation.set(0.3 * idx, 0.9 * idx, 0.2 * idx);
    animGroup.add(coal);
    coalGeo.dispose();
  });

  const flameConfigs = [
    { x: 0.0, z: 0.0, h: 0.19, r: 0.046, leanX: 0.018, leanZ: -0.012 },
    { x: -0.065, z: 0.032, h: 0.135, r: 0.032, leanX: -0.022, leanZ: 0.014 },
    { x: 0.062, z: -0.028, h: 0.145, r: 0.034, leanX: 0.020, leanZ: -0.016 }
  ];
  flameConfigs.forEach((fc, idx) => {
    const flamePts = [
      [fc.x * S, 0.085 * S, fc.z * S],
      [(fc.x + fc.leanX * 0.4) * S, (0.085 + fc.h * 0.45) * S, (fc.z + fc.leanZ * 0.4) * S],
      [(fc.x + fc.leanX) * S, (0.085 + fc.h) * S, (fc.z + fc.leanZ) * S]
    ];
    const flameGeo = makeTaperedTube(flamePts, [fc.r * S, fc.r * 0.72 * S, 0.004 * S], 6, 7, { capEnds: true });
    const flameMesh = makeMesh(`firepit_flame_${idx + 1}`, flameGeo, matEmber, false);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  });

  // 2. Twin A-Frame Timber Supports, Anchor Stones, Lashings, Iron Cradles & Ridge Beam
  const footAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.016 * S, 1, L.smoothVal));
  const cradleShape = [
    [-0.042 * S, 0.045 * S],
    [-0.022 * S, 0.045 * S],
    [-0.018 * S, 0.005 * S],
    [0.018 * S, 0.005 * S],
    [0.022 * S, 0.045 * S],
    [0.042 * S, 0.045 * S],
    [0.036 * S, -0.032 * S],
    [-0.036 * S, -0.032 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleShape, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const lashRingGeo = new THREE.TorusGeometry(0.044 * S, 0.013 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xBase = sx * L.halfSpan;

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const footX = xBase + sx * 0.028 * S;
      const footZ = sz * L.aFrameFootZ;

      const anchorStone = makeMesh(`support_anchor_${sideTag}_${zTag}`, footAnchorGeo, matStone);
      anchorStone.position.set(footX, 0.0275 * S, footZ);
      anchorStone.rotation.y = (rand() - 0.5) * 0.25;
      animGroup.add(anchorStone);

      const topX = xBase - sx * 0.012 * S;
      const topZ = -sz * 0.068 * S;
      makeStrutBetween(
        `support_leg_${sideTag}_${zTag}`,
        [footX, 0.028 * S, footZ],
        [topX, L.postTopY, topZ],
        [L.rPost, L.rPost * 0.82],
        matWood,
        { embedA: 0.015 * S, embedB: 0.0, radialSeg: 8, parent: animGroup }
      );
    }

    // Lower cross-brace tying front & rear legs
    makeStrutBetween(
      `support_brace_${sideTag}`,
      [xBase + sx * 0.020 * S, 0.24 * S, -L.aFrameFootZ * 0.68],
      [xBase + sx * 0.020 * S, 0.24 * S, L.aFrameFootZ * 0.68],
      [0.022 * S, 0.022 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 7, parent: animGroup }
    );

    // Leather lashing wraps at the A-frame junction
    for (const [li, ly, rotZ] of [[1, L.spitY - 0.032 * S, 0.22 * sx], [2, L.spitY - 0.008 * S, -0.22 * sx]]) {
      const lash = makeMesh(`support_lashing_${sideTag}_${li}`, lashRingGeo, matLeather);
      lash.position.set(xBase + sx * 0.006 * S, ly, 0);
      lash.rotation.set(Math.PI * 0.5, 0, rotZ);
      animGroup.add(lash);
    }

    // Forged-iron U-cradle bearing seated in the A-frame V
    const cradle = markNamedPart(makeMesh(`spit_cradle_${sideTag}`, cradleGeo, matIron));
    cradle.position.set(xBase, L.spitY - 0.016 * S, 0);
    animGroup.add(cradle);

    for (const rz of [-0.024 * S, 0.024 * S]) {
      const riv = makeMesh(`cradle_rivet_${sideTag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(xBase + sx * 0.015 * S, L.spitY - 0.026 * S, rz);
      animGroup.add(riv);
    }
  }
  footAnchorGeo.dispose();
  cradleGeo.dispose();
  lashRingGeo.dispose();
  rivetGeo.dispose();

  // Top Horizontal Ridge Pole + Hanging Basting Ladle
  makeStrutBetween(
    'spit_ridge_pole',
    [-L.halfSpan - 0.09 * S, L.ridgeY, 0],
    [L.halfSpan + 0.09 * S, L.ridgeY, 0],
    [0.024 * S, 0.024 * S],
    matWood,
    { embed: 0.0, radialSeg: 8, parent: animGroup }
  );

  // Brass S-hook & hanging basting ladle on left-outer ridge pole (clear of rotating roast!)
  const ladleX = L.halfSpan * 0.74;
  const hookGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
  const hookMesh = makeMesh('ridge_ladle_hook', hookGeo, matBrass);
  hookMesh.position.set(ladleX, L.ridgeY - 0.018 * S, 0.0);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  makeStrutBetween(
    'basting_ladle_handle',
    [ladleX, L.ridgeY - 0.036 * S, 0],
    [ladleX + 0.015 * S, L.ridgeY - 0.24 * S, 0.02 * S],
    [0.008 * S, 0.007 * S],
    matIron,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );
  const ladleCupGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.006 * S],
    [0.042 * S, 0.028 * S],
    [0.034 * S, 0.032 * S],
    [0.028 * S, 0.012 * S],
    [0, 0.009 * S]
  ], 12);
  const ladleCup = makeMesh('basting_ladle_cup', ladleCupGeo, matBrass);
  ladleCup.position.set(ladleX + 0.015 * S, L.ridgeY - 0.265 * S, 0.02 * S);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  // 3. Rotary Spit Mechanism (`rotor_pivot` spinning around X)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.spitY, 0], {
    role: 'spit_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'x' }
  }));
  const spitOffset = makeOffsetGroup(rotorPivot, 'spit_rest_offset', { rot: [0.35, 0, 0] });

  // Forged-Iron Spit Rod along local X (`rotation.z = -Math.PI/2` maps +Y -> +X)
  const rodStartX = -(L.halfSpan + 0.13 * S);
  const rodEndX = L.halfSpan + 0.10 * S;
  const rodGeo = makeLatheProfile([
    [0, rodStartX - 0.045 * S],
    [L.rSpitRod * 1.1, rodStartX + 0.015 * S],
    [L.rSpitRod, rodStartX + 0.035 * S],
    [L.rSpitRod, rodEndX],
    [L.rSpitRod * 1.45, rodEndX],
    [L.rSpitRod * 1.45, rodEndX + 0.026 * S],
    [0, rodEndX + 0.026 * S]
  ], 10);
  const rodMesh = markNamedPart(makeMesh('spit_iron_rod', rodGeo, matIron));
  rodMesh.rotation.z = -Math.PI * 0.5;
  spitOffset.add(rodMesh);
  rodGeo.dispose();

  // Twin Forged-Iron Spit Prongs + Brass Thumbscrew Collars
  const collarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.028 * S, -0.016 * S],
    [0.030 * S, 0],
    [0.028 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const forkX = sx * (L.roastLen * 0.48 + 0.025 * S);
    const collar = makeMesh(`spit_fork_collar_${tag}`, collarGeo, matBrass);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(forkX, 0, 0);
    spitOffset.add(collar);

    for (const sz of [-1, 1]) {
      const tinePts = [
        [forkX, 0, 0],
        [forkX - sx * 0.025 * S, 0, sz * 0.052 * S],
        [forkX - sx * 0.11 * S, 0, sz * 0.046 * S]
      ];
      const tineGeo = makeTaperedTube(tinePts, [0.008 * S, 0.007 * S, 0.004 * S], 6, 6, { capEnds: true });
      const tineMesh = makeMesh(`spit_fork_tine_${tag}_${sz > 0 ? 'f' : 'b'}`, tineGeo, matIron);
      spitOffset.add(tineMesh);
      tineGeo.dispose();
    }
  }
  collarGeo.dispose();

  // Hand Crank Assembly on +X End
  const crankX = rodEndX + 0.014 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.crankArmLen + 0.035 * S, 0.036 * S, 0.007 * S, 1, L.smoothVal));
  const crankArm = markNamedPart(makeMesh('spit_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(crankX, L.crankArmLen * 0.5, 0);
  spitOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.024 * S, 0.025 * S],
    [0.026 * S, 0.075 * S],
    [0.021 * S, 0.115 * S],
    [0.015 * S, 0.125 * S],
    [0, 0.128 * S]
  ], 12);
  const crankHandle = markNamedPart(makeMesh('spit_crank_handle', handleGeo, matCutWood));
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(crankX + 0.006 * S, L.crankArmLen, 0);
  spitOffset.add(crankHandle);
  handleGeo.dispose();

  const handleCapGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const handleCap = makeMesh('spit_crank_ferrule', handleCapGeo, matBrass);
  handleCap.position.set(crankX + 0.132 * S, L.crankArmLen, 0);
  spitOffset.add(handleCap);
  handleCapGeo.dispose();

  // Hero Roast Geometry (Structure Knob: boar_haunch | skewered_feast | wild_fowl)
  const roastGroup = makeGroup('spit_roast_payload');
  spitOffset.add(roastGroup);

  if (roastStyle === 'boar_haunch') {
    const haunchGeo = makeSmoothBlob(L.rRoast, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8,
      scaleX: (L.roastLen * 0.5) / L.rRoast, scaleY: 1.02, scaleZ: 0.94, seed: 42
    });
    const haunchMesh = markNamedPart(makeMesh('roast_boar_haunch', haunchGeo, matRoast));
    roastGroup.add(haunchMesh);
    haunchGeo.dispose();

    // Butcher twine rings around haunch
    const twineGeo = new THREE.TorusGeometry(L.rRoast * 0.94, 0.009 * S, 6, 16);
    for (const [ti, tx] of [[1, -L.roastLen * 0.22], [2, 0], [3, L.roastLen * 0.22]]) {
      const twine = makeMesh(`roast_twine_${ti}`, twineGeo, matBone);
      twine.rotation.y = Math.PI * 0.5;
      twine.position.set(tx, 0, 0);
      roastGroup.add(twine);
    }
    twineGeo.dispose();

    // Ivory protruding bone ends
    const boneEndGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.005 * S],
      [0.018 * S, 0.055 * S],
      [0.032 * S, 0.072 * S],
      [0.024 * S, 0.085 * S],
      [0, 0.088 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const bone = makeMesh(`roast_bone_${sx > 0 ? 'l' : 'r'}`, boneEndGeo, matBone);
      bone.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bone.position.set(sx * L.roastLen * 0.42, 0.01 * S, 0.01 * S);
      roastGroup.add(bone);
    }
    boneEndGeo.dispose();

    // Rosemary herb garnish sprigs tucked under center twine
    const herbGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.4, scaleY: 0.55, scaleZ: 0.9, seed: 9 });
    for (const [hi, hy, hz] of [[1, L.rRoast * 0.92, 0.02 * S], [2, -L.rRoast * 0.88, -0.02 * S]]) {
      const herb = makeMesh(`roast_herb_sprig_${hi}`, herbGeo, matHerb);
      herb.position.set(0, hy, hz);
      roastGroup.add(herb);
    }
    herbGeo.dispose();
  } else if (roastStyle === 'skewered_feast') {
    const segCount = 5;
    const stepX = L.roastLen / segCount;
    for (let i = 0; i < segCount; i++) {
      const cx = -L.roastLen * 0.5 + stepX * (i + 0.5);
      if (i % 2 === 0) {
        const chunkGeo = makeRoundedBox(stepX * 0.84, L.rRoast * 1.65, L.rRoast * 1.55, 0.034 * S, 2, L.smoothVal);
        const chunk = makeMesh(`roast_kebab_meat_${i + 1}`, chunkGeo, matRoast);
        chunk.position.set(cx, 0, 0);
        chunk.rotation.x = i * 0.45;
        roastGroup.add(chunk);
        chunkGeo.dispose();
      } else {
        const vegGeo = makeSmoothBlob(L.rRoast * 0.86, {
          wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.05, seed: 18 + i
        });
        const veg = makeMesh(`roast_kebab_veg_${i + 1}`, vegGeo, i === 1 ? matHerb : matBone);
        veg.position.set(cx, 0, 0);
        roastGroup.add(veg);
        vegGeo.dispose();
      }
    }
  } else {
    // wild_fowl
    const bodyGeo = makeSmoothBlob(L.rRoast * 0.96, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.5,
      scaleX: (L.roastLen * 0.46) / L.rRoast, scaleY: 0.95, scaleZ: 1.05, seed: 55
    });
    const bodyMesh = markNamedPart(makeMesh('roast_fowl_body', bodyGeo, matRoast));
    roastGroup.add(bodyMesh);
    bodyGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0.025 * S],
      [0.038 * S, 0.085 * S],
      [0.016 * S, 0.135 * S],
      [0, 0.140 * S]
    ], 10);
    const knuckleGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const drum = makeMesh(`roast_fowl_drumstick_${zTag}`, drumGeo, matRoast);
      drum.position.set(-L.roastLen * 0.12, -0.02 * S, sz * L.rRoast * 0.88);
      drum.rotation.set(sz * 0.25, 0, -1.18);
      roastGroup.add(drum);

      const knuckle = makeMesh(`roast_fowl_bone_${zTag}`, knuckleGeo, matBone);
      knuckle.position.set(L.roastLen * 0.04, 0.035 * S, sz * L.rRoast * 0.98);
      roastGroup.add(knuckle);
    }
    drumGeo.dispose();
    knuckleGeo.dispose();
  }

  // 4. Asymmetric Secondary Cluster (`hasSideKettle` knob): Prep Stump, Cast-Iron Kettle, Spice Jar & Firewood Stack
  if (hasSideKettle) {
    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 1.12, 0],
      [L.rStump * 1.04, 0.06 * S],
      [L.rStump * 0.96, L.stumpH * 0.55],
      [L.rStump, L.stumpH],
      [0, L.stumpH]
    ], 14);
    const stumpMesh = markNamedPart(makeMesh('camp_prep_stump', stumpGeo, matWood));
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    animGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpTopGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 0.88, 0],
      [L.rStump * 0.88, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const stumpTop = makeMesh('camp_prep_stump_top', stumpTopGeo, matCutWood);
    stumpTop.position.set(L.stumpX, L.stumpH - 0.002 * S, L.stumpZ);
    animGroup.add(stumpTop);
    stumpTopGeo.dispose();

    // Camp Badge Decal on Front of Prep Stump
    const matCampBadge = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A2E19';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAMP GRILL', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('camp_stump_badge', stumpMesh, matCampBadge, [0.15 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Cast-Iron Basting Kettle on Stump
    const kettleX = L.stumpX - 0.025 * S;
    const kettleZ = L.stumpZ - 0.015 * S;
    const kettleY = L.stumpH + 0.006 * S;
    const kettleGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.095 * S, 0.055 * S],
      [0.088 * S, 0.115 * S],
      [0.068 * S, 0.135 * S],
      [0.076 * S, 0.145 * S],
      [0.056 * S, 0.165 * S],
      [0, 0.172 * S]
    ], 14);
    const kettleMesh = markNamedPart(makeMesh('camp_cast_kettle', kettleGeo, matIron));
    kettleMesh.position.set(kettleX, kettleY, kettleZ);
    animGroup.add(kettleMesh);
    kettleGeo.dispose();

    const kettleKnob = makeMesh('camp_kettle_knob', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    kettleKnob.position.set(kettleX, kettleY + 0.180 * S, kettleZ);
    animGroup.add(kettleKnob);

    const spoutPts = [
      [kettleX + 0.078 * S, kettleY + 0.068 * S, kettleZ + 0.015 * S],
      [kettleX + 0.125 * S, kettleY + 0.105 * S, kettleZ + 0.022 * S],
      [kettleX + 0.145 * S, kettleY + 0.145 * S, kettleZ + 0.026 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.018 * S, 0.013 * S, 0.010 * S], 6, 7, { capEnds: true });
    animGroup.add(makeMesh('camp_kettle_spout', spoutGeo, matIron));
    spoutGeo.dispose();

    const bailPts = [
      [kettleX, kettleY + 0.125 * S, kettleZ - 0.082 * S],
      [kettleX, kettleY + 0.225 * S, kettleZ - 0.048 * S],
      [kettleX, kettleY + 0.242 * S, kettleZ],
      [kettleX, kettleY + 0.225 * S, kettleZ + 0.048 * S],
      [kettleX, kettleY + 0.125 * S, kettleZ + 0.082 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.007 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh('camp_kettle_bail', bailGeo, matBrass));
    bailGeo.dispose();

    // Seasoning Jar next to Kettle on Stump
    const jarX = L.stumpX + 0.082 * S;
    const jarZ = L.stumpZ + 0.055 * S;
    const jarGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.036 * S, 0.045 * S],
      [0.026 * S, 0.072 * S],
      [0.028 * S, 0.082 * S],
      [0, 0.082 * S]
    ], 10);
    const jarMesh = makeMesh('camp_spice_jar', jarGeo, matBone);
    jarMesh.position.set(jarX, kettleY, jarZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const jarLidGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const jarLid = makeMesh('camp_spice_jar_lid', jarLidGeo, matLeather);
    jarLid.position.set(jarX, kettleY + 0.078 * S, jarZ);
    animGroup.add(jarLid);
    jarLidGeo.dispose();
  }

  // 5. Rear-Left Stacked Firewood Bundle (Back-3/4 & Top-Down Polish, Analytical Pyramid Stacking)
  const stackX = L.halfSpan * 0.56;
  const stackZ = -(L.pitRz + 0.22 * S);
  const stackLen = 0.34 * S;
  const stackCoords = [
    [0, L.rLog, -L.rLog * 1.04],
    [0, L.rLog, L.rLog * 1.04],
    [0, L.rLog + L.rLog * Math.sqrt(3), 0]
  ];
  stackCoords.forEach(([ox, oy, oz], idx) => {
    const pA = [stackX - stackLen * 0.5 + ox, oy, stackZ + oz];
    const pB = [stackX + stackLen * 0.5 + ox, oy, stackZ + oz];
    const logGeo = makeTaperedTube([pA, pB], [L.rLog, L.rLog * 0.96], 4, 8, { capEnds: true });
    animGroup.add(makeMesh(`firewood_stack_log_${idx + 1}`, logGeo, matWood));
    logGeo.dispose();
  });

  // Leather strap binding the 3 stacked logs
  const strapLoopPts = [
    [stackX, 0.010 * S, stackZ - L.rLog * 2.1],
    [stackX, L.rLog * 1.4, stackZ - L.rLog * 1.9],
    [stackX, L.rLog * (1.1 + Math.sqrt(3)), stackZ],
    [stackX, L.rLog * 1.4, stackZ + L.rLog * 1.9],
    [stackX, 0.010 * S, stackZ + L.rLog * 2.1]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.010 * S, 12, 6, { closed: true, profile: 'strap' });
  animGroup.add(makeMesh('firewood_stack_strap', strapGeo, matLeather));
  strapGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_origin', animGroup, [0, 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('interior_socket', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasSideKettle ? [L.stumpX, L.stumpH + 0.008 * S, L.stumpZ] : [L.halfSpan + 0.22 * S, 0, 0.08 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_camp_spit_roast',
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