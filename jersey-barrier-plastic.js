// Asset: jersey_barrier_plastic | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m water-ballast HDPE Jersey barrier with interlocking couplers, reflective chevrons, optional hazard beacon & anti-climb rail

export const meta = {
  id: 'jersey_barrier_plastic',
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
  affordances: ['modular_2m_snap', 'traffic_barricade', 'water_ballast_prop', 'night_beacon'],
  sceneTags: ['barrier', 'jersey', 'plastic', 'road', 'construction', 'safety', 'boundary', 'fence', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left interlocking coupler face at X = -1.0m for seamless 2m barrier chaining',
    snap_right: 'Right interlocking coupler face at X = +1.0m for seamless 2m barrier chaining',
    top_stack: 'Top crest mount for hazard signs, cones, or modular fencing panels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_white', 'caution_yellow', 'workzone_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.76,
      max: 1.04,
      step: 0.04
    },
    hasHazardBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopFenceRail: {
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
      label: 'Highway Safety Orange',
      values: { colorway: 'safety_orange', accentColor: '', barrierHeight: 0.88, hasHazardBeacon: true, hasTopFenceRail: false, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Barrier',
      values: { colorway: 'hazard_white', accentColor: '', barrierHeight: 0.76, hasHazardBeacon: false, hasTopFenceRail: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Fenced Roadblock',
      values: { colorway: 'workzone_red', accentColor: '', barrierHeight: 1.04, hasHazardBeacon: true, hasTopFenceRail: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Workzone Beacon',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', barrierHeight: 0.92, hasHazardBeacon: true, hasTopFenceRail: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Yellow Rail Barricade',
      values: { colorway: 'caution_yellow', accentColor: '#00E5FF', barrierHeight: 0.84, hasHazardBeacon: false, hasTopFenceRail: true, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'folding_road_barricade',
    'construction_warning_sign',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_white', 'caution_yellow', 'workzone_red'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.76, 1.04, 0.88);
  const hasHazardBeacon = options.hasHazardBeacon !== undefined ? Boolean(options.hasHazardBeacon) : true;
  const hasTopFenceRail = options.hasTopFenceRail !== undefined ? Boolean(options.hasTopFenceRail) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasHazardBeacon, hasTopFenceRail, nightMode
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
    safety_orange:  { shell: '#E85D1E', trim: '#C94712', rubber: '#2D323A', metal: '#A8B4C2', beacon: '#FF9E2C', stripeA: '#F5F7FA', stripeB: '#D63826' },
    hazard_white:   { shell: '#E6ECF2', trim: '#C6D0DC', rubber: '#2E343D', metal: '#9BA7B6', beacon: '#FF9E2C', stripeA: '#D63826', stripeB: '#F5F7FA' },
    caution_yellow: { shell: '#EAB526', trim: '#C89214', rubber: '#2B3038', metal: '#A4B0BE', beacon: '#FF9E2C', stripeA: '#252A32', stripeB: '#F4C430' },
    workzone_red:   { shell: '#CC322E', trim: '#A62320', rubber: '#2B3038', metal: '#B0BCC9', beacon: '#FF5252', stripeA: '#F5F7FA', stripeB: '#C82A26' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const footH = 0.032;
  const bodyBotY = footH - 0.008;
  const bodyH = barrierHeight - bodyBotY;
  const baseHalfD = 0.27;
  const toeTopY = 0.11;
  const lowerKneeY = 0.255;
  const lowerKneeHalfD = 0.165;
  const upperTopY = barrierHeight - 0.045;
  const topHalfD = 0.095;
  const crestHalfD = 0.072;
  const dySlope = upperTopY - lowerKneeY;
  const dzSlope = lowerKneeHalfD - topHalfD;
  const slopeAngle = Math.atan2(dzSlope, dySlope);
  const fenceH = 0.56;
  const topMountY = hasTopFenceRail ? barrierHeight + fenceH : barrierHeight;

  const L = strictLayout({
    totalW: 2.0,
    bodyLen: 1.88,
    barrierH: barrierHeight,
    footH,
    bodyBotY,
    bodyH,
    baseHalfD,
    toeTopY,
    lowerKneeY,
    lowerKneeHalfD,
    upperTopY,
    topHalfD,
    crestHalfD,
    dySlope,
    dzSlope,
    slopeAngle,
    fenceH,
    topMountY,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matPlastic = makeMat('mat_barrier_hdpe', 'primary_surface', {
    color: pal.shell, roughness: 0.45, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matPlasticTrim = makeMat('mat_barrier_hdpe_trim', 'primary_surface', {
    color: pal.trim, roughness: 0.48, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber',
    aoYRange: [0, L.barrierH]
  });
  const matMetal = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrier_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkPoly = makeMat('mat_barrier_cap_poly', 'secondary_trim', {
    color: '#2B313A', roughness: 0.62, metalness: 0.04
  });
  const matBeaconLens = makeMat('mat_barrier_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeB;
    const stripeW = 54;
    const slant = 42;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + slant, 0);
      ctx2d.lineTo(x + slant, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 16; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#262B33';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.32
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_hdpe) matByName.mat_barrier_hdpe.color.set(p.shell);
    if (matByName.mat_barrier_hdpe_trim) matByName.mat_barrier_hdpe_trim.color.set(p.trim);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.metal);
    if (matByName.mat_barrier_beacon_lens) {
      matByName.mat_barrier_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_beacon_lens, bHex, 1.65);
    }
    if (matByName.mat_barrier_chevron_decal) {
      setDayEmissive(matByName.mat_barrier_chevron_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_barrier_chevron_decal, '#FFE8B8', 0.32);
    }
  });

  // 1. Primary Sculpted Jersey F-Shape Blow-Molded HDPE Shell
  const midY = L.bodyBotY + L.bodyH * 0.5;
  const profile2D = [
    [-L.baseHalfD, L.bodyBotY - midY],
    [L.baseHalfD, L.bodyBotY - midY],
    [L.baseHalfD, L.toeTopY - midY],
    [L.lowerKneeHalfD, L.lowerKneeY - midY],
    [L.topHalfD, L.upperTopY - midY],
    [L.crestHalfD, L.barrierH - midY],
    [-L.crestHalfD, L.barrierH - midY],
    [-L.topHalfD, L.upperTopY - midY],
    [-L.lowerKneeHalfD, L.lowerKneeY - midY],
    [-L.baseHalfD, L.toeTopY - midY]
  ];
  const shellGeo = makeBeveledExtrude(profile2D, L.bodyLen, 0.016, {
    axis: 'x', cornerRadius: 0.014, cornerSegments: 2, bevelDepth: 0.016, bevelSegments: 2
  });
  const shellMesh = markNamedPart(makeMesh('barrier_hdpe_shell', shellGeo, matPlastic));
  shellMesh.position.set(0, midY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 2. Vulcanized Rubber Anti-Skid Base Feet & Forklift Pass-Through Pockets
  const skidGeo = makeRoundedBox(0.46, L.footH, L.baseHalfD * 2.0 + 0.016, 0.010, { segments: 1, smoothness: L.smooth });
  for (const [si, sx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
    const skid = markNamedPart(makeMesh(`barrier_skid_pad_${si}`, skidGeo, matRubber));
    skid.position.set(sx, L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const forkPocketGeo = makeRecessedPanel(0.20, 0.095, 0.055, 0.022, 0.036, 0.008, { upAxis: '+z' });
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [pi, px] of [[1, -0.34], [2, 0.34]]) {
      const pocket = makeMesh(`forklift_pocket_${fTag}_${pi}`, forkPocketGeo, matRubber);
      pocket.position.set(px, L.footH + 0.056, sz * (L.baseHalfD - 0.012));
      if (sz < 0) pocket.rotation.y = Math.PI;
      animGroup.add(pocket);
    }
  }
  forkPocketGeo.dispose();

  // 3. Flush 2.000m Interlocking End-Coupler Blocks, Clevis Ears & Drop Pins
  const couplerH = L.barrierH * 0.72;
  const couplerBlockGeo = makeRoundedBox(0.068, couplerH, 0.175, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const clevisEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.072, 0.205, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }));
  const rPin = 0.016;
  const pinLen = couplerH + 0.06;
  const couplerPinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [rPin, -pinLen * 0.5],
    [rPin, pinLen * 0.44],
    [rPin * 1.65, pinLen * 0.46],
    [rPin * 1.65, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 10);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'r' : 'l';
    const cBlock = markNamedPart(makeMesh(`coupler_block_${side}`, couplerBlockGeo, matPlasticTrim));
    cBlock.position.set(sgn * (L.totalW * 0.5 - 0.034), L.footH + couplerH * 0.5 + 0.04, 0);
    animGroup.add(cBlock);

    for (const [eTag, ey] of [['bot', L.footH + 0.17], ['top', L.footH + couplerH - 0.07]]) {
      const ear = makeMesh(`coupler_ear_${side}_${eTag}`, clevisEarGeo, matPlasticTrim);
      ear.position.set(sgn * (L.totalW * 0.5 - 0.028), ey, 0);
      animGroup.add(ear);
    }

    const pin = markNamedPart(makeMesh(`coupler_pin_${side}`, couplerPinGeo, matMetal));
    pin.position.set(sgn * 0.966, L.footH + couplerH * 0.5 + 0.05, 0);
    animGroup.add(pin);
  }
  couplerBlockGeo.dispose();
  clevisEarGeo.dispose();
  couplerPinGeo.dispose();

  // 4. Molded Vertical Stiffening Ribs (Front & Back)
  const ribH = L.dySlope * 0.84;
  const ribMidY = L.lowerKneeY + L.dySlope * 0.48;
  const ribHalfDAtY = L.lowerKneeHalfD - ((ribMidY - L.lowerKneeY) / L.dySlope) * L.dzSlope;
  const ribGeo = makeRoundedBox(0.058, ribH, 0.036, 0.010, { segments: 1, smoothness: L.smooth });
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [ri, rx] of [[1, -0.76], [2, 0.0], [3, 0.76]]) {
      const rib = makeMesh(`stiffener_rib_${fTag}_${ri}`, ribGeo, matPlasticTrim);
      rib.position.set(rx, ribMidY, sz * (ribHalfDAtY - 0.002));
      rib.rotation.x = -sz * L.slopeAngle;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 5. Recessed Reflective Chevron Carrier Plates & High-Visibility Decals (Front & Back)
  const plateMidY = L.lowerKneeY + L.dySlope * 0.62;
  const plateHalfDAtY = L.lowerKneeHalfD - ((plateMidY - L.lowerKneeY) / L.dySlope) * L.dzSlope;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.145, 0.024, 0.006, { segments: 1, smoothness: 2.5 }));
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const plate = markNamedPart(makeMesh(`reflector_plate_${fTag}`, plateGeo, matDarkPoly));
    plate.position.set(0, plateMidY, sz * (plateHalfDAtY + 0.004));
    plate.rotation.x = -sz * L.slopeAngle;
    animGroup.add(plate);

    mountSurfaceDecal(`chevron_decal_${fTag}`, plate, matChevronDecal, [1.30, 0.122], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  plateGeo.dispose();

  // 6. Top Water-Fill Cap (Asymmetric Hero Detail), Vent Plug, Carry Grips & Lower Drain Bungs
  const rCap = 0.058;
  const capCollarGeo = makeLatheProfile([
    [0, 0], [rCap * 1.15, 0], [rCap * 1.15, 0.022], [rCap * 0.96, 0.030], [0, 0.030]
  ], 14);
  const capCollar = markNamedPart(makeMesh('fill_port_collar', capCollarGeo, matPlasticTrim));
  capCollar.position.set(-0.50, L.barrierH - 0.008, 0);
  animGroup.add(capCollar);
  capCollarGeo.dispose();

  const capLidGeo = makeLatheProfile([
    [0, 0], [rCap * 0.94, 0], [rCap * 0.94, 0.026], [rCap * 0.84, 0.036], [0, 0.036]
  ], 14);
  const capLid = markNamedPart(makeMesh('fill_port_cap', capLidGeo, matDarkPoly));
  capLid.position.set(-0.50, L.barrierH + 0.016, 0);
  animGroup.add(capLid);
  capLidGeo.dispose();

  const capBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rCap * 1.55, 0.020, 0.022, 0.005, 1, 2.5));
  const capBar = makeMesh('fill_port_grip_bar', capBarGeo, matDarkPoly);
  capBar.position.set(-0.50, L.barrierH + 0.052, 0);
  capBar.rotation.y = 0.35;
  animGroup.add(capBar);
  capBarGeo.dispose();

  const rVent = 0.024;
  const ventGeo = makeLatheProfile([
    [0, 0], [rVent, 0], [rVent, 0.020], [rVent * 0.80, 0.028], [0, 0.028]
  ], 10);
  const ventPlug = makeMesh('top_vent_plug', ventGeo, matDarkPoly);
  ventPlug.position.set(0.52, L.barrierH - 0.006, 0);
  animGroup.add(ventPlug);
  ventGeo.dispose();

  const handleGeo = makeRoundedBox(0.18, 0.026, 0.044, 0.008, 1, 2.5);
  for (const [hi, hx] of [[1, -0.78], [2, 0.78]]) {
    const grip = makeMesh(`crest_carry_rib_${hi}`, handleGeo, matPlasticTrim);
    grip.position.set(hx, L.barrierH + 0.004, 0);
    animGroup.add(grip);
  }
  handleGeo.dispose();

  const rDrain = 0.026;
  const drainGeo = makeLatheProfile([
    [0, 0], [rDrain * 1.25, 0], [rDrain * 1.25, 0.018], [rDrain * 0.85, 0.026], [rDrain * 0.85, 0.040], [0, 0.040]
  ], 8);
  for (const [dTag, dx, sz] of [['f', 0.62, 1], ['b', -0.62, -1]]) {
    const drain = markNamedPart(makeMesh(`drain_bung_${dTag}`, drainGeo, matBrass));
    drain.position.set(dx, 0.082, sz * (L.baseHalfD - 0.012));
    drain.rotation.x = sz * Math.PI * 0.5;
    animGroup.add(drain);
  }
  drainGeo.dispose();

  // 7. Optional Structure Knob: Galvanized Steel Anti-Climb Top Fence Rail
  if (hasTopFenceRail) {
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.032, 0.145, 0.008, 1, 2.5));
    const rPost = 0.022;
    const postGeo = makeLatheProfile([
      [0, 0], [rPost, 0], [rPost, L.fenceH], [0, L.fenceH]
    ], 10);

    for (const [fi, fx] of [[1, -0.84], [2, 0.0], [3, 0.84]]) {
      const flange = makeMesh(`fence_flange_${fi}`, flangeGeo, matMetal);
      flange.position.set(fx, L.barrierH + 0.006, 0);
      animGroup.add(flange);

      const post = markNamedPart(makeMesh(`fence_post_${fi}`, postGeo, matMetal));
      post.position.set(fx, L.barrierH + 0.004, 0);
      animGroup.add(post);
    }
    flangeGeo.dispose();
    postGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.80, 0.034, 0.034, 0.008, 1, 2.5));
    const botRail = markNamedPart(makeMesh('fence_rail_bot', railGeo, matMetal));
    botRail.position.set(0, L.barrierH + 0.10, 0);
    const topRail = markNamedPart(makeMesh('fence_rail_top', railGeo, matMetal));
    topRail.position.set(0, L.barrierH + L.fenceH - 0.02, 0);
    animGroup.add(botRail, topRail);
    railGeo.dispose();

    for (const [ki, kx] of [[1, -0.56], [2, -0.28], [3, 0.28], [4, 0.56]]) {
      makeStrutBetween(
        `fence_picket_${ki}`,
        [kx, L.barrierH + 0.10, 0],
        [kx, L.barrierH + L.fenceH - 0.02, 0],
        0.011, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
    }
    makeStrutBetween(
      'fence_diag_l',
      [-0.84, L.barrierH + 0.10, 0],
      [0.0, L.barrierH + L.fenceH - 0.02, 0],
      0.009, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'fence_diag_r',
      [0.84, L.barrierH + 0.10, 0],
      [0.0, L.barrierH + L.fenceH - 0.02, 0],
      0.009, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Optional Structure Knob: Top Barricade Warning Beacon
  if (hasHazardBeacon) {
    const by = L.topMountY;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.155, 0.010, 1, 2.5));
    const bClamp = markNamedPart(makeMesh('beacon_mount_clamp', clampGeo, matMetal));
    bClamp.position.set(0, by + 0.012, 0);
    animGroup.add(bClamp);
    clampGeo.dispose();

    const boxGeo = makeRoundedBox(0.15, 0.10, 0.095, 0.014, { segments: 2, smoothness: L.smooth });
    const bBox = markNamedPart(makeMesh('beacon_battery_box', boxGeo, matDarkPoly));
    bBox.position.set(0, by + 0.082, 0);
    animGroup.add(bBox);
    boxGeo.dispose();

    const rBezel = 0.078;
    const bezelGeo = makeLatheProfile([
      [0, -0.036], [rBezel, -0.036], [rBezel, 0.036], [0, 0.036]
    ], 16);
    const bezel = markNamedPart(makeMesh('beacon_lens_bezel', bezelGeo, matDarkPoly));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, by + 0.195, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const rLens = 0.064;
    const lensGeo = makeLatheProfile([
      [0, 0], [rLens, 0], [rLens, 0.014], [rLens * 0.86, 0.024], [0, 0.026]
    ], 16);
    for (const sz of [-1, 1]) {
      const lTag = sz > 0 ? 'f' : 'b';
      const lens = markNamedPart(makeMesh(`beacon_lens_${lTag}`, lensGeo, matBeaconLens, false));
      lens.rotation.x = sz * Math.PI * 0.5;
      lens.position.set(0, by + 0.195, sz * 0.026);
      animGroup.add(lens);
    }
    lensGeo.dispose();

    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.018, 0.072, 0.005, 1, 2.5));
    const solarCap = makeMesh('beacon_solar_cap', solarGeo, matMetal);
    solarCap.position.set(0, by + 0.278, 0);
    animGroup.add(solarCap);
    solarGeo.dispose();
  }

  // 9. Standard Modular 2m Sockets & Analytical Colliders
  const socketTopY = hasHazardBeacon ? L.topMountY + 0.29 : L.topMountY;
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, socketTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_jersey_barrier_main',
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