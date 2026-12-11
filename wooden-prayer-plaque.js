// Asset: wooden_prayer_plaque | Pack: holiday | OpenPoly3D V1.0 Recipe
// Freestanding timber shrine stand with suspended pentagonal wooden prayer plaque, braided silk cord, painted decals, and optional eave lantern.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_prayer_plaque',
  name: 'Wooden Prayer Plaque',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'festive_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'shrine', 'plaque', 'wooden', 'ema', 'festival', 'prop', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center ridge of the timber eave roof for perched charms or small birds',
    slot_1: 'Lower timber stretcher shelf for small offerings, incense holders, or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_shrine',
      options: ['hinoki_shrine', 'vermilion_festival', 'aged_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasRoofLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCharms: {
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
      label: 'Hinoki Shrine Plaque',
      values: { colorway: 'hinoki_shrine', accentColor: '', plaqueWidth: 0.68, hasRoofLantern: true, hasSideCharms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Cedar Plaque',
      values: { colorway: 'aged_cedar', accentColor: '', plaqueWidth: 0.54, hasRoofLantern: false, hasSideCharms: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Festival Shrine Plaque',
      values: { colorway: 'vermilion_festival', accentColor: '', plaqueWidth: 0.86, hasRoofLantern: true, hasSideCharms: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Plaque',
      values: { colorway: 'vermilion_festival', accentColor: '#FF9E2C', plaqueWidth: 0.72, hasRoofLantern: true, hasSideCharms: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Timber Plaque',
      values: { colorway: 'hinoki_shrine', accentColor: '#00E5FF', plaqueWidth: 0.82, hasRoofLantern: false, hasSideCharms: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'paper_shrine_lantern',
    'festive_bamboo_gate',
    'wooden_offering_box',
    'red_silk_tassel_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_shrine', 'vermilion_festival', 'aged_cedar'], 'hinoki_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.54, 0.86, 0.68);
  const hasRoofLantern = options.hasRoofLantern !== undefined ? Boolean(options.hasRoofLantern) : true;
  const hasSideCharms = options.hasSideCharms !== undefined ? Boolean(options.hasSideCharms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasRoofLantern, hasSideCharms, nightMode, scale: scaleVal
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
    hinoki_shrine:      { plaque: '#E2BC84', frame: '#7A4B2A', roof: '#3D444E', brass: '#D4A24C', cord: '#C93B4B', glow: '#FF9E2C', ink: '#3B2516', stamp: '#C4342D' },
    vermilion_festival: { plaque: '#E6C792', frame: '#B53328', roof: '#2E343D', brass: '#E3B652', cord: '#E5A93C', glow: '#FFAD3B', ink: '#2F1D14', stamp: '#B82820' },
    aged_cedar:         { plaque: '#B6895B', frame: '#5B3F2B', roof: '#46423D', brass: '#B28F52', cord: '#3B5C8A', glow: '#FFB85C', ink: '#2B1E14', stamp: '#9E3229' }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_shrine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plaqueW = plaqueWidth * S;
  const plaqueRectH = 0.34 * S;
  const plaquePeakH = 0.14 * S;
  const plaqueH = plaqueRectH + plaquePeakH;
  const plaqueD = 0.048 * S;

  const footH = 0.072 * S;
  const footW = 0.112 * S;
  const footD = 0.34 * S;
  const postW = 0.068 * S;
  const postX = plaqueW * 0.5 + 0.145 * S;
  const stretcherY = footH + 0.064 * S;
  const cordDrop = 0.125 * S;
  const lintelH = 0.076 * S;
  const lintelD = postW + 0.024 * S;
  const lintelY = stretcherY + 0.18 * S + plaqueH + cordDrop + lintelH * 0.5;
  const lintelW = postX * 2 + 0.32 * S;
  const hookY = lintelY - lintelH * 0.5 - 0.012 * S;
  const postTopY = lintelY + lintelH * 0.5 + 0.055 * S;
  const postH = postTopY - footH + 0.016 * S;

  const roofW = lintelW + 0.18 * S;
  const roofD = 0.36 * S;
  const roofPitchH = 0.125 * S;
  const roofThick = 0.042 * S;
  const roofSag = 0.026 * S;
  const roofBaseY = postTopY - 0.008 * S;
  const roofTopY = roofBaseY + evalFlaredRoofY(0, 0, roofW, roofPitchH, roofD, roofSag, 'x') + 0.036 * S;

  const L = strictLayout({
    S, plaqueW, plaqueRectH, plaquePeakH, plaqueH, plaqueD,
    footH, footW, footD, postW, postX, postH, postTopY,
    stretcherY, cordDrop, lintelH, lintelD, lintelY, lintelW, hookY,
    roofW, roofD, roofPitchH, roofThick, roofSag, roofBaseY, roofTopY,
    hasRoofLantern, hasSideCharms
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matPlaque = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.plaque, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: weather
  });
  const matFrame = makeMat('mat_frame_timber', 'primary_surface', {
    color: pal.frame, roughness: 0.66, metalness: 0.03, microKind: 'wood', weathering: weather
  });
  const matRoof = makeMat('mat_roof_slate', 'stone_mineral', {
    color: pal.roof, roughness: 0.86, metalness: 0.02, microKind: 'roof_tiles', weathering: weather
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_cord_silk', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.34, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_shrine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.plaque);
    if (matByName.mat_frame_timber) matByName.mat_frame_timber.color.set(p.frame);
    if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.roof);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cord_silk) matByName.mat_cord_silk.color.set(p.cord);
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // ---- Primary Timber Stand: Base Feet, Stretcher, Posts & Collars ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, smooth));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.012 * S, L.footH * 0.68, 0.036 * S, 0.008 * S, 1, 2.8));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.012 * S, 2, smooth));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.044 * S, L.postW + 0.022 * S, 0.009 * S, 1, 2.8));
  const brassBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.034 * S, L.postW + 0.016 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.postX;

    const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matFrame));
    foot.position.set(fx, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`stand_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matBrass);
      cap.position.set(fx, L.footH * 0.44, sz * (L.footD * 0.5 - 0.012 * S));
      animGroup.add(cap);
    }

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matFrame));
    post.position.set(fx, L.footH + L.postH * 0.5 - 0.012 * S, 0);
    animGroup.add(post);

    const collarBot = makeMesh(`stand_collar_bot_${tag}`, postCollarGeo, matFrame);
    collarBot.position.set(fx, L.footH + 0.022 * S, 0);
    animGroup.add(collarBot);

    const brassBand = makeMesh(`stand_brass_band_${tag}`, brassBandGeo, matBrass);
    brassBand.position.set(fx, L.stretcherY, 0);
    animGroup.add(brassBand);

    const kneeBrace = makeStrutBetween(
      `stand_knee_brace_${tag}`,
      [fx - sx * (L.postW * 0.35), L.lintelY - 0.145 * S, 0],
      [fx - sx * 0.145 * S, L.lintelY - L.lintelH * 0.25, 0],
      0.018 * S,
      matFrame,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    kneeBrace.castShadow = true;
  }
  footGeo.dispose(); footCapGeo.dispose(); postGeo.dispose(); postCollarGeo.dispose(); brassBandGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2, 0.048 * S, L.postW * 0.72, 0.010 * S, 2, smooth));
  const stretcher = markNamedPart(makeMesh('stand_lower_stretcher', stretcherGeo, matFrame));
  stretcher.position.set(0, L.stretcherY, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // ---- Upper Lintel Beam & Flared Shrine Roof ----
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.014 * S, 2, smooth));
  const lintel = markNamedPart(makeMesh('stand_upper_lintel', lintelGeo, matFrame));
  lintel.position.set(0, L.lintelY, 0);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const lintelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lintelH + 0.012 * S, L.lintelD + 0.012 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lintel_cap_${sx > 0 ? 'l' : 'r'}`, lintelCapGeo, matBrass);
    cap.position.set(sx * (L.lintelW * 0.5 - 0.010 * S), L.lintelY, 0);
    animGroup.add(cap);
  }
  lintelCapGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('shrine_eave_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.016 * S;
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.035 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, smooth));
  const ridgeMesh = markNamedPart(makeMesh('shrine_roof_ridge', ridgeGeo, matBrass));
  ridgeMesh.position.set(0, ridgeY, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.018 * S, 0.038 * S],
    [0.026 * S, 0.054 * S],
    [0.012 * S, 0.076 * S],
    [0, 0.088 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`roof_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sx * (L.roofW * 0.48), ridgeY + 0.012 * S, 0);
    finial.rotation.z = -sx * 0.14;
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // ---- Center Suspension Bracket & Swinging Plaque Pivot ----
  const hookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  const hookBase = makeMesh('plaque_hook_base', hookBaseGeo, matBrass);
  hookBase.position.set(0, L.lintelY - L.lintelH * 0.5 - 0.004 * S, 0);
  animGroup.add(hookBase);
  hookBaseGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 16);
  const hookRing = makeMesh('plaque_hook_ring', hookRingGeo, matBrass);
  hookRing.position.set(0, L.hookY - 0.008 * S, 0);
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  const plaquePivot = markNamedPart(mountPivotAtLocal('plaque_pivot', animGroup, [0, L.hookY - 0.008 * S, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.55 }
  }));
  const plaqueOffset = makeOffsetGroup(plaquePivot, 'plaque_sway_offset', { rot: [0, 0, 0] });

  // Braided silk hanging cord loop from brass ring to plaque top eyelet
  const rCord = 0.0095 * S;
  const cordLGeo = makeTaperedTube([
    [-0.014 * S, 0.006 * S, 0],
    [-0.022 * S, -L.cordDrop * 0.48, 0.008 * S],
    [0, -L.cordDrop - 0.010 * S, 0.006 * S]
  ], rCord, 10, 8, { profile: 'round', capEnds: true });
  const cordRGeo = makeTaperedTube([
    [0.014 * S, 0.006 * S, 0],
    [0.022 * S, -L.cordDrop * 0.48, -0.008 * S],
    [0, -L.cordDrop - 0.010 * S, -0.006 * S]
  ], rCord, 10, 8, { profile: 'round', capEnds: true });
  plaqueOffset.add(markNamedPart(makeMesh('plaque_cord_l', cordLGeo, matCord)));
  plaqueOffset.add(makeMesh('plaque_cord_r', cordRGeo, matCord));
  cordLGeo.dispose(); cordRGeo.dispose();

  // Decorative silk bow knot at top of plaque
  const knotCenterGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.028 * S, 0.009 * S, 2, 2.2);
  const knotCenter = markNamedPart(makeMesh('plaque_cord_knot', knotCenterGeo, matCord));
  knotCenter.position.set(0, -L.cordDrop + 0.018 * S, L.plaqueD * 0.5 + 0.010 * S);
  plaqueOffset.add(knotCenter);
  knotCenterGeo.dispose();

  const bowLoopGeo = new THREE.TorusGeometry(0.024 * S, 0.0085 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const bow = makeMesh(`plaque_cord_bow_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matCord);
    bow.position.set(sx * 0.026 * S, -L.cordDrop + 0.022 * S, L.plaqueD * 0.5 + 0.008 * S);
    bow.rotation.set(0.18, sx * 0.25, -sx * 0.32);
    plaqueOffset.add(bow);
  }
  bowLoopGeo.dispose();

  // Hero Pentagonal Wooden Prayer Plaque Body (Ema silhouette)
  const halfWBot = L.plaqueW * 0.47;
  const halfWTop = L.plaqueW * 0.50;
  const yBot = -L.plaqueH * 0.5;
  const yShoulder = yBot + L.plaqueRectH;
  const yPeak = L.plaqueH * 0.5;
  const plaqueCenterY = -L.cordDrop - L.plaqueH * 0.43;

  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-halfWBot, yBot],
    [halfWBot, yBot],
    [halfWTop, yShoulder],
    [0, yPeak],
    [-halfWTop, yShoulder]
  ], L.plaqueD, 0.011 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('prayer_plaque_body', plaqueGeo, matPlaque));
  plaqueMesh.position.set(0, plaqueCenterY, 0);
  plaqueOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  // Front & back brass eyelet grommets around cord hole
  const grommetGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 14);
  for (const sz of [-1, 1]) {
    const grommet = makeMesh(`plaque_grommet_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
    grommet.position.set(0, -L.cordDrop - 0.006 * S, sz * (L.plaqueD * 0.5 + 0.002 * S));
    plaqueOffset.add(grommet);
  }
  grommetGeo.dispose();

  // Angled brass eave trim plates & rivets along top pitched shoulders of the plaque
  const slopeDx = halfWTop;
  const slopeDy = yPeak - yShoulder;
  const slopeLen = Math.hypot(slopeDx, slopeDy);
  const slopeAngle = Math.atan2(slopeDy, slopeDx);
  const eaveTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen + 0.022 * S, 0.024 * S, L.plaqueD + 0.014 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`plaque_eave_trim_${sx > 0 ? 'l' : 'r'}`, eaveTrimGeo, matBrass);
    trim.position.set(sx * slopeDx * 0.5, plaqueCenterY + (yShoulder + yPeak) * 0.5 + 0.006 * S, 0);
    trim.rotation.z = -sx * slopeAngle;
    plaqueOffset.add(trim);
  }
  eaveTrimGeo.dispose();

  // Bottom corner brass clasps + chunky rivets (both front & back)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, L.plaqueD + 0.012 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`plaque_corner_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * (halfWBot - 0.016 * S), plaqueCenterY + yBot + 0.018 * S, 0);
    plaqueOffset.add(clasp);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (halfWBot - 0.016 * S), plaqueCenterY + yBot + 0.018 * S, sz * (L.plaqueD * 0.5 + 0.008 * S));
      plaqueOffset.add(rv);
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  // Localized emissive blessing jewel mounted at upper center peak
  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('plaque_blessing_seal', sealGeo, matGlow, false));
  sealMesh.position.set(0, plaqueCenterY + yShoulder + 0.022 * S, L.plaqueD * 0.5 + 0.010 * S);
  sealMesh.scale.set(1.0, 1.0, 0.55);
  plaqueOffset.add(sealMesh);
  sealGeo.dispose();

  // ---- High-Res Painted Front & Back Canvas Decals ----
  const matFrontDecal = makeCanvasDecal('mat_plaque_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stamp;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C9963A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    // Rising sun emblem
    ctx2d.fillStyle = pal.stamp;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.46, 54, 0, Math.PI * 2);
    ctx2d.fill();

    // Stylized gold cloud bands
    ctx2d.fillStyle = '#D9A744';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.14, h * 0.62, w * 0.36, 18, 9);
    ctx2d.roundRect(w * 0.22, h * 0.72, w * 0.26, 14, 7);
    ctx2d.fill();

    // Stylized pine silhouette
    ctx2d.fillStyle = '#2E6642';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.54, 42, Math.PI, 0);
    ctx2d.arc(w * 0.77, h * 0.62, 32, Math.PI, 0);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.66, h * 0.66, w * 0.72, h * 0.54);
    ctx2d.stroke();

    // Clean blessing inscription with explicit maxWidth
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PEACE & FORTUNE', w * 0.50, h * 0.24, w - 96);

    // Traditional red square seal stamp
    ctx2d.fillStyle = pal.stamp;
    ctx2d.fillRect(w - 86, h - 86, 40, 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px serif';
    ctx2d.fillText('福', w - 66, h - 59, 32);
  }, { width: 512, height: 320, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('plaque_front_decal', plaqueMesh, matFrontDecal, [L.plaqueW * 0.78, L.plaqueRectH * 0.78], {
    face: '+z',
    offsetUV: [0, -L.plaquePeakH * 0.42],
    surfaceOffset: 0.0045 * S,
    parent: plaqueOffset
  });

  const matBackDecal = makeCanvasDecal('mat_plaque_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Handwritten wish column guidelines
    ctx2d.strokeStyle = 'rgba(59, 37, 22, 0.35)';
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 5; i++) {
      const lx = 64 + i * ((w - 128) / 6);
      ctx2d.beginPath();
      ctx2d.moveTo(lx, 56);
      ctx2d.lineTo(lx, h - 56);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAY ALL WISHES BLOOM', w * 0.50, h * 0.44, w - 108);
    ctx2d.font = '24px serif';
    ctx2d.fillText('YEAR OF HARMONY', w * 0.50, h * 0.64, w - 120);

    ctx2d.fillStyle = pal.stamp;
    ctx2d.fillRect(46, h - 84, 34, 34);
  }, { width: 512, height: 320, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('plaque_back_decal', plaqueMesh, matBackDecal, [L.plaqueW * 0.76, L.plaqueRectH * 0.76], {
    face: '-z',
    offsetUV: [0, -L.plaquePeakH * 0.42],
    surfaceOffset: 0.0045 * S,
    parent: plaqueOffset
  });

  // ---- Structure Knob 1: Asymmetric Eave Shrine Lantern (+X) ----
  if (L.hasRoofLantern) {
    const lanternX = L.postX + 0.165 * S;
    const lanternTopY = L.lintelY - 0.105 * S;

    makeStrutBetween(
      'lantern_chain_strut',
      [lanternX, L.lintelY - L.lintelH * 0.30, 0],
      [lanternX, lanternTopY + 0.025 * S, 0],
      0.0075 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternCoreGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.044 * S, -0.095 * S],
      [0.072 * S, -0.055 * S],
      [0.078 * S, 0],
      [0.072 * S, 0.055 * S],
      [0.044 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 16);
    const lanternCore = markNamedPart(makeMesh('eave_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternTopY - 0.095 * S, 0);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.054 * S, 0],
      [0.058 * S, 0.014 * S],
      [0.044 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    const capTop = makeMesh('eave_lantern_cap_top', lanternCapGeo, matRoof);
    capTop.position.set(lanternX, lanternTopY - 0.004 * S, 0);
    animGroup.add(capTop);

    const capBot = makeMesh('eave_lantern_cap_bot', lanternCapGeo, matRoof);
    capBot.position.set(lanternX, lanternTopY - 0.186 * S, 0);
    capBot.rotation.x = Math.PI;
    animGroup.add(capBot);
    lanternCapGeo.dispose();

    const lanternTasselGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, -0.012 * S],
      [0.018 * S, -0.068 * S],
      [0, -0.076 * S]
    ], 10);
    const lanternTassel = makeMesh('eave_lantern_tassel', lanternTasselGeo, matCord);
    lanternTassel.position.set(lanternX, lanternTopY - 0.205 * S, 0);
    animGroup.add(lanternTassel);
    lanternTasselGeo.dispose();
  }

  // ---- Structure Knob 2: Braided Side Silk Tassels & Mini Wish Tag (-X) ----
  if (L.hasSideCharms) {
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, -0.018 * S],
      [0.012 * S, -0.032 * S],
      [0.024 * S, -0.105 * S],
      [0, -0.114 * S]
    ], 12);
    const beadGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);

    for (const sx of [-1, 1]) {
      const tx = sx * (L.postX - 0.068 * S);
      makeStrutBetween(
        `side_tassel_cord_${sx > 0 ? 'l' : 'r'}`,
        [tx, L.lintelY - L.lintelH * 0.35, 0],
        [tx, L.lintelY - 0.115 * S, 0],
        0.0055 * S,
        matCord,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );

      const bead = makeMesh(`side_tassel_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matBrass);
      bead.position.set(tx, L.lintelY - 0.118 * S, 0);
      animGroup.add(bead);

      const tassel = markNamedPart(makeMesh(`side_silk_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matCord));
      tassel.position.set(tx, L.lintelY - 0.128 * S, 0);
      tassel.rotation.z = (rand() - 0.5) * 0.06;
      animGroup.add(tassel);
    }
    tasselGeo.dispose();
    beadGeo.dispose();

    // Miniature secondary wish-tag hanging from left outer lintel (-X)
    const miniX = -(L.postX + 0.135 * S);
    const miniY = L.lintelY - 0.195 * S;
    makeStrutBetween(
      'mini_tag_cord',
      [miniX, L.lintelY - L.lintelH * 0.30, 0],
      [miniX, miniY + 0.065 * S, 0],
      0.005 * S,
      matCord,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
    const miniTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, -0.062 * S],
      [0.048 * S, -0.062 * S],
      [0.052 * S, 0.036 * S],
      [0, 0.072 * S],
      [-0.052 * S, 0.036 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const miniTag = markNamedPart(makeMesh('side_mini_wish_tag', miniTagGeo, matPlaque));
    miniTag.position.set(miniX, miniY, 0);
    miniTag.rotation.set(0.04, 0.14, (rand() - 0.5) * 0.08);
    animGroup.add(miniTag);
    miniTagGeo.dispose();
  }

  // ---- Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stretcherY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_prayer_plaque',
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