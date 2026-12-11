// Asset: vintage_oil_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Silhouette: Hurricane brass oil lamp with fount, glass chimney, air tubes, wick wheel & bail handle.

export const meta = {
  id: 'vintage_oil_lamp',
  name: 'Vintage Brass Oil Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tabletop_prop', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'oil_lamp', 'lantern', 'lighting', 'vintage', 'brass', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Centered on the flame core inside the glass chimney for fire or glow VFX',
    top_stack: 'Top suspension ring apex for hanging chains, ceiling hooks, or lanyard mounts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'cobalt_enamel', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chimneyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasWireCage: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Brass Hurricane Lamp',
      values: { colorway: 'aged_brass', accentColor: '', chimneyHeight: 0.24, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Oil Lamp',
      values: { colorway: 'copper_hearth', accentColor: '', chimneyHeight: 0.18, hasWireCage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Expedition Lantern',
      values: { colorway: 'aged_brass', accentColor: '', chimneyHeight: 0.34, hasWireCage: true, nightMode: false, scale: 1.4 }
    },
    night_or_state: {
      label: 'Midnight Enamel Watch Lamp',
      values: { colorway: 'cobalt_enamel', accentColor: '#FF9E2C', chimneyHeight: 0.26, hasWireCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Chimney Arcane Lamp',
      values: { colorway: 'copper_hearth', accentColor: '#00E5FF', chimneyHeight: 0.28, hasWireCage: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wall_mounted_brass_sconce',
    'wooden_lantern_hook_post',
    'brass_kerosene_oil_can',
    'antique_candle_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'cobalt_enamel', 'copper_hearth'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chimneyHeight = clamp(options.chimneyHeight, 0.18, 0.34, 0.24);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, chimneyHeight, hasWireCage, nightMode, scale: scaleVal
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
    aged_brass:    { body: '#C6923A', brass: '#DEB259', iron: '#3A404A', wood: '#6E4726', flame: '#FF9E2C', plateBg: '#3D2A14' },
    cobalt_enamel: { body: '#2B5B9E', brass: '#D8A94E', iron: '#313742', wood: '#7B4E2B', flame: '#FF9E2C', plateBg: '#1D3354' },
    copper_hearth: { body: '#B8623B', brass: '#D99455', iron: '#413834', wood: '#5A3A22', flame: '#FF8A2B', plateBg: '#462618' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const footH = 0.032 * S;
  const fountH = 0.108 * S;
  const collarH = 0.044 * S;
  const chimneyH = chimneyHeight * S;
  const hoodH = 0.072 * S;
  const capH = 0.034 * S;
  const rBase = 0.128 * S;
  const rBelly = 0.144 * S;
  const rCollar = 0.072 * S;
  const rGlassBot = 0.062 * S;
  const rGlassBulge = 0.094 * S;
  const rGlassTop = 0.056 * S;
  const rHood = 0.096 * S;
  const rTube = 0.014 * S;
  const rCage = rGlassBulge + 0.015 * S;
  const rWheel = 0.024 * S;
  const rFlame = 0.022 * S;
  const fountTopY = footH + fountH;
  const collarTopY = fountTopY + collarH;
  const glassBotY = collarTopY - 0.010 * S;
  const glassTopY = glassBotY + chimneyH;
  const hoodBotY = glassTopY - 0.012 * S;
  const hoodTopY = hoodBotY + hoodH;
  const capTopY = hoodTopY + capH;
  const flameY = collarTopY + 0.034 * S;
  const handleY = hoodBotY + hoodH * 0.62;
  const handleArchH = 0.135 * S;

  const L = strictLayout({
    S, footH, fountH, collarH, chimneyH, hoodH, capH,
    rBase, rBelly, rCollar, rGlassBot, rGlassBulge, rGlassTop, rHood, rTube, rCage, rWheel, rFlame,
    fountTopY, collarTopY, glassBotY, glassTopY, hoodBotY, hoodTopY, capTopY, flameY, handleY, handleArchH,
    hasWireCage
  });

  const isEnamel = colorway === 'cobalt_enamel';
  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body,
    roughness: isEnamel ? 0.36 : 0.32,
    metalness: isEnamel ? 0.18 : 0.50,
    hdrMetalness: isEnamel ? 0.35 : 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWick = makeMat('mat_lamp_wick', 'cloth_accent', {
    color: '#D8C7A8',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#DFF3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4,
    transparentLayer: 'outer'
  });
  const matFlameCore = makeMat('mat_lamp_flame_core', 'emissive_core', {
    color: '#FFF4C8',
    roughness: 0.16,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_lamp_flame_halo', 'emissive_core', {
    color: flameHex,
    roughness: 0.20,
    metalness: 0.0,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2,
    transparentLayer: 'inner',
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 2.6, pulseAmpRange: [0.88, 1.14] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 2.6, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const enamel = applied.colorway === 'cobalt_enamel';
    if (matByName.mat_lamp_body) {
      matByName.mat_lamp_body.color.set(p.body);
      setBasePbr(matByName.mat_lamp_body, {
        roughness: enamel ? 0.36 : 0.32,
        metalness: enamel ? 0.18 : 0.50,
        hdrMetalness: enamel ? 0.35 : 0.84
      });
    }
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_flame_core) {
      setDayEmissive(matByName.mat_lamp_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_lamp_flame_core, fHex, 1.65);
    }
    if (matByName.mat_lamp_flame_halo) {
      matByName.mat_lamp_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame_halo, fHex, 0.25);
      setNightEmissive(matByName.mat_lamp_flame_halo, fHex, 1.25);
    }
  });

  const latheSeg = lodSeg(24, 14);

  // 1. Stepped Foot Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.02, L.footH * 0.32],
    [L.rBase * 0.94, L.footH * 0.65],
    [L.rBase * 0.86, L.footH],
    [0, L.footH]
  ], latheSeg);
  const footMesh = markNamedPart(makeMesh('lamp_foot_ring', footGeo, matIron));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Plump Oil Fount / Reservoir
  const fountGeo = makeLatheProfile([
    [0, L.footH - 0.006 * S],
    [L.rBase * 0.88, L.footH - 0.006 * S],
    [L.rBelly * 0.96, L.footH + L.fountH * 0.24],
    [L.rBelly, L.footH + L.fountH * 0.52],
    [L.rBelly * 0.92, L.footH + L.fountH * 0.78],
    [L.rCollar * 1.18, L.fountTopY],
    [0, L.fountTopY]
  ], latheSeg);
  const fountMesh = markNamedPart(makeMesh('lamp_fount_body', fountGeo, matBody));
  animGroup.add(fountMesh);
  fountGeo.dispose();

  // Decorative brass waist band around fount seam
  const waistBandGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.008 * S, 8, latheSeg);
  const waistBand = makeMesh('lamp_fount_band', waistBandGeo, matBrass);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.set(0, L.footH + L.fountH * 0.50, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // 6 chunky 1.5x rivets around fount shoulder
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rPos = L.rBelly * 0.935;
    const rivet = makeMesh(`lamp_fount_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * rPos, L.footH + L.fountH * 0.74, Math.cos(ang) * rPos);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Burner Collar & Ventilated Gallery
  const collarGeo = makeLatheProfile([
    [0, L.fountTopY - 0.008 * S],
    [L.rCollar * 1.12, L.fountTopY - 0.008 * S],
    [L.rCollar * 1.16, L.fountTopY + L.collarH * 0.28],
    [L.rCollar * 0.96, L.fountTopY + L.collarH * 0.58],
    [L.rCollar * 1.08, L.fountTopY + L.collarH * 0.82],
    [L.rCollar * 1.02, L.collarTopY],
    [0, L.collarTopY]
  ], latheSeg);
  const collarMesh = markNamedPart(makeMesh('lamp_burner_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Gallery vent bosses (6 radial tabs around burner gallery)
  const ventTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const tab = makeMesh(`lamp_gallery_tab_${i + 1}`, ventTabGeo, matIron);
    const rTab = L.rCollar * 1.02;
    tab.position.set(Math.sin(ang) * rTab, L.fountTopY + L.collarH * 0.62, Math.cos(ang) * rTab);
    tab.rotation.y = ang;
    animGroup.add(tab);
  }
  ventTabGeo.dispose();

  // 4. Inner Wick Guide, Braided Wick & Flame Core Pivot
  const wickGuideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const wickGuide = markNamedPart(makeMesh('lamp_wick_guide', wickGuideGeo, matBrass));
  wickGuide.position.set(0, L.collarTopY + 0.009 * S, 0);
  animGroup.add(wickGuide);
  wickGuideGeo.dispose();

  const wickGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  const wickMesh = makeMesh('lamp_wick', wickGeo, matWick);
  wickMesh.position.set(0, L.collarTopY + 0.024 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.rFlame * 0.35],
    [L.rFlame * 0.92, L.rFlame * 0.95],
    [L.rFlame * 0.58, L.rFlame * 1.85],
    [L.rFlame * 0.16, L.rFlame * 2.55],
    [0, L.rFlame * 2.85]
  ], lodSeg(14, 10));
  const flameCore = markNamedPart(makeMesh('lamp_flame_core', flameCoreGeo, matFlameCore, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rFlame * 1.15, L.rFlame * 0.40],
    [L.rFlame * 1.42, L.rFlame * 1.05],
    [L.rFlame * 0.96, L.rFlame * 2.15],
    [L.rFlame * 0.28, L.rFlame * 3.10],
    [0, L.rFlame * 3.45]
  ], lodSeg(14, 10));
  const flameHalo = makeMesh('lamp_flame_halo', flameHaloGeo, matFlameHalo, false);
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  // 5. Hurricane Bulged Glass Chimney
  const glassGeo = makeLatheProfile([
    [0, L.glassBotY],
    [L.rGlassBot, L.glassBotY],
    [L.rGlassBot * 1.05, L.glassBotY + L.chimneyH * 0.12],
    [L.rGlassBulge, L.glassBotY + L.chimneyH * 0.42],
    [L.rGlassBulge * 0.94, L.glassBotY + L.chimneyH * 0.68],
    [L.rGlassTop * 1.06, L.glassBotY + L.chimneyH * 0.88],
    [L.rGlassTop, L.glassTopY],
    [0, L.glassTopY]
  ], latheSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_chimney', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Upper Ventilated Crown Hood & Heat-Deflector Cap
  const hoodGeo = makeLatheProfile([
    [0, L.hoodBotY],
    [L.rGlassTop * 1.18, L.hoodBotY],
    [L.rHood, L.hoodBotY + L.hoodH * 0.22],
    [L.rHood * 0.92, L.hoodBotY + L.hoodH * 0.48],
    [L.rHood * 0.68, L.hoodBotY + L.hoodH * 0.78],
    [L.rHood * 0.60, L.hoodTopY],
    [0, L.hoodTopY]
  ], latheSeg);
  const hoodMesh = markNamedPart(makeMesh('lamp_crown_hood', hoodGeo, matBody));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, L.hoodTopY - 0.008 * S],
    [L.rHood * 0.56, L.hoodTopY - 0.008 * S],
    [L.rHood * 0.84, L.hoodTopY + L.capH * 0.35],
    [L.rHood * 0.76, L.hoodTopY + L.capH * 0.62],
    [L.rHood * 0.34, L.capTopY],
    [0, L.capTopY]
  ], latheSeg);
  const capMesh = markNamedPart(makeMesh('lamp_chimney_cap', capGeo, matBrass));
  animGroup.add(capMesh);
  capGeo.dispose();

  // 4 radial vent fins around crown neck for top-down & back-3/4 silhouette detail
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.hoodH * 0.58, 0.026 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fin = makeMesh(`lamp_crown_fin_${i + 1}`, finGeo, matIron);
    const rFin = L.rHood * 0.76;
    fin.position.set(Math.sin(ang) * rFin, L.hoodBotY + L.hoodH * 0.64, Math.cos(ang) * rFin);
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Top suspension ring
  const topRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
  const topRing = markNamedPart(makeMesh('lamp_top_ring', topRingGeo, matBrass));
  topRing.position.set(0, L.capTopY + 0.016 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // 7. Twin Curved Side Air-Draft Tubes (Signature Hurricane Lantern Frame)
  const tubeSeg = lodSeg(18, 12);
  const tubeRadSeg = lodSeg(10, 8);
  const midY = (L.fountTopY + L.hoodBotY) * 0.52;
  const rTubeOuter = Math.max(L.rBelly * 0.98, L.rCage + 0.022 * S);
  const collarSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tubePts = [
      [sx * (L.rBelly * 0.76), L.footH + L.fountH * 0.68, 0],
      [sx * (rTubeOuter * 0.98), L.fountTopY + L.collarH * 0.35, 0],
      [sx * rTubeOuter, midY, 0],
      [sx * (rTubeOuter * 0.92), L.hoodBotY + L.hoodH * 0.16, 0],
      [sx * (L.rHood * 0.68), L.hoodBotY + L.hoodH * 0.42, 0]
    ];
    const tubeGeo = makeTaperedTube(tubePts, [L.rTube * 1.12, L.rTube, L.rTube * 0.95, L.rTube * 0.92, L.rTube * 0.88], tubeSeg, tubeRadSeg, {
      profile: 'round', capEnds: true
    });
    const tubeMesh = markNamedPart(makeMesh(`lamp_air_tube_${tag}`, tubeGeo, matBody));
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const lowerClamp = makeMesh(`lamp_tube_clamp_bot_${tag}`, collarSocketGeo, matBrass);
    lowerClamp.position.set(sx * (L.rBelly * 0.84), L.footH + L.fountH * 0.78, 0);
    animGroup.add(lowerClamp);

    const upperClamp = makeMesh(`lamp_tube_clamp_top_${tag}`, collarSocketGeo, matBrass);
    upperClamp.position.set(sx * (L.rHood * 0.86), L.hoodBotY + L.hoodH * 0.34, 0);
    animGroup.add(upperClamp);
  }
  collarSocketGeo.dispose();

  // 8. Asymmetric Hero Details: Right-Side Wick Adjuster Thumbwheel & Back-Left Oil Filler Cap
  const wickShaftPts = [
    [-L.rCollar * 0.65, L.fountTopY + L.collarH * 0.48, 0.014 * S],
    [-L.rCollar * 1.72, L.fountTopY + L.collarH * 0.48, 0.022 * S]
  ];
  const wickShaftGeo = makeTaperedTube(wickShaftPts, 0.0065 * S, 6, 8, { profile: 'round', capEnds: true });
  const wickShaft = markNamedPart(makeMesh('lamp_wick_shaft', wickShaftGeo, matBrass));
  animGroup.add(wickShaft);
  wickShaftGeo.dispose();

  const wheelPts = makeCogPoints(12, L.rWheel, L.rWheel * 0.80, 0.46);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.011 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));
  const wickWheel = markNamedPart(makeMesh('lamp_wick_wheel', wheelGeo, matBrass));
  wickWheel.position.set(-L.rCollar * 1.74, L.fountTopY + L.collarH * 0.48, 0.022 * S);
  animGroup.add(wickWheel);
  wheelGeo.dispose();

  const fillerGroupPos = [L.rBelly * 0.62, L.footH + L.fountH * 0.82, -L.rBelly * 0.56];
  const fillerCapGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.016 * S, -0.014 * S],
    [0.018 * S, 0.010 * S],
    [0.022 * S, 0.014 * S],
    [0.022 * S, 0.024 * S],
    [0.015 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(14, 10));
  const fillerCap = markNamedPart(makeMesh('lamp_filler_cap', fillerCapGeo, matBrass));
  fillerCap.position.set(fillerGroupPos[0], fillerGroupPos[1], fillerGroupPos[2]);
  fillerCap.rotation.set(-0.36, 0, -0.38);
  animGroup.add(fillerCap);
  fillerCapGeo.dispose();

  // 9. Front Brass Maker's Nameplate + Surface Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontPlate = markNamedPart(makeMesh('lamp_front_plate', plateGeo, matBrass));
  frontPlate.position.set(0, L.footH + L.fountH * 0.48, L.rBelly - 0.003 * S);
  animGroup.add(frontPlate);
  plateGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_lamp_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BA63';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.42 OIL', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('lamp_plate_decal', frontPlate, matPlateDecal, [0.074 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 10. Optional Protective Wire Guard Cage (Structure Knob)
  if (L.hasWireCage) {
    const wireSeg = lodSeg(14, 10);
    const wireR = 0.0042 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const wirePts = [
        [sx * (L.rCollar * 1.04), L.collarTopY - 0.006 * S, sz * (L.rCollar * 1.04)],
        [sx * L.rCage, L.glassBotY + L.chimneyH * 0.44, sz * L.rCage],
        [sx * (L.rCage * 0.92), L.glassBotY + L.chimneyH * 0.78, sz * (L.rCage * 0.92)],
        [sx * (L.rHood * 0.88), L.hoodBotY + 0.012 * S, sz * (L.rHood * 0.88)]
      ];
      const wireGeo = makeTaperedTube(wirePts, wireR, wireSeg, 6, { profile: 'round', capEnds: true });
      const wireMesh = makeMesh(`lamp_cage_wire_${i + 1}`, wireGeo, matIron);
      animGroup.add(wireMesh);
      wireGeo.dispose();
    }

    const hoopMidGeo = new THREE.TorusGeometry(L.rCage, 0.0046 * S, 8, latheSeg);
    const hoopMid = markNamedPart(makeMesh('lamp_cage_hoop_mid', hoopMidGeo, matBrass));
    hoopMid.rotation.x = Math.PI / 2;
    hoopMid.position.set(0, L.glassBotY + L.chimneyH * 0.44, 0);
    animGroup.add(hoopMid);
    hoopMidGeo.dispose();

    const hoopTopGeo = new THREE.TorusGeometry(L.rCage * 0.92, 0.0042 * S, 8, latheSeg);
    const hoopTop = makeMesh('lamp_cage_hoop_top', hoopTopGeo, matBrass);
    hoopTop.rotation.x = Math.PI / 2;
    hoopTop.position.set(0, L.glassBotY + L.chimneyH * 0.78, 0);
    animGroup.add(hoopTop);
    hoopTopGeo.dispose();
  }

  // 11. Articulated Carrying Bail Handle with Turned Walnut Grip
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const lugX = L.rHood * 0.86;
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lamp_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * lugX, L.handleY, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.18, 0, 0] });

  const bailPts = [
    [-lugX, 0, 0],
    [-lugX * 1.24, L.handleArchH * 0.42, 0],
    [-lugX * 0.92, L.handleArchH * 0.88, 0],
    [0, L.handleArchH, 0],
    [lugX * 0.92, L.handleArchH * 0.88, 0],
    [lugX * 1.24, L.handleArchH * 0.42, 0],
    [lugX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0058 * S, lodSeg(22, 14), 8, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('lamp_bail_wire', bailGeo, matIron));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.011 * S, -0.042 * S],
    [0.016 * S, -0.024 * S],
    [0.018 * S, 0],
    [0.016 * S, 0.024 * S],
    [0.011 * S, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(14, 10));
  const gripMesh = markNamedPart(makeMesh('lamp_handle_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, L.handleArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', corePivot, [0, L.rFlame * 1.2, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.040 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_body',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}