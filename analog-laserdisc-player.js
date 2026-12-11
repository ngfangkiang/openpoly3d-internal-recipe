// Asset: analog_laserdisc_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism (prismatic_slide tray + rotary jog dial)
// Proportions: stylized hi-fi deck with recessed tray bay, VFD glass window, 12-inch optical disc & rear AV I/O

export const meta = {
  id: 'analog_laserdisc_player',
  name: 'Analog LaserDisc Player',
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
  affordances: ['placeable_floor', 'openable_container', 'retro_electronics', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'laserdisc', 'player', 'hifi', 'analog', '80s', 'audio_video', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sliding LaserDisc tray spindle for 12-inch optical discs or pickups',
    top_stack: 'Top deck surface for stacking CRT monitors, hi-fi amplifiers, or retro remotes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champagne_hifi',
      options: ['champagne_hifi', 'obsidian_studio', 'silver_woodgrain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.44,
      max: 0.58,
      step: 0.02
    },
    hasLoadedDisc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Champagne Hi-Fi Deck',
      values: { colorway: 'champagne_hifi', accentColor: '', chassisWidth: 0.50, hasLoadedDisc: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Deck',
      values: { colorway: 'obsidian_studio', accentColor: '', chassisWidth: 0.44, hasLoadedDisc: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Flagship Ejected Deck',
      values: { colorway: 'silver_woodgrain', accentColor: '', chassisWidth: 0.58, hasLoadedDisc: true, openAmount: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Studio VFD',
      values: { colorway: 'obsidian_studio', accentColor: '#00E5FF', chassisWidth: 0.52, hasLoadedDisc: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tray Deck',
      values: { colorway: 'silver_woodgrain', accentColor: '#FF9E2C', chassisWidth: 0.56, hasLoadedDisc: false, openAmount: 0.80, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'vinyl_laserdisc_sleeve_rack',
    'analog_hifi_stereo_amp',
    'infrared_av_remote_control'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champagne_hifi', 'obsidian_studio', 'silver_woodgrain'], 'champagne_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.44, 0.58, 0.50);
  const hasLoadedDisc = options.hasLoadedDisc !== undefined ? Boolean(options.hasLoadedDisc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasLoadedDisc, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    champagne_hifi:   { chassis: '#C9BFA8', dark: '#2E323A', cheek: '#6E4226', trim: '#D4A24C', vfd: '#00E5FF', led: '#FF5A36' },
    obsidian_studio:  { chassis: '#343A44', dark: '#1E222A', cheek: '#272C35', trim: '#B8C4D0', vfd: '#39FF9E', led: '#FF3B6B' },
    silver_woodgrain: { chassis: '#B8C2CC', dark: '#2A3038', cheek: '#8B5630', trim: '#D8DEE6', vfd: '#FFB340', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.champagne_hifi;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.135 * S;
  const bodyD = 0.39 * S;
  const footH = 0.024 * S;
  const cheekW = 0.022 * S;
  const frontPanelD = 0.036 * S;
  const bodyFrontZ = bodyD * 0.5 - frontPanelD;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const baseY = footH;
  const topY = footH + bodyH;
  const trayBayW = bodyW * 0.68;
  const trayBayH = bodyH * 0.34;
  const trayCenterX = -bodyW * 0.10;
  const trayCenterY = baseY + bodyH * 0.68;
  const trayW = trayBayW - 0.026 * S;
  const trayH = trayBayH - 0.016 * S;
  const trayD = 0.30 * S;
  const trayTravel = 0.21 * S;
  const trayRestZ = frontZ - trayD * 0.5 - 0.004 * S;
  const rDisc = Math.min(trayW, trayD) * 0.45;
  const rSpindle = 0.022 * S;
  const rFoot = 0.028 * S;
  const rJog = 0.025 * S;
  const jogX = bodyW * 0.36;
  const jogY = baseY + bodyH * 0.46;
  const vfdW = bodyW * 0.36;
  const vfdH = bodyH * 0.28;
  const vfdX = -bodyW * 0.18;
  const vfdY = baseY + bodyH * 0.28;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, cheekW, frontPanelD, bodyFrontZ, frontZ, rearZ,
    baseY, topY, trayBayW, trayBayH, trayCenterX, trayCenterY,
    trayW, trayH, trayD, trayTravel, trayRestZ, rDisc, rSpindle, rFoot,
    rJog, jogX, jogY, vfdW, vfdH, vfdX, vfdY, smooth, hasLoadedDisc
  });

  const matChassis = makeMat('mat_ld_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matDark = makeMat('mat_ld_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28
  });
  const matCheek = makeMat('mat_ld_cheek', 'wood_natural', {
    color: pal.cheek, roughness: 0.72, metalness: 0.03
  });
  const matRubber = makeMat('mat_ld_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matKnurl = makeMat('mat_ld_knurl', 'metal_hardware', {
    color: pal.dark, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.65,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.42
  });
  const matTrim = makeMat('mat_ld_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDisc = makeMat('mat_ld_disc', 'metal_hardware', {
    color: '#DDE6F0', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_ld_glass', 'glass_clear', {
    color: '#6BB8D9', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_ld_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_ld_rca_yellow', 'cloth_accent', { color: '#E8B828', roughness: 0.42, metalness: 0.04 });
  const matRcaRed = makeMat('mat_ld_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_ld_rca_white', 'cloth_accent', { color: '#E8EDF2', roughness: 0.42, metalness: 0.04 });

  const matVfdDecal = makeCanvasDecal('mat_ld_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CHAPTER 04', 22, 40, w * 0.44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CLV  STEREO  CX', w - 22, 38, w * 0.44);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('00:42:18', 22, 92, w * 0.62);

    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? vfdHex : '#FF5A36';
      const bh = 10 + i * 4;
      ctx2d.fillRect(w - 134 + i * 14, 102 - bh, 9, bh);
    }
  }, {
    width: 512, height: 128, roughness: 0.18, metalness: 0.05,
    transparent: false,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.45,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champagne_hifi;
    const vHex = rHex(applied.accentColor, p.vfd);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ld_chassis) matByName.mat_ld_chassis.color.set(p.chassis);
    if (matByName.mat_ld_dark) matByName.mat_ld_dark.color.set(p.dark);
    if (matByName.mat_ld_cheek) matByName.mat_ld_cheek.color.set(p.cheek);
    if (matByName.mat_ld_trim) matByName.mat_ld_trim.color.set(p.trim);
    if (matByName.mat_ld_knurl) matByName.mat_ld_knurl.color.set(p.dark);
    if (matByName.mat_ld_led) {
      matByName.mat_ld_led.color.set(lHex);
      setDayEmissive(matByName.mat_ld_led, lHex, 0.38);
      setNightEmissive(matByName.mat_ld_led, lHex, 1.65);
    }
    if (matByName.mat_ld_vfd_decal) {
      setDayEmissive(matByName.mat_ld_vfd_decal, vHex, 0.45);
      setNightEmissive(matByName.mat_ld_vfd_decal, vHex, 1.45);
    }
  });

  // 1. Primary Chassis Core & Isolation Feet
  const coreD = L.bodyD - L.frontPanelD;
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, coreD, 0.010 * S, 2, L.smooth));
  const chassisMesh = markNamedPart(makeMesh('ld_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.baseY + L.bodyH * 0.5, L.rearZ + coreD * 0.5);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.bodyH - 0.008 * S, L.frontPanelD, 0.008 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('ld_front_fascia', fasciaGeo, matChassis));
  fasciaMesh.position.set(0, L.baseY + L.bodyH * 0.5, L.bodyFrontZ + L.frontPanelD * 0.5);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.bodyH + 0.008 * S, L.bodyD - 0.012 * S, 0.007 * S, 2, L.smooth));
  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
  screwGeo.rotateZ(Math.PI * 0.5);
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`ld_side_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.42), L.baseY + L.bodyH * 0.5, 0);
    animGroup.add(cheek);

    for (const [si, sz] of [-L.bodyD * 0.34, L.bodyD * 0.34].entries()) {
      const screw = makeMesh(`ld_cheek_screw_${tag}_${si + 1}`, screwGeo, matTrim);
      screw.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.88), L.baseY + L.bodyH * 0.5, sz);
      animGroup.add(screw);
    }
    void sideIdx;
  }
  cheekGeo.dispose();
  screwGeo.dispose();

  const footProfile = [
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.96, L.footH * 0.85],
    [L.rFoot * 0.82, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 14);
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.98, 0.0038 * S, 6, 14);
  footRingGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.052 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.056 * S);
      const foot = makeMesh(`ld_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`ld_foot_ring_${tag}`, footRingGeo, matTrim);
      ring.position.set(fx, L.footH * 0.48, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Top Deck Louvers & Hardware Polish
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.010 * S, coreD * 0.82, 0.004 * S, 1, 2.4));
  const topPlate = makeMesh('ld_top_deck_plate', topPlateGeo, matDark);
  topPlate.position.set(0, L.topY + 0.002 * S, L.rearZ + coreD * 0.5);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (let li = 0; li < 6; li++) {
      const sl = makeMesh(`ld_top_louver_${sideTag}_${li + 1}`, louverGeo, matChassis);
      sl.position.set(sx * L.bodyW * 0.22, L.topY + 0.007 * S, L.rearZ + 0.075 * S + li * 0.036 * S);
      animGroup.add(sl);
    }
  }
  louverGeo.dispose();

  // 3. Recessed Disc Tray Bay & Recessed VFD Display Window
  const bayDepth = 0.028 * S;
  const bayGeo = makeRecessedPanel(L.trayBayW, L.trayBayH, bayDepth, 0.010 * S, bayDepth * 0.72, 0.004 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('ld_tray_bay_recess', bayGeo, matDark));
  bayMesh.position.set(L.trayCenterX, L.trayCenterY, L.frontZ - bayDepth * 0.5 + 0.007 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const vfdDepth = 0.020 * S;
  const vfdBezelGeo = makeRecessedPanel(L.vfdW, L.vfdH, vfdDepth, 0.008 * S, vfdDepth * 0.64, 0.003 * S, { upAxis: '+z' });
  const vfdBezel = markNamedPart(makeMesh('ld_vfd_bezel', vfdBezelGeo, matDark));
  vfdBezel.position.set(L.vfdX, L.vfdY, L.frontZ - vfdDepth * 0.5 + 0.007 * S);
  animGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  const vfdScreenBackGeo = makeRoundedBox(L.vfdW - 0.018 * S, L.vfdH - 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const vfdScreenBack = makeMesh('ld_vfd_screen_back', vfdScreenBackGeo, matDark);
  vfdScreenBack.position.set(L.vfdX, L.vfdY, L.frontZ - 0.003 * S);
  animGroup.add(vfdScreenBack);
  vfdScreenBackGeo.dispose();

  mountSurfaceDecal('ld_vfd_display', vfdScreenBack, matVfdDecal, [L.vfdW - 0.020 * S, L.vfdH - 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.014 * S, L.vfdH - 0.014 * S, 0.004 * S, 0.0015 * S, 1, 2.0);
  const vfdGlass = makeMesh('ld_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(L.vfdX, L.vfdY, L.frontZ + 0.006 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // 4. Front Panel Controls (Power, LED, Transport Buttons, Headphone Jack & Rotary Jog Dial)
  const powerBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const powerBtn = markNamedPart(makeMesh('ld_power_button', powerBtnGeo, matDark));
  powerBtn.position.set(-L.bodyW * 0.42, L.baseY + L.bodyH * 0.30, L.frontZ + 0.004 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const powerLed = markNamedPart(makeMesh('ld_power_led', ledGeo, matLed, false));
  powerLed.position.set(-L.bodyW * 0.42, L.baseY + L.bodyH * 0.56, L.frontZ + 0.005 * S);
  animGroup.add(powerLed);

  const playLed = makeMesh('ld_laser_active_led', ledGeo, matLed, false);
  playLed.position.set(L.trayCenterX + L.trayBayW * 0.46, L.trayCenterY + L.trayBayH * 0.42, L.frontZ + 0.007 * S);
  animGroup.add(playLed);
  ledGeo.dispose();

  const transBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.015 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const btnNames = ['prev', 'play', 'pause', 'stop', 'next'];
  for (let bi = 0; bi < btnNames.length; bi++) {
    const bx = L.vfdX + L.vfdW * 0.5 + 0.024 * S + bi * 0.027 * S;
    const btn = makeMesh(`ld_btn_${btnNames[bi]}`, transBtnGeo, bi === 1 ? matTrim : matDark);
    btn.position.set(bx, L.baseY + L.bodyH * 0.24, L.frontZ + 0.004 * S);
    animGroup.add(btn);
  }
  transBtnGeo.dispose();

  const ejectBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const ejectBtn = markNamedPart(makeMesh('ld_eject_button', ejectBtnGeo, matTrim));
  ejectBtn.position.set(L.jogX, L.trayCenterY + 0.006 * S, L.frontZ + 0.004 * S);
  animGroup.add(ejectBtn);
  ejectBtnGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.0055 * S, 0.008 * S], [0.0055 * S, 0.002 * S], [0, 0.002 * S]
  ], 12);
  jackGeo.rotateX(Math.PI * 0.5);
  const phonesJack = makeMesh('ld_phones_jack', jackGeo, matTrim);
  phonesJack.position.set(-L.bodyW * 0.42, L.baseY + L.bodyH * 0.14, L.frontZ + 0.001 * S);
  animGroup.add(phonesJack);
  jackGeo.dispose();

  // Rotary Jog / Shuttle Dial (Zeroed rigid_pivot on +Z)
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [L.jogX, L.jogY, L.frontZ + 0.002 * S], {
    role: 'dial_rotary',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const jogOuterGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rJog, -0.006 * S], [L.rJog, 0.014 * S], [L.rJog * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 18);
  jogOuterGeo.rotateX(Math.PI * 0.5);
  const jogOuter = makeMesh('ld_jog_shuttle_ring', jogOuterGeo, matKnurl);
  jogPivot.add(jogOuter);
  jogOuterGeo.dispose();

  const jogCapGeo = makeLatheProfile([
    [0, 0.014 * S], [L.rJog * 0.72, 0.014 * S], [L.rJog * 0.68, 0.023 * S], [0, 0.023 * S]
  ], 16);
  jogCapGeo.rotateX(Math.PI * 0.5);
  const jogCap = makeMesh('ld_jog_dial_cap', jogCapGeo, matTrim);
  jogPivot.add(jogCap);
  jogCapGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const jogDimple = makeMesh('ld_jog_finger_dimple', dimpleGeo, matDark);
  jogDimple.position.set(L.rJog * 0.42, L.rJog * 0.24, 0.022 * S);
  jogPivot.add(jogDimple);
  dimpleGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_ld_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LD-9000', w * 0.5, 34, w - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('LASERDISC', w * 0.5, 54, w - 20);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('ld_front_brand_badge', fasciaMesh, matBrandDecal, [0.095 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [L.jogX, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Sliding Prismatic Disc Tray & Optional 12-Inch LaserDisc
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayCenterX, L.trayCenterY, L.trayRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.trayTravel] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', [0, 0, 0], [0, 0, openAmount * L.trayTravel]);

  const trayBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH * 0.48, L.trayD, 0.004 * S, 1, 2.2));
  const trayBaseMesh = markNamedPart(makeMesh('ld_disc_tray', trayBaseGeo, matDark));
  trayBaseMesh.position.set(0, -L.trayH * 0.22, 0);
  trayOffset.add(trayBaseMesh);
  trayBaseGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.trayH * 0.42, L.trayD + 0.028 * S, 0.002 * S, 1, 2.0));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`ld_tray_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.trayW * 0.5 - 0.006 * S), -L.trayH * 0.14, -0.014 * S);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  const trayBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayBayW - 0.014 * S, L.trayBayH - 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const trayBezel = markNamedPart(makeMesh('ld_tray_front_bezel', trayBezelGeo, matChassis));
  trayBezel.position.set(0, 0, L.trayD * 0.5 + 0.004 * S);
  trayOffset.add(trayBezel);
  trayBezelGeo.dispose();

  const matTrayDecal = makeCanvasDecal('mat_ld_tray_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LASERDISC  /  CD  COMPATIBLE', w * 0.5, h * 0.62, w - 24);
  }, { width: 256, height: 48, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('ld_tray_front_label', trayBezel, matTrayDecal, [L.trayW * 0.62, L.trayH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: trayOffset
  });

  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle, 0], [L.rSpindle * 0.86, 0.007 * S], [L.rSpindle * 0.45, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const spindleMesh = makeMesh('ld_tray_spindle', spindleGeo, matTrim);
  spindleMesh.position.set(0, -L.trayH * 0.02, 0.012 * S);
  trayOffset.add(spindleMesh);
  spindleGeo.dispose();

  if (L.hasLoadedDisc) {
    const discThick = 0.0055 * S;
    const discGeo = makeLatheProfile([
      [0, 0], [L.rDisc, 0], [L.rDisc, discThick], [L.rDisc * 0.96, discThick + 0.001 * S], [0, discThick + 0.001 * S]
    ], 28);
    const discMesh = markNamedPart(makeMesh('ld_optical_disc', discGeo, matDisc));
    discMesh.position.set(0, 0.002 * S, 0.012 * S);
    trayOffset.add(discMesh);
    discGeo.dispose();

    const matDiscDecal = makeCanvasDecal('mat_ld_disc_surface', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.48;
      ctx2d.clearRect(0, 0, w, h);

      const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.22, cx, cy, rMax);
      grad.addColorStop(0.0, '#DCE6F2');
      grad.addColorStop(0.28, '#B8D4F8');
      grad.addColorStop(0.52, '#E8C8F5');
      grad.addColorStop(0.76, '#BCEFD8');
      grad.addColorStop(1.0, '#C8D6E6');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
      ctx2d.fill();

      // Specular rainbow diffraction wedges
      const wedges = [
        { a0: -0.6, a1: -0.1, col: 'rgba(0, 229, 255, 0.34)' },
        { a0: -0.1, a1: 0.35, col: 'rgba(255, 59, 107, 0.28)' },
        { a0: 2.5, a1: 3.05, col: 'rgba(255, 196, 61, 0.32)' },
        { a0: 3.05, a1: 3.55, col: 'rgba(0, 229, 255, 0.30)' }
      ];
      for (const wg of wedges) {
        ctx2d.fillStyle = wg.col;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rMax * 0.96, wg.a0, wg.a1);
        ctx2d.closePath();
        ctx2d.fill();
      }

      // Concentric optical track rings
      ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx2d.lineWidth = 2;
      for (const frac of [0.44, 0.62, 0.78, 0.92]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
        ctx2d.stroke();
      }

      // Classic retro center paper label
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * 0.30, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SIDE A', cx, cy - 24, rMax * 0.44);
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText('CLV STEREO', cx, cy + 38, rMax * 0.46);

      // Center spindle hole
      ctx2d.fillStyle = '#232830';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.14, metalness: 0.45, clipCircle: true });

    const discDecalDiam = L.rDisc * 2 * 0.92;
    mountSurfaceDecal('ld_disc_label_art', discMesh, matDiscDecal, [discDecalDiam, discDecalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: trayOffset
    });
  }

  // 6. Rear Analog AV I/O Panel (RCA Jacks, S-Video, IEC Power & Heatsink Fins)
  const rearPanelDepth = 0.018 * S;
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.68, rearPanelDepth, 0.010 * S, rearPanelDepth * 0.55, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('ld_rear_io_panel', rearPanelGeo, matDark));
  rearPanel.position.set(0, L.baseY + L.bodyH * 0.50, L.rearZ + rearPanelDepth * 0.5 - 0.005 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rcaCollarGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.012 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  rcaCollarGeo.rotateX(-Math.PI * 0.5);
  const rcaPinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.016 * S, 8);
  rcaPinGeo.rotateX(Math.PI * 0.5);
  const rcaDefs = [
    { name: 'video', x: -L.bodyW * 0.28, mat: matRcaYellow },
    { name: 'audio_l', x: -L.bodyW * 0.20, mat: matRcaWhite },
    { name: 'audio_r', x: -L.bodyW * 0.12, mat: matRcaRed },
    { name: 'rf_out', x: -L.bodyW * 0.04, mat: matTrim }
  ];
  for (const rca of rcaDefs) {
    const collar = makeMesh(`ld_rear_rca_${rca.name}`, rcaCollarGeo, rca.mat);
    collar.position.set(rca.x, L.baseY + L.bodyH * 0.48, L.rearZ - 0.002 * S);
    animGroup.add(collar);

    const pin = makeMesh(`ld_rear_rca_pin_${rca.name}`, rcaPinGeo, matTrim);
    pin.position.set(rca.x, L.baseY + L.bodyH * 0.48, L.rearZ - 0.010 * S);
    animGroup.add(pin);
  }
  rcaCollarGeo.dispose();
  rcaPinGeo.dispose();

  const iecGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.003 * S, 1, 2.2));
  const iecSocket = makeMesh('ld_rear_ac_socket', iecGeo, matRubber);
  iecSocket.position.set(L.bodyW * 0.30, L.baseY + L.bodyH * 0.46, L.rearZ - 0.004 * S);
  animGroup.add(iecSocket);
  iecGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, L.bodyH * 0.48, 0.014 * S, 0.0015 * S, 1, 2.0));
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`ld_rear_heatsink_${fi + 1}`, finGeo, matTrim);
    fin.position.set(L.bodyW * 0.08 + fi * 0.016 * S, L.baseY + L.bodyH * 0.50, L.rearZ - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_ld_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL LD-9000  AC 120V 60Hz', w * 0.5, 28, w - 16);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('CLASS 1 LASER PRODUCT', w * 0.5, 50, w - 16);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('ld_rear_spec_plate', chassisMesh, matRearSpecDecal, [0.14 * S, 0.032 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.18, L.bodyH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [0, L.hasLoadedDisc ? 0.010 * S : 0.003 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_ld_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayBaseMesh, {
    name: 'col_ld_tray',
    type: 'box',
    parentNode: trayOffset,
    layer: 'mechanism'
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