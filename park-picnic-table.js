// Asset: park_picnic_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'park_picnic_table',
  name: 'Park Picnic Table',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_surface', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['park', 'picnic', 'table', 'bench', 'camping', 'outdoor', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the tabletop for placing meals, maps, lanterns, or picnic gear',
    slot_1: 'Secondary tabletop placement spot for mugs, plates, or portable radios',
    seat_point_1: 'Front-left bench seating anchor facing the tabletop',
    seat_point_2: 'Front-right bench seating anchor facing the tabletop',
    seat_point_3: 'Rear-left bench seating anchor facing the tabletop',
    seat_point_4: 'Rear-right bench seating anchor facing the tabletop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'forest_pine', 'weathered_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.10
    },
    plankCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasPicnicSet: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Park Picnic',
      values: { colorway: 'cedar_park', accentColor: '', tableLength: 1.80, plankCount: 5, hasPicnicSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Table',
      values: { colorway: 'weathered_driftwood', accentColor: '', tableLength: 1.40, plankCount: 4, hasPicnicSet: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Family Feast',
      values: { colorway: 'forest_pine', accentColor: '', tableLength: 2.20, plankCount: 6, hasPicnicSet: true, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Campfire Twilight',
      values: { colorway: 'cedar_park', accentColor: '#FF9E2C', tableLength: 1.80, plankCount: 5, hasPicnicSet: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Timber Bench',
      values: { colorway: 'forest_pine', accentColor: '#00E5FF', tableLength: 1.90, plankCount: 5, hasPicnicSet: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'camp_fire_pit',
    'park_trash_bin',
    'trailhead_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'forest_pine', 'weathered_driftwood'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.40, 2.20, 1.80);
  const plankCount = clampInt(options.plankCount, 4, 6, 5);
  const hasPicnicSet = options.hasPicnicSet !== undefined ? Boolean(options.hasPicnicSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableLength, plankCount, hasPicnicSet, nightMode, scale: scaleVal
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
    cedar_park:          { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', clothAlt: '#FFF6E5', wicker: '#C89B5E', leather: '#5A3A22', enamel: '#2F6FD6', glow: '#FF9E2C' },
    forest_pine:         { wood: '#7D5B3B', woodDark: '#3E5641', iron: '#2F363D', brass: '#D8A94F', cloth: '#3B8C5A', clothAlt: '#FFF6E5', wicker: '#B88D56', leather: '#4D331E', enamel: '#C93B4B', glow: '#FFB74D' },
    weathered_driftwood: { wood: '#8D857B', woodDark: '#635D56', iron: '#3E454E', brass: '#B89A58', cloth: '#2F6FD6', clothAlt: '#F5EFE4', wicker: '#A98B62', leather: '#4A3828', enamel: '#3B8C5A', glow: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    tableLen: tableLength * S,
    tableTopY: 0.75 * S,
    tableW: 0.76 * S,
    plankThick: 0.042 * S,
    plankGap: 0.014 * S,
    plankCount,
    seatY: 0.45 * S,
    seatW: 0.28 * S,
    seatCenterZ: 0.62 * S,
    frameInsetX: 0.28 * S,
    legThick: 0.068 * S,
    legWidth: 0.088 * S,
    footPadH: 0.026 * S,
    beamH: 0.076 * S,
    beamThick: 0.052 * S,
    cleatH: 0.068 * S,
    cleatThick: 0.052 * S,
    hasPicnicSet: hasPicnicSet ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matWood = makeMat('mat_picnic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_picnic_frame_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_picnic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_picnic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_picnic_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_picnic_wicker', 'secondary_trim', {
    color: pal.wicker, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_picnic_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matEnamel = makeMat('mat_picnic_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.28, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_picnic_wood) matByName.mat_picnic_wood.color.set(p.wood);
    if (matByName.mat_picnic_frame_wood) matByName.mat_picnic_frame_wood.color.set(p.woodDark);
    if (matByName.mat_picnic_iron) matByName.mat_picnic_iron.color.set(p.iron);
    if (matByName.mat_picnic_brass) matByName.mat_picnic_brass.color.set(p.brass);
    if (matByName.mat_picnic_cloth) matByName.mat_picnic_cloth.color.set(p.cloth);
    if (matByName.mat_picnic_wicker) matByName.mat_picnic_wicker.color.set(p.wicker);
    if (matByName.mat_picnic_leather) matByName.mat_picnic_leather.color.set(p.leather);
    if (matByName.mat_picnic_enamel) matByName.mat_picnic_enamel.color.set(p.enamel);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  const frameHalfX = L.tableLen * 0.5 - L.frameInsetX;

  // 1. Tabletop Planks
  const topPlankW = (L.tableW - L.plankGap * (L.plankCount - 1)) / L.plankCount;
  const topPlankGeo = makeRoundedBox(L.tableLen, L.plankThick, topPlankW, 0.011 * S, 2, smoothVal);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.011 * S, 8, 6));
  const rBolt = 0.011 * S;

  let centerPlankMesh = null;
  for (let i = 0; i < L.plankCount; i++) {
    const pz = -L.tableW * 0.5 + topPlankW * 0.5 + i * (topPlankW + L.plankGap);
    const plank = markNamedPart(makeMesh(`tabletop_plank_${i + 1}`, topPlankGeo, matWood));
    plank.position.set(0, L.tableTopY - L.plankThick * 0.5, pz);
    plank.rotation.x = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
    if (i === Math.floor(L.plankCount / 2)) centerPlankMesh = plank;

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`top_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
      bolt.scale.set(1, 0.55, 1);
      bolt.position.set(sx * frameHalfX, L.tableTopY + rBolt * 0.22, pz);
      animGroup.add(bolt);
    }
  }
  topPlankGeo.dispose();

  // 2. Front (+Z) & Back (-Z) Bench Planks
  const benchPlankW = (L.seatW - L.plankGap) * 0.5;
  const benchPlankGeo = makeRoundedBox(L.tableLen - 0.04 * S, L.plankThick, benchPlankW, 0.011 * S, 2, smoothVal);
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    for (const bi of [0, 1]) {
      const bz = sz * L.seatCenterZ + (bi === 0 ? -0.5 : 0.5) * (benchPlankW + L.plankGap);
      const bPlank = markNamedPart(makeMesh(`bench_${sideTag}_plank_${bi + 1}`, benchPlankGeo, matWood));
      bPlank.position.set(0, L.seatY - L.plankThick * 0.5, bz);
      bPlank.rotation.x = (rand() - 0.5) * 0.012;
      animGroup.add(bPlank);

      for (const sx of [-1, 1]) {
        const bBolt = makeMesh(`bench_bolt_${sideTag}_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matIron);
        bBolt.scale.set(1, 0.55, 1);
        bBolt.position.set(sx * frameHalfX, L.seatY + rBolt * 0.22, bz);
        animGroup.add(bBolt);
      }
    }
  }
  benchPlankGeo.dispose();

  // 3. A-Frame Timber Legs, Foot Pads, Crossbars, Cleats & Knee Braces
  const legTopY = L.tableTopY - L.plankThick + 0.010 * S;
  const legBotY = L.footPadH - 0.010 * S;
  const legTopZ = L.tableW * 0.30;
  const legBotZ = L.seatCenterZ - 0.06 * S;
  const halfW = L.legWidth * 0.5;

  const legPosGeo = makeBeveledExtrude(
    [
      [legBotZ - halfW, legBotY],
      [legBotZ + halfW, legBotY],
      [legTopZ + halfW, legTopY],
      [legTopZ - halfW, legTopY]
    ],
    L.legThick, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const legNegGeo = makeBeveledExtrude(
    [
      [-legBotZ - halfW, legBotY],
      [-legBotZ + halfW, legBotY],
      [-legTopZ + halfW, legTopY],
      [-legTopZ - halfW, legTopY]
    ],
    L.legThick, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.036 * S, L.footPadH, L.legWidth + 0.044 * S, 0.008 * S, 2, 2.5));
  const benchBeamLen = (L.seatCenterZ + L.seatW * 0.44) * 2;
  const benchBeamGeo = makeRoundedBox(L.beamThick, L.beamH, benchBeamLen, 0.010 * S, 2, 2.4);
  const cleatGeo = makeRoundedBox(L.cleatThick, L.cleatH, L.tableW - 0.05 * S, 0.010 * S, 2, 2.4);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.14 * S, 0.005 * S, 1, 2.8));

  const benchBeamY = L.seatY - L.plankThick - L.beamH * 0.5 + 0.008 * S;
  const cleatY = L.tableTopY - L.plankThick - L.cleatH * 0.5 + 0.008 * S;
  const beamOffsetX = (L.legThick + L.beamThick) * 0.5 - 0.008 * S;

  let frontBeamRight = null;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const fx = sx * frameHalfX;

    const legF = markNamedPart(makeMesh(`aframe_leg_${sideTag}_f`, legPosGeo, matWoodDark));
    legF.position.set(fx, 0, 0);
    const legB = markNamedPart(makeMesh(`aframe_leg_${sideTag}_b`, legNegGeo, matWoodDark));
    legB.position.set(fx, 0, 0);
    animGroup.add(legF, legB);

    for (const sz of [-1, 1]) {
      const fPad = makeMesh(`aframe_foot_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      fPad.position.set(fx, L.footPadH * 0.5, sz * legBotZ);
      animGroup.add(fPad);
    }

    const innerX = fx - sx * beamOffsetX;
    const bBeam = markNamedPart(makeMesh(`bench_crossbar_${sideTag}`, benchBeamGeo, matWoodDark));
    bBeam.position.set(innerX, benchBeamY, 0);
    animGroup.add(bBeam);
    if (sx < 0) frontBeamRight = bBeam;

    const cleat = markNamedPart(makeMesh(`table_cleat_${sideTag}`, cleatGeo, matWoodDark));
    cleat.position.set(innerX, cleatY, 0);
    animGroup.add(cleat);

    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`aframe_gusset_${sideTag}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matIron);
      const tCross = (benchBeamY - legBotY) / (legTopY - legBotY);
      const zCross = legBotZ + (legTopZ - legBotZ) * tCross;
      gusset.position.set(fx + sx * (L.legThick * 0.5 + 0.005 * S), benchBeamY, sz * zCross);
      animGroup.add(gusset);

      const jBolt = makeMesh(`aframe_joint_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      jBolt.position.set(fx + sx * (L.legThick * 0.5 + 0.015 * S), benchBeamY, sz * zCross);
      animGroup.add(jBolt);
    }

    makeStrutBetween(
      `knee_brace_${sideTag}`,
      [innerX, benchBeamY + 0.010 * S, 0],
      [sx * (frameHalfX * 0.42), cleatY - 0.006 * S, 0],
      0.024 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
  }
  legPosGeo.dispose(); legNegGeo.dispose(); footPadGeo.dispose();
  benchBeamGeo.dispose(); cleatGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const keelLen = frameHalfX * 2 + L.legThick;
  const keelMesh = markNamedPart(makeMesh('table_center_keel', makeRoundedBox(keelLen, 0.056 * S, 0.056 * S, 0.009 * S, 2, 2.5), matWoodDark));
  keelMesh.position.set(0, cleatY - 0.016 * S, 0);
  animGroup.add(keelMesh);

  // 4. Cast-Bronze Park Heritage Plaque on Front Bench Beam End (+Z)
  const plaqueFrame = markNamedPart(makeMesh('park_heritage_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matBrass));
  if (frontBeamRight) {
    mountOnBounds(plaqueFrame, frontBeamRight, '+z', 0.002 * S, [0, 0, 0], animGroup);
  } else {
    plaqueFrame.position.set(-frameHalfX, benchBeamY, L.seatCenterZ + L.seatW * 0.44 + 0.006 * S);
    animGroup.add(plaqueFrame);
  }
  const matPlaqueDecal = makeCanvasDecal('mat_park_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D78C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK NO. 04', w * 0.5, h * 0.48, w - 34);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('park_plaque_text', plaqueFrame, matPlaqueDecal, [0.092 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Optional Cozy Picnic Set (Gingham Runner, Wicker Basket, Brass Camp Lantern, Enamel Mug)
  if (hasPicnicSet) {
    // 5a. Gingham Tablecloth Runner + Side Drapes
    const runnerW = 0.42 * S;
    const runnerX = -L.tableLen * 0.06;
    const runnerTop = markNamedPart(makeMesh('picnic_cloth_runner', makeRoundedBox(runnerW, 0.012 * S, L.tableW + 0.016 * S, 0.005 * S, 1, 2.6), matCloth));
    runnerTop.position.set(runnerX, L.tableTopY + 0.004 * S, 0);
    animGroup.add(runnerTop);

    const matGinghamDecal = makeCanvasDecal('mat_gingham_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.clothAlt;
      ctx2d.fillRect(0, 0, w, h);
      const cell = 32;
      ctx2d.fillStyle = pal.cloth;
      ctx2d.globalAlpha = 0.55;
      for (let y = 0; y < h; y += cell * 2) ctx2d.fillRect(0, y, w, cell);
      for (let x = 0; x < w; x += cell * 2) ctx2d.fillRect(x, 0, cell, h);
      ctx2d.globalAlpha = 1.0;
    }, { width: 256, height: 512, roughness: 0.86, metalness: 0.01, transparent: false });
    mountSurfaceDecal('picnic_runner_pattern', runnerTop, matGinghamDecal, [runnerW * 0.94, L.tableW * 0.96], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const drapeGeo = makeSubdividedSheet(runnerW, 0.14 * S, 0.009 * S, {
      segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
      curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
    });
    for (const sz of [-1, 1]) {
      const drape = makeMesh(`picnic_cloth_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matCloth);
      drape.position.set(runnerX, L.tableTopY + 0.002 * S, sz * (L.tableW * 0.5 + 0.008 * S));
      if (sz < 0) drape.rotation.y = Math.PI;
      animGroup.add(drape);
    }
    drapeGeo.dispose();

    // 5b. Woven Wicker Picnic Basket (Asymmetric Left-Rear Focal Prop)
    const basketX = -L.tableLen * 0.27;
    const basketZ = -0.05 * S;
    const basketW = 0.34 * S;
    const basketH = 0.19 * S;
    const basketD = 0.24 * S;
    const basketGroup = new THREE.Group();
    basketGroup.name = 'picnic_basket_group';
    basketGroup.position.set(basketX, L.tableTopY - 0.004 * S, basketZ);
    basketGroup.rotation.y = 0.16;
    animGroup.add(basketGroup);

    const basketBody = markNamedPart(makeMesh('picnic_basket_body', makeRoundedBox(basketW, basketH, basketD, 0.024 * S, { segments: 2, smoothness: 2.3, taper: 1.08, taperAnchor: 'bottom' }), matWicker));
    basketBody.position.set(0, basketH * 0.5, 0);
    const basketRim = makeMesh('picnic_basket_rim', makeRoundedBox(basketW * 1.10, 0.026 * S, basketD * 1.10, 0.012 * S, 2, 2.3), matWicker);
    basketRim.position.set(0, basketH, 0);
    const basketLidL = makeMesh('picnic_basket_lid_l', makeRoundedBox(basketW * 0.52, 0.020 * S, basketD * 1.04, 0.009 * S, 2, 2.4), matWicker);
    basketLidL.position.set(-basketW * 0.27, basketH + 0.016 * S, 0);
    const basketLidR = makeMesh('picnic_basket_lid_r', makeRoundedBox(basketW * 0.52, 0.020 * S, basketD * 1.04, 0.009 * S, 2, 2.4), matWicker);
    basketLidR.position.set(basketW * 0.27, basketH + 0.016 * S, 0);
    basketGroup.add(basketBody, basketRim, basketLidL, basketLidR);

    for (const sx of [-1, 1]) {
      const strap = makeMesh(`picnic_basket_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.085 * S, 0.014 * S, 0.005 * S, 1, 2.6), matLeather);
      strap.position.set(sx * basketW * 0.26, basketH - 0.018 * S, basketD * 0.53);
      const clasp = makeMesh(`picnic_basket_clasp_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.8)), matBrass);
      clasp.position.set(sx * basketW * 0.26, basketH - 0.042 * S, basketD * 0.538);
      basketGroup.add(strap, clasp);
    }

    const handlePts = [
      [0, basketH - 0.01 * S, -basketD * 0.52],
      [0, basketH + 0.13 * S, -basketD * 0.42],
      [0, basketH + 0.18 * S, 0],
      [0, basketH + 0.13 * S, basketD * 0.42],
      [0, basketH - 0.01 * S, basketD * 0.52]
    ];
    const handleMesh = makeMesh('picnic_basket_handle', makeTaperedTube(handlePts, 0.013 * S, 14, 8), matLeather);
    basketGroup.add(handleMesh);

    // 5c. Brass Camp Lantern (Asymmetric Right-Front Focal Accent + Night Glow)
    const lanternX = L.tableLen * 0.26;
    const lanternZ = 0.09 * S;
    const lanternGroup = new THREE.Group();
    lanternGroup.name = 'camp_lantern_group';
    lanternGroup.position.set(lanternX, L.tableTopY - 0.003 * S, lanternZ);
    animGroup.add(lanternGroup);

    const tankGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S], [0.064 * S, 0.052 * S],
      [0.052 * S, 0.064 * S], [0.048 * S, 0.076 * S], [0, 0.076 * S]
    ], 14);
    const tankMesh = markNamedPart(makeMesh('camp_lantern_base', tankGeo, matBrass));
    tankGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0.044 * S, 0.072 * S], [0.054 * S, 0.105 * S], [0.054 * S, 0.155 * S], [0.044 * S, 0.186 * S]
    ], 14);
    const globeMesh = makeMesh('camp_lantern_globe', globeGeo, matGlass, false);
    globeGeo.dispose();

    const mantleGeo = makeLatheProfile([
      [0, 0.088 * S], [0.018 * S, 0.096 * S], [0.022 * S, 0.125 * S], [0.016 * S, 0.152 * S], [0, 0.160 * S]
    ], 10);
    const mantleMesh = markNamedPart(makeMesh('camp_lantern_mantle', mantleGeo, matGlow, false));
    mantleGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0.180 * S], [0.056 * S, 0.180 * S], [0.068 * S, 0.188 * S], [0.052 * S, 0.212 * S],
      [0.032 * S, 0.232 * S], [0.020 * S, 0.246 * S], [0, 0.250 * S]
    ], 14);
    const hoodMesh = markNamedPart(makeMesh('camp_lantern_hood', hoodGeo, matBrass));
    hoodGeo.dispose();

    lanternGroup.add(tankMesh, globeMesh, mantleMesh, hoodMesh);

    const rGuard = 0.056 * S;
    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ang) * rGuard;
      const gz = Math.sin(ang) * rGuard;
      makeStrutBetween(
        `camp_lantern_guard_${gi + 1}`,
        [gx, 0.066 * S, gz],
        [gx * 0.95, 0.186 * S, gz * 0.95],
        0.0045 * S, matIron, { parent: lanternGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const bailPts = [
      [-0.044 * S, 0.216 * S, 0],
      [-0.052 * S, 0.278 * S, 0],
      [0, 0.302 * S, 0],
      [0.052 * S, 0.278 * S, 0],
      [0.044 * S, 0.216 * S, 0]
    ];
    const bailMesh = makeMesh('camp_lantern_bail', makeTaperedTube(bailPts, 0.0045 * S, 12, 6), matIron);
    lanternGroup.add(bailMesh);

    // 5d. Enamel Camp Mug (Sum-of-Radii Spaced from Lantern & Runner)
    const mugX = L.tableLen * 0.12;
    const mugZ = 0.18 * S;
    const mugGroup = new THREE.Group();
    mugGroup.name = 'camp_mug_group';
    mugGroup.position.set(mugX, L.tableTopY - 0.002 * S, mugZ);
    mugGroup.rotation.y = -0.55;
    animGroup.add(mugGroup);

    const mugGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.041 * S, 0.008 * S], [0.041 * S, 0.078 * S],
      [0.044 * S, 0.084 * S], [0.038 * S, 0.084 * S], [0.035 * S, 0.076 * S],
      [0.035 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const mugBody = markNamedPart(makeMesh('camp_mug_body', mugGeo, matEnamel));
    mugGeo.dispose();

    const mugHandlePts = [
      [0.038 * S, 0.068 * S, 0],
      [0.064 * S, 0.066 * S, 0],
      [0.066 * S, 0.042 * S, 0],
      [0.062 * S, 0.018 * S, 0],
      [0.038 * S, 0.016 * S, 0]
    ];
    const mugHandle = makeMesh('camp_mug_handle', makeTaperedTube(mugHandlePts, 0.006 * S, 10, 6), matEnamel);
    mugGroup.add(mugBody, mugHandle);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.tableTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.tableLen * 0.14, L.tableTopY, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const seatSpanX = L.tableLen * 0.25;
  addSocket('seat_point_1', animGroup, [-seatSpanX, L.seatY, L.seatCenterZ], [0, Math.PI, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_2', animGroup, [seatSpanX, L.seatY, L.seatCenterZ], [0, Math.PI, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_3', animGroup, [-seatSpanX, L.seatY, -L.seatCenterZ], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_4', animGroup, [seatSpanX, L.seatY, -L.seatCenterZ], [0, 0, 0], {
    accepts: ['character_rider']
  });

  addCollider({
    name: 'col_table_core',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.tableTopY * 0.5, 0],
    halfExtents: [L.tableLen * 0.5, L.tableTopY * 0.5, L.tableW * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_bench_front',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.seatY * 0.5, L.seatCenterZ],
    halfExtents: [L.tableLen * 0.49, L.seatY * 0.5, L.seatW * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_bench_back',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.seatY * 0.5, -L.seatCenterZ],
    halfExtents: [L.tableLen * 0.49, L.seatY * 0.5, L.seatW * 0.52],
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