// Asset: roll_top_bread_box | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan countertop roll-top bread box with articulated tambour slatted lid,
// rear ventilation louvers, optional brass gallery rail, and interior sourdough loaf.

export const meta = {
  id: 'roll_top_bread_box',
  name: 'Roll Top Bread Box',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bakery', 'breadbox', 'storage', 'interior', 'cozy', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bread box cavity on the crumb board for loaves, pastries, or small pickups',
    top_stack: 'Flat upper shelf deck for stacking spice jars, butter dishes, or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bamboo',
      options: ['warm_bamboo', 'retro_mint', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasBreadContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopRail: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Bamboo Bakery Box',
      values: { colorway: 'warm_bamboo', accentColor: '', boxWidth: 0.46, hasBreadContents: true, hasTopRail: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mint Counter Box',
      values: { colorway: 'retro_mint', accentColor: '', boxWidth: 0.36, hasBreadContents: false, hasTopRail: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Walnut Artisan Box',
      values: { colorway: 'walnut_brass', accentColor: '', boxWidth: 0.56, hasBreadContents: true, hasTopRail: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Bakery Glow',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boxWidth: 0.48, hasBreadContents: true, hasTopRail: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Retro Mint Shelf Box',
      values: { colorway: 'retro_mint', accentColor: '#E06D53', boxWidth: 0.52, hasBreadContents: false, hasTopRail: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_cutting_board_set',
    'ceramic_butter_dish',
    'artisan_sourdough_basket',
    'vintage_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bamboo', 'retro_mint', 'walnut_brass'], 'warm_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.56, 0.46);
  const hasBreadContents = options.hasBreadContents !== undefined ? Boolean(options.hasBreadContents) : true;
  const hasTopRail = options.hasTopRail !== undefined ? Boolean(options.hasTopRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasBreadContents, hasTopRail, openAmount, nightMode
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
    warm_bamboo:  { body: '#C69358', slats: '#D6A86E', trim: '#7A4E27', brass: '#D4A24C', rubber: '#3A3532', led: '#FF9E2C', badgeBg: '#4A3018', badgeInk: '#F5E4C3' },
    retro_mint:   { body: '#8BC5B8', slats: '#E9DFC8', trim: '#4F7E74', brass: '#C9D2D9', rubber: '#373D40', led: '#FFE08A', badgeBg: '#2F554E', badgeInk: '#FFF6E5' },
    walnut_brass: { body: '#6D452A', slats: '#8A5B3A', trim: '#472B19', brass: '#DFAD52', rubber: '#2C2623', led: '#FF9E2C', badgeBg: '#2E1A0F', badgeInk: '#F2CA7E' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bamboo;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const boxW = boxWidth * S;
  const halfW = boxW * 0.5;
  const boxD = 0.336 * S;
  const halfD = boxD * 0.5;
  const footH = 0.018 * S;
  const floorT = 0.020 * S;
  const floorTopY = footH + floorT;
  const wallT = 0.018 * S;
  const innerW = boxW - wallT * 2;
  const arcCenterY = floorTopY + 0.018 * S;
  const arcCenterZ = -0.008 * S;
  const rArc = 0.136 * S;
  const slatT = 0.011 * S;
  const sideH = 0.184 * S;
  const topDeckT = 0.018 * S;
  const topDeckY = floorTopY + sideH - topDeckT * 0.5;
  const topDeckD = halfD + arcCenterZ + 0.010 * S;
  const topDeckZ = -halfD + topDeckD * 0.5;
  const sillH = 0.022 * S;
  const railH = 0.036 * S;

  const L = strictLayout({
    S, boxW, halfW, boxD, halfD, footH, floorT, floorTopY, wallT, innerW,
    arcCenterY, arcCenterZ, rArc, slatT, sideH, topDeckT, topDeckY, topDeckD, topDeckZ,
    sillH, railH, hasBreadContents, hasTopRail
  });

  const isEnamel = colorway === 'retro_mint';
  const matBody = makeMat('mat_breadbox_body', isEnamel ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: isEnamel ? 0.42 : 0.72,
    metalness: isEnamel ? 0.08 : 0.02,
    microKind: isEnamel ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matSlats = makeMat('mat_breadbox_slats', 'wood_natural', {
    color: pal.slats,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_breadbox_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_breadbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_breadbox_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matCrust = makeMat('mat_breadbox_crust', 'organic_skin', {
    color: '#B86E2E',
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matCrumb = makeMat('mat_breadbox_crumb', 'cloth_accent', {
    color: '#F4E3C3',
    roughness: 0.90,
    metalness: 0.0
  });
  const matSteel = makeMat('mat_breadbox_steel', 'metal_hardware', {
    color: '#C6D0DA',
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_breadbox_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bamboo;
    const gHex = rHex(applied.accentColor, p.led);
    const enamel = applied.colorway === 'retro_mint';
    if (matByName.mat_breadbox_body) {
      matByName.mat_breadbox_body.color.set(p.body);
      setBasePbr(matByName.mat_breadbox_body, { roughness: enamel ? 0.42 : 0.72, metalness: enamel ? 0.08 : 0.02 });
    }
    if (matByName.mat_breadbox_slats) matByName.mat_breadbox_slats.color.set(p.slats);
    if (matByName.mat_breadbox_trim) matByName.mat_breadbox_trim.color.set(p.trim);
    if (matByName.mat_breadbox_brass) matByName.mat_breadbox_brass.color.set(p.brass);
    if (matByName.mat_breadbox_rubber) matByName.mat_breadbox_rubber.color.set(p.rubber);
    if (matByName.mat_breadbox_led) {
      matByName.mat_breadbox_led.color.set(gHex);
      setDayEmissive(matByName.mat_breadbox_led, gHex, 0.12);
      setNightEmissive(matByName.mat_breadbox_led, gHex, 1.45);
    }
  });

  // 1. Turned bun feet (4x) & base floor plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.019 * S, 0.004 * S],
    [0.022 * S, 0.011 * S],
    [0.018 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 14);
  for (const [fxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const foot = makeMesh(`breadbox_foot_${fxTag}_${fzTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.042 * S), 0, sz * (L.halfD - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, L.floorT, L.boxD + 0.012 * S, 0.006 * S, 2, 2.4));
  const floorMesh = markNamedPart(makeMesh('breadbox_floor', floorGeo, matTrim));
  floorMesh.position.set(0, L.footH + L.floorT * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // 2. Quarter-round sculpted side cheeks (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z, v = +Y)
  const cheekPts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.sillH + 0.010 * S]
  ];
  const rCheek = L.sideH - (L.sillH + 0.010 * S);
  const cheekArcCenterU = L.halfD - rCheek;
  const cheekArcCenterV = L.sillH + 0.010 * S;
  const arcSteps = 10;
  for (let i = 1; i <= arcSteps; i++) {
    const a = (i / arcSteps) * (Math.PI * 0.5);
    cheekPts.push([
      cheekArcCenterU + Math.cos(a) * rCheek,
      cheekArcCenterV + Math.sin(a) * rCheek
    ]);
  }
  cheekPts.push([-L.halfD, L.sideH]);

  const sideCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.wallT, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`breadbox_side_${sTag}`, sideCheekGeo, matBody));
    cheek.position.set(sx * (L.halfW - L.wallT * 0.5), L.floorTopY - 0.002 * S, 0);
    animGroup.add(cheek);

    // Side recessed decorative brass carry handle + escutcheon
    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.032 * S, 0.105 * S, 0.003 * S, 1, 2.5));
    const esc = makeMesh(`breadbox_side_esc_${sTag}`, escGeo, matTrim);
    esc.position.set(sx * (L.halfW + 0.003 * S), L.floorTopY + L.sideH * 0.44, -0.025 * S);
    animGroup.add(esc);
    escGeo.dispose();

    const hCurve = [
      [sx * (L.halfW - 0.004 * S), L.floorTopY + L.sideH * 0.44, -0.062 * S],
      [sx * (L.halfW + 0.018 * S), L.floorTopY + L.sideH * 0.44, -0.056 * S],
      [sx * (L.halfW + 0.022 * S), L.floorTopY + L.sideH * 0.44, -0.025 * S],
      [sx * (L.halfW + 0.018 * S), L.floorTopY + L.sideH * 0.44, 0.006 * S],
      [sx * (L.halfW - 0.004 * S), L.floorTopY + L.sideH * 0.44, 0.012 * S]
    ];
    const hGeo = makeTaperedTube(hCurve, 0.0055 * S, 12, 8, { profile: 'round' });
    const hMesh = makeMesh(`breadbox_side_handle_${sTag}`, hGeo, matBrass);
    animGroup.add(hMesh);
    hGeo.dispose();
  }
  sideCheekGeo.dispose();

  // 3. Rear panel + ventilation louver grille + maker plaque (BACK 3/4 detail)
  const backWallGeo = makeRoundedBox(L.innerW + 0.006 * S, L.sideH - 0.004 * S, L.wallT, 0.003 * S, 1, 2.4);
  const backWall = markNamedPart(makeMesh('breadbox_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.floorTopY + (L.sideH - 0.004 * S) * 0.5, -L.halfD + L.wallT * 0.5);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const ventW = Math.min(0.18 * S, L.innerW * 0.52);
  const ventH = 0.088 * S;
  const ventGeo = makeRecessedPanel(ventW, ventH, 0.014 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('breadbox_back_vent_frame', ventGeo, matTrim));
  ventFrame.position.set(0, L.floorTopY + L.sideH * 0.54, -L.halfD - 0.004 * S);
  animGroup.add(ventFrame);
  ventGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventW - 0.032 * S, 0.009 * S, 0.007 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`breadbox_back_louver_${i + 1}`, louverGeo, matBrass);
    louver.position.set(0, L.floorTopY + L.sideH * 0.54 + (i - 1) * 0.020 * S, -L.halfD - 0.006 * S);
    louver.rotation.x = 0.32;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const rearPlaque = makeMesh('breadbox_back_plaque', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.floorTopY + 0.026 * S, -L.halfD - 0.002 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // 4. Flat top shelf deck, upper front valance, recessed LED accent & optional brass gallery rail
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.topDeckT, L.topDeckD, 0.004 * S, 2, 2.4));
  const topDeck = markNamedPart(makeMesh('breadbox_top_deck', topDeckGeo, matBody));
  topDeck.position.set(0, L.topDeckY, L.topDeckZ);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const valanceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.004 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const valance = markNamedPart(makeMesh('breadbox_top_valance', valanceGeo, matTrim));
  valance.position.set(0, L.topDeckY - 0.001 * S, L.topDeckZ + L.topDeckD * 0.5 + 0.004 * S);
  animGroup.add(valance);
  valanceGeo.dispose();

  const ledGeo = makeRoundedBox(L.innerW * 0.78, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('breadbox_night_led', ledGeo, matLed, false));
  ledStrip.position.set(0, L.topDeckY - L.topDeckT * 0.5 - 0.003 * S, L.topDeckZ + L.topDeckD * 0.5 - 0.004 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  if (L.hasTopRail) {
    const postGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.005 * S, 0.006 * S],
      [0.0045 * S, L.railH - 0.008 * S],
      [0.0075 * S, L.railH - 0.003 * S],
      [0.005 * S, L.railH],
      [0, L.railH]
    ], 12);
    const railYBase = L.topDeckY + L.topDeckT * 0.5 - 0.003 * S;
    const railBarY = railYBase + L.railH * 0.68;
    const postX = L.innerW * 0.5 - 0.012 * S;
    const postZBack = -L.halfD + 0.016 * S;
    const postZFront = L.topDeckZ + L.topDeckD * 0.5 - 0.014 * S;

    const postCoords = [
      ['fl', postX, postZFront],
      ['fr', -postX, postZFront],
      ['bl', postX, postZBack],
      ['br', -postX, postZBack]
    ];
    for (const [pTag, px, pz] of postCoords) {
      const post = makeMesh(`breadbox_rail_post_${pTag}`, postGeo, matBrass);
      post.position.set(px, railYBase, pz);
      animGroup.add(post);
    }
    postGeo.dispose();

    const rRail = 0.0035 * S;
    makeStrutBetween('breadbox_rail_back', [postX, railBarY, postZBack], [-postX, railBarY, postZBack], rRail, matBrass, { embed: 0.002 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('breadbox_rail_left', [postX, railBarY, postZBack], [postX, railBarY, postZFront], rRail, matBrass, { embed: 0.002 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('breadbox_rail_right', [-postX, railBarY, postZBack], [-postX, railBarY, postZFront], rRail, matBrass, { embed: 0.002 * S, radialSeg: 8, parent: animGroup });
  }

  // 5. Front lower sill & bakery plaque with Canvas decal
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.004 * S, L.sillH, 0.020 * S, 0.004 * S, 1, 2.5));
  const sillMesh = markNamedPart(makeMesh('breadbox_front_sill', sillGeo, matTrim));
  sillMesh.position.set(0, L.floorTopY + L.sillH * 0.5 - 0.002 * S, L.halfD - 0.012 * S);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const badgeW = 0.118 * S;
  const badgeH = 0.020 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.007 * S, 0.002 * S, 1, 2.4));
  const badgePlate = markNamedPart(makeMesh('breadbox_front_badge_plate', badgeGeo, matBrass));
  mountOnBounds(badgePlate, sillMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_breadbox_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('breadbox_front_badge_decal', badgePlate, matBadgeDecal, [badgeW * 0.90, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Interior removable crumb board & optional artisan bread contents
  const boardW = L.innerW - 0.016 * S;
  const boardD = L.boxD - L.wallT * 2 - 0.028 * S;
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, 0.012 * S, boardD, 0.003 * S, 1, 2.4));
  const crumbBoard = markNamedPart(makeMesh('breadbox_crumb_board', boardGeo, matSlats));
  crumbBoard.position.set(0, L.floorTopY + 0.005 * S, -0.004 * S);
  animGroup.add(crumbBoard);
  boardGeo.dispose();

  if (L.hasBreadContents) {
    const boardTopY = L.floorTopY + 0.011 * S;
    const loafW = Math.min(0.185 * S, boardW * 0.52);
    const loafGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.6,
      scaleX: (loafW * 0.5) / (0.068 * S),
      scaleY: 0.62,
      scaleZ: 0.96,
      seed: 19
    });
    const loaf = markNamedPart(makeMesh('breadbox_sourdough_loaf', loafGeo, matCrust));
    loaf.position.set(-boardW * 0.14, boardTopY + 0.036 * S, -0.004 * S);
    loaf.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(loaf);
    loafGeo.dispose();

    const scoreGeo = makeRoundedBox(0.011 * S, 0.006 * S, 0.062 * S, 0.002 * S, 1, 2.2);
    for (let i = -1; i <= 1; i++) {
      const score = makeMesh(`breadbox_loaf_score_${i + 2}`, scoreGeo, matCrumb);
      score.position.set(-boardW * 0.14 + i * 0.034 * S, boardTopY + 0.075 * S, -0.004 * S);
      score.rotation.set(0, 0.22, -i * 0.16);
      animGroup.add(score);
    }
    scoreGeo.dispose();

    // 2 fresh bread slices leaning beside the boule
    const slicePts = [
      [-0.044 * S, 0],
      [0.044 * S, 0],
      [0.046 * S, 0.044 * S],
      [0.030 * S, 0.068 * S],
      [0, 0.074 * S],
      [-0.030 * S, 0.068 * S],
      [-0.046 * S, 0.044 * S]
    ];
    const sliceGeo = makeBeveledExtrude(slicePts, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 });
    for (let si = 0; si < 2; si++) {
      const slice = makeMesh(`breadbox_slice_${si + 1}`, sliceGeo, matCrumb);
      slice.position.set(boardW * 0.21 + si * 0.022 * S, boardTopY - 0.001 * S, -0.002 * S);
      slice.rotation.set(0, (rand() - 0.5) * 0.06, -0.18 - si * 0.06);
      animGroup.add(slice);
    }
    sliceGeo.dispose();

    // Wooden-handled bread knife resting at front right of crumb board
    const knifeHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.015 * S, 0.004 * S, 1, 2.4));
    const knifeHandle = makeMesh('breadbox_knife_handle', knifeHGeo, matTrim);
    knifeHandle.position.set(boardW * 0.26, boardTopY + 0.006 * S, 0.064 * S);
    knifeHandle.rotation.y = 0.08;
    animGroup.add(knifeHandle);
    knifeHGeo.dispose();

    const knifeBGeo = makeRoundedBox(0.098 * S, 0.003 * S, 0.016 * S, 0.001 * S, 1, 2.2);
    const knifeBlade = makeMesh('breadbox_knife_blade', knifeBGeo, matSteel);
    knifeBlade.position.set(boardW * 0.26 - 0.080 * S, boardTopY + 0.006 * S, 0.071 * S);
    knifeBlade.rotation.y = 0.08;
    animGroup.add(knifeBlade);
    knifeBGeo.dispose();
  }

  // 7. Articulated Roll-Top Tambour Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.arcCenterY, L.arcCenterZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-86, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.46, 0, 0] });

  const slatCount = 11;
  const slatW = L.innerW - 0.006 * S;
  const thetaStart = (7 * Math.PI) / 180;
  const thetaEnd = (85 * Math.PI) / 180;
  const dTheta = (thetaEnd - thetaStart) / (slatCount - 1);
  const slatChordH = L.rArc * dTheta * 0.90;

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatChordH, L.slatT, 0.003 * S, 1, 2.3));
  for (let i = 0; i < slatCount; i++) {
    const theta = thetaStart + i * dTheta;
    const slat = makeMesh(`breadbox_slat_${String(i + 1).padStart(2, '0')}`, slatGeo, i === 0 ? matTrim : matSlats);
    slat.position.set(0, L.rArc * Math.sin(theta), L.rArc * Math.cos(theta));
    slat.rotation.x = -theta;
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  // Chunky brass roll-top pull handle mounted on the lead (bottom) slat
  const hTheta = thetaStart + 0.02;
  const hR = L.rArc + L.slatT * 0.5 + 0.015 * S;
  const handleSpan = Math.min(0.14 * S, slatW * 0.38);
  const hPostGeo = makeLatheProfile([
    [0, 0],
    [0.0065 * S, 0],
    [0.0048 * S, 0.015 * S],
    [0, 0.015 * S]
  ], 10);
  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const hp = makeMesh(`breadbox_lid_handle_post_${hTag}`, hPostGeo, matBrass);
    hp.position.set(sx * handleSpan * 0.42, (L.rArc + L.slatT * 0.35) * Math.sin(hTheta), (L.rArc + L.slatT * 0.35) * Math.cos(hTheta));
    hp.rotation.x = Math.PI * 0.5 - hTheta;
    lidOffset.add(hp);
  }
  hPostGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('breadbox_lid_handle', handleBarGeo, matBrass));
  handleBar.position.set(0, hR * Math.sin(hTheta), hR * Math.cos(hTheta));
  handleBar.rotation.x = -hTheta;
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.012 * S, 0.0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + L.topDeckT * 0.5, L.topDeckZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_breadbox_body',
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