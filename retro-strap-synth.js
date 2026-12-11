// Asset: retro_strap_synth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Retro 80s keytar on collapsible A-frame stage cradle with draped leather strap, 2-octave keybed, OLED display, articulated pitch lever & hinged ROM patch bay.

export const meta = {
  id: 'retro_strap_synth',
  name: 'Retro Strap Synth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hatch', 'interactive_instrument', 'customizable_colorway'],
  sceneTags: ['retro', 'synth', 'keytar', 'music', '80s', 'electronic', 'stage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper-rear ROM patch bay for synthesizer sound cartridges',
    top_stack: 'On top of the hinged ROM bay cover for small stage picks or adapters',
    slot_1: 'Floor-side accessory slot beside the A-frame stand for a sustain pedal or mini amp'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'synthwave_crimson',
      options: ['synthwave_crimson', 'cyber_ivory', 'midnight_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasShoulderStrap: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Synthwave Crimson Keytar',
      values: { colorway: 'synthwave_crimson', accentColor: '', bodyWidth: 0.86, hasShoulderStrap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Ivory',
      values: { colorway: 'cyber_ivory', accentColor: '', bodyWidth: 0.72, hasShoulderStrap: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Touring Keytar',
      values: { colorway: 'midnight_studio', accentColor: '#FF9E2C', bodyWidth: 1.04, hasShoulderStrap: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Stage Performance',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', bodyWidth: 0.90, hasShoulderStrap: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Strapless Ivory Console',
      values: { colorway: 'cyber_ivory', accentColor: '#FF3B6B', bodyWidth: 0.96, hasShoulderStrap: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_drum_machine',
    'vintage_stage_amplifier',
    'cassette_boombox_deck',
    'analog_effects_pedalboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['synthwave_crimson', 'cyber_ivory', 'midnight_studio'], 'synthwave_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.72, 1.04, 0.86);
  const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasShoulderStrap, openAmount, nightMode, scale: scaleVal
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
    synthwave_crimson: {
      body: '#C93B4B', trim: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C',
      strap: '#4A2F22', keyWhite: '#FFF6E5', keyBlack: '#242932', emissive: '#00E5FF',
      screenBg: '#091824', screenFg: '#00E5FF'
    },
    cyber_ivory: {
      body: '#E8E3D5', trim: '#47505E', metal: '#C6D0DC', brass: '#CFA049',
      strap: '#6E4726', keyWhite: '#FFFFFF', keyBlack: '#2A303B', emissive: '#FF3B6B',
      screenBg: '#1C1022', screenFg: '#FF5A8A'
    },
    midnight_studio: {
      body: '#323A4A', trim: '#1F242E', metal: '#B4C0CE', brass: '#E0AF50',
      strap: '#3D2B24', keyWhite: '#F7F3E9', keyBlack: '#1A1E26', emissive: '#FF9E2C',
      screenBg: '#121822', screenFg: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.synthwave_crimson;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.29 * S;
  const bodyH = 0.068 * S;
  const neckLen = 0.30 * S;
  const neckW = 0.098 * S;
  const neckH = 0.050 * S;
  const standHalfW = bodyW * 0.28;
  const standFrontZ = 0.21 * S;
  const standRearZ = 0.22 * S;
  const footH = 0.026 * S;
  const cradleY = 0.38 * S;
  const displayTiltRad = 0.50;
  const synthOriginY = cradleY + 0.048 * S;
  const synthOriginZ = 0.024 * S;
  const keybedW = bodyW * 0.72;
  const keybedD = 0.128 * S;
  const keybedX = bodyW * 0.04;
  const keybedZ = bodyD * 0.22;
  const bayW = 0.165 * S;
  const bayD = 0.082 * S;
  const bayH = 0.036 * S;
  const bayX = bodyW * 0.24;
  const bayZ = -bodyD * 0.24;
  const rFoot = 0.024 * S;
  const rLeg = 0.015 * S;
  const rKnob = 0.017 * S;
  const rPin = 0.014 * S;
  const rJack = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, neckLen, neckW, neckH,
    standHalfW, standFrontZ, standRearZ, footH, cradleY,
    displayTiltRad, synthOriginY, synthOriginZ,
    keybedW, keybedD, keybedX, keybedZ,
    bayW, bayD, bayH, bayX, bayZ,
    rFoot, rLeg, rKnob, rPin, rJack,
    hasShoulderStrap
  });

  const matBody = makeMat('mat_synth_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.06,
    clearcoat: 0.26, clearcoatRoughness: 0.26,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_synth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyWhite = makeMat('mat_synth_key_white', 'primary_surface', {
    color: pal.keyWhite, roughness: 0.22, metalness: 0.02
  });
  const matKeyBlack = makeMat('mat_synth_key_black', 'secondary_trim', {
    color: pal.keyBlack, roughness: 0.34, metalness: 0.04
  });
  const matStrap = makeMat('mat_synth_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matEmissive = makeMat('mat_synth_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_synth_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('POLY-84 STRAP SYNTH', 24, 48, w - 48);

    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PATCH 07: NEON LEAD', 24, 82, w - 48);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i <= 32; i++) {
      const px = 28 + (i / 32) * (w - 56);
      const py = 152 + Math.sin(i * 0.58) * 34 + Math.cos(i * 1.15) * 14;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    for (let b = 0; b < 12; b++) {
      const bh = 16 + ((b * 13) % 34);
      ctx2d.fillStyle = b > 8 ? '#FF9E2C' : glowHex;
      ctx2d.fillRect(28 + b * 36, h - 22 - bh, 24, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_synth_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL KTR-84 · STEREO PCM', 20, 44, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MIDI IN/OUT · LINE · 9V DC', 20, 80, w - 40);
    ctx2d.fillStyle = '#9BA7B6';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SN 084-9921-OP3D · 12W MAX', 20, 108, w - 40);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.24, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.synthwave_crimson;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_synth_body) matByName.mat_synth_body.color.set(p.body);
    if (matByName.mat_synth_trim) matByName.mat_synth_trim.color.set(p.trim);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_strap) matByName.mat_synth_strap.color.set(p.strap);
    if (matByName.mat_synth_key_white) matByName.mat_synth_key_white.color.set(p.keyWhite);
    if (matByName.mat_synth_key_black) matByName.mat_synth_key_black.color.set(p.keyBlack);
    if (matByName.mat_synth_emissive) {
      matByName.mat_synth_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_synth_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_synth_emissive, gHex, 1.35);
    }
    if (matByName.mat_synth_oled_decal) {
      setDayEmissive(matByName.mat_synth_oled_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_synth_oled_decal, gHex, 1.15);
    }
  });

  // ---- 1. Collapsible A-Frame Stage Stand Cradle (Grounded at y = 0) ----
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65], [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 14);
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const bumperGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.145 * S, 0.008 * S, 2, 2.3);
  const hookGeo = makeRoundedBox(0.034 * S, 0.046 * S, 0.026 * S, 0.008 * S, 2, 2.3);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xLeg = sx * L.standHalfW;
    const fFoot = makeMesh(`stand_foot_f_${tag}`, footGeo, matRubber);
    fFoot.position.set(xLeg, 0, L.standFrontZ);
    animGroup.add(fFoot);

    const rFootMesh = makeMesh(`stand_foot_r_${tag}`, footGeo, matRubber);
    rFootMesh.position.set(xLeg, 0, -L.standRearZ);
    animGroup.add(rFootMesh);

    const hub = markNamedPart(makeMesh(`stand_hub_${tag}`, hubGeo, matTrim));
    hub.position.set(xLeg, L.cradleY, -0.02 * S);
    animGroup.add(hub);

    makeStrutBetween(`stand_leg_f_${tag}`, [xLeg, L.footH * 0.75, L.standFrontZ], [xLeg, L.cradleY, -0.02 * S], L.rLeg, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`stand_leg_r_${tag}`, [xLeg, L.footH * 0.75, -L.standRearZ], [xLeg, L.cradleY, -0.02 * S], L.rLeg, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });

    const armFrontY = L.cradleY - 0.068 * S;
    const armFrontZ = 0.155 * S;
    makeStrutBetween(`stand_cradle_arm_${tag}`, [xLeg, L.cradleY - 0.008 * S, -0.02 * S], [xLeg, armFrontY, armFrontZ], L.rLeg * 0.92, matMetal, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });

    const bumper = makeMesh(`stand_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(xLeg, (L.cradleY + armFrontY) * 0.5 + 0.008 * S, (armFrontZ - 0.02 * S) * 0.5);
    bumper.rotation.x = L.displayTiltRad;
    animGroup.add(bumper);

    const hook = makeMesh(`stand_hook_${tag}`, hookGeo, matRubber);
    hook.position.set(xLeg, armFrontY + 0.018 * S, armFrontZ + 0.014 * S);
    hook.rotation.x = L.displayTiltRad - 0.18;
    animGroup.add(hook);
  }
  footGeo.dispose(); hubGeo.dispose(); bumperGeo.dispose(); hookGeo.dispose();

  makeStrutBetween('stand_crossbar_top', [-L.standHalfW, L.cradleY, -0.02 * S], [L.standHalfW, L.cradleY, -0.02 * S], L.rLeg * 0.95, matMetal, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('stand_crossbar_rear', [-L.standHalfW, 0.155 * S, -0.145 * S], [L.standHalfW, 0.155 * S, -0.145 * S], L.rLeg * 0.85, matMetal, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });

  // ---- 2. Synth Body Assembly (Angled Ergonomically on Cradle) ----
  const synthMount = makeGroup('synth_mount_offset');
  synthMount.position.set(0, L.synthOriginY, L.synthOriginZ);
  synthMount.rotation.set(L.displayTiltRad, 0, 0);
  animGroup.add(synthMount);

  const halfW = L.bodyW * 0.5;
  const halfD = L.bodyD * 0.5;
  const chassisPts = [
    [-halfW, -halfD * 0.88],
    [halfW * 0.84, -halfD],
    [halfW, -halfD * 0.55],
    [halfW * 0.96, halfD * 0.82],
    [halfW * 0.72, halfD],
    [-halfW * 0.88, halfD * 0.96],
    [-halfW, halfD * 0.42]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true
  }));
  const bodyMesh = markNamedPart(makeMesh('synth_chassis', bodyGeo, matBody));
  synthMount.add(bodyMesh);
  bodyGeo.dispose();

  // Lower dark under-pan stepping cleanly beneath chassis
  const underPanGeo = makeRoundedBox(L.bodyW * 0.90, L.bodyH * 0.36, L.bodyD * 0.86, 0.010 * S, 2, 2.4);
  const underPan = makeMesh('synth_underpan', underPanGeo, matTrim);
  underPan.position.set(0, -L.bodyH * 0.42, 0);
  synthMount.add(underPan);
  underPanGeo.dispose();

  // Asymmetric chamfered right-side treble horn trim cheek
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.88, L.bodyD * 0.76, 0.010 * S, 2, 2.4));
  const rightCheek = makeMesh('synth_cheek_r', cheekGeo, matTrim);
  rightCheek.position.set(halfW - 0.016 * S, 0.002 * S, 0.008 * S);
  synthMount.add(rightCheek);
  cheekGeo.dispose();

  // ---- 3. Recessed 2-Octave Keybed & Tactile Keys ----
  const keyWellGeo = makeRecessedPanel(L.keybedW + 0.024 * S, 0.028 * S, L.keybedD + 0.022 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
  const keyWell = markNamedPart(makeMesh('synth_keybed_well', keyWellGeo, matTrim));
  keyWell.position.set(L.keybedX, L.bodyH * 0.5 + 0.002 * S, L.keybedZ);
  synthMount.add(keyWell);
  keyWellGeo.dispose();

  const whiteCount = 15;
  const keyGap = 0.0032 * S;
  const whiteW = (L.keybedW - keyGap * (whiteCount - 1)) / whiteCount;
  const whiteH = 0.018 * S;
  const whiteD = L.keybedD * 0.92;
  const whiteGeo = makeRoundedBox(whiteW, whiteH, whiteD, 0.003 * S, 1, 2.3);
  const startKeyX = L.keybedX - L.keybedW * 0.5 + whiteW * 0.5;
  const whiteTopY = L.bodyH * 0.5 + 0.013 * S;

  for (let i = 0; i < whiteCount; i++) {
    const wk = makeMesh(`key_white_${i + 1}`, whiteGeo, matKeyWhite);
    wk.position.set(startKeyX + i * (whiteW + keyGap), whiteTopY, L.keybedZ + 0.004 * S);
    synthMount.add(wk);
  }
  whiteGeo.dispose();

  const blackSlots = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
  const blackW = whiteW * 0.62;
  const blackH = 0.016 * S;
  const blackD = whiteD * 0.56;
  const blackGeo = makeRoundedBox(blackW, blackH, blackD, 0.003 * S, 1, 2.4);
  for (let b = 0; b < blackSlots.length; b++) {
    const idx = blackSlots[b];
    const bx = startKeyX + (idx + 0.5) * (whiteW + keyGap);
    const bk = makeMesh(`key_black_${b + 1}`, blackGeo, matKeyBlack);
    bk.position.set(bx, whiteTopY + whiteH * 0.5 + blackH * 0.36, L.keybedZ - whiteD * 0.20);
    synthMount.add(bk);
  }
  blackGeo.dispose();

  // ---- 4. Upper Control Deck: OLED Display, Knobs, Faders & LED Pads ----
  const deckY = L.bodyH * 0.5;
  const oledW = 0.16 * S;
  const oledD = 0.076 * S;
  const oledH = 0.018 * S;
  const oledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(oledW, oledH, oledD, 0.006 * S, 2, 2.5));
  const oledHousing = markNamedPart(makeMesh('synth_oled_bezel', oledHousingGeo, matTrim));
  oledHousing.position.set(-L.bodyW * 0.06, deckY + oledH * 0.42, -L.bodyD * 0.24);
  synthMount.add(oledHousing);
  oledHousingGeo.dispose();

  mountSurfaceDecal('synth_oled_screen', oledHousing, matOledDecal, [oledW * 0.86, oledD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: synthMount
  });

  const oledGlassGeo = makeRoundedBox(oledW * 0.90, 0.004 * S, oledD * 0.82, 0.002 * S, 1, 2.2);
  const oledGlass = makeMesh('synth_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(-L.bodyW * 0.06, deckY + oledH + 0.005 * S, -L.bodyD * 0.24);
  synthMount.add(oledGlass);
  oledGlassGeo.dispose();

  // Rotary Filter Knobs
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.018 * S], [L.rKnob * 0.80, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.55, L.rKnob * 0.55, 0.004 * S, 10);
  const knobStartX = -L.bodyW * 0.38;
  for (let k = 0; k < 4; k++) {
    const kx = knobStartX + k * (0.048 * S);
    const kz = -L.bodyD * 0.24;
    const knob = makeMesh(`synth_knob_${k + 1}`, knobGeo, matTrim);
    knob.position.set(kx, deckY - 0.002 * S, kz);
    synthMount.add(knob);

    const cap = makeMesh(`synth_knob_cap_${k + 1}`, knobCapGeo, matBrass);
    cap.position.set(kx, deckY + 0.023 * S, kz);
    synthMount.add(cap);
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  // Linear Fader Sliders
  const trackGeo = makeRoundedBox(0.010 * S, 0.008 * S, 0.066 * S, 0.002 * S, 1, 2.2);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const faderOffsets = [-0.014, 0.012, -0.004, 0.016];
  for (let f = 0; f < 4; f++) {
    const fx = L.bodyW * 0.055 + f * (0.028 * S);
    const fz = -L.bodyD * 0.24;
    const track = makeMesh(`synth_fader_track_${f + 1}`, trackGeo, matRubber);
    track.position.set(fx, deckY + 0.002 * S, fz);
    synthMount.add(track);

    const fCap = makeMesh(`synth_fader_cap_${f + 1}`, faderCapGeo, matMetal);
    fCap.position.set(fx, deckY + 0.011 * S, fz + faderOffsets[f] * S);
    synthMount.add(fCap);
  }
  trackGeo.dispose(); faderCapGeo.dispose();

  // Step-Sequencer Glowing LED Pads (Localized <= 10% Emissive)
  const padGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.3);
  for (let p = 0; p < 5; p++) {
    const pad = makeMesh(`synth_led_pad_${p + 1}`, padGeo, matEmissive, false);
    pad.position.set(-L.bodyW * 0.34 + p * (0.036 * S), deckY + 0.004 * S, -L.bodyD * 0.06);
    synthMount.add(pad);
  }
  padGeo.dispose();

  // ---- 5. Hinged Upper-Rear ROM Patch Bay & Cartridge (`lid_pivot`) ----
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, L.bayH * 0.68, 0.005 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('synth_rom_bay', bayGeo, matTrim));
  bayMesh.position.set(L.bayX, deckY + L.bayH * 0.22, L.bayZ);
  synthMount.add(bayMesh);
  bayGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.66, 0.018 * S, L.bayD * 0.58, 0.004 * S, 1, 2.4));
  const cartMesh = markNamedPart(makeMesh('synth_rom_cartridge', cartGeo, matMetal));
  cartMesh.position.set(L.bayX, deckY + 0.006 * S, L.bayZ);
  synthMount.add(cartMesh);
  cartGeo.dispose();

  const cartLedGeo = makeRoundedBox(L.bayW * 0.42, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  const cartLed = makeMesh('synth_rom_cartridge_led', cartLedGeo, matEmissive, false);
  cartLed.position.set(L.bayX, deckY + 0.016 * S, L.bayZ);
  synthMount.add(cartLed);
  cartLedGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', synthMount, [L.bayX, deckY + L.bayH * 0.66, L.bayZ - L.bayD * 0.48], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 1.02, 0.014 * S, L.bayD * 1.02, 0.005 * S, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('synth_rom_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0.006 * S, L.bayD * 0.48);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidClaspGeo = makeRoundedBox(0.042 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const lidClasp = makeMesh('synth_rom_lid_clasp', lidClaspGeo, matBrass);
  lidClasp.position.set(0, 0.013 * S, L.bayD * 0.90);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  // ---- 6. Extended Left-Hand Control Neck & Articulated Pitch Lever (`lever_pivot`) ----
  const neckStartX = -halfW + 0.024 * S;
  const neckCenterX = neckStartX - L.neckLen * 0.48;
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckLen, L.neckH, L.neckW, 0.014 * S, 2, 2.4));
  const neckMesh = markNamedPart(makeMesh('synth_control_neck', neckGeo, matBody));
  neckMesh.position.set(neckCenterX, -0.004 * S, -L.bodyD * 0.22);
  synthMount.add(neckMesh);
  neckGeo.dispose();

  const neckGripGeo = makeRoundedBox(L.neckLen * 0.72, L.neckH * 0.42, L.neckW * 1.08, 0.010 * S, 2, 2.3);
  const neckGrip = makeMesh('synth_neck_grip', neckGripGeo, matRubber);
  neckGrip.position.set(neckCenterX - 0.02 * S, -L.neckH * 0.34, -L.bodyD * 0.22);
  synthMount.add(neckGrip);
  neckGripGeo.dispose();

  // Ribbon pitch-bend touch strip
  const ribbonGeo = makeRoundedBox(L.neckLen * 0.54, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.2);
  const ribbonMesh = makeMesh('synth_pitch_ribbon', ribbonGeo, matEmissive, false);
  ribbonMesh.position.set(neckCenterX - 0.025 * S, L.neckH * 0.48, -L.bodyD * 0.22 + 0.018 * S);
  synthMount.add(ribbonMesh);
  ribbonGeo.dispose();

  // Articulated Pitch-Bend / Modulation Lever
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', synthMount, [neckCenterX + 0.068 * S, L.neckH * 0.44, -L.bodyD * 0.22 - 0.012 * S], {
    role: 'pitch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [openAmount * 0.42, 0, 0] });

  const leverArmGeo = new THREE.CylinderGeometry(0.007 * S, 0.009 * S, 0.044 * S, 10);
  const leverArm = makeMesh('synth_pitch_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(0, 0.020 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  const leverPaddle = markNamedPart(makeMesh('synth_pitch_lever_paddle', leverPaddleGeo, matBrass));
  leverPaddle.position.set(0, 0.042 * S, 0);
  leverOffset.add(leverPaddle);
  leverPaddleGeo.dispose();

  // ---- 7. Rear Detail (Back 3/4 Polish): I/O Jacks, Louver Vents & Spec Plate ----
  const rearZ = -halfD;
  const jackCollarGeo = new THREE.CylinderGeometry(L.rJack, L.rJack, 0.016 * S, 10);
  const jackColors = [matBrass, matMetal, matMetal, matBrass];
  for (let j = 0; j < 4; j++) {
    const jack = makeMesh(`synth_rear_jack_${j + 1}`, jackCollarGeo, jackColors[j]);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(-halfW * 0.58 + j * (0.042 * S), 0.004 * S, rearZ - 0.004 * S);
    synthMount.add(jack);
  }
  jackCollarGeo.dispose();

  const louverGeo = makeRoundedBox(0.088 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 3; v++) {
    const louver = makeMesh(`synth_rear_louver_${v + 1}`, louverGeo, matTrim);
    louver.position.set(halfW * 0.48, -0.014 * S + v * 0.014 * S, rearZ - 0.002 * S);
    synthMount.add(louver);
  }
  louverGeo.dispose();

  const rearPlaqueGeo = makeRoundedBox(0.24 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.3);
  const rearPlaque = makeMesh('synth_rear_plaque', rearPlaqueGeo, matTrim);
  rearPlaque.position.set(0.02 * S, 0.002 * S, rearZ - 0.004 * S);
  synthMount.add(rearPlaque);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('synth_rear_spec_decal', rearPlaque, matRearPlateDecal, [0.22 * S, 0.038 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: synthMount
  });

  // ---- 8. Strap-Lock Pins & Draped Leather Shoulder Strap (`hasShoulderStrap`) ----
  const pinGeo = makeLatheProfile([
    [0, 0], [L.rPin * 0.65, 0], [L.rPin * 0.60, 0.016 * S],
    [L.rPin, 0.018 * S], [L.rPin, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const pinLeftPos = [neckCenterX - L.neckLen * 0.50, 0, -L.bodyD * 0.22];
  const pinRightPos = [halfW - 0.004 * S, 0.002 * S, 0.032 * S];

  const pinL = makeMesh('synth_strap_pin_l', pinGeo, matBrass);
  pinL.rotation.z = Math.PI * 0.5;
  pinL.position.set(pinLeftPos[0] + 0.008 * S, pinLeftPos[1], pinLeftPos[2]);
  synthMount.add(pinL);

  const pinR = makeMesh('synth_strap_pin_r', pinGeo, matBrass);
  pinR.rotation.z = -Math.PI * 0.5;
  pinR.position.set(pinRightPos[0] - 0.008 * S, pinRightPos[1], pinRightPos[2]);
  synthMount.add(pinR);
  pinGeo.dispose();

  if (L.hasShoulderStrap) {
    const strapPts = [
      [pinLeftPos[0] - 0.014 * S, pinLeftPos[1], pinLeftPos[2]],
      [pinLeftPos[0] - 0.045 * S, 0.012 * S, pinLeftPos[2] - 0.075 * S],
      [-halfW * 0.42, 0.035 * S, -halfD - 0.165 * S],
      [0.02 * S, 0.048 * S, -halfD - 0.185 * S],
      [halfW * 0.58, 0.030 * S, -halfD - 0.125 * S],
      [pinRightPos[0] + 0.045 * S, 0.012 * S, -0.045 * S],
      [pinRightPos[0] + 0.014 * S, pinRightPos[1], pinRightPos[2]]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.028 * S, 24, 10, {
      profile: 'strap', aspect: 0.22, widthHint: [0, 1, 0], capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh('synth_shoulder_strap', strapGeo, matStrap));
    synthMount.add(strapMesh);
    strapGeo.dispose();

    const padPts = [
      [-halfW * 0.30, 0.039 * S, -halfD - 0.174 * S],
      [0.02 * S, 0.050 * S, -halfD - 0.188 * S],
      [halfW * 0.34, 0.038 * S, -halfD - 0.158 * S]
    ];
    const padGeo = makeTaperedTube(padPts, 0.036 * S, 12, 10, {
      profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0], capEnds: true
    });
    const padMesh = markNamedPart(makeMesh('synth_strap_pad', padGeo, matRubber));
    synthMount.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const buckle = makeMesh('synth_strap_buckle', buckleGeo, matBrass);
    buckle.position.set(halfW * 0.56, 0.030 * S, -halfD - 0.125 * S);
    buckle.rotation.y = 0.55;
    synthMount.add(buckle);
    buckleGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', synthMount, [L.bayX, deckY + 0.012 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.018 * S, L.bayD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.standHalfW + 0.22 * S, 0, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_strap_synth_stand',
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