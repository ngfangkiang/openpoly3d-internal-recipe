// Asset: strip_paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'strip_paper_shredder',
  name: 'Strip Paper Shredder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'office_appliance', 'customizable_colorway'],
  sceneTags: ['office', 'shredder', 'appliance', 'paper', 'deskside', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Rear flat top deck behind the paper throat for small desk accessories',
    interior_socket: 'Inside the pull-out waste bin for shredded paper or office debris',
    top_stack: 'Paper feed throat anchor on top of the cutter head'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'graphite_pro',
      options: ['graphite_pro', 'arctic_studio', 'retro_putty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    hasPaperFeed: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCasters: {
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
      label: 'Graphite Office Shredder',
      values: { colorway: 'graphite_pro', accentColor: '', bodyHeight: 0.58, hasPaperFeed: true, hasCasters: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Deskside Unit',
      values: { colorway: 'arctic_studio', accentColor: '', bodyHeight: 0.46, hasPaperFeed: false, hasCasters: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy-Duty Bin Open',
      values: { colorway: 'graphite_pro', accentColor: '', bodyHeight: 0.74, hasPaperFeed: true, hasCasters: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Overtime Standby Mode',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyHeight: 0.62, hasPaperFeed: true, hasCasters: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retro Putty Footed',
      values: { colorway: 'retro_putty', accentColor: '#FF9E2C', bodyHeight: 0.54, hasPaperFeed: true, hasCasters: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'office_filing_cabinet',
    'desktop_laser_printer',
    'mesh_office_task_chair',
    'desk_paper_tray_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['graphite_pro', 'arctic_studio', 'retro_putty'], 'graphite_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.46, 0.74, 0.58);
  const hasPaperFeed = options.hasPaperFeed !== undefined ? Boolean(options.hasPaperFeed) : true;
  const hasCasters = options.hasCasters !== undefined ? Boolean(options.hasCasters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasPaperFeed, hasCasters, openAmount, nightMode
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
    graphite_pro:  { body: '#3B424D', trim: '#22272F', steel: '#BCC8D4', darkMetal: '#2A3039', paper: '#F5F2EA', glass: '#7FC5E8', led: '#00E5FF', power: '#3FB950' },
    arctic_studio: { body: '#E3E8EE', trim: '#4F5866', steel: '#C5D0DC', darkMetal: '#343B46', paper: '#FFFDF8', glass: '#8FD3F4', led: '#2F6FD6', power: '#3FB950' },
    retro_putty:   { body: '#D5CBB7', trim: '#665A4B', steel: '#B2BAC4', darkMetal: '#3C3832', paper: '#F8F3E6', glass: '#9BC4CC', led: '#FF9E2C', power: '#E05A47' }
  };
  const pal = PALETTES[colorway] || PALETTES.graphite_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = hasCasters ? 0.048 : 0.022;
  const headH = 0.118;
  const bodyW = 0.38;
  const bodyD = 0.29;
  const wallT = 0.024;
  const plinthH = 0.018;
  const chassisH = bodyHeight - footH - plinthH - headH;
  const chassisBottomY = footH + plinthH;
  const chassisCenterY = chassisBottomY + chassisH * 0.5;
  const headBottomY = chassisBottomY + chassisH;
  const headCenterY = headBottomY + headH * 0.5;
  const headTopY = headBottomY + headH;
  const binW = bodyW - wallT * 2 - 0.012;
  const binH = chassisH - wallT * 1.4 - 0.010;
  const binD = bodyD - wallT * 1.6 - 0.012;
  const binCenterY = chassisBottomY + wallT * 0.7 + binH * 0.5 + 0.002;
  const drawerStroke = Math.min(0.20, binD * 0.82);
  const slotW = 0.245;
  const slotD = 0.028;
  const slotZ = -0.018;
  const flapHingeZ = slotZ - slotD * 0.5 - 0.008;
  const flapAngle = hasPaperFeed ? (0.48 + openAmount * 0.36) : (openAmount * 0.78);
  const rWheel = 0.019;
  const rBlade = 0.013;
  const rCord = 0.0055;

  const L = strictLayout({
    totalH: bodyHeight,
    footH,
    plinthH,
    headH,
    bodyW,
    bodyD,
    wallT,
    chassisH,
    chassisBottomY,
    chassisCenterY,
    headBottomY,
    headCenterY,
    headTopY,
    binW,
    binH,
    binD,
    binCenterY,
    drawerStroke,
    slotW,
    slotD,
    slotZ,
    flapHingeZ,
    flapAngle,
    rWheel,
    rBlade,
    rCord,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_shredder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_shredder_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_shredder_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_shredder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPower = makeMat('mat_shredder_power', 'emissive_core', {
    color: pal.power, roughness: 0.16, metalness: 0.10,
    emissive: pal.power, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: pal.power, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.power, nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_steel) matByName.mat_shredder_steel.color.set(p.steel);
    if (matByName.mat_shredder_dark_metal) matByName.mat_shredder_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_shredder_paper) matByName.mat_shredder_paper.color.set(p.paper);
    if (matByName.mat_shredder_glass) matByName.mat_shredder_glass.color.set(p.glass);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(lHex);
      setDayEmissive(matByName.mat_shredder_led, lHex, 0.28);
      setNightEmissive(matByName.mat_shredder_led, lHex, 1.55);
    }
    if (matByName.mat_shredder_power) {
      matByName.mat_shredder_power.color.set(p.power);
      setDayEmissive(matByName.mat_shredder_power, p.power, 0.22);
      setNightEmissive(matByName.mat_shredder_power, p.power, 1.30);
    }
  });

  // 1. Lower Plinth & Casters / Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016, L.plinthH, L.bodyD - 0.016, 0.006, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('shredder_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  if (hasCasters) {
    const forkGeo = makeRoundedBox(0.024, 0.022, 0.028, 0.004, 1, 2.5);
    const wheelGeo = makeLatheProfile([
      [0, -0.010], [L.rWheel * 0.85, -0.010], [L.rWheel, -0.006],
      [L.rWheel, 0.006], [L.rWheel * 0.85, 0.010], [0, 0.010]
    ], 12);
    const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, 0.023, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.bodyW * 0.5 - 0.048);
        const cz = sz * (L.bodyD * 0.5 - 0.046);
        const fork = makeMesh(`shredder_caster_fork_${tag}`, forkGeo, matDarkMetal);
        fork.position.set(cx, L.footH - 0.008, cz);
        const wheel = makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matTrim);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(cx, L.rWheel, cz);
        const hub = makeMesh(`shredder_caster_hub_${tag}`, hubGeo, matSteel);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(cx, L.rWheel, cz);
        animGroup.add(fork, wheel, hub);
      }
    }
    forkGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.025, L.footH * 0.65], [0.021, L.footH + 0.006], [0, L.footH + 0.006]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pad = makeMesh(`shredder_rubber_foot_${tag}`, padGeo, matTrim);
        pad.position.set(sx * (L.bodyW * 0.5 - 0.050), 0, sz * (L.bodyD * 0.5 - 0.048));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  // 2. Main Hollow Chassis Housing (Open Front Bay for Pull-Out Waste Bin)
  const chassisGeo = makeRecessedPanel(
    L.bodyW, L.chassisH, L.bodyD, L.wallT, L.bodyD - L.wallT * 1.35, 0.012, { upAxis: '+z' }
  );
  const chassisMesh = markNamedPart(makeMesh('shredder_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.chassisCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side Vertical Structural Accent Trim Strips
  const sideRibGeo = makeRoundedBox(0.010, L.chassisH - 0.024, 0.022, 0.003, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rib = makeMesh(`shredder_side_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sgn * (L.bodyW * 0.5 + 0.001), L.chassisCenterY, 0.035);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 3. Pull-Out Waste Bin Drawer (Prismatic Slide Pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_bin_pivot', animGroup, [0, L.binCenterY, L.bodyD * 0.5 - L.wallT * 0.45], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const binTubGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.016, L.binH * 0.86, 0.006, { upAxis: '+y' });
  const binTub = markNamedPart(makeMesh('shredder_bin_tub', binTubGeo, matTrim));
  binTub.position.set(0, 0, -L.binD * 0.5 + 0.006);
  drawerOff.add(binTub);
  binTubGeo.dispose();

  const fasciaW = L.binW + 0.014;
  const fasciaH = L.binH + 0.008;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.022, 0.008, 2, L.smooth));
  const binFascia = markNamedPart(makeMesh('shredder_bin_fascia', fasciaGeo, matBody));
  binFascia.position.set(0, 0, 0.006);
  drawerOff.add(binFascia);
  fasciaGeo.dispose();

  // Viewing Window Bezel & Translucent Glass Pane on Bin Front
  const winW = fasciaW * 0.46;
  const winH = fasciaH * 0.56;
  const winY = -fasciaH * 0.06;
  const winBezelGeo = makeRecessedPanel(winW, winH, 0.014, 0.012, 0.009, 0.004, { upAxis: '+z' });
  const winBezel = markNamedPart(makeMesh('shredder_bin_window_bezel', winBezelGeo, matTrim));
  winBezel.position.set(0, winY, 0.016);
  drawerOff.add(winBezel);
  winBezelGeo.dispose();

  const winPaneGeo = makeRoundedBox(winW - 0.026, winH - 0.026, 0.006, 0.002, 1, 2.4);
  const winPane = markNamedPart(makeMesh('shredder_bin_window_glass', winPaneGeo, matGlass, false));
  winPane.position.set(0, winY, 0.019);
  drawerOff.add(winPane);
  winPaneGeo.dispose();

  // Ergonomic Pull Handle Bar on Bin Front
  const handleY = fasciaH * 0.36;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW * 0.44, 0.018, 0.016, 0.006, 2, 2.6));
  const handleBar = markNamedPart(makeMesh('shredder_bin_handle', handleBarGeo, matSteel));
  handleBar.position.set(0, handleY, 0.032);
  drawerOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `shredder_bin_handle_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * fasciaW * 0.18, handleY, 0.012],
      [sgn * fasciaW * 0.18, handleY, 0.032],
      0.006, matDarkMetal, { parent: drawerOff, embed: 0.004 }
    );
  }

  // Shredded Paper Pile & Ribbon Strips Inside Waste Bin
  if (hasPaperFeed) {
    const moundGeo = makeSmoothBlob(Math.min(L.binW, L.binD) * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.92, seed: 19
    });
    const mound = markNamedPart(makeMesh('shredder_paper_pile', moundGeo, matPaper));
    mound.position.set(0, -L.binH * 0.24, -L.binD * 0.5 + 0.008);
    drawerOff.add(mound);
    moundGeo.dispose();

    const stripGeo = makeRoundedBox(0.009, 0.0022, 0.115, 0.0008, 1, 2.2);
    for (let i = 0; i < 10; i++) {
      const sx = (rand() - 0.5) * (L.binW - 0.09);
      const sz = -L.binD * 0.5 + (rand() - 0.5) * (L.binD - 0.13);
      const sy = -L.binH * 0.12 + (i % 3) * 0.012;
      const strip = makeMesh(`shredder_bin_strip_${i + 1}`, stripGeo, matPaper);
      strip.position.set(sx, sy, sz);
      strip.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.35);
      drawerOff.add(strip);
    }
    stripGeo.dispose();
  }

  // 4. Waistline Collar & Motor/Cutter Head Housing
  const collarGeo = makeRoundedBox(L.bodyW + 0.006, 0.014, L.bodyD + 0.006, 0.005, 2, L.smooth);
  const collarMesh = markNamedPart(makeMesh('shredder_waist_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.headBottomY + 0.003, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008, L.headH, L.bodyD + 0.008, 0.018, 2, {
    smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom'
  }));
  const headMesh = markNamedPart(makeMesh('shredder_cutter_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Side Recessed Lift Handles on Cutter Head
  const liftRecessGeo = makeRecessedPanel(0.016, 0.032, 0.096, 0.008, 0.010, 0.003, { upAxis: '+x' });
  for (const sgn of [-1, 1]) {
    const sideHandle = makeMesh(`shredder_lift_handle_${sgn > 0 ? 'l' : 'r'}`, liftRecessGeo, matTrim);
    sideHandle.position.set(sgn * (L.bodyW * 0.5 - 0.002), L.headCenterY - 0.012, 0);
    if (sgn < 0) sideHandle.rotation.y = Math.PI;
    animGroup.add(sideHandle);
  }
  liftRecessGeo.dispose();

  // 5. Recessed Top Paper Feed Throat & Strip-Cut Steel Blades
  const throatBezelGeo = makeRecessedPanel(L.slotW + 0.034, 0.022, L.slotD + 0.028, 0.016, 0.016, 0.005, { upAxis: '+y' });
  const throatBezel = markNamedPart(makeMesh('shredder_feed_throat', throatBezelGeo, matTrim));
  throatBezel.position.set(0, L.headTopY - 0.003, L.slotZ);
  animGroup.add(throatBezel);
  throatBezelGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.008, 0.007, 0.010, 0.0025, 1, 2.5));
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`shredder_feed_lip_${sz > 0 ? 'f' : 'b'}`, lipGeo, matSteel);
    lip.position.set(0, L.headTopY + 0.005, L.slotZ + sz * (L.slotD * 0.5 + 0.004));
    animGroup.add(lip);
  }
  lipGeo.dispose();

  // Twin Strip-Cut Steel Roller Shafts + Cutter Discs Inside Throat
  const shaftGeo = new THREE.CylinderGeometry(0.0055, 0.0055, L.slotW - 0.010, 8);
  const discGeo = new THREE.CylinderGeometry(L.rBlade, L.rBlade, 0.0035, 10);
  for (const [ri, rz] of [[1, -0.007], [2, 0.007]]) {
    const shaft = makeMesh(`shredder_cutter_shaft_${ri}`, shaftGeo, matDarkMetal);
    shaft.rotation.z = Math.PI * 0.5;
    shaft.position.set(0, L.headTopY - 0.010, L.slotZ + rz);
    animGroup.add(shaft);
  }
  for (let bi = 0; bi < 10; bi++) {
    const bx = -L.slotW * 0.42 + (bi / 9) * (L.slotW * 0.84);
    const bz = L.slotZ + (bi % 2 === 0 ? -0.006 : 0.006);
    const disc = makeMesh(`shredder_cutter_disc_${bi + 1}`, discGeo, matSteel);
    disc.rotation.z = Math.PI * 0.5;
    disc.position.set(bx, L.headTopY - 0.010, bz);
    animGroup.add(disc);
  }
  shaftGeo.dispose(); discGeo.dispose();

  // 6. Hinged Safety Feed Flap (Hinge Mechanism Pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot', animGroup, [0, L.headTopY + 0.007, L.flapHingeZ], {
      role: 'safety_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_flap_offset', { rot: [-L.flapAngle, 0, 0] });

  const flapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.022, 0.008, L.slotD + 0.024, 0.003, 1, 2.5));
  const flapFrame = markNamedPart(makeMesh('shredder_safety_flap', flapFrameGeo, matGlass, false));
  flapFrame.position.set(0, 0.004, (L.slotD + 0.024) * 0.5 - 0.004);
  lidOffset.add(flapFrame);
  flapFrameGeo.dispose();

  const flapLipGeo = makeRoundedBox(L.slotW + 0.022, 0.010, 0.009, 0.003, 1, 2.5);
  const flapLip = makeMesh('shredder_safety_flap_lip', flapLipGeo, matTrim);
  flapLip.position.set(0, 0.005, L.slotD + 0.020);
  lidOffset.add(flapLip);
  flapLipGeo.dispose();

  // Half-Fed Document Sheet Entering Throat + Hanging Cut Strips Below
  if (hasPaperFeed) {
    const sheetGeo = makeSubdividedSheet(0.205, 0.165, 0.0022, {
      segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0, curveZ: 0.036, slopeZ: 0.012, centered: false
    });
    const sheet = markNamedPart(makeMesh('shredder_feed_sheet', sheetGeo, matPaper));
    sheet.position.set(0, L.headTopY - 0.008, L.slotZ + 0.002);
    sheet.rotation.set(-0.18, 0.025, 0.02);
    animGroup.add(sheet);
    sheetGeo.dispose();

    const hangGeo = makeRoundedBox(0.010, 0.088, 0.002, 0.0006, 1, 2.2);
    for (let hi = 0; hi < 5; hi++) {
      const hx = -0.072 + hi * 0.036;
      const hang = makeMesh(`shredder_cut_strip_${hi + 1}`, hangGeo, matPaper);
      hang.position.set(hx, L.headBottomY - 0.038, L.slotZ + (hi % 2 === 0 ? 0.005 : -0.005));
      hang.rotation.set((hi % 2 === 0 ? 0.10 : -0.08), 0, (hi - 2) * 0.04);
      animGroup.add(hang);
    }
    hangGeo.dispose();
  }

  // 7. Top Control Console, Slide Switch, Power Button & LED Status Bar
  const consoleW = L.bodyW * 0.78;
  const consoleD = 0.068;
  const consoleZ = L.bodyD * 0.5 - 0.056;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, 0.010, consoleD, 0.004, 2, 2.5));
  const consoleMesh = markNamedPart(makeMesh('shredder_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.headTopY + 0.003, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matUiDecal = makeCanvasDecal('mat_shredder_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3C4654';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('STRIP-CUT 12', 24, 52, 210);
    ctx2d.fillStyle = '#8C99A8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('AUTO   OFF   REV', 24, 118, 210);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 64, 34);
    ctx2d.lineTo(w - 32, 92);
    ctx2d.lineTo(w - 96, 92);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1D2229';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', w - 64, 84, 32);
    ctx2d.fillStyle = '#9BA8B7';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('KEEP HANDS CLEAR', w - 64, 126, 120);
  }, { width: 512, height: 160, roughness: 0.32, metalness: 0.08 });

  mountSurfaceDecal('shredder_control_decal', consoleMesh, matUiDecal, [consoleW * 0.62, consoleD * 0.72], {
    face: '+y',
    offsetUV: [-consoleW * 0.16, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Physical 3-Way Slide Switch + LED Bar + Power Button
  const switchTrackGeo = makeRoundedBox(0.056, 0.006, 0.020, 0.002, 1, 2.4);
  const switchTrack = makeMesh('shredder_switch_track', switchTrackGeo, matDarkMetal);
  switchTrack.position.set(consoleW * 0.24, L.headTopY + 0.008, consoleZ + 0.008);
  const switchKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.012, 0.016, 0.003, 1, 2.6));
  const switchKnob = markNamedPart(makeMesh('shredder_mode_switch', switchKnobGeo, matSteel));
  switchKnob.position.set(consoleW * 0.24 - 0.014, L.headTopY + 0.013, consoleZ + 0.008);
  animGroup.add(switchTrack, switchKnob);
  switchTrackGeo.dispose(); switchKnobGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.058, 0.005, 0.008, 0.002, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('shredder_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(consoleW * 0.24, L.headTopY + 0.009, consoleZ - 0.016);
  const pwrRingGeo = new THREE.CylinderGeometry(0.011, 0.012, 0.007, 10);
  const pwrBtn = markNamedPart(makeMesh('shredder_power_btn', pwrRingGeo, matPower, false));
  pwrBtn.position.set(consoleW * 0.40, L.headTopY + 0.009, consoleZ);
  animGroup.add(ledBar, pwrBtn);
  ledBarGeo.dispose(); pwrRingGeo.dispose();

  // 8. Back 3/4 Engineering Details (Louvers, IEC Power Inlet, Cord Hooks & Spec Plate)
  const louverW = L.bodyW * 0.62;
  const louverH = L.headH * 0.54;
  const louverBayGeo = makeRecessedPanel(louverW, louverH, 0.016, 0.012, 0.010, 0.003, { upAxis: '-z' });
  const louverBay = markNamedPart(makeMesh('shredder_rear_louver_bay', louverBayGeo, matTrim));
  louverBay.position.set(0, L.headCenterY + 0.006, -L.bodyD * 0.5 - 0.002);
  animGroup.add(louverBay);
  louverBayGeo.dispose();

  const slatGeo = makeRoundedBox(louverW - 0.026, 0.005, 0.008, 0.0015, 1, 2.2);
  for (let si = 0; si < 4; si++) {
    const sy = L.headCenterY - 0.010 + si * 0.012;
    const slat = makeMesh(`shredder_rear_slat_${si + 1}`, slatGeo, matDarkMetal);
    slat.position.set(0, sy, -L.bodyD * 0.5 - 0.005);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear IEC Power Inlet + Cord Wrap Cleats + Coiled Power Stub
  const inletGeo = makeRecessedPanel(0.044, 0.032, 0.014, 0.007, 0.009, 0.002, { upAxis: '-z' });
  const inletMesh = markNamedPart(makeMesh('shredder_rear_power_inlet', inletGeo, matDarkMetal));
  inletMesh.position.set(-L.bodyW * 0.24, L.chassisBottomY + 0.068, -L.bodyD * 0.5 - 0.001);
  animGroup.add(inletMesh);
  inletGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.016, 0.024, 0.004, 1, 2.5));
  for (const [ci, cy] of [[1, L.chassisCenterY + 0.06], [2, L.chassisCenterY - 0.06]]) {
    const cleat = makeMesh(`shredder_cord_cleat_${ci}`, cleatGeo, matTrim);
    cleat.position.set(L.bodyW * 0.22, cy, -L.bodyD * 0.5 - 0.010);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.chassisBottomY + 0.068, -L.bodyD * 0.5 - 0.004],
    [-L.bodyW * 0.16, L.chassisBottomY + 0.056, -L.bodyD * 0.5 - 0.024],
    [L.bodyW * 0.18, L.chassisCenterY - 0.06, -L.bodyD * 0.5 - 0.024],
    [L.bodyW * 0.22, L.chassisCenterY + 0.06, -L.bodyD * 0.5 - 0.022],
    [L.bodyW * 0.10, L.chassisCenterY + 0.02, -L.bodyD * 0.5 - 0.018]
  ], L.rCord, 18, 6);
  const cordMesh = markNamedPart(makeMesh('shredder_power_cord', cordGeo, matTrim));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_shredder_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C8D0D8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SC-120', 22, 48, 212);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('240V AC ~ 50Hz 2.2A', 22, 86, 212);
    ctx2d.fillText('DUTY: 10m ON / 30m OFF', 22, 122, 212);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('shredder_rear_spec_plate', chassisMesh, matRearDecal, [0.105, 0.066], {
    face: '-z',
    offsetUV: [-0.08, 0.04],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.headTopY + 0.004, -L.bodyD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.binH * 0.10, -L.binD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.006, L.slotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_shredder_drawer',
    type: 'box',
    parentNode: drawerOff,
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