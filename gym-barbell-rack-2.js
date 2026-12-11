// Asset: gym_barbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Heavy-duty Olympic half-rack with J-cups, loaded barbell, bumper plates, rear storage horns, and optional spotter arms.

export const meta = {
  id: 'gym_barbell_rack',
  name: 'Olympic Gym Barbell Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'gym_equipment', 'barbell_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'barbell', 'squat_rack', 'weights', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary J-cup barbell cradle center for mounting custom bars or props',
    slot_2: 'Front floor workout zone aligned for pairing an adjustable weight bench',
    top_stack: 'Top header crossbeam mount for gym timers, cameras, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crimson',
      options: ['iron_crimson', 'stealth_volt', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.05,
      max: 1.45,
      step: 0.05
    },
    plateLoadTier: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasSpotterArms: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Pro Half-Rack',
      values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.22, plateLoadTier: 2, hasSpotterArms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Rack',
      values: { colorway: 'stealth_volt', accentColor: '', rackWidth: 1.05, plateLoadTier: 0, hasSpotterArms: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Max-Load Rig',
      values: { colorway: 'cobalt_pro', accentColor: '', rackWidth: 1.45, plateLoadTier: 3, hasSpotterArms: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym',
      values: { colorway: 'stealth_volt', accentColor: '#00E5FF', rackWidth: 1.25, plateLoadTier: 2, hasSpotterArms: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Squat Stand',
      values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', rackWidth: 1.35, plateLoadTier: 1, hasSpotterArms: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'gym_dumbbell_rack',
    'kettlebell_storage_stand',
    'gym_rubber_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crimson', 'stealth_volt', 'cobalt_pro'], 'iron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.45, 1.22);
  const plateLoadTier = clampInt(options.plateLoadTier, 0, 3, 2);
  const hasSpotterArms = options.hasSpotterArms !== undefined ? Boolean(options.hasSpotterArms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, plateLoadTier, hasSpotterArms, nightMode, scale: scaleVal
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
    iron_crimson: {
      frame: '#2D323A',
      accentFrame: '#C93B4B',
      chrome: '#B8C4D0',
      rubber: '#23272E',
      plateA: '#C93B4B',
      plateB: '#2F6FD6',
      plateC: '#3B8C5A',
      led: '#FF5A5F'
    },
    stealth_volt: {
      frame: '#252930',
      accentFrame: '#3E4652',
      chrome: '#AEB9C6',
      rubber: '#1E2228',
      plateA: '#D4A24C',
      plateB: '#3B8C5A',
      plateC: '#525964',
      led: '#00E5FF'
    },
    cobalt_pro: {
      frame: '#333B47',
      accentFrame: '#2F6FD6',
      chrome: '#C4D0DC',
      rubber: '#242932',
      plateA: '#2F6FD6',
      plateB: '#D4A24C',
      plateC: '#C93B4B',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const halfW = rackW * 0.5;
  const rackD = 1.24 * S;
  const halfD = rackD * 0.5;
  const rackH = 2.18 * S;
  const footH = 0.022 * S;
  const baseRailH = 0.072 * S;
  const baseRailW = 0.090 * S;
  const uprightThick = 0.076 * S;
  const frontPostZ = 0.08 * S;
  const rearPostZ = -0.44 * S;
  const jCupY = 1.34 * S;
  const spotterY = 0.78 * S;
  const barY = jCupY + 0.036 * S;
  const barZ = frontPostZ + uprightThick * 0.5 + 0.044 * S;
  const barLen = Math.max(rackW + 0.94 * S, 2.10 * S);
  const barSleeveX = halfW + 0.13 * S;
  const rBarShaft = 0.016 * S;
  const rBarSleeve = 0.026 * S;
  const rPlateLarge = 0.225 * S;
  const rPlateMed = 0.200 * S;
  const rPlateSmall = 0.172 * S;
  const plateThick = 0.042 * S;
  const rPeg = 0.024 * S;
  const rBolt = 0.010 * S;
  const sm = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, rackW, halfW, rackD, halfD, rackH, footH, baseRailH, baseRailW,
    uprightThick, frontPostZ, rearPostZ, jCupY, spotterY, barY, barZ,
    barLen, barSleeveX, rBarShaft, rBarSleeve,
    rPlateLarge, rPlateMed, rPlateSmall, plateThick, rPeg, rBolt, sm
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: pal.accentFrame, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
  });
  const matKnurl = makeMat('mat_rack_knurl', 'metal_hardware', {
    color: '#464E59', roughness: 0.56, metalness: 0.50, hdrMetalness: 0.76, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPlateA = makeMat('mat_plate_20kg', 'cloth_accent', {
    color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matPlateB = makeMat('mat_plate_15kg', 'cloth_accent', {
    color: pal.plateB, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matPlateC = makeMat('mat_plate_10kg', 'cloth_accent', {
    color: pal.plateC, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accentFrame);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_plate_20kg) matByName.mat_plate_20kg.color.set(p.plateA);
    if (matByName.mat_plate_15kg) matByName.mat_plate_15kg.color.set(p.plateB);
    if (matByName.mat_plate_10kg) matByName.mat_plate_10kg.color.set(p.plateC);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
  });

  function makeBumperPlateGeo(rOuter, thick) {
    const h = thick * 0.5;
    const hDish = thick * 0.34;
    const rRimIn = rOuter * 0.78;
    const rHub = rOuter * 0.30;
    return makeLatheProfile([
      [0, -h],
      [rHub, -h],
      [rHub + 0.008 * S, -hDish],
      [rRimIn, -hDish],
      [rRimIn + 0.012 * S, -h],
      [rOuter - 0.008 * S, -h],
      [rOuter, -h + 0.008 * S],
      [rOuter, h - 0.008 * S],
      [rOuter - 0.008 * S, h],
      [rRimIn + 0.012 * S, h],
      [rRimIn, hDish],
      [rHub + 0.008 * S, hDish],
      [rHub, h],
      [0, h]
    ], 18);
  }

  const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, L.rackD, 0.010 * S, 2, L.sm));
  const footPadGeo = makeRoundedBox(L.baseRailW + 0.032 * S, L.footH, 0.18 * S, 0.006 * S, 1, 2.4);
  const frontPostH = L.rackH - L.footH - L.baseRailH + 0.012 * S;
  const rearPostH = L.rackH - 0.14 * S - L.footH - L.baseRailH + 0.012 * S;
  const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick, frontPostH, L.uprightThick, 0.010 * S, 2, L.sm));
  const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick, rearPostH, L.uprightThick, 0.010 * S, 2, L.sm));
  const postCapGeo = makeRoundedBox(L.uprightThick + 0.012 * S, 0.018 * S, L.uprightThick + 0.012 * S, 0.005 * S, 1, 2.4);
  const sideTieSpan = Math.abs(L.frontPostZ - L.rearPostZ) - L.uprightThick + 0.024 * S;
  const sideTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick - 0.012 * S, 0.064 * S, sideTieSpan, 0.008 * S, 1, L.sm));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0, 0.16 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * L.halfW;

    const baseRail = markNamedPart(makeMesh(`rack_base_rail_${tag}`, baseRailGeo, matFrame));
    baseRail.position.set(xPos, L.footH + L.baseRailH * 0.5, 0);
    animGroup.add(baseRail);

    for (const [fTag, fz] of [['f', L.halfD - 0.11 * S], ['b', -L.halfD + 0.11 * S]]) {
      const foot = makeMesh(`rack_foot_pad_${tag}_${fTag}`, footPadGeo, matRubber);
      foot.position.set(xPos, L.footH * 0.5, fz);
      animGroup.add(foot);
    }

    const frontPost = markNamedPart(makeMesh(`rack_upright_front_${tag}`, frontPostGeo, matAccent));
    frontPost.position.set(xPos, L.footH + L.baseRailH - 0.012 * S + frontPostH * 0.5, L.frontPostZ);
    animGroup.add(frontPost);

    const rearPost = markNamedPart(makeMesh(`rack_upright_rear_${tag}`, rearPostGeo, matFrame));
    rearPost.position.set(xPos, L.footH + L.baseRailH - 0.012 * S + rearPostH * 0.5, L.rearPostZ);
    animGroup.add(rearPost);

    const rearCap = makeMesh(`rack_rear_cap_${tag}`, postCapGeo, matRubber);
    rearCap.position.set(xPos, L.rackH - 0.14 * S + 0.008 * S, L.rearPostZ);
    animGroup.add(rearCap);

    const sideZMid = (L.frontPostZ + L.rearPostZ) * 0.5;
    for (const [tTag, ty] of [['top', L.rackH - 0.24 * S], ['mid', 0.54 * S]]) {
      const tie = makeMesh(`rack_side_tie_${tTag}_${tag}`, sideTieGeo, matFrame);
      tie.position.set(xPos, ty, sideZMid);
      animGroup.add(tie);
    }

    makeStrutBetween(
      `rack_diag_brace_${tag}`,
      [xPos, 0.58 * S, L.rearPostZ],
      [xPos, L.rackH - 0.28 * S, L.frontPostZ],
      0.018 * S, matFrame, { parent: animGroup, embed: 0.022 * S }
    );

    const gusF = makeMesh(`rack_gusset_front_${tag}`, gussetGeo, matFrame);
    gusF.position.set(xPos, L.footH + L.baseRailH - 0.004 * S, L.frontPostZ + L.uprightThick * 0.42);
    animGroup.add(gusF);

    const gusB = makeMesh(`rack_gusset_rear_${tag}`, gussetGeo, matFrame);
    gusB.rotation.y = Math.PI;
    gusB.position.set(xPos, L.footH + L.baseRailH - 0.004 * S, L.rearPostZ - L.uprightThick * 0.42);
    animGroup.add(gusB);

    for (const [bIdx, bz, by] of [[1, L.frontPostZ + 0.08 * S, L.footH + L.baseRailH + 0.03 * S], [2, L.rearPostZ - 0.08 * S, L.footH + L.baseRailH + 0.03 * S]]) {
      const bolt = makeMesh(`rack_gusset_bolt_${tag}_${bIdx}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(xPos, by, bz);
      animGroup.add(bolt);
    }
  }
  baseRailGeo.dispose(); footPadGeo.dispose(); frontPostGeo.dispose(); rearPostGeo.dispose();
  postCapGeo.dispose(); sideTieGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const crossSpan = L.rackW - L.uprightThick + 0.024 * S;
  const baseCrossRear = markNamedPart(makeMesh(
    'rack_base_cross_rear',
    bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.baseRailH - 0.010 * S, 0.068 * S, 0.008 * S, 1, L.sm)),
    matFrame
  ));
  baseCrossRear.position.set(0, L.footH + L.baseRailH * 0.5, L.rearPostZ);
  animGroup.add(baseCrossRear);

  const upperCrossRear = markNamedPart(makeMesh(
    'rack_upper_cross_rear',
    bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, 0.068 * S, 0.064 * S, 0.008 * S, 1, L.sm)),
    matFrame
  ));
  upperCrossRear.position.set(0, L.rackH - 0.24 * S, L.rearPostZ);
  animGroup.add(upperCrossRear);

  const rearSpineH = (L.rackH - 0.24 * S) - (L.footH + L.baseRailH * 0.5);
  const rearCenterSpine = makeMesh(
    'rack_rear_center_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, rearSpineH, 0.044 * S, 0.006 * S, 1, L.sm)),
    matFrame
  );
  rearCenterSpine.position.set(0, L.footH + L.baseRailH * 0.5 + rearSpineH * 0.5, L.rearPostZ);
  animGroup.add(rearCenterSpine);

  const rearBadgePlate = makeMesh(
    'rack_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, L.sm)),
    matAccent
  );
  rearBadgePlate.position.set(0, L.rackH * 0.58, L.rearPostZ - 0.024 * S);
  animGroup.add(rearBadgePlate);

  const headerBeam = markNamedPart(makeMesh(
    'rack_top_header',
    makeRecessedPanel(L.rackW + L.uprightThick + 0.02 * S, 0.14 * S, 0.088 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  headerBeam.position.set(0, L.rackH - 0.068 * S, L.frontPostZ);
  animGroup.add(headerBeam);

  const matHeaderDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON RACK PRO', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });
  mountSurfaceDecal('rack_header_logo', headerBeam, matHeaderDecal, [0.56 * S, 0.088 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledStrip = makeMesh(
    'rack_header_led_strip',
    makeRoundedBox(L.rackW * 0.62, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4),
    matLed, false
  );
  ledStrip.position.set(0, L.rackH - 0.144 * S, L.frontPostZ + 0.018 * S);
  animGroup.add(ledStrip);

  const pullupZ = L.frontPostZ + 0.24 * S;
  const pullupY = L.rackH - 0.03 * S;
  const pullupBar = markNamedPart(makeMesh(
    'rack_pullup_bar',
    makeLatheProfile([
      [0, -L.halfW + 0.02 * S],
      [0.018 * S, -L.halfW + 0.02 * S],
      [0.018 * S, L.halfW - 0.02 * S],
      [0, L.halfW - 0.02 * S]
    ], 12),
    matChrome
  ));
  pullupBar.rotation.z = -Math.PI * 0.5;
  pullupBar.position.set(0, pullupY, pullupZ);
  animGroup.add(pullupBar);

  const pullupGripGeo = makeLatheProfile([
    [0, -0.11 * S], [0.022 * S, -0.11 * S], [0.022 * S, 0.11 * S], [0, 0.11 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rack_pullup_bracket_${tag}`,
      [sgn * (L.halfW - 0.04 * S), L.rackH - 0.07 * S, L.frontPostZ + 0.02 * S],
      [sgn * (L.halfW - 0.04 * S), pullupY, pullupZ],
      0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    const grip = makeMesh(`rack_pullup_grip_${tag}`, pullupGripGeo, matKnurl);
    grip.rotation.z = -Math.PI * 0.5;
    grip.position.set(sgn * (L.halfW * 0.52), pullupY, pullupZ);
    animGroup.add(grip);
  }
  pullupGripGeo.dispose();

  const jCupBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick + 0.020 * S, 0.16 * S, 0.026 * S, 0.006 * S, 1, L.sm));
  const jCupHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.095 * S, 0.072 * S], [0.068 * S, 0.072 * S], [0.068 * S, 0.026 * S], [0, 0.026 * S]],
    L.uprightThick + 0.012 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const jCupPadGeo = makeRoundedBox(L.uprightThick + 0.016 * S, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.2);
  const pinGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.028 * S], [0.008 * S, 0.028 * S], [0.008 * S, 0.11 * S], [0, 0.11 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * L.halfW;
    const jBack = markNamedPart(makeMesh(`rack_jcup_back_${tag}`, jCupBackGeo, matFrame));
    jBack.position.set(xPos, L.jCupY + 0.04 * S, L.frontPostZ + L.uprightThick * 0.5 + 0.004 * S);
    const jHook = makeMesh(`rack_jcup_hook_${tag}`, jCupHookGeo, matFrame);
    jHook.position.set(xPos, L.jCupY - 0.022 * S, L.frontPostZ + L.uprightThick * 0.5 + 0.002 * S);
    const jPad = makeMesh(`rack_jcup_pad_${tag}`, jCupPadGeo, matRubber);
    jPad.position.set(xPos, L.jCupY + 0.010 * S, L.frontPostZ + L.uprightThick * 0.5 + 0.036 * S);
    const jPin = makeMesh(`rack_jcup_pin_${tag}`, pinGeo, matChrome);
    jPin.rotation.x = Math.PI * 0.5;
    jPin.position.set(xPos, L.jCupY + 0.055 * S, L.frontPostZ - L.uprightThick * 0.5 - 0.018 * S);
    animGroup.add(jBack, jHook, jPad, jPin);
  }
  jCupBackGeo.dispose(); jCupHookGeo.dispose(); jCupPadGeo.dispose(); pinGeo.dispose();

  const shaftMesh = markNamedPart(makeMesh(
    'barbell_shaft',
    makeLatheProfile([
      [0, -L.barSleeveX],
      [L.rBarShaft, -L.barSleeveX],
      [L.rBarShaft, L.barSleeveX],
      [0, L.barSleeveX]
    ], 14),
    matChrome
  ));
  shaftMesh.rotation.z = -Math.PI * 0.5;
  shaftMesh.position.set(0, L.barY, L.barZ);
  animGroup.add(shaftMesh);

  const knurlSideGeo = makeLatheProfile([[0, -0.15 * S], [L.rBarShaft + 0.002 * S, -0.15 * S], [L.rBarShaft + 0.002 * S, 0.15 * S], [0, 0.15 * S]], 12);
  const knurlMidGeo = makeLatheProfile([[0, -0.07 * S], [L.rBarShaft + 0.002 * S, -0.07 * S], [L.rBarShaft + 0.002 * S, 0.07 * S], [0, 0.07 * S]], 12);
  const knurlCenter = makeMesh('barbell_knurl_center', knurlMidGeo, matKnurl);
  knurlCenter.rotation.z = -Math.PI * 0.5;
  knurlCenter.position.set(0, L.barY, L.barZ);
  animGroup.add(knurlCenter);
  for (const sgn of [-1, 1]) {
    const kBand = makeMesh(`barbell_knurl_${sgn > 0 ? 'l' : 'r'}`, knurlSideGeo, matKnurl);
    kBand.rotation.z = -Math.PI * 0.5;
    kBand.position.set(sgn * (L.halfW * 0.56), L.barY, L.barZ);
    animGroup.add(kBand);
  }
  knurlSideGeo.dispose(); knurlMidGeo.dispose();

  const sleeveLen = L.barLen * 0.5 - L.barSleeveX;
  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.038 * S, 0.026 * S],
    [L.rBarSleeve, 0.030 * S],
    [L.rBarSleeve, sleeveLen - 0.008 * S],
    [L.rBarSleeve - 0.006 * S, sleeveLen],
    [0, sleeveLen]
  ], 16);
  const lockCollarGeo = makeLatheProfile([
    [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.046 * S, 0], [0.042 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const plateGeoLarge = makeBumperPlateGeo(L.rPlateLarge, L.plateThick);
  const plateGeoMed = makeBumperPlateGeo(L.rPlateMed, L.plateThick * 0.88);
  const plateGeoSmall = makeBumperPlateGeo(L.rPlateSmall, L.plateThick * 0.76);
  const plateHubGeo = makeLatheProfile([
    [0, -(L.plateThick * 0.5 + 0.003 * S)],
    [0.056 * S, -(L.plateThick * 0.5 + 0.003 * S)],
    [0.056 * S, L.plateThick * 0.5 + 0.003 * S],
    [0, L.plateThick * 0.5 + 0.003 * S]
  ], 14);

  const loadSpecs = [
    { tier: 1, geo: plateGeoLarge, thick: L.plateThick, mat: matPlateA, tag: '20kg' },
    { tier: 2, geo: plateGeoMed, thick: L.plateThick * 0.88, mat: matPlateB, tag: '15kg' },
    { tier: 3, geo: plateGeoSmall, thick: L.plateThick * 0.76, mat: matPlateC, tag: '10kg' }
  ];

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sleeve = markNamedPart(makeMesh(`barbell_sleeve_${tag}`, sleeveGeo, matChrome));
    sleeve.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sleeve.position.set(sgn * L.barSleeveX, L.barY, L.barZ);
    animGroup.add(sleeve);

    let cursor = L.barSleeveX + 0.032 * S;
    for (const sp of loadSpecs) {
      if (plateLoadTier < sp.tier) continue;
      const pX = cursor + sp.thick * 0.5;
      const plate = markNamedPart(makeMesh(`barbell_plate_${sp.tag}_${tag}`, sp.geo, sp.mat));
      plate.rotation.z = -Math.PI * 0.5;
      plate.position.set(sgn * pX, L.barY, L.barZ);
      const hub = makeMesh(`barbell_hub_${sp.tag}_${tag}`, plateHubGeo, matChrome);
      hub.rotation.z = -Math.PI * 0.5;
      hub.scale.y = sp.thick / L.plateThick;
      hub.position.set(sgn * pX, L.barY, L.barZ);
      animGroup.add(plate, hub);
      cursor += sp.thick + 0.007 * S;
    }

    if (plateLoadTier >= 1) {
      const collar = makeMesh(`barbell_lock_collar_${tag}`, lockCollarGeo, matRubber);
      collar.rotation.z = -Math.PI * 0.5;
      collar.position.set(sgn * (cursor + 0.020 * S), L.barY, L.barZ);
      animGroup.add(collar);
    }
  }
  sleeveGeo.dispose(); lockCollarGeo.dispose();

  const pegLen = 0.24 * S;
  const pegGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S],
    [L.rPeg, 0.020 * S], [L.rPeg, pegLen - 0.008 * S], [L.rPeg - 0.005 * S, pegLen], [0, pegLen]
  ], 14);
  const pegBumperGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0, 0.022 * S]], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pegBaseX = sgn * (L.halfW + L.uprightThick * 0.5 - 0.008 * S);

    for (const [pTag, py, pGeo, pThick, pMat, hasSpare] of [
      ['low', 0.44 * S, plateGeoLarge, L.plateThick, matPlateA, true],
      ['high', 1.08 * S, plateGeoSmall, L.plateThick * 0.76, matPlateC, plateLoadTier >= 2]
    ]) {
      const peg = markNamedPart(makeMesh(`rack_storage_peg_${pTag}_${tag}`, pegGeo, matChrome));
      peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      peg.position.set(pegBaseX, py, L.rearPostZ);
      const bumper = makeMesh(`rack_peg_bumper_${pTag}_${tag}`, pegBumperGeo, matRubber);
      bumper.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bumper.position.set(pegBaseX + sgn * 0.016 * S, py, L.rearPostZ);
      animGroup.add(peg, bumper);

      if (hasSpare) {
        const spX = pegBaseX + sgn * (0.042 * S + pThick * 0.5);
        const sparePlate = makeMesh(`rack_stored_plate_${pTag}_${tag}`, pGeo, pMat);
        sparePlate.rotation.z = -Math.PI * 0.5;
        sparePlate.position.set(spX, py, L.rearPostZ);
        const spareHub = makeMesh(`rack_stored_hub_${pTag}_${tag}`, plateHubGeo, matChrome);
        spareHub.rotation.z = -Math.PI * 0.5;
        spareHub.scale.y = pThick / L.plateThick;
        spareHub.position.set(spX, py, L.rearPostZ);
        animGroup.add(sparePlate, spareHub);
      }
    }
  }
  pegGeo.dispose(); pegBumperGeo.dispose();
  plateGeoLarge.dispose(); plateGeoMed.dispose(); plateGeoSmall.dispose(); plateHubGeo.dispose();

  if (hasSpotterArms) {
    const armLen = 0.48 * S;
    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick - 0.008 * S, 0.068 * S, armLen, 0.008 * S, 2, L.sm));
    const armBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick + 0.020 * S, 0.20 * S, 0.032 * S, 0.006 * S, 1, L.sm));
    const armPadGeo = makeRoundedBox(L.uprightThick - 0.014 * S, 0.014 * S, armLen - 0.04 * S, 0.004 * S, 1, 2.2);
    const armStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick - 0.006 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.4));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const xPos = sgn * L.halfW;
      const bracketZ = L.frontPostZ + L.uprightThick * 0.5 + 0.006 * S;
      const armCenterZ = bracketZ + armLen * 0.5;

      const bracket = makeMesh(`rack_spotter_bracket_${tag}`, armBracketGeo, matFrame);
      bracket.position.set(xPos, L.spotterY - 0.02 * S, bracketZ);
      const beam = markNamedPart(makeMesh(`rack_spotter_arm_${tag}`, armBeamGeo, matFrame));
      beam.position.set(xPos, L.spotterY, armCenterZ);
      const pad = makeMesh(`rack_spotter_pad_${tag}`, armPadGeo, matRubber);
      pad.position.set(xPos, L.spotterY + 0.038 * S, armCenterZ);
      const stop = makeMesh(`rack_spotter_stop_${tag}`, armStopGeo, matAccent);
      stop.position.set(xPos, L.spotterY + 0.048 * S, bracketZ + armLen - 0.016 * S);
      animGroup.add(bracket, beam, pad, stop);
    }
    armBeamGeo.dispose(); armBracketGeo.dispose(); armPadGeo.dispose(); armStopGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.barY, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, 0.01 * S, 0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rackH, L.frontPostZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barbell_rack_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}