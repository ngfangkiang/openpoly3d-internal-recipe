// Asset: plastic_jersey_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'plastic_jersey_barrier',
  name: 'Plastic Jersey Barrier',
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
  affordances: ['modular_2m_snap', 'traffic_blocker', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['barrier', 'jersey', 'roadwork', 'construction', 'boundary', 'fence', 'traffic', 'safety', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left interlocking lug mating face at x = -1.0m',
    snap_right: 'Right interlocking lug mating face at x = +1.0m',
    top_stack: 'Top crown center for mounting portable signs or warning lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'high_vis_white', 'hazard_yellow', 'tactical_slate']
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
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    hasWarningBeacons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopFencePanel: {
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
      label: 'Safety Orange Roadwork Barrier',
      values: { colorway: 'safety_orange', accentColor: '', barrierHeight: 0.92, hasWarningBeacons: true, hasTopFencePanel: false, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare White Barrier',
      values: { colorway: 'high_vis_white', accentColor: '', barrierHeight: 0.80, hasWarningBeacons: false, hasTopFencePanel: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Fenced Hazard Barrier',
      values: { colorway: 'hazard_yellow', accentColor: '', barrierHeight: 1.10, hasWarningBeacons: true, hasTopFencePanel: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Roadwork Beacon Barrier',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', barrierHeight: 0.95, hasWarningBeacons: true, hasTopFencePanel: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tactical Screened Barrier',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrierHeight: 0.85, hasWarningBeacons: false, hasTopFencePanel: true, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_cone_set',
    'galvanized_chain_link_fence',
    'concrete_jersey_barrier',
    'portable_roadwork_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'high_vis_white', 'hazard_yellow', 'tactical_slate'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.80, 1.15, 0.92);
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const hasTopFencePanel = options.hasTopFencePanel !== undefined ? Boolean(options.hasTopFencePanel) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasWarningBeacons, hasTopFencePanel, nightMode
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
    safety_orange:  { body: '#E85A1C', trim: '#2E343D', steel: '#B4C0CC', reflectA: '#F5F7FA', reflectB: '#D92B2B', beacon: '#FF9E2C' },
    high_vis_white: { body: '#EAEFF4', trim: '#323842', steel: '#B0BCC8', reflectA: '#D92B2B', reflectB: '#FFFFFF', beacon: '#FF9E2C' },
    hazard_yellow:  { body: '#EAB320', trim: '#282C34', steel: '#A8B5C2', reflectA: '#1E2228', reflectB: '#F5C424', beacon: '#FF8C1A' },
    tactical_slate: { body: '#49525E', trim: '#252A32', steel: '#95A2B0', reflectA: '#E6EEF5', reflectB: '#2F6FD6', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const upperSlopeRad = Math.atan2(0.060, barrierHeight - 0.28);
  const L = strictLayout({
    totalW: 2.0,
    shellHalfW: 0.94,
    barrierH: barrierHeight,
    baseHalfD: 0.27,
    curbH: 0.09,
    toeTopH: 0.28,
    toeHalfD: 0.155,
    topHalfD: 0.095,
    upperSlopeRad,
    fenceH: 0.62,
    smoothness: roleProfile.smoothness || 2.45
  });

  const evalUpperWallZ = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.toeTopH) / (L.barrierH - L.toeTopH)));
    return L.toeHalfD - (L.toeHalfD - L.topHalfD) * t;
  };

  const matBody = makeMat('mat_barrier_hdpe', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.02,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.22,
    weathering: 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    aoYRange: [0, L.barrierH]
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matReflect = makeMat('mat_barrier_reflect', 'secondary_trim', {
    color: pal.reflectA,
    roughness: 0.16,
    metalness: 0.12,
    emissive: pal.reflectA,
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.reflectA,
    nightEmissiveIntensity: 0.42
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSolar = makeMat('mat_solar_cell', 'glass_clear', {
    color: '#1A2B45',
    roughness: 0.12,
    metalness: 0.32
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_hdpe) matByName.mat_barrier_hdpe.color.set(p.body);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_reflect) {
      matByName.mat_barrier_reflect.color.set(p.reflectA);
      setDayEmissive(matByName.mat_barrier_reflect, '#000000', 0.0);
      setNightEmissive(matByName.mat_barrier_reflect, p.reflectA, 0.42);
    }
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.65);
    }
  });

  const profile2D = [
    [-L.baseHalfD, 0.0],
    [L.baseHalfD, 0.0],
    [L.baseHalfD, L.curbH],
    [L.toeHalfD, L.toeTopH],
    [L.topHalfD, L.barrierH],
    [-L.topHalfD, L.barrierH],
    [-L.toeHalfD, L.toeTopH],
    [-L.baseHalfD, L.curbH]
  ];
  const shellBevel = 0.014;
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    profile2D,
    L.shellHalfW * 2 - shellBevel * 2,
    shellBevel,
    { axis: 'x', cornerRadius: 0.018, bevelDepth: shellBevel, bevelSegments: 2 }
  ));
  const shellMesh = markNamedPart(makeMesh('barrier_shell_main', shellGeo, matBody));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const endCollarW = 0.072;
  const endCollarH = L.barrierH * 0.86;
  const endCollarGeo = makeRoundedBox(endCollarW, endCollarH, 0.23, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
  const baseRunnerW = 0.076;
  const baseRunnerGeo = makeRoundedBox(baseRunnerW, 0.13, L.baseHalfD * 1.88, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const collar = markNamedPart(makeMesh(`barrier_end_collar_${tag}`, endCollarGeo, matBody));
    collar.position.set(sgn * (1.0 - endCollarW * 0.5), endCollarH * 0.5 + 0.04, 0);
    animGroup.add(collar);

    const runner = markNamedPart(makeMesh(`barrier_base_runner_${tag}`, baseRunnerGeo, matBody));
    runner.position.set(sgn * (1.0 - baseRunnerW * 0.5), 0.065, 0);
    animGroup.add(runner);
  }
  endCollarGeo.dispose();
  baseRunnerGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.018, 0.015], [0.018, L.barrierH * 0.62], [0.028, L.barrierH * 0.64], [0.028, L.barrierH * 0.68], [0, L.barrierH * 0.68]
  ], 12);
  const couplingPin = markNamedPart(makeMesh('barrier_coupling_pin_l', pinGeo, matSteel));
  couplingPin.position.set(0.962, 0.12, 0);
  animGroup.add(couplingPin);
  pinGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.052, 0.088, 0.010, 1, 2.6));
  for (const [li, ly] of [[1, 0.24], [2, L.barrierH * 0.68]]) {
    const lugL = makeMesh(`barrier_lug_l_${li}`, lugGeo, matTrim);
    lugL.position.set(0.962, ly, 0);
    const lugR = makeMesh(`barrier_lug_r_${li}`, lugGeo, matTrim);
    lugR.position.set(-0.962, ly, 0);
    animGroup.add(lugL, lugR);
  }
  lugGeo.dispose();

  const footPadGeo = makeRoundedBox(0.24, 0.024, 0.12, 0.008, 1, 2.5);
  for (const [fx, fz, tag] of [[-0.68, 0.19, 'fl'], [0.68, 0.19, 'fr'], [-0.68, -0.19, 'bl'], [0.68, -0.19, 'br']]) {
    const pad = makeMesh(`barrier_foot_pad_${tag}`, footPadGeo, matTrim);
    pad.position.set(fx, 0.012, fz);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const forkPocketGeo = makeRecessedPanel(0.28, 0.068, 0.028, 0.016, 0.010, 0.004, { upAxis: '+z' });
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [pi, px] of [[1, -0.44], [2, 0.44]]) {
      const pocket = makeMesh(`barrier_forklift_slot_${faceTag}_${pi}`, forkPocketGeo, matTrim);
      pocket.position.set(px, 0.044, sz * (L.baseHalfD + 0.002));
      if (sz < 0) pocket.rotation.y = Math.PI;
      animGroup.add(pocket);
    }
  }
  forkPocketGeo.dispose();

  const ribH = (L.barrierH - L.toeTopH) * 0.82;
  const ribY = L.toeTopH + (L.barrierH - L.toeTopH) * 0.48;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, ribH, 0.044, 0.012, 1, 2.5));
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [ri, rx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
      const rib = makeMesh(`barrier_stiffener_rib_${faceTag}_${ri}`, ribGeo, matBody);
      rib.position.set(rx, ribY, sz * (evalUpperWallZ(ribY) + 0.004));
      rib.rotation.x = -sz * L.upperSlopeRad;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.reflectA;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.reflectB;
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
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.84)';
    ctx2d.fillRect(w * 0.24, h * 0.30, w * 0.52, h * 0.40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · ROADWORK', w * 0.5, h * 0.52, w * 0.46);
  }, {
    width: 512,
    height: 128,
    roughness: 0.18,
    metalness: 0.08,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.28
  });

  const panelY = L.toeTopH + (L.barrierH - L.toeTopH) * 0.54;
  const panelH = Math.min(0.24, (L.barrierH - L.toeTopH) * 0.42);
  const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18, panelH, 0.026, 0.008, 1, 2.5));
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const panelFrame = markNamedPart(makeMesh(`barrier_chevron_panel_${faceTag}`, panelFrameGeo, matReflect));
    panelFrame.position.set(0, panelY, sz * (evalUpperWallZ(panelY) + 0.012));
    panelFrame.rotation.x = -sz * L.upperSlopeRad;
    animGroup.add(panelFrame);

    mountSurfaceDecal(`barrier_chevron_decal_${faceTag}`, panelFrame, matChevronDecal, [1.10, panelH * 0.84], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  panelFrameGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.056, 0.020], [0.048, 0.026], [0.048, 0.044], [0, 0.044]
  ], 14);
  const fillNeck = markNamedPart(makeMesh('barrier_fill_neck', neckGeo, matBody));
  fillNeck.position.set(0.26, L.barrierH - 0.010, 0);
  animGroup.add(fillNeck);
  neckGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.054, 0], [0.056, 0.014], [0.052, 0.028], [0.042, 0.032], [0, 0.032]
  ], 14);
  const fillCap = markNamedPart(makeMesh('barrier_fill_cap', capGeo, matTrim));
  fillCap.position.set(0.26, L.barrierH + 0.028, 0);
  animGroup.add(fillCap);
  capGeo.dispose();

  const drainGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.028, 0.014], [0.022, 0.024], [0, 0.024]
  ], 10);
  const drainPlug = markNamedPart(makeMesh('barrier_drain_plug', drainGeo, matTrim));
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(-0.76, 0.048, L.baseHalfD - 0.004);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.024, 0.036, 0.008, 1, 2.6));
  const handlePostGeo = makeRoundedBox(0.024, 0.042, 0.036, 0.006, 1, 2.5);
  for (const [hi, hx] of [[1, -0.34], [2, 0.52]]) {
    const bar = makeMesh(`barrier_grab_handle_${hi}`, handleBarGeo, matTrim);
    bar.position.set(hx, L.barrierH + 0.024, 0);
    const postA = makeMesh(`barrier_grab_post_${hi}_a`, handlePostGeo, matTrim);
    postA.position.set(hx - 0.072, L.barrierH + 0.006, 0);
    const postB = makeMesh(`barrier_grab_post_${hi}_b`, handlePostGeo, matTrim);
    postB.position.set(hx + 0.072, L.barrierH + 0.006, 0);
    animGroup.add(bar, postA, postB);
  }
  handleBarGeo.dispose();
  handlePostGeo.dispose();

  const topPlateGeo = makeRoundedBox(0.32, 0.012, 0.12, 0.004, 1, 2.5);
  const topPlate = makeMesh('barrier_top_info_plate', topPlateGeo, matTrim);
  topPlate.position.set(-0.04, L.barrierH + 0.002, 0);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_barrier_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB320';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WATER BALLAST · MAX 350 KG', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('barrier_top_stencil', topPlate, matTopDecal, [0.28, 0.095], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  if (hasWarningBeacons) {
    const baseGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.050, 0.022], [0.042, 0.036], [0, 0.036]
    ], 12);
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.034, 0.040, 0.088, 10)));
    const capTopGeo = makeLatheProfile([
      [0, 0], [0.042, 0], [0.042, 0.014], [0.034, 0.022], [0, 0.022]
    ], 10);
    const solarGeo = makeRoundedBox(0.056, 0.010, 0.056, 0.003, 1, 2.6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.72;
      const bBase = markNamedPart(makeMesh(`beacon_base_${tag}`, baseGeo, matTrim));
      bBase.position.set(bx, L.barrierH - 0.006, 0);
      const bLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, lensGeo, matBeacon, false));
      bLens.position.set(bx, L.barrierH + 0.070, 0);
      const bCap = makeMesh(`beacon_cap_${tag}`, capTopGeo, matTrim);
      bCap.position.set(bx, L.barrierH + 0.112, 0);
      const bSolar = makeMesh(`beacon_solar_${tag}`, solarGeo, matSolar);
      bSolar.position.set(bx, L.barrierH + 0.136, 0);
      animGroup.add(bBase, bLens, bCap, bSolar);
    }
    baseGeo.dispose();
    lensGeo.dispose();
    capTopGeo.dispose();
    solarGeo.dispose();
  }

  if (hasTopFencePanel) {
    const fenceBaseY = L.barrierH;
    const fenceTopY = L.barrierH + L.fenceH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.fenceH + 0.03, 0.036, 0.008, 1, 2.6));
    const socketGeo = makeRoundedBox(0.058, 0.042, 0.058, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sock = makeMesh(`fence_socket_${tag}`, socketGeo, matTrim);
      sock.position.set(sgn * 0.88, fenceBaseY + 0.012, 0);
      const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
      post.position.set(sgn * 0.88, fenceBaseY + L.fenceH * 0.5 - 0.01, 0);
      animGroup.add(sock, post);
    }
    postGeo.dispose();
    socketGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.028, 0.028, 0.006, 1, 2.6));
    const topRail = markNamedPart(makeMesh('fence_rail_top', railGeo, matSteel));
    topRail.position.set(0, fenceTopY - 0.018, 0);
    const botRail = markNamedPart(makeMesh('fence_rail_bot', railGeo, matSteel));
    botRail.position.set(0, fenceBaseY + 0.068, 0);
    animGroup.add(topRail, botRail);
    railGeo.dispose();

    const picketH = L.fenceH - 0.086;
    const picketY = fenceBaseY + 0.068 + picketH * 0.5;
    const picketGeo = makeRoundedBox(0.014, picketH, 0.014, 0.003, 1, 2.4);
    for (let i = -3; i <= 3; i++) {
      const picket = makeMesh(`fence_picket_${i + 4}`, picketGeo, matSteel);
      picket.position.set(i * 0.22, picketY, 0);
      animGroup.add(picket);
    }
    picketGeo.dispose();

    const midBarGeo = makeRoundedBox(1.72, 0.012, 0.012, 0.003, 1, 2.4);
    for (const [mi, my] of [[1, fenceBaseY + L.fenceH * 0.38], [2, fenceBaseY + L.fenceH * 0.68]]) {
      const bar = makeMesh(`fence_midbar_${mi}`, midBarGeo, matSteel);
      bar.position.set(0, my, 0.015);
      animGroup.add(bar);
    }
    midBarGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, hasTopFencePanel ? L.barrierH + L.fenceH : L.barrierH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_body',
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