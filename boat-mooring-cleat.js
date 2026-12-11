// Asset: boat_mooring_cleat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cast-metal marine mooring cleat with optional pier timber plinth,
// figure-8 cleat-hitched dock rope, foundry maker plaque, and solar dock beacon.

export const meta = {
  id: 'boat_mooring_cleat',
  name: 'Boat Mooring Cleat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['dock', 'pier', 'harbor', 'marine', 'boat', 'cleat', 'mooring', 'fishing', 'nautical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cleat horn crown for small dock props or status signifiers',
    slot_1: 'Front throat tie-off anchor for dynamic mooring lines or nautical VFX trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'marine_brass', 'stainless_yacht']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cleatLength: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.50,
      max: 0.95,
      step: 0.05
    },
    hasMooringRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockTimber: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Cast-Iron Cleat',
      values: { colorway: 'cast_iron', accentColor: '', cleatLength: 0.68, hasMooringRope: true, hasDockTimber: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Yacht Deck Cleat',
      values: { colorway: 'stainless_yacht', accentColor: '', cleatLength: 0.50, hasMooringRope: false, hasDockTimber: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Pier Cleat',
      values: { colorway: 'marine_brass', accentColor: '', cleatLength: 0.95, hasMooringRope: true, hasDockTimber: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon Cleat',
      values: { colorway: 'cast_iron', accentColor: '#00E5FF', cleatLength: 0.75, hasMooringRope: true, hasDockTimber: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unhitched Brass Dock Cleat',
      values: { colorway: 'marine_brass', accentColor: '#FF9E2C', cleatLength: 0.80, hasMooringRope: false, hasDockTimber: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_harbor_rope',
    'brass_ship_lantern',
    'weathered_fishing_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'marine_brass', 'stainless_yacht'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cleatLength = clamp(options.cleatLength, 0.50, 0.95, 0.68);
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const hasDockTimber = options.hasDockTimber !== undefined ? Boolean(options.hasDockTimber) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cleatLength, hasMooringRope, hasDockTimber, nightMode, scale: scaleVal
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
    cast_iron:       { metal: '#3E4652', hardware: '#6C7684', wood: '#8C623E', rope: '#D6BE96', whip: '#C93B4B', beacon: '#FF9E2C' },
    marine_brass:    { metal: '#D4A24C', hardware: '#6E532E', wood: '#744C2E', rope: '#DFC9A4', whip: '#2F6FD6', beacon: '#FF9E2C' },
    stainless_yacht: { metal: '#B8C4D0', hardware: '#4C5663', wood: '#9C6B3F', rope: '#E9EEF4', whip: '#C93B4B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const whipHex = resolveHex(accentColor, pal.whip);

  const S = scaleVal;
  const cleatL = cleatLength * S;
  const plinthW = cleatL * 1.44;
  const plinthH = 0.145 * S;
  const plinthD = 0.42 * S;
  const deckY = hasDockTimber ? plinthH : 0;
  const flangeW = cleatL * 0.56;
  const flangeD = 0.21 * S;
  const flangeH = 0.036 * S;
  const flangeEmbed = hasDockTimber ? 0.006 * S : 0;
  const flangeTopY = deckY + flangeH - flangeEmbed;
  const bossW = flangeW * 0.72;
  const bossD = flangeD * 0.66;
  const bossH = 0.018 * S;
  const legH = 0.115 * S;
  const legBotX = flangeW * 0.22;
  const legTopX = flangeW * 0.27;
  const hornCenterY = flangeTopY + legH;
  const rRope = 0.017 * S;
  const rBolt = 0.016 * S;
  const rWasher = 0.023 * S;
  const rBeacon = 0.022 * S;

  const L = strictLayout({
    S, cleatL, plinthW, plinthH, plinthD, deckY,
    flangeW, flangeD, flangeH, flangeEmbed, flangeTopY,
    bossW, bossD, bossH, legH, legBotX, legTopX, hornCenterY,
    rRope, rBolt, rWasher, rBeacon,
    hasMooringRope: hasMooringRope ? 1 : 0,
    hasDockTimber: hasDockTimber ? 1 : 0
  });

  const matCleat = makeMat('mat_cleat_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_cleat_hardware', 'secondary_trim', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_dock_timber', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWhip = makeMat('mat_rope_whipping', 'cloth_accent', {
    color: whipHex,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const bHex = rHex(applied.accentColor, p.beacon);
    const wHex = rHex(applied.accentColor, p.whip);
    if (matByName.mat_cleat_metal) matByName.mat_cleat_metal.color.set(p.metal);
    if (matByName.mat_cleat_hardware) matByName.mat_cleat_hardware.color.set(p.hardware);
    if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.wood);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(wHex);
    if (matByName.mat_dock_beacon) {
      matByName.mat_dock_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dock_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_dock_beacon, bHex, 1.35);
    }
  });

  // 1. Optional Pier Timber Plinth + End Straps + Builder Plaque
  let plinthMesh = null;
  if (hasDockTimber) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
      segments: 2, smoothness: 2.35, taper: 0.98
    });
    plinthMesh = markNamedPart(makeMesh('dock_timber_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const grooveGeo = makeRoundedBox(L.plinthW - 0.04 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    for (const [gi, gz] of [[1, -L.plinthD * 0.28], [2, L.plinthD * 0.28]]) {
      const groove = makeMesh(`dock_plank_seam_${gi}`, grooveGeo, matHardware);
      groove.position.set(0, L.plinthH + 0.001 * S, gz);
      animGroup.add(groove);
    }
    grooveGeo.dispose();

    const strapH = L.plinthH + 0.004 * S;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, strapH, L.plinthD + 0.016 * S, 0.009 * S, 1, 2.8));
    const strapBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [si, sx] of [['l', 1], ['r', -1]]) {
      const strap = makeMesh(`dock_end_strap_${si}`, strapGeo, matHardware);
      strap.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0.004 * S + strapH * 0.5, 0);
      animGroup.add(strap);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`dock_strap_rivet_${si}_${sz > 0 ? 'f' : 'b'}`, strapBoltGeo, matCleat);
        rivet.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH * 0.54, sz * (L.plinthD * 0.5 + 0.008 * S));
        animGroup.add(rivet);
      }
    }
    strapGeo.dispose();
    strapBoltGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_harbor_plaque_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
        bgColor: '#2B231A',
        primaryColor: '#D4A24C',
        accentColor: '#F3D27A'
      });
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F6E7C1';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARBOR 316', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

    mountSurfaceDecal('dock_maker_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.085 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Sculpted Base Flange + Stepped Boss Collar
  const makeStadiumPts = (hw, hd) => [
    [-hw * 0.76, -hd], [hw * 0.76, -hd],
    [hw, -hd * 0.48], [hw, hd * 0.48],
    [hw * 0.76, hd], [-hw * 0.76, hd],
    [-hw, hd * 0.48], [-hw, -hd * 0.48]
  ];

  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeStadiumPts(L.flangeW * 0.5, L.flangeD * 0.5),
    L.flangeH,
    0.007 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const flangeMesh = markNamedPart(makeMesh('cleat_base_flange', flangeGeo, matCleat));
  flangeMesh.position.set(0, L.deckY + L.flangeH * 0.5 - L.flangeEmbed, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeStadiumPts(L.bossW * 0.5, L.bossD * 0.5),
    L.bossH,
    0.005 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const bossMesh = markNamedPart(makeMesh('cleat_base_boss', bossGeo, matCleat));
  bossMesh.position.set(0, L.flangeTopY + L.bossH * 0.5 - 0.004 * S, 0);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  if (!hasDockTimber) {
    const matMedallion = makeCanvasDecal('mat_cleat_medallion', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#2E343E',
        primaryColor: '#D4A24C',
        accentColor: '#F3D27A'
      });
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('cleat_foundry_medallion', bossMesh, matMedallion, [0.072 * S, 0.072 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Twin Sculpted Cast-Metal Legs + Base/Crown Fillet Collars
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.040 * S, 0.012 * S],
    [0.032 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const legPath = [
      [sx * L.legBotX, L.flangeTopY - 0.008 * S, 0],
      [sx * (L.legBotX + (L.legTopX - L.legBotX) * 0.35), L.flangeTopY + L.legH * 0.36, 0],
      [sx * (L.legBotX + (L.legTopX - L.legBotX) * 0.78), L.flangeTopY + L.legH * 0.74, 0],
      [sx * L.legTopX, L.hornCenterY + 0.014 * S, 0]
    ];
    const legGeo = makeLoftSurface(legPath, [
      { t: 0.0, profile: 'circle', scaleX: 0.040 * S, scaleY: 0.034 * S },
      { t: 0.45, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.028 * S },
      { t: 0.85, profile: 'circle', scaleX: 0.035 * S, scaleY: 0.030 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.036 * S }
    ], {
      tubularSeg: 12,
      radialSeg: 12,
      normalHint: [0, 0, 1],
      binormalHint: [1, 0, 0],
      smoothCapNormals: true
    });
    const legMesh = markNamedPart(makeMesh(`cleat_leg_${sideTag}`, legGeo, matCleat));
    animGroup.add(legMesh);
    legGeo.dispose();

    const baseCollar = makeMesh(`cleat_leg_collar_${sideTag}`, collarGeo, matCleat);
    baseCollar.position.set(sx * L.legBotX, L.flangeTopY + L.bossH - 0.008 * S, 0);
    animGroup.add(baseCollar);
  }
  collarGeo.dispose();

  // 4. Swept Double-Horn Crown Beam + Center Spine Ridge
  const hornHalf = L.cleatL * 0.5;
  const hornPath = [
    [-hornHalf, L.hornCenterY + 0.036 * S, 0],
    [-hornHalf * 0.78, L.hornCenterY + 0.014 * S, 0],
    [-hornHalf * 0.52, L.hornCenterY + 0.002 * S, 0],
    [-hornHalf * 0.24, L.hornCenterY + 0.008 * S, 0],
    [0, L.hornCenterY + 0.014 * S, 0],
    [hornHalf * 0.24, L.hornCenterY + 0.008 * S, 0],
    [hornHalf * 0.52, L.hornCenterY + 0.002 * S, 0],
    [hornHalf * 0.78, L.hornCenterY + 0.014 * S, 0],
    [hornHalf, L.hornCenterY + 0.036 * S, 0]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLoftSurface(hornPath, [
    { t: 0.0, profile: 'd_trim', scaleX: 0.015 * S, scaleY: 0.020 * S },
    { t: 0.14, profile: 'd_trim', scaleX: 0.026 * S, scaleY: 0.036 * S },
    { t: 0.30, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.048 * S },
    { t: 0.50, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.056 * S },
    { t: 0.70, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.048 * S },
    { t: 0.86, profile: 'd_trim', scaleX: 0.026 * S, scaleY: 0.036 * S },
    { t: 1.0, profile: 'd_trim', scaleX: 0.015 * S, scaleY: 0.020 * S }
  ], {
    tubularSeg: 28,
    radialSeg: 14,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const hornMesh = markNamedPart(makeMesh('cleat_horn_crown', hornGeo, matCleat));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const spinePts = [
    [-hornHalf * 0.82, L.hornCenterY + 0.042 * S, 0],
    [-hornHalf * 0.42, L.hornCenterY + 0.042 * S, 0],
    [0, L.hornCenterY + 0.054 * S, 0],
    [hornHalf * 0.42, L.hornCenterY + 0.042 * S, 0],
    [hornHalf * 0.82, L.hornCenterY + 0.042 * S, 0]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.006 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.006 * S], 18, 8, {
    profile: 'd_trim', normalHint: [0, 1, 0]
  });
  const spineMesh = makeMesh('cleat_crown_spine', spineGeo, matHardware);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 5. Four Chunky Hex Lag Bolts + Flanged Washers
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.018 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const washerGeo = makeLatheProfile([
    [0, 0],
    [L.rWasher, 0],
    [L.rWasher * 0.94, 0.008 * S],
    [0, 0.008 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * L.flangeW * 0.37;
      const bz = sz * L.flangeD * 0.28;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const washer = makeMesh(`cleat_washer_${tag}`, washerGeo, matHardware);
      washer.position.set(bx, L.flangeTopY - 0.002 * S, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`cleat_hex_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(bx, L.flangeTopY + 0.012 * S, bz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 6. Optional Cleat-Hitched Mooring Rope + Deck Flemish Coil
  if (hasMooringRope) {
    const neckWrapX = L.legTopX + 0.046 * S;
    const neckWrapZ = 0.056 * S;
    const wrapY1 = L.flangeTopY + L.legH * 0.36;
    const baseLoopPts = [];
    const loopCount = 16;
    for (let i = 0; i < loopCount; i++) {
      const a = (i / loopCount) * Math.PI * 2;
      baseLoopPts.push([
        Math.cos(a) * neckWrapX,
        wrapY1 + Math.sin(a * 2) * 0.005 * S,
        Math.sin(a) * neckWrapZ
      ]);
    }
    const baseLoopGeo = makeTaperedTube(baseLoopPts, L.rRope, 26, 10, { closed: true });
    const baseLoop = markNamedPart(makeMesh('mooring_rope_base_turn', baseLoopGeo, matRope));
    animGroup.add(baseLoop);
    baseLoopGeo.dispose();

    const fig8A = [
      [-neckWrapX * 0.92, wrapY1 + L.rRope * 1.1, neckWrapZ * 0.85],
      [-hornHalf * 0.56, L.hornCenterY - 0.012 * S, 0.042 * S],
      [-hornHalf * 0.22, L.hornCenterY + 0.056 * S, 0.022 * S],
      [hornHalf * 0.22, L.hornCenterY + 0.056 * S, -0.022 * S],
      [hornHalf * 0.56, L.hornCenterY - 0.012 * S, -0.042 * S],
      [neckWrapX * 0.96, wrapY1 + L.rRope * 1.5, -neckWrapZ * 0.82]
    ];
    const fig8AGeo = makeTaperedTube(fig8A, L.rRope * 0.96, 22, 10);
    const fig8AMesh = markNamedPart(makeMesh('mooring_rope_hitch_a', fig8AGeo, matRope));
    animGroup.add(fig8AMesh);
    fig8AGeo.dispose();

    const fig8B = [
      [neckWrapX * 0.92, wrapY1 + L.rRope * 1.2, neckWrapZ * 0.82],
      [hornHalf * 0.56, L.hornCenterY - 0.014 * S, 0.045 * S],
      [hornHalf * 0.20, L.hornCenterY + 0.068 * S, 0.016 * S],
      [-hornHalf * 0.20, L.hornCenterY + 0.068 * S, -0.016 * S],
      [-hornHalf * 0.56, L.hornCenterY - 0.014 * S, -0.045 * S],
      [-neckWrapX * 0.94, wrapY1 + L.rRope * 1.2, -neckWrapZ * 0.85]
    ];
    const fig8BGeo = makeTaperedTube(fig8B, L.rRope * 0.96, 22, 10);
    const fig8BMesh = makeMesh('mooring_rope_hitch_b', fig8BGeo, matRope);
    animGroup.add(fig8BMesh);
    fig8BGeo.dispose();

    // Draped tail descending into a neat flat deck coil on +X side
    const coilCenterX = L.cleatL * 0.44;
    const coilCenterZ = 0.055 * S;
    const coilY = L.deckY + L.rRope * 0.90;
    const tailPts = [
      [neckWrapX * 0.88, wrapY1 + L.rRope * 0.6, neckWrapZ * 0.78],
      [L.flangeW * 0.48, L.flangeTopY + 0.025 * S, L.flangeD * 0.40],
      [coilCenterX - 0.075 * S, coilY + 0.008 * S, coilCenterZ + 0.068 * S]
    ];
    const coilSteps = 22;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = Math.PI * 0.72 + t * Math.PI * 3.6;
      const rad = (0.095 - t * 0.060) * S;
      tailPts.push([
        coilCenterX + Math.cos(ang) * rad,
        coilY + t * 0.003 * S,
        coilCenterZ + Math.sin(ang) * rad
      ]);
    }
    const coilGeo = makeTaperedTube(tailPts, L.rRope * 0.92, 34, 9);
    const coilMesh = markNamedPart(makeMesh('mooring_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const endPt = tailPts[tailPts.length - 1];
    const prevPt = tailPts[tailPts.length - 2];
    const whipGeo = makeTaperedTube([prevPt, endPt], L.rRope * 1.06, 6, 10);
    const whipMesh = makeMesh('mooring_rope_whipping', whipGeo, matWhip);
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 7. Integrated Solar Dock Beacon Stud (Day/Night Affordance)
  const beaconX = hasDockTimber ? -L.cleatL * 0.46 : 0;
  const beaconZ = hasDockTimber ? L.plinthD * 0.28 : -L.flangeD * 0.24;
  const beaconBaseY = hasDockTimber ? L.deckY - 0.004 * S : L.flangeTopY + L.bossH - 0.006 * S;

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.48, 0],
    [L.rBeacon * 1.38, 0.012 * S],
    [L.rBeacon * 1.05, 0.020 * S],
    [0, 0.020 * S]
  ], 14);
  const bezelMesh = markNamedPart(makeMesh('dock_beacon_bezel', bezelGeo, matHardware));
  bezelMesh.position.set(beaconX, beaconBaseY, beaconZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rBeacon * 0.92, 1)));
  const lensMesh = markNamedPart(makeMesh('dock_beacon_lens', lensGeo, matBeacon, false));
  lensMesh.scale.set(1.0, 0.58, 1.0);
  lensMesh.position.set(beaconX, beaconBaseY + 0.020 * S, beaconZ);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.hornCenterY + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.flangeTopY + L.legH * 0.45, L.flangeD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_mooring_cleat',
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