// Asset: retro_tube_tv | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized retro CRT television with recessed bezel, glowing phosphor screen, rotary dials, and articulated rabbit-ear antennas.

export const meta = {
  id: 'retro_tube_tv',
  name: 'Retro Tube TV',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'interactive_controls', 'emissive_screen', 'customizable_colorway'],
  sceneTags: ['retro', 'tv', 'crt', 'television', 'electronics', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of TV cabinet for stacking VHS tapes, remotes, or small figurines',
    rear_av_port: 'Rear composite AV and coaxial input bay for cables or game consoles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_70s',
      options: ['walnut_70s', 'beige_80s', 'charcoal_trinitron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStandLegs: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '70s Walnut Console TV',
      values: { colorway: 'walnut_70s', accentColor: '', cabinetWidth: 0.62, hasRabbitEars: true, hasStandLegs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Portable Tabletop CRT',
      values: { colorway: 'beige_80s', accentColor: '', cabinetWidth: 0.48, hasRabbitEars: false, hasStandLegs: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deluxe Living Room Set',
      values: { colorway: 'walnut_70s', accentColor: '#FF9E2C', cabinetWidth: 0.78, hasRabbitEars: true, hasStandLegs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast CRT',
      values: { colorway: 'charcoal_trinitron', accentColor: '#00E5FF', cabinetWidth: 0.66, hasRabbitEars: true, hasStandLegs: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Studio Monitor',
      values: { colorway: 'charcoal_trinitron', accentColor: '#3FB950', cabinetWidth: 0.56, hasRabbitEars: false, hasStandLegs: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vhs_cassette_deck',
    'retro_game_console',
    'crt_tv_stand',
    'vintage_remote_control'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_70s', 'beige_80s', 'charcoal_trinitron'], 'walnut_70s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.48, 0.78, 0.62);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const hasStandLegs = options.hasStandLegs !== undefined ? Boolean(options.hasStandLegs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasRabbitEars, hasStandLegs, nightMode, scale: scaleVal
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
    walnut_70s:         { cabinet: '#8B5630', bezel: '#3A3E46', trim: '#D4A24C', dial: '#2B2F36', cloth: '#4A3B2E', accent: '#E0483E', led: '#FF9E2C' },
    beige_80s:          { cabinet: '#D8CEBA', bezel: '#4E535C', trim: '#B8C4D0', dial: '#353A42', cloth: '#5A554C', accent: '#D65A31', led: '#3FB950' },
    charcoal_trinitron: { cabinet: '#363C45', bezel: '#23272E', trim: '#AEB8C4', dial: '#1B1E24', cloth: '#2C3038', accent: '#2F6FD6', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_70s;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.46 * S;
  const cabD = 0.30 * S;
  const baseY = hasStandLegs ? 0.16 * S : 0.028 * S;
  const cabCenterY = baseY + cabH * 0.5;
  const cabTopY = baseY + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabBackZ = -cabD * 0.5;

  const bezelW = cabW * 0.68;
  const bezelH = cabH * 0.80;
  const bezelD = 0.046 * S;
  const screenCenterX = -cabW * 0.115;
  const screenCenterY = cabCenterY + 0.012 * S;
  const innerScreenW = bezelW - 0.062 * S;
  const innerScreenH = bezelH - 0.062 * S;

  const ctrlW = cabW * 0.21;
  const ctrlH = bezelH;
  const ctrlCenterX = cabW * 0.355;

  const rearHumpW = cabW * 0.78;
  const rearHumpH = cabH * 0.76;
  const rearHumpD = 0.18 * S;
  const rearHumpBackZ = cabBackZ - rearHumpD + 0.020 * S;
  const avBayX = -cabW * 0.24;
  const avBayY = baseY + 0.085 * S;

  const rDialCh = Math.min(ctrlW * 0.34, 0.036 * S);
  const rDialVol = rDialCh * 0.84;
  const rFoot = 0.024 * S;
  const rLegTop = 0.018 * S;
  const rLegBot = 0.011 * S;
  const rAntennaRod = 0.0055 * S;
  const rLoop = 0.068 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, baseY, cabCenterY, cabTopY, cabFrontZ, cabBackZ,
    bezelW, bezelH, bezelD, screenCenterX, screenCenterY, innerScreenW, innerScreenH,
    ctrlW, ctrlH, ctrlCenterX,
    rearHumpW, rearHumpH, rearHumpD, rearHumpBackZ, avBayX, avBayY,
    rDialCh, rDialVol, rFoot, rLegTop, rLegBot, rAntennaRod, rLoop
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

  const matCabinet = makeMat('mat_tv_cabinet', 'wood_natural', {
    color: pal.cabinet, roughness: 0.72, metalness: 0.03,
    microKind: colorway === 'walnut_70s' ? 'wood' : 'panel_lines'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.56, metalness: 0.08,
    microKind: 'panel_lines'
  });
  const matCloth = makeMat('mat_tv_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDialDark = makeMat('mat_tv_dial_dark', 'metal_hardware', {
    color: pal.dial, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.74,
    microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_tv_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#E5E5E5', '#E8D638', '#33D4E5', '#3CC94B', '#D63AC9', '#D93B3B', '#2F5FE0'];
    const bw = w / bars.length;
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(i * bw, 0, bw + 1, h * 0.70);
    }
    const subBars = ['#2F5FE0', '#181B20', '#D63AC9', '#181B20', '#33D4E5', '#181B20', '#E5E5E5'];
    for (let i = 0; i < subBars.length; i++) {
      ctx2d.fillStyle = subBars[i];
      ctx2d.fillRect(i * bw, h * 0.70, bw + 1, h * 0.10);
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
    ctx2d.fillStyle = '#0D2A4A';
    ctx2d.fillRect(0, h * 0.80, w * 0.22, h * 0.20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(w * 0.22, h * 0.80, w * 0.20, h * 0.20);
    ctx2d.fillStyle = '#36165A';
    ctx2d.fillRect(w * 0.42, h * 0.80, w * 0.18, h * 0.20);

    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.22, w * 0.5, h * 0.5, w * 0.64);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, 'rgba(8, 12, 18, 0.52)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(12, 18, 24, 0.72)';
    ctx2d.fillRect(w * 0.66, h * 0.06, w * 0.28, h * 0.13);
    ctx2d.fillStyle = '#4FFFB0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH 03', w * 0.80, h * 0.128, w * 0.24);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.88 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.88
  });

  const matRearLabel = makeCanvasDecal('mat_tv_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E3D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#262A30';
    ctx2d.fillRect(12, 12, w - 24, 28);
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLID STATE COLOR TV', w * 0.5, 26, w - 34);
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('MODEL RT-78 · AC 120V 60HZ', w * 0.5, 62, w - 30);
    ctx2d.fillStyle = '#B83227';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE CRT', w * 0.5, 90, w - 30);
    ctx2d.fillStyle = '#262A30';
    ctx2d.fillRect(28, 106, w - 56, 8);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_70s;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_cabinet) matByName.mat_tv_cabinet.color.set(p.cabinet);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.trim);
    if (matByName.mat_tv_dial_dark) matByName.mat_tv_dial_dark.color.set(p.dial);
    if (matByName.mat_tv_cloth) matByName.mat_tv_cloth.color.set(p.cloth);
    if (matByName.mat_tv_accent) matByName.mat_tv_accent.color.set(p.accent);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_tv_screen_decal, '#FFFFFF', 0.88);
    }
  });

  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.98
  });
  const cabinetMesh = markNamedPart(makeMesh('tv_cabinet_body', cabGeo, matCabinet));
  cabinetMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabinetMesh);
  cabGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.032 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const topTrim = makeMesh('tv_front_trim_top', trimRailGeo, matChrome);
  topTrim.position.set(0, L.cabTopY - 0.018 * S, L.cabFrontZ + 0.006 * S);
  animGroup.add(topTrim);
  const botTrim = makeMesh('tv_front_trim_bot', trimRailGeo, matChrome);
  botTrim.position.set(0, L.baseY + 0.018 * S, L.cabFrontZ + 0.006 * S);
  animGroup.add(botTrim);
  trimRailGeo.dispose();

  const bezelGeo = makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('tv_front_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(L.screenCenterX, L.screenCenterY, L.cabFrontZ + 0.012 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.innerScreenW, L.innerScreenH, 0.014 * S, 0.006 * S, 1, 2.4);
  const screenBackMesh = markNamedPart(makeMesh('tv_crt_screen_backing', screenBackGeo, matDialDark));
  screenBackMesh.position.set(L.screenCenterX, L.screenCenterY, L.cabFrontZ + 0.016 * S);
  animGroup.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('tv_crt_screen_face', screenBackMesh, matScreenDecal, [L.innerScreenW * 0.96, L.innerScreenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerScreenW * 0.98, L.innerScreenH * 0.98, 0.008 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('tv_crt_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenCenterX, L.screenCenterY, L.cabFrontZ + 0.033 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const badgeMesh = makeMesh('tv_brand_badge', badgeGeo, matChrome);
  badgeMesh.position.set(L.screenCenterX, L.baseY + 0.038 * S, L.cabFrontZ + 0.008 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const ctrlGeo = makeRoundedBox(L.ctrlW, L.ctrlH, 0.024 * S, 0.008 * S, 1, 2.6);
  const ctrlMesh = markNamedPart(makeMesh('tv_control_panel', ctrlGeo, matBezel));
  ctrlMesh.position.set(L.ctrlCenterX, L.screenCenterY, L.cabFrontZ + 0.004 * S);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const chSkirtGeo = makeLatheProfile([
    [0, 0], [L.rDialCh * 1.12, 0], [L.rDialCh * 1.10, 0.008 * S],
    [L.rDialCh * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 16);
  chSkirtGeo.rotateX(Math.PI * 0.5);
  const chKnobGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rDialCh * 0.88, 0.008 * S], [L.rDialCh * 0.84, 0.028 * S],
    [L.rDialCh * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 14);
  chKnobGeo.rotateX(Math.PI * 0.5);
  const chFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.rDialCh * 1.48, 0.016 * S, 0.003 * S, 1, 2.6));

  const dialChPivot = markNamedPart(mountPivotAtLocal('dial_channel_pivot', animGroup, [L.ctrlCenterX, L.screenCenterY + L.ctrlH * 0.28, L.cabFrontZ + 0.016 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dialChOffset = makeOffsetGroup(dialChPivot, 'dial_channel_offset', { rot: [0, 0, -0.45] });
  dialChOffset.add(makeMesh('tv_dial_ch_skirt', chSkirtGeo, matChrome));
  dialChOffset.add(makeMesh('tv_dial_ch_body', chKnobGeo, matDialDark));
  const chFin = makeMesh('tv_dial_ch_fin', chFinGeo, matChrome);
  chFin.position.set(0, 0, 0.031 * S);
  dialChOffset.add(chFin);
  chSkirtGeo.dispose(); chKnobGeo.dispose(); chFinGeo.dispose();

  const volSkirtGeo = makeLatheProfile([
    [0, 0], [L.rDialVol * 1.12, 0], [L.rDialVol * 1.08, 0.008 * S],
    [L.rDialVol * 0.94, 0.010 * S], [0, 0.010 * S]
  ], 16);
  volSkirtGeo.rotateX(Math.PI * 0.5);
  const volKnobGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rDialVol * 0.88, 0.008 * S], [L.rDialVol * 0.82, 0.025 * S],
    [L.rDialVol * 0.70, 0.029 * S], [0, 0.029 * S]
  ], 14);
  volKnobGeo.rotateX(Math.PI * 0.5);
  const volFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rDialVol * 1.40, 0.014 * S, 0.003 * S, 1, 2.6));

  const dialVolPivot = markNamedPart(mountPivotAtLocal('dial_volume_pivot', animGroup, [L.ctrlCenterX, L.screenCenterY + L.ctrlH * 0.04, L.cabFrontZ + 0.016 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const dialVolOffset = makeOffsetGroup(dialVolPivot, 'dial_volume_offset', { rot: [0, 0, 0.55] });
  dialVolOffset.add(makeMesh('tv_dial_vol_skirt', volSkirtGeo, matChrome));
  dialVolOffset.add(makeMesh('tv_dial_vol_body', volKnobGeo, matDialDark));
  const volFin = makeMesh('tv_dial_vol_fin', volFinGeo, matChrome);
  volFin.position.set(0, 0, 0.028 * S);
  dialVolOffset.add(volFin);
  volSkirtGeo.dispose(); volKnobGeo.dispose(); volFinGeo.dispose();

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const pwrBtn = markNamedPart(makeMesh('tv_power_button', pwrBtnGeo, matAccent));
  pwrBtn.position.set(L.ctrlCenterX - 0.018 * S, L.screenCenterY - L.ctrlH * 0.13, L.cabFrontZ + 0.019 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const pwrLedGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const pwrLed = markNamedPart(makeMesh('tv_power_led', pwrLedGeo, matLed, false));
  pwrLed.position.set(L.ctrlCenterX + 0.022 * S, L.screenCenterY - L.ctrlH * 0.13, L.cabFrontZ + 0.018 * S);
  animGroup.add(pwrLed);
  pwrLedGeo.dispose();

  const chWindowGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const chWindow = makeMesh('tv_channel_indicator', chWindowGeo, matLed, false);
  chWindow.position.set(L.ctrlCenterX, L.screenCenterY + L.ctrlH * 0.42, L.cabFrontZ + 0.016 * S);
  animGroup.add(chWindow);
  chWindowGeo.dispose();

  const spkW = L.ctrlW * 0.78;
  const spkH = L.ctrlH * 0.25;
  const spkBackGeo = makeRoundedBox(spkW, spkH, 0.010 * S, 0.003 * S, 1, 2.4);
  const spkBack = markNamedPart(makeMesh('tv_speaker_backing', spkBackGeo, matCloth));
  spkBack.position.set(L.ctrlCenterX, L.screenCenterY - L.ctrlH * 0.32, L.cabFrontZ + 0.015 * S);
  animGroup.add(spkBack);
  spkBackGeo.dispose();

  const slatGeo = makeRoundedBox(spkW * 0.96, 0.0065 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const sy = (L.screenCenterY - L.ctrlH * 0.32) + ((i - 2) * spkH * 0.19);
    const slat = makeMesh(`tv_speaker_slat_${i + 1}`, slatGeo, matBezel);
    slat.position.set(L.ctrlCenterX, sy, L.cabFrontZ + 0.021 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const gripGeo = makeRecessedPanel(0.024 * S, 0.044 * S, 0.11 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
  const gripGeoL = makeRecessedPanel(0.024 * S, 0.044 * S, 0.11 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' });
  const gripPos = makeMesh('tv_side_grip_l', gripGeo, matBezel);
  gripPos.position.set(L.cabW * 0.5 + 0.004 * S, L.cabCenterY + 0.04 * S, 0);
  animGroup.add(gripPos);
  const gripNeg = makeMesh('tv_side_grip_r', gripGeoL, matBezel);
  gripNeg.position.set(-L.cabW * 0.5 - 0.004 * S, L.cabCenterY + 0.04 * S, 0);
  animGroup.add(gripNeg);
  gripGeo.dispose(); gripGeoL.dispose();

  const rearHumpGeo = makeRoundedBox(L.rearHumpW, L.rearHumpD, L.rearHumpH, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.68, taperAnchor: 'bottom'
  });
  const rearHumpMesh = markNamedPart(makeMesh('tv_rear_crt_housing', rearHumpGeo, matBezel));
  rearHumpMesh.rotation.x = -Math.PI * 0.5;
  rearHumpMesh.position.set(0, L.cabCenterY + 0.010 * S, L.cabBackZ - L.rearHumpD * 0.5 + 0.020 * S);
  animGroup.add(rearHumpMesh);
  rearHumpGeo.dispose();

  const neckCapGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.060 * S, 0.016 * S, 2, 2.3);
  const neckCap = markNamedPart(makeMesh('tv_crt_neck_cap', neckCapGeo, matDialDark));
  neckCap.position.set(0, L.cabCenterY + 0.010 * S, L.rearHumpBackZ - 0.018 * S);
  animGroup.add(neckCap);
  neckCapGeo.dispose();

  const ventGeo = makeRoundedBox(L.rearHumpW * 0.56, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const vz = L.cabBackZ - 0.028 * S - i * 0.028 * S;
    const vy = L.cabCenterY + L.rearHumpH * 0.44 - i * 0.014 * S;
    const vent = makeMesh(`tv_rear_vent_${i + 1}`, ventGeo, matDialDark);
    vent.position.set(0, vy, vz);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const avBayGeo = makeRoundedBox(0.13 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const avBay = markNamedPart(makeMesh('tv_rear_av_bay', avBayGeo, matDialDark));
  avBay.position.set(L.avBayX, L.avBayY, L.cabBackZ - 0.006 * S);
  animGroup.add(avBay);
  avBayGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.014 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  rcaGeo.rotateX(-Math.PI * 0.5);
  const rcaMats = [matAccent, matChrome, matLed];
  for (let i = 0; i < 3; i++) {
    const rca = makeMesh(`tv_rear_rca_${i + 1}`, rcaGeo, rcaMats[i]);
    rca.position.set(L.avBayX - 0.036 * S + i * 0.024 * S, L.avBayY, L.cabBackZ - 0.015 * S);
    animGroup.add(rca);
  }
  const coax = makeMesh('tv_rear_coax', rcaGeo, matChrome);
  coax.position.set(L.avBayX + 0.038 * S, L.avBayY, L.cabBackZ - 0.015 * S);
  animGroup.add(coax);
  rcaGeo.dispose();

  const cordReliefGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.010 * S, 0.032 * S], [0.007 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  cordReliefGeo.rotateX(-Math.PI * 0.5);
  const cordRelief = makeMesh('tv_power_cord_relief', cordReliefGeo, matDialDark);
  cordRelief.position.set(L.cabW * 0.24, L.avBayY, L.cabBackZ - 0.004 * S);
  animGroup.add(cordRelief);
  cordReliefGeo.dispose();

  mountSurfaceDecal('tv_rear_spec_label', cabinetMesh, matRearLabel, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [L.cabW * 0.24, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasStandLegs) {
    const bracketGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.005 * S, 1, 2.6);
    const glideGeo = makeLatheProfile([
      [0, 0], [L.rLegBot * 1.35, 0], [L.rLegBot * 1.25, 0.022 * S], [L.rLegBot * 1.05, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const topX = sx * (L.cabW * 0.36);
        const topZ = sz * (L.cabD * 0.34);
        const botX = sx * (L.cabW * 0.43);
        const botZ = sz * (L.cabD * 0.42);

        const bracket = makeMesh(`tv_leg_bracket_${tag}`, bracketGeo, matDialDark);
        bracket.position.set(topX, L.baseY + 0.004 * S, topZ);
        animGroup.add(bracket);

        makeStrutBetween(
          `tv_stand_leg_${tag}`,
          [topX, L.baseY + 0.006 * S, topZ],
          [botX, 0.022 * S, botZ],
          [L.rLegTop, L.rLegBot],
          matCabinet,
          { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );

        const glide = makeMesh(`tv_leg_ferrule_${tag}`, glideGeo, matChrome);
        glide.position.set(botX, 0, botZ);
        animGroup.add(glide);
      }
    }
    bracketGeo.dispose(); glideGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.baseY * 0.65],
      [L.rFoot * 1.08, L.baseY + 0.012 * S], [0, L.baseY + 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tv_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCloth);
        foot.position.set(sx * (L.cabW * 0.38), 0, sz * (L.cabD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  if (hasRabbitEars) {
    const antBaseGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.095 * S, 0.012 * S, 2, 2.4);
    const antBase = markNamedPart(makeMesh('tv_antenna_base', antBaseGeo, matBezel));
    antBase.position.set(0.03 * S, L.cabTopY + 0.010 * S, -0.02 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antDialGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const antDial = makeMesh('tv_antenna_selector', antDialGeo, matChrome);
    antDial.position.set(0.03 * S, L.cabTopY + 0.026 * S, 0.008 * S);
    animGroup.add(antDial);
    antDialGeo.dispose();

    const swivelGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const rodLowerGeo = makeLatheProfile([
      [0, 0], [L.rAntennaRod * 1.15, 0], [L.rAntennaRod * 0.95, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const rodUpperGeo = makeLatheProfile([
      [0, 0.13 * S], [L.rAntennaRod * 0.72, 0.13 * S], [L.rAntennaRod * 0.55, 0.28 * S], [0, 0.28 * S]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);

    for (const [side, sx, zRot, xRot] of [['l', 1, -0.46, -0.14], ['r', -1, 0.56, -0.10]]) {
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [0.03 * S + sx * 0.036 * S, L.cabTopY + 0.026 * S, -0.028 * S], {
        role: 'antenna_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-65, 65] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [xRot, 0, zRot] });
      antOffset.add(makeMesh(`tv_antenna_swivel_${side}`, swivelGeo, matChrome));
      antOffset.add(makeMesh(`tv_antenna_rod_low_${side}`, rodLowerGeo, matChrome));
      antOffset.add(makeMesh(`tv_antenna_rod_hi_${side}`, rodUpperGeo, matChrome));
      const tip = makeMesh(`tv_antenna_tip_${side}`, tipGeo, matAccent);
      tip.position.set(0, 0.285 * S, 0);
      antOffset.add(tip);
    }
    swivelGeo.dispose(); rodLowerGeo.dispose(); rodUpperGeo.dispose(); tipGeo.dispose();

    const uhfStemGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.007 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    const uhfStem = makeMesh('tv_uhf_stem', uhfStemGeo, matDialDark);
    uhfStem.position.set(0.03 * S, L.cabTopY + 0.024 * S, -0.052 * S);
    animGroup.add(uhfStem);
    uhfStemGeo.dispose();

    const uhfLoopGeo = new THREE.TorusGeometry(L.rLoop, 0.0065 * S, 8, 22);
    const uhfLoop = markNamedPart(makeMesh('tv_uhf_loop', uhfLoopGeo, matChrome));
    uhfLoop.position.set(0.03 * S, L.cabTopY + 0.062 * S + L.rLoop, -0.056 * S);
    uhfLoop.rotation.set(-0.22, 0.12, 0);
    animGroup.add(uhfLoop);
    uhfLoopGeo.dispose();
  }

  addSocket('top_stack', animGroup, [hasRabbitEars ? -L.cabW * 0.24 : 0, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rear_av_port', animGroup, [L.avBayX, L.avBayY, L.cabBackZ - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(cabinetMesh, {
    name: 'col_tv_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rearHumpMesh, {
    name: 'col_tv_rear_crt',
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