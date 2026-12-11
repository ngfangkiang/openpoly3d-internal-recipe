// Asset: bronze_temple_bell | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// East Asian cast-bronze temple bell (bonsho) suspended in a timber belfry pavilion
// Features interactive bell & striker pivots, flared roof toggle, and night lantern glow

export const meta = {
  id: 'bronze_temple_bell',
  name: 'Bronze Temple Bell',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_bell', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['temple', 'bell', 'bronze', 'shrine', 'belfry', 'feudal_japan', 'east_asian', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stone step approach aligned for ringing the temple bell',
    roof_mount: 'Top ridge center anchor for decorative finials or status effects',
    bell_strike_fx: 'Front lotus strike medallion on the bell for impact VFX rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_temple',
      options: ['verdigris_temple', 'imperial_gilt', 'obsidian_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.2,
      step: 0.05
    },
    hasPavilionRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrikerBeam: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Verdigris Temple Belfry',
      values: { colorway: 'verdigris_temple', accentColor: '', bellScale: 1.0, hasPavilionRoof: true, hasStrikerBeam: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Shrine Frame',
      values: { colorway: 'obsidian_shrine', accentColor: '', bellScale: 0.8, hasPavilionRoof: false, hasStrikerBeam: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Bell',
      values: { colorway: 'imperial_gilt', accentColor: '', bellScale: 1.2, hasPavilionRoof: true, hasStrikerBeam: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Evening Bell',
      values: { colorway: 'verdigris_temple', accentColor: '#FF9E2C', bellScale: 1.05, hasPavilionRoof: true, hasStrikerBeam: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Courtyard Striker Bell',
      values: { colorway: 'imperial_gilt', accentColor: '#FF9E2C', bellScale: 1.1, hasPavilionRoof: false, hasStrikerBeam: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'temple_stone_lantern',
    'wooden_incense_censer',
    'vermilion_torii_gate',
    'temple_offering_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_temple', 'imperial_gilt', 'obsidian_shrine'], 'verdigris_temple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellScale = clamp(options.bellScale, 0.8, 1.2, 1.0);
  const hasPavilionRoof = options.hasPavilionRoof !== undefined ? Boolean(options.hasPavilionRoof) : true;
  const hasStrikerBeam = options.hasStrikerBeam !== undefined ? Boolean(options.hasStrikerBeam) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellScale, hasPavilionRoof, hasStrikerBeam, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    verdigris_temple: {
      stone: '#7A828C',
      timber: '#8F322B',
      roof: '#3B4856',
      bronze: '#4F6B5E',
      brass: '#D4A24C',
      rope: '#CBB282',
      glow: '#FF9E2C'
    },
    imperial_gilt: {
      stone: '#8C887E',
      timber: '#9E2A2B',
      roof: '#2E4C5E',
      bronze: '#7C5A2E',
      brass: '#E6B84C',
      rope: '#D6BE8E',
      glow: '#FFB838'
    },
    obsidian_shrine: {
      stone: '#666E78',
      timber: '#4E3A2C',
      roof: '#2E343D',
      bronze: '#3D444C',
      brass: '#C49A48',
      rope: '#B8A078',
      glow: '#FF7B2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_temple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 2.90 * S;
  const plinthD = 2.90 * S;
  const plinthH1 = 0.22 * S;
  const plinthH2 = 0.16 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const postX = 0.92 * S;
  const postZ = 0.92 * S;
  const postH = 2.28 * S;
  const rPillar = 0.105 * S;
  const beamY = plinthTopY + postH;
  const roofW = 3.25 * S;
  const roofD = 3.25 * S;
  const pitchH = 1.05 * S;
  const roofThick = 0.14 * S;
  const roofSag = (roleProfile.roofSag || 0.14) * S;
  const roofBaseY = beamY + 0.12 * S;

  const rBellLip = 0.43 * bellScale * S;
  const rBellShoulder = 0.34 * bellScale * S;
  const bellBodyH = 1.06 * bellScale * S;
  const bellCrownH = 0.20 * bellScale * S;
  const bellPivotY = beamY - 0.04 * S;
  const bellStrikeY = bellPivotY - bellCrownH - bellBodyH * 0.74;
  const rStriker = 0.068 * bellScale * S;
  const strikerLen = 0.78 * S;
  const strikerZ = postZ + 0.02 * S;

  const L = strictLayout({
    S,
    bellScale,
    plinthW,
    plinthD,
    plinthH1,
    plinthH2,
    plinthTopY,
    postX,
    postZ,
    postH,
    rPillar,
    beamY,
    roofW,
    roofD,
    pitchH,
    roofThick,
    roofSag,
    roofBaseY,
    rBellLip,
    rBellShoulder,
    bellBodyH,
    bellCrownH,
    bellPivotY,
    bellStrikeY,
    rStriker,
    strikerLen,
    strikerZ,
    hasPavilionRoof,
    hasStrikerBeam
  });

  const matStone = makeMat('mat_belfry_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTimber = makeMat('mat_belfry_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_belfry_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
  });
  const matBronze = makeMat('mat_bell_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_temple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_belfry_stone) matByName.mat_belfry_stone.color.set(p.stone);
    if (matByName.mat_belfry_timber) matByName.mat_belfry_timber.color.set(p.timber);
    if (matByName.mat_belfry_roof) matByName.mat_belfry_roof.color.set(p.roof);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.50);
    }
  });

  // Stepped stone plinth & resonance basin
  const plinthLower = markNamedPart(makeMesh(
    'belfry_plinth_lower',
    makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.055 * S, 2, 2.45),
    matStone
  ));
  plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthLower);

  const plinthUpper = markNamedPart(makeMesh(
    'belfry_plinth_upper',
    makeRoundedBox(L.plinthW - 0.30 * S, L.plinthH2, L.plinthD - 0.30 * S, 0.045 * S, 2, 2.45),
    matStone
  ));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
  animGroup.add(plinthUpper);

  const stepLower = makeMesh(
    'belfry_step_lower',
    makeRoundedBox(1.16 * S, L.plinthH1 * 0.55, 0.36 * S, 0.025 * S, 2, 2.5),
    matStone
  );
  stepLower.position.set(0, L.plinthH1 * 0.275, L.plinthD * 0.5 + 0.14 * S);
  animGroup.add(stepLower);

  const stepUpper = makeMesh(
    'belfry_step_upper',
    makeRoundedBox(1.02 * S, L.plinthH1 + L.plinthH2 * 0.45, 0.26 * S, 0.025 * S, 2, 2.5),
    matStone
  );
  stepUpper.position.set(0, (L.plinthH1 + L.plinthH2 * 0.45) * 0.5, L.plinthD * 0.5 - 0.02 * S);
  animGroup.add(stepUpper);

  const basinGeo = makeLatheProfile([
    [0, 0],
    [0.54 * S, 0],
    [0.56 * S, 0.075 * S],
    [0.48 * S, 0.090 * S],
    [0.44 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(22, 14));
  const resonanceBasin = markNamedPart(makeMesh('belfry_resonance_basin', basinGeo, matStone));
  resonanceBasin.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(resonanceBasin);
  basinGeo.dispose();

  // Four corner stone shoes & tapered lacquered pillars
  const shoeGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.55, 0],
    [L.rPillar * 1.48, 0.11 * S],
    [L.rPillar * 1.24, 0.16 * S],
    [0, 0.16 * S]
  ], lodSeg(14, 10));
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.06, 0],
    [L.rPillar * 1.02, L.postH * 0.35],
    [L.rPillar * 0.90, L.postH],
    [0, L.postH]
  ], lodSeg(16, 10));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.15, 0],
    [L.rPillar * 1.18, 0.045 * S],
    [L.rPillar * 1.10, 0.095 * S],
    [0, 0.095 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postX;
      const pz = sz * L.postZ;

      const shoe = makeMesh(`pillar_shoe_${tag}`, shoeGeo, matStone);
      shoe.position.set(px, L.plinthTopY - 0.015 * S, pz);
      animGroup.add(shoe);

      const pillar = markNamedPart(makeMesh(`belfry_pillar_${tag}`, pillarGeo, matTimber));
      pillar.position.set(px, L.plinthTopY + 0.12 * S, pz);
      animGroup.add(pillar);

      const baseCollar = makeMesh(`pillar_collar_bot_${tag}`, collarGeo, matBrass);
      baseCollar.position.set(px, L.plinthTopY + 0.14 * S, pz);
      animGroup.add(baseCollar);

      const topCollar = makeMesh(`pillar_collar_top_${tag}`, collarGeo, matBrass);
      topCollar.position.set(px, L.beamY - 0.24 * S, pz);
      animGroup.add(topCollar);
    }
  }
  shoeGeo.dispose();
  pillarGeo.dispose();
  collarGeo.dispose();

  // Lower tie rails on back and sides (front open for entry)
  const railH = 0.10 * S;
  const railThick = 0.09 * S;
  const railY = L.plinthTopY + 0.42 * S;
  const backRail = makeMesh(
    'belfry_tie_rail_back',
    makeRoundedBox(L.postX * 2 - L.rPillar * 1.2, railH, railThick, 0.02 * S, 1, 2.5),
    matTimber
  );
  backRail.position.set(0, railY, -L.postZ);
  animGroup.add(backRail);

  const sideRailGeo = makeRoundedBox(railThick, railH, L.postZ * 2 - L.rPillar * 1.2, 0.02 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sr = makeMesh(`belfry_tie_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTimber);
    sr.position.set(sx * L.postX, railY, 0);
    animGroup.add(sr);
  }
  sideRailGeo.dispose();

  // Upper perimeter eaves beams & diagonal knee braces
  const beamSpan = L.postX * 2 + 0.56 * S;
  const beamFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.17 * S, 0.15 * S, 0.025 * S, 2, 2.5));
  const beamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.17 * S, beamSpan, 0.025 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const bm = markNamedPart(makeMesh(`eave_beam_${sz > 0 ? 'f' : 'b'}`, beamFrontBackGeo, matTimber));
    bm.position.set(0, L.beamY, sz * L.postZ);
    animGroup.add(bm);
  }
  for (const sx of [-1, 1]) {
    const bm = markNamedPart(makeMesh(`eave_beam_${sx > 0 ? 'l' : 'r'}`, beamSideGeo, matTimber));
    bm.position.set(sx * L.postX, L.beamY + 0.02 * S, 0);
    animGroup.add(bm);
  }
  beamFrontBackGeo.dispose();
  beamSideGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      makeStrutBetween(
        `knee_brace_x_${tag}`,
        [sx * L.postX, L.beamY - 0.42 * S, sz * L.postZ],
        [sx * (L.postX - 0.40 * S), L.beamY, sz * L.postZ],
        0.036 * S,
        matTimber,
        { parent: animGroup, embed: 0.03 * S }
      );
      makeStrutBetween(
        `knee_brace_z_${tag}`,
        [sx * L.postX, L.beamY - 0.42 * S, sz * L.postZ],
        [sx * L.postX, L.beamY, sz * (L.postZ - 0.40 * S)],
        0.036 * S,
        matTimber,
        { parent: animGroup, embed: 0.03 * S }
      );
    }
  }

  // Central suspension crossbeam & hanging hook saddle
  const hangBeam = markNamedPart(makeMesh(
    'bell_hang_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.18 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5)),
    matTimber
  ));
  hangBeam.position.set(0, L.beamY + 0.08 * S, 0);
  animGroup.add(hangBeam);

  const hangSaddle = makeMesh(
    'bell_hang_saddle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.10 * S, 0.26 * S, 0.02 * S, 2, 2.5)),
    matBrass
  );
  hangSaddle.position.set(0, L.beamY + 0.19 * S, 0);
  animGroup.add(hangSaddle);

  const hangHookGeo = makeTaperedTube([
    [0, 0.12 * S, 0],
    [0, 0.02 * S, 0],
    [0, -0.05 * S, 0.03 * S],
    [0, -0.09 * S, 0],
    [0, -0.05 * S, -0.03 * S]
  ], 0.024 * S, 12, 8);
  const hangHook = makeMesh('bell_hang_hook', hangHookGeo, matBrass);
  hangHook.position.set(0, L.bellPivotY + 0.04 * S, 0);
  animGroup.add(hangHook);
  hangHookGeo.dispose();

  // Flared East Asian roof OR open-air decorative pillar caps
  if (L.hasPavilionRoof) {
    const roofMesh = markNamedPart(makeMesh(
      'belfry_flared_roof',
      makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
      matRoof
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.postZ * 0.96;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
      const gz = -gHalfD + (k / 8) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.postX * 0.95, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
      const g = makeMesh(`belfry_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
      g.position.set(sx * L.postX * 0.92, L.roofBaseY, 0);
      animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh(
      'belfry_ridge_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)),
      matRoof
    ));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const finialPts = [
      [-0.08 * S, 0], [0.09 * S, 0], [0.13 * S, 0.14 * S],
      [0.06 * S, 0.28 * S], [-0.04 * S, 0.24 * S], [-0.09 * S, 0.11 * S]
    ];
    const ridgeFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.09 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S }));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, ridgeFinialGeo, matBrass);
      fin.position.set(sx * (L.roofW * 0.48), L.roofBaseY + L.pitchH + 0.12 * S, 0);
      if (sx < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);
    }
    ridgeFinialGeo.dispose();

    const centerOrbGeo = makeLatheProfile([
      [0, 0], [0.14 * S, 0], [0.12 * S, 0.07 * S],
      [0.06 * S, 0.11 * S], [0.10 * S, 0.19 * S], [0.07 * S, 0.27 * S],
      [0.02 * S, 0.34 * S], [0, 0.36 * S]
    ], lodSeg(14, 10));
    const centerOrb = markNamedPart(makeMesh('roof_lotus_finial', centerOrbGeo, matBrass));
    centerOrb.position.set(0, L.roofBaseY + L.pitchH + 0.11 * S, 0);
    animGroup.add(centerOrb);
    centerOrbGeo.dispose();
  } else {
    const capGeo = makeLatheProfile([
      [0, 0], [L.rPillar * 1.32, 0], [L.rPillar * 1.25, 0.06 * S],
      [L.rPillar * 0.72, 0.11 * S], [L.rPillar * 0.88, 0.18 * S],
      [L.rPillar * 0.32, 0.25 * S], [0, 0.27 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = makeMesh(`open_post_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
        cap.position.set(sx * L.postX, L.beamY + 0.09 * S, sz * L.postZ);
        animGroup.add(cap);
      }
    }
    capGeo.dispose();
  }

  // Hero Cast-Bronze Temple Bell (mounted on interactive bell_pivot)
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellPivotY, 0], {
    role: 'bell_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] }
  }));

  const crownArchGeo = makeTaperedTube([
    [-0.10 * bellScale * S, -L.bellCrownH, 0],
    [-0.11 * bellScale * S, -L.bellCrownH * 0.35, 0],
    [0, 0.02 * S, 0],
    [0.11 * bellScale * S, -L.bellCrownH * 0.35, 0],
    [0.10 * bellScale * S, -L.bellCrownH, 0]
  ], [0.036 * bellScale * S, 0.044 * bellScale * S, 0.048 * bellScale * S, 0.044 * bellScale * S, 0.036 * bellScale * S], 16, 10);
  const bellCrownLoop = markNamedPart(makeMesh('bell_dragon_crown', crownArchGeo, matBrass));
  bellPivot.add(bellCrownLoop);
  crownArchGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, -L.bellCrownH - 0.05 * S],
    [0.17 * bellScale * S, -L.bellCrownH - 0.05 * S],
    [0.15 * bellScale * S, -L.bellCrownH + 0.03 * S],
    [0.09 * bellScale * S, -L.bellCrownH + 0.06 * S],
    [0, -L.bellCrownH + 0.06 * S]
  ], lodSeg(18, 12));
  const crownCap = makeMesh('bell_crown_collar', crownCapGeo, matBrass);
  bellPivot.add(crownCap);
  crownCapGeo.dispose();

  // Thick-walled watertight hollow bronze bell profile
  const topY = -L.bellCrownH;
  const botY = topY - L.bellBodyH;
  const wallT = 0.046 * bellScale * S;
  const bellPts = [
    [0, topY + 0.01 * S],
    [L.rBellShoulder * 0.68, topY],
    [L.rBellShoulder * 0.94, topY - L.bellBodyH * 0.08],
    [L.rBellShoulder * 1.00, topY - L.bellBodyH * 0.24],
    [L.rBellShoulder * 1.05, topY - L.bellBodyH * 0.56],
    [L.rBellLip * 0.94, topY - L.bellBodyH * 0.84],
    [L.rBellLip, botY + 0.025 * S],
    [L.rBellLip * 0.97, botY],
    [L.rBellLip - wallT, botY],
    [L.rBellLip - wallT * 1.15, botY + 0.04 * S],
    [L.rBellShoulder * 1.00 - wallT, topY - L.bellBodyH * 0.56],
    [L.rBellShoulder * 0.88 - wallT, topY - L.bellBodyH * 0.14],
    [0, topY - L.bellBodyH * 0.10]
  ];
  const bellGeo = makeLatheProfile(bellPts, lodSeg(28, 18), null, 38);
  const bellBody = markNamedPart(makeMesh('bell_bronze_body', bellGeo, matBronze));
  bellPivot.add(bellBody);
  bellGeo.dispose();

  // Horizontal bronze relief sound bands
  const bandSpecs = [
    ['upper', 0.15, L.rBellShoulder * 0.985, 0.015 * bellScale * S],
    ['mid', 0.52, L.rBellShoulder * 1.045, 0.016 * bellScale * S],
    ['lower', 0.86, L.rBellLip * 0.955, 0.018 * bellScale * S]
  ];
  for (const [bTag, yFrac, rBand, rTube] of bandSpecs) {
    const bGeo = new THREE.TorusGeometry(rBand, rTube, 8, lodSeg(26, 16));
    const bMesh = makeMesh(`bell_band_${bTag}`, bGeo, matBrass);
    bMesh.rotation.x = Math.PI * 0.5;
    bMesh.position.set(0, topY - L.bellBodyH * yFrac, 0);
    bellPivot.add(bMesh);
    bGeo.dispose();
  }

  // 4 vertical cast ribs
  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
    const c = Math.cos(ang), sn = Math.sin(ang);
    makeStrutBetween(
      `bell_rib_${ri + 1}`,
      [c * L.rBellShoulder * 0.96, topY - L.bellBodyH * 0.14, sn * L.rBellShoulder * 0.96],
      [c * L.rBellLip * 0.95, topY - L.bellBodyH * 0.87, sn * L.rBellLip * 0.95],
      0.013 * bellScale * S,
      matBrass,
      { parent: bellPivot, embed: 0.01 * S, radialSeg: 6 }
    );
  }

  // Raised cast bosses (chichi) in 4 upper panels
  const bossGeo = new THREE.SphereGeometry(0.019 * bellScale * S, 7, 5);
  for (let q = 0; q < 4; q++) {
    const baseAng = q * Math.PI * 0.5;
    for (let row = 0; row < 2; row++) {
      const yB = topY - L.bellBodyH * (0.24 + row * 0.11);
      const rB = L.rBellShoulder * (1.005 + row * 0.02);
      for (let col = -1; col <= 1; col++) {
        const a = baseAng + col * 0.24;
        const boss = makeMesh(`bell_boss_${q + 1}_${row + 1}_${col + 2}`, bossGeo, matBrass);
        boss.position.set(Math.sin(a) * rB, yB, Math.cos(a) * rB);
        bellPivot.add(boss);
      }
    }
  }
  bossGeo.dispose();

  // Lotus strike-point medallions (+Z front & -Z back) with 512px motif decal
  const matLotusDecal = makeCanvasDecal('mat_bell_lotus_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.bronze,
      primaryColor: pal.brass,
      accentColor: '#FFF3D1'
    });
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.45, clipCircle: true });

  const strikeLocalY = topY - L.bellBodyH * 0.74;
  const rStrike = L.rBellShoulder * 1.07 + (L.rBellLip - L.rBellShoulder) * 0.58;
  const bezelGeo = new THREE.TorusGeometry(0.095 * bellScale * S, 0.016 * bellScale * S, 8, 18);
  const discGeo = makeLatheProfile([
    [0, -0.008 * S], [0.092 * bellScale * S, -0.008 * S],
    [0.092 * bellScale * S, 0.010 * S], [0, 0.010 * S]
  ], 18);

  for (const sz of [1, -1]) {
    const bezel = makeMesh(`bell_strike_bezel_${sz > 0 ? 'f' : 'b'}`, bezelGeo, matBrass);
    bezel.position.set(0, strikeLocalY, sz * rStrike);
    bellPivot.add(bezel);

    const disc = makeMesh(`bell_strike_disc_${sz > 0 ? 'f' : 'b'}`, discGeo, matBronze);
    disc.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    disc.position.set(0, strikeLocalY, sz * (rStrike - 0.006 * S));
    bellPivot.add(disc);

    mountSurfaceDecal(`bell_lotus_medallion_${sz > 0 ? 'f' : 'b'}`, disc, matLotusDecal, [0.165 * bellScale * S, 0.165 * bellScale * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: bellPivot
    });
  }
  bezelGeo.dispose();
  discGeo.dispose();

  // Optional suspended wooden striker beam (shumoku)
  if (L.hasStrikerBeam) {
    const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', animGroup, [0, L.beamY - 0.05 * S, L.strikerZ], {
      role: 'striker_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-24, 18] }
    }));

    const logLocalY = L.bellStrikeY - (L.beamY - 0.05 * S);
    const logGeo = makeLatheProfile([
      [0, -L.strikerLen * 0.5],
      [L.rStriker * 1.05, -L.strikerLen * 0.48],
      [L.rStriker * 1.12, -L.strikerLen * 0.15],
      [L.rStriker * 0.92, L.strikerLen * 0.48],
      [0, L.strikerLen * 0.5]
    ], lodSeg(14, 10));
    const strikerLog = markNamedPart(makeMesh('striker_log', logGeo, matTimber));
    strikerLog.rotation.x = Math.PI * 0.5;
    strikerLog.position.set(0, logLocalY, 0);
    strikerPivot.add(strikerLog);
    logGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rStriker * 1.08, 0.012 * S, 8, 14);
    for (const [ci, cz] of [[1, -L.strikerLen * 0.34], [2, L.strikerLen * 0.30]]) {
      const band = makeMesh(`striker_band_${ci}`, capRingGeo, matBrass);
      band.position.set(0, logLocalY, cz);
      strikerPivot.add(band);

      makeStrutBetween(
        `striker_rope_${ci}`,
        [0, 0.02 * S, cz * 0.55],
        [0, logLocalY + L.rStriker * 0.95, cz],
        0.012 * S,
        matRope,
        { parent: strikerPivot, embed: 0.015 * S, radialSeg: 6 }
      );
    }
    capRingGeo.dispose();

    const pullCordGeo = makeTaperedTube([
      [0, logLocalY, L.strikerLen * 0.46],
      [0, logLocalY - 0.18 * S, L.strikerLen * 0.50],
      [0, logLocalY - 0.38 * S, L.strikerLen * 0.48]
    ], 0.011 * S, 10, 6);
    const pullCord = makeMesh('striker_pull_rope', pullCordGeo, matRope);
    strikerPivot.add(pullCord);
    pullCordGeo.dispose();

    const pullKnob = makeMesh('striker_pull_knob', makeRoundedBox(0.055 * S, 0.08 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
    pullKnob.position.set(0, logLocalY - 0.39 * S, L.strikerLen * 0.48);
    strikerPivot.add(pullKnob);
  }

  // Hero Asymmetric Accents: front-left hanging paper lantern & back-right stone incense pedestal
  const lantX = L.postX + 0.28 * S;
  const lantZ = L.postZ + 0.14 * S;
  const lantTopY = L.beamY - 0.24 * S;
  makeStrutBetween(
    'lantern_bracket_arm',
    [L.postX, lantTopY, L.postZ],
    [lantX + 0.06 * S, lantTopY, lantZ + 0.04 * S],
    0.022 * S,
    matBrass,
    { parent: animGroup, embed: 0.03 * S }
  );
  makeStrutBetween(
    'lantern_hang_cord',
    [lantX, lantTopY, lantZ],
    [lantX, lantTopY - 0.14 * S, lantZ],
    0.010 * S,
    matRope,
    { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
  );
  const lanternBodyGeo = makeLatheProfile([
    [0, -0.17 * S], [0.08 * S, -0.17 * S], [0.135 * S, -0.08 * S],
    [0.145 * S, 0], [0.135 * S, 0.08 * S], [0.08 * S, 0.17 * S], [0, 0.17 * S]
  ], lodSeg(14, 10));
  const lanternBody = markNamedPart(makeMesh('temple_lantern_glow', lanternBodyGeo, matGlow, false));
  lanternBody.position.set(lantX, lantTopY - 0.30 * S, lantZ);
  animGroup.add(lanternBody);
  lanternBodyGeo.dispose();

  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.10 * S, 0], [0.10 * S, 0.035 * S], [0, 0.035 * S]
  ], 12);
  const lantCapTop = makeMesh('temple_lantern_cap_top', lantCapGeo, matTimber);
  lantCapTop.position.set(lantX, lantTopY - 0.14 * S, lantZ);
  const lantCapBot = makeMesh('temple_lantern_cap_bot', lantCapGeo, matTimber);
  lantCapBot.position.set(lantX, lantTopY - 0.49 * S, lantZ);
  animGroup.add(lantCapTop, lantCapBot);
  lantCapGeo.dispose();

  const urnX = -L.postX * 0.62;
  const urnZ = -L.postZ * 0.62;
  const urnGeo = makeLatheProfile([
    [0, 0], [0.18 * S, 0], [0.14 * S, 0.10 * S],
    [0.11 * S, 0.24 * S], [0.19 * S, 0.36 * S], [0.16 * S, 0.42 * S],
    [0.12 * S, 0.36 * S], [0, 0.36 * S]
  ], lodSeg(14, 10));
  const incenseUrn = markNamedPart(makeMesh('temple_incense_urn', urnGeo, matStone));
  incenseUrn.position.set(urnX, L.plinthTopY - 0.015 * S, urnZ);
  animGroup.add(incenseUrn);
  urnGeo.dispose();

  const emberMesh = makeMesh('incense_ember_glow', new THREE.SphereGeometry(0.055 * S, 8, 6), matGlow, false);
  emberMesh.scale.set(1.2, 0.45, 1.2);
  emberMesh.position.set(urnX, L.plinthTopY + 0.36 * S, urnZ);
  animGroup.add(emberMesh);

  // Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 + 0.20 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'roof_mount',
    animGroup,
    [0, L.hasPavilionRoof ? L.roofBaseY + L.pitchH + 0.46 * S : L.beamY + 0.26 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );
  addSocket('bell_strike_fx', bellPivot, [0, strikeLocalY, rStrike + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_belfry_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(bellBody, {
    name: 'col_bronze_bell',
    type: 'capsule',
    parentNode: bellPivot,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_belfry_bounds',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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