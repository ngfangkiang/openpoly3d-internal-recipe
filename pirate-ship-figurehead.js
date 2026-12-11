// Asset: pirate_ship_figurehead | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi maritime ship figurehead on a swept oak bowstem plinth with carved wings & harbor lantern.
// Zero-dependency modular recipe targeting static_diorama rigClass (pirate_cove / nature_structure).

export const meta = {
  id: 'pirate_ship_figurehead',
  name: 'Pirate Ship Figurehead',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'landmark_prop', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'ship', 'figurehead', 'nautical', 'maritime', 'harbor', 'carved', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Front plinth deck anchor for harbor offerings, plaques, or small props',
    roof_mount: 'Top crown crest anchor for seagulls, pennants, or status beacons',
    lantern_fx: 'Center of the hanging bow lantern for flame or spectral glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'gilded_royal', 'cursed_abyss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.15
    },
    hasWingsAndLantern: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Oak Siren',
      values: { colorway: 'weathered_oak', accentColor: '', bowHeight: 1.85, hasWingsAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sloop Prow',
      values: { colorway: 'weathered_oak', accentColor: '', bowHeight: 1.55, hasWingsAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Galleon',
      values: { colorway: 'gilded_royal', accentColor: '', bowHeight: 2.15, hasWingsAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Abyss Beacon',
      values: { colorway: 'cursed_abyss', accentColor: '#00E5FF', bowHeight: 1.95, hasWingsAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wingless Royal Crest',
      values: { colorway: 'gilded_royal', accentColor: '#FF9E2C', bowHeight: 2.00, hasWingsAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_harbor_lantern_post',
    'weathered_wooden_anchor',
    'pirate_cove_dock_bollard',
    'galleon_ship_wheel_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFeatherGeo,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
    mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'gilded_royal', 'cursed_abyss'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowHeight = clamp(options.bowHeight, 1.55, 2.15, 1.85);
  const hasWingsAndLantern = options.hasWingsAndLantern !== undefined ? Boolean(options.hasWingsAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowHeight, hasWingsAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_oak: {
      hull: '#5E3D24',
      carved: '#A67546',
      paint: '#2E7D78',
      stone: '#737B84',
      brass: '#D4A24C',
      iron: '#3B424C',
      rope: '#C9AD7F',
      glow: '#FF9E2C',
      iris: '#2B6E6A',
      coral: '#D96459'
    },
    gilded_royal: {
      hull: '#4F2A1A',
      carved: '#E6D4B8',
      paint: '#274873',
      stone: '#7D818A',
      brass: '#EBC050',
      iron: '#3A3E48',
      rope: '#D6BE92',
      glow: '#FFBE42',
      iris: '#2F6FD6',
      coral: '#C93B4B'
    },
    cursed_abyss: {
      hull: '#353E47',
      carved: '#63717D',
      paint: '#2E6E64',
      stone: '#4D565E',
      brass: '#9E8354',
      iron: '#282E36',
      rope: '#8D8C78',
      glow: '#00E5FF',
      iris: '#00C8E0',
      coral: '#4B8B74'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = bowHeight * S;
  const plinthH = 0.22 * S;
  const collarH = 0.11 * S;
  const deckY = plinthH + collarH;
  const stemTopY = H * 0.84;
  const chestY = H * 0.66;
  const chestZ = 0.34 * S;
  const headH = 0.30 * S;
  const headCenterY = chestY + 0.31 * S;
  const headCenterZ = chestZ + 0.13 * S;
  const lanternY = chestY - 0.10 * S;
  const lanternZ = chestZ + 0.42 * S;

  const L = strictLayout({
    S,
    H,
    plinthW: 1.06 * S,
    plinthH,
    plinthD: 1.24 * S,
    collarW: 0.90 * S,
    collarH,
    collarD: 1.08 * S,
    deckY,
    stemTopY,
    chestY,
    chestZ,
    headH,
    headCenterY,
    headCenterZ,
    lanternY,
    lanternZ,
    rPlaque: 0.125 * S,
    rRope: 0.026 * S,
    rLantern: 0.088 * S
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matStone = makeMat('mat_fig_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matHull = makeMat('mat_fig_hull', 'wood_natural', { color: pal.hull, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matCarved = makeMat('mat_fig_carved', 'wood_natural', { color: pal.carved, roughness: 0.60, metalness: 0.04, weathering: 'subtle' });
  const matPaint = makeMat('mat_fig_paint', 'primary_surface', { color: pal.paint, roughness: 0.54, metalness: 0.05, microKind: 'cloth_fold' });
  const matRope = makeMat('mat_fig_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
  const matBrass = makeMat('mat_fig_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_fig_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matCoral = makeMat('mat_fig_coral', 'secondary_trim', { color: pal.coral, roughness: 0.72, metalness: 0.03 });
  const matGlass = makeMat('mat_fig_glass', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_fig_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fig_stone) matByName.mat_fig_stone.color.set(p.stone);
    if (matByName.mat_fig_hull) matByName.mat_fig_hull.color.set(p.hull);
    if (matByName.mat_fig_carved) matByName.mat_fig_carved.color.set(p.carved);
    if (matByName.mat_fig_paint) matByName.mat_fig_paint.color.set(p.paint);
    if (matByName.mat_fig_rope) matByName.mat_fig_rope.color.set(p.rope);
    if (matByName.mat_fig_brass) matByName.mat_fig_brass.color.set(p.brass);
    if (matByName.mat_fig_iron) matByName.mat_fig_iron.color.set(p.iron);
    if (matByName.mat_fig_coral) matByName.mat_fig_coral.color.set(p.coral);
    if (matByName.mat_fig_glow) {
      matByName.mat_fig_glow.color.set(g);
      setDayEmissive(matByName.mat_fig_glow, g, 0.26);
      setNightEmissive(matByName.mat_fig_glow, g, 1.55);
    }
  });

  // 1. Stepped Harbor Plinth & Rear Mooring Hardware
  const plinthBase = markNamedPart(makeMesh(
    'plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, smoothVal, 0.94),
    matStone
  ));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);

  const plinthCollar = markNamedPart(makeMesh(
    'plinth_timber_collar',
    makeRoundedBox(L.collarW, L.collarH + 0.02 * S, L.collarD, 0.04 * S, 2, smoothVal, 0.96),
    matHull
  ));
  plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthCollar);

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.collarH * 0.72, 0.09 * S, 0.015 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      br.position.set(sx * (L.collarW * 0.5 - 0.03 * S), L.plinthH + L.collarH * 0.5, sz * (L.collarD * 0.5 - 0.03 * S));
      animGroup.add(br);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.collarW * 0.5 - 0.01 * S), L.plinthH + L.collarH * 0.55, sz * (L.collarD * 0.5 + 0.014 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Front circular maritime compass medallion on plinth front face
  const plaqueGeo = makeLatheProfile([
    [0, 0],
    [L.rPlaque, 0],
    [L.rPlaque, 0.024 * S],
    [L.rPlaque * 0.88, 0.034 * S],
    [0, 0.034 * S]
  ], 20);
  const plaqueMesh = markNamedPart(makeMesh('plinth_compass_plaque', plaqueGeo, matBrass));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, L.plinthH * 0.55, L.plinthD * 0.5 - 0.015 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const compassMat = makeCanvasDecal('mat_fig_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.hull,
      primaryColor: pal.brass,
      accentColor: pal.paint
    });
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('plinth_compass_decal', plaqueMesh, compassMat, [L.rPlaque * 1.65, L.rPlaque * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Swept Oak Bowstem, Cutwater Knee & Rear Structural Joinery (Back-3/4 Detail)
  const stemPath = [
    [0, L.deckY - 0.04 * S, -0.34 * S],
    [0, L.deckY + L.H * 0.16, -0.22 * S],
    [0, L.deckY + L.H * 0.36, -0.02 * S],
    [0, L.chestY - 0.04 * S, L.chestZ - 0.10 * S],
    [0, L.stemTopY, L.chestZ + 0.04 * S]
  ];
  const stemStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.16 * S, scaleY: 0.24 * S },
    { t: 0.3, profile: 'rect', scaleX: 0.145 * S, scaleY: 0.21 * S },
    { t: 0.65, profile: 'rect', scaleX: 0.13 * S, scaleY: 0.18 * S },
    { t: 0.88, profile: 'rect', scaleX: 0.11 * S, scaleY: 0.15 * S },
    { t: 1.0, profile: 'rect', scaleX: 0.08 * S, scaleY: 0.10 * S }
  ];
  const bowstemMesh = markNamedPart(makeMesh(
    'prow_bowstem',
    makeLoftSurface(stemPath, stemStations, { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0] }),
    matHull
  ));
  animGroup.add(bowstemMesh);

  // Rear transom knee block & diagonal timber buttress struts (grounds bowstem to rear plinth)
  const rearKnee = markNamedPart(makeMesh(
    'prow_rear_knee',
    makeRoundedBox(0.46 * S, 0.44 * S, 0.24 * S, 0.035 * S, 2, 2.5, 0.86),
    matHull
  ));
  rearKnee.position.set(0, L.deckY + 0.20 * S, -0.34 * S);
  animGroup.add(rearKnee);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `rear_buttress_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.26 * S, L.deckY + 0.02 * S, -0.40 * S],
      [sgn * 0.11 * S, L.chestY - 0.08 * S, L.chestZ - 0.22 * S],
      [0.042 * S, 0.034 * S],
      matHull,
      { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
      `rear_iron_strap_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.16 * S, L.deckY + 0.26 * S, -0.44 * S],
      [sgn * 0.14 * S, L.deckY + 0.26 * S, -0.22 * S],
      0.016 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );
  }

  // Swept Side Cheek-Rails / Trailboards with Gilded Scroll Curls
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railPts = [
      [sgn * 0.16 * S, L.deckY + 0.08 * S, -0.26 * S],
      [sgn * 0.19 * S, L.deckY + L.H * 0.22, -0.06 * S],
      [sgn * 0.17 * S, L.chestY - 0.16 * S, L.chestZ - 0.12 * S],
      [sgn * 0.13 * S, L.chestY - 0.04 * S, L.chestZ + 0.04 * S]
    ];
    const railMesh = makeMesh(
      `cheek_rail_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(railPts, [0.042 * S, 0.038 * S, 0.034 * S, 0.024 * S], 14, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] })),
      matBrass
    );
    animGroup.add(railMesh);

    const scrollPts = [
      [sgn * 0.15 * S, L.deckY + L.H * 0.18, -0.02 * S],
      [sgn * 0.21 * S, L.deckY + L.H * 0.26, 0.10 * S],
      [sgn * 0.18 * S, L.deckY + L.H * 0.34, 0.05 * S],
      [sgn * 0.13 * S, L.deckY + L.H * 0.30, -0.02 * S]
    ];
    const scrollMesh = makeMesh(
      `trailboard_scroll_${tag}`,
      makeTaperedTube(scrollPts, [0.024 * S, 0.028 * S, 0.020 * S, 0.014 * S], 12, 8, { profile: 'round' }),
      matBrass
    );
    animGroup.add(scrollMesh);
  }

  // 3. Carved Sea-Maiden / Siren Figurehead Sculpture
  // Acanthus wave-scroll lower pedestal merging into the bowstem
  const scrollBasePts = [
    [0, L.deckY + L.H * 0.16, 0.04 * S],
    [0, L.deckY + L.H * 0.28, 0.18 * S],
    [0, L.chestY - 0.24 * S, L.chestZ - 0.04 * S],
    [0, L.chestY - 0.10 * S, L.chestZ + 0.01 * S]
  ];
  const scrollBaseMesh = markNamedPart(makeMesh(
    'figurehead_scroll_pedestal',
    makeLoftSurface(scrollBasePts, [
      { t: 0.0, profile: 'circle', scaleX: 0.09 * S, scaleY: 0.11 * S },
      { t: 0.4, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.16 * S },
      { t: 0.8, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.135 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.115 * S, scaleY: 0.115 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0] }),
    matPaint
  ));
  animGroup.add(scrollBaseMesh);

  // Carved Torso & Painted Sea-Drapery
  const torsoPts = [
    [0, L.chestY - 0.14 * S, L.chestZ - 0.02 * S],
    [0, L.chestY - 0.02 * S, L.chestZ + 0.03 * S],
    [0, L.chestY + 0.11 * S, L.chestZ + 0.07 * S],
    [0, L.chestY + 0.19 * S, L.chestZ + 0.09 * S]
  ];
  const torsoMesh = markNamedPart(makeMesh(
    'figurehead_carved_torso',
    makeLoftSurface(torsoPts, [
      { t: 0.0, profile: 'circle', scaleX: 0.11 * S, scaleY: 0.10 * S },
      { t: 0.45, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.135 * S },
      { t: 0.85, profile: 'circle', scaleX: 0.135 * S, scaleY: 0.115 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.068 * S }
    ], { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0] }),
    matCarved
  ));
  animGroup.add(torsoMesh);

  // Draped Painted Sash & Brass Starfish/Compass Brooch
  const sashPts = [
    [-0.12 * S, L.chestY + 0.14 * S, L.chestZ + 0.05 * S],
    [0.01 * S, L.chestY + 0.04 * S, L.chestZ + 0.17 * S],
    [0.13 * S, L.chestY - 0.09 * S, L.chestZ + 0.06 * S],
    [0.08 * S, L.chestY - 0.18 * S, L.chestZ - 0.09 * S]
  ];
  const sashMesh = makeMesh(
    'figurehead_sash_drape',
    makeTaperedTube(sashPts, [0.036 * S, 0.044 * S, 0.040 * S, 0.026 * S], 14, 8, { profile: 'strap', aspect: 0.45 }),
    matPaint
  );
  animGroup.add(sashMesh);

  const brooch = makeMesh(
    'figurehead_sternum_brooch',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
    matBrass
  );
  brooch.scale.set(1.0, 1.15, 0.55);
  brooch.position.set(0, L.chestY + 0.05 * S, L.chestZ + 0.185 * S);
  animGroup.add(brooch);

  // Carved Neck Bridge
  makeStrutBetween(
    'figurehead_neck',
    [0, L.chestY + 0.15 * S, L.chestZ + 0.07 * S],
    [0, L.headCenterY - 0.08 * S, L.headCenterZ - 0.01 * S],
    [0.056 * S, 0.050 * S],
    matCarved,
    { parent: animGroup, embed: 0.02 * S }
  );

  // Carved Vinyl-Chibi Head, Serene Eyes, Windblown Carved Hair & Nautical Crown
  const headGroup = markNamedPart(new THREE.Group());
  headGroup.name = 'figurehead_head_assembly';
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.x = -0.14;
  animGroup.add(headGroup);

  const headMesh = markNamedPart(makeMesh('figurehead_head', makeVinylHead(L.headH, 16), matCarved));
  headGroup.add(headMesh);

  // Stylized painted/inlaid eyes & carved nose
  for (const sgn of [-1, 1]) {
    const eyePt = evalVinylHeadPoint(L.headH, sgn * 25, 4, 0.003 * S);
    const eye = buildStylizedEye(`figurehead_eye_${sgn > 0 ? 'l' : 'r'}`, {
      radius: 0.026 * S,
      irisColor: pal.iris,
      scleraColor: '#F5EFE2',
      pupilShape: 'round',
      highlightStyle: 'single',
      showLash: true,
      skinMat: matCarved
    });
    eye.group.position.set(eyePt[0], eyePt[1], eyePt[2]);
    eye.group.rotation.y = sgn * 0.34;
    headGroup.add(eye.group);
  }

  const nosePt = evalVinylHeadPoint(L.headH, 0, -4, 0.008 * S);
  const noseMesh = makeMesh('figurehead_nose', makeSmoothBlob(0.016 * S, { scaleX: 0.85, scaleY: 1.15, scaleZ: 1.05 }), matCarved);
  noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
  headGroup.add(noseMesh);

  // Swept Windblown Carved Wood Hair Locks (strictly >= 45 deg elevation at front, sweeping back -Z)
  const hairSpecs = [
    { az: 0, el: 62, swayX: 0.03, dropY: 0.02, lenZ: 0.34, r0: 0.056, r1: 0.026 },
    { az: 38, el: 54, swayX: 0.14, dropY: -0.05, lenZ: 0.38, r0: 0.052, r1: 0.022 },
    { az: -38, el: 54, swayX: -0.14, dropY: -0.05, lenZ: 0.38, r0: 0.052, r1: 0.022 },
    { az: 74, el: 28, swayX: 0.18, dropY: -0.14, lenZ: 0.42, r0: 0.050, r1: 0.020 },
    { az: -74, el: 28, swayX: -0.18, dropY: -0.14, lenZ: 0.42, r0: 0.050, r1: 0.020 },
    { az: 112, el: 10, swayX: 0.13, dropY: -0.22, lenZ: 0.36, r0: 0.048, r1: 0.022 },
    { az: -112, el: 10, swayX: -0.13, dropY: -0.22, lenZ: 0.36, r0: 0.048, r1: 0.022 }
  ];
  for (const [hi, hs] of hairSpecs.entries()) {
    const p0 = evalVinylHeadPoint(L.headH, hs.az, hs.el, -0.012 * S);
    const p1 = [p0[0] + hs.swayX * 0.55 * S, p0[1] + 0.03 * S, p0[2] - hs.lenZ * 0.35 * S];
    const p2 = [p0[0] + hs.swayX * S, p0[1] + hs.dropY * 0.55 * S, p0[2] - hs.lenZ * 0.72 * S];
    const p3 = [p0[0] + hs.swayX * 0.75 * S, p0[1] + hs.dropY * S, p0[2] - hs.lenZ * S];
    const lockMesh = makeMesh(
      `figurehead_hair_lock_${hi + 1}`,
      makeTaperedTube([p0, p1, p2, p3], [hs.r0 * S, hs.r0 * 0.92 * S, hs.r1 * 1.45 * S, hs.r1 * S], 12, 8, { profile: 'round' }),
      matHull
    );
    headGroup.add(lockMesh);
  }

  // Nautical Brass Crown / Sunburst Diadem
  const crownBaseY = L.headH * 0.34;
  const crownBandPts = [];
  for (let i = 0; i <= 10; i++) {
    const ang = -Math.PI * 0.62 + (i / 10) * Math.PI * 1.24;
    crownBandPts.push([Math.sin(ang) * 0.132 * S, crownBaseY + Math.cos(ang) * 0.02 * S, Math.cos(ang) * 0.132 * S]);
  }
  const crownBand = markNamedPart(makeMesh(
    'figurehead_crown_band',
    bakeConvexEdgeHighlight(makeTaperedTube(crownBandPts, 0.020 * S, 16, 8, { profile: 'd_trim' })),
    matBrass
  ));
  headGroup.add(crownBand);

  const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.005 * S, 0.095 * S], [-0.005 * S, 0.095 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S }
  ));
  for (const [si, deg, scaleH] of [[1, 0, 1.25], [2, 26, 0.95], [3, -26, 0.95], [4, 52, 0.75], [5, -52, 0.75]]) {
    const rad = (deg * Math.PI) / 180;
    const sp = makeMesh(`crown_spike_${si}`, spikeGeo, matBrass);
    sp.position.set(Math.sin(rad) * 0.130 * S, crownBaseY + 0.01 * S, Math.cos(rad) * 0.130 * S);
    sp.rotation.set(0.22, rad, 0);
    sp.scale.set(1, scaleH, 1);
    headGroup.add(sp);
  }
  spikeGeo.dispose();

  // Crown forehead jewel
  const crownGem = makeMesh('crown_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  crownGem.position.set(0, crownBaseY + 0.032 * S, 0.142 * S);
  headGroup.add(crownGem);

  // 4. Outstretched Carved Arms & Shoulder Pauldrons
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const shoulderPos = [sgn * 0.145 * S, L.chestY + 0.11 * S, L.chestZ + 0.04 * S];
    const elbowPos = [sgn * 0.185 * S, L.chestY + 0.01 * S, L.chestZ + 0.18 * S];
    const handPos = hasWingsAndLantern
      ? [sgn * 0.095 * S, L.chestY + 0.04 * S, L.chestZ + 0.36 * S]
      : [sgn * 0.115 * S, L.chestY + 0.09 * S, L.chestZ + 0.32 * S];

    const armMesh = markNamedPart(makeMesh(
      `figurehead_arm_${tag}`,
      makeTaperedTube([shoulderPos, elbowPos, handPos], [0.050 * S, 0.042 * S, 0.034 * S], 12, 10, { profile: 'round' }),
      matCarved
    ));
    animGroup.add(armMesh);

    const pauldron = makeMesh(
      `figurehead_shoulder_${tag}`,
      bakeConvexEdgeHighlight(makeSmoothBlob(0.062 * S, { scaleX: 1.0, scaleY: 0.78, scaleZ: 1.15 })),
      matBrass
    );
    pauldron.position.set(shoulderPos[0] + sgn * 0.01 * S, shoulderPos[1] + 0.02 * S, shoulderPos[2]);
    animGroup.add(pauldron);
  }

  // Carved Forward Timber Jib-Bar / Hands Clasp
  makeStrutBetween(
    'figurehead_hand_clasp',
    [-0.105 * S, L.chestY + 0.04 * S, L.chestZ + 0.35 * S],
    [0.105 * S, L.chestY + 0.04 * S, L.chestZ + 0.35 * S],
    0.026 * S,
    matBrass,
    { parent: animGroup, embed: 0.015 * S }
  );

  // 5. Optional Structure Knob: Swept Carved Timber Wings & Hanging Harbor Lantern
  if (hasWingsAndLantern) {
    // Swept Carved Feathered Wooden Wings on both sides of the prow
    const featherTiers = [
      { len: 0.56 * S, w: 0.125 * S, dy: 0.12 * S, dz: -0.02 * S, yaw: 0.42, pitch: -0.26, mat: matCarved },
      { len: 0.50 * S, w: 0.115 * S, dy: 0.04 * S, dz: -0.05 * S, yaw: 0.48, pitch: -0.08, mat: matCarved },
      { len: 0.43 * S, w: 0.105 * S, dy: -0.04 * S, dz: -0.07 * S, yaw: 0.54, pitch: 0.10, mat: matPaint },
      { len: 0.35 * S, w: 0.095 * S, dy: -0.12 * S, dz: -0.08 * S, yaw: 0.58, pitch: 0.26, mat: matBrass }
    ];

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wingRoot = markNamedPart(new THREE.Group());
      wingRoot.name = `figurehead_wing_${tag}`;
      wingRoot.position.set(sgn * 0.135 * S, L.chestY + 0.04 * S, L.chestZ - 0.04 * S);
      animGroup.add(wingRoot);

      // Wing mount bracket
      const wingBracket = makeMesh(
        `wing_mount_brace_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.22 * S, 0.12 * S, 0.015 * S, 1, 2.6)),
        matBrass
      );
      wingBracket.position.set(sgn * 0.01 * S, 0, -0.02 * S);
      wingRoot.add(wingBracket);

      for (const [fi, ft] of featherTiers.entries()) {
        const fGeo = makeFeatherGeo(ft.len, ft.w, 0.024 * S, {
          side: tag,
          droop: 0.05 * S,
          curveX: sgn * 0.04 * S,
          style: 'avian_organic'
        });
        const fMesh = makeMesh(`wing_plume_${tag}_${fi + 1}`, fGeo, ft.mat);
        fMesh.position.set(sgn * 0.015 * S, ft.dy, ft.dz);
        // Flip +Z feather to sweep backward (-Z) and flare outward (+/-X)
        fMesh.rotation.set(ft.pitch, Math.PI - sgn * ft.yaw, sgn * (0.14 + fi * 0.06));
        wingRoot.add(fMesh);
        fGeo.dispose();
      }
    }

    // Hanging Brass Harbor Lantern suspended from the forward hand clasp
    const lanternHookZ = L.chestZ + 0.38 * S;
    const lanternTopY = L.lanternY + 0.11 * S;
    makeStrutBetween(
      'lantern_chain_l',
      [-0.045 * S, L.chestY + 0.04 * S, lanternHookZ - 0.02 * S],
      [-0.032 * S, lanternTopY, L.lanternZ],
      0.010 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      'lantern_chain_r',
      [0.045 * S, L.chestY + 0.04 * S, lanternHookZ - 0.02 * S],
      [0.032 * S, lanternTopY, L.lanternZ],
      0.010 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 0.96, 0.038 * S],
      [L.rLantern * 0.42, 0.072 * S],
      [0.016 * S, 0.095 * S],
      [0, 0.098 * S]
    ], 14);
    const lanternCap = markNamedPart(makeMesh('bow_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(0, L.lanternY + 0.068 * S, L.lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseCupGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.022 * S, -0.052 * S],
      [L.rLantern * 0.92, -0.018 * S],
      [L.rLantern * 1.08, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const lanternBase = makeMesh('bow_lantern_base', baseCupGeo, matBrass);
    lanternBase.position.set(0, L.lanternY - 0.076 * S, L.lanternZ);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    // Glowing inner lantern core + outer glass cylinder + 4 brass cage bars
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.56, 1)));
    const lanternCore = markNamedPart(makeMesh('bow_lantern_core', coreGeo, matGlow, false));
    lanternCore.position.set(0, L.lanternY, L.lanternZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.070 * S],
      [L.rLantern * 0.84, -0.070 * S],
      [L.rLantern * 0.92, 0],
      [L.rLantern * 0.84, 0.070 * S],
      [0, 0.070 * S]
    ], 12);
    const lanternGlass = makeMesh('bow_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, L.lanternY, L.lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) / 2 + Math.PI / 4;
      const cx = Math.cos(ang) * L.rLantern * 0.96;
      const cz = L.lanternZ + Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, L.lanternY - 0.074 * S, cz],
        [cx, L.lanternY + 0.074 * S, cz],
        0.008 * S,
        matBrass,
        { parent: animGroup, embed: 0.012 * S }
      );
    }
  }

  // 6. Hero Asymmetry: Coiled Mooring Rope (Left) & Sea Barnacles / Starfish Cluster (Right)
  const ropeCoilPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ropeCoilPts.push([
      0.27 * S + Math.cos(a) * 0.135 * S,
      L.deckY + L.rRope * 0.85,
      0.28 * S + Math.sin(a) * 0.135 * S
    ]);
  }
  const ropeCoil = markNamedPart(makeMesh(
    'plinth_mooring_rope_coil',
    makeTaperedTube(ropeCoilPts, L.rRope, 18, 8, { closed: true }),
    matRope
  ));
  animGroup.add(ropeCoil);

  // Draped rope loop hanging asymmetrically on left (+X) cheek-rail
  const drapedRopePts = [
    [0.14 * S, L.chestY - 0.14 * S, L.chestZ - 0.08 * S],
    [0.24 * S, L.deckY + L.H * 0.30, 0.08 * S],
    [0.26 * S, L.deckY + L.H * 0.18, 0.18 * S],
    [0.18 * S, L.deckY + L.H * 0.14, 0.02 * S]
  ];
  const drapedRope = makeMesh(
    'asymmetric_rope_sling',
    makeTaperedTube(drapedRopePts, 0.018 * S, 12, 8, { profile: 'round' }),
    matRope
  );
  animGroup.add(drapedRope);

  // Stylized Barnacle & Sea-Coral Cluster on right (-X) lower cutwater knee
  for (const [bi, bx, by, bz, br] of [
    [1, -0.24 * S, L.deckY + 0.04 * S, 0.24 * S, 0.055 * S],
    [2, -0.32 * S, L.deckY + 0.03 * S, 0.15 * S, 0.042 * S],
    [3, -0.14 * S, L.deckY + 0.16 * S, 0.05 * S, 0.038 * S]
  ]) {
    const barnacle = makeMesh(
      `sea_barnacle_cluster_${bi}`,
      makeSmoothBlob(br, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.1, seed: bi * 13 }),
      bi === 3 ? matCoral : matStone
    );
    barnacle.position.set(bx, by, bz);
    barnacle.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(barnacle);
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.deckY, L.collarD * 0.5 - 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.headCenterY + L.headH * 0.65, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_fx', animGroup, [0, L.lanternY, L.lanternZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_figurehead_main',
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