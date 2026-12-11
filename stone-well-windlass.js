// Asset: stone_well_windlass | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval cobblestone well with staggered ashlar masonry, rotary windlass drum + ratchet & crank,
// prismatic-hoist stave bucket, flared shingle gable roof, heraldry lintel decal, and asymmetric wrought-iron hanging lantern.

export const meta = {
  id: 'stone_well_windlass',
  name: 'Stone Well Windlass',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_crank', 'water_source', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['well', 'windlass', 'medieval', 'village', 'stone', 'water', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepping stone approach facing +Z for village characters',
    roof_mount: 'Peak of the well roof or top beam for birds, weathervanes, or status VFX',
    interior_socket: 'Inside the hanging wooden bucket for water, loot, or glowing relic pickups',
    wall_mount: 'Right post timber mount for hanging tools or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_cobble',
      options: ['mossy_cobble', 'sandstone_keep', 'slate_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.62,
      max: 0.88,
      step: 0.04
    },
    hasRoofAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankTurn: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Village Well',
      values: { colorway: 'mossy_cobble', accentColor: '', wellRadius: 0.74, hasRoofAndLantern: true, crankTurn: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Sandstone Well',
      values: { colorway: 'sandstone_keep', accentColor: '', wellRadius: 0.62, hasRoofAndLantern: false, crankTurn: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Citadel Well',
      values: { colorway: 'slate_citadel', accentColor: '', wellRadius: 0.88, hasRoofAndLantern: true, crankTurn: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Well',
      values: { colorway: 'mossy_cobble', accentColor: '#FF9E2C', wellRadius: 0.78, hasRoofAndLantern: true, crankTurn: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Well',
      values: { colorway: 'sandstone_keep', accentColor: '#00E5FF', wellRadius: 0.80, hasRoofAndLantern: false, crankTurn: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_market_stall',
    'wooden_water_trough',
    'cobblestone_lantern_post',
    'village_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_cobble', 'sandstone_keep', 'slate_citadel'], 'mossy_cobble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wellRadius = clamp(options.wellRadius, 0.62, 0.88, 0.74);
  const hasRoofAndLantern = options.hasRoofAndLantern !== undefined ? Boolean(options.hasRoofAndLantern) : true;
  const crankTurn = clamp(options.crankTurn, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wellRadius, hasRoofAndLantern, crankTurn, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_cobble:   { stone: '#7A828E', stoneAlt: '#646C78', wood: '#8B5B34', woodDark: '#5E3A1E', roof: '#4A5D73', moss: '#56A846', water: '#2A7DA8', glow: '#FF9E2C' },
    sandstone_keep: { stone: '#C4A87E', stoneAlt: '#A88A60', wood: '#7C4D2B', woodDark: '#523018', roof: '#9A4438', moss: '#6E9E44', water: '#2D8C9E', glow: '#FFAD3B' },
    slate_citadel:  { stone: '#5F6775', stoneAlt: '#4A515E', wood: '#6A4428', woodDark: '#472B17', roof: '#34475C', moss: '#3F8448', water: '#236B94', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_cobble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWell = wellRadius * S;
  const wallThick = 0.16 * S;
  const rInner = rWell - wallThick;
  const plinthH = 0.14 * S;
  const rPlinth = rWell + 0.36 * S;
  const shaftH = 0.84 * S;
  const rimY = plinthH + shaftH;
  const copingH = 0.095 * S;
  const waterY = plinthH + shaftH * 0.42;
  const postX = rWell - wallThick * 0.45;
  const postW = 0.14 * S;
  const postTopY = rimY + copingH + 1.18 * S;
  const windlassY = rimY + copingH + 0.68 * S;
  const rDrum = 0.095 * S;
  const drumLen = (postX - postW * 0.5) * 2 - 0.04 * S;
  const bucketH = 0.28 * S;
  const rBucketTop = 0.145 * S;
  const rBucketBot = 0.112 * S;
  const bucketRestY = rimY + copingH + 0.08 * S;
  const bucketTravel = (crankTurn - 0.5) * 0.44 * S;
  const roofW = (rWell * 2 + 0.72 * S);
  const roofD = (rWell * 2 + 0.68 * S);
  const pitchH = 0.82 * S;
  const roofThick = 0.10 * S;
  const roofSag = Math.max(0.06, roleProfile.roofSag || 0.08) * S;
  const roofBaseY = postTopY - 0.06 * S;

  const L = strictLayout({
    S, rWell, wallThick, rInner, plinthH, rPlinth, shaftH, rimY, copingH, waterY,
    postX, postW, postTopY, windlassY, rDrum, drumLen,
    bucketH, rBucketTop, rBucketBot, bucketRestY, bucketTravel,
    roofW, roofD, pitchH, roofThick, roofSag, roofBaseY
  });

  const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matStoneAlt = makeMat('mat_well_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.90, metalness: 0.02 });
  const matWood = makeMat('mat_well_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_well_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
  const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.64, metalness: 0.06, microKind: 'roof_tiles' });
  const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matRope = makeMat('mat_well_rope', 'cloth_accent', { color: '#C6A36D', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
  const matMoss = makeMat('mat_well_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
  const matWater = makeMat('mat_well_water', 'glass_clear', { color: pal.water, roughness: 0.10, metalness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.08 });
  const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_cobble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_stone_alt) matByName.mat_well_stone_alt.color.set(p.stoneAlt);
    if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
    if (matByName.mat_well_wood_dark) matByName.mat_well_wood_dark.color.set(p.woodDark);
    if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
    if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
    if (matByName.mat_well_water) matByName.mat_well_water.color.set(p.water);
    if (matByName.mat_well_lantern_glow) {
      matByName.mat_well_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_well_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_well_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Stepped cobblestone plinth + front approach slab
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.52],
    [L.rPlinth - 0.045 * S, L.plinthH * 0.72],
    [L.rPlinth - 0.075 * S, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('well_stone_plinth', plinthGeo, matStoneAlt));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.plinthH * 0.82, 0.34 * S, 0.025 * S, 2, 2.4));
  const frontStep = markNamedPart(makeMesh('well_front_step', frontStepGeo, matStone));
  frontStep.position.set(0, L.plinthH * 0.41, L.rWell + 0.14 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  // 2. Hollow stone well cylinder + glistening water fill
  const wellWallGeo = makeLatheProfile([
    [L.rInner, L.plinthH - 0.02 * S],
    [L.rWell + 0.03 * S, L.plinthH - 0.02 * S],
    [L.rWell, L.plinthH + L.shaftH * 0.45],
    [L.rWell - 0.015 * S, L.rimY],
    [L.rInner, L.rimY],
    [L.rInner, L.plinthH - 0.02 * S]
  ], 20);
  const wellWall = markNamedPart(makeMesh('well_stone_shaft', wellWallGeo, matStone));
  animGroup.add(wellWall);
  wellWallGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.04 * S],
    [L.rInner + 0.015 * S, L.waterY - 0.04 * S],
    [L.rInner + 0.015 * S, L.waterY],
    [0, L.waterY]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 3. Staggered chunky ashlar masonry blocks + coping capstones + iron tension hoop
  const blockW = (2 * Math.PI * L.rWell) / 10 * 0.84;
  const blockH = L.shaftH * 0.30;
  const blockD = 0.085 * S;
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW, blockH, blockD, 0.018 * S, 1, 2.4));
  for (let row = 0; row < 3; row++) {
    const count = 10;
    const rowY = L.plinthH + blockH * (0.52 + row * 1.02);
    const phase = (row % 2) * (Math.PI / count);
    for (let i = 0; i < count; i++) {
      const ang = phase + (i / count) * Math.PI * 2;
      const radialJitter = (rand() - 0.5) * 0.016 * S;
      const rPos = L.rWell - 0.018 * S + radialJitter;
      const stoneMat = (i + row) % 3 === 0 ? matStoneAlt : matStone;
      const blk = makeMesh(`well_ashlar_${row}_${i}`, blockGeo, stoneMat);
      blk.position.set(Math.sin(ang) * rPos, rowY, Math.cos(ang) * rPos);
      blk.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.05);
      animGroup.add(blk);
    }
  }
  blockGeo.dispose();

  const copeCount = 12;
  const copeW = (2 * Math.PI * (L.rWell + 0.02 * S)) / copeCount * 0.90;
  const copeGeo = bakeConvexEdgeHighlight(makeRoundedBox(copeW, L.copingH, L.wallThick + 0.085 * S, 0.020 * S, 2, 2.4));
  for (let i = 0; i < copeCount; i++) {
    const ang = (i / copeCount) * Math.PI * 2 + Math.PI / copeCount;
    const rMid = (L.rWell + L.rInner) * 0.5 + 0.008 * S;
    const cope = makeMesh(`well_coping_${i}`, copeGeo, i % 2 === 0 ? matStone : matStoneAlt);
    cope.position.set(Math.sin(ang) * rMid, L.rimY + L.copingH * 0.48, Math.cos(ang) * rMid);
    cope.rotation.set((rand() - 0.5) * 0.03, ang, (rand() - 0.5) * 0.03);
    animGroup.add(cope);
  }
  copeGeo.dispose();

  const wellHoopGeo = new THREE.TorusGeometry(L.rWell + 0.032 * S, 0.016 * S, 8, 28);
  const wellHoop = markNamedPart(makeMesh('well_iron_hoop', wellHoopGeo, matIron));
  wellHoop.rotation.x = Math.PI * 0.5;
  wellHoop.position.set(0, L.plinthH + L.shaftH * 0.72, 0);
  animGroup.add(wellHoop);
  wellHoopGeo.dispose();

  // 4. Asymmetric moss mounds + resting spare wooden pitcher on plinth
  const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 11 });
  for (const [mi, ang, rOff, sc] of [
    [1, 0.72, L.rWell + 0.14 * S, 1.05],
    [2, -0.85, L.rWell + 0.16 * S, 0.85],
    [3, 2.45, L.rWell + 0.13 * S, 1.15],
    [4, -2.35, L.rWell + 0.15 * S, 0.92]
  ]) {
    const moss = makeMesh(`well_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(Math.sin(ang) * rOff, L.plinthH + 0.025 * S, Math.cos(ang) * rOff);
    moss.scale.setScalar(sc);
    moss.rotation.y = ang;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const pitcherGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.125 * S, 0.11 * S],
    [0.078 * S, 0.22 * S],
    [0.092 * S, 0.28 * S],
    [0.068 * S, 0.28 * S],
    [0.060 * S, 0.22 * S],
    [0, 0.20 * S]
  ], 14);
  const pitcher = markNamedPart(makeMesh('well_plinth_pitcher', pitcherGeo, matWoodDark));
  const pitcherAng = -0.58;
  const rPitcherPos = L.rWell + 0.18 * S;
  pitcher.position.set(Math.sin(pitcherAng) * rPitcherPos, L.plinthH - 0.008 * S, Math.cos(pitcherAng) * rPitcherPos);
  animGroup.add(pitcher);
  pitcherGeo.dispose();

  // 5. Twin timber upright posts, iron shoes, tie beam & knee braces
  const postH = L.postTopY - L.plinthH + 0.04 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, 2.45));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.11 * S, L.postW + 0.045 * S, 0.012 * S, 1, 2.6));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.13 * S, 0.13 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`well_timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH - 0.02 * S + postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.rimY + L.copingH + 0.045 * S, 0);
    animGroup.add(shoe);

    const bearing = makeMesh(`well_axle_bearing_${tag}`, bearingGeo, matIron);
    bearing.position.set(px - sgn * (L.postW * 0.5 + 0.018 * S), L.windlassY, 0);
    animGroup.add(bearing);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`well_bearing_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(px - sgn * (L.postW * 0.5 + 0.042 * S), L.windlassY + 0.032 * S, sz * 0.036 * S);
      animGroup.add(rv);
    }

    makeStrutBetween(
      `well_knee_brace_${tag}`,
      [px - sgn * L.postW * 0.35, L.postTopY - 0.42 * S, 0],
      [px - sgn * (L.postW * 0.35 + 0.34 * S), L.postTopY - 0.08 * S, 0],
      0.036 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S }
    );
  }
  postGeo.dispose(); shoeGeo.dispose(); bearingGeo.dispose();

  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.24 * S, 0.13 * S, 0.15 * S, 0.018 * S, 2, 2.45));
  const tieBeam = markNamedPart(makeMesh('well_top_tie_beam', tieBeamGeo, matWoodDark));
  tieBeam.position.set(0, L.postTopY - 0.04 * S, 0);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // Ratchet pawl mounted on left (+X) post above ratchet wheel
  const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0.015 * S], [0.095 * S, 0.012 * S], [0.105 * S, -0.022 * S], [0.072 * S, -0.032 * S], [-0.018 * S, -0.015 * S]
  ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S }));
  const pawl = markNamedPart(makeMesh('well_ratchet_pawl', pawlGeo, matIron));
  pawl.position.set(L.drumLen * 0.42, L.windlassY + L.rDrum + 0.042 * S, -0.04 * S);
  pawl.rotation.x = 0.24;
  animGroup.add(pawl);
  pawlGeo.dispose();

  // 6. Articulated Rotary Windlass Drum + Ratchet Wheel + Crank Arm (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.windlassY, 0], {
    role: 'windlass_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'x' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_crank_offset', { rot: [crankTurn * Math.PI * 2, 0, 0] });

  const halfDrum = L.drumLen * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -halfDrum],
    [L.rDrum * 0.92, -halfDrum],
    [L.rDrum * 1.02, -halfDrum + 0.035 * S],
    [L.rDrum * 0.94, 0],
    [L.rDrum * 1.02, halfDrum - 0.035 * S],
    [L.rDrum * 0.92, halfDrum],
    [0, halfDrum]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('windlass_wooden_drum', drumGeo, matWood));
  drumMesh.rotation.z = Math.PI * 0.5;
  rotorOffset.add(drumMesh);
  drumGeo.dispose();

  const axleSpan = L.postX * 2 + L.postW + 0.22 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5 - 0.04 * S],
    [0.028 * S, -axleSpan * 0.5 - 0.04 * S],
    [0.028 * S, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 12);
  const axleMesh = makeMesh('windlass_iron_axle', axleGeo, matIron);
  axleMesh.rotation.z = Math.PI * 0.5;
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  const flangeGeo = new THREE.TorusGeometry(L.rDrum * 1.04, 0.015 * S, 8, 20);
  for (const sgn of [-1, 1]) {
    const fl = makeMesh(`windlass_drum_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
    fl.rotation.y = Math.PI * 0.5;
    fl.position.set(sgn * (halfDrum - 0.03 * S), 0, 0);
    rotorOffset.add(fl);
  }
  flangeGeo.dispose();

  const ratchetPts = makeCogPoints(12, L.rDrum * 1.38, L.rDrum * 1.06, 0.44);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.030 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetMesh = markNamedPart(makeMesh('windlass_ratchet_gear', ratchetGeo, matIron));
  ratchetMesh.position.set(L.drumLen * 0.42, 0, 0);
  rotorOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rDrum + 0.014 * S, 0.017 * S, 8, 20);
  for (let c = -3; c <= 3; c++) {
    const coil = makeMesh(`windlass_rope_coil_${c + 3}`, coilGeo, matRope);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(c * 0.032 * S, 0, 0);
    rotorOffset.add(coil);
  }
  coilGeo.dispose();

  // S-curved forged iron crank arm + wooden handle grip on right (-X) end
  const crankX = -(L.postX + L.postW * 0.5 + 0.09 * S);
  const crankArmGeo = makeTaperedTube([
    [crankX + 0.04 * S, 0, 0],
    [crankX, 0.04 * S, 0.03 * S],
    [crankX - 0.02 * S, 0.16 * S, 0.04 * S],
    [crankX - 0.025 * S, 0.25 * S, 0]
  ], [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 12, 10, { profile: 'strap', aspect: 1.5 });
  const crankArm = markNamedPart(makeMesh('windlass_crank_arm', crankArmGeo, matIron));
  rotorOffset.add(crankArm);
  crankArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, 0.05 * S],
    [0.028 * S, 0.15 * S],
    [0.034 * S, 0.19 * S],
    [0, 0.20 * S]
  ], 12);
  const crankGrip = markNamedPart(makeMesh('windlass_crank_grip', gripGeo, matWood));
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(crankX - 0.025 * S, 0.25 * S, 0);
  rotorOffset.add(crankGrip);
  gripGeo.dispose();

  const gripCap = makeMesh('windlass_crank_cap', rivetGeo, matBrass);
  gripCap.position.set(crankX - 0.225 * S, 0.25 * S, 0);
  gripCap.scale.setScalar(1.4);
  rotorOffset.add(gripCap);
  rivetGeo.dispose();

  // 7. Articulated Hanging Bucket (prismatic_slide) + Connecting Rope
  const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', animGroup, [0, L.bucketRestY, 0], {
    role: 'bucket_hoist',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.26 * S, 0.26 * S] },
    defaultOpenRatio: crankTurn
  }));
  const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_hoist_offset', { rot: [0, 0, 0], pos: [0, L.bucketTravel, 0] });

  const bWall = 0.022 * S;
  const bucketGeo = makeLatheProfile([
    [0, 0],
    [L.rBucketBot, 0],
    [L.rBucketTop, L.bucketH],
    [L.rBucketTop - bWall, L.bucketH],
    [L.rBucketBot - bWall, bWall],
    [0, bWall]
  ], 16);
  const bucketMesh = markNamedPart(makeMesh('well_wooden_bucket', bucketGeo, matWood));
  bucketOffset.add(bucketMesh);
  bucketGeo.dispose();

  const bWaterGeo = makeLatheProfile([
    [0, L.bucketH * 0.72],
    [L.rBucketTop - bWall * 1.15, L.bucketH * 0.72],
    [L.rBucketTop - bWall * 1.15, L.bucketH * 0.78],
    [0, L.bucketH * 0.78]
  ], 14);
  const bWater = makeMesh('well_bucket_water', bWaterGeo, matWater, false);
  bucketOffset.add(bWater);
  bWaterGeo.dispose();

  for (const [hi, hy, hr] of [[1, L.bucketH * 0.26, L.rBucketBot + 0.012 * S], [2, L.bucketH * 0.78, L.rBucketTop - 0.002 * S]]) {
    const bHoop = makeMesh(`well_bucket_hoop_${hi}`, new THREE.TorusGeometry(hr, 0.010 * S, 8, 18), matIron);
    bHoop.rotation.x = Math.PI * 0.5;
    bHoop.position.set(0, hy, 0);
    bucketOffset.add(bHoop);
  }

  const bailApexY = L.bucketH + 0.14 * S;
  const bailGeo = makeTaperedTube([
    [-L.rBucketTop + 0.005 * S, L.bucketH - 0.01 * S, 0],
    [-L.rBucketTop * 0.85, L.bucketH + 0.095 * S, 0],
    [0, bailApexY, 0],
    [L.rBucketTop * 0.85, L.bucketH + 0.095 * S, 0],
    [L.rBucketTop - 0.005 * S, L.bucketH - 0.01 * S, 0]
  ], 0.010 * S, 14, 8);
  const bailMesh = markNamedPart(makeMesh('well_bucket_bail', bailGeo, matIron));
  bucketOffset.add(bailMesh);
  bailGeo.dispose();

  const ropeKnotGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 5 });
  const ropeKnot = makeMesh('well_rope_knot', ropeKnotGeo, matRope);
  ropeKnot.position.set(0, bailApexY + 0.012 * S, 0);
  bucketOffset.add(ropeKnot);
  ropeKnotGeo.dispose();

  const bailWorldY = L.bucketRestY + L.bucketTravel + bailApexY;
  makeStrutBetween(
    'well_hoist_rope',
    [0, L.windlassY - L.rDrum * 0.65, 0],
    [0, bailWorldY, 0],
    0.015 * S, matRope, { parent: animGroup, embed: 0.02 * S }
  );

  // 8. Conditional Structure: Flared Shingle Gable Roof + Heraldry + Asymmetric Hanging Lantern
  let roofPeakY = L.postTopY + 0.10 * S;
  if (hasRoofAndLantern) {
    const roofGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('well_flared_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.13 * S, 0.14 * S, 0.022 * S, 2, 2.5));
    const ridgeBeam = markNamedPart(makeMesh('well_ridge_beam', ridgeGeo, matWoodDark));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();
    roofPeakY = L.roofBaseY + L.pitchH + 0.11 * S;

    // Gable end triangles on +X and -X matched to evalFlaredRoofY(..., 'x')
    const gHalfD = L.roofD * 0.42;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
      const gz = -gHalfD + (k / 8) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.11 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
      const g = makeMesh(`well_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
      g.position.set(sgn * (L.postX - 0.01 * S), L.roofBaseY, 0);
      animGroup.add(g);
    }
    gableGeo.dispose();

    // Front lintel heraldry plaque + 512px medieval_heraldry decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.055 * S, 0.012 * S, 1, 2.5));
    const plaque = markNamedPart(makeMesh('well_heraldry_plaque', plaqueGeo, matWoodDark));
    plaque.position.set(0, L.roofBaseY + 0.04 * S, L.roofD * 0.44);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_well_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.roof
      });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('well_heraldry_crest', plaque, heraldryMat, [0.24 * S, 0.24 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric wrought-iron hanging lantern on left (+X) post
    const lBrkX = L.postX + L.postW * 0.45;
    const lTipX = lBrkX + 0.28 * S;
    const lBrkY = L.postTopY - 0.26 * S;
    const bracketGeo = makeTaperedTube([
      [lBrkX - 0.02 * S, lBrkY - 0.16 * S, 0],
      [lBrkX + 0.08 * S, lBrkY - 0.04 * S, 0],
      [lTipX, lBrkY, 0]
    ], 0.014 * S, 10, 8);
    const lanternBracket = markNamedPart(makeMesh('well_lantern_bracket', bracketGeo, matIron));
    animGroup.add(lanternBracket);
    bracketGeo.dispose();

    const lanternTopY = lBrkY - 0.11 * S;
    makeStrutBetween('well_lantern_chain', [lTipX, lBrkY, 0], [lTipX, lanternTopY, 0], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0.095 * S], [0.025 * S, 0.085 * S], [0.095 * S, 0.018 * S], [0.095 * S, 0], [0, 0]
    ], 6);
    const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lTipX, lanternTopY - 0.09 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseY = lanternTopY - 0.27 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.084 * S, 0.028 * S], [0, 0.028 * S]
    ], 6);
    const lanBase = makeMesh('well_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lTipX, lanBaseY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.064 * S, 0.155 * S], [0, 0.155 * S]
    ], 6);
    const lanCore = markNamedPart(makeMesh('well_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lTipX, lanBaseY + 0.024 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const ma = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
      const mx = lTipX + Math.cos(ma) * 0.074 * S;
      const mz = Math.sin(ma) * 0.074 * S;
      makeStrutBetween(`well_lantern_bar_${m}`, [mx, lanBaseY + 0.02 * S, mz], [mx, lanternTopY - 0.085 * S, mz], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }
  } else {
    // Open-frame forged iron post finial caps when roof is disabled
    const finialGeo = makeLatheProfile([
      [0, 0], [L.postW * 0.58, 0], [L.postW * 0.54, 0.045 * S], [0.035 * S, 0.11 * S], [0.042 * S, 0.15 * S], [0, 0.19 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
      const fn = makeMesh(`well_post_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matIron);
      fn.position.set(sgn * L.postX, L.postTopY + 0.02 * S, 0);
      animGroup.add(fn);
    }
    finialGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rWell + 0.30 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, roofPeakY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', bucketOffset, [0, L.bucketH * 0.80, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [-L.postX - L.postW * 0.52, L.rimY + 0.42 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(wellWall, { name: 'col_well_basin', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(animGroup, { name: 'col_well_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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