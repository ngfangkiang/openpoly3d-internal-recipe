// Asset: automated_defibrillator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Portable clinical Automated External Defibrillator (AED) with hollow control deck,
// hinged windowed protective lid, electrode pads, charging dock, and rescue prep pouch.

export const meta = {
  id: 'automated_defibrillator',
  name: 'Automated Defibrillator',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'medical_emergency_device', 'customizable_colorway'],
  sceneTags: ['medical', 'hospital', 'clinic', 'defibrillator', 'aed', 'emergency', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside AED control bay for electrode cartridges or status beacons',
    top_stack: 'Top center of closed AED protective lid for small triage props',
    slot_1: 'Side diagnostic port mount for telemetry cables or accessory clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'clinical_teal', 'paramedic_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRescuePouch: {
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
      min: 0.8,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Red AED Station',
      values: { colorway: 'rescue_red', accentColor: '', hasChargingDock: true, hasRescuePouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field AED',
      values: { colorway: 'clinical_teal', accentColor: '', hasChargingDock: false, hasRescuePouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Paramedic Open Unit',
      values: { colorway: 'paramedic_amber', accentColor: '', hasChargingDock: true, hasRescuePouch: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Active',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', hasChargingDock: true, hasRescuePouch: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Portable Clinic Kit',
      values: { colorway: 'clinical_teal', accentColor: '#3FB950', hasChargingDock: false, hasRescuePouch: true, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'medical_crash_cart',
    'hospital_vital_monitor',
    'first_aid_wall_cabinet',
    'emergency_oxygen_cylinder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'clinical_teal', 'paramedic_amber'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasRescuePouch = options.hasRescuePouch !== undefined ? Boolean(options.hasRescuePouch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasChargingDock, hasRescuePouch, openAmount, nightMode, scale: S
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
    rescue_red: {
      shell: '#C93B4B',
      deck: '#EEF3F7',
      rubber: '#2B313A',
      dock: '#DCE3EB',
      pouch: '#B83242',
      cable: '#2F6FD6',
      shock: '#FF5A2C',
      led: '#2EE67A',
      powerBtn: '#3B8C5A'
    },
    clinical_teal: {
      shell: '#2B8A9E',
      deck: '#F2F6FA',
      rubber: '#2F3742',
      dock: '#E2E9F0',
      pouch: '#247385',
      cable: '#F0B429',
      shock: '#FF4E33',
      led: '#00E5FF',
      powerBtn: '#35A866'
    },
    paramedic_amber: {
      shell: '#D98A2B',
      deck: '#F4F2EC',
      rubber: '#2A2E35',
      dock: '#3B424D',
      pouch: '#C93B4B',
      cable: '#3B8C5A',
      shock: '#FF3B4E',
      led: '#FFCC33',
      powerBtn: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const dockH = hasChargingDock ? 0.044 * S : 0;
  const footH = 0.018 * S;
  const footBaseY = hasChargingDock ? dockH - 0.006 * S : 0;
  const bodyW = 0.42 * S;
  const bodyH = 0.145 * S;
  const bodyD = 0.36 * S;
  const borderW = 0.032 * S;
  const recessDepth = bodyH * 0.62;
  const bodyCenterY = footBaseY + footH + bodyH * 0.5 - 0.004 * S;
  const bodyTopY = bodyCenterY + bodyH * 0.5;
  const innerW = bodyW - borderW * 2;
  const innerD = bodyD - borderW * 2;
  const deckY = bodyTopY - recessDepth + 0.004 * S;
  const deckThick = 0.014 * S;
  const deckTopY = deckY + deckThick;
  const lidH = 0.042 * S;
  const lidHingeY = bodyTopY;
  const lidHingeZ = -bodyD * 0.5;
  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;

  const L = strictLayout({
    S, dockH, footH, footBaseY, bodyW, bodyH, bodyD, borderW, recessDepth,
    bodyCenterY, bodyTopY, innerW, innerD, deckY, deckThick, deckTopY,
    lidH, lidHingeY, lidHingeZ, smoothVal
  });

  const matShell = makeMat('mat_aed_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matDeck = makeMat('mat_aed_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.48, metalness: 0.03, weathering: 'none'
  });
  const matRubber = makeMat('mat_aed_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matDock = makeMat('mat_aed_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.52, metalness: 0.05
  });
  const matMetal = makeMat('mat_aed_metal', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPouch = makeMat('mat_aed_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPads = makeMat('mat_aed_pads', 'secondary_trim', {
    color: '#F6F9FC', roughness: 0.50, metalness: 0.02
  });
  const matCable = makeMat('mat_aed_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.58, metalness: 0.04
  });
  const matPowerBtn = makeMat('mat_aed_power_btn', 'secondary_trim', {
    color: pal.powerBtn, roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_aed_glass', 'glass_clear', {
    color: '#D6F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matShock = makeMat('mat_aed_shock', 'emissive_core', {
    color: pal.shock, roughness: 0.18, metalness: 0.08,
    emissive: pal.shock, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.shock, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.shock, nightEmissiveIntensity: 1.45
  });
  const matLed = makeMat('mat_aed_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_aed_shell) matByName.mat_aed_shell.color.set(p.shell);
    if (matByName.mat_aed_deck) matByName.mat_aed_deck.color.set(p.deck);
    if (matByName.mat_aed_rubber) matByName.mat_aed_rubber.color.set(p.rubber);
    if (matByName.mat_aed_dock) matByName.mat_aed_dock.color.set(p.dock);
    if (matByName.mat_aed_pouch) matByName.mat_aed_pouch.color.set(p.pouch);
    if (matByName.mat_aed_cable) matByName.mat_aed_cable.color.set(p.cable);
    if (matByName.mat_aed_power_btn) matByName.mat_aed_power_btn.color.set(p.powerBtn);
    if (matByName.mat_aed_shock) {
      matByName.mat_aed_shock.color.set(p.shock);
      setDayEmissive(matByName.mat_aed_shock, p.shock, 0.22);
      setNightEmissive(matByName.mat_aed_shock, p.shock, 1.45);
    }
    if (matByName.mat_aed_led) {
      matByName.mat_aed_led.color.set(gHex);
      setDayEmissive(matByName.mat_aed_led, gHex, 0.28);
      setNightEmissive(matByName.mat_aed_led, gHex, 1.60);
    }
  });

  // ---- 1. Optional Charging Dock Cradle ----
  if (hasChargingDock) {
    const dockW = L.bodyW + 0.072 * S;
    const dockD = L.bodyD + 0.056 * S;
    const dockBase = markNamedPart(makeMesh(
      'aed_charging_dock',
      bakeConvexEdgeHighlight(makeRoundedBox(dockW, L.dockH, dockD, 0.012 * S, 2, 2.4)),
      matDock
    ));
    dockBase.position.set(0, L.dockH * 0.5, 0);
    animGroup.add(dockBase);

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, L.bodyD * 0.62, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`aed_dock_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matDock);
      wing.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.dockH + 0.016 * S, 0);
      animGroup.add(wing);
    }
    wingGeo.dispose();

    const dockLedBar = makeMesh('aed_dock_status_bar', makeRoundedBox(0.11 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLed, false);
    dockLedBar.position.set(0, L.dockH * 0.52, dockD * 0.5 + 0.002 * S);
    animGroup.add(dockLedBar);

    const rearMountBracket = makeMesh('aed_dock_wall_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matMetal);
    rearMountBracket.position.set(0, L.dockH * 0.5, -dockD * 0.5 - 0.004 * S);
    const powerBoot = makeMesh('aed_dock_power_boot', makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.3), matRubber);
    powerBoot.position.set(0.14 * S, L.dockH * 0.48, -dockD * 0.5 - 0.010 * S);
    animGroup.add(rearMountBracket, powerBoot);
  }

  // ---- 2. Main Hollow Chassis & Corner Bumpers ----
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.borderW, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('aed_chassis_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeRoundedBox(0.064 * S, L.footH, 0.064 * S, 0.008 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH + 0.008 * S, 0.056 * S, 0.014 * S, 2, 2.25));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`aed_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), L.footBaseY + L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.052 * S));
      const bumper = makeMesh(`aed_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(foot, bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // ---- 3. Integrated Front Carry Handle (+Z) ----
  const handleZ = L.bodyD * 0.5 + 0.064 * S;
  const handleY = L.bodyCenterY - 0.016 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `aed_handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.115 * S, handleY, L.bodyD * 0.5 - 0.012 * S],
      [sx * 0.115 * S, handleY, handleZ],
      0.015 * S, matShell, { parent: animGroup, embed: 0.010 * S }
    );
  }
  const handleBar = markNamedPart(makeMesh(
    'aed_carry_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.258 * S, 0.030 * S, 0.032 * S, 0.011 * S, 2, 2.3)),
    matShell
  ));
  handleBar.position.set(0, handleY, handleZ);
  const handleGrip = makeMesh('aed_handle_grip', makeRoundedBox(0.165 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.2), matRubber);
  handleGrip.position.set(0, handleY, handleZ);
  animGroup.add(handleBar, handleGrip);

  // ---- 4. Interior Clinical Control Deck (Hollow Cavity) ----
  const deckPlate = markNamedPart(makeMesh(
    'aed_control_deck',
    makeRoundedBox(L.innerW - 0.010 * S, L.deckThick, L.innerD - 0.010 * S, 0.004 * S, 1, 2.5),
    matDeck
  ));
  deckPlate.position.set(0, L.deckY + L.deckThick * 0.5, 0);
  animGroup.add(deckPlate);

  // ECG Display Bezel + Opaque Full-Bleed Screen Decal + Glass Lens
  const screenX = 0.068 * S;
  const screenZ = -0.052 * S;
  const screenW = 0.156 * S;
  const screenD = 0.104 * S;
  const screenBezel = markNamedPart(makeMesh(
    'aed_ecg_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(screenW, 0.016 * S, screenD, 0.005 * S, 1, 2.5)),
    matRubber
  ));
  screenBezel.position.set(screenX, L.deckTopY + 0.008 * S, screenZ);
  animGroup.add(screenBezel);

  const matEcgDecal = makeCanvasDecal('mat_aed_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.14)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2EE67A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AED READY', 24, 42, 220);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('200 J', w - 110, 42, 95);
    ctx2d.strokeStyle = '#2EE67A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 142);
    ctx2d.lineTo(95, 142);
    ctx2d.lineTo(118, 120);
    ctx2d.lineTo(136, 152);
    ctx2d.lineTo(160, 62);
    ctx2d.lineTo(182, 186);
    ctx2d.lineTo(204, 142);
    ctx2d.lineTo(286, 142);
    ctx2d.lineTo(312, 118);
    ctx2d.lineTo(332, 154);
    ctx2d.lineTo(356, 66);
    ctx2d.lineTo(378, 184);
    ctx2d.lineTo(400, 142);
    ctx2d.lineTo(492, 142);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('1 APPLY PADS   2 STAND CLEAR', 24, h - 22, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#14382B', dayEmissiveIntensity: 0.35,
    nightEmissive: '#22C97A', nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('aed_ecg_display_decal', screenBezel, matEcgDecal, [screenW - 0.018 * S, screenD - 0.018 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });
  const screenGlass = makeMesh('aed_ecg_glass', makeRoundedBox(screenW - 0.014 * S, 0.004 * S, screenD - 0.014 * S, 0.002 * S, 1, 2.5), matGlass, false);
  screenGlass.position.set(screenX, L.deckTopY + 0.021 * S, screenZ);
  animGroup.add(screenGlass);

  // Tactile Controls: Power Button, Illuminated Shock Button, Mode Switch, Speaker Louvers
  const powerBtn = markNamedPart(makeMesh(
    'aed_power_button',
    bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.042 * S, 0.012 * S, 2, 2.3)),
    matPowerBtn
  ));
  powerBtn.position.set(0.118 * S, L.deckTopY + 0.008 * S, 0.052 * S);

  const shockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, -0.022 * S], [0.034 * S, -0.022 * S], [0.028 * S, 0.026 * S], [0, 0.038 * S], [-0.028 * S, 0.026 * S]],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const shockBezel = makeMesh('aed_shock_bezel', shockBezelGeo, matRubber);
  shockBezel.position.set(0.038 * S, L.deckTopY + 0.007 * S, 0.056 * S);
  shockBezelGeo.dispose();

  const shockBtn = markNamedPart(makeMesh(
    'aed_shock_button',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.042 * S, 0.010 * S, 2, 2.3)),
    matShock, false
  ));
  shockBtn.position.set(0.038 * S, L.deckTopY + 0.014 * S, 0.056 * S);

  const modeSwitchBase = makeMesh('aed_mode_switch_base', makeRoundedBox(0.046 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRubber);
  modeSwitchBase.position.set(0.118 * S, L.deckTopY + 0.006 * S, 0.106 * S);
  const modeSwitchKnob = makeMesh('aed_mode_switch_knob', makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4), matMetal);
  modeSwitchKnob.position.set(0.110 * S, L.deckTopY + 0.014 * S, 0.106 * S);
  animGroup.add(powerBtn, shockBezel, shockBtn, modeSwitchBase, modeSwitchKnob);

  const slatGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`aed_speaker_slat_${i + 1}`, slatGeo, matRubber);
    slat.position.set(0.038 * S, L.deckTopY + 0.003 * S, 0.098 * S + i * 0.011 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Twin Electrode Pads + Placement Diagram Decal + Pre-Connected Lead Cable
  const padX = -0.092 * S;
  const padZ = -0.018 * S;
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.012 * S, 0.138 * S, 0.016 * S, 2, 2.3));
  const padBot = makeMesh('aed_electrode_pad_1', padGeo, matPads);
  padBot.position.set(padX - 0.005 * S, L.deckTopY + 0.008 * S, padZ - 0.004 * S);
  padBot.rotation.y = 0.08;
  const padTop = markNamedPart(makeMesh('aed_electrode_pad_2', padGeo, matPads));
  padTop.position.set(padX + 0.004 * S, L.deckTopY + 0.023 * S, padZ + 0.004 * S);
  padTop.rotation.y = -0.06;
  animGroup.add(padBot, padTop);
  padGeo.dispose();

  const matPadDiagram = makeCanvasDecal('mat_aed_pad_diagram', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B8A9E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D6E4EE';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 58, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.30, 86, w * 0.40, 102);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.34, 98, 28, 34);
    ctx2d.fillRect(w * 0.52, 138, 28, 34);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PAD PLACEMENT', 28, h - 22, w - 56);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.02 });
  mountSurfaceDecal('aed_pad_placement_decal', padTop, matPadDiagram, [0.090 * S, 0.112 * S], {
    face: '+y',
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });

  const plugPort = makeMesh('aed_lead_plug_port', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.4)), matCable);
  plugPort.position.set(-0.092 * S, L.deckTopY + 0.012 * S, 0.100 * S);
  animGroup.add(plugPort);

  const cablePts = [
    [-0.092 * S, L.deckTopY + 0.016 * S, 0.088 * S],
    [-0.135 * S, L.deckTopY + 0.024 * S, 0.068 * S],
    [-0.148 * S, L.deckTopY + 0.026 * S, 0.018 * S],
    [-0.118 * S, L.deckTopY + 0.022 * S, -0.008 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0065 * S, 14, 8, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('aed_electrode_cable', cableGeo, matCable));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 5. Rear Battery Cartridge & Acoustic Louvers (-Z Face) ----
  const batPack = markNamedPart(makeMesh(
    'aed_battery_cartridge',
    bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.4)),
    matRubber
  ));
  batPack.position.set(0, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.008 * S);
  const batLatch = makeMesh('aed_battery_latch', makeRoundedBox(0.048 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
  batLatch.position.set(0, L.bodyCenterY + 0.032 * S, -L.bodyD * 0.5 - 0.020 * S);
  animGroup.add(batPack, batLatch);

  const matRearLabel = makeCanvasDecal('mat_aed_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LI-MNO2 BATTERY 12V', 18, 38, w - 36);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('CLINICAL SERIES · IP55', 18, 72, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 90, w - 36, 18);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04 });
  mountSurfaceDecal('aed_battery_label_decal', batPack, matRearLabel, [0.145 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rearVentGeo = makeRoundedBox(0.042 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let v = 0; v < 3; v++) {
      const vent = makeMesh(`aed_rear_vent_${sx > 0 ? 'l' : 'r'}_${v + 1}`, rearVentGeo, matRubber);
      vent.position.set(sx * 0.142 * S, L.bodyCenterY - 0.026 * S + v * 0.022 * S, -L.bodyD * 0.5 - 0.002 * S);
      animGroup.add(vent);
    }
  }
  rearVentGeo.dispose();

  // ---- 6. Left Side (+X) Status Beacon & Diagnostic Port ----
  const beaconBase = makeMesh('aed_status_beacon_collar', makeRoundedBox(0.020 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.4), matMetal);
  beaconBase.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.018 * S, 0.048 * S);
  const beaconLed = markNamedPart(makeMesh('aed_status_led_dome', new THREE.SphereGeometry(0.016 * S, 10, 8), matLed, false));
  beaconLed.position.set(L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY + 0.018 * S, 0.048 * S);
  const diagFlap = makeMesh('aed_diag_port_cover', makeRoundedBox(0.014 * S, 0.036 * S, 0.056 * S, 0.005 * S, 1, 2.4), matRubber);
  diagFlap.position.set(L.bodyW * 0.5 + 0.003 * S, L.bodyCenterY - 0.014 * S, -0.044 * S);
  animGroup.add(beaconBase, beaconLed, diagFlap);

  // ---- 7. Optional Right-Side (-X) Emergency Prep Pouch ----
  if (hasRescuePouch) {
    const pouchW = 0.068 * S;
    const pouchH = 0.118 * S;
    const pouchD = 0.210 * S;
    const pouchX = -(L.bodyW * 0.5 + pouchW * 0.5 + 0.006 * S);
    const pouchMesh = markNamedPart(makeMesh(
      'aed_rescue_pouch',
      makeRoundedBox(pouchW, pouchH, pouchD, 0.016 * S, 2, 2.2),
      matPouch
    ));
    pouchMesh.position.set(pouchX, L.bodyCenterY + 0.004 * S, 0.008 * S);
    animGroup.add(pouchMesh);

    const strapGeo = makeRoundedBox(pouchW + 0.028 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`aed_pouch_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matRubber);
      strap.position.set(pouchX + 0.010 * S, L.bodyCenterY + 0.004 * S, 0.008 * S + sz * 0.062 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const zipPull = makeMesh('aed_pouch_zipper_pull', makeRoundedBox(0.014 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    zipPull.position.set(pouchX, L.bodyCenterY + pouchH * 0.5 + 0.008 * S, 0.056 * S);
    animGroup.add(zipPull);

    const matCrossDecal = makeCanvasDecal('mat_aed_pouch_cross', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 96, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2B8A9E';
      ctx2d.fillRect(w * 0.5 - 22, h * 0.5 - 64, 44, 128);
      ctx2d.fillRect(w * 0.5 - 64, h * 0.5 - 22, 128, 44);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.02 });
    mountSurfaceDecal('aed_pouch_cross_decal', pouchMesh, matCrossDecal, [0.072 * S, 0.072 * S], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // ---- 8. Hinged Protective Windowed Lid (Zeroed Rest Pose) ----
  const lowerKnuckleGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lk = makeMesh(`aed_hinge_base_${sx > 0 ? 'l' : 'r'}`, lowerKnuckleGeo, matRubber);
    lk.position.set(sx * 0.115 * S, L.lidHingeY - 0.009 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(lk);
  }
  lowerKnuckleGeo.dispose();
  makeStrutBetween(
    'aed_hinge_pin',
    [-0.148 * S, L.lidHingeY, L.lidHingeZ - 0.006 * S],
    [0.148 * S, L.lidHingeY, L.lidHingeZ - 0.006 * S],
    0.007 * S, matMetal, { parent: animGroup, embed: 0.005 * S }
  );

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const rearBarD = 0.078 * S;
  const frontBarD = 0.056 * S;
  const sideBarW = 0.046 * S;
  const winW = L.bodyW - sideBarW * 2;
  const winD = L.bodyD - rearBarD - frontBarD;

  const lidRearRail = markNamedPart(makeMesh(
    'aed_lid_rear_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lidH, rearBarD, 0.011 * S, 2, L.smoothVal)),
    matShell
  ));
  lidRearRail.position.set(0, L.lidH * 0.5, rearBarD * 0.5);

  const lidFrontRail = makeMesh(
    'aed_lid_front_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lidH, frontBarD, 0.011 * S, 2, L.smoothVal)),
    matShell
  );
  lidFrontRail.position.set(0, L.lidH * 0.5, L.bodyD - frontBarD * 0.5);

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBarW, L.lidH - 0.002 * S, winD + 0.008 * S, 0.009 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const sr = makeMesh(`aed_lid_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matShell);
    sr.position.set(sx * (L.bodyW * 0.5 - sideBarW * 0.5), L.lidH * 0.5, rearBarD + winD * 0.5);
    lidOffset.add(sr);
  }
  sideRailGeo.dispose();

  const lidGlass = markNamedPart(makeMesh(
    'aed_lid_window_glass',
    makeRoundedBox(winW + 0.010 * S, 0.008 * S, winD + 0.010 * S, 0.003 * S, 1, 2.5),
    matGlass, false
  ));
  lidGlass.position.set(0, L.lidH * 0.68, rearBarD + winD * 0.5);

  const lidLatch = markNamedPart(makeMesh(
    'aed_lid_pull_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3)),
    matShock
  ));
  lidLatch.position.set(0, 0.014 * S, L.bodyD + 0.010 * S);

  const upperKnuckleGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const uk = makeMesh(`aed_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, upperKnuckleGeo, matMetal);
    uk.position.set(sx * 0.072 * S, 0.008 * S, -0.004 * S);
    lidOffset.add(uk);
  }
  upperKnuckleGeo.dispose();

  lidOffset.add(lidRearRail, lidFrontRail, lidGlass, lidLatch);

  const matAedBadge = makeCanvasDecal('mat_aed_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B8A9E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(76, 56, 22, 0, Math.PI * 2);
    ctx2d.arc(108, 56, 22, 0, Math.PI * 2);
    ctx2d.moveTo(55, 64);
    ctx2d.lineTo(92, 108);
    ctx2d.lineTo(129, 64);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFCC33';
    ctx2d.beginPath();
    ctx2d.moveTo(96, 36);
    ctx2d.lineTo(78, 70);
    ctx2d.lineTo(94, 70);
    ctx2d.lineTo(86, 102);
    ctx2d.lineTo(110, 62);
    ctx2d.lineTo(94, 62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('AED', 152, 84, 160);
    ctx2d.fillStyle = '#2B8A9E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DEFIBRILLATOR', 316, 78, 174);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('aed_lid_badge_decal', lidRearRail, matAedBadge, [0.24 * S, 0.056 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.012 * S, L.bodyCenterY - 0.014 * S, -0.044 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_aed_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_aed_lid',
    type: 'box',
    parentNode: lidOffset,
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