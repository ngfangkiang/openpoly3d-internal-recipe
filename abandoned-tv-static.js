// Asset: abandoned_tv_static | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'abandoned_tv_static',
  name: 'Abandoned Static CRT TV',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'emissive_screen', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'tv', 'static', 'abandoned', 'vintage', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the CRT cabinet for stacking VHS tapes, plants, or props',
    interior_socket: 'Inside the recessed front tuning bay behind the hinged service door'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dusty_woodgrain',
      options: ['dusty_woodgrain', 'charcoal_arcade', 'bleached_hospital']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasRabbitEars: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dusty Woodgrain CRT',
      values: { colorway: 'dusty_woodgrain', accentColor: '', cabinetWidth: 0.78, hasRabbitEars: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Monitor',
      values: { colorway: 'charcoal_arcade', accentColor: '', cabinetWidth: 0.58, hasRabbitEars: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Console Broadcast TV',
      values: { colorway: 'dusty_woodgrain', accentColor: '', cabinetWidth: 1.04, hasRabbitEars: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ghost Static',
      values: { colorway: 'charcoal_arcade', accentColor: '#00E5FF', cabinetWidth: 0.82, hasRabbitEars: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bleached Ward Monitor',
      values: { colorway: 'bleached_hospital', accentColor: '#FF9E2C', cabinetWidth: 0.94, hasRabbitEars: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'abandoned_vhs_player',
    'stacked_vhs_cassettes',
    'retro_boombox_radio',
    'cracked_arcade_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dusty_woodgrain', 'charcoal_arcade', 'bleached_hospital'], 'dusty_woodgrain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 1.04, 0.78);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasRabbitEars, openAmount, nightMode, scale: scaleVal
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
    dusty_woodgrain:   { cabinet: '#7C5335', bezel: '#373C44', dark: '#23272E', chrome: '#B8C4D0', brass: '#CFA052', tape: '#A69D88', glow: '#9FE8FF', led: '#FF4B3E' },
    charcoal_arcade:   { cabinet: '#3D434D', bezel: '#272C34', dark: '#1C2026', chrome: '#AEB9C6', brass: '#C49448', tape: '#8C897E', glow: '#00E5FF', led: '#FF9E2C' },
    bleached_hospital: { cabinet: '#B8B3A2', bezel: '#5B6168', dark: '#2E333A', chrome: '#C6CFD8', brass: '#C7A35B', tape: '#8B8575', glow: '#BCEFD6', led: '#FF5B4D' }
  };
  const pal = PALETTES[colorway] || PALETTES.dusty_woodgrain;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.60 * S;
  const cabD = 0.46 * S;
  const footH = 0.046 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const frontZ = cabD * 0.5;
  const rearD = 0.19 * S;
  const ctrlW = Math.max(0.16 * S, cabW * 0.255);
  const screenBayW = cabW - ctrlW - 0.068 * S;
  const screenBayH = cabH - 0.092 * S;
  const screenCenterX = -cabW * 0.5 + 0.034 * S + screenBayW * 0.5;
  const ctrlCenterX = cabW * 0.5 - 0.024 * S - ctrlW * 0.5;
  const bayH = 0.145 * S;
  const bayW = ctrlW - 0.018 * S;
  const bayY = footH + 0.052 * S + bayH * 0.5;
  const rFoot = 0.036 * S;
  const rDial = Math.min(0.036 * S, ctrlW * 0.24);
  const rAntBase = 0.052 * S;
  const rAntTip = 0.012 * S;
  const rCord = 0.009 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabCenterY, cabTopY, frontZ, rearD,
    ctrlW, screenBayW, screenBayH, screenCenterX, ctrlCenterX,
    bayW, bayH, bayY, rFoot, rDial, rAntBase, rAntTip, rCord, hasRabbitEars
  });

  const matCabinet = makeMat('mat_tv_cabinet', colorway === 'dusty_woodgrain' ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: colorway === 'dusty_woodgrain' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matBezel = makeMat('mat_tv_bezel', 'primary_surface', {
    color: pal.bezel, roughness: 0.54, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tv_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matTape = makeMat('mat_tv_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#D8F2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStatic = makeCanvasDecal('mat_tv_static_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E24';
    ctx2d.fillRect(0, 0, w, h);

    const cell = 8;
    let s = 1337;
    const nextRand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };

    for (let y = 0; y < h; y += cell) {
      const bandShift = (y > h * 0.34 && y < h * 0.44) ? 55 : ((y > h * 0.72 && y < h * 0.77) ? 42 : 0);
      for (let x = 0; x < w; x += cell) {
        const v = Math.min(255, Math.floor(38 + nextRand() * 192 + bandShift));
        const b = Math.min(255, Math.floor(v * 1.06));
        ctx2d.fillStyle = `rgb(${Math.floor(v * 0.92)},${v},${b})`;
        ctx2d.fillRect(x, y, cell, cell);
      }
    }

    ctx2d.fillStyle = 'rgba(10, 14, 18, 0.32)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.fillRect(0, h * 0.36, w, 18);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx2d.fillRect(0, h * 0.39, w, 5);

    ctx2d.fillStyle = 'rgba(10, 18, 16, 0.62)';
    ctx2d.fillRect(26, 26, 174, 44);
    ctx2d.fillStyle = '#7DFF9E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH 03', 38, 49, 150);

    ctx2d.fillStyle = 'rgba(10, 14, 18, 0.68)';
    ctx2d.fillRect(w * 0.18, h * 0.78, w * 0.64, 46);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO SIGNAL', w * 0.5, h * 0.78 + 23, w * 0.58);

    ctx2d.strokeStyle = 'rgba(20, 26, 32, 0.75)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.76, 0);
    ctx2d.lineTo(w * 0.68, h * 0.22);
    ctx2d.lineTo(w * 0.73, h * 0.36);
    ctx2d.moveTo(w * 0.68, h * 0.22);
    ctx2d.lineTo(w * 0.56, h * 0.29);
    ctx2d.stroke();

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.26, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(8,10,14,0.68)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
  }, {
    width: 512,
    height: 384,
    roughness: 0.18,
    metalness: 0.06,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matAssetTag = makeCanvasDecal('mat_tv_asset_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9C79B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#332C22';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A2520';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04-B', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#8C2D2D';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('OUT OF SERVICE', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dusty_woodgrain;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_cabinet) matByName.mat_tv_cabinet.color.set(p.cabinet);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.dark);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_brass) matByName.mat_tv_brass.color.set(p.brass);
    if (matByName.mat_tv_tape) matByName.mat_tv_tape.color.set(p.tape);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_static_screen) {
      setDayEmissive(matByName.mat_tv_static_screen, gHex, 0.24);
      setNightEmissive(matByName.mat_tv_static_screen, gHex, 1.25);
    }
  });

  // ---- Primary Massing: Main Cabinet & Rear CRT Shroud ----
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.96
  });
  const cabMesh = markNamedPart(makeMesh('tv_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const rearGeo = makeRoundedBox(L.cabW * 0.64, L.cabH * 0.62, L.rearD + 0.04 * S, 0.032 * S, {
    segments: 2, smoothness: 2.35, taper: 0.84
  });
  const rearMesh = markNamedPart(makeMesh('tv_crt_rear_shroud', rearGeo, matBezel));
  rearMesh.position.set(0, L.cabCenterY + 0.015 * S, -L.cabD * 0.5 - L.rearD * 0.5 + 0.02 * S);
  animGroup.add(rearMesh);
  rearGeo.dispose();

  // ---- 4 Chunky Rubber Feet ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.82, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tv_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Front CRT Recessed Bezel, Static Display & Glossy Tube Glass ----
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenBayW, L.screenBayH, 0.068 * S, 0.038 * S, 0.044 * S, 0.012 * S, { face: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('tv_screen_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(L.screenCenterX, L.cabCenterY, L.frontZ + 0.020 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const innerW = L.screenBayW - 0.088 * S;
  const innerH = L.screenBayH - 0.088 * S;
  const screenBackGeo = makeRoundedBox(innerW, innerH, 0.014 * S, 0.008 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('tv_crt_screen_backing', screenBackGeo, matDark));
  screenBack.position.set(L.screenCenterX, L.cabCenterY, L.frontZ + 0.017 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('tv_static_display', screenBack, matStatic, [innerW * 0.96, innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crtGlassGeo = makeCurvedPatch(innerW * 0.97, innerH * 0.97, 0.008 * S, 0.16, 0.14, { segX: 8, segY: 6 });
  const crtGlass = markNamedPart(makeMesh('tv_crt_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(L.screenCenterX, L.cabCenterY, L.frontZ + 0.038 * S);
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // ---- Front Right Control Strip: Dials, Speaker Louvers, Power LED & Hinged Tuner Bay ----
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.screenBayH, 0.028 * S, 0.010 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('tv_control_fascia', fasciaGeo, matBezel));
  fasciaMesh.position.set(L.ctrlCenterX, L.cabCenterY, L.frontZ + 0.006 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const dialCollarGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.12, 0.012 * S], [L.rDial * 0.98, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 0.96, 0.024 * S], [L.rDial * 0.84, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 1.55, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.5));

  const upperDialY = L.cabTopY - 0.115 * S;
  const lowerDialY = upperDialY - L.rDial * 2.55;

  const dialChPivot = markNamedPart(mountPivotAtLocal('dial_ch_pivot', animGroup, [L.ctrlCenterX, upperDialY, L.frontZ + 0.020 * S], {
    role: 'channel_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dialChOffset = makeOffsetGroup(dialChPivot, 'dial_ch_offset', { rot: [0, 0, 0.42] });

  const chCollar = makeMesh('tv_dial_vhf_collar', dialCollarGeo, matChrome);
  chCollar.rotation.x = Math.PI / 2;
  chCollar.position.set(L.ctrlCenterX, upperDialY, L.frontZ + 0.016 * S);
  animGroup.add(chCollar);

  const chKnob = makeMesh('tv_dial_vhf_knob', dialKnobGeo, matDark);
  chKnob.rotation.x = Math.PI / 2;
  dialChOffset.add(chKnob);
  const chBar = makeMesh('tv_dial_vhf_bar', dialBarGeo, matBrass);
  chBar.position.set(0, 0, 0.031 * S);
  dialChOffset.add(chBar);

  const uhfCollar = makeMesh('tv_dial_uhf_collar', dialCollarGeo, matChrome);
  uhfCollar.rotation.x = Math.PI / 2;
  uhfCollar.position.set(L.ctrlCenterX, lowerDialY, L.frontZ + 0.016 * S);
  animGroup.add(uhfCollar);
  const uhfKnob = makeMesh('tv_dial_uhf_knob', dialKnobGeo, matDark);
  uhfKnob.rotation.x = Math.PI / 2;
  uhfKnob.position.set(L.ctrlCenterX, lowerDialY, L.frontZ + 0.020 * S);
  animGroup.add(uhfKnob);
  const uhfBar = makeMesh('tv_dial_uhf_bar', dialBarGeo, matChrome);
  uhfBar.position.set(L.ctrlCenterX, lowerDialY, L.frontZ + 0.051 * S);
  uhfBar.rotation.z = -0.68;
  animGroup.add(uhfBar);

  dialCollarGeo.dispose(); dialKnobGeo.dispose(); dialBarGeo.dispose();

  // ---- Power Button & Glowing Status LED ----
  const pwrY = lowerDialY - L.rDial * 1.95;
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const pwrBtn = makeMesh('tv_power_button', pwrBtnGeo, matChrome);
  pwrBtn.position.set(L.ctrlCenterX - L.ctrlW * 0.18, pwrY, L.frontZ + 0.022 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('tv_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.ctrlCenterX + L.ctrlW * 0.22, pwrY, L.frontZ + 0.022 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // ---- Speaker Grille Louvers ----
  const spkSlatGeo = makeRoundedBox(L.ctrlW * 0.78, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const spkTopY = pwrY - 0.036 * S;
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`tv_speaker_slat_${i + 1}`, spkSlatGeo, matDark);
    slat.position.set(L.ctrlCenterX, spkTopY - i * 0.016 * S, L.frontZ + 0.021 * S);
    animGroup.add(slat);
  }
  spkSlatGeo.dispose();

  // ---- Recessed Front Tuning Bay & Hinged Access Door (door_l_pivot) ----
  const tunerBayGeo = makeRecessedPanel(L.bayW, L.bayH, 0.044 * S, 0.016 * S, 0.028 * S, 0.006 * S, { face: '+z' });
  const tunerBay = markNamedPart(makeMesh('tv_tuner_recess_bay', tunerBayGeo, matDark));
  tunerBay.position.set(L.ctrlCenterX, L.bayY, L.frontZ + 0.016 * S);
  animGroup.add(tunerBay);
  tunerBayGeo.dispose();

  const trimpotGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 10);
  for (const [idx, ox] of [[-1, -L.bayW * 0.24], [0, 0], [1, L.bayW * 0.24]]) {
    const pot = makeMesh(`tv_trimpot_${idx + 2}`, trimpotGeo, idx === 0 ? matBrass : matChrome);
    pot.rotation.x = Math.PI / 2;
    pot.position.set(L.ctrlCenterX + ox, L.bayY, L.frontZ + 0.012 * S);
    animGroup.add(pot);
  }
  trimpotGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.ctrlCenterX - L.bayW * 0.5, L.bayY, L.frontZ + 0.039 * S], {
    role: 'tuner_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, 0.014 * S, 0.004 * S, 1, 2.5));
  const doorMesh = markNamedPart(makeMesh('tv_tuner_door', doorGeo, matBezel));
  doorMesh.position.set(L.bayW * 0.5, 0, 0.007 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const tabGeo = makeRoundedBox(0.012 * S, L.bayH * 0.42, 0.012 * S, 0.003 * S, 1, 2.5);
  const tabMesh = makeMesh('tv_tuner_door_tab', tabGeo, matBrass);
  tabMesh.position.set(L.bayW - 0.014 * S, 0, 0.016 * S);
  doorLOffset.add(tabMesh);
  tabGeo.dispose();

  // ---- Back-3/4 & Top-Down Polish: Rear Louvers, RF/RCA Ports, Cut Power Cord, Top Vents & Duct Tape ----
  const rearLouverGeo = makeRoundedBox(L.cabW * 0.44, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const rearFaceZ = -L.cabD * 0.5 - L.rearD;
  for (let i = 0; i < 5; i++) {
    const louver = makeMesh(`tv_rear_louver_${i + 1}`, rearLouverGeo, matDark);
    louver.position.set(0, L.cabCenterY + 0.095 * S - i * 0.034 * S, rearFaceZ - 0.004 * S);
    animGroup.add(louver);
  }
  rearLouverGeo.dispose();

  const ioPlateGeo = makeRecessedPanel(0.15 * S, 0.085 * S, 0.026 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '-z' });
  const ioPlate = makeMesh('tv_rear_io_plate', ioPlateGeo, matDark);
  ioPlate.position.set(0, L.cabCenterY - 0.115 * S, rearFaceZ - 0.004 * S);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  const jackGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (const [jIdx, jx] of [[1, -0.036 * S], [2, 0], [3, 0.036 * S]]) {
    const jack = makeMesh(`tv_rear_jack_${jIdx}`, jackGeo, jIdx === 2 ? matBrass : matChrome);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(jx, L.cabCenterY - 0.115 * S, rearFaceZ - 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.cabW * 0.24, L.footH + 0.12 * S, -L.cabD * 0.5 + 0.02 * S],
    [-L.cabW * 0.29, L.footH + 0.08 * S, -L.cabD * 0.5 - 0.09 * S],
    [-L.cabW * 0.22, L.footH * 0.45, -L.cabD * 0.5 - 0.16 * S],
    [-L.cabW * 0.34, L.rCord * 1.1, -L.cabD * 0.5 - 0.21 * S],
    [-L.cabW * 0.42, L.rCord * 1.1, -L.cabD * 0.5 - 0.12 * S]
  ], L.rCord, 14, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('tv_power_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const topVentGeo = makeRoundedBox(L.cabW * 0.52, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const tvVent = makeMesh(`tv_top_vent_${i + 1}`, topVentGeo, matDark);
    tvVent.position.set(0, L.cabTopY + 0.003 * S, -L.cabD * 0.22 + i * 0.042 * S);
    animGroup.add(tvVent);
  }
  topVentGeo.dispose();

  // ---- Hero Asymmetry: Weathered Duct Tape Strip & Side Out-of-Service Tag ----
  const tapeGeo = makeRoundedBox(0.14 * S, 0.008 * S, 0.044 * S, 0.002 * S, 1, 2.2);
  const tapeMesh = makeMesh('tv_duct_tape_patch', tapeGeo, matTape);
  tapeMesh.position.set(L.cabW * 0.31, L.cabTopY + 0.003 * S, L.cabD * 0.26);
  tapeMesh.rotation.y = -0.32 + (rand() - 0.5) * 0.08;
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  mountSurfaceDecal('tv_side_asset_tag', cabMesh, matAssetTag, [0.16 * S, 0.08 * S], {
    face: '+x',
    offsetUV: [0.02 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    rollDeg: -4,
    parent: animGroup
  });

  // ---- Optional Structure: Articulated Rabbit-Ear Antennas ----
  if (hasRabbitEars) {
    const antX = -L.cabW * 0.14;
    const antZ = -L.cabD * 0.06;
    const baseDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rAntBase * 1.15, 0],
      [L.rAntBase, 0.022 * S],
      [L.rAntBase * 0.68, 0.046 * S],
      [0, 0.052 * S]
    ], 14);
    const antBase = markNamedPart(makeMesh('tv_antenna_base', baseDomeGeo, matDark));
    antBase.position.set(antX, L.cabTopY - 0.008 * S, antZ);
    animGroup.add(antBase);
    baseDomeGeo.dispose();

    const uhfLoop = makeMesh('tv_uhf_loop', new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, 18), matChrome);
    uhfLoop.position.set(antX, L.cabTopY + 0.095 * S, antZ - 0.018 * S);
    uhfLoop.rotation.x = -0.18;
    animGroup.add(uhfLoop);

    const rodGeo = makeLatheProfile([
      [0, 0],
      [0.009 * S, 0],
      [0.008 * S, 0.16 * S],
      [0.006 * S, 0.165 * S],
      [0.005 * S, 0.34 * S],
      [0, 0.34 * S]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(L.rAntTip, 10, 8);

    const antLPivot = markNamedPart(mountPivotAtLocal('antenna_l_pivot', animGroup, [antX + 0.022 * S, L.cabTopY + 0.036 * S, antZ], {
      role: 'antenna_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'x'],
      limitsDeg: { z: [-75, 10], x: [-35, 35] }
    }));
    const antLOffset = makeOffsetGroup(antLPivot, 'antenna_l_offset', { rot: [0.10, 0, -0.52 - openAmount * 0.14] });
    antLOffset.add(makeMesh('tv_antenna_rod_l', rodGeo, matChrome));
    const tipL = makeMesh('tv_antenna_tip_l', tipGeo, matBrass);
    tipL.position.set(0, 0.34 * S, 0);
    antLOffset.add(tipL);

    const antRPivot = markNamedPart(mountPivotAtLocal('antenna_r_pivot', animGroup, [antX - 0.022 * S, L.cabTopY + 0.036 * S, antZ], {
      role: 'antenna_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'x'],
      limitsDeg: { z: [-10, 75], x: [-35, 35] }
    }));
    const antROffset = makeOffsetGroup(antRPivot, 'antenna_r_offset', { rot: [-0.14, 0, 0.68 + openAmount * 0.12] });
    antROffset.add(makeMesh('tv_antenna_rod_r', rodGeo, matChrome));
    const tipR = makeMesh('tv_antenna_tip_r', tipGeo, matBrass);
    tipR.position.set(0, 0.34 * S, 0);
    antROffset.add(tipR);

    const foilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    const foil = makeMesh('tv_antenna_foil_flag', foilGeo, matChrome);
    foil.position.set(0.018 * S, 0.24 * S, 0);
    foil.rotation.set(0.22, 0.38, -0.15);
    antROffset.add(foil);

    rodGeo.dispose(); tipGeo.dispose(); foilGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [L.cabW * 0.14, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.ctrlCenterX, L.bayY, L.frontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tv_cabinet',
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