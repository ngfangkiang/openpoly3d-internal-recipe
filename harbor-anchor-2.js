// Asset: harbor_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime diorama prop: forged Admiralty harbor anchor on timber-and-granite quay plinth with articulated shackle ring, optional mooring chain/rope, and brass dock lantern.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'harbor_anchor',
  name: 'Harbor Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_landmark', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['harbor', 'anchor', 'nautical', 'dock', 'maritime', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the timber mooring bollard or anchor stock crown for stacking small props or birds',
    slot_1: 'Front-left timber deck spot for dockside lanterns, bait buckets, or small pickups',
    shackle_mount: 'Upper forged anchor shackle eye for attaching heavy chains or mooring ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_iron',
      options: ['weathered_iron', 'patina_bronze', 'harbor_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    hasMooringChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockLantern: {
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
      label: 'Weathered Harbor Anchor',
      values: { colorway: 'weathered_iron', accentColor: '', anchorHeight: 1.65, hasMooringChain: true, hasDockLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Red Quay Anchor',
      values: { colorway: 'harbor_red', accentColor: '', anchorHeight: 1.25, hasMooringChain: false, hasDockLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patina Admiralty Anchor',
      values: { colorway: 'patina_bronze', accentColor: '', anchorHeight: 2.15, hasMooringChain: true, hasDockLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Beacon',
      values: { colorway: 'weathered_iron', accentColor: '#FF9E2C', anchorHeight: 1.75, hasMooringChain: true, hasDockLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chained Bronze Relic Anchor',
      values: { colorway: 'patina_bronze', accentColor: '#00E5FF', anchorHeight: 1.55, hasMooringChain: true, hasDockLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_mooring_rope',
    'harbor_storm_lantern',
    'weathered_fishing_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_iron', 'patina_bronze', 'harbor_red'], 'weathered_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.25, 2.15, 1.65);
  const hasMooringChain = options.hasMooringChain !== undefined ? Boolean(options.hasMooringChain) : true;
  const hasDockLantern = options.hasDockLantern !== undefined ? Boolean(options.hasDockLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, hasMooringChain, hasDockLantern, nightMode, scale: scaleVal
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
    weathered_iron: { iron: '#3A434E', ironDark: '#2A313A', brass: '#D4A24C', wood: '#8B5E38', woodDark: '#614025', stone: '#78808C', rope: '#C8A978', glow: '#FF9E2C' },
    patina_bronze:  { iron: '#4B6B64', ironDark: '#314A45', brass: '#DFB15B', wood: '#7D5434', woodDark: '#553720', stone: '#7F868F', rope: '#D1B688', glow: '#40E8D0' },
    harbor_red:     { iron: '#A8383B', ironDark: '#6B2428', brass: '#E2B456', wood: '#96663D', woodDark: '#694324', stone: '#767E8A', rope: '#CCA976', glow: '#FFB13D' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const anchorH = anchorHeight * S;
  const armHalfX = anchorH * 0.30;
  const plinthW = Math.max(1.22 * S, armHalfX * 2 + 0.46 * S);
  const plinthD = Math.max(0.96 * S, anchorH * 0.56);
  const stoneH = 0.16 * S;
  const plankH = 0.056 * S;
  const deckTopY = stoneH + plankH;
  const anchorX = hasDockLantern ? 0.09 * S : 0.0;
  const anchorZ = 0.02 * S;
  const crownY = deckTopY + 0.145 * S;
  const shankLen = anchorH * 0.72;
  const stockY = crownY + shankLen * 0.82;
  const stockLenZ = anchorH * 0.44;
  const rShackleEye = 0.088 * S;
  const bollardX = -plinthW * 0.36;
  const bollardZ = -plinthD * 0.28;
  const bollardH = anchorH * 0.56;
  const rBollard = 0.082 * S;
  const rRopeCoil = 0.155 * S;

  const L = strictLayout({
    S, anchorH, armHalfX, plinthW, plinthD, stoneH, plankH, deckTopY,
    anchorX, anchorZ, crownY, shankLen, stockY, stockLenZ, rShackleEye,
    bollardX, bollardZ, bollardH, rBollard, rRopeCoil,
    hasMooringChain, hasDockLantern
  });

  const matIron = makeMat('mat_anchor_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIronDark = makeMat('mat_anchor_iron_dark', 'secondary_trim', {
    color: pal.ironDark, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_anchor_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_anchor_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_anchor_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRope = makeMat('mat_anchor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_iron_dark) matByName.mat_anchor_iron_dark.color.set(p.ironDark);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_wood) matByName.mat_anchor_wood.color.set(p.wood);
    if (matByName.mat_anchor_wood_dark) matByName.mat_anchor_wood_dark.color.set(p.woodDark);
    if (matByName.mat_anchor_stone) matByName.mat_anchor_stone.color.set(p.stone);
    if (matByName.mat_anchor_rope) matByName.mat_anchor_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Stepped Granite & Oak Quay Plinth
  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.stoneH, L.plinthD, 0.022 * S, { segments: 2, smoothness: 2.4, taper: 0.96, taperAnchor: 'bottom' }));
  const stonePlinth = markNamedPart(makeMesh('quay_stone_plinth', stoneGeo, matStone));
  stonePlinth.position.set(0, L.stoneH * 0.5, 0);
  plinthGroup.add(stonePlinth);
  stoneGeo.dispose();

  const deckW = L.plinthW - 0.075 * S;
  const deckD = L.plinthD - 0.075 * S;
  const plankCount = 4;
  const plankGap = 0.012 * S;
  const plankD = (deckD - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(deckW, L.plankH, plankD, 0.011 * S, { segments: 2, smoothness: 2.3 });
  for (let i = 0; i < plankCount; i++) {
    const pz = -deckD * 0.5 + plankD * 0.5 + i * (plankD + plankGap);
    const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(0, L.stoneH + L.plankH * 0.5 - 0.004 * S + (rand() - 0.5) * 0.004 * S, pz);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    plinthGroup.add(plank);
  }
  plankGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plankH + 0.036 * S, 0.068 * S, 0.009 * S, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIronDark);
      brk.position.set(sx * (deckW * 0.5 - 0.012 * S), L.stoneH + L.plankH * 0.42, sz * (deckD * 0.5 - 0.012 * S));
      plinthGroup.add(brk);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (deckW * 0.5 - 0.010 * S), L.deckTopY + 0.014 * S, sz * (deckD * 0.5 - 0.010 * S));
      plinthGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Rear quay iron cleat (Back-3/4 visual detail)
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const rearCleat = makeMesh('quay_rear_cleat_base', cleatBaseGeo, matIronDark);
  rearCleat.position.set(0.18 * S, L.stoneH * 0.55, -L.plinthD * 0.5 - 0.012 * S);
  plinthGroup.add(rearCleat);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeTaperedTube(
    [[-0.14 * S, 0.012 * S, -0.025 * S], [-0.06 * S, 0, -0.018 * S], [0.06 * S, 0, -0.018 * S], [0.14 * S, 0.012 * S, -0.025 * S]],
    [0.011 * S, 0.019 * S, 0.019 * S, 0.011 * S], 12, 8
  );
  const rearCleatHorn = makeMesh('quay_rear_cleat_horn', cleatHornGeo, matIron);
  rearCleatHorn.position.set(0.18 * S, L.stoneH * 0.55, -L.plinthD * 0.5 - 0.024 * S);
  plinthGroup.add(rearCleatHorn);
  cleatHornGeo.dispose();

  // Front Brass Harbor Plaque + Night Marker Stud
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('harbor_plaque_frame', plaqueGeo, matBrass));
  plaqueMesh.position.set(L.anchorX, L.stoneH * 0.54, L.plinthD * 0.5 - 0.002 * S);
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_harbor_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    drawCivilizationMotif(ctx2d, 76, h, 'maritime_anchor', { bgColor: '#242B33', primaryColor: '#DFB15B', accentColor: '#FFF6E5', transparentBg: true });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR NO. 7', w * 0.62, h * 0.52, w * 0.64);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('harbor_plaque_decal', plaqueMesh, matPlaqueDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const beaconStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`plaque_beacon_stud_${sx > 0 ? 'l' : 'r'}`, beaconStudGeo, matGlow, false);
    stud.position.set(L.anchorX + sx * 0.145 * S, L.stoneH * 0.54, L.plinthD * 0.5 + 0.012 * S);
    plinthGroup.add(stud);
  }
  beaconStudGeo.dispose();

  // 2. Timber Cradle Chocks Supporting the Anchor
  const chockGeo = makeBeveledExtrude(
    [[-0.085 * S, 0], [0.085 * S, 0], [0.068 * S, 0.115 * S], [0.018 * S, 0.082 * S], [-0.018 * S, 0.082 * S], [-0.068 * S, 0.115 * S]],
    0.16 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const [ci, cx] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const chock = makeMesh(`anchor_cradle_chock_${ci}`, chockGeo, matWoodDark);
    chock.position.set(L.anchorX + cx, L.deckTopY - 0.012 * S, L.anchorZ);
    plinthGroup.add(chock);
  }
  chockGeo.dispose();

  // 3. Hero Forged Admiralty Anchor Assembly
  const anchorGroup = makeGroup('anchor_assembly');
  anchorGroup.position.set(L.anchorX, L.crownY, L.anchorZ);
  anchorGroup.rotation.x = -0.06;
  animGroup.add(anchorGroup);

  // Crown Boss
  const crownGeo = makeLatheProfile(
    [
      [0, -0.095 * S], [0.068 * S, -0.085 * S], [0.098 * S, -0.042 * S],
      [0.105 * S, 0.015 * S], [0.086 * S, 0.072 * S], [0.068 * S, 0.095 * S], [0, 0.095 * S]
    ], 16
  );
  const crownBoss = markNamedPart(makeMesh('anchor_crown_boss', crownGeo, matIronDark));
  anchorGroup.add(crownBoss);
  crownGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(0.082 * S, 0.016 * S, 8, 16);
  const crownRing = makeMesh('anchor_crown_ring', crownRingGeo, matBrass);
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, -0.032 * S, 0);
  anchorGroup.add(crownRing);
  crownRingGeo.dispose();

  // Sweeping Curved Fluke Arms (U-curve in XY plane)
  const armPts = [];
  const armRadii = [];
  const armSteps = 14;
  for (let i = 0; i <= armSteps; i++) {
    const u = (i / armSteps) * 2 - 1;
    const ax = u * L.armHalfX;
    const ay = u * u * (L.anchorH * 0.275) - 0.02 * S;
    armPts.push([ax, ay, 0]);
    const rArm = (0.062 - Math.abs(u) * 0.022) * S;
    armRadii.push(rArm);
  }
  const armsGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, 24, 10, { profile: 'rect', squareness: 0.72, aspect: 1.15 }));
  const armsMesh = markNamedPart(makeMesh('anchor_curved_arms', armsGeo, matIron));
  anchorGroup.add(armsMesh);
  armsGeo.dispose();

  // Twin Sculpted Spade Flukes (Palms) with Spine Ribs & Rivets
  const flukePts = [
    [0, -0.065 * S],
    [0.095 * S, -0.025 * S],
    [0.082 * S, 0.055 * S],
    [0, 0.165 * S],
    [-0.082 * S, 0.055 * S],
    [-0.095 * S, -0.025 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.052 * S, 0.006 * S, { segments: 1, taper: 0.55, taperAnchor: 'bottom' }));

  const armTipY = L.anchorH * 0.275 - 0.02 * S;
  const slopeDyDx = (2 * L.anchorH * 0.275) / L.armHalfX;
  const tipAngleFromUp = Math.atan2(1, slopeDyDx);

  for (const sx of [-1, 1]) {
    const flukeHost = makeGroup(`anchor_fluke_${sx > 0 ? 'l' : 'r'}_host`);
    flukeHost.position.set(sx * (L.armHalfX - 0.012 * S), armTipY - 0.018 * S, 0);
    flukeHost.rotation.z = -sx * (tipAngleFromUp * 0.85);
    anchorGroup.add(flukeHost);

    const fluke = markNamedPart(makeMesh(`anchor_fluke_${sx > 0 ? 'l' : 'r'}`, flukeGeo, matIron));
    flukeHost.add(fluke);

    const rib = makeMesh(`anchor_fluke_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIronDark);
    rib.position.set(0, 0.035 * S, 0);
    flukeHost.add(rib);

    for (const sz of [-1, 1]) {
      const fRiv = makeMesh(`fluke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      fRiv.position.set(0, -0.018 * S, sz * 0.028 * S);
      flukeHost.add(fRiv);
    }
  }
  flukeGeo.dispose();
  ribGeo.dispose();

  // Tapered Forged Shank & Collar Bands
  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.shankLen, 0.118 * S, 0.020 * S, { segments: 2, smoothness: 2.3, taper: 0.68, taperAnchor: 'bottom' }));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  shankMesh.position.set(0, L.shankLen * 0.5 + 0.02 * S, 0);
  anchorGroup.add(shankMesh);
  shankGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.052 * S, 0.128 * S, 0.014 * S, 2, 2.4));
  for (const [ci, cyFrac, cScale] of [[1, 0.24, 1.0], [2, 0.56, 0.86]]) {
    const collar = makeMesh(`anchor_shank_collar_${ci}`, collarGeo, matIronDark);
    collar.position.set(0, L.shankLen * cyFrac + 0.02 * S, 0);
    collar.scale.set(cScale, 1, cScale);
    anchorGroup.add(collar);
  }
  collarGeo.dispose();

  // Cast Brass Maritime Medallion on Shank Front (+Z)
  const medGeo = makeLatheProfile([[0, -0.012 * S], [0.056 * S, -0.012 * S], [0.058 * S, 0.008 * S], [0.048 * S, 0.014 * S], [0, 0.014 * S]], 16);
  const medallion = markNamedPart(makeMesh('anchor_shank_medallion', medGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.shankLen * 0.40 + 0.02 * S, 0.054 * S);
  anchorGroup.add(medallion);
  medGeo.dispose();

  // Oak Admiralty Cross-Stock (Perpendicular along Z for 3D depth)
  const stockLocalY = L.stockY - L.crownY;
  const stockGeo = makeRoundedBox(0.125 * S, 0.135 * S, L.stockLenZ, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
  const stockMesh = markNamedPart(makeMesh('anchor_wooden_stock', stockGeo, matWood));
  stockMesh.position.set(0, stockLocalY, 0);
  anchorGroup.add(stockMesh);
  stockGeo.dispose();

  const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.162 * S, 0.155 * S, 0.016 * S, 2, 2.5));
  const stockCollar = makeMesh('anchor_stock_center_collar', stockCollarGeo, matIronDark);
  stockCollar.position.set(0, stockLocalY, 0);
  anchorGroup.add(stockCollar);
  stockCollarGeo.dispose();

  const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.144 * S, 0.152 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.144 * S, 0.044 * S, 0.012 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    for (const [hi, hzFrac] of [[1, 0.24], [2, 0.39]]) {
      const hoop = makeMesh(`stock_iron_hoop_${sz > 0 ? 'f' : 'b'}_${hi}`, hoopGeo, matIronDark);
      hoop.position.set(0, stockLocalY, sz * L.stockLenZ * hzFrac);
      anchorGroup.add(hoop);
    }
    const ferrule = makeMesh(`stock_brass_ferrule_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
    ferrule.position.set(0, stockLocalY, sz * (L.stockLenZ * 0.5 - 0.014 * S));
    anchorGroup.add(ferrule);

    for (const sx of [-1, 1]) {
      const sRiv = makeMesh(`stock_rivet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      sRiv.position.set(sx * 0.072 * S, stockLocalY, sz * L.stockLenZ * 0.39);
      anchorGroup.add(sRiv);
    }
  }
  hoopGeo.dispose();
  ferruleGeo.dispose();

  // Top Shackle Eye Boss & Articulated Swinging Mooring Ring
  const eyeTopY = L.shankLen + 0.045 * S;
  const eyeBossGeo = makeLatheProfile(
    [[0, -0.045 * S], [0.056 * S, -0.042 * S], [0.064 * S, 0], [0.052 * S, 0.048 * S], [0.034 * S, 0.068 * S], [0, 0.068 * S]],
    14
  );
  const eyeBoss = makeMesh('anchor_shackle_boss', eyeBossGeo, matIronDark);
  eyeBoss.position.set(0, eyeTopY, 0);
  anchorGroup.add(eyeBoss);
  eyeBossGeo.dispose();

  const clevisPinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.115 * S, 10);
  const clevisPin = makeMesh('anchor_clevis_pin', clevisPinGeo, matBrass);
  clevisPin.rotation.z = Math.PI * 0.5;
  clevisPin.position.set(0, eyeTopY + 0.035 * S, 0);
  anchorGroup.add(clevisPin);
  clevisPinGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', anchorGroup, [0, eyeTopY + 0.035 * S, 0], {
    role: 'ring_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-25, 25] }
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_rest_offset', { rot: [0.16, 0, -0.08] });

  const ringGeo = new THREE.TorusGeometry(L.rShackleEye, 0.022 * S, 10, 20);
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  ringMesh.position.set(0, L.rShackleEye * 0.88, 0);
  shackleOffset.add(ringMesh);
  ringGeo.dispose();

  // 4. Optional Mooring Chain & Coiled Hemp Rope
  if (L.hasMooringChain) {
    const chainGroup = makeGroup('mooring_chain_group');
    animGroup.add(chainGroup);

    const linkGeo = new THREE.TorusGeometry(0.046 * S, 0.015 * S, 8, 14);
    const chainCount = 8;
    const chainStartX = L.anchorX - 0.08 * S;
    const chainStartY = L.crownY + eyeTopY + 0.02 * S;
    const chainEndX = L.anchorX - L.armHalfX * 0.72;
    const chainEndY = L.deckTopY + 0.032 * S;

    for (let i = 0; i < chainCount; i++) {
      const t = i / (chainCount - 1);
      const lx = chainStartX + (chainEndX - chainStartX) * Math.pow(t, 0.85) - Math.sin(t * Math.PI) * 0.06 * S;
      const ly = chainStartY + (chainEndY - chainStartY) * t - Math.sin(t * Math.PI) * 0.04 * S;
      const lz = L.anchorZ + 0.055 * S + Math.sin(t * Math.PI) * 0.085 * S;
      const link = makeMesh(`mooring_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matIronDark);
      link.position.set(lx, ly, lz);
      link.scale.set(0.76, 1.18, 0.76);
      link.rotation.set(0.18 + t * 0.35, (i % 2) * (Math.PI * 0.5), 0.22);
      chainGroup.add(link);
    }
    linkGeo.dispose();

    // Coiled Hemp Mooring Rope on Front-Right Deck
    const ropeX = L.plinthW * 0.31;
    const ropeZ = L.plinthD * 0.25;
    for (let tier = 0; tier < 3; tier++) {
      const rTier = L.rRopeCoil * (1.0 - tier * 0.16);
      const rTube = 0.024 * S;
      const coilGeo = new THREE.TorusGeometry(rTier, rTube, 10, 22);
      const coil = makeMesh(`mooring_rope_coil_${tier + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.05;
      coil.position.set(ropeX + (rand() - 0.5) * 0.01 * S, L.deckTopY + rTube * (0.85 + tier * 1.65), ropeZ + (rand() - 0.5) * 0.01 * S);
      chainGroup.add(coil);
      coilGeo.dispose();
    }

    const ropeTailGeo = makeTaperedTube(
      [
        [ropeX - L.rRopeCoil * 0.85, L.deckTopY + 0.022 * S, ropeZ + 0.04 * S],
        [ropeX - L.rRopeCoil * 1.45, L.deckTopY + 0.020 * S, ropeZ + 0.09 * S],
        [ropeX - L.rRopeCoil * 1.85, L.deckTopY + 0.018 * S, ropeZ + 0.02 * S]
      ],
      [0.023 * S, 0.021 * S, 0.016 * S], 12, 8
    );
    const ropeTail = makeMesh('mooring_rope_tail', ropeTailGeo, matRope);
    chainGroup.add(ropeTail);
    ropeTailGeo.dispose();

    // Coastal Barnacle / Quay Stone Clusters
    const barnacleGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1, seed: 19 });
    for (const [bi, bx, by, bz, bSc] of [
      [1, L.anchorX + 0.21 * S, L.deckTopY + 0.012 * S, L.anchorZ - 0.14 * S, 1.0],
      [2, L.anchorX - 0.23 * S, L.deckTopY + 0.010 * S, L.anchorZ + 0.16 * S, 0.85],
      [3, L.anchorX + 0.04 * S, L.deckTopY + 0.014 * S, L.anchorZ + 0.19 * S, 0.72]
    ]) {
      const bMesh = makeMesh(`harbor_barnacle_cluster_${bi}`, barnacleGeo, matStone);
      bMesh.position.set(bx, by, bz);
      bMesh.scale.setScalar(bSc);
      bMesh.rotation.y = bi * 1.3;
      chainGroup.add(bMesh);
    }
    barnacleGeo.dispose();
  }

  // 5. Optional Timber Mooring Bollard & Brass Harbor Storm Lantern
  let bollardGroup = null;
  if (L.hasDockLantern) {
    bollardGroup = makeGroup('dock_bollard_lantern_group');
    bollardGroup.position.set(L.bollardX, L.deckTopY - 0.015 * S, L.bollardZ);
    animGroup.add(bollardGroup);

    const postGeo = makeLatheProfile(
      [
        [0, 0], [L.rBollard * 1.18, 0], [L.rBollard * 1.12, 0.08 * S],
        [L.rBollard, L.bollardH * 0.5], [L.rBollard * 0.94, L.bollardH * 0.88],
        [L.rBollard * 1.14, L.bollardH * 0.94], [L.rBollard * 1.08, L.bollardH],
        [0, L.bollardH]
      ], 14
    );
    const bollardPost = markNamedPart(makeMesh('dock_bollard_post', postGeo, matWoodDark));
    bollardGroup.add(bollardPost);
    postGeo.dispose();

    const postHoopGeo = new THREE.TorusGeometry(L.rBollard * 1.04, 0.012 * S, 8, 16);
    const postHoop = makeMesh('bollard_iron_band', postHoopGeo, matIronDark);
    postHoop.rotation.x = Math.PI * 0.5;
    postHoop.position.set(0, L.bollardH * 0.80, 0);
    bollardGroup.add(postHoop);
    postHoopGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rBollard * 1.03, L.bollardH * 0.24, L.bollardH * 0.48, {
      turns: 3.2, samples: 36, thickness: 0.016 * S, width: 0.022 * S, profile: 'round'
    });
    const bollardRope = makeMesh('bollard_rope_wrap', wrapGeo, matRope);
    bollardGroup.add(bollardRope);
    wrapGeo.dispose();

    // Forged Swan-Neck Lantern Bracket
    const lanternOffX = 0.095 * S;
    const lanternOffZ = 0.175 * S;
    const bracketTopY = L.bollardH + 0.16 * S;
    const swanGeo = makeTaperedTube(
      [
        [0, L.bollardH * 0.86, 0],
        [lanternOffX * 0.35, bracketTopY + 0.03 * S, lanternOffZ * 0.35],
        [lanternOffX * 0.85, bracketTopY + 0.02 * S, lanternOffZ * 0.88],
        [lanternOffX, bracketTopY - 0.045 * S, lanternOffZ]
      ],
      [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 18, 8
    );
    const swanBracket = makeMesh('lantern_swan_bracket', swanGeo, matIronDark);
    bollardGroup.add(swanBracket);
    swanGeo.dispose();

    // Hanging Brass Harbor Storm Lantern
    const lanternY = bracketTopY - 0.165 * S;
    const lanternHost = makeGroup('harbor_storm_lantern');
    lanternHost.position.set(lanternOffX, lanternY, lanternOffZ);
    bollardGroup.add(lanternHost);

    const lanternRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
    const lanternRing = makeMesh('lantern_bail_ring', lanternRingGeo, matBrass);
    lanternRing.position.set(0, 0.112 * S, 0);
    lanternHost.add(lanternRing);
    lanternRingGeo.dispose();

    const capGeo = makeLatheProfile(
      [
        [0, 0.036 * S], [0.088 * S, 0.036 * S], [0.072 * S, 0.062 * S],
        [0.044 * S, 0.076 * S], [0.038 * S, 0.098 * S], [0.022 * S, 0.106 * S], [0, 0.106 * S]
      ], 14
    );
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternHost.add(lanternCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile(
      [
        [0, -0.105 * S], [0.056 * S, -0.102 * S], [0.078 * S, -0.078 * S],
        [0.072 * S, -0.055 * S], [0.060 * S, -0.048 * S], [0, -0.048 * S]
      ], 14
    );
    const lanternBase = makeMesh('lantern_brass_base', baseGeo, matBrass);
    lanternHost.add(lanternBase);
    baseGeo.dispose();

    const globeGeo = makeLatheProfile(
      [
        [0, -0.052 * S], [0.054 * S, -0.048 * S], [0.066 * S, -0.008 * S],
        [0.058 * S, 0.034 * S], [0, 0.038 * S]
      ], 14
    );
    const lanternGlass = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
    lanternHost.add(lanternGlass);
    globeGeo.dispose();

    const coreGeo = makeLatheProfile(
      [[0, -0.036 * S], [0.026 * S, -0.024 * S], [0.022 * S, 0.012 * S], [0.006 * S, 0.032 * S], [0, 0.034 * S]],
      12
    );
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    lanternHost.add(lanternCore);
    coreGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = Math.cos(ang) * 0.068 * S;
      const gz = Math.sin(ang) * 0.068 * S;
      makeStrutBetween(`lantern_guard_bar_${gi + 1}`, [gx, -0.062 * S, gz], [gx, 0.042 * S, gz], 0.0055 * S, matBrass, {
        radialSeg: 6, parent: lanternHost
      });
    }
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  if (L.hasDockLantern) {
    addSocket('top_stack', animGroup, [L.bollardX, L.deckTopY + L.bollardH - 0.015 * S, L.bollardZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  } else {
    addSocket('top_stack', anchorGroup, [0, stockLocalY + 0.072 * S, L.stockLenZ * 0.30], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }

  addSocket('slot_1', animGroup, [-L.plinthW * 0.24, L.deckTopY, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addSocket('shackle_mount', shackleOffset, [0, L.rShackleEye * 1.78, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_anchor_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  addAutoCollider(anchorGroup, {
    name: 'col_anchor_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (bollardGroup) {
    addAutoCollider(bollardGroup, {
      name: 'col_dock_bollard',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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