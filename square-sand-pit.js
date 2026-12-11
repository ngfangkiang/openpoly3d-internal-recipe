// Asset: square_sand_pit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi timber square sand pit with sculpted sand dunes, corner seats, solar lantern, and play toys.

export const meta = {
  id: 'square_sand_pit',
  name: 'Square Sand Pit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'outdoor_recreation', 'playground_prop', 'customizable_colorway'],
  sceneTags: ['playground', 'sandpit', 'sandbox', 'outdoor', 'park', 'kids', 'wood', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sculpted sand bed for sandcastles, buckets, or play props',
    slot_1: 'Front-left corner bench ledge for small props or seated play accessories',
    slot_2: 'Front-right corner bench ledge for tools, cups, or portable lanterns',
    top_stack: 'Front timber rim center for stacking small outdoor props or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'pastel_play', 'coastal_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitSize: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.30,
      max: 2.40,
      step: 0.10
    },
    hasPlayToys: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerSeats: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Park Sand Pit',
      values: { colorway: 'cedar_park', accentColor: '', pitSize: 1.80, hasPlayToys: true, hasCornerSeats: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Driftwood Frame',
      values: { colorway: 'coastal_driftwood', accentColor: '', pitSize: 1.30, hasPlayToys: false, hasCornerSeats: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pastel Playground Pit',
      values: { colorway: 'pastel_play', accentColor: '', pitSize: 2.40, hasPlayToys: true, hasCornerSeats: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Pit',
      values: { colorway: 'cedar_park', accentColor: '#FF9E2C', pitSize: 1.80, hasPlayToys: true, hasCornerSeats: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Seated Sandbox',
      values: { colorway: 'pastel_play', accentColor: '#2F6FD6', pitSize: 2.00, hasPlayToys: false, hasCornerSeats: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'playground_wooden_swing_set',
    'park_picnic_table',
    'kids_plastic_slide',
    'solar_garden_pathway_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'pastel_play', 'coastal_driftwood'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitSize = clamp(options.pitSize, 1.30, 2.40, 1.80);
  const hasPlayToys = options.hasPlayToys !== undefined ? Boolean(options.hasPlayToys) : true;
  const hasCornerSeats = options.hasCornerSeats !== undefined ? Boolean(options.hasCornerSeats) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitSize, hasPlayToys, hasCornerSeats, nightMode, scale: scaleVal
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
    cedar_park: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      seat: '#D4A24C',
      sand: '#E2C285',
      toyMain: '#C93B4B',
      toyAlt: '#2F6FD6',
      iron: '#3A414A',
      glow: '#FF9E2C'
    },
    pastel_play: {
      wood: '#B88456',
      woodDark: '#7E5432',
      seat: '#56A846',
      sand: '#E8CC94',
      toyMain: '#2F6FD6',
      toyAlt: '#FF8A80',
      iron: '#525964',
      glow: '#FFE066'
    },
    coastal_driftwood: {
      wood: '#8E7B68',
      woodDark: '#5E5044',
      seat: '#8FD3F4',
      sand: '#E6CFA0',
      toyMain: '#3B8C5A',
      toyAlt: '#E07A5F',
      iron: '#3E4652',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const toyMainHex = resolveHex(accentColor, pal.toyMain);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pitW = pitSize * S;
  const postW = 0.145 * S;
  const wallH = 0.28 * S;
  const tierH = wallH * 0.50;
  const lowerWallT = 0.110 * S;
  const upperWallT = 0.100 * S;
  const halfSpan = pitW * 0.5 - postW * 0.5;
  const innerW = pitW - postW * 1.45;
  const beamSpan = pitW - postW * 1.15;
  const postH = wallH + 0.042 * S;
  const postCapW = postW + 0.024 * S;
  const postCapH = 0.036 * S;
  const sandH = wallH * 0.78;
  const sandTopY = sandH;
  const seatH = 0.038 * S;
  const seatLeg = Math.min(0.36 * S, innerW * 0.28);
  const lanternPostH = 0.96 * S;
  const seatSocketOff = halfSpan - postW * 0.65 - seatLeg * 0.28;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, pitW, postW, wallH, tierH, lowerWallT, upperWallT, halfSpan, innerW, beamSpan,
    postH, postCapW, postCapH, sandH, sandTopY, seatH, seatLeg, lanternPostH, seatSocketOff, smoothness
  });

  const matWood = makeMat('mat_sandpit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sandpit_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSeat = makeMat('mat_sandpit_seat', 'secondary_trim', {
    color: pal.seat, roughness: 0.62, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matSand = makeMat('mat_sandpit_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matToyMain = makeMat('mat_sandpit_toy_main', 'primary_surface', {
    color: toyMainHex, roughness: 0.38, metalness: 0.04
  });
  const matToyAlt = makeMat('mat_sandpit_toy_alt', 'cloth_accent', {
    color: pal.toyAlt, roughness: 0.42, metalness: 0.04
  });
  const matIron = makeMat('mat_sandpit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLanternGlow = makeMat('mat_sandpit_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const tHex = rHex(applied.accentColor, p.toyMain);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sandpit_wood) matByName.mat_sandpit_wood.color.set(p.wood);
    if (matByName.mat_sandpit_wood_dark) matByName.mat_sandpit_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sandpit_seat) matByName.mat_sandpit_seat.color.set(p.seat);
    if (matByName.mat_sandpit_sand) matByName.mat_sandpit_sand.color.set(p.sand);
    if (matByName.mat_sandpit_toy_main) matByName.mat_sandpit_toy_main.color.set(tHex);
    if (matByName.mat_sandpit_toy_alt) matByName.mat_sandpit_toy_alt.color.set(p.toyAlt);
    if (matByName.mat_sandpit_iron) matByName.mat_sandpit_iron.color.set(p.iron);
    if (matByName.mat_sandpit_lantern_glow) {
      matByName.mat_sandpit_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sandpit_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_sandpit_lantern_glow, gHex, 1.35);
    }
  });

  const frameGroup = makeGroup('sandpit_frame_group');
  animGroup.add(frameGroup);

  const lowerBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamSpan, L.tierH, L.lowerWallT, 0.016 * S, 2, L.smoothness));
  const upperBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamSpan, L.tierH, L.upperWallT, 0.016 * S, 2, L.smoothness));
  const lowerBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerWallT, L.tierH, L.beamSpan, 0.016 * S, 2, L.smoothness));
  const upperBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperWallT, L.tierH, L.beamSpan, 0.016 * S, 2, L.smoothness));

  let frontUpperBeam = null;
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const low = makeMesh(`timber_lower_${sideTag}`, lowerBeamXGeo, matWood);
    low.position.set(0, L.tierH * 0.5, sz * L.halfSpan);
    frameGroup.add(low);

    const up = markNamedPart(makeMesh(`timber_upper_${sideTag}`, upperBeamXGeo, matWood));
    up.position.set(0, L.tierH + L.tierH * 0.5, sz * L.halfSpan);
    frameGroup.add(up);
    if (sideTag === 'front') frontUpperBeam = up;
  }
  for (const [sideTag, sx] of [['left', 1], ['right', -1]]) {
    const low = makeMesh(`timber_lower_${sideTag}`, lowerBeamZGeo, matWood);
    low.position.set(sx * L.halfSpan, L.tierH * 0.5, 0);
    frameGroup.add(low);

    const up = markNamedPart(makeMesh(`timber_upper_${sideTag}`, upperBeamZGeo, matWood));
    up.position.set(sx * L.halfSpan, L.tierH + L.tierH * 0.5, 0);
    frameGroup.add(up);
  }
  lowerBeamXGeo.dispose(); upperBeamXGeo.dispose(); lowerBeamZGeo.dispose(); upperBeamZGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.018 * S, 2, L.smoothness));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapW, 0.010 * S, 2, 2.5, 0.88));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.halfSpan;
      const pz = sz * L.halfSpan;

      const post = markNamedPart(makeMesh(`corner_post_${tag}`, postGeo, matWoodDark));
      post.position.set(px, L.postH * 0.5, pz);
      frameGroup.add(post);

      const cap = makeMesh(`corner_cap_${tag}`, postCapGeo, matWood);
      cap.position.set(px, L.postH + L.postCapH * 0.45, pz);
      frameGroup.add(cap);

      const brkZ = makeMesh(`corner_bracket_z_${tag}`, bracketGeo, matIron);
      brkZ.position.set(px - sx * 0.045 * S, L.tierH, pz + sz * (L.postW * 0.5 + 0.006 * S));
      frameGroup.add(brkZ);

      const brkX = makeMesh(`corner_bracket_x_${tag}`, bracketGeo, matIron);
      brkX.rotation.y = Math.PI * 0.5;
      brkX.position.set(px + sx * (L.postW * 0.5 + 0.006 * S), L.tierH, pz - sz * 0.045 * S);
      frameGroup.add(brkX);

      const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matIron);
      bolt.position.set(px - sx * 0.025 * S, L.tierH, pz + sz * (L.postW * 0.5 + 0.014 * S));
      frameGroup.add(bolt);
    }
  }
  postGeo.dispose(); postCapGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose();

  const plaqueW = Math.min(0.38 * S, L.beamSpan * 0.42);
  const plaqueH = 0.105 * S;
  const plaqueD = 0.022 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('sandpit_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.tierH + L.tierH * 0.48, L.halfSpan + L.upperWallT * 0.5 + plaqueD * 0.45);
  frameGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sandpit_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E3D22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2C285';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAND PIT', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });
  mountSurfaceDecal('sandpit_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const linerGeo = makeRoundedBox(L.innerW + 0.05 * S, 0.032 * S, L.innerW + 0.05 * S, 0.008 * S, 1, 2.6);
  const linerMesh = makeMesh('sandpit_base_liner', linerGeo, matWoodDark);
  linerMesh.position.set(0, 0.016 * S, 0);
  frameGroup.add(linerMesh);
  linerGeo.dispose();

  const sandBedGeo = makeRoundedBox(L.innerW + 0.035 * S, L.sandH, L.innerW + 0.035 * S, 0.028 * S, 2, 2.3);
  const sandBed = markNamedPart(makeMesh('sandpit_sand_bed', sandBedGeo, matSand));
  sandBed.position.set(0, L.sandH * 0.5, 0);
  frameGroup.add(sandBed);
  sandBedGeo.dispose();

  const duneA = makeMesh('sand_dune_west', makeSmoothBlob(L.innerW * 0.24, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.05, seed: 11
  }), matSand);
  duneA.position.set(-L.innerW * 0.16, L.sandTopY - 0.018 * S, -L.innerW * 0.12);
  duneA.rotation.y = 0.4;
  frameGroup.add(duneA);

  const duneB = makeMesh('sand_dune_east', makeSmoothBlob(L.innerW * 0.20, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.15, scaleY: 0.18, scaleZ: 0.95, seed: 23
  }), matSand);
  duneB.position.set(L.innerW * 0.18, L.sandTopY - 0.016 * S, L.innerW * 0.14);
  duneB.rotation.y = -0.7;
  frameGroup.add(duneB);

  if (hasCornerSeats) {
    const triPts = [
      [0, 0],
      [L.seatLeg, 0],
      [0, L.seatLeg]
    ];
    const seatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.seatH, 0.008 * S, {
      axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const cornerConfigs = [
      { tag: 'rf', sx: -1, sz: 1, rotY: 0 },
      { tag: 'lf', sx: 1, sz: 1, rotY: Math.PI * 0.5 },
      { tag: 'lb', sx: 1, sz: -1, rotY: Math.PI },
      { tag: 'rb', sx: -1, sz: -1, rotY: -Math.PI * 0.5 }
    ];
    for (const c of cornerConfigs) {
      const seat = markNamedPart(makeMesh(`corner_seat_${c.tag}`, seatGeo, matSeat));
      seat.rotation.y = c.rotY;
      seat.position.set(
        c.sx * (L.halfSpan - L.postW * 0.42),
        L.wallH + L.seatH * 0.48,
        c.sz * (L.halfSpan - L.postW * 0.42)
      );
      frameGroup.add(seat);
    }
    seatGeo.dispose();

    const lanternBaseX = -L.halfSpan;
    const lanternBaseZ = -L.halfSpan;
    const lanternPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.lanternPostH, 0.088 * S, 0.014 * S, 2, 2.4));
    const lanternPost = markNamedPart(makeMesh('solar_lantern_post', lanternPostGeo, matWoodDark));
    lanternPost.position.set(lanternBaseX, L.postH + L.lanternPostH * 0.5 - 0.02 * S, lanternBaseZ);
    animGroup.add(lanternPost);
    lanternPostGeo.dispose();

    const armTopY = L.postH + L.lanternPostH - 0.09 * S;
    const armTipX = lanternBaseX + 0.24 * S;
    const armTipZ = lanternBaseZ + 0.24 * S;
    makeStrutBetween('lantern_bracket_arm', [lanternBaseX, armTopY, lanternBaseZ], [armTipX, armTopY + 0.02 * S, armTipZ], [0.015 * S, 0.012 * S], matIron, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('lantern_bracket_brace', [lanternBaseX, armTopY - 0.16 * S, lanternBaseZ], [armTipX - 0.07 * S, armTopY + 0.01 * S, armTipZ - 0.07 * S], [0.011 * S, 0.011 * S], matIron, { embed: 0.02 * S, parent: animGroup });

    const lanternRoofGeo = makeLatheProfile([
      [0, 0.075 * S], [0.022 * S, 0.068 * S], [0.092 * S, 0.012 * S], [0.095 * S, 0], [0, 0]
    ], 12);
    const lanternRoof = makeMesh('solar_lantern_roof', lanternRoofGeo, matIron);
    lanternRoof.position.set(armTipX, armTopY - 0.035 * S, armTipZ);
    animGroup.add(lanternRoof);
    lanternRoofGeo.dispose();

    const lanternCoreGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.062 * S, 0.065 * S], [0.056 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('solar_lantern_glass', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(armTipX, armTopY - 0.155 * S, armTipZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.115 * S, 0.006 * S, 1, 2.8));
    const lanternBase = makeMesh('solar_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(armTipX, armTopY - 0.162 * S, armTipZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();
  }

  if (hasPlayToys) {
    const castleX = -L.innerW * 0.18;
    const castleZ = -L.innerW * 0.14;
    const keepH = 0.24 * S;
    const rKeepBot = 0.16 * S;
    const rKeepTop = 0.125 * S;
    const keepGeo = makeLatheProfile([
      [0, 0], [rKeepBot, 0], [rKeepBot * 0.96, keepH * 0.35],
      [rKeepTop, keepH * 0.82], [rKeepTop * 1.08, keepH * 0.86],
      [rKeepTop * 1.08, keepH], [0, keepH]
    ], 16);
    const keepMesh = markNamedPart(makeMesh('sandcastle_keep', keepGeo, matSand));
    keepMesh.position.set(castleX, L.sandTopY - 0.02 * S, castleZ);
    frameGroup.add(keepMesh);
    keepGeo.dispose();

    const turretH = 0.19 * S;
    const rTurret = 0.072 * S;
    const turretGeo = makeLatheProfile([
      [0, 0], [rTurret * 1.15, 0], [rTurret, turretH * 0.78],
      [rTurret * 1.10, turretH * 0.84], [rTurret * 1.08, turretH], [0, turretH]
    ], 12);
    for (const [ti, dx, dz] of [[1, 0.135 * S, 0.065 * S], [2, -0.125 * S, 0.085 * S]]) {
      const tur = makeMesh(`sandcastle_turret_${ti}`, turretGeo, matSand);
      tur.position.set(castleX + dx, L.sandTopY - 0.02 * S, castleZ + dz);
      frameGroup.add(tur);
    }
    turretGeo.dispose();

    const doorGeo = makeRoundedBox(0.062 * S, 0.085 * S, 0.024 * S, 0.018 * S, 2, 2.4);
    const castleDoor = makeMesh('sandcastle_door', doorGeo, matWoodDark);
    castleDoor.position.set(castleX, L.sandTopY + 0.028 * S, castleZ + rKeepBot * 0.86);
    frameGroup.add(castleDoor);
    doorGeo.dispose();

    const flagBaseY = L.sandTopY + keepH - 0.03 * S;
    makeStrutBetween('sandcastle_flagpole', [castleX, flagBaseY, castleZ], [castleX, flagBaseY + 0.18 * S, castleZ], [0.007 * S, 0.006 * S], matWoodDark, { embed: 0.015 * S, parent: frameGroup });

    const pennantGeo = makeBeveledExtrude(
      [[0, 0.045 * S], [0.11 * S, 0.018 * S], [0, -0.018 * S]],
      0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const pennant = makeMesh('sandcastle_pennant', pennantGeo, matToyMain);
    pennant.position.set(castleX + 0.004 * S, flagBaseY + 0.13 * S, castleZ);
    pennant.rotation.y = 0.25;
    frameGroup.add(pennant);
    pennantGeo.dispose();

    const bucketX = L.innerW * 0.22;
    const bucketZ = L.innerW * 0.16;
    const bucketH = 0.185 * S;
    const rBucketBot = 0.078 * S;
    const rBucketTop = 0.105 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0], [rBucketBot, 0], [rBucketTop, bucketH * 0.88],
      [rBucketTop * 1.08, bucketH * 0.90], [rBucketTop * 1.08, bucketH],
      [rBucketTop * 0.92, bucketH], [rBucketTop * 0.88, bucketH * 0.84], [0, bucketH * 0.84]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('toy_sand_bucket', bucketGeo, matToyMain));
    bucketMesh.position.set(bucketX, L.sandTopY - 0.016 * S, bucketZ);
    frameGroup.add(bucketMesh);
    bucketGeo.dispose();

    const handlePts = [
      [-rBucketTop * 1.02, bucketH * 0.90, 0],
      [-rBucketTop * 0.72, bucketH * 1.32, 0.03 * S],
      [0, bucketH * 1.44, 0.045 * S],
      [rBucketTop * 0.72, bucketH * 1.32, 0.03 * S],
      [rBucketTop * 1.02, bucketH * 0.90, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 14, 8, { profile: 'round' });
    const bucketHandle = makeMesh('toy_bucket_handle', handleGeo, matSeat);
    bucketHandle.position.set(bucketX, L.sandTopY - 0.016 * S, bucketZ);
    frameGroup.add(bucketHandle);
    handleGeo.dispose();

    const shovelGroup = makeGroup('toy_shovel_group');
    shovelGroup.position.set(L.innerW * 0.02, L.sandTopY - 0.012 * S, L.innerW * 0.22);
    shovelGroup.rotation.set(-0.34, 0.42, 0.18);
    frameGroup.add(shovelGroup);

    const scoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.045 * S, 0.055 * S], [0.045 * S, 0.055 * S], [0.038 * S, -0.055 * S], [0, -0.085 * S], [-0.038 * S, -0.055 * S]],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const scoop = markNamedPart(makeMesh('toy_shovel_scoop', scoopGeo, matToyAlt));
    scoop.position.set(0, 0.04 * S, 0);
    shovelGroup.add(scoop);
    scoopGeo.dispose();

    makeStrutBetween('toy_shovel_shaft', [0, 0.08 * S, 0], [0, 0.29 * S, 0], [0.012 * S, 0.011 * S], matWood, { embed: 0.015 * S, parent: shovelGroup });
    const gripRing = makeMesh('toy_shovel_grip', new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 14), matToyAlt);
    gripRing.position.set(0, 0.315 * S, 0);
    shovelGroup.add(gripRing);

    const rakeGroup = makeGroup('toy_rake_group');
    rakeGroup.position.set(-L.innerW * 0.22, L.sandTopY + 0.008 * S, L.innerW * 0.20);
    rakeGroup.rotation.set(0.14, -0.55, 0.08);
    frameGroup.add(rakeGroup);

    makeStrutBetween('toy_rake_shaft', [0, 0.02 * S, -0.10 * S], [0, 0.04 * S, 0.14 * S], [0.010 * S, 0.011 * S], matToyMain, { embed: 0.012 * S, parent: rakeGroup });
    const rakeHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const rakeHead = markNamedPart(makeMesh('toy_rake_head', rakeHeadGeo, matToyAlt));
    rakeHead.position.set(0, 0.022 * S, -0.105 * S);
    rakeGroup.add(rakeHead);
    rakeHeadGeo.dispose();

    const tineGeo = makeRoundedBox(0.014 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    for (const [ti, tx] of [-0.048, -0.016, 0.016, 0.048].entries()) {
      const tine = makeMesh(`toy_rake_tine_${ti + 1}`, tineGeo, matToyAlt);
      tine.position.set(tx * S, -0.006 * S, -0.105 * S);
      rakeGroup.add(tine);
    }
    tineGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0)));
    for (const [pi, px, pz] of [[1, 0.05 * S, -0.22 * S], [2, -0.04 * S, -0.26 * S]]) {
      const peb = makeMesh(`sand_pebble_${pi}`, pebbleGeo, matSeat);
      peb.position.set(px, L.sandTopY - 0.004 * S, pz);
      peb.scale.set(1.2, 0.58, 0.95);
      peb.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
      frameGroup.add(peb);
    }
    pebbleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.sandTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.seatSocketOff, L.wallH + (hasCornerSeats ? L.seatH : 0), L.seatSocketOff], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.seatSocketOff, L.wallH + (hasCornerSeats ? L.seatH : 0), L.seatSocketOff], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.wallH, L.halfSpan], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(frameGroup, {
    name: 'col_sandpit_frame',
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