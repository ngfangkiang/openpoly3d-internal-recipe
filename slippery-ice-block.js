// Asset: slippery_ice_block | Pack: platformer | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked modular slippery ice block with translucent glacier casing,
// internal crystal core, top skate-sheen deck, frost-steel corner bumpers, and toggleable icicles.

export const meta = {
  id: 'slippery_ice_block',
  name: 'Slippery Ice Block',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'low_friction_surface', 'stackable_platform', 'customizable_colorway'],
  sceneTags: ['platformer', 'ice', 'slippery', 'block', 'arctic', 'modular', 'frost'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m grid mating face (-X) for seamless horizontal platformer tiling',
    snap_right: 'Right 2m grid mating face (+X) for seamless horizontal platformer tiling',
    top_stack: 'Top center of the slick ice deck for placing pickups, coins, or stacked blocks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_cyan',
      options: ['glacier_cyan', 'aurora_violet', 'deep_arctic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.2,
      min: 0.8,
      max: 1.6,
      step: 0.2
    },
    hasIcicles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'snow_drift',
      options: ['snow_drift', 'crystal_ridge', 'bare_slick']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Glacier Slippery Block',
      values: { colorway: 'glacier_cyan', accentColor: '', blockHeight: 1.2, hasIcicles: true, topTrimStyle: 'snow_drift', nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Ice Slab',
      values: { colorway: 'deep_arctic', accentColor: '', blockHeight: 0.8, hasIcicles: false, topTrimStyle: 'bare_slick', nightMode: false }
    },
    grand_max: {
      label: 'Tall Crystal Ice Pillar',
      values: { colorway: 'glacier_cyan', accentColor: '', blockHeight: 1.6, hasIcicles: true, topTrimStyle: 'crystal_ridge', nightMode: false }
    },
    night_or_state: {
      label: 'Aurora Glowing Ice',
      values: { colorway: 'aurora_violet', accentColor: '#00E5FF', blockHeight: 1.2, hasIcicles: true, topTrimStyle: 'crystal_ridge', nightMode: true }
    },
    alt_silhouette: {
      label: 'Arctic Snow-Capped Block',
      values: { colorway: 'deep_arctic', accentColor: '#7CE8FF', blockHeight: 1.0, hasIcicles: false, topTrimStyle: 'snow_drift', nightMode: false }
    }
  },
  relatedAssets: [
    'bouncy_spring_pad',
    'crumbling_frost_bridge',
    'ice_spike_hazard_strip',
    'snowy_checkpoint_flag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'deep_arctic'], 'glacier_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.8, 1.6, 1.2);
  const hasIcicles = options.hasIcicles !== undefined ? Boolean(options.hasIcicles) : true;
  const topTrimStyle = pick(options.topTrimStyle, ['snow_drift', 'crystal_ridge', 'bare_slick'], 'snow_drift');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasIcicles, topTrimStyle, nightMode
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
    glacier_cyan: {
      iceCore: '#6AC8F0',
      iceDeck: '#AEEBFF',
      iceGlass: '#C8F4FF',
      snow: '#EEF5FB',
      permafrost: '#55697E',
      hardware: '#8CA3B8',
      glow: '#00E5FF'
    },
    aurora_violet: {
      iceCore: '#6F8FE8',
      iceDeck: '#B8CEFF',
      iceGlass: '#D4E4FF',
      snow: '#F0F2FC',
      permafrost: '#4D5270',
      hardware: '#929BB8',
      glow: '#9D6BFF'
    },
    deep_arctic: {
      iceCore: '#3E8BB8',
      iceDeck: '#84D2F2',
      iceGlass: '#B0E8FA',
      snow: '#E6F0F7',
      permafrost: '#3F5266',
      hardware: '#6F8396',
      glow: '#52F2FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const blockW = 2.0;
  const blockD = 1.68;
  const baseH = 0.14;
  const deckH = 0.11;
  const casingH = Math.max(0.42, blockHeight - baseH - deckH);
  const coreW = blockW - 0.12;
  const coreH = casingH - 0.04;
  const coreD = blockD - 0.18;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    blockW,
    blockH: blockHeight,
    blockD,
    baseH,
    deckH,
    casingH,
    coreW,
    coreH,
    coreD,
    smoothVal,
    rRivet: 0.018,
    rBubble: 0.055,
    rIcicle: 0.048
  });

  const matBaseStone = makeMat('mat_ice_permafrost', 'stone_mineral', {
    color: pal.permafrost,
    roughness: 0.86,
    metalness: 0.02,
    aoYRange: [0, L.blockH]
  });
  const matSnow = makeMat('mat_ice_snow', 'stone_mineral', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.0,
    aoYRange: [0, L.blockH]
  });
  const matIceCore = makeMat('mat_ice_core', 'primary_surface', {
    color: pal.iceCore,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoYRange: [0, L.blockH]
  });
  const matIceDeck = makeMat('mat_ice_deck', 'primary_surface', {
    color: pal.iceDeck,
    roughness: 0.09,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
    aoYRange: [0, L.blockH]
  });
  const matIceGlass = makeMat('mat_ice_glass', 'glass_clear', {
    color: pal.iceGlass,
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matHardware = makeMat('mat_ice_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCoreGlow = makeMat('mat_ice_core_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ice_permafrost) matByName.mat_ice_permafrost.color.set(p.permafrost);
    if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
    if (matByName.mat_ice_core) matByName.mat_ice_core.color.set(p.iceCore);
    if (matByName.mat_ice_deck) matByName.mat_ice_deck.color.set(p.iceDeck);
    if (matByName.mat_ice_glass) matByName.mat_ice_glass.color.set(p.iceGlass);
    if (matByName.mat_ice_hardware) matByName.mat_ice_hardware.color.set(p.hardware);
    if (matByName.mat_ice_core_glow) {
      matByName.mat_ice_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ice_core_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ice_core_glow, gHex, 1.45);
    }
  });

  // Primary: 2.000m locked permafrost base plinth (flat x = ±1.000m mating faces)
  const plinthGeo = makeRoundedBox(L.blockW, L.baseH, L.blockD - 0.02, 0.022, {
    segments: 2, smoothness: L.smoothVal, flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('ice_base_plinth', plinthGeo, matBaseStone));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Primary: Opaque inner glacier core block
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.055, {
    segments: 2, smoothness: L.smoothVal
  }));
  const coreMesh = markNamedPart(makeMesh('ice_inner_core', coreGeo, matIceCore));
  coreMesh.position.set(0, L.baseH + L.casingH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Primary: Mirror-slick top ice deck (strictly |x| <= 0.998m for zero inter-tile Z-fighting)
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.004, L.deckH, L.blockD + 0.02, 0.028, {
    segments: 2, smoothness: 2.3, flatAxes: ['x']
  }));
  const deckMesh = markNamedPart(makeMesh('ice_slick_deck', deckGeo, matIceDeck));
  deckMesh.position.set(0, L.blockH - L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Primary: Translucent outer ice glaze casing wrapping core & internal crystals
  const casingGeo = makeRoundedBox(L.blockW - 0.004, L.casingH - 0.004, L.blockD, 0.042, {
    segments: 2, smoothness: 2.35, flatAxes: ['x']
  });
  const casingMesh = markNamedPart(makeMesh('ice_outer_casing', casingGeo, matIceGlass, false));
  casingMesh.position.set(0, L.baseH + L.casingH * 0.5, 0);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  // Secondary: Embedded glowing crystal heart & 4 faceted glacier shards inside casing
  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16, 0)));
  const heartMesh = markNamedPart(makeMesh('ice_core_crystal_main', heartGeo, matCoreGlow, false));
  heartMesh.scale.set(1.15, 1.35, 0.85);
  heartMesh.position.set(0.06, L.baseH + L.casingH * 0.52, 0.02);
  heartMesh.rotation.set(0.18, 0.42, -0.14);
  animGroup.add(heartMesh);
  heartGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11, 0)));
  const shardSpecs = [
    [-0.56, 0.44, 0.58, 0.85, 1.35, 0.65, 0.25, 0.4, 0.15],
    [0.54, 0.56, 0.56, 0.78, 1.25, 0.62, -0.22, -0.5, 0.18],
    [-0.48, 0.54, -0.56, 0.82, 1.30, 0.64, 0.20, 0.7, -0.22],
    [0.58, 0.42, -0.58, 0.88, 1.28, 0.68, -0.18, -0.35, 0.12]
  ];
  for (let i = 0; i < shardSpecs.length; i++) {
    const [sx, syFrac, sz, scX, scY, scZ, rx, ry, rz] = shardSpecs[i];
    const shardMat = i === 0 || i === 3 ? matCoreGlow : matIceDeck;
    const shard = makeMesh(`ice_shard_${i + 1}`, shardGeo, shardMat, false);
    shard.position.set(sx, L.baseH + L.casingH * syFrac, sz);
    shard.scale.set(scX, scY, scZ);
    shard.rotation.set(rx, ry, rz);
    animGroup.add(shard);
  }
  shardGeo.dispose();

  // Secondary: 4 trapped frost-air bubble spheres visible beneath the glaze
  const bubbleGeo = new THREE.SphereGeometry(L.rBubble, 8, 6);
  const bubbleSpecs = [
    [-0.24, 0.68, 0.74, 1.0],
    [0.34, 0.34, 0.75, 0.78],
    [-0.30, 0.36, -0.74, 0.85],
    [0.26, 0.66, -0.75, 0.92]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, byFrac, bz, bScale] = bubbleSpecs[i];
    const bub = makeMesh(`ice_bubble_${i + 1}`, bubbleGeo, matSnow, false);
    bub.position.set(bx, L.baseH + L.casingH * byFrac, bz);
    bub.scale.setScalar(bScale);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // Secondary: Front & back frosted eave trim bars (strictly inside |x| <= 0.98m)
  const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.04, 0.056, 0.048, 0.012, 1, 2.6));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const eave = markNamedPart(makeMesh(`ice_eave_trim_${tag}`, eaveGeo, matSnow));
    eave.position.set(0, L.blockH - L.deckH - 0.018, sz * (L.blockD * 0.5 + 0.004));
    animGroup.add(eave);
  }
  eaveGeo.dispose();

  // Secondary: 4 chunky frost-steel corner bumper brackets + domed rivets at base
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.baseH + 0.045, 0.14, 0.018, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.blockW * 0.5 - 0.09);
      const bz = sz * (L.blockD * 0.5 - 0.055);
      const bumper = makeMesh(`ice_bumper_${sideTag}`, bumperGeo, matHardware);
      bumper.position.set(bx, (L.baseH + 0.045) * 0.5, bz);
      animGroup.add(bumper);

      const rivet = makeMesh(`ice_rivet_${sideTag}`, rivetGeo, matIceDeck);
      rivet.position.set(bx, L.baseH + 0.022, bz + sz * 0.068);
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Structure Knob 1: Top trim style ('snow_drift' | 'crystal_ridge' | 'bare_slick')
  if (topTrimStyle === 'snow_drift') {
    const driftSpecs = [
      [-0.64, L.blockH + 0.028, 0.62, 0.24, 1.35, 0.34, 0.85, 11],
      [0.62, L.blockH + 0.024, -0.60, 0.22, 1.28, 0.32, 0.82, 23],
      [-0.58, L.baseH + 0.024, -0.68, 0.19, 1.22, 0.36, 0.78, 37],
      [0.54, L.baseH + 0.022, 0.68, 0.21, 1.30, 0.34, 0.76, 51]
    ];
    for (let i = 0; i < driftSpecs.length; i++) {
      const [dx, dy, dz, rad, scX, scY, scZ, seedVal] = driftSpecs[i];
      const driftGeo = makeSmoothBlob(rad, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: seedVal
      });
      const drift = markNamedPart(makeMesh(`ice_snow_drift_${i + 1}`, driftGeo, matSnow));
      drift.position.set(dx, dy, dz);
      drift.rotation.y = (rand() - 0.5) * 0.35;
      animGroup.add(drift);
      driftGeo.dispose();
    }
  } else if (topTrimStyle === 'crystal_ridge') {
    const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11, 0)));
    const ridgeSpecs = [
      [-0.66, 0.66, 0.85, 1.45, 0.75, 0.16, 0.32, 0.14],
      [0.68, 0.64, 0.78, 1.30, 0.72, -0.18, -0.45, -0.12],
      [-0.62, -0.64, 0.82, 1.38, 0.74, -0.14, 0.60, 0.18],
      [0.64, -0.66, 0.86, 1.50, 0.78, 0.15, -0.28, -0.16]
    ];
    for (let i = 0; i < ridgeSpecs.length; i++) {
      const [rxPos, rzPos, scX, scY, scZ, rotX, rotY, rotZ] = ridgeSpecs[i];
      const spike = markNamedPart(makeMesh(`ice_ridge_crystal_${i + 1}`, ridgeGeo, i % 2 === 0 ? matCoreGlow : matIceDeck, false));
      spike.position.set(rxPos, L.blockH + 0.075, rzPos);
      spike.scale.set(scX, scY, scZ);
      spike.rotation.set(rotX, rotY, rotZ);
      animGroup.add(spike);
    }
    ridgeGeo.dispose();
  }

  // Structure Knob 2: Toggleable front & back hanging icicle clusters
  if (hasIcicles) {
    const icicleProfile = [
      [0.0, 0.04],
      [L.rIcicle, 0.02],
      [L.rIcicle * 0.78, -0.06],
      [L.rIcicle * 0.42, -0.18],
      [L.rIcicle * 0.14, -0.27],
      [0.0, -0.31]
    ];
    const icicleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(icicleProfile, 6)));
    const xSlots = [-0.72, -0.36, 0.04, 0.42, 0.74];
    for (const sz of [1, -1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      for (let i = 0; i < xSlots.length; i++) {
        const lenScale = 0.72 + ((i * 37 + (sz > 0 ? 11 : 29)) % 10) * 0.055;
        const radScale = 0.78 + ((i * 19 + 5) % 6) * 0.07;
        const icicle = makeMesh(`ice_icicle_${sideTag}_${i + 1}`, icicleGeo, matIceDeck);
        icicle.position.set(
          xSlots[i] + (sz < 0 ? -0.04 : 0),
          L.blockH - L.deckH - 0.015,
          sz * (L.blockD * 0.5 + 0.012)
        );
        icicle.scale.set(radScale, lenScale, radScale);
        icicle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
        animGroup.add(icicle);
      }
    }
    icicleGeo.dispose();
  }

  // Tertiary: Top slippery mirror-sheen & skate-track decal (high-readability top-down signifier)
  const matTopSheenDecal = makeCanvasDecal('mat_ice_top_sheen_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    const bands = [[0.14, 0.82, 0.42, 0.18], [0.36, 0.86, 0.68, 0.16], [0.62, 0.84, 0.88, 0.24]];
    for (const [x1, y1, x2, y2] of bands) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * x1, h * y1);
      ctx2d.lineTo(w * x2, h * y2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(185, 244, 255, 0.62)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.24, w * 0.84, h * 0.48);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.52, h * 0.74, w * 0.82, h * 0.54);
    ctx2d.stroke();
    // Crisp crystalline frost star accent in center
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - Math.cos(ang) * 28, h * 0.5 - Math.sin(ang) * 28);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * 28, h * 0.5 + Math.sin(ang) * 28);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.08, metalness: 0.12, alphaTest: 0.08 });

  mountSurfaceDecal('ice_top_sheen_decal', deckMesh, matTopSheenDecal, [L.blockW * 0.78, L.blockD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Tertiary: Front & back frost-fracture decals on inner glacier core
  const matCrackDecal = makeCanvasDecal('mat_ice_crack_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 252, 255, 0.82)';
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.22);
    ctx2d.lineTo(w * 0.42, h * 0.46);
    ctx2d.lineTo(w * 0.36, h * 0.78);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.46);
    ctx2d.lineTo(w * 0.68, h * 0.34);
    ctx2d.lineTo(w * 0.84, h * 0.58);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(160, 236, 255, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, h * 0.34);
    ctx2d.lineTo(w * 0.74, h * 0.16);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.14, metalness: 0.10, alphaTest: 0.08 });

  mountSurfaceDecal('ice_front_crack_decal', coreMesh, matCrackDecal, [L.coreW * 0.68, L.coreH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('ice_back_crack_decal', coreMesh, matCrackDecal, [L.coreW * 0.68, L.coreH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Sockets & Physics Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.blockH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ice_block_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}