// Asset: kitchen_chopper_bowl | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial kitchen food chopper bowl with double-walled translucent vessel, tiered rotary S-blades, ergonomic handle, and hinged pulse lid.

export const meta = {
  id: 'kitchen_chopper_bowl',
  name: 'Kitchen Chopper Bowl',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_countertop', 'openable_container', 'customizable_colorway'],
  sceneTags: ['kitchen', 'chopper', 'bowl', 'appliance', 'food_processor', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top cap for Web3D product callouts or price badges',
    interior_socket: 'Inside chopper bowl cavity for ingredient props or food pickups',
    top_stack: 'Center of lid pulse cap for stacking small kitchen accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_cream',
      options: ['nordic_cream', 'sage_mint', 'obsidian_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    bladeTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPourHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidOpen: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Cream Chopper',
      values: { colorway: 'nordic_cream', accentColor: '', bowlHeight: 0.56, bladeTiers: 2, hasPourHandle: true, lidOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Herb Mini-Chopper',
      values: { colorway: 'sage_mint', accentColor: '', bowlHeight: 0.44, bladeTiers: 1, hasPourHandle: false, lidOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Chef 3-Tier Chopper',
      values: { colorway: 'obsidian_steel', accentColor: '', bowlHeight: 0.72, bladeTiers: 3, hasPourHandle: true, lidOpen: 0.3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Pulse Mode',
      values: { colorway: 'obsidian_steel', accentColor: '#00E5FF', bowlHeight: 0.58, bladeTiers: 2, hasPourHandle: true, lidOpen: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Prep Bowl',
      values: { colorway: 'sage_mint', accentColor: '#FF9E2C', bowlHeight: 0.52, bladeTiers: 3, hasPourHandle: false, lidOpen: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'countertop_stand_blender',
    'electric_gooseneck_kettle',
    'digital_kitchen_scale',
    'ceramic_prep_bowl_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_cream', 'sage_mint', 'obsidian_steel'], 'nordic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.44, 0.72, 0.56);
  const bladeTiers = clampInt(options.bladeTiers, 1, 3, 2);
  const hasPourHandle = options.hasPourHandle !== undefined ? Boolean(options.hasPourHandle) : true;
  const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, bladeTiers, hasPourHandle, lidOpen, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nordic_cream:   { shell: '#EFE8DC', trim: '#3B4048', rubber: '#2D3138', steel: '#C2CCD6', glass: '#DCEFF7', led: '#00E5FF' },
    sage_mint:      { shell: '#8FB59F', trim: '#34423B', rubber: '#27302C', steel: '#C4CFD8', glass: '#E2F5EE', led: '#3FB950' },
    obsidian_steel: { shell: '#363C46', trim: '#1E2229', rubber: '#181B20', steel: '#B8C4D0', glass: '#CFE2F0', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const baseRingH = 0.048 * S;
  const collarH = 0.095 * S;
  const bowlH = bowlHeight * S;
  const bowlFloorY = baseRingH + collarH - 0.012 * S;
  const bowlTopY = bowlFloorY + bowlH;
  const rBase = 0.255 * S;
  const rBowlBot = 0.238 * S;
  const rBowlMid = 0.295 * S;
  const rBowlTop = 0.312 * S;
  const wallThick = 0.022 * S;
  const floorThick = 0.028 * S;
  const rBowlInner = rBowlMid - wallThick - 0.012 * S;
  const rSpindle = 0.044 * S;
  const rimCollarH = 0.056 * S;
  const lidHingeY = bowlTopY + rimCollarH * 0.52;
  const lidHingeZ = -(rBowlTop + 0.024 * S);
  const lidDomeH = 0.115 * S;
  const capH = 0.135 * S;
  const rCap = 0.155 * S;
  const capTopY = lidDomeH + capH;

  const L = strictLayout({
    S, baseRingH, collarH, bowlH, bowlFloorY, bowlTopY,
    rBase, rBowlBot, rBowlMid, rBowlTop, wallThick, floorThick, rBowlInner,
    rSpindle, rimCollarH, lidHingeY, lidHingeZ, lidDomeH, capH, rCap, capTopY
  });

  const matShell = makeMat('mat_chopper_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.12, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_chopper_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer'
  });
  const matLed = makeMat('mat_chopper_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_cream;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_chopper_shell) matByName.mat_chopper_shell.color.set(p.shell);
    if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
    if (matByName.mat_chopper_rubber) matByName.mat_chopper_rubber.color.set(p.rubber);
    if (matByName.mat_chopper_steel) matByName.mat_chopper_steel.color.set(p.steel);
    if (matByName.mat_chopper_glass) matByName.mat_chopper_glass.color.set(p.glass);
    if (matByName.mat_chopper_led) {
      matByName.mat_chopper_led.color.set(gHex);
      setDayEmissive(matByName.mat_chopper_led, gHex, 0.26);
      setNightEmissive(matByName.mat_chopper_led, gHex, 1.55);
    }
  });

  const latheSeg = lodSeg(32, 18);

  // 1. Non-slip silicone base ring & 4 rubber feet
  const baseRingGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBase * 0.94, 0.008 * S],
    [L.rBase, 0.018 * S],
    [L.rBase * 1.01, L.baseRingH * 0.72],
    [L.rBase * 0.96, L.baseRingH],
    [0, L.baseRingH]
  ], latheSeg);
  const baseRing = markNamedPart(makeMesh('chopper_base_ring', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.044 * S, 0.007 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`chopper_foot_${i}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, 0.009 * S, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Lower base collar, brushed steel accent ring & rear vent detail
  const collarGeo = makeLatheProfile([
    [0, L.baseRingH - 0.008 * S],
    [L.rBase * 0.95, L.baseRingH - 0.008 * S],
    [L.rBase * 0.98, L.baseRingH + L.collarH * 0.28],
    [L.rBowlBot * 1.03, L.baseRingH + L.collarH * 0.85],
    [L.rBowlBot * 0.99, L.baseRingH + L.collarH + 0.012 * S],
    [0, L.baseRingH + L.collarH + 0.012 * S]
  ], latheSeg);
  const baseCollar = markNamedPart(makeMesh('chopper_base_collar', collarGeo, matShell));
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const trimBandGeo = makeLatheProfile([
    [0, L.baseRingH + L.collarH * 0.36],
    [L.rBase * 0.995, L.baseRingH + L.collarH * 0.36],
    [L.rBase * 1.008, L.baseRingH + L.collarH * 0.48],
    [L.rBase * 0.992, L.baseRingH + L.collarH * 0.60],
    [0, L.baseRingH + L.collarH * 0.60]
  ], latheSeg);
  const baseTrimRing = makeMesh('chopper_base_trim_ring', trimBandGeo, matSteel);
  animGroup.add(baseTrimRing);
  trimBandGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.14 * S, 0.048 * S, 0.036 * S, 0.012 * S, 0.018 * S, 0.005 * S);
  const rearVent = makeMesh('chopper_rear_vent', rearVentGeo, matTrim);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.baseRingH + L.collarH * 0.48, -(L.rBase * 0.94));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 3. Double-walled translucent chopper bowl (closed watertight lathe profile)
  const bowlProfile = [
    [0, L.bowlFloorY],
    [L.rBowlBot * 0.94, L.bowlFloorY],
    [L.rBowlBot, L.bowlFloorY + L.bowlH * 0.08],
    [L.rBowlMid * 0.96, L.bowlFloorY + L.bowlH * 0.35],
    [L.rBowlMid, L.bowlFloorY + L.bowlH * 0.68],
    [L.rBowlTop, L.bowlTopY - 0.018 * S],
    [L.rBowlTop + 0.008 * S, L.bowlTopY],
    [L.rBowlTop - L.wallThick * 0.35, L.bowlTopY + 0.008 * S],
    [L.rBowlTop - L.wallThick, L.bowlTopY - 0.012 * S],
    [L.rBowlMid - L.wallThick, L.bowlFloorY + L.bowlH * 0.66],
    [L.rBowlMid * 0.96 - L.wallThick, L.bowlFloorY + L.bowlH * 0.35],
    [L.rBowlBot - L.wallThick, L.bowlFloorY + L.floorThick + 0.022 * S],
    [L.rBowlBot * 0.84 - L.wallThick, L.bowlFloorY + L.floorThick],
    [0, L.bowlFloorY + L.floorThick]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, latheSeg);
  const bowlMesh = markNamedPart(makeMesh('chopper_bowl_shell', bowlGeo, matGlass));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 3 interior vertical mixing baffles embedded inside the inner bowl wall
  const baffleGeo = makeRoundedBox(0.016 * S, L.bowlH * 0.72, 0.026 * S, 0.005 * S, 2, 2.4);
  const baffleAngles = [Math.PI * 0.72, Math.PI * 1.28, -Math.PI * 0.28];
  for (let i = 0; i < baffleAngles.length; i++) {
    const ang = baffleAngles[i];
    const rBaf = L.rBowlMid - L.wallThick - 0.008 * S;
    const baffle = makeMesh(`chopper_baffle_${i}`, baffleGeo, matGlass, false);
    baffle.position.set(Math.sin(ang) * rBaf, L.bowlFloorY + L.bowlH * 0.50, Math.cos(ang) * rBaf);
    baffle.rotation.y = ang;
    animGroup.add(baffle);
  }
  baffleGeo.dispose();

  // Measurement scale decal on front +Z outer bowl face
  const matMeasureDecal = makeCanvasDecal('mat_chopper_measure_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx2d.fillStyle = 'rgba(255,255,255,0.94)';
    ctx2d.lineWidth = 5;
    const cx = w * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.10);
    ctx2d.lineTo(cx, h * 0.90);
    ctx2d.stroke();

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = [
      { y: 0.16, label: 'MAX', major: true },
      { y: 0.34, label: '750ml', major: true },
      { y: 0.52, label: '500ml', major: true },
      { y: 0.70, label: '250ml', major: true },
      { y: 0.84, label: '100ml', major: false }
    ];
    for (const m of marks) {
      const yy = h * m.y;
      const tickW = m.major ? 34 : 20;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - tickW, yy);
      ctx2d.lineTo(cx + tickW, yy);
      ctx2d.stroke();
      ctx2d.fillText(m.label, cx + 42, yy + 9, w * 0.38);
    }
  }, { width: 256, height: 512, roughness: 0.30, metalness: 0.05 });

  mountSurfaceDecal('chopper_measure_decal', bowlMesh, matMeasureDecal, [0.16 * S, L.bowlH * 0.68], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional ergonomic side D-handle & front pour spout
  if (hasPourHandle) {
    const spoutPts = [
      [-0.068 * S, 0],
      [-0.045 * S, 0.055 * S],
      [0, 0.072 * S],
      [0.045 * S, 0.055 * S],
      [0.068 * S, 0]
    ];
    const spoutGeo = makeBeveledExtrude(spoutPts, 0.024 * S, 0.006 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const pourSpout = markNamedPart(makeMesh('chopper_pour_spout', spoutGeo, matGlass));
    pourSpout.position.set(0, L.bowlTopY - 0.016 * S, L.rBowlTop - 0.018 * S);
    animGroup.add(pourSpout);
    spoutGeo.dispose();

    const mountGeo = makeRoundedBox(0.052 * S, 0.058 * S, 0.064 * S, 0.012 * S, 2, roleProfile.smoothness);
    const mountTopY = L.bowlFloorY + L.bowlH * 0.78;
    const mountBotY = L.bowlFloorY + L.bowlH * 0.24;
    const mountTop = makeMesh('chopper_handle_mount_top', mountGeo, matShell);
    mountTop.position.set(L.rBowlMid + 0.006 * S, mountTopY, 0);
    const mountBot = makeMesh('chopper_handle_mount_bot', mountGeo, matShell);
    mountBot.position.set(L.rBowlMid * 0.96 + 0.004 * S, mountBotY, 0);
    animGroup.add(mountTop, mountBot);
    mountGeo.dispose();

    const handlePts = [
      [L.rBowlMid - 0.008 * S, mountTopY, 0],
      [L.rBowlMid + 0.095 * S, mountTopY + 0.006 * S, 0],
      [L.rBowlMid + 0.135 * S, L.bowlFloorY + L.bowlH * 0.62, 0],
      [L.rBowlMid + 0.128 * S, L.bowlFloorY + L.bowlH * 0.38, 0],
      [L.rBowlMid + 0.088 * S, mountBotY - 0.004 * S, 0],
      [L.rBowlMid * 0.96 - 0.008 * S, mountBotY, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.022 * S, 0.024 * S, 0.025 * S, 0.024 * S, 0.022 * S, 0.020 * S], 22, 10, {
      profile: 'strap', aspect: 0.56, widthHint: [0, 0, 1]
    });
    const handleArch = markNamedPart(makeMesh('chopper_handle_arch', handleGeo, matShell));
    animGroup.add(handleArch);
    handleGeo.dispose();

    const gripPts = [
      [L.rBowlMid + 0.118 * S, L.bowlFloorY + L.bowlH * 0.66, 0],
      [L.rBowlMid + 0.124 * S, L.bowlFloorY + L.bowlH * 0.50, 0],
      [L.rBowlMid + 0.114 * S, L.bowlFloorY + L.bowlH * 0.34, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.015 * S, 0.018 * S, 0.015 * S], 12, 8, {
      profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1]
    });
    const handleGrip = makeMesh('chopper_handle_grip', gripGeo, matRubber);
    animGroup.add(handleGrip);
    gripGeo.dispose();
  }

  // 5. Internal stainless steel drive pin & rotary S-blade assembly
  const drivePinY0 = L.bowlFloorY + L.floorThick - 0.012 * S;
  const drivePinGeo = makeLatheProfile([
    [0, drivePinY0],
    [0.036 * S, drivePinY0],
    [0.032 * S, drivePinY0 + 0.025 * S],
    [0.016 * S, drivePinY0 + 0.032 * S],
    [0.015 * S, drivePinY0 + 0.12 * S],
    [0.011 * S, drivePinY0 + 0.135 * S],
    [0, drivePinY0 + 0.135 * S]
  ], 16);
  const drivePin = makeMesh('chopper_drive_pin', drivePinGeo, matSteel);
  animGroup.add(drivePin);
  drivePinGeo.dispose();

  const bladeHubY = L.bowlFloorY + L.floorThick + 0.018 * S;
  const bladeRotorPivot = markNamedPart(mountPivotAtLocal('blade_rotor_pivot', animGroup, [0, bladeHubY, 0], {
    role: 'blade_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const spindleH = L.bowlH * 0.78;
  const spindleGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rSpindle * 1.18, -0.008 * S],
    [L.rSpindle * 1.06, spindleH * 0.12],
    [L.rSpindle * 0.92, spindleH * 0.72],
    [L.rSpindle * 0.76, spindleH * 0.88],
    [L.rSpindle * 0.88, spindleH],
    [0, spindleH]
  ], 20);
  const spindleMesh = markNamedPart(makeMesh('chopper_blade_spindle', spindleGeo, matShell));
  bladeRotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  const spindleCapGeo = makeLatheProfile([
    [0, spindleH - 0.008 * S],
    [L.rSpindle * 0.94, spindleH - 0.008 * S],
    [L.rSpindle * 0.98, spindleH + 0.022 * S],
    [L.rSpindle * 0.74, spindleH + 0.042 * S],
    [0, spindleH + 0.042 * S]
  ], 16);
  const spindleCap = makeMesh('chopper_spindle_cap', spindleCapGeo, matTrim);
  bladeRotorPivot.add(spindleCap);
  spindleCapGeo.dispose();

  const bladeReach = L.rBowlInner - 0.024 * S;
  const bladePts = [
    [0.018 * S, -0.016 * S],
    [bladeReach * 0.42, -0.026 * S],
    [bladeReach * 0.82, -0.014 * S],
    [bladeReach, 0.018 * S],
    [bladeReach * 0.88, 0.044 * S],
    [bladeReach * 0.46, 0.032 * S],
    [0.018 * S, 0.016 * S]
  ];
  const sBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.012 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const tierSpan = spindleH * 0.56;
  const tierBase = spindleH * 0.14;
  for (let t = 0; t < bladeTiers; t++) {
    const ty = bladeTiers === 1 ? tierBase + tierSpan * 0.35 : tierBase + (t / (bladeTiers - 1)) * tierSpan;
    const baseYaw = t * (Math.PI / 3);
    for (let w = 0; w < 2; w++) {
      const blade = makeMesh(`chopper_blade_t${t}_${w}`, sBladeGeo, matSteel);
      blade.position.set(0, ty, 0);
      blade.rotation.set(0.08, baseYaw + w * Math.PI, 0);
      bladeRotorPivot.add(blade);
    }
  }
  sBladeGeo.dispose();

  // 6. Upper bowl rim locking collar, side safety latches & rear hinge anchor
  const rimCollarGeo = makeLatheProfile([
    [L.rBowlTop - L.wallThick * 0.6, L.bowlTopY - 0.022 * S],
    [L.rBowlTop + 0.018 * S, L.bowlTopY - 0.022 * S],
    [L.rBowlTop + 0.024 * S, L.bowlTopY + L.rimCollarH * 0.35],
    [L.rBowlTop + 0.016 * S, L.bowlTopY + L.rimCollarH * 0.70],
    [L.rBowlTop - L.wallThick * 0.5, L.bowlTopY + L.rimCollarH * 0.70],
    [L.rBowlTop - L.wallThick * 0.6, L.bowlTopY - 0.022 * S]
  ], latheSeg);
  const rimCollar = markNamedPart(makeMesh('chopper_rim_collar', rimCollarGeo, matTrim));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`chopper_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel);
    latch.position.set(sx * (L.rBowlTop + 0.018 * S), L.bowlTopY + 0.008 * S, 0);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const hingeBaseGeo = makeRoundedBox(0.11 * S, 0.058 * S, 0.048 * S, 0.010 * S, 2, roleProfile.smoothness);
  const hingeBase = makeMesh('chopper_hinge_base', hingeBaseGeo, matTrim);
  hingeBase.position.set(0, L.bowlTopY + 0.008 * S, L.lidHingeZ + 0.014 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`chopper_hinge_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    bolt.position.set(sx * 0.032 * S, L.bowlTopY + 0.008 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 7. Hinged locking lid & pulse motor crown (zeroed lid_pivot + offset group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: lidOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpen * 1.18, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;

  const knuckleGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness);
  const hingeKnuckle = makeMesh('chopper_hinge_knuckle', knuckleGeo, matShell);
  hingeKnuckle.position.set(0, 0.008 * S, 0.022 * S);
  lidOffset.add(hingeKnuckle);
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.124 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('chopper_hinge_pin', pinGeo, matSteel);
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  pinGeo.dispose();

  // Silicone seal lip under lid
  const lidSealGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBowlTop - 0.004 * S, -0.012 * S],
    [L.rBowlTop + 0.008 * S, 0.006 * S],
    [0, 0.006 * S]
  ], latheSeg);
  const lidSeal = makeMesh('chopper_lid_seal', lidSealGeo, matRubber);
  lidSeal.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidSeal);
  lidSealGeo.dispose();

  // Domed translucent/satin locking lid
  const lidDomeGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rBowlTop + 0.022 * S, 0.002 * S],
    [L.rBowlTop + 0.024 * S, 0.032 * S],
    [L.rBowlTop * 0.90, L.lidDomeH * 0.65],
    [L.rCap * 1.12, L.lidDomeH],
    [0, L.lidDomeH]
  ], latheSeg);
  const lidDome = markNamedPart(makeMesh('chopper_lid_dome', lidDomeGeo, matShell));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // Top motor/pulse crown cap
  const capGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.012 * S],
    [L.rCap * 1.06, L.lidDomeH - 0.012 * S],
    [L.rCap * 1.08, L.lidDomeH + L.capH * 0.35],
    [L.rCap * 0.98, L.capTopY - 0.022 * S],
    [L.rCap * 0.88, L.capTopY],
    [0, L.capTopY]
  ], latheSeg);
  const pulseCap = markNamedPart(makeMesh('chopper_pulse_cap', capGeo, matTrim));
  pulseCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(pulseCap);
  capGeo.dispose();

  const capBezelGeo = makeLatheProfile([
    [L.rCap * 0.72, L.capTopY - 0.014 * S],
    [L.rCap * 0.94, L.capTopY - 0.014 * S],
    [L.rCap * 0.92, L.capTopY + 0.012 * S],
    [L.rCap * 0.74, L.capTopY + 0.012 * S],
    [L.rCap * 0.72, L.capTopY - 0.014 * S]
  ], latheSeg);
  const capBezel = makeMesh('chopper_cap_bezel', capBezelGeo, matSteel);
  capBezel.position.set(0, 0, lidCenterZ);
  lidOffset.add(capBezel);
  capBezelGeo.dispose();

  const buttonGeo = makeLatheProfile([
    [0, L.capTopY - 0.006 * S],
    [L.rCap * 0.68, L.capTopY - 0.006 * S],
    [L.rCap * 0.66, L.capTopY + 0.018 * S],
    [L.rCap * 0.60, L.capTopY + 0.024 * S],
    [0, L.capTopY + 0.024 * S]
  ], latheSeg);
  const pulseButton = markNamedPart(makeMesh('chopper_pulse_button', buttonGeo, matShell));
  pulseButton.position.set(0, 0, lidCenterZ);
  lidOffset.add(pulseButton);
  buttonGeo.dispose();

  // Circular pulse icon decal on top button
  const matPulseIcon = makeCanvasDecal('mat_chopper_pulse_icon', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6ECF2';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.24, -Math.PI * 0.28, Math.PI * 1.28);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.30);
    ctx2d.lineTo(cx, cy - w * 0.04);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PULSE', cx, cy + w * 0.36, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

  const rBtnCap = L.rCap * 0.60;
  mountSurfaceDecal('chopper_pulse_icon', pulseButton, matPulseIcon, [rBtnCap * 1.72, rBtnCap * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Core energy/status indicator node on top cap (localized <= 10% emissive ring)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.capTopY + 0.012 * S, lidCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledRingGeo = new THREE.TorusGeometry(L.rCap * 0.72, 0.009 * S, 8, 28);
  ledRingGeo.rotateX(Math.PI * 0.5);
  const ledRing = makeMesh('chopper_led_ring', ledRingGeo, matLed, false);
  corePivot.add(ledRing);
  ledRingGeo.dispose();

  // 8. Sockets & analytical collider
  const totalTopY = L.lidHingeY + L.capTopY + 0.025 * S;
  addSocket('label_anchor', animGroup, [0, totalTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + L.bowlH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.capTopY + 0.026 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chopper_bowl_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}