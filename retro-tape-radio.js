// Asset: retro_tape_radio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: G2 boombox chassis + twin speakers + recessed cassette bay; Secondary: backlit tuner + piano keys + carry handle; Tertiary: mixtape decal + whip antenna + rear vents.

export const meta = {
  id: 'retro_tape_radio',
  name: 'Retro Cassette Tape Radio',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'radio', 'cassette', 'tape', 'boombox', 'audio', 'vintage', '80s'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette deck bay for loading collectible tape cartridges',
    top_stack: 'Flat top chassis deck for stacking spare cassette tapes or small studio props',
    slot_1: 'Right-side headphone jack port for connecting wired headphones or audio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_studio',
      options: ['silver_studio', 'crimson_street', 'obsidian_hi_fi']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.02
    },
    hasCassetteTape: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Studio Boombox',
      values: { colorway: 'silver_studio', accentColor: '', bodyWidth: 0.62, hasCassetteTape: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Hi-Fi',
      values: { colorway: 'obsidian_hi_fi', accentColor: '', bodyWidth: 0.50, hasCassetteTape: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Street Blaster',
      values: { colorway: 'crimson_street', accentColor: '', bodyWidth: 0.78, hasCassetteTape: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night FM Glow',
      values: { colorway: 'obsidian_hi_fi', accentColor: '#00E5FF', bodyWidth: 0.64, hasCassetteTape: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Deck Street Edition',
      values: { colorway: 'crimson_street', accentColor: '#FF9E2C', bodyWidth: 0.72, hasCassetteTape: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_cassette_tape',
    'retro_wired_headphones',
    'crt_desktop_monitor',
    'analog_vinyl_turntable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_studio', 'crimson_street', 'obsidian_hi_fi'], 'silver_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.50, 0.78, 0.62);
  const hasCassetteTape = options.hasCassetteTape !== undefined ? Boolean(options.hasCassetteTape) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCassetteTape, openAmount, nightMode, scale: scaleVal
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
    silver_studio:  { body: '#C4CCD4', trim: '#2E343D', grille: '#22272F', chrome: '#D6DFE8', rubber: '#1F2329', accent: '#E0483E', glow: '#FF9E2C', tape: '#F2EAD8' },
    crimson_street: { body: '#C93B4B', trim: '#2A2D34', grille: '#1E2127', chrome: '#DCE3EC', rubber: '#1C1F24', accent: '#FFB830', glow: '#FF9E2C', tape: '#FFF6E5' },
    obsidian_hi_fi: { body: '#363D47', trim: '#22262E', grille: '#181B21', chrome: '#B8C4D0', rubber: '#16191E', accent: '#2F6FD6', glow: '#00E5FF', tape: '#E6EEF6' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.285 * S;
  const bodyD = 0.165 * S;
  const footH = 0.020 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;

  const deckW = Math.min(0.165 * S, bodyW * 0.29);
  const deckH = 0.118 * S;
  const deckD = 0.036 * S;
  const deckRecess = 0.026 * S;
  const deckCenterY = footH + 0.095 * S;
  const deckBotY = deckCenterY - deckH * 0.5;

  const tunerW = bodyW * 0.84;
  const tunerH = 0.064 * S;
  const tunerD = 0.026 * S;
  const tunerRecess = 0.016 * S;
  const tunerCenterY = topY - 0.056 * S;

  const speakerX = bodyW * 0.345;
  const speakerY = footH + 0.105 * S;
  const rSpeaker = Math.min(0.078 * S, (bodyW * 0.5 - deckW * 0.5) * 0.44);
  const rTweeter = rSpeaker * 0.28;
  const handleH = 0.088 * S;
  const handleSpanX = bodyW * 0.37;
  const rFoot = 0.024 * S;
  const rKnob = 0.022 * S;
  const rSpindle = 0.013 * S;
  const rAntenna = 0.0055 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, topY, frontZ, backZ,
    deckW, deckH, deckD, deckRecess, deckCenterY, deckBotY,
    tunerW, tunerH, tunerD, tunerRecess, tunerCenterY,
    speakerX, speakerY, rSpeaker, rTweeter, handleH, handleSpanX,
    rFoot, rKnob, rSpindle, rAntenna, smooth
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_radio_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matGrille = makeMat('mat_radio_grille', 'secondary_trim', {
    color: pal.grille, roughness: 0.82, metalness: 0.12,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.45
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matChrome = makeMat('mat_radio_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnob = makeMat('mat_radio_knob', 'metal_hardware', {
    color: pal.chrome, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.45
  });
  const matAccent = makeMat('mat_radio_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.36, metalness: 0.08
  });
  const matTapeShell = makeMat('mat_tape_shell', 'primary_surface', {
    color: pal.tape, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLedGlow = makeMat('mat_radio_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEqGlow = makeMat('mat_radio_eq', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  const matTunerDecal = makeCanvasDecal('mat_radio_tuner_decal', (ctx, w, h) => {
    ctx.fillStyle = '#182028';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3C4856';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    // Left VU meters
    for (let m = 0; m < 2; m++) {
      const mx = 22 + m * 68;
      ctx.fillStyle = '#F7E7C4';
      ctx.fillRect(mx, 20, 56, h - 40);
      ctx.strokeStyle = '#2B2B2B';
      ctx.lineWidth = 2;
      ctx.strokeRect(mx, 20, 56, h - 40);
      ctx.beginPath();
      ctx.arc(mx + 28, h - 24, 34, Math.PI * 1.18, Math.PI * 1.82);
      ctx.strokeStyle = '#1D242B';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx + 28, h - 24, 34, Math.PI * 1.65, Math.PI * 1.82);
      ctx.strokeStyle = '#D93838';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mx + 28, h - 24);
      ctx.lineTo(mx + 28 + (m === 0 ? 12 : -8), 32);
      ctx.strokeStyle = '#C93B4B';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#182028';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(m === 0 ? 'VU-L' : 'VU-R', mx + 12, h - 26, 36);
    }

    // FM / AM frequency scale
    const sx = 174;
    const sw = w - sx - 24;
    ctx.fillStyle = '#FF9E2C';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('FM', sx, 34, 32);
    ctx.fillStyle = '#E6EEF6';
    ctx.fillText('AM', sx, 76, 32);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('STEREO HI-FI', sx, 108, 120);

    const fmLabels = ['88', '92', '96', '100', '104', '108'];
    const amLabels = ['530', '700', '900', '1200', '1400', '1600'];
    ctx.strokeStyle = '#FF9E2C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx + 34, 42);
    ctx.lineTo(sx + sw, 42);
    ctx.stroke();

    ctx.strokeStyle = '#9BB0C4';
    ctx.beginPath();
    ctx.moveTo(sx + 34, 84);
    ctx.lineTo(sx + sw, 84);
    ctx.stroke();

    for (let i = 0; i < fmLabels.length; i++) {
      const tx = sx + 40 + (i / (fmLabels.length - 1)) * (sw - 52);
      ctx.fillStyle = '#FFE4B5';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(fmLabels[i], tx - 10, 34, 34);
      ctx.fillStyle = '#C8D6E5';
      ctx.font = '12px monospace';
      ctx.fillText(amLabels[i], tx - 12, 76, 38);
      ctx.strokeStyle = '#FFE4B5';
      ctx.beginPath();
      ctx.moveTo(tx, 38);
      ctx.lineTo(tx, 48);
      ctx.stroke();
      ctx.strokeStyle = '#9BB0C4';
      ctx.beginPath();
      ctx.moveTo(tx, 80);
      ctx.lineTo(tx, 90);
      ctx.stroke();
    }
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.26, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matTapeLabel = makeCanvasDecal('mat_tape_label_decal', (ctx, w, h) => {
    ctx.fillStyle = '#FFF6E5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#E0483E';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillRect(0, 26, w, 12);
    ctx.fillStyle = '#2F6FD6';
    ctx.fillRect(0, h - 18, w, 18);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('MIXTAPE VOL. 1', 16, 20, w - 32);
    ctx.fillStyle = '#22272F';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('SIDE A  ·  C-90 HI-FI', 18, 64, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.62, metalness: 0.02 });

  const matSpecPlate = makeCanvasDecal('mat_radio_spec_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1E232A';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#B8C4D0';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#E6EEF6';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('MODEL RT-84 STEREO', 18, 34, w - 36);
    ctx.fillStyle = '#B8C4D0';
    ctx.font = '14px monospace';
    ctx.fillText('AC 220V ~ 50Hz / DC 9V', 18, 62, w - 36);
    ctx.fillText('BATTERY: 6 x D-CELL', 18, 86, w - 36);
    ctx.fillStyle = '#FF9E2C';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('CAUTION: DO NOT OPEN', 18, 110, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_trim) matByName.mat_radio_trim.color.set(p.trim);
    if (matByName.mat_radio_grille) matByName.mat_radio_grille.color.set(p.grille);
    if (matByName.mat_radio_chrome) matByName.mat_radio_chrome.color.set(p.chrome);
    if (matByName.mat_radio_knob) matByName.mat_radio_knob.color.set(p.chrome);
    if (matByName.mat_radio_accent) matByName.mat_radio_accent.color.set(p.accent);
    if (matByName.mat_tape_shell) matByName.mat_tape_shell.color.set(p.tape);
    if (matByName.mat_radio_led) {
      matByName.mat_radio_led.color.set(gHex);
      setDayEmissive(matByName.mat_radio_led, gHex, 0.24);
      setNightEmissive(matByName.mat_radio_led, gHex, 1.45);
    }
    if (matByName.mat_radio_tuner_decal) {
      setDayEmissive(matByName.mat_radio_tuner_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_radio_tuner_decal, gHex, 1.15);
    }
    if (matByName.mat_radio_eq) {
      setDayEmissive(matByName.mat_radio_eq, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_radio_eq, '#3FB950', 1.25);
    }
  });

  // 1. Primary Main Chassis & Rubber Isolation Feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, L.smooth));
  const chassisMesh = markNamedPart(makeMesh('radio_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Front recessed dark fascia bezel trim
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.bodyH * 0.88, 0.014 * S, 0.012 * S, 1, 2.6));
  const bezelMesh = markNamedPart(makeMesh('radio_front_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.bodyCenterY, L.frontZ - 0.002 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Four chunky rubber feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.45], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Corner bumper guards
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.bodyH * 0.86, L.bodyD * 0.92, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`radio_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Upper Backlit FM/AM Tuning Dial Bay
  const tunerBayGeo = makeRecessedPanel(L.tunerW, L.tunerH, L.tunerD, 0.009 * S, L.tunerRecess, 0.004 * S, { upAxis: '+z' });
  const tunerBay = markNamedPart(makeMesh('radio_tuner_bay', tunerBayGeo, matChrome));
  tunerBay.position.set(0, L.tunerCenterY, L.frontZ + 0.004 * S);
  animGroup.add(tunerBay);
  tunerBayGeo.dispose();

  // Opaque backlit dial decal seated cleanly inside the recessed bay
  const dialFaceGeo = makeRoundedBox(L.tunerW - 0.022 * S, L.tunerH - 0.020 * S, 0.004 * S, 0.002 * S, 1, 3.0);
  const dialFace = makeMesh('radio_tuner_backdrop', dialFaceGeo, matTrim);
  dialFace.position.set(0, L.tunerCenterY, L.frontZ + 0.004 * S + L.tunerD * 0.5 - L.tunerRecess + 0.002 * S);
  animGroup.add(dialFace);
  dialFaceGeo.dispose();

  mountSurfaceDecal('radio_tuner_dial_graphic', dialFace, matTunerDecal, [L.tunerW - 0.024 * S, L.tunerH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Physical orange-red tuning needle bar
  const needleGeo = makeRoundedBox(0.0045 * S, L.tunerH - 0.022 * S, 0.004 * S, 0.001 * S, 1, 3.0);
  const needle = markNamedPart(makeMesh('radio_tuner_needle', needleGeo, matAccent));
  needle.position.set(L.tunerW * 0.12, L.tunerCenterY, L.frontZ + 0.004 * S + L.tunerD * 0.5 - L.tunerRecess + 0.009 * S);
  animGroup.add(needle);
  needleGeo.dispose();

  // Protective clear acrylic lens over tuner dial
  const tunerGlassGeo = makeRoundedBox(L.tunerW - 0.018 * S, L.tunerH - 0.016 * S, 0.003 * S, 0.002 * S, 1, 3.0);
  const tunerGlass = makeMesh('radio_tuner_glass', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(0, L.tunerCenterY, L.frontZ + 0.004 * S + L.tunerD * 0.5 - 0.002 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  // Power LED & 5-segment mini EQ bar between tuner and cassette deck
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const powerLed = markNamedPart(makeMesh('radio_power_led', ledGeo, matLedGlow, false));
  powerLed.position.set(-L.deckW * 0.42, L.deckCenterY + L.deckH * 0.5 + 0.016 * S, L.frontZ + 0.009 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  const eqSegGeo = makeRoundedBox(0.016 * S, 0.007 * S, 0.005 * S, 0.0015 * S, 1, 3.0);
  for (let i = 0; i < 5; i++) {
    const eqMat = i >= 3 ? matLedGlow : matEqGlow;
    const eqSeg = makeMesh(`radio_eq_led_${i + 1}`, eqSegGeo, eqMat, false);
    eqSeg.position.set(-0.022 * S + i * 0.021 * S, L.deckCenterY + L.deckH * 0.5 + 0.016 * S, L.frontZ + 0.009 * S);
    animGroup.add(eqSeg);
  }
  eqSegGeo.dispose();

  // 3. Twin Sculpted Stereo Speakers + Chrome Rings + Tweeters
  const spkRingGeo = makeLatheProfile([
    [L.rSpeaker * 0.84, 0], [L.rSpeaker * 1.04, 0], [L.rSpeaker * 1.08, 0.007 * S],
    [L.rSpeaker * 1.02, 0.016 * S], [L.rSpeaker * 0.88, 0.016 * S], [L.rSpeaker * 0.82, 0.006 * S], [L.rSpeaker * 0.84, 0]
  ], 24);
  const spkConeGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rSpeaker * 0.24, 0.008 * S], [L.rSpeaker * 0.28, 0.002 * S],
    [L.rSpeaker * 0.84, 0.012 * S], [L.rSpeaker * 0.84, 0], [0, 0]
  ], 22);
  const dustCapGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker * 0.26, 0], [L.rSpeaker * 0.22, 0.009 * S], [L.rSpeaker * 0.12, 0.014 * S], [0, 0.015 * S]
  ], 16);
  const tweeterGeo = makeLatheProfile([
    [0, 0], [L.rTweeter, 0], [L.rTweeter * 0.96, 0.010 * S], [L.rTweeter * 0.65, 0.013 * S], [0, 0.013 * S]
  ], 16);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const ring = markNamedPart(makeMesh(`speaker_ring_${side}`, spkRingGeo, matChrome));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(sx * L.speakerX, L.speakerY, L.frontZ + 0.002 * S);
    animGroup.add(ring);

    const cone = makeMesh(`speaker_cone_${side}`, spkConeGeo, matGrille);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(sx * L.speakerX, L.speakerY, L.frontZ + 0.001 * S);
    animGroup.add(cone);

    const cap = makeMesh(`speaker_dustcap_${side}`, dustCapGeo, matChrome);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(sx * L.speakerX, L.speakerY, L.frontZ + 0.008 * S);
    animGroup.add(cap);

    // Subtle horizontal protective grille bars across each speaker
    const barGeo = makeRoundedBox(L.rSpeaker * 1.62, 0.0045 * S, 0.004 * S, 0.001 * S, 1, 3.0);
    for (let bi = -2; bi <= 2; bi++) {
      const bar = makeMesh(`speaker_bar_${side}_${bi + 3}`, barGeo, matTrim);
      bar.position.set(sx * L.speakerX, L.speakerY + bi * (L.rSpeaker * 0.30), L.frontZ + 0.015 * S);
      animGroup.add(bar);
    }
    barGeo.dispose();

    // Accent tweeter dome in upper-outer corner
    const tw = makeMesh(`speaker_tweeter_${side}`, tweeterGeo, matChrome);
    tw.rotation.x = Math.PI / 2;
    tw.position.set(sx * (L.speakerX + L.rSpeaker * 0.62), L.speakerY + L.rSpeaker * 0.86, L.frontZ + 0.003 * S);
    animGroup.add(tw);
  }
  spkRingGeo.dispose(); spkConeGeo.dispose(); dustCapGeo.dispose(); tweeterGeo.dispose();

  // 4. Center Hollow Cassette Deck Bay + Internal Spindles + Optional Loaded Tape
  const deckBayGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.012 * S, L.deckRecess, 0.004 * S, { upAxis: '+z' });
  const deckBay = markNamedPart(makeMesh('cassette_deck_bay', deckBayGeo, matTrim));
  deckBay.position.set(0, L.deckCenterY, L.frontZ - 0.004 * S);
  animGroup.add(deckBay);
  deckBayGeo.dispose();

  const deckBackZ = L.frontZ - 0.004 * S + L.deckD * 0.5 - L.deckRecess;
  const cogPts = makeCogPoints(6, L.rSpindle, L.rSpindle * 0.65, 0.45);
  const spindleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.014 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const spindle = makeMesh(`tape_spindle_${sx > 0 ? 'l' : 'r'}`, spindleGeo, matTapeShell);
    spindle.position.set(sx * L.deckW * 0.21, L.deckCenterY + 0.006 * S, deckBackZ + 0.006 * S);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  // Magnetic read head block at bottom of deck bay
  const headBlockGeo = makeRoundedBox(L.deckW * 0.34, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  const headBlock = makeMesh('tape_read_head', headBlockGeo, matChrome);
  headBlock.position.set(0, L.deckBotY + 0.020 * S, deckBackZ + 0.007 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  if (hasCassetteTape) {
    const tapeW = L.deckW * 0.78;
    const tapeH = L.deckH * 0.68;
    const tapeD = 0.012 * S;
    const tapeGeo = makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.8);
    const tapeMesh = markNamedPart(makeMesh('cassette_tape_cartridge', tapeGeo, matTapeShell));
    tapeMesh.position.set(0, L.deckCenterY + 0.004 * S, deckBackZ + 0.012 * S);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('cassette_tape_label', tapeMesh, matTapeLabel, [tapeW * 0.88, tapeH * 0.72], {
      face: '+z',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    // Dark magnetic tape spool rings visible through cassette center
    const spoolGeo = new THREE.TorusGeometry(L.rSpindle * 1.15, 0.0035 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const spool = makeMesh(`cassette_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, matRubber);
      spool.position.set(sx * L.deckW * 0.21, L.deckCenterY + 0.006 * S, deckBackZ + 0.0185 * S);
      animGroup.add(spool);
    }
    spoolGeo.dispose();
  }

  // 5. Articulated Hinged Cassette Deck Door (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, L.deckBotY, L.frontZ + 0.013 * S], {
    role: 'cassette_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [openAmount * 0.84, 0, 0] });

  const frameThick = 0.012 * S;
  const doorD = 0.010 * S;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, frameThick, doorD, 0.003 * S, 1, 2.8));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.deckH - frameThick * 1.6, doorD, 0.003 * S, 1, 2.8));

  const doorBotBar = markNamedPart(makeMesh('cassette_door_frame_bot', hBarGeo, matChrome));
  doorBotBar.position.set(0, frameThick * 0.5, 0);
  doorOffset.add(doorBotBar);

  const doorTopBar = makeMesh('cassette_door_frame_top', hBarGeo, matChrome);
  doorTopBar.position.set(0, L.deckH - frameThick * 0.5, 0);
  doorOffset.add(doorTopBar);

  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`cassette_door_frame_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matChrome);
    vBar.position.set(sx * (L.deckW * 0.5 - frameThick * 0.5), L.deckH * 0.5, 0);
    doorOffset.add(vBar);
  }
  hBarGeo.dispose(); vBarGeo.dispose();

  // See-through acrylic cassette window
  const doorGlassGeo = makeRoundedBox(L.deckW - frameThick * 1.9, L.deckH - frameThick * 1.9, 0.003 * S, 0.002 * S, 1, 3.0);
  const doorGlass = makeMesh('cassette_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(0, L.deckH * 0.5, 0.002 * S);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  // Bottom metallic lip handle on cassette door
  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.42, 0.009 * S, 0.010 * S, 0.0025 * S, 1, 2.8));
  const doorLip = makeMesh('cassette_door_lip', doorLipGeo, matAccent);
  doorLip.position.set(0, L.deckH - 0.006 * S, 0.007 * S);
  doorOffset.add(doorLip);
  doorLipGeo.dispose();

  // 6. Top Control Deck: Piano-Key Transport Buttons, Eject Lever, Rotary Knobs
  const trayW = L.deckW * 1.15;
  const trayGeo = makeRecessedPanel(trayW, 0.016 * S, 0.048 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const pianoTray = markNamedPart(makeMesh('top_piano_tray', trayGeo, matTrim));
  pianoTray.position.set(-L.bodyW * 0.08, L.topY + 0.002 * S, L.bodyD * 0.14);
  animGroup.add(pianoTray);
  trayGeo.dispose();

  const keyW = (trayW - 0.022 * S) / 5 - 0.004 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.018 * S, 0.032 * S, 0.003 * S, 1, 2.8));
  for (let ki = 0; ki < 5; ki++) {
    const kx = -L.bodyW * 0.08 - (trayW - 0.026 * S) * 0.5 + keyW * 0.5 + ki * (keyW + 0.0045 * S);
    const keyMat = ki === 0 ? matAccent : matChrome;
    const key = makeMesh(`piano_key_${ki + 1}`, keyGeo, keyMat);
    key.position.set(kx, L.topY + 0.009 * S - (ki === 1 ? 0.004 * S : 0), L.bodyD * 0.14);
    animGroup.add(key);
  }
  keyGeo.dispose();

  // Tactile Band/Eject Lever (hinged lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.12, L.topY + 0.002 * S, L.bodyD * 0.16], {
    role: 'eject_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 30] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.36, 0, 0] });
  const leverStemGeo = makeLatheProfile([
    [0, -0.006 * S], [0.006 * S, -0.006 * S], [0.005 * S, 0.022 * S], [0.011 * S, 0.026 * S], [0.011 * S, 0.035 * S], [0, 0.036 * S]
  ], 12);
  const leverMesh = makeMesh('eject_lever_handle', leverStemGeo, matAccent);
  leverOffset.add(leverMesh);
  leverStemGeo.dispose();

  // Rotary Knobs (Volume & Tone on top-right, Tuning dial on right side)
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.05, 0], [L.rKnob * 1.05, 0.004 * S],
    [L.rKnob, 0.006 * S], [L.rKnob * 0.94, 0.024 * S], [L.rKnob * 0.80, 0.027 * S], [0, 0.027 * S]
  ], 18);
  const topKnobPositions = [
    ['knob_volume', L.bodyW * 0.24, L.topY + 0.001 * S, L.bodyD * 0.14],
    ['knob_tone', L.bodyW * 0.34, L.topY + 0.001 * S, L.bodyD * 0.14]
  ];
  for (const [kName, kx, ky, kz] of topKnobPositions) {
    const kMesh = markNamedPart(makeMesh(kName, knobGeo, matKnob));
    kMesh.position.set(kx, ky, kz);
    animGroup.add(kMesh);
  }

  // Large Side Tuning Wheel Knob (-X right side of radio)
  const tuneKnob = markNamedPart(makeMesh('knob_tuning_side', knobGeo, matKnob));
  tuneKnob.rotation.z = Math.PI / 2;
  tuneKnob.position.set(-L.bodyW * 0.5 - 0.001 * S, L.tunerCenterY, L.bodyD * 0.08);
  animGroup.add(tuneKnob);
  knobGeo.dispose();

  // 7. Folding Chrome Carry Handle (handle_pivot)
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matTrim);
    hm.position.set(sx * L.handleSpanX, L.topY + 0.008 * S, -L.bodyD * 0.06);
    animGroup.add(hm);
  }
  handleMountGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.topY + 0.012 * S, -L.bodyD * 0.06], {
    role: 'carry_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 25] },
    defaultOpenRatio: 0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [-0.14, 0, 0] });

  const handlePts = [
    [-L.handleSpanX, -0.006 * S, 0],
    [-L.handleSpanX, L.handleH * 0.78, 0],
    [-L.handleSpanX * 0.86, L.handleH, 0],
    [0, L.handleH, 0],
    [L.handleSpanX * 0.86, L.handleH, 0],
    [L.handleSpanX, L.handleH * 0.78, 0],
    [L.handleSpanX, -0.006 * S, 0]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.0105 * S, 24, 12, { capEnds: true });
  const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleBarGeo, matChrome));
  handleOffset.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 0.92, 0.026 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matRubber);
  gripMesh.position.set(0, L.handleH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 8. Asymmetric Rear-Left Telescoping Chrome Whip Antenna
  const antBasePos = [L.bodyW * 0.36, L.topY - 0.004 * S, L.backZ + 0.032 * S];
  const antBaseGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
  const antBase = makeMesh('antenna_swivel_base', antBaseGeo, matChrome);
  antBase.position.set(antBasePos[0], antBasePos[1] + 0.008 * S, antBasePos[2]);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antMidPos = [antBasePos[0] + 0.055 * S, antBasePos[1] + 0.145 * S, antBasePos[2] - 0.024 * S];
  const antTipPos = [antBasePos[0] + 0.115 * S, antBasePos[1] + 0.285 * S, antBasePos[2] - 0.048 * S];
  makeStrutBetween('antenna_mast_lower', antBasePos, antMidPos, [L.rAntenna, L.rAntenna * 0.78], matChrome, { embed: 0.006 * S, parent: animGroup });
  makeStrutBetween('antenna_mast_upper', antMidPos, antTipPos, [L.rAntenna * 0.72, L.rAntenna * 0.45], matChrome, { embed: 0.008 * S, parent: animGroup });

  const antTipGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const antTip = markNamedPart(makeMesh('antenna_tip_bead', antTipGeo, matAccent));
  antTip.position.set(antTipPos[0], antTipPos[1], antTipPos[2]);
  animGroup.add(antTip);
  antTipGeo.dispose();

  // 9. Back 3/4 & Side I/O Polish (Battery Cover, Louver Vents, Spec Plate, Audio Jacks)
  const battDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, L.bodyH * 0.36, 0.012 * S, 0.005 * S, 1, 2.8));
  const battDoor = markNamedPart(makeMesh('rear_battery_door', battDoorGeo, matTrim));
  battDoor.position.set(0, L.footH + L.bodyH * 0.28, L.backZ - 0.002 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.68, 0.008 * S, 0.008 * S, 0.002 * S, 1, 3.0);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`rear_vent_louver_${vi + 1}`, ventGeo, matGrille);
    vent.position.set(0, L.topY - 0.042 * S - vi * 0.018 * S, L.backZ - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', battDoor, matSpecPlate, [L.bodyW * 0.32, L.bodyH * 0.22], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Side Headphone & Mic Jack Plate (-X side)
  const jackPlateGeo = makeRoundedBox(0.010 * S, 0.072 * S, 0.042 * S, 0.003 * S, 1, 2.8);
  const jackPlate = makeMesh('side_io_jack_plate', jackPlateGeo, matTrim);
  jackPlate.position.set(-L.bodyW * 0.5 - 0.002 * S, L.footH + L.bodyH * 0.34, L.bodyD * 0.04);
  animGroup.add(jackPlate);
  jackPlateGeo.dispose();

  const jackRingGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.008 * S], [0.0045 * S, 0.008 * S], [0, 0.005 * S]
  ], 12);
  for (const [jIdx, jy] of [[1, 0.016 * S], [2, -0.016 * S]]) {
    const jack = makeMesh(`side_audio_jack_${jIdx}`, jackRingGeo, matChrome);
    jack.rotation.z = Math.PI / 2;
    jack.position.set(-L.bodyW * 0.5 - 0.005 * S, L.footH + L.bodyH * 0.34 + jy, L.bodyD * 0.04);
    animGroup.add(jack);
  }
  jackRingGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.deckCenterY, deckBackZ + 0.014 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.002 * S, -L.bodyD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.010 * S, L.footH + L.bodyH * 0.34 + 0.016 * S, L.bodyD * 0.04], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, bezelMesh], {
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