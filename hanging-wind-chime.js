// Asset: hanging_wind_chime | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hierarchy: animGroup -> chime_crown_pivot -> crown_sway_offset -> clapper_pivot -> clapper_sway_offset -> sail_pivot -> sail_sway_offset
// Knobs: colorway, accentColor, tubeCount, hasBottomTassel, breezeSway, nightMode, scale

export const meta = {
  id: 'hanging_wind_chime',
  name: 'Hanging Wind Chime',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'breeze_reactive', 'ambient_audio_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'porch', 'garden', 'wind_chime', 'hanging', 'wood', 'brass', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top S-hook suspension point for mounting to porch beams, branches, or bracket hooks',
    interior_socket: 'Central clapper zone inside the chime ring for breeze or harmonic chime VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar_brass',
      options: ['warm_cedar_brass', 'bamboo_verdigris', 'midnight_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasBottomTassel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeSway: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Cedar & Brass Chime',
      values: { colorway: 'warm_cedar_brass', accentColor: '', tubeCount: 6, hasBottomTassel: true, breezeSway: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Quartet',
      values: { colorway: 'bamboo_verdigris', accentColor: '', tubeCount: 4, hasBottomTassel: false, breezeSway: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand 8-Tube Porch Chime',
      values: { colorway: 'warm_cedar_brass', accentColor: '', tubeCount: 8, hasBottomTassel: true, breezeSway: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Chime',
      values: { colorway: 'midnight_lacquer', accentColor: '#00E5FF', tubeCount: 5, hasBottomTassel: true, breezeSway: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Verdigris 7-Tube Breeze',
      values: { colorway: 'bamboo_verdigris', accentColor: '#FF9E2C', tubeCount: 7, hasBottomTassel: false, breezeSway: 0.6, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'porch_hanging_lantern',
    'wooden_garden_birdhouse',
    'wrought_iron_wall_hook',
    'cozy_camp_hammock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar_brass', 'bamboo_verdigris', 'midnight_lacquer'], 'warm_cedar_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 4, 8, 6);
  const hasBottomTassel = options.hasBottomTassel !== undefined ? Boolean(options.hasBottomTassel) : true;
  const breezeSway = clamp(options.breezeSway, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasBottomTassel, breezeSway, nightMode, scale: scaleVal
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
    warm_cedar_brass: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      tube: '#D4A24C',
      brass: '#C89542',
      iron: '#3E4550',
      cord: '#6B523B',
      tassel: '#C93B4B',
      gem: '#FF9E2C'
    },
    bamboo_verdigris: {
      wood: '#B89B5E',
      woodDark: '#7C6838',
      tube: '#6FA392',
      brass: '#BFA05A',
      iron: '#3D4C4A',
      cord: '#7A6C52',
      tassel: '#3B8C5A',
      gem: '#7EE8C7'
    },
    midnight_lacquer: {
      wood: '#3D354B',
      woodDark: '#262130',
      tube: '#B8C4D0',
      brass: '#D9AE5B',
      iron: '#2B303A',
      cord: '#4A4E5A',
      tassel: '#2F6FD6',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rHookRing = 0.024 * S;
  const hookEyeY = 1.08 * S;
  const hookTopY = hookEyeY + 0.125 * S;
  const rCrown = 0.118 * S;
  const crownH = 0.044 * S;
  const crownTopLocalY = -0.145 * S;
  const crownBotLocalY = crownTopLocalY - crownH;
  const rTubeRing = 0.078 * S;
  const rTube = 0.0115 * S;
  const tubeTopLocalY = crownBotLocalY - 0.068 * S;
  const tubeMaxLen = 0.40 * S;
  const rClapper = 0.036 * S;
  const clapperH = 0.028 * S;
  const clapperDrop = 0.235 * S;
  const sailHingeLocalY = -(tubeMaxLen + 0.135 * S);
  const sailW = 0.102 * S;
  const sailH = 0.168 * S;
  const sailThick = 0.015 * S;
  const sailTopOffset = -0.018 * S;
  const tasselTopLocalY = sailTopOffset - sailH;

  const L = strictLayout({
    S, tubeCount, hasBottomTassel,
    rHookRing, hookEyeY, hookTopY,
    rCrown, crownH, crownTopLocalY, crownBotLocalY,
    rTubeRing, rTube, tubeTopLocalY, tubeMaxLen,
    rClapper, clapperH, clapperDrop,
    sailHingeLocalY, sailW, sailH, sailThick, sailTopOffset, tasselTopLocalY
  });

  const matWood = makeMat('mat_chime_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chime_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matTube = makeMat('mat_chime_tube', 'metal_hardware', {
    color: pal.tube,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'y'
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_chime_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matCord = makeMat('mat_chime_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_chime_tassel', 'cloth_accent', {
    color: pal.tassel,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_chime_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chime_wood) matByName.mat_chime_wood.color.set(p.wood);
    if (matByName.mat_chime_wood_dark) matByName.mat_chime_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chime_tube) matByName.mat_chime_tube.color.set(p.tube);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_iron) matByName.mat_chime_iron.color.set(p.iron);
    if (matByName.mat_chime_cord) matByName.mat_chime_cord.color.set(p.cord);
    if (matByName.mat_chime_tassel) matByName.mat_chime_tassel.color.set(p.tassel);
    if (matByName.mat_chime_gem) {
      matByName.mat_chime_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chime_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_chime_gem, gHex, 1.35);
    }
  });

  // Top fixed suspension ring & S-hook on animGroup
  const mountRingGeo = new THREE.TorusGeometry(L.rHookRing, 0.0055 * S, lodSeg(8, 6), lodSeg(18, 12));
  const mountRing = markNamedPart(makeMesh('chime_mount_ring', mountRingGeo, matBrass));
  mountRing.position.set(0, L.hookEyeY + L.rHookRing, 0);
  animGroup.add(mountRing);
  mountRingGeo.dispose();

  const hookPts = [
    [0, L.hookEyeY + L.rHookRing * 1.82, 0],
    [0.014 * S, L.hookEyeY + L.rHookRing * 2.55, 0],
    [0.002 * S, L.hookEyeY + 0.088 * S, 0],
    [-0.018 * S, L.hookTopY - 0.014 * S, 0],
    [0.004 * S, L.hookTopY, 0],
    [0.022 * S, L.hookTopY - 0.018 * S, 0]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, 0.0052 * S, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true }));
  const sHook = markNamedPart(makeMesh('chime_s_hook', hookGeo, matIron));
  animGroup.add(sHook);
  hookGeo.dispose();

  // Primary articulated root: chime_crown_pivot at suspension eye
  const chimeCrownPivot = markNamedPart(mountPivotAtLocal('chime_crown_pivot', animGroup, [0, L.hookEyeY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.45 }
  }));
  const crownSwayOffset = makeOffsetGroup(chimeCrownPivot, 'crown_sway_offset', {
    rot: [breezeSway * 0.10, 0, breezeSway * 0.15]
  });

  const knotBeadGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.009 * S, -0.009 * S],
    [0.012 * S, 0],
    [0.009 * S, 0.009 * S],
    [0, 0.010 * S]
  ], lodSeg(12, 8));
  const knotBead = makeMesh('chime_top_knot_bead', knotBeadGeo, matBrass);
  knotBead.position.set(0, -0.004 * S, 0);
  crownSwayOffset.add(knotBead);
  knotBeadGeo.dispose();

  // Sculpted wooden crown platform (watertight lathe)
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.88, 0],
    [L.rCrown * 0.96, L.crownH * 0.18],
    [L.rCrown, L.crownH * 0.48],
    [L.rCrown * 0.94, L.crownH * 0.82],
    [L.rCrown * 0.72, L.crownH * 0.96],
    [L.rCrown * 0.34, L.crownH],
    [0, L.crownH]
  ], lodSeg(22, 14));
  const crownMesh = markNamedPart(makeMesh('chime_crown_body', crownGeo, matWood));
  crownMesh.position.set(0, L.crownBotLocalY, 0);
  crownSwayOffset.add(crownMesh);
  crownGeo.dispose();

  const crownRimGeo = new THREE.TorusGeometry(L.rCrown + 0.002 * S, 0.0065 * S, lodSeg(8, 6), lodSeg(22, 14));
  const crownRim = makeMesh('chime_crown_rim_collar', crownRimGeo, matBrass);
  crownRim.rotation.x = Math.PI / 2;
  crownRim.position.set(0, L.crownBotLocalY + L.crownH * 0.48, 0);
  crownSwayOffset.add(crownRim);
  crownRimGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.010 * S],
    [0.018 * S, 0.020 * S],
    [0.022 * S, 0.028 * S],
    [0.014 * S, 0.034 * S],
    [0, 0.034 * S]
  ], lodSeg(14, 10));
  const finialBase = makeMesh('chime_crown_finial_base', finialGeo, matWoodDark);
  finialBase.position.set(0, L.crownTopLocalY - 0.004 * S, 0);
  crownSwayOffset.add(finialBase);
  finialGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const crownGem = markNamedPart(makeMesh('chime_crown_gem', crownGemGeo, matGem, false));
  crownGem.position.set(0, L.crownTopLocalY + 0.042 * S, 0);
  crownSwayOffset.add(crownGem);
  crownGemGeo.dispose();

  // 3-way braided suspension cords & top brass eyelets
  const eyeletGeo = new THREE.TorusGeometry(0.008 * S, 0.0026 * S, 6, 10);
  for (let cIdx = 0; cIdx < 3; cIdx++) {
    const ang = (cIdx / 3) * Math.PI * 2 + Math.PI / 6;
    const ex = Math.cos(ang) * L.rCrown * 0.72;
    const ez = Math.sin(ang) * L.rCrown * 0.72;
    const ey = L.crownTopLocalY + 0.003 * S;
    const eyelet = makeMesh(`chime_top_eyelet_${cIdx + 1}`, eyeletGeo, matBrass);
    eyelet.position.set(ex, ey, ez);
    eyelet.rotation.y = -ang;
    crownSwayOffset.add(eyelet);

    makeStrutBetween(
      `chime_top_cord_${cIdx + 1}`,
      [0, -0.004 * S, 0],
      [ex, ey, ez],
      0.0028 * S,
      matCord,
      { embed: 0.008 * S, radialSeg: lodSeg(6, 5), parent: crownSwayOffset }
    );
  }
  eyeletGeo.dispose();

  // Graduated resonant chime tubes (4..8 driven by tubeCount)
  const pinGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.006 * S, -0.008 * S],
    [0.008 * S, 0],
    [0.006 * S, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(10, 6));
  const capGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rTube * 1.12, -0.010 * S],
    [L.rTube * 1.16, 0],
    [L.rTube * 0.85, 0.010 * S],
    [0.005 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8));

  for (let i = 0; i < L.tubeCount; i++) {
    const ang = (i / L.tubeCount) * Math.PI * 2 + Math.PI / L.tubeCount;
    const tx = Math.cos(ang) * L.rTubeRing;
    const tz = Math.sin(ang) * L.rTubeRing;
    const lenFrac = 1.0 - (i / Math.max(1, L.tubeCount - 1)) * 0.34;
    const tLen = L.tubeMaxLen * lenFrac;

    const pin = makeMesh(`chime_crown_pin_${i + 1}`, pinGeo, matBrass);
    pin.position.set(tx, L.crownBotLocalY + 0.002 * S, tz);
    crownSwayOffset.add(pin);

    makeStrutBetween(
      `chime_tube_cord_${i + 1}`,
      [tx, L.crownBotLocalY - 0.002 * S, tz],
      [tx, L.tubeTopLocalY + 0.010 * S, tz],
      0.0022 * S,
      matCord,
      { embed: 0.008 * S, radialSeg: lodSeg(6, 5), parent: crownSwayOffset }
    );

    const cap = makeMesh(`chime_tube_cap_${i + 1}`, capGeo, matBrass);
    cap.position.set(tx, L.tubeTopLocalY, tz);
    crownSwayOffset.add(cap);

    const tubeGeo = makeLatheProfile([
      [0, -tLen + 0.005 * S],
      [L.rTube * 0.72, -tLen + 0.004 * S],
      [L.rTube * 0.82, -tLen],
      [L.rTube, -tLen + 0.004 * S],
      [L.rTube, -tLen * 0.56],
      [L.rTube * 0.91, -tLen * 0.52],
      [L.rTube, -tLen * 0.48],
      [L.rTube, -0.004 * S],
      [L.rTube * 0.86, 0],
      [0, 0]
    ], lodSeg(14, 10));
    const tube = markNamedPart(makeMesh(`chime_tube_${i + 1}`, tubeGeo, matTube));
    tube.position.set(tx, L.tubeTopLocalY, tz);
    crownSwayOffset.add(tube);
    tubeGeo.dispose();
  }
  pinGeo.dispose();
  capGeo.dispose();

  // Central clapper pendulum pivot (parented under crownSwayOffset)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', crownSwayOffset, [0, L.crownBotLocalY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_sway_offset', {
    rot: [breezeSway * 0.05, 0, breezeSway * 0.08]
  });

  makeStrutBetween(
    'chime_clapper_cord_upper',
    [0, 0.006 * S, 0],
    [0, -L.clapperDrop, 0],
    0.0028 * S,
    matCord,
    { embed: 0.008 * S, radialSeg: lodSeg(6, 5), parent: clapperOffset }
  );

  const spacerBeadGeo = makeLatheProfile([
    [0, -0.011 * S],
    [0.010 * S, -0.008 * S],
    [0.013 * S, 0],
    [0.010 * S, 0.008 * S],
    [0, 0.011 * S]
  ], lodSeg(12, 8));
  const spacerBead = makeMesh('chime_clapper_bead', spacerBeadGeo, matWoodDark);
  spacerBead.position.set(0, -L.clapperDrop * 0.44, 0);
  clapperOffset.add(spacerBead);
  spacerBeadGeo.dispose();

  const clapperDiskGeo = makeLatheProfile([
    [0, -L.clapperH * 0.5],
    [L.rClapper * 0.80, -L.clapperH * 0.5],
    [L.rClapper, -L.clapperH * 0.22],
    [L.rClapper, L.clapperH * 0.22],
    [L.rClapper * 0.80, L.clapperH * 0.5],
    [0, L.clapperH * 0.5]
  ], lodSeg(18, 12));
  const clapperDisk = markNamedPart(makeMesh('chime_clapper_disk', clapperDiskGeo, matWood));
  clapperDisk.position.set(0, -L.clapperDrop, 0);
  clapperOffset.add(clapperDisk);
  clapperDiskGeo.dispose();

  const clapperRingGeo = new THREE.TorusGeometry(L.rClapper + 0.0018 * S, 0.0036 * S, 6, lodSeg(18, 12));
  const clapperRing = makeMesh('chime_clapper_ring', clapperRingGeo, matGem, false);
  clapperRing.rotation.x = Math.PI / 2;
  clapperRing.position.set(0, -L.clapperDrop, 0);
  clapperOffset.add(clapperRing);
  clapperRingGeo.dispose();

  makeStrutBetween(
    'chime_clapper_cord_lower',
    [0, -L.clapperDrop - L.clapperH * 0.38, 0],
    [0, L.sailHingeLocalY, 0],
    0.0026 * S,
    matCord,
    { embed: 0.008 * S, radialSeg: lodSeg(6, 5), parent: clapperOffset }
  );

  // Windcatcher sail pendulum pivot (parented under clapperOffset)
  const sailPivot = markNamedPart(mountPivotAtLocal('sail_pivot', clapperOffset, [0, L.sailHingeLocalY, 0], {
    role: 'sail_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-30, 30], y: [-45, 45], z: [-30, 30] },
    idleMotion: { swayAmpDeg: 10, swayHz: 0.85 }
  }));
  const sailOffset = makeOffsetGroup(sailPivot, 'sail_sway_offset', {
    rot: [breezeSway * 0.14, breezeSway * 0.36, breezeSway * 0.24]
  });

  const swivelGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
  const sailSwivel = makeMesh('chime_sail_swivel', swivelGeo, matBrass);
  sailSwivel.position.set(0, -0.008 * S, 0);
  sailOffset.add(sailSwivel);
  swivelGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.010 * S], [0.016 * S, 0.010 * S], [0.022 * S, -0.014 * S], [-0.022 * S, -0.014 * S]],
    L.sailThick + 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const sailClasp = makeMesh('chime_sail_clasp', claspGeo, matBrass);
  sailClasp.position.set(0, L.sailTopOffset - 0.004 * S, 0);
  sailOffset.add(sailClasp);
  claspGeo.dispose();

  // Sculpted leaf / lantern-shield windcatcher sail
  const hw = L.sailW * 0.5;
  const sailPts = [
    [0, 0],
    [hw * 0.62, -L.sailH * 0.14],
    [hw, -L.sailH * 0.46],
    [hw * 0.78, -L.sailH * 0.78],
    [0, -L.sailH],
    [-hw * 0.78, -L.sailH * 0.78],
    [-hw, -L.sailH * 0.46],
    [-hw * 0.62, -L.sailH * 0.14]
  ];
  const sailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sailPts, L.sailThick, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    cornerSegments: 3,
    bevelSegments: 2
  }));
  const sailMesh = markNamedPart(makeMesh('chime_sail_body', sailGeo, matWoodDark));
  sailMesh.position.set(0, L.sailTopOffset, 0);
  sailOffset.add(sailMesh);
  sailGeo.dispose();

  // Front & back 256px carved botanical/crescent crest decals
  const matSailDecal = makeCanvasDecal('mat_chime_sail_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.10);
    ctx2d.quadraticCurveTo(w * 0.88, h * 0.44, w * 0.5, h * 0.90);
    ctx2d.quadraticCurveTo(w * 0.12, h * 0.44, w * 0.5, h * 0.10);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.57, h * 0.39, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    for (const wy of [0.64, 0.74]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.28, h * wy);
      ctx2d.quadraticCurveTo(w * 0.5, h * (wy - 0.06), w * 0.72, h * wy);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35 });

  mountSurfaceDecal('chime_sail_decal_front', sailMesh, matSailDecal, [L.sailW * 0.74, L.sailH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sailOffset
  });
  mountSurfaceDecal('chime_sail_decal_back', sailMesh, matSailDecal, [L.sailW * 0.74, L.sailH * 0.76], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sailOffset
  });

  // Optional bottom lantern-gem charm & silk tassel
  if (L.hasBottomTassel) {
    const botRingGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 6, 12);
    const botRing = makeMesh('chime_tassel_ring', botRingGeo, matBrass);
    botRing.position.set(0, L.tasselTopLocalY - 0.005 * S, 0);
    sailOffset.add(botRing);
    botRingGeo.dispose();

    const botGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const botGem = markNamedPart(makeMesh('chime_tassel_gem', botGemGeo, matGem, false));
    botGem.position.set(0, L.tasselTopLocalY - 0.026 * S, 0);
    sailOffset.add(botGem);
    botGemGeo.dispose();

    const tasselCapGeo = makeLatheProfile([
      [0, -0.018 * S],
      [0.015 * S, -0.016 * S],
      [0.012 * S, -0.004 * S],
      [0.006 * S, 0.006 * S],
      [0, 0.006 * S]
    ], lodSeg(12, 8));
    const tasselCap = makeMesh('chime_tassel_cap', tasselCapGeo, matBrass);
    tasselCap.position.set(0, L.tasselTopLocalY - 0.044 * S, 0);
    sailOffset.add(tasselCap);
    tasselCapGeo.dispose();

    const tasselSkirtGeo = makeLatheProfile([
      [0, -0.088 * S],
      [0.022 * S, -0.084 * S],
      [0.020 * S, -0.044 * S],
      [0.014 * S, -0.010 * S],
      [0.011 * S, 0],
      [0, 0]
    ], lodSeg(14, 10));
    const tasselSkirt = markNamedPart(makeMesh('chime_tassel_skirt', tasselSkirtGeo, matTassel));
    tasselSkirt.position.set(0, L.tasselTopLocalY - 0.056 * S, 0);
    sailOffset.add(tasselSkirt);
    tasselSkirtGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.hookTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', clapperOffset, [0, -L.clapperDrop, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(crownSwayOffset, {
    name: 'col_chime_body',
    type: 'capsule',
    parentNode: crownSwayOffset,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(sailOffset, {
    name: 'col_chime_sail',
    type: 'box',
    parentNode: sailOffset,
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