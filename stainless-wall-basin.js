// Asset: stainless_wall_basin | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: wall-back (+Z front)

export const meta = {
  id: 'stainless_wall_basin',
  name: 'Stainless Wall Basin',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hygiene_fixture', 'articulated_faucet', 'customizable_colorway'],
  sceneTags: ['basin', 'sink', 'stainless', 'wall', 'hospital', 'clinic', 'medical', 'plumbing', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside basin bowl for soap bar, scrub brush, or water splash VFX',
    top_stack: 'Backsplash top ledge for sanitizer bottle, cup, or small clinical props',
    pipe_port: 'Rear wall drain outlet connection for plumbing pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_steel',
      options: ['clinical_steel', 'surgical_mint', 'industrial_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.90,
      step: 0.06
    },
    hasSoapDispenser: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Scrub Basin',
      values: { colorway: 'clinical_steel', accentColor: '', basinWidth: 0.64, hasSoapDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Sink',
      values: { colorway: 'clinical_steel', accentColor: '', basinWidth: 0.48, hasSoapDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Surgical Station',
      values: { colorway: 'surgical_mint', accentColor: '', basinWidth: 0.90, hasSoapDispenser: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night UV Hygiene Bay',
      values: { colorway: 'industrial_graphite', accentColor: '#00E5FF', basinWidth: 0.68, hasSoapDispenser: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Mint Utility Basin',
      values: { colorway: 'surgical_mint', accentColor: '#3FB950', basinWidth: 0.78, hasSoapDispenser: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_paper_towel_dispenser',
    'clinical_instrument_cart',
    'medical_biohazard_bin',
    'wall_sanitation_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_steel', 'surgical_mint', 'industrial_graphite'], 'clinical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.48, 0.90, 0.64);
  const hasSoapDispenser = options.hasSoapDispenser !== undefined ? Boolean(options.hasSoapDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinWidth, hasSoapDispenser, openAmount, nightMode, scale: scaleVal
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
    clinical_steel:      { steel: '#B8C4D0', chrome: '#D9E2EC', trim: '#E8EEF2', rubber: '#333A42', soap: '#38B2AC', towel: '#EEF5FB', glow: '#00E5FF' },
    surgical_mint:       { steel: '#B4C7C6', chrome: '#D6E4E5', trim: '#7CC6B4', rubber: '#2D3A3A', soap: '#2F855A', towel: '#E6F7F2', glow: '#3FB950' },
    industrial_graphite: { steel: '#7D8794', chrome: '#B8C4D0', trim: '#4A525D', rubber: '#232830', soap: '#FF9E2C', towel: '#CBD5E1', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const basinW = basinWidth * S;
  const basinD = 0.45 * S;
  const basinH = 0.20 * S;
  const basinTopY = 0.52 * S;
  const basinBotY = basinTopY - basinH;
  const splashH = 0.31 * S;
  const splashD = 0.036 * S;
  const gasketD = 0.008 * S;
  const basinBackZ = gasketD + 0.016 * S;
  const basinCenterZ = basinBackZ + basinD * 0.5;
  const bowlFloorY = basinTopY - basinH * 0.74;
  const faucetZ = basinBackZ + 0.062 * S;
  const faucetValveY = basinTopY + 0.088 * S;
  const drainZ = basinCenterZ - 0.018 * S;
  const trapWallY = 0.165 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, basinW, basinD, basinH, basinTopY, basinBotY, splashH, splashD, gasketD,
    basinBackZ, basinCenterZ, bowlFloorY, faucetZ, faucetValveY, drainZ, trapWallY,
    smoothVal, hasSoapDispenser: hasSoapDispenser ? 1 : 0
  });

  const matSteel = makeMat('mat_basin_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_basin_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matTrim = makeMat('mat_basin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_basin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSoapGlass = makeMat('mat_soap_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matSoapLiquid = makeMat('mat_soap_liquid', 'cloth_accent', {
    color: pal.soap, roughness: 0.22, metalness: 0.04
  });
  const matTowel = makeMat('mat_clinic_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHotDot = makeMat('mat_valve_hot', 'cloth_accent', { color: '#D93848', roughness: 0.34, metalness: 0.04 });
  const matColdDot = makeMat('mat_valve_cold', 'cloth_accent', { color: '#2F6FD6', roughness: 0.34, metalness: 0.04 });
  const matGlow = makeMat('mat_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basin_steel) matByName.mat_basin_steel.color.set(p.steel);
    if (matByName.mat_basin_chrome) matByName.mat_basin_chrome.color.set(p.chrome);
    if (matByName.mat_basin_trim) matByName.mat_basin_trim.color.set(p.trim);
    if (matByName.mat_basin_rubber) matByName.mat_basin_rubber.color.set(p.rubber);
    if (matByName.mat_soap_liquid) matByName.mat_soap_liquid.color.set(p.soap);
    if (matByName.mat_clinic_towel) matByName.mat_clinic_towel.color.set(p.towel);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sensor_glow, gHex, 1.45);
    }
  });

  // --- 1. Wall Gasket, Rear Service Chassis & Integral Backsplash ---
  const wallPlateH = L.splashH + L.basinH + 0.18 * S;
  const wallPlateCenterY = L.basinTopY + L.splashH - wallPlateH * 0.5;

  const gasketGeo = makeRoundedBox(L.basinW + 0.024 * S, wallPlateH + 0.016 * S, L.gasketD, 0.004 * S, 1, L.smoothVal);
  const gasketMesh = markNamedPart(makeMesh('basin_wall_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, wallPlateCenterY, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rearChassisGeo = makeRecessedPanel(L.basinW, wallPlateH, 0.022 * S, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearChassis = markNamedPart(makeMesh('basin_rear_chassis', rearChassisGeo, matSteel));
  rearChassis.position.set(0, wallPlateCenterY, L.gasketD + 0.011 * S);
  animGroup.add(rearChassis);
  rearChassisGeo.dispose();

  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW, L.splashH, L.splashD, 0.010 * S, 2, L.smoothVal));
  const splashMesh = markNamedPart(makeMesh('basin_backsplash', splashGeo, matSteel));
  splashMesh.position.set(0, L.basinTopY + L.splashH * 0.5 - 0.008 * S, L.gasketD + L.splashD * 0.5);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  const ledgeD = 0.068 * S;
  const topLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.010 * S, 0.020 * S, ledgeD, 0.007 * S, 2, L.smoothVal));
  const topLedge = markNamedPart(makeMesh('basin_top_ledge', topLedgeGeo, matSteel));
  topLedge.position.set(0, L.basinTopY + L.splashH - 0.004 * S, L.gasketD + ledgeD * 0.5);
  animGroup.add(topLedge);
  topLedgeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6);
  for (const [bi, bx, by] of [
    [1, -L.basinW * 0.42, L.basinTopY + L.splashH - 0.045 * S],
    [2,  L.basinW * 0.42, L.basinTopY + L.splashH - 0.045 * S],
    [3, -L.basinW * 0.40, L.basinBotY - 0.115 * S],
    [4,  L.basinW * 0.40, L.basinBotY - 0.115 * S]
  ]) {
    const bolt = makeMesh(`basin_wall_bolt_${bi}`, boltGeo, matChrome);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.gasketD + 0.034 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- 2. Primary Hollow Stainless Basin & Tapered Under-Shroud ---
  const bowlGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.basinW, L.basinH, L.basinD, 0.054 * S, L.basinH * 0.74, 0.016 * S, { upAxis: '+y' }
  ));
  const bowlMesh = markNamedPart(makeMesh('basin_bowl_body', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.basinBotY + L.basinH * 0.5, L.basinCenterZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.016 * S, 0.024 * S, L.basinD + 0.014 * S, 0.009 * S, 2, L.smoothVal));
  const rimBand = makeMesh('basin_front_lip', rimBandGeo, matChrome);
  rimBand.position.set(0, L.basinTopY - 0.014 * S, L.basinCenterZ + 0.002 * S);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const shroudGeo = makeRoundedBox(L.basinW * 0.86, 0.064 * S, L.basinD * 0.78, 0.018 * S, 2, L.smoothVal, 1.16);
  const shroudMesh = markNamedPart(makeMesh('basin_under_shroud', shroudGeo, matTrim));
  shroudMesh.position.set(0, L.basinBotY - 0.022 * S, L.basinCenterZ - 0.012 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Heavy-duty gusseted wall support brackets under basin deck
  const bracketPts = [
    [0, 0],
    [0.29 * S, 0],
    [0.29 * S, -0.026 * S],
    [0.036 * S, -0.175 * S],
    [0, -0.175 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.028 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bracket = markNamedPart(makeMesh(`basin_support_bracket_${tag}`, bracketGeo, matSteel));
    bracket.position.set(sgn * (L.basinW * 0.36), L.basinBotY + 0.010 * S, L.basinBackZ - 0.004 * S);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  // Drain flange, strainer & overflow bezel inside hollow bowl
  const drainFlangeGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.006 * S], [0.028 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const drainFlange = markNamedPart(makeMesh('basin_drain_flange', drainFlangeGeo, matChrome));
  drainFlange.position.set(0, L.bowlFloorY - 0.002 * S, L.drainZ);
  animGroup.add(drainFlange);
  drainFlangeGeo.dispose();

  const drainCenterGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const drainCenter = makeMesh('basin_drain_strainer', drainCenterGeo, matRubber);
  drainCenter.position.set(0, L.bowlFloorY + 0.003 * S, L.drainZ);
  animGroup.add(drainCenter);
  drainCenterGeo.dispose();

  const overflowGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.008 * S, 0.004 * S, 1, 2.5);
  const overflowBezel = makeMesh('basin_overflow_bezel', overflowGeo, matRubber);
  overflowBezel.position.set(0, L.basinTopY - 0.048 * S, L.basinBackZ + 0.056 * S);
  animGroup.add(overflowBezel);
  overflowGeo.dispose();

  // --- 3. Under-Sink Chrome P-Trap & Angle-Stop Supply Valves ---
  const tailpieceH = L.basinBotY - L.trapWallY + 0.018 * S;
  const tailpieceGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, tailpieceH], [0.032 * S, tailpieceH], [0, tailpieceH]
  ], 12);
  const tailpiece = markNamedPart(makeMesh('plumbing_tailpiece', tailpieceGeo, matChrome));
  tailpiece.position.set(0, L.trapWallY - 0.008 * S, L.drainZ);
  animGroup.add(tailpiece);
  tailpieceGeo.dispose();

  const pTrapPts = [
    [0, L.trapWallY + 0.008 * S, L.drainZ],
    [0, L.trapWallY - 0.068 * S, L.drainZ],
    [0, L.trapWallY - 0.112 * S, L.drainZ - 0.028 * S],
    [0, L.trapWallY - 0.114 * S, L.drainZ - 0.072 * S],
    [0, L.trapWallY - 0.064 * S, L.drainZ - 0.102 * S],
    [0, L.trapWallY - 0.006 * S, L.drainZ - 0.116 * S],
    [0, L.trapWallY, L.drainZ - 0.148 * S],
    [0, L.trapWallY, L.gasketD + 0.004 * S]
  ];
  const pTrapGeo = makeTaperedTube(pTrapPts, 0.020 * S, 24, 10, { capEnds: true });
  const pTrapMesh = markNamedPart(makeMesh('plumbing_p_trap', pTrapGeo, matChrome));
  animGroup.add(pTrapMesh);
  pTrapGeo.dispose();

  const escutcheonGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const wallEscutcheon = markNamedPart(makeMesh('plumbing_wall_escutcheon', escutcheonGeo, matChrome));
  wallEscutcheon.rotation.x = Math.PI * 0.5;
  wallEscutcheon.position.set(0, L.trapWallY, L.gasketD + 0.012 * S);
  animGroup.add(wallEscutcheon);
  escutcheonGeo.dispose();

  const nutGeo = new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.024 * S, 6);
  const trapNut = makeMesh('plumbing_union_nut', nutGeo, matChrome);
  trapNut.position.set(0, L.trapWallY + 0.016 * S, L.drainZ);
  animGroup.add(trapNut);
  nutGeo.dispose();

  // Hot & Cold shutoff valves + braided flex hoses
  const valveEscGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
  const valveKnobGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'hot' : 'cold';
    const vx = sgn * Math.min(0.115 * S, L.basinW * 0.24);
    const vy = L.trapWallY + 0.022 * S;
    const vEsc = makeMesh(`supply_escutcheon_${tag}`, valveEscGeo, matChrome);
    vEsc.rotation.x = Math.PI * 0.5;
    vEsc.position.set(vx, vy, L.gasketD + 0.014 * S);
    animGroup.add(vEsc);

    const vBody = makeMesh(`supply_valve_${tag}`, valveKnobGeo, sgn > 0 ? matHotDot : matColdDot);
    vBody.position.set(vx, vy, L.gasketD + 0.038 * S);
    animGroup.add(vBody);

    const hosePts = [
      [vx, vy + 0.008 * S, L.gasketD + 0.036 * S],
      [vx * 0.92, vy + 0.085 * S, L.gasketD + 0.056 * S],
      [vx * 0.45, L.basinBotY - 0.030 * S, L.faucetZ + 0.012 * S],
      [sgn * 0.018 * S, L.basinBotY + 0.022 * S, L.faucetZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.007 * S, 12, 8, { capEnds: true });
    const hoseMesh = makeMesh(`supply_flex_hose_${tag}`, hoseGeo, matSteel);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }
  valveEscGeo.dispose();
  valveKnobGeo.dispose();

  // --- 4. Gooseneck Clinical Faucet & Hinged Elbow-Action Mixer Lever ---
  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.018 * S, 0.062 * S, 0.007 * S, 2, L.smoothVal));
  const deckPlate = markNamedPart(makeMesh('faucet_deck_plate', deckPlateGeo, matChrome));
  deckPlate.position.set(0, L.basinTopY + 0.004 * S, L.faucetZ);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.088 * S], [0.025 * S, 0.095 * S], [0.020 * S, 0.110 * S], [0, 0.110 * S]
  ], 14);
  const faucetCol = markNamedPart(makeMesh('faucet_body_column', colGeo, matChrome));
  faucetCol.position.set(0, L.basinTopY + 0.006 * S, L.faucetZ);
  animGroup.add(faucetCol);
  colGeo.dispose();

  const spoutPts = [
    [0, L.basinTopY + 0.096 * S, L.faucetZ],
    [0, L.basinTopY + 0.195 * S, L.faucetZ + 0.008 * S],
    [0, L.basinTopY + 0.252 * S, L.faucetZ + 0.048 * S],
    [0, L.basinTopY + 0.258 * S, L.faucetZ + 0.112 * S],
    [0, L.basinTopY + 0.220 * S, L.faucetZ + 0.156 * S],
    [0, L.basinTopY + 0.172 * S, L.faucetZ + 0.168 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S, 0.011 * S, 0.012 * S], 20, 10, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('faucet_gooseneck_spout', spoutGeo, matChrome));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const aeratorGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.020 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const aeratorMesh = makeMesh('faucet_aerator_nozzle', aeratorGeo, matChrome);
  aeratorMesh.position.set(0, L.basinTopY + 0.152 * S, L.faucetZ + 0.168 * S);
  animGroup.add(aeratorMesh);
  aeratorGeo.dispose();

  // Articulated surgical wrist/elbow mixer lever (Zeroed Rest Pose via makeOffsetGroup)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.036 * S, L.faucetValveY, L.faucetZ], {
    role: 'faucet_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const leverHub = makeMesh('faucet_lever_hub', leverHubGeo, matChrome);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(-0.018 * S, 0, 0);
  leverOff.add(leverHub);
  leverHubGeo.dispose();

  const leverBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.128 * S, 0.005 * S, 2, L.smoothVal));
  const leverBlade = markNamedPart(makeMesh('faucet_lever_blade', leverBladeGeo, matChrome));
  leverBlade.position.set(0.018 * S, 0, 0.056 * S);
  leverOff.add(leverBlade);
  leverBladeGeo.dispose();

  const tempBadgeGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4);
  const tempBadgeHot = makeMesh('faucet_temp_hot', tempBadgeGeo, matHotDot);
  tempBadgeHot.position.set(0.018 * S, 0.007 * S, 0.018 * S);
  const tempBadgeCold = makeMesh('faucet_temp_cold', tempBadgeGeo, matColdDot);
  tempBadgeCold.position.set(0.018 * S, 0.007 * S, 0.040 * S);
  leverOff.add(tempBadgeHot, tempBadgeCold);
  tempBadgeGeo.dispose();

  // --- 5. Infrared Hygiene Sensor, Localized Night LED & Clinical Plaque Decal ---
  const sensorBezelGeo = makeRoundedBox(0.115 * S, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const sensorBezel = markNamedPart(makeMesh('basin_ir_sensor_bezel', sensorBezelGeo, matRubber));
  sensorBezel.position.set(0, L.basinTopY + 0.068 * S, L.gasketD + L.splashD + 0.004 * S);
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorLedGeo = makeRoundedBox(0.072 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const sensorLed = markNamedPart(makeMesh('basin_sensor_led_strip', sensorLedGeo, matGlow, false));
  sensorLed.position.set(0, L.basinTopY + 0.068 * S, L.gasketD + L.splashD + 0.012 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  const plaqueW = Math.min(0.18 * S, L.basinW * 0.30);
  const plaqueH = 0.085 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('basin_hygiene_plaque', plaqueFrameGeo, matTrim));
  plaqueFrame.position.set(-L.basinW * 0.25, L.basinTopY + 0.195 * S, L.gasketD + L.splashD + 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matHygieneDecal = makeCanvasDecal('mat_basin_hygiene_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F8FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00A3C4';
    ctx2d.beginPath();
    ctx2d.arc(42, h * 0.56, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.22);
    ctx2d.lineTo(28, h * 0.50);
    ctx2d.lineTo(56, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SCRUB STATION', 72, 54, w - 92);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SANITARY · 38°C', 72, 86, w - 92);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('basin_hygiene_decal', plaqueFrame, matHygieneDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 6. Structure Knob: Wall-Mounted Soap Dispenser & Side Towel Rail ---
  if (hasSoapDispenser) {
    const soapX = L.basinW * 0.28;
    const soapY = L.basinTopY + 0.185 * S;
    const soapZ = L.gasketD + L.splashD + 0.044 * S;

    const soapBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.165 * S, 0.082 * S, 0.016 * S, 2, L.smoothVal));
    const soapBody = markNamedPart(makeMesh('soap_dispenser_body', soapBodyGeo, matTrim));
    soapBody.position.set(soapX, soapY, soapZ);
    animGroup.add(soapBody);
    soapBodyGeo.dispose();

    const soapCapGeo = makeRoundedBox(0.098 * S, 0.022 * S, 0.084 * S, 0.008 * S, 1, 2.5);
    const soapCap = makeMesh('soap_dispenser_cap', soapCapGeo, matChrome);
    soapCap.position.set(soapX, soapY + 0.080 * S, soapZ);
    animGroup.add(soapCap);
    soapCapGeo.dispose();

    const soapLiquidGeo = makeRoundedBox(0.032 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const soapLiquid = makeMesh('soap_liquid_core', soapLiquidGeo, matSoapLiquid);
    soapLiquid.position.set(soapX, soapY - 0.008 * S, soapZ + 0.034 * S);
    animGroup.add(soapLiquid);
    soapLiquidGeo.dispose();

    const soapWindowGeo = makeRoundedBox(0.038 * S, 0.096 * S, 0.008 * S, 0.004 * S, 1, 2.4);
    const soapWindow = makeMesh('soap_level_window', soapWindowGeo, matSoapGlass, false);
    soapWindow.position.set(soapX, soapY, soapZ + 0.041 * S);
    animGroup.add(soapWindow);
    soapWindowGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.011 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const soapNozzle = makeMesh('soap_pump_nozzle', nozzleGeo, matChrome);
    soapNozzle.position.set(soapX, soapY - 0.100 * S, soapZ + 0.010 * S);
    animGroup.add(soapNozzle);
    nozzleGeo.dispose();

    // Asymmetric side stainless towel rail + folded clinical towel on -X flank
    const railX = -L.basinW * 0.5 - 0.056 * S;
    const railY = L.basinTopY - 0.072 * S;
    const railZ1 = L.basinCenterZ - L.basinD * 0.30;
    const railZ2 = L.basinCenterZ + L.basinD * 0.30;

    makeStrutBetween('towel_rail_post_b', [-L.basinW * 0.5 + 0.012 * S, railY, railZ1], [railX, railY, railZ1], 0.010 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('towel_rail_post_f', [-L.basinW * 0.5 + 0.012 * S, railY, railZ2], [railX, railY, railZ2], 0.010 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('towel_rail_bar', [railX, railY, railZ1 - 0.018 * S], [railX, railY, railZ2 + 0.018 * S], 0.011 * S, matChrome, { parent: animGroup, embed: 0.004 * S });

    const towelGeo = makeRoundedBox(0.038 * S, 0.195 * S, 0.185 * S, 0.014 * S, 2, 2.2);
    const towelMesh = markNamedPart(makeMesh('basin_folded_towel', towelGeo, matTowel));
    towelMesh.position.set(railX - 0.004 * S, railY - 0.086 * S, L.basinCenterZ + 0.012 * S);
    animGroup.add(towelMesh);
    towelGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + 0.012 * S, L.drainZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.basinTopY + L.splashH + 0.006 * S, L.gasketD + ledgeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [0, L.trapWallY, 0], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([bowlMesh, shroudMesh], {
    name: 'col_basin_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([splashMesh, topLedge], {
    name: 'col_basin_backsplash',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}