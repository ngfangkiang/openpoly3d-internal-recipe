// Asset: messenger_pigeon_coop | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Artisan Wood Courier Dovecote
// Twin outward-swinging coop doors, hollow nesting cavity, flared shingle roof, scroll rack & dispatch lantern

export const meta = {
  id: 'messenger_pigeon_coop',
  name: 'Messenger Pigeon Coop',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'quest_dispatch', 'customizable_colorway'],
  sceneTags: ['coop', 'pigeon', 'messenger', 'courier', 'dovecote', 'outpost', 'wood', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the openable coop nesting cavity for courier scrolls, mail parcels, or bird pickups',
    slot_1: 'Front landing perch rail for a perched messenger pigeon or small bird companion',
    slot_2: 'Side scroll-dispatch rack anchor for rolled parchment messages or wax-sealed letters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_oak',
      options: ['ranger_oak', 'citadel_slate', 'autumn_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coopHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.55,
      max: 2.35,
      step: 0.08
    },
    hasScrollRackAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Outpost Coop',
      values: { colorway: 'ranger_oak', accentColor: '', coopHeight: 1.92, hasScrollRackAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Dovecote',
      values: { colorway: 'autumn_cedar', accentColor: '', coopHeight: 1.55, hasScrollRackAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Loft',
      values: { colorway: 'citadel_slate', accentColor: '', coopHeight: 2.35, hasScrollRackAndLantern: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Courier Dispatch',
      values: { colorway: 'citadel_slate', accentColor: '#FF9E2C', coopHeight: 2.00, hasScrollRackAndLantern: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Bare Timber Coop',
      values: { colorway: 'autumn_cedar', accentColor: '#00E5FF', coopHeight: 1.84, hasScrollRackAndLantern: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'messenger_pigeon_bird',
    'wax_sealed_scroll_bundle',
    'wooden_waypost_sign',
    'brass_outpost_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
    makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_oak', 'citadel_slate', 'autumn_cedar'], 'ranger_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coopHeight = clamp(options.coopHeight, 1.55, 2.35, 1.92);
  const hasScrollRackAndLantern = options.hasScrollRackAndLantern !== undefined ? Boolean(options.hasScrollRackAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coopHeight, hasScrollRackAndLantern, openAmount, nightMode, scale: scaleVal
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
    ranger_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', roof: '#3B6E4C', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', ribbon: '#C93B4B', glow: '#FF9E2C' },
    citadel_slate: { wood: '#7D634B', darkWood: '#4E3B2C', roof: '#46586B', stone: '#68707C', iron: '#2F3640', brass: '#E0B45A', ribbon: '#2F6FD6', glow: '#FFB84D' },
    autumn_cedar:  { wood: '#B06A3B', darkWood: '#733F20', roof: '#8F3E32', stone: '#847B72', iron: '#433A36', brass: '#D99E3E', ribbon: '#3B8C5A', glow: '#FF922B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const totalH = coopHeight * S;
  const plinthW = 0.60 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.60 * S;
  const deckW = 0.84 * S;
  const deckH = 0.072 * S;
  const deckD = 0.74 * S;
  const houseW = 0.68 * S;
  const houseH = 0.56 * S;
  const houseD = 0.50 * S;
  const roofPitchH = 0.30 * S;
  const roofW = houseW + 0.24 * S;
  const roofD = houseD + 0.24 * S;
  const roofThick = 0.046 * S;
  const roofSag = 0.032 * S;
  const postW = 0.15 * S;
  const postTopY = Math.max(plinthH + 0.45 * S, totalH - houseH - roofPitchH - deckH);
  const deckCenterY = postTopY + deckH * 0.5;
  const deckTopY = postTopY + deckH;
  const houseCenterY = deckTopY + houseH * 0.5 - 0.010 * S;
  const houseCenterZ = -0.045 * S;
  const houseFrontZ = houseCenterZ + houseD * 0.5;
  const houseBackZ = houseCenterZ - houseD * 0.5;
  const houseTopY = houseCenterY + houseH * 0.5;
  const wallBorder = 0.056 * S;
  const doorInnerW = houseW - wallBorder * 2;
  const doorInnerH = houseH - wallBorder * 2;
  const doorLeafW = doorInnerW * 0.5 - 0.005 * S;
  const doorLeafH = doorInnerH - 0.008 * S;
  const doorThick = 0.028 * S;
  const doorHingeX = doorInnerW * 0.5;
  const doorHingeZ = houseFrontZ + 0.008 * S;
  const perchY = deckCenterY + 0.006 * S;
  const perchZ = deckD * 0.5 + 0.052 * S;
  const rPerch = 0.016 * S;
  const rRivet = 0.010 * S;
  const rScroll = 0.022 * S;
  const rLantern = 0.072 * S;
  const rFinial = 0.028 * S;

  const L = strictLayout({
    S, sm, totalH, plinthW, plinthH, plinthD,
    deckW, deckH, deckD, houseW, houseH, houseD,
    roofPitchH, roofW, roofD, roofThick, roofSag,
    postW, postTopY, deckCenterY, deckTopY,
    houseCenterY, houseCenterZ, houseFrontZ, houseBackZ, houseTopY,
    wallBorder, doorInnerW, doorInnerH, doorLeafW, doorLeafH, doorThick,
    doorHingeX, doorHingeZ, perchY, perchZ,
    rPerch, rRivet, rScroll, rLantern, rFinial,
    hasScrollRackAndLantern
  });

  const matWood = makeMat('mat_coop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_coop_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_coop_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matStone = makeMat('mat_coop_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_coop_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_coop_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_coop_parchment', 'cloth_accent', {
    color: '#F2E5C6', roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matStraw = makeMat('mat_coop_straw', 'cloth_accent', {
    color: '#D6AE58', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matRibbon = makeMat('mat_coop_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.02
  });
  const matGlass = makeMat('mat_coop_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_coop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coop_wood) matByName.mat_coop_wood.color.set(p.wood);
    if (matByName.mat_coop_dark_wood) matByName.mat_coop_dark_wood.color.set(p.darkWood);
    if (matByName.mat_coop_roof) matByName.mat_coop_roof.color.set(p.roof);
    if (matByName.mat_coop_stone) matByName.mat_coop_stone.color.set(p.stone);
    if (matByName.mat_coop_iron) matByName.mat_coop_iron.color.set(p.iron);
    if (matByName.mat_coop_brass) matByName.mat_coop_brass.color.set(p.brass);
    if (matByName.mat_coop_ribbon) matByName.mat_coop_ribbon.color.set(p.ribbon);
    if (matByName.mat_coop_glow) {
      matByName.mat_coop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coop_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_coop_glow, gHex, 1.45);
    }
  });

  // --- 1. Stone Plinth & Timber Pedestal Post ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.sm, 0.90));
  const plinthMesh = markNamedPart(makeMesh('coop_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, 0.048 * S, L.plinthD * 0.72, 0.012 * S, 2, L.sm, 0.92));
  const plinthCap = makeMesh('coop_post_collar', plinthCapGeo, matDarkWood);
  plinthCap.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const postSpanH = L.postTopY - L.plinthH + 0.06 * S;
  const postGeo = makeRoundedBox(L.postW, postSpanH, L.postW, 0.018 * S, 2, L.sm);
  const postMesh = markNamedPart(makeMesh('coop_main_post', postGeo, matDarkWood));
  postMesh.position.set(0, L.plinthH + postSpanH * 0.5 - 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.042 * S, L.postW + 0.026 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bandY1 = L.plinthH + postSpanH * 0.28;
  const bandY2 = L.plinthH + postSpanH * 0.70;
  for (const [bIdx, by] of [bandY1, bandY2].entries()) {
    const band = makeMesh(`coop_post_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`coop_post_rivet_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.postW * 0.5 + 0.016 * S), by, L.postW * 0.30);
      animGroup.add(rv);
    }
  }
  bandGeo.dispose();

  // Lower & Upper Diagonal Timber Braces (4-way symmetry)
  const lowerBraceTopY = Math.min(L.plinthH + 0.34 * S, L.postTopY - 0.24 * S);
  const upperBraceBotY = Math.max(L.plinthH + 0.24 * S, L.postTopY - 0.28 * S);
  for (const [idx, [dx, dz]] of [[1, 0], [-1, 0], [0, 1], [0, -1]].entries()) {
    makeStrutBetween(
      `coop_base_brace_${idx + 1}`,
      [dx * L.postW * 0.42, lowerBraceTopY, dz * L.postW * 0.42],
      [dx * (L.plinthW * 0.36), L.plinthH - 0.005 * S, dz * (L.plinthD * 0.36)],
      [0.028 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `coop_deck_corbel_${idx + 1}`,
      [dx * L.postW * 0.42, upperBraceBotY, dz * L.postW * 0.42],
      [dx * (L.deckW * 0.34), L.postTopY + 0.012 * S, dz * (L.deckD * 0.32)],
      [0.028 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // --- 2. Coop Platform Deck, Landing Perch & Veranda ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, L.sm, 1.03));
  const deckMesh = markNamedPart(makeMesh('coop_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const perchGeo = new THREE.CylinderGeometry(L.rPerch, L.rPerch, L.deckW * 0.86, 10);
  perchGeo.rotateZ(Math.PI * 0.5);
  const perchMesh = markNamedPart(makeMesh('coop_landing_perch', perchGeo, matWood));
  perchMesh.position.set(0, L.perchY, L.perchZ);
  animGroup.add(perchMesh);
  perchGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `coop_perch_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.deckW * 0.32, L.deckCenterY, L.deckD * 0.5 - 0.01 * S],
      [sx * L.deckW * 0.32, L.perchY, L.perchZ],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Low-profile brass seed dish on front-left deck edge (clears door bottom cleanly)
  const dishGeo = makeRecessedPanel(0.14 * S, 0.032 * S, 0.11 * S, 0.016 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
  const dishMesh = makeMesh('coop_seed_dish', dishGeo, matBrass);
  dishMesh.position.set(-L.deckW * 0.32, L.deckTopY + 0.014 * S, L.deckD * 0.5 - 0.075 * S);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const seedGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.5, scaleX: 1.35, scaleY: 0.35, scaleZ: 0.95, seed: 11 });
  const seedMesh = makeMesh('coop_seed_mound', seedGeo, matStraw);
  seedMesh.position.set(-L.deckW * 0.32, L.deckTopY + 0.022 * S, L.deckD * 0.5 - 0.075 * S);
  animGroup.add(seedMesh);
  seedGeo.dispose();

  // --- 3. Hollow Coop House, Interior Nesting Cubbies & 4-View Detailing ---
  const houseGeo = makeRecessedPanel(L.houseW, L.houseH, L.houseD, L.wallBorder, L.houseD * 0.76, 0.014 * S, { upAxis: '+z' });
  const houseMesh = markNamedPart(makeMesh('coop_house_body', houseGeo, matWood));
  houseMesh.position.set(0, L.houseCenterY, L.houseCenterZ);
  animGroup.add(houseMesh);
  houseGeo.dispose();

  // Corner timber pilasters (stepped proud to prevent coplanar Z-fighting)
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.houseH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`coop_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDarkWood);
      pil.position.set(sx * (L.houseW * 0.5 - 0.016 * S), L.houseCenterY, L.houseCenterZ + sz * (L.houseD * 0.5 - 0.016 * S));
      animGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  // Interior horizontal nesting shelf + vertical cubby divider + straw nest & courier scroll
  const innerW = L.doorInnerW - 0.016 * S;
  const innerD = L.houseD * 0.68;
  const shelfGeo = makeRoundedBox(innerW, 0.024 * S, innerD, 0.005 * S, 1, 2.8);
  const shelfMesh = makeMesh('coop_inner_shelf', shelfGeo, matDarkWood);
  shelfMesh.position.set(0, L.houseCenterY + 0.02 * S, L.houseCenterZ - 0.015 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const divGeo = makeRoundedBox(0.022 * S, L.doorInnerH * 0.48, innerD * 0.94, 0.004 * S, 1, 2.8);
  const divMesh = makeMesh('coop_inner_divider', divGeo, matDarkWood);
  divMesh.position.set(0, L.houseCenterY + L.doorInnerH * 0.25, L.houseCenterZ - 0.02 * S);
  animGroup.add(divMesh);
  divGeo.dispose();

  const nestGeo = makeSmoothBlob(0.095 * S, { wSeg: 12, hSeg: 8, amp: 0.10, freq: 4.0, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 23 });
  const nestMesh = markNamedPart(makeMesh('coop_straw_nest', nestGeo, matStraw));
  nestMesh.position.set(-L.doorInnerW * 0.22, L.houseCenterY - L.doorInnerH * 0.36, L.houseCenterZ - 0.02 * S);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  // Interior warm dispatch bulb tucked under upper cavity ceiling
  const innerBulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const innerBulb = makeMesh('coop_inner_lamp', innerBulbGeo, matGlow, false);
  innerBulb.position.set(0, L.houseCenterY + L.doorInnerH * 0.44, L.houseCenterZ + 0.02 * S);
  animGroup.add(innerBulb);
  innerBulbGeo.dispose();

  // Side arched pigeon portholes + mini landing sills
  const sideArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, -0.075 * S], [0.072 * S, -0.075 * S], [0.072 * S, 0.035 * S], [0.042 * S, 0.078 * S], [-0.042 * S, 0.078 * S], [-0.072 * S, 0.035 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const sideRecessGeo = makeRoundedBox(0.016 * S, 0.115 * S, 0.105 * S, 0.008 * S, 1, 2.8);
  const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.19 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arch = makeMesh(`coop_side_porthole_${tag}`, sideArchGeo, matDarkWood);
    arch.position.set(sx * (L.houseW * 0.5 + 0.008 * S), L.houseCenterY + 0.03 * S, L.houseCenterZ);
    animGroup.add(arch);

    const hole = makeMesh(`coop_side_opening_${tag}`, sideRecessGeo, matIron);
    hole.position.set(sx * (L.houseW * 0.5 + 0.016 * S), L.houseCenterY + 0.026 * S, L.houseCenterZ);
    animGroup.add(hole);

    const sill = makeMesh(`coop_side_sill_${tag}`, sideSillGeo, matWood);
    sill.position.set(sx * (L.houseW * 0.5 + 0.028 * S), L.houseCenterY - 0.052 * S, L.houseCenterZ);
    animGroup.add(sill);
  }
  sideArchGeo.dispose(); sideRecessGeo.dispose(); sideSillGeo.dispose();

  // Back-3/4 Detailing: Recessed rear panel frame, angled ventilation louvers & brass plaque
  const backFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.houseW * 0.72, L.houseH * 0.68, 0.028 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }));
  const backFrame = makeMesh('coop_back_frame', backFrameGeo, matDarkWood);
  backFrame.position.set(0, L.houseCenterY, L.houseBackZ - 0.010 * S);
  animGroup.add(backFrame);
  backFrameGeo.dispose();

  const louverGeo = makeRoundedBox(L.houseW * 0.50, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  for (const [lIdx, lyOff] of [-0.075, 0.0, 0.075].entries()) {
    const louver = makeMesh(`coop_back_louver_${lIdx + 1}`, louverGeo, matWood);
    louver.position.set(0, L.houseCenterY + lyOff * S, L.houseBackZ - 0.016 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 3.0));
  const backPlaque = makeMesh('coop_back_plaque', backPlaqueGeo, matBrass);
  backPlaque.position.set(0, L.houseCenterY - L.houseH * 0.34, L.houseBackZ - 0.012 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  // --- 4. Twin Articulated Hinged Coop Doors (door_l_pivot / door_r_pivot) ---
  const openAng = openAmount * 1.92;
  const doorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.008 * S, 1, 2.8));
  const doorRecessGeo = makeRoundedBox(L.doorLeafW * 0.66, L.doorLeafH * 0.58, 0.012 * S, 0.004 * S, 1, 2.6);
  const barGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.doorLeafH * 0.54, 6);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 3.0));

  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const sx = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.doorHingeX, L.houseCenterY, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [0, 120] } : { y: [-120, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, {
      rot: [0, isLeft ? openAng : -openAng, 0]
    });

    const leafCenterX = -sx * (L.doorLeafW * 0.5);
    const leafMesh = markNamedPart(makeMesh(`coop_door_${side}`, doorFrameGeo, matWood));
    leafMesh.position.set(leafCenterX, 0, L.doorThick * 0.5);
    doorOffset.add(leafMesh);

    const insetPanel = makeMesh(`coop_door_window_${side}`, doorRecessGeo, matDarkWood);
    insetPanel.position.set(leafCenterX, 0.03 * S, L.doorThick + 0.002 * S);
    doorOffset.add(insetPanel);

    for (const [bIdx, bxFrac] of [-0.22, 0.0, 0.22].entries()) {
      const bar = makeMesh(`coop_door_bar_${side}_${bIdx + 1}`, barGeo, matBrass);
      bar.position.set(leafCenterX + bxFrac * L.doorLeafW, 0.03 * S, L.doorThick + 0.009 * S);
      doorOffset.add(bar);
    }

    for (const [hIdx, hyOff] of [-0.12, 0.12].entries()) {
      const strap = makeMesh(`coop_door_hinge_${side}_${hIdx + 1}`, hingeStrapGeo, matIron);
      strap.position.set(-sx * 0.034 * S, hyOff * S, L.doorThick + 0.006 * S);
      doorOffset.add(strap);
    }

    // High-contrast brass latch clasp + glowing courier seal gem on left door
    const handleRing = makeMesh(`coop_door_handle_${side}`, new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matBrass);
    handleRing.position.set(-sx * (L.doorLeafW - 0.032 * S), -0.04 * S, L.doorThick + 0.012 * S);
    doorOffset.add(handleRing);

    if (isLeft) {
      const claspGem = makeMesh('coop_latch_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
      claspGem.position.set(-L.doorLeafW + 0.012 * S, -0.04 * S, L.doorThick + 0.016 * S);
      doorOffset.add(claspGem);
    }
  }
  doorFrameGeo.dispose(); doorRecessGeo.dispose(); barGeo.dispose(); hingeStrapGeo.dispose();

  // --- 5. Flared Shingle Roof, Gable Infill, Signage & Weathervane Finial ---
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('coop_flared_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.houseTopY - 0.012 * S, L.houseCenterZ);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Front & rear triangular gable infill walls beneath the flared eaves
  const gablePts = [
    [-L.houseW * 0.48, 0],
    [L.houseW * 0.48, 0],
    [0, L.roofPitchH - 0.022 * S]
  ];
  const gableGeo = makeBeveledExtrude(gablePts, L.houseD - 0.02 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
  const gableMesh = markNamedPart(makeMesh('coop_roof_gable', gableGeo, matWood));
  gableMesh.position.set(0, L.houseTopY - 0.010 * S, L.houseCenterZ);
  animGroup.add(gableMesh);
  gableGeo.dispose();

  // Roof ridge beam cap (top-down focal detailing)
  const ridgeTopY = L.houseTopY - 0.012 * S + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, L.roofD + 0.024 * S, 0.012 * S, 1, 2.8));
  const ridgeMesh = markNamedPart(makeMesh('coop_roof_ridge', ridgeGeo, matDarkWood));
  ridgeMesh.position.set(0, ridgeTopY + 0.018 * S, L.houseCenterZ);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  // Front Courier Emblem Plaque + Canvas Decal
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.088 * S, 0.020 * S, 0.008 * S, 1, 3.0));
  const signMesh = markNamedPart(makeMesh('coop_courier_sign', signGeo, matDarkWood));
  signMesh.position.set(0, L.houseTopY + 0.078 * S, L.houseFrontZ + 0.006 * S);
  animGroup.add(signMesh);
  signGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_coop_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL POST', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('coop_courier_sign_decal', signMesh, matSignDecal, [0.25 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Brass Roof Finial & Arrow Weathervane (Top-Down Hero Accent)
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 1.15, 0.01 * S], [L.rFinial * 0.65, 0.05 * S],
    [L.rFinial * 0.95, 0.095 * S], [L.rFinial * 0.35, 0.15 * S], [0, 0.21 * S]
  ], 10);
  const finialMesh = markNamedPart(makeMesh('coop_roof_finial', finialGeo, matBrass));
  finialMesh.position.set(0, ridgeTopY + 0.036 * S, L.houseCenterZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const vaneShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.24 * S, 6);
  vaneShaftGeo.rotateX(Math.PI * 0.5);
  const vaneShaft = makeMesh('coop_weathervane_arrow', vaneShaftGeo, matBrass);
  vaneShaft.position.set(0, ridgeTopY + 0.165 * S, L.houseCenterZ);
  vaneShaft.rotation.y = 0.42;
  animGroup.add(vaneShaft);
  vaneShaftGeo.dispose();

  // --- 6. Structure Knob: Side Scroll-Dispatch Rack (+X) & Hanging Brass Lantern (-X) ---
  if (L.hasScrollRackAndLantern) {
    // Left side (+X): Angled wooden scroll-dispatch cubby box + 3 rolled parchment scrolls
    const rackGeo = makeRecessedPanel(0.14 * S, 0.24 * S, 0.16 * S, 0.018 * S, 0.11 * S, 0.006 * S, { upAxis: '+y' });
    const rackMesh = markNamedPart(makeMesh('coop_scroll_rack', rackGeo, matDarkWood));
    rackMesh.position.set(L.houseW * 0.5 + 0.062 * S, L.houseCenterY - 0.14 * S, L.houseCenterZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(L.rScroll, L.rScroll, 0.24 * S, 10);
    const bandScrollGeo = new THREE.CylinderGeometry(L.rScroll + 0.004 * S, L.rScroll + 0.004 * S, 0.028 * S, 10);
    for (const [sIdx, szOff] of [-0.038, 0.0, 0.038].entries()) {
      const tiltX = (rand() - 0.5) * 0.08;
      const tiltZ = -0.10 - sIdx * 0.03;
      const sc = makeMesh(`coop_scroll_${sIdx + 1}`, scrollGeo, matParchment);
      sc.position.set(L.houseW * 0.5 + 0.068 * S, L.houseCenterY - 0.08 * S, L.houseCenterZ + szOff * S);
      sc.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(sc);

      const rb = makeMesh(`coop_scroll_ribbon_${sIdx + 1}`, bandScrollGeo, matRibbon);
      rb.position.set(L.houseW * 0.5 + 0.068 * S, L.houseCenterY - 0.04 * S, L.houseCenterZ + szOff * S);
      rb.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(rb);
    }
    scrollGeo.dispose(); bandScrollGeo.dispose();

    // Right side (-X): Curved wrought-iron lantern arm + hanging brass dispatch lantern
    const armPts = [
      [-L.houseW * 0.5 + 0.01 * S, L.houseTopY - 0.06 * S, L.houseCenterZ],
      [-L.houseW * 0.5 - 0.12 * S, L.houseTopY - 0.01 * S, L.houseCenterZ],
      [-L.houseW * 0.5 - 0.24 * S, L.houseTopY - 0.05 * S, L.houseCenterZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.011 * S], 10, 6);
    const armMesh = markNamedPart(makeMesh('coop_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternX = -L.houseW * 0.5 - 0.24 * S;
    const lanternTopY = L.houseTopY - 0.05 * S;
    makeStrutBetween(
      'coop_lantern_chain',
      [lanternX, lanternTopY, L.houseCenterZ],
      [lanternX, lanternTopY - 0.085 * S, L.houseCenterZ],
      0.008 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0.012 * S], [L.rLantern * 0.80, 0.045 * S], [L.rLantern * 0.25, 0.082 * S], [0, 0.095 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('coop_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.165 * S, L.houseCenterZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.65, 0.010 * S], [L.rLantern * 0.98, 0.036 * S], [0, 0.042 * S]
    ], 8);
    const lanternBase = makeMesh('coop_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternTopY - 0.305 * S, L.houseCenterZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.82, L.rLantern * 0.72, 0.115 * S, 8);
    const lanternGlass = makeMesh('coop_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternTopY - 0.215 * S, L.houseCenterZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('coop_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternTopY - 0.215 * S, L.houseCenterZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.houseCenterY - 0.06 * S, L.houseCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.perchY + L.rPerch + 0.004 * S, L.perchZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.houseW * 0.5 + 0.068 * S, L.houseCenterY - 0.02 * S, L.houseCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_coop_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deckMesh, houseMesh, roofMesh], {
    name: 'col_coop_house',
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