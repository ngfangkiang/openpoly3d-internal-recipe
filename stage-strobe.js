// Asset: stage_strobe | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (head_tilt_pivot + lever_pivot + optional door_l/r_pivot)
// Proportions: Weighted floor U-yoke + recessed xenon flash reflector bay + rear DMX control panel

export const meta = {
  id: 'stage_strobe',
  name: 'Stage Strobe Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_fixture', 'light_emitter', 'customizable_colorway'],
  sceneTags: ['stage', 'strobe', 'lighting', 'concert', 'lamp', 'luminaire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lens_fx: 'Front reflector center for strobe beam, flare, or flash VFX',
    top_stack: 'Top carry handle / clamp mount point above the strobe chassis',
    power_in: 'Rear-right junction port for stage power or DMX cable runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'studio_silver', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Touring Black Strobe',
      values: { colorway: 'tour_black', accentColor: '', housingWidth: 0.58, hasBarnDoors: true, tiltAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Strobe',
      values: { colorway: 'studio_silver', accentColor: '', housingWidth: 0.44, hasBarnDoors: false, tiltAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Arena Wide Blinder',
      values: { colorway: 'tour_black', accentColor: '#FF9E2C', housingWidth: 0.76, hasBarnDoors: true, tiltAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cyber Club Active Flash',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', housingWidth: 0.62, hasBarnDoors: true, tiltAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Wash Unit',
      values: { colorway: 'studio_silver', accentColor: '#FF3B6B', housingWidth: 0.68, hasBarnDoors: false, tiltAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stage_par_can',
    'lighting_truss_section',
    'dmx_lighting_console',
    'stage_fog_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'studio_silver', 'cyber_cobalt'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.44, 0.76, 0.58);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasBarnDoors, tiltAmount, nightMode, scale: scaleVal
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
    tour_black:    { body: '#363C46', yoke: '#2A2F38', rubber: '#22262C', steel: '#BCC7D4', brass: '#D4A24C', core: '#E6F9FF', led: '#00E5FF' },
    studio_silver: { body: '#A4B0BE', yoke: '#4A5360', rubber: '#2B3038', steel: '#DCE4EC', brass: '#D4A24C', core: '#FFF6E5', led: '#FF9E2C' },
    cyber_cobalt:  { body: '#27467A', yoke: '#1E2A42', rubber: '#1F242D', steel: '#B8C6D8', brass: '#E0AC4F', core: '#D8FAFF', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const flashHex = resolveHex(accentColor, pal.core);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const headW = housingWidth * S;
  const headH = 0.28 * S;
  const headD = 0.24 * S;
  const footH = 0.024 * S;
  const basePlateH = 0.036 * S;
  const basePlateD = 0.24 * S;
  const armThick = 0.028 * S;
  const armGap = 0.022 * S;
  const yokeInnerW = headW + armGap * 2;
  const basePlateW = yokeInnerW + armThick * 2 + 0.044 * S;
  const headSweepR = Math.hypot(headH * 0.5, headD * 0.5);
  const trunnionY = footH + basePlateH + headSweepR + 0.048 * S;
  const recessBorder = 0.030 * S;
  const recessDepth = headD * 0.36;
  const rFoot = 0.028 * S;
  const rKnob = 0.038 * S;
  const rWasher = 0.026 * S;
  const rTube = 0.015 * S;
  const rBolt = 0.0085 * S;
  const rPort = 0.016 * S;
  const rFan = 0.042 * S;
  const smoothBody = Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.45));
  const L = strictLayout({
    S, headW, headH, headD, footH, basePlateH, basePlateD, armThick, armGap,
    yokeInnerW, basePlateW, headSweepR, trunnionY, recessBorder, recessDepth,
    rFoot, rKnob, rWasher, rTube, rBolt, rPort, rFan, smoothBody
  });

  const matBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matYoke = makeMat('mat_strobe_yoke', 'secondary_trim', {
    color: pal.yoke, roughness: 0.56, metalness: 0.24,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_strobe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_strobe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_strobe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matLens = makeMat('mat_strobe_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matFlashCore = makeMat('mat_strobe_flash_core', 'emissive_core', {
    color: flashHex, roughness: 0.14, metalness: 0.10,
    emissive: flashHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flashHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flashHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_strobe_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.4 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matDmxScreen = makeCanvasDecal('mat_strobe_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#395572';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0D293A';
    ctx2d.fillRect(24, 24, w - 48, 108);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, 108);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DMX 512', w * 0.5, 76, w - 72);
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CH:001  RATE:24Hz', w * 0.5, 118, w - 72);
    const btnLabels = ['MENU', 'UP', 'DOWN', 'ENTER'];
    const btnW = (w - 84) / 4;
    for (let i = 0; i < 4; i++) {
      const bx = 24 + i * (btnW + 12);
      ctx2d.fillStyle = i === 3 ? '#D4A24C' : '#263445';
      ctx2d.fillRect(bx, 154, btnW, 68);
      ctx2d.strokeStyle = '#7A8D9E';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(bx, 154, btnW, 68);
      ctx2d.fillStyle = i === 3 ? '#151920' : '#E8F2FA';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(btnLabels[i], bx + btnW * 0.5, 196, btnW - 10);
    }
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.12, transparent: false,
    dayEmissive: '#1D5468', dayEmissiveIntensity: 0.25,
    nightEmissive: '#22B8CF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const fHex = rHex(applied.accentColor, p.core);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.body);
    if (matByName.mat_strobe_yoke) matByName.mat_strobe_yoke.color.set(p.yoke);
    if (matByName.mat_strobe_rubber) matByName.mat_strobe_rubber.color.set(p.rubber);
    if (matByName.mat_strobe_steel) matByName.mat_strobe_steel.color.set(p.steel);
    if (matByName.mat_strobe_brass) matByName.mat_strobe_brass.color.set(p.brass);
    if (matByName.mat_strobe_flash_core) {
      matByName.mat_strobe_flash_core.color.set(fHex);
      setDayEmissive(matByName.mat_strobe_flash_core, fHex, 0.22);
      setNightEmissive(matByName.mat_strobe_flash_core, fHex, 1.65);
    }
    if (matByName.mat_strobe_status_led) {
      matByName.mat_strobe_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_strobe_status_led, lHex, 0.30);
      setNightEmissive(matByName.mat_strobe_status_led, lHex, 1.40);
    }
    if (matByName.mat_strobe_dmx_screen) {
      setDayEmissive(matByName.mat_strobe_dmx_screen, '#1D5468', 0.25);
      setNightEmissive(matByName.mat_strobe_dmx_screen, '#22B8CF', 0.95);
    }
  });

  // 1. Floor Base Plate, Rubber Isolator Feet & Asymmetric Power Junction
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.012 * S, 2, L.smoothBody));
  const baseMesh = markNamedPart(makeMesh('strobe_yoke_base', baseGeo, matYoke));
  baseMesh.position.set(0, L.footH + L.basePlateH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.80, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`strobe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.basePlateW * 0.5 - 0.055 * S), 0, sz * (L.basePlateD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Asymmetric power junction box & coiled strain-relief boot on right-rear of base
  const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.085 * S, 0.010 * S, 2, 2.4));
  const juncBox = markNamedPart(makeMesh('strobe_floor_junction', juncGeo, matBody));
  juncBox.position.set(-L.yokeInnerW * 0.30, L.footH + L.basePlateH + 0.016 * S, -L.basePlateD * 0.24);
  animGroup.add(juncBox);
  juncGeo.dispose();

  const cableBootGeo = makeTaperedTube([
    [-L.yokeInnerW * 0.30, L.footH + L.basePlateH + 0.022 * S, -L.basePlateD * 0.24 - 0.032 * S],
    [-L.yokeInnerW * 0.30 - 0.018 * S, L.footH + L.basePlateH + 0.014 * S, -L.basePlateD * 0.24 - 0.088 * S],
    [-L.yokeInnerW * 0.30 - 0.045 * S, L.footH + 0.014 * S, -L.basePlateD * 0.24 - 0.135 * S]
  ], [0.016 * S, 0.013 * S, 0.010 * S], 10, 10);
  const cableBoot = makeMesh('strobe_cable_boot', cableBootGeo, matRubber);
  animGroup.add(cableBoot);
  cableBootGeo.dispose();

  const safetyRing = makeMesh('strobe_safety_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16), matSteel);
  safetyRing.position.set(L.yokeInnerW * 0.32, L.footH + L.basePlateH + 0.012 * S, -L.basePlateD * 0.48);
  animGroup.add(safetyRing);

  // 2. Twin Sculpted U-Bracket Yoke Arms & Chunky Tension Knobs
  const armBotY = L.footH + L.basePlateH * 0.55;
  const armSpanH = L.trunnionY - armBotY;
  const armPts = [
    [-0.072 * S, 0],
    [0.072 * S, 0],
    [0.044 * S, armSpanH + 0.042 * S],
    [-0.044 * S, armSpanH + 0.042 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, L.rKnob, L.rKnob * 0.78, 0.46),
    0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rWasher, 0], [L.rWasher, L.armGap + 0.016 * S], [0, L.armGap + 0.016 * S]
  ], 14);
  const capBoltGeo = new THREE.SphereGeometry(L.rBolt * 1.4, 10, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.yokeInnerW * 0.5 + L.armThick * 0.5);
    const arm = markNamedPart(makeMesh(`strobe_yoke_arm_${tag}`, armGeo, matYoke));
    arm.position.set(armX, armBotY, 0);
    animGroup.add(arm);

    const washer = makeMesh(`strobe_trunnion_washer_${tag}`, washerGeo, matBrass);
    washer.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    washer.position.set(sx * (L.yokeInnerW * 0.5 + 0.006 * S), L.trunnionY, 0);
    animGroup.add(washer);

    const knob = markNamedPart(makeMesh(`strobe_lock_knob_${tag}`, knobGeo, matRubber));
    knob.position.set(armX + sx * (L.armThick * 0.5 + 0.016 * S), L.trunnionY, 0);
    animGroup.add(knob);

    const capBolt = makeMesh(`strobe_knob_cap_${tag}`, capBoltGeo, matBrass);
    capBolt.position.set(armX + sx * (L.armThick * 0.5 + 0.032 * S), L.trunnionY, 0);
    animGroup.add(capBolt);
  }
  armGeo.dispose(); knobGeo.dispose(); washerGeo.dispose(); capBoltGeo.dispose();

  // 3. Articulated Tilting Strobe Head (Zeroed Rest Pose + Offset Sink)
  const headPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 35] },
    defaultOpenRatio: tiltAmount
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [-tiltAmount * 0.78, 0, 0] });

  // Main Recessed Strobe Housing (True Hollow Reflector Cavity facing +Z)
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, L.recessBorder, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const headMesh = markNamedPart(makeMesh('strobe_head_housing', headGeo, matBody));
  headOffset.add(headMesh);
  headGeo.dispose();

  // Interior Parabolic Reflector Pan & Angled Baffles
  const innerW = L.headW - L.recessBorder * 2 - 0.010 * S;
  const innerH = L.headH - L.recessBorder * 2 - 0.010 * S;
  const cavityBackZ = L.headD * 0.5 - L.recessDepth;

  const refPanGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.004 * S, 1, 2.4);
  const refPan = markNamedPart(makeMesh('strobe_reflector_pan', refPanGeo, matSteel));
  refPan.position.set(0, 0, cavityBackZ + 0.014 * S);
  headOffset.add(refPan);
  refPanGeo.dispose();

  const baffleGeo = makeRoundedBox(innerW * 0.96, 0.010 * S, L.recessDepth * 0.72, 0.003 * S, 1, 2.4);
  for (const [bTag, sy] of [['top', 1], ['bot', -1]]) {
    const baf = makeMesh(`strobe_reflector_baffle_${bTag}`, baffleGeo, matSteel);
    baf.position.set(0, sy * (innerH * 0.36), cavityBackZ + L.recessDepth * 0.44);
    baf.rotation.x = sy * 0.34;
    headOffset.add(baf);
  }
  baffleGeo.dispose();

  // Energy Core Pivot + Twin Xenon Flash Tubes + Ceramic End-Caps
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headOffset, [0, 0, cavityBackZ + 0.042 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const tubeLen = innerW * 0.86;
  const tubeGeo = makeLatheProfile([
    [0, -tubeLen * 0.5], [L.rTube, -tubeLen * 0.5],
    [L.rTube, tubeLen * 0.5], [0, tubeLen * 0.5]
  ], 14);
  const tubeCapGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.38, 0], [L.rTube * 1.38, 0.022 * S], [0, 0.022 * S]
  ], 12);

  for (const [tTag, ty] of [['upper', 0.042 * S], ['lower', -0.042 * S]]) {
    const tube = markNamedPart(makeMesh(`strobe_xenon_tube_${tTag}`, tubeGeo, matFlashCore, false));
    tube.rotation.z = Math.PI * 0.5;
    tube.position.set(0, ty, 0);
    corePivot.add(tube);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`strobe_tube_cap_${tTag}_${sx > 0 ? 'l' : 'r'}`, tubeCapGeo, matBrass);
      cap.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(sx * (tubeLen * 0.5 + 0.012 * S), ty, 0);
      corePivot.add(cap);
    }
  }
  tubeGeo.dispose(); tubeCapGeo.dispose();

  // Center Accent LED Strip between the Xenon Tubes
  const ledStripGeo = makeRoundedBox(tubeLen * 0.88, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const ledStrip = makeMesh('strobe_center_led_bar', ledStripGeo, matStatusLed, false);
  ledStrip.position.set(0, 0, -0.008 * S);
  corePivot.add(ledStrip);
  ledStripGeo.dispose();

  // Front Protective Glass Lens & Horizontal Steel Guard Bars
  const lensGeo = makeRoundedBox(innerW + 0.010 * S, innerH + 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const lensMesh = markNamedPart(makeMesh('strobe_front_lens', lensGeo, matLens, false));
  lensMesh.position.set(0, 0, L.headD * 0.5 - 0.016 * S);
  headOffset.add(lensMesh);
  lensGeo.dispose();

  const guardGeo = makeTaperedTube([
    [-L.headW * 0.45, 0, L.headD * 0.5 - 0.004 * S],
    [-L.headW * 0.42, 0, L.headD * 0.5 + 0.012 * S],
    [L.headW * 0.42, 0, L.headD * 0.5 + 0.012 * S],
    [L.headW * 0.45, 0, L.headD * 0.5 - 0.004 * S]
  ], 0.006 * S, 12, 8);
  for (const [gIdx, gy] of [[1, 0.044 * S], [2, -0.044 * S]]) {
    const bar = makeMesh(`strobe_guard_bar_${gIdx}`, guardGeo, matSteel);
    bar.position.set(0, gy, 0);
    headOffset.add(bar);
  }
  guardGeo.dispose();

  // 4 Front Corner Rubber Bumpers & Domed Brass Bolts
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.4));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`strobe_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.headW * 0.5 - 0.014 * S), sy * (L.headH * 0.5 - 0.014 * S), L.headD * 0.5 - 0.018 * S);
      headOffset.add(bumper);

      const bolt = makeMesh(`strobe_bezel_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.headW * 0.5 - 0.018 * S), sy * (L.headH * 0.5 - 0.018 * S), L.headD * 0.5 + 0.007 * S);
      headOffset.add(bolt);
    }
  }
  bumperGeo.dispose(); boltGeo.dispose();

  // 4. Top-Down Polish: Extruded Aluminum Heatsink Fins & Rear Carry Handle
  const finCount = 5;
  const finSpanW = L.headW * 0.72;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, L.headD * 0.76, 0.004 * S, 1, 2.5));
  for (let i = 0; i < finCount; i++) {
    const t = finCount > 1 ? i / (finCount - 1) - 0.5 : 0;
    const fin = makeMesh(`strobe_heatsink_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(t * finSpanW, L.headH * 0.5 + 0.008 * S, -0.006 * S);
    headOffset.add(fin);
  }
  finGeo.dispose();

  const handleHalfW = Math.min(0.14 * S, L.headW * 0.28);
  const handleGeo = makeTaperedTube([
    [-handleHalfW, L.headH * 0.5 - 0.010 * S, -L.headD * 0.30],
    [-handleHalfW, L.headH * 0.5 + 0.052 * S, -L.headD * 0.30],
    [handleHalfW, L.headH * 0.5 + 0.052 * S, -L.headD * 0.30],
    [handleHalfW, L.headH * 0.5 - 0.010 * S, -L.headD * 0.30]
  ], 0.011 * S, 16, 10);
  const topHandle = markNamedPart(makeMesh('strobe_top_handle', handleGeo, matYoke));
  headOffset.add(topHandle);
  handleGeo.dispose();

  // 5. Back-3/4 Polish: Rear DMX Display Panel, XLR Ports, Cooling Fan & Breaker Lever
  const rearPanelW = L.headW * 0.44;
  const rearPanelH = L.headH * 0.52;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW, rearPanelH, 0.022 * S, 0.006 * S, 1, 2.4));
  const rearPanel = markNamedPart(makeMesh('strobe_rear_panel', rearPanelGeo, matYoke));
  rearPanel.position.set(0, 0.016 * S, -L.headD * 0.5 - 0.006 * S);
  headOffset.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('strobe_dmx_decal', rearPanel, matDmxScreen, [rearPanelW * 0.88, rearPanelH * 0.80], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: headOffset
  });

  // Rear Left Cooling Fan Ring (Asymmetric Back Focal)
  const fanX = L.headW * 0.34;
  const fanHousingGeo = makeLatheProfile([
    [0, 0], [L.rFan, 0], [L.rFan, 0.018 * S], [L.rFan * 0.78, 0.018 * S],
    [L.rFan * 0.78, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const fanRing = markNamedPart(makeMesh('strobe_rear_fan', fanHousingGeo, matRubber));
  fanRing.rotation.x = -Math.PI * 0.5;
  fanRing.position.set(fanX, 0.012 * S, -L.headD * 0.5 - 0.002 * S);
  headOffset.add(fanRing);
  fanHousingGeo.dispose();

  // Rear Right DMX XLR Ports
  const portGeo = makeLatheProfile([
    [0, 0], [L.rPort, 0], [L.rPort, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const [pTag, py] of [['in', 0.044 * S], ['out', -0.008 * S]]) {
    const port = makeMesh(`strobe_dmx_port_${pTag}`, portGeo, matSteel);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(-L.headW * 0.34, py, -L.headD * 0.5 - 0.002 * S);
    headOffset.add(port);
  }
  portGeo.dispose();

  // Articulated Master Power Breaker Lever (Baseline Hinge Lock in all 5 presets)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', headOffset, [-L.headW * 0.34, -0.068 * S, -L.headD * 0.5 - 0.006 * S], {
    role: 'power_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
  const leverStemGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  const leverStem = makeMesh('strobe_power_lever', leverStemGeo, matBrass);
  leverStem.position.set(0, 0, -0.016 * S);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  // 6. Optional Articulated Barn Doors (Structure Knob)
  if (hasBarnDoors) {
    const sideFlapH = L.headH * 0.86;
    const sideFlapLen = 0.13 * S;
    const sideFlapPts = [
      [0, -sideFlapH * 0.5],
      [sideFlapLen, -sideFlapH * 0.62],
      [sideFlapLen, sideFlapH * 0.62],
      [0, sideFlapH * 0.5]
    ];
    const sideFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideFlapPts, 0.010 * S, 0.003 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, headOffset, [sx * (L.headW * 0.5 - 0.006 * S), 0, L.headD * 0.5], {
        role: 'barn_door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sx > 0 ? { y: [-110, 15] } : { y: [-15, 110] }
      }));
      const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sx * 0.52, 0] });
      const flap = makeMesh(`strobe_barndoor_${tag}`, sideFlapGeo, matYoke);
      flap.position.set(sx * 0.004 * S, 0, 0);
      doorOffset.add(flap);
    }
    sideFlapGeo.dispose();

    const horizFlapW = L.headW * 0.88;
    const horizFlapLen = 0.11 * S;
    const horizFlapPts = [
      [-horizFlapW * 0.5, 0],
      [horizFlapW * 0.5, 0],
      [horizFlapW * 0.58, horizFlapLen],
      [-horizFlapW * 0.58, horizFlapLen]
    ];
    const horizFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horizFlapPts, 0.010 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const [hTag, sy] of [['top', 1], ['bot', -1]]) {
      const hFlap = makeMesh(`strobe_barndoor_${hTag}`, horizFlapGeo, matYoke);
      hFlap.position.set(0, sy * (L.headH * 0.5 - 0.006 * S), L.headD * 0.5 + 0.004 * S);
      hFlap.rotation.x = -sy * 0.48;
      headOffset.add(hFlap);
    }
    horizFlapGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('lens_fx', headOffset, [0, 0, L.headD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headOffset, [0, L.headH * 0.5 + 0.056 * S, -L.headD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('power_in', animGroup, [-L.yokeInnerW * 0.30 - 0.045 * S, L.footH + 0.014 * S, -L.basePlateD * 0.24 - 0.135 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(baseMesh, {
    name: 'col_strobe_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_strobe_head',
    type: 'box',
    parentNode: headOffset,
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