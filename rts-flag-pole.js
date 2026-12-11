// Asset: rts_flag_pole | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS capture flag pole with stepped octagonal plinth, prismatic hoist carriage, skinned banner, and beacon finial.

export const meta = {
  id: 'rts_flag_pole',
  name: 'RTS Capture Flag Pole',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'capture_point', 'faction_colorway', 'animated_flag', 'night_beacon'],
  sceneTags: ['rts', 'flag', 'flagpole', 'capture_point', 'base', 'banner', 'tactical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front tactical approach pad facing +Z for unit capture interactions',
    roof_mount: 'Finial apex socket for rank stars, status beacons, or capture VFX',
    flag_mount: 'Sliding hoist carriage socket on the mast for swapping faction banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_alliance',
      options: ['cobalt_alliance', 'crimson_vanguard', 'emerald_frontier', 'amber_syndicate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.2,
      max: 5.4,
      step: 0.2
    },
    hasFortifiedBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoistRatio: {
      type: 'number',
      group: 'state',
      default: 0.95,
      min: 0.25,
      max: 1.0,
      step: 0.05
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Alliance Capture Point',
      values: { colorway: 'cobalt_alliance', accentColor: '', poleHeight: 4.2, hasFortifiedBase: true, hoistRatio: 0.95, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Field Outpost Pole',
      values: { colorway: 'emerald_frontier', accentColor: '', poleHeight: 3.2, hasFortifiedBase: false, hoistRatio: 0.65, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Bastion Standard',
      values: { colorway: 'crimson_vanguard', accentColor: '', poleHeight: 5.4, hasFortifiedBase: true, hoistRatio: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Beacon Pole',
      values: { colorway: 'amber_syndicate', accentColor: '#00E5FF', poleHeight: 4.4, hasFortifiedBase: true, hoistRatio: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Contested Half-Mast Standard',
      values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', poleHeight: 4.8, hasFortifiedBase: false, hoistRatio: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_command_bunker',
    'rts_supply_depot',
    'rts_radar_tower',
    'rts_sandbag_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_alliance', 'crimson_vanguard', 'emerald_frontier', 'amber_syndicate'], 'cobalt_alliance');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 3.2, 5.4, 4.2);
  const hasFortifiedBase = options.hasFortifiedBase !== undefined ? Boolean(options.hasFortifiedBase) : true;
  const hoistRatio = clamp(options.hoistRatio, 0.25, 1.0, 0.95);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasFortifiedBase, hoistRatio, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cobalt_alliance:  { flag: '#2F6FD6', armor: '#3B567D', stone: '#767E8A', steel: '#A8B6C4', brass: '#D4A24C', sandbag: '#B9A482', glow: '#00E5FF' },
    crimson_vanguard: { flag: '#C93B4B', armor: '#6E333C', stone: '#6D717A', steel: '#9CA6B2', brass: '#DFAA4E', sandbag: '#A99678', glow: '#FF5E4D' },
    emerald_frontier: { flag: '#3B8C5A', armor: '#385C47', stone: '#737D78', steel: '#A2B0AC', brass: '#CFA150', sandbag: '#B8A886', glow: '#4AF2A1' },
    amber_syndicate:  { flag: '#D98A2B', armor: '#5C4B38', stone: '#78756E', steel: '#A8A69E', brass: '#E2B454', sandbag: '#B29E7C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_alliance;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.24 * S;
  const pedestalH = 0.34 * S;
  const mastBaseY = plinthH + pedestalH - 0.04 * S;
  const mastLen = Math.max(2.4 * S, poleHeight * S - mastBaseY - 0.36 * S);
  const mastTopY = mastBaseY + mastLen;
  const finialCenterY = mastTopY + 0.17 * S;
  const finialTopY = mastTopY + 0.34 * S;
  const flagW = 1.18 * S;
  const flagH = 0.70 * S;
  const hoistMinY = mastBaseY + 0.56 * S + flagH * 0.5;
  const hoistMaxY = mastTopY - 0.14 * S - flagH * 0.5;
  const hoistTravel = Math.max(0.6 * S, hoistMaxY - hoistMinY);

  const L = strictLayout({
    S,
    hasFortifiedBase,
    rPlinthOuter: 0.90 * S,
    rPlinthDeck: 0.74 * S,
    plinthH,
    pedestalH,
    rPedestalBot: 0.28 * S,
    rPedestalTop: 0.17 * S,
    mastBaseY,
    mastLen,
    mastTopY,
    rMastBase: 0.072 * S,
    rMastMid: 0.058 * S,
    rMastTop: 0.042 * S,
    finialCenterY,
    finialTopY,
    rBeacon: 0.095 * S,
    flagW,
    flagH,
    hoistMinY,
    hoistMaxY,
    hoistTravel
  });

  const matStone = makeMat('mat_rts_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_rts_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_rts_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDarkIron = makeMat('mat_rts_dark_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_rts_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlag = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.flag, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold'
  });
  const matSandbag = makeMat('mat_rts_sandbag', 'secondary_trim', {
    color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_rts_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_alliance;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rts_stone) matByName.mat_rts_stone.color.set(p.stone);
    if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
    if (matByName.mat_rts_steel) matByName.mat_rts_steel.color.set(p.steel);
    if (matByName.mat_rts_brass) matByName.mat_rts_brass.color.set(p.brass);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.flag);
    if (matByName.mat_rts_sandbag) matByName.mat_rts_sandbag.color.set(p.sandbag);
    if (matByName.mat_rts_beacon) {
      matByName.mat_rts_beacon.color.set(g);
      setDayEmissive(matByName.mat_rts_beacon, g, 0.26);
      setNightEmissive(matByName.mat_rts_beacon, g, 1.50);
    }
  });

  // 1. Stepped Octagonal Concrete Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthOuter, 0],
    [L.rPlinthOuter, L.plinthH * 0.48],
    [L.rPlinthOuter - 0.06 * S, L.plinthH * 0.56],
    [L.rPlinthDeck + 0.04 * S, L.plinthH * 0.56],
    [L.rPlinthDeck, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 38));
  const plinthMesh = markNamedPart(makeMesh('flag_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Armor trim ring inset on plinth deck
  const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rPedestalBot + 0.14 * S, L.plinthH - 0.01 * S],
    [L.rPedestalBot + 0.11 * S, L.plinthH + 0.045 * S],
    [0, L.plinthH + 0.045 * S]
  ], 8, null, 36));
  const trimRing = makeMesh('flag_plinth_trim_ring', trimRingGeo, matArmor);
  trimRing.rotation.y = Math.PI / 8;
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  // 2. Tapered Armored Mast Pedestal & Flange Bolts
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH + 0.02 * S],
    [L.rPedestalBot, L.plinthH + 0.02 * S],
    [L.rPedestalBot * 0.94, L.plinthH + 0.08 * S],
    [L.rPedestalTop * 1.18, L.plinthH + L.pedestalH * 0.72],
    [L.rPedestalTop, L.plinthH + L.pedestalH],
    [0, L.plinthH + L.pedestalH]
  ], 12, null, 36));
  const pedMesh = markNamedPart(makeMesh('flag_mast_pedestal', pedGeo, matDarkIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const rBolt = 0.022 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`pedestal_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rPedestalBot + 0.055 * S), L.plinthH + 0.048 * S, Math.sin(ang) * (L.rPedestalBot + 0.055 * S));
    bolt.scale.set(1, 0.65, 1);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4 Structural Buttress Fins bridging Pedestal to Plinth
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.10 * S, 0],
    [0.44 * S, 0],
    [0.40 * S, 0.07 * S],
    [0.20 * S, L.pedestalH + 0.14 * S],
    [0.06 * S, L.pedestalH + 0.14 * S]
  ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fin = makeMesh(`pedestal_buttress_${i + 1}`, finGeo, matArmor);
    fin.position.set(0, L.plinthH - 0.01 * S, 0);
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Tapered Multi-Section Tactical Mast
  const mastGeo = makeLatheProfile([
    [0, L.mastBaseY],
    [L.rMastBase, L.mastBaseY],
    [L.rMastBase * 0.94, L.mastBaseY + L.mastLen * 0.36],
    [L.rMastMid * 1.18, L.mastBaseY + L.mastLen * 0.38],
    [L.rMastMid * 1.18, L.mastBaseY + L.mastLen * 0.42],
    [L.rMastMid, L.mastBaseY + L.mastLen * 0.43],
    [L.rMastTop * 1.15, L.mastBaseY + L.mastLen * 0.76],
    [L.rMastTop * 1.24, L.mastBaseY + L.mastLen * 0.78],
    [L.rMastTop * 1.24, L.mastBaseY + L.mastLen * 0.81],
    [L.rMastTop, L.mastBaseY + L.mastLen * 0.82],
    [L.rMastTop * 0.92, L.mastTopY],
    [0, L.mastTopY]
  ], 14, null, 34);
  const mastMesh = markNamedPart(makeMesh('flag_mast_shaft', mastGeo, matSteel));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Decorative Brass Coupler Rings
  const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [L.rMastMid * 1.38, -0.045 * S],
    [L.rMastMid * 1.44, 0],
    [L.rMastMid * 1.38, 0.045 * S],
    [0, 0.045 * S]
  ], 12, null, 32));
  for (const [ci, frac] of [[1, 0.40], [2, 0.795]]) {
    const ring = makeMesh(`mast_coupler_${ci}`, couplerGeo, matBrass);
    ring.position.set(0, L.mastBaseY + L.mastLen * frac, 0);
    animGroup.add(ring);
  }
  couplerGeo.dispose();

  // Top Halyard Pulley & Lower Rope Cleat + Halyard Cord
  const pulleyBracket = makeMesh('halyard_pulley_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, 0.055 * S, 0.012 * S, 1, 2.5)), matBrass);
  pulleyBracket.position.set(L.rMastTop + 0.04 * S, L.mastTopY - 0.07 * S, 0);
  animGroup.add(pulleyBracket);

  const cleatY = L.mastBaseY + 0.54 * S;
  const ropeCleat = makeMesh('halyard_rope_cleat', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.14 * S, 0.042 * S, 0.010 * S, 1, 2.5)), matBrass);
  ropeCleat.position.set(L.rMastBase + 0.028 * S, cleatY, 0);
  animGroup.add(ropeCleat);

  makeStrutBetween(
    'halyard_cord',
    [L.rMastBase + 0.048 * S, cleatY + 0.04 * S, 0],
    [L.rMastTop + 0.072 * S, L.mastTopY - 0.07 * S, 0],
    0.008 * S, matDarkIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
  );

  // 4. Finial Beacon Spire (core_pivot)
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastTopY - 0.02 * S],
    [L.rMastTop * 1.65, L.mastTopY - 0.02 * S],
    [L.rMastTop * 2.1, L.mastTopY + 0.06 * S],
    [L.rMastTop * 1.45, L.mastTopY + 0.09 * S],
    [0, L.mastTopY + 0.09 * S]
  ], 10, null, 34));
  const finialCollar = markNamedPart(makeMesh('finial_crown_base', finialCollarGeo, matBrass));
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const beaconMesh = markNamedPart(makeMesh('finial_beacon_core', beaconGeo, matBeacon, false));
  beaconMesh.scale.set(0.88, 1.28, 0.88);
  corePivot.add(beaconMesh);
  beaconGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rx = Math.cos(ang), rz = Math.sin(ang);
    makeStrutBetween(
      `finial_cage_rib_${i + 1}`,
      [rx * L.rMastTop * 1.7, L.mastTopY + 0.05 * S, rz * L.rMastTop * 1.7],
      [rx * 0.025 * S, L.finialTopY - 0.015 * S, rz * 0.025 * S],
      0.013 * S, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
    );
  }
  const apexCap = makeMesh('finial_apex_cap', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matBrass);
  apexCap.position.set(0, L.finialTopY - 0.01 * S, 0);
  animGroup.add(apexCap);

  // 5. Prismatic Flag Hoist Carriage + Skinned Waving Banner
  const flagHoistPivot = markNamedPart(mountPivotAtLocal('flag_hoist_pivot', animGroup, [0, L.hoistMinY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.hoistTravel] },
    defaultOpenRatio: hoistRatio
  }));
  const hoistOffsetY = hoistRatio * L.hoistTravel;
  const flagHoistOffset = makeOffsetGroup(flagHoistPivot, 'flag_hoist_offset', { pos: [0, hoistOffsetY, 0] });

  const carriageGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.flagH * 0.52],
    [L.rMastMid * 1.55, -L.flagH * 0.52],
    [L.rMastMid * 1.38, -L.flagH * 0.42],
    [L.rMastMid * 1.38, L.flagH * 0.42],
    [L.rMastMid * 1.55, L.flagH * 0.52],
    [0, L.flagH * 0.52]
  ], 12, null, 34));
  const carriageMesh = markNamedPart(makeMesh('flag_hoist_carriage', carriageGeo, matBrass));
  flagHoistOffset.add(carriageMesh);
  carriageGeo.dispose();

  const yardarmLen = L.flagW * 0.96;
  const yardarm = makeMesh('flag_top_yardarm', bakeConvexEdgeHighlight(makeRoundedBox(yardarmLen, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.5)), matSteel);
  yardarm.position.set(L.rMastMid + yardarmLen * 0.5, L.flagH * 0.5 + 0.018 * S, 0);
  flagHoistOffset.add(yardarm);

  const yardarmTip = makeMesh('flag_yardarm_tip', new THREE.SphereGeometry(0.032 * S, 8, 6), matBrass);
  yardarmTip.position.set(L.rMastMid + yardarmLen + 0.012 * S, L.flagH * 0.5 + 0.018 * S, 0);
  flagHoistOffset.add(yardarmTip);

  const grommetGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12);
  for (const [gi, gy] of [[1, L.flagH * 0.36], [2, -L.flagH * 0.36]]) {
    const grom = makeMesh(`flag_grommet_${gi}`, grommetGeo, matBrass);
    grom.position.set(L.rMastMid * 1.48 + 0.018 * S, gy, 0);
    flagHoistOffset.add(grom);
  }
  grommetGeo.dispose();

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.018 * S, {
    segX: 12,
    segY: 5,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.90,
    curveZ: 0.08 * S,
    pleatAmp: 0.042 * S,
    pleatCount: 2.5,
    centered: true
  });
  flagGeo.translate(L.rMastMid * 1.48 + L.flagW * 0.5 + 0.012 * S, 0, 0);
  const flagRig = bindAutoSkinByAxis('rts_faction_flag', flagGeo, matFlag, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagHoistOffset
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  flagGeo.dispose();

  // 6. Hero Asymmetric Focal Accents (Front-Left Comms Terminal + Rear-Right Supply Crate)
  const termX = -0.45 * S, termZ = 0.24 * S;
  const termW = 0.28 * S, termH = 0.44 * S, termD = 0.22 * S;
  const termMesh = markNamedPart(makeMesh('tactical_comms_box', makeRecessedPanel(termW, termH, termD, 0.036 * S, 0.045 * S, 0.014 * S), matArmor));
  termMesh.position.set(termX, L.plinthH + termH * 0.5 - 0.012 * S, termZ);
  termMesh.rotation.y = -0.35;
  animGroup.add(termMesh);

  const matTerminalDecal = makeCanvasDecal('mat_rts_terminal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182433';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.72, h * 0.42);
    ctx2d.lineTo(w * 0.5, h * 0.34);
    ctx2d.lineTo(w * 0.28, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAP PT 01', w * 0.5, h * 0.74, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('comms_screen_decal', termMesh, matTerminalDecal, [termW * 0.68, termH * 0.62], {
    face: '+z', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const termLed = makeMesh('comms_status_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matBeacon, false);
  termLed.position.set(termX - 0.06 * S, L.plinthH + termH + 0.008 * S, termZ - 0.02 * S);
  animGroup.add(termLed);

  makeStrutBetween(
    'comms_whip_antenna',
    [termX - 0.08 * S, L.plinthH + termH - 0.02 * S, termZ - 0.04 * S],
    [termX - 0.11 * S, L.plinthH + termH + 0.52 * S, termZ - 0.06 * S],
    [0.012 * S, 0.006 * S], matDarkIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
  );
  const antTip = makeMesh('comms_antenna_tip', new THREE.SphereGeometry(0.016 * S, 8, 6), matBeacon, false);
  antTip.position.set(termX - 0.11 * S, L.plinthH + termH + 0.52 * S, termZ - 0.06 * S);
  animGroup.add(antTip);

  // Rear-Right Tactical Supply Crate (Back-3/4 & Top-Down Storytelling)
  const crateX = 0.40 * S, crateZ = -0.28 * S;
  const crateW = 0.28 * S, crateH = 0.20 * S, crateD = 0.22 * S;
  const crateMesh = markNamedPart(makeMesh('tactical_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.022 * S, 2, 2.5)), matArmor));
  crateMesh.position.set(crateX, L.plinthH + crateH * 0.5 - 0.01 * S, crateZ);
  crateMesh.rotation.y = 0.42;
  animGroup.add(crateMesh);

  const crateLid = makeMesh('supply_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.02 * S, 0.042 * S, crateD + 0.02 * S, 0.012 * S, 1, 2.5)), matDarkIron);
  crateLid.position.set(crateX, L.plinthH + crateH + 0.004 * S, crateZ);
  crateLid.rotation.y = 0.42;
  animGroup.add(crateLid);

  // 7. Structure Toggle: Fortified Base (Corner Bollards, Sandbag Berm, Guy-Wire Cables)
  if (L.hasFortifiedBase) {
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.046 * S, 0.18 * S],
      [0.052 * S, 0.21 * S],
      [0, 0.22 * S]
    ], 8, null, 34));
    const lensGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.cos(ang) * 0.63 * S;
      const bz = Math.sin(ang) * 0.63 * S;
      const bollard = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matDarkIron);
      bollard.position.set(bx, L.plinthH - 0.01 * S, bz);
      animGroup.add(bollard);

      const lens = makeMesh(`bollard_beacon_${i + 1}`, lensGeo, matBeacon, false);
      lens.position.set(bx, L.plinthH + 0.215 * S, bz);
      lens.scale.set(1, 0.65, 1);
      animGroup.add(lens);
    }
    bollardGeo.dispose();
    lensGeo.dispose();

    // Chunky Vinyl Sandbag Berm Clusters on East (+X) and North (-Z) Sides
    const bagGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.6, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.88, seed: 19
    });
    const bagPlacements = [
      [1, 0.56 * S, 0.04 * S, 0.06 * S, Math.PI * 0.5 + 0.08],
      [2, 0.52 * S, 0.04 * S, 0.26 * S, Math.PI * 0.38],
      [3, 0.54 * S, 0.14 * S, 0.15 * S, Math.PI * 0.45],
      [4, -0.06 * S, 0.04 * S, -0.58 * S, 0.06],
      [5, -0.28 * S, 0.04 * S, -0.52 * S, -0.32],
      [6, -0.16 * S, 0.14 * S, -0.55 * S, -0.12]
    ];
    for (const [bi, bx, by, bz, ry] of bagPlacements) {
      const bag = makeMesh(`fortified_sandbag_${bi}`, bagGeo, matSandbag);
      bag.position.set(bx, L.plinthH + by, bz);
      bag.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // 3 Tensioned Guy-Wire Stabilizer Cables (Mid-Mast to Plinth Cleats)
    const guyTopY = L.mastBaseY + L.mastLen * 0.40;
    for (const [gi, angDeg] of [[1, 135], [2, 225], [3, 315]]) {
      const rad = (angDeg * Math.PI) / 180;
      const gx = Math.cos(rad), gz = Math.sin(rad);
      makeStrutBetween(
        `mast_guy_wire_${gi}`,
        [gx * L.rMastMid * 1.28, guyTopY, gz * L.rMastMid * 1.28],
        [gx * 0.63 * S, L.plinthH + 0.14 * S, gz * 0.63 * S],
        0.009 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
      );
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthOuter * 0.84], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('flag_mount', flagHoistOffset, [L.rMastMid * 1.5 + 0.04 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_trail']
  });

  addCollider({
    name: 'col_flag_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.pedestalH * 0.5) * 0.5, 0],
    halfExtents: [L.rPlinthOuter * 0.92, (L.plinthH + L.pedestalH * 0.5) * 0.5, L.rPlinthOuter * 0.92],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_flag_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.mastBaseY + L.mastLen * 0.5, 0],
    radius: L.rMastBase * 1.65,
    height: L.mastLen + 0.28 * S,
    axis: 'y',
    layer: 'architecture'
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