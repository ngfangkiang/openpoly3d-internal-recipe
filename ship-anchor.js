// Asset: ship_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Admiralty Ship Anchor with dockside timber plinth, barbed flukes, reversible stock, hemp wrap, chain & harbor lantern.

export const meta = {
  id: 'ship_anchor',
  name: 'Admiralty Ship Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_landmark', 'tether_point', 'customizable_colorway'],
  sceneTags: ['anchor', 'ship', 'maritime', 'nautical', 'harbor', 'fishing', 'dock', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top shackle mooring ring anchor point for crane hooks, chains, or dock lines',
    slot_1: 'Right dock plinth side slot for buoys, tackle buckets, or small nautical props',
    interior_socket: 'Base timber plinth deck mount for coiled rope or harbor scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'weathered_bronze', 'coral_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hasTimberStock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChainAndLantern: {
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
      label: 'Harbor Admiralty Anchor',
      values: { colorway: 'forged_iron', accentColor: '', anchorHeight: 1.55, hasTimberStock: true, hasChainAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Skiff Iron Anchor',
      values: { colorway: 'forged_iron', accentColor: '', anchorHeight: 1.15, hasTimberStock: false, hasChainAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Galleon Brass Anchor',
      values: { colorway: 'weathered_bronze', accentColor: '', anchorHeight: 2.05, hasTimberStock: true, hasChainAndLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lighthouse Night Anchor',
      values: { colorway: 'weathered_bronze', accentColor: '#FF9E2C', anchorHeight: 1.60, hasTimberStock: true, hasChainAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunken Coral Relic',
      values: { colorway: 'coral_relic', accentColor: '#00E5FF', anchorHeight: 1.45, hasTimberStock: false, hasChainAndLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_wooden_bollard',
    'coiled_mooring_rope',
    'brass_ship_lantern',
    'weathered_dock_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'weathered_bronze', 'coral_relic'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.15, 2.05, 1.55);
  const hasTimberStock = options.hasTimberStock !== undefined ? Boolean(options.hasTimberStock) : true;
  const hasChainAndLantern = options.hasChainAndLantern !== undefined ? Boolean(options.hasChainAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, hasTimberStock, hasChainAndLantern, nightMode, scale: scaleVal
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
    forged_iron: {
      iron: '#3A424D',
      brass: '#D4A24C',
      wood: '#8A5E38',
      plinthWood: '#6E492A',
      rope: '#C8A979',
      stone: '#8B949E',
      glow: '#FF9E2C'
    },
    weathered_bronze: {
      iron: '#5A4A3A',
      brass: '#E2B454',
      wood: '#7A4E2D',
      plinthWood: '#5E3B22',
      rope: '#D4B888',
      stone: '#7C8B84',
      glow: '#FFAE38'
    },
    coral_relic: {
      iron: '#3D5558',
      brass: '#B89D5A',
      wood: '#5A554A',
      plinthWood: '#49463E',
      rope: '#A9A28A',
      stone: '#C97B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = anchorHeight * S;
  const plinthW = 0.88 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.72 * S;
  const crownY = plinthH + 0.095 * S;
  const shankTopY = plinthH + H * 0.78;
  const stockY = plinthH + H * 0.64;
  const headEyeY = shankTopY + 0.055 * S;
  const rShankBot = 0.088 * S;
  const rShankMid = 0.068 * S;
  const rShankTop = 0.058 * S;
  const armSpanX = Math.max(0.44 * S, H * 0.31);
  const armTipY = crownY + H * 0.25;
  const stockHalfZ = Math.max(0.42 * S, H * 0.30);
  const rRing = 0.115 * S;
  const rRingTube = 0.024 * S;

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD,
    crownY, shankTopY, stockY, headEyeY,
    rShankBot, rShankMid, rShankTop,
    armSpanX, armTipY, stockHalfZ, rRing, rRingTube,
    hasTimberStock, hasChainAndLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matIron = makeMat('mat_anchor_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weather
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_stock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matPlinthWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinthWood, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weather
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBarnacle = makeMat('mat_barnacle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_stock_wood) matByName.mat_stock_wood.color.set(p.wood);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinthWood);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_barnacle_stone) matByName.mat_barnacle_stone.color.set(p.stone);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.50);
    }
  });

  // 1. Dockside Timber Plinth & Iron Cradle Chocks
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.94);
  const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matPlinthWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, 0.26 * S, 0.014 * S, 2, 2.5, 0.88));
  const chockMesh = makeMesh('crown_cradle_chock', chockGeo, matWood);
  chockMesh.position.set(0, L.plinthH + 0.028 * S, 0);
  animGroup.add(chockMesh);
  chockGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matIron);
      cleat.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.008 * S, sz * (L.plinthD * 0.40));
      animGroup.add(cleat);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.026 * S, sz * (L.plinthD * 0.40));
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();

  const matPierDecal = makeCanvasDecal('mat_pier_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('plinth_front_stencil', plinthMesh, matPierDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Forged Crown Boss & Tapered Octagonal Shank
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.075 * S],
    [0.068 * S, -0.072 * S],
    [0.118 * S, -0.032 * S],
    [0.128 * S, 0.015 * S],
    [0.105 * S, 0.072 * S],
    [0.082 * S, 0.105 * S],
    [0, 0.108 * S]
  ], lodSeg(14, 10)));
  const crownMesh = markNamedPart(makeMesh('anchor_crown', crownGeo, matIron));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.crownY + 0.04 * S, 0],
      [0, L.crownY + (L.shankTopY - L.crownY) * 0.45, 0],
      [0, L.stockY, 0],
      [0, L.shankTopY, 0]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.rShankBot * 1.12, scaleY: L.rShankBot * 1.04 },
      { t: 0.45, profile: 'rect', scaleX: L.rShankMid * 1.06, scaleY: L.rShankMid * 1.02 },
      { t: 0.80, profile: 'rect', scaleX: L.rShankTop * 1.05, scaleY: L.rShankTop * 1.05 },
      { t: 1.0, profile: 'rect', scaleX: L.rShankTop * 1.24, scaleY: L.rShankTop * 1.18 }
    ],
    { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  ));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  animGroup.add(shankMesh);
  shankGeo.dispose();

  // Shank Collar Band & Brass Medallion Crest (Front + Rear)
  const collarY = L.crownY + (L.stockY - L.crownY) * 0.48;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShankMid * 2.55, 0.115 * S, L.rShankMid * 2.55, 0.014 * S, 2, 2.5));
  const collarMesh = markNamedPart(makeMesh('shank_collar_band', collarGeo, matBrass));
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_admiralty_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B333E',
      primaryColor: '#E2B454',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('shank_front_crest', collarMesh, matCrestDecal, [0.092 * S, 0.092 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('shank_rear_crest', collarMesh, matCrestDecal, [0.092 * S, 0.092 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Compact beacon gem on collar when lantern is absent so nightMode always responds cleanly
  if (!L.hasChainAndLantern) {
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('beacon_core', gemGeo, matGlow, false));
    gemMesh.position.set(0, collarY + 0.078 * S, L.rShankMid * 1.18);
    animGroup.add(gemMesh);
    gemGeo.dispose();
  }

  // 3. Sweeping Curved Twin Arms & Barbed Flukes (+/-X)
  const flukePts = [
    [0, 0.155 * S],
    [0.105 * S, -0.025 * S],
    [0.068 * S, -0.105 * S],
    [0, -0.068 * S],
    [-0.068 * S, -0.105 * S],
    [-0.105 * S, -0.025 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.042 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.165 * S, 0.062 * S, 0.008 * S, 1, 2.5, 0.72));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.04 * S, L.crownY - 0.005 * S, 0],
      [sx * L.armSpanX * 0.42, L.crownY + 0.028 * S, 0],
      [sx * L.armSpanX * 0.78, L.crownY + (L.armTipY - L.crownY) * 0.42, 0],
      [sx * L.armSpanX, L.armTipY, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts,
      [0.072 * S, 0.064 * S, 0.052 * S, 0.038 * S],
      lodSeg(14, 10),
      8,
      { profile: 'rect', normalHint: [0, 0, 1] }
    ));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const flukeGroup = new THREE.Group();
    flukeGroup.name = `anchor_fluke_${tag}_group`;
    flukeGroup.position.set(sx * (L.armSpanX - 0.005 * S), L.armTipY + 0.012 * S, 0);
    flukeGroup.rotation.z = sx * -0.46;

    const flukeBlade = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIron));
    flukeGroup.add(flukeBlade);

    const flukeRib = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matBrass);
    flukeRib.position.set(0, -0.005 * S, 0);
    flukeGroup.add(flukeRib);

    animGroup.add(flukeGroup);
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // 4. Cross-Stock (Perpendicular along +/-Z)
  if (L.hasTimberStock) {
    const stockBeamGeo = makeRoundedBox(0.082 * S, 0.128 * S, L.stockHalfZ * 2.0, 0.016 * S, 2, smooth, 0.92);
    for (const sx of [-1, 1]) {
      const beam = markNamedPart(makeMesh(`timber_stock_beam_${sx > 0 ? 'l' : 'r'}`, stockBeamGeo, matWood));
      beam.position.set(sx * (L.rShankTop * 0.92 + 0.022 * S), L.stockY, 0);
      animGroup.add(beam);
    }
    stockBeamGeo.dispose();

    const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.225 * S, 0.146 * S, 0.044 * S, 0.009 * S, 2, 2.6));
    for (const [idx, zFrac] of [-0.82, -0.34, 0.34, 0.82].entries()) {
      const hoop = makeMesh(`stock_hoop_${idx + 1}`, hoopGeo, matIron);
      hoop.position.set(0, L.stockY, zFrac * L.stockHalfZ);
      animGroup.add(hoop);

      for (const sx of [-1, 1]) {
        const stud = makeMesh(`stock_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        stud.position.set(sx * 0.114 * S, L.stockY, zFrac * L.stockHalfZ);
        animGroup.add(stud);
      }
    }
    hoopGeo.dispose();
  } else {
    const barPts = [
      [0, L.stockY, -L.stockHalfZ],
      [0, L.stockY, -L.stockHalfZ * 0.45],
      [0, L.stockY, L.stockHalfZ * 0.45],
      [0, L.stockY - 0.032 * S, L.stockHalfZ * 0.86],
      [0, L.stockY - 0.075 * S, L.stockHalfZ]
    ];
    const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, [0.032 * S, 0.042 * S, 0.042 * S, 0.034 * S, 0.030 * S], lodSeg(14, 10), 8));
    const barMesh = markNamedPart(makeMesh('iron_stock_bar', barGeo, matIron));
    animGroup.add(barMesh);
    barGeo.dispose();

    const endBallGeo = makeLatheProfile([
      [0, -0.056 * S],
      [0.048 * S, -0.034 * S],
      [0.058 * S, 0],
      [0.048 * S, 0.034 * S],
      [0, 0.056 * S]
    ], lodSeg(12, 8));
    const ballBack = makeMesh('stock_ball_rear', endBallGeo, matBrass);
    ballBack.position.set(0, L.stockY, -L.stockHalfZ);
    animGroup.add(ballBack);
    const ballFront = makeMesh('stock_ball_front', endBallGeo, matBrass);
    ballFront.position.set(0, L.stockY - 0.075 * S, L.stockHalfZ);
    animGroup.add(ballFront);
    endBallGeo.dispose();

    const stockBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.13 * S, 0.16 * S, 0.016 * S, 2, 2.5));
    const stockBoss = makeMesh('iron_stock_collar', stockBossGeo, matIron);
    stockBoss.position.set(0, L.stockY, 0);
    animGroup.add(stockBoss);
    stockBossGeo.dispose();
  }

  // 5. Head Eye Clevis, Transverse Bolt & Heavy Mooring Shackle Ring
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.125 * S, 0.128 * S, 0.024 * S, 2, 2.6));
  const clevisMesh = markNamedPart(makeMesh('anchor_head_clevis', clevisGeo, matIron));
  clevisMesh.position.set(0, L.headEyeY - 0.015 * S, 0);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.165 * S, 8);
  const pinMesh = makeMesh('shackle_pin', pinGeo, matBrass);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.headEyeY + 0.008 * S, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, lodSeg(10, 8), lodSeg(22, 16));
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matBrass));
  ringMesh.position.set(0, L.headEyeY + L.rRing * 0.86, 0);
  ringMesh.rotation.y = 0.22;
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // 6. Coiled Hemp Mooring Rope Wrap around Upper Shank
  const ropePts = [];
  const ropeTurns = 3.5;
  const ropeSamples = 28;
  const ropeY0 = L.stockY - 0.19 * S;
  const ropeY1 = L.stockY - 0.075 * S;
  for (let i = 0; i <= ropeSamples; i++) {
    const t = i / ropeSamples;
    const ang = t * Math.PI * 2 * ropeTurns;
    const rad = L.rShankMid * 1.42 + Math.sin(t * Math.PI) * 0.010 * S;
    ropePts.push([
      Math.cos(ang) * rad,
      ropeY0 + (ropeY1 - ropeY0) * t,
      Math.sin(ang) * rad
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.022 * S, lodSeg(32, 22), 7);
  const ropeMesh = markNamedPart(makeMesh('shank_hemp_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 7. Optional Heavy Linked Anchor Chain + Hanging Brass Harbor Lantern + Barnacles
  if (L.hasChainAndLantern) {
    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.0115 * S, 7, 12);
    linkGeo.scale(1.38, 0.86, 1.0);

    const chainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.055 * S, L.headEyeY + L.rRing * 0.42, 0.055 * S),
      new THREE.Vector3(0.16 * S, L.stockY + 0.09 * S, 0.21 * S),
      new THREE.Vector3(0.24 * S, L.stockY - 0.16 * S, 0.26 * S),
      new THREE.Vector3(0.28 * S, L.crownY + 0.22 * S, 0.23 * S),
      new THREE.Vector3(0.29 * S, L.plinthH + 0.042 * S, 0.18 * S),
      new THREE.Vector3(0.20 * S, L.plinthH + 0.032 * S, 0.24 * S),
      new THREE.Vector3(0.08 * S, L.plinthH + 0.032 * S, 0.22 * S)
    ]);

    const linkCount = 18;
    const tangent = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion();
    const rollQuat = new THREE.Quaternion();

    for (let i = 0; i < linkCount; i++) {
      const u = i / (linkCount - 1);
      const pt = chainCurve.getPoint(u);
      chainCurve.getTangent(u, tangent).normalize();
      const link = makeMesh(`anchor_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.copy(pt);
      quat.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tangent);
      rollQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), (i % 2) * (Math.PI * 0.5) + 0.15);
      link.quaternion.copy(quat).multiply(rollQuat);
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Hanging Brass Harbor Lantern on Front Stock Arm (+Z)
    const hookZ = L.stockHalfZ * 0.78;
    const hookY = L.stockY - 0.062 * S;
    const lanternTopY = hookY - 0.095 * S;
    const lanternMidY = lanternTopY - 0.105 * S;
    const lanternBotY = lanternMidY - 0.095 * S;
    const lanternX = -0.02 * S;

    makeStrutBetween('lantern_hanger_rod', [lanternX, hookY + 0.025 * S, hookZ], [lanternX, lanternTopY, hookZ], 0.010 * S, matBrass, {
      embed: 0.012 * S, parent: animGroup
    });

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.055 * S],
      [0.026 * S, 0.048 * S],
      [0.064 * S, 0.020 * S],
      [0.092 * S, -0.008 * S],
      [0.086 * S, -0.024 * S],
      [0, -0.024 * S]
    ], lodSeg(12, 8)));
    const lanternCap = markNamedPart(makeMesh('harbor_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY, hookZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * S],
      [0.072 * S, -0.030 * S],
      [0.088 * S, 0.004 * S],
      [0.076 * S, 0.026 * S],
      [0, 0.026 * S]
    ], lodSeg(12, 8)));
    const lanternBase = makeMesh('harbor_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternBotY, hookZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.072 * S],
      [0.064 * S, -0.068 * S],
      [0.072 * S, 0],
      [0.064 * S, 0.068 * S],
      [0, 0.072 * S]
    ], lodSeg(12, 8));
    const lanternGlass = makeMesh('harbor_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternMidY, hookZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11
    });
    const flameCore = markNamedPart(makeMesh('beacon_core', flameGeo, matGlow, false));
    flameCore.position.set(lanternX, lanternMidY - 0.008 * S, hookZ);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = lanternX + Math.cos(a) * 0.076 * S;
      const gz = hookZ + Math.sin(a) * 0.076 * S;
      makeStrutBetween(
        `lantern_guard_${k + 1}`,
        [gx, lanternBotY + 0.012 * S, gz],
        [gx, lanternTopY - 0.012 * S, gz],
        0.007 * S,
        matBrass,
        { embed: 0.010 * S, parent: animGroup }
      );
    }

    // Subtle Harbor Barnacle / Shell Accents Nestled on Left Crown Crevice
    const barnacleOffsets = [
      [-0.22, 0.018, 0.14, 0.044],
      [-0.27, 0.012, 0.09, 0.032],
      [-0.18, 0.014, 0.19, 0.028]
    ];
    for (let b = 0; b < barnacleOffsets.length; b++) {
      const [bx, by, bz, rB] = barnacleOffsets[b];
      const bGeo = makeFaceted(makeSmoothBlob(rB * S, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.0, seed: 21 + b
      }));
      const bMesh = makeMesh(`harbor_barnacle_${b + 1}`, bGeo, matBarnacle);
      bMesh.position.set(bx * S, L.plinthH + by * S, bz * S);
      bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(bMesh);
      bGeo.dispose();
    }
  }

  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headEyeY + L.rRing * 1.86 + L.rRingTube, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.32, L.plinthH, -L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH, L.plinthD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_anchor_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crownMesh, shankMesh, ringMesh], {
    name: 'col_anchor_body',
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