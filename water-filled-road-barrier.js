// Asset: water_filled_road_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Blow-molded HDPE Jersey barrier with forklift slots, fill cap, drain plug, interlocks, beacon & fence topper.

export const meta = {
  id: 'water_filled_road_barrier',
  name: 'Water-Filled Road Barrier',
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
  affordances: ['modular_2m_snap', 'traffic_control', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['road', 'barrier', 'traffic', 'construction', 'boundary', 'fence', 'hazard', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m interlocking mating seam (-X) for chaining road barriers',
    snap_right: 'Right 2.0m interlocking mating seam (+X) for chaining road barriers',
    top_stack: 'Top crown center mount for optional signage, lamps, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_red', 'highway_yellow', 'municipal_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.04,
      step: 0.04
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
      label: 'Highway Safety Barrier',
      values: { colorway: 'safety_orange', accentColor: '', barrierHeight: 0.86, hasWarningBeacon: true, hasTopFence: false, nightMode: false }
    },
    compact_min: {
      label: 'Low Profile Curb Barrier',
      values: { colorway: 'municipal_white', accentColor: '', barrierHeight: 0.68, hasWarningBeacon: false, hasTopFence: false, nightMode: false }
    },
    grand_max: {
      label: 'Full Construction Barricade',
      values: { colorway: 'hazard_red', accentColor: '', barrierHeight: 1.04, hasWarningBeacon: true, hasTopFence: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Roadwork Beacon',
      values: { colorway: 'highway_yellow', accentColor: '#FF9E2C', barrierHeight: 0.92, hasWarningBeacon: true, hasTopFence: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Fenced Workzone Divider',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', barrierHeight: 0.80, hasWarningBeacon: false, hasTopFence: true, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'collapsible_road_barricade',
    'portable_workzone_floodlight',
    'modular_chainlink_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_red', 'highway_yellow', 'municipal_white'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.68, 1.04, 0.86);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasTopFence = options.hasTopFence !== undefined ? Boolean(options.hasTopFence) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasWarningBeacon, hasTopFence, nightMode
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
    safety_orange:   { hdpe: '#F25C19', trim: '#2E343D', steel: '#B8C4D0', rubber: '#24282E', beacon: '#FF9E2C', stripeA: '#FFFFFF', stripeB: '#D9363E' },
    hazard_red:      { hdpe: '#D9363E', trim: '#2A2F38', steel: '#B8C4D0', rubber: '#22262C', beacon: '#FF9E2C', stripeA: '#FFFFFF', stripeB: '#C92A32' },
    highway_yellow:  { hdpe: '#EAB308', trim: '#2B3038', steel: '#B0BCC8', rubber: '#23272D', beacon: '#FF9E2C', stripeA: '#F5C400', stripeB: '#1E232A' },
    municipal_white: { hdpe: '#E6ECF2', trim: '#363E4A', steel: '#B8C4D0', rubber: '#262B32', beacon: '#00E5FF', stripeA: '#FFFFFF', stripeB: '#E03B3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const barrierH = barrierHeight;
  const padH = 0.016;
  const skidH = 0.098;
  const baseD = 0.50;
  const baseHalfD = baseD * 0.5;
  const midHalfD = 0.165;
  const topHalfD = 0.105;
  const yBot = skidH - 0.010;
  const yCurb = skidH + 0.095;
  const ySlope = skidH + (barrierH - skidH) * 0.36;
  const yNeck = barrierH - 0.068;
  const fenceH = 0.76;
  const panelY = ySlope + (yNeck - ySlope) * 0.54;
  const rCap = 0.064;
  const rPin = 0.018;
  const rPost = 0.018;
  const rBeacon = 0.058;

  const L = strictLayout({
    wallW, barrierH, padH, skidH, baseD, baseHalfD, midHalfD, topHalfD,
    yBot, yCurb, ySlope, yNeck, fenceH, panelY,
    rCap, rPin, rPost, rBeacon,
    hasWarningBeacon, hasTopFence
  });

  const matHdpe = makeMat('mat_barrier_hdpe', 'primary_surface', {
    color: pal.hdpe, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.38,
    aoYRange: [0, L.barrierH], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.05, aoYRange: [0, L.barrierH]
  });
  const matRubber = makeMat('mat_barrier_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoYRange: [0, L.skidH]
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSolar = makeMat('mat_barrier_solar', 'glass_clear', {
    color: '#1E3A5F', roughness: 0.10, metalness: 0.38
  });
  const matBeacon = makeMat('mat_barrier_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeB;
    const stripeW = 46;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + stripeW, h);
      ctx2d.lineTo(sx + stripeW + h * 0.65, 0);
      ctx2d.lineTo(sx + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.90)';
    ctx2d.fillRect(w * 0.27, h * 0.24, w * 0.46, h * 0.52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.42);
  }, {
    width: 512, height: 128, roughness: 0.26, metalness: 0.12, transparent: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.stripeA, nightEmissiveIntensity: 0.28
  });

  const matTopLabelDecal = makeCanvasDecal('mat_barrier_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WATER FILL 180L', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_hdpe) matByName.mat_barrier_hdpe.color.set(p.hdpe);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_beacon_lens) {
      matByName.mat_barrier_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_beacon_lens, bHex, 1.65);
    }
    if (matByName.mat_barrier_chevron_decal) {
      setDayEmissive(matByName.mat_barrier_chevron_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_barrier_chevron_decal, p.stripeA, 0.28);
    }
  });

  // 1. Primary Jersey Barrier HDPE Hull (exact 2.000m flat mating faces along X)
  const jerseyProfile2D = [
    [-L.baseHalfD, L.yBot],
    [ L.baseHalfD, L.yBot],
    [ L.baseHalfD, L.yCurb],
    [ L.midHalfD,  L.ySlope],
    [ L.topHalfD,  L.yNeck],
    [ L.topHalfD * 0.72, L.barrierH],
    [-L.topHalfD * 0.72, L.barrierH],
    [-L.topHalfD,  L.yNeck],
    [-L.midHalfD,  L.ySlope],
    [-L.baseHalfD, L.yCurb]
  ];
  const hullGeo = makeBeveledExtrude(jerseyProfile2D, L.wallW, 0, {
    axis: 'x', cornerRadius: 0.026, cornerSegments: 3, bevelDepth: 0, bevelSegments: 0
  });
  const hullMesh = markNamedPart(makeMesh('barrier_hull_main', hullGeo, matHdpe));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 2. Base Skids & Rubber Anti-Slip Feet (creates 2 physical forklift pass-through tunnels)
  const skidSpecs = [
    ['l', -0.768, 0.456],
    ['c',  0.000, 0.480],
    ['r',  0.768, 0.456]
  ];
  for (const [tag, sx, sw] of skidSpecs) {
    const skidGeo = makeRoundedBox(sw, L.skidH, L.baseD - 0.012, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const skid = markNamedPart(makeMesh(`barrier_base_skid_${tag}`, skidGeo, matHdpe));
    skid.position.set(sx, L.padH - 0.006 + L.skidH * 0.5, 0);
    animGroup.add(skid);
    skidGeo.dispose();
  }

  const padGeo = makeRoundedBox(0.20, L.padH, L.baseD - 0.06, 0.006, 1, 2.4);
  for (const [pi, px] of [[1, -0.82], [2, -0.14], [3, 0.14], [4, 0.82]]) {
    const pad = makeMesh(`barrier_rubber_foot_${pi}`, padGeo, matRubber);
    pad.position.set(px, L.padH * 0.5, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 3. Structural Vertical Stiffening Ribs (front & back 4-view detail)
  const ribH = (L.yNeck - L.yCurb) * 0.84;
  const ribCenterY = L.yCurb + (L.yNeck - L.yCurb) * 0.50;
  const ribSlopeAng = Math.atan2(L.baseHalfD - L.topHalfD, L.yNeck - L.yCurb);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, ribH, 0.042, 0.010, 1, 2.4));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [ri, rx] of [[1, -0.80], [2, -0.36], [3, 0.36], [4, 0.80]]) {
      const rib = makeMesh(`barrier_rib_${faceTag}_${ri}`, ribGeo, matHdpe);
      rib.position.set(rx, ribCenterY, sz * (L.midHalfD - 0.004));
      rib.rotation.x = -sz * ribSlopeAng;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 4. Reflective Hazard Signboard Plates & High-Vis Chevron Decals (Front & Back)
  const plateW = 1.12;
  const plateH = Math.min(0.17, (L.yNeck - L.ySlope) * 0.58);
  const plateD = 0.032;
  const plateZ = L.topHalfD + (L.midHalfD - L.topHalfD) * 0.42;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008, 1, 2.5));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const plate = markNamedPart(makeMesh(`barrier_reflector_plate_${tag}`, plateGeo, matTrim));
    plate.position.set(0, L.panelY, sz * plateZ);
    animGroup.add(plate);
    mountSurfaceDecal(`barrier_chevron_${tag}`, plate, matChevronDecal, [plateW - 0.04, plateH - 0.026], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  plateGeo.dispose();

  // 5. Asymmetric Top Water Fill Cap (left shoulder) & Molded Fill Label (top-down detail)
  const fillX = -0.46;
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCap * 1.18, 0], [L.rCap * 1.12, 0.022], [L.rCap * 0.96, 0.036], [0, 0.036]
  ], 16);
  const fillCollar = markNamedPart(makeMesh('barrier_fill_collar', collarGeo, matHdpe));
  fillCollar.position.set(fillX, L.barrierH - 0.012, 0);
  animGroup.add(fillCollar);
  collarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCap * 1.05, 0], [L.rCap * 1.05, 0.028], [L.rCap * 0.92, 0.042], [0, 0.042]
  ], 16));
  const fillCap = markNamedPart(makeMesh('barrier_fill_cap', capGeo, matTrim));
  fillCap.position.set(fillX, L.barrierH + 0.016, 0);
  animGroup.add(fillCap);
  capGeo.dispose();

  const lugGeo = makeRoundedBox(0.016, 0.024, 0.024, 0.004, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const ang = (li * Math.PI) * 0.5;
    const lug = makeMesh(`barrier_fill_lug_${li + 1}`, lugGeo, matTrim);
    lug.position.set(fillX + Math.cos(ang) * (L.rCap * 0.96), L.barrierH + 0.032, Math.sin(ang) * (L.rCap * 0.96));
    lug.rotation.y = -ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const topBossGeo = makeRoundedBox(0.30, 0.018, 0.11, 0.006, 1, 2.5);
  const topBoss = markNamedPart(makeMesh('barrier_top_label_boss', topBossGeo, matTrim));
  topBoss.position.set(-0.08, L.barrierH - 0.002, 0);
  animGroup.add(topBoss);
  topBossGeo.dispose();
  mountSurfaceDecal('barrier_top_label', topBoss, matTopLabelDecal, [0.27, 0.088], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Lower Right Water Drain Plug Boss & Threaded Plug
  const drainX = 0.62;
  const drainY = L.skidH + 0.052;
  const drainBossGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.040, 0.022], [0.032, 0.028], [0, 0.028]
  ], 12);
  const drainBoss = markNamedPart(makeMesh('barrier_drain_boss', drainBossGeo, matHdpe));
  drainBoss.rotation.x = Math.PI * 0.5;
  drainBoss.position.set(drainX, drainY, L.baseHalfD - 0.012);
  animGroup.add(drainBoss);
  drainBossGeo.dispose();

  const drainPlugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.024, 0.024, 0.026, 6)));
  const drainPlug = markNamedPart(makeMesh('barrier_drain_plug', drainPlugGeo, matTrim));
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(drainX, drainY, L.baseHalfD + 0.014);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 7. Side Molded Carry Handles (Upper Shoulders, Front & Back)
  const handleBarGeo = makeRoundedBox(0.14, 0.024, 0.034, 0.008, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const hBar = makeMesh(`barrier_handle_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, handleBarGeo, matTrim);
      hBar.position.set(sx * 0.72, L.yNeck - 0.018, sz * (L.topHalfD + 0.006));
      animGroup.add(hBar);
    }
  }
  handleBarGeo.dispose();

  // 8. Galvanized Steel Interlocking Pin (Left -X) & Clevis Rings (Right +X), strictly inboard |x| <= 0.992m
  const pinX = -0.968;
  const clevisX = 0.968;
  const lockMidY = L.yCurb + (L.yNeck - L.yCurb) * 0.44;
  const pinBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.036, 0.095, 0.006, 1, 2.6));
  for (const [bi, by] of [[1, lockMidY - 0.11], [2, lockMidY + 0.11]]) {
    const brL = makeMesh(`barrier_pin_bracket_l_${bi}`, pinBracketGeo, matSteel);
    brL.position.set(pinX, by, 0);
    animGroup.add(brL);

    const brR = makeMesh(`barrier_clevis_ring_r_${bi}`, pinBracketGeo, matSteel);
    brR.position.set(clevisX, by, 0);
    animGroup.add(brR);
  }
  pinBracketGeo.dispose();

  const pinRodGeo = makeLatheProfile([
    [0, 0], [L.rPin, 0], [L.rPin, 0.30], [L.rPin * 1.45, 0.31], [L.rPin * 1.45, 0.34], [0, 0.34]
  ], 10);
  const pinRod = markNamedPart(makeMesh('barrier_interlock_pin_l', pinRodGeo, matSteel));
  pinRod.position.set(pinX, lockMidY - 0.15, 0);
  animGroup.add(pinRod);
  pinRodGeo.dispose();

  // 9. Optional Galvanized Steel Anti-Climb Fence Topper (structure knob)
  if (L.hasTopFence) {
    const sleeveGeo = makeRoundedBox(0.072, 0.056, 0.072, 0.008, 1, 2.5);
    const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.fenceH, 10);
    const postXs = [-0.86, 0.0, 0.86];
    for (let pi = 0; pi < postXs.length; pi++) {
      const px = postXs[pi];
      const sleeve = makeMesh(`fence_sleeve_${pi + 1}`, sleeveGeo, matTrim);
      sleeve.position.set(px, L.barrierH + 0.012, 0);
      animGroup.add(sleeve);

      const post = markNamedPart(makeMesh(`fence_post_${pi + 1}`, postGeo, matSteel));
      post.position.set(px, L.barrierH + L.fenceH * 0.5, 0);
      animGroup.add(post);
    }
    sleeveGeo.dispose();
    postGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.032, 0.032, 0.006, 1, 2.6));
    const railBot = markNamedPart(makeMesh('fence_rail_bot', railGeo, matSteel));
    railBot.position.set(0, L.barrierH + 0.11, 0);
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matSteel));
    railTop.position.set(0, L.barrierH + L.fenceH - 0.03, 0);
    animGroup.add(railBot, railTop);
    railGeo.dispose();

    const picketH = L.fenceH - 0.14;
    const picketGeo = new THREE.CylinderGeometry(0.009, 0.009, picketH, 8);
    const picketXs = [-0.66, -0.44, -0.22, 0.22, 0.44, 0.66];
    for (let ki = 0; ki < picketXs.length; ki++) {
      const picket = makeMesh(`fence_picket_${ki + 1}`, picketGeo, matSteel);
      picket.position.set(picketXs[ki], L.barrierH + 0.11 + picketH * 0.5, 0);
      animGroup.add(picket);
    }
    picketGeo.dispose();

    makeStrutBetween('fence_brace_l', [-0.84, L.barrierH + 0.12, 0], [-0.02, L.barrierH + L.fenceH - 0.04, 0], 0.010, matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
    makeStrutBetween('fence_brace_r', [0.02, L.barrierH + 0.12, 0], [0.84, L.barrierH + L.fenceH - 0.04, 0], 0.010, matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
  }

  // 10. Optional Solar Flashing Warning Beacon (structure knob; mounts on right post if fence is active)
  if (L.hasWarningBeacon) {
    const beaconX = L.hasTopFence ? 0.86 : 0.52;
    const beaconBaseY = L.hasTopFence ? (L.barrierH + L.fenceH - 0.012) : (L.barrierH - 0.012);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.048, 0.11, 0.010, 1, 2.5));
    const bClamp = markNamedPart(makeMesh('beacon_base_clamp', clampGeo, matTrim));
    bClamp.position.set(beaconX, beaconBaseY + 0.024, 0);
    animGroup.add(bClamp);
    clampGeo.dispose();

    const housingGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.16, 0], [L.rBeacon * 1.12, 0.042], [L.rBeacon * 0.96, 0.056], [0, 0.056]
    ], 14);
    const bHousing = markNamedPart(makeMesh('beacon_housing', housingGeo, matTrim));
    bHousing.position.set(beaconX, beaconBaseY + 0.042, 0);
    animGroup.add(bHousing);
    housingGeo.dispose();

    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.082], [L.rBeacon * 0.78, 0.105], [0, 0.105]
    ], 10)));
    const bLens = markNamedPart(makeMesh('beacon_lens_dome', lensGeo, matBeacon, false));
    bLens.position.set(beaconX, beaconBaseY + 0.092, 0);
    animGroup.add(bLens);
    lensGeo.dispose();

    const solarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.80, 0], [L.rBeacon * 0.74, 0.018], [0, 0.018]
    ], 10);
    const bSolar = makeMesh('beacon_solar_cap', solarGeo, matSolar);
    bSolar.position.set(beaconX, beaconBaseY + 0.194, 0);
    animGroup.add(bSolar);
    solarGeo.dispose();

    const guardGeo = makeRoundedBox(0.014, 0.115, 0.018, 0.004, 1, 2.5);
    for (const sx of [-1, 1]) {
      const guard = makeMesh(`beacon_guard_${sx > 0 ? 'r' : 'l'}`, guardGeo, matSteel);
      guard.position.set(beaconX + sx * (L.rBeacon + 0.004), beaconBaseY + 0.140, 0);
      animGroup.add(guard);
    }
    guardGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barrierH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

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