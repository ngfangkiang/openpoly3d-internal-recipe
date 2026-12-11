// Asset: ice_fish_market_stall | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy harbor fish market stall with sloped crushed-ice display trough, sculpted catch, striped awning, hanging lantern, and side ice barrel.

export const meta = {
  id: 'ice_fish_market_stall',
  name: 'Ice Fish Market Stall',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'market_stall', 'vendor_counter', 'customizable_colorway', 'night_lighting'],
  sceneTags: ['fishing', 'market', 'stall', 'ice', 'fish', 'seafood', 'harbor', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the crushed-ice fish display trough for extra seafood or price props',
    slot_1: 'Left counter deck surface for a cutting board, knife, or weighing scale',
    slot_2: 'Right counter deck surface for wrapped fish parcels or a coin jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_blue',
      options: ['harbor_blue', 'nordic_pine', 'coral_pier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.90,
      max: 3.00,
      step: 0.10
    },
    hasAwningAndSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideIceBarrel: {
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
      label: 'Harbor Blue Fish Stall',
      values: { colorway: 'harbor_blue', accentColor: '', stallWidth: 2.40, hasAwningAndSign: true, hasSideIceBarrel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Ice Table',
      values: { colorway: 'nordic_pine', accentColor: '', stallWidth: 1.90, hasAwningAndSign: false, hasSideIceBarrel: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pier Seafood Stall',
      values: { colorway: 'coral_pier', accentColor: '', stallWidth: 3.00, hasAwningAndSign: true, hasSideIceBarrel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Market',
      values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', stallWidth: 2.50, hasAwningAndSign: true, hasSideIceBarrel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Barrel Counter',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', stallWidth: 2.20, hasAwningAndSign: false, hasSideIceBarrel: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_fish_crate',
    'brass_harbor_lantern',
    'cozy_fishing_pier_post',
    'market_weighing_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_blue', 'nordic_pine', 'coral_pier'], 'harbor_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 1.90, 3.00, 2.40);
  const hasAwningAndSign = options.hasAwningAndSign !== undefined ? Boolean(options.hasAwningAndSign) : true;
  const hasSideIceBarrel = options.hasSideIceBarrel !== undefined ? Boolean(options.hasSideIceBarrel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stallWidth, hasAwningAndSign, hasSideIceBarrel, nightMode, scale: scaleVal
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
    harbor_blue: {
      wood: '#9C6B3F',
      darkWood: '#634124',
      awning: '#2F6FD6',
      cream: '#FFF4E0',
      brass: '#D4A24C',
      iron: '#3A414A',
      ice: '#CFEFFF',
      fishSilver: '#9CB8CC',
      fishSalmon: '#E87352',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      wood: '#A67B52',
      darkWood: '#593D26',
      awning: '#2F7A57',
      cream: '#F8F1E1',
      brass: '#CFA04B',
      iron: '#343B44',
      ice: '#D6F4FF',
      fishSilver: '#A4C0D2',
      fishSalmon: '#E06B4F',
      glow: '#FFB142'
    },
    coral_pier: {
      wood: '#99643C',
      darkWood: '#5E3822',
      awning: '#C9424B',
      cream: '#FFF5E4',
      brass: '#DEA94C',
      iron: '#3E444E',
      ice: '#D2F2FF',
      fishSilver: '#9AB6CB',
      fishSalmon: '#EE7B56',
      glow: '#FFA233'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const counterW = stallWidth * S;
  const counterD = 0.96 * S;
  const footH = 0.055 * S;
  const counterH = 0.78 * S;
  const deckThick = 0.055 * S;
  const deckY = footH + counterH + deckThick;
  const troughW = counterW * 0.72;
  const troughD = counterD * 0.78;
  const troughH = 0.21 * S;
  const postW = 0.088 * S;
  const frontPostH = 2.26 * S;
  const rearPostH = 1.98 * S;
  const roofOverhangX = 0.18 * S;
  const roofOverhangZ = 0.28 * S;
  const rBarrel = 0.24 * S;
  const barrelH = 0.66 * S;
  const barrelX = -(counterW * 0.5 + rBarrel + 0.14 * S);
  const barrelZ = 0.04 * S;

  const L = strictLayout({
    S, counterW, counterD, footH, counterH, deckThick, deckY,
    troughW, troughD, troughH, postW, frontPostH, rearPostH,
    roofOverhangX, roofOverhangZ, rBarrel, barrelH, barrelX, barrelZ,
    hasAwningAndSign, hasSideIceBarrel
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_stall_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_stall_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matAwning = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.awning, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_awning_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.87, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hoop', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matIce = makeMat('mat_ice_crystal', 'stone_mineral', {
    color: pal.ice, roughness: 0.14, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFishSilver = makeMat('mat_fish_silver', 'organic_skin', {
    color: pal.fishSilver, roughness: 0.26, metalness: 0.30, microKind: 'scales'
  });
  const matFishSalmon = makeMat('mat_fish_salmon', 'organic_skin', {
    color: pal.fishSalmon, roughness: 0.30, metalness: 0.20, microKind: 'scales'
  });
  const matChalk = makeMat('mat_chalk_slate', 'stone_mineral', {
    color: '#2B323A', roughness: 0.88, metalness: 0.02
  });
  const matEye = makeMat('mat_fish_eye', 'secondary_trim', {
    color: '#181E24', roughness: 0.12, metalness: 0.15
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
    if (matByName.mat_stall_dark_wood) matByName.mat_stall_dark_wood.color.set(p.darkWood);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.awning);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.cream);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_hoop) matByName.mat_iron_hoop.color.set(p.iron);
    if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.ice);
    if (matByName.mat_fish_silver) matByName.mat_fish_silver.color.set(p.fishSilver);
    if (matByName.mat_fish_salmon) matByName.mat_fish_salmon.color.set(p.fishSalmon);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.85);
    }
  });

  const counterGroup = makeGroup('stall_counter_group');
  animGroup.add(counterGroup);

  // --- 1. Counter Base, Feet, Slats & Rear Vendor Cubby ---
  const baseBodyGeo = makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.024 * S, 2, smooth, 0.96);
  const baseBody = markNamedPart(makeMesh('counter_base_body', baseBodyGeo, matWood));
  baseBody.position.set(0, L.footH + L.counterH * 0.5, 0);
  counterGroup.add(baseBody);
  baseBodyGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH + 0.015 * S, 0.13 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.counterW * 0.5 - 0.10 * S), (L.footH + 0.015 * S) * 0.5, sz * (L.counterD * 0.5 - 0.10 * S));
      counterGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckGeo = makeRoundedBox(L.counterW + 0.10 * S, L.deckThick, L.counterD + 0.10 * S, 0.016 * S, 2, smooth);
  const deckMesh = markNamedPart(makeMesh('counter_top_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.footH + L.counterH + L.deckThick * 0.5 - 0.008 * S, 0);
  counterGroup.add(deckMesh);
  deckGeo.dispose();

  const slatCount = Math.max(5, Math.round(L.counterW / (0.28 * S)));
  const slatW = (L.counterW - 0.22 * S) / slatCount - 0.018 * S;
  const slatGeo = makeRoundedBox(slatW, L.counterH * 0.78, 0.024 * S, 0.007 * S, 1, 2.5);
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`counter_front_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matDarkWood);
    slat.position.set(t * (L.counterW - 0.22 * S - slatW), L.footH + L.counterH * 0.50, L.counterD * 0.5 + 0.004 * S);
    slat.rotation.z = (rand() - 0.5) * 0.025;
    counterGroup.add(slat);
  }
  slatGeo.dispose();

  const railGeo = makeRoundedBox(L.counterW + 0.02 * S, 0.055 * S, 0.036 * S, 0.009 * S, 1, 2.5);
  for (const [ri, ry] of [[1, L.footH + 0.08 * S], [2, L.footH + L.counterH - 0.06 * S]]) {
    const rail = makeMesh(`counter_front_rail_${ri}`, railGeo, matDarkWood);
    rail.position.set(0, ry, L.counterD * 0.5 + 0.012 * S);
    counterGroup.add(rail);
  }
  railGeo.dispose();

  // Rear vendor storage recess (back_34 detail)
  const cubbyW = L.counterW * 0.74;
  const cubbyH = L.counterH * 0.70;
  const cubbyD = 0.24 * S;
  const cubbyGeo = makeRecessedPanel(cubbyW, cubbyH, cubbyD, 0.045 * S, cubbyD * 0.74, 0.012 * S, { upAxis: '-z' });
  const cubbyMesh = markNamedPart(makeMesh('counter_rear_cubby', cubbyGeo, matDarkWood));
  cubbyMesh.position.set(0, L.footH + L.counterH * 0.50, -(L.counterD * 0.5 - cubbyD * 0.5 + 0.008 * S));
  counterGroup.add(cubbyMesh);
  cubbyGeo.dispose();

  const backCrateGeo = makeRecessedPanel(0.36 * S, 0.22 * S, 0.20 * S, 0.026 * S, 0.14 * S, 0.008 * S, { upAxis: '+y' });
  for (const [ci, cx] of [[1, -cubbyW * 0.24], [2, cubbyW * 0.22]]) {
    const crate = makeMesh(`rear_storage_crate_${ci}`, backCrateGeo, matWood);
    crate.position.set(cx, L.footH + L.counterH * 0.50 - cubbyH * 0.5 + 0.155 * S, -(L.counterD * 0.5 - 0.08 * S));
    crate.rotation.y = (ci === 1 ? 0.07 : -0.05);
    counterGroup.add(crate);
  }
  backCrateGeo.dispose();

  // --- 2. Crushed-Ice Display Trough & Drainage Lip ---
  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.052 * S, L.troughH * 0.74, 0.014 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('ice_display_trough', troughGeo, matDarkWood));
  troughMesh.position.set(-L.counterW * 0.04, L.deckY + L.troughH * 0.5 - 0.012 * S, 0.02 * S);
  counterGroup.add(troughMesh);
  troughGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.troughH + 0.010 * S, 0.062 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = -L.counterW * 0.04 + sx * (L.troughW * 0.5 - 0.014 * S);
      const bz = 0.02 * S + sz * (L.troughD * 0.5 - 0.014 * S);
      const br = makeMesh(`trough_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      br.position.set(bx, L.deckY + L.troughH * 0.5 - 0.012 * S, bz);
      counterGroup.add(br);

      const rv = makeMesh(`trough_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(bx, L.deckY + L.troughH * 0.72, bz + sz * 0.032 * S);
      counterGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const dividerGeo = makeRoundedBox(0.030 * S, L.troughH * 0.68, L.troughD - 0.11 * S, 0.007 * S, 1, 2.5);
  const divider = makeMesh('trough_ice_divider', dividerGeo, matWood);
  divider.position.set(-L.counterW * 0.04, L.deckY + L.troughH * 0.42, 0.02 * S);
  counterGroup.add(divider);
  dividerGeo.dispose();

  const drainSpoutGeo = makeLatheProfile(
    [[0, 0], [0.024 * S, 0], [0.020 * S, 0.075 * S], [0, 0.075 * S]],
    lodSeg(10, 6)
  );
  const drainSpout = makeMesh('trough_drain_spout', drainSpoutGeo, matIron);
  drainSpout.rotation.x = Math.PI * 0.5 + 0.18;
  drainSpout.position.set(-L.counterW * 0.04, L.deckY + 0.045 * S, 0.02 * S + L.troughD * 0.5 - 0.01 * S);
  counterGroup.add(drainSpout);
  drainSpoutGeo.dispose();

  // Crushed ice mound bed + chunky faceted ice cubes
  const iceBedY = L.deckY + L.troughH * 0.64;
  const iceMoundCount = 5;
  for (let i = 0; i < iceMoundCount; i++) {
    const frac = (i / (iceMoundCount - 1)) - 0.5;
    const moundGeo = makeSmoothBlob(L.troughD * 0.28, {
      wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5), amp: 0.11, freq: 2.8,
      scaleX: 1.05, scaleY: 0.38, scaleZ: 1.02, seed: 19 + i * 7
    });
    const mound = makeMesh(`crushed_ice_mound_${i + 1}`, moundGeo, matIce);
    mound.position.set(
      -L.counterW * 0.04 + frac * (L.troughW * 0.68),
      iceBedY - 0.015 * S,
      0.02 * S + (i % 2 === 0 ? 0.03 : -0.03) * S
    );
    counterGroup.add(mound);
    moundGeo.dispose();
  }

  const iceCubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.2)));
  const iceCubeOffsets = [
    [-0.36, 0.24], [-0.14, -0.22], [0.12, 0.25], [0.34, -0.20], [-0.28, -0.18], [0.28, 0.18]
  ];
  for (let i = 0; i < iceCubeOffsets.length; i++) {
    const [ox, oz] = iceCubeOffsets[i];
    const cube = makeMesh(`ice_cube_${i + 1}`, iceCubeGeo, matIce);
    cube.position.set(
      -L.counterW * 0.04 + ox * L.troughW,
      iceBedY + 0.025 * S,
      0.02 * S + oz * L.troughD
    );
    cube.rotation.set(0.22 * (i % 3), 0.65 * i, 0.18 * ((i + 1) % 3));
    counterGroup.add(cube);
  }
  iceCubeGeo.dispose();

  // --- 3. Sculpted Fish Arranged on the Ice Bed ---
  const fishLen = 0.34 * S;
  const fishBodyGeo = makeLoftSurface(
    [
      [0, 0, -fishLen * 0.48],
      [0, 0.008 * S, -fishLen * 0.18],
      [0, 0.014 * S, fishLen * 0.12],
      [0, 0.006 * S, fishLen * 0.42],
      [0, 0, fishLen * 0.52]
    ],
    [
      { t: 0.00, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.016 * S },
      { t: 0.25, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.052 * S },
      { t: 0.58, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.068 * S },
      { t: 0.85, profile: 'circle', scaleX: 0.030 * S, scaleY: 0.046 * S },
      { t: 1.00, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.014 * S }
    ],
    { tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  const tailFinGeo = makeBeveledExtrude(
    [[0, 0], [-0.075 * S, 0.062 * S], [-0.052 * S, 0], [-0.075 * S, -0.062 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const fishEyeGeo = new THREE.SphereGeometry(0.010 * S, 6, 5);

  const fishPlacements = [
    { x: -0.30, z: 0.04, rotY: 0.18, mat: matFishSilver },
    { x: -0.19, z: -0.04, rotY: -0.10, mat: matFishSilver },
    { x: -0.10, z: 0.06, rotY: 0.12, mat: matFishSilver },
    { x: 0.11, z: -0.03, rotY: -0.14, mat: matFishSalmon },
    { x: 0.21, z: 0.05, rotY: 0.10, mat: matFishSalmon },
    { x: 0.31, z: -0.02, rotY: -0.18, mat: matFishSalmon }
  ];
  for (let i = 0; i < fishPlacements.length; i++) {
    const fp = fishPlacements[i];
    const fishGrp = makeGroup(`market_fish_${i + 1}`);
    fishGrp.position.set(
      -L.counterW * 0.04 + fp.x * L.troughW,
      iceBedY + 0.038 * S,
      0.02 * S + fp.z * L.troughD
    );
    fishGrp.rotation.set(0.14, fp.rotY, Math.PI * 0.42);
    counterGroup.add(fishGrp);

    const fBody = makeMesh(`market_fish_body_${i + 1}`, fishBodyGeo, fp.mat);
    fishGrp.add(fBody);

    const fTail = makeMesh(`market_fish_tail_${i + 1}`, tailFinGeo, fp.mat);
    fTail.position.set(0, 0, -fishLen * 0.46);
    fishGrp.add(fTail);

    const fEye = makeMesh(`market_fish_eye_${i + 1}`, fishEyeGeo, matEye, false);
    fEye.position.set(0.024 * S, 0.020 * S, fishLen * 0.34);
    fishGrp.add(fEye);
  }
  fishBodyGeo.dispose();
  tailFinGeo.dispose();
  fishEyeGeo.dispose();

  // Countertop brass price stand & cutting board on the right deck shelf
  const boardGeo = makeRoundedBox(0.28 * S, 0.028 * S, 0.38 * S, 0.008 * S, 1, 2.4);
  const cutBoard = markNamedPart(makeMesh('counter_cutting_board', boardGeo, matWood));
  cutBoard.position.set(L.counterW * 0.39, L.deckY + 0.012 * S, 0.04 * S);
  cutBoard.rotation.y = -0.12;
  counterGroup.add(cutBoard);
  boardGeo.dispose();

  const scaleBaseGeo = makeLatheProfile(
    [[0, 0], [0.085 * S, 0], [0.068 * S, 0.045 * S], [0.024 * S, 0.055 * S], [0.020 * S, 0.16 * S], [0, 0.16 * S]],
    lodSeg(12, 8)
  );
  const scaleBase = markNamedPart(makeMesh('counter_scale_base', scaleBaseGeo, matBrass));
  scaleBase.position.set(L.counterW * 0.39, L.deckY - 0.006 * S, -0.24 * S);
  counterGroup.add(scaleBase);
  scaleBaseGeo.dispose();

  const scalePanGeo = makeLatheProfile(
    [[0, 0], [0.095 * S, 0.012 * S], [0.105 * S, 0.032 * S], [0.088 * S, 0.034 * S], [0, 0.014 * S]],
    lodSeg(12, 8)
  );
  const scalePan = makeMesh('counter_scale_pan', scalePanGeo, matBrass);
  scalePan.position.set(L.counterW * 0.39, L.deckY + 0.15 * S, -0.24 * S);
  counterGroup.add(scalePan);
  scalePanGeo.dispose();

  // --- 4. Overhead Timber Posts, Striped Awning, Hanging Fish Sign & Harbor Lantern ---
  let canopyGroup = null;
  if (L.hasAwningAndSign) {
    canopyGroup = makeGroup('stall_canopy_group');
    animGroup.add(canopyGroup);

    const postX = L.counterW * 0.5 + L.postW * 0.5 - 0.012 * S;
    const frontPostZ = L.counterD * 0.5 - L.postW * 0.5 - 0.012 * S;
    const rearPostZ = -(L.counterD * 0.5 - L.postW * 0.5 - 0.012 * S);

    const frontPostGeo = makeRoundedBox(L.postW, L.frontPostH, L.postW, 0.014 * S, 1, smooth);
    const rearPostGeo = makeRoundedBox(L.postW, L.rearPostH, L.postW, 0.014 * S, 1, smooth);
    for (const sx of [-1, 1]) {
      const fPost = markNamedPart(makeMesh(`stall_post_front_${sx > 0 ? 'l' : 'r'}`, frontPostGeo, matDarkWood));
      fPost.position.set(sx * postX, L.frontPostH * 0.5, frontPostZ);
      canopyGroup.add(fPost);

      const rPost = makeMesh(`stall_post_rear_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matDarkWood);
      rPost.position.set(sx * postX, L.rearPostH * 0.5, rearPostZ);
      canopyGroup.add(rPost);

      makeStrutBetween(
        `stall_rafter_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.frontPostH - 0.04 * S, frontPostZ + 0.12 * S],
        [sx * postX, L.rearPostH - 0.04 * S, rearPostZ - 0.12 * S],
        0.036 * S, matDarkWood, { embed: 0.015 * S, radialSeg: 6, parent: canopyGroup }
      );

      makeStrutBetween(
        `stall_knee_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.frontPostH - 0.42 * S, frontPostZ],
        [sx * (postX - 0.34 * S), L.frontPostH - 0.06 * S, frontPostZ],
        0.026 * S, matWood, { embed: 0.016 * S, radialSeg: 6, parent: canopyGroup }
      );
    }
    frontPostGeo.dispose();
    rearPostGeo.dispose();

    const beamW = (postX * 2) + L.postW + 0.14 * S;
    const beamGeo = makeRoundedBox(beamW, 0.075 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const frontBeam = markNamedPart(makeMesh('stall_front_beam', beamGeo, matDarkWood));
    frontBeam.position.set(0, L.frontPostH - 0.03 * S, frontPostZ);
    canopyGroup.add(frontBeam);

    const rearBeam = makeMesh('stall_rear_beam', beamGeo, matDarkWood);
    rearBeam.position.set(0, L.rearPostH - 0.03 * S, rearPostZ);
    canopyGroup.add(rearBeam);
    beamGeo.dispose();

    // Striped pitched awning canopy
    const roofW = beamW + L.roofOverhangX * 2;
    const roofSpanZ = (frontPostZ - rearPostZ) + L.roofOverhangZ * 2;
    const roofPitchRad = Math.atan2(L.frontPostH - L.rearPostH, frontPostZ - rearPostZ);
    const roofSlopeLen = roofSpanZ / Math.cos(roofPitchRad);
    const roofMidY = (L.frontPostH + L.rearPostH) * 0.5 + 0.045 * S;
    const roofMidZ = (frontPostZ + rearPostZ) * 0.5 + 0.04 * S;

    const awningPivot = makeGroup('awning_canopy_assembly');
    awningPivot.position.set(0, roofMidY, roofMidZ);
    awningPivot.rotation.x = -roofPitchRad;
    canopyGroup.add(awningPivot);

    const stripeCount = 7;
    const stripeW = roofW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.048 * S, roofSlopeLen, 0.014 * S, 1, smooth);
    const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.15 * S, 0.030 * S, 0.012 * S, 1, smooth);
    for (let i = 0; i < stripeCount; i++) {
      const sxPos = (i - (stripeCount - 1) * 0.5) * stripeW;
      const sMat = i % 2 === 0 ? matAwning : matCream;
      const stripe = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, sMat);
      stripe.position.set(sxPos, 0, 0);
      awningPivot.add(stripe);

      const val = makeMesh(`awning_valance_${i + 1}`, valanceGeo, sMat);
      val.position.set(sxPos, -0.075 * S, roofSlopeLen * 0.5 - 0.012 * S);
      val.rotation.x = roofPitchRad;
      awningPivot.add(val);
    }
    stripeGeo.dispose();
    valanceGeo.dispose();

    // Hero Asymmetric Accent #1: Hanging Fresh Fish Signboard on Left Front Post (+X)
    const signArmX0 = postX;
    const signArmX1 = postX + 0.46 * S;
    const signArmY = L.frontPostH - 0.24 * S;
    makeStrutBetween(
      'sign_bracket_arm',
      [signArmX0, signArmY, frontPostZ],
      [signArmX1, signArmY, frontPostZ],
      0.016 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: canopyGroup }
    );
    makeStrutBetween(
      'sign_bracket_brace',
      [signArmX0, signArmY - 0.18 * S, frontPostZ],
      [signArmX0 + 0.20 * S, signArmY, frontPostZ],
      0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: canopyGroup }
    );

    const signW = 0.42 * S;
    const signH = 0.22 * S;
    const signCenterX = signArmX0 + 0.26 * S;
    const signCenterY = signArmY - 0.22 * S;
    for (const [ci, cxOff] of [[1, -signW * 0.30], [2, signW * 0.30]]) {
      makeStrutBetween(
        `sign_chain_${ci}`,
        [signCenterX + cxOff, signArmY, frontPostZ],
        [signCenterX + cxOff, signCenterY + signH * 0.5 - 0.01 * S, frontPostZ],
        0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: canopyGroup }
      );
    }

    const signBoardGeo = makeRoundedBox(signW, signH, 0.032 * S, 0.009 * S, 1, 2.4);
    const signBoard = markNamedPart(makeMesh('hanging_fish_sign', signBoardGeo, matWood));
    signBoard.position.set(signCenterX, signCenterY, frontPostZ);
    canopyGroup.add(signBoard);
    signBoardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_fish_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8C476';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#9BD8F4';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.36, 44, 16, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - 40, h * 0.36);
      ctx2d.lineTo(w * 0.5 - 64, h * 0.22);
      ctx2d.lineTo(w * 0.5 - 64, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF5E0';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH ICE FISH', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('hanging_sign_front_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.84], {
      face: '+z', surfaceOffset: 0.004 * S, parent: canopyGroup
    });
    mountSurfaceDecal('hanging_sign_back_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.84], {
      face: '-z', surfaceOffset: 0.004 * S, parent: canopyGroup
    });

    // Hero Asymmetric Accent #2: Hanging Harbor Lantern on Right Front Post (-X)
    const lanX = -(postX - 0.22 * S);
    const lanTopY = L.frontPostH - 0.06 * S;
    const lanY = lanTopY - 0.26 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [lanX, lanTopY, frontPostZ + 0.02 * S],
      [lanX, lanY + 0.10 * S, frontPostZ + 0.02 * S],
      0.008 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: canopyGroup }
    );

    const lanCapGeo = makeLatheProfile(
      [[0, 0], [0.092 * S, 0], [0.072 * S, 0.042 * S], [0.025 * S, 0.075 * S], [0, 0.088 * S]],
      lodSeg(12, 8)
    );
    const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY + 0.055 * S, frontPostZ + 0.02 * S);
    canopyGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile(
      [[0, 0], [0.024 * S, 0.020 * S], [0.076 * S, 0.048 * S], [0.082 * S, 0.070 * S], [0, 0.070 * S]],
      lodSeg(12, 8)
    );
    const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.125 * S, frontPostZ + 0.02 * S);
    canopyGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile(
      [[0, 0], [0.058 * S, 0], [0.072 * S, 0.055 * S], [0.058 * S, 0.115 * S], [0, 0.115 * S]],
      lodSeg(12, 8)
    );
    const lanGlass = makeMesh('harbor_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY - 0.058 * S, frontPostZ + 0.02 * S);
    canopyGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = new THREE.OctahedronGeometry(0.032 * S, 1);
    const lanCore = markNamedPart(makeMesh('harbor_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, lanY, frontPostZ + 0.02 * S);
    canopyGroup.add(lanCore);
    lanCoreGeo.dispose();
  }

  // --- 5. Side Ice Barrel & Front Chalkboard Menu ---
  let barrelGroup = null;
  if (L.hasSideIceBarrel) {
    barrelGroup = makeGroup('side_ice_barrel_group');
    animGroup.add(barrelGroup);

    const barrelGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rBarrel * 0.86, 0],
        [L.rBarrel, L.barrelH * 0.45],
        [L.rBarrel * 0.90, L.barrelH],
        [L.rBarrel * 0.78, L.barrelH],
        [L.rBarrel * 0.78, L.barrelH * 0.82],
        [0, L.barrelH * 0.82]
      ],
      lodSeg(16, 10)
    );
    const barrelMesh = markNamedPart(makeMesh('side_ice_barrel', barrelGeo, matWood));
    barrelMesh.position.set(L.barrelX, 0, L.barrelZ);
    barrelGroup.add(barrelMesh);
    barrelGeo.dispose();

    for (const [hi, hy, hr] of [[1, L.barrelH * 0.22, L.rBarrel * 0.96], [2, L.barrelH * 0.76, L.rBarrel * 0.95]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.012 * S, 6, lodSeg(18, 12));
      const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.barrelX, hy, L.barrelZ);
      barrelGroup.add(hoop);
      hoopGeo.dispose();
    }

    const barrelIceGeo = makeSmoothBlob(L.rBarrel * 0.68, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 42
    });
    const barrelIce = makeMesh('barrel_crushed_ice', barrelIceGeo, matIce);
    barrelIce.position.set(L.barrelX, L.barrelH * 0.88, L.barrelZ);
    barrelGroup.add(barrelIce);
    barrelIceGeo.dispose();

    const stickFishGeo = makeTaperedTube(
      [[0, 0, 0], [0.02 * S, 0.11 * S, 0.01 * S], [0.04 * S, 0.20 * S, 0.02 * S]],
      [0.036 * S, 0.026 * S, 0.014 * S], 8, 7
    );
    const bTailGeo = makeBeveledExtrude(
      [[0, 0], [-0.055 * S, 0.052 * S], [0, 0.034 * S], [0.055 * S, 0.052 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    for (const [fi, fx, fz, fRot] of [[1, -0.05, 0.04, 0.35], [2, 0.06, -0.04, -0.45]]) {
      const fSub = makeGroup(`barrel_fish_${fi}`);
      fSub.position.set(L.barrelX + fx * S, L.barrelH * 0.82, L.barrelZ + fz * S);
      fSub.rotation.set(0.16, fRot, fi === 1 ? 0.24 : -0.22);
      barrelGroup.add(fSub);

      const fStick = makeMesh(`barrel_fish_body_${fi}`, stickFishGeo, fi === 1 ? matFishSilver : matFishSalmon);
      fSub.add(fStick);
      const fTail = makeMesh(`barrel_fish_tail_${fi}`, bTailGeo, fi === 1 ? matFishSilver : matFishSalmon);
      fTail.position.set(0.04 * S, 0.20 * S, 0.02 * S);
      fSub.add(fTail);
    }
    stickFishGeo.dispose();
    bTailGeo.dispose();

    // Front Chalkboard Menu Sign on Left Front Corner (+X)
    const chalkX = L.counterW * 0.5 - 0.14 * S;
    const chalkZ = L.counterD * 0.5 + 0.24 * S;
    const chalkGrp = makeGroup('front_chalkboard_menu');
    chalkGrp.position.set(chalkX, 0, chalkZ);
    chalkGrp.rotation.y = -0.26;
    barrelGroup.add(chalkGrp);

    const boardFrameGeo = makeRecessedPanel(0.42 * S, 0.56 * S, 0.045 * S, 0.034 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const boardFrame = markNamedPart(makeMesh('chalkboard_frame', boardFrameGeo, matDarkWood));
    boardFrame.position.set(0, 0.35 * S, 0.04 * S);
    boardFrame.rotation.x = -0.14;
    chalkGrp.add(boardFrame);
    boardFrameGeo.dispose();

    const boardBackLegGeo = makeRoundedBox(0.38 * S, 0.54 * S, 0.030 * S, 0.007 * S, 1, 2.4);
    const boardBackLeg = makeMesh('chalkboard_back_prop', boardBackLegGeo, matWood);
    boardBackLeg.position.set(0, 0.34 * S, -0.06 * S);
    boardBackLeg.rotation.x = 0.22;
    chalkGrp.add(boardBackLeg);
    boardBackLegGeo.dispose();

    const matChalkDecal = makeCanvasDecal('mat_chalk_menu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252D35';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6EEF5';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DAILY CATCH', w * 0.5, 52, w - 32);
      ctx2d.fillStyle = '#E8F4FA';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('COD ...... 4G', w * 0.5, 114, w - 36);
      ctx2d.fillText('SALMON ... 6G', w * 0.5, 158, w - 36);
      ctx2d.fillStyle = '#8FE3FF';
      ctx2d.fillText('FRESH ON ICE!', w * 0.5, 214, w - 36);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });

    mountSurfaceDecal('chalkboard_menu_decal', boardFrame, matChalkDecal, [0.33 * S, 0.46 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.003 * S, parent: chalkGrp
    });
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [-L.counterW * 0.04, iceBedY + 0.05 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.counterW * 0.39, L.deckY + 0.028 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.counterW * 0.39, L.deckY, -0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(counterGroup, {
    name: 'col_stall_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_stall_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }
  if (barrelGroup) {
    addAutoCollider(barrelGroup, {
      name: 'col_ice_barrel',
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