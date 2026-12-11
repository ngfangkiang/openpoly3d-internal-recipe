// Asset: heavy_ship_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Admiralty forged-iron heavy ship anchor on a timber harbor cradle with articulated shackle ring,
// optional catenary anchor chain + coiled hawser rope, and asymmetric hanging brass harbor lantern.

export const meta = {
  id: 'heavy_ship_anchor',
  name: 'Heavy Ship Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_landmark', 'night_lantern_glow', 'customizable_colorway'],
  sceneTags: ['anchor', 'ship', 'nautical', 'harbor', 'fishing', 'maritime', 'iron', 'dock', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the articulated mooring ring for attaching crane hooks, ropes, or buoys',
    slot_1: 'Starboard timber cradle deck spot for small harbor props, lanterns, or tackle boxes',
    slot_2: 'Port stock collar lug for rigging lines or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'gilded_admiralty', 'barnacle_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.6,
      min: 1.2,
      max: 2.0,
      step: 0.1
    },
    hasRopeAndChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHarborLantern: {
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
      label: 'Harbor Cast-Iron Anchor',
      values: { colorway: 'cast_iron', accentColor: '', anchorHeight: 1.6, hasRopeAndChain: true, hasHarborLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Salvaged Anchor',
      values: { colorway: 'barnacle_relic', accentColor: '', anchorHeight: 1.2, hasRopeAndChain: false, hasHarborLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Admiralty Flagship Anchor',
      values: { colorway: 'gilded_admiralty', accentColor: '', anchorHeight: 2.0, hasRopeAndChain: true, hasHarborLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Beacon Anchor',
      values: { colorway: 'gilded_admiralty', accentColor: '#FF9E2C', anchorHeight: 1.7, hasRopeAndChain: true, hasHarborLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Weathered Sea-Relic Anchor',
      values: { colorway: 'barnacle_relic', accentColor: '#00E5FF', anchorHeight: 1.8, hasRopeAndChain: true, hasHarborLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_harbor_bollard',
    'coiled_maritime_rope',
    'brass_pier_lantern',
    'weathered_fishing_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'gilded_admiralty', 'barnacle_relic'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.2, 2.0, 1.6);
  const hasRopeAndChain = options.hasRopeAndChain !== undefined ? Boolean(options.hasRopeAndChain) : true;
  const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, hasRopeAndChain, hasHarborLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cast_iron: {
      iron: '#3A414A', ironDark: '#2A3038', brass: '#D4A24C',
      wood: '#8A5D36', plinthWood: '#6E4726', rope: '#C8A97E',
      glass: '#A8E0F5', glow: '#FF9E2C'
    },
    gilded_admiralty: {
      iron: '#2E3B4E', ironDark: '#1F2836', brass: '#E6B84C',
      wood: '#6B3A26', plinthWood: '#4E2B1C', rope: '#D6BE96',
      glass: '#B8ECFF', glow: '#FFB84D'
    },
    barnacle_relic: {
      iron: '#455A55', ironDark: '#2E3D3A', brass: '#B68A52',
      wood: '#7E7262', plinthWood: '#5D5347', rope: '#B5A386',
      glass: '#8FD8D0', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const anchorH = anchorHeight * S;
  const plinthW = 1.18 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.68 * S;
  const chockH = 0.08 * S;
  const crownY = plinthH + chockH + 0.045 * S;
  const shankBotY = crownY;
  const shankTopY = plinthH + anchorH * 0.85;
  const stockY = shankTopY - 0.14 * S;
  const stockHalfW = 0.56 * S;
  const stockH = 0.11 * S;
  const stockD = 0.12 * S;
  const eyeY = shankTopY + 0.045 * S;
  const armSpanX = 0.49 * S;
  const flukeY = crownY + (stockY - crownY) * 0.42;
  const rShankBot = 0.078 * S;
  const rShankTop = 0.056 * S;
  const rArmBase = 0.064 * S;
  const rArmTip = 0.044 * S;
  const rRing = 0.105 * S;
  const rRingTube = 0.021 * S;
  const rChainTube = 0.011 * S;
  const rRopeTube = 0.026 * S;
  const rLantern = 0.064 * S;

  const L = strictLayout({
    S, anchorH, plinthW, plinthH, plinthD, chockH,
    crownY, shankBotY, shankTopY, stockY, stockHalfW, stockH, stockD,
    eyeY, armSpanX, flukeY,
    rShankBot, rShankTop, rArmBase, rArmTip, rRing, rRingTube, rChainTube, rRopeTube, rLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matIron = makeMat('mat_anchor_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_anchor_iron_dark', 'secondary_trim', {
    color: pal.ironDark, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_stock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPlinthWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinthWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_hawser_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_iron_dark) matByName.mat_anchor_iron_dark.color.set(p.ironDark);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_stock_wood) matByName.mat_stock_wood.color.set(p.wood);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinthWood);
    if (matByName.mat_hawser_rope) matByName.mat_hawser_rope.color.set(p.rope);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  // 1. Timber Harbor Cradle Plinth & Chocks (y = 0 grounded)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('harbor_plinth_base', plinthGeo, matPlinthWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.plinthH + 0.014 * S, L.plinthD + 0.018 * S, 0.012 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`plinth_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIronDark);
    strap.position.set(sx * (L.plinthW * 0.36), L.plinthH * 0.5 + 0.002 * S, 0);
    animGroup.add(strap);
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.36), L.plinthH * 0.56, sz * (L.plinthD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.chockH + 0.016 * S, 0.13 * S, 0.014 * S, 2, smoothVal, 0.88));
  for (const sz of [-1, 1]) {
    const chock = makeMesh(`cradle_chock_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWood);
    chock.position.set(0, L.plinthH + L.chockH * 0.5 - 0.008 * S, sz * 0.115 * S);
    chock.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(chock);
  }
  chockGeo.dispose();

  // 2. Forged Crown Boss & Tapered Admiralty Shank
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.17 * S, 0.21 * S, 0.045 * S, 2, 2.2, 0.86));
  const crownMesh = markNamedPart(makeMesh('anchor_crown', crownGeo, matIron));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownFootGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.45, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
  const crownFoot = makeMesh('anchor_crown_shoe', crownFootGeo, matIronDark);
  crownFoot.position.set(0, L.plinthH + 0.042 * S, 0);
  animGroup.add(crownFoot);
  crownFootGeo.dispose();

  const shankLen = L.shankTopY - L.shankBotY;
  const shankPairs = [
    [0, 0],
    [L.rShankBot * 1.18, 0],
    [L.rShankBot * 1.12, shankLen * 0.06],
    [L.rShankBot * 0.96, shankLen * 0.16],
    [L.rShankBot * 1.04, shankLen * 0.22],
    [L.rShankBot * 0.90, shankLen * 0.28],
    [L.rShankTop * 1.12, shankLen * 0.65],
    [L.rShankTop * 1.04, shankLen * 0.84],
    [L.rShankTop * 1.24, shankLen * 0.94],
    [L.rShankTop * 1.16, shankLen],
    [0, shankLen]
  ];
  const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile(shankPairs, 10, [1.0, 1.0, 0.88], 42));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  shankMesh.position.set(0, L.shankBotY, 0);
  animGroup.add(shankMesh);
  shankGeo.dispose();

  // Front Maritime Crest Medallion + Rear Forged Inspection Plate (front_34 & back_34 polish)
  const crestBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.022 * S], [0.082 * S, 0.032 * S], [0, 0.032 * S]
  ], 16));
  const crestBossY = L.shankBotY + shankLen * 0.42;
  const crestBossF = markNamedPart(makeMesh('shank_crest_boss_front', crestBossGeo, matBrass));
  crestBossF.rotation.x = Math.PI * 0.5;
  crestBossF.position.set(0, crestBossY, L.rShankBot * 0.68);
  animGroup.add(crestBossF);

  const crestBossB = makeMesh('shank_crest_boss_back', crestBossGeo, matIronDark);
  crestBossB.rotation.x = -Math.PI * 0.5;
  crestBossB.position.set(0, crestBossY, -L.rShankBot * 0.68);
  animGroup.add(crestBossB);
  crestBossGeo.dispose();

  const matAnchorCrest = makeCanvasDecal('mat_anchor_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#26313E', primaryColor: '#E6B84C', accentColor: '#FFF2CC'
    });
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO. 1884', w * 0.5, h * 0.88, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });
  mountSurfaceDecal('anchor_crest_medallion', crestBossF, matAnchorCrest, [0.145 * S, 0.145 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Curved Admiralty Arms & Broad Spade Flukes (Left +X & Right -X)
  const flukePts = [
    [0, 0.175 * S],
    [0.098 * S, 0.020 * S],
    [0.128 * S, -0.095 * S],
    [0, -0.052 * S],
    [-0.128 * S, -0.095 * S],
    [-0.098 * S, 0.020 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.044 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.17 * S, 0.062 * S, 0.008 * S, 2, 2.4, 0.72));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [0, L.crownY, 0],
      [sx * L.armSpanX * 0.34, L.crownY + 0.015 * S, 0],
      [sx * L.armSpanX * 0.68, L.crownY + (L.flukeY - L.crownY) * 0.30, 0],
      [sx * L.armSpanX * 0.90, L.crownY + (L.flukeY - L.crownY) * 0.68, 0],
      [sx * L.armSpanX, L.flukeY, 0]
    ];
    const armRadii = [L.rArmBase, L.rArmBase * 0.96, L.rArmBase * 0.88, L.rArmTip * 1.12, L.rArmTip];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, 16, 10, {
      profile: 'rect', squareness: 0.35, capEnds: true
    }));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const flukeHost = new THREE.Group();
    flukeHost.name = `fluke_mount_${tag}`;
    flukeHost.position.set(sx * L.armSpanX, L.flukeY, 0);
    flukeHost.rotation.z = -sx * 0.28;
    flukeHost.rotation.y = sx * 0.5 * Math.PI;
    animGroup.add(flukeHost);

    const flukeMesh = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIronDark));
    flukeMesh.position.set(0, 0.035 * S, 0);
    flukeHost.add(flukeMesh);

    const rib = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matIron);
    rib.position.set(0, 0.025 * S, 0);
    flukeHost.add(rib);

    for (const sz of [-1, 1]) {
      const stud = makeMesh(`fluke_stud_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(0, -0.015 * S, sz * 0.034 * S);
      flukeHost.add(stud);
    }
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // 4. Heavy Timber-Bound Admiralty Stock & Forged Clamping Hoops
  const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockHalfW * 2.0, L.stockH, L.stockD, 0.018 * S, 2, smoothVal, 0.90));
  const stockMesh = markNamedPart(makeMesh('anchor_timber_stock', stockGeo, matWood));
  stockMesh.position.set(0, L.stockY, 0);
  animGroup.add(stockMesh);
  stockGeo.dispose();

  const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.stockH + 0.036 * S, L.stockD + 0.036 * S, 0.016 * S, 2, 2.5));
  const stockCollar = markNamedPart(makeMesh('anchor_stock_collar', stockCollarGeo, matIronDark));
  stockCollar.position.set(0, L.stockY, 0);
  animGroup.add(stockCollar);
  stockCollarGeo.dispose();

  const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.stockH + 0.018 * S, L.stockD + 0.018 * S, 0.008 * S, 2, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.stockH + 0.008 * S, L.stockD + 0.008 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [hIdx, frac] of [[1, 0.42], [2, 0.78]]) {
      const hx = sx * L.stockHalfW * frac;
      const hoop = makeMesh(`stock_hoop_${tag}_${hIdx}`, hoopGeo, matIron);
      hoop.position.set(hx, L.stockY, 0);
      animGroup.add(hoop);
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`stock_bolt_${tag}_${hIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bolt.position.set(hx, L.stockY, sz * (L.stockD * 0.5 + 0.012 * S));
        animGroup.add(bolt);
      }
    }
    const endCap = makeMesh(`stock_endcap_${tag}`, capGeo, matBrass);
    endCap.position.set(sx * (L.stockHalfW - 0.004 * S), L.stockY, 0);
    animGroup.add(endCap);
  }
  hoopGeo.dispose();
  capGeo.dispose();

  // 5. Shank Eye, Clevis Pin & Articulated Shackle Ring (Zeroed Rest Pose)
  const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.095 * S, 0.026 * S, 2, 2.2));
  const eyeMesh = markNamedPart(makeMesh('anchor_shank_eye', eyeGeo, matIron));
  eyeMesh.position.set(0, L.eyeY, 0);
  animGroup.add(eyeMesh);
  eyeGeo.dispose();

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S], [0.024 * S, -0.072 * S], [0.024 * S, -0.056 * S],
    [0.017 * S, -0.056 * S], [0.017 * S, 0.056 * S],
    [0.026 * S, 0.056 * S], [0.026 * S, 0.074 * S], [0, 0.074 * S]
  ], 10));
  const pinMesh = makeMesh('shackle_clevis_pin', pinGeo, matBrass);
  pinMesh.rotation.x = Math.PI * 0.5;
  pinMesh.position.set(0, L.eyeY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.eyeY, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 45], z: [-35, 35] }
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_rest_offset', { rot: [0.10, 0, -0.08] });

  const shackleBowPts = [
    [0, -0.01 * S, -0.056 * S],
    [0, 0.068 * S, -0.062 * S],
    [0, 0.118 * S, -0.032 * S],
    [0, 0.132 * S, 0],
    [0, 0.118 * S, 0.032 * S],
    [0, 0.068 * S, 0.062 * S],
    [0, -0.01 * S, 0.056 * S]
  ];
  const shackleBowGeo = bakeConvexEdgeHighlight(makeTaperedTube(shackleBowPts, 0.018 * S, 14, 8, { capEnds: true }));
  const shackleBow = markNamedPart(makeMesh('anchor_shackle_bow', shackleBowGeo, matIronDark));
  shackleOffset.add(shackleBow);
  shackleBowGeo.dispose();

  const ringPts = [];
  const ringSeg = 18;
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rRing, 0.125 * S + L.rRing + Math.sin(a) * L.rRing, 0]);
  }
  const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 24, 10, { closed: true }));
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  shackleOffset.add(ringMesh);
  ringGeo.dispose();

  // 6. Optional Structure: Interlocking Catenary Chain & Coiled Hemp Hawser Rope
  if (hasRopeAndChain) {
    const lugPos = [0.105 * S, L.stockY - L.stockH * 0.48, 0.048 * S];
    const padPos = [0.36 * S, L.plinthH + 0.024 * S, 0.175 * S];
    const midPos = [0.28 * S, L.crownY + (L.stockY - L.crownY) * 0.36, 0.165 * S];

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.048 * S, 0.012 * S, 2, 2.4));
    const stockLug = makeMesh('chain_stock_lug', lugGeo, matBrass);
    stockLug.position.set(lugPos[0], lugPos[1] + 0.014 * S, lugPos[2]);
    animGroup.add(stockLug);

    const deckPad = makeMesh('chain_deck_padeye', lugGeo, matBrass);
    deckPad.position.set(padPos[0], L.plinthH + 0.014 * S, padPos[2]);
    animGroup.add(deckPad);
    lugGeo.dispose();

    const evalQuad = (t) => {
      const omt = 1 - t;
      return [
        omt * omt * lugPos[0] + 2 * omt * t * midPos[0] + t * t * padPos[0],
        omt * omt * lugPos[1] + 2 * omt * t * midPos[1] + t * t * padPos[1],
        omt * omt * lugPos[2] + 2 * omt * t * midPos[2] + t * t * padPos[2]
      ];
    };

    const linkHalfL = 0.048 * S;
    const linkHalfW = 0.024 * S;
    const linkPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      linkPts.push([ca * linkHalfW, sa * linkHalfL, 0]);
    }
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, L.rChainTube, 14, 7, { closed: true }));

    const approxLen = Math.hypot(padPos[0] - lugPos[0], padPos[1] - lugPos[1], padPos[2] - lugPos[2]) * 1.12;
    const linkCount = Math.max(8, Math.round(approxLen / (linkHalfL * 1.32)));
    const upAxis = new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const qRoll = new THREE.Quaternion();

    for (let i = 0; i < linkCount; i++) {
      const t = (i + 0.5) / linkCount;
      const p0 = evalQuad(Math.max(0, t - 0.03));
      const p1 = evalQuad(Math.min(1, t + 0.03));
      const pc = evalQuad(t);
      tangent.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
      qAlign.setFromUnitVectors(upAxis, tangent);
      qRoll.setFromAxisAngle(upAxis, (i % 2) * (Math.PI * 0.5));
      const linkMesh = makeMesh(`anchor_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIronDark : matIron);
      linkMesh.position.set(pc[0], pc[1], pc[2]);
      linkMesh.quaternion.copy(qAlign).multiply(qRoll);
      animGroup.add(linkMesh);
    }
    linkGeo.dispose();

    // Coiled Hemp Hawser Rope resting flat on port-front plinth deck
    const coilCenterX = 0.38 * S;
    const coilCenterZ = 0.18 * S;
    for (let layer = 0; layer < 3; layer++) {
      const rCoil = (0.145 - layer * 0.022) * S;
      const coilY = L.plinthH + L.rRopeTube * (0.78 + layer * 1.35);
      const coilPts = [];
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        coilPts.push([coilCenterX + Math.cos(a) * rCoil, coilY, coilCenterZ + Math.sin(a) * rCoil * 0.88]);
      }
      const coilGeo = makeTaperedTube(coilPts, L.rRopeTube, 20, 8, { closed: true });
      const coilMesh = markNamedPart(makeMesh(`hawser_rope_coil_${layer + 1}`, coilGeo, matRope));
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
  }

  // 7. Optional Structure: Asymmetric Hanging Brass Harbor Lantern (Starboard Stock Arm)
  if (hasHarborLantern) {
    const hookX = -L.stockHalfW * 0.72;
    const hookTopY = L.stockY - L.stockH * 0.42;
    const lanternTopY = hookTopY - 0.075 * S;
    const lanternH = 0.175 * S;
    const lanternBotY = lanternTopY - lanternH;

    const hookPts = [
      [hookX, hookTopY + 0.025 * S, 0],
      [hookX, hookTopY - 0.032 * S, 0],
      [hookX - 0.020 * S, hookTopY - 0.056 * S, 0],
      [hookX + 0.012 * S, hookTopY - 0.068 * S, 0]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, 0.011 * S, 10, 7, { capEnds: true }));
    const hookMesh = makeMesh('lantern_stock_hook', hookGeo, matIronDark);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const bailStrut = makeStrutBetween('lantern_bail_link', [hookX, hookTopY - 0.048 * S, 0], [hookX, lanternTopY + 0.010 * S, 0], 0.008 * S, matBrass, {
      embed: 0.010 * S, parent: animGroup
    });
    markNamedPart(bailStrut);

    const capPairs = [
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.05, 0.018 * S],
      [L.rLantern * 0.56, 0.046 * S], [L.rLantern * 0.34, 0.064 * S], [0, 0.072 * S]
    ];
    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPairs, 8));
    const lCap = markNamedPart(makeMesh('harbor_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(hookX, lanternTopY - 0.036 * S, 0);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBasePairs = [
      [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.12, 0.022 * S],
      [L.rLantern * 0.98, 0.042 * S], [0, 0.042 * S]
    ];
    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(lBasePairs, 8));
    const lBase = makeMesh('harbor_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(hookX, lanternBotY, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const glassPairs = [
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.88, lanternH * 0.32],
      [L.rLantern * 0.74, lanternH * 0.62], [0, lanternH * 0.62]
    ];
    const lGlassGeo = makeLatheProfile(glassPairs, 12);
    const lGlass = markNamedPart(makeMesh('harbor_lantern_glass', lGlassGeo, matGlass, false));
    lGlass.position.set(hookX, lanternBotY + 0.036 * S, 0);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.38, 0));
    const flameMesh = markNamedPart(makeMesh('harbor_lantern_flame', flameGeo, matFlame, false));
    flameMesh.scale.set(0.85, 1.45, 0.85);
    flameMesh.position.set(hookX, lanternBotY + 0.036 * S + lanternH * 0.30, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ga = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = hookX + Math.cos(ga) * L.rLantern * 0.94;
      const gz = Math.sin(ga) * L.rLantern * 0.94;
      makeStrutBetween(`lantern_guard_${g + 1}`, [gx, lanternBotY + 0.028 * S, gz], [gx, lanternTopY - 0.024 * S, gz], 0.006 * S, matBrass, {
        embed: 0.008 * S, parent: animGroup
      });
    }
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', shackleOffset, [0, 0.125 * S + L.rRing * 2.0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, L.plinthH, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.stockHalfW * 0.72, L.stockY + L.stockH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_anchor_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_anchor_plinth',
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