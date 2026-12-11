// Asset: gas_stove_burner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Portable cassette gas stove burner with cast-iron trivet, brass flame crown, rotary knob, and hinged butane bay.
// Supports wind-shield toggle, colorway/emissive flame hot-reload, and articulated lid/knob hardware interfaces.

export const meta = {
  id: 'gas_stove_burner',
  name: 'Portable Gas Stove Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'cooking_station', 'openable_compartment', 'rotary_control', 'customizable_colorway'],
  sceneTags: ['camping', 'stove', 'burner', 'gas', 'kitchen', 'cooking', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of cast-iron pot grate for kettles, skillets, pots, or woks',
    interior_socket: 'Inside right-side fuel compartment for butane gas canisters',
    slot_1: 'Burner crown center for active flame or heat shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_cream',
      options: ['enamel_cream', 'campfire_red', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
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
      label: 'Enamel Cream Camp Stove',
      values: { colorway: 'enamel_cream', accentColor: '', stoveWidth: 0.44, hasWindShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olive Trail Burner',
      values: { colorway: 'tactical_olive', accentColor: '', stoveWidth: 0.36, hasWindShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Red Expedition Stove',
      values: { colorway: 'campfire_red', accentColor: '', stoveWidth: 0.56, hasWindShield: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Simmer Blue Flame',
      values: { colorway: 'campfire_red', accentColor: '#00E5FF', stoveWidth: 0.46, hasWindShield: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bay Table Burner',
      values: { colorway: 'enamel_cream', accentColor: '#FF9E2C', stoveWidth: 0.50, hasWindShield: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_cast_iron_skillet',
    'camp_coffee_kettle',
    'butane_fuel_canister',
    'folding_camp_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_cream', 'campfire_red', 'tactical_olive'], 'enamel_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.36, 0.56, 0.44);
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
    enamel_cream:   { body: '#EFE6D5', trim: '#2E343D', steel: '#B8C4D0', iron: '#353B43', brass: '#D4A24C', canister: '#E07A2F', flame: '#00D8FF' },
    campfire_red:   { body: '#C93B4B', trim: '#272C34', steel: '#C2CCD6', iron: '#323840', brass: '#DDA84F', canister: '#F0B429', flame: '#00E5FF' },
    tactical_olive: { body: '#4E5F47', trim: '#25292E', steel: '#A8B3BE', iron: '#2F353C', brass: '#C99846', canister: '#D95338', flame: '#38D9FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_cream;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const bodyW = stoveWidth * S;
  const bodyD = 0.34 * S;
  const bodyH = 0.094 * S;
  const footH = 0.022 * S;
  const seamGap = 0.004 * S;
  const bayW = Math.max(0.115 * S, bodyW * 0.28);
  const burnerZoneW = bodyW - bayW - seamGap;
  const bayCenterX = -bodyW * 0.5 + bayW * 0.5;
  const burnerCenterX = bodyW * 0.5 - burnerZoneW * 0.5;
  const burnerCenterZ = -0.006 * S;
  const deckY = footH + bodyH;
  const rDripWell = Math.min(burnerZoneW * 0.42, bodyD * 0.39);
  const rBurnerHead = rDripWell * 0.46;
  const rGrateOuter = rDripWell * 0.96;
  const grateTopY = deckY + 0.048 * S;
  const lidThick = 0.012 * S;
  const lidHingeY = deckY + lidThick * 0.5 + 0.002 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.014 * S;
  const rCanister = Math.min(bayW * 0.30, 0.034 * S);
  const rKnob = 0.024 * S;
  const rFoot = 0.022 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, seamGap, bayW, burnerZoneW,
    bayCenterX, burnerCenterX, burnerCenterZ, deckY,
    rDripWell, rBurnerHead, rGrateOuter, grateTopY,
    lidThick, lidHingeY, lidHingeZ, rCanister, rKnob, rFoot
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_stove_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, clearcoat: 0.25, clearcoatRoughness: 0.28,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_stove_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stove_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.78, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stove_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCanister = makeMat('mat_stove_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.42, metalness: 0.18
  });
  const matFlame = makeMat('mat_stove_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_cream;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_body) matByName.mat_stove_body.color.set(p.body);
    if (matByName.mat_stove_rubber) matByName.mat_stove_rubber.color.set(p.trim);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_canister) matByName.mat_stove_canister.color.set(p.canister);
    if (matByName.mat_stove_flame) {
      matByName.mat_stove_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stove_flame, fHex, 0.42);
      setNightEmissive(matByName.mat_stove_flame, fHex, 1.65);
    }
  });

  // 1. Primary Stove Chassis (Left Burner Housing + Right Hollow Fuel Bay)
  const mainBodyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.burnerZoneW, L.bodyH, L.bodyD, 0.015 * S, 2, smoothVal, 0.96)
  );
  const mainBodyMesh = markNamedPart(makeMesh('stove_burner_chassis', mainBodyGeo, matBody));
  mainBodyMesh.position.set(L.burnerCenterX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(mainBodyMesh);
  mainBodyGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.bodyH, L.bodyD - 0.008 * S, 0.014 * S, L.bodyH * 0.72, 0.008 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('stove_fuel_bay', bayGeo, matBody));
  bayMesh.position.set(L.bayCenterX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH - 0.010 * S, L.bodyD - 0.016 * S, 0.004 * S, 1, 2.8));
  const dividerMesh = makeMesh('stove_bay_divider', dividerGeo, matIron);
  dividerMesh.position.set(L.bayCenterX + L.bayW * 0.5 + L.seamGap * 0.5, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // 2. Four Anti-Slip Rubber Feet (watertight lathe pads)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.82, 0],
    [L.rFoot, 0.006 * S],
    [L.rFoot * 0.94, L.footH],
    [L.rFoot * 0.78, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14);
  for (const [fx, fTagX] of [[-L.bodyW * 0.5 + 0.042 * S, 'r'], [L.bodyW * 0.5 - 0.042 * S, 'l']]) {
    for (const [fz, fTagZ] of [[-L.bodyD * 0.5 + 0.042 * S, 'b'], [L.bodyD * 0.5 - 0.042 * S, 'f']]) {
      const foot = makeMesh(`stove_foot_${fTagX}_${fTagZ}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Recessed Stainless Steel Drip Pan
  const dripGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rBurnerHead * 0.65, 0.004 * S],
    [L.rDripWell * 0.80, 0.007 * S],
    [L.rDripWell * 0.95, 0.018 * S],
    [L.rDripWell * 1.05, 0.019 * S],
    [L.rDripWell * 1.07, 0.011 * S],
    [L.rDripWell * 1.02, -0.008 * S],
    [0, -0.008 * S]
  ], 24);
  const dripPan = markNamedPart(makeMesh('stove_drip_pan', dripGeo, matSteel));
  dripPan.position.set(L.burnerCenterX, L.deckY, L.burnerCenterZ);
  animGroup.add(dripPan);
  dripGeo.dispose();

  // 4. Cast-Iron Burner Mixing Cup, Brass Flame Crown & Top Cap
  const burnerBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBurnerHead * 0.76, 0],
    [L.rBurnerHead * 0.68, 0.014 * S],
    [L.rBurnerHead * 0.92, 0.022 * S],
    [L.rBurnerHead * 0.88, 0.026 * S],
    [0, 0.026 * S]
  ], 20);
  const burnerBase = markNamedPart(makeMesh('stove_burner_cup', burnerBaseGeo, matIron));
  burnerBase.position.set(L.burnerCenterX, L.deckY + 0.002 * S, L.burnerCenterZ);
  animGroup.add(burnerBase);
  burnerBaseGeo.dispose();

  const crownPts = makeCogPoints(18, L.rBurnerHead * 1.02, L.rBurnerHead * 0.84, 0.46);
  const crownGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(crownPts, 0.013 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 })
  );
  const burnerCrown = markNamedPart(makeMesh('stove_brass_crown', crownGeo, matBrass));
  burnerCrown.position.set(L.burnerCenterX, L.deckY + 0.031 * S, L.burnerCenterZ);
  animGroup.add(burnerCrown);
  crownGeo.dispose();

  const burnerCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBurnerHead * 1.06, 0],
    [L.rBurnerHead * 1.08, 0.004 * S],
    [L.rBurnerHead * 0.94, 0.010 * S],
    [L.rBurnerHead * 0.45, 0.012 * S],
    [0, 0.013 * S]
  ], 22);
  const burnerCap = markNamedPart(makeMesh('stove_burner_cap', burnerCapGeo, matIron));
  burnerCap.position.set(L.burnerCenterX, L.deckY + 0.037 * S, L.burnerCenterZ);
  animGroup.add(burnerCap);
  burnerCapGeo.dispose();

  // Piezo Igniter Ceramic Pin next to burner crown
  const igniterGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.005 * S, 0.026 * S], [0.0025 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const igniterPin = makeMesh('stove_piezo_igniter', igniterGeo, matSteel);
  igniterPin.position.set(L.burnerCenterX - L.rBurnerHead * 1.22, L.deckY + 0.005 * S, L.burnerCenterZ + L.rBurnerHead * 0.35);
  animGroup.add(igniterPin);
  igniterGeo.dispose();

  // 5. Sculpted Emissive Gas Flame Ring (12 radially angled jets)
  const flameJetGeo = makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0.004 * S],
    [0.0052 * S, 0.010 * S],
    [0.0028 * S, 0.018 * S],
    [0, 0.024 * S]
  ], 8);
  const flameCount = 12;
  for (let i = 0; i < flameCount; i++) {
    const ang = (i / flameCount) * Math.PI * 2;
    const fx = L.burnerCenterX + Math.cos(ang) * (L.rBurnerHead * 1.03);
    const fz = L.burnerCenterZ + Math.sin(ang) * (L.rBurnerHead * 1.03);
    const jet = makeMesh(`stove_flame_jet_${i + 1}`, flameJetGeo, matFlame, false);
    jet.position.set(fx, L.deckY + 0.030 * S, fz);
    jet.rotation.set(Math.sin(ang) * 0.58, 0, -Math.cos(ang) * 0.58);
    animGroup.add(jet);
  }
  flameJetGeo.dispose();

  // 6. Cast-Iron Pot Support Grate (Outer Ring + 4 Serrated Prongs)
  const grateRingGeo = new THREE.TorusGeometry(L.rGrateOuter, 0.0085 * S, 8, 28);
  const grateRing = markNamedPart(makeMesh('stove_grate_ring', grateRingGeo, matIron));
  grateRing.rotation.x = Math.PI * 0.5;
  grateRing.position.set(L.burnerCenterX, L.deckY + 0.024 * S, L.burnerCenterZ);
  animGroup.add(grateRing);
  grateRingGeo.dispose();

  const prongLen = L.rGrateOuter - L.rBurnerHead * 0.85;
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.006 * S],
    [prongLen, -0.006 * S],
    [prongLen, 0.014 * S],
    [prongLen * 0.65, 0.026 * S],
    [prongLen * 0.35, 0.026 * S],
    [prongLen * 0.25, 0.021 * S],
    [prongLen * 0.08, 0.024 * S],
    [0, 0.014 * S]
  ], 0.011 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));

  for (let p = 0; p < 4; p++) {
    const pAng = (p * Math.PI * 0.5) + Math.PI * 0.25;
    const prong = makeMesh(`stove_grate_prong_${p + 1}`, prongGeo, matIron);
    const startR = L.rBurnerHead * 0.92;
    prong.position.set(
      L.burnerCenterX + Math.cos(pAng) * startR,
      L.deckY + 0.022 * S,
      L.burnerCenterZ + Math.sin(pAng) * startR
    );
    prong.rotation.y = -pAng;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 7. Interior Butane Fuel Canister & Brass Valve Manifold (inside hollow bay)
  const canLen = L.bodyD * 0.66;
  const canisterGeo = makeLatheProfile([
    [0, 0],
    [L.rCanister * 0.92, 0],
    [L.rCanister, 0.006 * S],
    [L.rCanister, canLen * 0.80],
    [L.rCanister * 0.72, canLen * 0.92],
    [L.rCanister * 0.38, canLen * 0.96],
    [L.rCanister * 0.36, canLen],
    [0, canLen]
  ], 16);
  const canisterMesh = markNamedPart(makeMesh('stove_butane_canister', canisterGeo, matCanister));
  canisterMesh.rotation.x = Math.PI * 0.5;
  canisterMesh.position.set(L.bayCenterX, L.footH + L.bodyH * 0.48, -canLen * 0.5 - 0.012 * S);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  const valveNozzleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.007 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const valveNozzle = makeMesh('stove_valve_nozzle', valveNozzleGeo, matBrass);
  valveNozzle.rotation.x = Math.PI * 0.5;
  valveNozzle.position.set(L.bayCenterX, L.footH + L.bodyH * 0.48, canLen * 0.5 - 0.016 * S);
  animGroup.add(valveNozzle);
  valveNozzleGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.68, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const manifoldBlock = makeMesh('stove_gas_manifold', manifoldGeo, matIron);
  manifoldBlock.position.set(L.bayCenterX, L.footH + L.bodyH * 0.48, L.bodyD * 0.5 - 0.036 * S);
  animGroup.add(manifoldBlock);
  manifoldGeo.dispose();

  // 8. Hinged Fuel Compartment Lid (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidLen = L.bodyD - 0.022 * S;
  const lidGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bayW - 0.006 * S, L.lidThick, lidLen, 0.005 * S, 1, 2.6)
  );
  const lidMesh = markNamedPart(makeMesh('stove_fuel_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidLen * 0.5 - 0.006 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.52, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5));
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`stove_lid_louver_${lv + 1}`, louverGeo, matIron);
    louver.position.set(0, L.lidThick * 0.5 + 0.001 * S, lidLen * 0.34 + lv * 0.028 * S);
    lidOffset.add(louver);
  }
  louverGeo.dispose();

  const fingerLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.36, 0.007 * S, 0.016 * S, 0.0025 * S, 1, 2.5));
  const fingerLip = makeMesh('stove_lid_handle', fingerLipGeo, matSteel);
  fingerLip.position.set(0, L.lidThick * 0.5 + 0.002 * S, lidLen - 0.016 * S);
  lidOffset.add(fingerLip);
  fingerLipGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (const [hTag, hx] of [['l', L.bayW * 0.28], ['r', -L.bayW * 0.28]]) {
    const knuckle = makeMesh(`stove_lid_hinge_${hTag}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(L.bayCenterX + hx, L.deckY + 0.002 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 9. Front Control Panel, Rotary Flame Knob (knob_pivot) & Lock Lever
  const bezelW = L.bayW + 0.018 * S;
  const bezelH = L.bodyH * 0.74;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.018 * S, 0.008 * S, 0.006 * S, 0.003 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('stove_control_bezel', bezelGeo, matIron));
  bezelMesh.position.set(L.bayCenterX, L.footH + L.bodyH * 0.50, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const knobPivot = markNamedPart(mountPivotAtLocal('knob_pivot', animGroup, [L.bayCenterX + bezelW * 0.16, L.footH + L.bodyH * 0.50, L.bodyD * 0.5 + 0.016 * S], {
    role: 'flame_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 0] }
  }));
  const knobOffset = makeOffsetGroup(knobPivot, 'knob_turn_offset', { rot: [0, 0, nightMode ? -1.45 : -0.35] });

  const knobFluteGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCogPoints(12, L.rKnob, L.rKnob * 0.88, 0.5), 0.022 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 })
  );
  const knobBody = markNamedPart(makeMesh('stove_control_knob', knobFluteGeo, matRubber));
  knobBody.position.set(0, 0, 0.010 * S);
  knobOffset.add(knobBody);
  knobFluteGeo.dispose();

  const knobBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rKnob * 1.75, 0.014 * S, 0.003 * S, 1, 2.5));
  const knobBar = makeMesh('stove_knob_pointer', knobBarGeo, matBrass);
  knobBar.position.set(0, 0, 0.022 * S);
  knobOffset.add(knobBar);
  knobBarGeo.dispose();

  const knobPipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4));
  const knobPip = makeMesh('stove_knob_indicator', knobPipGeo, matFlame, false);
  knobPip.position.set(0, L.rKnob * 0.62, 0.029 * S);
  knobOffset.add(knobPip);
  knobPipGeo.dispose();

  const leverSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, bezelH * 0.58, 0.010 * S, 0.003 * S, 1, 2.4));
  const leverSlot = makeMesh('stove_lock_slot', leverSlotGeo, matSteel);
  leverSlot.position.set(L.bayCenterX - bezelW * 0.28, L.footH + L.bodyH * 0.50, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  const leverTab = makeMesh('stove_lock_lever', leverTabGeo, matRubber);
  leverTab.position.set(L.bayCenterX - bezelW * 0.28, L.footH + L.bodyH * 0.40, L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(leverTab);
  leverTabGeo.dispose();

  // 10. Structural Knob: 3-Sided Foldable Stainless Wind Shield (clear of lid_pivot arc)
  if (hasWindShield) {
    const shieldH = 0.068 * S;
    const shieldT = 0.006 * S;
    const shieldW = L.burnerZoneW - 0.022 * S;
    const shieldD = L.bodyD - 0.040 * S;
    const shieldY = L.deckY + shieldH * 0.5 - 0.004 * S;

    const rearShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, shieldT, 0.0025 * S, 1, 2.6));
    const rearShield = markNamedPart(makeMesh('stove_windshield_rear', rearShieldGeo, matSteel));
    rearShield.position.set(L.burnerCenterX, shieldY, -shieldD * 0.5);
    animGroup.add(rearShield);
    rearShieldGeo.dispose();

    const sideShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldT, shieldH * 0.92, shieldD * 0.78, 0.0025 * S, 1, 2.6));
    for (const [sTag, sx] of [['l', L.burnerCenterX + shieldW * 0.5 - shieldT * 0.5], ['r', L.burnerCenterX - shieldW * 0.5 + shieldT * 0.5]]) {
      const sideShield = makeMesh(`stove_windshield_${sTag}`, sideShieldGeo, matSteel);
      sideShield.position.set(sx, shieldY - shieldH * 0.04, -shieldD * 0.11);
      animGroup.add(sideShield);
    }
    sideShieldGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    for (const [cIdx, cx] of [[1, L.burnerCenterX - shieldW * 0.32], [2, L.burnerCenterX + shieldW * 0.32]]) {
      const clip = makeMesh(`stove_windshield_clip_${cIdx}`, clipGeo, matBrass);
      clip.position.set(cx, L.deckY + 0.008 * S, -shieldD * 0.5 - 0.004 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 11. Back-3/4 & Side Polish (Vent Grilles, Side Handle, Brass Rivets & Crisp Decals)
  const rearVentGeo = makeRecessedPanel(L.burnerZoneW * 0.56, L.bodyH * 0.42, 0.012 * S, 0.008 * S, 0.006 * S, 0.003 * S, { face: '-z' });
  const rearVent = makeMesh('stove_rear_vent', rearVentGeo, matIron);
  rearVent.position.set(L.burnerCenterX, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const sideHandleGeo = makeRecessedPanel(0.012 * S, L.bodyH * 0.36, L.bodyD * 0.44, 0.007 * S, 0.006 * S, 0.003 * S, { face: '+x' });
  const sideHandle = makeMesh('stove_side_grip', sideHandleGeo, matIron);
  sideHandle.position.set(L.bodyW * 0.5 + 0.002 * S, L.footH + L.bodyH * 0.50, 0);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rx, rTag] of [[L.burnerCenterX - L.burnerZoneW * 0.42, 'r'], [L.burnerCenterX + L.burnerZoneW * 0.42, 'l']]) {
    for (const [rz, zTag] of [[-L.bodyD * 0.5 - 0.002 * S, 'b'], [L.bodyD * 0.5 + 0.002 * S, 'f']]) {
      const rv = makeMesh(`stove_rivet_${rTag}_${zTag}`, rivetGeo, matBrass);
      rv.position.set(rx, L.footH + L.bodyH * 0.80, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_stove_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP PRO 3500', w * 0.5, h * 0.40, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PIEZO IGNITION  •  HIGH OUTPUT', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('stove_front_badge', mainBodyMesh, matBrandDecal, [L.burnerZoneW * 0.58, L.bodyH * 0.52], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matCautionDecal = makeCanvasDecal('mat_stove_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BUTANE ONLY', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CAUTION: HOT SURFACE', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('stove_rear_caution', bayMesh, matCautionDecal, [L.bayW * 0.76, L.bodyH * 0.48], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [L.burnerCenterX, L.grateTopY, L.burnerCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.footH + L.bodyH * 0.48, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.burnerCenterX, L.deckY + 0.040 * S, L.burnerCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stove_body',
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