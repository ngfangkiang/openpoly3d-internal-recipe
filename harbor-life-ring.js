// Asset: harbor_life_ring | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coastal harbor rescue station with sculpted lifebuoy ring, rope beckets, beacon lantern, and enamel safety sign.

export const meta = {
  id: 'harbor_life_ring',
  name: 'Harbor Life Ring',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_rescue_station', 'day_night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'lifebuoy', 'life_ring', 'maritime', 'coastal', 'rescue', 'fishing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Post crown mount for harbor lantern, seagull perch, or status beacon',
    front_entry: 'Dockside front clearance point for rescue interaction or placed gear',
    slot_1: 'Side cleat hook for hanging rescue rope coils or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastguard_orange',
      options: ['coastguard_orange', 'maritime_navy', 'vintage_crimson']
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.33,
      min: 0.26,
      max: 0.40,
      step: 0.01
    },
    hasBeaconLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRescueSign: {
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
      label: 'Coastguard Harbor Post',
      values: { colorway: 'coastguard_orange', postHeight: 1.55, ringRadius: 0.33, hasBeaconLight: true, hasRescueSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Post',
      values: { colorway: 'maritime_navy', postHeight: 1.20, ringRadius: 0.26, hasBeaconLight: false, hasRescueSign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Breakwater Station',
      values: { colorway: 'coastguard_orange', postHeight: 1.95, ringRadius: 0.40, hasBeaconLight: true, hasRescueSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Beacon',
      values: { colorway: 'maritime_navy', postHeight: 1.60, ringRadius: 0.34, hasBeaconLight: true, hasRescueSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Pier Lifebuoy',
      values: { colorway: 'vintage_crimson', postHeight: 1.40, ringRadius: 0.36, hasBeaconLight: false, hasRescueSign: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_lantern_post',
    'cozy_tackle_crate',
    'harbor_bell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, rand,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastguard_orange', 'maritime_navy', 'vintage_crimson'], 'coastguard_orange');
  const postHeight = clamp(options.postHeight, 1.20, 1.95, 1.55);
  const ringRadius = clamp(options.ringRadius, 0.26, 0.40, 0.33);
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const hasRescueSign = options.hasRescueSign !== undefined ? Boolean(options.hasRescueSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, postHeight, ringRadius, hasBeaconLight, hasRescueSign, nightMode, scale: scaleVal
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
    coastguard_orange: {
      ring: '#E85D2A', band: '#F5EFE6', wood: '#8B623D', woodDark: '#5D3E24',
      brass: '#D4A24C', iron: '#3A424D', rope: '#D6B98C', glass: '#B8E8FF',
      beacon: '#FF9E2C', signBg: '#1F3A52', signAccent: '#E85D2A'
    },
    maritime_navy: {
      ring: '#24528A', band: '#F2F6FA', wood: '#7D5B3E', woodDark: '#4D3725',
      brass: '#D8AD58', iron: '#343C47', rope: '#D8C29D', glass: '#9CE5FF',
      beacon: '#00E5FF', signBg: '#182C42', signAccent: '#38BDF8'
    },
    vintage_crimson: {
      ring: '#B8323A', band: '#F7EEDB', wood: '#7A4E2D', woodDark: '#4C2E1A',
      brass: '#C99642', iron: '#3E3936', rope: '#CBB084', glass: '#D2EEF8',
      beacon: '#FFAA3B', signBg: '#3D221C', signAccent: '#E0A44B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastguard_orange;

  const S = scaleVal;
  const postH = postHeight * S;
  const rRing = ringRadius * S;
  const rTube = rRing * 0.27;
  const rOuter = rRing + rTube;
  const rInner = rRing - rTube;
  const plinthW = 0.42 * S;
  const plinthD = 0.42 * S;
  const plinthH = 0.085 * S;
  const flangeW = 0.27 * S;
  const flangeD = 0.27 * S;
  const flangeH = 0.036 * S;
  const postW = 0.165 * S;
  const postD = 0.165 * S;
  const postBotY = plinthH - 0.015 * S;
  const postShaftH = postH - postBotY;
  const capH = 0.068 * S;
  const rawRingY = Math.max(plinthH + rOuter + 0.08 * S, postH * 0.58);
  const ringCenterY = Math.min(rawRingY, postH - rOuter - 0.05 * S);
  const ringCenterZ = postD * 0.5 + rTube * 0.86 + 0.048 * S;
  const hookY = ringCenterY + rInner;
  const signW = 0.28 * S;
  const signH = 0.21 * S;
  const signD = 0.028 * S;
  const signCenterX = postW * 0.5 + signW * 0.5 + 0.095 * S;
  const signCenterY = Math.min(postH - 0.19 * S, ringCenterY + rRing * 0.48);
  const signCenterZ = -0.012 * S;
  const cleatY = Math.max(plinthH + 0.26 * S, ringCenterY - rRing * 0.35);
  const beaconBaseY = postH + capH - 0.012 * S;
  const beaconH = 0.22 * S;

  const L = strictLayout({
    S, postH, rRing, rTube, rOuter, rInner,
    plinthW, plinthD, plinthH, flangeW, flangeD, flangeH,
    postW, postD, postBotY, postShaftH, capH,
    ringCenterY, ringCenterZ, hookY,
    signW, signH, signD, signCenterX, signCenterY, signCenterZ,
    cleatY, beaconBaseY, beaconH
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRing = makeMat('mat_ring_vinyl', 'primary_surface', {
    color: pal.ring, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matBand = makeMat('mat_ring_band', 'secondary_trim', {
    color: pal.band, roughness: 0.34, metalness: 0.06,
    emissive: pal.band, emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: pal.band, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.band, nightEmissiveIntensity: 0.26
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastguard_orange;
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.woodDark);
    if (matByName.mat_ring_vinyl) matByName.mat_ring_vinyl.color.set(p.ring);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_ring_band) {
      matByName.mat_ring_band.color.set(p.band);
      setDayEmissive(matByName.mat_ring_band, p.band, 0.0);
      setNightEmissive(matByName.mat_ring_band, p.band, 0.26);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
      setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.008 * S, 2, 2.5, 0.95));
  const flangeMesh = markNamedPart(makeMesh('post_iron_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.010 * S, 8);
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * L.plinthW * 0.36;
      const bz = sz * L.plinthD * 0.36;
      const washer = makeMesh(`plinth_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matIron);
      washer.position.set(bx, L.plinthH + 0.002 * S, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(bx, L.plinthH + 0.012 * S, bz);
      animGroup.add(bolt);
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postShaftH, L.postD, 0.020 * S, 2, smoothVal, 0.94);
  const postMesh = markNamedPart(makeMesh('harbor_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.postBotY + L.postShaftH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const bandHeights = [L.plinthH + 0.18 * S, L.postH - 0.13 * S];
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [bIdx, by] of bandHeights.entries()) {
    const u = Math.max(0, Math.min(1, (by - L.postBotY) / L.postShaftH));
    const tScale = 1 - 0.06 * u;
    const bw = L.postW * tScale + 0.018 * S;
    const bd = L.postD * tScale + 0.018 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.036 * S, bd, 0.006 * S, 1, 2.6));
    const bandMesh = makeMesh(`post_iron_band_${bIdx + 1}`, bandGeo, matIron);
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const [rIdx, rx, rz] of [[1, bw * 0.5 + 0.002 * S, 0], [2, -bw * 0.5 - 0.002 * S, 0], [3, 0, bd * 0.5 + 0.002 * S], [4, 0, -bd * 0.5 - 0.002 * S]]) {
      const rv = makeMesh(`post_band_rivet_${bIdx + 1}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(rx, by, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  makeStrutBetween(
    'rear_timber_brace',
    [0, L.plinthH - 0.006 * S, -L.plinthD * 0.36],
    [0, Math.min(L.postH * 0.44, L.plinthH + 0.42 * S), -L.postD * 0.32],
    [0.028 * S, 0.024 * S],
    matWoodDark,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const rearTag = makeMesh('rear_inspection_plate', rearTagGeo, matBrass);
  rearTag.position.set(0, L.postH * 0.68, -(L.postD * 0.47 + 0.005 * S));
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  const rCap = L.postW * 0.66;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCap, 0],
    [rCap * 1.03, L.capH * 0.24],
    [rCap * 0.72, L.capH * 0.78],
    [rCap * 0.26, L.capH],
    [0, L.capH]
  ], 16));
  const capMesh = markNamedPart(makeMesh('post_brass_cap', capGeo, matBrass));
  capMesh.position.set(0, L.postH - 0.010 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  if (hasBeaconLight) {
    const rBase = 0.072 * S;
    const rLens = 0.056 * S;
    const lensH = L.beaconH * 0.56;
    const beaconPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rBase, 0], [rBase, 0.024 * S], [rLens * 1.08, 0.042 * S], [0, 0.042 * S]
    ], 16));
    const beaconPlinth = markNamedPart(makeMesh('beacon_base_collar', beaconPlinthGeo, matBrass));
    beaconPlinth.position.set(0, L.beaconBaseY, 0);
    animGroup.add(beaconPlinth);
    beaconPlinthGeo.dispose();

    const lensY = L.beaconBaseY + 0.036 * S;
    const glassGeo = makeLatheProfile([
      [0, 0], [rLens, 0], [rLens * 1.04, lensH * 0.5], [rLens * 0.96, lensH], [0, lensH]
    ], 18);
    const glassMesh = markNamedPart(makeMesh('beacon_fresnel_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, lensY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, lensY + lensH * 0.5, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLens * 0.52, 0)));
    const bulbMesh = makeMesh('beacon_filament_core', bulbGeo, matBeaconCore, false);
    beaconCorePivot.add(bulbMesh);
    bulbGeo.dispose();

    const hoodY = lensY + lensH - 0.008 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rBase * 1.12, 0], [rBase * 1.08, 0.020 * S], [rBase * 0.42, 0.068 * S], [0, 0.078 * S]
    ], 16));
    const hoodMesh = markNamedPart(makeMesh('beacon_weather_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, hoodY, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 14);
    const finialMesh = makeMesh('beacon_top_ring', finialGeo, matBrass);
    finialMesh.position.set(0, hoodY + 0.088 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cx = Math.cos(ang) * (rLens + 0.011 * S);
      const cz = Math.sin(ang) * (rLens + 0.011 * S);
      makeStrutBetween(
        `beacon_cage_bar_${i + 1}`,
        [cx, L.beaconBaseY + 0.020 * S, cz],
        [cx, hoodY + 0.012 * S, cz],
        0.006 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const hookPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const hookPlate = markNamedPart(makeMesh('cradle_backplate', hookPlateGeo, matIron));
  hookPlate.position.set(0, L.hookY + 0.012 * S, L.postD * 0.46);
  animGroup.add(hookPlate);
  hookPlateGeo.dispose();

  const hookPts = [
    [0, L.hookY - 0.012 * S, L.postD * 0.34],
    [0, L.hookY - 0.016 * S, L.ringCenterZ - 0.022 * S],
    [0, L.hookY - 0.010 * S, L.ringCenterZ + 0.012 * S],
    [0, L.hookY + 0.022 * S, L.ringCenterZ + L.rTube * 0.92],
    [0, L.hookY + 0.068 * S, L.ringCenterZ + L.rTube * 1.02]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 18, 10, {
    profile: 'round', capEnds: true
  });
  const hookMesh = markNamedPart(makeMesh('cradle_top_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lowerRestY = L.ringCenterY - L.rInner;
  makeStrutBetween(
    'cradle_lower_arm',
    [0, lowerRestY, L.postD * 0.34],
    [0, lowerRestY, L.ringCenterZ - L.rTube * 0.72],
    0.013 * S,
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  const bumperGeo = makeRoundedBox(0.088 * S, 0.036 * S, 0.034 * S, 0.010 * S, 1, 2.4);
  const bumperMesh = makeMesh('cradle_lower_bumper', bumperGeo, matBrass);
  bumperMesh.position.set(0, lowerRestY, L.ringCenterZ - L.rTube * 0.84);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_pivot', animGroup, [0, L.hookY, L.ringCenterZ], {
    role: 'swing_prop',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-10, 32], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.42 }
  }));

  const localRingY = -L.rInner;
  const ringPts = [];
  const segRing = 36;
  for (let i = 0; i < segRing; i++) {
    const a = (i / segRing) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rRing, localRingY + Math.sin(a) * L.rRing, 0]);
  }
  const lifeRingGeo = makeTaperedTube(ringPts, L.rTube, 40, 16, {
    closed: true, profile: 'round', aspect: 0.84, normalHint: [0, 0, 1]
  });
  const lifeRingMesh = markNamedPart(makeMesh('lifebuoy_ring_body', lifeRingGeo, matRing));
  ringPivot.add(lifeRingMesh);
  lifeRingGeo.dispose();

  const bandAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const [idx, centerA] of bandAngles.entries()) {
    const arcPts = [];
    const span = 0.24;
    for (let k = 0; k <= 8; k++) {
      const a = centerA - span + (k / 8) * (span * 2);
      arcPts.push([Math.cos(a) * L.rRing, localRingY + Math.sin(a) * L.rRing, 0]);
    }
    const sleeveGeo = makeTaperedTube(arcPts, L.rTube + 0.008 * S, 10, 14, {
      profile: 'round', aspect: 0.85, normalHint: [0, 0, 1], capEnds: true
    });
    const sleeveMesh = makeMesh(`lifebuoy_reflective_band_${idx + 1}`, sleeveGeo, matBand);
    ringPivot.add(sleeveMesh);
    sleeveGeo.dispose();
  }

  const cardinalAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  const rBecket = L.rOuter + 0.012 * S;
  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const knotGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, seed: 11 });

  for (const [idx, ca] of cardinalAngles.entries()) {
    const strapPts = [];
    const span = 0.085;
    for (let k = 0; k <= 4; k++) {
      const a = ca - span + (k / 4) * (span * 2);
      strapPts.push([Math.cos(a) * L.rRing, localRingY + Math.sin(a) * L.rRing, 0]);
    }
    const strapGeo = makeTaperedTube(strapPts, L.rTube + 0.011 * S, 6, 12, {
      profile: 'round', aspect: 0.86, normalHint: [0, 0, 1], capEnds: true
    });
    const strapMesh = makeMesh(`lifebuoy_becket_strap_${idx + 1}`, strapGeo, matBand);
    ringPivot.add(strapMesh);
    strapGeo.dispose();

    const gx = Math.cos(ca) * rBecket;
    const gy = localRingY + Math.sin(ca) * rBecket;
    const grom = makeMesh(`lifebuoy_d_ring_${idx + 1}`, grommetGeo, matBrass);
    grom.position.set(gx, gy, 0);
    grom.rotation.z = ca;
    ringPivot.add(grom);

    const knot = makeMesh(`lifebuoy_rope_knot_${idx + 1}`, knotGeo, matRope);
    knot.position.set(Math.cos(ca) * (rBecket + 0.008 * S), localRingY + Math.sin(ca) * (rBecket + 0.008 * S), 0);
    ringPivot.add(knot);
  }
  grommetGeo.dispose();
  knotGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a0 = cardinalAngles[i];
    const a1 = a0 + Math.PI * 0.5;
    const ropePts = [];
    const steps = 10;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const a = a0 + (a1 - a0) * t;
      const drape = Math.sin(t * Math.PI) * (0.044 * S);
      const rr = rBecket + 0.006 * S + drape;
      const zWave = Math.sin(t * Math.PI) * 0.014 * S * (i % 2 === 0 ? 1 : -1);
      ropePts.push([Math.cos(a) * rr, localRingY + Math.sin(a) * rr, zWave]);
    }
    const ropeArcGeo = makeTaperedTube(ropePts, 0.0145 * S, 14, 8, { profile: 'round', capEnds: true });
    const ropeArc = makeMesh(`lifebuoy_grab_rope_${i + 1}`, ropeArcGeo, matRope);
    ringPivot.add(ropeArc);
    ropeArcGeo.dispose();
  }

  if (hasRescueSign) {
    makeStrutBetween(
      'sign_bracket_top',
      [L.postW * 0.36, L.signCenterY + L.signH * 0.28, L.signCenterZ],
      [L.signCenterX - L.signW * 0.42, L.signCenterY + L.signH * 0.28, L.signCenterZ],
      0.010 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'sign_bracket_bot',
      [L.postW * 0.36, L.signCenterY - L.signH * 0.28, L.signCenterZ],
      [L.signCenterX - L.signW * 0.42, L.signCenterY - L.signH * 0.28, L.signCenterZ],
      0.010 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.009 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('harbor_rescue_sign', signFrameGeo, matIron));
    signBoard.position.set(L.signCenterX, L.signCenterY, L.signCenterZ);
    signBoard.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(signBoard);
    signFrameGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_harbor_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F5EFE6';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.signAccent;
      ctx2d.fillRect(22, 22, w - 44, 52);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RESCUE', w * 0.5, 48, w - 56);
      ctx2d.strokeStyle = '#F5EFE6';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.58, 34, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5EFE6';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('PIER 04', w * 0.5, h - 38, w - 56);
    }, { width: 256, height: 192, roughness: 0.30, metalness: 0.14 });

    mountSurfaceDecal('sign_front_graphic', signBoard, matSignDecal, [L.signW * 0.88, L.signH * 0.86], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_back_graphic', signBoard, matSignDecal, [L.signW * 0.88, L.signH * 0.86], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const cleatX = -(L.postW * 0.46 + 0.018 * S);
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.064 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    const cleatBase = markNamedPart(makeMesh('side_rope_cleat', cleatBaseGeo, matBrass));
    cleatBase.position.set(cleatX, L.cleatY, 0);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const hornPts = [
      [cleatX - 0.016 * S, L.cleatY, -0.068 * S],
      [cleatX - 0.022 * S, L.cleatY, 0],
      [cleatX - 0.016 * S, L.cleatY, 0.068 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.009 * S, 0.013 * S, 0.009 * S], 12, 8, { profile: 'round', capEnds: true });
    const hornMesh = makeMesh('side_cleat_horns', hornGeo, matBrass);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const coilPts = [];
      const cxOff = cleatX - 0.032 * S - c * 0.018 * S;
      const coilRx = 0.056 * S;
      const coilRy = 0.125 * S;
      const coilCy = L.cleatY - coilRy + 0.018 * S;
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        coilPts.push([cxOff + Math.sin(a * 2) * 0.004 * S, coilCy + Math.sin(a) * coilRy, Math.cos(a) * coilRx]);
      }
      const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 18, 8, { closed: true, profile: 'round' });
      const coilMesh = makeMesh(`throw_line_coil_${c + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
  }

  const topSocketY = hasBeaconLight ? L.beaconBaseY + L.beaconH + 0.08 * S : L.postH + L.capH;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.postW * 0.5 + 0.05 * S), L.cleatY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([plinthMesh, postMesh, capMesh], {
    name: 'col_harbor_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(ringPivot, {
    name: 'col_life_ring',
    type: 'box',
    parentNode: ringPivot,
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