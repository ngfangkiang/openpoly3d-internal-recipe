// Asset: temple_bell | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sculpted East Asian belfry pavilion (Shōrō) with articulated bronze Bonshō bell & swinging Shumoku striker.
// Features sweeping flared eaves, 512px wadang medallions, stone lantern (Tōrō), and day/night warm glow.

export const meta = {
  id: 'temple_bell',
  name: 'Feudal Temple Bell Pavilion',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['building_exterior', 'interactive_bell', 'night_lanterns', 'equippable_sockets'],
  sceneTags: ['temple', 'bell', 'bonsho', 'shoro', 'shrine', 'feudal_japan', 'pavilion', 'east_asian', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepped stone entrance facing +Z for shrine visitors or ritual props',
    roof_mount: 'Center crest of the main ridge beam for rooftop talismans or birds',
    bell_sound_fx: 'Bottom acoustic mouth of the swinging bronze bell for shockwave or chime VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_bronze',
      options: ['vermilion_bronze', 'aged_cypress', 'imperial_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pavilionWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasLanternAndStriker: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bellSwing: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vermilion Shoro Belfry',
      values: { colorway: 'vermilion_bronze', accentColor: '', pavilionWidth: 3.2, hasLanternAndStriker: true, bellSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cypress Shrine',
      values: { colorway: 'aged_cypress', accentColor: '', pavilionWidth: 2.6, hasLanternAndStriker: false, bellSwing: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Belfry',
      values: { colorway: 'imperial_ebony', accentColor: '', pavilionWidth: 3.8, hasLanternAndStriker: true, bellSwing: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Vespers Bell',
      values: { colorway: 'vermilion_bronze', accentColor: '#FF9E2C', pavilionWidth: 3.4, hasLanternAndStriker: true, bellSwing: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Pavilion',
      values: { colorway: 'aged_cypress', accentColor: '#FF9E2C', pavilionWidth: 3.6, hasLanternAndStriker: false, bellSwing: -0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'torii_shrine_gate',
    'stone_temple_lantern',
    'wooden_ema_board',
    'bonsai_pine_courtyard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_bronze', 'aged_cypress', 'imperial_ebony'], 'vermilion_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pavilionWidth = clamp(options.pavilionWidth, 2.6, 3.8, 3.2);
  const hasLanternAndStriker = options.hasLanternAndStriker !== undefined ? Boolean(options.hasLanternAndStriker) : true;
  const bellSwing = clamp(options.bellSwing, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, pavilionWidth, hasLanternAndStriker, bellSwing, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vermilion_bronze: {
      timber: '#B8392E', beam: '#5B3824', stone: '#7C838C', roof: '#3B4652',
      bronze: '#48685B', brass: '#D9A74A', iron: '#343A42', rope: '#C93B4B', glow: '#FF9E2C'
    },
    aged_cypress: {
      timber: '#9A6D44', beam: '#664326', stone: '#83898F', roof: '#465159',
      bronze: '#5A6E62', brass: '#D4A24C', iron: '#3A3E44', rope: '#E6D6B8', glow: '#FFBE42'
    },
    imperial_ebony: {
      timber: '#4A362B', beam: '#32241D', stone: '#6D747E', roof: '#2E3A47',
      bronze: '#665C43', brass: '#E8BC52', iron: '#2C3138', rope: '#B82E3D', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const pavW = pavilionWidth * S;
  const pavD = (pavilionWidth * 0.88) * S;
  const plinthH = 0.24 * S;
  const daisH = 0.28 * S;
  const daisTopY = plinthH + daisH - 0.01 * S;
  const postH = 2.65 * S;
  const postX = pavW * 0.38;
  const postZ = pavD * 0.36;
  const eaveY = daisTopY + postH;
  const beamY = eaveY - 0.16 * S;
  const roofW = pavW + 1.15 * S;
  const roofD = pavD + 1.05 * S;
  const pitchH = 1.62 * S;
  const roofThick = 0.16 * S;
  const roofSag = Math.max(0.14, roleProfile.roofSag || 0.15) * S;
  const bellPivotY = beamY - 0.06 * S;
  const bellH = 1.18 * S;
  const rBellLip = 0.44 * S;
  const rBellWaist = 0.38 * S;
  const bellMouthY = bellPivotY - 0.34 * S - bellH;
  const strikerZ = rBellLip + 0.58 * S;

  const L = strictLayout({
    S, pavW, pavD,
    plinthW: pavW + 0.92 * S, plinthH, plinthD: pavD + 0.96 * S,
    daisW: pavW + 0.26 * S, daisH, daisD: pavD + 0.26 * S, daisTopY,
    postH, postX, postZ, eaveY, beamY,
    roofW, roofD, pitchH, roofThick, roofSag,
    bellPivotY, bellH, rBellLip, rBellWaist, bellMouthY, strikerZ
  });

  const matStone = makeMat('mat_bell_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTimber = makeMat('mat_bell_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matBeam = makeMat('mat_bell_beam', 'wood_natural', {
    color: pal.beam, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matRoof = makeMat('mat_bell_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
  });
  const matBronze = makeMat('mat_bell_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMoss = makeMat('mat_bell_moss', 'primary_surface', {
    color: '#4E8F43', roughness: 0.85, metalness: 0.02
  });
  const matGlow = makeMat('mat_bell_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_stone) matByName.mat_bell_stone.color.set(p.stone);
    if (matByName.mat_bell_timber) matByName.mat_bell_timber.color.set(p.timber);
    if (matByName.mat_bell_beam) matByName.mat_bell_beam.color.set(p.beam);
    if (matByName.mat_bell_roof) matByName.mat_bell_roof.color.set(p.roof);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_bell_lantern_glow) {
      matByName.mat_bell_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bell_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth, Dais & Front Entry Steps
  const plinthMesh = markNamedPart(makeMesh(
    'shoro_stone_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45),
    matStone
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const daisMesh = markNamedPart(makeMesh(
    'shoro_stone_dais',
    makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.05 * S, 2, 2.5, 0.96),
    matStone
  ));
  daisMesh.position.set(0, L.plinthH + L.daisH * 0.5 - 0.01 * S, 0);
  animGroup.add(daisMesh);

  const step1 = makeMesh('shoro_step_lower', makeRoundedBox(1.36 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
  step1.position.set(0, L.plinthH + 0.06 * S, L.daisD * 0.5 + 0.16 * S);
  const step2 = makeMesh('shoro_step_upper', makeRoundedBox(1.18 * S, 0.14 * S, 0.24 * S, 0.03 * S, 2, 2.5), matStone);
  step2.position.set(0, L.plinthH + 0.19 * S, L.daisD * 0.5 + 0.04 * S);
  animGroup.add(step1, step2);

  // 2. Four Chunky Timber Pillars, Soseki Pads, Balustrades & Bracket Complexes
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.5, 0.88));
  const postGeo = makeRoundedBox(0.23 * S, L.postH, 0.23 * S, 0.045 * S, 2, 2.45, 0.92);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.255 * S, 0.14 * S, 0.255 * S, 0.03 * S, 1, 2.6));
  const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.38 * S, 0.03 * S, 2, 2.5, 1.12));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postX;
      const pz = sz * L.postZ;

      const pad = makeMesh(`shoro_soseki_${tag}`, padGeo, matStone);
      pad.position.set(px, L.daisTopY + 0.05 * S, pz);
      const post = markNamedPart(makeMesh(`shoro_pillar_${tag}`, postGeo, matTimber));
      post.position.set(px, L.daisTopY + L.postH * 0.5 + 0.02 * S, pz);
      const collar = makeMesh(`shoro_pillar_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(px, L.daisTopY + 0.20 * S, pz);
      const capBlock = makeMesh(`shoro_masugumi_${tag}`, capBlockGeo, matBeam);
      capBlock.position.set(px, L.eaveY - 0.06 * S, pz);
      animGroup.add(pad, post, collar, capBlock);
    }
  }
  padGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); capBlockGeo.dispose();

  // Perimeter Tie Beams (Top) + Heavy Central Bell Ridge Beam
  const tieXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.42 * S, 0.20 * S, 0.19 * S, 0.03 * S, 2, 2.5));
  const tieZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.20 * S, L.postZ * 2 + 0.42 * S, 0.03 * S, 2, 2.5));

  const frontTie = markNamedPart(makeMesh('shoro_beam_front', tieXGeo, matTimber));
  frontTie.position.set(0, L.beamY, L.postZ);
  const backTie = makeMesh('shoro_beam_back', tieXGeo, matTimber);
  backTie.position.set(0, L.beamY, -L.postZ);
  const leftTie = makeMesh('shoro_beam_left', tieZGeo, matTimber);
  leftTie.position.set(L.postX, L.beamY, 0);
  const rightTie = makeMesh('shoro_beam_right', tieZGeo, matTimber);
  rightTie.position.set(-L.postX, L.beamY, 0);
  animGroup.add(frontTie, backTie, leftTie, rightTie);
  tieXGeo.dispose(); tieZGeo.dispose();

  const bellBeam = markNamedPart(makeMesh(
    'shoro_bell_hanging_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.28 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)),
    matBeam
  ));
  bellBeam.position.set(0, L.beamY + 0.03 * S, 0);
  animGroup.add(bellBeam);

  // Low Wooden Balustrade Rails on Left, Right, and Back (Supported by Vertical Balusters)
  const railY = L.daisTopY + 0.56 * S;
  const balusterGeo = makeRoundedBox(0.08 * S, 0.54 * S, 0.08 * S, 0.016 * S, 1, 2.6);
  const railSideGeo = makeRoundedBox(0.11 * S, 0.10 * S, L.postZ * 2 - 0.18 * S, 0.02 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`shoro_rail_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matBeam);
    rail.position.set(sx * L.postX, railY, 0);
    animGroup.add(rail);
    for (const [bi, bz] of [[1, -L.postZ * 0.48], [2, 0], [3, L.postZ * 0.48]]) {
      const bal = makeMesh(`shoro_baluster_${sx > 0 ? 'l' : 'r'}_${bi}`, balusterGeo, matBeam);
      bal.position.set(sx * L.postX, L.daisTopY + 0.28 * S, bz);
      animGroup.add(bal);
    }
  }
  const railBack = makeMesh('shoro_rail_back', makeRoundedBox(L.postX * 2 - 0.18 * S, 0.10 * S, 0.11 * S, 0.02 * S, 1, 2.5), matBeam);
  railBack.position.set(0, railY, -L.postZ);
  animGroup.add(railBack);
  for (const [bi, bx] of [[1, -L.postX * 0.48], [2, 0], [3, L.postX * 0.48]]) {
    const bal = makeMesh(`shoro_baluster_back_${bi}`, balusterGeo, matBeam);
    bal.position.set(bx, L.daisTopY + 0.28 * S, -L.postZ);
    animGroup.add(bal);
  }
  balusterGeo.dispose(); railSideGeo.dispose();

  // 3. Sweeping Flared East Asian Roof, Gable Walls, Ridge Beam & Finials
  const roofBaseY = L.eaveY + 0.01 * S;
  const roofMesh = markNamedPart(makeMesh(
    'shoro_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matRoof
  ));
  roofMesh.position.set(0, roofBaseY, 0);
  animGroup.add(roofMesh);

  const gHalfD = L.postZ + 0.08 * S;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
  const gableMeshes = [];
  for (const sgn of [-1, 1]) {
    const gm = makeMesh(`shoro_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBeam);
    gm.position.set(sgn * L.postX, roofBaseY, 0);
    animGroup.add(gm);
    gableMeshes.push({ mesh: gm, face: sgn > 0 ? '+x' : '-x', tag: sgn > 0 ? 'l' : 'r' });
  }
  gableGeo.dispose();

  const ridgeBeam = markNamedPart(makeMesh(
    'shoro_ridge_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
    matRoof
  ));
  ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.08 * S, 0);
  animGroup.add(ridgeBeam);

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.15 * S, 0.08 * S], [0.10 * S, 0.22 * S],
    [0.14 * S, 0.30 * S], [0.07 * S, 0.38 * S], [0, 0.44 * S]
  ], 12));
  for (const sgn of [-1, 1]) {
    const fin = makeMesh(`shoro_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.14 * S, 0);
    fin.rotation.z = -sgn * 0.16;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // 512px East Asian Wadang Medallion Decals on Front Lintel & Both Gables
  const matWadang = makeCanvasDecal('mat_shoro_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.beam, primaryColor: pal.brass, accentColor: pal.timber
    });
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.28, clipCircle: true });

  const frontBoss = makeMesh('shoro_lintel_medallion_boss', makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0, 0.04 * S]
  ], 16), matBrass);
  frontBoss.rotation.x = Math.PI * 0.5;
  frontBoss.position.set(0, L.beamY, L.postZ + 0.085 * S);
  animGroup.add(frontBoss);
  mountSurfaceDecal('shoro_lintel_wadang', frontTie, matWadang, [0.24 * S, 0.24 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.046 * S, parent: animGroup
  });

  for (const gInfo of gableMeshes) {
    mountSurfaceDecal(`shoro_gable_wadang_${gInfo.tag}`, gInfo.mesh, matWadang, [0.36 * S, 0.36 * S], {
      face: gInfo.face, shape: 'circle', offsetUV: [0, -0.08 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });
  }

  // Hanging Eave Paper Lantern (Chochin) for Warm Night Glow
  const eaveLanternX = L.postX * 0.72;
  const eaveLanternZ = L.postZ + 0.12 * S;
  makeStrutBetween('eave_lantern_cord', [eaveLanternX, L.beamY - 0.06 * S, eaveLanternZ], [eaveLanternX, L.beamY - 0.28 * S, eaveLanternZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  const chochinGeo = makeLatheProfile([
    [0, 0], [0.06 * S, 0], [0.12 * S, 0.08 * S], [0.13 * S, 0.18 * S],
    [0.11 * S, 0.28 * S], [0.06 * S, 0.34 * S], [0, 0.34 * S]
  ], 14);
  const chochin = markNamedPart(makeMesh('shoro_eave_lantern', chochinGeo, matGlow, false));
  chochin.position.set(eaveLanternX, L.beamY - 0.60 * S, eaveLanternZ);
  animGroup.add(chochin);
  chochinGeo.dispose();

  const chochinCapGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0, 0.04 * S]], 12);
  const chochinTop = makeMesh('shoro_eave_lantern_cap_top', chochinCapGeo, matIron);
  chochinTop.position.set(eaveLanternX, L.beamY - 0.28 * S, eaveLanternZ);
  const chochinBot = makeMesh('shoro_eave_lantern_cap_bot', chochinCapGeo, matIron);
  chochinBot.position.set(eaveLanternX, L.beamY - 0.62 * S, eaveLanternZ);
  animGroup.add(chochinTop, chochinBot);
  chochinCapGeo.dispose();

  // 4. Articulated Bronze Temple Bell (Bonshō) — Zeroed bell_pivot + Offset Sink
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellPivotY, 0], {
    role: 'bell_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-18, 18] }
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [bellSwing * 0.28, 0, 0] });

  const hookRing = makeMesh('bell_suspension_ring', new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16), matIron);
  hookRing.position.set(0, -0.05 * S, 0);
  bellOffset.add(hookRing);

  const ryuzuGeo = makeTaperedTube([
    [-0.12 * S, -0.35 * S, 0],
    [-0.10 * S, -0.18 * S, 0],
    [0, -0.11 * S, 0],
    [0.10 * S, -0.18 * S, 0],
    [0.12 * S, -0.35 * S, 0]
  ], [0.044 * S, 0.050 * S, 0.056 * S, 0.050 * S, 0.044 * S], 14, 8);
  const ryuzuMesh = markNamedPart(makeMesh('bell_dragon_crown', ryuzuGeo, matBronze));
  bellOffset.add(ryuzuMesh);
  ryuzuGeo.dispose();

  // Watertight Hollow-Mouth Bonshō Bell Lathe Profile (closed [0, y] at both ends)
  const bellTopY = -0.34 * S;
  const bellBotY = bellTopY - L.bellH;
  const bellBodyGeo = makeLatheProfile([
    [0, bellTopY],
    [0.24 * S, bellTopY - 0.03 * S],
    [0.34 * S, bellTopY - 0.14 * S],
    [L.rBellWaist, bellTopY - 0.34 * S],
    [L.rBellWaist * 0.99, bellTopY - 0.72 * S],
    [L.rBellLip * 0.96, bellTopY - 0.98 * S],
    [L.rBellLip, bellBotY + 0.04 * S],
    [L.rBellLip * 0.94, bellBotY],
    [L.rBellLip * 0.80, bellBotY + 0.02 * S],
    [L.rBellWaist * 0.82, bellTopY - 0.32 * S],
    [0.24 * S, bellTopY - 0.16 * S],
    [0, bellTopY - 0.14 * S]
  ], 24);
  const bellMesh = markNamedPart(makeMesh('bonsho_bell_body', bellBodyGeo, matBronze));
  bellOffset.add(bellMesh);
  bellBodyGeo.dispose();

  // Cast-Bronze Relief Bands (Jūtai) & Raised Boss Studs (Nyū)
  const bandUpper = makeMesh('bell_band_upper', new THREE.TorusGeometry(L.rBellWaist + 0.008 * S, 0.022 * S, 8, 24), matBrass);
  bandUpper.rotation.x = Math.PI * 0.5;
  bandUpper.position.set(0, bellTopY - 0.34 * S, 0);
  const bandMid = makeMesh('bell_band_mid', new THREE.TorusGeometry(L.rBellWaist + 0.006 * S, 0.020 * S, 8, 24), matBrass);
  bandMid.rotation.x = Math.PI * 0.5;
  bandMid.position.set(0, bellTopY - 0.72 * S, 0);
  const bandRim = makeMesh('bell_band_rim', new THREE.TorusGeometry(L.rBellLip - 0.004 * S, 0.024 * S, 8, 24), matBrass);
  bandRim.rotation.x = Math.PI * 0.5;
  bandRim.position.set(0, bellBotY + 0.05 * S, 0);
  bellOffset.add(bandUpper, bandMid, bandRim);

  const rStud = 0.022 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 6, 4);
  for (let row = 0; row < 2; row++) {
    const sy = bellTopY - (0.46 + row * 0.14) * S;
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const stud = makeMesh(`bell_nyu_${row}_${k}`, studGeo, matBrass);
      stud.position.set(Math.sin(ang) * (L.rBellWaist + 0.008 * S), sy, Math.cos(ang) * (L.rBellWaist + 0.008 * S));
      bellOffset.add(stud);
    }
  }
  studGeo.dispose();

  // Circular Striking Lotus Medallions (Tsukiza) on +Z and -Z
  const tsukizaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.11 * S, 0.028 * S], [0.06 * S, 0.040 * S], [0, 0.042 * S]
  ], 14));
  const strikeY = bellBotY + 0.24 * S;
  for (const sz of [1, -1]) {
    const lotus = makeMesh(`bell_tsukiza_${sz > 0 ? 'f' : 'b'}`, tsukizaGeo, matBrass);
    lotus.rotation.x = sz * Math.PI * 0.5;
    lotus.position.set(0, strikeY, sz * (L.rBellLip * 0.94));
    bellOffset.add(lotus);
  }
  tsukizaGeo.dispose();

  // 5. Optional Structure Knob: Swinging Shumoku Striker, Stone Tōrō Lantern & Mossy Boulder
  if (hasLanternAndStriker) {
    const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', animGroup, [0, L.beamY - 0.04 * S, L.strikerZ], {
      role: 'striker_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-32, 32] }
    }));
    const strikerOffset = makeOffsetGroup(strikerPivot, 'striker_swing_offset', { rot: [-bellSwing * 0.34, 0, 0] });

    const strikerDropY = (L.bellPivotY + strikeY) - (L.beamY - 0.04 * S);
    const strikerLen = 1.12 * S;
    const rStriker = 0.088 * S;
    const strikerGeo = makeLatheProfile([
      [0, -strikerLen * 0.5],
      [rStriker * 0.88, -strikerLen * 0.48],
      [rStriker, -strikerLen * 0.35],
      [rStriker * 1.04, 0],
      [rStriker * 0.94, strikerLen * 0.38],
      [rStriker * 0.82, strikerLen * 0.48],
      [0, strikerLen * 0.5]
    ], 14);
    const strikerLog = markNamedPart(makeMesh('shumoku_striker_log', strikerGeo, matBeam));
    strikerLog.rotation.x = Math.PI * 0.5;
    strikerLog.position.set(0, strikerDropY, 0.08 * S);
    strikerOffset.add(strikerLog);
    strikerGeo.dispose();

    const strikerBandGeo = new THREE.TorusGeometry(rStriker + 0.008 * S, 0.016 * S, 8, 16);
    for (const [ci, cz] of [[1, -0.26 * S], [2, 0.38 * S]]) {
      const sBand = makeMesh(`shumoku_band_${ci}`, strikerBandGeo, matIron);
      sBand.position.set(0, strikerDropY, cz);
      strikerOffset.add(sBand);
      makeStrutBetween(`shumoku_chain_${ci}`, [0, 0, cz], [0, strikerDropY + rStriker * 0.8, cz], 0.014 * S, matIron, { parent: strikerOffset, embed: 0.02 * S });
    }
    strikerBandGeo.dispose();

    const pullRopeGeo = makeTaperedTube([
      [0, strikerDropY, 0.56 * S],
      [0, strikerDropY - 0.24 * S, 0.64 * S],
      [0, strikerDropY - 0.56 * S, 0.60 * S],
      [0, strikerDropY - 0.82 * S, 0.64 * S]
    ], [0.024 * S, 0.022 * S, 0.024 * S, 0.032 * S], 12, 8);
    const pullRope = makeMesh('shumoku_pull_rope', pullRopeGeo, matRope);
    strikerOffset.add(pullRope);
    pullRopeGeo.dispose();

    // Hero Asymmetric Stone Temple Lantern (Tōrō) Clamped Strictly Inside Front-Right Plinth
    const toroX = -(L.plinthW * 0.5 - 0.34 * S);
    const toroZ = L.plinthD * 0.5 - 0.34 * S;
    const toroBaseY = L.plinthH - 0.01 * S;
    const toroBase = markNamedPart(makeMesh('shoro_toro_base', makeLatheProfile([
      [0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.11 * S, 0.24 * S],
      [0.10 * S, 0.68 * S], [0.19 * S, 0.78 * S], [0.20 * S, 0.86 * S], [0, 0.86 * S]
    ], 10), matStone));
    toroBase.position.set(toroX, toroBaseY, toroZ);
    animGroup.add(toroBase);

    const toroCore = makeMesh('shoro_toro_glow_core', makeRoundedBox(0.20 * S, 0.24 * S, 0.20 * S, 0.03 * S, 1, 2.5), matGlow, false);
    toroCore.position.set(toroX, toroBaseY + 0.98 * S, toroZ);
    animGroup.add(toroCore);

    const toroCap = makeMesh('shoro_toro_cap', makeLatheProfile([
      [0, 0], [0.28 * S, 0], [0.24 * S, 0.08 * S], [0.12 * S, 0.18 * S],
      [0.05 * S, 0.24 * S], [0, 0.30 * S]
    ], 10), matStone);
    toroCap.position.set(toroX, toroBaseY + 1.09 * S, toroZ);
    animGroup.add(toroCap);

    // Opposite Rear-Left Plinth Accent: Mossy Garden Rock & Shrub
    const rockX = L.plinthW * 0.5 - 0.38 * S;
    const rockZ = -(L.plinthD * 0.5 - 0.38 * S);
    const gardenRock = makeMesh('shoro_garden_rock', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 11 }), matStone);
    gardenRock.position.set(rockX, L.plinthH + 0.11 * S, rockZ);
    const gardenBush = makeMesh('shoro_garden_shrub', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: 19 }), matMoss);
    gardenBush.position.set(rockX - 0.20 * S, L.plinthH + 0.16 * S, rockZ + 0.14 * S);
    animGroup.add(gardenRock, gardenBush);
  }

  // 6. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthD * 0.5 - 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('bell_sound_fx', bellOffset, [0, bellBotY, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_temple_bell_pavilion',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(bellMesh, {
    name: 'col_temple_bell_body',
    type: 'capsule',
    parentNode: bellOffset,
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