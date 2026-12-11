// Asset: pvc_pipe_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pyramid-stacked bell-end PVC utility pipes on a timber dunnage crib with tension straps and optional hazard beacon.

export const meta = {
  id: 'pvc_pipe_stack',
  name: 'PVC Pipe Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['construction', 'pvc', 'pipes', 'plumbing', 'industrial', 'material', 'stack', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the strapped PVC pipe bundle for stacking small tools or fittings',
    slot_1: 'Front (+Z) center pipe bore coupling port',
    slot_2: 'Rear (-Z) center pipe bore coupling port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'utility_gray',
      options: ['utility_gray', 'drainage_orange', 'potable_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.2,
      max: 2.4,
      step: 0.1
    },
    stackRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSafetyBeacon: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Utility Gray 3-Tier Stack',
      values: { colorway: 'utility_gray', accentColor: '', pipeLength: 1.8, stackRows: 3, hasSafetyBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Blue 2-Tier Bundle',
      values: { colorway: 'potable_blue', accentColor: '', pipeLength: 1.2, stackRows: 2, hasSafetyBeacon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long Drainage 3-Tier Stack',
      values: { colorway: 'drainage_orange', accentColor: '', pipeLength: 2.4, stackRows: 3, hasSafetyBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Hazard Stack',
      values: { colorway: 'utility_gray', accentColor: '#FF9E2C', pipeLength: 1.9, stackRows: 3, hasSafetyBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Length Orange 2-Tier',
      values: { colorway: 'drainage_orange', accentColor: '#00E5FF', pipeLength: 1.5, stackRows: 2, hasSafetyBeacon: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'timber_lumber_stack',
    'rebar_steel_bundle',
    'construction_safety_cone',
    'industrial_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['utility_gray', 'drainage_orange', 'potable_blue'], 'utility_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 1.2, 2.4, 1.8);
  const stackRows = clampInt(options.stackRows, 2, 3, 3);
  const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeLength, stackRows, hasSafetyBeacon, nightMode, scale: scaleVal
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
    utility_gray:    { pipe: '#B5BFC9', pipeShade: '#9AA5B1', wood: '#9C6B3F', strap: '#E07A22', beacon: '#FF9E2C', steel: '#7A8694', rubber: '#2C3138' },
    drainage_orange: { pipe: '#D96B2B', pipeShade: '#BD561E', wood: '#8F6138', strap: '#2E3A47', beacon: '#FF9E2C', steel: '#8B97A6', rubber: '#2A2E35' },
    potable_blue:    { pipe: '#3578C6', pipeShade: '#2962A6', wood: '#A37246', strap: '#E6A82E', beacon: '#00E5FF', steel: '#95A2B0', rubber: '#2B3038' }
  };
  const pal = PALETTES[colorway] || PALETTES.utility_gray;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const pLen = pipeLength * S;
  const halfLen = pLen * 0.5;
  const rOuter = 0.088 * S;
  const rInner = rOuter * 0.80;
  const rBell = rOuter * 1.06;
  const rBellIn = rOuter * 0.90;
  const bellLen = 0.135 * S;
  const c2c = 2 * rBell + 0.008 * S;
  const rowDy = c2c * Math.sqrt(3) * 0.5;
  const bottomCount = stackRows + 1;
  const bottomSpanX = (bottomCount - 1) * c2c + 2 * rOuter;
  const skidH = 0.072 * S;
  const skidW = 0.095 * S;
  const skidLen = pLen * 0.72;
  const bunkH = 0.068 * S;
  const bunkD = 0.092 * S;
  const bunkZ = pLen * 0.28;
  const cribW = bottomSpanX + 0.30 * S;
  const yCradleTop = skidH + bunkH;
  const yRow0 = yCradleTop + rOuter - 0.003 * S;
  const yRowTop = yRow0 + (stackRows - 1) * rowDy;
  const topCount = bottomCount - (stackRows - 1);
  const topHalfCenterX = (topCount - 1) * 0.5 * c2c;
  const botHalfCenterX = (bottomCount - 1) * 0.5 * c2c;

  const L = strictLayout({
    S, pLen, halfLen, rOuter, rInner, rBell, rBellIn, bellLen,
    c2c, rowDy, bottomCount, topCount, bottomSpanX,
    skidH, skidW, skidLen, bunkH, bunkD, bunkZ, cribW,
    yCradleTop, yRow0, yRowTop, topHalfCenterX, botHalfCenterX
  });

  const matPipe = makeMat('mat_pvc_pipe', 'primary_surface', {
    color: pal.pipe,
    roughness: 0.36,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matPipeAlt = makeMat('mat_pvc_pipe_alt', 'primary_surface', {
    color: pal.pipeShade,
    roughness: 0.38,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_timber_crib', 'wood_natural', {
    color: pal.wood,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matStrap = makeMat('mat_strap_band', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRubber = makeMat('mat_rubber_gasket', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.15,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.utility_gray;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pvc_pipe) matByName.mat_pvc_pipe.color.set(p.pipe);
    if (matByName.mat_pvc_pipe_alt) matByName.mat_pvc_pipe_alt.color.set(p.pipeShade);
    if (matByName.mat_timber_crib) matByName.mat_timber_crib.color.set(p.wood);
    if (matByName.mat_strap_band) matByName.mat_strap_band.color.set(p.strap);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rubber_gasket) matByName.mat_rubber_gasket.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.15);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
  });

  // 1. Timber Dunnage Crib (2 longitudinal skids + 2 transverse bunks + 4 side wedge chocks + steel corner plates)
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.008 * S, 2, 2.35);
  const skidX = L.cribW * 0.5 - 0.13 * S;
  for (const [si, sx] of [-skidX, skidX].entries()) {
    const skid = markNamedPart(makeMesh(`crib_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const bunkGeo = makeRoundedBox(L.cribW, L.bunkH, L.bunkD, 0.008 * S, 2, 2.35);
  let frontBunkMesh = null;
  let rearBunkMesh = null;
  for (const [bi, bz] of [L.bunkZ, -L.bunkZ].entries()) {
    const bunk = markNamedPart(makeMesh(`crib_bunk_${bi === 0 ? 'front' : 'rear'}`, bunkGeo, matWood));
    bunk.position.set(0, L.skidH + L.bunkH * 0.5, bz);
    animGroup.add(bunk);
    if (bi === 0) frontBunkMesh = bunk;
    else rearBunkMesh = bunk;
  }
  bunkGeo.dispose();

  const chockW = 0.075 * S;
  const chockH = 0.068 * S;
  const chockPts = [
    [0, 0],
    [chockW, 0],
    [chockW, chockH * 0.85],
    [chockW * 0.18, chockH * 0.30]
  ];
  const chockGeo = makeBeveledExtrude(chockPts, L.bunkD * 0.86, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bunkH + 0.012 * S, L.bunkD + 0.016 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const [zi, bz] of [L.bunkZ, -L.bunkZ].entries()) {
    const zTag = zi === 0 ? 'f' : 'b';
    for (const [xi, sgn] of [-1, 1].entries()) {
      const xTag = xi === 0 ? 'r' : 'l';
      const chock = makeMesh(`crib_chock_${xTag}_${zTag}`, chockGeo, matRubber);
      chock.position.set(sgn * (L.botHalfCenterX + L.rOuter - 0.004 * S), L.yCradleTop - 0.002 * S, bz);
      if (sgn < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const plate = makeMesh(`crib_bracket_${xTag}_${zTag}`, plateGeo, matSteel);
      plate.position.set(sgn * (L.cribW * 0.5 - 0.014 * S), L.skidH + L.bunkH * 0.5, bz);
      animGroup.add(plate);

      const rivet = makeMesh(`crib_rivet_${xTag}_${zTag}`, rivetGeo, matSteel);
      rivet.position.set(sgn * (L.cribW * 0.5 - 0.014 * S), L.skidH + L.bunkH * 0.5, bz + (zi === 0 ? 1 : -1) * (L.bunkD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  chockGeo.dispose();
  plateGeo.dispose();
  rivetGeo.dispose();

  // 2. Hollow Bell-End PVC Pipes (Hexagonal Pyramid Stack, Alternating Bell Orientation)
  const pipeProfile = [
    [L.rInner + 0.004 * S, -L.halfLen],
    [L.rOuter, -L.halfLen + 0.012 * S],
    [L.rOuter, L.halfLen - L.bellLen - 0.026 * S],
    [L.rBell, L.halfLen - L.bellLen],
    [L.rBell, L.halfLen - 0.008 * S],
    [L.rBell - 0.005 * S, L.halfLen],
    [L.rBellIn, L.halfLen],
    [L.rBellIn, L.halfLen - L.bellLen + 0.014 * S],
    [L.rInner, L.halfLen - L.bellLen - 0.020 * S],
    [L.rInner, -L.halfLen + 0.008 * S],
    [L.rInner + 0.004 * S, -L.halfLen]
  ];
  const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(18, 12), null, 38);
  const gasketGeo = new THREE.TorusGeometry(L.rBellIn - 0.003 * S, 0.0065 * S, 8, lodSeg(14, 10));

  let pipeIdx = 0;
  for (let row = 0; row < stackRows; row++) {
    const count = L.bottomCount - row;
    const py = L.yRow0 + row * L.rowDy;
    for (let col = 0; col < count; col++) {
      pipeIdx++;
      const px = (col - (count - 1) * 0.5) * L.c2c;
      const bellDir = (row + col) % 2 === 0 ? 1 : -1;
      const useAlt = (row + col) % 2 === 1;
      const pipeMesh = markNamedPart(makeMesh(`pvc_pipe_r${row + 1}_c${col + 1}`, pipeGeo, useAlt ? matPipeAlt : matPipe));
      pipeMesh.position.set(px, py, 0);
      pipeMesh.rotation.x = bellDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(pipeMesh);

      const gasket = makeMesh(`pvc_gasket_${pipeIdx}`, gasketGeo, matRubber);
      gasket.position.set(px, py, bellDir * (L.halfLen - 0.028 * S));
      animGroup.add(gasket);
    }
  }
  pipeGeo.dispose();
  gasketGeo.dispose();

  // 3. Perimeter Ratchet Tension Straps & Steel Buckles
  const strapPad = 0.012 * S;
  const yStrapBot = L.skidH - 0.010 * S;
  const strapPtsLocal = [
    [-L.botHalfCenterX - L.rOuter * 0.85, yStrapBot, 0],
    [L.botHalfCenterX + L.rOuter * 0.85, yStrapBot, 0],
    [L.botHalfCenterX + L.rOuter + strapPad, L.yRow0 - L.rOuter * 0.18, 0],
    [L.topHalfCenterX + L.rOuter + strapPad, L.yRowTop + L.rOuter * 0.45, 0],
    [L.topHalfCenterX + L.rOuter * 0.30, L.yRowTop + L.rOuter + strapPad, 0],
    [-L.topHalfCenterX - L.rOuter * 0.30, L.yRowTop + L.rOuter + strapPad, 0],
    [-L.topHalfCenterX - L.rOuter - strapPad, L.yRowTop + L.rOuter * 0.45, 0],
    [-L.botHalfCenterX - L.rOuter - strapPad, L.yRow0 - L.rOuter * 0.18, 0]
  ];
  const strapGeo = makeTaperedTube(strapPtsLocal, 0.018 * S, {
    closed: true,
    profile: 'strap',
    aspect: 0.32,
    normalHint: [0, 0, 1],
    tubularSeg: lodSeg(36, 24),
    radialSeg: 6
  });
  const ratchetBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const ratchetHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.072 * S, 0.042 * S, 0.006 * S, 1, 2.8));

  const slopeDx = L.botHalfCenterX - L.topHalfCenterX;
  const slopeDy = L.yRowTop - L.yRow0;
  const slopeAng = Math.atan2(slopeDx, Math.max(0.001, slopeDy));
  const ratchetX = (L.botHalfCenterX + L.topHalfCenterX) * 0.5 + L.rOuter + strapPad + 0.016 * S;
  const ratchetY = (L.yRow0 + L.yRowTop) * 0.5 + L.rOuter * 0.15;

  for (const [si, sz] of [L.bunkZ, -L.bunkZ].entries()) {
    const strap = markNamedPart(makeMesh(`tension_strap_${si === 0 ? 'front' : 'rear'}`, strapGeo, matStrap));
    strap.position.set(0, 0, sz);
    animGroup.add(strap);

    const buckle = makeMesh(`ratchet_buckle_${si === 0 ? 'front' : 'rear'}`, ratchetBodyGeo, matSteel);
    buckle.position.set(ratchetX, ratchetY, sz);
    buckle.rotation.z = slopeAng;
    animGroup.add(buckle);

    const handle = makeMesh(`ratchet_handle_${si === 0 ? 'front' : 'rear'}`, ratchetHandleGeo, matRubber);
    handle.position.set(ratchetX + 0.022 * S, ratchetY + 0.022 * S, sz);
    handle.rotation.z = slopeAng - 0.35;
    animGroup.add(handle);
  }
  strapGeo.dispose();
  ratchetBodyGeo.dispose();
  ratchetHandleGeo.dispose();

  // 4. Industrial Spec & Hazard Stencil Decals (Front & Rear Bunks)
  const matSpecDecal = makeCanvasDecal('mat_pvc_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PVC-U SCH 40 · DN160', w * 0.5, h * 0.5, w - 36);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('crib_front_spec_stencil', frontBunkMesh, matSpecDecal, [0.34 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_pvc_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    for (let x = -h; x < w + h; x += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 28, h);
      ctx2d.lineTo(x + 28 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('crib_rear_hazard_stencil', rearBunkMesh, matHazardDecal, [0.38 * S, 0.048 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Site Safety Beacon & Spare 90-Degree PVC Elbow (Asymmetric Hero Detail)
  if (hasSafetyBeacon) {
    const beaconX = L.cribW * 0.5 - 0.046 * S;
    const beaconZ = L.bunkZ;

    const beaconPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const beaconPost = markNamedPart(makeMesh('safety_beacon_post', beaconPostGeo, matSteel));
    beaconPost.position.set(beaconX, L.yCradleTop + 0.064 * S, beaconZ);
    animGroup.add(beaconPost);
    beaconPostGeo.dispose();

    const beaconBaseGeo = makeRoundedBox(0.068 * S, 0.046 * S, 0.068 * S, 0.010 * S, 2, 2.4);
    const beaconBase = makeMesh('safety_beacon_housing', beaconBaseGeo, matRubber);
    beaconBase.position.set(beaconX, L.yCradleTop + 0.148 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.048 * S, 10);
    const beaconCore = markNamedPart(makeMesh('safety_beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(beaconX, L.yCradleTop + 0.194 * S, beaconZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const lensProfile = [
      [0.028 * S, 0],
      [0.030 * S, 0.048 * S],
      [0.022 * S, 0.064 * S],
      [0, 0.068 * S]
    ];
    const lensGeo = makeLatheProfile(lensProfile, lodSeg(16, 10), null, 35);
    const beaconLens = makeMesh('safety_beacon_lens', lensGeo, matBeaconGlass, false);
    beaconLens.position.set(beaconX, L.yCradleTop + 0.168 * S, beaconZ);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const elbowPts = [
      [0, 0, 0],
      [0, 0.055 * S, 0],
      [-0.020 * S, 0.095 * S, 0.015 * S],
      [-0.068 * S, 0.105 * S, 0.035 * S]
    ];
    const elbowGeo = makeTaperedTube(elbowPts, [0.036 * S, 0.032 * S, 0.032 * S, 0.036 * S], {
      tubularSeg: 14,
      radialSeg: lodSeg(12, 8),
      capEnds: true
    });
    const spareElbow = markNamedPart(makeMesh('spare_pvc_elbow', elbowGeo, matPipe));
    spareElbow.position.set(-(L.cribW * 0.5 - 0.048 * S), L.yCradleTop - 0.002 * S, L.bunkZ);
    animGroup.add(spareElbow);
    elbowGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.yRowTop + L.rOuter + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.yRow0, L.halfLen], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.yRow0, -L.halfLen], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pvc_pipe_stack',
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