// Asset: water_rocker | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'water_rocker',
  name: 'Inflatable Water Rocker',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rocking_seesaw', 'waterpark_obstacle', 'customizable_colorway'],
  sceneTags: ['waterpark', 'rocker', 'seesaw', 'inflatable', 'pool', 'minigame', 'summer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left contoured rider saddle on the rocking deck',
    seat_point_2: 'Right contoured rider saddle on the rocking deck',
    interior_socket: 'Center splash-well tray for small pool pickups or status VFX',
    top_stack: 'Center crest mount for a beach ball, trophy, or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tropical_coral',
      options: ['tropical_coral', 'ocean_splash', 'sunset_citrus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rockerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.65,
      step: 0.05
    },
    hasCanopyArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tropical Coral Rocker',
      values: { colorway: 'tropical_coral', accentColor: '', rockerLength: 2.15, hasCanopyArch: true, rockTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pool Totter',
      values: { colorway: 'ocean_splash', accentColor: '', rockerLength: 1.75, hasCanopyArch: false, rockTilt: -0.3, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Waterpark Seesaw',
      values: { colorway: 'sunset_citrus', accentColor: '', rockerLength: 2.65, hasCanopyArch: true, rockTilt: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pool Party Rocker',
      values: { colorway: 'ocean_splash', accentColor: '#00E5FF', rockerLength: 2.25, hasCanopyArch: true, rockTilt: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Deck Rocker',
      values: { colorway: 'sunset_citrus', accentColor: '#FF9E2C', rockerLength: 2.40, hasCanopyArch: false, rockTilt: -0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'inflatable_ring_buoy',
    'waterpark_bounce_pad',
    'poolside_lifeguard_chair',
    'floating_lane_divider'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tropical_coral', 'ocean_splash', 'sunset_citrus'], 'tropical_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rockerLength = clamp(options.rockerLength, 1.75, 2.65, 2.15);
  const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
  const rockTilt = clamp(options.rockTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rockerLength, hasCanopyArch, rockTilt, nightMode, scale: scaleVal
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
    tropical_coral: {
      vinyl: '#FF5A5F',
      trim: '#FFF4E0',
      deck: '#26B5C9',
      grip: '#2B3645',
      steel: '#BCC8D4',
      water: '#47D1E6',
      glow: '#FF9E2C'
    },
    ocean_splash: {
      vinyl: '#2389DA',
      trim: '#F4F9FC',
      deck: '#FFCA3A',
      grip: '#263447',
      steel: '#B8C6D4',
      water: '#3CC8E8',
      glow: '#00E5FF'
    },
    sunset_citrus: {
      vinyl: '#FF8C24',
      trim: '#FFF6E5',
      deck: '#3B9E78',
      grip: '#342E37',
      steel: '#C2C8D0',
      water: '#52D4DF',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tropical_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfLen = rockerLength * 0.5 * S;
  const deckW = 0.88 * S;
  const pontoonZ = deckW * 0.44;
  const rPontoon = 0.165 * S;
  const baseH = 0.12 * S;
  const pivotY = 0.34 * S;
  const hullMidY = 0.23 * S;
  const archLift = 0.44 * S;
  const deckThick = 0.075 * S;
  const maxTiltRad = 0.36;
  const tiltRad = rockTilt * maxTiltRad;
  const seatX = halfLen * 0.58;
  const handleX = halfLen * 0.34;
  const canopyH = 0.82 * S;
  const rHandle = 0.022 * S;
  const rArch = 0.044 * S;
  const rBuoy = 0.105 * S;
  const rValve = 0.026 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, halfLen, deckW, pontoonZ, rPontoon, baseH, pivotY, hullMidY, archLift,
    deckThick, maxTiltRad, tiltRad, seatX, handleX, canopyH,
    rHandle, rArch, rBuoy, rValve, rRivet, hasCanopyArch
  });

  const evalArcY = (x) => {
    const u = x / L.halfLen;
    return (L.hullMidY - L.pivotY) + L.archLift * u * u;
  };
  const evalArcSlope = (x) => {
    const u = x / L.halfLen;
    return Math.atan((2 * L.archLift * u) / L.halfLen);
  };

  const matVinyl = makeMat('mat_rocker_vinyl', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.25,
    clearcoatRoughness: 0.28,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.22,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matTrim = makeMat('mat_rocker_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.03,
    clearcoat: 0.18,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.18
  });
  const matDeck = makeMat('mat_rocker_deck', 'cloth_accent', {
    color: pal.deck,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matGrip = makeMat('mat_rocker_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.5
  });
  const matSteel = makeMat('mat_rocker_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_rocker_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rocker_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tropical_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rocker_vinyl) matByName.mat_rocker_vinyl.color.set(p.vinyl);
    if (matByName.mat_rocker_trim) matByName.mat_rocker_trim.color.set(p.trim);
    if (matByName.mat_rocker_deck) matByName.mat_rocker_deck.color.set(p.deck);
    if (matByName.mat_rocker_grip) matByName.mat_rocker_grip.color.set(p.grip);
    if (matByName.mat_rocker_steel) matByName.mat_rocker_steel.color.set(p.steel);
    if (matByName.mat_rocker_water) matByName.mat_rocker_water.color.set(p.water);
    if (matByName.mat_rocker_glow) {
      matByName.mat_rocker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rocker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rocker_glow, gHex, 1.45);
    }
  });

  // 1. Waterline Base Ring & Central Fulcrum Cradle (Static on animGroup)
  const splashRingPts = [];
  const ringSegs = 24;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    const rx = L.halfLen * 0.72;
    const rz = L.deckW * 0.72;
    splashRingPts.push([Math.cos(a) * rx, 0.026 * S, Math.sin(a) * rz]);
  }
  const splashRingGeo = makeTaperedTube(splashRingPts, 0.036 * S, 36, 10, {
    closed: true,
    profile: 'ribbon',
    aspect: 0.42,
    normalHint: [0, 1, 0]
  });
  const splashRing = markNamedPart(makeMesh('rocker_water_ring', splashRingGeo, matWater, false));
  animGroup.add(splashRing);
  splashRingGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.baseH, L.deckW * 1.18, 0.036 * S, 2, 2.4, 0.94));
  const cradleBase = markNamedPart(makeMesh('rocker_fulcrum_base', cradleBaseGeo, matGrip));
  cradleBase.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const cheekPts = [
    [-0.22 * S, 0],
    [0.22 * S, 0],
    [0.14 * S, L.pivotY - L.baseH * 0.65 + 0.07 * S],
    [-0.14 * S, L.pivotY - L.baseH * 0.65 + 0.07 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.056 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2
  }));
  const ledStripGeo = makeRoundedBox(0.28 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = markNamedPart(makeMesh(`rocker_cradle_cheek_${tag}`, cheekGeo, matSteel));
    cheek.position.set(0, L.baseH * 0.65, sz * (L.pontoonZ + L.rPontoon * 0.72));
    animGroup.add(cheek);

    const led = makeMesh(`rocker_cradle_led_${tag}`, ledStripGeo, matGlow, false);
    led.position.set(0, L.baseH * 0.56, sz * (L.deckW * 0.59 + 0.004 * S));
    animGroup.add(led);
  }
  cheekGeo.dispose();
  ledStripGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -L.pontoonZ - L.rPontoon * 0.95],
    [0.038 * S, -L.pontoonZ - L.rPontoon * 0.95],
    [0.038 * S, L.pontoonZ + L.rPontoon * 0.95],
    [0, L.pontoonZ + L.rPontoon * 0.95]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('rocker_fulcrum_axle', axleGeo, matSteel));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.pivotY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Tethered Mooring Anchor Buoys (Front-Left & Rear-Right Asymmetric Accent)
  const buoyGeo = makeLatheProfile([
    [0, -L.rBuoy * 0.78],
    [L.rBuoy * 0.62, -L.rBuoy * 0.68],
    [L.rBuoy, 0],
    [L.rBuoy * 0.65, L.rBuoy * 0.72],
    [0, L.rBuoy * 0.85]
  ], 14);
  const buoyBandGeo = new THREE.TorusGeometry(L.rBuoy * 0.96, 0.014 * S, 8, 16);
  const buoySpecs = [
    { tag: 'fl', x: -L.halfLen * 0.56, z: L.deckW * 0.78, anchorX: -0.26 * S, anchorZ: L.deckW * 0.52 },
    { tag: 'br', x: L.halfLen * 0.56, z: -L.deckW * 0.78, anchorX: 0.26 * S, anchorZ: -L.deckW * 0.52 }
  ];
  for (const b of buoySpecs) {
    const buoy = markNamedPart(makeMesh(`rocker_buoy_${b.tag}`, buoyGeo, matTrim));
    buoy.position.set(b.x, L.rBuoy * 0.78, b.z);
    animGroup.add(buoy);

    const band = makeMesh(`rocker_buoy_band_${b.tag}`, buoyBandGeo, matVinyl);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(b.x, L.rBuoy * 0.78, b.z);
    animGroup.add(band);

    makeStrutBetween(
      `rocker_mooring_rope_${b.tag}`,
      [b.anchorX, L.baseH * 0.6, b.anchorZ],
      [b.x, L.rBuoy * 0.72, b.z],
      0.014 * S,
      matTrim,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  buoyGeo.dispose();
  buoyBandGeo.dispose();

  // 2. Articulated Rocker Pivot & Tilt Offset (Zeroed Rest Pose)
  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    defaultOpenRatio: (rockTilt + 1) * 0.5
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [0, 0, L.tiltRad] });

  // Twin Crescent Inflatable Pontoons (+Z front & -Z rear)
  const arcSamples = 15;
  const pontoonRadii = [];
  const pontoonPtsF = [];
  const pontoonPtsB = [];
  for (let i = 0; i < arcSamples; i++) {
    const t = i / (arcSamples - 1);
    const x = -L.halfLen + t * (L.halfLen * 2);
    const y = evalArcY(x);
    const edgeFactor = Math.abs(t * 2 - 1);
    const r = L.rPontoon * (1.0 - 0.16 * edgeFactor * edgeFactor);
    pontoonPtsF.push([x, y, L.pontoonZ]);
    pontoonPtsB.push([x, y, -L.pontoonZ]);
    pontoonRadii.push(r);
  }
  const pontoonGeoF = makeTaperedTube(pontoonPtsF, pontoonRadii, 28, 14, { capEnds: true });
  const pontoonF = markNamedPart(makeMesh('rocker_pontoon_f', pontoonGeoF, matVinyl));
  rockerOffset.add(pontoonF);
  pontoonGeoF.dispose();

  const pontoonGeoB = makeTaperedTube(pontoonPtsB, pontoonRadii, 28, 14, { capEnds: true });
  const pontoonB = markNamedPart(makeMesh('rocker_pontoon_b', pontoonGeoB, matVinyl));
  rockerOffset.add(pontoonB);
  pontoonGeoB.dispose();

  // Sculpted Bumper Nose Domes & Racing Seam Collars at Both Ends
  const noseDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rPontoon * 0.86, 0.01 * S],
    [L.rPontoon * 0.84, 0.06 * S],
    [L.rPontoon * 0.56, 0.125 * S],
    [0, 0.155 * S]
  ], 14);
  const endBridgeGeo = makeRoundedBox(0.16 * S, 0.14 * S, L.pontoonZ * 2.02, 0.042 * S, 2, 2.3);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const endX = sx * L.halfLen;
    const endY = evalArcY(endX);
    const endSlope = evalArcSlope(endX);

    for (const [fbTag, sz] of [['f', 1], ['b', -1]]) {
      const dome = makeMesh(`rocker_nose_${sideTag}_${fbTag}`, noseDomeGeo, matTrim);
      dome.position.set(endX, endY, sz * L.pontoonZ);
      dome.rotation.z = endSlope - sx * Math.PI * 0.5;
      rockerOffset.add(dome);
    }

    const bridge = markNamedPart(makeMesh(`rocker_end_bridge_${sideTag}`, endBridgeGeo, matTrim));
    bridge.position.set(sx * (L.halfLen - 0.10 * S), evalArcY(sx * (L.halfLen - 0.10 * S)), 0);
    bridge.rotation.z = evalArcSlope(sx * (L.halfLen - 0.10 * S));
    rockerOffset.add(bridge);
  }
  noseDomeGeo.dispose();
  endBridgeGeo.dispose();

  // Accent Seam Bands Wrapping Pontoons
  const stripeTorusGeo = new THREE.TorusGeometry(L.rPontoon * 0.99, 0.015 * S, 8, 18);
  for (const [sIdx, frac] of [[1, -0.72], [2, -0.32], [3, 0.32], [4, 0.72]]) {
    const sx = frac * L.halfLen;
    const sy = evalArcY(sx);
    const slope = evalArcSlope(sx);
    for (const [fbTag, sz] of [['f', 1], ['b', -1]]) {
      const stripe = makeMesh(`rocker_stripe_${sIdx}_${fbTag}`, stripeTorusGeo, matTrim);
      stripe.position.set(sx, sy, sz * L.pontoonZ);
      stripe.rotation.set(0, Math.PI * 0.5, slope);
      rockerOffset.add(stripe);
    }
  }
  stripeTorusGeo.dispose();

  // 3. Curved Ribbed Inflatable Deck & Recessed Center Splash-Well
  const ribCount = 7;
  const ribW = (L.halfLen * 1.62) / ribCount;
  const ribGeo = makeRoundedBox(ribW * 0.92, L.deckThick, L.pontoonZ * 1.88, 0.022 * S, 2, 2.35);
  for (let i = 0; i < ribCount; i++) {
    const frac = ((i + 0.5) / ribCount) * 2 - 1;
    if (Math.abs(frac) < 0.16) continue;
    const rx = frac * L.halfLen * 0.82;
    const ry = evalArcY(rx) - 0.01 * S;
    const slope = evalArcSlope(rx);
    const rib = makeMesh(`rocker_deck_rib_${i + 1}`, ribGeo, matDeck);
    rib.position.set(rx, ry, 0);
    rib.rotation.z = slope;
    rockerOffset.add(rib);
  }
  ribGeo.dispose();

  const centerWellGeo = makeRecessedPanel(0.46 * S, L.deckThick * 1.35, L.pontoonZ * 1.82, 0.055 * S, L.deckThick * 0.62, 0.016 * S, { upAxis: '+y' });
  const centerWell = markNamedPart(makeMesh('rocker_center_well', centerWellGeo, matDeck));
  centerWell.position.set(0, evalArcY(0) + 0.005 * S, 0);
  rockerOffset.add(centerWell);
  centerWellGeo.dispose();

  // Central Structural Pivot Housing Under Deck (Bridges Hull to Fulcrum Axle)
  const hubHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, L.pontoonZ * 1.96, 0.028 * S, 2, 2.5));
  const hubHousing = markNamedPart(makeMesh('rocker_pivot_housing', hubHousingGeo, matGrip));
  hubHousing.position.set(0, evalArcY(0) + 0.06 * S, 0);
  rockerOffset.add(hubHousing);
  hubHousingGeo.dispose();

  // 4. Opposing Ergonomic Cushioned Seats & Arched Grab Handles
  const seatBaseGeo = makeRoundedBox(0.34 * S, 0.068 * S, 0.44 * S, 0.024 * S, 2, 2.25);
  const bolsterGeo = makeRoundedBox(0.095 * S, 0.135 * S, 0.42 * S, 0.028 * S, 2, 2.2);
  const handlePatchGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const px = sx * L.seatX;
    const py = evalArcY(px) + L.deckThick * 0.56;
    const slope = evalArcSlope(px);

    const seatMesh = markNamedPart(makeMesh(`rocker_seat_${sideTag}`, seatBaseGeo, matTrim));
    seatMesh.position.set(px, py, 0);
    seatMesh.rotation.z = slope;
    rockerOffset.add(seatMesh);

    const bx = px + sx * 0.145 * S;
    const by = evalArcY(bx) + L.deckThick * 0.92;
    const bolster = makeMesh(`rocker_bolster_${sideTag}`, bolsterGeo, matVinyl);
    bolster.position.set(bx, by, 0);
    bolster.rotation.z = evalArcSlope(bx) + sx * 0.18;
    rockerOffset.add(bolster);

    // Twin Arched Grab Handles per Rider (Front & Rear Pontoons)
    const hx = sx * L.handleX;
    const hy = evalArcY(hx) + L.rPontoon * 0.86;
    const hSlope = evalArcSlope(hx);
    const handlePts = [
      [-0.095 * S, -0.015 * S, 0],
      [-0.085 * S, 0.085 * S, 0],
      [0, 0.115 * S, 0],
      [0.085 * S, 0.085 * S, 0],
      [0.095 * S, -0.015 * S, 0]
    ];
    const handleTubeGeo = makeTaperedTube(handlePts, L.rHandle, 14, 10, { capEnds: true });
    for (const [fbTag, sz] of [['f', 1], ['b', -1]]) {
      const patch = makeMesh(`rocker_handle_patch_${sideTag}_${fbTag}`, handlePatchGeo, matGrip);
      patch.position.set(hx, hy - 0.005 * S, sz * L.pontoonZ);
      patch.rotation.z = hSlope;
      rockerOffset.add(patch);

      const handle = markNamedPart(makeMesh(`rocker_handle_${sideTag}_${fbTag}`, handleTubeGeo, matGrip));
      handle.position.set(hx, hy, sz * L.pontoonZ);
      handle.rotation.z = hSlope;
      rockerOffset.add(handle);

      const riv = makeMesh(`rocker_handle_rivet_${sideTag}_${fbTag}`, rivetGeo, matSteel);
      riv.position.set(hx, hy + 0.012 * S, sz * (L.pontoonZ + 0.032 * S));
      rockerOffset.add(riv);
    }
    handleTubeGeo.dispose();
  }
  seatBaseGeo.dispose();
  bolsterGeo.dispose();
  handlePatchGeo.dispose();
  rivetGeo.dispose();

  // Rear Pontoon Inflation Valve & Tethered Cap (Back-3/4 Polish)
  const valveGeo = makeLatheProfile([
    [0, 0],
    [L.rValve * 1.35, 0],
    [L.rValve * 1.35, 0.016 * S],
    [L.rValve, 0.022 * S],
    [L.rValve, 0.044 * S],
    [0, 0.046 * S]
  ], 12);
  const valveX = -L.halfLen * 0.22;
  const valveMesh = markNamedPart(makeMesh('rocker_inflation_valve', valveGeo, matGrip));
  valveMesh.rotation.x = -Math.PI * 0.5;
  valveMesh.position.set(valveX, evalArcY(valveX) + 0.02 * S, -L.pontoonZ - L.rPontoon * 0.88);
  rockerOffset.add(valveMesh);
  valveGeo.dispose();

  // 5. Optional Overhead Canopy Arch, Lantern Beacon & Twin Pennants (Structure Knob)
  if (L.hasCanopyArch) {
    const archY0 = evalArcY(0) + L.rPontoon * 0.62;
    const archPts = [
      [0, archY0, L.pontoonZ],
      [0, archY0 + L.canopyH * 0.58, L.pontoonZ * 0.92],
      [0, archY0 + L.canopyH * 0.95, L.pontoonZ * 0.42],
      [0, archY0 + L.canopyH, 0],
      [0, archY0 + L.canopyH * 0.95, -L.pontoonZ * 0.42],
      [0, archY0 + L.canopyH * 0.58, -L.pontoonZ * 0.92],
      [0, archY0, -L.pontoonZ]
    ];
    const archGeo = makeTaperedTube(archPts, L.rArch, 24, 12, { capEnds: true });
    const archMesh = markNamedPart(makeMesh('rocker_canopy_arch', archGeo, matTrim));
    rockerOffset.add(archMesh);
    archGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.14 * S, 0.016 * S, 1, 2.5));
    for (const [fbTag, sz] of [['f', 1], ['b', -1]]) {
      const collar = makeMesh(`rocker_arch_collar_${fbTag}`, collarGeo, matSteel);
      collar.position.set(0, archY0 + 0.02 * S, sz * L.pontoonZ);
      rockerOffset.add(collar);
    }
    collarGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0],
      [0.075 * S, 0],
      [0.082 * S, 0.045 * S],
      [0.064 * S, 0.115 * S],
      [0, 0.135 * S]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('rocker_arch_beacon_base', beaconCapGeo, matSteel));
    beaconBase.position.set(0, archY0 + L.canopyH - 0.02 * S, 0);
    rockerOffset.add(beaconBase);
    beaconCapGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0.01 * S],
      [0.062 * S, 0.065 * S],
      [0.042 * S, 0.11 * S],
      [0, 0.12 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('rocker_arch_beacon_glow', beaconCoreGeo, matGlow, false));
    beaconCore.position.set(0, archY0 + L.canopyH + 0.035 * S, 0);
    rockerOffset.add(beaconCore);
    beaconCoreGeo.dispose();

    // Asymmetric Fluttering Pennant Flag on Top-Right of Arch
    const pennantGeo = makeSubdividedSheet(0.28 * S, 0.14 * S, 0.008 * S, {
      segX: 8,
      segY: 4,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.45,
      curveZ: 0.04 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2,
      centered: false
    });
    const pennant = markNamedPart(makeMesh('rocker_arch_pennant', pennantGeo, matVinyl));
    pennant.position.set(0.03 * S, archY0 + L.canopyH + 0.11 * S, 0);
    pennant.rotation.set(0, 0.25, -Math.PI * 0.46);
    rockerOffset.add(pennant);
    pennantGeo.dispose();
  }

  // 6. Crisp 512x256 Waterpark Branding & Deck Traction Decals
  const matBadgeDecal = makeCanvasDecal('mat_rocker_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#183049';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF4E0';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#47D1E6';
    ctx2d.fillRect(22, h - 54, w - 44, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA ROCKER', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MAX 2 RIDERS', w * 0.5, h * 0.68, w - 72);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.05 });

  mountSurfaceDecal('rocker_front_badge', cradleBase, matBadgeDecal, [0.34 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('rocker_rear_badge', cradleBase, matBadgeDecal, [0.34 * S, 0.088 * S], {
    face: '-z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matDeckDecal = makeCanvasDecal('mat_rocker_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.5);
    ctx2d.lineTo(w * 0.36, h * 0.38);
    ctx2d.lineTo(w * 0.36, h * 0.62);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.76, h * 0.5);
    ctx2d.lineTo(w * 0.64, h * 0.38);
    ctx2d.lineTo(w * 0.64, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('rocker_center_gauge', centerWell, matDeckDecal, [0.24 * S, 0.24 * S], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: L.deckThick * 0.62,
    surfaceOffset: 0.005 * S,
    parent: rockerOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  const seatY = evalArcY(L.seatX) + L.deckThick * 0.92;
  addSocket('seat_point_1', rockerOffset, [-L.seatX, seatY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', rockerOffset, [L.seatX, seatY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', rockerOffset, [0, evalArcY(0) + L.deckThick * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    rockerOffset,
    [0, L.hasCanopyArch ? (evalArcY(0) + L.rPontoon * 0.62 + L.canopyH + 0.16 * S) : (evalArcY(0) + L.deckThick * 0.85), 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider(cradleBase, {
    name: 'col_rocker_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rockerOffset, {
    name: 'col_rocker_hull',
    type: 'box',
    parentNode: rockerOffset,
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