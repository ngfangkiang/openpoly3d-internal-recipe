// Asset: arena_glove_stand | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic gear drawer)
// Hero: Heavy-duty boxing arena glove rack with sculpted vinyl-leather gloves, corner LED header, and rear service louvers

export const meta = {
  id: 'arena_glove_stand',
  name: 'Arena Glove Stand',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_rack', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['arena', 'boxing', 'gloves', 'gym', 'fitness', 'rack', 'stand', 'combat_sports'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top deck of lower locker cabinet for water bottles, timer, or hand wraps',
    interior_socket: 'Inside sliding gear drawer for tape rolls, mouthguards, or chalk blocks',
    slot_1: 'Lower-left drying peg tip for mounting a single boxing or MMA glove',
    slot_2: 'Lower-right drying peg tip for mounting a single boxing or MMA glove'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'championship_red',
      options: ['championship_red', 'midnight_mma', 'vintage_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.08,
      step: 0.06
    },
    rackTiers: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Championship Red Stand',
      values: { colorway: 'championship_red', accentColor: '', standWidth: 0.86, rackTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Tier Rack',
      values: { colorway: 'vintage_gym', accentColor: '', standWidth: 0.72, rackTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Pro Arena Station',
      values: { colorway: 'midnight_mma', accentColor: '', standWidth: 1.08, rackTiers: 2, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Fight Night Neon Corner',
      values: { colorway: 'midnight_mma', accentColor: '#00E5FF', standWidth: 0.92, rackTiers: 2, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Vintage Corner Rack',
      values: { colorway: 'vintage_gym', accentColor: '#FF9E2C', standWidth: 1.02, rackTiers: 1, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_boxing_bag_stand',
    'arena_corner_stool',
    'ring_bell_timer_desk',
    'boxing_headgear_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['championship_red', 'midnight_mma', 'vintage_gym'], 'championship_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.72, 1.08, 0.86);
  const rackTiers = clampInt(options.rackTiers, 1, 2, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, standWidth, rackTiers, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    championship_red: {
      frame: '#2E343E',
      trim: '#D4A24C',
      rubber: '#22262C',
      gloveA: '#C93B4B',
      gloveB: '#2F6FD6',
      cuff: '#FFF6E5',
      towel: '#E8EDF2',
      glow: '#FF3B6B'
    },
    midnight_mma: {
      frame: '#232830',
      trim: '#B8C4D0',
      rubber: '#181B20',
      gloveA: '#2B303A',
      gloveB: '#E08A2E',
      cuff: '#D4A24C',
      towel: '#3A434F',
      glow: '#00E5FF'
    },
    vintage_gym: {
      frame: '#3B4248',
      trim: '#C99646',
      rubber: '#282422',
      gloveA: '#8B4526',
      gloveB: '#5E3824',
      cuff: '#E6D2B5',
      towel: '#D8C7A8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.championship_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.032 * S;
  const baseW = standWidth * S;
  const baseH = 0.052 * S;
  const baseD = 0.52 * S;
  const lockerW = baseW * 0.86;
  const lockerH = 0.34 * S;
  const lockerD = baseD * 0.80;
  const lockerY0 = footH + baseH - 0.008 * S;
  const lockerTopY = lockerY0 + lockerH;
  const deckThick = 0.034 * S;
  const deckTopY = lockerTopY + deckThick - 0.006 * S;
  const postW = 0.054 * S;
  const postHalfX = baseW * 0.42;
  const postZ = -0.05 * S;
  const tier1Y = deckTopY + 0.34 * S;
  const tier2Y = deckTopY + 0.72 * S;
  const headerY = (rackTiers === 2 ? tier2Y : tier1Y) + 0.24 * S;
  const signW = baseW * 0.82;
  const signH = 0.16 * S;
  const signD = 0.044 * S;
  const drawerW = lockerW - 0.10 * S;
  const drawerH = lockerH - 0.10 * S;
  const drawerD = lockerD - 0.09 * S;
  const drawerStroke = 0.24 * S;
  const rPeg = 0.015 * S;
  const pegLen = 0.24 * S;

  const L = strictLayout({
    S, rackTiers,
    footH, baseW, baseH, baseD,
    lockerW, lockerH, lockerD, lockerY0, lockerTopY, deckThick, deckTopY,
    postW, postHalfX, postZ, tier1Y, tier2Y, headerY,
    signW, signH, signD,
    drawerW, drawerH, drawerD, drawerStroke,
    rPeg, pegLen
  });

  const smoothMain = roleProfile.smoothness || 2.5;
  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGloveA = makeMat('mat_glove_primary', 'cloth_accent', {
    color: pal.gloveA, roughness: 0.58, metalness: 0.04, microKind: 'leather'
  });
  const matGloveB = makeMat('mat_glove_secondary', 'cloth_accent', {
    color: pal.gloveB, roughness: 0.58, metalness: 0.04, microKind: 'leather'
  });
  const matCuff = makeMat('mat_glove_cuff', 'secondary_trim', {
    color: pal.cuff, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matTowel = makeMat('mat_arena_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_arena_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.championship_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_glove_primary) matByName.mat_glove_primary.color.set(p.gloveA);
    if (matByName.mat_glove_secondary) matByName.mat_glove_secondary.color.set(p.gloveB);
    if (matByName.mat_glove_cuff) matByName.mat_glove_cuff.color.set(p.cuff);
    if (matByName.mat_arena_towel) matByName.mat_arena_towel.color.set(p.towel);
    if (matByName.mat_arena_led) {
      matByName.mat_arena_led.color.set(g);
      setDayEmissive(matByName.mat_arena_led, g, 0.22);
      setNightEmissive(matByName.mat_arena_led, g, 1.55);
    }
  });

  const baseGroup = makeGroup('stand_base_assembly');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.012 * S],
    [0.036 * S, L.footH],
    [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.07 * S), 0, sz * (L.baseD * 0.5 - 0.07 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const basePlate = markNamedPart(makeMesh(
    'stand_base_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smoothMain)),
    matFrame
  ));
  basePlate.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
  baseGroup.add(basePlate);

  const bumperStrip = makeMesh(
    'stand_base_bumper',
    makeRoundedBox(L.baseW + 0.012 * S, 0.018 * S, L.baseD + 0.012 * S, 0.008 * S, 2, 2.4),
    matRubber
  );
  bumperStrip.position.set(0, L.footH + 0.014 * S, 0);
  baseGroup.add(bumperStrip);

  const lockerShell = markNamedPart(makeMesh(
    'stand_locker_shell',
    makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.042 * S, L.lockerD * 0.84, 0.012 * S, { upAxis: '+z' }),
    matFrame
  ));
  lockerShell.position.set(0, L.lockerY0 + L.lockerH * 0.5, 0);
  baseGroup.add(lockerShell);

  const lockerDeck = markNamedPart(makeMesh(
    'stand_locker_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.04 * S, L.deckThick, L.lockerD + 0.04 * S, 0.012 * S, 2, smoothMain)),
    matFrame
  ));
  lockerDeck.position.set(0, L.lockerTopY + L.deckThick * 0.5 - 0.006 * S, 0);
  baseGroup.add(lockerDeck);

  const deckMat = makeMesh(
    'stand_deck_rubber_pad',
    makeRoundedBox(L.lockerW * 0.84, 0.008 * S, L.lockerD * 0.78, 0.004 * S, 1, 2.5),
    matRubber
  );
  deckMat.position.set(0, L.deckTopY + 0.004 * S, 0.01 * S);
  baseGroup.add(deckMat);

  const rearPanel = markNamedPart(makeMesh(
    'stand_rear_service_panel',
    makeRecessedPanel(L.lockerW * 0.76, L.lockerH * 0.68, 0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
    matFrame
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.lockerY0 + L.lockerH * 0.5, -L.lockerD * 0.5 - 0.004 * S);
  baseGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.lockerW * 0.60, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`stand_rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.lockerY0 + L.lockerH * (0.32 + i * 0.12), -L.lockerD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.25;
    baseGroup.add(louver);
  }
  louverGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_gear_pivot',
    animGroup,
    [0, L.lockerY0 + L.lockerH * 0.5, L.lockerD * 0.5 - 0.01 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'stand_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
    matRubber
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);

  const drawerFront = makeMesh(
    'stand_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, smoothMain)),
    matFrame
  );
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFront);

  const handleBar = makeMesh(
    'stand_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
    matTrim
  );
  handleBar.position.set(0, 0.012 * S, 0.032 * S);
  drawerOff.add(handleBar);

  for (const hx of [-0.056 * S, 0.056 * S]) {
    makeStrutBetween(`stand_drawer_handle_post_${hx > 0 ? 'l' : 'r'}`, [hx, 0.012 * S, 0.012 * S], [hx, 0.012 * S, 0.032 * S], 0.007 * S, matTrim, { parent: drawerOff, embed: 0.006 * S });
  }

  const wrapRollGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  for (const [wi, wx, wz, wMat] of [
    [1, -0.10 * S, -0.12 * S, matCuff],
    [2, -0.02 * S, -0.16 * S, matGloveA],
    [3, 0.09 * S, -0.13 * S, matTowel]
  ]) {
    const roll = makeMesh(`drawer_handwrap_${wi}`, wrapRollGeo, wMat);
    roll.position.set(wx, -L.drawerH * 0.34, wz);
    drawerOff.add(roll);
  }
  wrapRollGeo.dispose();

  const frameGroup = makeGroup('stand_upright_frame');
  animGroup.add(frameGroup);

  const postH = L.headerY - L.deckTopY + 0.04 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012 * S, 2, smoothMain));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.09 * S, 0], [0.09 * S, 0.024 * S], [0.024 * S, 0.11 * S], [0, 0.11 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.deckTopY + postH * 0.5 - 0.014 * S, L.postZ);
    frameGroup.add(post);

    const flange = makeMesh(`stand_post_flange_${tag}`, makeRoundedBox(L.postW + 0.028 * S, 0.020 * S, L.postW + 0.028 * S, 0.006 * S, 1, 2.6), matTrim);
    flange.position.set(px, L.deckTopY + 0.008 * S, L.postZ);
    frameGroup.add(flange);

    const gusset = makeMesh(`stand_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(px - sx * (L.postW * 0.45), L.deckTopY + 0.006 * S, L.postZ);
    if (sx > 0) gusset.rotation.y = Math.PI;
    frameGroup.add(gusset);

    makeStrutBetween(
      `stand_rear_brace_${tag}`,
      [px, L.footH + L.baseH - 0.005 * S, -L.baseD * 0.5 + 0.048 * S],
      [px, L.deckTopY + 0.30 * S, L.postZ - L.postW * 0.35],
      0.016 * S,
      matFrame,
      { parent: frameGroup, embed: 0.014 * S }
    );

    const bolt = makeMesh(`stand_post_bolt_${tag}`, boltGeo, matTrim);
    bolt.position.set(px, L.headerY - 0.02 * S, L.postZ + L.postW * 0.5 + 0.004 * S);
    frameGroup.add(bolt);
  }
  postGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const headerBar = markNamedPart(makeMesh(
    'stand_header_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfX * 2 + L.postW + 0.02 * S, 0.046 * S, L.postW + 0.008 * S, 0.012 * S, 2, smoothMain)),
    matFrame
  ));
  headerBar.position.set(0, L.headerY, L.postZ);
  frameGroup.add(headerBar);

  const buildBoxingGlove = (prefix, parent, pegTipPos, matLeather, isLeft) => {
    const gGroup = makeGroup(`${prefix}_group`);
    const microTilt = (rand() - 0.5) * 0.07;
    gGroup.position.set(pegTipPos[0], pegTipPos[1], pegTipPos[2]);
    gGroup.rotation.set(0.32 + microTilt * 0.5, (isLeft ? 0.14 : -0.14) + microTilt, (isLeft ? -0.06 : 0.06));
    parent.add(gGroup);

    const cuffGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.056 * S, -0.095 * S],
      [0.062 * S, -0.02 * S],
      [0.068 * S, 0.03 * S],
      [0, 0.03 * S]
    ], 14);
    const cuff = makeMesh(`${prefix}_cuff`, cuffGeo, matCuff);
    gGroup.add(cuff);
    cuffGeo.dispose();

    const strap = makeMesh(
      `${prefix}_strap`,
      makeRoundedBox(0.118 * S, 0.048 * S, 0.126 * S, 0.014 * S, 2, 2.3),
      matLeather
    );
    strap.position.set(0, -0.052 * S, 0.006 * S);
    gGroup.add(strap);

    const strapBadge = makeMesh(
      `${prefix}_badge`,
      makeRoundedBox(0.062 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5),
      matTrim
    );
    strapBadge.position.set(0, -0.052 * S, 0.068 * S);
    gGroup.add(strapBadge);

    const fist = markNamedPart(makeMesh(
      `${prefix}_fist`,
      makeRoundedBox(0.148 * S, 0.176 * S, 0.142 * S, 0.052 * S, 3, 2.2),
      matLeather
    ));
    fist.position.set(0, 0.092 * S, 0.012 * S);
    gGroup.add(fist);

    const thumbSgn = isLeft ? -1 : 1;
    const thumb = makeMesh(
      `${prefix}_thumb`,
      makeRoundedBox(0.062 * S, 0.115 * S, 0.072 * S, 0.026 * S, 2, 2.18),
      matLeather
    );
    thumb.position.set(thumbSgn * 0.076 * S, 0.068 * S, 0.028 * S);
    thumb.rotation.set(-0.18, thumbSgn * 0.28, thumbSgn * 0.22);
    gGroup.add(thumb);
  };

  const tierList = L.rackTiers === 2 ? [[1, L.tier1Y, matGloveA], [2, L.tier2Y, matGloveB]] : [[1, L.tier1Y, matGloveA]];
  const pegCapGeo = makeLatheProfile([[0, 0], [L.rPeg * 1.25, 0], [L.rPeg * 1.15, 0.032 * S], [0, 0.038 * S]], 10);
  const pegSpreadX = L.postHalfX * 0.56;
  const slot1Pos = [pegSpreadX, L.tier1Y + 0.105 * S, L.postZ + L.pegLen];
  const slot2Pos = [-pegSpreadX, L.tier1Y + 0.105 * S, L.postZ + L.pegLen];

  for (const [tierIdx, tierY, tierMat] of tierList) {
    const rail = markNamedPart(makeMesh(
      `stand_rack_rail_t${tierIdx}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfX * 2 - 0.01 * S, 0.038 * S, 0.042 * S, 0.010 * S, 2, smoothMain)),
      matFrame
    ));
    rail.position.set(0, tierY, L.postZ);
    frameGroup.add(rail);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const gx = sx * pegSpreadX;
      const pStart = [gx, tierY, L.postZ + 0.012 * S];
      const pEnd = [gx, tierY + 0.105 * S, L.postZ + L.pegLen];

      const collar = makeMesh(`stand_peg_collar_t${tierIdx}_${sideTag}`, makeRoundedBox(0.046 * S, 0.048 * S, 0.052 * S, 0.008 * S, 1, 2.5), matTrim);
      collar.position.set(gx, tierY, L.postZ);
      frameGroup.add(collar);

      makeStrutBetween(`stand_peg_t${tierIdx}_${sideTag}`, pStart, pEnd, L.rPeg, matTrim, { parent: frameGroup, embed: 0.016 * S });

      const cap = makeMesh(`stand_peg_cap_t${tierIdx}_${sideTag}`, pegCapGeo, matRubber);
      cap.position.set(pEnd[0], pEnd[1], pEnd[2]);
      cap.rotation.x = Math.PI * 0.36;
      frameGroup.add(cap);

      buildBoxingGlove(`glove_t${tierIdx}_${sideTag}`, frameGroup, pEnd, tierMat, sx > 0);
    }
  }
  pegCapGeo.dispose();

  const signY = L.headerY + 0.13 * S;
  for (const sx of [-1, 1]) {
    const bx = sx * (L.signW * 0.34);
    makeStrutBetween(`stand_sign_bracket_${sx > 0 ? 'l' : 'r'}`, [bx, L.headerY + 0.01 * S, L.postZ], [bx, signY - L.signH * 0.42, L.postZ], 0.011 * S, matTrim, { parent: frameGroup, embed: 0.014 * S });
  }

  const signHousing = markNamedPart(makeMesh(
    'stand_sign_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, smoothMain)),
    matFrame
  ));
  signHousing.position.set(0, signY, L.postZ);
  frameGroup.add(signHousing);

  const ledStrip = markNamedPart(makeMesh(
    'stand_led_strip',
    makeRoundedBox(L.signW * 0.86, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4),
    matGlow,
    false
  ));
  ledStrip.position.set(0, L.headerY - 0.025 * S, L.postZ + L.postW * 0.36);
  frameGroup.add(ledStrip);

  const matSignDecal = makeCanvasDecal('mat_arena_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(22, 22, 34, h - 44);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(w - 56, 22, 34, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA GLOVE RACK', w * 0.5, h * 0.42, w - 140);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CHAMPIONSHIP CORNER', w * 0.5, h * 0.74, w - 160);
  }, { width: 512, height: 160, roughness: 0.32, metalness: 0.18, transparent: false });

  mountSurfaceDecal('stand_sign_decal', signHousing, matSignDecal, [L.signW * 0.90, L.signH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const signBackPlate = makeMesh(
    'stand_sign_backplate',
    makeRoundedBox(L.signW * 0.86, L.signH * 0.74, 0.012 * S, 0.005 * S, 1, 2.5),
    matTrim
  );
  signBackPlate.position.set(0, signY, L.postZ - L.signD * 0.5 - 0.004 * S);
  frameGroup.add(signBackPlate);

  const hookX = -L.postHalfX - L.postW * 0.48;
  const hookY = L.tier1Y - 0.04 * S;
  const hookGeo = makeTaperedTube([
    [hookX + 0.014 * S, hookY, L.postZ],
    [hookX - 0.052 * S, hookY, L.postZ],
    [hookX - 0.068 * S, hookY - 0.032 * S, L.postZ],
    [hookX - 0.056 * S, hookY - 0.052 * S, L.postZ]
  ], 0.009 * S, 12, 8);
  const towelHook = makeMesh('stand_towel_hook_r', hookGeo, matTrim);
  frameGroup.add(towelHook);
  hookGeo.dispose();

  const towelGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.034 * S, -0.095 * S],
    [0.038 * S, 0],
    [0.034 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 12);
  const towelRoll = markNamedPart(makeMesh('stand_corner_towel', towelGeo, matTowel));
  towelRoll.position.set(hookX - 0.054 * S, hookY - 0.026 * S, L.postZ);
  towelRoll.rotation.x = Math.PI * 0.5;
  frameGroup.add(towelRoll);
  towelGeo.dispose();

  addSocket('tabletop_center', animGroup, [0, L.deckTopY + 0.008 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0.32, 0.14, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, slot2Pos, [0.32, -0.14, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameGroup, {
    name: 'col_stand_frame',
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