// Asset: horse_hitching_post | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'horse_hitching_post',
  name: 'Wild West Horse Hitching Post',
  pack: 'wild_west',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hitch_mount', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['wild_west', 'hitching_post', 'frontier', 'saloon', 'horse', 'western', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hitch_ring_l: 'Left forged-iron tie ring for horse reins attachment',
    hitch_ring_r: 'Right forged-iron tie ring for horse reins attachment',
    top_stack: 'Center of horizontal hitching rail for hats, saddlebags, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'saloon_cedar', 'sun_bleached']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.2
    },
    hasTroughAndLantern: {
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
      label: 'Frontier Saloon Hitch',
      values: { colorway: 'weathered_pine', accentColor: '', railWidth: 2.2, hasTroughAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Trailside Rail',
      values: { colorway: 'sun_bleached', accentColor: '', railWidth: 1.6, hasTroughAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Stagecoach Post',
      values: { colorway: 'saloon_cedar', accentColor: '', railWidth: 2.8, hasTroughAndLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Saloon Hitch',
      values: { colorway: 'saloon_cedar', accentColor: '#FF9E2C', railWidth: 2.4, hasTroughAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Ranch Rail',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', railWidth: 2.6, hasTroughAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wild_west_water_trough',
    'frontier_saloon_lantern',
    'western_wooden_barrel',
    'saloon_swinging_doors'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    makeGroundFoliageClump, makeFoliageAlphaTexture,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'saloon_cedar', 'sun_bleached'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 1.6, 2.8, 2.2);
  const hasTroughAndLantern = options.hasTroughAndLantern !== undefined ? Boolean(options.hasTroughAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, railWidth, hasTroughAndLantern, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_pine: { wood: '#9C6B3F', woodDark: '#6B4526', dirt: '#C29B6B', stone: '#8C7D6B', brass: '#D4A24C', glow: '#FF9E2C', grass: '#7B9A52' },
    saloon_cedar:   { wood: '#874D2E', woodDark: '#59301B', dirt: '#B6895B', stone: '#7C7268', brass: '#E2B04A', glow: '#FFAE38', grass: '#6C8F4B' },
    sun_bleached:   { wood: '#B39370', woodDark: '#7F654B', dirt: '#D4B483', stone: '#9B8E7E', brass: '#C99B4E', glow: '#FFC04D', grass: '#8CA05C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.38;
  const postSpan = railWidth * 0.76 * S;
  const postHalfSpan = postSpan * 0.5;
  const plinthH = 0.065 * S;
  const plinthW = railWidth * S + 0.52 * S;
  const plinthD = (hasTroughAndLantern ? 1.18 : 0.78) * S;
  const postBaseY = plinthH - 0.015 * S;
  const postW = 0.165 * S;
  const postHRight = 1.10 * S;
  const postHLeft = (hasTroughAndLantern ? 1.56 : 1.12) * S;
  const railY = postBaseY + 0.90 * S;
  const rRail = 0.062 * S;
  const railLen = railWidth * S;
  const rRing = 0.056 * S;
  const troughW = Math.min(postSpan - 0.36 * S, 1.02 * S);
  const troughH = 0.38 * S;
  const troughD = 0.42 * S;
  const troughZ = -0.32 * S;

  const L = strictLayout({
    S, smooth, postSpan, postHalfSpan, plinthH, plinthW, plinthD,
    postBaseY, postW, postHRight, postHLeft, railY, rRail, railLen,
    rRing, troughW, troughH, troughD, troughZ, hasTroughAndLantern
  });

  const matDirt = makeMat('mat_hitch_dirt', 'stone_mineral', { color: pal.dirt, roughness: 0.90, metalness: 0.02, aoBottom: 0.62 });
  const matStone = makeMat('mat_hitch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matWood = makeMat('mat_hitch_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matWoodDark = makeMat('mat_hitch_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
  const matRope = makeMat('mat_hitch_rope', 'cloth_accent', { color: '#D8BD8A', roughness: 0.84, metalness: 0.01, microKind: 'woven_basket' });
  const matIron = makeMat('mat_hitch_iron', 'metal_hardware', { color: '#3A4049', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_hitch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matWater = makeMat('mat_hitch_water', 'primary_surface', { color: '#4B8FA6', roughness: 0.10, metalness: 0.12 });
  const matGlass = makeMat('mat_hitch_glass', 'glass_clear', {
    color: '#FFF1D0', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_hitch_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.grass, tipColor: '#B8C46A' });
  const matGrass = makeMat('mat_hitch_grass', 'cloth_accent', {
    color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.82, metalness: 0.01, aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hitch_wood) matByName.mat_hitch_wood.color.set(p.wood);
    if (matByName.mat_hitch_wood_dark) matByName.mat_hitch_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hitch_dirt) matByName.mat_hitch_dirt.color.set(p.dirt);
    if (matByName.mat_hitch_stone) matByName.mat_hitch_stone.color.set(p.stone);
    if (matByName.mat_hitch_brass) matByName.mat_hitch_brass.color.set(p.brass);
    if (matByName.mat_hitch_lantern_glow) {
      matByName.mat_hitch_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_hitch_lantern_glow, g, 0.22);
      setNightEmissive(matByName.mat_hitch_lantern_glow, g, 1.55);
    }
  });

  // 1. Grounded frontier dirt plinth
  const plinthMesh = markNamedPart(makeMesh(
    'hitch_earth_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth),
    matDirt
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.hasTroughAndLantern ? -0.10 * S : 0);
  animGroup.add(plinthMesh);

  // 2. Primary vertical timber posts (chunky tapered vinyl silhouette + subtle hand-hewn micro-tilts)
  const postLGeo = makeRoundedBox(L.postW, L.postHLeft, L.postW, 0.024 * S, 2, L.smooth, 0.92);
  const postL = markNamedPart(makeMesh('hitch_post_l', postLGeo, matWood));
  postL.position.set(L.postHalfSpan, L.postBaseY + L.postHLeft * 0.5, 0);
  postL.rotation.set((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.035);
  animGroup.add(postL);
  postLGeo.dispose();

  const postRGeo = makeRoundedBox(L.postW, L.postHRight, L.postW, 0.024 * S, 2, L.smooth, 0.92);
  const postR = markNamedPart(makeMesh('hitch_post_r', postRGeo, matWood));
  postR.position.set(-L.postHalfSpan, L.postBaseY + L.postHRight * 0.5, 0);
  postR.rotation.set((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.035);
  animGroup.add(postR);
  postRGeo.dispose();

  // Stepped chamfered post caps + iron finial bands
  const capWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.16, 0.062 * S, L.postW * 1.16, 0.018 * S, 2, 2.5));
  const capIronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.06, 0.038 * S, L.postW * 1.06, 0.010 * S, 1, 2.6));
  for (const [tag, px, ph] of [['l', L.postHalfSpan, L.postHLeft], ['r', -L.postHalfSpan, L.postHRight]]) {
    const cap = makeMesh(`hitch_post_cap_${tag}`, capWoodGeo, matWoodDark);
    cap.position.set(px, L.postBaseY + ph + 0.018 * S, 0);
    animGroup.add(cap);

    const band = makeMesh(`hitch_post_band_${tag}`, capIronGeo, matIron);
    band.position.set(px, L.postBaseY + ph - 0.032 * S, 0);
    animGroup.add(band);
  }
  capWoodGeo.dispose();
  capIronGeo.dispose();

  // 3. Heavy hand-hewn horizontal hitching rail (watertight closed lathe log)
  const halfRail = L.railLen * 0.5;
  const railProfile = [
    [0, -halfRail],
    [L.rRail * 0.72, -halfRail],
    [L.rRail * 0.96, -halfRail + 0.035 * S],
    [L.rRail * 1.04, -L.postHalfSpan],
    [L.rRail * 0.98, 0],
    [L.rRail * 1.04, L.postHalfSpan],
    [L.rRail * 0.96, halfRail - 0.035 * S],
    [L.rRail * 0.72, halfRail],
    [0, halfRail]
  ];
  const railGeo = makeLatheProfile(railProfile, 14, [1, 1, 1], 32);
  const railMesh = markNamedPart(makeMesh('hitch_crossbar', railGeo, matWoodDark));
  railMesh.rotation.z = -Math.PI * 0.5;
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  // 4. Forged-iron joint collars, front+back bolts, and diagonal timber knee braces
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, L.rRail * 2.45, L.postW + 0.032 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const rosetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.010 * S, 1, 2.5));
  const eyeBoltGeo = new THREE.TorusGeometry(0.024 * S, 0.009 * S, 8, 12);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 16);

  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const px = sgn * L.postHalfSpan;
    const collar = markNamedPart(makeMesh(`hitch_iron_collar_${tag}`, collarGeo, matIron));
    collar.position.set(px, L.railY, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hitch_collar_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.railY + 0.036 * S, sz * (L.postW * 0.5 + 0.020 * S));
      animGroup.add(bolt);
    }

    // Diagonal timber knee brace from post up into rail underside
    makeStrutBetween(
      `hitch_knee_brace_${tag}`,
      [px - sgn * (L.postW * 0.42), L.railY - 0.34 * S, 0],
      [px - sgn * 0.36 * S, L.railY - L.rRail * 0.55, 0],
      [0.036 * S, 0.034 * S],
      matWood,
      { parent: animGroup, embed: 0.032 * S, radialSeg: 8 }
    );

    // Forged-iron tie ring assembly on front face (+Z) of each post
    const ringAnchorY = L.railY - 0.14 * S;
    const plateZ = L.postW * 0.5 + 0.004 * S;
    const rosette = makeMesh(`hitch_ring_plate_${tag}`, rosetteGeo, matIron);
    rosette.position.set(px, ringAnchorY, plateZ);
    animGroup.add(rosette);

    const eyeBolt = makeMesh(`hitch_eye_bolt_${tag}`, eyeBoltGeo, matIron);
    eyeBolt.rotation.y = Math.PI * 0.5;
    eyeBolt.position.set(px, ringAnchorY, plateZ + 0.020 * S);
    animGroup.add(eyeBolt);

    const tieRing = markNamedPart(makeMesh(`hitch_tie_ring_${tag}`, ringGeo, matIron));
    tieRing.position.set(px, ringAnchorY - L.rRing * 0.78, plateZ + 0.034 * S);
    tieRing.rotation.x = 0.18;
    animGroup.add(tieRing);
  }
  collarGeo.dispose();
  boltGeo.dispose();
  rosetteGeo.dispose();
  eyeBoltGeo.dispose();
  ringGeo.dispose();

  // 5. Center lucky brass horseshoe focal accent on the crossbar
  const shoePts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = -Math.PI * 0.15 + t * Math.PI * 1.30;
    shoePts.push([Math.cos(ang) * 0.068 * S, Math.sin(ang) * 0.076 * S, 0]);
  }
  const horseshoeGeo = bakeConvexEdgeHighlight(makeTaperedTube(shoePts, 0.015 * S, 14, 8, { profile: 'strap', aspect: 0.65 }));
  const horseshoe = markNamedPart(makeMesh('hitch_center_horseshoe', horseshoeGeo, matBrass));
  horseshoe.position.set(0, L.railY - 0.006 * S, L.rRail + 0.006 * S);
  animGroup.add(horseshoe);
  horseshoeGeo.dispose();

  // 6. Grounded fieldstone footings & prairie grass tufts (all strictly inside plinth bounds)
  const stonePlacements = [
    [1, L.postHalfSpan + 0.14 * S, 0.12 * S, 0.085 * S],
    [2, L.postHalfSpan - 0.15 * S, -0.11 * S, 0.075 * S],
    [3, -L.postHalfSpan - 0.14 * S, 0.11 * S, 0.082 * S],
    [4, -L.postHalfSpan + 0.15 * S, -0.10 * S, 0.072 * S]
  ];
  for (const [si, sx, sz, sr] of stonePlacements) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: 1.22, scaleY: 0.68, scaleZ: 1.08, seed: 11 + si * 7
    })));
    const stone = makeMesh(`hitch_footing_stone_${si}`, sGeo, matStone);
    stone.position.set(sx, L.plinthH + sr * 0.34, sz);
    stone.rotation.y = rand() * Math.PI * 2;
    animGroup.add(stone);
    sGeo.dispose();
  }

  for (const [gi, gx, gz] of [[1, L.postHalfSpan - 0.24 * S, 0.16 * S], [2, -L.postHalfSpan + 0.24 * S, 0.15 * S]]) {
    const grass = makeGroundFoliageClump(`hitch_grass_tuft_${gi}`, matGrass, {
      blades: 7, width: 0.18 * S, height: 0.16 * S, tiltDeg: 22
    });
    grass.position.set(gx, L.plinthH - 0.008 * S, gz);
    animGroup.add(grass);
  }

  // 7. Hero asymmetric frontier structure: Hanging Brass Oil Lantern, Saloon Plaque, Coiled Lasso & Water Trough
  if (L.hasTroughAndLantern) {
    // 7A. Iron scroll lantern bracket extending inward (-X) from tall left post
    const armY = L.postBaseY + L.postHLeft - 0.14 * S;
    const armTipX = L.postHalfSpan - 0.40 * S;
    const armPts = [
      [L.postHalfSpan - L.postW * 0.35, armY, 0],
      [L.postHalfSpan - 0.20 * S, armY + 0.03 * S, 0],
      [armTipX, armY + 0.01 * S, 0],
      [armTipX - 0.02 * S, armY - 0.04 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.014 * S, 0.012 * S], 12, 8);
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [L.postHalfSpan - L.postW * 0.38, armY - 0.20 * S, 0],
      [L.postHalfSpan - 0.22 * S, armY + 0.015 * S, 0],
      0.013 * S,
      matIron,
      { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
    );

    // Lantern chain + hanging brass oil lantern
    const lanternTopY = armY - 0.13 * S;
    const lanternH = 0.24 * S;
    const lanternMidY = lanternTopY - lanternH * 0.5;
    makeStrutBetween(
      'lantern_hang_chain',
      [armTipX, armY - 0.02 * S, 0],
      [armTipX, lanternTopY + 0.01 * S, 0],
      0.009 * S,
      matIron,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 6 }
    );

    const hoodGeo = makeLatheProfile([
      [0, 0.055 * S], [0.024 * S, 0.048 * S], [0.048 * S, 0.028 * S],
      [0.092 * S, 0.006 * S], [0.088 * S, -0.012 * S], [0, -0.012 * S]
    ], 12);
    const hood = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hood.position.set(armTipX, lanternTopY - 0.035 * S, 0);
    animGroup.add(hood);
    hoodGeo.dispose();

    const basePanGeo = makeLatheProfile([
      [0, 0.028 * S], [0.072 * S, 0.026 * S], [0.086 * S, 0.008 * S],
      [0.080 * S, -0.026 * S], [0.058 * S, -0.038 * S], [0, -0.038 * S]
    ], 12);
    const basePan = makeMesh('lantern_brass_base', basePanGeo, matBrass);
    basePan.position.set(armTipX, lanternTopY - lanternH + 0.032 * S, 0);
    animGroup.add(basePan);
    basePanGeo.dispose();

    const flameGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternGlow, false));
    flameMesh.position.set(armTipX, lanternMidY - 0.006 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0.072 * S], [0.058 * S, 0.070 * S], [0.074 * S, 0.018 * S],
      [0.072 * S, -0.024 * S], [0.054 * S, -0.068 * S], [0, -0.070 * S]
    ], 14);
    const globeMesh = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
    globeMesh.position.set(armTipX, lanternMidY - 0.004 * S, 0);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = armTipX + Math.cos(ang) * 0.078 * S;
      const gz = Math.sin(ang) * 0.078 * S;
      makeStrutBetween(
        `lantern_guard_rod_${gi + 1}`,
        [gx, lanternTopY - 0.042 * S, gz],
        [gx, lanternTopY - lanternH + 0.052 * S, gz],
        0.006 * S,
        matIron,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
      );
    }

    // 7B. Wooden frontier plaque mounted on tall left post with 512px canvas decal
    const plaqueY = L.railY + 0.26 * S;
    const plaqueMesh = markNamedPart(makeMesh(
      'hitch_saloon_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.036 * S, 0.009 * S, 1, 2.5)),
      matWoodDark
    ));
    plaqueMesh.position.set(L.postHalfSpan, plaqueY, L.postW * 0.5 + 0.012 * S);
    animGroup.add(plaqueMesh);

    const matPlaqueDecal = makeCanvasDecal('mat_hitch_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B2E19';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#F7E7C6';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HITCHING', w * 0.5, h * 0.36, w - 64);
      ctx2d.fillStyle = '#E2B04A';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.fillText('POST', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });
    mountSurfaceDecal('hitch_plaque_text', plaqueMesh, matPlaqueDecal, [0.24 * S, 0.125 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 7C. Coiled hemp lasso draped over right crossbar overhang
    const ropeBaseX = -L.postHalfSpan - 0.17 * S;
    const rRope = 0.016 * S;
    for (let ci = 0; ci < 3; ci++) {
      const cx = ropeBaseX + (ci - 1) * 0.032 * S;
      const loopPts = [];
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        const ry = (0.14 + ci * 0.012) * S;
        const rz = (0.095 + ci * 0.006) * S;
        loopPts.push([cx + Math.sin(a) * 0.012 * S, L.railY - 0.075 * S + Math.cos(a) * ry, Math.sin(a) * rz]);
      }
      const coilGeo = makeTaperedTube(loopPts, rRope, 22, 8, { closed: true });
      const coilMesh = makeMesh(`hitch_lasso_coil_${ci + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
    const tailPts = [
      [ropeBaseX + 0.032 * S, L.railY - 0.18 * S, 0.07 * S],
      [ropeBaseX + 0.055 * S, L.railY - 0.34 * S, 0.10 * S],
      [ropeBaseX + 0.038 * S, L.railY - 0.48 * S, 0.06 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [rRope, rRope * 0.92, rRope * 0.85], 12, 8);
    const tailMesh = markNamedPart(makeMesh('hitch_lasso_tail', tailGeo, matRope));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // 7D. Grounded wooden water trough nestled behind the rail (true hollow cavity + glossy water)
    const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.044 * S, L.troughH * 0.68, 0.015 * S, { upAxis: '+y' });
    const troughMesh = markNamedPart(makeMesh('hitch_water_trough', troughGeo, matWood));
    troughMesh.position.set(-0.08 * S, L.plinthH + L.troughH * 0.5 - 0.012 * S, L.troughZ);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const waterMesh = makeMesh(
      'hitch_trough_water',
      makeRoundedBox(L.troughW - 0.10 * S, 0.045 * S, L.troughD - 0.10 * S, 0.008 * S, 1, 2.5),
      matWater,
      false
    );
    waterMesh.position.set(-0.08 * S, L.plinthH + L.troughH * 0.74 - 0.012 * S, L.troughZ);
    animGroup.add(waterMesh);

    const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.troughH + 0.012 * S, L.troughD + 0.022 * S, 0.008 * S, 1, 2.6));
    for (const [hi, hx] of [[1, -0.08 * S - L.troughW * 0.32], [2, -0.08 * S + L.troughW * 0.32]]) {
      const hoop = makeMesh(`hitch_trough_band_${hi}`, hoopGeo, matIron);
      hoop.position.set(hx, L.plinthH + L.troughH * 0.5 - 0.012 * S, L.troughZ);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    addAutoCollider(troughMesh, {
      name: 'col_water_trough',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 8. Standard hardware sockets & analytical physics collider
  addSocket('hitch_ring_l', animGroup, [L.postHalfSpan, L.railY - 0.14 * S - L.rRing, L.postW * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addSocket('hitch_ring_r', animGroup, [-L.postHalfSpan, L.railY - 0.14 * S - L.rRing, L.postW * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.railY + L.rRail, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([postL, postR, railMesh], {
    name: 'col_hitching_post_frame',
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