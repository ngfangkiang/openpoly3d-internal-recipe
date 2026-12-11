// Asset: camp_burner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'camp_burner',
  name: 'Portable Camp Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'burner', 'stove', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cast-iron grate for placing a camp kettle, pot, skillet, or cooking steam VFX',
    top_stack: 'Outer top surface of the folding lid for stacking gear when packed closed',
    slot_1: 'Right-side brass gas inlet port for fuel line or canister coupling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_enamel',
      options: ['forest_enamel', 'ember_red', 'expedition_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    burnerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    hasFuelCanister: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Enamel Camp Burner',
      values: { colorway: 'forest_enamel', accentColor: '', burnerWidth: 0.48, hasFuelCanister: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Packed Trail Stove',
      values: { colorway: 'expedition_sand', accentColor: '', burnerWidth: 0.38, hasFuelCanister: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Wide Burner',
      values: { colorway: 'ember_red', accentColor: '', burnerWidth: 0.64, hasFuelCanister: true, openAmount: 0.95, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Campfire Simmer',
      values: { colorway: 'forest_enamel', accentColor: '#FF9E2C', burnerWidth: 0.50, hasFuelCanister: true, openAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Internal-Feed Wide Burner',
      values: { colorway: 'ember_red', accentColor: '#00E5FF', burnerWidth: 0.58, hasFuelCanister: false, openAmount: 0.65, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'enamel_camp_kettle',
    'camping_gas_lantern',
    'folding_camp_chair',
    'insulated_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_enamel', 'ember_red', 'expedition_sand'], 'forest_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const burnerWidth = clamp(options.burnerWidth, 0.38, 0.64, 0.48);
  const hasFuelCanister = options.hasFuelCanister !== undefined ? Boolean(options.hasFuelCanister) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, burnerWidth, hasFuelCanister, openAmount, nightMode, scale: scaleVal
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
    forest_enamel:   { enamel: '#2E6F40', canister: '#D97B29', brass: '#D4A24C', iron: '#3A414A', steel: '#B8C4D0', leather: '#6E4726', flame: '#38B6FF' },
    ember_red:       { enamel: '#C93B4B', canister: '#E2C285', brass: '#D4A24C', iron: '#343A42', steel: '#C2CDD8', leather: '#5A3A22', flame: '#FF9E2C' },
    expedition_sand: { enamel: '#C7A974', canister: '#3B6E52', brass: '#CFA04A', iron: '#3E434A', steel: '#B4BFC9', leather: '#6A4426', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_enamel;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const S = scaleVal;
  const baseW = burnerWidth * S;
  const baseD = 0.36 * S;
  const footH = 0.032 * S;
  const baseH = 0.135 * S;
  const deckY = footH + baseH;
  const recessDepth = 0.048 * S;
  const basinFloorY = deckY - recessDepth;
  const lidW = baseW - 0.008 * S;
  const lidD = baseD - 0.008 * S;
  const lidH = 0.068 * S;
  const lidWallThick = 0.014 * S;
  const lidHingeY = deckY + 0.006 * S;
  const lidHingeZ = -baseD * 0.5;
  const rDrip = Math.min(baseW * 0.28, 0.135 * S);
  const rBurner = rDrip * 0.44;
  const grateTopY = deckY + 0.024 * S;
  const rCanister = 0.056 * S;
  const canisterH = 0.185 * S;
  const canisterX = baseW * 0.5 + 0.036 * S + rCanister;
  const canisterZ = -0.015 * S;
  const rGauge = 0.022 * S;
  const rKnob = 0.026 * S;
  const L = strictLayout({
    S, baseW, baseD, footH, baseH, deckY, recessDepth, basinFloorY,
    lidW, lidD, lidH, lidWallThick, lidHingeY, lidHingeZ,
    rDrip, rBurner, grateTopY, rCanister, canisterH, canisterX, canisterZ,
    rGauge, rKnob
  });

  const matEnamel = makeMat('mat_burner_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.14, clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matCanister = makeMat('mat_burner_canister', 'primary_surface', {
    color: pal.canister, roughness: 0.42, metalness: 0.18, weathering: 'subtle'
  });
  const matIron = makeMat('mat_burner_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.80, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_burner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_burner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_burner_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_burner_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matIgniter = makeMat('mat_burner_igniter', 'cloth_accent', {
    color: '#D94336', roughness: 0.44, metalness: 0.06
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPilot = makeMat('mat_burner_pilot', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_enamel;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_burner_enamel) matByName.mat_burner_enamel.color.set(p.enamel);
    if (matByName.mat_burner_canister) matByName.mat_burner_canister.color.set(p.canister);
    if (matByName.mat_burner_brass) matByName.mat_burner_brass.color.set(p.brass);
    if (matByName.mat_burner_iron) matByName.mat_burner_iron.color.set(p.iron);
    if (matByName.mat_burner_steel) matByName.mat_burner_steel.color.set(p.steel);
    if (matByName.mat_burner_leather) matByName.mat_burner_leather.color.set(p.leather);
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(fHex);
      setDayEmissive(matByName.mat_burner_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_burner_flame, fHex, 1.55);
    }
    if (matByName.mat_burner_pilot) {
      matByName.mat_burner_pilot.color.set(fHex);
      setDayEmissive(matByName.mat_burner_pilot, fHex, 0.22);
      setNightEmissive(matByName.mat_burner_pilot, fHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.038 * S, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('burner_chassis', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.025 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.baseH * 0.72, 0.038 * S, 0.010 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`burner_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`burner_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.44, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const dripGeo = makeLatheProfile([
    [0, 0],
    [L.rDrip * 0.88, 0],
    [L.rDrip, 0.012 * S],
    [L.rDrip * 0.96, 0.016 * S],
    [L.rDrip * 0.80, 0.007 * S],
    [0, 0.007 * S]
  ], 24);
  const dripMesh = markNamedPart(makeMesh('burner_drip_pan', dripGeo, matSteel));
  dripMesh.position.set(0, L.basinFloorY - 0.002 * S, 0);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner * 0.58, 0],
    [L.rBurner * 0.52, 0.022 * S],
    [L.rBurner * 0.96, 0.028 * S],
    [L.rBurner, 0.036 * S],
    [L.rBurner * 0.86, 0.042 * S],
    [L.rBurner * 0.42, 0.044 * S],
    [0, 0.042 * S]
  ], 20);
  const headMesh = markNamedPart(makeMesh('burner_head', headGeo, matBrass));
  headMesh.position.set(0, L.basinFloorY + 0.004 * S, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const flameRingGeo = new THREE.TorusGeometry(L.rBurner * 0.88, 0.007 * S, 8, 20);
  const flameRing = markNamedPart(makeMesh('burner_flame_ring', flameRingGeo, matFlame, false));
  flameRing.rotation.x = Math.PI / 2;
  flameRing.position.set(0, L.basinFloorY + 0.046 * S, 0);
  animGroup.add(flameRing);
  flameRingGeo.dispose();

  const jetGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.004 * S],
    [0.009 * S, 0.012 * S],
    [0.004 * S, 0.022 * S],
    [0, 0.026 * S]
  ], 8);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const jet = makeMesh(`burner_flame_jet_${i + 1}`, jetGeo, matFlame, false);
    jet.position.set(Math.cos(ang) * L.rBurner * 0.84, L.basinFloorY + 0.042 * S, Math.sin(ang) * L.rBurner * 0.84);
    jet.rotation.z = -Math.cos(ang) * 0.18;
    jet.rotation.x = Math.sin(ang) * 0.18;
    animGroup.add(jet);
  }
  jetGeo.dispose();

  const grateRingGeo = new THREE.TorusGeometry(L.rDrip * 0.92, 0.009 * S, 8, 24);
  const grateRing = markNamedPart(makeMesh('burner_grate_ring', grateRingGeo, matIron));
  grateRing.rotation.x = Math.PI / 2;
  grateRing.position.set(0, L.deckY + 0.006 * S, 0);
  animGroup.add(grateRing);
  grateRingGeo.dispose();

  const armLen = L.rDrip * 0.68;
  const grateArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.014 * S],
    [armLen, -0.014 * S],
    [armLen, 0.012 * S],
    [armLen * 0.65, 0.018 * S],
    [armLen * 0.25, 0.014 * S],
    [0, 0.018 * S]
  ], 0.013 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const arm = makeMesh(`burner_grate_arm_${i + 1}`, grateArmGeo, matIron);
    arm.position.set(Math.cos(ang) * L.rBurner * 0.96, L.grateTopY - 0.014 * S, Math.sin(ang) * L.rBurner * 0.96);
    arm.rotation.y = -ang;
    animGroup.add(arm);
  }
  grateArmGeo.dispose();

  const bezelW = Math.min(L.baseW * 0.66, 0.34 * S);
  const bezelH = L.baseH * 0.56;
  const bezelD = 0.016 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, bezelD, 0.008 * S, 2, smooth));
  const bezelMesh = markNamedPart(makeMesh('burner_control_bezel', bezelGeo, matIron));
  bezelMesh.position.set(0, L.footH + L.baseH * 0.48, L.baseD * 0.5 + bezelD * 0.42);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_burner_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAILFIRE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOW  -  SIMMER  -  MAX', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('burner_front_badge', bezelMesh, matFrontBadge, [bezelW * 0.42, bezelH * 0.70], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [bezelW * 0.34, L.footH + L.baseH * 0.48, L.baseD * 0.5 + bezelD * 0.85], {
    role: 'control_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] },
    defaultOpenRatio: openAmount
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_turn_offset', { rot: [0, 0, -openAmount * 0.95] });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.65, 0],
    [L.rKnob * 0.68, 0.008 * S],
    [L.rKnob, 0.012 * S],
    [L.rKnob, 0.026 * S],
    [L.rKnob * 0.88, 0.030 * S],
    [0, 0.030 * S]
  ], 16);
  const knobMesh = markNamedPart(makeMesh('burner_valve_knob', knobGeo, matBrass));
  knobMesh.rotation.x = Math.PI / 2;
  valveOffset.add(knobMesh);
  knobGeo.dispose();

  const knobFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.rKnob * 1.45, 0.012 * S, 0.003 * S, 1, 2.8));
  const knobFin = makeMesh('burner_valve_fin', knobFinGeo, matIron);
  knobFin.position.set(0, 0.004 * S, 0.028 * S);
  valveOffset.add(knobFin);
  knobFinGeo.dispose();

  const igniterCollarGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const igniterCollar = makeMesh('burner_igniter_collar', igniterCollarGeo, matBrass);
  igniterCollar.rotation.x = Math.PI / 2;
  igniterCollar.position.set(-bezelW * 0.34, L.footH + L.baseH * 0.48, L.baseD * 0.5 + bezelD * 0.72);
  animGroup.add(igniterCollar);
  igniterCollarGeo.dispose();

  const igniterBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, smooth));
  const igniterBtn = markNamedPart(makeMesh('burner_igniter_button', igniterBtnGeo, matIgniter));
  igniterBtn.position.set(-bezelW * 0.34, L.footH + L.baseH * 0.48, L.baseD * 0.5 + bezelD * 1.25);
  animGroup.add(igniterBtn);
  igniterBtnGeo.dispose();

  const pilotGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
  const pilotLed = makeMesh('burner_pilot_led', pilotGeo, matPilot, false);
  pilotLed.position.set(-bezelW * 0.25, L.footH + L.baseH * 0.62, L.baseD * 0.5 + bezelD * 0.96);
  animGroup.add(pilotLed);
  pilotGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const latchCatch = makeMesh('burner_latch_catch', catchGeo, matBrass);
  latchCatch.position.set(0, L.deckY - 0.016 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(latchCatch);
  catchGeo.dispose();

  const rearVentW = L.baseW * 0.44;
  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearVentW, L.baseH * 0.46, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearVent = markNamedPart(makeMesh('burner_rear_vent', rearVentGeo, matIron));
  rearVent.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.005 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(rearVentW * 0.82, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`burner_rear_louver_${i + 1}`, louverGeo, matSteel);
    fin.position.set(0, L.footH + L.baseH * (0.34 + i * 0.12), -L.baseD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const hingeGeo = makeLatheProfile([
    [0, -0.026 * S], [0.012 * S, -0.026 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.30;
    const knuckle = makeMesh(`burner_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const handlePts = [
    [-L.baseW * 0.5 + 0.008 * S, L.footH + L.baseH * 0.50, -0.085 * S],
    [-L.baseW * 0.5 - 0.034 * S, L.footH + L.baseH * 0.50, -0.075 * S],
    [-L.baseW * 0.5 - 0.038 * S, L.footH + L.baseH * 0.50, 0],
    [-L.baseW * 0.5 - 0.034 * S, L.footH + L.baseH * 0.50, 0.075 * S],
    [-L.baseW * 0.5 + 0.008 * S, L.footH + L.baseH * 0.50, 0.085 * S]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.007 * S, 16, 10);
  const handleBar = markNamedPart(makeMesh('burner_carry_handle', handleBarGeo, matSteel));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.056 * S], [0.014 * S, -0.052 * S], [0.015 * S, 0], [0.014 * S, 0.052 * S], [0, 0.056 * S]
  ], 14);
  const handleGrip = makeMesh('burner_handle_wrap', gripGeo, matLeather);
  handleGrip.rotation.x = Math.PI / 2;
  handleGrip.position.set(-L.baseW * 0.5 - 0.038 * S, L.footH + L.baseH * 0.50, 0);
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const lug = makeMesh(`burner_handle_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
    lug.position.set(-L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.50, sz * 0.085 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.016 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const fuelPort = markNamedPart(makeMesh('burner_fuel_port', portGeo, matBrass));
  fuelPort.rotation.z = -Math.PI / 2;
  fuelPort.position.set(L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.50, L.canisterZ);
  animGroup.add(fuelPort);
  portGeo.dispose();

  if (hasFuelCanister) {
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.90, 0],
      [L.rCanister, 0.014 * S],
      [L.rCanister, L.canisterH * 0.78],
      [L.rCanister * 0.78, L.canisterH * 0.94],
      [L.rCanister * 0.36, L.canisterH],
      [0, L.canisterH]
    ], 22);
    const canMesh = markNamedPart(makeMesh('fuel_canister', canGeo, matCanister));
    canMesh.position.set(L.canisterX, 0, L.canisterZ);
    animGroup.add(canMesh);
    canGeo.dispose();

    const regGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.018 * S],
      [0.018 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 14);
    const regMesh = markNamedPart(makeMesh('fuel_regulator', regGeo, matBrass));
    regMesh.position.set(L.canisterX, L.canisterH - 0.006 * S, L.canisterZ);
    animGroup.add(regMesh);
    regGeo.dispose();

    const gaugeGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.016 * S], [L.rGauge * 0.86, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const gaugeMesh = makeMesh('fuel_pressure_gauge', gaugeGeo, matBrass);
    gaugeMesh.rotation.x = Math.PI / 2;
    gaugeMesh.position.set(L.canisterX, L.canisterH + 0.014 * S, L.canisterZ + 0.014 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_fuel_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.75);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.75, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1F2329';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 128, clipCircle: true, roughness: 0.20, metalness: 0.12 });
    mountSurfaceDecal('fuel_gauge_dial', gaugeMesh, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const hosePts = [
      [L.canisterX - 0.012 * S, L.canisterH + 0.016 * S, L.canisterZ],
      [L.canisterX - 0.044 * S, L.canisterH + 0.022 * S, L.canisterZ - 0.016 * S],
      [L.baseW * 0.5 + 0.036 * S, L.footH + L.baseH * 0.72, L.canisterZ - 0.010 * S],
      [L.baseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.50, L.canisterZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0085 * S, 18, 10);
    const hoseMesh = markNamedPart(makeMesh('fuel_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const matCanLabel = makeCanvasDecal('mat_canister_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#232830';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(0, 0, w, 14);
      ctx2d.fillRect(0, h - 14, w, 14);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ISO-GAS', w * 0.5, h * 0.5, w - 24);
    }, { width: 128, height: 96, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('fuel_canister_label', canMesh, matCanLabel, [0.068 * S, 0.052 * S], {
      face: '+z',
      offsetUV: [0, -0.005 * S],
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    makeStrutBetween(
      'fuel_cradle_brace',
      [L.baseW * 0.5 - 0.010 * S, L.footH + 0.022 * S, L.canisterZ],
      [L.canisterX - L.rCanister * 0.85, L.footH + 0.022 * S, L.canisterZ],
      0.008 * S,
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );

    addAutoCollider(canMesh, {
      name: 'col_fuel_canister',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.024 * S, L.lidH - L.lidWallThick, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('burner_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.72, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (let i = -1; i <= 1; i++) {
    const rib = makeMesh(`lid_top_rib_${i + 2}`, ribGeo, matEnamel);
    rib.position.set(0, L.lidH + 0.003 * S, L.lidD * 0.5 + i * 0.072 * S);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const reflectorGeo = makeRoundedBox(L.lidW * 0.80, 0.006 * S, L.lidD * 0.76, 0.002 * S, 1, 2.6);
  const reflectorMesh = markNamedPart(makeMesh('lid_heat_reflector', reflectorGeo, matSteel));
  reflectorMesh.position.set(0, L.lidH - L.lidWallThick - 0.004 * S, L.lidD * 0.5);
  lidOffset.add(reflectorMesh);
  reflectorGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const lidClasp = markNamedPart(makeMesh('lid_latch_clasp', claspGeo, matBrass));
  lidClasp.position.set(0, 0.014 * S, L.lidD + 0.006 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const matLidBadge = makeCanvasDecal('mat_lid_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUTDOOR STOVE', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OPEN LID BEFORE IGNITION', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('lid_top_badge', lidMesh, matLidBadge, [L.lidW * 0.44, 0.064 * S], {
    face: '+y',
    offsetUV: [0, -0.002 * S],
    surfaceOffset: 0.012 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.50, L.canisterZ], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_burner_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_burner_lid',
    type: 'box',
    parentNode: lidOffset,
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