// Asset: urban_beach_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'urban_beach_umbrella',
  name: 'Urban Beach Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_canopy', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['beach', 'urban', 'umbrella', 'parasol', 'patio', 'boardwalk', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Clamp-on drink tray surface (or base plinth deck) for beverages, sunglasses, or small props',
    slot_2: 'Weighted concrete base deck opposite crank for sandbags, beach totes, or lanterns',
    top_stack: 'Crown finial apex for pennant flags, seagull perches, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'boardwalk_coral',
      options: ['boardwalk_coral', 'riviera_cobalt', 'palm_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasSideTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Boardwalk Coral Parasol',
      values: { colorway: 'boardwalk_coral', accentColor: '', canopyRadius: 1.05, hasSideTray: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Shade',
      values: { colorway: 'riviera_cobalt', accentColor: '', canopyRadius: 0.85, hasSideTray: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Promenade Canopy',
      values: { colorway: 'palm_sage', accentColor: '', canopyRadius: 1.30, hasSideTray: true, tiltAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Solar Lounge',
      values: { colorway: 'riviera_cobalt', accentColor: '#FF9E2C', canopyRadius: 1.10, hasSideTray: true, tiltAmount: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Minimalist Shade',
      values: { colorway: 'boardwalk_coral', accentColor: '#00E5FF', canopyRadius: 1.15, hasSideTray: false, tiltAmount: -0.75, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'folding_beach_lounger',
    'boardwalk_cooler_box',
    'coastal_wooden_deck_chair',
    'beach_towel_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['boardwalk_coral', 'riviera_cobalt', 'palm_sage'], 'boardwalk_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 0.85, 1.30, 1.05);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopyRadius, hasSideTray, tiltAmount, nightMode, scale: scaleVal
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
    boardwalk_coral: { main: '#DE5448', stripe: '#F8F0E3', pole: '#3C444F', metal: '#D4A857', concrete: '#C8C3B9', rubber: '#2A2F37', led: '#FF9E2C' },
    riviera_cobalt:  { main: '#2B67B8', stripe: '#F4F7FA', pole: '#4A5564', metal: '#BCC8D4', concrete: '#BFC5CC', rubber: '#282E36', led: '#00E5FF' },
    palm_sage:       { main: '#3F8A62', stripe: '#F2E7D3', pole: '#7D5434', metal: '#CFA052', concrete: '#CBC4B6', rubber: '#302B26', led: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.boardwalk_coral;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBase = 0.29 * S;
  const footH = 0.024 * S;
  const baseH = 0.115 * S;
  const collarH = 0.145 * S;
  const rPole = 0.026 * S;
  const tiltY = 1.56 * S;
  const trayY = 0.88 * S;
  const crankY = 1.06 * S;
  const rCanopy = canopyRadius * S;
  const canopyPeakY = 2.38 * S;
  const canopyRimY = 1.98 * S;
  const runnerLocalY = 0.44 * S;
  const crownLocalY = canopyPeakY - tiltY;
  const rimLocalY = canopyRimY - tiltY;
  const goreCount = 8;
  const halfSector = Math.PI / goreCount;
  const apothemR = rCanopy * Math.cos(halfSector);
  const valanceH = 0.125 * S;
  const rVent = rCanopy * 0.27;
  const rTray = 0.19 * S;
  const tiltRad = tiltAmount * (28 * Math.PI / 180);

  const L = strictLayout({
    S, rBase, footH, baseH, collarH, rPole, tiltY, trayY, crankY,
    rCanopy, canopyPeakY, canopyRimY, runnerLocalY, crownLocalY, rimLocalY,
    goreCount, halfSector, apothemR, valanceH, rVent, rTray, tiltRad,
    hasSideTray
  });

  const matConcrete = makeMat('mat_umbrella_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCanopyMain = makeMat('mat_canopy_main', 'cloth_accent', {
    color: pal.main, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCanopyStripe = makeMat('mat_canopy_stripe', 'primary_surface', {
    color: pal.stripe, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPole = makeMat('mat_umbrella_pole', 'secondary_trim', {
    color: pal.pole, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.38
  });
  const matMetal = makeMat('mat_umbrella_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_umbrella_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_umbrella_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBaseDecal = makeCanvasDecal('mat_base_club_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E3640';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A857';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F8F0E3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLARIS', w * 0.5, h * 0.43, w * 0.68);
    ctx2d.fillStyle = '#D4A857';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BEACH CLUB', w * 0.5, h * 0.60, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25, clipCircle: true });

  const matSolarDecal = makeCanvasDecal('mat_solar_cap_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#162538';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B6EA5';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 6; i++) {
      const p = (w / 6) * i;
      ctx2d.beginPath(); ctx2d.moveTo(p, 16); ctx2d.lineTo(p, h - 16); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(16, p); ctx2d.lineTo(w - 16, p); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.42, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.boardwalk_coral;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_umbrella_concrete) matByName.mat_umbrella_concrete.color.set(p.concrete);
    if (matByName.mat_canopy_main) matByName.mat_canopy_main.color.set(p.main);
    if (matByName.mat_canopy_stripe) matByName.mat_canopy_stripe.color.set(p.stripe);
    if (matByName.mat_umbrella_pole) matByName.mat_umbrella_pole.color.set(p.pole);
    if (matByName.mat_umbrella_metal) matByName.mat_umbrella_metal.color.set(p.metal);
    if (matByName.mat_umbrella_rubber) matByName.mat_umbrella_rubber.color.set(p.rubber);
    if (matByName.mat_umbrella_led) {
      matByName.mat_umbrella_led.color.set(lHex);
      setDayEmissive(matByName.mat_umbrella_led, lHex, 0.14);
      setNightEmissive(matByName.mat_umbrella_led, lHex, 1.45);
    }
  });

  // 1. Weighted Urban Concrete Base & Collar
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.baseH * 0.20],
    [L.rBase * 0.98, L.baseH * 0.72],
    [L.rBase * 0.84, L.baseH],
    [0, L.baseH]
  ], lodSeg(20, 12)));
  const baseMesh = markNamedPart(makeMesh('umbrella_base_plinth', baseGeo, matConcrete));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, L.footH * 0.6], [0.038 * S, L.footH + 0.01 * S], [0, L.footH + 0.01 * S]
  ], lodSeg(10, 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.72, 0, Math.sin(ang) * L.rBase * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase * 0.985, 0.011 * S, 8, lodSeg(24, 14));
  const baseRing = makeMesh('base_bumper_ring', baseRingGeo, matRubber);
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(0, L.footH + L.baseH * 0.34, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.105 * S, 0.022 * S],
    [0.056 * S, 0.042 * S],
    [0.044 * S, L.collarH * 0.85],
    [0.048 * S, L.collarH],
    [0, L.collarH]
  ], lodSeg(16, 10)));
  const collarMesh = markNamedPart(makeMesh('base_pole_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.baseH - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`collar_bolt_${i + 1}`, boltGeo, matPole);
    bolt.position.set(Math.cos(ang) * 0.078 * S, L.footH + L.baseH + 0.016 * S, Math.sin(ang) * 0.078 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const thumbStem = makeStrutBetween('base_thumbscrew_stem',
    [0.032 * S, L.footH + L.baseH + L.collarH * 0.58, 0],
    [0.088 * S, L.footH + L.baseH + L.collarH * 0.58, 0],
    0.008 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(thumbStem);
  const thumbKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.058 * S, 0.024 * S, 0.008 * S, 2, 2.4));
  const thumbKnob = makeMesh('base_thumbscrew_knob', thumbKnobGeo, matRubber);
  thumbKnob.position.set(0.092 * S, L.footH + L.baseH + L.collarH * 0.58, 0);
  animGroup.add(thumbKnob);
  thumbKnobGeo.dispose();

  mountSurfaceDecal('base_club_badge', baseMesh, matBaseDecal, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.155 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Lower Mast & Asymmetric Crank Gearbox (`lever_pivot`)
  const lowerPoleStart = L.footH + L.baseH + L.collarH * 0.55;
  const lowerPoleGeo = makeLatheProfile([
    [0, lowerPoleStart],
    [L.rPole, lowerPoleStart],
    [L.rPole, L.tiltY - 0.02 * S],
    [0, L.tiltY - 0.02 * S]
  ], lodSeg(14, 10));
  const lowerPole = markNamedPart(makeMesh('umbrella_lower_mast', lowerPoleGeo, matPole));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const crankBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.125 * S, 0.072 * S, 0.016 * S, 2, 2.4));
  const crankBox = markNamedPart(makeMesh('crank_gearbox', crankBoxGeo, matPole));
  crankBox.position.set(L.rPole + 0.018 * S, L.crankY, 0);
  animGroup.add(crankBox);
  crankBoxGeo.dispose();

  const crankBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  const crankBezel = makeMesh('crank_bezel', crankBezelGeo, matMetal);
  crankBezel.rotation.z = -Math.PI * 0.5;
  crankBezel.position.set(L.rPole + 0.052 * S, L.crankY, 0);
  animGroup.add(crankBezel);
  crankBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rPole + 0.068 * S, L.crankY, 0], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  makeStrutBetween('crank_arm', [0, 0, 0], [0.018 * S, -0.095 * S, 0.012 * S], [0.009 * S, 0.008 * S], matMetal, {
    embed: 0.010 * S, radialSeg: 8, parent: leverPivot
  });
  const handleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.016 * S, 0.022 * S], [0.015 * S, 0.056 * S], [0.010 * S, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(10, 8));
  const handleMesh = makeMesh('crank_grip_handle', handleGeo, matRubber);
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0.012 * S, -0.095 * S, 0.012 * S);
  leverPivot.add(handleMesh);
  handleGeo.dispose();

  // 3. Optional Clamp-On Urban Side Drink Tray & Towel Hooks
  let slot1Pos = [0, L.footH + L.baseH + 0.004 * S, -0.16 * S];
  if (L.hasSideTray) {
    const trayClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S], [L.rPole + 0.016 * S, -0.036 * S], [L.rPole + 0.018 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(14, 10)));
    const trayClamp = makeMesh('tray_mast_clamp', trayClampGeo, matMetal);
    trayClamp.position.set(0, L.trayY, 0);
    animGroup.add(trayClamp);
    trayClampGeo.dispose();

    const trayDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S],
      [L.rTray * 0.86, -0.018 * S],
      [L.rTray, -0.004 * S],
      [L.rTray, 0.022 * S],
      [L.rTray - 0.016 * S, 0.024 * S],
      [L.rTray - 0.020 * S, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(20, 12)));
    const trayDeck = markNamedPart(makeMesh('side_drink_tray', trayDeckGeo, matCanopyStripe));
    trayDeck.position.set(0, L.trayY, 0);
    animGroup.add(trayDeck);
    trayDeckGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 16);
    for (const [ci, cx, cz] of [[1, -0.088 * S, 0.068 * S], [2, 0.088 * S, 0.068 * S]]) {
      const cupRim = makeMesh(`tray_cup_rim_${ci}`, cupRimGeo, matMetal);
      cupRim.rotation.x = Math.PI * 0.5;
      cupRim.position.set(cx, L.trayY + 0.014 * S, cz);
      animGroup.add(cupRim);
    }
    cupRimGeo.dispose();

    for (const [hi, hx] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const hookGeo = makeTaperedTube([
        [hx, L.trayY - 0.012 * S, -L.rTray * 0.55],
        [hx, L.trayY - 0.045 * S, -L.rTray * 0.72],
        [hx, L.trayY - 0.068 * S, -L.rTray * 0.88],
        [hx, L.trayY - 0.052 * S, -L.rTray * 0.96]
      ], [0.007 * S, 0.007 * S, 0.006 * S, 0.005 * S], 10, 6);
      animGroup.add(makeMesh(`tray_towel_hook_${hi}`, hookGeo, matMetal));
      hookGeo.dispose();
    }
    slot1Pos = [-0.088 * S, L.trayY + 0.012 * S, 0.068 * S];
  }

  // 4. Machined Push-Button Tilt Knuckle (`canopy_tilt_pivot`)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.068 * S, 0.016 * S, 2, 2.4));
  const knuckleMesh = markNamedPart(makeMesh('tilt_knuckle_housing', knuckleGeo, matMetal));
  knuckleMesh.position.set(0, L.tiltY - 0.012 * S, 0);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(10, 8));
  const tiltBtn = makeMesh('tilt_release_button', btnGeo, matCanopyMain);
  tiltBtn.rotation.x = Math.PI * 0.5;
  tiltBtn.position.set(0, L.tiltY - 0.012 * S, 0.028 * S);
  animGroup.add(tiltBtn);
  btnGeo.dispose();

  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'canopy_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyOffset = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // 5. Upper Mast, Runner Hub & Solar LED Ring
  const upperPoleGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rPole * 0.94, -0.02 * S],
    [L.rPole * 0.94, L.crownLocalY + 0.06 * S],
    [0, L.crownLocalY + 0.06 * S]
  ], lodSeg(14, 10));
  const upperPole = markNamedPart(makeMesh('umbrella_upper_mast', upperPoleGeo, matPole));
  canopyOffset.add(upperPole);
  upperPoleGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.038 * S],
    [0.044 * S, -0.038 * S],
    [0.058 * S, -0.010 * S],
    [0.058 * S, 0.024 * S],
    [0.042 * S, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(16, 10)));
  const runnerHub = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matMetal));
  runnerHub.position.set(0, L.runnerLocalY, 0);
  canopyOffset.add(runnerHub);
  runnerGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 10, lodSeg(20, 12));
  const ledRing = markNamedPart(makeMesh('runner_solar_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.runnerLocalY - 0.032 * S, 0);
  canopyOffset.add(ledRing);
  ledRingGeo.dispose();

  const crownHubGeo = makeLatheProfile([
    [0, -0.035 * S], [0.068 * S, -0.035 * S], [0.072 * S, 0.010 * S], [0.052 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(16, 10));
  const crownHub = makeMesh('canopy_crown_hub', crownHubGeo, matMetal);
  crownHub.position.set(0, L.crownLocalY - 0.022 * S, 0);
  canopyOffset.add(crownHub);
  crownHubGeo.dispose();

  // 6. Sculpted 8-Gore Alternating-Stripe Domed Canopy, Ribs & Scalloped Valances
  const goreThick = 0.016 * S;
  const goreProfile = [
    [-goreThick * 0.5, -1.0],
    [-goreThick * 0.2, -0.5],
    [goreThick * 0.15, 0.0],
    [-goreThick * 0.2, 0.5],
    [-goreThick * 0.5, 1.0],
    [goreThick * 0.45, 0.96],
    [goreThick * 0.85, 0.45],
    [goreThick * 1.0, 0.0],
    [goreThick * 0.85, -0.45],
    [goreThick * 0.45, -0.96]
  ];
  const gorePath = [];
  const goreStations = [];
  const pathSteps = 6;
  const rInner = 0.042 * S;
  const tanHalf = Math.tan(L.halfSector);
  for (let s = 0; s <= pathSteps; s++) {
    const t = s / pathSteps;
    const zPos = rInner + (L.apothemR - rInner) * t;
    const archDrop = (L.crownLocalY - L.rimLocalY) * Math.pow(t, 1.48);
    const yPos = L.crownLocalY - archDrop;
    gorePath.push([0, yPos, zPos]);
    goreStations.push({
      t,
      profile: goreProfile,
      scaleX: 1.0,
      scaleY: Math.max(0.015 * S, zPos * tanHalf * 0.985)
    });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: lodSeg(8, 5),
    radialSeg: 10,
    normalHint: [0, 1, 0],
    smoothCapNormals: true
  });

  const valHalfW = L.apothemR * tanHalf * 0.985;
  const valancePts = [
    [-valHalfW, 0],
    [valHalfW, 0],
    [valHalfW, -L.valanceH * 0.52],
    [valHalfW * 0.62, -L.valanceH * 0.88],
    [0, -L.valanceH],
    [-valHalfW * 0.62, -L.valanceH * 0.88],
    [-valHalfW, -L.valanceH * 0.52]
  ];
  const valanceGeo = makeBeveledExtrude(valancePts, 0.014 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1
  });
  const tipFinialGeo = makeLatheProfile([
    [0, -0.016 * S], [0.014 * S, -0.010 * S], [0.016 * S, 0.008 * S], [0.008 * S, 0.022 * S], [0, 0.024 * S]
  ], lodSeg(10, 8));
  const ribLedGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < L.goreCount; i++) {
    const goreAng = i * (Math.PI * 2 / L.goreCount);
    const matPanel = (i % 2 === 0) ? matCanopyMain : matCanopyStripe;

    const goreMesh = makeMesh(`canopy_gore_${i + 1}`, goreGeo, matPanel);
    goreMesh.rotation.y = goreAng;
    canopyOffset.add(goreMesh);

    const valMesh = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, matPanel);
    valMesh.rotation.y = goreAng;
    valMesh.position.set(
      Math.sin(goreAng) * (L.apothemR - 0.004 * S),
      L.rimLocalY + 0.006 * S,
      Math.cos(goreAng) * (L.apothemR - 0.004 * S)
    );
    canopyOffset.add(valMesh);

    const ribAng = goreAng + L.halfSector;
    const sinR = Math.sin(ribAng);
    const cosR = Math.cos(ribAng);
    const tipX = sinR * L.rCanopy;
    const tipZ = cosR * L.rCanopy;
    const midR = L.rCanopy * 0.54;
    const midY = L.crownLocalY - (L.crownLocalY - L.rimLocalY) * Math.pow(0.54, 1.48) - 0.018 * S;

    makeStrutBetween(`canopy_rib_${i + 1}`,
      [sinR * 0.045 * S, L.crownLocalY - 0.024 * S, cosR * 0.045 * S],
      [tipX, L.rimLocalY - 0.012 * S, tipZ],
      0.008 * S, matPole, { embed: 0.012 * S, radialSeg: 6, parent: canopyOffset }
    );
    makeStrutBetween(`canopy_spreader_${i + 1}`,
      [sinR * 0.042 * S, L.runnerLocalY + 0.006 * S, cosR * 0.042 * S],
      [sinR * midR, midY, cosR * midR],
      0.007 * S, matMetal, { embed: 0.010 * S, radialSeg: 6, parent: canopyOffset }
    );

    const tipFinial = makeMesh(`rib_tip_finial_${i + 1}`, tipFinialGeo, matMetal);
    tipFinial.position.set(tipX * 1.01, L.rimLocalY - 0.014 * S, tipZ * 1.01);
    canopyOffset.add(tipFinial);

    if (i % 2 === 0) {
      const ribLed = makeMesh(`rib_led_pod_${i / 2 + 1}`, ribLedGeo, matLed, false);
      ribLed.position.set(sinR * midR * 0.92, midY - 0.012 * S, cosR * midR * 0.92);
      canopyOffset.add(ribLed);
    }
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  tipFinialGeo.dispose();
  ribLedGeo.dispose();

  // 7. Vented Wind Cap, Solar Disc & Crown Finial
  const ventBaseY = L.crownLocalY + 0.036 * S;
  const ventPeakY = ventBaseY + 0.088 * S;
  const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, ventPeakY - 0.016 * S],
    [L.rVent * 0.94, ventBaseY - 0.006 * S],
    [L.rVent, ventBaseY],
    [L.rVent * 0.96, ventBaseY + 0.014 * S],
    [L.rVent * 0.52, ventPeakY - 0.022 * S],
    [0.068 * S, ventPeakY],
    [0, ventPeakY]
  ], lodSeg(16, 12)));
  const ventCap = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matCanopyMain));
  canopyOffset.add(ventCap);
  ventCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    makeStrutBetween(`vent_spacer_${i + 1}`,
      [Math.sin(ang) * L.rVent * 0.62, L.crownLocalY - 0.012 * S, Math.cos(ang) * L.rVent * 0.62],
      [Math.sin(ang) * L.rVent * 0.62, ventBaseY + 0.016 * S, Math.cos(ang) * L.rVent * 0.62],
      0.006 * S, matMetal, { embed: 0.010 * S, radialSeg: 6, parent: canopyOffset }
    );
  }

  const solarBezelGeo = makeLatheProfile([
    [0, ventPeakY - 0.006 * S],
    [0.072 * S, ventPeakY - 0.006 * S],
    [0.070 * S, ventPeakY + 0.016 * S],
    [0, ventPeakY + 0.016 * S]
  ], lodSeg(16, 10));
  const solarBezel = markNamedPart(makeMesh('crown_solar_bezel', solarBezelGeo, matMetal));
  canopyOffset.add(solarBezel);
  solarBezelGeo.dispose();

  mountSurfaceDecal('crown_solar_panel', solarBezel, matSolarDecal, [0.124 * S, 0.124 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: canopyOffset
  });

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.016 * S, 0.022 * S], [0.032 * S, 0.052 * S], [0.024 * S, 0.082 * S], [0, 0.095 * S]
  ], lodSeg(12, 8)));
  const crownFinial = markNamedPart(makeMesh('crown_finial_knob', finialGeo, matMetal));
  crownFinial.position.set(0, ventPeakY + 0.010 * S, 0);
  canopyOffset.add(crownFinial);
  finialGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.15 * S, L.footH + L.baseH + 0.004 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', canopyOffset, [0, ventPeakY + 0.105 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, collarMesh], {
    name: 'col_umbrella_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerPole, crankBox], {
    name: 'col_umbrella_mast',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([ventCap, canopyOffset], {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyOffset,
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