// Asset: retro_portable_radio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_portable_radio',
  name: 'Retro Portable Radio',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'audio_source', 'customizable_colorway'],
  sceneTags: ['radio', 'retro', 'vintage', 'audio', 'portable', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top cassette bay for tape media or glowing status VFX',
    top_stack: 'Top center of closed cassette lid for stacking charms or small props',
    slot_1: 'Right-side AUX audio jack port for cable or accessory attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_walnut',
      options: ['cream_walnut', 'mint_chrome', 'olive_field']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasCarryHandle: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream & Walnut Classic',
      values: { colorway: 'cream_walnut', accentColor: '', bodyWidth: 0.46, hasCarryHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Pocket Radio',
      values: { colorway: 'mint_chrome', accentColor: '', bodyWidth: 0.36, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Olive Field Receiver',
      values: { colorway: 'olive_field', accentColor: '', bodyWidth: 0.56, hasCarryHandle: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Warm Broadcast',
      values: { colorway: 'cream_walnut', accentColor: '#FF9E2C', bodyWidth: 0.48, hasCarryHandle: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Tabletop Mint Tuner',
      values: { colorway: 'mint_chrome', accentColor: '#00E5FF', bodyWidth: 0.52, hasCarryHandle: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_tape',
    'vintage_vinyl_turntable',
    'retro_desk_lamp',
    'portable_boombox_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_walnut', 'mint_chrome', 'olive_field'], 'cream_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.56, 0.46);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarryHandle, openAmount, nightMode, scale: scaleVal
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
    cream_walnut: {
      body: '#F2E7D3',
      wood: '#8C5832',
      grille: '#4A3E35',
      chrome: '#D6DDE4',
      dark: '#32363D',
      accent: '#FF9E2C',
      dialBg: '#23282E'
    },
    mint_chrome: {
      body: '#7CC7B8',
      wood: '#C8A57B',
      grille: '#3D4C4E',
      chrome: '#DFE6EE',
      dark: '#2D343B',
      accent: '#00E5FF',
      dialBg: '#1D272B'
    },
    olive_field: {
      body: '#5D6B4B',
      wood: '#4B3928',
      grille: '#33382F',
      chrome: '#C8A85A',
      dark: '#2A2D28',
      accent: '#FF5E3A',
      dialBg: '#1E231D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_walnut;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.27 * S;
  const bodyD = 0.16 * S;
  const footH = 0.022 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const cheekThick = 0.024 * S;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const dialW = bodyW * 0.62;
  const dialH = 0.068 * S;
  const dialX = -bodyW * 0.12;
  const dialY = bodyTopY - 0.056 * S;
  const speakerW = dialW;
  const speakerH = 0.145 * S;
  const speakerX = dialX;
  const speakerY = footH + 0.095 * S;
  const ctrlX = bodyW * 0.33;
  const bayW = Math.min(bodyW * 0.44, 0.21 * S);
  const bayD = bodyD * 0.56;
  const bayX = 0.02 * S;
  const bayZ = 0.008 * S;
  const lidHingeY = bodyTopY + 0.015 * S;
  const lidHingeZ = bayZ - bayD * 0.5;
  const handleSideX = bodyW * 0.5 + cheekThick * 0.85;
  const handlePivotY = bodyTopY - 0.036 * S;
  const handlePivotZ = -0.006 * S;
  const antX = -bodyW * 0.40;
  const antZ = -bodyD * 0.30;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, cheekThick,
    frontZ, backZ, dialW, dialH, dialX, dialY,
    speakerW, speakerH, speakerX, speakerY, ctrlX,
    bayW, bayD, bayX, bayZ, lidHingeY, lidHingeZ,
    handleSideX, handlePivotY, handlePivotZ, antX, antZ
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_radio_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matGrille = makeMat('mat_radio_grille', 'secondary_trim', {
    color: pal.grille,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matChrome = makeMat('mat_radio_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_radio_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_radio_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7785';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#F7E7C6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FM', 18, 38, 44);
    ctx2d.fillStyle = '#9BC2CF';
    ctx2d.fillText('AM', 18, 96, 44);

    const fmLabels = ['88', '92', '96', '100', '104', '108'];
    const amLabels = ['55', '70', '90', '110', '140', '160'];
    ctx2d.strokeStyle = '#EAD8B1';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(74, 52);
    ctx2d.lineTo(w - 24, 52);
    ctx2d.stroke();

    for (let i = 0; i < fmLabels.length; i++) {
      const tx = 86 + i * ((w - 128) / (fmLabels.length - 1));
      ctx2d.strokeStyle = '#EAD8B1';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 42);
      ctx2d.lineTo(tx, 62);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF3D6';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(fmLabels[i], tx - 14, 34, 42);
      ctx2d.fillStyle = '#A6D8E8';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(amLabels[i], tx - 14, 96, 42);
    }

    ctx2d.strokeStyle = '#FF4D3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, 12);
    ctx2d.lineTo(w * 0.56, h - 12);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 128,
    roughness: 0.36,
    metalness: 0.08,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 0.65 : 0.05,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBackPlate = makeCanvasDecal('mat_radio_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B382';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MODEL RP-78 HI-FI', 20, 42, w - 40);
    ctx2d.fillStyle = '#B7C2CE';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('FM 88-108 MHz | AM 530-1600 kHz', 20, 74, w - 40);
    ctx2d.fillText('DC 6V (4x AA) · 2.5W OUTPUT', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_walnut;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_wood) matByName.mat_radio_wood.color.set(p.wood);
    if (matByName.mat_radio_grille) matByName.mat_radio_grille.color.set(p.grille);
    if (matByName.mat_radio_chrome) matByName.mat_radio_chrome.color.set(p.chrome);
    if (matByName.mat_radio_dark) matByName.mat_radio_dark.color.set(p.dark);
    if (matByName.mat_radio_led) {
      matByName.mat_radio_led.color.set(gHex);
      setDayEmissive(matByName.mat_radio_led, gHex, 0.22);
      setNightEmissive(matByName.mat_radio_led, gHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 0.65);
    }
  });

  // 1. Primary Chassis, Wooden Side Cheeks & Rubber Feet
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const chassisMesh = markNamedPart(makeMesh('radio_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.bodyH + 0.008 * S, L.bodyD + 0.008 * S, 0.010 * S, {
    segments: 2, smoothness: 2.30, taper: 0.96
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`radio_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekThick * 0.25), L.bodyCenterY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.45],
    [rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.42), 0, sz * (L.bodyD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front Tuning Dial Bay, Scale Decal, Glass Window & Power LED
  const dialBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dialW, L.dialH, 0.024 * S, 0.009 * S, 0.013 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const dialBezel = markNamedPart(makeMesh('radio_dial_bezel', dialBezelGeo, matChrome));
  dialBezel.position.set(L.dialX, L.dialY, L.frontZ + 0.004 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialBackGeo = makeRoundedBox(L.dialW - 0.022 * S, L.dialH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const dialBack = makeMesh('radio_dial_backplate', dialBackGeo, matDark, false);
  dialBack.position.set(L.dialX, L.dialY, L.frontZ + 0.004 * S);
  animGroup.add(dialBack);
  dialBackGeo.dispose();

  mountSurfaceDecal('radio_dial_scale', dialBack, matDialDecal, [L.dialW - 0.026 * S, L.dialH - 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(L.dialW - 0.018 * S, L.dialH - 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const dialGlass = markNamedPart(makeMesh('radio_dial_glass', dialGlassGeo, matGlass, false));
  dialGlass.position.set(L.dialX, L.dialY, L.frontZ + 0.013 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  const rLed = 0.009 * S;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [rLed * 1.45, 0], [rLed * 1.45, 0.010 * S], [rLed * 1.05, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const ledBezel = makeMesh('radio_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.ctrlX, L.dialY + 0.018 * S, L.frontZ - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = markNamedPart(makeMesh('radio_power_led', new THREE.SphereGeometry(rLed, 10, 8), matLed, false));
  ledLens.position.set(L.ctrlX, L.dialY + 0.018 * S, L.frontZ + 0.008 * S);
  animGroup.add(ledLens);

  // 3. Front Speaker Grille Bay, Chrome Louvers & Brand Crest
  const speakerBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.speakerW, L.speakerH, 0.024 * S, 0.012 * S, 0.013 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const speakerBay = markNamedPart(makeMesh('radio_speaker_bay', speakerBayGeo, matChrome));
  speakerBay.position.set(L.speakerX, L.speakerY, L.frontZ + 0.004 * S);
  animGroup.add(speakerBay);
  speakerBayGeo.dispose();

  const grilleClothGeo = makeRoundedBox(L.speakerW - 0.024 * S, L.speakerH - 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const grilleCloth = makeMesh('radio_speaker_cloth', grilleClothGeo, matGrille);
  grilleCloth.position.set(L.speakerX, L.speakerY, L.frontZ + 0.004 * S);
  animGroup.add(grilleCloth);
  grilleClothGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.speakerW - 0.022 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const sy = L.speakerY - L.speakerH * 0.30 + i * (L.speakerH * 0.20);
    const slat = makeMesh(`radio_grille_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(L.speakerX, sy, L.frontZ + 0.012 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.008 * S, 0.004 * S, 1, 2.5));
  const badge = makeMesh('radio_brand_badge', badgeGeo, matChrome);
  badge.position.set(L.speakerX - L.speakerW * 0.32, L.speakerY - L.speakerH * 0.35, L.frontZ + 0.016 * S);
  animGroup.add(badge);
  badgeGeo.dispose();

  // 4. Right Control Panel: Rotary Tuning Knob, Volume Knob & Tactile Push-Buttons
  const rTune = 0.032 * S;
  const tuneKnobGeo = makeLatheProfile([
    [0, 0], [rTune * 1.06, 0], [rTune * 1.06, 0.012 * S],
    [rTune, 0.016 * S], [rTune * 0.94, 0.036 * S], [rTune * 0.82, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const tunerPivot = markNamedPart(mountPivotAtLocal('tuner_dial_pivot', animGroup, [L.ctrlX, L.speakerY + 0.032 * S, L.frontZ - 0.004 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const tuneKnob = makeMesh('radio_tuning_knob', tuneKnobGeo, matChrome);
  tuneKnob.rotation.x = Math.PI * 0.5;
  tunerPivot.add(tuneKnob);
  tuneKnobGeo.dispose();

  const tuneCapGeo = makeLatheProfile([
    [0, 0], [rTune * 0.62, 0], [rTune * 0.62, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const tuneCap = makeMesh('radio_tuning_cap', tuneCapGeo, matDark);
  tuneCap.rotation.x = Math.PI * 0.5;
  tuneCap.position.set(0, 0, 0.040 * S);
  tunerPivot.add(tuneCap);
  tuneCapGeo.dispose();

  const notchGeo = makeRoundedBox(0.005 * S, 0.016 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const tuneNotch = makeMesh('radio_tuning_notch', notchGeo, matLed, false);
  tuneNotch.position.set(0, rTune * 0.34, 0.045 * S);
  tunerPivot.add(tuneNotch);
  notchGeo.dispose();

  const rVol = 0.021 * S;
  const volKnobGeo = makeLatheProfile([
    [0, 0], [rVol * 1.05, 0], [rVol, 0.028 * S], [rVol * 0.85, 0.033 * S], [0, 0.033 * S]
  ], 16);
  const volKnob = markNamedPart(makeMesh('radio_volume_knob', volKnobGeo, matDark));
  volKnob.rotation.x = Math.PI * 0.5;
  volKnob.position.set(L.ctrlX, L.speakerY - 0.036 * S, L.frontZ - 0.004 * S);
  animGroup.add(volKnob);
  volKnobGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  for (let b = 0; b < 3; b++) {
    const bx = L.ctrlX + (b - 1) * 0.024 * S;
    const btn = makeMesh(`radio_band_btn_${b + 1}`, btnGeo, b === 1 ? matLed : matChrome);
    btn.position.set(bx, L.dialY - 0.020 * S, L.frontZ + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Top Hollow Cassette Bay, Dual Tape Reels & Hinged Lid (`lid_pivot`)
  const topBayGeo = makeRecessedPanel(L.bayW, 0.034 * S, L.bayD, 0.013 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('radio_top_bay', topBayGeo, matDark));
  topBay.position.set(L.bayX, L.bodyTopY - 0.002 * S, L.bayZ);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const cassGeo = makeRoundedBox(L.bayW - 0.034 * S, 0.012 * S, L.bayD - 0.032 * S, 0.003 * S, 1, 2.2);
  const cassMesh = markNamedPart(makeMesh('radio_cassette_shell', cassGeo, matBody));
  cassMesh.position.set(L.bayX, L.bodyTopY - 0.001 * S, L.bayZ);
  animGroup.add(cassMesh);
  cassGeo.dispose();

  const rReel = 0.014 * S;
  const reelGeo = makeLatheProfile([
    [0, 0], [rReel, 0], [rReel, 0.008 * S], [rReel * 0.45, 0.008 * S], [rReel * 0.45, 0.013 * S], [0, 0.013 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const reel = makeMesh(`radio_tape_reel_${sx > 0 ? 'l' : 'r'}`, reelGeo, matChrome);
    reel.position.set(L.bayX + sx * (L.bayW * 0.21), L.bodyTopY + 0.002 * S, L.bayZ);
    animGroup.add(reel);
  }
  reelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, 0.014 * S, L.bayD + 0.008 * S, 0.005 * S, 1, 2.3));
  const lidMesh = markNamedPart(makeMesh('radio_top_lid', lidFrameGeo, matBody));
  lidMesh.position.set(0, 0.007 * S, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidFrameGeo.dispose();

  const lidWinGeo = makeRoundedBox(L.bayW * 0.64, 0.006 * S, L.bayD * 0.52, 0.002 * S, 1, 2.2);
  const lidWin = makeMesh('radio_lid_window', lidWinGeo, matGlass, false);
  lidWin.position.set(0, 0.013 * S, L.bayD * 0.5);
  lidOffset.add(lidWin);
  lidWinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const lidLatch = makeMesh('radio_lid_latch', latchGeo, matChrome);
  lidLatch.position.set(0, 0.008 * S, L.bayD + 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 6. Telescoping Whip Antenna (`antenna_pivot` — Outside Lid Sweep Arc)
  const rAntBase = 0.013 * S;
  const antBaseGeo = makeLatheProfile([
    [0, 0], [rAntBase, 0], [rAntBase * 0.85, 0.016 * S], [rAntBase * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const antBase = makeMesh('radio_antenna_mount', antBaseGeo, matChrome);
  antBase.position.set(L.antX, L.bodyTopY - 0.006 * S, L.antZ);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.antX, L.bodyTopY + 0.012 * S, L.antZ], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-75, 15], z: [-35, 35] }
  }));
  const antOffset = makeOffsetGroup(antennaPivot, 'antenna_tilt_offset', {
    rot: [-0.20 - openAmount * 0.18, 0, 0.14]
  });

  const antSegs = [
    { name: 'radio_antenna_seg_1', r0: 0.0062 * S, r1: 0.0056 * S, y0: -0.006 * S, y1: 0.14 * S },
    { name: 'radio_antenna_seg_2', r0: 0.0046 * S, r1: 0.0042 * S, y0: 0.132 * S, y1: 0.27 * S },
    { name: 'radio_antenna_seg_3', r0: 0.0032 * S, r1: 0.0028 * S, y0: 0.262 * S, y1: 0.39 * S }
  ];
  for (const seg of antSegs) {
    const segGeo = makeLatheProfile([
      [0, seg.y0], [seg.r0, seg.y0], [seg.r1, seg.y1], [0, seg.y1]
    ], 10);
    antOffset.add(makeMesh(seg.name, segGeo, matChrome));
    segGeo.dispose();
  }
  const antTip = makeMesh('radio_antenna_tip', new THREE.SphereGeometry(0.0085 * S, 10, 8), matLed, false);
  antTip.position.set(0, 0.394 * S, 0);
  antOffset.add(antTip);

  // 7. Optional Articulated Folding Carry Handle (`hasCarryHandle` structure knob)
  if (hasCarryHandle) {
    const rBoss = 0.016 * S;
    const bossGeo = makeLatheProfile([
      [0, 0], [rBoss, 0], [rBoss, 0.016 * S], [rBoss * 0.72, 0.020 * S], [0, 0.020 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const boss = makeMesh(`radio_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matChrome);
      boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      boss.position.set(sx * (L.bodyW * 0.5 + L.cheekThick * 0.52), L.handlePivotY, L.handlePivotZ);
      animGroup.add(boss);
    }
    bossGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, L.handlePivotZ], {
      role: 'handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 90] }
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_pose_offset', { rot: [-0.22, 0, 0] });

    const archH = 0.135 * S;
    const bailPts = [
      [-L.handleSideX, 0, 0],
      [-L.handleSideX, archH * 0.85, 0],
      [-L.handleSideX * 0.82, archH, 0],
      [L.handleSideX * 0.82, archH, 0],
      [L.handleSideX, archH * 0.85, 0],
      [L.handleSideX, 0, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 24, 10, { profile: 'round', capEnds: true });
    handleOffset.add(markNamedPart(makeMesh('radio_handle_bail', bailGeo, matChrome)));
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(L.bodyW * 0.56, 0.026 * S, 0.028 * S, 0.010 * S, 2, 2.3);
    const gripMesh = markNamedPart(makeMesh('radio_handle_grip', gripGeo, matDark));
    gripMesh.position.set(0, archH, 0);
    handleOffset.add(gripMesh);
    gripGeo.dispose();
  }

  // 8. Back Face & Right Side Detail (`back_34` & `top_down` Polish)
  const battDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, L.bodyH * 0.42, 0.012 * S, 0.004 * S, 1, 2.4));
  const battDoor = markNamedPart(makeMesh('radio_battery_door', battDoorGeo, matDark));
  battDoor.position.set(L.bodyW * 0.16, L.footH + L.bodyH * 0.34, L.backZ - 0.004 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.34, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`radio_back_vent_${v + 1}`, ventGeo, matDark);
    vent.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * (0.58 + v * 0.08), L.backZ - 0.003 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('radio_back_spec_plate', chassisMesh, matBackPlate, [L.bodyW * 0.38, 0.068 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, 0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rJack = 0.010 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack, 0], [rJack, 0.012 * S], [rJack * 0.55, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const auxJack = makeMesh('radio_aux_jack', jackGeo, matChrome);
  auxJack.rotation.z = Math.PI * 0.5;
  auxJack.position.set(-L.bodyW * 0.5 - L.cheekThick * 0.55, L.footH + 0.075 * S, 0.025 * S);
  animGroup.add(auxJack);
  jackGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bodyTopY + 0.004 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.015 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - L.cheekThick * 0.72, L.footH + 0.075 * S, 0.025 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([chassisMesh, dialBezel, speakerBay], {
    name: 'col_radio_body',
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