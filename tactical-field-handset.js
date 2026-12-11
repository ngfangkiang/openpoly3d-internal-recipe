// Asset: tactical_field_handset | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Armored PRC-style field radio, folding tape-blade antenna, PTT lever, rotary channel dial, backlit LCD, optional charging dock

export const meta = {
  id: 'tactical_field_handset',
  name: 'Tactical Field Handset',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'comms_device', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'radio', 'handset', 'comms', 'retro_tech', 'field', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right-side tactical accessory rail for audio headsets, GPS pucks, or compact modules',
    top_stack: 'Top-shoulder hardpoint for signal repeaters or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'stealth_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    antennaLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.26,
      max: 0.62,
      step: 0.04
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    antennaFold: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Olive Comms Unit',
      values: { colorway: 'olive_drab', accentColor: '', antennaLength: 0.42, hasChargingDock: true, antennaFold: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Patrol Handset',
      values: { colorway: 'stealth_ops', accentColor: '', antennaLength: 0.26, hasChargingDock: false, antennaFold: 0.8, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Long-Range Command Rig',
      values: { colorway: 'desert_tan', accentColor: '', antennaLength: 0.62, hasChargingDock: true, antennaFold: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Ops Recon Radio',
      values: { colorway: 'stealth_ops', accentColor: '#00E5FF', antennaLength: 0.46, hasChargingDock: true, antennaFold: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stowed Field Handset',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', antennaLength: 0.34, hasChargingDock: false, antennaFold: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_field_case',
    'military_headset_mic',
    'rugged_gps_tracker',
    'portable_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'stealth_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const antennaLength = clamp(options.antennaLength, 0.26, 0.62, 0.42);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const antennaFold = clamp(options.antennaFold, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, antennaLength, hasChargingDock, antennaFold, nightMode, scale: scaleVal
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
    olive_drab:  { body: '#4A5743', rubber: '#282C30', metal: '#555E68', brass: '#D4A24C', dock: '#343A36', led: '#39FF88', screenBg: '#16281E', screenFg: '#7CFF9E' },
    desert_tan:  { body: '#9C8767', rubber: '#332F2B', metal: '#5C5852', brass: '#D9A74A', dock: '#484138', led: '#FF9E2C', screenBg: '#241E14', screenFg: '#FFC96B' },
    stealth_ops: { body: '#363C44', rubber: '#1F2328', metal: '#6E7885', brass: '#C89E4A', dock: '#272C33', led: '#00E5FF', screenBg: '#0E1F2A', screenFg: '#5CEEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const dockFootH = 0.014 * S;
  const dockBaseH = 0.082 * S;
  const dockW = 0.275 * S;
  const dockD = 0.215 * S;
  const handsetBaseY = hasChargingDock ? (dockFootH + 0.036 * S) : 0.0;
  const bodyW = 0.205 * S;
  const bodyH = 0.435 * S;
  const bodyD = 0.118 * S;
  const bodyCenterY = handsetBaseY + bodyH * 0.5;
  const bodyTopY = handsetBaseY + bodyH;
  const antLen = antennaLength * S;
  const antX = bodyW * 0.27;
  const antZ = -bodyD * 0.14;
  const dialX = -bodyW * 0.24;
  const dialZ = 0.008 * S;
  const pttX = bodyW * 0.5;
  const pttY = handsetBaseY + bodyH * 0.64;

  const L = strictLayout({
    S, dockFootH, dockBaseH, dockW, dockD, handsetBaseY,
    bodyW, bodyH, bodyD, bodyCenterY, bodyTopY,
    antLen, antX, antZ, dialX, dialZ, pttX, pttY
  });

  const smoothVal = roleProfile.smoothness || 2.45;

  const matBody = makeMat('mat_handset_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_handset_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matDock = makeMat('mat_handset_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.78, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_handset_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_handset_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_handset_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLed = makeMat('mat_handset_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdScreen = makeCanvasDecal('mat_handset_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = pal.screenFg;
    for (let i = 0; i < 4; i++) {
      const bh = 10 + i * 7;
      ctx2d.fillRect(20 + i * 11, 46 - bh, 7, bh);
    }
    ctx2d.strokeRect(w - 58, 22, 34, 18);
    ctx2d.fillRect(w - 24, 27, 5, 8);
    ctx2d.fillRect(w - 54, 26, 22, 10);

    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('148.625', 20, 96, w - 40);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CH-07 ALPHA', 20, 126, w - 40);
    ctx2d.fillText('AES-256  TX-OK', 20, 156, w - 40);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 58);
    ctx2d.lineTo(w - 16, 58);
    ctx2d.stroke();
  }, {
    width: 256, height: 192, roughness: 0.16, metalness: 0.12, transparent: false,
    emissive: pal.screenFg, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: pal.screenFg, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearSpec = makeCanvasDecal('mat_handset_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B3';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, w - 32, 22);
    ctx2d.fillStyle = '#181B1E';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('PRC-9X TACTICAL', 24, 32, w - 48);
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SPEC: MIL-810G', 22, 66, w - 44);
    ctx2d.fillText('PWR: 12V LI-ION', 22, 88, w - 44);
    ctx2d.fillText('S/N: OP3D-0482', 22, 110, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_handset_body) matByName.mat_handset_body.color.set(p.body);
    if (matByName.mat_handset_rubber) matByName.mat_handset_rubber.color.set(p.rubber);
    if (matByName.mat_handset_dock) matByName.mat_handset_dock.color.set(p.dock);
    if (matByName.mat_handset_metal) matByName.mat_handset_metal.color.set(p.metal);
    if (matByName.mat_handset_brass) matByName.mat_handset_brass.color.set(p.brass);
    if (matByName.mat_handset_led) {
      matByName.mat_handset_led.color.set(lHex);
      setDayEmissive(matByName.mat_handset_led, lHex, 0.22);
      setNightEmissive(matByName.mat_handset_led, lHex, 1.45);
    }
    if (matByName.mat_handset_lcd) {
      setDayEmissive(matByName.mat_handset_lcd, p.screenFg, 0.16);
      setNightEmissive(matByName.mat_handset_lcd, lHex, 0.95);
    }
  });

  // ---- Primary Chassis & Rubber Shock Armor ----
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  });
  const chassisMesh = markNamedPart(makeMesh('handset_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const capBotGeo = makeRoundedBox(L.bodyW + 0.014 * S, 0.048 * S, L.bodyD + 0.014 * S, 0.016 * S, 2, 2.35);
  const capBot = markNamedPart(makeMesh('handset_bumper_bottom', capBotGeo, matRubber));
  capBot.position.set(0, L.handsetBaseY + 0.024 * S, 0);
  animGroup.add(capBot);
  capBotGeo.dispose();

  const capTopGeo = makeRoundedBox(L.bodyW * 0.97 + 0.012 * S, 0.036 * S, L.bodyD * 0.97 + 0.012 * S, 0.012 * S, 2, 2.35);
  const capTop = markNamedPart(makeMesh('handset_bumper_top', capTopGeo, matRubber));
  capTop.position.set(0, L.bodyTopY - 0.014 * S, 0);
  animGroup.add(capTop);
  capTopGeo.dispose();

  const sideBolsterGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.68, L.bodyD * 0.78, 0.008 * S, 2, 2.3);
  const gripRibGeo = makeRoundedBox(0.009 * S, 0.012 * S, L.bodyD * 0.62, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bolster = makeMesh(`handset_side_bolster_${tag}`, sideBolsterGeo, matRubber);
    bolster.position.set(sx * (L.bodyW * 0.5 + 0.001 * S), L.handsetBaseY + L.bodyH * 0.44, 0);
    animGroup.add(bolster);
    for (let i = 0; i < 4; i++) {
      const rib = makeMesh(`handset_grip_rib_${tag}_${i + 1}`, gripRibGeo, matRubber);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.handsetBaseY + (0.105 + i * 0.034) * S, 0);
      animGroup.add(rib);
    }
  }
  sideBolsterGeo.dispose();
  gripRibGeo.dispose();

  // ---- Front Face (+Z): Speaker Grille, Recessed LCD, Tactile Keypad ----
  const spkW = L.bodyW * 0.74;
  const spkH = 0.088 * S;
  const spkY = L.handsetBaseY + L.bodyH * 0.80;
  const spkBezelGeo = makeRecessedPanel(spkW, spkH, 0.024 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const spkBezel = markNamedPart(makeMesh('handset_speaker_bezel', spkBezelGeo, matRubber));
  spkBezel.position.set(0, spkY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(spkBezel);
  spkBezelGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(spkW - 0.030 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`handset_speaker_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, spkY + (0.022 - i * 0.0145) * S, L.bodyD * 0.5 + 0.011 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const ledGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.010 * S, 8);
  ledGeo.rotateX(Math.PI / 2);
  const ledPwr = makeMesh('handset_led_pwr', ledGeo, matLed, false);
  ledPwr.position.set(L.bodyW * 0.30, L.handsetBaseY + L.bodyH * 0.915, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(ledPwr);
  const ledTx = makeMesh('handset_led_tx', ledGeo, matLed, false);
  ledTx.position.set(L.bodyW * 0.19, L.handsetBaseY + L.bodyH * 0.915, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(ledTx);
  ledGeo.dispose();

  const lcdW = L.bodyW * 0.76;
  const lcdH = 0.112 * S;
  const lcdY = L.handsetBaseY + L.bodyH * 0.54;
  const lcdBezelGeo = makeRecessedPanel(lcdW, lcdH, 0.026 * S, 0.013 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const lcdBezel = markNamedPart(makeMesh('handset_lcd_bezel', lcdBezelGeo, matRubber));
  lcdBezel.position.set(0, lcdY, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdBackingGeo = makeRoundedBox(lcdW - 0.028 * S, lcdH - 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const lcdBacking = makeMesh('handset_lcd_backing', lcdBackingGeo, matDock, false);
  lcdBacking.position.set(0, lcdY, L.bodyD * 0.5 + 0.011 * S);
  animGroup.add(lcdBacking);
  lcdBackingGeo.dispose();

  mountSurfaceDecal('handset_lcd_decal', lcdBacking, matLcdScreen, [lcdW - 0.032 * S, lcdH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const padW = L.bodyW * 0.76;
  const padH = 0.132 * S;
  const padY = L.handsetBaseY + L.bodyH * 0.235;
  const padBezelGeo = makeRecessedPanel(padW, padH, 0.022 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const padBezel = markNamedPart(makeMesh('handset_keypad_bezel', padBezelGeo, matRubber));
  padBezel.position.set(0, padY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(padBezel);
  padBezelGeo.dispose();

  const softKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const sk = makeMesh(`handset_softkey_${i + 1}`, softKeyGeo, i === 1 ? matBrass : matMetal);
    sk.position.set((-0.042 + i * 0.042) * S, padY + 0.042 * S, L.bodyD * 0.5 + 0.013 * S);
    animGroup.add(sk);
  }
  softKeyGeo.dispose();

  const numKeyGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.011 * S, 0.003 * S, 1, 2.4);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const kIdx = row * 3 + col + 1;
      const nk = makeMesh(`handset_numkey_${kIdx}`, numKeyGeo, matDock);
      nk.position.set(
        (-0.040 + col * 0.040) * S,
        padY + (0.014 - row * 0.026) * S,
        L.bodyD * 0.5 + 0.012 * S
      );
      animGroup.add(nk);
    }
  }
  numKeyGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.006 * S, 6);
  screwGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const [syIdx, sy] of [[1, 0.88], [2, 0.11]]) {
      const screw = makeMesh(`handset_front_bolt_${sx > 0 ? 'l' : 'r'}_${syIdx}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.42), L.handsetBaseY + L.bodyH * sy, L.bodyD * 0.5 + 0.003 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // ---- Top Shoulder (+Y): Folding Whip Antenna, Rotary Dial, Volume Knob, Roll Cage, Strobe ----
  const bncGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.017 * S, 0.018 * S],
    [0.019 * S, 0.026 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const bncBase = markNamedPart(makeMesh('handset_antenna_bnc', bncGeo, matMetal));
  bncBase.position.set(L.antX, L.bodyTopY - 0.004 * S, L.antZ);
  animGroup.add(bncBase);
  bncGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.antX, L.bodyTopY + 0.028 * S, L.antZ], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: antennaFold
  }));
  const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_fold_offset', { rot: [-antennaFold * 1.65, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const knuckle = makeMesh('handset_antenna_knuckle', knuckleGeo, matRubber);
  knuckle.position.set(0, 0.012 * S, 0);
  antennaOffset.add(knuckle);
  knuckleGeo.dispose();

  const bladeGeo = makeTaperedTube(
    [[0, 0.022 * S, 0], [0, L.antLen * 0.45, -0.004 * S], [0, L.antLen * 0.92, -0.010 * S]],
    [0.011 * S, 0.0095 * S, 0.0075 * S],
    { profile: 'strap', aspect: 0.30, widthHint: [1, 0, 0], tubularSeg: 14, radialSeg: 8 }
  );
  const bladeMesh = markNamedPart(makeMesh('handset_antenna_blade', bladeGeo, matRubber));
  antennaOffset.add(bladeMesh);
  bladeGeo.dispose();

  const antTipGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.010 * S, 0.014 * S], [0.007 * S, 0.028 * S], [0, 0.032 * S]
  ], 10);
  const antTip = makeMesh('handset_antenna_tip', antTipGeo, matBrass);
  antTip.position.set(0, L.antLen * 0.90, -0.010 * S);
  antennaOffset.add(antTip);
  antTipGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.dialX, L.bodyTopY, L.dialZ], {
    role: 'channel_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const dialGeo = makeLatheProfile([
    [0, -0.004 * S], [0.026 * S, -0.004 * S], [0.026 * S, 0.012 * S],
    [0.022 * S, 0.016 * S], [0.021 * S, 0.038 * S], [0.017 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const dialMesh = markNamedPart(makeMesh('handset_channel_dial', dialGeo, matMetal));
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialNotchGeo = makeRoundedBox(0.006 * S, 0.008 * S, 0.016 * S, 0.0015 * S, 1, 2.4);
  const dialNotch = makeMesh('handset_dial_notch', dialNotchGeo, matBrass);
  dialNotch.position.set(0, 0.044 * S, 0.008 * S);
  dialPivot.add(dialNotch);
  dialNotchGeo.dispose();

  const volGeo = makeLatheProfile([
    [0, -0.004 * S], [0.019 * S, -0.004 * S], [0.019 * S, 0.010 * S],
    [0.015 * S, 0.030 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const volKnob = makeMesh('handset_volume_knob', volGeo, matRubber);
  volKnob.position.set(0.004 * S, L.bodyTopY, 0.012 * S);
  animGroup.add(volKnob);
  volGeo.dispose();

  const rollGuardGeo = makeTaperedTube([
    [-L.bodyW * 0.42, L.bodyTopY - 0.008 * S, 0.024 * S],
    [-L.bodyW * 0.41, L.bodyTopY + 0.052 * S, 0.024 * S],
    [-L.bodyW * 0.08, L.bodyTopY + 0.054 * S, 0.024 * S],
    [-L.bodyW * 0.06, L.bodyTopY - 0.008 * S, 0.024 * S]
  ], 0.0065 * S, { tubularSeg: 14, radialSeg: 8 });
  const rollGuard = makeMesh('handset_knob_guard', rollGuardGeo, matMetal);
  animGroup.add(rollGuard);
  rollGuardGeo.dispose();

  const strobeCoreGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const strobeCore = makeMesh('handset_strobe_core', strobeCoreGeo, matLed, false);
  strobeCore.position.set(-L.bodyW * 0.30, L.bodyTopY + 0.008 * S, -L.bodyD * 0.24);
  animGroup.add(strobeCore);
  strobeCoreGeo.dispose();

  const strobeDomeGeo = new THREE.SphereGeometry(0.015 * S, 12, 8);
  const strobeDome = makeMesh('handset_strobe_dome', strobeDomeGeo, matGlass, false);
  strobeDome.position.set(-L.bodyW * 0.30, L.bodyTopY + 0.008 * S, -L.bodyD * 0.24);
  animGroup.add(strobeDome);
  strobeDomeGeo.dispose();

  // ---- Left Side (+X): Articulated Push-To-Talk (PTT) Lever ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pttX, L.pttY, 0], {
    role: 'ptt_trigger',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-16, 0] }
  }));
  const pttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.052 * S, 0.006 * S, 2, 2.4));
  const pttPaddle = markNamedPart(makeMesh('handset_ptt_paddle', pttGeo, matBrass));
  pttPaddle.position.set(0.008 * S, 0, 0);
  leverPivot.add(pttPaddle);
  pttGeo.dispose();

  const pttGuardGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.064 * S, 0.003 * S, 1, 2.5);
  for (const [gIdx, gy] of [[1, 0.054 * S], [2, -0.054 * S]]) {
    const pg = makeMesh(`handset_ptt_guard_${gIdx}`, pttGuardGeo, matMetal);
    pg.position.set(L.pttX + 0.005 * S, L.pttY + gy, 0);
    animGroup.add(pg);
  }
  pttGuardGeo.dispose();

  // ---- Right Side (-X): 6-Pin Audio Port & Tactical Accessory Rail ----
  const portGeo = makeLatheProfile([
    [0, -0.006 * S], [0.021 * S, -0.006 * S], [0.021 * S, 0.014 * S],
    [0.016 * S, 0.018 * S], [0.014 * S, 0.018 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  portGeo.rotateZ(Math.PI / 2);
  const audioPort = markNamedPart(makeMesh('handset_audio_port', portGeo, matMetal));
  audioPort.position.set(-L.bodyW * 0.5 - 0.002 * S, L.handsetBaseY + L.bodyH * 0.72, 0);
  animGroup.add(audioPort);
  portGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.052 * S], [0.022 * S, -0.052 * S], [0.022 * S, 0.052 * S], [-0.022 * S, 0.052 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const sideRail = markNamedPart(makeMesh('handset_side_rail', railGeo, matMetal));
  sideRail.position.set(-L.bodyW * 0.5 - 0.010 * S, L.handsetBaseY + L.bodyH * 0.44, 0);
  animGroup.add(sideRail);
  railGeo.dispose();

  // ---- Back Face (-Z): Battery Pack, Cooling Fins, Belt Clip & Spec Plate ----
  const battW = L.bodyW * 0.84;
  const battH = L.bodyH * 0.66;
  const battD = 0.028 * S;
  const battY = L.handsetBaseY + L.bodyH * 0.42;
  const battGeo = makeRoundedBox(battW, battH, battD, 0.008 * S, 2, 2.4);
  const battMesh = markNamedPart(makeMesh('handset_battery_pack', battGeo, matDock));
  battMesh.position.set(0, battY, -L.bodyD * 0.5 - battD * 0.32);
  animGroup.add(battMesh);
  battGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`handset_batt_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal);
    latch.position.set(sx * (battW * 0.48), battY + battH * 0.34, -L.bodyD * 0.5 - battD * 0.45);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const finGeo = makeRoundedBox(battW * 0.74, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`handset_rear_fin_${i + 1}`, finGeo, matRubber);
    fin.position.set(0, L.handsetBaseY + L.bodyH * (0.86 - i * 0.034), -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.0, 0.068 * S], [-0.016 * S, 0.068 * S], [-0.026 * S, 0.022 * S],
    [-0.024 * S, -0.056 * S], [-0.036 * S, -0.072 * S], [-0.022 * S, -0.078 * S],
    [-0.010 * S, -0.054 * S], [-0.012 * S, 0.022 * S], [0.0, 0.044 * S]
  ], 0.046 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const beltClip = markNamedPart(makeMesh('handset_belt_clip', clipGeo, matMetal));
  beltClip.position.set(0, battY + 0.036 * S, -L.bodyD * 0.5 - battD * 0.78);
  animGroup.add(beltClip);
  clipGeo.dispose();

  mountSurfaceDecal('handset_rear_spec', battMesh, matRearSpec, [battW * 0.72, 0.064 * S], {
    face: '-z',
    offsetUV: [0, -0.076 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pinGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.006 * S, 0.0015 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const pin = makeMesh(`handset_charge_pin_${i + 1}`, pinGeo, matBrass);
    pin.position.set((-0.026 + i * 0.026) * S, L.handsetBaseY + 0.052 * S, -L.bodyD * 0.5 - battD * 0.80);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // ---- Optional Rugged Charging Dock (Structure Knob) ----
  const dockNodes = [];
  if (hasChargingDock) {
    const dockGeo = makeRecessedPanel(L.dockW, L.dockBaseH, L.dockD, 0.026 * S, 0.046 * S, 0.010 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('charging_dock_base', dockGeo, matDock));
    dockMesh.position.set(0, L.dockFootH + L.dockBaseH * 0.5, 0);
    animGroup.add(dockMesh);
    dockNodes.push(dockMesh);
    dockGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.dockFootH, 0.052 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.dockW * 0.5 - 0.036 * S), L.dockFootH * 0.5, sz * (L.dockD * 0.5 - 0.036 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const dockLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.62, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const dockLip = makeMesh('dock_front_bumper', dockLipGeo, matRubber);
    dockLip.position.set(0, L.dockFootH + L.dockBaseH * 0.42, L.dockD * 0.5 + 0.006 * S);
    animGroup.add(dockLip);
    dockLipGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.028 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const dockLed = makeMesh('dock_status_led', dockLedGeo, matLed, false);
    dockLed.position.set(L.dockW * 0.28, L.dockFootH + L.dockBaseH * 0.72, L.dockD * 0.5 + 0.003 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();

    const dcJackGeo = makeLatheProfile([
      [0, -0.006 * S], [0.014 * S, -0.006 * S], [0.014 * S, 0.014 * S],
      [0.010 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    dcJackGeo.rotateX(-Math.PI / 2);
    const dcJack = makeMesh('dock_rear_dc_port', dcJackGeo, matMetal);
    dcJack.position.set(0, L.dockFootH + L.dockBaseH * 0.48, -L.dockD * 0.5 - 0.002 * S);
    animGroup.add(dcJack);
    dcJackGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.020 * S, L.handsetBaseY + L.bodyH * 0.44, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.004 * S, L.bodyTopY + 0.038 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, capBot, capTop, battMesh], {
    name: 'col_handset_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (dockNodes.length > 0) {
    addAutoCollider(dockNodes, {
      name: 'col_charging_dock',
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