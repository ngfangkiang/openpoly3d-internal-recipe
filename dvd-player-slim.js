// Asset: dvd_player_slim | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Slim consumer DVD player with prismatic sliding disc tray, VFD timecode display, rear AV I/O, and optional disc + IR remote.

export const meta = {
  id: 'dvd_player_slim',
  name: 'Slim DVD Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_glow'],
  sceneTags: ['retro', 'tech', 'dvd', 'player', 'electronics', 'living_room', 'media', 'slim'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat brushed-metal top cover for stacking set-top boxes, remotes, or DVD cases',
    interior_socket: 'Recessed optical disc spindle well inside the sliding disc tray',
    slot_1: 'Rear AV/HDMI output panel anchor for cable connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'obsidian_black', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.43,
      min: 0.36,
      max: 0.48,
      step: 0.02
    },
    hasDiscAndRemote: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trayOpen: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Silver Hi-Fi',
      values: { colorway: 'brushed_silver', accentColor: '', unitWidth: 0.43, hasDiscAndRemote: true, trayOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Deck',
      values: { colorway: 'obsidian_black', accentColor: '', unitWidth: 0.36, hasDiscAndRemote: false, trayOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Champagne Gold Open Tray',
      values: { colorway: 'champagne_gold', accentColor: '', unitWidth: 0.48, hasDiscAndRemote: true, trayOpen: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Home Cinema',
      values: { colorway: 'obsidian_black', accentColor: '#00E5FF', unitWidth: 0.44, hasDiscAndRemote: true, trayOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Deck Only',
      values: { colorway: 'brushed_silver', accentColor: '#FF9E2C', unitWidth: 0.42, hasDiscAndRemote: false, trayOpen: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'crt_television_retro',
    'dvd_movie_case_stack',
    'hi_fi_bookshelf_speaker',
    'media_console_lowboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'obsidian_black', 'champagne_gold'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.36, 0.48, 0.43);
  const hasDiscAndRemote = options.hasDiscAndRemote !== undefined ? Boolean(options.hasDiscAndRemote) : true;
  const trayOpen = clamp(options.trayOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasDiscAndRemote, trayOpen, nightMode, scale: scaleVal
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
    brushed_silver: { body: '#C4CCD4', trim: '#8E98A4', fascia: '#1D222A', metal: '#DCE4EC', rubber: '#262A30', glow: '#00E5FF', disc: '#9CD6F5' },
    obsidian_black: { body: '#2B3038', trim: '#4A525E', fascia: '#14181F', metal: '#9AA4B2', rubber: '#1C2026', glow: '#38BDF8', disc: '#B6C8F0' },
    champagne_gold: { body: '#C8B896', trim: '#9E8D6C', fascia: '#221E1A', metal: '#E4D4AE', rubber: '#2A2622', glow: '#FF9E2C', disc: '#F0D49E' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const chassisW = unitWidth * S;
  const chassisH = 0.056 * S;
  const chassisD = 0.255 * S;
  const footH = 0.012 * S;
  const fasciaD = 0.026 * S;
  const coreD = chassisD - fasciaD;
  const coreFrontZ = chassisD * 0.5 - fasciaD;
  const fasciaCenterZ = coreFrontZ + fasciaD * 0.5 - 0.004 * S;
  const fasciaFrontZ = fasciaCenterZ + fasciaD * 0.5;
  const fasciaRecessD = 0.014 * S;
  const fasciaBackZ = fasciaFrontZ - fasciaRecessD;
  const topPlateH = 0.006 * S;
  const trayW = Math.min(0.165 * S, chassisW * 0.42);
  const trayFaceH = 0.018 * S;
  const trayDepth = 0.148 * S;
  const trayTravel = 0.126 * S;
  const trayCenterX = -chassisW * 0.23;
  const trayCenterY = footH + chassisH * 0.56;
  const trayClosedZ = fasciaFrontZ - 0.004 * S;
  const trayDiscCenterZ = 0.072 * S;
  const rFoot = 0.020 * S;
  const rDisc = 0.060 * S;
  const rSpindle = 0.0075 * S;
  const rBtn = 0.0062 * S;
  const rRca = 0.0052 * S;
  const vfdW = Math.min(0.118 * S, chassisW * 0.28);
  const vfdH = 0.022 * S;
  const vfdCenterX = chassisW * 0.10;
  const vfdCenterY = footH + chassisH * 0.54;
  const rearIoW = chassisW * 0.78;
  const rearIoH = chassisH * 0.68;
  const rearIoD = 0.014 * S;
  const rearFaceZ = -chassisD * 0.5;
  const remoteW = 0.048 * S;
  const remoteH = 0.015 * S;
  const remoteD = 0.172 * S;
  const remoteX = chassisW * 0.5 + remoteW * 0.5 + 0.056 * S;
  const remoteZ = 0.018 * S;
  const rDpad = 0.014 * S;

  const L = strictLayout({
    S, chassisW, chassisH, chassisD, footH, fasciaD, coreD, coreFrontZ,
    fasciaCenterZ, fasciaFrontZ, fasciaRecessD, fasciaBackZ, topPlateH,
    trayW, trayFaceH, trayDepth, trayTravel, trayCenterX, trayCenterY,
    trayClosedZ, trayDiscCenterZ, rFoot, rDisc, rSpindle, rBtn, rRca,
    vfdW, vfdH, vfdCenterX, vfdCenterY, rearIoW, rearIoH, rearIoD, rearFaceZ,
    remoteW, remoteH, remoteD, remoteX, remoteZ, rDpad
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const bevSeg = Math.max(2, roleProfile.bevelSegments || 2);

  const matBody = makeMat('mat_dvd_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dvd_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.76
  });
  const matFascia = makeMat('mat_dvd_fascia', 'secondary_trim', {
    color: pal.fascia, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.32
  });
  const matMetal = makeMat('mat_dvd_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_dvd_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matGlass = makeMat('mat_dvd_glass', 'glass_clear', {
    color: '#203040', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_dvd_led', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matDisc = makeMat('mat_dvd_disc', 'metal_hardware', {
    color: pal.disc, roughness: 0.10, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIrSensor = makeMat('mat_dvd_ir', 'glass_clear', {
    color: '#3A1018', roughness: 0.12, metalness: 0.18
  });

  const matVfdDecal = makeCanvasDecal('mat_dvd_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#183444';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#5EEAD4';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PLAY', 18, 42, 92);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('01:24:36', 118, 84, w - 136);
    ctx2d.fillStyle = '#94E2FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DVD  CH 04  1080P  DOLBY', 18, h - 18, w - 36);
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTrayLogoDecal = makeCanvasDecal('mat_dvd_tray_logo', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold italic 34px sans-serif';
    ctx2d.fillText('DVD', 16, 40, 108);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('VIDEO · HD-SLIM', 128, 36, w - 144);
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 48);
    ctx2d.lineTo(w - 16, 48);
    ctx2d.stroke();
  }, { width: 256, height: 64, roughness: 0.24, metalness: 0.35 });

  const matRearLabelDecal = makeCanvasDecal('mat_dvd_rear_labels', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#475569';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HDMI OUT', 24, 34, 110);
    ctx2d.fillText('VIDEO', 158, 34, 70);
    ctx2d.fillText('AUDIO L/R', 246, 34, 105);
    ctx2d.fillText('AC 240V~', 384, 34, 110);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.beginPath();
    ctx2d.arc(188, 72, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(258, 72, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EF4444';
    ctx2d.beginPath();
    ctx2d.arc(320, 72, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('MODEL OP3D-SLIM10 · CLASS 1 LASER PRODUCT', 24, h - 14, w - 48);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dvd_body) matByName.mat_dvd_body.color.set(p.body);
    if (matByName.mat_dvd_trim) matByName.mat_dvd_trim.color.set(p.trim);
    if (matByName.mat_dvd_fascia) matByName.mat_dvd_fascia.color.set(p.fascia);
    if (matByName.mat_dvd_metal) matByName.mat_dvd_metal.color.set(p.metal);
    if (matByName.mat_dvd_rubber) matByName.mat_dvd_rubber.color.set(p.rubber);
    if (matByName.mat_dvd_disc) matByName.mat_dvd_disc.color.set(p.disc);
    if (matByName.mat_dvd_led) {
      matByName.mat_dvd_led.color.set(gHex);
      setDayEmissive(matByName.mat_dvd_led, gHex, 0.35);
      setNightEmissive(matByName.mat_dvd_led, gHex, 1.65);
    }
    if (matByName.mat_dvd_vfd_decal) {
      setDayEmissive(matByName.mat_dvd_vfd_decal, gHex, 0.42);
      setNightEmissive(matByName.mat_dvd_vfd_decal, gHex, 1.45);
    }
  });

  // 1. Main Chassis Core & Stepped Top Cover
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.coreD, 0.006 * S, { segments: bevSeg, smoothness: smoothVal }));
  const chassisCore = markNamedPart(makeMesh('dvd_chassis_core', coreGeo, matBody));
  chassisCore.position.set(0, L.footH + L.chassisH * 0.5, -L.fasciaD * 0.5);
  animGroup.add(chassisCore);
  coreGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.022 * S, L.topPlateH, L.coreD - 0.024 * S, 0.002 * S, { segments: 1, smoothness: smoothVal }));
  const topPlate = markNamedPart(makeMesh('dvd_top_cover', topPlateGeo, matTrim));
  topPlate.position.set(0, L.footH + L.chassisH + L.topPlateH * 0.5 - 0.002 * S, -L.fasciaD * 0.5);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  // Top rear cooling louvers (6 ribs on rear-left and rear-right)
  const ventGeo = makeRoundedBox(L.chassisW * 0.32, 0.003 * S, 0.005 * S, 0.001 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const vz = -L.chassisD * 0.5 + 0.026 * S + i * 0.012 * S;
    const ventL = makeMesh(`dvd_top_vent_l_${i + 1}`, ventGeo, matRubber, false);
    ventL.position.set(-L.chassisW * 0.24, L.footH + L.chassisH + L.topPlateH - 0.001 * S, vz);
    animGroup.add(ventL);

    const ventR = makeMesh(`dvd_top_vent_r_${i + 1}`, ventGeo, matRubber, false);
    ventR.position.set(L.chassisW * 0.24, L.footH + L.chassisH + L.topPlateH - 0.001 * S, vz);
    animGroup.add(ventR);
  }
  ventGeo.dispose();

  // 2. Four Vibration-Damping Hi-Fi Isolation Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.003 * S],
    [L.rFoot, L.footH * 0.55],
    [L.rFoot * 0.88, L.footH * 0.65],
    [L.rFoot * 0.88, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 16);
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.98, 0.0018 * S, 6, 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.chassisW * 0.5 - 0.042 * S);
      const fz = sz * (L.chassisD * 0.5 - 0.040 * S);
      const foot = makeMesh(`dvd_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const collar = makeMesh(`dvd_foot_ring_${tag}`, footRingGeo, matMetal, false);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(fx, L.footH * 0.52, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 3. Recessed Smoked-Black Front Fascia
  const fasciaGeo = makeRecessedPanel(
    L.chassisW - 0.008 * S,
    L.chassisH - 0.006 * S,
    L.fasciaD,
    0.005 * S,
    L.fasciaRecessD,
    0.0025 * S,
    { upAxis: '+z' }
  );
  const frontFascia = markNamedPart(makeMesh('dvd_front_fascia', fasciaGeo, matFascia));
  frontFascia.position.set(0, L.footH + L.chassisH * 0.5, L.fasciaCenterZ);
  animGroup.add(frontFascia);
  fasciaGeo.dispose();

  // Chrome accent trim bar along lower front fascia
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.022 * S, 0.0042 * S, 0.006 * S, 0.0012 * S, 1, 2.5));
  const trimBar = markNamedPart(makeMesh('dvd_front_chrome_bar', trimBarGeo, matMetal));
  trimBar.position.set(0, L.footH + 0.009 * S, L.fasciaFrontZ - 0.002 * S);
  animGroup.add(trimBar);
  trimBarGeo.dispose();

  // 4. VFD Digital Display + Clear Smoked Glass Window
  const vfdBackingGeo = makeRoundedBox(L.vfdW, L.vfdH, 0.004 * S, 0.001 * S, 1, 2.4);
  const vfdBacking = makeMesh('dvd_vfd_backing', vfdBackingGeo, matFascia, false);
  vfdBacking.position.set(L.vfdCenterX, L.vfdCenterY, L.fasciaBackZ + 0.003 * S);
  animGroup.add(vfdBacking);
  vfdBackingGeo.dispose();

  mountSurfaceDecal('dvd_vfd_display', vfdBacking, matVfdDecal, [L.vfdW * 0.94, L.vfdH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0015 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW + 0.006 * S, L.vfdH + 0.004 * S, 0.0025 * S, 0.001 * S, 1, 2.4);
  const vfdGlass = markNamedPart(makeMesh('dvd_vfd_glass', vfdGlassGeo, matGlass, false));
  vfdGlass.position.set(L.vfdCenterX, L.vfdCenterY, L.fasciaFrontZ - 0.002 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // 5. Front Right Control Cluster (Power Button + LED Ring + Transport Buttons + IR Window)
  const powerX = L.chassisW * 0.5 - 0.030 * S;
  const ctrlY = L.footH + L.chassisH * 0.56;
  const powerBtnGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.25, 0],
    [L.rBtn * 1.25, 0.009 * S],
    [L.rBtn * 1.05, 0.011 * S],
    [0, 0.011 * S]
  ], 14);
  const powerBtn = markNamedPart(makeMesh('dvd_power_btn', powerBtnGeo, matMetal));
  powerBtn.rotation.x = Math.PI * 0.5;
  powerBtn.position.set(powerX, ctrlY, L.fasciaBackZ + 0.002 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rBtn * 1.38, 0.0016 * S, 6, 16);
  const ledRing = markNamedPart(makeMesh('dvd_power_led_ring', ledRingGeo, matLed, false));
  ledRing.position.set(powerX, ctrlY, L.fasciaBackZ + 0.010 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.0075 * S, 0.011 * S, 0.0018 * S, 1, 2.5));
  const btnNames = ['eject', 'play', 'pause', 'stop', 'skip'];
  const btnStartX = L.vfdCenterX + L.vfdW * 0.5 + 0.016 * S;
  const btnSpan = Math.max(0.052 * S, (powerX - 0.022 * S) - btnStartX);
  for (let i = 0; i < btnNames.length; i++) {
    const bx = btnStartX + (btnSpan * i) / (btnNames.length - 1);
    const btn = makeMesh(`dvd_ctrl_${btnNames[i]}`, btnGeo, matMetal, false);
    btn.position.set(bx, ctrlY, L.fasciaBackZ + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const irGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.006 * S, 0.0018 * S, 1, 2.4);
  const irWindow = makeMesh('dvd_ir_window', irGeo, matIrSensor, false);
  irWindow.position.set(L.vfdCenterX - L.vfdW * 0.5 - 0.014 * S, ctrlY, L.fasciaBackZ + 0.007 * S);
  animGroup.add(irWindow);
  irGeo.dispose();

  // Subtle tray-slot status LED bar
  const slotLedGeo = makeRoundedBox(L.trayW * 0.36, 0.0024 * S, 0.004 * S, 0.0008 * S, 1, 2.2);
  const slotLed = makeMesh('dvd_tray_status_led', slotLedGeo, matLed, false);
  slotLed.position.set(L.trayCenterX, L.trayCenterY + L.trayFaceH * 0.5 + 0.0045 * S, L.fasciaBackZ + 0.008 * S);
  animGroup.add(slotLed);
  slotLedGeo.dispose();

  // 6. Prismatic Sliding Optical Disc Tray (Zeroed Rest Pose + Offset Sink)
  const drawerTrayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayCenterX, L.trayCenterY, L.trayClosedZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayTravel] },
    defaultOpenRatio: trayOpen
  }));
  const drawerTrayOffset = makeOffsetGroup(drawerTrayPivot, 'drawer_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, trayOpen * L.trayTravel]
  });

  const trayBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayFaceH, 0.010 * S, 0.0022 * S, 1, smoothVal));
  const trayBezel = markNamedPart(makeMesh('dvd_tray_bezel', trayBezelGeo, matBody));
  trayBezel.position.set(0, 0, 0);
  drawerTrayOffset.add(trayBezel);
  trayBezelGeo.dispose();

  mountSurfaceDecal('dvd_tray_logo_decal', trayBezel, matTrayLogoDecal, [L.trayW * 0.72, L.trayFaceH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0018 * S,
    parent: drawerTrayOffset
  });

  const traySledGeo = makeRoundedBox(L.trayW - 0.014 * S, 0.006 * S, L.trayDepth, 0.0018 * S, 1, 2.4);
  const traySled = markNamedPart(makeMesh('dvd_tray_sled', traySledGeo, matRubber));
  traySled.position.set(0, -L.trayFaceH * 0.24, -L.trayDepth * 0.5 - 0.002 * S);
  drawerTrayOffset.add(traySled);
  traySledGeo.dispose();

  const trayWellRimGeo = new THREE.TorusGeometry(L.rDisc + 0.003 * S, 0.0024 * S, 6, 24);
  const trayWellRim = makeMesh('dvd_tray_well_rim', trayWellRimGeo, matTrim, false);
  trayWellRim.rotation.x = Math.PI * 0.5;
  trayWellRim.position.set(0, -L.trayFaceH * 0.24 + 0.0032 * S, -L.trayDiscCenterZ);
  drawerTrayOffset.add(trayWellRim);
  trayWellRimGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.4, 0],
    [L.rSpindle * 1.2, 0.003 * S],
    [L.rSpindle, 0.007 * S],
    [L.rSpindle * 0.6, 0.0085 * S],
    [0, 0.0085 * S]
  ], 14);
  const traySpindle = makeMesh('dvd_tray_spindle', spindleGeo, matMetal, false);
  traySpindle.position.set(0, -L.trayFaceH * 0.24 + 0.0025 * S, -L.trayDiscCenterZ);
  drawerTrayOffset.add(traySpindle);
  spindleGeo.dispose();

  // Optional Optical DVD Disc seated in Tray + Companion Slim IR Remote
  if (hasDiscAndRemote) {
    const discGeo = makeLatheProfile([
      [0, 0],
      [L.rDisc, 0],
      [L.rDisc, 0.0022 * S],
      [L.rDisc * 0.97, 0.0026 * S],
      [0, 0.0026 * S]
    ], 28);
    const dvdDisc = markNamedPart(makeMesh('dvd_optical_disc', discGeo, matDisc, false));
    dvdDisc.position.set(0, -L.trayFaceH * 0.24 + 0.0052 * S, -L.trayDiscCenterZ);
    drawerTrayOffset.add(dvdDisc);
    discGeo.dispose();

    const matDiscLabel = makeCanvasDecal('mat_dvd_disc_label', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1E3A8A');
      grad.addColorStop(0.5, '#0284C7');
      grad.addColorStop(1, '#38BDF8');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SPECIAL EDITION', cx, cy - 36, rad * 1.45);
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('DVD · 4.7GB', cx, cy + 56, rad * 1.3);
      ctx2d.fillStyle = '#CBD5E1';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E293B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.14, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('dvd_disc_label_decal', dvdDisc, matDiscLabel, [L.rDisc * 1.82, L.rDisc * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0012 * S,
      parent: drawerTrayOffset
    });

    // Companion Slim IR Remote Control resting beside the player
    const remoteGroup = markNamedPart(makeGroup('dvd_remote_control'));
    remoteGroup.position.set(L.remoteX, 0, L.remoteZ);
    remoteGroup.rotation.y = -0.14;
    animGroup.add(remoteGroup);

    const remoteBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.remoteW, L.remoteH, L.remoteD, 0.004 * S, { segments: 2, smoothness: smoothVal }));
    const remoteBody = makeMesh('dvd_remote_body', remoteBodyGeo, matFascia);
    remoteBody.position.set(0, L.remoteH * 0.5, 0);
    remoteGroup.add(remoteBody);
    remoteBodyGeo.dispose();

    const matRemoteKeys = makeCanvasDecal('mat_dvd_remote_keys', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      // Power red dot
      ctx2d.fillStyle = '#EF4444';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.24, h * 0.08, 12, 0, Math.PI * 2);
      ctx2d.fill();
      // Eject dot
      ctx2d.fillStyle = '#94A3B8';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.76, h * 0.08, 11, 0, Math.PI * 2);
      ctx2d.fill();
      // Numeric 3x4 pad
      ctx2d.fillStyle = '#CBD5E1';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(w * (0.14 + c * 0.26), h * (0.16 + r * 0.075), w * 0.18, h * 0.042);
        }
      }
      // Lower playback transport keys
      ctx2d.fillStyle = '#64748B';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(w * (0.14 + c * 0.26), h * (0.68 + r * 0.08), w * 0.18, h * 0.045);
        }
      }
    }, { width: 128, height: 384, roughness: 0.48, metalness: 0.12, transparent: false });

    mountSurfaceDecal('dvd_remote_keypad', remoteBody, matRemoteKeys, [L.remoteW * 0.80, L.remoteD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0016 * S,
      parent: remoteGroup
    });

    const dpadRingGeo = new THREE.TorusGeometry(L.rDpad, 0.0024 * S, 6, 18);
    const dpadRing = makeMesh('dvd_remote_dpad', dpadRingGeo, matMetal, false);
    dpadRing.rotation.x = Math.PI * 0.5;
    dpadRing.position.set(0, L.remoteH + 0.0018 * S, 0.006 * S);
    remoteGroup.add(dpadRing);
    dpadRingGeo.dispose();

    const okBtnGeo = makeLatheProfile([
      [0, 0],
      [L.rDpad * 0.45, 0],
      [L.rDpad * 0.42, 0.0032 * S],
      [0, 0.0032 * S]
    ], 12);
    const okBtn = makeMesh('dvd_remote_ok_btn', okBtnGeo, matTrim, false);
    okBtn.position.set(0, L.remoteH, 0.006 * S);
    remoteGroup.add(okBtn);
    okBtnGeo.dispose();

    const irBulbGeo = makeLatheProfile([
      [0, 0],
      [0.0035 * S, 0],
      [0.0032 * S, 0.004 * S],
      [0, 0.005 * S]
    ], 10);
    const irBulb = makeMesh('dvd_remote_ir_diode', irBulbGeo, matIrSensor, false);
    irBulb.rotation.x = -Math.PI * 0.5;
    irBulb.position.set(0, L.remoteH * 0.55, -L.remoteD * 0.5);
    remoteGroup.add(irBulb);
    irBulbGeo.dispose();

    addAutoCollider(remoteGroup, {
      name: 'col_dvd_remote',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 7. Rear AV I/O Panel (Back-3/4 Detail: HDMI, 3x RCA Jacks, Optical & AC Power Inlet)
  const rearPanelGeo = makeRecessedPanel(L.rearIoW, L.rearIoH, L.rearIoD, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('dvd_rear_io_panel', rearPanelGeo, matRubber));
  rearPanel.position.set(0, L.footH + L.chassisH * 0.5, L.rearFaceZ - L.rearIoD * 0.5 + 0.005 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('dvd_rear_io_labels', rearPanel, matRearLabelDecal, [L.rearIoW * 0.90, L.rearIoH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0015 * S,
    insideRecess: true,
    recessDepth: 0.006 * S,
    parent: animGroup
  });

  const rearJackZ = L.rearFaceZ - 0.002 * S;
  const rearJackY = L.footH + L.chassisH * 0.44;
  const rcaGeo = makeLatheProfile([
    [0, 0],
    [L.rRca * 1.15, 0],
    [L.rRca * 1.15, 0.004 * S],
    [L.rRca, 0.005 * S],
    [L.rRca, 0.011 * S],
    [0, 0.011 * S]
  ], 12);
  for (const [rIdx, rx] of [[1, -0.022 * S], [2, 0.010 * S], [3, 0.042 * S]]) {
    const rca = makeMesh(`dvd_rear_rca_${rIdx}`, rcaGeo, matMetal, false);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(rx, rearJackY, rearJackZ);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  const hdmiGeo = makeRoundedBox(0.018 * S, 0.0075 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
  const hdmiPort = makeMesh('dvd_rear_hdmi', hdmiGeo, matMetal, false);
  hdmiPort.position.set(-L.rearIoW * 0.34, rearJackY, rearJackZ - 0.003 * S);
  animGroup.add(hdmiPort);
  hdmiGeo.dispose();

  const acGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const acInlet = makeMesh('dvd_rear_ac_inlet', acGeo, matFascia, false);
  acInlet.position.set(L.rearIoW * 0.34, rearJackY, rearJackZ - 0.003 * S);
  animGroup.add(acInlet);
  acGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.footH + L.chassisH + L.topPlateH - 0.002 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerTrayOffset, [0, -L.trayFaceH * 0.24 + 0.008 * S, -L.trayDiscCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, rearJackY, L.rearFaceZ - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(chassisCore, {
    name: 'col_dvd_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(traySled, {
    name: 'col_dvd_tray',
    type: 'box',
    parentNode: drawerTrayOffset,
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