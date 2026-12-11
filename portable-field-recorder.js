// Asset: portable_field_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable audio field recorder with hinged acrylic tape bay, spinning micro-reels, backlit OLED/VU display, and optional X/Y stereo condenser mic cage.
// Rig: hinge_mechanism (lid_pivot, reel_l/r_pivot, gain_l/r_pivot) | Align: bottom-only

export const meta = {
  id: 'portable_field_recorder',
  name: 'Portable Field Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'audio', 'field_recorder', 'microphone', 'broadcast', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged magnetic tape and media bay for micro-reels or small pickups',
    top_stack: 'Top center of the closed acrylic deck lid for stacking cold-shoe accessories or small props',
    slot_1: 'Left-side primary XLR/TRS audio input jack for field microphone cables or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'field_olive', 'vintage_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasXyMicModule: {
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
      label: 'Studio Slate Field Deck',
      values: { colorway: 'studio_slate', accentColor: '', bodyWidth: 0.56, hasXyMicModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Line Deck',
      values: { colorway: 'vintage_silver', accentColor: '', bodyWidth: 0.44, hasXyMicModule: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Broadcast Rig',
      values: { colorway: 'field_olive', accentColor: '', bodyWidth: 0.72, hasXyMicModule: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Live Recording',
      values: { colorway: 'studio_slate', accentColor: '#FF3B6B', bodyWidth: 0.58, hasXyMicModule: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Tape Deck',
      values: { colorway: 'vintage_silver', accentColor: '#00E5FF', bodyWidth: 0.64, hasXyMicModule: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'shotgun_boom_microphone',
    'studio_monitor_headphones',
    'vintage_cassette_tape',
    'rugged_field_equipment_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'field_olive', 'vintage_silver'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.44, 0.72, 0.56);
  const hasXyMicModule = options.hasXyMicModule !== undefined ? Boolean(options.hasXyMicModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasXyMicModule, openAmount, nightMode, scale: scaleVal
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
    studio_slate:   { primary: '#3A424E', rubber: '#22262C', metal: '#B8C4D0', knurl: '#525964', brass: '#D4A24C', led: '#FF3B6B', screen: '#00E5FF' },
    field_olive:    { primary: '#495843', rubber: '#262A24', metal: '#AEB7AD', knurl: '#3B4239', brass: '#D9A74A', led: '#FF9E2C', screen: '#FF9E2C' },
    vintage_silver: { primary: '#AEB8C2', rubber: '#2E333B', metal: '#D0D8E0', knurl: '#4A515C', brass: '#D4A24C', led: '#FF3B6B', screen: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const screenGlowHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.21 * S;
  const bodyD = 0.40 * S;
  const footH = 0.028 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const recessBorder = 0.044 * S;
  const recessDepth = bodyH * 0.44;
  const deckFloorY = bodyTopY - recessDepth;
  const lidW = bodyW - 0.032 * S;
  const lidD = bodyD - 0.044 * S;
  const lidThick = 0.028 * S;
  const lidHingeY = bodyTopY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.022 * S;
  const rReel = Math.min(0.088 * S, (bodyW - recessBorder * 2) * 0.22);
  const reelSpacingX = rReel * 1.18;
  const rKnob = 0.026 * S;
  const rMic = 0.024 * S;
  const rJack = 0.020 * S;
  const rFoot = 0.032 * S;
  const rBolt = 0.009 * S;
  const rGuard = 0.0075 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY,
    recessBorder, recessDepth, deckFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    rReel, reelSpacingX, rKnob, rMic, rJack, rFoot, rBolt, rGuard,
    smoothVal, hasXyMicModule
  });

  const matPrimary = makeMat('mat_recorder_chassis', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_recorder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_recorder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matKnurl = makeMat('mat_recorder_knurl', 'metal_hardware', {
    color: pal.knurl, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_recorder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_recorder_tape', 'secondary_trim', {
    color: '#2B2320', roughness: 0.58, metalness: 0.08
  });
  const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
    color: '#9AD4EC', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matRecLed = makeMat('mat_recorder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matPeakLed = makeMat('mat_recorder_peak_led', 'emissive_core', {
    color: '#56E39F', roughness: 0.14, metalness: 0.10,
    emissive: '#56E39F', emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: '#56E39F', dayEmissiveIntensity: 0.16,
    nightEmissive: '#56E39F', nightEmissiveIntensity: 1.35
  });

  const matOledDecal = makeCanvasDecal('mat_recorder_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#25384A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(36, 36, 11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('REC  00:14:28', 60, 46, w - 210);

    ctx2d.fillStyle = '#7CE0F4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('96kHz 24B', w - 142, 44, 126);

    const drawBar = (yPos, label, filled) => {
      ctx2d.fillStyle = '#A8C0D6';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText(label, 22, yPos + 18, 24);
      for (let i = 0; i < 16; i++) {
        const bx = 56 + i * 26;
        ctx2d.fillStyle = i < filled ? (i > 12 ? '#FF3B6B' : i > 9 ? '#FF9E2C' : '#3CE69A') : '#1E2D3B';
        ctx2d.fillRect(bx, yPos, 20, 22);
      }
    };
    drawBar(76, 'L', 13);
    drawBar(114, 'R', 11);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let x = 22; x < w - 22; x += 8) {
      const t = (x - 22) / (w - 44);
      const amp = Math.sin(t * Math.PI * 10) * Math.sin(t * Math.PI) * 26 + Math.cos(t * Math.PI * 23) * 9;
      const y = 196 + amp;
      if (x === 22) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#7E96AA';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('48V PHANTOM   XY-STEREO   SD1', 22, h - 18, w - 44);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: screenGlowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: screenGlowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_recorder_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('OP3D-FR01 FIELD RECORDER', 22, 48, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('48V PHANTOM  |  DUAL XLR  |  96kHz', 22, 84, w - 44);
    ctx2d.fillStyle = '#9BA8B4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SN: RT-2026-0419   DC 5V / 4xAA', 22, 114, w - 44);
  }, { width: 384, height: 140, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_recorder_chassis) matByName.mat_recorder_chassis.color.set(p.primary);
    if (matByName.mat_recorder_rubber) matByName.mat_recorder_rubber.color.set(p.rubber);
    if (matByName.mat_recorder_metal) matByName.mat_recorder_metal.color.set(p.metal);
    if (matByName.mat_recorder_knurl) matByName.mat_recorder_knurl.color.set(p.knurl);
    if (matByName.mat_recorder_brass) matByName.mat_recorder_brass.color.set(p.brass);
    if (matByName.mat_recorder_led) {
      matByName.mat_recorder_led.color.set(lHex);
      setDayEmissive(matByName.mat_recorder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_recorder_led, lHex, 1.65);
    }
    if (matByName.mat_recorder_peak_led) {
      setDayEmissive(matByName.mat_recorder_peak_led, '#56E39F', 0.16);
      setNightEmissive(matByName.mat_recorder_peak_led, '#56E39F', 1.35);
    }
    if (matByName.mat_recorder_oled) {
      setDayEmissive(matByName.mat_recorder_oled, sHex, 0.24);
      setNightEmissive(matByName.mat_recorder_oled, sHex, 1.15);
    }
  });

  // 1. Primary Chassis with True Hollow Recessed Tape/Media Deck Cavity
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('recorder_chassis', chassisGeo, matPrimary));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Four chunky rubber isolator feet + side armored rubber bumpers
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`recorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056 * S), 0, sz * (L.bodyD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = makeRoundedBox(0.028 * S, L.bodyH * 0.80, L.bodyD * 0.86, 0.010 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`recorder_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Corner hex bolts (1.5x chunky hardware detail)
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`recorder_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.024 * S), L.bodyTopY + 0.003 * S, sz * (L.bodyD * 0.5 - 0.024 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Interior Magnetic Tape / Micro-Reel Bay (inside recessed cavity)
  const deckPlateGeo = makeRoundedBox(L.bodyW - L.recessBorder * 2.18, 0.012 * S, L.bodyD - L.recessBorder * 2.18, 0.004 * S, 1, 2.5);
  const deckPlate = markNamedPart(makeMesh('tape_deck_plate', deckPlateGeo, matKnurl));
  deckPlate.position.set(0, L.deckFloorY + 0.006 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const reelFlangeGeo = makeLatheProfile([
    [0, 0], [L.rReel, 0], [L.rReel, 0.007 * S], [L.rReel * 0.68, 0.008 * S],
    [L.rReel * 0.68, 0.026 * S], [L.rReel, 0.027 * S], [L.rReel, 0.034 * S],
    [L.rReel * 0.28, 0.034 * S], [L.rReel * 0.24, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const tapeRollGeo = new THREE.CylinderGeometry(L.rReel * 0.84, L.rReel * 0.84, 0.017 * S, 16);
  const spokeGeo = makeRoundedBox(L.rReel * 1.56, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${side}_pivot`, animGroup, [sx * L.reelSpacingX, L.deckFloorY + 0.014 * S, -0.022 * S], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const flange = makeMesh(`tape_reel_${side}_flange`, reelFlangeGeo, matMetal);
    reelPivot.add(flange);
    const spool = makeMesh(`tape_reel_${side}_spool`, tapeRollGeo, matTape);
    spool.position.set(0, 0.017 * S, 0);
    reelPivot.add(spool);
    for (let k = 0; k < 3; k++) {
      const sp = makeMesh(`tape_reel_${side}_spoke_${k + 1}`, spokeGeo, matBrass);
      sp.position.set(0, 0.036 * S, 0);
      sp.rotation.y = (k * Math.PI) / 3;
      reelPivot.add(sp);
    }
  }
  reelFlangeGeo.dispose(); tapeRollGeo.dispose(); spokeGeo.dispose();

  // Magnetic read/write head bridge + capstan + tape ribbon
  const headBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.reelSpacingX * 1.12, 0.032 * S, 0.046 * S, 0.006 * S, 1, 2.8));
  const headBridge = markNamedPart(makeMesh('tape_head_bridge', headBridgeGeo, matMetal));
  headBridge.position.set(0, L.deckFloorY + 0.026 * S, L.bodyD * 0.24);
  animGroup.add(headBridge);
  headBridgeGeo.dispose();

  const capstanGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 12);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tape_roller_${sx > 0 ? 'l' : 'r'}`, capstanGeo, matBrass);
    roller.position.set(sx * L.reelSpacingX * 0.72, L.deckFloorY + 0.030 * S, L.bodyD * 0.16);
    animGroup.add(roller);
  }
  capstanGeo.dispose();

  const tapePath = [
    [-L.reelSpacingX, L.deckFloorY + 0.031 * S, -0.022 * S],
    [-L.reelSpacingX * 0.72, L.deckFloorY + 0.031 * S, L.bodyD * 0.16],
    [0, L.deckFloorY + 0.031 * S, L.bodyD * 0.20],
    [L.reelSpacingX * 0.72, L.deckFloorY + 0.031 * S, L.bodyD * 0.16],
    [L.reelSpacingX, L.deckFloorY + 0.031 * S, -0.022 * S]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePath, 0.005 * S, 18, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] });
  const tapeRibbon = makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape, false);
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 3. Front Control Console (+Z Face): Recessed OLED/VU Screen, Transport Buttons & Rotary Gain Knobs
  const screenW = Math.min(0.24 * S, L.bodyW * 0.44);
  const screenH = 0.115 * S;
  const screenBayGeo = makeRecessedPanel(screenW + 0.028 * S, screenH + 0.026 * S, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('front_oled_bezel', screenBayGeo, matKnurl));
  screenBay.position.set(-L.bodyW * 0.12, L.bodyCenterY + 0.016 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  mountSurfaceDecal('recorder_oled_screen', screenBay, matOledDecal, [screenW - 0.004 * S, screenH - 0.004 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Transport buttons below OLED screen
  const btnW = 0.034 * S;
  const btnH = 0.022 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, btnH, 0.018 * S, 0.004 * S, 1, 2.8));
  const btnNames = ['btn_rec', 'btn_play', 'btn_pause', 'btn_stop'];
  for (let i = 0; i < btnNames.length; i++) {
    const bx = -L.bodyW * 0.12 + (i - 1.5) * (btnW + 0.014 * S);
    const bMat = i === 0 ? matRecLed : matMetal;
    const btn = makeMesh(btnNames[i], btnGeo, bMat);
    btn.position.set(bx, L.bodyCenterY - 0.068 * S, L.bodyD * 0.5 + 0.009 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Status peak LEDs beside display
  const ledDotGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
  const recTally = makeMesh('status_rec_tally', ledDotGeo, matRecLed, false);
  recTally.position.set(L.bodyW * 0.17, L.bodyCenterY + 0.064 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(recTally);
  const peakTally = makeMesh('status_peak_tally', ledDotGeo, matPeakLed, false);
  peakTally.position.set(L.bodyW * 0.22, L.bodyCenterY + 0.064 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(peakTally);
  ledDotGeo.dispose();

  // Twin knurled rotary gain dials on front-right panel
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.008 * S],
    [L.rKnob, 0.010 * S], [L.rKnob * 0.96, 0.032 * S], [L.rKnob * 0.82, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const knobTickGeo = makeRoundedBox(0.005 * S, 0.006 * S, L.rKnob * 0.65, 0.0015 * S, 1, 2.2);
  for (const [kTag, kx, ky] of [['l', L.bodyW * 0.24, L.bodyCenterY + 0.012 * S], ['r', L.bodyW * 0.24, L.bodyCenterY - 0.056 * S]]) {
    const knobPivot = markNamedPart(mountPivotAtLocal(`gain_${kTag}_pivot`, animGroup, [kx, ky, L.bodyD * 0.5 + 0.002 * S], {
      role: 'gain_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-135, 135] }
    }));
    const kMesh = makeMesh(`gain_knob_${kTag}`, knobGeo, matKnurl);
    kMesh.rotation.x = Math.PI * 0.5;
    knobPivot.add(kMesh);
    const tick = makeMesh(`gain_tick_${kTag}`, knobTickGeo, matBrass);
    tick.position.set(0, L.rKnob * 0.32, 0.036 * S);
    knobPivot.add(tick);
  }
  knobGeo.dispose(); knobTickGeo.dispose();

  // 4. Left (+X) & Right (-X) I/O Hardware: XLR Jacks, Headphone Out, Strap Lugs
  const xlrBarrelGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.18, 0], [L.rJack * 1.18, 0.010 * S],
    [L.rJack, 0.012 * S], [L.rJack, 0.022 * S], [L.rJack * 0.72, 0.022 * S], [L.rJack * 0.72, 0.006 * S], [0, 0.006 * S]
  ], 16);
  const xlrPinGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.014 * S, 6);
  for (const [idx, jz] of [[1, -0.075 * S], [2, 0.045 * S]]) {
    const jack = markNamedPart(makeMesh(`xlr_input_${idx}`, xlrBarrelGeo, matMetal));
    jack.rotation.z = -Math.PI * 0.5;
    jack.position.set(L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY - 0.010 * S, jz);
    animGroup.add(jack);
    for (const [pIdx, py, pz] of [[1, 0.006, -0.006], [2, 0.006, 0.006], [3, -0.006, 0]]) {
      const pin = makeMesh(`xlr_${idx}_pin_${pIdx}`, xlrPinGeo, matBrass, false);
      pin.rotation.z = -Math.PI * 0.5;
      pin.position.set(L.bodyW * 0.5 + 0.026 * S, L.bodyCenterY - 0.010 * S + py * S, jz + pz * S);
      animGroup.add(pin);
    }
  }
  xlrBarrelGeo.dispose(); xlrPinGeo.dispose();

  // Right-side (-X) strap D-ring lugs & toggle switch
  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const strapRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  for (const [lIdx, lz] of [[1, -L.bodyD * 0.28], [2, L.bodyD * 0.28]]) {
    const lug = makeMesh(`strap_lug_${lIdx}`, lugBaseGeo, matBrass);
    lug.position.set(-L.bodyW * 0.5 - 0.016 * S, L.bodyCenterY + 0.018 * S, lz);
    animGroup.add(lug);
    const ring = makeMesh(`strap_ring_${lIdx}`, strapRingGeo, matMetal);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(-L.bodyW * 0.5 - 0.032 * S, L.bodyCenterY + 0.018 * S, lz);
    animGroup.add(ring);
  }
  lugBaseGeo.dispose(); strapRingGeo.dispose();

  const switchBezelGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.068 * S, 0.005 * S, 1, 2.5);
  const switchBezel = makeMesh('side_power_bezel', switchBezelGeo, matKnurl);
  switchBezel.position.set(-L.bodyW * 0.5 - 0.016 * S, L.bodyCenterY - 0.022 * S, 0);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const switchLeverGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const switchLever = makeMesh('side_power_toggle', switchLeverGeo, matBrass);
  switchLever.position.set(-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY - 0.022 * S, 0.012 * S);
  animGroup.add(switchLever);
  switchLeverGeo.dispose();

  // 5. Rear (-Z) Battery Door, Vent Louvers & Spec Nameplate (Back-3/4 Polish)
  const backDoorW = L.bodyW * 0.52;
  const backDoorH = L.bodyH * 0.62;
  const backDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(backDoorW, backDoorH, 0.016 * S, 0.006 * S, 1, 2.8));
  const backDoor = markNamedPart(makeMesh('rear_battery_door', backDoorGeo, matKnurl));
  backDoor.position.set(-L.bodyW * 0.14, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backDoor);
  backDoorGeo.dispose();

  mountSurfaceDecal('rear_spec_nameplate', backDoor, matSpecDecal, [backDoorW * 0.84, backDoorH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(L.bodyW * 0.22, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const louver = makeMesh(`rear_vent_louver_${v + 1}`, louverGeo, matRubber);
    louver.position.set(L.bodyW * 0.28, L.bodyCenterY - 0.045 * S + v * 0.028 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 6. Hinged Acrylic & Aluminum Tape Deck Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Twin rear hinge knuckles bridging chassis and lid
  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 12);
  for (const [hIdx, hx] of [[1, -L.lidW * 0.30], [2, L.lidW * 0.30]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Perimeter aluminum frame bars on lidOffset (zero coplanar overlaps)
  const railW = 0.032 * S;
  const frontBackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, railW, 0.006 * S, 1, 2.8));
  const sideBarLen = L.lidD - railW * 2;
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.lidThick - 0.002 * S, sideBarLen, 0.006 * S, 1, 2.8));

  const lidBackBar = makeMesh('lid_frame_rear', frontBackBarGeo, matMetal);
  lidBackBar.position.set(0, L.lidThick * 0.5, railW * 0.5);
  lidOffset.add(lidBackBar);

  const lidFrontBar = makeMesh('lid_frame_front', frontBackBarGeo, matMetal);
  lidFrontBar.position.set(0, L.lidThick * 0.5, L.lidD - railW * 0.5);
  lidOffset.add(lidFrontBar);

  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`lid_frame_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matMetal);
    sideBar.position.set(sx * (L.lidW * 0.5 - railW * 0.5), L.lidThick * 0.5, L.lidD * 0.5);
    lidOffset.add(sideBar);
  }
  frontBackBarGeo.dispose(); sideBarGeo.dispose();

  // Smoked clear inspection window inset cleanly inside the aluminum lid frame
  const windowGeo = makeRoundedBox(L.lidW - railW * 2.04, 0.010 * S, sideBarLen - 0.004 * S, 0.003 * S, 1, 2.4);
  const lidWindow = markNamedPart(makeMesh('lid_acrylic_window', windowGeo, matGlass, false));
  lidWindow.position.set(0, L.lidThick * 0.54, L.lidD * 0.5);
  lidOffset.add(lidWindow);
  windowGeo.dispose();

  // Front brass thumb clasp on lid
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const lidClasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  lidClasp.position.set(0, L.lidThick * 0.35, L.lidD + 0.006 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // 7. Optional Structure Knob: Dual X/Y Stereo Condenser Mic Module + Steel Guard Cage
  let micModuleGroup = null;
  if (L.hasXyMicModule) {
    micModuleGroup = makeGroup('xy_mic_module');
    micModuleGroup.position.set(0, L.bodyTopY - 0.036 * S, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(micModuleGroup);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.064 * S, 0.052 * S, 0.012 * S, 2, L.smoothVal));
    const collar = markNamedPart(makeMesh('mic_shock_collar', collarGeo, matRubber));
    collar.position.set(0, 0, 0.010 * S);
    micModuleGroup.add(collar);
    collarGeo.dispose();

    const capsuleGeo = makeLatheProfile([
      [0, 0], [L.rMic * 0.72, 0], [L.rMic * 0.76, 0.036 * S],
      [L.rMic * 1.04, 0.044 * S], [L.rMic * 1.06, 0.088 * S],
      [L.rMic * 0.88, 0.104 * S], [0, 0.108 * S]
    ], 16);
    const ringGeo = new THREE.TorusGeometry(L.rMic * 1.04, 0.004 * S, 8, 16);

    for (const [mTag, sx] of [['l', 1], ['r', -1]]) {
      const micSub = makeGroup(`xy_mic_${mTag}_holder`);
      micSub.position.set(sx * 0.044 * S, 0.004 * S, 0.022 * S);
      micSub.rotation.set(Math.PI * 0.44, 0, -sx * 0.58);
      micModuleGroup.add(micSub);

      const cap = markNamedPart(makeMesh(`xy_mic_capsule_${mTag}`, capsuleGeo, matKnurl));
      micSub.add(cap);
      const band = makeMesh(`xy_mic_ring_${mTag}`, ringGeo, matBrass);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(0, 0.044 * S, 0);
      micSub.add(band);
    }
    capsuleGeo.dispose(); ringGeo.dispose();

    // Tubular steel roll-cage guard arch protecting both condenser capsules
    const guardPts = [
      [-0.082 * S, -0.006 * S, 0.006 * S],
      [-0.108 * S, 0.012 * S, 0.072 * S],
      [-0.068 * S, 0.028 * S, 0.138 * S],
      [0, 0.034 * S, 0.156 * S],
      [0.068 * S, 0.028 * S, 0.138 * S],
      [0.108 * S, 0.012 * S, 0.072 * S],
      [0.082 * S, -0.006 * S, 0.006 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, L.rGuard, 22, 10, { normalHint: [0, 1, 0] });
    const guardMesh = markNamedPart(makeMesh('xy_mic_guard_cage', guardGeo, matMetal));
    micModuleGroup.add(guardMesh);
    guardGeo.dispose();

    // Under-chin brace struts anchoring guard arch into chassis front
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `mic_guard_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.072 * S, -0.022 * S, -0.012 * S],
        [sx * 0.096 * S, 0.008 * S, 0.072 * S],
        0.0055 * S,
        matMetal,
        { embed: 0.012 * S, parent: micModuleGroup }
      );
    }
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.deckFloorY + 0.042 * S, -0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.034 * S, L.bodyCenterY - 0.010 * S, -0.075 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_recorder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (micModuleGroup) {
    addAutoCollider(micModuleGroup, {
      name: 'col_xy_mic_module',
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