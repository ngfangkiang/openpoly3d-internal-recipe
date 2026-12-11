// Asset: retro_minidisc_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable MiniDisc player with hinged clamshell lid, optical tray, removable MD cartridge, and optional charging dock.

export const meta = {
  id: 'retro_minidisc_player',
  name: 'Retro Portable MiniDisc Player',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio_deck', 'customizable_colorway'],
  sceneTags: ['retro', 'minidisc', 'portable', 'audio', 'electronics', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed optical tray cavity for MiniDisc cartridges or small pickups',
    top_stack: 'Top surface of the clamshell lid for stacking small props or accessories',
    slot_1: 'Side 3.5mm audio & remote port for attaching headphone plugs or inline remotes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_silver',
      options: ['titanium_silver', 'cobalt_metallic', 'midnight_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasDiscInserted: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Titanium MD Player',
      values: { colorway: 'titanium_silver', accentColor: '', bodyWidth: 0.84, hasDiscInserted: true, hasChargingDock: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Deck',
      values: { colorway: 'midnight_obsidian', accentColor: '', bodyWidth: 0.72, hasDiscInserted: false, hasChargingDock: false, openAmount: 0.3, nightMode: false }
    },
    grand_max: {
      label: 'Docked Studio Deck',
      values: { colorway: 'cobalt_metallic', accentColor: '', bodyWidth: 1.04, hasDiscInserted: true, hasChargingDock: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Backlit MD',
      values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', bodyWidth: 0.88, hasDiscInserted: true, hasChargingDock: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cobalt Open Dock',
      values: { colorway: 'cobalt_metallic', accentColor: '#FF9E2C', bodyWidth: 0.92, hasDiscInserted: false, hasChargingDock: true, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_minidisc_cartridge_rack',
    'vintage_over_ear_headphones',
    'retro_cassette_boombox',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_silver', 'cobalt_metallic', 'midnight_obsidian'], 'titanium_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.72, 1.04, 0.84);
  const hasDiscInserted = options.hasDiscInserted !== undefined ? Boolean(options.hasDiscInserted) : true;
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDiscInserted, hasChargingDock, openAmount, nightMode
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
    titanium_silver:   { chassis: '#B8C2CC', trim: '#39404A', dock: '#48505C', disc: '#2F6FD6', led: '#00E5FF', lcdBg: '#233A36', lcdFg: '#7CFFE2' },
    cobalt_metallic:   { chassis: '#2B5EA8', trim: '#2A313D', dock: '#353D4B', disc: '#E85D3F', led: '#FF9E2C', lcdBg: '#2E261A', lcdFg: '#FFD17A' },
    midnight_obsidian: { chassis: '#343B46', trim: '#1F242C', dock: '#282E38', disc: '#3B8C5A', led: '#00E5FF', lcdBg: '#182838', lcdFg: '#6CEBFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = bodyWidth / 0.84;
  const bodyW = bodyWidth;
  const bodyD = 0.76 * S;
  const bodyH = 0.145 * S;
  const lidH = 0.048 * S;
  const footH = 0.022 * S;
  const dockFootH = 0.018 * S;
  const dockH = 0.088 * S;
  const dockW = bodyW + 0.11 * S;
  const dockD = bodyD + 0.12 * S;
  const dockRecessD = 0.026 * S;
  const dockDeckY = dockFootH + dockH - dockRecessD;
  const playerBaseY = hasChargingDock ? dockDeckY : 0;
  const baseCenterY = playerBaseY + footH + bodyH * 0.5;
  const baseTopY = playerBaseY + footH + bodyH;
  const wallThick = 0.052 * S;
  const trayDepth = bodyH * 0.68;
  const trayFloorY = baseTopY - trayDepth;
  const lidHingeY = baseTopY + 0.004 * S;
  const lidHingeZ = -bodyD * 0.5;
  const discW = bodyW - wallThick * 2 - 0.036 * S;
  const discD = bodyD - wallThick * 2 - 0.038 * S;
  const discH = 0.034 * S;
  const rSpindle = 0.046 * S;
  const rWindow = 0.145 * S;
  const rWheel = 0.042 * S;
  const rJack = 0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.52);

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, lidH, footH,
    dockFootH, dockH, dockW, dockD, dockRecessD, dockDeckY,
    playerBaseY, baseCenterY, baseTopY, wallThick, trayDepth, trayFloorY,
    lidHingeY, lidHingeZ, discW, discD, discH,
    rSpindle, rWindow, rWheel, rJack, smooth
  });

  const matChassis = makeMat('mat_md_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matTrim = makeMat('mat_md_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25
  });
  const matDock = makeMat('mat_md_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.68, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.2
  });
  const matRubber = makeMat('mat_md_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matChrome = makeMat('mat_md_chrome', 'metal_hardware', {
    color: '#CFD8E2', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_md_gold', 'metal_hardware', {
    color: '#D8A94A', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDiscShell = makeMat('mat_md_disc_shell', 'cloth_accent', {
    color: pal.disc, roughness: 0.34, metalness: 0.06
  });
  const matGlass = makeMat('mat_md_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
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
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('04  03:42', 26, 86, w - 160);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ATRAC · LP2 · STEREO', 26, 134, w - 52);
    const barCount = 10;
    const barH = [24, 42, 58, 48, 66, 52, 34, 60, 44, 28];
    for (let i = 0; i < barCount; i++) {
      ctx2d.fillRect(w - 134 + i * 11, 96 - barH[i], 7, barH[i]);
    }
    ctx2d.strokeRect(26, 148, 46, 22);
    ctx2d.fillRect(30, 152, 30, 14);
    ctx2d.fillRect(72, 154, 5, 10);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MD-WALKER 99', 94, 166, w - 120);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDiscLabel = makeCanvasDecal('mat_md_disc_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E04F33';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MD-74 · DIGITAL', 16, 36, w - 32);
    ctx2d.strokeStyle = '#C9BDA8';
    ctx2d.lineWidth = 2;
    for (let y = 92; y <= 212; y += 30) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#253142';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText("TOKYO NIGHTS '99", 18, 86, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('01. NEON DRIFT', 18, 116, w - 36);
    ctx2d.fillText('02. SHIBUYA RAIN', 18, 146, w - 36);
    ctx2d.fillText('03. MIDNIGHT FM', 18, 176, w - 36);
  }, { width: 256, height: 256, transparent: false, roughness: 0.66, metalness: 0.02 });

  const matBackSpec = makeCanvasDecal('mat_md_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E4ECF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL MZ-OP99', 20, 44, w - 40);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DC IN 3.0V  G-PROT', 20, 76, w - 40);
    ctx2d.fillText('SER NO. 0994-MDX', 20, 104, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_md_chassis) matByName.mat_md_chassis.color.set(p.chassis);
    if (matByName.mat_md_trim) matByName.mat_md_trim.color.set(p.trim);
    if (matByName.mat_md_dock) matByName.mat_md_dock.color.set(p.dock);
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
  });

  if (hasChargingDock) {
    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.044 * S, L.dockRecessD, 0.012 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('md_charging_dock', dockGeo, matDock));
    dockMesh.position.set(0, L.dockFootH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dockFootGeo = makeRoundedBox(0.11 * S, L.dockFootH, 0.09 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const df = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matRubber);
        df.position.set(sx * (L.dockW * 0.5 - 0.09 * S), L.dockFootH * 0.5, sz * (L.dockD * 0.5 - 0.08 * S));
        animGroup.add(df);
      }
    }
    dockFootGeo.dispose();

    const chargeLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const chargeLed = markNamedPart(makeMesh('dock_charge_led', chargeLedGeo, matLed, false));
    chargeLed.position.set(0, L.dockFootH + L.dockH * 0.45, L.dockD * 0.5 + 0.004 * S);
    animGroup.add(chargeLed);
    chargeLedGeo.dispose();

    const pogoGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.022 * S, 8);
    for (const [idx, px] of [[-0.045 * S], [0], [0.045 * S]].map((v, i) => [i + 1, v[0]])) {
      const pin = makeMesh(`dock_pogo_pin_${idx}`, pogoGeo, matGold);
      pin.position.set(px, L.dockDeckY + 0.008 * S, -L.bodyD * 0.28);
      animGroup.add(pin);
    }
    pogoGeo.dispose();

    const dcPortGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    const dcPort = makeMesh('dock_dc_port', dcPortGeo, matTrim);
    dcPort.position.set(-L.dockW * 0.24, L.dockFootH + L.dockH * 0.42, -L.dockD * 0.5 - 0.008 * S);
    animGroup.add(dcPort);
    dcPortGeo.dispose();
  }

  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.trayDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('md_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`md_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.085 * S), L.playerBaseY + L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.034 * S, L.bodyD + 0.016 * S, 0.012 * S, 2, 2.5));
  const bumper = markNamedPart(makeMesh('md_mid_bumper', bumperGeo, matTrim));
  bumper.position.set(0, L.playerBaseY + L.footH + L.bodyH * 0.28, 0);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const trayLinerGeo = makeRoundedBox(L.bodyW - L.wallThick * 2 - 0.008 * S, 0.012 * S, L.bodyD - L.wallThick * 2 - 0.008 * S, 0.004 * S, 1, 2.2);
  const trayLiner = makeMesh('md_tray_liner', trayLinerGeo, matTrim);
  trayLiner.position.set(0, L.trayFloorY + 0.005 * S, 0);
  animGroup.add(trayLiner);
  trayLinerGeo.dispose();

  const spindlePivot = markNamedPart(mountPivotAtLocal('spindle_pivot', animGroup, [0, L.trayFloorY + 0.010 * S, 0], {
    role: 'disc_spindle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle, 0], [L.rSpindle, 0.014 * S],
    [L.rSpindle * 0.62, 0.018 * S], [L.rSpindle * 0.55, 0.030 * S],
    [L.rSpindle * 0.28, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const spindleMesh = makeMesh('md_spindle_hub', spindleGeo, matChrome);
  spindlePivot.add(spindleMesh);
  spindleGeo.dispose();

  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.068 * S, 0.005 * S, 1, 2.4));
  const sledMesh = makeMesh('md_laser_sled', sledGeo, matChrome);
  sledMesh.position.set(L.bodyW * 0.16, L.trayFloorY + 0.018 * S, 0.02 * S);
  animGroup.add(sledMesh);
  sledGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const lensMesh = makeMesh('md_laser_lens', lensGeo, matLed, false);
  lensMesh.position.set(L.bodyW * 0.15, L.trayFloorY + 0.030 * S, 0.02 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  makeStrutBetween('md_sled_rail_f', [L.rSpindle + 0.01 * S, L.trayFloorY + 0.016 * S, 0.044 * S], [L.bodyW * 0.34, L.trayFloorY + 0.016 * S, 0.044 * S], 0.005 * S, matChrome, { embed: 0.006 * S, parent: animGroup });
  makeStrutBetween('md_sled_rail_b', [L.rSpindle + 0.01 * S, L.trayFloorY + 0.016 * S, -0.004 * S], [L.bodyW * 0.34, L.trayFloorY + 0.016 * S, -0.004 * S], 0.005 * S, matChrome, { embed: 0.006 * S, parent: animGroup });

  if (hasDiscInserted) {
    const discY = L.trayFloorY + 0.026 * S + L.discH * 0.5;
    const discGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.discW, L.discH, L.discD, 0.008 * S, 2, 2.4));
    const discShell = markNamedPart(makeMesh('md_cartridge_shell', discGeo, matDiscShell));
    discShell.position.set(0, discY, 0);
    animGroup.add(discShell);
    discGeo.dispose();

    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.discW * 0.24, L.discH + 0.007 * S, L.discD * 0.72, 0.004 * S, 1, 2.4));
    const shutter = markNamedPart(makeMesh('md_cartridge_shutter', shutterGeo, matChrome));
    shutter.position.set(L.discW * 0.38, discY, 0);
    animGroup.add(shutter);
    shutterGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rSpindle * 1.15, 0.006 * S, 8, 20);
    const hubRing = makeMesh('md_cartridge_hub_ring', hubRingGeo, matChrome);
    hubRing.rotation.x = Math.PI / 2;
    hubRing.position.set(0, discY + L.discH * 0.5 + 0.002 * S, 0);
    animGroup.add(hubRing);
    hubRingGeo.dispose();

    mountSurfaceDecal('md_cartridge_label', discShell, matDiscLabel, [L.discW * 0.54, L.discD * 0.68], {
      face: '+y',
      offsetUV: [-L.discW * 0.16, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const jogWheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel, -0.018 * S], [L.rWheel, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const jogWheel = markNamedPart(makeMesh('md_jog_wheel', jogWheelGeo, matChrome));
  jogWheel.rotation.z = -Math.PI / 2;
  jogWheel.position.set(L.bodyW * 0.5 + 0.008 * S, L.baseCenterY, 0.08 * S);
  animGroup.add(jogWheel);
  jogWheelGeo.dispose();

  const jackCollarGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.018 * S], [L.rJack * 0.62, 0.018 * S], [L.rJack * 0.62, 0.004 * S], [0, 0.004 * S]
  ], 14);
  for (const [jName, jz, jMat] of [['md_headphone_jack', -0.10 * S, matGold], ['md_optical_in_jack', -0.20 * S, matChrome]]) {
    const jk = makeMesh(jName, jackCollarGeo, jMat);
    jk.rotation.z = -Math.PI / 2;
    jk.position.set(L.bodyW * 0.5 - 0.004 * S, L.baseCenterY, jz);
    animGroup.add(jk);
  }
  jackCollarGeo.dispose();

  const ejectPivot = markNamedPart(mountPivotAtLocal('eject_slider_pivot', animGroup, [-L.bodyW * 0.5 - 0.006 * S, L.baseCenterY + 0.012 * S, 0.14 * S], {
    role: 'eject_latch',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.032 * S, 0.032 * S] },
    defaultOpenRatio: openAmount
  }));
  const ejectOffset = makeOffsetGroup(ejectPivot, 'eject_slider_offset', { pos: [0, 0, openAmount * 0.026 * S] });
  const ejectGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.095 * S, 0.006 * S, 1, 2.5));
  const ejectBtn = makeMesh('md_eject_slider', ejectGeo, matChrome);
  ejectOffset.add(ejectBtn);
  ejectGeo.dispose();

  const holdGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.068 * S, 0.005 * S, 1, 2.4));
  const holdSwitch = makeMesh('md_hold_switch', holdGeo, matGold);
  holdSwitch.position.set(-L.bodyW * 0.5 - 0.004 * S, L.baseCenterY - 0.006 * S, -0.14 * S);
  animGroup.add(holdSwitch);
  holdGeo.dispose();

  const battDoorGeo = makeRecessedPanel(0.28 * S, 0.072 * S, 0.022 * S, 0.016 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' });
  const battDoor = markNamedPart(makeMesh('md_battery_door', battDoorGeo, matTrim));
  battDoor.position.set(L.bodyW * 0.22, L.baseCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  mountSurfaceDecal('md_back_spec_plate', baseMesh, matBackSpec, [0.22 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.20, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.076 * S, 12);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`md_base_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matChrome);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(sx * L.bodyW * 0.30, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.99, L.lidH, L.bodyD * 0.99, 0.014 * S, 2, L.smooth));
  const lidShell = markNamedPart(makeMesh('md_clamshell_lid', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 12);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`md_lid_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(sx * L.bodyW * 0.21, 0.004 * S, 0.006 * S);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();
  makeStrutBetween('md_hinge_pin', [-L.bodyW * 0.35, 0.002 * S, 0.002 * S], [L.bodyW * 0.35, 0.002 * S, 0.002 * S], 0.007 * S, matChrome, { embed: 0.006 * S, parent: lidOffset });

  const lcdBezelW = L.bodyW * 0.58;
  const lcdBezelD = 0.21 * S;
  const lcdBezelGeo = makeRecessedPanel(lcdBezelW, 0.022 * S, lcdBezelD, 0.024 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
  const lcdBezel = markNamedPart(makeMesh('md_lcd_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(-L.bodyW * 0.12, L.lidH + 0.007 * S, L.bodyD * 0.74);
  lidOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdPlateGeo = makeRoundedBox(lcdBezelW - 0.056 * S, 0.006 * S, lcdBezelD - 0.056 * S, 0.002 * S, 1, 2.2);
  const lcdPlate = makeMesh('md_lcd_plate', lcdPlateGeo, matTrim);
  lcdPlate.position.set(-L.bodyW * 0.12, L.lidH + 0.010 * S, L.bodyD * 0.74);
  lidOffset.add(lcdPlate);
  lcdPlateGeo.dispose();

  mountSurfaceDecal('md_lcd_screen', lcdPlate, matLcdDecal, [lcdBezelW - 0.062 * S, lcdBezelD - 0.062 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const winFrameGeo = new THREE.TorusGeometry(L.rWindow, 0.015 * S, 10, 28);
  const winFrame = markNamedPart(makeMesh('md_window_ring', winFrameGeo, matChrome));
  winFrame.rotation.x = Math.PI / 2;
  winFrame.position.set(-L.bodyW * 0.12, L.lidH + 0.006 * S, L.bodyD * 0.34);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winLensGeo = makeLatheProfile([
    [0, 0], [L.rWindow - 0.008 * S, 0], [L.rWindow - 0.010 * S, 0.010 * S],
    [L.rWindow * 0.55, 0.016 * S], [0, 0.018 * S]
  ], 24);
  const winLens = makeMesh('md_window_glass', winLensGeo, matGlass, false);
  winLens.position.set(-L.bodyW * 0.12, L.lidH - 0.002 * S, L.bodyD * 0.34);
  lidOffset.add(winLens);
  winLensGeo.dispose();

  const ctrlPadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, -0.105 * S], [0.105 * S, -0.105 * S], [0.105 * S, 0.105 * S], [-0.105 * S, 0.105 * S]
  ], 0.018 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.042 * S, bevelSegments: 2 }));
  const ctrlPad = markNamedPart(makeMesh('md_control_pad', ctrlPadGeo, matChrome));
  ctrlPad.position.set(L.bodyW * 0.28, L.lidH + 0.006 * S, L.bodyD * 0.44);
  lidOffset.add(ctrlPad);
  ctrlPadGeo.dispose();

  const playBtnGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.044 * S, 0.016 * S], [0, 0.018 * S]
  ], 18);
  const playBtn = makeMesh('md_play_button', playBtnGeo, matTrim);
  playBtn.position.set(L.bodyW * 0.28, L.lidH + 0.016 * S, L.bodyD * 0.44);
  lidOffset.add(playBtn);
  playBtnGeo.dispose();

  const smallBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.4));
  for (const [bName, bx, bz] of [
    ['md_stop_button', L.bodyW * 0.24, L.bodyD * 0.72],
    ['md_vol_up_button', L.bodyW * 0.35, L.bodyD * 0.72],
    ['md_mode_button', L.bodyW * 0.29, L.bodyD * 0.84]
  ]) {
    const btn = makeMesh(bName, smallBtnGeo, matTrim);
    btn.position.set(bx, L.lidH + 0.008 * S, bz);
    lidOffset.add(btn);
  }
  smallBtnGeo.dispose();

  const statusLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const statusLed = markNamedPart(makeMesh('md_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(L.bodyW * 0.28, L.lidH * 0.52, L.bodyD * 0.995);
  lidOffset.add(statusLed);
  statusLedGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.trayFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.016 * S, L.baseCenterY, -0.10 * S], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_minidisc_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_minidisc_lid',
    type: 'box',
    parentNode: lidOffset,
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