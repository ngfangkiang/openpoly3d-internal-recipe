// Asset: bathroom_stall_divider | Pack: interior | OpenPoly3D V1.0 Recipe
// Commercial restroom partition stall with hinged outward-swinging door, steel pilasters, occupancy indicator, and interior fixtures.

export const meta = {
  id: 'bathroom_stall_divider',
  name: 'Bathroom Stall Divider',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'room_partition', 'customizable_colorway'],
  sceneTags: ['bathroom', 'restroom', 'stall', 'divider', 'partition', 'interior', 'public_fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor inside the stall alcove for placing a toilet or waste bin',
    tabletop_center: 'Interior stainless steel phone and purse shelf above the dispenser',
    wall_mount: 'Interior door coat hook for hanging bags or jackets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'powder_slate',
      options: ['powder_slate', 'warm_terrazzo', 'mint_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.90,
      max: 1.25,
      step: 0.05
    },
    hasDualPartition: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Slate Commercial Stall',
      values: { colorway: 'powder_slate', accentColor: '', stallWidth: 1.05, hasDualPartition: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corner Partition',
      values: { colorway: 'mint_ceramic', accentColor: '', stallWidth: 0.90, hasDualPartition: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Accessible Stall',
      values: { colorway: 'warm_terrazzo', accentColor: '', stallWidth: 1.25, hasDualPartition: true, openAmount: 0.6, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Occupied Night Indicator',
      values: { colorway: 'powder_slate', accentColor: '#FF3B6B', stallWidth: 1.10, hasDualPartition: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open End-Wall Divider',
      values: { colorway: 'warm_terrazzo', accentColor: '#3FB950', stallWidth: 1.15, hasDualPartition: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_wall_sink',
    'hand_dryer_unit',
    'restroom_mirror_cabinet',
    'stainless_waste_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['powder_slate', 'warm_terrazzo', 'mint_ceramic'], 'powder_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 0.90, 1.25, 1.05);
  const hasDualPartition = options.hasDualPartition !== undefined ? Boolean(options.hasDualPartition) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, stallWidth, hasDualPartition, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    powder_slate:  { panel: '#526273', accentPanel: '#3E4B59', rubber: '#282D34', steel: '#C2CCD6', darkMetal: '#39404A', paper: '#F5F3EE', led: '#3FB950', signBg: '#2B3440', signFg: '#EEF5FB' },
    warm_terrazzo: { panel: '#C8B8A2', accentPanel: '#9E8D78', rubber: '#3A342E', steel: '#D0C6B8', darkMetal: '#4A433C', paper: '#FAF7F0', led: '#FF9E2C', signBg: '#463A2E', signFg: '#FFF6E5' },
    mint_ceramic:  { panel: '#78AFA0', accentPanel: '#548A7C', rubber: '#2A3533', steel: '#C5D2D6', darkMetal: '#374648', paper: '#F7FAF9', led: '#00E5FF', signBg: '#26443E', signFg: '#EEF9F6' }
  };
  const pal = PALETTES[colorway] || PALETTES.powder_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const stallW = stallWidth * S;
  const stallD = 1.44 * S;
  const totalH = 2.08 * S;
  const panelBotY = 0.28 * S;
  const panelTopY = 1.88 * S;
  const panelH = panelTopY - panelBotY;
  const panelThick = 0.036 * S;
  const pilasterW = 0.15 * S;
  const pilasterD = 0.048 * S;
  const shoeH = 0.11 * S;
  const headrailH = 0.056 * S;
  const headrailD = 0.058 * S;
  const doorGap = 0.008 * S;
  const doorW = stallW - 2 * pilasterW - 2 * doorGap;
  const doorThick = 0.034 * S;
  const frontZ = stallD * 0.5 - pilasterD * 0.5;
  const rearZ = -stallD * 0.5;
  const sidePanelD = stallD - pilasterD;
  const sidePanelCenterZ = (rearZ + (frontZ - pilasterD * 0.5)) * 0.5;
  const pilasterX = stallW * 0.5 - pilasterW * 0.5;
  const sidePanelX = stallW * 0.5 - panelThick * 0.5;
  const doorHingeX = -doorW * 0.5;
  const doorCenterY = panelBotY + panelH * 0.5;

  const L = strictLayout({
    S, stallW, stallD, totalH, panelBotY, panelTopY, panelH, panelThick,
    pilasterW, pilasterD, shoeH, headrailH, headrailD, doorGap, doorW, doorThick,
    frontZ, rearZ, sidePanelD, sidePanelCenterZ, pilasterX, sidePanelX, doorHingeX, doorCenterY,
    hasDualPartition
  });

  const matPanel = makeMat('mat_stall_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.54, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_stall_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stall_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_stall_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPaper = makeMat('mat_stall_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_stall_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_stall_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.powder_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stall_panel) matByName.mat_stall_panel.color.set(p.panel);
    if (matByName.mat_stall_rubber) matByName.mat_stall_rubber.color.set(p.rubber);
    if (matByName.mat_stall_steel) matByName.mat_stall_steel.color.set(p.steel);
    if (matByName.mat_stall_dark_metal) matByName.mat_stall_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stall_paper) matByName.mat_stall_paper.color.set(p.paper);
    if (matByName.mat_stall_led) {
      matByName.mat_stall_led.color.set(gHex);
      setDayEmissive(matByName.mat_stall_led, gHex, 0.28);
      setNightEmissive(matByName.mat_stall_led, gHex, 1.45);
    }
  });

  const pilasterH = L.totalH - L.headrailH - L.shoeH + 0.024 * S;
  const pilasterY = L.shoeH + pilasterH * 0.5 - 0.012 * S;
  const pilasterGeo = makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.008 * S, 2, smoothVal);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.016 * S, L.shoeH, L.pilasterD + 0.016 * S, 0.007 * S, 2, 2.6));
  const shoePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.032 * S, 0.018 * S, L.pilasterD + 0.032 * S, 0.005 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);

  const pilasterL = markNamedPart(makeMesh('stall_pilaster_l', pilasterGeo, matPanel));
  pilasterL.position.set(-L.pilasterX, pilasterY, L.frontZ);
  const pilasterR = markNamedPart(makeMesh('stall_pilaster_r', pilasterGeo, matPanel));
  pilasterR.position.set(L.pilasterX, pilasterY, L.frontZ);
  animGroup.add(pilasterL, pilasterR);

  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const px = sgn * L.pilasterX;
    const shoe = markNamedPart(makeMesh(`stall_shoe_${tag}`, shoeGeo, matSteel));
    shoe.position.set(px, L.shoeH * 0.5, L.frontZ);
    const plinth = makeMesh(`stall_shoe_plinth_${tag}`, shoePlinthGeo, matDarkMetal);
    plinth.position.set(px, 0.009 * S, L.frontZ);
    animGroup.add(shoe, plinth);

    const anchorBolt = makeMesh(`stall_shoe_bolt_${tag}`, boltGeo, matDarkMetal);
    anchorBolt.rotation.x = Math.PI / 2;
    anchorBolt.position.set(px, L.shoeH * 0.52, L.frontZ + L.pilasterD * 0.5 + 0.008 * S);
    animGroup.add(anchorBolt);
  }
  pilasterGeo.dispose(); shoeGeo.dispose(); shoePlinthGeo.dispose();

  const headrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.024 * S, L.headrailH, L.headrailD, 0.008 * S, 2, 2.6));
  const headrail = markNamedPart(makeMesh('stall_headrail', headrailGeo, matSteel));
  headrail.position.set(0, L.totalH - L.headrailH * 0.5, L.frontZ);
  animGroup.add(headrail);
  headrailGeo.dispose();

  const headrailCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.headrailH + 0.008 * S, L.headrailD + 0.008 * S, 0.004 * S, 1, 2.8));
  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`stall_headrail_cap_${tag}`, headrailCapGeo, matDarkMetal);
    cap.position.set(sgn * (L.stallW * 0.5 + 0.014 * S), L.totalH - L.headrailH * 0.5, L.frontZ);
    animGroup.add(cap);
  }
  headrailCapGeo.dispose();

  const statusHousing = markNamedPart(makeMesh('stall_overhead_status_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matDarkMetal));
  statusHousing.position.set(0, L.totalH - L.headrailH * 0.5, L.frontZ + L.headrailD * 0.5 + 0.007 * S);
  const statusLedBar = makeMesh('stall_overhead_status_led', makeRoundedBox(0.16 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false);
  statusLedBar.position.set(0, L.totalH - L.headrailH * 0.5, L.frontZ + L.headrailD * 0.5 + 0.018 * S);
  animGroup.add(statusHousing, statusLedBar);

  const strikeKeeper = markNamedPart(makeMesh('stall_strike_keeper', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, L.pilasterD + 0.012 * S, 0.004 * S, 1, 2.6)), matSteel));
  strikeKeeper.position.set(L.doorW * 0.5 + L.doorGap, L.panelBotY + L.panelH * 0.48, L.frontZ);
  const strikeBumper = makeMesh('stall_strike_bumper', makeRoundedBox(0.016 * S, 0.06 * S, 0.020 * S, 0.004 * S, 1, 2.4), matRubber);
  strikeBumper.position.set(L.doorW * 0.5 + L.doorGap - 0.008 * S, L.panelBotY + L.panelH * 0.48, L.frontZ - 0.014 * S);
  animGroup.add(strikeKeeper, strikeBumper);

  const sideGeo = makeRoundedBox(L.panelThick, L.panelH, L.sidePanelD, 0.008 * S, 2, smoothVal);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelThick + 0.010 * S, 0.024 * S, L.sidePanelD + 0.008 * S, 0.005 * S, 1, 2.6));
  const rearLegGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.022 * S, 0.024 * S],
    [0.018 * S, L.panelBotY - 0.018 * S], [0.028 * S, L.panelBotY - 0.010 * S],
    [0.028 * S, L.panelBotY + 0.022 * S], [0, L.panelBotY + 0.022 * S]
  ], 12);
  const bracketU = bakeConvexEdgeHighlight(makeRoundedBox(L.panelThick + 0.022 * S, 0.068 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const rearWallFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.6));

  const sideSides = hasDualPartition ? [['l', -1], ['r', 1]] : [['l', -1]];
  let sidePanelL = null;
  let sidePanelR = null;

  for (const [tag, sgn] of sideSides) {
    const sx = sgn * L.sidePanelX;
    const sideMesh = markNamedPart(makeMesh(`stall_side_panel_${tag}`, sideGeo, matPanel));
    sideMesh.position.set(sx, L.doorCenterY, L.sidePanelCenterZ);
    animGroup.add(sideMesh);
    if (tag === 'l') sidePanelL = sideMesh;
    else sidePanelR = sideMesh;

    const capTop = makeMesh(`stall_side_cap_top_${tag}`, capGeo, matSteel);
    capTop.position.set(sx, L.panelTopY + 0.004 * S, L.sidePanelCenterZ);
    const capBot = makeMesh(`stall_side_cap_bot_${tag}`, capGeo, matSteel);
    capBot.position.set(sx, L.panelBotY - 0.004 * S, L.sidePanelCenterZ);
    animGroup.add(capTop, capBot);

    const rearLeg = markNamedPart(makeMesh(`stall_rear_leg_${tag}`, rearLegGeo, matSteel));
    rearLeg.position.set(sx, 0, L.rearZ + 0.14 * S);
    animGroup.add(rearLeg);

    for (const [bTag, by] of [['top', L.panelTopY - 0.16 * S], ['bot', L.panelBotY + 0.16 * S]]) {
      const frontBrk = makeMesh(`stall_bracket_front_${bTag}_${tag}`, bracketU, matSteel);
      frontBrk.position.set(sx, by, L.frontZ - L.pilasterD * 0.5 - 0.014 * S);
      const rearBrk = makeMesh(`stall_bracket_rear_${bTag}_${tag}`, bracketU, matSteel);
      rearBrk.position.set(sx, by, L.rearZ + 0.024 * S);
      const wallPlate = makeMesh(`stall_wall_flange_${bTag}_${tag}`, rearWallFlangeGeo, matDarkMetal);
      wallPlate.position.set(sx - sgn * 0.012 * S, by, L.rearZ - 0.004 * S);
      animGroup.add(frontBrk, rearBrk, wallPlate);

      const brkBolt = makeMesh(`stall_bracket_bolt_${bTag}_${tag}`, boltGeo, matDarkMetal);
      brkBolt.rotation.z = Math.PI / 2;
      brkBolt.position.set(sx + sgn * (L.panelThick * 0.5 + 0.012 * S), by, L.rearZ + 0.024 * S);
      animGroup.add(brkBolt);
    }

    makeStrutBetween(
      `stall_top_brace_${tag}`,
      [sx, L.panelTopY + 0.008 * S, L.rearZ + 0.06 * S],
      [sx, L.totalH - L.headrailH * 0.5, L.frontZ - 0.01 * S],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.014 * S }
    );
  }
  sideGeo.dispose(); capGeo.dispose(); rearLegGeo.dispose(); bracketU.dispose(); rearWallFlangeGeo.dispose();

  if (hasDualPartition) {
    makeStrutBetween(
      'stall_rear_tie_bar',
      [-L.sidePanelX, L.panelTopY + 0.008 * S, L.rearZ + 0.06 * S],
      [L.sidePanelX, L.panelTopY + 0.008 * S, L.rearZ + 0.06 * S],
      0.016 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
    );
  }

  const innerWallX = -L.sidePanelX + L.panelThick * 0.5;
  const dispBox = markNamedPart(makeMesh('stall_tp_dispenser', makeRecessedPanel(0.11 * S, 0.24 * S, 0.24 * S, 0.016 * S, 0.075 * S, 0.006 * S, { upAxis: '+x' }), matSteel));
  dispBox.position.set(innerWallX + 0.050 * S, 0.72 * S, 0.08 * S);
  const paperRollGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const paperRoll = makeMesh('stall_tp_roll', paperRollGeo, matPaper);
  paperRoll.rotation.z = -Math.PI / 2;
  paperRoll.position.set(innerWallX + 0.012 * S, 0.72 * S, 0.08 * S);
  paperRollGeo.dispose();

  const phoneShelf = markNamedPart(makeMesh('stall_phone_shelf', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.016 * S, 0.24 * S, 0.005 * S, 1, 2.6)), matSteel));
  phoneShelf.position.set(innerWallX + 0.060 * S, 0.92 * S, 0.08 * S);
  const shelfLip = makeMesh('stall_phone_shelf_lip', makeRoundedBox(0.010 * S, 0.022 * S, 0.23 * S, 0.003 * S, 1, 2.6), matDarkMetal);
  shelfLip.position.set(innerWallX + 0.122 * S, 0.930 * S, 0.08 * S);
  animGroup.add(dispBox, paperRoll, phoneShelf, shelfLip);

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.frontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanel = markNamedPart(makeMesh('stall_door_panel', makeRoundedBox(L.doorW, L.panelH, L.doorThick, 0.008 * S, 2, smoothVal), matPanel));
  doorPanel.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorPanel);

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.04 * S, 0.18 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const kickFront = makeMesh('stall_door_kickplate_f', kickGeo, matSteel);
  kickFront.position.set(L.doorW * 0.5, -L.panelH * 0.5 + 0.105 * S, L.doorThick * 0.5 + 0.002 * S);
  const kickBack = makeMesh('stall_door_kickplate_b', kickGeo, matSteel);
  kickBack.position.set(L.doorW * 0.5, -L.panelH * 0.5 + 0.105 * S, -(L.doorThick * 0.5 + 0.002 * S));
  doorOffset.add(kickFront, kickBack);
  kickGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.052 * S], [0.016 * S, -0.052 * S], [0.018 * S, -0.044 * S],
    [0.018 * S, 0.044 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.084 * S, L.doorThick + 0.014 * S, 0.004 * S, 1, 2.6));
  for (const [hTag, hy] of [['top', L.panelH * 0.34], ['bot', -L.panelH * 0.34]]) {
    const barrel = makeMesh(`stall_hinge_barrel_${hTag}`, hingeBarrelGeo, matSteel);
    barrel.position.set(-L.doorGap * 0.5, hy, 0);
    const leaf = makeMesh(`stall_hinge_leaf_${hTag}`, hingeLeafGeo, matSteel);
    leaf.position.set(0.026 * S, hy, 0);
    doorOffset.add(barrel, leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const latchX = L.doorW - 0.075 * S;
  const latchY = -0.04 * S;
  const latchHousingF = markNamedPart(makeMesh('stall_latch_housing_f', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matSteel));
  latchHousingF.position.set(latchX, latchY, L.doorThick * 0.5 + 0.007 * S);
  const latchLed = makeMesh('stall_latch_indicator_led', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.008 * S, 12), matLed, false);
  latchLed.rotation.x = Math.PI / 2;
  latchLed.position.set(latchX, latchY + 0.014 * S, L.doorThick * 0.5 + 0.016 * S);
  const latchLens = makeMesh('stall_latch_indicator_lens', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.005 * S, 12), matGlass, false);
  latchLens.rotation.x = Math.PI / 2;
  latchLens.position.set(latchX, latchY + 0.014 * S, L.doorThick * 0.5 + 0.020 * S);

  const latchHousingB = makeMesh('stall_latch_housing_b', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matSteel);
  latchHousingB.position.set(latchX, latchY, -(L.doorThick * 0.5 + 0.008 * S));
  const slideBoltKnob = makeMesh('stall_slide_bolt_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matDarkMetal);
  slideBoltKnob.position.set(latchX - 0.012 * S, latchY, -(L.doorThick * 0.5 + 0.024 * S));
  doorOffset.add(latchHousingF, latchLed, latchLens, latchHousingB, slideBoltKnob);

  const pullCurve = [
    [latchX - 0.055 * S, latchY + 0.06 * S, L.doorThick * 0.5 - 0.006 * S],
    [latchX - 0.055 * S, latchY + 0.06 * S, L.doorThick * 0.5 + 0.044 * S],
    [latchX - 0.055 * S, latchY - 0.06 * S, L.doorThick * 0.5 + 0.044 * S],
    [latchX - 0.055 * S, latchY - 0.06 * S, L.doorThick * 0.5 - 0.006 * S]
  ];
  const outerPull = markNamedPart(makeMesh('stall_door_pull_outer', makeTaperedTube(pullCurve, 0.010 * S, 14, 8), matSteel));
  doorOffset.add(outerPull);

  const hookBase = markNamedPart(makeMesh('stall_coat_hook_base', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.078 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matSteel));
  hookBase.position.set(L.doorW * 0.5, L.panelH * 0.28, -(L.doorThick * 0.5 + 0.005 * S));
  const hookArm = makeMesh('stall_coat_hook_arm', makeTaperedTube([
    [L.doorW * 0.5, L.panelH * 0.28, -(L.doorThick * 0.5 + 0.004 * S)],
    [L.doorW * 0.5, L.panelH * 0.27, -(L.doorThick * 0.5 + 0.052 * S)],
    [L.doorW * 0.5, L.panelH * 0.31, -(L.doorThick * 0.5 + 0.062 * S)]
  ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8), matSteel);
  const hookTip = makeMesh('stall_coat_hook_bumper', new THREE.SphereGeometry(0.013 * S, 8, 6), matRubber);
  hookTip.position.set(L.doorW * 0.5, L.panelH * 0.315, -(L.doorThick * 0.5 + 0.064 * S));
  doorOffset.add(hookBase, hookArm, hookTip);
  boltGeo.dispose();

  const matDoorSign = makeCanvasDecal('mat_stall_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.steel;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.signFg;
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(w * 0.22, h * 0.70, w * 0.56, 12);
    ctx2d.fillStyle = pal.signFg;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('RESTROOM', w * 0.5, h * 0.84, w - 44);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('stall_door_number_decal', doorPanel, matDoorSign, [0.16 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.36 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  addSocket('interior_socket', animGroup, [0, 0, -0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [innerWallX + 0.060 * S, 0.93 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', doorOffset, [L.doorW * 0.5, L.panelH * 0.31, -(L.doorThick * 0.5 + 0.066 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'backpack']
  });

  if (sidePanelL) {
    addAutoCollider(sidePanelL, { name: 'col_stall_wall_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  if (sidePanelR) {
    addAutoCollider(sidePanelR, { name: 'col_stall_wall_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  addAutoCollider([pilasterL, pilasterR, headrail], {
    name: 'col_stall_front_frame', type: 'box', parentNode: animGroup, layer: 'architecture'
  });
  addAutoCollider(doorPanel, {
    name: 'col_stall_door', type: 'box', parentNode: doorOffset, layer: 'prop'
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