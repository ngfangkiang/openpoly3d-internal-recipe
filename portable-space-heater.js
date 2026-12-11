// Asset: portable_space_heater | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'portable_space_heater',
  name: 'Portable Space Heater',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_controls', 'heat_source', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'heater', 'appliance', 'interior', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top control deck center for placing small accessories or coasters',
    slot_1: 'Front radiant grille zone for warm-air shimmer or heat-wave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'sage_ceramic', 'graphite_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    heaterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.40,
      max: 0.76,
      step: 0.04
    },
    coilCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Cream Retro Heater',
      values: { colorway: 'cream_retro', accentColor: '', heaterHeight: 0.54, coilCount: 3, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Warmer',
      values: { colorway: 'sage_ceramic', accentColor: '', heaterHeight: 0.40, coilCount: 2, hasCarryHandle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Heater',
      values: { colorway: 'graphite_pro', accentColor: '', heaterHeight: 0.76, coilCount: 4, hasCarryHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Glow',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', heaterHeight: 0.58, coilCount: 3, hasCarryHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Ceramic Tower',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', heaterHeight: 0.68, coilCount: 4, hasCarryHandle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_desk_fan',
    'vintage_thermostat_wall',
    'cozy_table_lamp',
    'power_strip_surge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'sage_ceramic', 'graphite_pro'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const heaterHeight = clamp(options.heaterHeight, 0.40, 0.76, 0.54);
  const coilCount = clampInt(options.coilCount, 2, 4, 3);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, heaterHeight, coilCount, hasCarryHandle, nightMode, scale: scaleVal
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
    cream_retro:  { body: '#F2E7D3', trim: '#3D424A', metal: '#C4CDD6', brass: '#D4A24C', switchCap: '#C93B4B', glow: '#FF9E2C' },
    sage_ceramic: { body: '#9BB5A2', trim: '#343D39', metal: '#BCC7CF', brass: '#CFA052', switchCap: '#E07A3F', glow: '#FF8A3D' },
    graphite_pro: { body: '#464E59', trim: '#252930', metal: '#B8C4D0', brass: '#8FA2B8', switchCap: '#2F6FD6', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.022 * S;
  const plinthH = 0.048 * S;
  const plinthW = 0.38 * S;
  const plinthD = 0.28 * S;
  const neckH = 0.038 * S;
  const bodyW = 0.34 * S;
  const bodyH = heaterHeight * S;
  const bodyD = 0.22 * S;
  const bodyBottomY = footH + plinthH + neckH;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const recessBorder = 0.036 * S;
  const recessDepth = 0.068 * S;
  const innerW = bodyW - recessBorder * 2;
  const innerH = bodyH - recessBorder * 2;
  const deckW = bodyW * 0.78;
  const deckH = 0.024 * S;
  const deckD = bodyD * 0.62;
  const deckCenterY = bodyTopY + 0.004 * S;
  const topDeckY = deckCenterY + deckH * 0.5;
  const leverX = -deckW * 0.30;
  const dialX = deckW * 0.28;
  const controlZ = 0.004 * S;
  const rearBayW = bodyW * 0.68;
  const rearBayH = bodyH * 0.36;
  const rearBayD = 0.026 * S;
  const rearBayCenterY = bodyCenterY + bodyH * 0.18;
  const filterW = bodyW * 0.42;
  const filterH = 0.052 * S;
  const filterD = 0.036 * S;
  const filterX = -bodyW * 0.14;
  const filterY = bodyCenterY - bodyH * 0.14;
  const filterZ = -bodyD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, footH, plinthH, plinthW, plinthD, neckH,
    bodyW, bodyH, bodyD, bodyBottomY, bodyCenterY, bodyTopY,
    recessBorder, recessDepth, innerW, innerH,
    deckW, deckH, deckD, deckCenterY, topDeckY,
    leverX, dialX, controlZ,
    rearBayW, rearBayH, rearBayD, rearBayCenterY,
    filterW, filterH, filterD, filterX, filterY, filterZ,
    smooth, coilCount, hasCarryHandle
  });

  const matBody = makeMat('mat_heater_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_heater_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_heater_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_heater_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSwitch = makeMat('mat_heater_switch', 'secondary_trim', {
    color: pal.switchCap, roughness: 0.40, metalness: 0.05
  });
  const matEmissive = makeMat('mat_heater_coil', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_heater_body) matByName.mat_heater_body.color.set(p.body);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_metal) matByName.mat_heater_metal.color.set(p.metal);
    if (matByName.mat_heater_brass) matByName.mat_heater_brass.color.set(p.brass);
    if (matByName.mat_heater_switch) matByName.mat_heater_switch.color.set(p.switchCap);
    if (matByName.mat_heater_coil) {
      matByName.mat_heater_coil.color.set(gHex);
      setDayEmissive(matByName.mat_heater_coil, gHex, 0.24);
      setNightEmissive(matByName.mat_heater_coil, gHex, 1.85);
    }
  });

  // 1. Plinth Base & Anti-Slip Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92
  });
  const plinthMesh = markNamedPart(makeMesh('heater_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFootBot = 0.024 * S;
  const rFootTop = 0.020 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, L.footH * 0.55], [rFootTop, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`heater_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Swivel Neck Collar bridging Plinth -> Main Housing
  const rNeckBot = 0.115 * S;
  const rNeckTop = 0.098 * S;
  const neckTotalH = L.neckH + 0.020 * S;
  const neckGeo = makeLatheProfile([
    [0, 0], [rNeckBot, 0], [rNeckBot, neckTotalH * 0.25], [rNeckTop, neckTotalH * 0.72], [rNeckTop, neckTotalH], [0, neckTotalH]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('heater_neck_collar', neckGeo, matMetal));
  neckMesh.position.set(0, L.footH + L.plinthH - 0.010 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 2. Main Heater Housing (Recessed Front Radiant Chamber)
  const housingGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('heater_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Side Rubber Bumper Ribs
  const bumperGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.72, 0.036 * S, 0.006 * S, { segments: 2, smoothness: L.smooth });
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`heater_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, -0.018 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 3. Reflector Backing & Glowing Quartz Coils
  const reflectorGeo = makeRoundedBox(L.innerW - 0.014 * S, L.innerH - 0.014 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.5 });
  const reflectorMesh = markNamedPart(makeMesh('heater_reflector', reflectorGeo, matMetal));
  reflectorMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - L.recessDepth + 0.009 * S);
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  const coilZ = L.bodyD * 0.5 - L.recessDepth * 0.46;
  const rCoil = 0.012 * S;
  const coilHalfSpan = L.innerW * 0.45;
  const rCap = 0.018 * S;
  const capGeo = makeLatheProfile([
    [0, 0], [rCap, 0], [rCap, 0.018 * S], [rCap * 0.78, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const coilGeo = makeTaperedTube([[-coilHalfSpan, 0, 0], [coilHalfSpan, 0, 0]], rCoil, 8, 10, { capEnds: true });

  for (let i = 0; i < L.coilCount; i++) {
    const t = L.coilCount === 1 ? 0.5 : i / (L.coilCount - 1);
    const cy = L.bodyCenterY - L.innerH * 0.34 + t * (L.innerH * 0.68);
    const coil = markNamedPart(makeMesh(`heater_coil_${i + 1}`, coilGeo, matEmissive, false));
    coil.position.set(0, cy, coilZ);
    animGroup.add(coil);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`heater_coil_cap_${i + 1}_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
      cap.position.set(sx * (L.innerW * 0.5 + 0.004 * S), cy, coilZ);
      cap.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(cap);
    }
  }
  coilGeo.dispose();
  capGeo.dispose();

  // 4. Front Protective Safety Grille & Chunky Bezel
  const grilleBarCount = L.coilCount + 3;
  const rBar = 0.0045 * S;
  const hBarGeo = makeTaperedTube([[-L.innerW * 0.51, 0, 0], [L.innerW * 0.51, 0, 0]], rBar, 6, 8, { capEnds: true });
  const hBarZ = L.bodyD * 0.5 - 0.013 * S;
  for (let i = 0; i < grilleBarCount; i++) {
    const t = i / (grilleBarCount - 1);
    const by = L.bodyCenterY - L.innerH * 0.42 + t * (L.innerH * 0.84);
    const bar = makeMesh(`heater_grille_h_${i + 1}`, hBarGeo, matMetal);
    bar.position.set(0, by, hBarZ);
    animGroup.add(bar);
  }
  hBarGeo.dispose();

  const vBarGeo = makeTaperedTube([[0, -L.innerH * 0.51, 0], [0, L.innerH * 0.51, 0]], rBar * 1.15, 6, 8, { capEnds: true });
  const vBarZ = L.bodyD * 0.5 - 0.005 * S;
  for (const [idx, sx] of [-1, 1].entries()) {
    const vBar = makeMesh(`heater_grille_v_${idx + 1}`, vBarGeo, matMetal);
    vBar.position.set(sx * L.innerW * 0.24, L.bodyCenterY, vBarZ);
    animGroup.add(vBar);
  }
  vBarGeo.dispose();

  // Perimeter Metallic Bezel Frame (4 separate stepped bars + 4 corner rivets)
  const bezelThick = 0.018 * S;
  const bezelDepth = 0.014 * S;
  const bezelZ = L.bodyD * 0.5 + 0.003 * S;
  const bezelTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, bezelThick, bezelDepth, 0.005 * S, 1, 2.8));
  const bezelSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelThick, L.bodyH - 0.056 * S, bezelDepth, 0.005 * S, 1, 2.8));
  for (const sy of [-1, 1]) {
    const bTop = makeMesh(`heater_bezel_${sy > 0 ? 'top' : 'bot'}`, bezelTopGeo, matBrass);
    bTop.position.set(0, L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.020 * S), bezelZ);
    animGroup.add(bTop);
  }
  for (const sx of [-1, 1]) {
    const bSide = makeMesh(`heater_bezel_${sx > 0 ? 'l' : 'r'}`, bezelSideGeo, matBrass);
    bSide.position.set(sx * (L.bodyW * 0.5 - 0.020 * S), L.bodyCenterY, bezelZ);
    animGroup.add(bSide);
  }
  bezelTopGeo.dispose();
  bezelSideGeo.dispose();

  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rivet = makeMesh(`heater_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.020 * S), L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.020 * S), bezelZ + 0.007 * S);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 5. Top Control Deck, Power Toggle Lever, Thermostat Dial & Status LED
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const deckMesh = markNamedPart(makeMesh('heater_control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckCenterY, -0.006 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matControlDecal = makeCanvasDecal('mat_heater_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THERM-V1', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LO   MED   HI', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('heater_control_label', deckMesh, matControlDecal, [L.deckW * 0.36, L.deckD * 0.30], {
    face: '+y',
    offsetUV: [0, -L.deckD * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Power Toggle Lever (hinge_mechanism mandatory lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.topDeckY - 0.002 * S, L.controlZ], {
    role: 'power_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [nightMode ? -0.38 : 0.32, 0, 0] });

  const leverStemGeo = makeTaperedTube([[0, -0.006 * S, 0], [0, 0.032 * S, 0]], [0.006 * S, 0.005 * S], 6, 8, { capEnds: true });
  const leverStem = makeMesh('heater_lever_stem', leverStemGeo, matMetal);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const leverCap = markNamedPart(makeMesh('heater_power_lever', leverCapGeo, matSwitch));
  leverCap.position.set(0, 0.034 * S, 0);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  // Rotary Thermostat Dial
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.dialX, L.topDeckY - 0.002 * S, L.controlZ], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_offset', { rot: [0, nightMode ? 0.85 : -0.45, 0] });

  const rDial = 0.028 * S;
  const dialH = 0.024 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, dialH * 0.78], [rDial * 0.84, dialH], [0, dialH]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('heater_thermostat_dial', dialGeo, matMetal));
  dialOffset.add(dialMesh);
  dialGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.008 * S, rDial * 0.82, 0.002 * S, 1, 2.6));
  const pointerMesh = makeMesh('heater_dial_pointer', pointerGeo, matSwitch);
  pointerMesh.position.set(0, dialH + 0.001 * S, rDial * 0.25);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  // Status LED Bezel & Emissive Jewel
  const rLedBezel = 0.013 * S;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [rLedBezel, 0], [rLedBezel, 0.008 * S], [rLedBezel * 0.8, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const ledBezel = makeMesh('heater_led_bezel', ledBezelGeo, matBrass);
  ledBezel.position.set(-L.deckW * 0.04, L.topDeckY - 0.003 * S, L.controlZ + 0.010 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewel = markNamedPart(makeMesh('heater_status_led', new THREE.SphereGeometry(0.0085 * S, 10, 8), matEmissive, false));
  ledJewel.position.set(-L.deckW * 0.04, L.topDeckY + 0.008 * S, L.controlZ + 0.010 * S);
  animGroup.add(ledJewel);

  // 6. Optional Arched Carry Handle (structure knob)
  if (L.hasCarryHandle) {
    const bossY = L.bodyTopY - 0.046 * S;
    const bossZ = -0.014 * S;
    const rBoss = 0.020 * S;
    const bossGeo = makeLatheProfile([
      [0, 0], [rBoss, 0], [rBoss, 0.018 * S], [rBoss * 0.78, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const boss = makeMesh(`heater_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
      boss.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), bossY, bossZ);
      boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(boss);
    }
    bossGeo.dispose();

    const hX = L.bodyW * 0.5 + 0.014 * S;
    const hTopY = L.topDeckY + 0.078 * S;
    const handlePts = [
      [-hX, bossY, bossZ],
      [-hX - 0.006 * S, L.bodyTopY + 0.018 * S, bossZ],
      [-L.bodyW * 0.36, hTopY, bossZ],
      [0, hTopY + 0.008 * S, bossZ],
      [L.bodyW * 0.36, hTopY, bossZ],
      [hX + 0.006 * S, L.bodyTopY + 0.018 * S, bossZ],
      [hX, bossY, bossZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 20, 10, {
      profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh('heater_carry_handle', handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 7. Rear Detail: Intake Bay, Louvers, Slide-Out Filter Drawer, Cord Wrap & Spec Plate
  const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('heater_rear_intake', rearBayGeo, matTrim));
  rearBayMesh.position.set(0, L.rearBayCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.rearBayW - 0.046 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const ly = L.rearBayCenterY - L.rearBayH * 0.30 + t * (L.rearBayH * 0.60);
    const louver = makeMesh(`heater_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, ly, -L.bodyD * 0.5 - 0.013 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Slide-Out Rear Dust Filter Drawer (prismatic_slide)
  const filterPivot = markNamedPart(mountPivotAtLocal('drawer_filter_pivot', animGroup, [L.filterX, L.filterY, L.filterZ], {
    role: 'filter_drawer',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.11 * S, 0] },
    defaultOpenRatio: 0
  }));
  const filterOffset = makeOffsetGroup(filterPivot, 'drawer_filter_offset', { pos: [0, 0, 0] });

  const filterBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.filterW, L.filterH, L.filterD, 0.006 * S, 1, 2.6));
  const filterBody = markNamedPart(makeMesh('heater_filter_drawer', filterBodyGeo, matMetal));
  filterBody.position.set(0, 0, 0.006 * S);
  filterOffset.add(filterBody);
  filterBodyGeo.dispose();

  const filterPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.filterW * 0.42, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const filterPull = makeMesh('heater_filter_pull', filterPullGeo, matBrass);
  filterPull.position.set(0, 0, -L.filterD * 0.5 - 0.002 * S);
  filterOffset.add(filterPull);
  filterPullGeo.dispose();

  // Rear Cord-Wrap Cleats & Coiled Power Cord
  const cordX = L.bodyW * 0.25;
  const cordY = L.filterY;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  for (const sy of [-1, 1]) {
    const cleat = makeMesh(`heater_cord_cleat_${sy > 0 ? 't' : 'b'}`, cleatGeo, matTrim);
    cleat.position.set(cordX, cordY + sy * 0.022 * S, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rCord = 0.0055 * S;
  const cordLoopPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    cordLoopPts.push([cordX + Math.cos(a) * 0.028 * S, cordY + Math.sin(a) * 0.036 * S, -L.bodyD * 0.5 - 0.016 * S]);
  }
  const cordGeo = makeTaperedTube(cordLoopPts, rCord, 18, 8, { closed: true });
  const cordMesh = markNamedPart(makeMesh('heater_power_cord', cordGeo, matTrim));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const plugMesh = makeMesh('heater_power_plug', plugGeo, matTrim);
  plugMesh.position.set(cordX + 0.026 * S, cordY - 0.024 * S, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // Rear Spec Rating Plate Decal
  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252930';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#252930';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL SH-1500W', w * 0.5, h * 0.42, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('230V ~ 50Hz  IP21', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('heater_spec_plate', housingMesh, matSpecDecal, [0.14 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [0, -L.bodyH * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topDeckY, -0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyCenterY, L.bodyD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_heater_body',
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