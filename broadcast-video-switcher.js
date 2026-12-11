// Asset: broadcast_video_switcher | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Live broadcast production video switcher with articulated T-bar fader, PGM/PVW bus matrix,
// recessed rear SDI/XLR I/O bay, and optional hinged fold-up multiviewer LCD monitor.

export const meta = {
  id: 'broadcast_video_switcher',
  name: 'Broadcast Video Switcher',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'tbar_transition_fader', 'hinged_multiviewer', 'customizable_colorway'],
  sceneTags: ['video_switcher', 'broadcast', 'studio', 'production', 'console', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rear rail mount for tally lamp, studio clock, or small accessory',
    slot_1: 'Rear SDI/HDMI broadcast cable loom input anchor',
    slot_2: 'Right-side USB-C and intercom headset jack anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'studio_silver', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.06
    },
    hasMultiviewer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadcast Obsidian Pro',
      values: { colorway: 'broadcast_obsidian', accentColor: '', consoleWidth: 0.62, hasMultiviewer: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_silver', accentColor: '', consoleWidth: 0.48, hasMultiviewer: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Control Suite',
      values: { colorway: 'broadcast_obsidian', accentColor: '#00E5FF', consoleWidth: 0.78, hasMultiviewer: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'On-Air Darkroom Live',
      values: { colorway: 'broadcast_obsidian', accentColor: '#00E5FF', consoleWidth: 0.66, hasMultiviewer: true, openAmount: 0.80, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Broadcast Desk',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', consoleWidth: 0.56, hasMultiviewer: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_broadcast_camera',
    'desktop_audio_mixer',
    'on_air_tally_lamp',
    'portable_field_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'studio_silver', 'retro_beige'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.48, 0.78, 0.62);
  const hasMultiviewer = options.hasMultiviewer !== undefined ? Boolean(options.hasMultiviewer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasMultiviewer, openAmount, nightMode, scaleVal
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
    broadcast_obsidian: {
      body: '#2C323B',
      deck: '#21262E',
      cheek: '#3D4450',
      trim: '#B8C4D0',
      darkMetal: '#1B1F26',
      keyNeutral: '#48515E',
      accent: '#00E5FF'
    },
    studio_silver: {
      body: '#B7C0CA',
      deck: '#323842',
      cheek: '#4A525E',
      trim: '#D8E0E8',
      darkMetal: '#292E36',
      keyNeutral: '#5C6673',
      accent: '#2F6FD6'
    },
    retro_beige: {
      body: '#D8CDB8',
      deck: '#524B42',
      cheek: '#7A6F62',
      trim: '#C9B38C',
      darkMetal: '#3A352E',
      keyNeutral: '#8E8475',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = consoleWidth * S;
  const baseD = 0.36 * S;
  const halfD = baseD * 0.5;
  const footH = 0.018 * S;
  const frontH = 0.048 * S;
  const rearH = 0.128 * S;
  const rearShelfD = 0.078 * S;
  const slopeRun = baseD - rearShelfD;
  const slopeRise = rearH - frontH;
  const deckTilt = Math.atan2(slopeRise, slopeRun);
  const deckSlopeLen = Math.hypot(slopeRun, slopeRise);
  const deckMidZ = (halfD + (-halfD + rearShelfD)) * 0.5;
  const deckMidY = footH + (frontH + rearH) * 0.5;
  const busCols = clampInt(Math.round(consoleWidth / 0.095), 5, 8, 6);
  const monW = baseW * 0.84;
  const monH = 0.22 * S;
  const monThick = 0.026 * S;
  const lidHingeY = footH + rearH + 0.014 * S;
  const lidHingeZ = -halfD + rearShelfD * 0.52;
  const rFoot = 0.020 * S;
  const rKnob = 0.014 * S;
  const rBnc = 0.0085 * S;
  const rShaft = 0.0075 * S;

  const L = strictLayout({
    S, baseW, baseD, halfD, footH, frontH, rearH, rearShelfD,
    slopeRun, slopeRise, deckTilt, deckSlopeLen, deckMidZ, deckMidY,
    busCols, monW, monH, monThick, lidHingeY, lidHingeZ,
    rFoot, rKnob, rBnc, rShaft, hasMultiviewer
  });

  const smoothVal = roleProfile.smoothness || 2.55;

  const matBody = makeMat('mat_switcher_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDeck = makeMat('mat_switcher_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.56, metalness: 0.20, hdrMetalness: 0.45
  });
  const matCheek = makeMat('mat_switcher_cheek', 'secondary_trim', {
    color: pal.cheek, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_switcher_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matDarkMetal = makeMat('mat_switcher_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGoldPin = makeMat('mat_switcher_gold_pin', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeyNeutral = makeMat('mat_switcher_key_neutral', 'secondary_trim', {
    color: pal.keyNeutral, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_switcher_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matBtnRed = makeMat('mat_switcher_btn_red', 'emissive_core', {
    color: '#D93848', roughness: 0.22, metalness: 0.04,
    emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45
  });
  const matBtnGreen = makeMat('mat_switcher_btn_green', 'emissive_core', {
    color: '#34B85A', roughness: 0.22, metalness: 0.04,
    emissive: '#28E05A', emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: '#28E05A', dayEmissiveIntensity: 0.28,
    nightEmissive: '#28E05A', nightEmissiveIntensity: 1.35
  });
  const matBtnAmber = makeMat('mat_switcher_btn_amber', 'emissive_core', {
    color: '#E59B28', roughness: 0.24, metalness: 0.04,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
  });
  const matLedAccent = makeMat('mat_switcher_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_switcher_body) matByName.mat_switcher_body.color.set(p.body);
    if (matByName.mat_switcher_deck) matByName.mat_switcher_deck.color.set(p.deck);
    if (matByName.mat_switcher_cheek) matByName.mat_switcher_cheek.color.set(p.cheek);
    if (matByName.mat_switcher_trim) matByName.mat_switcher_trim.color.set(p.trim);
    if (matByName.mat_switcher_dark_metal) matByName.mat_switcher_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_switcher_key_neutral) matByName.mat_switcher_key_neutral.color.set(p.keyNeutral);
    if (matByName.mat_switcher_btn_red) {
      setDayEmissive(matByName.mat_switcher_btn_red, '#FF2A3C', 0.32);
      setNightEmissive(matByName.mat_switcher_btn_red, '#FF2A3C', 1.45);
    }
    if (matByName.mat_switcher_btn_green) {
      setDayEmissive(matByName.mat_switcher_btn_green, '#28E05A', 0.28);
      setNightEmissive(matByName.mat_switcher_btn_green, '#28E05A', 1.35);
    }
    if (matByName.mat_switcher_btn_amber) {
      setDayEmissive(matByName.mat_switcher_btn_amber, '#FF9E2C', 0.24);
      setNightEmissive(matByName.mat_switcher_btn_amber, '#FF9E2C', 1.25);
    }
    if (matByName.mat_switcher_led_accent) {
      matByName.mat_switcher_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_switcher_led_accent, aHex, 0.26);
      setNightEmissive(matByName.mat_switcher_led_accent, aHex, 1.50);
    }
  });

  // 1. Primary Wedged Chassis + Side Cheeks + Rubber Feet
  const wedgePts = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD, L.footH + L.frontH],
    [-L.halfD + L.rearShelfD, L.footH + L.rearH],
    [-L.halfD, L.footH + L.rearH]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW - 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('switcher_chassis_base', chassisGeo, matBody));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekPts = [
    [-L.halfD - 0.004 * S, L.footH - 0.002 * S],
    [L.halfD + 0.004 * S, L.footH - 0.002 * S],
    [L.halfD + 0.004 * S, L.footH + L.frontH + 0.006 * S],
    [-L.halfD + L.rearShelfD, L.footH + L.rearH + 0.006 * S],
    [-L.halfD - 0.004 * S, L.footH + L.rearH + 0.006 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
  }));
  const hexBoltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 6);
  hexBoltGeo.rotateZ(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`switcher_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sgn * (L.baseW * 0.5 - 0.012 * S), 0, 0);
    animGroup.add(cheek);

    const boltCoords = [
      [-L.halfD + 0.028 * S, L.footH + L.rearH - 0.022 * S],
      [-L.halfD + 0.028 * S, L.footH + 0.022 * S],
      [L.halfD - 0.028 * S, L.footH + 0.022 * S]
    ];
    for (const [bi, [bz, by]] of boltCoords.entries()) {
      const bolt = makeMesh(`switcher_cheek_bolt_${tag}_${bi + 1}`, hexBoltGeo, matTrim);
      bolt.position.set(sgn * (L.baseW * 0.5 + 0.002 * S), by, bz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  hexBoltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`switcher_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCheek);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.halfD - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.baseW - 0.048 * S, 0.016 * S, 0.028 * S, 0.007 * S, 2, smoothVal);
  const bolster = markNamedPart(makeMesh('switcher_wrist_bolster', bolsterGeo, matCheek));
  bolster.position.set(0, L.footH + L.frontH * 0.72, L.halfD + 0.008 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  // 2. Tilted Operator Control Deck (Buttons, OLED Strip, T-Bar Fader, Knobs, Joystick)
  const deckGroup = makeGroup('switcher_control_deck');
  deckGroup.position.set(0, L.deckMidY, L.deckMidZ);
  deckGroup.rotation.x = L.deckTilt;
  animGroup.add(deckGroup);

  const deckPlateW = L.baseW - 0.072 * S;
  const deckPlateD = L.deckSlopeLen - 0.028 * S;
  const deckPlateGeo = makeRecessedPanel(deckPlateW, 0.014 * S, deckPlateD, 0.014 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' });
  const deckPlate = markNamedPart(makeMesh('switcher_deck_plate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, 0.002 * S, 0);
  deckGroup.add(deckPlate);
  deckPlateGeo.dispose();

  // Left Bus Matrix (PVW Green, PGM Red, AUX Amber/Neutral)
  const busAreaW = deckPlateW * 0.62;
  const busLeftX = -deckPlateW * 0.5 + 0.024 * S;
  const colStep = (busAreaW - 0.016 * S) / L.busCols;
  const keyW = Math.min(0.036 * S, colStep * 0.72);
  const keyD = 0.028 * S;
  const keyH = 0.016 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.005 * S, 2, 2.3));
  const keyCollarGeo = makeRoundedBox(keyW + 0.006 * S, 0.007 * S, keyD + 0.006 * S, 0.003 * S, 1, 2.5);

  const rowSpecs = [
    { tag: 'pvw', z: 0.088 * S, activeIdx: 2, activeMat: matBtnGreen, baseMat: matKeyNeutral },
    { tag: 'pgm', z: 0.044 * S, activeIdx: 1, activeMat: matBtnRed, baseMat: matKeyNeutral },
    { tag: 'aux', z: 0.000 * S, activeIdx: 0, activeMat: matBtnAmber, baseMat: matKeyNeutral }
  ];
  for (const row of rowSpecs) {
    for (let c = 0; c < L.busCols; c++) {
      const kx = busLeftX + (c + 0.5) * colStep;
      const isLit = c === row.activeIdx || (row.tag === 'pgm' && c === 1) || (row.tag === 'pvw' && c === 2);
      const isSecondaryLit = (row.tag === 'aux' && c === L.busCols - 1);
      const kMat = isLit ? row.activeMat : (isSecondaryLit ? matLedAccent : row.baseMat);
      const collar = makeMesh(`key_collar_${row.tag}_${c + 1}`, keyCollarGeo, matDarkMetal);
      collar.position.set(kx, 0.004 * S, row.z);
      const cap = makeMesh(`key_cap_${row.tag}_${c + 1}`, keyGeo, kMat);
      cap.position.set(kx, 0.009 * S, row.z);
      deckGroup.add(collar, cap);
    }
  }
  keyGeo.dispose();
  keyCollarGeo.dispose();

  // OLED Bus Label & Audio VU Meter Bar above button rows
  const oledW = busAreaW - 0.012 * S;
  const oledD = 0.046 * S;
  const oledX = busLeftX + busAreaW * 0.5;
  const oledZ = -0.068 * S;
  const oledHousingGeo = makeRoundedBox(oledW, 0.012 * S, oledD, 0.004 * S, 1, 2.6);
  const oledHousing = markNamedPart(makeMesh('switcher_oled_bar', oledHousingGeo, matDarkMetal));
  oledHousing.position.set(oledX, 0.005 * S, oledZ);
  deckGroup.add(oledHousing);
  oledHousingGeo.dispose();

  const matOledDecal = makeCanvasDecal('mat_switcher_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2F44';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const labels = ['CAM 1', 'CAM 2', 'CAM 3', 'CAM 4', 'GFX', 'DDR'];
    const segW = (w - 32) / labels.length;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < labels.length; i++) {
      const lx = 16 + i * segW;
      ctx2d.fillStyle = i === 1 ? '#C92A3A' : (i === 2 ? '#238F46' : '#162230');
      ctx2d.fillRect(lx + 4, 14, segW - 8, 36);
      ctx2d.fillStyle = '#F4F8FC';
      ctx2d.fillText(labels[i], lx + segW * 0.5, 39, segW - 14);
    }
    ctx2d.fillStyle = '#9EB2C6';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PGM: CAM 2   PVW: CAM 3   1080p60', 22, 82, w * 0.56);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillStyle = b < 9 ? '#2EE068' : (b < 12 ? '#FFAA2C' : '#FF3B4E');
      ctx2d.fillRect(w * 0.62 + b * 12, 68, 9, 18);
    }
  }, {
    width: 512, height: 112, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('switcher_oled_screen', oledHousing, matOledDecal, [oledW * 0.92, oledD * 0.78], {
    face: '+y', surfaceOffset: 0.004 * S, parent: deckGroup
  });

  // Right Transition Zone: Articulated Broadcast T-Bar Fader + CUT / AUTO buttons
  const tbarZoneX = deckPlateW * 0.25;
  const tbarZ = 0.012 * S;
  const slotBoxGeo = makeRecessedPanel(0.056 * S, 0.016 * S, 0.128 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const slotBox = markNamedPart(makeMesh('switcher_tbar_slot', slotBoxGeo, matDarkMetal));
  slotBox.position.set(tbarZoneX, 0.006 * S, tbarZ);
  deckGroup.add(slotBox);
  slotBoxGeo.dispose();

  const ledLadderGeo = makeRoundedBox(0.010 * S, 0.008 * S, 0.106 * S, 0.003 * S, 1, 2.5);
  const ledLadder = makeMesh('switcher_tbar_led_ladder', ledLadderGeo, matLedAccent, false);
  ledLadder.position.set(tbarZoneX - 0.038 * S, 0.006 * S, tbarZ);
  deckGroup.add(ledLadder);
  ledLadderGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', deckGroup, [tbarZoneX, -0.004 * S, tbarZ], {
    role: 'tbar_fader',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-34, 34] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_fader_offset', {
    rot: [(-0.5 + openAmount) * 0.92, 0, 0]
  });

  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.35, 0], [L.rShaft * 1.15, 0.016 * S],
    [L.rShaft, 0.068 * S], [0, 0.068 * S]
  ], 10);
  const tbarShaft = markNamedPart(makeMesh('switcher_tbar_shaft', shaftGeo, matTrim));
  leverOffset.add(tbarShaft);
  shaftGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.028 * S, 0.009 * S, 2, 2.3));
  const tbarHandle = markNamedPart(makeMesh('switcher_tbar_handle', handleGeo, matCheek));
  tbarHandle.position.set(0, 0.068 * S, 0);
  leverOffset.add(tbarHandle);
  handleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.013 * S, 0.008 * S], [0, 0.010 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const endCap = makeMesh(`switcher_tbar_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    endCap.rotation.z = -sgn * Math.PI * 0.5;
    endCap.position.set(sgn * 0.044 * S, 0.068 * S, 0);
    leverOffset.add(endCap);
  }
  capGeo.dispose();

  const bigBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.3));
  const cutBtn = markNamedPart(makeMesh('switcher_btn_cut', bigBtnGeo, matBtnAmber));
  cutBtn.position.set(tbarZoneX - 0.026 * S, 0.010 * S, 0.104 * S);
  const autoBtn = markNamedPart(makeMesh('switcher_btn_auto', bigBtnGeo, matBtnRed));
  autoBtn.position.set(tbarZoneX + 0.032 * S, 0.010 * S, 0.104 * S);
  deckGroup.add(cutBtn, autoBtn);
  bigBtnGeo.dispose();

  // Rotary Encoder Knobs + Mini PTZ/DVE Joystick on far right
  const rightColX = deckPlateW * 0.415;
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.05, 0.006 * S],
    [L.rKnob, 0.022 * S], [L.rKnob * 0.85, 0.025 * S], [0, 0.025 * S]
  ], 12);
  const knobPointerGeo = makeRoundedBox(0.0035 * S, 0.004 * S, L.rKnob * 0.72, 0.0012 * S, 1, 2.5);
  for (const [ki, kz] of [-0.088 * S, -0.042 * S, 0.004 * S].entries()) {
    const knob = markNamedPart(makeMesh(`switcher_rotary_knob_${ki + 1}`, knobGeo, matTrim));
    knob.position.set(rightColX, 0.004 * S, kz);
    const ptr = makeMesh(`switcher_knob_ptr_${ki + 1}`, knobPointerGeo, matLedAccent, false);
    ptr.position.set(rightColX, 0.028 * S, kz - L.rKnob * 0.25);
    deckGroup.add(knob, ptr);
  }
  knobGeo.dispose();
  knobPointerGeo.dispose();

  const joyBaseGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.010 * S], [0.014 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const joyBase = markNamedPart(makeMesh('switcher_joystick_base', joyBaseGeo, matDarkMetal));
  joyBase.position.set(rightColX, 0.004 * S, 0.068 * S);
  const joyStemGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.006 * S, 0.036 * S], [0.013 * S, 0.046 * S], [0.012 * S, 0.056 * S], [0, 0.059 * S]
  ], 10);
  const joyStem = makeMesh('switcher_joystick_stick', joyStemGeo, matCheek);
  joyStem.position.set(rightColX, 0.010 * S, 0.068 * S);
  deckGroup.add(joyBase, joyStem);
  joyBaseGeo.dispose();
  joyStemGeo.dispose();

  // 3. Rear I/O Panel (-Z Back-3/4 Polish: Recessed Bay, BNC/SDI, XLR, Power, Vents)
  const ioW = L.baseW - 0.095 * S;
  const ioH = L.rearH * 0.64;
  const ioRecessGeo = makeRecessedPanel(ioW, ioH, 0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const ioRecess = markNamedPart(makeMesh('switcher_rear_io_bay', ioRecessGeo, matDarkMetal));
  ioRecess.position.set(0, L.footH + L.rearH * 0.48, -L.halfD + 0.004 * S);
  animGroup.add(ioRecess);
  ioRecessGeo.dispose();

  const bncGeo = makeLatheProfile([
    [0, 0], [L.rBnc * 1.18, 0], [L.rBnc * 1.18, 0.006 * S],
    [L.rBnc, 0.006 * S], [L.rBnc, 0.020 * S], [L.rBnc * 0.72, 0.020 * S], [0, 0.018 * S]
  ], 10);
  bncGeo.rotateX(-Math.PI * 0.5);
  const pinGeo = new THREE.CylinderGeometry(0.0024 * S, 0.010 * S, 6);
  pinGeo.rotateX(Math.PI * 0.5);

  const bncStartX = -ioW * 0.40;
  const bncStep = 0.036 * S;
  for (let i = 0; i < 6; i++) {
    const bx = bncStartX + i * bncStep;
    const bnc = makeMesh(`switcher_sdi_bnc_${i + 1}`, bncGeo, matTrim);
    bnc.position.set(bx, L.footH + L.rearH * 0.50, -L.halfD + 0.002 * S);
    const pin = makeMesh(`switcher_sdi_pin_${i + 1}`, pinGeo, matGoldPin);
    pin.position.set(bx, L.footH + L.rearH * 0.50, -L.halfD - 0.016 * S);
    animGroup.add(bnc, pin);
  }
  bncGeo.dispose();
  pinGeo.dispose();

  const xlrGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.014 * S], [0, 0.012 * S]
  ], 10);
  xlrGeo.rotateX(-Math.PI * 0.5);
  for (const [xi, xx] of [ioW * 0.14, ioW * 0.24].entries()) {
    const xlr = makeMesh(`switcher_xlr_port_${xi + 1}`, xlrGeo, matTrim);
    xlr.position.set(xx, L.footH + L.rearH * 0.50, -L.halfD + 0.002 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const powerBox = makeMesh('switcher_ac_inlet', powerBoxGeo, matCheek);
  powerBox.position.set(ioW * 0.37, L.footH + L.rearH * 0.44, -L.halfD - 0.002 * S);
  const powerSwitch = makeMesh('switcher_power_rocker', makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBtnRed);
  powerSwitch.position.set(ioW * 0.44, L.footH + L.rearH * 0.44, -L.halfD - 0.004 * S);
  animGroup.add(powerBox, powerSwitch);
  powerBoxGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_switcher_rear_legend', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SDI IN 1-4   |   PGM / MVW   |   XLR L/R   |   AC 100-240V', w * 0.5, h * 0.64, w - 24);
  }, { width: 512, height: 48, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('switcher_rear_label', chassisMesh, matRearDecal, [ioW * 0.88, 0.016 * S], {
    face: '-z', offsetUV: [0, 0.036 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Optional Hinged Fold-Up Multiviewer LCD Monitor (Structure Knob)
  let topStackHost = animGroup;
  let topStackPos = [0, L.footH + L.rearH + 0.006 * S, L.lidHingeZ];
  let lidOffsetRef = null;

  if (L.hasMultiviewer) {
    const hingeKnuckleGeo = makeLatheProfile([
      [0, -0.028 * S], [0.014 * S, -0.028 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const knuckle = makeMesh(`switcher_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
      knuckle.position.set(sgn * (L.monW * 0.34), L.lidHingeY - 0.006 * S, L.lidHingeZ);
      animGroup.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
      rot: [-openAmount * 1.72, 0, 0]
    });
    lidOffsetRef = lidOffset;

    const hoodGeo = makeRecessedPanel(L.monW, L.monThick, L.monH, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '-y' });
    const hoodMesh = markNamedPart(makeMesh('switcher_multiviewer_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.monThick * 0.5, L.monH * 0.5);
    lidOffset.add(hoodMesh);
    hoodGeo.dispose();

    const screenBackGeo = makeRoundedBox(L.monW - 0.044 * S, 0.006 * S, L.monH - 0.044 * S, 0.002 * S, 1, 2.5);
    const screenBack = makeMesh('switcher_mv_screen_backing', screenBackGeo, matDarkMetal);
    screenBack.position.set(0, 0.012 * S, L.monH * 0.5);
    lidOffset.add(screenBack);
    screenBackGeo.dispose();

    const matMvDecal = makeCanvasDecal('mat_switcher_mv_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B111A';
      ctx2d.fillRect(0, 0, w, h);
      const pad = 10;
      const topH = h * 0.52;
      const halfW = (w - pad * 3) * 0.5;

      ctx2d.fillStyle = '#142233';
      ctx2d.fillRect(pad, pad, halfW, topH);
      ctx2d.strokeStyle = '#2EE068';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(pad, pad, halfW, topH);
      ctx2d.fillStyle = '#2EE068';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('PVW · CAM 3', pad + 12, pad + 26, halfW - 24);

      const pgmX = pad * 2 + halfW;
      ctx2d.fillStyle = '#1E1A2B';
      ctx2d.fillRect(pgmX, pad, halfW, topH);
      ctx2d.strokeStyle = '#FF2A3C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(pgmX, pad, halfW, topH);
      ctx2d.fillStyle = '#FF2A3C';
      ctx2d.fillRect(pgmX + halfW - 92, pad + 8, 82, 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('ON AIR', pgmX + halfW - 82, pad + 26, 72);
      ctx2d.fillStyle = '#F5F8FC';
      ctx2d.fillText('PGM · CAM 2', pgmX + 12, pad + 26, halfW - 110);
      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.font = 'bold 15px monospace';
      ctx2d.fillText('TC 01:42:18:09', pgmX + 12, pad + topH - 12, halfW - 24);

      const botY = pad * 2 + topH;
      const botH = h - botY - pad;
      const camW = (w - pad * 5) / 4;
      const camNames = ['CAM 1', 'CAM 2', 'CAM 3', 'GFX 1'];
      for (let i = 0; i < 4; i++) {
        const cx = pad + i * (camW + pad);
        ctx2d.fillStyle = '#131C28';
        ctx2d.fillRect(cx, botY, camW, botH);
        ctx2d.strokeStyle = i === 1 ? '#FF2A3C' : (i === 2 ? '#2EE068' : '#3A4A5E');
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(cx, botY, camW, botH);
        ctx2d.fillStyle = '#D8E4F0';
        ctx2d.font = 'bold 14px monospace';
        ctx2d.fillText(camNames[i], cx + 8, botY + botH - 10, camW - 16);
      }
    }, {
      width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.42,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('switcher_mv_display', screenBack, matMvDecal, [L.monW - 0.052 * S, L.monH - 0.052 * S], {
      face: '-y', surfaceOffset: 0.004 * S, parent: lidOffset
    });

    const mvGlassGeo = makeRoundedBox(L.monW - 0.044 * S, 0.004 * S, L.monH - 0.044 * S, 0.0015 * S, 1, 2.5);
    const mvGlass = makeMesh('switcher_mv_glass', mvGlassGeo, matGlass, false);
    mvGlass.position.set(0, 0.003 * S, L.monH * 0.5);
    lidOffset.add(mvGlass);
    mvGlassGeo.dispose();

    const tallyBarGeo = makeRoundedBox(L.monW * 0.24, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const tallyBar = markNamedPart(makeMesh('switcher_tally_bar', tallyBarGeo, matBtnRed, false));
    tallyBar.position.set(0, L.monThick * 0.5, L.monH + 0.004 * S);
    lidOffset.add(tallyBar);
    tallyBarGeo.dispose();

    // Sculpted Rear Lid Spine & Cooling Ribs (visible from back_34 when open)
    const backSpineGeo = makeRoundedBox(L.monW * 0.56, 0.010 * S, L.monH * 0.16, 0.004 * S, 1, 2.6);
    const backSpine = makeMesh('switcher_mv_rear_spine', backSpineGeo, matCheek);
    backSpine.position.set(0, L.monThick + 0.004 * S, L.monH * 0.34);
    lidOffset.add(backSpine);
    backSpineGeo.dispose();

    const ventGeo = makeRoundedBox(L.monW * 0.36, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
      const vent = makeMesh(`switcher_mv_vent_${v + 1}`, ventGeo, matDarkMetal);
      vent.position.set(0, L.monThick + 0.003 * S, L.monH * (0.56 + v * 0.075));
      lidOffset.add(vent);
    }
    ventGeo.dispose();

    topStackHost = lidOffset;
    topStackPos = [0, L.monThick * 0.5, L.monH + 0.010 * S];
  } else {
    const railGeo = makeRoundedBox(L.baseW * 0.64, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6);
    const rail = markNamedPart(makeMesh('switcher_rear_accessory_rail', railGeo, matTrim));
    rail.position.set(0, L.footH + L.rearH + 0.006 * S, L.lidHingeZ);
    animGroup.add(rail);
    railGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.rearH * 0.48, -L.halfD - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.5 - 0.008 * S, L.footH + L.frontH * 0.65, 0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_switcher_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (lidOffsetRef) {
    addAutoCollider(lidOffsetRef, {
      name: 'col_switcher_multiviewer',
      type: 'box',
      parentNode: lidOffsetRef,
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