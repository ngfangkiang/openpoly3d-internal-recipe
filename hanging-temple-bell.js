// Asset: hanging_temple_bell | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// East Asian timber belfry pavilion (shoro) with swinging bronze bonsho bell,
// suspended striker log (shumoku), flared tiled roof, and stone temple lantern.

export const meta = {
  id: 'hanging_temple_bell',
  name: 'Hanging Temple Bell',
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
  affordances: ['building_exterior', 'interactive_bell', 'night_lantern', 'equippable_sockets'],
  sceneTags: ['temple', 'bell', 'bonsho', 'shrine', 'feudal_japan', 'belfry', 'east_asian', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stone step approach for offerings or standing NPCs',
    roof_mount: 'Top center of the belfry ridge for birds, spirits, or weather VFX',
    bell_fx: 'Centered on the swinging bronze bell for acoustic shockwave or chime VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_cedar',
      options: ['vermilion_cedar', 'aged_temple', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    belfrySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.8,
      max: 2.5,
      step: 0.1
    },
    hasStrikerAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vermilion Temple Belfry',
      values: { colorway: 'vermilion_cedar', accentColor: '', belfrySpan: 2.1, hasStrikerAndLantern: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Quiet Mountain Bell',
      values: { colorway: 'aged_temple', accentColor: '', belfrySpan: 1.8, hasStrikerAndLantern: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Shoro',
      values: { colorway: 'imperial_gold', accentColor: '', belfrySpan: 2.5, hasStrikerAndLantern: true, swingAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Chime',
      values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', belfrySpan: 2.2, hasStrikerAndLantern: true, swingAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bronze Bell',
      values: { colorway: 'aged_temple', accentColor: '#00E5FF', belfrySpan: 2.3, hasStrikerAndLantern: false, swingAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'torii_shrine_gate',
    'stone_temple_lantern',
    'wooden_ema_plaque_stand',
    'temple_incense_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_cedar', 'aged_temple', 'imperial_gold'], 'vermilion_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const belfrySpan = clamp(options.belfrySpan, 1.8, 2.5, 2.1);
  const hasStrikerAndLantern = options.hasStrikerAndLantern !== undefined ? Boolean(options.hasStrikerAndLantern) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, belfrySpan, hasStrikerAndLantern, swingAmount, nightMode, scale: S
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
    vermilion_cedar: {
      lacquer: '#B8342A',
      timber: '#6E4726',
      stone: '#7D848E',
      roof: '#3B4654',
      bronze: '#4E6B5C',
      gold: '#D8A648',
      rope: '#C93B4B',
      glow: '#FF9E2C'
    },
    aged_temple: {
      lacquer: '#6C4B33',
      timber: '#4E3624',
      stone: '#737A80',
      roof: '#353C46',
      bronze: '#45685B',
      gold: '#C49A52',
      rope: '#E2D4B7',
      glow: '#FFAE42'
    },
    imperial_gold: {
      lacquer: '#9E2A2B',
      timber: '#59341E',
      stone: '#8B877E',
      roof: '#2E435A',
      bronze: '#5A4A36',
      gold: '#E8B949',
      rope: '#D4A24C',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthLowerW = (belfrySpan + 0.92) * S;
  const plinthLowerD = 2.68 * S;
  const plinthLowerH = 0.24 * S;
  const plinthUpperW = (belfrySpan + 0.44) * S;
  const plinthUpperD = 2.18 * S;
  const plinthUpperH = 0.16 * S;
  const deckY = plinthLowerH + plinthUpperH;
  const postSpanX = belfrySpan * 0.44 * S;
  const postSpanZ = 0.84 * S;
  const postW = 0.21 * S;
  const pillarBaseH = 0.14 * S;
  const pillarH = 2.02 * S;
  const beamY = deckY + pillarH - 0.10 * S;
  const roofBaseY = deckY + pillarH + 0.04 * S;
  const roofW = (belfrySpan + 1.05) * S;
  const roofD = 2.95 * S;
  const pitchH = 1.12 * S;
  const roofThick = 0.14 * S;
  const roofSag = (roleProfile.roofSag || 0.14) * S;
  const bellHookY = beamY - 0.06 * S;
  const bellH = 1.08 * S;
  const rBellTop = 0.26 * S;
  const rBellMid = 0.34 * S;
  const rBellLip = 0.40 * S;
  const strikerPivotY = beamY - 0.04 * S;
  const strikerZ = postSpanZ + 0.02 * S;
  const strikerDropY = 1.12 * S;
  const swingRad = swingAmount * 0.32;

  const L = strictLayout({
    S,
    plinthLowerW, plinthLowerD, plinthLowerH,
    plinthUpperW, plinthUpperD, plinthUpperH,
    deckY, postSpanX, postSpanZ, postW, pillarBaseH, pillarH,
    beamY, roofBaseY, roofW, roofD, pitchH, roofThick, roofSag,
    bellHookY, bellH, rBellTop, rBellMid, rBellLip,
    strikerPivotY, strikerZ, strikerDropY, swingRad
  });

  const matStone = makeMat('mat_belfry_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTimber = makeMat('mat_belfry_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.03
  });
  const matLacquer = makeMat('mat_belfry_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.44, metalness: 0.06
  });
  const matRoof = makeMat('mat_belfry_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles'
  });
  const matBronze = makeMat('mat_bell_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matGold = makeMat('mat_bell_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_belfry_iron', 'metal_hardware', {
    color: '#343A42', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_rope_accent', 'cloth_accent', {
    color: pal.rope, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matShrub = makeMat('mat_moss_shrub', 'primary_surface', {
    color: '#4B8E42', roughness: 0.84, metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_belfry_lacquer) matByName.mat_belfry_lacquer.color.set(p.lacquer);
    if (matByName.mat_belfry_timber) matByName.mat_belfry_timber.color.set(p.timber);
    if (matByName.mat_belfry_stone) matByName.mat_belfry_stone.color.set(p.stone);
    if (matByName.mat_belfry_roof) matByName.mat_belfry_roof.color.set(p.roof);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_gold) matByName.mat_bell_gold.color.set(p.gold);
    if (matByName.mat_rope_accent) matByName.mat_rope_accent.color.set(p.rope);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  // 1. Stepped stone plinth & front entry steps
  const lowerPlinth = markNamedPart(makeMesh(
    'belfry_plinth_lower',
    makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.06 * S, 2, 2.45),
    matStone
  ));
  lowerPlinth.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(lowerPlinth);

  const upperPlinth = markNamedPart(makeMesh(
    'belfry_plinth_upper',
    makeRoundedBox(L.plinthUpperW, L.plinthUpperH + 0.02 * S, L.plinthUpperD, 0.05 * S, 2, 2.45),
    matStone
  ));
  upperPlinth.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.01 * S, 0);
  animGroup.add(upperPlinth);

  const step1 = makeMesh('belfry_step_1', makeRoundedBox(1.06 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
  step1.position.set(0, 0.07 * S, L.plinthLowerD * 0.5 + 0.12 * S);
  const step2 = makeMesh('belfry_step_2', makeRoundedBox(0.92 * S, 0.14 * S, 0.30 * S, 0.03 * S, 2, 2.5), matStone);
  step2.position.set(0, L.plinthLowerH + 0.05 * S, L.plinthUpperD * 0.5 + 0.10 * S);
  animGroup.add(step1, step2);

  // 2. Four timber pillars, chiseled stone bases, tie beams & eaves brackets
  const baseStoneGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.postW * 1.48, L.pillarBaseH, L.postW * 1.48, 0.03 * S, 1, 2.4, 0.86)
  ));
  const pillarGeo = makeRoundedBox(L.postW, L.pillarH, L.postW, 0.035 * S, 2, 2.45, 0.92);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, 0.09 * S, L.postW * 1.18, 0.016 * S, 1, 2.6));
  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.16 * S, 0.02 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postSpanX;
      const pz = sz * L.postSpanZ;

      const baseStone = makeMesh(`pillar_base_${tag}`, baseStoneGeo, matStone);
      baseStone.position.set(px, L.deckY + L.pillarBaseH * 0.5 - 0.02 * S, pz);
      animGroup.add(baseStone);

      const pillar = markNamedPart(makeMesh(`belfry_pillar_${tag}`, pillarGeo, matLacquer));
      pillar.position.set(px, L.deckY + L.pillarH * 0.5 + 0.02 * S, pz);
      animGroup.add(pillar);

      const collar = makeMesh(`pillar_collar_${tag}`, collarGeo, matGold);
      collar.position.set(px, L.deckY + L.pillarBaseH + 0.03 * S, pz);
      animGroup.add(collar);

      const corbelX = makeMesh(`dougong_x_${tag}`, corbelGeo, matTimber);
      corbelX.position.set(px, L.beamY + 0.08 * S, pz);
      const corbelZ = makeMesh(`dougong_z_${tag}`, corbelGeo, matTimber);
      corbelZ.position.set(px, L.beamY + 0.16 * S, pz);
      corbelZ.rotation.y = Math.PI * 0.5;
      animGroup.add(corbelX, corbelZ);
    }
  }
  baseStoneGeo.dispose();
  pillarGeo.dispose();
  collarGeo.dispose();
  corbelGeo.dispose();

  // Horizontal upper lintels & lower side rails (offset vertically at corners to prevent coplanar Z-fighting)
  const lintelXGeo = makeRoundedBox(L.postSpanX * 2 + 0.42 * S, 0.15 * S, 0.16 * S, 0.025 * S, 2, 2.5);
  const lintelZGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.postSpanZ * 2 + 0.40 * S, 0.025 * S, 2, 2.5);
  for (const sz of [-1, 1]) {
    const lx = makeMesh(`upper_lintel_${sz > 0 ? 'f' : 'b'}`, lintelXGeo, matLacquer);
    lx.position.set(0, L.beamY, sz * L.postSpanZ);
    animGroup.add(lx);
  }
  for (const sx of [-1, 1]) {
    const lz = makeMesh(`upper_lintel_${sx > 0 ? 'l' : 'r'}`, lintelZGeo, matTimber);
    lz.position.set(sx * L.postSpanX, L.beamY - 0.14 * S, 0);
    animGroup.add(lz);
  }
  lintelXGeo.dispose();
  lintelZGeo.dispose();

  const lowerRailZGeo = makeRoundedBox(0.11 * S, 0.11 * S, L.postSpanZ * 2 - 0.08 * S, 0.02 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`lower_rail_${sx > 0 ? 'l' : 'r'}`, lowerRailZGeo, matTimber);
    rail.position.set(sx * L.postSpanX, L.deckY + 0.32 * S, 0);
    animGroup.add(rail);
  }
  lowerRailZGeo.dispose();

  const backRail = makeMesh(
    'lower_rail_back',
    makeRoundedBox(L.postSpanX * 2 - 0.08 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5),
    matTimber
  );
  backRail.position.set(0, L.deckY + 0.44 * S, -L.postSpanZ);
  animGroup.add(backRail);

  // Heavy central suspension crossbeam
  const crossbeam = markNamedPart(makeMesh(
    'bell_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX * 2 + 0.36 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.45)),
    matTimber
  ));
  crossbeam.position.set(0, L.beamY, 0);
  animGroup.add(crossbeam);

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.22 * S, 0.24 * S, 0.015 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbeam_cap_${sx > 0 ? 'l' : 'r'}`, beamCapGeo, matGold);
    cap.position.set(sx * (L.postSpanX + 0.18 * S), L.beamY, 0);
    animGroup.add(cap);
  }
  beamCapGeo.dispose();

  // 3. Sweeping flared East Asian tiled roof, gables, ridge beam & finials
  const roofMesh = markNamedPart(makeMesh(
    'belfry_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matRoof
  ));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);

  const gHalfD = L.postSpanZ * 0.96;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.postSpanX * 0.92, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`belfry_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matLacquer);
    gable.position.set(sx * (L.postSpanX * 0.92), L.roofBaseY, 0);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  const ridgeBeam = markNamedPart(makeMesh(
    'belfry_ridge_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
    matRoof
  ));
  ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
  animGroup.add(ridgeBeam);

  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.09 * S, 0], [0.13 * S, 0.16 * S], [0.05 * S, 0.30 * S], [-0.04 * S, 0.22 * S]],
    0.10 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matGold);
    fin.position.set(sx * (L.roofW * 0.5 + 0.02 * S), L.roofBaseY + L.pitchH + 0.08 * S, 0);
    if (sx < 0) fin.rotation.y = Math.PI;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const centerFinialGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0.02 * S], [0.08 * S, 0.09 * S], [0.10 * S, 0.18 * S],
    [0.04 * S, 0.28 * S], [0, 0.34 * S]
  ], lodSeg(14, 10));
  const centerFinial = makeMesh('roof_center_finial', centerFinialGeo, matGold);
  centerFinial.position.set(0, L.roofBaseY + L.pitchH + 0.12 * S, 0);
  animGroup.add(centerFinial);
  centerFinialGeo.dispose();

  // Eaves wadang circular motif decals (front & back)
  const wadangMat = makeCanvasDecal('mat_belfry_wadang', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.roof, primaryColor: pal.gold, accentColor: pal.lacquer
    });
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.26, clipCircle: true });

  const eavesPlaqueGeo = makeLatheProfile([
    [0, 0], [0.15 * S, 0], [0.15 * S, 0.05 * S], [0.13 * S, 0.06 * S], [0, 0.06 * S]
  ], lodSeg(16, 10));
  for (const sz of [-1, 1]) {
    const med = makeMesh(`eaves_medallion_${sz > 0 ? 'f' : 'b'}`, eavesPlaqueGeo, matRoof);
    med.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    med.position.set(0, L.beamY + 0.01 * S, sz * (L.postSpanZ + 0.06 * S));
    animGroup.add(med);
    mountSurfaceDecal(`wadang_decal_${sz > 0 ? 'f' : 'b'}`, med, wadangMat, [0.24 * S, 0.24 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  eavesPlaqueGeo.dispose();

  // 4. Hero Centerpiece: Swinging Bronze Temple Bell (bonsho) on zeroed pendulum pivot
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellHookY, 0], {
    role: 'bell_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-18, 18] }
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [L.swingRad, 0, 0] });

  // Forged iron hook & dragon-loop crown (ryuzu) bridging crossbeam to bell dome
  const ironHook = makeMesh('bell_iron_hook', new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 14), matIron);
  ironHook.position.set(0, 0.02 * S, 0);
  bellOffset.add(ironHook);

  const ryuzuPoints = [
    [-0.12 * S, -0.22 * S, 0],
    [-0.11 * S, -0.07 * S, 0],
    [0, -0.02 * S, 0],
    [0.11 * S, -0.07 * S, 0],
    [0.12 * S, -0.22 * S, 0]
  ];
  const ryuzuGeo = makeTaperedTube(ryuzuPoints, [0.036 * S, 0.044 * S, 0.052 * S, 0.044 * S, 0.036 * S], 14, 8);
  const ryuzuArch = markNamedPart(makeMesh('bell_ryuzu_crown', ryuzuGeo, matBronze));
  bellOffset.add(ryuzuArch);
  ryuzuGeo.dispose();

  const ryuzuCollar = makeMesh(
    'bell_crown_collar',
    makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.045 * S], [0.14 * S, 0.075 * S], [0, 0.075 * S]], lodSeg(16, 10)),
    matGold
  );
  ryuzuCollar.position.set(0, -0.24 * S, 0);
  bellOffset.add(ryuzuCollar);

  // Watertight hollow-bottomed bronze bell body via makeLatheProfile
  const bellTopY = -0.21 * S;
  const bellBotY = bellTopY - L.bellH;
  const bellProfile = [
    [0, bellTopY - 0.14 * S],
    [L.rBellTop * 0.72, bellTopY - 0.16 * S],
    [L.rBellMid * 0.76, bellTopY - L.bellH * 0.54],
    [L.rBellLip * 0.78, bellBotY + 0.06 * S],
    [L.rBellLip * 0.88, bellBotY],
    [L.rBellLip * 0.99, bellBotY + 0.015 * S],
    [L.rBellLip, bellBotY + 0.09 * S],
    [L.rBellMid * 1.03, bellTopY - L.bellH * 0.68],
    [L.rBellMid, bellTopY - L.bellH * 0.34],
    [L.rBellTop * 1.08, bellTopY - 0.14 * S],
    [L.rBellTop * 0.84, bellTopY - 0.05 * S],
    [0, bellTopY]
  ];
  const bellBodyGeo = makeLatheProfile(bellProfile, lodSeg(26, 18));
  const bellBody = markNamedPart(makeMesh('temple_bell_body', bellBodyGeo, matBronze));
  bellOffset.add(bellBody);
  bellBodyGeo.dispose();

  // Raised horizontal bronze molding bands
  for (const [bIdx, yFrac, rBand] of [
    [1, 0.24, L.rBellMid * 1.015],
    [2, 0.56, L.rBellMid * 1.045],
    [3, 0.88, L.rBellLip * 1.012]
  ]) {
    const band = makeMesh(`bell_molding_band_${bIdx}`, new THREE.TorusGeometry(rBand, 0.016 * S, 8, lodSeg(24, 16)), matGold);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, bellTopY - L.bellH * yFrac, 0);
    bellOffset.add(band);
  }

  // Stylized chunky boss studs (chichi) around the upper bell shoulder
  const rStud = 0.022 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  const studRows = [0.28, 0.36, 0.44];
  for (let q = 0; q < 4; q++) {
    const baseAng = q * Math.PI * 0.5 + Math.PI * 0.25;
    for (let ri = 0; ri < studRows.length; ri++) {
      const sy = bellTopY - L.bellH * studRows[ri];
      const rRow = L.rBellMid * (0.99 + ri * 0.014);
      for (const dAng of [-0.17, 0, 0.17]) {
        const ang = baseAng + dAng;
        const stud = makeMesh(`bell_stud_${q}_${ri}_${dAng > 0 ? 'p' : (dAng < 0 ? 'n' : 'c')}`, studGeo, matGold);
        stud.position.set(Math.sin(ang) * rRow, sy, Math.cos(ang) * rRow);
        bellOffset.add(stud);
      }
    }
  }
  studGeo.dispose();

  // Lotus striking medallions (tsukiza) on front (+Z) and back (-Z) lower bell belly
  const lotusDecalMat = makeCanvasDecal('mat_bell_lotus_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3A2E1A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.gold;
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * w * 0.20, h * 0.5 + Math.sin(a) * h * 0.20, w * 0.11, h * 0.06, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.26, metalness: 0.42, clipCircle: true });

  const tsukizaGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.022 * S], [0.098 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 10));
  for (const sz of [-1, 1]) {
    const tsukiza = markNamedPart(makeMesh(`bell_tsukiza_${sz > 0 ? 'f' : 'b'}`, tsukizaGeo, matGold));
    tsukiza.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    tsukiza.position.set(0, bellTopY - L.bellH * 0.74, sz * (L.rBellMid * 1.03));
    bellOffset.add(tsukiza);
    mountSurfaceDecal(`bell_lotus_decal_${sz > 0 ? 'f' : 'b'}`, tsukiza, lotusDecalMat, [0.18 * S, 0.18 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: bellOffset
    });
  }
  tsukizaGeo.dispose();

  // 5. Optional Swinging Striker Beam (shumoku), Stone Lantern & Wooden Temple Plaque
  if (hasStrikerAndLantern) {
    const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', animGroup, [0, L.strikerPivotY, L.strikerZ], {
      role: 'striker_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-30, 14] }
    }));
    const strikerOffset = makeOffsetGroup(strikerPivot, 'striker_offset', { rot: [-L.swingRad * 0.85, 0, 0] });

    const rStriker = 0.072 * S;
    const strikerLen = 0.86 * S;
    const strikerGeo = makeLatheProfile([
      [0, -strikerLen * 0.5],
      [rStriker * 0.92, -strikerLen * 0.5],
      [rStriker, -strikerLen * 0.44],
      [rStriker * 0.96, strikerLen * 0.44],
      [rStriker * 0.88, strikerLen * 0.5],
      [0, strikerLen * 0.5]
    ], lodSeg(14, 10));
    const strikerLog = markNamedPart(makeMesh('striker_log', strikerGeo, matTimber));
    strikerLog.rotation.x = Math.PI * 0.5;
    strikerLog.position.set(0, -L.strikerDropY, 0.06 * S);
    strikerOffset.add(strikerLog);
    strikerGeo.dispose();

    const strikerCapGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rStriker * 0.98, 0.014 * S, 8, 14));
    for (const [ci, cz] of [[1, -0.32 * S], [2, 0.42 * S]]) {
      const cap = makeMesh(`striker_band_${ci}`, strikerCapGeo, matGold);
      cap.position.set(0, -L.strikerDropY, cz);
      strikerOffset.add(cap);
    }
    strikerCapGeo.dispose();

    for (const [si, sz] of [[1, -0.18 * S], [2, 0.24 * S]]) {
      makeStrutBetween(
        `striker_chain_${si}`,
        [0, 0.02 * S, sz * 0.55],
        [0, -L.strikerDropY + rStriker * 0.65, sz],
        0.012 * S,
        matIron,
        { parent: strikerOffset, embed: 0.02 * S }
      );
    }

    const ropePts = [
      [0, -L.strikerDropY, 0.47 * S],
      [0, -L.strikerDropY - 0.18 * S, 0.54 * S],
      [0.02 * S, -L.strikerDropY - 0.44 * S, 0.56 * S],
      [0.01 * S, -L.strikerDropY - 0.66 * S, 0.53 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, [0.022 * S, 0.020 * S, 0.020 * S, 0.026 * S], 12, 8);
    const pullRope = makeMesh('striker_pull_rope', ropeGeo, matRope);
    strikerOffset.add(pullRope);
    ropeGeo.dispose();

    // Asymmetric Stone Temple Lantern (ishidoro) clamped inside right-front lower plinth corner
    const lanX = -(L.plinthLowerW * 0.5 - 0.34 * S);
    const lanZ = L.plinthLowerD * 0.5 - 0.34 * S;
    const lanBaseY = L.plinthLowerH - 0.02 * S;

    const lanBase = makeMesh('stone_lantern_base', makeFaceted(makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.03 * S, 1, 2.4, 0.86)), matStone);
    lanBase.position.set(lanX, lanBaseY + 0.06 * S, lanZ);
    const lanShaft = makeMesh('stone_lantern_shaft', makeLatheProfile([
      [0, 0], [0.10 * S, 0], [0.075 * S, 0.28 * S], [0.095 * S, 0.52 * S], [0, 0.52 * S]
    ], lodSeg(12, 8)), matStone);
    lanShaft.position.set(lanX, lanBaseY + 0.10 * S, lanZ);
    const lanDeck = makeMesh('stone_lantern_deck', makeFaceted(makeRoundedBox(0.34 * S, 0.08 * S, 0.34 * S, 0.025 * S, 1, 2.5)), matStone);
    lanDeck.position.set(lanX, lanBaseY + 0.64 * S, lanZ);
    const lanGlow = markNamedPart(makeMesh('stone_lantern_glow', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.025 * S, 1, 2.5), matLanternGlow, false));
    lanGlow.position.set(lanX, lanBaseY + 0.78 * S, lanZ);
    const lanCap = makeMesh('stone_lantern_roof', makeLatheProfile([
      [0, 0], [0.26 * S, 0.02 * S], [0.22 * S, 0.07 * S], [0.08 * S, 0.16 * S], [0.04 * S, 0.23 * S], [0, 0.26 * S]
    ], 6), matStone);
    lanCap.position.set(lanX, lanBaseY + 0.88 * S, lanZ);
    animGroup.add(lanBase, lanShaft, lanDeck, lanGlow, lanCap);

    for (const [ci, cx, cz] of [[1, -0.10, 0.10], [2, 0.10, 0.10], [3, -0.10, -0.10], [4, 0.10, -0.10]]) {
      const mullion = makeMesh(`lantern_post_${ci}`, makeRoundedBox(0.036 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.5), matStone);
      mullion.position.set(lanX + cx * S, lanBaseY + 0.78 * S, lanZ + cz * S);
      animGroup.add(mullion);
    }

    // Asymmetric Wooden Temple Plaque Stand clamped inside left-front lower plinth corner
    const plqX = L.plinthLowerW * 0.5 - 0.34 * S;
    const plqZ = L.plinthLowerD * 0.5 - 0.30 * S;
    const plqPost = makeMesh('plaque_stand_post', makeRoundedBox(0.09 * S, 0.68 * S, 0.09 * S, 0.018 * S, 1, 2.5), matTimber);
    plqPost.position.set(plqX, lanBaseY + 0.34 * S, plqZ);
    const plqBoard = markNamedPart(makeMesh('temple_plaque_board', makeRoundedBox(0.42 * S, 0.32 * S, 0.06 * S, 0.015 * S, 2, 2.5), matTimber));
    plqBoard.position.set(plqX, lanBaseY + 0.64 * S, plqZ + 0.02 * S);
    plqBoard.rotation.y = -0.22;
    const plqCap = makeMesh('temple_plaque_cap', makeRoundedBox(0.48 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.5), matRoof);
    plqCap.position.set(plqX, lanBaseY + 0.82 * S, plqZ + 0.02 * S);
    plqCap.rotation.y = -0.22;
    animGroup.add(plqPost, plqBoard, plqCap);

    const plaqueDecalMat = makeCanvasDecal('mat_temple_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8D8BC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.lacquer;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#38261A';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BELL PAVILION', w * 0.5, h * 0.42, w - 56);
      ctx2d.font = 'bold 26px serif';
      ctx2d.fillStyle = pal.lacquer;
      ctx2d.fillText('STRIKE GENTLY', w * 0.5, h * 0.68, w - 56);
    }, { width: 512, height: 384, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('temple_plaque_text', plqBoard, plaqueDecalMat, [0.36 * S, 0.25 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Grounded vinyl cloud-puff moss shrubs tucked inside rear plinth corners (back_34 & top_down polish)
  const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
  for (const [si, sx, sz, sc] of [
    [1, -(L.plinthLowerW * 0.5 - 0.30 * S), -(L.plinthLowerD * 0.5 - 0.30 * S), 1.0],
    [2, L.plinthLowerW * 0.5 - 0.32 * S, -(L.plinthLowerD * 0.5 - 0.28 * S), 0.88],
    [3, -(L.plinthLowerW * 0.5 - 0.58 * S), -(L.plinthLowerD * 0.5 - 0.24 * S), 0.72]
  ]) {
    const shrub = makeMesh(`belfry_shrub_${si}`, shrubGeo, matShrub);
    shrub.position.set(sx, L.plinthLowerH + 0.12 * sc * S, sz);
    shrub.rotation.y = (rand() - 0.5) * 0.5;
    shrub.scale.setScalar(sc);
    animGroup.add(shrub);
  }
  shrubGeo.dispose();

  // 7. Standard sockets & analytical colliders
  addSocket('front_entry', animGroup, [0, L.plinthLowerH, L.plinthLowerD * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.36 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('bell_fx', bellOffset, [0, bellTopY - L.bellH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_structure',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(bellOffset, {
    name: 'col_temple_bell',
    type: 'capsule',
    parentNode: bellOffset,
    layer: 'mechanism'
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