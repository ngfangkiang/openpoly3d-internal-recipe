// Asset: portable_gas_burner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Portable butane cassette gas burner with hinged fuel bay lid, rotary flame dial, cast-iron grate, and optional wind shield.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'portable_gas_burner',
  name: 'Portable Camping Gas Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'heat_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'gas', 'burner', 'stove', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of cast-iron pot support grate for kettles, skillets, or camp cookware',
    interior_socket: 'Inside recessed butane canister bay for spare gas cartridges',
    slot_1: 'Brass burner crown center for dynamic flame or heat VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'camp_olive',
      options: ['camp_olive', 'ember_red', 'titanium_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasWindShield: {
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
      label: 'Camp Olive Burner',
      values: { colorway: 'camp_olive', accentColor: '', stoveWidth: 0.56, hasWindShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Bare Stove',
      values: { colorway: 'titanium_sand', accentColor: '', stoveWidth: 0.46, hasWindShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Basecamp Wide Burner',
      values: { colorway: 'ember_red', accentColor: '', stoveWidth: 0.72, hasWindShield: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Simmer Blue Flame',
      values: { colorway: 'camp_olive', accentColor: '#00E5FF', stoveWidth: 0.58, hasWindShield: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bay Ember Refuel',
      values: { colorway: 'ember_red', accentColor: '#FF9E2C', stoveWidth: 0.64, hasWindShield: false, openAmount: 0.75, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_enamel_kettle',
    'butane_fuel_canister',
    'cast_iron_skillet',
    'folding_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['camp_olive', 'ember_red', 'titanium_sand'], 'camp_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.46, 0.72, 0.56);
  const hasWindShield = options.hasWindShield !== undefined ? Boolean(options.hasWindShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasWindShield, openAmount, nightMode, scale: scaleVal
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
    camp_olive:    { body: '#4E6B4A', canister: '#D4543B', trim: '#D4A24C', steel: '#B8C4D0', iron: '#363D47', rubber: '#262B31', flame: '#00E5FF' },
    ember_red:     { body: '#C43E38', canister: '#E69F2C', trim: '#D9A74C', steel: '#C2CDD8', iron: '#323842', rubber: '#242930', flame: '#00E5FF' },
    titanium_sand: { body: '#C6B497', canister: '#3B7A57', trim: '#C89642', steel: '#BCC8D4', iron: '#3A414A', rubber: '#2B3037', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.camp_olive;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const bodyW = stoveWidth * S;
  const bodyD = 0.39 * S;
  const bodyH = 0.118 * S;
  const footH = 0.024 * S;
  const mainW = bodyW * 0.67;
  const bayW = bodyW - mainW;
  const dividerX = -bodyW * 0.5 + mainW;
  const burnerX = -bodyW * 0.5 + mainW * 0.5;
  const bayX = dividerX + bayW * 0.5;
  const bayD = bodyD - 0.012 * S;
  const bayH = bodyH - 0.010 * S;
  const deckTopY = footH + bodyH;
  const bayTopY = footH + bayH;
  const lidThick = 0.016 * S;
  const lidHingeY = bayTopY + 0.002 * S;
  const lidHingeZ = -bayD * 0.5;
  const rPan = Math.min(mainW * 0.41, bodyD * 0.40);
  const rBurner = rPan * 0.38;
  const rGrate = rPan * 0.92;
  const burnerTopY = deckTopY + 0.044 * S;
  const grateTopY = deckTopY + 0.068 * S;
  const rCanister = Math.min(bayW * 0.34, bayH * 0.36);
  const canisterLen = bayD * 0.72;
  const rDial = 0.026 * S;
  const windH = 0.088 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, mainW, bayW, dividerX, burnerX, bayX,
    bayD, bayH, deckTopY, bayTopY, lidThick, lidHingeY, lidHingeZ,
    rPan, rBurner, rGrate, burnerTopY, grateTopY, rCanister, canisterLen, rDial, windH
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matBody = makeMat('mat_burner_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_burner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_burner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_burner_brass', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_burner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCanister = makeMat('mat_burner_canister', 'cloth_accent', {
    color: pal.canister, roughness: 0.38, metalness: 0.14
  });
  const matCeramic = makeMat('mat_burner_ceramic', 'stone_mineral', {
    color: '#F4EFE4', roughness: 0.42, metalness: 0.02
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.12,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.camp_olive;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_burner_body) matByName.mat_burner_body.color.set(p.body);
    if (matByName.mat_burner_canister) matByName.mat_burner_canister.color.set(p.canister);
    if (matByName.mat_burner_brass) matByName.mat_burner_brass.color.set(p.trim);
    if (matByName.mat_burner_steel) matByName.mat_burner_steel.color.set(p.steel);
    if (matByName.mat_burner_iron) matByName.mat_burner_iron.color.set(p.iron);
    if (matByName.mat_burner_rubber) matByName.mat_burner_rubber.color.set(p.rubber);
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(fHex);
      setDayEmissive(matByName.mat_burner_flame, fHex, 0.12);
      setNightEmissive(matByName.mat_burner_flame, fHex, 1.65);
    }
  });

  // 1. Primary Chassis: 4 Rubber Feet + Lower Plinth + Main Burner Deck + Recessed Fuel Bay
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.008 * S], [0.030 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const [fxIdx, fx] of [-L.bodyW * 0.5 + 0.056 * S, L.bodyW * 0.5 - 0.056 * S].entries()) {
    for (const [fzIdx, fz] of [-L.bodyD * 0.5 + 0.052 * S, L.bodyD * 0.5 - 0.052 * S].entries()) {
      const foot = makeMesh(`burner_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, 0.022 * S, L.bodyD - 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const plinthMesh = markNamedPart(makeMesh('burner_under_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const mainHousingGeo = makeRoundedBox(L.mainW, L.bodyH, L.bodyD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.965
  });
  const mainHousing = markNamedPart(makeMesh('burner_main_housing', mainHousingGeo, matBody));
  mainHousing.position.set(L.burnerX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(mainHousing);
  mainHousingGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.020 * S, L.bayH * 0.72, 0.011 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('fuel_bay_housing', bayGeo, matBody));
  bayMesh.position.set(L.bayX, L.footH + L.bayH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const seamTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH + 0.006 * S, L.bodyD + 0.008 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const seamTrim = makeMesh('chassis_seam_trim', seamTrimGeo, matIron);
  seamTrim.position.set(L.dividerX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(seamTrim);
  seamTrimGeo.dispose();

  // 2. Recessed Butane Gas Canister inside Fuel Bay
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanister * 1.45, 0.018 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
  for (const [cIdx, cz] of [-L.canisterLen * 0.28, L.canisterLen * 0.28].entries()) {
    const cradle = makeMesh(`canister_cradle_${cIdx}`, cradleGeo, matIron);
    cradle.position.set(L.bayX, L.footH + L.bayH * 0.30, cz);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const canGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.92, 0], [L.rCanister, 0.008 * S],
    [L.rCanister, L.canisterLen * 0.78], [L.rCanister * 0.62, L.canisterLen * 0.92],
    [L.rCanister * 0.36, L.canisterLen * 0.95], [L.rCanister * 0.36, L.canisterLen], [0, L.canisterLen]
  ], lodSeg(16, 12));
  const canisterMesh = markNamedPart(makeMesh('butane_gas_canister', canGeo, matCanister));
  canisterMesh.rotation.x = Math.PI / 2;
  canisterMesh.position.set(L.bayX, L.footH + L.bayH * 0.32 + L.rCanister, -L.canisterLen * 0.5);
  animGroup.add(canisterMesh);
  canGeo.dispose();

  const valveNozzleGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.42, 0], [L.rCanister * 0.42, 0.012 * S],
    [L.rCanister * 0.16, 0.014 * S], [L.rCanister * 0.16, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8));
  const valveNozzle = makeMesh('canister_brass_valve', valveNozzleGeo, matBrass);
  valveNozzle.rotation.x = Math.PI / 2;
  valveNozzle.position.set(L.bayX, L.footH + L.bayH * 0.32 + L.rCanister, L.canisterLen * 0.5 - 0.004 * S);
  animGroup.add(valveNozzle);
  valveNozzleGeo.dispose();

  // 3. Drip Pan, Brass Burner Crown, Spark Electrode & Flame Ring
  const panGeo = makeLatheProfile([
    [0, 0], [L.rPan * 0.72, 0], [L.rPan * 0.94, 0.014 * S],
    [L.rPan, 0.020 * S], [L.rPan * 0.96, 0.024 * S],
    [L.rPan * 0.70, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(24, 16));
  const panMesh = markNamedPart(makeMesh('burner_drip_pan', panGeo, matSteel));
  panMesh.position.set(L.burnerX, L.deckTopY - 0.006 * S, 0);
  animGroup.add(panMesh);
  panGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0], [L.rBurner * 0.62, 0], [L.rBurner * 0.56, 0.014 * S],
    [L.rBurner * 0.96, 0.024 * S], [L.rBurner, 0.036 * S],
    [L.rBurner * 0.92, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(20, 14));
  const crownMesh = markNamedPart(makeMesh('brass_burner_crown', crownGeo, matBrass));
  crownMesh.position.set(L.burnerX, L.deckTopY + 0.002 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBurner * 1.06, 0], [L.rBurner * 1.02, 0.009 * S],
    [L.rBurner * 0.72, 0.014 * S], [0, 0.015 * S]
  ], lodSeg(20, 14)));
  const capMesh = makeMesh('burner_flame_cap', capGeo, matIron);
  capMesh.position.set(L.burnerX, L.deckTopY + 0.042 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const igniterPost = makeMesh('piezo_ceramic_post', new THREE.CylinderGeometry(0.006 * S, 0.008 * S, 0.034 * S, 8), matCeramic);
  igniterPost.position.set(L.burnerX + L.rBurner * 1.32, L.deckTopY + 0.018 * S, 0.026 * S);
  igniterPost.rotation.z = 0.24;
  animGroup.add(igniterPost);

  const flameCount = 12;
  const flamePetalGeo = makeFaceted(makeLatheProfile([
    [0, 0], [0.006 * S, 0.005 * S], [0.005 * S, 0.015 * S], [0, 0.024 * S]
  ], 6));
  for (let i = 0; i < flameCount; i++) {
    const ang = (i / flameCount) * Math.PI * 2;
    const petal = makeMesh(`burner_flame_jet_${i}`, flamePetalGeo, matFlame, false);
    const fx = L.burnerX + Math.cos(ang) * (L.rBurner * 1.03);
    const fz = Math.sin(ang) * (L.rBurner * 1.03);
    petal.position.set(fx, L.deckTopY + 0.034 * S, fz);
    petal.rotation.y = -ang;
    petal.rotation.z = -0.62;
    animGroup.add(petal);
  }
  flamePetalGeo.dispose();

  // 4. Cast-Iron Pot Support Grate (Outer Ring + 4 Serrated Fingers)
  const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.009 * S, 8, lodSeg(24, 16));
  const grateRing = markNamedPart(makeMesh('grate_outer_ring', grateRingGeo, matIron));
  grateRing.rotation.x = Math.PI / 2;
  grateRing.position.set(L.burnerX, L.deckTopY + 0.022 * S, 0);
  animGroup.add(grateRing);
  grateRingGeo.dispose();

  const fingerSpan = L.rGrate - L.rBurner * 1.15;
  const fingerPts = [
    [0, 0],
    [fingerSpan + 0.012 * S, 0],
    [fingerSpan + 0.012 * S, 0.052 * S],
    [fingerSpan * 0.72, 0.052 * S],
    [fingerSpan * 0.56, 0.044 * S],
    [fingerSpan * 0.22, 0.044 * S],
    [0, 0.036 * S]
  ];
  const fingerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fingerPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const armHolder = new THREE.Group();
    armHolder.name = `grate_arm_holder_${i}`;
    armHolder.position.set(L.burnerX, L.deckTopY + 0.016 * S, 0);
    armHolder.rotation.y = ang;
    const finger = makeMesh(`grate_support_arm_${i}`, fingerGeo, matIron);
    finger.position.set(L.rBurner * 1.08, 0, 0);
    armHolder.add(finger);
    animGroup.add(armHolder);
  }
  fingerGeo.dispose();

  // 5. Optional 3-Sided Wind Shield (Structure Knob)
  if (hasWindShield) {
    const shieldThick = 0.011 * S;
    const shieldY = L.deckTopY + L.windH * 0.5 - 0.008 * S;
    const backShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW - 0.026 * S, L.windH, shieldThick, 0.004 * S, { segments: 1, smoothness: 2.6 }));
    const backShield = markNamedPart(makeMesh('wind_shield_rear', backShieldGeo, matSteel));
    backShield.position.set(L.burnerX, shieldY, -L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(backShield);
    backShieldGeo.dispose();

    const sideShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldThick, L.windH, L.bodyD - 0.068 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
    const leftShield = markNamedPart(makeMesh('wind_shield_left', sideShieldGeo, matSteel));
    leftShield.position.set(-L.bodyW * 0.5 + 0.022 * S, shieldY, -0.010 * S);
    animGroup.add(leftShield);

    const rightShield = markNamedPart(makeMesh('wind_shield_right', sideShieldGeo, matSteel));
    rightShield.position.set(L.dividerX - 0.018 * S, shieldY, -0.010 * S);
    animGroup.add(rightShield);
    sideShieldGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.020 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
    for (const [clIdx, cx] of [-L.bodyW * 0.5 + 0.024 * S, L.dividerX - 0.020 * S].entries()) {
      const clip = makeMesh(`wind_shield_clip_${clIdx}`, clipGeo, matBrass);
      clip.position.set(cx, L.deckTopY + L.windH * 0.72, -L.bodyD * 0.5 + 0.024 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 6. Hinged Fuel Bay Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.008 * S, L.lidThick, L.bayD + 0.004 * S, 0.006 * S, { segments: 2, smoothness: smoothVal }));
  const lidMesh = markNamedPart(makeMesh('fuel_bay_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.58, 0.006 * S, 0.018 * S, 0.002 * S, { segments: 1, smoothness: 2.5 }));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`lid_vent_rib_${i}`, louverGeo, matIron);
    louver.position.set(0, L.lidThick + 0.002 * S, L.bayD * (0.28 + i * 0.22));
    lidOffset.add(louver);
  }
  louverGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.009 * S, 0.018 * S, 0.003 * S, { segments: 1, smoothness: 2.4 }));
  const pullTab = makeMesh('lid_pull_tab', pullTabGeo, matBrass);
  pullTab.position.set(0, L.lidThick * 0.55, L.bayD + 0.009 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.026 * S, 8);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, hx] of [-L.bayW * 0.28, L.bayW * 0.28].entries()) {
    const barrel = makeMesh(`lid_hinge_knuckle_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.position.set(L.bayX + hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // 7. Front Control Panel: Recessed Bezel, Rotary Dial Pivot, Lock Lever Pivot & Decals
  const ctrlBezelGeo = makeRecessedPanel(L.bayW * 0.84, L.bayH * 0.72, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '+z' });
  const ctrlBezel = markNamedPart(makeMesh('control_panel_bezel', ctrlBezelGeo, matIron));
  ctrlBezel.position.set(L.bayX, L.footH + L.bayH * 0.50, L.bayD * 0.5 + 0.005 * S);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.bayX - L.bayW * 0.16, L.footH + L.bayH * 0.52, L.bayD * 0.5 + 0.012 * S], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 0] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [0, 0, nightMode ? -1.55 : 0] });

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial, 0.008 * S],
    [L.rDial * 0.92, 0.024 * S], [L.rDial * 0.76, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(16, 12));
  const dialMesh = markNamedPart(makeMesh('flame_control_dial', dialGeo, matRubber));
  dialMesh.rotation.x = Math.PI / 2;
  dialOffset.add(dialMesh);
  dialGeo.dispose();

  const dialPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rDial * 1.45, 0.010 * S, 0.002 * S, { segments: 1, smoothness: 2.5 }));
  const dialPointer = makeMesh('dial_pointer_bar', dialPointerGeo, matBrass);
  dialPointer.position.set(0, L.rDial * 0.18, 0.028 * S);
  dialOffset.add(dialPointer);
  dialPointerGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bayX + L.bayW * 0.24, L.footH + L.bayH * 0.58, L.bayD * 0.5 + 0.010 * S], {
    role: 'canister_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 42] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [openAmount > 0.2 ? 0.55 : 0, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
  const leverArm = makeMesh('canister_lock_lever', leverArmGeo, matCanister);
  leverArm.position.set(0, -0.014 * S, 0.010 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const ledMesh = makeMesh('ignition_status_led', ledGeo, matFlame, false);
  ledMesh.position.set(L.bayX + L.bayW * 0.24, L.footH + L.bayH * 0.74, L.bayD * 0.5 + 0.013 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 8. Rear Bumper, Side Handle & Front Brand Decal (4-View Polish)
  const rearBar = makeStrutBetween(
    'rear_bumper_bar',
    [-L.bodyW * 0.36, L.footH + L.bodyH * 0.42, -L.bodyD * 0.5 - 0.016 * S],
    [L.dividerX - 0.03 * S, L.footH + L.bodyH * 0.42, -L.bodyD * 0.5 - 0.016 * S],
    0.008 * S, matIron, { parent: animGroup }
  );
  const rearMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  for (const [rIdx, rx] of [-L.bodyW * 0.36, L.dividerX - 0.03 * S].entries()) {
    const mount = makeMesh(`rear_bumper_mount_${rIdx}`, rearMountGeo, matBrass);
    mount.position.set(rx, L.footH + L.bodyH * 0.42, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(mount);
  }
  rearMountGeo.dispose();
  if (rearBar) rearBar.castShadow = true;

  const sideHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.12 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const sideHandle = makeMesh('side_carry_handle', sideHandleGeo, matRubber);
  sideHandle.position.set(-L.bodyW * 0.5 - 0.006 * S, L.footH + L.bodyH * 0.54, 0);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_burner_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(36, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP PRO', 64, h * 0.38, w - 78);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('HI  •  MED  •  SIMMER', 64, h * 0.72, w - 78);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('burner_front_plate', mainHousing, matBrandDecal, [L.mainW * 0.52, L.bodyH * 0.54], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [L.burnerX, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bayX, L.footH + L.bayH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.burnerX, L.burnerTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
  });
  addAutoCollider(animGroup, {
    name: 'col_gas_burner_body',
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