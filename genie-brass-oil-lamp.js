// Asset: genie_brass_oil_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted Arabian genie brass oil lamp with hollow reservoir, hinged finial lid,
// sweeping boat-prow spout, S-scroll handle, and optional rising magical genie wisp.

export const meta = {
  id: 'genie_brass_oil_lamp',
  name: 'Genie Brass Oil Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['lamp', 'oil_lamp', 'genie', 'brass', 'arabian', 'magic', 'lighting', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow oil reservoir beneath the hinged lid for arcane essence or relic drops',
    slot_1: 'Spout nozzle tip anchor for magical genie smoke, flame, or glowing wisp VFX',
    top_stack: 'Top finial anchor on the hinged lid for small magical sigils or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'antique_copper', 'sultan_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    hasGenieWisp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Genie Brass Lamp',
      values: { colorway: 'royal_brass', accentColor: '', spoutLength: 0.34, hasGenieWisp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Copper Oil Lamp',
      values: { colorway: 'antique_copper', accentColor: '', spoutLength: 0.24, hasGenieWisp: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Sultan Relic Lamp',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', spoutLength: 0.46, hasGenieWisp: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Djinn Lamp',
      values: { colorway: 'sultan_obsidian', accentColor: '#00E5FF', spoutLength: 0.38, hasGenieWisp: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Rubbed Copper Lamp',
      values: { colorway: 'antique_copper', accentColor: '#FF3B6B', spoutLength: 0.42, hasGenieWisp: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arabian_brass_lantern',
    'velvet_tassel_cushion',
    'ornate_incense_censer',
    'jeweled_magic_carpet_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'antique_copper', 'sultan_obsidian'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutLength = clamp(options.spoutLength, 0.24, 0.46, 0.34);
  const hasGenieWisp = options.hasGenieWisp !== undefined ? Boolean(options.hasGenieWisp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoutLength, hasGenieWisp, openAmount, nightMode, scale: scaleVal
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
    royal_brass:     { brass: '#D9A648', bronze: '#8C6228', velvet: '#8A2236', gem: '#00E5FF', oil: '#FF9E2C' },
    antique_copper:  { brass: '#C77B4A', bronze: '#6E3F26', velvet: '#2C5E4F', gem: '#FF3B6B', oil: '#FFAA33' },
    sultan_obsidian: { brass: '#484E5A', bronze: '#D4A24C', velvet: '#3A2358', gem: '#00E5FF', oil: '#A371F7' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.gem);
  const oilHex = resolveHex(accentColor, pal.oil);

  const S = scaleVal;
  const padH = 0.014 * S;
  const footTopY = 0.074 * S;
  const rFoot = 0.114 * S;
  const rWaist = 0.048 * S;
  const rBelly = 0.132 * S;
  const bellyMidY = 0.148 * S;
  const rimY = 0.232 * S;
  const rRim = 0.068 * S;
  const rInner = 0.052 * S;
  const cavityFloorY = 0.118 * S;
  const spoutTipZ = spoutLength * S;
  const spoutTipY = 0.238 * S;
  const lidHingeZ = -rRim - 0.008 * S;
  const lidDomeH = 0.064 * S;
  const lidFinialH = 0.056 * S;

  const L = strictLayout({
    S, padH, footTopY, rFoot, rWaist, rBelly, bellyMidY, rimY, rRim, rInner,
    cavityFloorY, spoutTipZ, spoutTipY, lidHingeZ, lidDomeH, lidFinialH
  });

  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_lamp_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.42,
    metalness: 0.44,
    hdrMetalness: 0.74,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_lamp_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWick = makeMat('mat_lamp_wick', 'stone_mineral', {
    color: '#2B241E',
    roughness: 0.88,
    metalness: 0.02
  });
  const matGem = makeMat('mat_lamp_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matOil = makeMat('mat_lamp_oil', 'emissive_core', {
    color: oilHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: oilHex,
    emissiveIntensity: nightMode ? 1.35 : 0.36,
    dayEmissive: oilHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: oilHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matWispCore = makeMat('mat_wisp_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.55,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWispHalo = makeMat('mat_wisp_halo', 'emissive_core', {
    color: glowHex,
    roughness: 0.20,
    metalness: 0.0,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    const oHex = rHex(applied.accentColor, p.oil);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_bronze) matByName.mat_lamp_bronze.color.set(p.bronze);
    if (matByName.mat_lamp_velvet) matByName.mat_lamp_velvet.color.set(p.velvet);
    if (matByName.mat_lamp_gem) {
      matByName.mat_lamp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_gem, gHex, 0.28);
      setNightEmissive(matByName.mat_lamp_gem, gHex, 1.45);
    }
    if (matByName.mat_lamp_oil) {
      matByName.mat_lamp_oil.color.set(oHex);
      setDayEmissive(matByName.mat_lamp_oil, oHex, 0.36);
      setNightEmissive(matByName.mat_lamp_oil, oHex, 1.35);
    }
    if (matByName.mat_wisp_core) {
      matByName.mat_wisp_core.color.set(gHex);
      setDayEmissive(matByName.mat_wisp_core, gHex, 0.55);
      setNightEmissive(matByName.mat_wisp_core, gHex, 1.55);
    }
    if (matByName.mat_wisp_halo) {
      matByName.mat_wisp_halo.color.set(gHex);
      setDayEmissive(matByName.mat_wisp_halo, gHex, 0.35);
      setNightEmissive(matByName.mat_wisp_halo, gHex, 1.25);
    }
  });

  // 1. Velvet Base Cushion Ring & Sculpted Pedestal Foot
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.04, 0],
    [L.rFoot * 1.07, L.padH * 0.55],
    [L.rFoot * 1.01, L.padH],
    [0, L.padH]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('lamp_velvet_pad', padGeo, matVelvet)));
  padGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH * 0.85],
    [L.rFoot * 0.96, L.padH * 0.85],
    [L.rFoot * 0.98, L.padH + 0.012 * S],
    [L.rFoot * 0.78, L.padH + 0.024 * S],
    [L.rWaist, L.padH + 0.042 * S],
    [L.rWaist * 1.38, L.footTopY - 0.008 * S],
    [L.rWaist * 1.48, L.footTopY + 0.006 * S],
    [0, L.footTopY + 0.006 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('lamp_pedestal_base', footGeo, matBronze)));
  footGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bead = makeMesh(`lamp_foot_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(Math.cos(a) * L.rWaist * 1.46, L.footTopY - 0.002 * S, Math.sin(a) * L.rWaist * 1.46);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // 2. Hollow Bulbous Reservoir Body & Glowing Inner Oil Pool
  const bellyGeo = makeLatheProfile([
    [0, L.footTopY - 0.006 * S],
    [L.rWaist * 1.32, L.footTopY - 0.004 * S],
    [L.rBelly * 0.82, L.footTopY + 0.026 * S],
    [L.rBelly, L.bellyMidY],
    [L.rBelly * 0.94, L.bellyMidY + 0.036 * S],
    [L.rBelly * 0.66, L.rimY - 0.018 * S],
    [L.rRim * 1.06, L.rimY - 0.006 * S],
    [L.rRim, L.rimY],
    [L.rInner, L.rimY],
    [L.rInner, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], 28);
  const bellyMesh = markNamedPart(makeMesh('lamp_belly_body', bellyGeo, matBrass));
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  const innerOilGeo = makeLatheProfile([
    [0, L.cavityFloorY + 0.004 * S],
    [L.rInner * 0.96, L.cavityFloorY + 0.004 * S],
    [L.rInner * 0.94, L.cavityFloorY + 0.024 * S],
    [0, L.cavityFloorY + 0.026 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('lamp_inner_oil', innerOilGeo, matOil, false)));
  innerOilGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.97, L.bellyMidY - 0.018 * S],
    [L.rBelly + 0.007 * S, L.bellyMidY - 0.013 * S],
    [L.rBelly + 0.009 * S, L.bellyMidY],
    [L.rBelly + 0.007 * S, L.bellyMidY + 0.013 * S],
    [L.rBelly * 0.97, L.bellyMidY + 0.018 * S]
  ], 28));
  animGroup.add(markNamedPart(makeMesh('lamp_belly_band', bandGeo, matBronze)));
  bandGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.94, L.rimY - 0.012 * S],
    [L.rRim * 1.14, L.rimY - 0.009 * S],
    [L.rRim * 1.14, L.rimY + 0.002 * S],
    [L.rRim * 0.96, L.rimY + 0.002 * S]
  ], 22));
  animGroup.add(makeMesh('lamp_rim_collar', rimCollarGeo, matBronze));
  rimCollarGeo.dispose();

  // 4 Flank Cabochon Jewels & Side Arabesque Medallion Decals
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, 0.009 * S],
    [0.011 * S, 0.011 * S],
    [0, 0.006 * S]
  ], 12));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const gemAnglesDeg = [48, 132, -48, -132];
  for (let i = 0; i < gemAnglesDeg.length; i++) {
    const ang = (gemAnglesDeg[i] * Math.PI) / 180;
    const nx = Math.sin(ang);
    const nz = Math.cos(ang);
    const rSeat = L.rBelly + 0.004 * S;

    const bezel = makeMesh(`lamp_belly_bezel_${i + 1}`, bezelGeo, matBrass);
    bezel.position.set(nx * rSeat, L.bellyMidY, nz * rSeat);
    bezel.rotation.set(0, ang, 0);
    bezel.rotateX(Math.PI * 0.5);
    animGroup.add(bezel);

    const gem = makeMesh(`lamp_belly_gem_${i + 1}`, gemGeo, matGem, false);
    gem.position.set(nx * (rSeat + 0.009 * S), L.bellyMidY, nz * (rSeat + 0.009 * S));
    gem.rotation.set(0, ang, 0);
    animGroup.add(gem);
  }
  bezelGeo.dispose();
  gemGeo.dispose();

  const matFiligreeDecal = makeCanvasDecal('mat_lamp_filigree_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#5A3A18',
      primaryColor: '#F2C14E',
      accentColor: '#FFF3C4',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  for (const [sideTag, faceName] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`lamp_flank_medallion_${sideTag}`, bellyMesh, matFiligreeDecal, [0.068 * S, 0.068 * S], {
      face: faceName,
      shape: 'circle',
      offsetUV: [0, 0.002 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. Sweeping Arabian Boat-Prow Spout (+Z)
  const makeSpoutProfile = (halfW, topH, botH) => [
    [0, topH],
    [halfW * 0.65, topH * 0.85],
    [halfW, topH * 0.15],
    [halfW * 0.82, -botH * 0.72],
    [0, -botH],
    [-halfW * 0.82, -botH * 0.72],
    [-halfW, topH * 0.15],
    [-halfW * 0.65, topH * 0.85]
  ];
  const spoutPath = [
    [0, L.bellyMidY - 0.006 * S, L.rBelly * 0.62],
    [0, L.bellyMidY + 0.004 * S, L.rBelly + (L.spoutTipZ - L.rBelly) * 0.22],
    [0, L.bellyMidY + 0.032 * S, L.rBelly + (L.spoutTipZ - L.rBelly) * 0.56],
    [0, L.spoutTipY - 0.018 * S, L.spoutTipZ - 0.038 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutStations = [
    { t: 0.00, profile: makeSpoutProfile(0.062 * S, 0.044 * S, 0.050 * S) },
    { t: 0.25, profile: makeSpoutProfile(0.046 * S, 0.032 * S, 0.042 * S) },
    { t: 0.58, profile: makeSpoutProfile(0.032 * S, 0.022 * S, 0.030 * S) },
    { t: 0.86, profile: makeSpoutProfile(0.022 * S, 0.015 * S, 0.020 * S) },
    { t: 1.00, profile: makeSpoutProfile(0.016 * S, 0.011 * S, 0.014 * S) }
  ];
  const spoutGeo = makeLoftSurface(spoutPath, spoutStations, {
    tubularSeg: 18,
    radialSeg: 14,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  animGroup.add(markNamedPart(makeMesh('lamp_spout_body', spoutGeo, matBrass)));
  spoutGeo.dispose();

  const spoutCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.038 * S, 0],
    [0.056 * S, 0.006 * S],
    [0.054 * S, 0.020 * S],
    [0.036 * S, 0.024 * S]
  ], 16));
  const spoutCollar = makeMesh('lamp_spout_collar', spoutCollarGeo, matBronze);
  spoutCollar.position.set(0, L.bellyMidY + 0.002 * S, L.rBelly * 0.94);
  spoutCollar.rotation.x = Math.PI * 0.44;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.025 * S, 0.016 * S],
    [0.022 * S, 0.024 * S],
    [0.012 * S, 0.024 * S],
    [0.012 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 16));
  const nozzleMesh = markNamedPart(makeMesh('lamp_spout_nozzle', nozzleGeo, matBronze));
  nozzleMesh.position.set(0, L.spoutTipY - 0.004 * S, L.spoutTipZ - 0.012 * S);
  nozzleMesh.rotation.x = Math.PI * 0.34;
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const keelGeo = makeTaperedTube([
    [0, L.bellyMidY - 0.044 * S, L.rBelly * 0.78],
    [0, L.bellyMidY - 0.036 * S, L.rBelly + (L.spoutTipZ - L.rBelly) * 0.28],
    [0, L.bellyMidY + 0.004 * S, L.rBelly + (L.spoutTipZ - L.rBelly) * 0.62],
    [0, L.spoutTipY - 0.022 * S, L.spoutTipZ - 0.016 * S]
  ], [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 8, { profile: 'd_trim', normalHint: [0, -1, 0] });
  animGroup.add(makeMesh('lamp_spout_keel', keelGeo, matBronze));
  keelGeo.dispose();

  const wickGeo = makeTaperedTube([
    [0, L.spoutTipY - 0.002 * S, L.spoutTipZ - 0.004 * S],
    [0, L.spoutTipY + 0.012 * S, L.spoutTipZ + 0.006 * S],
    [0, L.spoutTipY + 0.024 * S, L.spoutTipZ + 0.010 * S]
  ], [0.0065 * S, 0.0055 * S, 0.004 * S], 8, 6);
  animGroup.add(makeMesh('lamp_spout_wick', wickGeo, matWick));
  wickGeo.dispose();

  // 4. Ornate S-Scroll Handle (-Z, strictly clear of hinged lid arc)
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [0, L.bellyMidY - 0.028 * S, -L.rBelly * 0.84],
    [0, L.bellyMidY - 0.022 * S, -L.rBelly - 0.072 * S],
    [0, L.bellyMidY + 0.038 * S, -L.rBelly - 0.118 * S],
    [0, L.rimY + 0.016 * S, -L.rBelly - 0.092 * S],
    [0, L.rimY + 0.034 * S, -L.rBelly - 0.036 * S],
    [0, L.rimY - 0.008 * S, -L.rRim * 1.18]
  ], [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S], 22, 8, {
    profile: 'strap',
    aspect: 1.45,
    normalHint: [1, 0, 0]
  }));
  animGroup.add(markNamedPart(makeMesh('lamp_handle_scroll', handleGeo, matBrass)));
  handleGeo.dispose();

  const voluteGeo = makeTaperedTube([
    [0, L.bellyMidY - 0.024 * S, -L.rBelly - 0.060 * S],
    [0, L.bellyMidY - 0.056 * S, -L.rBelly - 0.052 * S],
    [0, L.bellyMidY - 0.058 * S, -L.rBelly - 0.014 * S],
    [0, L.footTopY + 0.016 * S, -L.rBelly * 0.72]
  ], [0.009 * S, 0.008 * S, 0.007 * S, 0.009 * S], 14, 7, { profile: 'strap', aspect: 1.3, normalHint: [1, 0, 0] });
  animGroup.add(makeMesh('lamp_handle_volute', voluteGeo, matBronze));
  voluteGeo.dispose();

  const thumbFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.026 * S, 0.012 * S],
    [0.044 * S, 0.038 * S],
    [0.018 * S, 0.044 * S],
    [-0.008 * S, 0.020 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const thumbFin = makeMesh('lamp_handle_thumb_rest', thumbFinGeo, matBronze);
  thumbFin.position.set(0, L.rimY + 0.014 * S, -L.rBelly - 0.088 * S);
  thumbFin.rotation.y = Math.PI;
  animGroup.add(thumbFin);
  thumbFinGeo.dispose();

  // 5. Hinged Domed Finial Lid (lid_pivot -> lid_open_offset)
  const hingePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.042 * S, 10);
  const hingePin = makeMesh('lamp_lid_hinge_barrel', hingePinGeo, matBronze);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rInner * 0.92, -0.006 * S],
    [L.rInner * 0.92, 0.002 * S],
    [L.rRim * 1.06, 0.002 * S],
    [L.rRim * 1.02, 0.016 * S],
    [L.rRim * 0.78, L.lidDomeH * 0.58],
    [L.rRim * 0.34, L.lidDomeH * 0.92],
    [0.016 * S, L.lidDomeH],
    [0, L.lidDomeH]
  ], 24));
  const lidDome = markNamedPart(makeMesh('lamp_lid_dome', lidDomeGeo, matBrass));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidDomeH - 0.004 * S],
    [0.018 * S, L.lidDomeH - 0.004 * S],
    [0.012 * S, L.lidDomeH + L.lidFinialH * 0.32],
    [0.022 * S, L.lidDomeH + L.lidFinialH * 0.58],
    [0.009 * S, L.lidDomeH + L.lidFinialH * 0.88],
    [0, L.lidDomeH + L.lidFinialH]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('lamp_lid_finial', finialGeo, matBronze));
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const lidGem = makeMesh('lamp_lid_gem', lidGemGeo, matGem, false);
  lidGem.position.set(0, L.lidDomeH + L.lidFinialH + 0.008 * S, lidCenterZ);
  lidOffset.add(lidGem);
  lidGemGeo.dispose();

  // 6. Spout Flame & Optional Rising Magical Genie Wisp (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.spoutTipY + 0.024 * S, L.spoutTipZ + 0.010 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.0 }
  }));

  if (hasGenieWisp) {
    const wispPts = [
      [0, -0.004 * S, 0],
      [0.014 * S, 0.042 * S, 0.012 * S],
      [-0.022 * S, 0.098 * S, 0.022 * S],
      [0.024 * S, 0.162 * S, 0.006 * S],
      [0.004 * S, 0.228 * S, -0.008 * S]
    ];
    const wispCoreGeo = makeTaperedTube(wispPts, [0.008 * S, 0.018 * S, 0.026 * S, 0.032 * S, 0.010 * S], 20, 10, {
      vfxFadeEnds: true
    });
    const wispCore = markNamedPart(makeMesh('lamp_genie_wisp_core', wispCoreGeo, matWispCore, false));
    wispCore.userData.allowFloat = true;
    corePivot.add(wispCore);
    wispCoreGeo.dispose();

    const wispHaloGeo = makeTaperedTube(wispPts, [0.014 * S, 0.028 * S, 0.042 * S, 0.050 * S, 0.018 * S], 18, 10, {
      vfxFadeEnds: true
    });
    const wispHalo = makeMesh('lamp_genie_wisp_halo', wispHaloGeo, matWispHalo, false);
    wispHalo.userData.allowFloat = true;
    corePivot.add(wispHalo);
    wispHaloGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.0055 * S, 8, 22);
    const wispRing = makeMesh('lamp_wisp_rune_ring', ringGeo, matWispCore, false);
    wispRing.position.set(0.004 * S, 0.132 * S, 0.012 * S);
    wispRing.rotation.set(Math.PI * 0.42, 0.25, 0.18);
    wispRing.userData.allowFloat = true;
    corePivot.add(wispRing);
    ringGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const [mi, mx, my, mz, ms] of [
      [1, 0.052, 0.085, 0.028, 1.0],
      [2, -0.056, 0.148, -0.014, 0.85],
      [3, 0.036, 0.205, -0.024, 0.72]
    ]) {
      const mote = makeMesh(`lamp_wisp_mote_${mi}`, moteGeo, matGem, false);
      mote.position.set(mx * S, my * S, mz * S);
      mote.scale.setScalar(ms);
      mote.userData.allowFloat = true;
      corePivot.add(mote);
    }
    moteGeo.dispose();
  } else {
    const flameGeo = makeLatheProfile([
      [0, -0.002 * S],
      [0.010 * S, 0.006 * S],
      [0.014 * S, 0.020 * S],
      [0.007 * S, 0.040 * S],
      [0, 0.056 * S]
    ], 12);
    const flameMesh = markNamedPart(makeMesh('lamp_wick_flame', flameGeo, matOil, false));
    flameMesh.userData.allowFloat = true;
    corePivot.add(flameMesh);
    flameGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.spoutTipY + 0.024 * S, L.spoutTipZ + 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.lidFinialH + 0.020 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lamp_body',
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