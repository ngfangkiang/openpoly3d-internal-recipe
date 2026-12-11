// Asset: portable_minidisc_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'portable_minidisc_recorder',
  name: 'Portable MiniDisc Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_control', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'minidisc', 'audio', 'recorder', 'gadget', 'cyber', '90s'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed MiniDisc bay for swapping cartridges or status VFX',
    top_stack: 'Top clamshell deck for stacking headphones, tapes, or small props',
    slot_1: 'Right-flank 3.5mm audio & optical jack anchor for wired remotes or headphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_silver',
      options: ['titanium_silver', 'cobalt_md', 'cyber_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    hasDiscLoaded: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBatteryPod: {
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
      label: 'Titanium Studio Recorder',
      values: { colorway: 'titanium_silver', accentColor: '', chassisWidth: 0.56, hasDiscLoaded: true, hasBatteryPod: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Ultra-Slim Cobalt Player',
      values: { colorway: 'cobalt_md', accentColor: '', chassisWidth: 0.48, hasDiscLoaded: false, hasBatteryPod: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Field Deck Open',
      values: { colorway: 'cyber_graphite', accentColor: '', chassisWidth: 0.68, hasDiscLoaded: true, hasBatteryPod: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Backlit Night Session',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', chassisWidth: 0.56, hasDiscLoaded: true, hasBatteryPod: false, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Cobalt Field Pack',
      values: { colorway: 'cobalt_md', accentColor: '#FF9E2C', chassisWidth: 0.64, hasDiscLoaded: false, hasBatteryPod: true, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'minidisc_cartridge_case',
    'retro_studio_headphones',
    'portable_cassette_walkman',
    'desktop_cd_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_silver', 'cobalt_md', 'cyber_graphite'], 'titanium_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.48, 0.68, 0.56);
  const hasDiscLoaded = options.hasDiscLoaded !== undefined ? Boolean(options.hasDiscLoaded) : true;
  const hasBatteryPod = options.hasBatteryPod !== undefined ? Boolean(options.hasBatteryPod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasDiscLoaded, hasBatteryPod, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    titanium_silver: { body: '#C4CDD6', trim: '#2E343D', metal: '#DCE4EC', accent: '#E5484D', disc: '#2F88E8', led: '#00E5FF', lcdBg: '#27443B', lcdFg: '#96F7D2' },
    cobalt_md:       { body: '#2B5EA8', trim: '#222831', metal: '#CFD8E3', accent: '#FF9E2C', disc: '#FF6B4A', led: '#FF9E2C', lcdBg: '#2A3650', lcdFg: '#9ED8FF' },
    cyber_graphite:  { body: '#3B424D', trim: '#1F2329', metal: '#A8B3C0', accent: '#00D4B4', disc: '#9B5DE5', led: '#00E5FF', lcdBg: '#1D3338', lcdFg: '#6BF5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const bodyW = chassisWidth * S;
  const bodyD = 0.48 * S;
  const footH = 0.016 * S;
  const baseH = 0.088 * S;
  const lidThick = 0.044 * S;
  const bayBorder = 0.042 * S;
  const bayDepth = baseH * 0.68;
  const bayFloorY = footH + baseH - bayDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5 + 0.018 * S;
  const lidCenterZ = bodyD * 0.5 - 0.018 * S;
  const discW = 0.34 * S;
  const discD = 0.32 * S;
  const discH = 0.022 * S;
  const rPod = 0.042 * S;
  const rDial = 0.056 * S;
  const rSpindle = 0.044 * S;
  const rJack = 0.016 * S;
  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, lidThick, bayBorder, bayDepth, bayFloorY,
    lidHingeY, lidHingeZ, lidCenterZ, discW, discD, discH, rPod, rDial, rSpindle, rJack
  });

  const matChassis = makeMat('mat_md_chassis', 'primary_surface', {
    color: pal.body, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_md_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_md_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_md_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.38, metalness: 0.24
  });
  const matDiscShell = makeMat('mat_md_disc_shell', 'glass_clear', {
    color: pal.disc, roughness: 0.14, metalness: 0.14,
    transparent: true, opacity: 0.80, side: THREE.FrontSide, depthWrite: false, renderOrder: 2
  });
  const matGlass = makeMat('mat_md_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
  });
  const matLed = makeMat('mat_md_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_md_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MD-R900  LP2  STEREO', 24, 44, w - 130);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(w - 94, 20, 70, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('REC', w - 78, 41, 56);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 48px monospace';
    ctx2d.fillText('03  04:18', 24, 106, w - 48);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('L', 24, 144, 20);
    ctx2d.fillText('R', 24, 170, 20);
    for (let i = 0; i < 16; i++) {
      ctx2d.fillStyle = i > 12 ? '#FF5A5F' : pal.lcdFg;
      if (i < 13) ctx2d.fillRect(48 + i * 20, 128, 14, 16);
      if (i < 11) ctx2d.fillRect(48 + i * 20, 154, 14, 16);
    }
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 102, 134, 68, 30);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.fillRect(w - 34, 142, 8, 14);
    for (let b = 0; b < 3; b++) ctx2d.fillRect(w - 95 + b * 19, 140, 14, 18);
  }, {
    width: 512, height: 192, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matDiscLabel = makeCanvasDecal('mat_md_disc_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F1E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MINIDISC 80', 18, 40, w - 36);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DIGITAL AUDIO', 18, 102, w - 36);
    ctx2d.fillText('RECORDABLE MD', 18, 138, w - 36);
    ctx2d.strokeStyle = '#3B424D';
    ctx2d.lineWidth = 3;
    for (let ly = 168; ly <= 228; ly += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(18, ly);
      ctx2d.lineTo(w - 18, ly);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_md_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PORTABLE MD RECORDER', 20, 42, w - 40);
    ctx2d.fillStyle = '#A8B3C0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('OPTICAL IN  |  DC 3V  |  ATRAC-R', 20, 78, w - 40);
  }, { width: 384, height: 112, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_md_chassis) matByName.mat_md_chassis.color.set(p.body);
    if (matByName.mat_md_trim) matByName.mat_md_trim.color.set(p.trim);
    if (matByName.mat_md_metal) matByName.mat_md_metal.color.set(p.metal);
    if (matByName.mat_md_accent) matByName.mat_md_accent.color.set(p.accent);
    if (matByName.mat_md_disc_shell) matByName.mat_md_disc_shell.color.set(p.disc);
    if (matByName.mat_md_led) {
      matByName.mat_md_led.color.set(lHex);
      setDayEmissive(matByName.mat_md_led, lHex, 0.24);
      setNightEmissive(matByName.mat_md_led, lHex, 1.45);
    }
    if (matByName.mat_md_lcd_decal) {
      setDayEmissive(matByName.mat_md_lcd_decal, lHex, 0.16);
      setNightEmissive(matByName.mat_md_lcd_decal, lHex, 1.05);
    }
  });

  // 1. Lower Chassis & Feet
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.bayBorder, L.bayDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('md_lower_chassis', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.024 * S, L.bodyD + 0.016 * S, 0.009 * S, 2, 2.35));
  const bumperMesh = makeMesh('md_bumper_band', bumperGeo, matTrim);
  bumperMesh.position.set(0, L.footH + L.baseH * 0.30, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.009 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`md_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Interior Optical Mechanism
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle, 0], [L.rSpindle, 0.008 * S], [L.rSpindle * 0.62, 0.011 * S],
    [L.rSpindle * 0.56, 0.018 * S], [L.rSpindle * 0.28, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const spindle = markNamedPart(makeMesh('md_spindle_hub', spindleGeo, matMetal));
  spindle.position.set(0, L.bayFloorY - 0.004 * S, 0);
  animGroup.add(spindle);
  spindleGeo.dispose();

  const railZ0 = -L.bodyD * 0.5 + L.bayBorder + 0.02 * S;
  const railZ1 = L.bodyD * 0.5 - L.bayBorder - 0.02 * S;
  for (const [rIdx, rx] of [[1, 0.085 * S], [2, 0.145 * S]]) {
    makeStrutBetween(`md_optical_rail_${rIdx}`, [rx, L.bayFloorY + 0.007 * S, railZ0], [rx, L.bayFloorY + 0.007 * S, railZ1], 0.0045 * S, matMetal, { embed: 0.008 * S, parent: animGroup });
  }
  const sledGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.5);
  const sled = makeMesh('md_laser_sled', sledGeo, matTrim);
  sled.position.set(0.115 * S, L.bayFloorY + 0.006 * S, 0.055 * S);
  animGroup.add(sled);
  sledGeo.dispose();

  const lensMesh = makeMesh('md_optical_lens', new THREE.SphereGeometry(0.010 * S, 10, 8), matLed, false);
  lensMesh.scale.set(1, 0.55, 1);
  lensMesh.position.set(0.115 * S, L.bayFloorY + 0.014 * S, 0.055 * S);
  animGroup.add(lensMesh);

  // 3. Optional Loaded MiniDisc Cartridge
  if (hasDiscLoaded) {
    const discY = L.bayFloorY + L.discH * 0.5 + 0.012 * S;
    const discShellGeo = makeRoundedBox(L.discW, L.discH, L.discD, 0.006 * S, 2, 2.4);
    const discShell = markNamedPart(makeMesh('md_cartridge_shell', discShellGeo, matDiscShell));
    discShell.position.set(0, discY, 0);
    animGroup.add(discShell);
    discShellGeo.dispose();

    const innerPlatterGeo = new THREE.CylinderGeometry(L.discD * 0.40, L.discD * 0.40, 0.006 * S, 24);
    const innerPlatter = makeMesh('md_inner_platter', innerPlatterGeo, matMetal);
    innerPlatter.position.set(0, discY, 0);
    animGroup.add(innerPlatter);
    innerPlatterGeo.dispose();

    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.discH + 0.004 * S, L.discD * 0.58, 0.003 * S, 1, 2.6));
    const shutter = makeMesh('md_cartridge_shutter', shutterGeo, matMetal);
    shutter.position.set(L.discW * 0.5 - 0.032 * S, discY, 0);
    animGroup.add(shutter);
    shutterGeo.dispose();

    mountSurfaceDecal('md_cartridge_label', discShell, matDiscLabel, [L.discW * 0.56, L.discD * 0.68], {
      face: '+y',
      offsetUV: [-0.048 * S, 0],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 4. Front Controls (+Z) & Right Flank I/O (+X)
  const frontStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const frontStrip = makeMesh('md_front_control_strip', frontStripGeo, matTrim);
  frontStrip.position.set(0, L.footH + L.baseH * 0.66, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontStrip);
  frontStripGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const ejectSlider = markNamedPart(makeMesh('md_eject_slider', sliderGeo, matMetal));
  ejectSlider.position.set(-L.bodyW * 0.22, L.footH + L.baseH * 0.66, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(ejectSlider);

  const volRocker = makeMesh('md_volume_rocker', sliderGeo, matMetal);
  volRocker.scale.set(1.35, 0.85, 0.9);
  volRocker.position.set(L.bodyW * 0.14, L.footH + L.baseH * 0.66, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(volRocker);
  sliderGeo.dispose();

  const statusLed = makeMesh('md_status_led', new THREE.SphereGeometry(0.010 * S, 10, 8), matLed, false);
  statusLed.position.set(0, L.footH + L.baseH * 0.66, L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(statusLed);

  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.018 * S], [L.rJack * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const jackSpecs = [
    ['md_jack_phones', 0.095 * S, matMetal],
    ['md_jack_mic', 0.025 * S, matAccent],
    ['md_jack_optical', -0.045 * S, matTrim],
    ['md_jack_dcin', -0.115 * S, matMetal]
  ];
  for (const [jName, jz, jMat] of jackSpecs) {
    const jMesh = makeMesh(jName, jackGeo, jMat);
    jMesh.rotation.z = -Math.PI * 0.5;
    jMesh.position.set(L.bodyW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.58, jz);
    animGroup.add(jMesh);
  }
  jackGeo.dispose();

  const strapLoop = makeMesh('md_strap_eyelet', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14), matMetal);
  strapLoop.rotation.x = Math.PI * 0.5;
  strapLoop.position.set(L.bodyW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.50, -L.bodyD * 0.5 + 0.055 * S);
  animGroup.add(strapLoop);

  // Rear Hinge Knuckles & Spec Plate (-Z)
  const knuckleGeo = makeLatheProfile([
    [0, -0.032 * S], [0.018 * S, -0.032 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  for (const [kIdx, kx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const kn = makeMesh(`md_hinge_knuckle_${kIdx}`, knuckleGeo, matMetal);
    kn.rotation.z = -Math.PI * 0.5;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  mountSurfaceDecal('md_rear_spec_plate', baseMesh, matRearPlate, [L.bodyW * 0.54, L.baseH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Side AA Battery Pod (-X Flank)
  if (hasBatteryPod) {
    const podY = L.footH + L.baseH * 0.56;
    const podX = -L.bodyW * 0.5 - L.rPod - 0.014 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.14 * S, 0.006 * S, 1, 2.5));
    const bridge = makeMesh('md_battery_bridge', bridgeGeo, matTrim);
    bridge.position.set(-L.bodyW * 0.5 - 0.010 * S, podY, -0.01 * S);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const podGeo = makeLatheProfile([
      [0, -0.155 * S], [L.rPod * 0.86, -0.155 * S], [L.rPod, -0.140 * S],
      [L.rPod, 0.125 * S], [L.rPod * 0.92, 0.135 * S], [L.rPod * 0.96, 0.160 * S],
      [L.rPod * 0.80, 0.168 * S], [0, 0.168 * S]
    ], 18);
    const pod = markNamedPart(makeMesh('md_battery_pod', podGeo, matChassis));
    pod.rotation.x = Math.PI * 0.5;
    pod.position.set(podX, podY, -0.01 * S);
    animGroup.add(pod);
    podGeo.dispose();

    const capRingGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rPod * 1.06, -0.018 * S], [L.rPod * 1.06, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const capRing = makeMesh('md_battery_cap', capRingGeo, matMetal);
    capRing.rotation.x = Math.PI * 0.5;
    capRing.position.set(podX, podY, 0.145 * S);
    animGroup.add(capRing);
    capRingGeo.dispose();

    const thumbScrewGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const thumbScrew = makeMesh('md_battery_thumbscrew', thumbScrewGeo, matMetal);
    thumbScrew.rotation.z = Math.PI * 0.5;
    thumbScrew.position.set(podX - L.rPod + 0.004 * S, podY, -0.01 * S);
    animGroup.add(thumbScrew);
    thumbScrewGeo.dispose();
  }

  // 6. Articulated Clamshell Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lidThick, L.bodyD, 0.012 * S, 2, 2.35, 0.96));
  const lidShell = markNamedPart(makeMesh('md_lid_shell', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidThick * 0.5, L.lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Inner lid retainer rails (visible when open)
  const retainerGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.discD * 0.86, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`md_lid_retainer_${sx > 0 ? 'l' : 'r'}`, retainerGeo, matMetal);
    rail.position.set(sx * (L.discW * 0.5 + 0.014 * S), 0.002 * S, L.lidCenterZ);
    lidOffset.add(rail);
  }
  retainerGeo.dispose();

  // Front Clamshell Latch Clasp
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const clasp = makeMesh('md_lid_clasp', claspGeo, matMetal);
  clasp.position.set(0, L.lidThick * 0.35, L.lidCenterZ + L.bodyD * 0.5 + 0.002 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Recessed Backlit LCD Bay + Glass Window
  const lcdW = L.bodyW * 0.58;
  const lcdD = 0.132 * S;
  const lcdX = -L.bodyW * 0.14;
  const lcdZ = L.lidCenterZ + 0.095 * S;
  const lcdFrameGeo = makeRecessedPanel(lcdW, 0.018 * S, lcdD, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const lcdFrame = markNamedPart(makeMesh('md_lcd_bezel', lcdFrameGeo, matTrim));
  lcdFrame.position.set(lcdX, L.lidThick + 0.002 * S, lcdZ);
  lidOffset.add(lcdFrame);
  lcdFrameGeo.dispose();

  mountSurfaceDecal('md_lcd_screen', lcdFrame, matLcdDecal, [lcdW - 0.032 * S, lcdD - 0.030 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const lcdGlassGeo = makeRoundedBox(lcdW - 0.026 * S, 0.005 * S, lcdD - 0.024 * S, 0.002 * S, 1, 2.5);
  const lcdGlass = makeMesh('md_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(lcdX, L.lidThick + 0.009 * S, lcdZ);
  lidOffset.add(lcdGlass);
  lcdGlassGeo.dispose();

  // Acrylic Disc-View Inspection Window (rear-left of lid top)
  const winW = L.bodyW * 0.44;
  const winD = 0.092 * S;
  const winX = -L.bodyW * 0.16;
  const winZ = L.lidCenterZ - 0.088 * S;
  const winFrameGeo = makeRecessedPanel(winW, 0.014 * S, winD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const winFrame = makeMesh('md_disc_window_frame', winFrameGeo, matMetal);
  winFrame.position.set(winX, L.lidThick + 0.001 * S, winZ);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.024 * S, 0.005 * S, winD - 0.022 * S, 0.002 * S, 1, 2.5);
  const winGlass = makeMesh('md_disc_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(winX, L.lidThick + 0.006 * S, winZ);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  // Rotary Jog Dial (Autonomous Joint: jog_dial_pivot)
  const dialX = L.bodyW * 0.28;
  const dialZ = L.lidCenterZ + 0.055 * S;
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', lidOffset, [dialX, L.lidThick + 0.001 * S, dialZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const dialRingGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rDial, -0.006 * S], [L.rDial, 0.014 * S],
    [L.rDial * 0.84, 0.019 * S], [L.rDial * 0.56, 0.015 * S], [0, 0.015 * S]
  ], 22);
  const dialRing = markNamedPart(makeMesh('md_jog_dial_ring', dialRingGeo, matMetal));
  jogPivot.add(dialRing);
  dialRingGeo.dispose();

  const dialCapGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rDial * 0.46, 0.012 * S], [L.rDial * 0.42, 0.023 * S], [0, 0.023 * S]
  ], 16);
  const dialCap = makeMesh('md_jog_play_cap', dialCapGeo, matTrim);
  jogPivot.add(dialCap);
  dialCapGeo.dispose();

  // Tactile Transport Buttons (REC, STOP, T-MARK, MENU)
  const recBtnGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.016 * S], [0.032 * S, -0.016 * S], [0.032 * S, 0.016 * S], [-0.032 * S, 0.016 * S]],
    0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const recBtn = markNamedPart(makeMesh('md_btn_record', recBtnGeo, matAccent));
  recBtn.position.set(dialX, L.lidThick + 0.005 * S, L.lidCenterZ - 0.078 * S);
  lidOffset.add(recBtn);
  recBtnGeo.dispose();

  const microBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const btnPositions = [
    ['md_btn_stop', dialX, L.lidCenterZ - 0.132 * S, matTrim],
    ['md_btn_tmark', dialX - 0.068 * S, L.lidCenterZ - 0.132 * S, matMetal],
    ['md_btn_menu', dialX - 0.068 * S, L.lidCenterZ - 0.078 * S, matMetal]
  ];
  for (const [bName, bx, bz, bMat] of btnPositions) {
    const bm = makeMesh(bName, microBtnGeo, bMat);
    bm.position.set(bx, L.lidThick + 0.003 * S, bz);
    lidOffset.add(bm);
  }
  microBtnGeo.dispose();

  // Corner Precision Screws & Brushed Accent Trim Bar on Lid
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  const trimBar = makeMesh('md_lid_accent_bar', trimBarGeo, matMetal);
  trimBar.position.set(0, L.lidThick + 0.002 * S, L.lidCenterZ - L.bodyD * 0.40);
  lidOffset.add(trimBar);
  trimBarGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sc = makeMesh(`md_lid_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      sc.position.set(sx * (L.bodyW * 0.5 - 0.032 * S), L.lidThick + 0.001 * S, L.lidCenterZ + sz * (L.bodyD * 0.5 - 0.032 * S));
      lidOffset.add(sc);
    }
  }
  screwGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.58, 0.095 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_md_chassis',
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