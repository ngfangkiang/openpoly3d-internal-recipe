// Asset: airport_traffic_cone | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Industrial ICAO airport apron traffic cone with anti-jet-blast ballast ring & solar strobe beacon
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'airport_traffic_cone',
  name: 'Airport Traffic Cone',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['airport', 'apron', 'tarmac', 'traffic_cone', 'safety', 'beacon', 'aviation', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex mount for stacking cones, flashing beacons, or clip-on apron notices',
    front_entry: 'Front-facing barrier belt lug on the upper collar for linking tarmac safety chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'icao_orange',
      options: ['icao_orange', 'tarmac_yellow', 'apron_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWeightedRing: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'ICAO Apron Beacon Cone',
      values: { colorway: 'icao_orange', accentColor: '', coneHeight: 0.78, hasStrobeBeacon: true, hasWeightedRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ramp Marker',
      values: { colorway: 'tarmac_yellow', accentColor: '', coneHeight: 0.55, hasStrobeBeacon: false, hasWeightedRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Jet-Blast Runway Cone',
      values: { colorway: 'icao_orange', accentColor: '', coneHeight: 1.05, hasStrobeBeacon: true, hasWeightedRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Apron Strobe Cone',
      values: { colorway: 'apron_lime', accentColor: '#FF9E2C', coneHeight: 0.85, hasStrobeBeacon: true, hasWeightedRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weighted Unlit Taxiway Cone',
      values: { colorway: 'tarmac_yellow', accentColor: '#00E5FF', coneHeight: 0.90, hasStrobeBeacon: false, hasWeightedRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_wheel_chock_pair',
    'apron_retractable_stanchion',
    'runway_edge_taxiway_light',
    'tarmac_marshal_wand_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['icao_orange', 'tarmac_yellow', 'apron_lime'], 'icao_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.55, 1.05, 0.78);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const hasWeightedRing = options.hasWeightedRing !== undefined ? Boolean(options.hasWeightedRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, hasStrobeBeacon, hasWeightedRing, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    icao_orange:   { body: '#F05A1F', rubber: '#2A2F38', band: '#F2F6FA', steel: '#B4C0CC', darkSteel: '#3A414A', beacon: '#FF9E2C' },
    tarmac_yellow: { body: '#F2B824', rubber: '#282D36', band: '#F4F7FA', steel: '#B8C4D0', darkSteel: '#353C46', beacon: '#FF7A1A' },
    apron_lime:    { body: '#8FD129', rubber: '#262C34', band: '#F5F9FC', steel: '#B8C4D0', darkSteel: '#343B44', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.icao_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = 0.44 * S;
  const baseH = 0.056 * S;
  const plinthW = 0.34 * S;
  const plinthH = 0.028 * S;
  const coneStartY = baseH + plinthH - 0.010 * S;
  const coneBodyH = Math.max(0.42 * S, coneHeight * S - coneStartY);
  const coneTopY = coneStartY + coneBodyH;
  const rConeBot = 0.145 * S;
  const rConeTop = 0.044 * S;
  const collarY = coneStartY + coneBodyH * 0.84;
  const collarT = (collarY - coneStartY) / coneBodyH;
  const rCollar = rConeBot + (rConeTop - rConeBot) * collarT + 0.008 * S;
  const beaconBaseY = coneTopY - 0.016 * S;
  const beaconTotalH = hasStrobeBeacon ? 0.175 * S : 0.028 * S;
  const topSocketY = hasStrobeBeacon ? (beaconBaseY + beaconTotalH) : (coneTopY + 0.016 * S);

  const L = strictLayout({
    S, baseW, baseH, plinthW, plinthH, coneStartY, coneBodyH, coneTopY,
    rConeBot, rConeTop, collarY, rCollar, beaconBaseY, beaconTotalH, topSocketY
  });

  const evalConeRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.coneStartY) / L.coneBodyH));
    return L.rConeBot + (L.rConeTop - L.rConeBot) * t;
  };

  const matBody = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_rubber_base', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matBand = makeMat('mat_reflective_band', 'cloth_accent', {
    color: pal.band,
    roughness: 0.24,
    metalness: 0.22,
    emissive: '#EBF5FF',
    emissiveIntensity: nightMode ? 0.44 : 0.04,
    dayEmissive: '#DCE8F5',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#EBF5FF',
    nightEmissiveIntensity: 0.44
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matDarkSteel = makeMat('mat_dark_hardware', 'metal_hardware', {
    color: pal.darkSteel,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matSolar = makeMat('mat_solar_cell', 'secondary_trim', {
    color: '#1F2D42',
    roughness: 0.18,
    metalness: 0.42,
    hdrMetalness: 0.72
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.icao_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.body);
    if (matByName.mat_rubber_base) matByName.mat_rubber_base.color.set(p.rubber);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.darkSteel);
    if (matByName.mat_reflective_band) {
      matByName.mat_reflective_band.color.set(p.band);
      setDayEmissive(matByName.mat_reflective_band, '#DCE8F5', 0.04);
      setNightEmissive(matByName.mat_reflective_band, '#EBF5FF', 0.44);
    }
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.85);
    }
  });

  // 1. Octagonal weighted rubber base slab (resting at y = 0)
  const hw = L.baseW * 0.5;
  const ch = L.baseW * 0.17;
  const octPts = [
    [-hw + ch, -hw], [hw - ch, -hw],
    [hw, -hw + ch], [hw, hw - ch],
    [hw - ch, hw], [-hw + ch, hw],
    [-hw, hw - ch], [-hw, -hw + ch]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.009 * S, {
    axis: 'y',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('cone_base_slab', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Stepped upper base plinth (inset >= 12mm to avoid coplanar Z-fighting)
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.014 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.90
  });
  const plinthMesh = markNamedPart(makeMesh('cone_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.baseH + L.plinthH * 0.5 - 0.005 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 3. Corner anti-skid rubber cleats & side grip ribs
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.4));
  const ribGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.3);
  const sideRefGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.14 * S, 0.004 * S, 1, 2.4);

  let cleatIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`base_cleat_${cleatIdx}`, cleatGeo, matDarkSteel);
      cleat.position.set(sx * (hw - 0.056 * S), L.baseH + 0.004 * S, sz * (hw - 0.056 * S));
      cleat.rotation.y = Math.PI * 0.25;
      animGroup.add(cleat);
      cleatIdx += 1;
    }
    const sideRef = makeMesh(`base_reflector_${sx > 0 ? 'l' : 'r'}`, sideRefGeo, matBand);
    sideRef.position.set(sx * (hw + 0.002 * S), L.baseH * 0.54, 0);
    animGroup.add(sideRef);

    const sideRib = makeMesh(`base_rib_x_${sx > 0 ? 'l' : 'r'}`, ribGeo, matRubber);
    sideRib.rotation.y = Math.PI * 0.5;
    sideRib.position.set(sx * (L.plinthW * 0.5 + 0.014 * S), L.baseH + 0.005 * S, 0);
    animGroup.add(sideRib);
  }
  for (const sz of [-1, 1]) {
    const fbRib = makeMesh(`base_rib_z_${sz > 0 ? 'f' : 'b'}`, ribGeo, matRubber);
    fbRib.position.set(0, L.baseH + 0.005 * S, sz * (L.plinthW * 0.5 + 0.014 * S));
    animGroup.add(fbRib);
  }
  cleatGeo.dispose();
  ribGeo.dispose();
  sideRefGeo.dispose();

  // 4. Sculpted watertight cone body (flared skirt -> smooth taper -> rolled top lip)
  const conePts = [
    [0, L.coneStartY],
    [L.rConeBot + 0.022 * S, L.coneStartY],
    [L.rConeBot + 0.018 * S, L.coneStartY + 0.024 * S],
    [L.rConeBot, L.coneStartY + 0.044 * S],
    [evalConeRadius(L.coneStartY + L.coneBodyH * 0.45), L.coneStartY + L.coneBodyH * 0.45],
    [evalConeRadius(L.coneStartY + L.coneBodyH * 0.88), L.coneStartY + L.coneBodyH * 0.88],
    [L.rConeTop + 0.006 * S, L.coneTopY - 0.014 * S],
    [L.rConeTop + 0.008 * S, L.coneTopY - 0.004 * S],
    [L.rConeTop - 0.006 * S, L.coneTopY],
    [0, L.coneTopY]
  ];
  const coneGeo = makeLatheProfile(conePts, 28, null, 38);
  const coneMesh = markNamedPart(makeMesh('cone_shell', coneGeo, matBody));
  animGroup.add(coneMesh);
  coneGeo.dispose();

  // 5. Twin retro-reflective prismatic bands (stepped proud by 5.5mm)
  const bandStep = 0.0055 * S;
  const bandSpecs = [
    { name: 'cone_band_lower', y0: L.coneStartY + L.coneBodyH * 0.30, y1: L.coneStartY + L.coneBodyH * 0.44 },
    { name: 'cone_band_upper', y0: L.coneStartY + L.coneBodyH * 0.56, y1: L.coneStartY + L.coneBodyH * 0.72 }
  ];
  for (const b of bandSpecs) {
    const r0 = evalConeRadius(b.y0);
    const r1 = evalConeRadius(b.y1);
    const bandGeo = makeLatheProfile([
      [0, b.y0],
      [r0 - 0.004 * S, b.y0],
      [r0 + bandStep, b.y0 + 0.004 * S],
      [r1 + bandStep, b.y1 - 0.004 * S],
      [r1 - 0.004 * S, b.y1],
      [0, b.y1]
    ], 28, null, 32);
    const bandMesh = markNamedPart(makeMesh(b.name, bandGeo, matBand));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 6. Optional heavy anti-jet-blast rubber ballast ring + 4 locking clamps
  if (hasWeightedRing) {
    const yBalBot = L.baseH + L.plinthH - 0.012 * S;
    const yBalTop = yBalBot + 0.064 * S;
    const rBalIn = L.rConeBot - 0.004 * S;
    const rBalOut = L.rConeBot + 0.042 * S;
    const ballastGeo = makeLatheProfile([
      [0, yBalBot],
      [rBalOut, yBalBot],
      [rBalOut + 0.006 * S, yBalBot + 0.018 * S],
      [rBalOut - 0.006 * S, yBalTop - 0.012 * S],
      [rBalIn + 0.010 * S, yBalTop],
      [0, yBalTop]
    ], 24, null, 36);
    const ballastMesh = markNamedPart(makeMesh('ballast_ring', ballastGeo, matRubber));
    animGroup.add(ballastMesh);
    ballastGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.054 * S, 0.006 * S, 2, 2.5));
    const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6)));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.sin(ang) * (rBalOut - 0.004 * S);
      const cz = Math.cos(ang) * (rBalOut - 0.004 * S);

      const clampMesh = makeMesh(`ballast_clamp_${i + 1}`, clampGeo, matSteel);
      clampMesh.position.set(cx, yBalBot + 0.026 * S, cz);
      clampMesh.rotation.y = ang;
      animGroup.add(clampMesh);

      const bolt = makeMesh(`ballast_bolt_${i + 1}`, boltGeo, matDarkSteel);
      bolt.position.set(cx, yBalBot + 0.057 * S, cz);
      animGroup.add(bolt);
    }
    clampGeo.dispose();
    boltGeo.dispose();
  }

  // 7. Upper 4-way barrier belt attachment collar + front stainless clip ring
  const collarH = 0.034 * S;
  const collarGeo = makeLatheProfile([
    [0, L.collarY - collarH * 0.5],
    [L.rCollar + 0.004 * S, L.collarY - collarH * 0.5],
    [L.rCollar + 0.009 * S, L.collarY - collarH * 0.25],
    [L.rCollar + 0.009 * S, L.collarY + collarH * 0.25],
    [L.rCollar + 0.003 * S, L.collarY + collarH * 0.5],
    [0, L.collarY + collarH * 0.5]
  ], 24, null, 34);
  const collarMesh = markNamedPart(makeMesh('collar_ring', collarGeo, matDarkSteel));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const [idx, dx, dz] of [[1, 0, 1], [2, 0, -1], [3, 1, 0], [4, -1, 0]]) {
    const lug = makeMesh(`collar_lug_${idx}`, lugGeo, matSteel);
    lug.position.set(dx * (L.rCollar + 0.011 * S), L.collarY, dz * (L.rCollar + 0.011 * S));
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const clipRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 14);
  const clipRing = markNamedPart(makeMesh('front_clip_ring', clipRingGeo, matSteel));
  clipRing.position.set(0, L.collarY - 0.008 * S, L.rCollar + 0.024 * S);
  animGroup.add(clipRing);
  clipRingGeo.dispose();

  // 8. Optional aviation solar strobe beacon OR molded grip cap
  if (hasStrobeBeacon) {
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconBaseY, 0], {
      role: 'beacon_lamp',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y']
    }));

    const rHousing = L.rConeTop + 0.020 * S;
    const housingH = 0.056 * S;
    const housingGeo = makeLatheProfile([
      [0, 0],
      [rHousing - 0.004 * S, 0],
      [rHousing, 0.010 * S],
      [rHousing, housingH - 0.010 * S],
      [rHousing + 0.006 * S, housingH],
      [0, housingH]
    ], 24, null, 34);
    const housingMesh = markNamedPart(makeMesh('beacon_housing', housingGeo, matDarkSteel));
    beaconPivot.add(housingMesh);
    housingGeo.dispose();

    const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.006 * S, 0.012 * S],
      [0.013 * S, 0.012 * S], [0.013 * S, 0.022 * S], [0, 0.022 * S]
    ], 12, null, 32));
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`beacon_thumbscrew_${sx > 0 ? 'l' : 'r'}`, screwGeo, matSteel);
      screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      screw.position.set(sx * (rHousing - 0.004 * S), housingH * 0.45, 0);
      beaconPivot.add(screw);
    }
    screwGeo.dispose();

    // Glowing inner LED strobe core
    const ledCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)));
    const ledCore = markNamedPart(makeMesh('beacon_led_core', ledCoreGeo, matBeaconCore, false));
    ledCore.position.set(0, housingH + 0.044 * S, 0);
    beaconPivot.add(ledCore);
    ledCoreGeo.dispose();

    // Translucent Fresnel dome lens
    const lensH = 0.088 * S;
    const rLens = rHousing - 0.006 * S;
    const lensGeo = makeLatheProfile([
      [0, housingH - 0.006 * S],
      [rLens, housingH - 0.006 * S],
      [rLens + 0.003 * S, housingH + lensH * 0.30],
      [rLens, housingH + lensH * 0.55],
      [rLens + 0.002 * S, housingH + lensH * 0.78],
      [rLens * 0.78, housingH + lensH],
      [0, housingH + lensH]
    ], 24, null, 40);
    const lensMesh = markNamedPart(makeMesh('beacon_dome_lens', lensGeo, matBeaconLens, false));
    beaconPivot.add(lensMesh);
    lensGeo.dispose();

    // Top protective cap + solar panel disc + 4 wire guard struts
    const capY = housingH + lensH - 0.004 * S;
    const capH = 0.026 * S;
    const rCap = rHousing + 0.004 * S;
    const capGeo = makeLatheProfile([
      [0, capY],
      [rCap, capY],
      [rCap, capY + capH * 0.55],
      [rCap - 0.008 * S, capY + capH],
      [0, capY + capH]
    ], 24, null, 34);
    const capMesh = markNamedPart(makeMesh('beacon_top_cap', capGeo, matDarkSteel));
    beaconPivot.add(capMesh);
    capGeo.dispose();

    const solarGeo = makeLatheProfile([
      [0, capY + capH - 0.002 * S],
      [rCap - 0.015 * S, capY + capH - 0.002 * S],
      [rCap - 0.017 * S, capY + capH + 0.006 * S],
      [0, capY + capH + 0.006 * S]
    ], 20, null, 32);
    const solarMesh = markNamedPart(makeMesh('beacon_solar_disc', solarGeo, matSolar));
    beaconPivot.add(solarMesh);
    solarGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = Math.sin(ang) * (rHousing + 0.001 * S);
      const gz = Math.cos(ang) * (rHousing + 0.001 * S);
      makeStrutBetween(
        `beacon_cage_strut_${i + 1}`,
        [gx, housingH - 0.004 * S, gz],
        [gx, capY + 0.006 * S, gz],
        0.004 * S,
        matSteel,
        { embed: 0.008 * S, radialSeg: 8, parent: beaconPivot }
      );
    }
  } else {
    const gripCapGeo = makeLatheProfile([
      [0, L.coneTopY - 0.014 * S],
      [L.rConeTop + 0.012 * S, L.coneTopY - 0.014 * S],
      [L.rConeTop + 0.014 * S, L.coneTopY + 0.008 * S],
      [L.rConeTop + 0.004 * S, L.coneTopY + 0.016 * S],
      [0, L.coneTopY + 0.016 * S]
    ], 24, null, 34);
    const gripCap = markNamedPart(makeMesh('cone_grip_cap', gripCapGeo, matRubber));
    animGroup.add(gripCap);
    gripCapGeo.dispose();
  }

  // 9. Front & Rear aviation tarmac stencil decals on the octagonal base
  const matFrontStencil = makeCanvasDecal('mat_cone_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.fillStyle = '#1E232A';
    for (let x = -16; x < w + 16; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 6, 16);
      ctx2d.lineTo(x - 8, 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APRON SAFE', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.06, transparent: false });

  mountSurfaceDecal('cone_front_stencil', baseMesh, matFrontStencil, [0.19 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_cone_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F05A1F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RWY-09L', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.06, transparent: false });

  mountSurfaceDecal('cone_rear_stencil', baseMesh, matRearStencil, [0.18 * S, 0.034 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.collarY, L.rCollar + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(baseMesh, {
    name: 'col_cone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_cone_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.coneStartY + (L.topSocketY - L.coneStartY) * 0.5, 0],
    radius: L.rConeBot * 0.82,
    height: Math.max(0.20 * S, L.topSocketY - L.coneStartY),
    axis: 'y',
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