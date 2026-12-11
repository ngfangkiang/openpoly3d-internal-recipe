// Asset: harbor_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Admiralty harbor anchor with forged flukes, timber stock, dock cradle plinth, coiled rope & brass lantern.
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: bottom-only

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
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_landmark', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'anchor', 'maritime', 'dock', 'fishing', 'cozy', 'prop', 'nautical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top shackle mooring ring attachment for anchor chains or tow lines',
    top_stack: 'Side mooring bollard or stock crown perch for seagulls, coils, or small props',
    front_entry: 'Front dock edge reference anchor for neighboring harbor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_iron',
      options: ['weathered_iron', 'royal_navy_brass', 'barnacle_verdigris']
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
      max: 1.75,
      step: 0.05
    },
    hasRopeAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockPlinth: {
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
      values: {
        colorway: 'weathered_iron',
        accentColor: '',
        anchorHeight: 1.45,
        hasRopeAndLantern: true,
        hasDockPlinth: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Iron Anchor',
      values: {
        colorway: 'weathered_iron',
        accentColor: '',
        anchorHeight: 1.15,
        hasRopeAndLantern: false,
        hasDockPlinth: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Admiral Monument',
      values: {
        colorway: 'royal_navy_brass',
        accentColor: '',
        anchorHeight: 1.75,
        hasRopeAndLantern: true,
        hasDockPlinth: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern Lit Pier Anchor',
      values: {
        colorway: 'barnacle_verdigris',
        accentColor: '#00E5FF',
        anchorHeight: 1.50,
        hasRopeAndLantern: true,
        hasDockPlinth: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Deckside Rigged Anchor',
      values: {
        colorway: 'royal_navy_brass',
        accentColor: '#FF9E2C',
        anchorHeight: 1.35,
        hasRopeAndLantern: true,
        hasDockPlinth: false,
        nightMode: false,
        scale: 1.05
      }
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
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_iron', 'royal_navy_brass', 'barnacle_verdigris'], 'weathered_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.15, 1.75, 1.45);
  const hasRopeAndLantern = options.hasRopeAndLantern !== undefined ? Boolean(options.hasRopeAndLantern) : true;
  const hasDockPlinth = options.hasDockPlinth !== undefined ? Boolean(options.hasDockPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, hasRopeAndLantern, hasDockPlinth, nightMode, scale: scaleVal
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
    weathered_iron: {
      iron: '#3A414A',
      ironDark: '#2A3038',
      wood: '#8F623B',
      woodDark: '#6A4528',
      brass: '#D4A24C',
      stone: '#767E8A',
      rope: '#C9AA7A',
      glow: '#FF9E2C'
    },
    royal_navy_brass: {
      iron: '#2F3E4E',
      ironDark: '#202B36',
      wood: '#6E3E26',
      woodDark: '#4D2B1A',
      brass: '#E4B84E',
      stone: '#6B7482',
      rope: '#DFCFAF',
      glow: '#FF9E2C'
    },
    barnacle_verdigris: {
      iron: '#455A5C',
      ironDark: '#304042',
      wood: '#7C6D5E',
      woodDark: '#5B4F43',
      brass: '#7DA18F',
      stone: '#6C7578',
      rope: '#C2A880',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = anchorHeight * S;
  const plinthW = 1.24 * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.84 * S;
  const plankH = 0.048 * S;
  const deckTopY = hasDockPlinth ? (plinthH + plankH - 0.008 * S) : 0;
  const crownHeelH = 0.085 * S;
  const crownY = deckTopY + crownHeelH;
  const shankBotY = crownY + 0.015 * S;
  const shankTopY = deckTopY + H * 0.83;
  const stockY = deckTopY + H * 0.72;
  const stockHalfL = H * 0.33;
  const armSpan = H * 0.36;
  const armRise = H * 0.27;
  const rRing = 0.105 * S;
  const rRingTube = 0.023 * S;
  const ringCenterY = shankTopY + 0.075 * S + rRing * 0.68;
  const bollardX = -plinthW * 0.38;
  const bollardZ = -plinthD * 0.26;
  const bollardH = 0.64 * S;

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD, plankH, deckTopY,
    crownHeelH, crownY, shankBotY, shankTopY, stockY, stockHalfL,
    armSpan, armRise, rRing, rRingTube, ringCenterY,
    bollardX, bollardZ, bollardH, hasRopeAndLantern, hasDockPlinth
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_anchor_iron_dark', 'metal_hardware', {
    color: pal.ironDark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_anchor_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_anchor_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_anchor_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matRope = makeMat('mat_anchor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_iron_dark) matByName.mat_anchor_iron_dark.color.set(p.ironDark);
    if (matByName.mat_anchor_wood) matByName.mat_anchor_wood.color.set(p.wood);
    if (matByName.mat_anchor_wood_dark) matByName.mat_anchor_wood_dark.color.set(p.woodDark);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_stone) matByName.mat_anchor_stone.color.set(p.stone);
    if (matByName.mat_anchor_rope) matByName.mat_anchor_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  // ---- 1. Optional Harbor Dock Plinth, Timber Cradle & Mooring Bollard ----
  let plaqueMesh = null;
  if (L.hasDockPlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.96
    }));
    const plinthMesh = markNamedPart(makeMesh('dock_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plankCount = 4;
    const plankW = L.plinthW - 0.06 * S;
    const plankD = (L.plinthD - 0.12 * S) / plankCount - 0.012 * S;
    const plankGeo = makeRoundedBox(plankW, L.plankH, plankD, 0.010 * S, {
      segments: 2, smoothness: smoothVal
    });
    for (let i = 0; i < plankCount; i++) {
      const pz = -L.plinthD * 0.5 + 0.06 * S + (i + 0.5) * ((L.plinthD - 0.12 * S) / plankCount);
      const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
      plank.position.set(0, L.plinthH + L.plankH * 0.5 - 0.008 * S, pz);
      plank.rotation.y = (rand() - 0.5) * 0.025;
      plank.rotation.z = (rand() - 0.5) * 0.014;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    // Twin cradle chocks gripping the anchor crown
    const chockPts = [
      [-0.18 * S, 0],
      [0.18 * S, 0],
      [0.15 * S, 0.11 * S],
      [0.06 * S, 0.075 * S],
      [-0.06 * S, 0.075 * S],
      [-0.15 * S, 0.11 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.072 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    for (const [ci, sz] of [[-1, -0.105 * S], [1, 0.105 * S]]) {
      const chock = makeMesh(`cradle_chock_${ci > 0 ? 'f' : 'b'}`, chockGeo, matWoodDark);
      chock.position.set(0, L.deckTopY - 0.008 * S, sz);
      animGroup.add(chock);

      for (const sx of [-1, 1]) {
        const bolt = makeMesh(`cradle_bolt_${ci > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        bolt.position.set(sx * 0.13 * S, L.deckTopY + 0.095 * S, sz);
        animGroup.add(bolt);
      }
    }
    chockGeo.dispose();

    // Front brass harbor plaque with maritime anchor decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.078 * S, 0.024 * S, 0.007 * S, {
      segments: 2, smoothness: 2.5
    }));
    plaqueMesh = markNamedPart(makeMesh('dock_harbor_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_harbor_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4B84E';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      drawCivilizationMotif(ctx2d, h, h, 'maritime_anchor', {
        bgColor: '#2A2218', primaryColor: '#E4B84E', accentColor: '#FFF3D1', transparentBg: true
      });
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER 07', w * 0.62, h * 0.52, w * 0.58);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('harbor_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.28 * S, 0.062 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Asymmetric rear-left timber mooring bollard post
    const bollardGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.095 * S, 0.05 * S],
      [0.082 * S, 0.07 * S],
      [0.074 * S, L.bollardH - 0.09 * S],
      [0.088 * S, L.bollardH - 0.06 * S],
      [0.088 * S, L.bollardH - 0.025 * S],
      [0.062 * S, L.bollardH],
      [0, L.bollardH]
    ], lodSeg(14, 10));
    const bollardMesh = markNamedPart(makeMesh('dock_mooring_bollard', bollardGeo, matWood));
    bollardMesh.position.set(L.bollardX, L.deckTopY - 0.015 * S, L.bollardZ);
    animGroup.add(bollardMesh);
    bollardGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(0.082 * S, 0.014 * S, 8, lodSeg(14, 10));
    const capRing = makeMesh('bollard_iron_collar', capRingGeo, matIronDark);
    capRing.rotation.x = Math.PI * 0.5;
    capRing.position.set(L.bollardX, L.deckTopY + L.bollardH - 0.085 * S, L.bollardZ);
    animGroup.add(capRing);
    capRingGeo.dispose();
  }

  // ---- 2. Hero Forged Anchor Crown, Curved Arms & Spade Flukes ----
  const crownBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.crownHeelH + 0.04 * S, 0.17 * S, 0.028 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  }));
  const crownBoss = markNamedPart(makeMesh('anchor_crown_boss', crownBossGeo, matIron));
  crownBoss.position.set(0, L.deckTopY + L.crownHeelH * 0.58, 0);
  animGroup.add(crownBoss);
  crownBossGeo.dispose();

  const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.075 * S, 0.165 * S, 0.018 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const crownCollar = makeMesh('anchor_crown_collar', crownCollarGeo, matBrass);
  crownCollar.position.set(0, L.crownY + 0.055 * S, 0);
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const stud = makeMesh(`crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIronDark);
      stud.position.set(sx * 0.052 * S, L.crownY + 0.055 * S, sz * 0.084 * S);
      animGroup.add(stud);
    }
  }

  // Left & Right sweeping forged iron anchor arms + beveled arrowhead fluke palms
  const flukePts = [
    [0, 0.145 * S],
    [0.115 * S, -0.025 * S],
    [0.055 * S, -0.095 * S],
    [0, -0.068 * S],
    [-0.055 * S, -0.095 * S],
    [-0.115 * S, -0.025 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.036 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.165 * S, 0.054 * S, 0.008 * S, {
    segments: 2, smoothness: 2.5, taper: 0.72
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.04 * S, L.crownY + 0.015 * S, 0],
      [sx * L.armSpan * 0.44, L.crownY + 0.012 * S, 0],
      [sx * L.armSpan * 0.78, L.crownY + L.armRise * 0.42, 0],
      [sx * L.armSpan * 0.96, L.crownY + L.armRise * 0.86, 0],
      [sx * L.armSpan, L.crownY + L.armRise, 0]
    ];
    const armRadii = [0.068 * S, 0.064 * S, 0.056 * S, 0.048 * S, 0.040 * S];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, lodSeg(16, 10), 8, {
      profile: 'rect', squareness: 0.72, normalHint: [0, 0, 1]
    }));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const tipX = sx * L.armSpan;
    const tipY = L.crownY + L.armRise;
    const flukeTiltZ = -sx * 0.34;

    const flukePalm = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIronDark));
    flukePalm.position.set(tipX, tipY + 0.012 * S, 0);
    flukePalm.rotation.z = flukeTiltZ;
    animGroup.add(flukePalm);

    const flukeRib = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matIron);
    flukeRib.position.set(tipX, tipY + 0.004 * S, 0);
    flukeRib.rotation.z = flukeTiltZ;
    animGroup.add(flukeRib);

    const flukeCap = makeMesh(`anchor_fluke_stud_${tag}`, rivetGeo, matBrass);
    flukeCap.position.set(tipX - sx * 0.018 * S, tipY - 0.015 * S, 0.026 * S);
    animGroup.add(flukeCap);

    const flukeCapBack = makeMesh(`anchor_fluke_stud_b_${tag}`, rivetGeo, matBrass);
    flukeCapBack.position.set(tipX - sx * 0.018 * S, tipY - 0.015 * S, -0.026 * S);
    animGroup.add(flukeCapBack);
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // ---- 3. Central Tapered Forged Shank & Mid-Shank Collars ----
  const shankPts = [
    [0, L.shankBotY, 0],
    [0, L.shankBotY + (L.shankTopY - L.shankBotY) * 0.38, 0],
    [0, L.shankBotY + (L.shankTopY - L.shankBotY) * 0.78, 0],
    [0, L.shankTopY, 0]
  ];
  const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(shankPts, [
    { t: 0.0, profile: 'rect', scaleX: 0.142 * S, scaleY: 0.142 * S },
    { t: 0.38, profile: 'rect', scaleX: 0.114 * S, scaleY: 0.114 * S },
    { t: 0.78, profile: 'rect', scaleX: 0.102 * S, scaleY: 0.102 * S },
    { t: 1.0, profile: 'rect', scaleX: 0.120 * S, scaleY: 0.120 * S }
  ], { tubularSeg: lodSeg(14, 10), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  animGroup.add(shankMesh);
  shankGeo.dispose();

  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.056 * S, 0.132 * S, 0.012 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const midBand = makeMesh('anchor_mid_collar', midBandGeo, matIronDark);
  midBand.position.set(0, L.shankBotY + (L.shankTopY - L.shankBotY) * 0.42, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  // ---- 4. Admiralty Timber Crossbar Stock (Along Z for Full 3D Cross Depth) ----
  const stockPts = [
    [0, L.stockY, -L.stockHalfL],
    [0, L.stockY, -L.stockHalfL * 0.45],
    [0, L.stockY, 0],
    [0, L.stockY, L.stockHalfL * 0.45],
    [0, L.stockY, L.stockHalfL]
  ];
  const stockGeo = bakeConvexEdgeHighlight(makeLoftSurface(stockPts, [
    { t: 0.0, profile: 'rect', scaleX: 0.105 * S, scaleY: 0.105 * S },
    { t: 0.28, profile: 'rect', scaleX: 0.138 * S, scaleY: 0.134 * S },
    { t: 0.5, profile: 'rect', scaleX: 0.156 * S, scaleY: 0.148 * S },
    { t: 0.72, profile: 'rect', scaleX: 0.138 * S, scaleY: 0.134 * S },
    { t: 1.0, profile: 'rect', scaleX: 0.105 * S, scaleY: 0.105 * S }
  ], { tubularSeg: lodSeg(16, 10), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
  const stockMesh = markNamedPart(makeMesh('anchor_timber_stock', stockGeo, matWood));
  animGroup.add(stockMesh);
  stockGeo.dispose();

  // Iron clamping bands + brass end caps + rivets on timber stock
  const hoopInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.158 * S, 0.152 * S, 0.044 * S, 0.010 * S, {
    segments: 2, smoothness: 2.5
  }));
  const hoopOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.134 * S, 0.130 * S, 0.038 * S, 0.009 * S, {
    segments: 2, smoothness: 2.5
  }));
  const stockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.114 * S, 0.032 * S, 0.010 * S, {
    segments: 2, smoothness: 2.4
  }));

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const hIn = makeMesh(`stock_band_in_${tag}`, hoopInnerGeo, matIronDark);
    hIn.position.set(0, L.stockY, sz * L.stockHalfL * 0.30);
    animGroup.add(hIn);

    const hOut = makeMesh(`stock_band_out_${tag}`, hoopOuterGeo, matBrass);
    hOut.position.set(0, L.stockY, sz * L.stockHalfL * 0.72);
    animGroup.add(hOut);

    const sCap = makeMesh(`stock_endcap_${tag}`, stockCapGeo, matBrass);
    sCap.position.set(0, L.stockY, sz * (L.stockHalfL + 0.004 * S));
    animGroup.add(sCap);

    for (const sx of [-1, 1]) {
      const sr = makeMesh(`stock_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      sr.position.set(sx * 0.078 * S, L.stockY, sz * L.stockHalfL * 0.30);
      animGroup.add(sr);
    }
  }
  hoopInnerGeo.dispose();
  hoopOuterGeo.dispose();
  stockCapGeo.dispose();

  // ---- 5. Top Forged Shackle Lug, Clevis Pin & Mooring Ring ----
  const lugPts = [
    [-0.068 * S, -0.02 * S],
    [0.068 * S, -0.02 * S],
    [0.056 * S, 0.095 * S],
    [0, 0.125 * S],
    [-0.056 * S, 0.095 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.088 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const lugMesh = markNamedPart(makeMesh('anchor_shackle_lug', lugGeo, matIron));
  lugMesh.position.set(0, L.shankTopY - 0.015 * S, 0);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.064 * S],
    [0.028 * S, -0.064 * S],
    [0.028 * S, -0.048 * S],
    [0.018 * S, -0.045 * S],
    [0.018 * S, 0.045 * S],
    [0.028 * S, 0.048 * S],
    [0.028 * S, 0.064 * S],
    [0, 0.064 * S]
  ], lodSeg(12, 8));
  const clevisPin = makeMesh('anchor_clevis_pin', pinGeo, matBrass);
  clevisPin.rotation.x = Math.PI * 0.5;
  clevisPin.position.set(0, L.shankTopY + 0.058 * S, 0);
  animGroup.add(clevisPin);
  pinGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, lodSeg(10, 8), lodSeg(22, 14));
  const mooringRing = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  mooringRing.position.set(0, L.ringCenterY, 0);
  animGroup.add(mooringRing);
  ringGeo.dispose();

  // ---- 6. Optional Coiled Mooring Rope & Warm Brass Harbor Lantern ----
  if (L.hasRopeAndLantern) {
    // Tight helical hemp rope wrap around the upper-mid shank
    const wrapGeo = wrapRibbonOnSurface(
      () => 0.066 * S,
      L.shankBotY + (L.shankTopY - L.shankBotY) * 0.48,
      L.shankBotY + (L.shankTopY - L.shankBotY) * 0.66,
      { turns: 3.5, samples: 44, thickness: 0.022 * S, width: 0.024 * S, embed: 0.006 * S, profile: 'round' }
    );
    const wrapMesh = markNamedPart(makeMesh('anchor_shank_rope_wrap', wrapGeo, matRope));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Flowing catenary mooring rope from top shackle ring down to coiled deck pile
    const coilX = L.hasDockPlinth ? 0.36 * S : 0.30 * S;
    const coilZ = L.hasDockPlinth ? 0.16 * S : 0.18 * S;
    const ropeDrapePts = [
      [0.08 * S, L.ringCenterY - 0.03 * S, 0.02 * S],
      [0.14 * S, L.stockY + 0.095 * S, 0.10 * S],
      [0.24 * S, L.stockY - 0.12 * S, 0.16 * S],
      [0.32 * S, L.deckTopY + 0.24 * S, 0.18 * S],
      [coilX - 0.04 * S, L.deckTopY + 0.055 * S, coilZ]
    ];
    const ropeDrapeGeo = makeTaperedTube(ropeDrapePts, 0.021 * S, lodSeg(18, 12), 8, { profile: 'round' });
    const ropeDrape = markNamedPart(makeMesh('mooring_rope_drape', ropeDrapeGeo, matRope));
    animGroup.add(ropeDrape);
    ropeDrapeGeo.dispose();

    // 3-tier stacked coiled mooring rope resting flush on deckTopY
    for (let tier = 0; tier < 3; tier++) {
      const rCoil = (0.145 - tier * 0.022) * S;
      const rRopeTube = 0.021 * S;
      const coilGeo = new THREE.TorusGeometry(rCoil, rRopeTube, 8, lodSeg(18, 12));
      const coil = makeMesh(`mooring_rope_coil_${tier + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(coilX, L.deckTopY + rRopeTube + tier * (rRopeTube * 1.68), coilZ);
      animGroup.add(coil);
      coilGeo.dispose();
    }

    // Hanging Brass Harbor Lantern (bollard shepherd's hook if plinth active, else stock arm chain)
    let lanternTopX = 0;
    let lanternTopY = 0;
    let lanternTopZ = 0;

    if (L.hasDockPlinth) {
      const hookBaseY = L.deckTopY + L.bollardH - 0.04 * S;
      lanternTopX = L.bollardX + 0.16 * S;
      lanternTopY = hookBaseY + 0.18 * S;
      lanternTopZ = L.bollardZ + 0.16 * S;

      const hookPts = [
        [L.bollardX, hookBaseY - 0.04 * S, L.bollardZ],
        [L.bollardX + 0.02 * S, hookBaseY + 0.20 * S, L.bollardZ + 0.02 * S],
        [L.bollardX + 0.10 * S, hookBaseY + 0.26 * S, L.bollardZ + 0.10 * S],
        [lanternTopX, lanternTopY + 0.02 * S, lanternTopZ]
      ];
      const hookGeo = makeTaperedTube(hookPts, 0.014 * S, 14, 8, { profile: 'round' });
      const hookMesh = markNamedPart(makeMesh('lantern_shepherd_hook', hookGeo, matIronDark));
      animGroup.add(hookMesh);
      hookGeo.dispose();

      makeStrutBetween('lantern_hook_brace', [L.bollardX, hookBaseY - 0.01 * S, L.bollardZ], [L.bollardX + 0.09 * S, hookBaseY + 0.22 * S, L.bollardZ + 0.09 * S], 0.010 * S, matIronDark, {
        embed: 0.012 * S, parent: animGroup
      });
    } else {
      const stockHangZ = L.stockHalfL * 0.56;
      lanternTopX = -0.02 * S;
      lanternTopY = L.stockY - 0.12 * S;
      lanternTopZ = stockHangZ;

      makeStrutBetween('lantern_stock_chain', [0, L.stockY - 0.04 * S, stockHangZ], [lanternTopX, lanternTopY + 0.01 * S, lanternTopZ], 0.011 * S, matIronDark, {
        embed: 0.015 * S, parent: animGroup
      });
    }

    const lanternH = 0.22 * S;
    const lanternBaseY = lanternTopY - lanternH;

    // Brass lantern roof & chimney dome (watertight lathe)
    const roofGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.076 * S, 0.016 * S],
      [0.050 * S, 0.052 * S],
      [0.028 * S, 0.068 * S],
      [0.024 * S, 0.088 * S],
      [0, 0.092 * S]
    ], lodSeg(12, 8));
    const lanternRoof = markNamedPart(makeMesh('harbor_lantern_roof', roofGeo, matBrass));
    lanternRoof.position.set(lanternTopX, lanternTopY - 0.082 * S, lanternTopZ);
    animGroup.add(lanternRoof);
    roofGeo.dispose();

    // Brass lantern base cup (watertight lathe)
    const baseCupGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.066 * S, 0.018 * S],
      [0.068 * S, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(12, 8));
    const lanternBase = makeMesh('harbor_lantern_base', baseCupGeo, matBrass);
    lanternBase.position.set(lanternTopX, lanternBaseY, lanternTopZ);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    // Translucent glass globe + inner warm emissive flame core
    const rGlass = 0.052 * S;
    const glassH = lanternH - 0.105 * S;
    const glassGeo = new THREE.CylinderGeometry(rGlass * 0.96, rGlass * 0.90, glassH, lodSeg(12, 8));
    const lanternGlass = makeMesh('harbor_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternTopX, lanternBaseY + 0.034 * S + glassH * 0.5, lanternTopZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11
    });
    const lanternCore = markNamedPart(makeMesh('harbor_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(lanternTopX, lanternBaseY + 0.038 * S + glassH * 0.45, lanternTopZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    // 4 protective brass cage bars
    for (let b = 0; b < 4; b++) {
      const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
      const bx = lanternTopX + Math.cos(ang) * (rGlass + 0.010 * S);
      const bz = lanternTopZ + Math.sin(ang) * (rGlass + 0.010 * S);
      makeStrutBetween(
        `lantern_cage_bar_${b + 1}`,
        [bx, lanternBaseY + 0.024 * S, bz],
        [bx, lanternTopY - 0.072 * S, bz],
        0.0055 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  rivetGeo.dispose();

  // ---- 7. Standard Sockets & Analytical Collider ----
  addSocket('slot_1', animGroup, [0, L.ringCenterY + L.rRing, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    L.hasDockPlinth ? [L.bollardX, L.deckTopY + L.bollardH, L.bollardZ] : [0, L.stockY + 0.076 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );
  addSocket('front_entry', animGroup, [0, L.deckTopY, L.hasDockPlinth ? L.plinthD * 0.5 : L.stockHalfL], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_anchor',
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