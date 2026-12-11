// Asset: canvas_sail_furled | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Furled nautical canvas sail lashed to a tapered wooden yardarm on twin deck chocks with harbor gear.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'canvas_sail_furled',
  name: 'Furled Canvas Sail',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_rigging', 'nautical_prop', 'customizable_colorway'],
  sceneTags: ['sail', 'canvas', 'furled', 'nautical', 'maritime', 'harbor', 'fishing', 'boat', 'rigging', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the furled sail roll for resting charts, ropes, or small deck props',
    slot_1: 'Port-side yardarm end ring for attaching halyard lines or hanging gear',
    slot_2: 'Starboard-side yardarm end ring for attaching sheet lines or rigging blocks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_cream',
      options: ['harbor_cream', 'weathered_tan', 'crimson_stripes']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sparLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.1
    },
    lashingCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasDeckGear: {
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
      label: 'Harbor Cream Sail',
      values: { colorway: 'harbor_cream', accentColor: '', sparLength: 1.65, lashingCount: 4, hasDeckGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skiff Sail',
      values: { colorway: 'weathered_tan', accentColor: '', sparLength: 1.25, lashingCount: 3, hasDeckGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brigantine Yard',
      values: { colorway: 'crimson_stripes', accentColor: '', sparLength: 2.15, lashingCount: 6, hasDeckGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Deck Rig',
      values: { colorway: 'harbor_cream', accentColor: '#FF9E2C', sparLength: 1.75, lashingCount: 5, hasDeckGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Crimson Cutter Sail',
      values: { colorway: 'crimson_stripes', accentColor: '#00E5FF', sparLength: 1.95, lashingCount: 5, hasDeckGear: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'coiled_harbor_rope',
    'wooden_dock_bollard',
    'brass_ship_lantern',
    'wooden_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_cream', 'weathered_tan', 'crimson_stripes'], 'harbor_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sparLength = clamp(options.sparLength, 1.25, 2.15, 1.65);
  const lashingCount = clampInt(options.lashingCount, 3, 6, 4);
  const hasDeckGear = options.hasDeckGear !== undefined ? Boolean(options.hasDeckGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sparLength, lashingCount, hasDeckGear, nightMode, scale: scaleVal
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
    harbor_cream:    { canvas: '#EFE5D1', trim: '#2F6FD6', rope: '#C4A476', wood: '#9C6B3F', woodDark: '#6A4426', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    weathered_tan:   { canvas: '#D9C39E', trim: '#3B8C5A', rope: '#A6885E', wood: '#8A5D36', woodDark: '#593A22', brass: '#C79642', iron: '#343B44', glow: '#FFAD42' },
    crimson_stripes: { canvas: '#F2E7D5', trim: '#C43B4B', rope: '#C9A878', wood: '#8F5B32', woodDark: '#5A361E', brass: '#DFAD52', iron: '#383E47', glow: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sparW = sparLength * S;
  const sparHalfW = sparW * 0.5;
  const sailW = sparW * 0.76;
  const sailHalfW = sailW * 0.5;
  const skidH = 0.064 * S;
  const skidW = 0.105 * S;
  const skidD = 0.54 * S;
  const cradleHalfSpan = sailHalfW * 0.62;
  const chockBaseY = skidH - 0.012 * S;
  const chockThick = 0.072 * S;
  const chockBotHalfZ = 0.22 * S;
  const chockTopHalfZ = 0.18 * S;
  const chockSideH = 0.23 * S;
  const saddleBottomY = chockBaseY + 0.105 * S;
  const rSailY = 0.155 * S;
  const rSailZ = 0.165 * S;
  const sailY = saddleBottomY + rSailY - 0.014 * S;
  const sailZ = 0.032 * S;
  const rSparMid = 0.048 * S;
  const rSparTip = 0.031 * S;
  const sparY = sailY - 0.028 * S;
  const sparZ = sailZ - rSailZ * 0.72;
  const rRope = 0.014 * S;
  const rCoil = 0.115 * S;
  const rLantern = 0.078 * S;
  const rPulley = 0.064 * S;

  const L = strictLayout({
    S, sparW, sparHalfW, sailW, sailHalfW,
    skidH, skidW, skidD, cradleHalfSpan,
    chockBaseY, chockThick, chockBotHalfZ, chockTopHalfZ, chockSideH, saddleBottomY,
    rSailY, rSailZ, sailY, sailZ,
    rSparMid, rSparTip, sparY, sparZ,
    rRope, rCoil, rLantern, rPulley,
    lashingCount, hasDeckGear
  });

  const matCanvas = makeMat('mat_sail_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_sail_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_sail_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_sail_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_sail_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_sail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sail_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_sail_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_sail_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSailDecal = makeCanvasDecal('mat_sail_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, h * 0.08, w, h * 0.14);
    ctx2d.fillRect(0, h * 0.78, w, h * 0.14);
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      primaryColor: pal.trim,
      accentColor: pal.brass,
      transparentBg: true
    });
  }, { width: 256, height: 192, roughness: 0.84, metalness: 0.02 });

  const matCompassDecal = makeCanvasDecal('mat_sail_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#22303D',
      primaryColor: '#F5E9D3',
      accentColor: glowHex,
      transparentBg: false
    });
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sail_canvas) matByName.mat_sail_canvas.color.set(p.canvas);
    if (matByName.mat_sail_trim) matByName.mat_sail_trim.color.set(p.trim);
    if (matByName.mat_sail_rope) matByName.mat_sail_rope.color.set(p.rope);
    if (matByName.mat_sail_wood) matByName.mat_sail_wood.color.set(p.wood);
    if (matByName.mat_sail_wood_dark) matByName.mat_sail_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sail_brass) matByName.mat_sail_brass.color.set(p.brass);
    if (matByName.mat_sail_iron) matByName.mat_sail_iron.color.set(p.iron);
    if (matByName.mat_sail_core) {
      matByName.mat_sail_core.color.set(gHex);
      setDayEmissive(matByName.mat_sail_core, gHex, 0.22);
      setNightEmissive(matByName.mat_sail_core, gHex, 1.55);
    }
    if (matByName.mat_sail_compass_decal) {
      setDayEmissive(matByName.mat_sail_compass_decal, gHex, 0.06);
      setNightEmissive(matByName.mat_sail_compass_decal, gHex, 0.65);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  // 1. Twin Deck Skids, Cross-Beams & U-Saddle Chocks
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smoothVal);
  const chockPts = [
    [-L.chockBotHalfZ, 0],
    [L.chockBotHalfZ, 0],
    [L.chockTopHalfZ, L.chockSideH],
    [L.chockTopHalfZ * 0.66, L.chockSideH],
    [L.chockTopHalfZ * 0.42, 0.115 * S],
    [0, 0.095 * S],
    [-L.chockTopHalfZ * 0.48, 0.115 * S],
    [-L.chockTopHalfZ * 0.72, L.chockSideH * 0.94],
    [-L.chockTopHalfZ, L.chockSideH * 0.94]
  ];
  const chockGeo = makeBeveledExtrude(chockPts, L.chockThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chockThick + 0.016 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.cradleHalfSpan;

    const skid = markNamedPart(makeMesh(`cradle_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(cx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const chock = markNamedPart(makeMesh(`cradle_chock_${tag}`, chockGeo, matWood));
    chock.position.set(cx, L.chockBaseY, 0);
    animGroup.add(chock);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const br = makeMesh(`cradle_bracket_${tag}_${zTag}`, bracketGeo, matIron);
      br.position.set(cx, L.skidH + 0.012 * S, sz * (L.chockBotHalfZ - 0.012 * S));
      animGroup.add(br);

      const rv = makeMesh(`cradle_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      rv.position.set(cx, L.skidH + 0.018 * S, sz * (L.chockBotHalfZ + 0.011 * S));
      animGroup.add(rv);
    }
  }
  skidGeo.dispose();
  chockGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const tieBeamGeo = makeRoundedBox(L.cradleHalfSpan * 2.0 + 0.02 * S, L.skidH * 0.72, 0.095 * S, 0.010 * S, 2, smoothVal);
  const tieBeamFront = markNamedPart(makeMesh('cradle_tie_front', tieBeamGeo, matWoodDark));
  tieBeamFront.position.set(0, L.skidH * 0.44, L.skidD * 0.30);
  animGroup.add(tieBeamFront);

  const tieBeamRear = makeMesh('cradle_tie_rear', tieBeamGeo, matWoodDark);
  tieBeamRear.position.set(0, L.skidH * 0.44, -L.skidD * 0.30);
  animGroup.add(tieBeamRear);
  tieBeamGeo.dispose();

  // Front Brass Maritime Compass Plaque (always present for nightMode & front_34 focal anchor)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('cradle_compass_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.skidH * 0.78, L.skidD * 0.36);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.041 * S, 0.008 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
  ], 18));
  const bezelMesh = markNamedPart(makeMesh('cradle_compass_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.skidH * 0.78, L.skidD * 0.36 + 0.016 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('cradle_compass_dial', bezelMesh, matCompassDecal, [0.062 * S, 0.062 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Tapered Wooden Yardarm / Boom Spar + End Ferrules & Center Parrel
  const sparPairs = [
    [0, -L.sparHalfW],
    [L.rSparTip * 0.86, -L.sparHalfW + 0.015 * S],
    [L.rSparTip, -L.sparHalfW + 0.06 * S],
    [L.rSparTip * 1.14, -L.sailHalfW - 0.02 * S],
    [L.rSparMid * 0.96, -L.sailHalfW * 0.55],
    [L.rSparMid, 0],
    [L.rSparMid * 0.96, L.sailHalfW * 0.55],
    [L.rSparTip * 1.14, L.sailHalfW + 0.02 * S],
    [L.rSparTip, L.sparHalfW - 0.06 * S],
    [L.rSparTip * 0.86, L.sparHalfW - 0.015 * S],
    [0, L.sparHalfW]
  ];
  const sparGeo = makeLatheProfile(sparPairs, 16);
  const sparMesh = markNamedPart(makeMesh('yardarm_spar', sparGeo, matWood));
  sparMesh.rotation.z = -Math.PI * 0.5;
  sparMesh.position.set(0, L.sparY, L.sparZ);
  animGroup.add(sparMesh);
  sparGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S], [L.rSparTip * 1.12, -0.036 * S], [L.rSparTip * 1.20, -0.028 * S],
    [L.rSparTip * 1.20, 0.028 * S], [L.rSparTip * 1.06, 0.036 * S], [0, 0.036 * S]
  ], 14));
  const endRingGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ferrule = markNamedPart(makeMesh(`spar_ferrule_${tag}`, ferruleGeo, matIron));
    ferrule.rotation.z = -Math.PI * 0.5;
    ferrule.position.set(sx * (L.sparHalfW - 0.05 * S), L.sparY, L.sparZ);
    animGroup.add(ferrule);

    const ring = markNamedPart(makeMesh(`spar_ring_${tag}`, endRingGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.sparHalfW + 0.012 * S), L.sparY, L.sparZ);
    animGroup.add(ring);
  }
  ferruleGeo.dispose();
  endRingGeo.dispose();

  // Center Mast-Parrel Collar & Rear Shackle (Back-3/4 focal detail)
  const centerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S], [L.rSparMid * 1.18, -0.045 * S], [L.rSparMid * 1.24, -0.032 * S],
    [L.rSparMid * 1.24, 0.032 * S], [L.rSparMid * 1.18, 0.045 * S], [0, 0.045 * S]
  ], 16));
  const centerBand = markNamedPart(makeMesh('spar_center_band', centerBandGeo, matIron));
  centerBand.rotation.z = -Math.PI * 0.5;
  centerBand.position.set(0, L.sparY, L.sparZ);
  animGroup.add(centerBand);
  centerBandGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
  const centerShackle = makeMesh('spar_center_shackle', shackleGeo, matBrass);
  centerShackle.position.set(0, L.sparY, L.sparZ - L.rSparMid * 1.22);
  animGroup.add(centerShackle);
  shackleGeo.dispose();

  // 3. Furled Canvas Sail Roll (Pinched-Bundle Loft + Spiral End Folds + Draped Flap)
  const lashingXs = [];
  for (let i = 0; i < L.lashingCount; i++) {
    const frac = L.lashingCount === 1 ? 0.5 : i / (L.lashingCount - 1);
    lashingXs.push((-0.78 + frac * 1.56) * L.sailHalfW);
  }

  const sailProfilePts = [];
  const profileSegs = 18;
  for (let i = 0; i < profileSegs; i++) {
    const a = (i / profileSegs) * Math.PI * 2;
    const pleat = 1.0 + 0.055 * Math.sin(a * 5.0 + 0.4) + 0.03 * Math.cos(a * 3.0);
    const uY = Math.sin(a) * L.rSailY * pleat;
    const vZ = Math.cos(a) * L.rSailZ * pleat;
    sailProfilePts.push([uY, vZ]);
  }

  const stationCount = Math.max(13, L.lashingCount * 4 + 1);
  const sailPath = [];
  const sailStations = [];
  for (let i = 0; i < stationCount; i++) {
    const t = i / (stationCount - 1);
    const xPos = -L.sailHalfW + t * L.sailW;
    let pinch = 1.0;
    for (const lx of lashingXs) {
      const dist = Math.abs(xPos - lx);
      const sigma = (L.sailW / L.lashingCount) * 0.24;
      pinch -= 0.16 * Math.exp(-(dist * dist) / (2 * sigma * sigma));
    }
    const endTaper = (t < 0.08 || t > 0.92) ? 0.88 : 1.0;
    const billow = 1.04 + 0.04 * Math.sin(t * Math.PI);
    const sVal = pinch * endTaper * billow;
    sailPath.push([xPos, L.sailY + 0.008 * S * Math.sin(t * Math.PI), L.sailZ]);
    sailStations.push({
      t,
      profile: sailProfilePts,
      scaleX: sVal,
      scaleY: sVal * 1.02,
      twistDeg: (t - 0.5) * 14
    });
  }

  const sailRollGeo = makeLoftSurface(sailPath, sailStations, {
    tubularSeg: 36,
    radialSeg: 18,
    closed: false,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const sailRollMesh = markNamedPart(makeMesh('sail_furled_roll', sailRollGeo, matCanvas));
  animGroup.add(sailRollMesh);
  sailRollGeo.dispose();

  // Spiral Layered Cloth End-Folds (both ends of furled roll)
  const endRingOuterGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rSailY * 0.72, -0.022 * S], [L.rSailY * 0.84, 0.004 * S],
    [L.rSailY * 0.62, 0.024 * S], [L.rSailY * 0.36, 0.012 * S], [0, 0.016 * S]
  ], 16);
  const endCoreGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rSailY * 0.34, -0.012 * S], [L.rSailY * 0.38, 0.014 * S],
    [L.rSailY * 0.16, 0.024 * S], [0, 0.024 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endFold = makeMesh(`sail_end_fold_${tag}`, endRingOuterGeo, matTrim);
    endFold.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endFold.position.set(sx * (L.sailHalfW - 0.008 * S), L.sailY, L.sailZ);
    animGroup.add(endFold);

    const endCore = makeMesh(`sail_end_core_${tag}`, endCoreGeo, matCanvas);
    endCore.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCore.position.set(sx * (L.sailHalfW + 0.008 * S), L.sailY, L.sailZ);
    animGroup.add(endCore);
  }
  endRingOuterGeo.dispose();
  endCoreGeo.dispose();

  // Asymmetric Draped Reefing Tail Flap over front-right of furled roll
  const flapGeo = makeSubdividedSheet(L.sailW * 0.24, L.rSailY * 1.12, 0.014 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
    curveZ: 0.048 * S, slopeZ: 0.026 * S, wrapCurvX: 1.35, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
  });
  const flapMesh = markNamedPart(makeMesh('sail_drape_flap', flapGeo, matTrim));
  flapMesh.position.set(L.sailHalfW * 0.36, L.sailY + L.rSailY * 0.42, L.sailZ + L.rSailZ * 0.86);
  flapMesh.rotation.set(0.18, 0.06, -0.05);
  animGroup.add(flapMesh);
  flapGeo.dispose();

  // Front Maritime Sailmaker Emblem Decal
  mountSurfaceDecal('sail_emblem_decal', sailRollMesh, matSailDecal, [0.34 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [-0.08 * S, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Rope Lashings, Knots, Hanging Tails & Rear Brass Grommets (lashingCount)
  const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.036 * S, 0.012 * S, 2, 2.2));
  const grommetGeo = new THREE.TorusGeometry(0.021 * S, 0.0065 * S, 8, 12);

  for (let i = 0; i < lashingXs.length; i++) {
    const lx = lashingXs[i];
    const loopPts = [];
    const segs = 16;
    const cy = (L.sailY + L.sparY) * 0.5 + 0.012 * S;
    const cz = (L.sailZ + L.sparZ) * 0.5 + 0.018 * S;
    const ry = L.rSailY * 0.94;
    const rz = L.rSailZ * 1.04;
    for (let j = 0; j < segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      loopPts.push([lx, cy + Math.sin(a) * ry, cz + Math.cos(a) * rz]);
    }
    const strapGeo = makeTaperedTube(loopPts, L.rRope, 22, 8, { closed: true, profile: 'round' });
    const strapMesh = markNamedPart(makeMesh(`sail_lashing_${i + 1}`, strapGeo, matRope));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const knot = makeMesh(`sail_lashing_knot_${i + 1}`, knotGeo, matRope);
    knot.position.set(lx, cy + ry * 0.58, cz + rz * 0.82);
    knot.rotation.set(0.35, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12);
    animGroup.add(knot);

    const sway = (rand() - 0.5) * 0.03 * S;
    const tailGeo = makeTaperedTube([
      [lx, cy + ry * 0.52, cz + rz * 0.84],
      [lx + sway, cy + ry * 0.15, cz + rz * 0.98],
      [lx + sway * 1.4, cy - ry * 0.28, cz + rz * 0.92]
    ], [L.rRope * 0.78, L.rRope * 0.65, L.rRope * 0.48], 10, 6, { profile: 'round' });
    const tailMesh = makeMesh(`sail_lashing_tail_${i + 1}`, tailGeo, matRope);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const grommet = makeMesh(`sail_rear_grommet_${i + 1}`, grommetGeo, matBrass);
    grommet.position.set(lx, cy + ry * 0.22, cz - rz * 0.96);
    animGroup.add(grommet);
  }
  knotGeo.dispose();
  grommetGeo.dispose();

  // 5. Optional Harbor Deck Gear Cluster (Coiled Rope, Wooden Pulley Block, Brass Storm Lantern)
  if (L.hasDeckGear) {
    // Port-Side Coiled Dock Rope
    const coilX = -(L.cradleHalfSpan + L.skidW * 0.5 + L.rCoil + 0.045 * S);
    const coilZ = 0.09 * S;
    const coilTurnR = 0.017 * S;
    for (let tIdx = 0; tIdx < 3; tIdx++) {
      const turnGeo = new THREE.TorusGeometry(L.rCoil - tIdx * 0.022 * S, coilTurnR, 8, 20);
      const turnMesh = makeMesh(`deck_rope_coil_${tIdx + 1}`, turnGeo, matRope);
      turnMesh.rotation.x = Math.PI * 0.5;
      turnMesh.position.set(coilX, coilTurnR + tIdx * coilTurnR * 1.55, coilZ);
      animGroup.add(turnMesh);
      turnGeo.dispose();
    }
    const leadGeo = makeTaperedTube([
      [coilX + L.rCoil * 0.75, coilTurnR * 2.2, coilZ - 0.02 * S],
      [coilX + L.rCoil * 1.25, coilTurnR * 1.1, coilZ - 0.06 * S],
      [-(L.cradleHalfSpan + L.skidW * 0.42), L.skidH * 0.85, 0.04 * S]
    ], [coilTurnR * 0.85, coilTurnR * 0.82, coilTurnR * 0.76], 10, 7, { profile: 'round' });
    const leadMesh = makeMesh('deck_rope_lead', leadGeo, matRope);
    animGroup.add(leadMesh);
    leadGeo.dispose();

    // Starboard-Rear Wooden Pulley Block (Deadeye)
    const pulleyX = L.cradleHalfSpan + L.skidW * 0.5 + L.rPulley + 0.065 * S;
    const pulleyZ = -0.14 * S;
    const pulleyH = 0.068 * S;
    const pulleyBodyGeo = makeRoundedBox(L.rPulley * 1.75, pulleyH, L.rPulley * 2.15, 0.018 * S, 2, 2.2);
    const pulleyBody = markNamedPart(makeMesh('deck_pulley_block', pulleyBodyGeo, matWood));
    pulleyBody.position.set(pulleyX, pulleyH * 0.5, pulleyZ);
    pulleyBody.rotation.y = 0.34;
    animGroup.add(pulleyBody);
    pulleyBodyGeo.dispose();

    const pulleyStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPulley * 1.88, pulleyH * 0.42, L.rPulley * 0.56, 0.008 * S, 1, 2.8));
    const pulleyStrap = makeMesh('deck_pulley_strap', pulleyStrapGeo, matIron);
    pulleyStrap.position.set(pulleyX, pulleyH * 0.52, pulleyZ);
    pulleyStrap.rotation.y = 0.34;
    animGroup.add(pulleyStrap);
    pulleyStrapGeo.dispose();

    const pulleyEyeGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
    const pulleyEye = makeMesh('deck_pulley_eye', pulleyEyeGeo, matBrass);
    pulleyEye.rotation.x = Math.PI * 0.5;
    pulleyEye.position.set(pulleyX - Math.sin(0.34) * L.rPulley * 1.15, pulleyH * 0.5, pulleyZ - Math.cos(0.34) * L.rPulley * 1.15);
    animGroup.add(pulleyEye);
    pulleyEyeGeo.dispose();

    // Starboard-Front Brass Harbor Storm Lantern (Night Focal Anchor)
    const lantX = L.cradleHalfSpan + L.skidW * 0.5 + L.rLantern + 0.055 * S;
    const lantZ = 0.15 * S;
    const lantBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 0.96, 0.026 * S],
      [L.rLantern * 0.78, 0.052 * S], [L.rLantern * 0.68, 0.068 * S], [0, 0.068 * S]
    ], 16));
    const lantBase = markNamedPart(makeMesh('deck_lantern_base', lantBaseGeo, matBrass));
    lantBase.position.set(lantX, 0, lantZ);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
      [0, 0.064 * S], [L.rLantern * 0.56, 0.064 * S], [L.rLantern * 0.64, 0.115 * S],
      [L.rLantern * 0.54, 0.172 * S], [0, 0.172 * S]
    ], 16);
    const lantGlass = makeMesh('deck_lantern_glass', lantGlassGeo, matGlass, false);
    lantGlass.position.set(lantX, 0, lantZ);
    animGroup.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
      [0, 0.078 * S], [0.018 * S, 0.088 * S], [0.024 * S, 0.116 * S],
      [0.012 * S, 0.148 * S], [0, 0.158 * S]
    ], 12);
    const lantCore = markNamedPart(makeMesh('deck_lantern_core', lantCoreGeo, matCore, false));
    lantCore.position.set(lantX, 0, lantZ);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    const lantCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.168 * S], [L.rLantern * 0.86, 0.168 * S], [L.rLantern * 0.78, 0.192 * S],
      [L.rLantern * 0.42, 0.222 * S], [L.rLantern * 0.34, 0.242 * S], [0, 0.248 * S]
    ], 16));
    const lantCap = makeMesh('deck_lantern_cap', lantCapGeo, matBrass);
    lantCap.position.set(lantX, 0, lantZ);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const ang = (sIdx / 3) * Math.PI * 2 + 0.5;
      const gx = lantX + Math.cos(ang) * L.rLantern * 0.70;
      const gz = lantZ + Math.sin(ang) * L.rLantern * 0.70;
      makeStrutBetween(
        `deck_lantern_guard_${sIdx + 1}`,
        [gx, 0.062 * S, gz],
        [gx, 0.174 * S, gz],
        0.0055 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(0.032 * S, 0.0055 * S, 6, 14);
    const lantBail = makeMesh('deck_lantern_bail', bailGeo, matIron);
    lantBail.position.set(lantX, 0.262 * S, lantZ);
    animGroup.add(lantBail);
    bailGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.sailY + L.rSailY * 1.02, L.sailZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.sparHalfW - 0.025 * S, L.sparY, L.sparZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.sparHalfW + 0.025 * S, L.sparY, L.sparZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_furled_sail_body',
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