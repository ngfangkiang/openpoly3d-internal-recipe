// Asset: wild_west_hitching_post | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl-chibi Wild West hitching post with iron rings, branded plaque, optional brass lantern, lasso, and water bucket.

export const meta = {
  id: 'wild_west_hitching_post',
  name: 'Wild West Hitching Post',
  pack: 'wild_west',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'horse_tether', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['wild_west', 'hitching_post', 'frontier', 'ranch', 'saloon', 'horse', 'western', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    reins_anchor_l: 'Left forged iron ring on the main rail for tethering horses and mounts',
    reins_anchor_r: 'Right forged iron ring on the main rail for tethering horses and mounts',
    top_stack: 'Center top of the main hitching rail for saddlebags, hats, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_pine',
      options: ['sunbleached_pine', 'saloon_cedar', 'ironwood_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.8,
      step: 0.2
    },
    hasLanternAndLasso: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frontier Saloon Post',
      values: { colorway: 'sunbleached_pine', accentColor: '', railSpan: 2.2, hasLanternAndLasso: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Post',
      values: { colorway: 'sunbleached_pine', accentColor: '', railSpan: 1.8, hasLanternAndLasso: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ranch Hitching Rail',
      values: { colorway: 'saloon_cedar', accentColor: '', railSpan: 2.8, hasLanternAndLasso: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Lantern Post',
      values: { colorway: 'ironwood_ranch', accentColor: '#FF9E2C', railSpan: 2.4, hasLanternAndLasso: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Wide Corral Rail',
      values: { colorway: 'saloon_cedar', accentColor: '#FF9E2C', railSpan: 2.6, hasLanternAndLasso: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wild_west_water_trough',
    'wild_west_saloon_sign',
    'wild_west_wooden_barrel',
    'wild_west_wagon_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_pine', 'saloon_cedar', 'ironwood_ranch'], 'sunbleached_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railSpan = clamp(options.railSpan, 1.8, 2.8, 2.2);
  const hasLanternAndLasso = options.hasLanternAndLasso !== undefined ? Boolean(options.hasLanternAndLasso) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, railSpan, hasLanternAndLasso, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunbleached_pine: { wood: '#A87C4F', woodDark: '#75502F', dirt: '#C8A574', rock: '#8C7B6B', iron: '#3A4049', brass: '#D4A24C', rope: '#D8BA88', scrub: '#6D8C46', glow: '#FF9E2C' },
    saloon_cedar:     { wood: '#8B4D2B', woodDark: '#592E18', dirt: '#B8895A', rock: '#7A685B', iron: '#323740', brass: '#E2B14B', rope: '#CFAF7A', scrub: '#5D803E', glow: '#FFAE38' },
    ironwood_ranch:   { wood: '#664B38', woodDark: '#422E22', dirt: '#9D8266', rock: '#686A70', iron: '#2A3038', brass: '#C99848', rope: '#C5A97E', scrub: '#567340', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const spanW = railSpan * S;
  const postHalfSpan = spanW * 0.38;
  const plinthH = 0.14 * S;
  const plinthW = spanW + 0.52 * S;
  const plinthD = 0.94 * S;
  const postSize = 0.165 * S;
  const postH = 1.22 * S;
  const lanternPostH = 2.08 * S;
  const railY = plinthH + 0.96 * S;
  const lowerRailY = plinthH + 0.36 * S;
  const rRail = 0.068 * S;
  const rRing = 0.066 * S;
  const rRingTube = 0.014 * S;
  const rBucketTop = 0.145 * S;
  const rBucketBot = 0.112 * S;
  const bucketH = 0.28 * S;
  const rLantern = 0.088 * S;

  const L = strictLayout({
    S,
    spanW,
    postHalfSpan,
    plinthH,
    plinthW,
    plinthD,
    postSize,
    postH,
    lanternPostH,
    railY,
    lowerRailY,
    rRail,
    rRing,
    rRingTube,
    rBucketTop,
    rBucketBot,
    bucketH,
    rLantern,
    hasLanternAndLasso
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matDirt = makeMat('mat_plinth_dirt', 'stone_mineral', {
    color: pal.dirt, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matRock = makeMat('mat_plinth_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_forged', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matScrub = makeMat('mat_desert_scrub', 'primary_surface', {
    color: pal.scrub, roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: '#4E94A8', roughness: 0.10, metalness: 0.18
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
    if (matByName.mat_plinth_dirt) matByName.mat_plinth_dirt.color.set(p.dirt);
    if (matByName.mat_plinth_rock) matByName.mat_plinth_rock.color.set(p.rock);
    if (matByName.mat_iron_forged) matByName.mat_iron_forged.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_desert_scrub) matByName.mat_desert_scrub.color.set(p.scrub);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Grounded Miniature Frontier Dirt Plinth + Base Cobbles + Desert Scrub
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, smoothVal, 0.90);
  const plinthMesh = markNamedPart(makeMesh('frontier_dirt_plinth', plinthGeo, matDirt));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthSubGeo = makeRoundedBox(L.plinthW - 0.16 * S, 0.045 * S, L.plinthD - 0.16 * S, 0.02 * S, 2, 2.4, 0.94);
  const plinthSub = makeMesh('frontier_plinth_crest', plinthSubGeo, matDirt);
  plinthSub.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(plinthSub);
  plinthSubGeo.dispose();

  const cobblePositions = [
    [-L.postHalfSpan - 0.14 * S, 0.09 * S, 0.11 * S, 0.11],
    [-L.postHalfSpan + 0.13 * S, -0.11 * S, 0.09 * S, 0.095],
    [L.postHalfSpan - 0.14 * S, 0.11 * S, 0.10 * S, 0.105],
    [L.postHalfSpan + 0.12 * S, -0.10 * S, 0.09 * S, 0.09],
    [-0.22 * S, -0.20 * S, 0.08 * S, 0.085],
    [0.18 * S, 0.22 * S, 0.075 * S, 0.08]
  ];
  for (let i = 0; i < cobblePositions.length; i++) {
    const [cx, cz, ryScale, rC] = cobblePositions[i];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rC * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 11 + i * 7
    })));
    const rock = makeMesh(`base_cobble_${i + 1}`, rockGeo, matRock);
    rock.position.set(cx, L.plinthH + ryScale * 0.18, cz);
    rock.rotation.y = rand() * Math.PI * 2;
    animGroup.add(rock);
    rockGeo.dispose();
  }

  const scrubTuftSpecs = [
    [-L.postHalfSpan - 0.24 * S, -0.18 * S, 0.16 * S],
    [L.postHalfSpan + 0.22 * S, 0.20 * S, 0.14 * S],
    [0.34 * S, -0.24 * S, 0.12 * S]
  ];
  for (let ti = 0; ti < scrubTuftSpecs.length; ti++) {
    const [tx, tz, th] = scrubTuftSpecs[ti];
    for (let b = 0; b < 3; b++) {
      const ang = (b / 3) * Math.PI * 2 + ti * 0.7;
      const bladePts = [
        [0, 0, 0],
        [Math.cos(ang) * 0.03 * S, th * 0.55, Math.sin(ang) * 0.03 * S],
        [Math.cos(ang) * 0.08 * S, th, Math.sin(ang) * 0.08 * S]
      ];
      const bladeGeo = makeTaperedTube(bladePts, [0.022 * S, 0.015 * S, 0.004 * S], 6, 5, { profile: 'ribbon', aspect: 0.45 });
      const blade = makeMesh(`scrub_blade_${ti + 1}_${b + 1}`, bladeGeo, matScrub);
      blade.position.set(tx, L.plinthH - 0.01 * S, tz);
      animGroup.add(blade);
      bladeGeo.dispose();
    }
  }

  // 2. Twin Vertical Timber Posts + Chamfered Caps + Forged Iron Foot/Crown Collars + Rivets
  const postBaseY = L.plinthH - 0.03 * S;
  const leftPostH = L.hasLanternAndLasso ? L.lanternPostH : L.postH;
  const rightPostH = L.postH;

  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.026 * S, 0.068 * S, L.postSize + 0.026 * S, 0.012 * S, 1, 2.8));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.034 * S, 0.065 * S, L.postSize + 0.034 * S, 0.018 * S, 2, 2.5, 0.74));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const buildPost = (tag, px, hVal, tiltZ) => {
    const pGeo = makeRoundedBox(L.postSize, hVal, L.postSize, 0.024 * S, 2, 2.45, 0.93);
    const pMesh = markNamedPart(makeMesh(`hitching_post_${tag}`, pGeo, matWood));
    pMesh.position.set(px, postBaseY + hVal * 0.5, 0);
    pMesh.rotation.z = tiltZ;
    animGroup.add(pMesh);
    pGeo.dispose();

    const footCollar = makeMesh(`post_foot_collar_${tag}`, postCollarGeo, matIron);
    footCollar.position.set(px, L.plinthH + 0.065 * S, 0);
    animGroup.add(footCollar);

    const railCollar = makeMesh(`post_rail_collar_${tag}`, postCollarGeo, matIron);
    railCollar.position.set(px, L.railY - L.rRail - 0.065 * S, 0);
    animGroup.add(railCollar);

    const capY = postBaseY + hVal + 0.018 * S;
    const cap = makeMesh(`post_cap_${tag}`, postCapGeo, matWoodDark);
    cap.position.set(px - Math.sin(tiltZ) * hVal * 0.5, capY, 0);
    cap.rotation.z = tiltZ;
    animGroup.add(cap);

    const capStud = makeMesh(`post_cap_stud_${tag}`, rivetGeo, matBrass);
    capStud.position.set(px - Math.sin(tiltZ) * hVal * 0.5, capY + 0.036 * S, 0);
    animGroup.add(capStud);

    for (const sz of [-1, 1]) {
      for (const sx of [-0.042 * S, 0.042 * S]) {
        const rv = makeMesh(`post_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(px + sx, L.railY - L.rRail - 0.065 * S, sz * (L.postSize * 0.5 + 0.016 * S));
        animGroup.add(rv);
      }
    }
  };

  const tiltL = (rand() - 0.5) * 0.03;
  const tiltR = (rand() - 0.5) * 0.03;
  buildPost('l', -L.postHalfSpan, leftPostH, tiltL);
  buildPost('r', L.postHalfSpan, rightPostH, tiltR);
  postCollarGeo.dispose();
  postCapGeo.dispose();

  // 3. Main Turned Timber Hitching Rail + Lower Mortise Rail + Diagonal Knee Braces
  const railHalfLen = L.spanW * 0.5;
  const railProfile = [
    [0, -railHalfLen],
    [L.rRail * 0.78, -railHalfLen],
    [L.rRail * 0.96, -railHalfLen + 0.035 * S],
    [L.rRail, -L.postHalfSpan - 0.10 * S],
    [L.rRail * 1.05, -L.postHalfSpan],
    [L.rRail * 0.94, -L.postHalfSpan * 0.52],
    [L.rRail * 1.02, 0],
    [L.rRail * 0.94, L.postHalfSpan * 0.52],
    [L.rRail * 1.05, L.postHalfSpan],
    [L.rRail, L.postHalfSpan + 0.10 * S],
    [L.rRail * 0.96, railHalfLen - 0.035 * S],
    [L.rRail * 0.78, railHalfLen],
    [0, railHalfLen]
  ];
  const mainRailGeo = makeLatheProfile(railProfile, 14, null, 28);
  const mainRail = markNamedPart(makeMesh('hitching_rail_main', mainRailGeo, matWoodDark));
  mainRail.rotation.z = -Math.PI * 0.5;
  mainRail.position.set(0, L.railY, 0);
  animGroup.add(mainRail);
  mainRailGeo.dispose();

  const lowerRailGeo = makeRoundedBox(L.postHalfSpan * 2 + 0.06 * S, 0.088 * S, 0.072 * S, 0.016 * S, 2, 2.5);
  const lowerRail = markNamedPart(makeMesh('hitching_rail_lower', lowerRailGeo, matWood));
  lowerRail.position.set(0, L.lowerRailY, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  for (const [bTag, sgn] of [['l', -1], ['r', 1]]) {
    const px = sgn * L.postHalfSpan;
    makeStrutBetween(
      `knee_brace_${bTag}`,
      [px, L.railY - 0.34 * S, 0],
      [px - sgn * 0.34 * S, L.railY, 0],
      [0.038 * S, 0.036 * S],
      matWoodDark,
      { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
    );

    const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [L.rRail * 1.06, -0.022 * S],
      [L.rRail * 1.06, 0.022 * S],
      [0, 0.022 * S]
    ], 12));
    const endBand = makeMesh(`rail_end_band_${bTag}`, endCapGeo, matIron);
    endBand.rotation.z = -Math.PI * 0.5;
    endBand.position.set(sgn * (railHalfLen - 0.055 * S), L.railY, 0);
    animGroup.add(endBand);
    endCapGeo.dispose();
  }

  // 4. Forged Iron Hitching Rings + Front/Back Strap Brackets + Branded Center Plaque
  const saddlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.056 * S], [0.042 * S, 0.056 * S], [0.050 * S, -0.056 * S], [-0.050 * S, -0.056 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const ringTorusGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16);
  const eyeBoltGeo = new THREE.TorusGeometry(0.022 * S, 0.008 * S, 6, 12);

  const ringOffsetX = L.postHalfSpan * 0.52;
  for (const [rTag, rx] of [['l', -ringOffsetX], ['r', ringOffsetX]]) {
    const frontPlate = makeMesh(`iron_escutcheon_${rTag}_f`, saddlePlateGeo, matIron);
    frontPlate.position.set(rx, L.railY, L.rRail + 0.004 * S);
    animGroup.add(frontPlate);

    const backPlate = makeMesh(`iron_escutcheon_${rTag}_b`, saddlePlateGeo, matIron);
    backPlate.position.set(rx, L.railY, -(L.rRail + 0.004 * S));
    animGroup.add(backPlate);

    const eyeBolt = makeMesh(`iron_eyebolt_${rTag}`, eyeBoltGeo, matIron);
    eyeBolt.rotation.y = Math.PI * 0.5;
    eyeBolt.position.set(rx, L.railY - 0.01 * S, L.rRail + 0.022 * S);
    animGroup.add(eyeBolt);

    const hitchRing = markNamedPart(makeMesh(`iron_hitch_ring_${rTag}`, ringTorusGeo, matIron));
    hitchRing.position.set(rx, L.railY - L.rRing - 0.005 * S, L.rRail + 0.032 * S);
    hitchRing.rotation.x = 0.22;
    animGroup.add(hitchRing);

    const backRivet = makeMesh(`back_bracket_rivet_${rTag}`, rivetGeo, matBrass);
    backRivet.position.set(rx, L.railY, -(L.rRail + 0.018 * S));
    animGroup.add(backRivet);
  }
  saddlePlateGeo.dispose();
  ringTorusGeo.dispose();
  eyeBoltGeo.dispose();

  const plaqueW = 0.44 * S;
  const plaqueH = 0.16 * S;
  const plaqueD = 0.036 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.010 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('ranch_brand_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.railY, L.rRail + plaqueD * 0.35);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`plaque_rivet_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matBrass);
    pRiv.position.set(sx * (plaqueW * 0.42), L.railY, L.rRail + plaqueD * 0.85);
    animGroup.add(pRiv);
  }

  const matPlaqueDecal = makeCanvasDecal('mat_ranch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HITCHING POST', w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 192, roughness: 0.46, metalness: 0.12 });
  mountSurfaceDecal('ranch_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Lucky Iron Horseshoe Mounted on Right Post Front Face
  const hsPts = [];
  for (let k = 0; k <= 10; k++) {
    const a = -0.25 * Math.PI + (k / 10) * 1.5 * Math.PI;
    hsPts.push([Math.cos(a) * 0.056 * S, -Math.sin(a) * 0.062 * S, 0]);
  }
  const hsGeo = makeTaperedTube(hsPts, 0.011 * S, 12, 6, { profile: 'rect', aspect: 0.72 });
  const horseshoe = markNamedPart(makeMesh('lucky_horseshoe', hsGeo, matIron));
  horseshoe.position.set(L.postHalfSpan, L.railY - 0.34 * S, L.postSize * 0.5 + 0.008 * S);
  horseshoe.rotation.z = 0.08;
  animGroup.add(horseshoe);
  hsGeo.dispose();

  // 5. Optional Hero Asymmetric Accents: Brass Frontier Lantern + Coiled Lasso + Wooden Water Bucket
  if (L.hasLanternAndLasso) {
    const armY = postBaseY + L.lanternPostH - 0.18 * S;
    const armEndX = -L.postHalfSpan - 0.34 * S;
    const armStartX = -L.postHalfSpan;

    makeStrutBetween(
      'lantern_bracket_arm',
      [armStartX, armY, 0],
      [armEndX, armY, 0],
      0.018 * S,
      matIron,
      { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      'lantern_bracket_brace',
      [armStartX, armY - 0.24 * S, 0],
      [armEndX + 0.08 * S, armY, 0],
      0.014 * S,
      matIron,
      { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12), matIron);
    hookRing.position.set(armEndX + 0.02 * S, armY - 0.018 * S, 0);
    animGroup.add(hookRing);

    const lanternX = armEndX + 0.02 * S;
    const lanternTopY = armY - 0.14 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [lanternX, armY - 0.02 * S, 0],
      [lanternX, lanternTopY + 0.01 * S, 0],
      0.008 * S,
      matIron,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
    );

    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.10 * S],
      [0.026 * S, 0.10 * S],
      [0.036 * S, 0.065 * S],
      [L.rLantern * 1.18, 0.015 * S],
      [L.rLantern * 1.24, 0],
      [0, 0]
    ], 12));
    const lanternRoof = markNamedPart(makeMesh('frontier_lantern_cap', lanternRoofGeo, matBrass));
    lanternRoof.position.set(lanternX, lanternTopY - 0.09 * S, 0);
    animGroup.add(lanternRoof);
    lanternRoofGeo.dispose();

    const glassH = 0.17 * S;
    const lanternGlassY = lanternTopY - 0.09 * S - glassH * 0.5;
    const lanternGlassGeo = makeLatheProfile([
      [0, -glassH * 0.5],
      [L.rLantern * 0.72, -glassH * 0.5],
      [L.rLantern * 0.94, 0],
      [L.rLantern * 0.76, glassH * 0.5],
      [0, glassH * 0.5]
    ], 12);
    const lanternGlass = makeMesh('frontier_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternGlassY, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const wickGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    const wickMesh = markNamedPart(makeMesh('frontier_lantern_flame', wickGeo, matLanternCore, false));
    wickMesh.position.set(lanternX, lanternGlassY - 0.01 * S, 0);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const lanternBaseY = lanternGlassY - glassH * 0.5 - 0.045 * S;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.045 * S],
      [L.rLantern * 1.05, -0.045 * S],
      [L.rLantern * 1.12, -0.015 * S],
      [L.rLantern * 0.88, 0.048 * S],
      [0, 0.048 * S]
    ], 12));
    const lanternBase = makeMesh('frontier_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternBaseY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const a = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lanternX + Math.cos(a) * L.rLantern * 1.04;
      const gz = Math.sin(a) * L.rLantern * 1.04;
      makeStrutBetween(
        `lantern_guard_${g + 1}`,
        [gx, lanternBaseY + 0.035 * S, gz],
        [gx, lanternTopY - 0.085 * S, gz],
        0.0065 * S,
        matIron,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
      );
    }

    // Coiled Hemp Lasso Hung Over Right Rail Overhang
    const lassoX = L.postHalfSpan + 0.16 * S;
    const lassoPts = [];
    const totalPts = 36;
    for (let k = 0; k <= totalPts; k++) {
      const t = k / totalPts;
      const theta = t * Math.PI * 6;
      const lx = lassoX + (t - 0.5) * 0.075 * S;
      const ly = L.railY - 0.11 * S + Math.cos(theta) * (L.rRail + 0.125 * S);
      const lz = Math.sin(theta) * (L.rRail + 0.055 * S);
      lassoPts.push([lx, ly, lz]);
    }
    const lassoGeo = makeTaperedTube(lassoPts, 0.015 * S, 40, 6, { profile: 'round' });
    const lassoMesh = markNamedPart(makeMesh('ranch_lasso_coil', lassoGeo, matRope));
    animGroup.add(lassoMesh);
    lassoGeo.dispose();

    // Wooden Ranch Water Bucket Seated on Plinth Inside Bounds
    const bucketX = Math.min(L.postHalfSpan - 0.26 * S, L.plinthW * 0.5 - L.rBucketTop - 0.08 * S);
    const bucketZ = 0.20 * S;
    const bucketY = L.plinthH - 0.008 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.022 * S, L.bucketH],
      [L.rBucketBot - 0.018 * S, 0.03 * S],
      [0, 0.03 * S]
    ], 14, null, 28);
    const bucketMesh = markNamedPart(makeMesh('ranch_water_bucket', bucketGeo, matWood));
    bucketMesh.position.set(bucketX, bucketY, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketTop - 0.024 * S, 0],
      [L.rBucketTop - 0.024 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 12);
    const waterMesh = makeMesh('ranch_bucket_water', waterGeo, matWater, false);
    waterMesh.position.set(bucketX, bucketY + L.bucketH * 0.78, bucketZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [hIdx, frac] of [[1, 0.24], [2, 0.76]]) {
      const rHoop = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.006 * S;
      const hoop = makeMesh(`bucket_hoop_${hIdx}`, new THREE.TorusGeometry(rHoop, 0.008 * S, 6, 16), matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(bucketX, bucketY + L.bucketH * frac, bucketZ);
      animGroup.add(hoop);
    }

    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
      const a = (k / 10) * Math.PI;
      bailPts.push([
        bucketX + Math.cos(a) * (L.rBucketTop + 0.006 * S),
        bucketY + L.bucketH - 0.01 * S + Math.sin(a) * 0.13 * S,
        bucketZ + Math.sin(a) * 0.04 * S
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.007 * S, 12, 6, { profile: 'round' });
    const bailMesh = makeMesh('bucket_handle_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('reins_anchor_l', animGroup, [-ringOffsetX, L.railY - L.rRing, L.rRail + 0.05 * S], [0, 0, 0], {
    accepts: ['reins_anchor']
  });
  addSocket('reins_anchor_r', animGroup, [ringOffsetX, L.railY - L.rRing, L.rRail + 0.05 * S], [0, 0, 0], {
    accepts: ['reins_anchor']
  });
  addSocket('top_stack', animGroup, [0, L.railY + L.rRail + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh], {
    name: 'col_hitching_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([mainRail, lowerRail], {
    name: 'col_hitching_rail',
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