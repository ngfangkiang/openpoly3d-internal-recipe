// Asset: pirate_anchor | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Stylized Maritime Diorama

export const meta = {
  id: 'pirate_anchor',
  name: 'Pirate Cove Anchor',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_scatter', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['pirate', 'anchor', 'nautical', 'maritime', 'cove', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Dockside approach point in front of the anchor crest and harbor lantern',
    roof_mount: 'Top shackle ring mount point for perched seabirds, pennants, or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blackbeard_iron',
      options: ['blackbeard_iron', 'verdigris_bronze', 'gilded_corsair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasRopeAndLantern: {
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
      label: 'Blackbeard Cove Anchor',
      values: { colorway: 'blackbeard_iron', accentColor: '', anchorHeight: 1.45, hasRopeAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Barnacled Bronze Anchor',
      values: { colorway: 'verdigris_bronze', accentColor: '', anchorHeight: 1.15, hasRopeAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Corsair Monument',
      values: { colorway: 'gilded_corsair', accentColor: '', anchorHeight: 1.85, hasRopeAndLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Harbor Lantern Watch',
      values: { colorway: 'blackbeard_iron', accentColor: '#FF9E2C', anchorHeight: 1.50, hasRopeAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Gilded Admiralty',
      values: { colorway: 'gilded_corsair', accentColor: '#00E5FF', anchorHeight: 1.65, hasRopeAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_treasure_chest',
    'wooden_dock_bollard',
    'pirate_ship_wheel',
    'cove_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blackbeard_iron', 'verdigris_bronze', 'gilded_corsair'], 'blackbeard_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.15, 1.85, 1.45);
  const hasRopeAndLantern = options.hasRopeAndLantern !== undefined ? Boolean(options.hasRopeAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, anchorHeight, hasRopeAndLantern, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    blackbeard_iron: { iron: '#3A414A', brass: '#D4A24C', wood: '#7D5130', rope: '#C9AA78', sand: '#DFC086', rock: '#69727D', glow: '#FF9E2C', coral: '#D95B43' },
    verdigris_bronze: { iron: '#4B6B64', brass: '#C48B45', wood: '#634632', rope: '#BFA274', sand: '#D7BA84', rock: '#5E6870', glow: '#40E0D0', coral: '#E07A5F' },
    gilded_corsair: { iron: '#2F3642', brass: '#E8B84B', wood: '#8B5832', rope: '#D6B884', sand: '#E4C78E', rock: '#747D88', glow: '#FFBE42', coral: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.blackbeard_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shankH = anchorHeight * S * 0.76;
  const armSpan = anchorHeight * S * 0.44;
  const stockLen = anchorHeight * S * 0.62;
  const plinthH = 0.16 * S;
  const rPlinth = 0.72 * S;
  const rShankBot = 0.072 * S;
  const rShankTop = 0.052 * S;
  const rRing = 0.135 * S;
  const rRingTube = 0.028 * S;
  const rMedallion = 0.082 * S;
  const stockY = shankH * 0.80;
  const ringCenterY = shankH + 0.14 * S;

  const L = strictLayout({
    S,
    shankH,
    armSpan,
    stockLen,
    plinthH,
    rPlinth,
    rShankBot,
    rShankTop,
    rRing,
    rRingTube,
    rMedallion,
    stockY,
    ringCenterY,
    hasRopeAndLantern: hasRopeAndLantern ? 1 : 0
  });

  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_anchor_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_anchor_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_anchor_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matSand = makeMat('mat_cove_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.90,
    metalness: 0.01,
    microKind: 'stone'
  });
  const matRock = makeMat('mat_cove_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matCoral = makeMat('mat_cove_coral', 'organic_skin', {
    color: pal.coral,
    roughness: 0.52,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#B8E8FA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blackbeard_iron;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_wood) matByName.mat_anchor_wood.color.set(p.wood);
    if (matByName.mat_anchor_rope) matByName.mat_anchor_rope.color.set(p.rope);
    if (matByName.mat_cove_sand) matByName.mat_cove_sand.color.set(p.sand);
    if (matByName.mat_cove_rock) matByName.mat_cove_rock.color.set(p.rock);
    if (matByName.mat_cove_coral) matByName.mat_cove_coral.color.set(p.coral);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
    }
  });

  // 1. Miniature Cove Sand & Driftwood Plinth
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.94, L.plinthH * 0.78],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH * 1.06]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('cove_sand_plinth', plinthGeo, matSand));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.042 * S, 0.14 * S, 0.010 * S, 2, 2.4));
  const plankSpecs = [
    [-0.12 * S, L.plinthH + 0.008 * S, 0.34 * S, 0.08],
    [-0.08 * S, L.plinthH + 0.014 * S, 0.18 * S, -0.05],
    [-0.16 * S, L.plinthH + 0.006 * S, -0.30 * S, 0.12]
  ];
  for (const [idx, [px, py, pz, ry]] of plankSpecs.entries()) {
    const plank = makeMesh(`cove_dock_plank_${idx + 1}`, plankGeo, matWood);
    plank.position.set(px, py, pz);
    plank.rotation.set((rand() - 0.5) * 0.04, ry, (rand() - 0.5) * 0.05);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const rockSpecs = [
    [0.36 * S, L.plinthH * 0.96, -0.22 * S, 0.18 * S, 1.25, 0.72, 1.05, 11],
    [-0.42 * S, L.plinthH * 0.94, -0.14 * S, 0.14 * S, 1.10, 0.68, 0.95, 23],
    [-0.28 * S, L.plinthH * 0.92, 0.40 * S, 0.11 * S, 1.15, 0.62, 0.90, 37]
  ];
  for (const [idx, [rx, ry, rz, rad, sx, sy, sz, seedVal]] of rockSpecs.entries()) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal
    })));
    const rock = makeMesh(`cove_rock_${idx + 1}`, rGeo, matRock);
    rock.position.set(rx, ry, rz);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 2. Hero Admiralty Anchor Assembly (built upright, then leaned heroically into sand)
  const anchorGroup = markNamedPart(makeGroup('pirate_anchor_assembly'));
  anchorGroup.position.set(-0.04 * S, L.plinthH + 0.02 * S, -0.02 * S);
  animGroup.add(anchorGroup);

  const shankGeo = makeLatheProfile([
    [0, 0],
    [L.rShankBot * 1.15, 0.02 * S],
    [L.rShankBot * 1.02, 0.14 * S],
    [L.rShankBot * 0.84, L.shankH * 0.45],
    [L.rShankTop * 1.04, L.shankH * 0.74],
    [L.rShankTop * 1.28, L.shankH * 0.80],
    [L.rShankTop * 1.28, L.shankH * 0.88],
    [L.rShankTop * 0.96, L.shankH * 0.93],
    [L.rShankTop * 1.12, L.shankH],
    [0, L.shankH + 0.03 * S]
  ], 8);
  const shankMesh = markNamedPart(makeMesh('anchor_shank', bakeConvexEdgeHighlight(shankGeo), matIron));
  anchorGroup.add(shankMesh);
  shankGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.17 * S, 0.036 * S, 2, 2.35, 0.88));
  const crownMesh = markNamedPart(makeMesh('anchor_crown', crownGeo, matIron));
  crownMesh.position.set(0, 0.075 * S, 0);
  anchorGroup.add(crownMesh);
  crownGeo.dispose();

  const crownEyeGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, 8, 16);
  const crownEye = makeMesh('anchor_crown_eye', crownEyeGeo, matBrass);
  crownEye.position.set(0, -0.012 * S, 0);
  anchorGroup.add(crownEye);
  crownEyeGeo.dispose();

  // Twin sweeping curved arms + sculpted arrowhead flukes (front & back ribs for 4-view polish)
  const flukePts = [
    [0, 0.16 * S],
    [0.105 * S, 0.01 * S],
    [0.088 * S, -0.095 * S],
    [0, -0.045 * S],
    [-0.088 * S, -0.095 * S],
    [-0.105 * S, 0.01 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.036 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.17 * S, 0.056 * S, 0.008 * S, 1, 2.5, 0.65));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * 0.04 * S, 0.065 * S, 0],
      [sgn * (L.armSpan * 0.42), 0.085 * S, 0],
      [sgn * (L.armSpan * 0.78), 0.21 * S, 0],
      [sgn * (L.armSpan * 0.96), 0.40 * S, 0]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.064 * S, 0.056 * S, 0.046 * S, 0.036 * S],
      18,
      10,
      { profile: 'rect', aspect: 0.85, capEnds: true, normalHint: [0, 0, 1] }
    );
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, bakeConvexEdgeHighlight(armGeo), matIron));
    anchorGroup.add(armMesh);
    armGeo.dispose();

    const fluke = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIron));
    fluke.position.set(sgn * (L.armSpan * 0.98), 0.42 * S, 0);
    fluke.rotation.set(0, 0, -sgn * 0.36);
    anchorGroup.add(fluke);

    const rib = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matBrass);
    rib.position.set(sgn * (L.armSpan * 0.98), 0.41 * S, 0);
    rib.rotation.set(0, 0, -sgn * 0.36);
    anchorGroup.add(rib);
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // Heavy Timber Admiralty Stock (perpendicular along Z) + Iron Clamping Bands + 1.5x Brass Rivets
  const stockTimberGeo = makeRoundedBox(0.135 * S, 0.135 * S, L.stockLen, 0.022 * S, 2, 2.45);
  const stockTimber = markNamedPart(makeMesh('anchor_timber_stock', stockTimberGeo, matWood));
  stockTimber.position.set(0, L.stockY, 0);
  anchorGroup.add(stockTimber);
  stockTimberGeo.dispose();

  const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.175 * S, 0.19 * S, 0.022 * S, 2, 2.5));
  const stockCollar = markNamedPart(makeMesh('anchor_stock_collar', stockCollarGeo, matIron));
  stockCollar.position.set(0, L.stockY, 0);
  anchorGroup.add(stockCollar);
  stockCollarGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.156 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.146 * S, 0.146 * S, 0.036 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const zTag = sgn > 0 ? 'f' : 'b';
    for (const [bIdx, frac] of [[1, 0.24], [2, 0.41]]) {
      const bz = sgn * L.stockLen * frac;
      const band = makeMesh(`anchor_stock_band_${zTag}_${bIdx}`, bandGeo, matIron);
      band.position.set(0, L.stockY, bz);
      anchorGroup.add(band);

      for (const sx of [-1, 1]) {
        const riv = makeMesh(`anchor_stock_rivet_${zTag}_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(sx * 0.078 * S, L.stockY, bz);
        anchorGroup.add(riv);
      }
    }
    const endCap = makeMesh(`anchor_stock_cap_${zTag}`, capGeo, matBrass);
    endCap.position.set(0, L.stockY, sgn * (L.stockLen * 0.5 - 0.008 * S));
    anchorGroup.add(endCap);
  }
  bandGeo.dispose();
  capGeo.dispose();
  rivetGeo.dispose();

  // Top Shackle Clevis, Bolt Pin & Forged Ring
  const clevisPts = [
    [-0.048 * S, L.shankH - 0.02 * S, 0],
    [-0.058 * S, L.shankH + 0.07 * S, 0],
    [0, L.shankH + 0.125 * S, 0],
    [0.058 * S, L.shankH + 0.07 * S, 0],
    [0.048 * S, L.shankH - 0.02 * S, 0]
  ];
  const clevisGeo = makeTaperedTube(clevisPts, 0.020 * S, 14, 8, { capEnds: true });
  const clevisMesh = markNamedPart(makeMesh('anchor_shackle_clevis', clevisGeo, matIron));
  anchorGroup.add(clevisMesh);
  clevisGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.078 * S],
    [0.024 * S, -0.078 * S],
    [0.024 * S, -0.056 * S],
    [0.015 * S, -0.056 * S],
    [0.015 * S, 0.056 * S],
    [0.024 * S, 0.056 * S],
    [0.024 * S, 0.078 * S],
    [0, 0.078 * S]
  ], 8);
  const pinMesh = makeMesh('anchor_shackle_pin', pinGeo, matBrass);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.shankH + 0.008 * S, 0);
  anchorGroup.add(pinMesh);
  pinGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 22);
  const ringMesh = markNamedPart(makeMesh('anchor_top_ring', ringGeo, matIron));
  ringMesh.position.set(0, L.ringCenterY + 0.08 * S, 0);
  anchorGroup.add(ringMesh);
  ringGeo.dispose();

  // Front & Back Maritime Brass Crest Medallions + 512px Compass Decal
  const medPts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    medPts.push([Math.cos(ang) * L.rMedallion, Math.sin(ang) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.026 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
  const medFront = markNamedPart(makeMesh('anchor_crest_boss_front', medGeo, matBrass));
  medFront.position.set(0, 0.085 * S, 0.088 * S);
  anchorGroup.add(medFront);
  const medBack = makeMesh('anchor_crest_boss_back', medGeo, matBrass);
  medBack.position.set(0, 0.085 * S, -0.088 * S);
  anchorGroup.add(medBack);
  medGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_maritime_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2114',
      primaryColor: pal.brass,
      accentColor: pal.glow
    });
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('anchor_compass_decal_front', medFront, matCompassDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: anchorGroup
  });
  mountSurfaceDecal('anchor_compass_decal_back', medBack, matCompassDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: anchorGroup
  });

  // Apply dynamic heroic nautical lean AFTER mounting local decals
  anchorGroup.rotation.set(0.05, 0.14, -0.18);

  // 3. Asymmetric Maritime Props: Coiled Hawser Rope, Bollard Lantern & Coastal Accents
  if (hasRopeAndLantern) {
    // Coiled hawser rope stack on front-left deck (strictly inside plinth)
    const coilPts = [];
    const coilTurns = 2.6;
    const coilSamples = 36;
    const rCoilBase = 0.16 * S;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const ang = t * coilTurns * Math.PI * 2;
      const rad = rCoilBase * (1.0 - t * 0.42);
      const y = L.plinthH + 0.028 * S + t * 0.095 * S;
      coilPts.push([-0.30 * S + Math.cos(ang) * rad, y, 0.22 * S + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.026 * S, 36, 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('anchor_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Draped hawser line running from top shackle ring down around stock into the deck coil
    const drapePts = [
      [0.24 * S, L.plinthH + L.ringCenterY * 0.96, 0.02 * S],
      [0.14 * S, L.plinthH + L.stockY * 1.02, 0.19 * S],
      [-0.08 * S, L.plinthH + L.stockY * 0.62, 0.24 * S],
      [-0.24 * S, L.plinthH + 0.24 * S, 0.26 * S],
      [-0.28 * S, L.plinthH + 0.09 * S, 0.22 * S]
    ];
    const drapeGeo = makeTaperedTube(drapePts, 0.024 * S, 24, 8, { capEnds: true });
    const drapeMesh = makeMesh('anchor_rope_drape', drapeGeo, matRope);
    animGroup.add(drapeMesh);
    drapeGeo.dispose();

    // Weathered Mooring Bollard & Hanging Harbor Lantern on +X/+Z side (strictly inside plinth)
    const postX = 0.42 * S;
    const postZ = 0.24 * S;
    const postH = 0.92 * S;
    const bollardGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.076 * S, postH * 0.88],
      [0.092 * S, postH * 0.94],
      [0.080 * S, postH],
      [0, postH + 0.015 * S]
    ], 10);
    const bollard = markNamedPart(makeMesh('cove_lantern_post', bollardGeo, matWood));
    bollard.position.set(postX, L.plinthH - 0.02 * S, postZ);
    bollard.rotation.set(0.03, 0, -0.04);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const postBandGeo = makeLatheProfile([
      [0, 0],
      [0.086 * S, 0],
      [0.086 * S, 0.05 * S],
      [0, 0.05 * S]
    ], 10);
    const postBand = makeMesh('cove_post_iron_band', postBandGeo, matIron);
    postBand.position.set(postX, L.plinthH + postH * 0.72, postZ);
    animGroup.add(postBand);
    postBandGeo.dispose();

    const hookPts = [
      [postX - 0.01 * S, L.plinthH + postH * 0.88, postZ],
      [postX - 0.02 * S, L.plinthH + postH + 0.08 * S, postZ + 0.06 * S],
      [postX - 0.04 * S, L.plinthH + postH + 0.07 * S, postZ + 0.20 * S],
      [postX - 0.04 * S, L.plinthH + postH - 0.02 * S, postZ + 0.22 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.014 * S, 14, 8, { capEnds: true });
    const hookMesh = makeMesh('harbor_lantern_crook', hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanX = postX - 0.04 * S;
    const lanZ = postZ + 0.22 * S;
    const lanTopY = L.plinthH + postH - 0.11 * S;
    makeStrutBetween('harbor_lantern_chain', [lanX, L.plinthH + postH - 0.01 * S, lanZ], [lanX, lanTopY + 0.01 * S, lanZ], 0.009 * S, matIron, {
      parent: animGroup, embed: 0.012 * S
    });

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.085 * S, 0],
      [0.052 * S, 0.048 * S],
      [0.022 * S, 0.078 * S],
      [0, 0.086 * S]
    ], 6);
    const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.08 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.082 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 6);
    const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.25 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.072 * S, 0.145 * S],
      [0, 0.145 * S]
    ], 6);
    const lanGlass = makeMesh('harbor_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.22 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0.018 * S],
      [0.022 * S, 0.065 * S],
      [0, 0.098 * S]
    ], 8);
    const flameCore = markNamedPart(makeMesh('harbor_lantern_flame', flameGeo, matGlow, false));
    flameCore.position.set(lanX, lanTopY - 0.195 * S, lanZ);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lanX + Math.cos(ca) * 0.072 * S;
      const cz = lanZ + Math.sin(ca) * 0.072 * S;
      makeStrutBetween(`harbor_lantern_bar_${c + 1}`, [cx, lanTopY - 0.22 * S, cz], [cx, lanTopY - 0.075 * S, cz], 0.007 * S, matIron, {
        parent: animGroup, embed: 0.010 * S
      });
    }

    // Coastal Starfish Accent on front rock
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const r = i % 2 === 0 ? 0.068 * S : 0.026 * S;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.016 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const starMesh = makeMesh('cove_starfish', starGeo, matCoral);
    starMesh.position.set(0.35 * S, L.plinthH + 0.115 * S, -0.18 * S);
    starMesh.rotation.set(0.18, 0.65, -0.14);
    animGroup.add(starMesh);
    starGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0.22 * S, L.plinthH + L.ringCenterY + 0.20 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_cove_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(anchorGroup, {
    name: 'col_pirate_anchor',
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