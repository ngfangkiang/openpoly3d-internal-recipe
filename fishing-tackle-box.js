// Asset: fishing_tackle_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + handle_pivot + tray_pivot)
// Features: Hollow case, cantilever divided tray, bobbers/lures/spool, side float tube, top ruler decal, night LED bar

export const meta = {
  id: 'fishing_tackle_box',
  name: 'Fishing Tackle Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'tackle_box', 'cozy', 'outdoor', 'container', 'lures', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower compartment floor for spare reels, bait jars, or small pickups',
    slot_1: 'Left upper tray bay for fishing lures or small collectibles',
    slot_2: 'Right upper tray bay for bobbers, hooks, or small props',
    top_stack: 'Top lid center for stacking a camp lantern, thermos, or tackle pouch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'river_pine',
      options: ['river_pine', 'coastal_red', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasTackleContents: {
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
      label: 'River Pine Tackle Box',
      values: { colorway: 'river_pine', accentColor: '', boxWidth: 0.56, hasTackleContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tackle Case',
      values: { colorway: 'coastal_red', accentColor: '', boxWidth: 0.44, hasTackleContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vintage Angler Box',
      values: { colorway: 'vintage_brass', accentColor: '', boxWidth: 0.72, hasTackleContents: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Glow Tackle Box',
      values: { colorway: 'river_pine', accentColor: '#00E5FF', boxWidth: 0.60, hasTackleContents: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Coastal Empty Box',
      values: { colorway: 'coastal_red', accentColor: '#FF9E2C', boxWidth: 0.68, hasTackleContents: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_bait_bucket',
    'cozy_dock_lantern',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['river_pine', 'coastal_red', 'vintage_brass'], 'river_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.72, 0.56);
  const hasTackleContents = options.hasTackleContents !== undefined ? Boolean(options.hasTackleContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTackleContents, openAmount, nightMode, scale: scaleVal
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
    river_pine:    { body: '#2E6F40', lid: '#FFF6E5', tray: '#E8D8BE', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#323842', bobber: '#D93B3B', lure: '#2F8FD6', glow: '#FF9E2C' },
    coastal_red:   { body: '#C93B4B', lid: '#FFF6E5', tray: '#E5DCCB', metal: '#C0CCD8', brass: '#D4A24C', rubber: '#2E343E', bobber: '#FF8A2B', lure: '#3B9E6E', glow: '#FF9E2C' },
    vintage_brass: { body: '#7C5332', lid: '#5C3C22', tray: '#C9A878', metal: '#434B56', brass: '#E0B052', rubber: '#2C2826', bobber: '#C93B4B', lure: '#00B8D4', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.river_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.32 * S;
  const wallT = 0.028 * S;
  const footH = 0.020 * S;
  const lidH = 0.056 * S;
  const archH = 0.040 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - cavityDepth;
  const trayW = baseW - wallT * 2.6;
  const trayD = baseD - wallT * 2.6;
  const trayH = 0.048 * S;
  const trayBaseY = lidHingeY - trayH - 0.010 * S;
  const trayLiftMax = 0.055 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityDepth, cavityFloorY,
    trayW, trayD, trayH, trayBaseY, trayLiftMax, smooth
  });

  const matBody = makeMat('mat_tackle_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_tackle_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTray = makeMat('mat_tackle_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.54, metalness: 0.02
  });
  const matRubber = makeMat('mat_tackle_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_tackle_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tackle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_tackle_cork', 'wood_natural', {
    color: '#C79A63', roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matBobberRed = makeMat('mat_tackle_bobber_red', 'cloth_accent', {
    color: pal.bobber, roughness: 0.14, metalness: 0.08
  });
  const matBobberWhite = makeMat('mat_tackle_bobber_white', 'primary_surface', {
    color: '#FFF9F0', roughness: 0.16, metalness: 0.06
  });
  const matLure = makeMat('mat_tackle_lure', 'cloth_accent', {
    color: pal.lure, roughness: 0.15, metalness: 0.28
  });
  const matGlass = makeMat('mat_tackle_glass', 'glass_clear', {
    color: '#A8DCED', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_tackle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.river_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tackle_body) matByName.mat_tackle_body.color.set(p.body);
    if (matByName.mat_tackle_lid) matByName.mat_tackle_lid.color.set(p.lid);
    if (matByName.mat_tackle_tray) matByName.mat_tackle_tray.color.set(p.tray);
    if (matByName.mat_tackle_rubber) matByName.mat_tackle_rubber.color.set(p.rubber);
    if (matByName.mat_tackle_steel) matByName.mat_tackle_steel.color.set(p.metal);
    if (matByName.mat_tackle_brass) matByName.mat_tackle_brass.color.set(p.brass);
    if (matByName.mat_tackle_bobber_red) matByName.mat_tackle_bobber_red.color.set(p.bobber);
    if (matByName.mat_tackle_lure) matByName.mat_tackle_lure.color.set(p.lure);
    if (matByName.mat_tackle_glow) {
      matByName.mat_tackle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tackle_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_tackle_glow, gHex, 1.45);
    }
  });

  // 1. Primary Lower Hollow Case & Molded Bumpers
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tackle_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 2, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.92, 0.036 * S, 0.009 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tackle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`tackle_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Horizontal bumper belt on lower body
  const beltFrontGeo = makeRoundedBox(L.baseW - 0.044 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, L.smooth);
  for (const [bTag, bz] of [['f', L.baseD * 0.5 + 0.005 * S], ['b', -L.baseD * 0.5 - 0.005 * S]]) {
    const belt = makeMesh(`tackle_belt_${bTag}`, beltFrontGeo, matLid);
    belt.position.set(0, L.footH + L.baseH * 0.24, bz);
    animGroup.add(belt);
  }
  beltFrontGeo.dispose();

  // Twin front draw-latches + chunky brass rivets
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.038 * S], [0.024 * S, 0.038 * S], [0.020 * S, -0.036 * S], [-0.020 * S, -0.036 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const latchSpanX = L.baseW * 0.30;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`tackle_latch_${tag}`, latchGeo, matBrass));
    latch.position.set(sx * latchSpanX, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.007 * S);
    animGroup.add(latch);

    for (const ry of [-0.020 * S, 0.020 * S]) {
      const riv = makeMesh(`tackle_latch_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      riv.position.set(sx * latchSpanX, L.lidHingeY - 0.042 * S + ry, L.baseD * 0.5 + 0.016 * S);
      animGroup.add(riv);
    }
  }
  latchGeo.dispose();

  // Rear twin barrel hinges & back serial plate (Back 3/4 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, L.smooth));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.062 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const leaf = makeMesh(`tackle_hinge_leaf_${tag}`, hingeLeafGeo, matSteel);
    leaf.position.set(sx * latchSpanX, L.lidHingeY - 0.014 * S, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`tackle_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.position.set(sx * latchSpanX, L.lidHingeY, -L.baseD * 0.5 - 0.009 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.046 * S, 0.010 * S, 0.004 * S, 1, L.smooth));
  const rearPlate = makeMesh('tackle_rear_plate', rearPlateGeo, matSteel);
  rearPlate.position.set(0, L.footH + L.baseH * 0.58, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Asymmetric Side Accessories: +X cork-stoppered float tube, -X brass lanyard D-ring
  const rTube = 0.026 * S;
  const tubeLen = L.baseD * 0.68;
  const tubeGeo = makeLatheProfile([
    [0, -tubeLen * 0.5], [rTube * 0.85, -tubeLen * 0.5], [rTube, -tubeLen * 0.44],
    [rTube, tubeLen * 0.44], [rTube * 0.92, tubeLen * 0.5], [0, tubeLen * 0.5]
  ], 14);
  tubeGeo.rotateX(Math.PI * 0.5);
  const sideTube = markNamedPart(makeMesh('tackle_side_float_tube', tubeGeo, matLid));
  sideTube.position.set(L.baseW * 0.5 + rTube + 0.004 * S, L.footH + L.baseH * 0.56, 0);
  animGroup.add(sideTube);
  tubeGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0], [rTube * 0.78, 0], [rTube * 0.86, 0.026 * S], [rTube * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 12);
  corkGeo.rotateX(Math.PI * 0.5);
  const sideCork = makeMesh('tackle_side_tube_cork', corkGeo, matCork);
  sideCork.position.set(L.baseW * 0.5 + rTube + 0.004 * S, L.footH + L.baseH * 0.56, tubeLen * 0.46);
  animGroup.add(sideCork);
  corkGeo.dispose();

  const strapGeo = makeRoundedBox(rTube * 2.15, 0.056 * S, 0.022 * S, 0.006 * S, 1, L.smooth);
  for (const [si, sz] of [[1, -tubeLen * 0.26], [2, tubeLen * 0.26]]) {
    const strap = makeMesh(`tackle_side_strap_${si}`, strapGeo, matRubber);
    strap.position.set(L.baseW * 0.5 + rTube * 0.95, L.footH + L.baseH * 0.56, sz);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const dPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.056 * S, 0.004 * S, 1, L.smooth));
  const dPlate = makeMesh('tackle_lanyard_plate', dPlateGeo, matSteel);
  dPlate.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.58, 0);
  animGroup.add(dPlate);
  dPlateGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
  dRingGeo.rotateY(Math.PI * 0.5);
  const dRing = makeMesh('tackle_lanyard_ring', dRingGeo, matBrass);
  dRing.position.set(-L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // Front vintage angler nameplate decal
  const matFrontDecal = makeCanvasDecal('mat_tackle_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY ANGLER', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TACKLE NO. 4', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('tackle_front_badge', baseMesh, matFrontDecal, [0.16 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Cantilever Upper Divided Tray (prismatic_slide along Y)
  const trayPivot = markNamedPart(mountPivotAtLocal('tray_pivot', animGroup, [0, L.trayBaseY, 0], {
    role: 'tray_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.trayLiftMax] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, openAmount * L.trayLiftMax, 0]
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.78, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tackle_upper_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const divZGeo = makeRoundedBox(0.010 * S, L.trayH * 0.74, L.trayD - 0.032 * S, 0.003 * S, 1, L.smooth);
  for (const [di, dx] of [[1, -L.trayW * 0.16], [2, L.trayW * 0.16]]) {
    const div = makeMesh(`tackle_tray_div_${di}`, divZGeo, matTray);
    div.position.set(dx, L.trayH * 0.52, 0);
    trayOffset.add(div);
  }
  divZGeo.dispose();

  const divXGeo = makeRoundedBox(L.trayW * 0.32 - 0.014 * S, L.trayH * 0.70, 0.010 * S, 0.003 * S, 1, L.smooth);
  const divMid = makeMesh('tackle_tray_div_mid', divXGeo, matTray);
  divMid.position.set(0, L.trayH * 0.50, 0);
  trayOffset.add(divMid);
  divXGeo.dispose();

  // 3. Rich Interior Fishing Tackle Contents (Bobbers, Lures, Line Spool, Brass Tin, Lower Reel)
  if (hasTackleContents) {
    const trayFloorY = L.trayH * 0.24;

    // Twin Red & White Bobbers in Left Tray Bay
    const rBobber = 0.020 * S;
    const bobTopGeo = makeLatheProfile([
      [0, 0], [rBobber, 0], [rBobber * 0.94, rBobber * 0.45],
      [rBobber * 0.62, rBobber * 0.85], [0.005 * S, rBobber], [0, rBobber]
    ], 12);
    const bobBotGeo = makeLatheProfile([
      [0, -rBobber], [0.005 * S, -rBobber], [rBobber * 0.62, -rBobber * 0.85],
      [rBobber * 0.94, -rBobber * 0.45], [rBobber, 0], [0, 0]
    ], 12);
    const pegGeo = new THREE.CylinderGeometry(0.003 * S, 0.003 * S, rBobber * 2.5, 6);

    for (const [bi, bx, bz] of [[1, -L.trayW * 0.32, -L.trayD * 0.20], [2, -L.trayW * 0.32, L.trayD * 0.20]]) {
      const bTop = makeMesh(`tackle_bobber_top_${bi}`, bobTopGeo, matBobberRed);
      const bBot = makeMesh(`tackle_bobber_bot_${bi}`, bobBotGeo, matBobberWhite);
      const bPeg = makeMesh(`tackle_bobber_peg_${bi}`, pegGeo, matBrass);
      const tilt = (rand() - 0.5) * 0.35;
      for (const m of [bTop, bBot, bPeg]) {
        m.position.set(bx, trayFloorY + rBobber * 0.92, bz);
        m.rotation.set(0.35, bi * 0.8, tilt);
        trayOffset.add(m);
      }
    }
    bobTopGeo.dispose();
    bobBotGeo.dispose();
    pegGeo.dispose();

    // Crankbait Lures in Center Tray Bay (one with localized night-glow body)
    const lureGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 2.3, scaleY: 0.85, scaleZ: 0.72, seed: 11
    });
    const lure1 = markNamedPart(makeMesh('tackle_lure_minnow', lureGeo, matLure));
    lure1.position.set(0, trayFloorY + 0.014 * S, -L.trayD * 0.24);
    lure1.rotation.set(0, 0.14, 0);
    trayOffset.add(lure1);

    const lure2 = makeMesh('tackle_lure_glow', lureGeo, matGlow, false);
    lure2.position.set(0, trayFloorY + 0.014 * S, L.trayD * 0.24);
    lure2.rotation.set(0, -0.18, 0);
    trayOffset.add(lure2);
    lureGeo.dispose();

    // Monofilament Fishing Line Spool & Brass Hook Tin in Right Tray Bay
    const rSpool = 0.028 * S;
    const spoolGeo = makeLatheProfile([
      [0, 0], [rSpool, 0], [rSpool, 0.006 * S], [rSpool * 0.62, 0.007 * S],
      [rSpool * 0.62, 0.028 * S], [rSpool, 0.029 * S], [rSpool, 0.035 * S], [0, 0.035 * S]
    ], 14);
    const spool = markNamedPart(makeMesh('tackle_line_spool', spoolGeo, matSteel));
    spool.position.set(L.trayW * 0.32, trayFloorY, -L.trayD * 0.19);
    trayOffset.add(spool);
    spoolGeo.dispose();

    const tinGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.007 * S, 2, L.smooth);
    const hookTin = makeMesh('tackle_hook_tin', tinGeo, matBrass);
    hookTin.position.set(L.trayW * 0.32, trayFloorY + 0.014 * S, L.trayD * 0.20);
    hookTin.rotation.y = 0.08;
    trayOffset.add(hookTin);
    tinGeo.dispose();

    // Lower Cavity Spare Reel & Bait Jar (resting cleanly on cavityFloorY)
    const rReel = 0.044 * S;
    const reelGeo = makeLatheProfile([
      [0, 0], [rReel, 0], [rReel, 0.010 * S], [rReel * 0.72, 0.012 * S],
      [rReel * 0.72, 0.042 * S], [rReel, 0.044 * S], [rReel, 0.054 * S], [0, 0.054 * S]
    ], 14);
    const spareReel = markNamedPart(makeMesh('tackle_spare_reel', reelGeo, matSteel));
    spareReel.position.set(-L.baseW * 0.22, L.cavityFloorY, 0.01 * S);
    animGroup.add(spareReel);
    reelGeo.dispose();

    const jarGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.048 * S], [0.030 * S, 0.054 * S],
      [0.032 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const baitJar = makeMesh('tackle_bait_jar', jarGeo, matBrass);
    baitJar.position.set(L.baseW * 0.20, L.cavityFloorY, -0.01 * S);
    animGroup.add(baitJar);
    jarGeo.dispose();
  }

  // 4. Hinged Vaulted Lid (Zeroed Rest Pose + Hollow Cavity)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('tackle_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top reinforcement ribs & quick-access acrylic fly-pocket (Top-Down detail)
  const lidRibGeo = makeRoundedBox(0.034 * S, 0.018 * S, L.baseD * 0.78, 0.006 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`tackle_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matBody);
    rib.position.set(sx * (L.baseW * 0.34), L.lidH + L.archH * 0.84, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const pocketFrameGeo = makeRecessedPanel(L.baseW * 0.34, 0.018 * S, L.baseD * 0.30, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const pocketFrame = makeMesh('tackle_lid_pocket_frame', pocketFrameGeo, matRubber);
  pocketFrame.position.set(-L.baseW * 0.14, L.lidH + L.archH * 0.92, L.baseD * 0.5 + L.baseD * 0.18);
  lidOffset.add(pocketFrame);
  pocketFrameGeo.dispose();

  const pocketGlassGeo = makeRoundedBox(L.baseW * 0.30, 0.008 * S, L.baseD * 0.25, 0.002 * S, 1, L.smooth);
  const pocketGlass = makeMesh('tackle_lid_pocket_glass', pocketGlassGeo, matGlass, false);
  pocketGlass.position.set(-L.baseW * 0.14, L.lidH + L.archH * 0.96, L.baseD * 0.5 + L.baseD * 0.18);
  lidOffset.add(pocketGlass);
  pocketGlassGeo.dispose();

  // Top-down fish measuring ruler decal
  const matRulerDecal = makeCanvasDecal('mat_tackle_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    for (let i = 0; i <= 12; i++) {
      const rx = 20 + (i / 12) * (w - 40);
      const tickH = i % 2 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.fillRect(rx - 1.5, 6, 3, tickH);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('0     10     20     30 CM', w * 0.5, h - 10, w - 28);
  }, { width: 256, height: 64, roughness: 0.40, metalness: 0.10 });
  mountSurfaceDecal('tackle_lid_ruler', lidMesh, matRulerDecal, [L.baseW * 0.58, 0.044 * S], {
    face: '+y',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid front catch loops + localized waterproof night LED strip
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const lidCatch = makeMesh(`tackle_lid_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matBrass);
    lidCatch.position.set(sx * latchSpanX, 0.016 * S, L.baseD + 0.006 * S);
    lidOffset.add(lidCatch);
  }
  catchGeo.dispose();

  const ledHousingGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, L.smooth);
  const ledHousing = makeMesh('tackle_lid_led_housing', ledHousingGeo, matRubber);
  ledHousing.position.set(0, L.lidH * 0.55, L.baseD + 0.005 * S);
  lidOffset.add(ledHousing);
  ledHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, L.smooth);
  const ledLens = makeMesh('tackle_lid_led_lens', ledLensGeo, matGlow, false);
  ledLens.position.set(0, L.lidH * 0.55, L.baseD + 0.012 * S);
  lidOffset.add(ledLens);
  ledLensGeo.dispose();

  // 5. Articulated Carry Handle on Lid Crown
  const handleSpan = L.baseW * 0.36;
  const handleBaseY = L.lidH + L.archH * 0.90;
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`tackle_handle_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matSteel);
    clevis.position.set(sx * (handleSpan * 0.5 + 0.008 * S), handleBaseY, L.baseD * 0.5);
    lidOffset.add(clevis);
  }
  clevisGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, handleBaseY + 0.006 * S, L.baseD * 0.5], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0, 0, 0] });

  const bailH = 0.068 * S;
  const rHandle = 0.0085 * S;
  const bailPts = [
    [-handleSpan * 0.5, 0, 0],
    [-handleSpan * 0.5, bailH * 0.72, 0],
    [-handleSpan * 0.36, bailH, 0],
    [handleSpan * 0.36, bailH, 0],
    [handleSpan * 0.5, bailH * 0.72, 0],
    [handleSpan * 0.5, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, rHandle, 18, 8, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('tackle_handle_bail', bailGeo, matSteel));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeRoundedBox(handleSpan * 0.58, 0.028 * S, 0.030 * S, 0.011 * S, 2, L.smooth);
  const gripMesh = makeMesh('tackle_handle_grip', gripGeo, matRubber);
  gripMesh.position.set(0, bailH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();
  rivetGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', trayOffset, [-L.trayW * 0.32, L.trayH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', trayOffset, [L.trayW * 0.32, L.trayH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tackle_box',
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