// Asset: portable_minidisc_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable MiniDisc Player with hinged clamshell lid, removable MD cartridge, backlit LCD & inline stick remote.

export const meta = {
  id: 'portable_minidisc_player',
  name: 'Portable MiniDisc Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'media_player', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'minidisc', 'audio', 'walkman', 'portable', 'gadget', 'y2k', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed optical bay center for MiniDisc cartridges or glowing audio cores',
    top_stack: 'Top center of clamshell lid for stacking spare discs or desk props',
    slot_1: 'Right-side 3.5mm audio/remote port anchor for headphones or auxiliary cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_md',
      options: ['silver_md', 'cobalt_walkman', 'obsidian_pro', 'cyber_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.74,
      max: 1.04,
      step: 0.05
    },
    hasMiniDisc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInlineRemote: {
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
      label: 'Silver Studio MD',
      values: { colorway: 'silver_md', accentColor: '', bodyWidth: 0.88, hasMiniDisc: true, hasInlineRemote: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Pocket Bare Unit',
      values: { colorway: 'cobalt_walkman', accentColor: '', bodyWidth: 0.74, hasMiniDisc: false, hasInlineRemote: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Open Studio Deck',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyWidth: 1.04, hasMiniDisc: true, hasInlineRemote: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Backlit Night Mix',
      values: { colorway: 'cobalt_walkman', accentColor: '#00E5FF', bodyWidth: 0.90, hasMiniDisc: true, hasInlineRemote: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Amber Remote Edition',
      values: { colorway: 'cyber_amber', accentColor: '#FF9E2C', bodyWidth: 0.82, hasMiniDisc: false, hasInlineRemote: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_minidisc_case_stack',
    'retro_studio_headphones',
    'portable_cassette_deck',
    'desktop_crt_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_md', 'cobalt_walkman', 'obsidian_pro', 'cyber_amber'], 'silver_md');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.74, 1.04, 0.88);
  const hasMiniDisc = options.hasMiniDisc !== undefined ? Boolean(options.hasMiniDisc) : true;
  const hasInlineRemote = options.hasInlineRemote !== undefined ? Boolean(options.hasInlineRemote) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasMiniDisc, hasInlineRemote, openAmount, nightMode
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
    silver_md:      { body: '#C4CDD6', trim: '#3D444E', rubber: '#262B33', chrome: '#DCE4EC', brass: '#D4A24C', disc: '#2F6FD6', led: '#00E5FF', lcdBg: '#192B28', lcdFg: '#7CF7D4' },
    cobalt_walkman: { body: '#2B5EA8', trim: '#2A3342', rubber: '#1F242D', chrome: '#CFD8E3', brass: '#E0AE52', disc: '#E86A33', led: '#38E8FF', lcdBg: '#152538', lcdFg: '#8BE9FD' },
    obsidian_pro:   { body: '#373D47', trim: '#22262E', rubber: '#1A1D22', chrome: '#B8C4D0', brass: '#D4A24C', disc: '#3B8C5A', led: '#FF9E2C', lcdBg: '#241E14', lcdFg: '#FFC266' },
    cyber_amber:    { body: '#D9822B', trim: '#38302A', rubber: '#24201E', chrome: '#CFD6DE', brass: '#E8B84B', disc: '#2F6FD6', led: '#FF3B6B', lcdBg: '#2B1D14', lcdFg: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_md;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const bodyW = bodyWidth * S;
  const bodyD = bodyWidth * 0.92 * S;
  const footH = 0.024 * S;
  const baseH = 0.135 * S;
  const lidH = 0.068 * S;
  const bayWall = 0.056 * S;
  const bayDepth = baseH * 0.68;
  const bayFloorY = footH + baseH - bayDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5 + 0.022 * S;
  const lidD = bodyD - 0.022 * S;
  const rBattery = 0.054 * S;
  const batteryX = bodyW * 0.5 + rBattery * 0.56;
  const batteryLen = bodyD * 0.66;
  const rSpindle = 0.072 * S;
  const rJog = 0.062 * S;
  const rJack = 0.020 * S;
  const rDisc = Math.min(bodyW, bodyD) * 0.24;
  const rCable = 0.012 * S;
  const remoteW = 0.088 * S;
  const remoteH = 0.054 * S;
  const remoteD = 0.44 * S;
  const remoteX = bodyW * 0.5 + rBattery * 1.16 + remoteW * 0.5 + 0.055 * S;
  const remoteZ = 0.08 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, lidH, bayWall, bayDepth, bayFloorY,
    lidHingeY, lidHingeZ, lidD, rBattery, batteryX, batteryLen,
    rSpindle, rJog, rJack, rDisc, rCable,
    remoteW, remoteH, remoteD, remoteX, remoteZ,
    hasMiniDisc: hasMiniDisc ? 1 : 0,
    hasInlineRemote: hasInlineRemote ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const matBody = makeMat('mat_md_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_md_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.08, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_md_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_md_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_md_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDiscShell = makeMat('mat_md_disc_shell', 'cloth_accent', {
    color: pal.disc, roughness: 0.34, metalness: 0.06
  });
  const matDiscMedia = makeMat('mat_md_disc_media', 'metal_hardware', {
    color: '#D8E6F2', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_md_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_md_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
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
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MDLP  STEREO  G-PROT', 24, 46, w - 48);
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('04  03:42', 24, 128, w - 48);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SYNTHWAVE MIXTAPE', 24, 174, w - 48);
    for (let i = 0; i < 12; i++) {
      const barH = 14 + ((i * 19 + 11) % 38);
      ctx2d.fillRect(24 + i * 28, 232 - barH, 20, barH);
    }
    ctx2d.strokeRect(w - 92, 194, 62, 34);
    ctx2d.fillRect(w - 30, 203, 8, 16);
    ctx2d.fillRect(w - 86, 200, 14, 22);
    ctx2d.fillRect(w - 68, 200, 14, 22);
    ctx2d.fillRect(w - 50, 200, 14, 22);
  }, {
    width: 512, height: 256, roughness: 0.26, metalness: 0.05, transparent: false,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRemoteLcdDecal = makeCanvasDecal('mat_md_remote_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('TRK04 03:42', 16, 48, w - 32);
  }, {
    width: 256, height: 64, roughness: 0.28, metalness: 0.05, transparent: false,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_md_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DIGITAL AUDIO MINIDISC', 20, 42, w - 40);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('MODEL MD-R90  DC 3.0V  OPTICAL IN', 20, 74, w - 40);
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 6 : 3;
      ctx2d.fillRect(20 + i * 11, 90, bw, 24);
    }
  }, { width: 320, height: 128, roughness: 0.42, metalness: 0.12 });

  const matDiscLabelDecal = makeCanvasDecal('mat_md_disc_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.disc;
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('MD-80  STEREO', 18, 40, w - 36);
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MIXTAPE VOL.01', 18, 108, w - 36);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(18, 138 + i * 32);
      ctx2d.lineTo(w - 18, 138 + i * 32);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.56, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_md;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_md_body) matByName.mat_md_body.color.set(p.body);
    if (matByName.mat_md_trim) matByName.mat_md_trim.color.set(p.trim);
    if (matByName.mat_md_rubber) matByName.mat_md_rubber.color.set(p.rubber);
    if (matByName.mat_md_chrome) matByName.mat_md_chrome.color.set(p.chrome);
    if (matByName.mat_md_brass) matByName.mat_md_brass.color.set(p.brass);
    if (matByName.mat_md_disc_shell) matByName.mat_md_disc_shell.color.set(p.disc);
    if (matByName.mat_md_led) {
      matByName.mat_md_led.color.set(lHex);
      setDayEmissive(matByName.mat_md_led, lHex, 0.22);
      setNightEmissive(matByName.mat_md_led, lHex, 1.45);
    }
    if (matByName.mat_md_lcd_decal) {
      setDayEmissive(matByName.mat_md_lcd_decal, p.lcdFg, 0.14);
      setNightEmissive(matByName.mat_md_lcd_decal, lHex, 1.15);
    }
    if (matByName.mat_md_remote_lcd) {
      setDayEmissive(matByName.mat_md_remote_lcd, p.lcdFg, 0.12);
      setNightEmissive(matByName.mat_md_remote_lcd, lHex, 1.05);
    }
  });

  // ---- 1. Lower Chassis Base (True Hollow Disc Bay) ----
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.bayWall, L.bayDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('md_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.036 * S, L.bodyD + 0.014 * S, 0.010 * S, 2, smoothVal));
  const skirtMesh = makeMesh('md_base_bumper_band', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`md_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.085 * S), L.footH * 0.5 + 0.004 * S, sz * (L.bodyD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- 2. Interior Spindle Motor, Laser Sled & Bay Guides ----
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle, 0],
    [L.rSpindle, 0.016 * S],
    [L.rSpindle * 0.58, 0.022 * S],
    [L.rSpindle * 0.54, 0.034 * S],
    [L.rSpindle * 0.24, 0.040 * S],
    [0, 0.040 * S]
  ], 18);
  const spindleMesh = markNamedPart(makeMesh('md_spindle_hub', spindleGeo, matChrome));
  spindleMesh.position.set(0, L.bayFloorY - 0.004 * S, -0.015 * S);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const bayInnerHalfW = L.bodyW * 0.5 - L.bayWall;
  const bayInnerHalfD = L.bodyD * 0.5 - L.bayWall;
  const railZ0 = -bayInnerHalfD * 0.35;
  const railZ1 = bayInnerHalfD * 0.72;
  for (const [idx, rx] of [[1, 0.11 * S], [2, 0.175 * S]]) {
    makeStrutBetween(
      `md_laser_rail_${idx}`,
      [rx, L.bayFloorY + 0.012 * S, railZ0],
      [rx, L.bayFloorY + 0.012 * S, railZ1],
      0.008 * S, matChrome, { embed: 0.010 * S, parent: animGroup }
    );
  }
  const sledGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.6);
  const sledMesh = markNamedPart(makeMesh('md_laser_pickup', sledGeo, matTrim));
  sledMesh.position.set(0.142 * S, L.bayFloorY + 0.014 * S, 0.08 * S);
  animGroup.add(sledMesh);
  sledGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const lensMesh = makeMesh('md_laser_lens', lensGeo, matLed, false);
  lensMesh.position.set(0.142 * S, L.bayFloorY + 0.028 * S, 0.08 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const guideGeo = makeRoundedBox(0.016 * S, L.bayDepth * 0.78, bayInnerHalfD * 1.35, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`md_bay_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matChrome);
    guide.position.set(sx * (bayInnerHalfW - 0.006 * S), L.bayFloorY + L.bayDepth * 0.42, 0);
    animGroup.add(guide);
  }
  guideGeo.dispose();

  // ---- 3. Optional MiniDisc Cartridge Seated Inside Bay ----
  if (hasMiniDisc) {
    const discW = (bayInnerHalfW * 2) - 0.036 * S;
    const discD = (bayInnerHalfD * 2) - 0.036 * S;
    const discH = 0.032 * S;
    const discY = L.bayFloorY + 0.022 * S + discH * 0.5;

    const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(discW, discH, discD, 0.008 * S, 2, 2.4));
    const cartMesh = markNamedPart(makeMesh('md_disc_cartridge', cartGeo, matDiscShell));
    cartMesh.position.set(0, discY, 0);
    animGroup.add(cartMesh);
    cartGeo.dispose();

    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(discW * 0.28, discH + 0.008 * S, discD * 0.58, 0.004 * S, 1, 2.6));
    const shutterMesh = makeMesh('md_disc_shutter', shutterGeo, matChrome);
    shutterMesh.position.set(discW * 0.37, discY, -discD * 0.04);
    animGroup.add(shutterMesh);
    shutterGeo.dispose();

    const platterGeo = makeLatheProfile([
      [0, 0],
      [L.rDisc, 0],
      [L.rDisc, 0.008 * S],
      [L.rDisc * 0.32, 0.008 * S],
      [0, 0.008 * S]
    ], 20);
    const platterMesh = makeMesh('md_disc_platter', platterGeo, matDiscMedia);
    platterMesh.position.set(0, discY + discH * 0.5 - 0.002 * S, 0);
    animGroup.add(platterMesh);
    platterGeo.dispose();

    mountSurfaceDecal('md_disc_label', cartMesh, matDiscLabelDecal, [discW * 0.54, discD * 0.62], {
      face: '+y',
      offsetUV: [-discW * 0.14, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- 4. Side Hardware: Asymmetric Battery Tube, Audio Jacks, Volume & Front Controls ----
  const batteryGeo = makeLatheProfile([
    [0, -L.batteryLen * 0.5],
    [L.rBattery * 0.92, -L.batteryLen * 0.5],
    [L.rBattery, -L.batteryLen * 0.44],
    [L.rBattery, L.batteryLen * 0.44],
    [L.rBattery * 0.92, L.batteryLen * 0.5],
    [0, L.batteryLen * 0.5]
  ], 18);
  const batteryBulge = markNamedPart(makeMesh('md_battery_tube', batteryGeo, matBody));
  batteryBulge.rotation.x = Math.PI / 2;
  batteryBulge.position.set(L.batteryX, L.footH + L.baseH * 0.56, -L.bodyD * 0.04);
  animGroup.add(batteryBulge);
  batteryGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rBattery * 0.96, 0],
    [L.rBattery * 0.96, 0.026 * S],
    [L.rBattery * 0.80, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const capMesh = makeMesh('md_battery_cap', capGeo, matChrome);
  capMesh.rotation.x = -Math.PI / 2;
  capMesh.position.set(L.batteryX, L.footH + L.baseH * 0.56, -L.bodyD * 0.04 - L.batteryLen * 0.48);
  animGroup.add(capMesh);
  capGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.022 * S],
    [L.rJack * 0.60, 0.022 * S],
    [L.rJack * 0.60, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const jackPhones = markNamedPart(makeMesh('md_jack_phones', jackGeo, matBrass));
  jackPhones.rotation.z = -Math.PI / 2;
  jackPhones.position.set(L.bodyW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.54, L.bodyD * 0.36);
  animGroup.add(jackPhones);

  const jackOptical = makeMesh('md_jack_optical', jackGeo, matChrome);
  jackOptical.rotation.z = -Math.PI / 2;
  jackOptical.position.set(L.bodyW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.54, L.bodyD * 0.25);
  animGroup.add(jackOptical);
  jackGeo.dispose();

  // Left-side (-X) volume rocker, record button, DC jack & lanyard loop
  const volGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.14 * S, 0.006 * S, 1, 2.5));
  const volMesh = markNamedPart(makeMesh('md_volume_rocker', volGeo, matChrome));
  volMesh.position.set(-L.bodyW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.58, 0.14 * S);
  animGroup.add(volMesh);
  volGeo.dispose();

  const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const recMesh = makeMesh('md_record_button', recGeo, matBrass);
  recMesh.position.set(-L.bodyW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.58, -0.02 * S);
  animGroup.add(recMesh);
  recGeo.dispose();

  const lanyardGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14);
  const lanyardMesh = makeMesh('md_lanyard_loop', lanyardGeo, matChrome);
  lanyardMesh.rotation.x = Math.PI / 2;
  lanyardMesh.position.set(-L.bodyW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.45, -L.bodyD * 0.34);
  animGroup.add(lanyardMesh);
  lanyardGeo.dispose();

  // Front (+Z) control bezel: Jog dial, eject latch, hold switch & power LED
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const frontBezel = makeMesh('md_front_control_bezel', frontBezelGeo, matTrim);
  frontBezel.position.set(0, L.footH + L.baseH * 0.56, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const jogGeo = makeLatheProfile([
    [0, 0],
    [L.rJog, 0],
    [L.rJog, 0.020 * S],
    [L.rJog * 0.84, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const jogMesh = markNamedPart(makeMesh('md_front_jog_dial', jogGeo, matChrome));
  jogMesh.rotation.x = Math.PI / 2;
  jogMesh.position.set(0, L.footH + L.baseH * 0.56, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(jogMesh);
  jogGeo.dispose();

  const ejectGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.020 * S], [0.048 * S, 0.020 * S], [0.036 * S, -0.020 * S], [-0.036 * S, -0.020 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const ejectMesh = markNamedPart(makeMesh('md_eject_latch', ejectGeo, matBrass));
  ejectMesh.position.set(-L.bodyW * 0.24, L.footH + L.baseH * 0.58, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(ejectMesh);
  ejectGeo.dispose();

  const holdGeo = makeRoundedBox(0.064 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, 2.5);
  const holdMesh = makeMesh('md_hold_switch', holdGeo, matChrome);
  holdMesh.position.set(L.bodyW * 0.22, L.footH + L.baseH * 0.56, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(holdMesh);
  holdGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const powerLed = markNamedPart(makeMesh('md_power_led', ledGeo, matLed, false));
  powerLed.position.set(L.bodyW * 0.31, L.footH + L.baseH * 0.58, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // Rear (-Z) detail: Twin hinge knuckles, grip ribs & spec label decal
  const knuckleGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.022 * S, -0.048 * S],
    [0.022 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  for (const [kIdx, kx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const knuckle = makeMesh(`md_hinge_knuckle_${kIdx}`, knuckleGeo, matChrome);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.bodyW * 0.22, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`md_rear_grip_rib_${i + 1}`, rearRibGeo, matTrim);
    rib.position.set(-L.bodyW * 0.28, L.footH + 0.045 * S + i * 0.026 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  mountSurfaceDecal('md_rear_spec_plate', baseMesh, matRearSpecDecal, [L.bodyW * 0.38, L.baseH * 0.62], {
    face: '-z',
    offsetUV: [L.bodyW * 0.14, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 5. Hinged Clamshell Lid (Zeroed Rest Pose + LCD + Viewing Window + Controls) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lidH, L.lidD, 0.016 * S, 2, smoothVal, 0.96));
  const lidMesh = markNamedPart(makeMesh('md_clamshell_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hinge arms connecting lid rear cleanly to hinge axis
  const hingeArmGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.052 * S, 0.006 * S, 1, 2.5);
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const arm = makeMesh(`md_lid_hinge_arm_${hIdx}`, hingeArmGeo, matTrim);
    arm.position.set(hx, 0.012 * S, 0.014 * S);
    lidOffset.add(arm);
  }
  hingeArmGeo.dispose();

  // Top-lid decorative anodized trim bar + MD emblem badge
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.018 * S, L.lidD * 0.14, 0.006 * S, 1, 2.5));
  const topTrim = makeMesh('md_lid_accent_bar', topTrimGeo, matTrim);
  topTrim.position.set(0, L.lidH + 0.004 * S, L.lidD * 0.14);
  lidOffset.add(topTrim);
  topTrimGeo.dispose();

  // Recessed LCD Display Housing on Front Half of Lid
  const lcdW = L.bodyW * 0.56;
  const lcdD = L.lidD * 0.24;
  const lcdZ = L.lidD * 0.74;
  const lcdBezelGeo = makeRecessedPanel(lcdW + 0.044 * S, 0.022 * S, lcdD + 0.040 * S, 0.020 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
  const lcdBezel = markNamedPart(makeMesh('md_lid_lcd_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(-L.bodyW * 0.11, L.lidH + 0.004 * S, lcdZ);
  lidOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdBackGeo = makeRoundedBox(lcdW - 0.008 * S, 0.010 * S, lcdD - 0.008 * S, 0.002 * S, 1, 2.4);
  const lcdBack = makeMesh('md_lid_lcd_backing', lcdBackGeo, matRubber);
  lcdBack.position.set(-L.bodyW * 0.11, L.lidH + 0.006 * S, lcdZ);
  lidOffset.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('md_lid_lcd_screen', lcdBack, matLcdDecal, [lcdW - 0.016 * S, lcdD - 0.016 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lcdGlassGeo = makeRoundedBox(lcdW + 0.004 * S, 0.006 * S, lcdD + 0.004 * S, 0.002 * S, 1, 2.4);
  const lcdGlass = makeMesh('md_lid_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(-L.bodyW * 0.11, L.lidH + 0.016 * S, lcdZ);
  lidOffset.add(lcdGlass);
  lcdGlassGeo.dispose();

  // Clear Acrylic Disc Viewing Window on Center-Rear of Lid
  const winW = L.bodyW * 0.44;
  const winD = L.lidD * 0.24;
  const winZ = L.lidD * 0.40;
  const winFrameGeo = makeRecessedPanel(winW + 0.036 * S, 0.020 * S, winD + 0.036 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const winFrame = markNamedPart(makeMesh('md_lid_window_frame', winFrameGeo, matChrome));
  winFrame.position.set(-L.bodyW * 0.11, L.lidH + 0.004 * S, winZ);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW, 0.008 * S, winD, 0.003 * S, 1, 2.4);
  const winGlass = makeMesh('md_lid_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(-L.bodyW * 0.11, L.lidH + 0.011 * S, winZ);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  // Top-Lid Right-Side Tactile Transport Cluster (Play, Stop, Skip)
  const btnPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.20, 0.018 * S, L.lidD * 0.56, 0.008 * S, 1, 2.5));
  const btnPlate = makeMesh('md_lid_button_plate', btnPlateGeo, matTrim);
  btnPlate.position.set(L.bodyW * 0.30, L.lidH + 0.004 * S, L.lidD * 0.56);
  lidOffset.add(btnPlate);
  btnPlateGeo.dispose();

  const lidBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.006 * S, 1, 2.5));
  for (const [bIdx, bz, bMat] of [
    [1, L.lidD * 0.40, matChrome],
    [2, L.lidD * 0.56, matBrass],
    [3, L.lidD * 0.72, matChrome]
  ]) {
    const btn = makeMesh(`md_lid_transport_btn_${bIdx}`, lidBtnGeo, bMat);
    btn.position.set(L.bodyW * 0.30, L.lidH + 0.016 * S, bz);
    lidOffset.add(btn);
  }
  lidBtnGeo.dispose();

  // ---- 6. Optional Stick-Style Inline Remote & Coiled Audio Cable ----
  let remoteMesh = null;
  if (hasInlineRemote) {
    const remGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.remoteW, L.remoteH, L.remoteD, 0.014 * S, 2, 2.5));
    remoteMesh = markNamedPart(makeMesh('md_inline_remote', remGeo, matChrome));
    remoteMesh.position.set(L.remoteX, L.remoteH * 0.5, L.remoteZ);
    animGroup.add(remoteMesh);
    remGeo.dispose();

    const remClipGeo = makeRoundedBox(0.022 * S, 0.024 * S, L.remoteD * 0.52, 0.004 * S, 1, 2.5);
    const remClip = makeMesh('md_remote_clip', remClipGeo, matTrim);
    remClip.position.set(L.remoteX + L.remoteW * 0.5 + 0.006 * S, L.remoteH * 0.5, L.remoteZ - 0.02 * S);
    animGroup.add(remClip);
    remClipGeo.dispose();

    const remJogGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.remoteH * 0.42, -0.024 * S],
      [L.remoteH * 0.42, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const remJog = makeMesh('md_remote_jog', remJogGeo, matBrass);
    remJog.rotation.x = Math.PI / 2;
    remJog.position.set(L.remoteX, L.remoteH * 0.5, L.remoteZ + L.remoteD * 0.5 + 0.016 * S);
    animGroup.add(remJog);
    remJogGeo.dispose();

    mountSurfaceDecal('md_remote_lcd_screen', remoteMesh, matRemoteLcdDecal, [L.remoteW * 0.68, L.remoteD * 0.56], {
      face: '+y',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.0045 * S,
      rollDeg: 90,
      parent: animGroup
    });

    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.018 * S, 0.048 * S],
      [0.013 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 12);
    const plugMesh = makeMesh('md_remote_plug', plugGeo, matRubber);
    plugMesh.rotation.z = -Math.PI / 2;
    plugMesh.position.set(L.bodyW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.54, L.bodyD * 0.36);
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const cablePts = [
      [L.bodyW * 0.5 + 0.058 * S, L.footH + L.baseH * 0.54, L.bodyD * 0.36],
      [L.bodyW * 0.5 + 0.115 * S, L.footH + L.baseH * 0.32, L.bodyD * 0.44],
      [L.remoteX - 0.045 * S, L.rCable + 0.004 * S, L.bodyD * 0.49],
      [L.remoteX + 0.030 * S, L.rCable + 0.004 * S, L.remoteZ - L.remoteD * 0.5 - 0.075 * S],
      [L.remoteX, L.remoteH * 0.48, L.remoteZ - L.remoteD * 0.5 + 0.008 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 22, 8);
    const cableMesh = markNamedPart(makeMesh('md_remote_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.54, L.bodyD * 0.36], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, batteryBulge], {
    name: 'col_md_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_md_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (remoteMesh) {
    addAutoCollider(remoteMesh, {
      name: 'col_md_remote',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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