// Asset: water_filled_barricade | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m interlocking HDPE water-filled Jersey safety barricade with sight gauge, fill caps, and optional solar beacon or mesh topper.
export const meta = {
  id: 'water_filled_barricade',
  name: 'Water-Filled Safety Barricade',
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
  affordances: ['modular_2m_snap', 'traffic_barrier', 'warning_beacon', 'customizable_colorway'],
  sceneTags: ['barricade', 'barrier', 'construction', 'road', 'traffic', 'safety', 'modular', 'fence'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular interlocking connector at x = -1.0m',
    snap_right: 'Right 2.0m modular interlocking connector at x = +1.0m',
    top_stack: 'Top crest mount for warning beacons, signage, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'civic_white', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    topAccessory: {
      type: 'select',
      group: 'structure',
      default: 'warning_beacon',
      options: ['none', 'warning_beacon', 'mesh_topper']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Safety Barricade',
      values: { colorway: 'safety_orange', accentColor: '', barrierHeight: 0.95, ribCount: 3, topAccessory: 'warning_beacon', nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Road Divider',
      values: { colorway: 'civic_white', accentColor: '', barrierHeight: 0.80, ribCount: 2, topAccessory: 'none', nightMode: false }
    },
    grand_max: {
      label: 'Tall Mesh Fence Barricade',
      values: { colorway: 'hazard_yellow', accentColor: '', barrierHeight: 1.15, ribCount: 5, topAccessory: 'mesh_topper', nightMode: false }
    },
    night_or_state: {
      label: 'Night Workzone Beacon',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', barrierHeight: 0.95, ribCount: 4, topAccessory: 'warning_beacon', nightMode: true }
    },
    alt_silhouette: {
      label: 'Civic White Mesh Barrier',
      values: { colorway: 'civic_white', accentColor: '#00E5FF', barrierHeight: 1.05, ribCount: 3, topAccessory: 'mesh_topper', nightMode: false }
    }
  },
  relatedAssets: [
    'construction_traffic_cone',
    'portable_work_light',
    'steel_crowd_barrier',
    'roadwork_sign_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'civic_white', 'hazard_yellow'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.80, 1.15, 0.95);
  const ribCount = clampInt(options.ribCount, 2, 5, 3);
  const topAccessory = pick(options.topAccessory, ['none', 'warning_beacon', 'mesh_topper'], 'warning_beacon');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, barrierHeight, ribCount, topAccessory, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_orange: { body: '#E85D24', trim: '#2E343D', metal: '#9AA6B4', water: '#34A6D8', beacon: '#FF9E2C', stripeA: '#FFF6E5', stripeB: '#D93B2B' },
    civic_white:   { body: '#E5ECF2', trim: '#323944', metal: '#929EAD', water: '#34A6D8', beacon: '#FF3B6B', stripeA: '#D93B2B', stripeB: '#FFF6E5' },
    hazard_yellow: { body: '#E8B828', trim: '#2A2F38', metal: '#8894A2', water: '#34A6D8', beacon: '#FF9E2C', stripeA: '#242930', stripeB: '#FFD147' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const L = strictLayout({
    totalW: 2.0,
    hullW: 1.76,
    barrierH: barrierHeight,
    baseHalfD: 0.255,
    midHalfD: 0.165,
    topHalfD: 0.115,
    crestHalfD: 0.088,
    skidH: 0.036,
    flangeW: 0.12,
    flangeX: 0.94,
    bandY: barrierHeight - 0.165,
    bandH: 0.145,
    bandD: 0.244,
    topMountY: topAccessory === 'mesh_topper' ? barrierHeight + 0.64 : (topAccessory === 'warning_beacon' ? barrierHeight + 0.26 : barrierHeight + 0.03),
    ribCount,
    meshH: 0.62
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_barricade_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    aoYRange: [0, L.barrierH]
  });
  const matTrim = makeMat('mat_barricade_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35,
    aoYRange: [0, L.barrierH]
  });
  const matMetal = makeMat('mat_barricade_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWaterCore = makeMat('mat_barricade_water_core', 'emissive_core', {
    color: pal.water, roughness: 0.16, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.38 : 0.12,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.38
  });
  const matGlass = makeMat('mat_barricade_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_barricade_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matChevron = makeCanvasDecal('mat_barricade_chevron_decal', (ctx2d, w, h) => {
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
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.55)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, {
    width: 512, height: 96, roughness: 0.26, metalness: 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.32
  });

  const matStencil = makeCanvasDecal('mat_barricade_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B828';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WATER BALLAST', w * 0.5, h * 0.36, w - 34);
    ctx2d.fillStyle = '#6AD2FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX FILL 180L', w * 0.5, h * 0.70, w - 34);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barricade_body) matByName.mat_barricade_body.color.set(p.body);
    if (matByName.mat_barricade_trim) matByName.mat_barricade_trim.color.set(p.trim);
    if (matByName.mat_barricade_metal) matByName.mat_barricade_metal.color.set(p.metal);
    if (matByName.mat_barricade_water_core) {
      matByName.mat_barricade_water_core.color.set(p.water);
      setDayEmissive(matByName.mat_barricade_water_core, p.water, 0.12);
      setNightEmissive(matByName.mat_barricade_water_core, p.water, 0.38);
    }
    if (matByName.mat_barricade_beacon) {
      matByName.mat_barricade_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barricade_beacon, bHex, 0.25);
      setNightEmissive(matByName.mat_barricade_beacon, bHex, 1.55);
    }
    if (matByName.mat_barricade_chevron_decal) {
      setDayEmissive(matByName.mat_barricade_chevron_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_barricade_chevron_decal, bHex, 0.32);
    }
  });

  // 1. Primary Molded Jersey-Profile Hull (Extruded along X, strictly inboard of ±1.000m)
  const hullProfile = [
    [-L.baseHalfD, L.skidH - 0.008],
    [L.baseHalfD, L.skidH - 0.008],
    [L.baseHalfD, 0.155],
    [L.midHalfD, 0.335],
    [L.topHalfD, L.barrierH - 0.065],
    [L.crestHalfD, L.barrierH],
    [-L.crestHalfD, L.barrierH],
    [-L.topHalfD, L.barrierH - 0.065],
    [-L.midHalfD, 0.335],
    [-L.baseHalfD, 0.155]
  ];
  const hullGeo = makeBeveledExtrude(hullProfile, L.hullW, 0.016, {
    axis: 'x', cornerRadius: 0.028, cornerSegments: 2, bevelSegments: 2
  });
  const hullMesh = markNamedPart(makeMesh('barricade_hull', hullGeo, matBody));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Upper vertical reflective band (flat vertical +Z/-Z faces for crisp chevron decals)
  const bandGeo = makeRoundedBox(1.60, L.bandH, L.bandD, 0.014, { segments: 2, smoothness: smooth });
  const bandMesh = markNamedPart(makeMesh('barricade_reflective_band', bandGeo, matBody));
  bandMesh.position.set(0, L.bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  mountSurfaceDecal('barricade_chevron_front', bandMesh, matChevron, [1.46, 0.105], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('barricade_chevron_back', bandMesh, matChevron, [1.46, 0.105], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 2. Exact 2.000m Flat-Ended Mating Flanges & Asymmetric Interlocking Pin/Lug Hardware
  const flangeH = L.barrierH - 0.09;
  const flangeGeo = makeRoundedBox(L.flangeW, flangeH, 0.34, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.11, 0.095, 0.012, 1, 2.5));
  const rPin = 0.019;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, flangeH * 0.88, 10);
  const pinCapGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.034, 0.016], [0.026, 0.028], [0, 0.028]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const flange = markNamedPart(makeMesh(`barricade_end_flange_${tag}`, flangeGeo, matBody));
    flange.position.set(sgn * L.flangeX, L.skidH + 0.012 + flangeH * 0.5, 0);
    animGroup.add(flange);

    const lugYs = sgn > 0 ? [0.24, 0.58] : [0.38, 0.70];
    for (let li = 0; li < lugYs.length; li++) {
      const lug = makeMesh(`barricade_lug_${tag}_${li + 1}`, lugGeo, matTrim);
      lug.position.set(sgn * 0.962, lugYs[li], 0);
      animGroup.add(lug);
    }
  }
  const interlockPin = markNamedPart(makeMesh('barricade_interlock_pin', pinGeo, matMetal));
  interlockPin.position.set(0.962, L.skidH + 0.05 + flangeH * 0.44, 0);
  animGroup.add(interlockPin);

  const pinCap = makeMesh('barricade_interlock_cap', pinCapGeo, matMetal);
  pinCap.position.set(0.962, L.skidH + 0.05 + flangeH * 0.88, 0);
  animGroup.add(pinCap);
  flangeGeo.dispose(); lugGeo.dispose(); pinGeo.dispose(); pinCapGeo.dispose();

  // 3. Heavy Vulcanized Rubber Anti-Skid Base Feet & Forklift Tine Pockets
  const skidSideGeo = makeRoundedBox(0.46, L.skidH, L.baseHalfD * 2 + 0.024, 0.010, { segments: 1, smoothness: 2.5 });
  const skidMidGeo = makeRoundedBox(0.38, L.skidH, L.baseHalfD * 2 + 0.024, 0.010, { segments: 1, smoothness: 2.5 });
  const skidL = markNamedPart(makeMesh('barricade_skid_l', skidSideGeo, matTrim));
  skidL.position.set(-0.68, L.skidH * 0.5, 0);
  const skidM = markNamedPart(makeMesh('barricade_skid_m', skidMidGeo, matTrim));
  skidM.position.set(0, L.skidH * 0.5, 0);
  const skidR = markNamedPart(makeMesh('barricade_skid_r', skidSideGeo, matTrim));
  skidR.position.set(0.68, L.skidH * 0.5, 0);
  animGroup.add(skidL, skidM, skidR);
  skidSideGeo.dispose(); skidMidGeo.dispose();

  const forkCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.088, L.baseHalfD * 2 + 0.014, 0.010, 1, 2.5));
  for (const [fi, fx] of [[1, -0.32], [2, 0.32]]) {
    const collar = makeMesh(`barricade_fork_pocket_${fi}`, forkCollarGeo, matTrim);
    collar.position.set(fx, L.skidH + 0.040, 0);
    animGroup.add(collar);
  }
  forkCollarGeo.dispose();

  // 4. Parametric Structural Stiffening Ribs (Front & Back for 4-View Polish)
  const ribH = (L.bandY - L.bandH * 0.5) - 0.16;
  const ribCenterY = 0.16 + ribH * 0.5;
  const ribGeo = makeRoundedBox(0.056, ribH, 0.044, 0.012, { segments: 1, smoothness: 2.4 });
  for (let ri = 0; ri < L.ribCount; ri++) {
    const t = L.ribCount === 1 ? 0.5 : ri / (L.ribCount - 1);
    const rx = -0.68 + t * 1.36;
    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const rib = makeMesh(`barricade_rib_${sideTag}_${ri + 1}`, ribGeo, matBody);
      rib.position.set(rx, ribCenterY, sz * 0.155);
      rib.rotation.x = sz * -0.22;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 5. Recessed Water-Level Sight Window & Lower Drain Plug + Spec Stencil
  const sightW = 0.16;
  const sightH = Math.min(0.32, ribH * 0.85);
  const sightY = 0.22 + sightH * 0.5;
  const sightFrameGeo = makeRecessedPanel(sightW, sightH, 0.055, 0.024, 0.036, 0.008, { upAxis: '+z' });
  const sightFrame = markNamedPart(makeMesh('barricade_sight_frame', sightFrameGeo, matTrim));
  sightFrame.position.set(-0.46, sightY, 0.178);
  sightFrame.rotation.x = -0.18;
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const waterColGeo = makeRoundedBox(sightW - 0.056, sightH * 0.68, 0.024, 0.006, 1, 2.2);
  const waterCol = markNamedPart(makeMesh('barricade_water_level', waterColGeo, matWaterCore, false));
  waterCol.position.set(-0.46, sightY - sightH * 0.11, 0.186);
  waterCol.rotation.x = -0.18;
  animGroup.add(waterCol);
  waterColGeo.dispose();

  const sightGlassGeo = makeRoundedBox(sightW - 0.052, sightH - 0.052, 0.008, 0.004, 1, 2.0);
  const sightGlass = makeMesh('barricade_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(-0.46, sightY, 0.200);
  sightGlass.rotation.x = -0.18;
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  // Lower right water ballast spec plaque + drain plug
  const plaqueGeo = makeRoundedBox(0.30, 0.125, 0.022, 0.006, 1, 2.4);
  const plaque = markNamedPart(makeMesh('barricade_spec_plaque', plaqueGeo, matTrim));
  plaque.position.set(0.46, 0.24, 0.205);
  plaque.rotation.x = -0.22;
  animGroup.add(plaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('barricade_stencil_front', plaque, matStencil, [0.27, 0.105], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const drainGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.036, 0.016], [0.026, 0.022], [0.026, 0.040], [0, 0.040]
  ], 10);
  const drainPlug = markNamedPart(makeMesh('barricade_drain_plug', drainGeo, matMetal));
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(0.68, 0.105, L.baseHalfD - 0.008);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // 6. Twin Top Screw-On Water Fill Caps & Molded Ergonomic Lift Handles
  const rCap = 0.054;
  const capGeo = makeLatheProfile([
    [0, 0], [rCap * 0.86, 0], [rCap * 0.86, 0.022],
    [rCap, 0.024], [rCap, 0.052], [rCap * 0.88, 0.058], [0, 0.058]
  ], 14);
  const capGripGeo = makeRoundedBox(rCap * 1.65, 0.018, 0.020, 0.005, 1, 2.4);
  for (const [ci, cx] of [[1, -0.56], [2, 0.56]]) {
    const cap = markNamedPart(makeMesh(`barricade_fill_cap_${ci}`, capGeo, matTrim));
    cap.position.set(cx, L.barrierH - 0.010, 0);
    const grip = makeMesh(`barricade_fill_grip_${ci}`, capGripGeo, matTrim);
    grip.position.set(cx, L.barrierH + 0.050, 0);
    animGroup.add(cap, grip);
  }
  capGeo.dispose(); capGripGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.20, 0.026, 0.032, 0.009, 1, 2.4);
  const handlePostGeo = makeRoundedBox(0.028, 0.052, 0.030, 0.008, 1, 2.4);
  for (const [hi, hx] of [[1, -0.26], [2, 0.26]]) {
    const hBar = makeMesh(`barricade_lift_handle_${hi}`, handleBarGeo, matTrim);
    hBar.position.set(hx, L.barrierH + 0.038, 0);
    animGroup.add(hBar);
    for (const sx of [-1, 1]) {
      const hPost = makeMesh(`barricade_lift_post_${hi}_${sx > 0 ? 'r' : 'l'}`, handlePostGeo, matTrim);
      hPost.position.set(hx + sx * 0.082, L.barrierH + 0.012, 0);
      animGroup.add(hPost);
    }
  }
  handleBarGeo.dispose(); handlePostGeo.dispose();

  // 7. Top Accessory Structure Knob ('warning_beacon' | 'mesh_topper' | 'none')
  if (topAccessory === 'warning_beacon') {
    const beaconX = 0.0;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.095, 0.13, 0.014, 1, 2.6));
    const ped = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matTrim));
    ped.position.set(beaconX, L.barrierH + 0.038, 0);
    animGroup.add(ped);
    pedGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0], [0.068, 0], [0.068, 0.028], [0.058, 0.034], [0, 0.034]
    ], 14);
    const bezel = makeMesh('beacon_bezel', bezelGeo, matMetal);
    bezel.position.set(beaconX, L.barrierH + 0.082, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const lensGeo = makeFaceted(makeLatheProfile([
      [0, 0], [0.056, 0], [0.056, 0.075], [0.044, 0.112], [0.022, 0.128], [0, 0.132]
    ], 12));
    const lens = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeacon, false));
    lens.position.set(beaconX, L.barrierH + 0.112, 0);
    animGroup.add(lens);
    lensGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(0.074, 0.008, 6, 14, Math.PI);
    for (let ci = 0; ci < 2; ci++) {
      const cage = makeMesh(`beacon_guard_${ci + 1}`, cageGeo, matMetal);
      cage.position.set(beaconX, L.barrierH + 0.115, 0);
      cage.rotation.y = ci * (Math.PI * 0.5);
      animGroup.add(cage);
    }
    cageGeo.dispose();

    const solarGeo = makeRoundedBox(0.13, 0.018, 0.085, 0.005, 1, 2.4);
    const solar = makeMesh('beacon_solar_panel', solarGeo, matMetal);
    solar.position.set(-0.74, L.barrierH + 0.020, 0);
    solar.rotation.x = 0.24;
    animGroup.add(solar);
    solarGeo.dispose();
  } else if (topAccessory === 'mesh_topper') {
    const rPost = 0.020;
    const postGeo = new THREE.CylinderGeometry(rPost, rPost, L.meshH + 0.04, 10);
    const collarGeo = makeRoundedBox(0.072, 0.046, 0.072, 0.010, 1, 2.5);
    for (const [pi, px] of [[1, -0.84], [2, 0.84]]) {
      const collar = makeMesh(`topper_socket_${pi}`, collarGeo, matTrim);
      collar.position.set(px, L.barrierH + 0.012, 0);
      const post = markNamedPart(makeMesh(`topper_post_${pi}`, postGeo, matMetal));
      post.position.set(px, L.barrierH + L.meshH * 0.5, 0);
      animGroup.add(collar, post);
    }
    postGeo.dispose(); collarGeo.dispose();

    const railGeo = makeRoundedBox(1.72, 0.032, 0.032, 0.008, 1, 2.5);
    const topRail = markNamedPart(makeMesh('topper_top_rail', railGeo, matMetal));
    topRail.position.set(0, L.barrierH + L.meshH, 0);
    const botRail = makeMesh('topper_bot_rail', railGeo, matMetal);
    botRail.position.set(0, L.barrierH + 0.09, 0);
    animGroup.add(topRail, botRail);
    railGeo.dispose();

    const picketGeo = new THREE.CylinderGeometry(0.008, 0.008, L.meshH - 0.08, 6);
    for (let vi = 0; vi < 9; vi++) {
      const vx = -0.68 + (vi / 8) * 1.36;
      const picket = makeMesh(`topper_picket_${vi + 1}`, picketGeo, matMetal);
      picket.position.set(vx, L.barrierH + 0.09 + (L.meshH - 0.09) * 0.5, 0);
      animGroup.add(picket);
    }
    picketGeo.dispose();

    const brace = makeStrutBetween(
      'topper_diag_brace',
      [-0.82, L.barrierH + 0.10, 0.014],
      [0.82, L.barrierH + L.meshH - 0.02, 0.014],
      0.009, matMetal, { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(brace);
  } else {
    const plugGeo = makeRoundedBox(0.11, 0.024, 0.085, 0.008, 1, 2.4);
    const plug = markNamedPart(makeMesh('barricade_crest_plug', plugGeo, matTrim));
    plug.position.set(0, L.barrierH + 0.006, 0);
    animGroup.add(plug);
    plugGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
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