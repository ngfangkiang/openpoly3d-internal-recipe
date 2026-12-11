// Asset: ptt_shoulder_mic | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rugged push-to-talk shoulder speaker-mic with articulated PTT paddle, 360-deg swivel alligator clip, and helical coiled cord.

export const meta = {
  id: 'ptt_shoulder_mic',
  name: 'Push-to-Talk Shoulder Mic',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'tactical_comms', 'customizable_colorway'],
  sceneTags: ['radio', 'comms', 'ptt', 'shoulder_mic', 'tactical', 'emergency', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top lanyard lug anchor for antenna whip or status beacon attachment',
    slot_1: 'Right-flank 3.5mm covert earpiece acoustic tube audio jack',
    interior_socket: 'Rear swivel alligator clip bite anchor for shoulder strap or epaulette mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_black',
      options: ['tactical_black', 'rescue_yellow', 'patrol_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
      step: 0.02
    },
    hasCoiledCord: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pttPressed: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Matte Black Mic',
      values: { colorway: 'tactical_black', accentColor: '', bodyWidth: 0.42, hasCoiledCord: true, pttPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wireless Patrol Mic',
      values: { colorway: 'patrol_navy', accentColor: '', bodyWidth: 0.36, hasCoiledCord: false, pttPressed: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Fire-Rescue Speaker Mic',
      values: { colorway: 'rescue_yellow', accentColor: '', bodyWidth: 0.50, hasCoiledCord: true, pttPressed: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night-Ops Active TX Mic',
      values: { colorway: 'tactical_black', accentColor: '#00E5FF', bodyWidth: 0.44, hasCoiledCord: true, pttPressed: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hi-Vis Cordless Unit',
      values: { colorway: 'rescue_yellow', accentColor: '#FF5722', bodyWidth: 0.46, hasCoiledCord: false, pttPressed: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'handheld_two_way_radio',
    'tactical_belt_holster',
    'covert_acoustic_earpiece',
    'desktop_radio_charger_dock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_black', 'rescue_yellow', 'patrol_navy'], 'tactical_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.50, 0.42);
  const hasCoiledCord = options.hasCoiledCord !== undefined ? Boolean(options.hasCoiledCord) : true;
  const pttPressed = clamp(options.pttPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCoiledCord, pttPressed, nightMode, scale: scaleVal
  });

  const PALETTES = {
    tactical_black: { body: '#2E343D', rubber: '#1F2329', metal: '#B8C4D0', darkMetal: '#3A414A', sos: '#FF5722', led: '#3FB950', oled: '#00E5FF' },
    rescue_yellow:  { body: '#E6A825', rubber: '#22262C', metal: '#C4CFD8', darkMetal: '#353B45', sos: '#E53935', led: '#FF9E2C', oled: '#FF9E2C' },
    patrol_navy:    { body: '#283E5C', rubber: '#1E242B', metal: '#B8C4D0', darkMetal: '#343D4B', sos: '#FF6B35', led: '#00E5FF', oled: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_black;
  const ledHex = resolveHex(accentColor, nightMode ? '#FF3B30' : pal.led);
  const oledHex = resolveHex(accentColor, pal.oled);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.58 * S;
  const bodyD = 0.24 * S;
  const bootH = 0.11 * S;
  const bodyBotY = bootH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const speakerBayW = bodyW * 0.78;
  const speakerBayH = bodyH * 0.48;
  const speakerBayY = bodyCenterY + bodyH * 0.14;
  const pttH = bodyH * 0.54;
  const pttD = bodyD * 0.54;
  const clipHubY = bodyCenterY + bodyH * 0.08;
  const rCord = 0.017 * S;
  const rHelix = 0.048 * S;
  const rKnob = 0.046 * S;
  const rScrew = 0.014 * S;
  const rLed = 0.018 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bootH, bodyBotY, bodyCenterY, bodyTopY,
    speakerBayW, speakerBayH, speakerBayY, pttH, pttD, clipHubY,
    rCord, rHelix, rKnob, rScrew, rLed
  });

  const matBody = makeMat('mat_mic_body', 'primary_surface', {
    color: pal.body, roughness: 0.50, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_mic_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_mic_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_mic_cloth', 'cloth_accent', {
    color: '#191D24', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSos = makeMat('mat_mic_sos', 'cloth_accent', {
    color: pal.sos, roughness: 0.40, metalness: 0.04
  });
  const matLed = makeMat('mat_mic_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_mic_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = oledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = oledHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('CH-04 TAC', 26, 62, w - 160);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UHF 462.562', 26, 108, w - 160);
    for (let i = 0; i < 4; i++) {
      const barH = 18 + i * 14;
      ctx2d.fillStyle = i < 3 ? oledHex : '#334155';
      ctx2d.fillRect(w - 118 + i * 24, 98 - barH, 16, barH);
    }
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 118, 114, 88, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 114, 118, 66, 14);
  }, {
    width: 512, height: 160, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: oledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: oledHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_mic_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('PTT-700 IP67', 28, 58, w - 56);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('RUGGED SPEAKER MIC', 28, 96, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('S/N: OP3D-0419', 28, 134, w - 56);
  }, { width: 512, height: 160, roughness: 0.56, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
    const isNight = Boolean(applied.nightMode);
    const lHex = rHex(applied.accentColor, isNight ? '#FF3B30' : p.led);
    const oHex = rHex(applied.accentColor, p.oled);
    if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
    if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
    if (matByName.mat_mic_grip) matByName.mat_mic_grip.color.set(p.rubber);
    if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
    if (matByName.mat_mic_dark_metal) matByName.mat_mic_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_mic_sos) matByName.mat_mic_sos.color.set(p.sos);
    if (matByName.mat_mic_led) {
      matByName.mat_mic_led.color.set(lHex);
      setDayEmissive(matByName.mat_mic_led, lHex, 0.28);
      setNightEmissive(matByName.mat_mic_led, lHex, 1.55);
    }
    if (matByName.mat_mic_oled_decal) {
      setDayEmissive(matByName.mat_mic_oled_decal, oHex, 0.24);
      setNightEmissive(matByName.mat_mic_oled_decal, oHex, 1.25);
    }
  });

  // 1. Bottom Strain-Relief Boot & Stable Desk Collar (y = 0)
  const bootProfile = [
    [0, 0], [0.095 * S, 0], [0.098 * S, 0.018 * S],
    [0.072 * S, 0.024 * S], [0.068 * S, 0.044 * S],
    [0.078 * S, 0.052 * S], [0.064 * S, 0.070 * S],
    [0.074 * S, 0.080 * S], [0.062 * S, 0.098 * S],
    [0.086 * S, L.bootH + 0.025 * S], [0, L.bootH + 0.025 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 20);
  const bootMesh = markNamedPart(makeMesh('mic_strain_boot', bootGeo, matRubber));
  bootMesh.position.set(0, 0, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const collarRing = makeMesh('mic_bottom_collar', makeRoundedBox(L.bodyW * 0.72, 0.036 * S, L.bodyD * 0.84, 0.012 * S, 2, 2.5), matDarkMetal);
  collarRing.position.set(0, L.bodyBotY + 0.008 * S, 0);
  animGroup.add(collarRing);

  // 2. Primary Tapered Rugged Housing & Side Shock Bumpers
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 3, 2.55, 1.08);
  const bodyMesh = markNamedPart(makeMesh('mic_chassis_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = makeRoundedBox(0.046 * S, L.bodyH * 0.84, L.bodyD * 0.88, 0.018 * S, 2, 2.5);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bumper = makeMesh(`mic_shock_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.056 * S, L.bodyD * 0.92, 0.018 * S, 2, 2.55));
  const crownMesh = markNamedPart(makeMesh('mic_top_crown', crownGeo, matDarkMetal));
  crownMesh.position.set(0, L.bodyTopY - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 3. Front Face (+Z): Recessed Acoustic Speaker Bay, Louvers, OLED Telemetry, Mic Port & TX LED
  const speakerBayGeo = makeRecessedPanel(L.speakerBayW, L.speakerBayH, 0.048 * S, 0.026 * S, 0.026 * S, 0.008 * S);
  const speakerBay = markNamedPart(makeMesh('mic_speaker_bay', speakerBayGeo, matDarkMetal));
  speakerBay.position.set(0, L.speakerBayY, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(speakerBay);
  speakerBayGeo.dispose();

  const clothGeo = makeRoundedBox(L.speakerBayW - 0.048 * S, L.speakerBayH - 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const acousticCloth = makeMesh('mic_acoustic_cloth', clothGeo, matCloth);
  acousticCloth.position.set(0, L.speakerBayY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(acousticCloth);
  clothGeo.dispose();

  const barW = L.speakerBayW - 0.052 * S;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 5; i++) {
    const t = (i - 2) / 2;
    const bar = makeMesh(`mic_grille_bar_${i + 1}`, barGeo, matBody);
    bar.position.set(0, L.speakerBayY + t * (L.speakerBayH * 0.34), L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const crestBar = makeMesh('mic_grille_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.speakerBayH * 0.80, 0.016 * S, 0.005 * S, 1, 2.6)), matMetal);
  crestBar.position.set(0, L.speakerBayY, L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(crestBar);

  const oledBezel = markNamedPart(makeMesh('mic_oled_bezel', makeRoundedBox(L.bodyW * 0.68, 0.096 * S, 0.028 * S, 0.010 * S, 2, 2.5), matDarkMetal));
  oledBezel.position.set(-0.022 * S, L.bodyCenterY - L.bodyH * 0.27, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(oledBezel);
  mountSurfaceDecal('mic_oled_screen', oledBezel, matOledDecal, [L.bodyW * 0.60, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const micPortBezel = makeMesh('mic_voice_port_bezel', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.018 * S, 12), matMetal);
  micPortBezel.rotation.x = Math.PI * 0.5;
  micPortBezel.position.set(L.bodyW * 0.34, L.bodyCenterY - L.bodyH * 0.27, L.bodyD * 0.5 + 0.006 * S);
  const micPortBore = makeMesh('mic_voice_port_bore', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 10), matCloth);
  micPortBore.rotation.x = Math.PI * 0.5;
  micPortBore.position.set(L.bodyW * 0.34, L.bodyCenterY - L.bodyH * 0.27, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(micPortBezel, micPortBore);

  const ledBezel = makeMesh('mic_tx_led_bezel', new THREE.CylinderGeometry(L.rLed * 1.38, L.rLed * 1.52, 0.020 * S, 12), matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(-L.bodyW * 0.33, L.bodyTopY - 0.068 * S, L.bodyD * 0.5 + 0.006 * S);
  const ledLens = markNamedPart(makeMesh('mic_tx_led_lens', new THREE.SphereGeometry(L.rLed, 12, 8), matLed, false));
  ledLens.scale.set(1, 1, 0.68);
  ledLens.position.set(-L.bodyW * 0.33, L.bodyTopY - 0.068 * S, L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(ledBezel, ledLens);

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.016 * S, 6);
  for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [syTag, sy] of [['t', 1], ['b', -1]]) {
      const fScrew = makeMesh(`mic_screw_front_${sxTag}_${syTag}`, screwGeo, matMetal);
      fScrew.rotation.x = Math.PI * 0.5;
      fScrew.position.set(sx * (L.bodyW * 0.42), L.bodyCenterY + sy * (L.bodyH * 0.40), L.bodyD * 0.5 + 0.004 * S);
      animGroup.add(fScrew);
    }
  }

  // 4. Top Controls: Rotary Volume Knob, Emergency Orange SOS Button, and Lanyard D-Ring
  const volKnobPivot = markNamedPart(mountPivotAtLocal('vol_knob_pivot', animGroup, [L.bodyW * 0.24, L.bodyTopY + 0.020 * S, 0], {
    role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-150, 150] }
  }));
  const knobProfile = [
    [0, 0], [L.rKnob * 1.05, 0], [L.rKnob * 1.05, 0.016 * S],
    [L.rKnob * 0.92, 0.022 * S], [L.rKnob * 0.96, 0.056 * S],
    [L.rKnob * 0.78, 0.072 * S], [0, 0.072 * S]
  ];
  const knobGeo = makeLatheProfile(knobProfile, 16);
  const knobMesh = markNamedPart(makeMesh('mic_vol_knob', knobGeo, matGrip));
  const knobPointer = makeMesh('mic_vol_knob_pointer', makeRoundedBox(0.012 * S, 0.012 * S, L.rKnob * 0.85, 0.003 * S, 1, 2.4), matMetal);
  knobPointer.position.set(0, 0.070 * S, L.rKnob * 0.24);
  volKnobPivot.add(knobMesh, knobPointer);
  knobGeo.dispose();

  const sosGuard = makeMesh('mic_sos_guard', makeRoundedBox(0.098 * S, 0.036 * S, 0.088 * S, 0.012 * S, 2, 2.5), matRubber);
  sosGuard.position.set(-L.bodyW * 0.24, L.bodyTopY + 0.028 * S, 0);
  const sosBtn = markNamedPart(makeMesh('mic_sos_button', makeRoundedBox(0.068 * S, 0.038 * S, 0.060 * S, 0.012 * S, 2, 2.5), matSos));
  sosBtn.position.set(-L.bodyW * 0.24, L.bodyTopY + 0.044 * S, 0);
  animGroup.add(sosGuard, sosBtn);

  const lugBase = makeMesh('mic_lanyard_lug', makeRoundedBox(0.044 * S, 0.038 * S, 0.044 * S, 0.008 * S, 1, 2.5), matDarkMetal);
  lugBase.position.set(0, L.bodyTopY + 0.030 * S, -0.020 * S);
  const lanyardRing = makeMesh('mic_lanyard_ring', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16), matMetal);
  lanyardRing.position.set(0, L.bodyTopY + 0.062 * S, -0.020 * S);
  animGroup.add(lugBase, lanyardRing);

  // 5. +X Flank: Articulated Push-to-Talk Paddle (lever_pivot)
  const pttGuard = makeMesh('mic_ptt_guard', makeRoundedBox(0.034 * S, L.pttH + 0.044 * S, L.pttD + 0.040 * S, 0.012 * S, 2, 2.5), matDarkMetal);
  pttGuard.position.set(L.bodyW * 0.5 + 0.010 * S, L.bodyCenterY + 0.015 * S, 0);
  animGroup.add(pttGuard);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.018 * S, L.bodyCenterY + 0.015 * S - L.pttH * 0.45, 0], {
    role: 'ptt_trigger',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 14] },
    defaultOpenRatio: pttPressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [0, 0, pttPressed * 0.19] });

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.pttH, L.pttD, 0.015 * S, 2, 2.45));
  const paddleMesh = markNamedPart(makeMesh('mic_ptt_paddle', paddleGeo, matGrip));
  paddleMesh.position.set(0.014 * S, L.pttH * 0.45, 0);
  leverOffset.add(paddleMesh);
  paddleGeo.dispose();

  const pttRibGeo = makeRoundedBox(0.014 * S, 0.018 * S, L.pttD * 0.72, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`mic_ptt_rib_${i + 1}`, pttRibGeo, matSos);
    rib.position.set(0.036 * S, L.pttH * (0.24 + i * 0.17), 0);
    leverOffset.add(rib);
  }
  pttRibGeo.dispose();

  // 6. -X Flank: 3.5mm Covert Earpiece Audio Jack, Hinged Dust Flap & Grip Ribs
  const jackRing = makeMesh('mic_earpiece_jack_ring', new THREE.CylinderGeometry(0.030 * S, 0.034 * S, 0.022 * S, 14), matMetal);
  jackRing.rotation.z = Math.PI * 0.5;
  jackRing.position.set(-L.bodyW * 0.5 - 0.014 * S, L.bodyCenterY + L.bodyH * 0.16, 0);
  const jackBore = makeMesh('mic_earpiece_jack_bore', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.016 * S, 10), matCloth);
  jackBore.rotation.z = Math.PI * 0.5;
  jackBore.position.set(-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY + L.bodyH * 0.16, 0);
  animGroup.add(jackRing, jackBore);

  const jackCoverPivot = markNamedPart(mountPivotAtLocal('jack_cover_pivot', animGroup, [-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY + L.bodyH * 0.25, 0], {
    role: 'dust_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-90, 0] }
  }));
  const jackCoverOffset = makeOffsetGroup(jackCoverPivot, 'jack_cover_offset', { rot: [0, 0, -0.45] });
  const jackCap = makeMesh('mic_jack_dust_cap', makeRoundedBox(0.020 * S, 0.072 * S, 0.056 * S, 0.008 * S, 2, 2.5), matRubber);
  jackCap.position.set(-0.008 * S, -0.032 * S, 0);
  jackCoverOffset.add(jackCap);

  const gripRibGeo = makeRoundedBox(0.016 * S, 0.020 * S, L.bodyD * 0.52, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const gRib = makeMesh(`mic_flank_grip_rib_${i + 1}`, gripRibGeo, matDarkMetal);
    gRib.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY - L.bodyH * (0.10 + i * 0.11), 0);
    animGroup.add(gRib);
  }
  gripRibGeo.dispose();

  // 7. Back Face (-Z): Service Backplate, Spec Label, 360-deg Swivel Hub & Articulated Alligator Clip
  const rearPlate = markNamedPart(makeMesh('mic_rear_plate', makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.84, 0.024 * S, 0.014 * S, 2, 2.5), matDarkMetal));
  rearPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);

  mountSurfaceDecal('mic_spec_label', rearPlate, matSpecDecal, [L.bodyW * 0.64, 0.095 * S], {
    face: '-z', offsetUV: [0, -L.bodyH * 0.28], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [syTag, sy] of [['t', 1], ['b', -1]]) {
      const bScrew = makeMesh(`mic_screw_back_${sxTag}_${syTag}`, screwGeo, matMetal);
      bScrew.rotation.x = Math.PI * 0.5;
      bScrew.position.set(sx * (L.bodyW * 0.34), L.bodyCenterY + sy * (L.bodyH * 0.34), -L.bodyD * 0.5 - 0.014 * S);
      animGroup.add(bScrew);
    }
  }
  screwGeo.dispose();

  const clipSwivelPivot = markNamedPart(mountPivotAtLocal('clip_swivel_pivot', animGroup, [0, L.clipHubY, -L.bodyD * 0.5 - 0.018 * S], {
    role: 'clip_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
  }));
  const swivelHub = makeMesh('mic_clip_swivel_hub', new THREE.CylinderGeometry(0.068 * S, 0.076 * S, 0.032 * S, 16), matMetal);
  swivelHub.rotation.x = Math.PI * 0.5;
  swivelHub.position.set(0, 0, -0.012 * S);
  const innerJaw = makeMesh('mic_clip_inner_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.25 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matDarkMetal);
  innerJaw.position.set(0, -0.025 * S, -0.034 * S);
  const fulcrumPin = makeMesh('mic_clip_fulcrum_pin', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.132 * S, 12), matMetal);
  fulcrumPin.rotation.z = Math.PI * 0.5;
  fulcrumPin.position.set(0, 0.010 * S, -0.056 * S);
  clipSwivelPivot.add(swivelHub, innerJaw, fulcrumPin);

  const clipJawPivot = markNamedPart(mountPivotAtLocal('clip_jaw_pivot', clipSwivelPivot, [0, 0.010 * S, -0.056 * S], {
    role: 'clip_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
  }));
  const clipJawOffset = makeOffsetGroup(clipJawPivot, 'clip_open_offset', { rot: [pttPressed * 0.18, 0, 0] });

  const outerJawPts = [
    [-0.010 * S, 0.105 * S], [0.016 * S, 0.105 * S], [0.022 * S, 0.015 * S],
    [0.014 * S, -0.155 * S], [-0.016 * S, -0.165 * S], [-0.026 * S, -0.140 * S],
    [-0.006 * S, -0.125 * S], [-0.004 * S, 0.015 * S]
  ];
  const outerJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerJawPts, 0.112 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const outerJaw = markNamedPart(makeMesh('mic_clip_outer_jaw', outerJawGeo, matMetal));
  outerJaw.position.set(0, 0, -0.018 * S);
  clipJawOffset.add(outerJaw);
  outerJawGeo.dispose();

  const toothGeo = makeRoundedBox(0.092 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const tooth = makeMesh(`mic_clip_tooth_${i + 1}`, toothGeo, matDarkMetal);
    tooth.position.set(0, -0.095 * S - i * 0.024 * S, -0.006 * S);
    clipJawOffset.add(tooth);
  }
  toothGeo.dispose();

  // 8. Optional Helical Coiled Cord & Heavy-Duty Quick-Disconnect Radio Plug
  const cordGroup = makeGroup('mic_coiled_cord_assembly');
  if (hasCoiledCord) {
    const helixPts = [];
    const turns = 6.5;
    const steps = 68;
    const cordStartY = 0.032 * S;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const theta = u * turns * Math.PI * 2;
      const envelope = Math.sin(Math.min(1, u * 4.5) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - u) * 5.0) * Math.PI * 0.5);
      const rad = L.rHelix * envelope;
      const cx = -0.02 * S - u * 0.34 * S - Math.sin(u * Math.PI) * 0.05 * S;
      const cy = cordStartY + L.rHelix * 0.85 * Math.sin(u * Math.PI) + Math.sin(theta) * rad * 0.62;
      const cz = -0.01 * S - Math.sin(u * Math.PI) * 0.10 * S + Math.cos(theta) * rad;
      helixPts.push([cx, Math.max(L.rCord * 1.05, cy), cz]);
    }
    const cordGeo = makeTaperedTube(helixPts, L.rCord, 76, 8, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh('mic_coiled_cord', cordGeo, matRubber));
    cordGroup.add(cordMesh);
    cordGeo.dispose();

    const endPt = helixPts[helixPts.length - 1];
    const plugBody = markNamedPart(makeMesh('mic_radio_plug_body', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.064 * S, 0.145 * S, 0.014 * S, 2, 2.5)), matDarkMetal));
    plugBody.position.set(endPt[0] - 0.052 * S, 0.034 * S, endPt[2] + 0.018 * S);
    const plugBoot = makeMesh('mic_radio_plug_boot', makeRoundedBox(0.056 * S, 0.044 * S, 0.046 * S, 0.010 * S, 1, 2.4), matRubber);
    plugBoot.position.set(endPt[0] + 0.008 * S, 0.032 * S, endPt[2]);
    const plugScrew = makeMesh('mic_radio_plug_thumbscrew', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.030 * S, 12), matMetal);
    plugScrew.position.set(endPt[0] - 0.052 * S, 0.074 * S, endPt[2] + 0.018 * S);
    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.056 * S, 8);
    const pin1 = makeMesh('mic_radio_plug_pin_1', pinGeo, matMetal);
    pin1.rotation.x = Math.PI * 0.5;
    pin1.position.set(endPt[0] - 0.072 * S, 0.034 * S, endPt[2] + 0.106 * S);
    const pin2 = makeMesh('mic_radio_plug_pin_2', pinGeo, matMetal);
    pin2.rotation.x = Math.PI * 0.5;
    pin2.position.set(endPt[0] - 0.032 * S, 0.034 * S, endPt[2] + 0.106 * S);
    pinGeo.dispose();
    cordGroup.add(plugBody, plugBoot, plugScrew, pin1, pin2);
    animGroup.add(cordGroup);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.088 * S, -0.020 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY + L.bodyH * 0.16, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', clipSwivelPivot, [0, -0.045 * S, -0.052 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, { name: 'col_mic_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (hasCoiledCord) {
    addAutoCollider(cordGroup, { name: 'col_mic_cord', type: 'box', parentNode: animGroup, layer: 'prop' });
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