// Asset: concrete_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular Jersey concrete road barrier with forklift scuppers, steel couplers, hazard chevrons, optional flashing beacon & debris top fence.

export const meta = {
  id: 'concrete_barrier',
  name: 'Concrete Road Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'cover_barrier', 'roadblock_divider', 'customizable_colorway'],
  sceneTags: ['concrete', 'barrier', 'jersey', 'roadblock', 'construction', 'fence', 'modular', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating face for chaining barriers seamlessly',
    snap_right: 'Right 2.0m modular mating face for chaining barriers seamlessly',
    top_stack: 'Top crown anchor for stacking cones, signage, or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_yellow',
      options: ['highway_yellow', 'workzone_red', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.06
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopFence: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Workzone Barrier',
      values: { colorway: 'highway_yellow', accentColor: '', barrierHeight: 0.92, hasWarningBeacon: true, hasTopFence: false, nightMode: false }
    },
    compact_min: {
      label: 'Low Parking Curb Barrier',
      values: { colorway: 'workzone_red', accentColor: '', barrierHeight: 0.76, hasWarningBeacon: false, hasTopFence: false, nightMode: false }
    },
    grand_max: {
      label: 'Fortified Security Barrier',
      values: { colorway: 'tactical_olive', accentColor: '', barrierHeight: 1.12, hasWarningBeacon: true, hasTopFence: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Roadblock Flasher',
      values: { colorway: 'highway_yellow', accentColor: '#FF9E2C', barrierHeight: 0.98, hasWarningBeacon: true, hasTopFence: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Fenced Construction Divider',
      values: { colorway: 'workzone_red', accentColor: '#00E5FF', barrierHeight: 0.86, hasWarningBeacon: false, hasTopFence: true, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'portable_workzone_sign',
    'chainlink_security_fence',
    'steel_road_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_yellow', 'workzone_red', 'tactical_olive'], 'highway_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.76, 1.12, 0.92);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasTopFence = options.hasTopFence !== undefined ? Boolean(options.hasTopFence) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, barrierHeight, hasWarningBeacon, hasTopFence, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    highway_yellow: {
      concrete: '#8F969E', concreteDark: '#69707A', paint: '#E8B62B',
      stripeA: '#F2C029', stripeB: '#252A30', steel: '#525A66',
      rubber: '#2B3038', beacon: '#FF9E2C'
    },
    workzone_red: {
      concrete: '#989EA6', concreteDark: '#727882', paint: '#D6453A',
      stripeA: '#D93B34', stripeB: '#F2F4F7', steel: '#5B6470',
      rubber: '#2B3038', beacon: '#FF4B3E'
    },
    tactical_olive: {
      concrete: '#7D8279', concreteDark: '#5B6058', paint: '#58694C',
      stripeA: '#D4A238', stripeB: '#2E342B', steel: '#3D444C',
      rubber: '#24282E', beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const baseD = 0.62;
  const baseHalfD = baseD * 0.5;
  const midHalfD = 0.165;
  const topHalfD = 0.105;
  const footH = 0.095;
  const curbH = 0.175;
  const midH = 0.36;
  const capH = 0.036;
  const bodyTopY = barrierHeight - capH;
  const fenceH = hasTopFence ? 0.62 : 0;
  const totalH = barrierHeight + fenceH;
  const upperSlopeAngle = Math.atan2(midHalfD - topHalfD, bodyTopY - midH);
  const beaconX = 0.58;
  const beaconBaseY = barrierHeight;
  const beaconLensY = barrierHeight + 0.165;

  const L = strictLayout({
    wallW, baseD, baseHalfD, midHalfD, topHalfD,
    footH, curbH, midH, capH, bodyTopY, barrierH: barrierHeight,
    fenceH, totalH, upperSlopeAngle, beaconX, beaconBaseY, beaconLensY,
    hasWarningBeacon, hasTopFence
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matConcreteDark = makeMat('mat_barrier_concrete_dark', 'stone_mineral', {
    color: pal.concreteDark,
    roughness: 0.85,
    metalness: 0.03,
    weathering: 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matPaint = makeMat('mat_barrier_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeaconLens = makeMat('mat_barrier_beacon_lens', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_barrier_reflector', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.18,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_concrete_dark) matByName.mat_barrier_concrete_dark.color.set(p.concreteDark);
    if (matByName.mat_barrier_paint) matByName.mat_barrier_paint.color.set(p.paint);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_beacon_lens) {
      matByName.mat_barrier_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_lens, bHex, 0.24);
      setNightEmissive(matByName.mat_barrier_beacon_lens, bHex, 1.55);
    }
    if (matByName.mat_barrier_reflector) {
      matByName.mat_barrier_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_reflector, bHex, 0.12);
      setNightEmissive(matByName.mat_barrier_reflector, bHex, 1.15);
    }
  });

  const profileYZ = [
    [-L.baseHalfD, L.footH],
    [L.baseHalfD, L.footH],
    [L.baseHalfD, L.curbH],
    [L.midHalfD, L.midH],
    [L.topHalfD, L.bodyTopY],
    [-L.topHalfD, L.bodyTopY],
    [-L.midHalfD, L.midH],
    [-L.baseHalfD, L.curbH]
  ];
  const bodyGeo = makeBeveledExtrude(profileYZ, L.wallW, 0, {
    axis: 'x',
    cornerRadius: 0.015,
    cornerSegments: 2,
    bevelSegments: 0
  });
  const bodyMesh = markNamedPart(makeMesh('barrier_body', bodyGeo, matConcrete));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideFootW = 0.48;
  const centerFootW = 0.52;
  const sideFootGeo = makeRoundedBox(sideFootW, L.footH, L.baseD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  for (const sgn of [-1, 1]) {
    const foot = markNamedPart(makeMesh(`barrier_foot_${sgn > 0 ? 'l' : 'r'}`, sideFootGeo, matConcreteDark));
    foot.position.set(sgn * (L.wallW * 0.5 - sideFootW * 0.5), L.footH * 0.5, 0);
    animGroup.add(foot);
  }
  sideFootGeo.dispose();

  const centerFootGeo = makeRoundedBox(centerFootW, L.footH, L.baseD, 0.012, 1, 2.6);
  const centerFoot = markNamedPart(makeMesh('barrier_foot_c', centerFootGeo, matConcreteDark));
  centerFoot.position.set(0, L.footH * 0.5, 0);
  animGroup.add(centerFoot);
  centerFootGeo.dispose();

  const tieGeo = makeRoundedBox(1.94, 0.032, L.baseD - 0.08, 0.008, 1, 2.5);
  const tieMesh = makeMesh('barrier_core_tie', tieGeo, matConcreteDark);
  tieMesh.position.set(0, L.footH, 0);
  animGroup.add(tieMesh);
  tieGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.988, L.capH + 0.012, L.topHalfD * 2 - 0.008, 0.012, 2, 2.5));
  const capMesh = markNamedPart(makeMesh('barrier_cap_rail', capGeo, matConcreteDark));
  capMesh.position.set(0, L.bodyTopY + L.capH * 0.5 - 0.006, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.24, 0.14, 0.008, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const coupler = markNamedPart(makeMesh(`barrier_coupler_${sgn > 0 ? 'l' : 'r'}`, couplerGeo, matSteel));
    coupler.position.set(sgn * 0.976, L.midH + 0.18, 0);
    animGroup.add(coupler);
  }
  couplerGeo.dispose();

  const liftPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.11, 0.006, 1, 2.6));
  const liftHookGeo = makeTaperedTube(
    [[-0.032, -0.012, 0], [-0.030, 0.036, 0], [0, 0.056, 0], [0.030, 0.036, 0], [0.032, -0.012, 0]],
    0.011, 14, 8
  );
  for (const [tag, lx] of [['l', 0.44], ['r', -0.44]]) {
    const plate = makeMesh(`barrier_lift_plate_${tag}`, liftPlateGeo, matSteel);
    plate.position.set(lx, L.barrierH - 0.004, 0);
    animGroup.add(plate);

    const hook = markNamedPart(makeMesh(`barrier_lift_hook_${tag}`, liftHookGeo, matSteel));
    hook.position.set(lx, L.barrierH, 0);
    animGroup.add(hook);
  }
  liftPlateGeo.dispose();
  liftHookGeo.dispose();

  const bumperGeo = makeRoundedBox(0.32, 0.072, 0.032, 0.010, 1, 2.4);
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const bTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const bumper = makeMesh(`barrier_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.position.set(sx * 0.72, L.curbH * 0.5 + 0.036, sz * (L.baseHalfD + 0.004));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    const stripeW = 42;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

  const plateW = 1.24;
  const plateH = Math.min(0.24, (L.bodyTopY - L.midH) * 0.56);
  const plateD = 0.016;
  const plateMidY = L.midH + (L.bodyTopY - L.midH) * 0.52;
  const plateT = (plateMidY - L.midH) / (L.bodyTopY - L.midH);
  const plateSurfZ = L.midHalfD + (L.topHalfD - L.midHalfD) * plateT;

  const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.005, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.014, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  let boltIdx = 1;
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const plate = markNamedPart(makeMesh(`barrier_hazard_plate_${faceTag}`, hazardPlateGeo, matSteel));
    plate.position.set(0, plateMidY, sz * (plateSurfZ + plateD * 0.32));
    plate.rotation.x = -sz * L.upperSlopeAngle;
    animGroup.add(plate);

    mountSurfaceDecal(`barrier_hazard_decal_${faceTag}`, plate, matHazardDecal, [plateW * 0.94, plateH * 0.86], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: plate
    });

    for (const bx of [-plateW * 0.45, plateW * 0.45]) {
      for (const by of [-plateH * 0.34, plateH * 0.34]) {
        const bolt = makeMesh(`barrier_plate_bolt_${boltIdx++}`, boltGeo, matSteel);
        bolt.position.set(bx, by, sz * (plateD * 0.5 + 0.002));
        plate.add(bolt);
      }
    }
  }
  hazardPlateGeo.dispose();
  boltGeo.dispose();

  const reflHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.072, 0.024, 0.008, 1, 2.6));
  const reflLensGeo = makeRoundedBox(0.048, 0.048, 0.012, 0.006, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const housing = makeMesh(`barrier_reflector_housing_${tag}`, reflHousingGeo, matRubber);
    housing.position.set(sgn * 0.78, plateMidY, plateSurfZ + 0.006);
    housing.rotation.x = -L.upperSlopeAngle;
    animGroup.add(housing);

    const lens = makeMesh(`barrier_reflector_${tag}`, reflLensGeo, matReflector, false);
    lens.position.set(0, 0, 0.011);
    housing.add(lens);
  }
  reflHousingGeo.dispose();
  reflLensGeo.dispose();

  if (hasWarningBeacon) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.044, L.topHalfD * 2 + 0.028, 0.008, 1, 2.6));
    const clampMesh = markNamedPart(makeMesh('beacon_clamp', clampGeo, matSteel));
    clampMesh.position.set(L.beaconX, L.beaconBaseY - 0.008, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.095, 0.135, 0.014, 2, 2.4));
    const housingMesh = markNamedPart(makeMesh('beacon_housing', housingGeo, matPaint));
    housingMesh.position.set(L.beaconX, L.beaconBaseY + 0.052, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.056, 0.022], [0.048, 0.028], [0, 0.028]], 14);
    const collarMesh = makeMesh('beacon_collar', collarGeo, matSteel);
    collarMesh.position.set(L.beaconX, L.beaconBaseY + 0.095, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [L.beaconX, L.beaconLensY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 32, spinAxis: 'y' }
    }));

    const lensGeo = makeLatheProfile([
      [0, -0.046], [0.044, -0.046], [0.047, -0.018], [0.044, 0.016],
      [0.036, 0.040], [0.018, 0.050], [0, 0.052]
    ], 16);
    const lensMesh = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeaconLens, false));
    beaconPivot.add(lensMesh);
    lensGeo.dispose();

    const cageGeo = makeTaperedTube(
      [[-0.060, 0, 0], [-0.058, 0.092, 0], [0, 0.118, 0], [0.058, 0.092, 0], [0.060, 0, 0]],
      0.0075, 16, 6
    );
    for (let ci = 0; ci < 2; ci++) {
      const cage = makeMesh(`beacon_cage_${ci + 1}`, cageGeo, matSteel);
      cage.position.set(L.beaconX, L.beaconBaseY + 0.110, 0);
      cage.rotation.y = ci * Math.PI * 0.5;
      animGroup.add(cage);
    }
    cageGeo.dispose();
  }

  if (hasTopFence) {
    const postXs = [-0.92, 0, 0.92];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.fenceH, 0.042, 0.008, 1, 2.6));
    const clampFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.048, L.topHalfD * 2 + 0.022, 0.008, 1, 2.6));

    for (let i = 0; i < postXs.length; i++) {
      const px = postXs[i];
      const foot = makeMesh(`fence_clamp_${i + 1}`, clampFootGeo, matSteel);
      foot.position.set(px, L.barrierH - 0.006, 0);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`fence_post_${i + 1}`, postGeo, matSteel));
      post.position.set(px, L.barrierH + L.fenceH * 0.5 - 0.012, 0);
      animGroup.add(post);
    }
    postGeo.dispose();
    clampFootGeo.dispose();

    const railGeo = makeRoundedBox(1.984, 0.032, 0.032, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const [rTag, ry] of [['top', L.barrierH + L.fenceH - 0.042], ['bot', L.barrierH + 0.085]]) {
      const rail = markNamedPart(makeMesh(`fence_rail_${rTag}`, railGeo, matPaint));
      rail.position.set(0, ry, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const picketH = L.fenceH - 0.13;
    const picketGeo = makeRoundedBox(0.018, picketH, 0.018, 0.004, 1, 2.6);
    const picketXs = [-0.69, -0.46, -0.23, 0.23, 0.46, 0.69];
    for (let i = 0; i < picketXs.length; i++) {
      const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matSteel);
      picket.position.set(picketXs[i], L.barrierH + 0.085 + picketH * 0.5, 0);
      animGroup.add(picket);
    }
    picketGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_barrier_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}