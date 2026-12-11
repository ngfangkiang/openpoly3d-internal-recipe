// Asset: paper_shredder_cross_cut | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Office cross-cut paper shredder with pull-out viewing-window waste bin, hinged top safety flap, visible toothed cutter shafts, status LED bar, and rear cooling louvers/cord cleats.

export const meta = {
  id: 'paper_shredder_cross_cut',
  name: 'Cross-Cut Paper Shredder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'office_appliance', 'customizable_colorway'],
  sceneTags: ['office', 'shredder', 'paper_shredder', 'cross_cut', 'appliance', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pull-out cross-cut waste bin for shredded paper mounds or bin liners',
    top_stack: 'Top paper feed throat for incoming document stacks or loose sheets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'nordic_pearl', 'industrial_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasPaperFeed: {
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
      label: 'Obsidian Pro Shredder',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyHeight: 0.62, hasPaperFeed: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deskside Pearl',
      values: { colorway: 'nordic_pearl', accentColor: '', bodyHeight: 0.48, hasPaperFeed: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Open Bin',
      values: { colorway: 'industrial_graphite', accentColor: '', bodyHeight: 0.78, hasPaperFeed: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Active Mode',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyHeight: 0.65, hasPaperFeed: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pearl Service Drawer Open',
      values: { colorway: 'nordic_pearl', accentColor: '#FF9E2C', bodyHeight: 0.56, hasPaperFeed: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_laser_printer',
    'rolling_file_cabinet',
    'desktop_monitor_stand',
    'mesh_ergonomic_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'nordic_pearl', 'industrial_graphite'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.48, 0.78, 0.62);
  const hasPaperFeed = options.hasPaperFeed !== undefined ? Boolean(options.hasPaperFeed) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasPaperFeed, openAmount, nightMode, scale: S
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
    obsidian_pro:        { body: '#2E333B', dark: '#1E2228', metal: '#B8C4D0', trim: '#4A5260', glow: '#00E5FF', switchRed: '#C93B4B' },
    nordic_pearl:        { body: '#E8ECEF', dark: '#474F5B', metal: '#C4CED8', trim: '#9AA4B2', glow: '#3FB950', switchRed: '#D94848' },
    industrial_graphite: { body: '#4A515C', dark: '#262B32', metal: '#D4A24C', trim: '#363C45', glow: '#FF9E2C', switchRed: '#E04F3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);
  const bodyW = 0.38 * S;
  const bodyD = 0.29 * S;
  const bodyH = bodyHeight * S;
  const casterH = 0.048 * S;
  const rWheel = 0.019 * S;
  const headH = 0.132 * S;
  const collarH = 0.014 * S;
  const binHousingH = bodyH - casterH - headH;
  const wallT = 0.022 * S;
  const binW = bodyW - wallT * 2 - 0.012 * S;
  const binH = binHousingH - wallT * 2 - 0.014 * S;
  const binD = bodyD - wallT - 0.020 * S;
  const binCenterY = casterH + binHousingH * 0.5;
  const binFrontZ = bodyD * 0.5 - 0.008 * S;
  const binStroke = binD * 0.78;
  const headBotY = casterH + binHousingH;
  const headCenterY = headBotY + headH * 0.5;
  const lidHingeY = bodyH - 0.006 * S;
  const lidHingeZ = -bodyD * 0.24;
  const rBlade = 0.014 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyD, bodyH, casterH, rWheel, headH, collarH,
    binHousingH, wallT, binW, binH, binD, binCenterY, binFrontZ, binStroke,
    headBotY, headCenterY, lidHingeY, lidHingeZ, rBlade
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.04, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_shredder_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.12
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_shredder_blade', 'metal_hardware', {
    color: '#9BA6B4', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: '#F5F2EB', roughness: 0.88, metalness: 0.0
  });
  const matSwitch = makeMat('mat_shredder_switch', 'cloth_accent', {
    color: pal.switchRed, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_shredder_window', 'glass_clear', {
    color: '#7EA2B8', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_shredder_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_dark) matByName.mat_shredder_dark.color.set(p.dark);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_switch) matByName.mat_shredder_switch.color.set(p.switchRed);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(gHex);
      setDayEmissive(matByName.mat_shredder_led, gHex, 0.26);
      setNightEmissive(matByName.mat_shredder_led, gHex, 1.48);
    }
  });

  // 1. Swivel Caster Wheel Base (4 corners grounded strictly at y = 0)
  const wheelGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rWheel * 0.72, -0.011 * S], [L.rWheel, -0.007 * S],
    [L.rWheel, 0.007 * S], [L.rWheel * 0.72, 0.011 * S], [0, 0.011 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  const plateGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.056 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.052 * S);

      const plate = makeMesh(`shredder_caster_plate_${tag}`, plateGeo, matMetal);
      plate.position.set(cx, L.casterH - 0.003 * S, cz);
      const fork = makeMesh(`shredder_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.rWheel + 0.014 * S, cz);
      const wheel = markNamedPart(makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matDark));
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(plate, fork, wheel);
    }
  }
  wheelGeo.dispose(); forkGeo.dispose(); plateGeo.dispose();

  // 2. Lower Cabinet Housing (true front-opening recessed bay for pull-out waste bin)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.binHousingH, L.bodyD, L.wallT, L.bodyD - L.wallT, 0.014 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('shredder_lower_housing', lowerGeo, matBody));
  lowerMesh.position.set(0, L.binCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Interior slide rails inside the recessed bin cavity
  const railGeo = makeRoundedBox(0.008 * S, 0.016 * S, L.binD * 0.85, 0.002 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`shredder_bin_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sgn * (L.bodyW * 0.5 - L.wallT - 0.003 * S), L.casterH + L.wallT + 0.036 * S, 0.006 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Metallic parting collar between lower housing and motor head
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.010 * S, L.collarH, L.bodyD - 0.010 * S, 0.005 * S, 2, 2.6));
  const collarMesh = markNamedPart(makeMesh('shredder_head_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.headBotY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Pull-Out Cross-Cut Waste Bin (prismatic_slide along +Z)
  const drawerBinPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.binCenterY, L.binFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerBinOffset = makeOffsetGroup(drawerBinPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.014 * S, L.binH * 0.86, 0.008 * S, { upAxis: '+y' });
  const binBoxMesh = markNamedPart(makeMesh('shredder_waste_bin', binBoxGeo, matDark));
  binBoxMesh.position.set(0, 0, -L.binD * 0.5);
  drawerBinOffset.add(binBoxMesh);
  binBoxGeo.dispose();

  // Front bin fascia with vertical viewing window recess + brushed bezel + pull handle
  const fasciaW = L.binW + 0.008 * S;
  const fasciaH = L.binH + 0.006 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.018 * S, 0.008 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('shredder_bin_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, 0, 0.004 * S);
  drawerBinOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  const winW = 0.068 * S;
  const winH = fasciaH * 0.58;
  const winY = -0.022 * S;
  const winBezelGeo = makeRecessedPanel(winW + 0.016 * S, winH + 0.016 * S, 0.014 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
  const winBezel = markNamedPart(makeMesh('shredder_window_bezel', winBezelGeo, matMetal));
  winBezel.position.set(0, winY, 0.012 * S);
  drawerBinOffset.add(winBezel);
  winBezelGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.002 * S, winH - 0.002 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const winGlass = markNamedPart(makeMesh('shredder_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, winY, 0.015 * S);
  drawerBinOffset.add(winGlass);
  winGlassGeo.dispose();

  // Ergonomic recessed pull handle above viewing window
  const handleRecessGeo = makeRecessedPanel(0.14 * S, 0.036 * S, 0.014 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const handleRecess = makeMesh('shredder_handle_pocket', handleRecessGeo, matDark);
  handleRecess.position.set(0, fasciaH * 0.5 - 0.034 * S, 0.011 * S);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.012 * S, 0.018 * S, 0.005 * S, 2, 2.6));
  const handleBar = markNamedPart(makeMesh('shredder_bin_handle', handleBarGeo, matMetal));
  handleBar.position.set(0, fasciaH * 0.5 - 0.024 * S, 0.020 * S);
  drawerBinOffset.add(handleRecess, handleBar);
  handleRecessGeo.dispose(); handleBarGeo.dispose();

  // Shredded cross-cut paper confetti mound inside the bin (toggled by hasPaperFeed)
  if (hasPaperFeed) {
    const moundGeo = makeSmoothBlob(L.binW * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.12, scaleY: 0.56, scaleZ: 0.88, seed: 19
    });
    const mound = markNamedPart(makeMesh('shredder_confetti_mound', moundGeo, matPaper));
    mound.position.set(0, -L.binH * 0.18, -L.binD * 0.46);
    drawerBinOffset.add(mound);
    moundGeo.dispose();

    const stripGeo = makeRoundedBox(0.024 * S, 0.003 * S, 0.009 * S, 0.001 * S, 1, 2.2);
    for (let i = 0; i < 8; i++) {
      const sx = (rand() - 0.5) * L.binW * 0.62;
      const sz = -L.binD * 0.16 - rand() * L.binD * 0.58;
      const sy = -L.binH * 0.04 + rand() * 0.045 * S;
      const strip = makeMesh(`shredder_confetti_strip_${i + 1}`, stripGeo, matPaper);
      strip.position.set(sx, sy, sz);
      strip.rotation.set((rand() - 0.5) * 0.9, rand() * Math.PI, (rand() - 0.5) * 0.9);
      drawerBinOffset.add(strip);
    }
    stripGeo.dispose();

    // Visible shredded paper strips pressed behind viewing window for front-3/4 readability
    const winPaperGeo = makeRoundedBox(winW * 0.86, winH * 0.54, 0.006 * S, 0.002 * S, 1, 2.4);
    const winPaper = makeMesh('shredder_window_fill_paper', winPaperGeo, matPaper);
    winPaper.position.set(0, winY - winH * 0.21, 0.009 * S);
    drawerBinOffset.add(winPaper);
    winPaperGeo.dispose();
  }

  // 4. Sculpted Motor Head & Cross-Cut Feed Throat
  const headGeo = makeRoundedBox(L.bodyW + 0.006 * S, L.headH, L.bodyD + 0.006 * S, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  });
  const headMesh = markNamedPart(makeMesh('shredder_motor_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Recessed side carry-grip pockets (left & right faces)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gripGeo = makeRecessedPanel(0.018 * S, 0.036 * S, 0.11 * S, 0.008 * S, 0.012 * S, 0.004 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const grip = makeMesh(`shredder_side_grip_${tag}`, gripGeo, matDark);
    grip.position.set(sgn * (L.bodyW * 0.5 - 0.002 * S), L.headCenterY - 0.012 * S, 0);
    animGroup.add(grip);
    gripGeo.dispose();

    const sideRibGeo = makeRoundedBox(0.008 * S, L.binHousingH * 0.72, 0.018 * S, 0.003 * S, 1, 2.6);
    const sideRib = makeMesh(`shredder_side_rib_${tag}`, sideRibGeo, matTrim);
    sideRib.position.set(sgn * (L.bodyW * 0.5 + 0.001 * S), L.binCenterY, -0.02 * S);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }

  // Top recessed cross-cut feed throat bay
  const throatW = L.bodyW * 0.74;
  const throatD = 0.072 * S;
  const throatZ = 0.018 * S;
  const throatGeo = makeRecessedPanel(throatW, 0.032 * S, throatD, 0.012 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('shredder_feed_throat', throatGeo, matDark));
  throatMesh.position.set(0, L.bodyH - 0.011 * S, throatZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Visible twin cross-cut steel cutter shafts with interlocking toothed discs
  const cutterGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rBlade, L.rBlade * 0.68, 0.48),
    0.006 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const shaftGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, throatW - 0.03 * S, 8);
  shaftGeo.rotateZ(Math.PI * 0.5);

  for (const [sIdx, szOff] of [[1, -0.011 * S], [2, 0.011 * S]]) {
    const shaft = makeMesh(`shredder_cutter_shaft_${sIdx}`, shaftGeo, matMetal);
    shaft.position.set(0, L.bodyH - 0.022 * S, throatZ + szOff);
    animGroup.add(shaft);
  }
  const bladeCount = 7;
  for (let i = 0; i < bladeCount; i++) {
    const u = (i / (bladeCount - 1) - 0.5) * (throatW - 0.062 * S);
    const blade = makeMesh(`shredder_cutter_disc_${i + 1}`, cutterGearGeo, matBlade);
    blade.position.set(u, L.bodyH - 0.020 * S, throatZ + (i % 2 === 0 ? -0.009 * S : 0.009 * S));
    blade.rotation.x = i * 0.35;
    animGroup.add(blade);
  }
  cutterGearGeo.dispose(); shaftGeo.dispose();

  // Secondary narrow credit-card / CD feed slot in front of main throat
  const cardSlotGeo = makeRecessedPanel(0.115 * S, 0.014 * S, 0.016 * S, 0.004 * S, 0.011 * S, 0.002 * S, { upAxis: '+y' });
  const cardSlot = makeMesh('shredder_card_slot', cardSlotGeo, matDark);
  cardSlot.position.set(-0.072 * S, L.bodyH - 0.002 * S, throatZ + 0.056 * S);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  // 5. Hinged Top Safety Feed Flap / Jam-Clear Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const flapW = throatW + 0.018 * S;
  const flapD = 0.068 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, 0.014 * S, flapD, 0.005 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('shredder_safety_flap', flapGeo, matTrim));
  flapMesh.position.set(0, 0.007 * S, flapD * 0.5);
  const flapLipGeo = makeRoundedBox(flapW * 0.44, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const flapLip = makeMesh('shredder_flap_tab', flapLipGeo, matMetal);
  flapLip.position.set(0, 0.014 * S, flapD - 0.008 * S);
  lidOpenOffset.add(flapMesh, flapLip);
  flapGeo.dispose(); flapLipGeo.dispose();

  // Incoming A4 confidential paper sheet feeding into the cross-cut throat
  if (hasPaperFeed) {
    const sheetW = 0.21 * S;
    const sheetH = 0.165 * S;
    const sheetGeo = makeSubdividedSheet(sheetW, sheetH, 0.0025 * S, {
      segX: 6, segY: 8, curveZ: 0.018 * S, slopeZ: 0.016 * S, centered: false
    });
    const sheetMesh = markNamedPart(makeMesh('shredder_feed_paper', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.bodyH - 0.014 * S, throatZ + 0.002 * S);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const matDocDecal = makeCanvasDecal('mat_shredder_doc_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4ED';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.fillRect(28, 28, w - 56, 16);
      ctx2d.fillStyle = '#8B95A5';
      for (let row = 0; row < 6; row++) {
        const y = 66 + row * 24;
        ctx2d.fillRect(28, y, row === 5 ? w * 0.45 : w - 56, 8);
      }
      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.56);
      ctx2d.rotate(-0.18);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(-86, -24, 172, 48);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CONFIDENTIAL', 0, 1, 158);
      ctx2d.restore();
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('shredder_doc_print', sheetMesh, matDocDecal, [sheetW * 0.86, sheetH * 0.78], {
      face: '+z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.003 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 6. Front-Top Control Console, Tactile Mode Switch & Status LED Bar
  const consoleW = L.bodyW * 0.78;
  const consoleH = 0.046 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, 0.016 * S, 0.005 * S, 2, 2.5));
  const consoleMesh = markNamedPart(makeMesh('shredder_control_console', consoleGeo, matDark));
  consoleMesh.position.set(0, L.headBotY + L.headH * 0.72, L.bodyD * 0.5 + 0.002 * S);
  consoleMesh.rotation.x = -0.22;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matUiDecal = makeCanvasDecal('mat_shredder_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A5568';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('P-4 CROSS-CUT', 24, h * 0.5, 220);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('REV  OFF  AUTO', w - 24, h * 0.5, 210);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('shredder_console_labels', consoleMesh, matUiDecal, [consoleW * 0.88, consoleH * 0.74], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Tactile slide switch + glowing status LED strip
  const slideKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const slideKnob = makeMesh('shredder_mode_switch', slideKnobGeo, matMetal);
  slideKnob.position.set(consoleW * 0.34, L.headBotY + L.headH * 0.44, L.bodyD * 0.5 + 0.008 * S);
  const ledBarGeo = makeRoundedBox(0.088 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('shredder_status_led', ledBarGeo, matGlow, false));
  ledBar.position.set(-consoleW * 0.28, L.headBotY + L.headH * 0.44, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(slideKnob, ledBar);
  slideKnobGeo.dispose(); ledBarGeo.dispose();

  // 7. Back 3/4 Polish (-Z Face): Cooling Louvers, Power Socket, Rocker Switch, Cord Cleats & Spec Plate
  const louverBayGeo = makeRecessedPanel(L.bodyW * 0.68, L.headH * 0.56, 0.016 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const louverBay = markNamedPart(makeMesh('shredder_rear_vent_bay', louverBayGeo, matDark));
  louverBay.position.set(0, L.headCenterY, -L.bodyD * 0.5 + 0.001 * S);
  animGroup.add(louverBay);
  louverBayGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.58, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sy = L.headCenterY - L.headH * 0.16 + i * (L.headH * 0.11);
    const slat = makeMesh(`shredder_vent_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, sy, -L.bodyD * 0.5 - 0.002 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear IEC power inlet socket + red master rocker switch
  const inletGeo = makeRecessedPanel(0.044 * S, 0.032 * S, 0.014 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const inlet = makeMesh('shredder_power_inlet', inletGeo, matDark);
  inlet.position.set(-L.bodyW * 0.24, L.casterH + 0.072 * S, -L.bodyD * 0.5 - 0.001 * S);
  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const rocker = makeMesh('shredder_master_rocker', rockerGeo, matSwitch);
  rocker.position.set(-L.bodyW * 0.12, L.casterH + 0.072 * S, -L.bodyD * 0.5 - 0.004 * S);
  rocker.rotation.x = 0.16;
  animGroup.add(inlet, rocker);
  inletGeo.dispose(); rockerGeo.dispose();

  // Rear power cord wrap cleats & tucked power cord tail
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const cleat = makeMesh(`shredder_cord_cleat_${sgn > 0 ? 'l' : 'r'}`, cleatGeo, matTrim);
    cleat.position.set(sgn * L.bodyW * 0.22, L.binCenterY + 0.02 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rCord = 0.0055 * S;
  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.casterH + 0.072 * S, -L.bodyD * 0.5 - 0.002 * S],
    [-L.bodyW * 0.24, L.casterH + 0.072 * S, -L.bodyD * 0.5 - 0.026 * S],
    [-L.bodyW * 0.23, L.binCenterY + 0.022 * S, -L.bodyD * 0.5 - 0.024 * S],
    [L.bodyW * 0.22, L.binCenterY + 0.026 * S, -L.bodyD * 0.5 - 0.022 * S],
    [L.bodyW * 0.21, L.binCenterY - 0.028 * S, -L.bodyD * 0.5 - 0.018 * S]
  ], rCord, 18, 8);
  const cordMesh = makeMesh('shredder_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Rear spec rating plate decal
  const matSpecDecal = makeCanvasDecal('mat_shredder_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL CS-400X', w * 0.5, 34, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz | P-4 4x38mm', w * 0.5, 62, w - 24);
    ctx2d.fillText('CAUTION: KEEP HANDS CLEAR', w * 0.5, 88, w - 24);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('shredder_rear_spec_plate', lowerMesh, matSpecDecal, [0.135 * S, 0.060 * S], {
    face: '-z',
    offsetUV: [0.06 * S, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', drawerBinOffset, [0, -L.binH * 0.08, -L.binD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH, throatZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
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