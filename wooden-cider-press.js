// Asset: wooden_cider_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_cider_press',
  name: 'Wooden Cider Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'rotary_press_crank', 'customizable_colorway'],
  sceneTags: ['farm', 'orchard', 'cider', 'press', 'crafting', 'wood', 'harvest', 'rustic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of slatted oak press basket for apples, pomace, or harvest pickups',
    top_stack: 'Left shoulder of upper oak crosshead beam for small orchard tools or lanterns',
    slot_1: 'Front spout catch zone on floor for cider buckets, jugs, or fermentation kegs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_oak',
      options: ['orchard_oak', 'aged_walnut', 'painted_cider_mill']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slatCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasHarvestCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orchard Oak Cider Press',
      values: { colorway: 'orchard_oak', accentColor: '', slatCount: 12, hasHarvestCluster: true, pressAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Homestead Press',
      values: { colorway: 'aged_walnut', accentColor: '', slatCount: 8, hasHarvestCluster: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cider Mill Press',
      values: { colorway: 'painted_cider_mill', accentColor: '', slatCount: 16, hasHarvestCluster: true, pressAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Autumn Evening Pressing',
      values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', slatCount: 12, hasHarvestCluster: true, pressAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Barn-Red Frame Press',
      values: { colorway: 'painted_cider_mill', accentColor: '#D4A24C', slatCount: 10, hasHarvestCluster: false, pressAmount: 0.5, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'oak_cider_barrel',
    'wooden_apple_crate',
    'brass_orchard_lantern',
    'ceramic_cider_jug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_oak', 'aged_walnut', 'painted_cider_mill'], 'orchard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slatCount = clampInt(options.slatCount, 8, 16, 12);
  const hasHarvestCluster = options.hasHarvestCluster !== undefined ? Boolean(options.hasHarvestCluster) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slatCount, hasHarvestCluster, pressAmount, nightMode, scale: scaleVal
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
    orchard_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      basketWood: '#B5834C',
      iron: '#3A414A',
      brass: '#D4A24C',
      juice: '#D97B1E',
      appleA: '#C93B4B',
      appleB: '#7BA83B',
      glow: '#FF9E2C'
    },
    aged_walnut: {
      wood: '#6A4730',
      darkWood: '#462D1D',
      basketWood: '#8A5E3B',
      iron: '#2F353E',
      brass: '#C99642',
      juice: '#C46816',
      appleA: '#B8323F',
      appleB: '#C89E32',
      glow: '#FFAA3B'
    },
    painted_cider_mill: {
      wood: '#9E3A36',
      darkWood: '#5D3A24',
      basketWood: '#B98A54',
      iron: '#343B44',
      brass: '#E0B24C',
      juice: '#E38824',
      appleA: '#D6414E',
      appleB: '#66A340',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const footH = 0.042 * S;
  const legW = 0.082 * S;
  const tableW = 0.84 * S;
  const tableD = 0.62 * S;
  const tableH = 0.076 * S;
  const tableY = 0.56 * S;
  const tableTopY = tableY + tableH * 0.5;
  const legX = tableW * 0.5 - legW * 0.65;
  const legZ = tableD * 0.5 - legW * 0.65;
  const postW = 0.088 * S;
  const postX = tableW * 0.5 - postW * 0.62;
  const crossheadH = 0.108 * S;
  const crossheadY = 1.24 * S;
  const crossheadTopY = crossheadY + crossheadH * 0.5;
  const trayW = 0.58 * S;
  const trayD = 0.54 * S;
  const trayH = 0.082 * S;
  const trayRecessD = 0.052 * S;
  const trayFloorY = tableTopY + trayH - trayRecessD;
  const basketZ = -0.015 * S;
  const rBasket = 0.195 * S;
  const basketH = 0.38 * S;
  const basketTopY = trayFloorY + basketH;
  const staveW = 0.042 * S;
  const staveD = 0.022 * S;
  const rScrew = 0.026 * S;
  const pressTravel = 0.14 * S;
  const platenRestY = basketTopY - 0.026 * S;
  const leverY = crossheadTopY + 0.22 * S;
  const spoutLen = 0.20 * S;
  const spoutTipZ = trayD * 0.5 + spoutLen - 0.02 * S;
  const bucketZ = spoutTipZ + 0.015 * S;
  const rBucketBot = 0.105 * S;
  const rBucketTop = 0.135 * S;
  const bucketH = 0.28 * S;
  const crateW = 0.34 * S;
  const crateH = 0.22 * S;
  const crateD = 0.28 * S;
  const crateX = -(tableW * 0.5 + crateW * 0.5 + 0.065 * S);
  const rApple = 0.042 * S;
  const rLantern = 0.058 * S;

  const L = strictLayout({
    S, smooth, footH, legW, tableW, tableD, tableH, tableY, tableTopY,
    legX, legZ, postW, postX, crossheadH, crossheadY, crossheadTopY,
    trayW, trayD, trayH, trayRecessD, trayFloorY, basketZ,
    rBasket, basketH, basketTopY, staveW, staveD, rScrew,
    pressTravel, platenRestY, leverY, spoutLen, spoutTipZ,
    bucketZ, rBucketBot, rBucketTop, bucketH,
    crateW, crateH, crateD, crateX, rApple, rLantern
  });

  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_press_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBasketWood = makeMat('mat_press_basket_wood', 'wood_natural', {
    color: pal.basketWood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matJuice = makeMat('mat_press_cider_juice', 'primary_surface', {
    color: pal.juice, roughness: 0.12, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.10
  });
  const matAppleA = makeMat('mat_press_apple_red', 'organic_skin', {
    color: pal.appleA, roughness: 0.34, metalness: 0.02, surfaceFinish: 'satin'
  });
  const matAppleB = makeMat('mat_press_apple_green', 'organic_skin', {
    color: pal.appleB, roughness: 0.36, metalness: 0.02, surfaceFinish: 'satin'
  });
  const matGlass = makeMat('mat_press_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_press_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_dark_wood) matByName.mat_press_dark_wood.color.set(p.darkWood);
    if (matByName.mat_press_basket_wood) matByName.mat_press_basket_wood.color.set(p.basketWood);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_cider_juice) matByName.mat_press_cider_juice.color.set(p.juice);
    if (matByName.mat_press_apple_red) matByName.mat_press_apple_red.color.set(p.appleA);
    if (matByName.mat_press_apple_green) matByName.mat_press_apple_green.color.set(p.appleB);
    if (matByName.mat_press_lantern_glow) {
      matByName.mat_press_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_press_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_press_lantern_glow, gHex, 1.55);
    }
  });

  const frameGroup = makeGroup('press_frame_group');
  animGroup.add(frameGroup);

  // 1. Primary Heavy Timber Stand (4 Feet, 4 Legs, Stretchers, Knee Braces, Table Deck)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.24, L.footH, L.legW * 1.24, 0.010 * S, 2, L.smooth));
  const legH = L.tableY - L.footH * 0.5 + 0.02 * S;
  const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.012 * S, 2, L.smooth, 0.94);
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`press_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.legZ);
      frameGroup.add(foot);

      const leg = makeMesh(`press_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * L.legX, L.footH * 0.65 + legH * 0.5, sz * L.legZ);
      frameGroup.add(leg);

      const brace = makeStrutBetween(
        `press_knee_brace_${tag}`,
        [sx * L.legX, L.tableY - 0.20 * S, sz * L.legZ],
        [sx * (L.legX - 0.16 * S), L.tableY - 0.015 * S, sz * L.legZ],
        0.022 * S,
        matDarkWood,
        { embed: 0.018 * S, radialSeg: 8, parent: frameGroup }
      );
      brace.castShadow = true;
    }

    const sideRailGeo = makeRoundedBox(L.legW * 0.72, 0.068 * S, L.legZ * 2.0, 0.009 * S, 2, L.smooth);
    const sideRail = makeMesh(`press_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matDarkWood);
    sideRail.position.set(sx * L.legX, 0.20 * S, 0);
    frameGroup.add(sideRail);
    sideRailGeo.dispose();
  }
  footGeo.dispose();
  legGeo.dispose();

  const rearRailGeo = makeRoundedBox(L.legX * 2.0, 0.072 * S, L.legW * 0.72, 0.009 * S, 2, L.smooth);
  const rearRail = makeMesh('press_rear_rail', rearRailGeo, matDarkWood);
  rearRail.position.set(0, 0.20 * S, -L.legZ);
  frameGroup.add(rearRail);
  rearRailGeo.dispose();

  const tableGeo = makeRoundedBox(L.tableW, L.tableH, L.tableD, 0.014 * S, 2, L.smooth);
  const tableMesh = markNamedPart(makeMesh('press_table_deck', tableGeo, matWood));
  tableMesh.position.set(0, L.tableY, 0);
  frameGroup.add(tableMesh);
  tableGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.tableH + 0.014 * S, 0.065 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`table_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      br.position.set(sx * (L.tableW * 0.5 - 0.022 * S), L.tableY, sz * (L.tableD * 0.5 - 0.022 * S));
      frameGroup.add(br);

      const bolt = makeMesh(`table_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.tableW * 0.5 - 0.024 * S), L.tableY, sz * (L.tableD * 0.5 + 0.012 * S));
      frameGroup.add(bolt);
    }
  }
  cornerBracketGeo.dispose();

  // 2. Twin Upright Gantry Posts & Overhead Crosshead Beam
  const postH = L.crossheadTopY - L.tableY + 0.04 * S;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW * 1.15, 0.012 * S, 2, L.smooth, 0.96);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.048 * S, L.postW * 1.15 + 0.020 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`press_gantry_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.tableY + postH * 0.5 - 0.01 * S, L.basketZ);
    frameGroup.add(post);

    const lowStrap = makeMesh(`post_strap_low_${tag}`, strapGeo, matIron);
    lowStrap.position.set(sx * L.postX, L.tableTopY + 0.04 * S, L.basketZ);
    frameGroup.add(lowStrap);

    const hiStrap = makeMesh(`post_strap_high_${tag}`, strapGeo, matIron);
    hiStrap.position.set(sx * L.postX, L.crossheadY, L.basketZ);
    frameGroup.add(hiStrap);

    const topFinialGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.050 * S, 0.022 * S], [0.028 * S, 0.055 * S], [0, 0.068 * S]
    ], 12);
    const finial = makeMesh(`post_finial_${tag}`, topFinialGeo, matIron);
    finial.position.set(sx * L.postX, L.crossheadTopY + 0.016 * S, L.basketZ);
    frameGroup.add(finial);
    topFinialGeo.dispose();
  }
  postGeo.dispose();
  strapGeo.dispose();

  const crossheadW = L.tableW + 0.08 * S;
  const crossheadGeo = makeRoundedBox(crossheadW, L.crossheadH, 0.145 * S, 0.014 * S, 2, L.smooth);
  const crossheadMesh = markNamedPart(makeMesh('press_crosshead_beam', crossheadGeo, matDarkWood));
  crossheadMesh.position.set(0, L.crossheadY, L.basketZ);
  frameGroup.add(crossheadMesh);
  crossheadGeo.dispose();

  // Front orchard plaque decal & rear cooperage maker stamp (4-view detail)
  const matFrontPlaque = makeCanvasDecal('mat_press_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORCHARD PRESS', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 80, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('press_crosshead_plaque_front', crossheadMesh, matFrontPlaque, [0.34 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const matRearStamp = makeCanvasDecal('mat_press_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E1A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C57B';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EST. 1892', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.16, clipCircle: true });
  mountSurfaceDecal('press_crosshead_stamp_rear', crossheadMesh, matRearStamp, [0.082 * S, 0.082 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  // Central cast-iron threaded bushing collar on crosshead
  const bushingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.068 * S, -0.022 * S], [0.068 * S, 0.0], [0.052 * S, 0.012 * S],
    [0.052 * S, L.crossheadH + 0.018 * S], [0.066 * S, L.crossheadH + 0.026 * S],
    [0.066 * S, L.crossheadH + 0.048 * S], [0, L.crossheadH + 0.048 * S]
  ], 16));
  const bushingMesh = markNamedPart(makeMesh('press_screw_bushing', bushingGeo, matIron));
  bushingMesh.position.set(0, L.crossheadY - L.crossheadH * 0.5, L.basketZ);
  frameGroup.add(bushingMesh);
  bushingGeo.dispose();

  // 3. Recessed Catch Tray, Glossy Cider Pool & Carved Pouring Spout
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.044 * S, L.trayRecessD, 0.012 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('press_catch_tray', trayGeo, matDarkWood));
  trayMesh.position.set(0, L.tableTopY + L.trayH * 0.5 - 0.004 * S, L.basketZ);
  frameGroup.add(trayMesh);
  trayGeo.dispose();

  const poolGeo = makeRoundedBox(L.trayW - 0.105 * S, 0.016 * S, L.trayD - 0.105 * S, 0.006 * S, 1, 2.2);
  const poolMesh = makeMesh('press_cider_pool', poolGeo, matJuice, false);
  poolMesh.position.set(0, L.trayFloorY + 0.008 * S, L.basketZ);
  frameGroup.add(poolMesh);
  poolGeo.dispose();

  const spoutPts = [
    [-0.058 * S, 0.032 * S], [-0.040 * S, 0.032 * S], [-0.034 * S, 0.012 * S],
    [0.034 * S, 0.012 * S], [0.040 * S, 0.032 * S], [0.058 * S, 0.032 * S],
    [0.046 * S, -0.018 * S], [-0.046 * S, -0.018 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, L.spoutLen, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const spoutMesh = markNamedPart(makeMesh('press_pouring_spout', spoutGeo, matDarkWood));
  spoutMesh.position.set(0, L.trayFloorY + 0.006 * S, L.basketZ + L.trayD * 0.5 + L.spoutLen * 0.5 - 0.025 * S);
  spoutMesh.rotation.x = 0.08;
  frameGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutJuiceGeo = makeRoundedBox(0.056 * S, 0.012 * S, L.spoutLen * 0.88, 0.004 * S, 1, 2.0);
  const spoutJuice = makeMesh('press_spout_juice', spoutJuiceGeo, matJuice, false);
  spoutJuice.position.set(0, L.trayFloorY + 0.018 * S, L.basketZ + L.trayD * 0.5 + L.spoutLen * 0.45 - 0.02 * S);
  spoutJuice.rotation.x = 0.08;
  frameGroup.add(spoutJuice);
  spoutJuiceGeo.dispose();

  // 4. Slatted Oak Press Basket, Iron Hoops & Crushed Apple Mash
  const basketGroup = makeGroup('press_basket_group');
  basketGroup.position.set(0, L.trayFloorY, L.basketZ);
  frameGroup.add(basketGroup);

  const staveGeo = makeRoundedBox(L.staveW, L.basketH, L.staveD, 0.006 * S, 2, L.smooth);
  for (let i = 0; i < slatCount; i++) {
    const ang = (i / slatCount) * Math.PI * 2;
    const stave = makeMesh(`basket_stave_${i + 1}`, staveGeo, matBasketWood);
    stave.position.set(Math.sin(ang) * L.rBasket, L.basketH * 0.5 - 0.004 * S, Math.cos(ang) * L.rBasket);
    stave.rotation.y = ang;
    stave.rotation.z = (rand() - 0.5) * 0.035;
    basketGroup.add(stave);
  }
  staveGeo.dispose();

  const rHoop = L.rBasket + L.staveD * 0.5 + 0.006 * S;
  const hoopGeo = new THREE.TorusGeometry(rHoop, 0.012 * S, 8, 28);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hy] of [0.24, 0.76].entries()) {
    const hoop = markNamedPart(makeMesh(`basket_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.basketH * hy, 0);
    basketGroup.add(hoop);

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`basket_hoop_lug_${hIdx + 1}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * (rHoop + 0.008 * S), L.basketH * hy, 0);
      basketGroup.add(lug);
    }
  }
  hoopGeo.dispose();
  lugGeo.dispose();

  // Crushed apple pomace & whole apples inside the basket
  const mashH = L.basketH * (0.74 - pressAmount * 0.24);
  const mashGeo = makeSmoothBlob(L.rBasket * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: mashH / (L.rBasket * 1.4), scaleZ: 1.0, seed: 19
  });
  const mashMesh = markNamedPart(makeMesh('basket_apple_mash', mashGeo, matAppleA));
  mashMesh.position.set(0, mashH * 0.55, 0);
  basketGroup.add(mashMesh);
  mashGeo.dispose();

  const appleGeo = makeSmoothBlob(L.rApple, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 3 });
  const stemGeo = new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.022 * S, 6);
  for (const [aIdx, ax, az, useB] of [
    [1, -0.07, 0.05, false],
    [2, 0.08, 0.04, true],
    [3, -0.03, -0.08, true],
    [4, 0.06, -0.06, false],
    [5, 0.0, 0.01, false]
  ]) {
    const aMat = useB ? matAppleB : matAppleA;
    const ap = makeMesh(`basket_apple_${aIdx}`, appleGeo, aMat);
    ap.position.set(ax * S, mashH * 0.78 + (aIdx % 2) * 0.012 * S, az * S);
    ap.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.4);
    basketGroup.add(ap);
  }

  // 5. Kinematic Pressing Platen (Prismatic Slide) & Rotary Crank Lever + Threaded Screw
  const platenPivot = markNamedPart(mountPivotAtLocal('press_platen_pivot', animGroup, [0, L.platenRestY, L.basketZ], {
    role: 'press_platen',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(platenPivot, 'platen_slide_offset', {
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  const rPlaten = L.rBasket - L.staveD * 0.5 - 0.014 * S;
  const platenGeo = makeLatheProfile([
    [0, -0.024 * S], [rPlaten, -0.024 * S], [rPlaten, 0.016 * S], [rPlaten - 0.008 * S, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const platenMesh = markNamedPart(makeMesh('press_platen_disc', platenGeo, matWood));
  platenOffset.add(platenMesh);
  platenGeo.dispose();

  const bolsterGeo = makeRoundedBox(rPlaten * 1.48, 0.044 * S, 0.072 * S, 0.008 * S, 2, L.smooth);
  const bolsterA = makeMesh('platen_bolster_a', bolsterGeo, matDarkWood);
  bolsterA.position.set(0, 0.042 * S, 0);
  platenOffset.add(bolsterA);
  bolsterGeo.dispose();

  const thrustCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.026 * S], [0.042 * S, 0.044 * S], [0, 0.044 * S]
  ], 14));
  const thrustCup = makeMesh('platen_thrust_cup', thrustCupGeo, matIron);
  thrustCup.position.set(0, 0.058 * S, 0);
  platenOffset.add(thrustCup);
  thrustCupGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.basketZ], {
    role: 'press_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
    rot: [0, pressAmount * Math.PI * 1.5, 0],
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  // Threaded screw rod descends with leverOffset cleanly into platen thrust cup
  const screwLen = L.leverY - L.platenRestY - 0.055 * S;
  const screwPairs = [[0, -screwLen]];
  const threadSteps = 14;
  for (let i = 0; i <= threadSteps; i++) {
    const ty = -screwLen + (i / threadSteps) * screwLen;
    const rOuter = i % 2 === 0 ? L.rScrew * 1.18 : L.rScrew * 0.86;
    screwPairs.push([rOuter, ty]);
  }
  screwPairs.push([0, 0.02 * S]);
  const screwGeo = makeLatheProfile(screwPairs, 14);
  const screwMesh = markNamedPart(makeMesh('press_threaded_screw', screwGeo, matIron));
  leverOffset.add(screwMesh);
  screwGeo.dispose();

  const crankHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [0.052 * S, -0.032 * S], [0.058 * S, 0.0],
    [0.052 * S, 0.042 * S], [0.034 * S, 0.062 * S], [0, 0.068 * S]
  ], 16));
  const crankHub = markNamedPart(makeMesh('press_crank_hub', crankHubGeo, matBrass));
  leverOffset.add(crankHub);
  crankHubGeo.dispose();

  const handleLen = 0.30 * S;
  const handleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, handleLen * 0.45],
    [0.030 * S, handleLen * 0.78], [0.026 * S, handleLen * 0.94], [0, handleLen]
  ], 14);
  const ferruleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.022 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handle = makeMesh(`press_crank_handle_${tag}`, handleGeo, matDarkWood);
    handle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    handle.position.set(sx * 0.032 * S, 0.008 * S, 0);
    leverOffset.add(handle);

    const ferrule = makeMesh(`press_handle_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = Math.PI * 0.5;
    ferrule.position.set(sx * (0.032 * S + handleLen * 0.88), 0.008 * S, 0);
    leverOffset.add(ferrule);
  }
  handleGeo.dispose();
  ferruleGeo.dispose();

  // 6. Asymmetric Brass Orchard Lantern on +X Gantry Post (Day/Night Affordance)
  const lanternX = L.postX + 0.145 * S;
  const lanternTopY = L.crossheadY - 0.055 * S;
  const bracketGeo = makeTaperedTube([
    [L.postX + 0.015 * S, L.crossheadY - 0.12 * S, L.basketZ],
    [L.postX + 0.08 * S, L.crossheadY - 0.045 * S, L.basketZ],
    [lanternX, lanternTopY + 0.02 * S, L.basketZ]
  ], [0.012 * S, 0.010 * S, 0.008 * S], 12, 8);
  const lanternBracket = makeMesh('press_lantern_bracket', bracketGeo, matIron);
  frameGroup.add(lanternBracket);
  bracketGeo.dispose();

  const lanternGroup = makeGroup('press_orchard_lantern');
  lanternGroup.position.set(lanternX, lanternTopY - 0.125 * S, L.basketZ);
  frameGroup.add(lanternGroup);

  const lanternCapGeo = makeLatheProfile([
    [0, 0.085 * S], [L.rLantern * 1.15, 0.085 * S], [L.rLantern * 0.85, 0.118 * S],
    [0.018 * S, 0.135 * S], [0, 0.142 * S]
  ], 12);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rLantern * 0.92, -0.02 * S], [L.rLantern * 1.05, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rLantern * 0.82, 0.006 * S], [L.rLantern * 0.90, 0.048 * S],
    [L.rLantern * 0.80, 0.086 * S], [0, 0.086 * S]
  ], 12);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternGlow, false));
  lanternCore.position.set(0, 0.044 * S, 0);
  lanternGroup.add(lanternCore);
  flameGeo.dispose();

  // 7. Optional Harvest Cluster (Front Cider Bucket + Juice Stream + Side Apple Crate)
  let harvestGroup = null;
  if (hasHarvestCluster) {
    harvestGroup = makeGroup('press_harvest_cluster');
    animGroup.add(harvestGroup);

    // Front oak catch bucket positioned cleanly under pouring spout on y = 0
    const bucketGroup = makeGroup('cider_catch_bucket');
    bucketGroup.position.set(0, 0, L.bucketZ);
    harvestGroup.add(bucketGroup);

    const bucketWallGeo = makeLatheProfile([
      [0, 0], [L.rBucketBot, 0], [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.016 * S, L.bucketH], [L.rBucketBot - 0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const bucketMesh = markNamedPart(makeMesh('cider_bucket_body', bucketWallGeo, matBasketWood));
    bucketGroup.add(bucketMesh);
    bucketWallGeo.dispose();

    for (const [bhIdx, frac] of [0.28, 0.78].entries()) {
      const rBh = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.004 * S;
      const bHoopGeo = new THREE.TorusGeometry(rBh, 0.008 * S, 8, 22);
      const bHoop = makeMesh(`bucket_hoop_${bhIdx + 1}`, bHoopGeo, matIron);
      bHoop.rotation.x = Math.PI * 0.5;
      bHoop.position.set(0, L.bucketH * frac, 0);
      bucketGroup.add(bHoop);
      bHoopGeo.dispose();
    }

    const bucketJuiceY = L.bucketH * (0.42 + pressAmount * 0.36);
    const rJuice = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * (bucketJuiceY / L.bucketH) - 0.016 * S;
    const bJuiceGeo = new THREE.CylinderGeometry(rJuice, rJuice * 0.96, 0.016 * S, 18);
    const bJuice = makeMesh('bucket_cider_liquid', bJuiceGeo, matJuice, false);
    bJuice.position.set(0, bucketJuiceY, 0);
    bucketGroup.add(bJuice);
    bJuiceGeo.dispose();

    // Glossy amber cider stream pouring from spout tip into bucket
    const streamTopY = L.trayFloorY + 0.004 * S;
    const streamGeo = makeTaperedTube([
      [0, streamTopY, L.spoutTipZ - 0.01 * S],
      [0, (streamTopY + bucketJuiceY) * 0.5, L.bucketZ - 0.004 * S],
      [0, bucketJuiceY - 0.01 * S, L.bucketZ]
    ], [0.012 * S, 0.009 * S, 0.014 * S], 10, 8);
    const streamMesh = makeMesh('cider_pour_stream', streamGeo, matJuice, false);
    harvestGroup.add(streamMesh);
    streamGeo.dispose();

    // Side harvest apple crate spaced strictly outside -X press legs on y = 0
    const crateGroup = makeGroup('side_apple_crate');
    crateGroup.position.set(L.crateX, 0, 0.04 * S);
    crateGroup.rotation.y = 0.14;
    harvestGroup.add(crateGroup);

    const crateGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.024 * S, L.crateH * 0.78, 0.008 * S, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('harvest_apple_crate', crateGeo, matWood));
    crateMesh.position.set(0, L.crateH * 0.5, 0);
    crateGroup.add(crateMesh);
    crateGeo.dispose();

    const crateFloorY = L.crateH * 0.24;
    const applePositions = [
      [-0.085, crateFloorY + L.rApple * 0.9, -0.055, false],
      [0.0, crateFloorY + L.rApple * 0.9, -0.055, true],
      [0.085, crateFloorY + L.rApple * 0.9, -0.055, false],
      [-0.080, crateFloorY + L.rApple * 0.9, 0.045, true],
      [0.005, crateFloorY + L.rApple * 0.9, 0.050, false],
      [0.088, crateFloorY + L.rApple * 0.9, 0.042, true],
      [-0.040, crateFloorY + L.rApple * 2.45, -0.005, false],
      [0.045, crateFloorY + L.rApple * 2.45, 0.005, true]
    ];
    for (let i = 0; i < applePositions.length; i++) {
      const [ax, ay, az, useB] = applePositions[i];
      const ap = makeMesh(`crate_apple_${i + 1}`, appleGeo, useB ? matAppleB : matAppleA);
      ap.position.set(ax * S, ay, az * S);
      ap.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
      crateGroup.add(ap);

      const st = makeMesh(`crate_apple_stem_${i + 1}`, stemGeo, matDarkWood);
      st.position.set(ax * S, ay + L.rApple * 0.92, az * S);
      st.rotation.z = 0.22;
      crateGroup.add(st);
    }
  }

  boltGeo.dispose();
  appleGeo.dispose();
  stemGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + L.basketH * 0.45, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.postX * 0.55, L.crossheadTopY, L.basketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasHarvestCluster ? L.bucketH : 0, L.bucketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(frameGroup, {
    name: 'col_press_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (harvestGroup) {
    addAutoCollider(harvestGroup, {
      name: 'col_harvest_cluster',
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