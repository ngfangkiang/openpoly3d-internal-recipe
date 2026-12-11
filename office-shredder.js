// Asset: office_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Commercial cross-cut office paper shredder with prismatic pull-out bin, hinged feed guard, and telemetry console.

export const meta = {
  id: 'office_shredder',
  name: 'Office Paper Shredder',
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
  affordances: ['office_appliance', 'openable_drawer', 'hinged_safety_flap', 'customizable_colorway'],
  sceneTags: ['office', 'shredder', 'tech', 'appliance', 'workstation', 'paper', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck beside feed slot for placing paper stacks or folders',
    interior_socket: 'Inside pull-out waste bin cavity for shredded paper or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'executive_graphite', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shredderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.46,
      step: 0.02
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Office Shredder',
      values: { colorway: 'arctic_white', accentColor: '', shredderWidth: 0.38, hasPaperFeed: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deskside Unit',
      values: { colorway: 'retro_beige', accentColor: '', shredderWidth: 0.32, hasPaperFeed: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Open Bin',
      values: { colorway: 'executive_graphite', accentColor: '', shredderWidth: 0.46, hasPaperFeed: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Overtime Standby Mode',
      values: { colorway: 'executive_graphite', accentColor: '#00E5FF', shredderWidth: 0.40, hasPaperFeed: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Idle Shredder',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', shredderWidth: 0.44, hasPaperFeed: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_laser_printer',
    'rolling_file_cabinet',
    'standing_office_desk',
    'mesh_ergonomic_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'executive_graphite', 'retro_beige'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shredderWidth = clamp(options.shredderWidth, 0.32, 0.46, 0.38);
  const hasPaperFeed = options.hasPaperFeed !== undefined ? Boolean(options.hasPaperFeed) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shredderWidth, hasPaperFeed, openAmount, nightMode, scale: scaleVal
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
    arctic_white:       { body: '#E6EBF0', trim: '#383F4A', metal: '#B8C4D0', glass: '#5E7285', led: '#00E5FF', switchRed: '#D93B48' },
    executive_graphite: { body: '#363C46', trim: '#22262E', metal: '#AEB9C6', glass: '#465463', led: '#3FB950', switchRed: '#E04848' },
    retro_beige:        { body: '#DDD3BE', trim: '#5B5348', metal: '#A8A399', glass: '#6A6358', led: '#FF9E2C', switchRed: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = shredderWidth * S;
  const bodyD = 0.30 * S;
  const casterH = 0.046 * S;
  const plinthH = 0.030 * S;
  const chassisH = 0.415 * S;
  const headH = 0.132 * S;
  const totalH = casterH + plinthH + chassisH + headH;
  const wallT = 0.022 * S;
  const binW = bodyW - wallT * 2 - 0.008 * S;
  const binH = chassisH - 0.036 * S;
  const binD = bodyD - wallT - 0.016 * S;
  const binCenterY = casterH + plinthH + chassisH * 0.5;
  const binStroke = binD * 0.72;
  const headBaseY = casterH + plinthH + chassisH;
  const slotW = bodyW * 0.68;
  const slotD = 0.044 * S;
  const slotZ = -0.012 * S;
  const rCaster = 0.019 * S;
  const rRoller = 0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyD, casterH, plinthH, chassisH, headH, totalH,
    wallT, binW, binH, binD, binCenterY, binStroke, headBaseY,
    slotW, slotD, slotZ, rCaster, rRoller,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_shredder_dark_metal', 'metal_hardware', {
    color: '#2B3038', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_shredder_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: '#F5F2EA', roughness: 0.88, metalness: 0.0
  });
  const matSwitch = makeMat('mat_shredder_switch', 'cloth_accent', {
    color: pal.switchRed, roughness: 0.38, metalness: 0.04
  });
  const matLed = makeMat('mat_shredder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_glass) matByName.mat_shredder_glass.color.set(p.glass);
    if (matByName.mat_shredder_switch) matByName.mat_shredder_switch.color.set(p.switchRed);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(lHex);
      setDayEmissive(matByName.mat_shredder_led, lHex, 0.24);
      setNightEmissive(matByName.mat_shredder_led, lHex, 1.55);
    }
  });

  // 1. Base Plinth & 4 Swivel Casters
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.plinthH, L.bodyD * 0.94, 0.008 * S, 2, L.smoothness, 1.04));
  const plinthMesh = markNamedPart(makeMesh('shredder_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rCaster * 0.85, -0.011 * S],
    [L.rCaster, -0.007 * S],
    [L.rCaster, 0.007 * S],
    [L.rCaster * 0.85, 0.011 * S],
    [0, 0.011 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.casterH * 0.72, 0.028 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.052 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.048 * S);

      const fork = makeMesh(`shredder_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.casterH * 0.76, cz);
      const wheel = makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matTrim);
      wheel.position.set(cx, L.rCaster, cz);
      animGroup.add(fork, wheel);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Main Hollow Cabinet Shell (+Z recessed cavity for pull-out waste bin)
  const cabGeo = makeRecessedPanel(L.bodyW, L.chassisH, L.bodyD, L.wallT, L.bodyD - L.wallT, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('shredder_cabinet_shell', cabGeo, matBody));
  cabMesh.position.set(0, L.binCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side recessed grip vents (L/R)
  const sideRecessGeo = makeRecessedPanel(0.016 * S, 0.095 * S, L.bodyD * 0.52, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const sideRecessGeoR = makeRecessedPanel(0.016 * S, 0.095 * S, L.bodyD * 0.52, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
  const sideVentL = makeMesh('shredder_side_vent_l', sideRecessGeo, matTrim);
  sideVentL.position.set(L.bodyW * 0.5 + 0.002 * S, L.headBaseY - 0.08 * S, -0.01 * S);
  const sideVentR = makeMesh('shredder_side_vent_r', sideRecessGeoR, matTrim);
  sideVentR.position.set(-L.bodyW * 0.5 - 0.002 * S, L.headBaseY - 0.08 * S, -0.01 * S);
  animGroup.add(sideVentL, sideVentR);
  sideRecessGeo.dispose();
  sideRecessGeoR.dispose();

  // Back 3/4 Polish (-Z rear louvers, power switch bay, cord cleats & rating decal)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.54, 0.11 * S, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('shredder_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.casterH + L.plinthH + 0.11 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const switchMesh = makeMesh('shredder_rear_power_switch', makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6), matSwitch);
  switchMesh.position.set(-L.bodyW * 0.13, L.casterH + L.plinthH + 0.11 * S, -L.bodyD * 0.5 - 0.008 * S);
  const iecPort = makeMesh('shredder_rear_iec_port', makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.6), matDarkMetal);
  iecPort.position.set(L.bodyW * 0.12, L.casterH + L.plinthH + 0.11 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(switchMesh, iecPort);

  const louverGeo = makeRoundedBox(L.bodyW * 0.68, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`shredder_rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.headBaseY - 0.055 * S - i * 0.026 * S, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cleatGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const cleatTop = makeMesh('shredder_cord_cleat_top', cleatGeo, matTrim);
  cleatTop.position.set(0, L.binCenterY + 0.04 * S, -L.bodyD * 0.5 - 0.008 * S);
  const cleatBot = makeMesh('shredder_cord_cleat_bot', cleatGeo, matTrim);
  cleatBot.position.set(0, L.binCenterY - 0.05 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(cleatTop, cleatBot);
  cleatGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_shredder_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRO-CUT P4 SHREDDER', 18, 36, w - 36);
    ctx2d.fillStyle = '#AAB5C2';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('220-240V ~ 50Hz  420W', 18, 66, w - 36);
    ctx2d.fillText('DUTY: 15 MIN ON / 30 OFF', 18, 92, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w - 64, 58, 42, 42);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CE', w - 58, 88, 34);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('shredder_rear_spec_plate', cabMesh, matRearSpecDecal, [L.bodyW * 0.46, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Pull-Out Waste Bin Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.binCenterY, L.bodyD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.016 * S, L.binH * 0.86, 0.006 * S, { upAxis: '+y' });
  const binBox = markNamedPart(makeMesh('shredder_bin_box', binBoxGeo, matTrim));
  binBox.position.set(0, -0.004 * S, -L.binD * 0.5);
  drawerOff.add(binBox);
  binBoxGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.012 * S, L.binH + 0.006 * S, 0.022 * S, 0.008 * S, 2, L.smoothness));
  const fasciaMesh = markNamedPart(makeMesh('shredder_bin_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, -0.002 * S, 0.004 * S);
  drawerOff.add(fasciaMesh);
  fasciaGeo.dispose();

  const winW = L.binW * 0.34;
  const winH = L.binH * 0.56;
  const winFrameGeo = makeRecessedPanel(winW, winH, 0.014 * S, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const winFrame = makeMesh('shredder_bin_window_frame', winFrameGeo, matTrim);
  winFrame.position.set(0, -0.018 * S, 0.014 * S);
  const winGlass = makeMesh('shredder_bin_window_glass', makeRoundedBox(winW - 0.026 * S, winH - 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
  winGlass.position.set(0, -0.018 * S, 0.017 * S);
  drawerOff.add(winFrame, winGlass);
  winFrameGeo.dispose();

  const handleW = L.binW * 0.48;
  const handleY = L.binH * 0.36;
  const handleBar = makeMesh('shredder_bin_handle_bar', bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matMetal);
  handleBar.position.set(0, handleY, 0.032 * S);
  drawerOff.add(handleBar);
  for (const sx of [-1, 1]) {
    makeStrutBetween(`shredder_bin_handle_post_${sx > 0 ? 'l' : 'r'}`, [sx * (handleW * 0.42), handleY, 0.012 * S], [sx * (handleW * 0.42), handleY, 0.032 * S], 0.007 * S, matMetal, { parent: drawerOff, embed: 0.006 * S });
  }

  if (hasPaperFeed) {
    const shredMoundGeo = makeSmoothBlob(L.binW * 0.28, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.6, scaleX: 1.38, scaleY: 0.48, scaleZ: 0.92, seed: 19
    });
    const shredMound = markNamedPart(makeMesh('shredder_bin_confetti_mound', shredMoundGeo, matPaper));
    shredMound.position.set(0, -L.binH * 0.22, -L.binD * 0.5);
    drawerOff.add(shredMound);
    shredMoundGeo.dispose();

    const stripGeo = makeRoundedBox(0.056 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.4);
    for (const [si, sx, sy, sz, ry, rz] of [
      [1, -0.07, -0.04, -0.04, 0.4, 0.25],
      [2, 0.06, -0.03, 0.03, -0.7, -0.18],
      [3, -0.02, -0.01, -0.01, 1.1, 0.14],
      [4, 0.08, -0.05, -0.05, 0.85, -0.30],
      [5, -0.08, -0.05, 0.04, -0.35, 0.22]
    ]) {
      const strip = makeMesh(`shredder_confetti_strip_${si}`, stripGeo, matPaper);
      strip.position.set(sx * S, -L.binH * 0.12 + sy * S, -L.binD * 0.5 + sz * S);
      strip.rotation.set(0.15 * si, ry, rz);
      drawerOff.add(strip);
    }
    stripGeo.dispose();
  }

  // 4. Upper Motor Head, Recessed Paper Throat & Sloped Control Console
  const collarMesh = makeMesh('shredder_head_collar', makeRoundedBox(L.bodyW + 0.008 * S, 0.018 * S, L.bodyD + 0.008 * S, 0.006 * S, 1, 2.6), matTrim);
  collarMesh.position.set(0, L.headBaseY + 0.004 * S, 0);
  animGroup.add(collarMesh);

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.01, L.headH, L.bodyD * 1.01, 0.020 * S, 2, L.smoothness, 0.94));
  const headMesh = markNamedPart(makeMesh('shredder_motor_head', headGeo, matBody));
  headMesh.position.set(0, L.headBaseY + L.headH * 0.5, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const throatGeo = makeRecessedPanel(L.slotW + 0.036 * S, 0.032 * S, L.slotD + 0.028 * S, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('shredder_feed_throat', throatGeo, matTrim));
  throatMesh.position.set(0, L.totalH - 0.010 * S, L.slotZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Internal metallic cross-cut cutter rollers peeking inside feed throat
  const rollerGeo = makeLatheProfile([
    [0, -L.slotW * 0.48],
    [L.rRoller, -L.slotW * 0.48],
    [L.rRoller, L.slotW * 0.48],
    [0, L.slotW * 0.48]
  ], 10);
  rollerGeo.rotateZ(Math.PI * 0.5);
  const rollerF = makeMesh('shredder_cutter_roller_f', rollerGeo, matMetal);
  rollerF.position.set(0, L.totalH - 0.022 * S, L.slotZ + 0.011 * S);
  const rollerB = makeMesh('shredder_cutter_roller_b', rollerGeo, matMetal);
  rollerB.position.set(0, L.totalH - 0.022 * S, L.slotZ - 0.011 * S);
  animGroup.add(rollerF, rollerB);
  rollerGeo.dispose();

  // Hinged Safety Feed Flap (lid_pivot at upper-rear rim of feed throat, Z <= 0)
  const lidHingeZ = L.slotZ - L.slotD * 0.5 - 0.008 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.totalH + 0.004 * S, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: hasPaperFeed ? 0.55 : 0.0
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_flap_offset', { rot: [hasPaperFeed ? -0.68 : 0, 0, 0] });
  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.slotW * 0.52, 0], [L.slotW * 0.52, 0], [L.slotW * 0.48, L.slotD + 0.018 * S], [-L.slotW * 0.48, L.slotD + 0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const flapMesh = markNamedPart(makeMesh('shredder_safety_flap', flapGeo, matGlass, false));
  flapMesh.position.set(0, 0.004 * S, 0);
  const flapTrim = makeMesh('shredder_flap_hinge_bar', makeRoundedBox(L.slotW * 0.96, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
  flapTrim.position.set(0, 0.004 * S, 0.004 * S);
  lidOff.add(flapMesh, flapTrim);
  flapGeo.dispose();

  // Front-top control console bezel, buttons, LED status bar & 512px telemetry decal
  const consoleW = L.bodyW * 0.72;
  const consoleMesh = markNamedPart(makeMesh('shredder_control_console', bakeConvexEdgeHighlight(makeRoundedBox(consoleW, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.5)), matTrim));
  consoleMesh.position.set(0, L.totalH - 0.002 * S, L.bodyD * 0.30);
  consoleMesh.rotation.x = 0.22;
  animGroup.add(consoleMesh);

  const ledBar = markNamedPart(makeMesh('shredder_status_led_bar', makeRoundedBox(consoleW * 0.28, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matLed, false));
  ledBar.position.set(consoleW * 0.26, L.totalH + 0.007 * S, L.bodyD * 0.285);
  ledBar.rotation.x = 0.22;
  animGroup.add(ledBar);

  const btnGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (const [bi, bx] of [[1, -0.32], [2, -0.18], [3, -0.04]]) {
    const btn = makeMesh(`shredder_ctrl_btn_${bi}`, btnGeo, bi === 2 ? matMetal : matDarkMetal);
    btn.position.set(consoleW * bx, L.totalH + 0.006 * S, L.bodyD * 0.305);
    btn.rotation.x = 0.22;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_shredder_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('REV', 38, 96, 70);
    ctx2d.fillText('AUTO', 112, 96, 80);
    ctx2d.fillText('FWD', 202, 96, 70);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(298, 22, 190, 84);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(298, 22, 190, 84);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('READY · P4', 314, 58, 158);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('BIN 35%  12 SH', 314, 88, 158);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.12,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.08,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('shredder_console_ui', consoleMesh, matConsoleDecal, [consoleW * 0.90, 0.052 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Confidential Paper Sheet Feeding into Throat
  if (hasPaperFeed) {
    const paperW = Math.min(L.slotW * 0.86, 0.21 * S);
    const paperH = 0.21 * S;
    const paperGeo = makeSubdividedSheet(paperW, paperH, 0.003 * S, {
      segX: 6, segY: 8, curveZ: 0.026 * S, centered: false
    });
    const paperMesh = markNamedPart(makeMesh('shredder_feed_paper', paperGeo, matPaper));
    paperMesh.position.set(0, L.totalH - 0.018 * S, L.slotZ + 0.004 * S);
    paperMesh.rotation.set(-0.22, 0.03, -0.02);
    animGroup.add(paperMesh);
    paperGeo.dispose();

    const matPaperDecal = makeCanvasDecal('mat_shredder_paper_doc', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(24, 28, w - 48, 46);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('CONFIDENTIAL', 34, 60, w - 68);
      ctx2d.fillStyle = '#6B7280';
      for (let r = 0; r < 6; r++) {
        ctx2d.fillRect(26, 98 + r * 22, (r % 2 === 0 ? w - 52 : w - 88), 8);
      }
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('shredder_paper_print', paperMesh, matPaperDecal, [paperW * 0.88, paperH * 0.82], {
      face: '+z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.binH * 0.10, -L.binD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_shredder_bin',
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