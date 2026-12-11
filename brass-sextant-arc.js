// Asset: brass_sextant_arc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Maritime brass sextant with 60° graduated arc, pivoting vernier index arm, telescope, horizon mirror & sun-shade filters.

export const meta = {
  id: 'brass_sextant_arc',
  name: 'Brass Sextant Arc',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['sextant', 'brass', 'nautical', 'navigation', 'retro_tech', 'astronomy', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front-left plinth deck slot for placing a pocket compass, dividers, or navigation token',
    top_stack: 'Apex index-mirror crown mount for a miniature starlight indicator or status marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'aged_patina', 'admiral_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arcRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Sextant',
      values: { colorway: 'royal_brass', accentColor: '', arcRadius: 0.42, hasDisplayStand: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Portable Field Sextant',
      values: { colorway: 'aged_patina', accentColor: '', arcRadius: 0.34, hasDisplayStand: false, openAmount: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Admiral Observatory Sextant',
      values: { colorway: 'admiral_ebony', accentColor: '', arcRadius: 0.52, hasDisplayStand: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Vernier Mode',
      values: { colorway: 'admiral_ebony', accentColor: '#FF9E2C', arcRadius: 0.44, hasDisplayStand: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tripod Patina Mariner',
      values: { colorway: 'aged_patina', accentColor: '#00E5FF', arcRadius: 0.48, hasDisplayStand: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'antique_brass_compass',
    'marine_chronometer_box',
    'folding_spyglass_telescope',
    'nautical_chart_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'aged_patina', 'admiral_ebony'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arcRadius = clamp(options.arcRadius, 0.34, 0.52, 0.42);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, arcRadius, hasDisplayStand, openAmount, nightMode, scale: scaleVal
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
    royal_brass:   { brass: '#D4A24C', darkMetal: '#463E35', silver: '#D8DFE6', wood: '#6E3B23', velvet: '#7A2332', glass: '#AEE3F8', lamp: '#FF9E2C' },
    aged_patina:   { brass: '#B6934C', darkMetal: '#394A48', silver: '#C4CEC8', wood: '#5A4332', velvet: '#274E4A', glass: '#9FD9D2', lamp: '#FFB44C' },
    admiral_ebony: { brass: '#DFB15B', darkMetal: '#2D333D', silver: '#E0E6ED', wood: '#342A27', velvet: '#1F3A68', glass: '#8FD3F4', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const rArc = arcRadius * S;
  const arcBandW = 0.068 * S;
  const arcHalfRad = 34 * Math.PI / 180;
  const limbRad = 30.5 * Math.PI / 180;
  const frameDepth = 0.028 * S;
  const footH = 0.026 * S;
  const plinthH = 0.064 * S;
  const plinthW = rArc * 1.46;
  const plinthD = 0.27 * S;
  const plinthTopY = footH + plinthH;
  const yArcBottom = hasDisplayStand ? plinthTopY + 0.072 * S : 0.048 * S;
  const apexY = yArcBottom + rArc;
  const rHub = 0.044 * S;
  const sweepRad = (-24 + openAmount * 48) * Math.PI / 180;
  const mirrorY = apexY - rArc * 0.44;
  const mirrorX = Math.sin(limbRad) * rArc * 0.44;
  const handleBackZ = -0.105 * S;

  const L = strictLayout({
    S, rArc, arcBandW, arcHalfRad, limbRad, frameDepth,
    footH, plinthH, plinthW, plinthD, plinthTopY, yArcBottom,
    apexY, rHub, sweepRad, mirrorY, mirrorX, handleBackZ,
    hasDisplayStand: hasDisplayStand ? 1 : 0
  });

  const matBrass = makeMat('mat_sextant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matKnurled = makeMat('mat_sextant_knurled', 'metal_hardware', {
    color: pal.brass, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.45
  });
  const matDarkMetal = makeMat('mat_sextant_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSilver = makeMat('mat_sextant_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_sextant_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_sextant_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.25
  });
  const matGlass = makeMat('mat_sextant_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matFilterRuby = makeMat('mat_sextant_filter_ruby', 'glass_clear', {
    color: '#D63B48', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matFilterAmber = makeMat('mat_sextant_filter_amber', 'glass_clear', {
    color: '#E89B35', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matFilterEmerald = makeMat('mat_sextant_filter_emerald', 'glass_clear', {
    color: '#2E9E6B', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_sextant_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sextant_brass) matByName.mat_sextant_brass.color.set(p.brass);
    if (matByName.mat_sextant_knurled) matByName.mat_sextant_knurled.color.set(p.brass);
    if (matByName.mat_sextant_dark_metal) matByName.mat_sextant_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sextant_silver) matByName.mat_sextant_silver.color.set(p.silver);
    if (matByName.mat_sextant_wood) matByName.mat_sextant_wood.color.set(p.wood);
    if (matByName.mat_sextant_velvet) matByName.mat_sextant_velvet.color.set(p.velvet);
    if (matByName.mat_sextant_glass) matByName.mat_sextant_glass.color.set(p.glass);
    if (matByName.mat_sextant_lamp) {
      matByName.mat_sextant_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_sextant_lamp, lHex, 0.15);
      setNightEmissive(matByName.mat_sextant_lamp, lHex, 1.45);
    }
  });

  const frameGroup = new THREE.Group();
  frameGroup.name = 'sextant_frame_group';
  animGroup.add(frameGroup);

  const buildArcSectorPts = (rIn, rOut, halfAng, segs) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = -halfAng + (2 * halfAng * i) / segs;
      pts.push([Math.sin(a) * rOut, -Math.cos(a) * rOut]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = -halfAng + (2 * halfAng * i) / segs;
      pts.push([Math.sin(a) * rIn, -Math.cos(a) * rIn]);
    }
    return pts;
  };

  const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildArcSectorPts(L.rArc - L.arcBandW, L.rArc, L.arcHalfRad, 22),
    L.frameDepth, 0.0045 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0 }
  ));
  const arcMesh = markNamedPart(makeMesh('sextant_graduated_arc', arcGeo, matBrass));
  arcMesh.position.set(0, L.apexY, 0);
  frameGroup.add(arcMesh);
  arcGeo.dispose();

  const scaleStripGeo = makeBeveledExtrude(
    buildArcSectorPts(L.rArc - L.arcBandW * 0.80, L.rArc - L.arcBandW * 0.16, L.arcHalfRad * 0.94, 22),
    0.005 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0 }
  );
  const scaleStrip = markNamedPart(makeMesh('sextant_silver_scale', scaleStripGeo, matSilver));
  scaleStrip.position.set(0, L.apexY, L.frameDepth * 0.5 + 0.0032 * S);
  frameGroup.add(scaleStrip);
  scaleStripGeo.dispose();

  const tickMajorGeo = makeRoundedBox(0.0045 * S, L.arcBandW * 0.44, 0.004 * S, 0.0012 * S, 1, 2.4);
  const tickMinorGeo = makeRoundedBox(0.0028 * S, L.arcBandW * 0.24, 0.0035 * S, 0.0008 * S, 1, 2.4);
  const rTickMid = L.rArc - L.arcBandW * 0.48;
  for (let i = -6; i <= 6; i++) {
    const a = (i / 6) * (L.arcHalfRad * 0.88);
    const isMajor = i % 2 === 0;
    const tick = makeMesh(`sextant_arc_tick_${i + 6}`, isMajor ? tickMajorGeo : tickMinorGeo, matDarkMetal);
    tick.position.set(Math.sin(a) * rTickMid, L.apexY - Math.cos(a) * rTickMid, L.frameDepth * 0.5 + 0.0068 * S);
    tick.rotation.z = a;
    frameGroup.add(tick);
  }
  tickMajorGeo.dispose();
  tickMinorGeo.dispose();

  const rArcMid = L.rArc - L.arcBandW * 0.5;
  const rMidStrut = L.rArc * 0.56;
  const apexPt = [0, L.apexY, 0];
  const leftArcPt = [-Math.sin(L.limbRad) * rArcMid, L.apexY - Math.cos(L.limbRad) * rArcMid, 0];
  const rightArcPt = [Math.sin(L.limbRad) * rArcMid, L.apexY - Math.cos(L.limbRad) * rArcMid, 0];
  const centerArcPt = [0, L.apexY - rArcMid, 0];
  const leftMidPt = [-Math.sin(L.limbRad) * rMidStrut, L.apexY - Math.cos(L.limbRad) * rMidStrut, 0];
  const rightMidPt = [Math.sin(L.limbRad) * rMidStrut, L.apexY - Math.cos(L.limbRad) * rMidStrut, 0];
  const centerMidPt = [0, L.apexY - rMidStrut * 0.94, 0];

  markNamedPart(makeStrutBetween('sextant_limb_l', apexPt, leftArcPt, [0.015 * S, 0.014 * S], matBrass, { embed: 0.014 * S, radialSeg: 10, parent: frameGroup }));
  markNamedPart(makeStrutBetween('sextant_limb_r', apexPt, rightArcPt, [0.015 * S, 0.014 * S], matBrass, { embed: 0.014 * S, radialSeg: 10, parent: frameGroup }));
  markNamedPart(makeStrutBetween('sextant_limb_center', apexPt, centerArcPt, [0.012 * S, 0.011 * S], matBrass, { embed: 0.014 * S, radialSeg: 10, parent: frameGroup }));

  const crossArchPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = -L.limbRad + (2 * L.limbRad * i) / 10;
    crossArchPts.push([Math.sin(a) * rMidStrut, L.apexY - Math.cos(a) * rMidStrut, 0]);
  }
  const crossArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(crossArchPts, 0.011 * S, 16, 10, { profile: 'round' }));
  const crossArch = markNamedPart(makeMesh('sextant_cross_arch', crossArchGeo, matBrass));
  frameGroup.add(crossArch);
  crossArchGeo.dispose();

  makeStrutBetween('sextant_lattice_l', leftMidPt, [ -Math.sin(L.limbRad * 0.45) * rArcMid, L.apexY - Math.cos(L.limbRad * 0.45) * rArcMid, 0 ], 0.0085 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('sextant_lattice_r', rightMidPt, [ Math.sin(L.limbRad * 0.45) * rArcMid, L.apexY - Math.cos(L.limbRad * 0.45) * rArcMid, 0 ], 0.0085 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: frameGroup });

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const rivetPts = [leftArcPt, rightArcPt, centerArcPt, leftMidPt, rightMidPt, centerMidPt];
  for (const [idx, rp] of rivetPts.entries()) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`sextant_frame_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkMetal);
      rv.position.set(rp[0], rp[1], sz * (L.frameDepth * 0.5 + 0.003 * S));
      frameGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S], [L.rHub * 0.85, -0.024 * S], [L.rHub, -0.018 * S],
    [L.rHub, 0.018 * S], [L.rHub * 0.85, 0.024 * S], [0, 0.024 * S]
  ], 18));
  const apexCollar = markNamedPart(makeMesh('sextant_apex_collar', apexCollarGeo, matDarkMetal));
  apexCollar.rotation.x = Math.PI / 2;
  apexCollar.position.set(0, L.apexY, 0);
  frameGroup.add(apexCollar);
  apexCollarGeo.dispose();

  const handleMidY = L.apexY - L.rArc * 0.56;
  const handleHalfH = 0.095 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleHalfH],
    [0.018 * S, -handleHalfH],
    [0.022 * S, -handleHalfH * 0.65],
    [0.026 * S, 0],
    [0.022 * S, handleHalfH * 0.65],
    [0.018 * S, handleHalfH],
    [0, handleHalfH]
  ], 16);
  const handleMesh = markNamedPart(makeMesh('sextant_rear_handle', handleGeo, matWood));
  handleMesh.position.set(0, handleMidY, L.handleBackZ);
  frameGroup.add(handleMesh);
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.021 * S, -0.012 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
  ], 14));
  for (const [fIdx, fy] of [[1, handleMidY + handleHalfH], [2, handleMidY - handleHalfH]]) {
    const fer = makeMesh(`sextant_handle_ferrule_${fIdx}`, ferruleGeo, matBrass);
    fer.position.set(0, fy, L.handleBackZ);
    frameGroup.add(fer);
  }
  ferruleGeo.dispose();

  makeStrutBetween('sextant_handle_post_top', [0, handleMidY + handleHalfH * 0.85, 0], [0, handleMidY + handleHalfH * 0.85, L.handleBackZ], 0.009 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('sextant_handle_post_bot', [0, handleMidY - handleHalfH * 0.85, 0], [0, handleMidY - handleHalfH * 0.85, L.handleBackZ], 0.009 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });

  const scopeZ = L.frameDepth * 0.5 + 0.056 * S;
  const scopeBaseX = L.mirrorX;
  const scopeLen = 0.21 * S;
  makeStrutBetween('sextant_scope_bracket', [scopeBaseX, L.mirrorY, 0], [scopeBaseX, L.mirrorY, scopeZ], 0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: frameGroup });

  const scopeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [0.032 * S, -0.018 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
  ], 16));
  const scopeCollar = makeMesh('sextant_scope_collar', scopeCollarGeo, matDarkMetal);
  scopeCollar.rotation.z = Math.PI / 2;
  scopeCollar.position.set(scopeBaseX, L.mirrorY, scopeZ);
  frameGroup.add(scopeCollar);
  scopeCollarGeo.dispose();

  const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -scopeLen * 0.45],
    [0.015 * S, -scopeLen * 0.45],
    [0.018 * S, -scopeLen * 0.36],
    [0.018 * S, -scopeLen * 0.22],
    [0.023 * S, -scopeLen * 0.20],
    [0.023 * S, scopeLen * 0.14],
    [0.028 * S, scopeLen * 0.18],
    [0.028 * S, scopeLen * 0.48],
    [0.031 * S, scopeLen * 0.52],
    [0.031 * S, scopeLen * 0.55],
    [0, scopeLen * 0.55]
  ], 18));
  const scopeMesh = markNamedPart(makeMesh('sextant_telescope', scopeGeo, matBrass));
  scopeMesh.rotation.z = Math.PI / 2;
  scopeMesh.position.set(scopeBaseX + 0.012 * S, L.mirrorY, scopeZ);
  frameGroup.add(scopeMesh);
  scopeGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, -0.014 * S], [0.026 * S, -0.014 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const focusRing = makeMesh('sextant_scope_focus_ring', focusRingGeo, matKnurled);
  focusRing.rotation.z = Math.PI / 2;
  focusRing.position.set(scopeBaseX + 0.048 * S, L.mirrorY, scopeZ);
  frameGroup.add(focusRing);
  focusRingGeo.dispose();

  const objLensGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.006 * S, 16);
  const objLens = makeMesh('sextant_scope_obj_lens', objLensGeo, matGlass, false);
  objLens.rotation.z = Math.PI / 2;
  objLens.position.set(scopeBaseX + 0.012 * S - scopeLen * 0.54, L.mirrorY, scopeZ);
  frameGroup.add(objLens);
  objLensGeo.dispose();

  const eyeLensGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.005 * S, 14);
  const eyeLens = makeMesh('sextant_scope_eye_lens', eyeLensGeo, matGlass, false);
  eyeLens.rotation.z = Math.PI / 2;
  eyeLens.position.set(scopeBaseX + 0.012 * S + scopeLen * 0.45, L.mirrorY, scopeZ);
  frameGroup.add(eyeLens);
  eyeLensGeo.dispose();

  const horizonX = -L.mirrorX;
  makeStrutBetween('sextant_horizon_post', [horizonX, L.mirrorY, 0], [horizonX, L.mirrorY, scopeZ], 0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });

  const horizonFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.056 * S, 0.004 * S, 1, 2.5));
  const horizonFrame = markNamedPart(makeMesh('sextant_horizon_mirror_frame', horizonFrameGeo, matBrass));
  horizonFrame.position.set(horizonX, L.mirrorY, scopeZ);
  horizonFrame.rotation.y = 0.28;
  frameGroup.add(horizonFrame);
  horizonFrameGeo.dispose();

  const horizonGlassGeo = makeRoundedBox(0.005 * S, 0.054 * S, 0.044 * S, 0.0015 * S, 1, 2.2);
  const horizonGlass = makeMesh('sextant_horizon_mirror_glass', horizonGlassGeo, matGlass, false);
  horizonGlass.position.set(horizonX + 0.007 * S, L.mirrorY, scopeZ);
  horizonGlass.rotation.y = 0.28;
  frameGroup.add(horizonGlass);
  horizonGlassGeo.dispose();

  const shadePivotPos = [horizonX * 0.62, L.mirrorY + 0.042 * S, L.frameDepth * 0.5 + 0.020 * S];
  makeStrutBetween('sextant_shade_mount_post', [horizonX * 0.62, L.mirrorY + 0.042 * S, 0], shadePivotPos, 0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: frameGroup });

  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, shadePivotPos, {
    role: 'shade_filter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 75] }
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_rest_offset', { rot: [0, 0.24, 0] });

  const shadeMats = [matFilterRuby, matFilterAmber, matFilterEmerald];
  const shadeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.046 * S, 0.042 * S, 0.003 * S, 1, 2.4));
  const shadeGlassGeo = makeRoundedBox(0.004 * S, 0.034 * S, 0.030 * S, 0.001 * S, 1, 2.0);
  for (const [sIdx, sMat] of shadeMats.entries()) {
    const sx = (sIdx - 1) * 0.015 * S;
    const sf = makeMesh(`sextant_shade_frame_${sIdx + 1}`, shadeFrameGeo, matDarkMetal);
    sf.position.set(sx, 0, 0.026 * S);
    shadeOffset.add(sf);

    const sg = makeMesh(`sextant_shade_glass_${sIdx + 1}`, shadeGlassGeo, sMat, false);
    sg.position.set(sx + 0.003 * S, 0, 0.026 * S);
    shadeOffset.add(sg);
  }
  shadeFrameGeo.dispose();
  shadeGlassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.apexY, 0], {
    role: 'index_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_sweep_offset', { rot: [0, 0, L.sweepRad] });

  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [L.rHub * 0.88, -0.004 * S], [L.rHub * 0.88, 0.024 * S],
    [L.rHub * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 18));
  const hubCap = markNamedPart(makeMesh('sextant_index_hub', hubCapGeo, matBrass));
  hubCap.rotation.x = Math.PI / 2;
  hubCap.position.set(0, 0, L.frameDepth * 0.5);
  leverOffset.add(hubCap);
  hubCapGeo.dispose();

  const idxMirrorZ = L.frameDepth * 0.5 + 0.056 * S;
  const idxMirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const idxMirrorFrame = markNamedPart(makeMesh('sextant_index_mirror_frame', idxMirrorFrameGeo, matBrass));
  idxMirrorFrame.position.set(0, 0, idxMirrorZ);
  idxMirrorFrame.rotation.y = -0.35;
  leverOffset.add(idxMirrorFrame);
  idxMirrorFrameGeo.dispose();

  const idxMirrorGlassGeo = makeRoundedBox(0.050 * S, 0.058 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  const idxMirrorGlass = makeMesh('sextant_index_mirror_glass', idxMirrorGlassGeo, matGlass, false);
  idxMirrorGlass.position.set(-0.003 * S, 0, idxMirrorZ + 0.007 * S);
  idxMirrorGlass.rotation.y = -0.35;
  leverOffset.add(idxMirrorGlass);
  idxMirrorGlassGeo.dispose();

  const armZ = L.frameDepth * 0.5 + 0.018 * S;
  const armBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.012 * S],
    [0.028 * S, 0.012 * S],
    [0.020 * S, -(L.rArc - L.arcBandW * 0.7)],
    [-0.020 * S, -(L.rArc - L.arcBandW * 0.7)]
  ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S }));
  const armBar = markNamedPart(makeMesh('sextant_index_arm', armBarGeo, matBrass));
  armBar.position.set(0, 0, armZ);
  leverOffset.add(armBar);
  armBarGeo.dispose();

  const vernierY = -(L.rArc - L.arcBandW * 0.46);
  const vernierBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.096 * S, L.arcBandW * 1.15, 0.022 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const vernierBox = markNamedPart(makeMesh('sextant_vernier_carriage', vernierBoxGeo, matBrass));
  vernierBox.position.set(0, vernierY, armZ + 0.005 * S);
  leverOffset.add(vernierBox);
  vernierBoxGeo.dispose();

  const clampCheekGeo = makeRoundedBox(0.088 * S, 0.022 * S, L.frameDepth + 0.028 * S, 0.004 * S, 1, 2.4);
  const clampCheek = makeMesh('sextant_vernier_clamp', clampCheekGeo, matDarkMetal);
  clampCheek.position.set(0, -(L.rArc + 0.004 * S), 0.008 * S);
  leverOffset.add(clampCheek);
  clampCheekGeo.dispose();

  const matVernierDecal = makeCanvasDecal('mat_sextant_vernier_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 0; i <= 12; i++) {
      const x = 16 + ((w - 32) * i) / 12;
      const tickH = i % 3 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 6);
      ctx2d.lineTo(x, h - 6 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#B83232';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w * 0.5 - 7, 26);
    ctx2d.lineTo(w * 0.5 + 7, 26);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0°  30°  60°', w * 0.5, 48, w - 24);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.25, transparent: false });

  mountSurfaceDecal('sextant_vernier_scale_decal', vernierBox, matVernierDecal, [0.066 * S, L.arcBandW * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.002 * S,
    parent: leverOffset
  });

  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.018 * S, -0.022 * S],
    [0.018 * S, 0.022 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 16));
  const drumMesh = markNamedPart(makeMesh('sextant_micrometer_drum', drumGeo, matKnurled));
  drumMesh.rotation.z = Math.PI / 2;
  drumMesh.position.set(0.056 * S, -(L.rArc + 0.004 * S), armZ + 0.008 * S);
  leverOffset.add(drumMesh);
  drumGeo.dispose();

  const gooseneckPts = [
    [0, vernierY + 0.048 * S, armZ + 0.004 * S],
    [-0.028 * S, vernierY + 0.064 * S, armZ + 0.036 * S],
    [-0.016 * S, vernierY + 0.032 * S, armZ + 0.052 * S]
  ];
  const gooseneckGeo = makeTaperedTube(gooseneckPts, 0.0045 * S, 12, 8);
  const gooseneck = makeMesh('sextant_lamp_gooseneck', gooseneckGeo, matBrass);
  leverOffset.add(gooseneck);
  gooseneckGeo.dispose();

  const lampHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.014 * S, -0.010 * S], [0.011 * S, 0.012 * S], [0, 0.014 * S]
  ], 14));
  const lampHood = markNamedPart(makeMesh('sextant_vernier_lamp_hood', lampHoodGeo, matDarkMetal));
  lampHood.position.set(-0.016 * S, vernierY + 0.032 * S, armZ + 0.052 * S);
  lampHood.rotation.x = 0.55;
  leverOffset.add(lampHood);
  lampHoodGeo.dispose();

  const lampBulbGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  const lampBulb = markNamedPart(makeMesh('sextant_vernier_lamp_bulb', lampBulbGeo, matLampCore, false));
  lampBulb.position.set(-0.016 * S, vernierY + 0.024 * S, armZ + 0.048 * S);
  leverOffset.add(lampBulb);
  lampBulbGeo.dispose();

  const standGroup = new THREE.Group();
  standGroup.name = 'sextant_support_group';
  animGroup.add(standGroup);

  if (hasDisplayStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthD, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 0.94 }
    ));
    const plinthMesh = markNamedPart(makeMesh('sextant_display_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetGeo = makeRoundedBox(L.plinthW * 0.84, 0.008 * S, L.plinthD * 0.78, 0.004 * S, 1, 2.4);
    const velvetMesh = markNamedPart(makeMesh('sextant_velvet_inlay', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.plinthTopY + 0.004 * S, 0);
    standGroup.add(velvetMesh);
    velvetGeo.dispose();

    const bunFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.026 * S, L.footH * 0.45],
      [0.022 * S, L.footH], [0, L.footH]
    ], 14));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bf = makeMesh(`sextant_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bunFootGeo, matBrass);
        bf.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
        standGroup.add(bf);
      }
    }
    bunFootGeo.dispose();

    const cradleAng = 22 * Math.PI / 180;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, L.frameDepth + 0.022 * S, 0.005 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const cx = sx * Math.sin(cradleAng) * L.rArc;
      const cy = L.apexY - Math.cos(cradleAng) * L.rArc;
      makeStrutBetween(`sextant_cradle_post_${sx > 0 ? 'l' : 'r'}`, [cx, L.plinthTopY, 0], [cx, cy + 0.010 * S, 0], [0.012 * S, 0.010 * S], matBrass, { embed: 0.012 * S, radialSeg: 10, parent: standGroup });
      const yoke = makeMesh(`sextant_cradle_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matDarkMetal);
      yoke.position.set(cx, cy, 0);
      yoke.rotation.z = sx * cradleAng;
      standGroup.add(yoke);
    }
    yokeGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('sextant_plinth_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.002 * S);
    standGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_sextant_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#C9963E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2A14';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#24190A';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BRASS SEXTANT · 60°', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45, transparent: false });

    mountSurfaceDecal('sextant_plaque_text', plaqueMesh, matPlaqueDecal, [0.165 * S, 0.030 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: standGroup
    });

    const medallionGeo = new THREE.CylinderGeometry(0.042 * S, 0.044 * S, 0.008 * S, 20);
    const medallion = markNamedPart(makeMesh('sextant_compass_medallion', medallionGeo, matBrass));
    medallion.position.set(-L.plinthW * 0.28, L.plinthTopY + 0.009 * S, 0.055 * S);
    standGroup.add(medallion);
    medallionGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_sextant_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#222831',
        primaryColor: '#E6B84C',
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('sextant_compass_rose', medallion, matCompassDecal, [0.074 * S, 0.074 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: standGroup
    });
  } else {
    const tripodAng = 24 * Math.PI / 180;
    const tipFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.012 * S, 0.012 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      const fx = sx * Math.sin(tripodAng) * L.rArc;
      const fy = L.apexY - Math.cos(tripodAng) * L.rArc;
      makeStrutBetween(`sextant_tripod_leg_${sx > 0 ? 'l' : 'r'}`, [fx, fy + 0.012 * S, 0], [fx, 0.010 * S, 0.018 * S], [0.009 * S, 0.008 * S], matBrass, { embed: 0.010 * S, radialSeg: 8, parent: standGroup });
      const tf = makeMesh(`sextant_tripod_foot_${sx > 0 ? 'l' : 'r'}`, tipFootGeo, matDarkMetal);
      tf.position.set(fx, 0, 0.018 * S);
      standGroup.add(tf);
    }
    makeStrutBetween('sextant_tripod_leg_rear', [0, L.apexY - L.rArc * 0.72, L.handleBackZ * 0.75], [0, 0.010 * S, L.handleBackZ * 1.15], [0.010 * S, 0.008 * S], matBrass, { embed: 0.010 * S, radialSeg: 8, parent: standGroup });
    const rearFoot = makeMesh('sextant_tripod_foot_rear', tipFootGeo, matDarkMetal);
    rearFoot.position.set(0, 0, L.handleBackZ * 1.15);
    standGroup.add(rearFoot);
    tipFootGeo.dispose();
  }

  addSocket('slot_1', animGroup, [hasDisplayStand ? L.plinthW * 0.28 : 0.14 * S, hasDisplayStand ? L.plinthTopY + 0.008 * S : 0.0, 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.apexY + L.rHub + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_sextant_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameGroup, {
    name: 'col_sextant_frame',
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