// Asset: camping_mug | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Enamel Camping Mug with articulated thermal flip-lid, stitched leather sleeve & carabiner

export const meta = {
  id: 'camping_mug',
  name: 'Enamel Camping Mug',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'camp_cookware', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mug', 'enamel', 'cozy', 'campfire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mug cavity for rising steam VFX, stirring spoon, or tea bag',
    top_stack: 'Top center of closed thermal lid for stacking coasters or small camp props',
    slot_1: 'Outer D-handle attachment point for carabiners, charms, or pack straps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_enamel',
      options: ['pine_enamel', 'campfire_red', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasLeatherSleeve: {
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
      label: 'Pine Enamel Hero Mug',
      values: { colorway: 'pine_enamel', accentColor: '', mugHeight: 0.38, hasLeatherSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Trail Cup',
      values: { colorway: 'midnight_slate', accentColor: '', mugHeight: 0.30, hasLeatherSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Campfire Red Mug',
      values: { colorway: 'campfire_red', accentColor: '', mugHeight: 0.48, hasLeatherSleeve: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fireside Warm Night Mug',
      values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', mugHeight: 0.40, hasLeatherSleeve: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Tin Mug',
      values: { colorway: 'campfire_red', accentColor: '#00E5FF', mugHeight: 0.44, hasLeatherSleeve: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'camp_enamel_kettle',
    'canvas_camp_stool',
    'firewood_log_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_enamel', 'campfire_red', 'midnight_slate'], 'pine_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.30, 0.48, 0.38);
  const hasLeatherSleeve = options.hasLeatherSleeve !== undefined ? Boolean(options.hasLeatherSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasLeatherSleeve, openAmount, nightMode, scale: scaleVal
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
    pine_enamel:    { enamel: '#2E6F40', rim: '#C6D0DA', interior: '#F6EFE2', leather: '#6E4427', brass: '#D4A24C', iron: '#3A414A', brew: '#4A2614', foam: '#FFF6E5', glow: '#FF9E2C' },
    campfire_red:   { enamel: '#C93B4B', rim: '#CFD7DF', interior: '#F7F1E5', leather: '#5A3A22', brass: '#E0AD4A', iron: '#373E47', brew: '#452111', foam: '#FFF6E5', glow: '#FF9E2C' },
    midnight_slate: { enamel: '#2F4868', rim: '#B8C4D0', interior: '#EFEAE0', leather: '#7A4E2D', brass: '#D4A24C', iron: '#2C323B', brew: '#3D1E10', foam: '#FFF6E5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mugH = mugHeight * S;
  const rBase = 0.148 * S;
  const rBelly = 0.166 * S;
  const rNeck = 0.158 * S;
  const rLip = 0.172 * S;
  const rInner = 0.140 * S;
  const footH = 0.018 * S;
  const lidH = 0.054 * S;
  const sleeveThick = 0.009 * S;
  const handleReach = 0.108 * S;
  const lidHingeY = mugH + 0.008 * S;
  const lidHingeZ = -rLip - 0.004 * S;

  const L = strictLayout({
    S, mugH, rBase, rBelly, rNeck, rLip, rInner, footH, lidH,
    sleeveThick, handleReach, lidHingeY, lidHingeZ,
    hasLeatherSleeve: hasLeatherSleeve ? 1 : 0
  });

  const matEnamel = makeMat('mat_mug_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.28,
    metalness: 0.08,
    clearcoat: 0.50,
    clearcoatRoughness: 0.18,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_mug_rim', 'metal_hardware', {
    color: pal.rim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matInterior = makeMat('mat_mug_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.32,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_mug_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_mug_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mug_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrew = makeMat('mat_mug_brew', 'organic_skin', {
    color: pal.brew,
    roughness: 0.14,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matFoam = makeMat('mat_mug_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.86,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matGlow = makeMat('mat_mug_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mug_enamel) matByName.mat_mug_enamel.color.set(p.enamel);
    if (matByName.mat_mug_rim) matByName.mat_mug_rim.color.set(p.rim);
    if (matByName.mat_mug_interior) matByName.mat_mug_interior.color.set(p.interior);
    if (matByName.mat_mug_leather) matByName.mat_mug_leather.color.set(p.leather);
    if (matByName.mat_mug_brass) matByName.mat_mug_brass.color.set(p.brass);
    if (matByName.mat_mug_iron) matByName.mat_mug_iron.color.set(p.iron);
    if (matByName.mat_mug_brew) matByName.mat_mug_brew.color.set(p.brew);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_glow) {
      matByName.mat_mug_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mug_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_mug_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Vessel: Watertight hollow enamel mug body
  const bodyProfile = [
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase, L.footH * 0.65],
    [L.rBase + 0.008 * S, L.mugH * 0.14],
    [L.rBelly, L.mugH * 0.42],
    [L.rBelly - 0.003 * S, L.mugH * 0.68],
    [L.rNeck, L.mugH * 0.90],
    [L.rLip - 0.006 * S, L.mugH * 0.97],
    [L.rInner + 0.006 * S, L.mugH * 0.97],
    [L.rInner, L.mugH * 0.86],
    [L.rInner - 0.004 * S, L.mugH * 0.14],
    [L.rInner * 0.82, 0.032 * S],
    [0, 0.032 * S]
  ];
  const mugBodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 38);
  const mugBody = markNamedPart(makeMesh('mug_body', mugBodyGeo, matEnamel));
  animGroup.add(mugBody);
  mugBodyGeo.dispose();

  // Stainless steel bottom foot ring & rolled top rim collar
  const footRingGeo = makeLatheProfile([
    [L.rBase * 0.82, 0],
    [L.rBase + 0.005 * S, 0.003 * S],
    [L.rBase + 0.007 * S, L.footH],
    [L.rBase - 0.004 * S, L.footH + 0.004 * S],
    [L.rBase * 0.82, 0.004 * S]
  ], radialSeg, null, 32);
  const footRing = markNamedPart(makeMesh('mug_foot_ring', footRingGeo, matRim));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rLip - 0.011 * S, 0.014 * S, lodSeg(12, 8), radialSeg);
  const rimCollar = markNamedPart(makeMesh('mug_rolled_rim', rimCollarGeo, matRim));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.mugH - 0.004 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Two-tone cream enamel interior liner
  const linerGeo = makeLatheProfile([
    [0, 0.038 * S],
    [L.rInner * 0.78, 0.038 * S],
    [L.rInner - 0.009 * S, L.mugH * 0.16],
    [L.rInner - 0.006 * S, L.mugH * 0.88],
    [L.rInner - 0.002 * S, L.mugH * 0.94],
    [L.rInner - 0.012 * S, L.mugH * 0.94],
    [L.rInner - 0.015 * S, L.mugH * 0.16],
    [0, 0.042 * S]
  ], radialSeg, null, 34);
  const linerMesh = markNamedPart(makeMesh('mug_interior_liner', linerGeo, matInterior));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Interior hot cocoa meniscus & floating marshmallows
  const brewY = L.mugH * 0.72;
  const brewGeo = makeLatheProfile([
    [0, brewY - 0.012 * S],
    [L.rInner - 0.016 * S, brewY - 0.012 * S],
    [L.rInner - 0.014 * S, brewY + 0.004 * S],
    [L.rInner * 0.72, brewY],
    [0, brewY - 0.002 * S]
  ], lodSeg(22, 14), null, 36);
  const brewMesh = markNamedPart(makeMesh('mug_hot_brew', brewGeo, matBrew));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const mallowGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 11
  });
  const mallowOffsets = [
    [-0.036, 0.004, 0.022],
    [0.032, 0.005, -0.028],
    [0.006, 0.006, 0.038],
    [-0.028, 0.003, -0.034]
  ];
  for (const [idx, [mx, my, mz]] of mallowOffsets.entries()) {
    const mallow = makeMesh(`mug_marshmallow_${idx + 1}`, mallowGeo, matFoam);
    mallow.position.set(mx * S, brewY + my * S, mz * S);
    mallow.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(mallow);
  }
  mallowGeo.dispose();

  // 2. Secondary: Sculpted D-Handle & Riveted Mounting Bosses on +X
  const handleTopY = L.mugH * 0.76;
  const handleBotY = L.mugH * 0.24;
  const handleCurvePts = [
    [L.rBelly - 0.016 * S, handleTopY, 0],
    [L.rBelly + L.handleReach * 0.52, handleTopY + 0.010 * S, 0],
    [L.rBelly + L.handleReach, handleTopY - 0.026 * S, 0],
    [L.rBelly + L.handleReach * 0.96, (handleTopY + handleBotY) * 0.5, 0],
    [L.rBelly + L.handleReach * 0.84, handleBotY + 0.020 * S, 0],
    [L.rBelly + L.handleReach * 0.42, handleBotY - 0.006 * S, 0],
    [L.rBelly - 0.016 * S, handleBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handleCurvePts, 0.015 * S, lodSeg(22, 14), lodSeg(10, 6), {
    profile: 'strap',
    aspect: 1.75,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('mug_d_handle', handleGeo, matRim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [bTag, by] of [['top', handleTopY], ['bot', handleBotY]]) {
    const boss = makeMesh(`mug_handle_boss_${bTag}`, bossGeo, matIron);
    boss.position.set(L.rBelly - 0.006 * S, by, 0);
    animGroup.add(boss);
    for (const [rTag, rz] of [['f', 0.014 * S], ['b', -0.014 * S]]) {
      const rv = makeMesh(`mug_handle_rivet_${bTag}_${rTag}`, rivetGeo, matBrass);
      rv.position.set(L.rBelly + 0.008 * S, by, rz);
      animGroup.add(rv);
    }
  }
  bossGeo.dispose();

  // Thumb rest pad on upper handle bend
  const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.034 * S, 0.006 * S, 2, 2.4));
  const thumbRest = makeMesh('mug_thumb_rest', thumbGeo, matIron);
  thumbRest.position.set(L.rBelly + L.handleReach * 0.48, handleTopY + 0.019 * S, 0);
  thumbRest.rotation.z = -0.18;
  animGroup.add(thumbRest);
  thumbGeo.dispose();

  // Back-3/4 (-Z) hinge mount plate & Side (-X) volume graduation bar
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.054 * S, 0.026 * S, 0.007 * S, 2, 2.5));
  const rearPlate = markNamedPart(makeMesh('mug_rear_hinge_plate', rearPlateGeo, matIron));
  rearPlate.position.set(0, L.mugH - 0.036 * S, -L.rNeck - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    const rearRv = makeMesh(`mug_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rearRv.position.set(sx * 0.022 * S, L.mugH - 0.036 * S, -L.rNeck - 0.016 * S);
    animGroup.add(rearRv);
  }

  // Side (-X) stamped brass volume measurement ticks
  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.007 * S, 0.032 * S, 0.002 * S, 1, 2.8));
  for (const [ti, frac] of [0.34, 0.50, 0.66].entries()) {
    const tick = makeMesh(`mug_measure_tick_${ti + 1}`, tickGeo, matBrass);
    const xTick = -(L.rBelly + (hasLeatherSleeve ? L.sleeveThick + 0.003 * S : 0.001 * S));
    tick.position.set(xTick, L.mugH * frac, 0);
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // 3. Structure Knob: Stitched Leather Sleeve + Clipped Brass Carabiner
  if (hasLeatherSleeve) {
    const rSleeve = L.rBelly + L.sleeveThick;
    const sleeveY0 = L.mugH * 0.20;
    const sleeveY1 = L.mugH * 0.68;
    const sleeveGeo = makeLatheProfile([
      [L.rBelly - 0.002 * S, sleeveY0],
      [rSleeve, sleeveY0 + 0.008 * S],
      [rSleeve + 0.002 * S, (sleeveY0 + sleeveY1) * 0.5],
      [rSleeve - 0.002 * S, sleeveY1 - 0.008 * S],
      [L.rBelly - 0.004 * S, sleeveY1]
    ], radialSeg, null, 34);
    const sleeveMesh = markNamedPart(makeMesh('mug_leather_sleeve', sleeveGeo, matLeather));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const cordGeo = new THREE.TorusGeometry(rSleeve + 0.001 * S, 0.0055 * S, 8, radialSeg);
    for (const [cTag, cy] of [['bot', sleeveY0 + 0.012 * S], ['top', sleeveY1 - 0.012 * S]]) {
      const cord = makeMesh(`mug_sleeve_cord_${cTag}`, cordGeo, matBrass);
      cord.rotation.x = Math.PI * 0.5;
      cord.position.set(0, cy, 0);
      animGroup.add(cord);
    }
    cordGeo.dispose();

    // Leather overlap seam flap + 3 brass snap studs on -Z/rear-left quarter
    const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, sleeveY1 - sleeveY0 - 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const seamAng = -Math.PI * 0.72;
    const seamFlap = makeMesh('mug_sleeve_seam', seamGeo, matLeather);
    seamFlap.position.set(Math.sin(seamAng) * (rSleeve + 0.003 * S), (sleeveY0 + sleeveY1) * 0.5, Math.cos(seamAng) * (rSleeve + 0.003 * S));
    seamFlap.rotation.y = seamAng;
    animGroup.add(seamFlap);
    seamGeo.dispose();

    for (const [si, syFrac] of [0.28, 0.44, 0.60].entries()) {
      const stud = makeMesh(`mug_sleeve_stud_${si + 1}`, rivetGeo, matBrass);
      stud.position.set(
        Math.sin(seamAng) * (rSleeve + 0.010 * S),
        L.mugH * syFrac,
        Math.cos(seamAng) * (rSleeve + 0.010 * S)
      );
      animGroup.add(stud);
    }

    // Brass carabiner clipped onto the lower D-handle
    const caraCx = L.rBelly + L.handleReach * 0.90;
    const caraCy = handleBotY - 0.022 * S;
    const caraPts = [
      [caraCx - 0.016 * S, caraCy + 0.036 * S, 0.016 * S],
      [caraCx + 0.016 * S, caraCy + 0.044 * S, 0.024 * S],
      [caraCx + 0.028 * S, caraCy + 0.010 * S, 0.032 * S],
      [caraCx + 0.014 * S, caraCy - 0.032 * S, 0.026 * S],
      [caraCx - 0.014 * S, caraCy - 0.026 * S, 0.016 * S],
      [caraCx - 0.022 * S, caraCy + 0.010 * S, 0.014 * S]
    ];
    const caraGeo = makeTaperedTube(caraPts, 0.0075 * S, lodSeg(18, 12), 8, { closed: true });
    const caraMesh = markNamedPart(makeMesh('mug_carabiner_hook', caraGeo, matBrass));
    animGroup.add(caraMesh);
    caraGeo.dispose();

    const gateStrut = makeStrutBetween(
      'mug_carabiner_gate',
      [caraCx + 0.014 * S, caraCy + 0.032 * S, 0.024 * S],
      [caraCx + 0.018 * S, caraCy - 0.018 * S, 0.028 * S],
      0.0055 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(gateStrut);
  }
  rivetGeo.dispose();

  // 4. Tertiary: Front Campfire Crest Medallion + Circular Canvas Decal (+Z)
  const badgeZ = L.rBelly + (hasLeatherSleeve ? L.sleeveThick : 0) + 0.006 * S;
  const badgeY = L.mugH * 0.45;
  const badgeR = 0.058 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeR * 2.0, badgeR * 2.0, 0.024 * S, badgeR * 0.82, 2, 2.2));
  const badgeMesh = markNamedPart(makeMesh('mug_front_badge', badgeGeo, matBrass));
  badgeMesh.position.set(0, badgeY, badgeZ - 0.006 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mug_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24342B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized pine mountains
    ctx2d.fillStyle = '#4E8B63';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.66);
    ctx2d.lineTo(w * 0.38, h * 0.30);
    ctx2d.lineTo(w * 0.58, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#3B6E4C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.66);
    ctx2d.lineTo(w * 0.66, h * 0.24);
    ctx2d.lineTo(w * 0.88, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();

    // Warm campfire flame emblem
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.58, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0B8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.60, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 88', w * 0.5, h * 0.83, w * 0.66);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.15
  });
  mountSurfaceDecal('mug_front_crest_decal', badgeMesh, matCrestDecal, [badgeR * 1.66, badgeR * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized glowing ember gem below the front badge (<= 10% emissive rule)
  const emberGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const emberGem = markNamedPart(makeMesh('mug_ember_gem', emberGemGeo, matGlow, false));
  emberGem.position.set(0, badgeY - badgeR - 0.012 * S, badgeZ + 0.003 * S);
  animGroup.add(emberGem);
  emberGemGeo.dispose();

  // 5. Articulated Hinged Thermal Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;

  // Brass hinge knuckle barrel at [0, 0, 0] on lidPivot
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, lodSeg(12, 8));
  const knuckleMesh = makeMesh('mug_lid_hinge_knuckle', knuckleGeo, matBrass);
  knuckleMesh.rotation.z = Math.PI * 0.5;
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  // Watertight domed thermal lid shell
  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rInner + 0.004 * S, -0.004 * S],
    [L.rLip + 0.003 * S, 0.004 * S],
    [L.rLip + 0.004 * S, L.lidH * 0.44],
    [L.rLip * 0.88, L.lidH * 0.82],
    [L.rLip * 0.62, L.lidH],
    [0, L.lidH * 1.02]
  ], radialSeg, null, 34);
  const lidDome = markNamedPart(makeMesh('mug_thermal_lid', lidDomeGeo, matIron));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // Top-down hero crown medallion on lid center
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rLip * 0.42, 0],
    [L.rLip * 0.40, 0.010 * S],
    [L.rLip * 0.30, 0.013 * S],
    [0, 0.013 * S]
  ], lodSeg(20, 12), null, 32);
  const crownCap = markNamedPart(makeMesh('mug_lid_crown', crownGeo, matBrass));
  crownCap.position.set(0, L.lidH - 0.002 * S, lidCenterZ);
  lidOffset.add(crownCap);
  crownGeo.dispose();

  // Front drinking spout guard + sliding sip tab
  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4));
  const spoutMesh = makeMesh('mug_lid_spout', spoutGeo, matRim);
  spoutMesh.position.set(0, L.lidH * 0.72, lidCenterZ + L.rLip * 0.68);
  lidOffset.add(spoutMesh);
  spoutGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.4));
  const sliderMesh = makeMesh('mug_lid_sip_slider', sliderGeo, matBrass);
  sliderMesh.position.set(0, L.lidH * 0.90, lidCenterZ + L.rLip * 0.56);
  lidOffset.add(sliderMesh);
  sliderGeo.dispose();

  // Front thumb-lift latch tab + thermal indicator pip
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.014 * S], [0.026 * S, 0.014 * S], [0.020 * S, -0.022 * S], [-0.020 * S, -0.022 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('mug_lid_latch', latchGeo, matBrass));
  latchMesh.position.set(0, 0.004 * S, lidCenterZ + L.rLip + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const latchPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const latchPip = makeMesh('mug_lid_glow_pip', latchPipGeo, matGlow, false);
  latchPip.position.set(0, 0.004 * S, lidCenterZ + L.rLip + 0.018 * S);
  lidOffset.add(latchPip);
  latchPipGeo.dispose();

  // 6. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.mugH * 0.76, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.013 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBelly + L.handleReach, L.mugH * 0.50, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_camping_mug_body',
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