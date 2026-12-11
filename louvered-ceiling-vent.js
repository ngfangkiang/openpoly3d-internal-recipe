// Asset: louvered_ceiling_vent | Pack: interior | OpenPoly3D V1.0 Recipe
// Architectural HVAC ceiling diffuser with articulated louver blades, sliding airflow damper, hinged service frame, and optional galvanized plenum collar.

export const meta = {
  id: 'louvered_ceiling_vent',
  name: 'Louvered Ceiling Vent',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'adjustable_louvers', 'airflow_damper', 'service_hatch', 'customizable_colorway'],
  sceneTags: ['interior', 'hvac', 'vent', 'ceiling', 'louver', 'architectural', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    duct_port: 'Bottom HVAC plenum duct connection port for overhead ductwork pipes',
    airflow_fx: 'Center diffuser outlet for cool-air mist, dust motes, or airflow status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'powder_white',
      options: ['powder_white', 'brushed_steel', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ventWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.86,
      step: 0.02
    },
    louverCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasPlenumCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Office Diffuser',
      values: { colorway: 'powder_white', accentColor: '', ventWidth: 0.62, louverCount: 7, hasPlenumCollar: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Flush Register',
      values: { colorway: 'powder_white', accentColor: '', ventWidth: 0.48, louverCount: 5, hasPlenumCollar: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Industrial Diffuser',
      values: { colorway: 'brushed_steel', accentColor: '', ventWidth: 0.86, louverCount: 9, hasPlenumCollar: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Active Night Sensor Vent',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', ventWidth: 0.64, louverCount: 7, hasPlenumCollar: true, openAmount: 0.60, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Grille',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', ventWidth: 0.74, louverCount: 6, hasPlenumCollar: false, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'recessed_led_ceiling_panel',
    'wall_thermostat_controller',
    'ceiling_smoke_detector',
    'exposed_spiral_air_duct'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['powder_white', 'brushed_steel', 'matte_charcoal'], 'powder_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ventWidth = clamp(options.ventWidth, 0.48, 0.86, 0.62);
  const louverCount = clampInt(options.louverCount, 5, 9, 7);
  const hasPlenumCollar = options.hasPlenumCollar !== undefined ? Boolean(options.hasPlenumCollar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ventWidth, louverCount, hasPlenumCollar, openAmount, nightMode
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
    powder_white:   { housing: '#E8ECF0', louver: '#D8DEE6', metal: '#B8C4D0', gasket: '#2E343D', accent: '#D4A24C', led: '#3FB950' },
    brushed_steel:  { housing: '#B6C2CE', louver: '#9DAAB8', metal: '#8894A2', gasket: '#272C34', accent: '#C93B4B', led: '#00E5FF' },
    matte_charcoal: { housing: '#3B424D', louver: '#4C5563', metal: '#8E9AA8', gasket: '#1E2229', accent: '#D4A24C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.powder_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = ventWidth / 0.62;
  const outerW = ventWidth;
  const outerD = ventWidth * 0.88;
  const flangeBorder = 0.064 * S;
  const innerW = outerW - flangeBorder * 2;
  const innerD = outerD - flangeBorder * 2;
  const housingH = 0.078 * S;
  const recessDepth = 0.056 * S;
  const collarH = hasPlenumCollar ? 0.115 * S : 0;
  const transitionH = hasPlenumCollar ? 0.058 * S : 0;
  const housingBotY = hasPlenumCollar ? (collarH + transitionH - 0.020 * S) : 0;
  const housingTopY = housingBotY + housingH;
  const cavityFloorY = housingTopY - recessDepth;
  const rCollar = Math.min(innerW, innerD) * 0.36;
  const bladePitch = (innerD - 0.036 * S) / louverCount;
  const bladeChord = Math.min(bladePitch * 0.90, 0.062 * S);
  const bladeThick = 0.009 * S;
  const bladeLen = innerW - 0.032 * S;
  const bladeAxisY = housingTopY - 0.017 * S;
  const leverTrackLen = innerD * 0.42;
  const leverStroke = leverTrackLen * 0.62;
  const rScrew = 0.0085 * S;
  const rPin = 0.0045 * S;
  const rLed = 0.0095 * S;

  const L = strictLayout({
    S, outerW, outerD, flangeBorder, innerW, innerD, housingH, recessDepth,
    collarH, transitionH, housingBotY, housingTopY, cavityFloorY, rCollar,
    louverCount, hasPlenumCollar, bladePitch, bladeChord, bladeThick, bladeLen,
    bladeAxisY, leverTrackLen, leverStroke, rScrew, rPin, rLed
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matHousing = makeMat('mat_vent_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.45,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matLouver = makeMat('mat_vent_louvers', 'secondary_trim', {
    color: pal.louver, roughness: 0.50, metalness: 0.20, hdrMetalness: 0.52
  });
  const matMetal = makeMat('mat_vent_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGasket = makeMat('mat_vent_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_vent_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_vent_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.powder_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vent_housing) matByName.mat_vent_housing.color.set(p.housing);
    if (matByName.mat_vent_louvers) matByName.mat_vent_louvers.color.set(p.louver);
    if (matByName.mat_vent_metal) matByName.mat_vent_metal.color.set(p.metal);
    if (matByName.mat_vent_gasket) matByName.mat_vent_gasket.color.set(p.gasket);
    if (matByName.mat_vent_accent) matByName.mat_vent_accent.color.set(p.accent);
    if (matByName.mat_vent_led) {
      matByName.mat_vent_led.color.set(lHex);
      setDayEmissive(matByName.mat_vent_led, lHex, 0.22);
      setNightEmissive(matByName.mat_vent_led, lHex, 1.45);
    }
  });

  // 1. Optional galvanized HVAC plenum collar & tapered transition box
  let collarMesh = null;
  if (L.hasPlenumCollar) {
    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rCollar * 0.96, 0],
      [L.rCollar, 0.012 * S],
      [L.rCollar, 0.022 * S],
      [L.rCollar * 1.045, 0.030 * S],
      [L.rCollar, 0.038 * S],
      [L.rCollar, L.collarH],
      [0, L.collarH]
    ], 24);
    collarMesh = markNamedPart(makeMesh('vent_duct_collar', collarGeo, matMetal));
    collarMesh.position.set(0, 0, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`vent_collar_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matAccent);
      lug.position.set(sx * (L.rCollar + 0.006 * S), 0.056 * S, 0);
      animGroup.add(lug);
    }
    clampGeo.dispose();

    const transGeo = makeRoundedBox(L.outerW * 0.78, L.transitionH, L.outerD * 0.78, 0.014 * S, 2, smoothVal, 1.12);
    const transMesh = markNamedPart(makeMesh('vent_plenum_transition', transGeo, matMetal));
    transMesh.position.set(0, L.collarH + L.transitionH * 0.5 - 0.010 * S, 0);
    animGroup.add(transMesh);
    transGeo.dispose();
  }

  // 2. Main flanged housing with true upward-opening recessed duct bay
  const housingGeo = makeRecessedPanel(L.outerW, L.housingH, L.outerD, L.flangeBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const housingMesh = markNamedPart(makeMesh('vent_outer_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingBotY + L.housingH * 0.5, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Lower acoustic seal gasket trim inset slightly from outer housing edge
  const gasketGeo = makeRoundedBox(L.outerW - 0.024 * S, 0.012 * S, L.outerD - 0.024 * S, 0.004 * S, 1, 2.8);
  const gasketMesh = markNamedPart(makeMesh('vent_acoustic_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, L.housingBotY + 0.006 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Interior dark baffle floor + cross-ribs inside cavity
  const baffleGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.008 * S, L.innerD - 0.014 * S, 0.003 * S, 1, 2.6);
  const baffleMesh = markNamedPart(makeMesh('vent_interior_baffle', baffleGeo, matGasket));
  baffleMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.innerD - 0.024 * S, 0.003 * S, 1, 2.6);
  for (const rx of [-L.innerW * 0.24, 0, L.innerW * 0.24]) {
    const rib = makeMesh(`vent_baffle_rib_${rx === 0 ? 'c' : (rx > 0 ? 'l' : 'r')}`, ribGeo, matMetal);
    rib.position.set(rx, L.cavityFloorY + 0.011 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Corner mounting bosses & recessed countersunk fasteners
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.65, 0.010 * S], [0, 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.outerW * 0.5 - L.flangeBorder * 0.48);
      const bz = sz * (L.outerD * 0.5 - L.flangeBorder * 0.48);
      const boss = makeMesh(`vent_corner_boss_${tag}`, bossGeo, matLouver);
      boss.position.set(bx, L.housingTopY + 0.003 * S, bz);
      const screw = makeMesh(`vent_corner_screw_${tag}`, screwGeo, matMetal);
      screw.position.set(bx, L.housingTopY + 0.006 * S, bz);
      animGroup.add(boss, screw);
    }
  }
  bossGeo.dispose();
  screwGeo.dispose();

  // 4. Localized airflow/filter status indicator on front-right bezel & spec nameplate decal on front skirt
  const ledX = -L.outerW * 0.28;
  const ledZ = L.outerD * 0.5 - L.flangeBorder * 0.48;
  const ledBezelGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.007 * S], [L.rLed * 1.15, 0.011 * S], [0, 0.011 * S]], 12);
  const ledBezel = markNamedPart(makeMesh('vent_status_bezel', ledBezelGeo, matMetal));
  ledBezel.position.set(ledX, L.housingTopY - 0.002 * S, ledZ);
  const ledDome = markNamedPart(makeMesh('vent_status_led', new THREE.SphereGeometry(L.rLed, 10, 8), matLed, false));
  ledDome.scale.set(1, 0.55, 1);
  ledDome.position.set(ledX, L.housingTopY + 0.008 * S, ledZ);
  animGroup.add(ledBezel, ledDome);
  ledBezelGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_vent_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HVAC-LV600', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CFM MAX · CLASS A', w * 0.5, 72, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('vent_spec_plate', housingMesh, matSpecDecal, [0.16 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Sliding damper control track & articulated prismatic lever on +X bezel
  const trackX = L.outerW * 0.5 - L.flangeBorder * 0.48;
  const trackGeo = makeRecessedPanel(0.026 * S, 0.012 * S, L.leverTrackLen, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const trackMesh = markNamedPart(makeMesh('vent_damper_track', trackGeo, matGasket));
  trackMesh.position.set(trackX, L.housingTopY + 0.002 * S, 0);
  animGroup.add(trackMesh);
  trackGeo.dispose();

  const damperPivot = markNamedPart(mountPivotAtLocal('damper_lever_pivot', animGroup, [trackX, L.housingTopY + 0.006 * S, -L.leverStroke * 0.5], {
    role: 'damper_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.leverStroke] },
    defaultOpenRatio: openAmount
  }));
  const damperOff = makeOffsetGroup(damperPivot, 'damper_lever_offset', { pos: [0, 0, openAmount * L.leverStroke] });

  const stemGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const damperStem = makeMesh('vent_damper_stem', stemGeo, matMetal);
  damperStem.position.set(0, 0.006 * S, 0);
  const damperKnob = markNamedPart(makeMesh('vent_damper_knob', knobGeo, matAccent));
  damperKnob.position.set(0, 0.019 * S, 0);
  damperOff.add(damperStem, damperKnob);
  stemGeo.dispose();
  knobGeo.dispose();

  // 6. Hinged service grille frame (lid_pivot at rear -Z rim) + articulated louver blades
  const hingeZ = -L.innerD * 0.5 + 0.008 * S;
  const knuckleGeo = makeLatheProfile([[0, -0.016 * S], [0.008 * S, -0.016 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`vent_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.innerW * 0.30, L.housingTopY + 0.001 * S, hingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.housingTopY - 0.008 * S, hingeZ], {
    role: 'service_hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: 0
  }));

  const frameCenterZ = L.innerD * 0.5 - 0.008 * S;
  const railW = 0.012 * S;
  const railH = 0.018 * S;
  const sideRailGeo = makeRoundedBox(railW, railH, L.innerD - 0.016 * S, 0.003 * S, 1, 2.8);
  const endRailGeo = makeRoundedBox(L.innerW - 0.016 * S, railH, railW, 0.003 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`vent_inner_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
    sRail.position.set(sx * (L.innerW * 0.5 - 0.014 * S), 0, frameCenterZ);
    lidPivot.add(sRail);
  }
  const rearRail = makeMesh('vent_inner_rail_back', endRailGeo, matMetal);
  rearRail.position.set(0, 0, 0.004 * S);
  const frontRail = makeMesh('vent_inner_rail_front', endRailGeo, matMetal);
  frontRail.position.set(0, 0, L.innerD - 0.020 * S);
  lidPivot.add(rearRail, frontRail);
  sideRailGeo.dispose();
  endRailGeo.dispose();

  // Front service latch tab
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const latchMesh = markNamedPart(makeMesh('vent_service_latch', latchGeo, matAccent));
  latchMesh.position.set(0, 0.008 * S, L.innerD - 0.010 * S);
  lidPivot.add(latchMesh);
  latchGeo.dispose();

  // Sculpted airfoil louver blade profile along X
  const halfC = L.bladeChord * 0.5;
  const halfT = L.bladeThick * 0.5;
  const bladePts = [
    [-halfC, -halfT * 0.35],
    [-halfC * 0.55, halfT],
    [halfC * 0.55, halfT],
    [halfC, -halfT * 0.35],
    [halfC * 0.55, -halfT],
    [-halfC * 0.55, -halfT]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeLen, 0.002 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const pinGeo = makeLatheProfile([[0, -0.012 * S], [L.rPin, -0.012 * S], [L.rPin, 0.012 * S], [0, 0.012 * S]], 8);

  const zStartLocal = frameCenterZ - ((L.louverCount - 1) * L.bladePitch) * 0.5;
  for (let i = 0; i < L.louverCount; i++) {
    const idx = i + 1;
    const zLocal = zStartLocal + i * L.bladePitch;
    const louverPivot = mountPivotAtLocal(`louver_${idx}_pivot`, lidPivot, [0, L.bladeAxisY - (L.housingTopY - 0.008 * S), zLocal], {
      role: 'louver_blade',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: openAmount
    });
    if (idx <= 3) markNamedPart(louverPivot);
    const louverOff = makeOffsetGroup(louverPivot, `louver_${idx}_offset`, { rot: [-openAmount * 1.05, 0, 0] });

    const bladeMesh = makeMesh(`vent_louver_blade_${idx}`, bladeGeo, matLouver);
    if (idx <= 2) markNamedPart(bladeMesh);
    louverOff.add(bladeMesh);

    for (const sx of [-1, 1]) {
      const pin = makeMesh(`vent_louver_pin_${idx}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(sx * (L.bladeLen * 0.5 + 0.004 * S), 0, 0);
      louverOff.add(pin);
    }
  }
  bladeGeo.dispose();
  pinGeo.dispose();

  // Internal linkage tie-rod connecting blades along the +X inner channel
  makeStrutBetween(
    'vent_louver_linkage_rod',
    [L.bladeLen * 0.5 - 0.012 * S, -0.007 * S, zStartLocal],
    [L.bladeLen * 0.5 - 0.012 * S, -0.007 * S, zStartLocal + (L.louverCount - 1) * L.bladePitch],
    0.0038 * S,
    matAccent,
    { parent: lidPivot, embed: 0.006 * S }
  );

  // 7. Standard sockets & analytical colliders
  addSocket('duct_port', animGroup, [0, 0, 0], [Math.PI, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('airflow_fx', animGroup, [0, L.housingTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(housingMesh, {
    name: 'col_vent_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (collarMesh) {
    addAutoCollider(collarMesh, {
      name: 'col_vent_collar',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
      layer: 'architecture'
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