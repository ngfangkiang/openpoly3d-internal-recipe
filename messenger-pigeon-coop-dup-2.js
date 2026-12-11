// Asset: messenger_pigeon_coop | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'messenger_pigeon_coop',
  name: 'Messenger Pigeon Coop',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'courier_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'pigeon', 'coop', 'dovecote', 'messenger', 'wood', 'lantern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the roosting loft cavity for a perched messenger pigeon or nest prop',
    slot_1: 'Front landing perch shelf for an arriving pigeon or message scroll pickup',
    top_stack: 'Rear roof ridge mount for small weather accessories or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'nordic_pine', 'slate_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coopWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasSideLanternAndScrolls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Royal Oak Courier Loft',
      values: {
        colorway: 'royal_oak',
        accentColor: '',
        coopWidth: 0.78,
        hasSideLanternAndScrolls: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pine Field Coop',
      values: {
        colorway: 'nordic_pine',
        accentColor: '',
        coopWidth: 0.62,
        hasSideLanternAndScrolls: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Manor Dovecote',
      values: {
        colorway: 'slate_manor',
        accentColor: '',
        coopWidth: 0.98,
        hasSideLanternAndScrolls: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Loft',
      values: {
        colorway: 'royal_oak',
        accentColor: '#FF9E2C',
        coopWidth: 0.82,
        hasSideLanternAndScrolls: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open Ranger Roost',
      values: {
        colorway: 'nordic_pine',
        accentColor: '#00E5FF',
        coopWidth: 0.90,
        hasSideLanternAndScrolls: false,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wax_sealed_scroll_bundle',
    'wooden_camp_signpost',
    'brass_field_lantern',
    'courier_leather_satchel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'nordic_pine', 'slate_manor'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coopWidth = clamp(options.coopWidth, 0.62, 0.98, 0.78);
  const hasSideLanternAndScrolls = options.hasSideLanternAndScrolls !== undefined
    ? Boolean(options.hasSideLanternAndScrolls)
    : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coopWidth, hasSideLanternAndScrolls, openAmount, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      roof: '#7A3E32',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      wax: '#C93B4B',
      straw: '#D8B268',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      wood: '#B88952',
      darkWood: '#7D5731',
      roof: '#3B6E5C',
      stone: '#878E96',
      iron: '#3E4652',
      brass: '#D8AC55',
      leather: '#6A4428',
      wax: '#B83B4A',
      straw: '#E2C285',
      glow: '#FFB347'
    },
    slate_manor: {
      wood: '#7E6450',
      darkWood: '#4E3B2E',
      roof: '#465466',
      stone: '#6D7682',
      iron: '#2F3640',
      brass: '#E0B45A',
      leather: '#4B3222',
      wax: '#2F6FD6',
      straw: '#CFAF72',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const coopW = coopWidth * S;
  const coopH = 0.60 * S;
  const coopD = 0.52 * S;
  const plinthW = coopW * 0.88;
  const plinthH = 0.11 * S;
  const plinthD = coopD * 0.96;
  const postW = 0.145 * S;
  const postH = 0.84 * S;
  const deckW = coopW + 0.11 * S;
  const deckH = 0.056 * S;
  const deckD = coopD + 0.20 * S;
  const deckZ = 0.055 * S;
  const deckCenterY = plinthH + postH + deckH * 0.5;
  const deckTopY = plinthH + postH + deckH;
  const deckFrontZ = deckZ + deckD * 0.5;
  const coopCenterY = deckTopY + coopH * 0.5 - 0.008 * S;
  const coopTopY = coopCenterY + coopH * 0.5;
  const coopFrontZ = coopD * 0.5;
  const coopBackZ = -coopD * 0.5;
  const wallBorder = 0.056 * S;
  const innerW = coopW - wallBorder * 2;
  const innerH = coopH - wallBorder * 2;
  const doorLeafW = innerW * 0.5 - 0.004 * S;
  const doorLeafH = innerH - 0.006 * S;
  const roofW = coopW + 0.22 * S;
  const roofD = coopD + 0.22 * S;
  const roofPitchH = 0.34 * S;
  const roofThick = 0.040 * S;
  const roofSag = 0.032 * S;
  const roofBaseY = coopTopY - 0.014 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, coopW, coopH, coopD,
    plinthW, plinthH, plinthD,
    postW, postH,
    deckW, deckH, deckD, deckZ, deckCenterY, deckTopY, deckFrontZ,
    coopCenterY, coopTopY, coopFrontZ, coopBackZ,
    wallBorder, innerW, innerH, doorLeafW, doorLeafH,
    roofW, roofD, roofPitchH, roofThick, roofSag, roofBaseY,
    smoothness, hasSideLanternAndScrolls
  });

  const matWood = makeMat('mat_coop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_coop_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_coop_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_coop_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_coop_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_coop_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_coop_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matScroll = makeMat('mat_coop_scroll', 'primary_surface', {
    color: '#F5E9D3', roughness: 0.76, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_coop_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });
  const matStraw = makeMat('mat_coop_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_coop_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_coop_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coop_wood) matByName.mat_coop_wood.color.set(p.wood);
    if (matByName.mat_coop_dark_wood) matByName.mat_coop_dark_wood.color.set(p.darkWood);
    if (matByName.mat_coop_roof) matByName.mat_coop_roof.color.set(p.roof);
    if (matByName.mat_coop_stone) matByName.mat_coop_stone.color.set(p.stone);
    if (matByName.mat_coop_iron) matByName.mat_coop_iron.color.set(p.iron);
    if (matByName.mat_coop_brass) matByName.mat_coop_brass.color.set(p.brass);
    if (matByName.mat_coop_leather) matByName.mat_coop_leather.color.set(p.leather);
    if (matByName.mat_coop_wax) matByName.mat_coop_wax.color.set(p.wax);
    if (matByName.mat_coop_straw) matByName.mat_coop_straw.color.set(p.straw);
    if (matByName.mat_coop_lantern_glow) {
      matByName.mat_coop_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coop_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_coop_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Stone Plinth & Timber Stand
  const standGroup = makeGroup('coop_stand_group');
  animGroup.add(standGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 0.90 }
  ));
  const plinthMesh = markNamedPart(makeMesh('coop_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  standGroup.add(plinthMesh);
  plinthGeo.dispose();

  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW + 0.036 * S, 0.044 * S, L.postW + 0.036 * S, 0.010 * S, { segments: 2, smoothness: 2.6 }
  ));
  const postBaseCollar = makeMesh('post_base_collar', postCollarGeo, matIron);
  postBaseCollar.position.set(0, L.plinthH + 0.018 * S, 0);
  standGroup.add(postBaseCollar);

  const postMidCollar = makeMesh('post_mid_collar', postCollarGeo, matIron);
  postMidCollar.position.set(0, L.plinthH + L.postH * 0.44, 0);
  standGroup.add(postMidCollar);
  postCollarGeo.dispose();

  const postGeo = makeRoundedBox(
    L.postW, L.postH + 0.03 * S, L.postW, 0.014 * S, { segments: 2, smoothness: L.smoothness, taper: 0.94 }
  );
  const postMesh = markNamedPart(makeMesh('coop_support_post', postGeo, matDarkWood));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5 - 0.005 * S, 0);
  standGroup.add(postMesh);
  postGeo.dispose();

  const braceStartY = L.plinthH + L.postH * 0.56;
  const braceEndY = L.deckCenterY - L.deckH * 0.35;
  const rBrace = 0.026 * S;
  const braceTargets = [
    ['l', [L.postW * 0.35, braceStartY, 0], [L.coopW * 0.42, braceEndY, 0]],
    ['r', [-L.postW * 0.35, braceStartY, 0], [-L.coopW * 0.42, braceEndY, 0]],
    ['f', [0, braceStartY, L.postW * 0.35], [0, braceEndY, L.coopD * 0.42]],
    ['b', [0, braceStartY, -L.postW * 0.35], [0, braceEndY, -L.coopD * 0.42]]
  ];
  for (const [tag, pA, pB] of braceTargets) {
    makeStrutBetween(`stand_knee_brace_${tag}`, pA, pB, rBrace, matDarkWood, {
      embed: 0.022 * S, radialSeg: 8, parent: standGroup
    });
  }

  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`plinth_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matIron);
      shoe.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0.022 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      standGroup.add(shoe);
    }
  }
  footShoeGeo.dispose();

  // 2. Coop Platform Deck & Front Landing Perch
  const houseGroup = makeGroup('coop_house_group');
  animGroup.add(houseGroup);

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deckW, L.deckH, L.deckD, 0.012 * S, { segments: 2, smoothness: L.smoothness }
  ));
  const deckMesh = markNamedPart(makeMesh('coop_platform_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.deckCenterY, L.deckZ);
  houseGroup.add(deckMesh);
  deckGeo.dispose();

  const rPerch = 0.015 * S;
  const perchBarZ = L.deckFrontZ - 0.018 * S;
  const perchBarY = L.deckTopY + 0.048 * S;
  makeStrutBetween(
    'front_perch_rod',
    [-L.coopW * 0.44, perchBarY, perchBarZ],
    [L.coopW * 0.44, perchBarY, perchBarZ],
    rPerch,
    matWood,
    { embed: 0.004 * S, radialSeg: 10, parent: houseGroup }
  );
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `perch_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.coopW * 0.34, L.deckTopY - 0.008 * S, L.deckFrontZ - 0.052 * S],
      [sx * L.coopW * 0.34, perchBarY, perchBarZ],
      0.011 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: houseGroup }
    );
  }

  // Turned brass water/seed dish on front-left perch balcony
  const dishGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.056 * S, 0.024 * S],
    [0.052 * S, 0.036 * S],
    [0.042 * S, 0.036 * S],
    [0.036 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const dishMesh = markNamedPart(makeMesh('coop_feed_dish', dishGeo, matBrass));
  dishMesh.position.set(-L.coopW * 0.28, L.deckTopY - 0.006 * S, L.deckFrontZ - 0.068 * S);
  houseGroup.add(dishMesh);
  dishGeo.dispose();

  // 3. Main Hollow Coop Loft House (upAxis: '+z' true hollow cavity)
  const loftGeo = makeRecessedPanel(
    L.coopW, L.coopH, L.coopD,
    L.wallBorder, L.coopD * 0.78, 0.014 * S,
    { upAxis: '+z' }
  );
  const loftMesh = markNamedPart(makeMesh('coop_loft_body', loftGeo, matWood));
  loftMesh.position.set(0, L.coopCenterY, 0);
  houseGroup.add(loftMesh);
  loftGeo.dispose();

  // Corner timber battens & forged iron straps (front + back 4-view polish)
  const battenGeo = makeRoundedBox(0.044 * S, L.coopH + 0.010 * S, 0.044 * S, 0.008 * S, 1, 2.8);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.056 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const batten = makeMesh(`coop_batten_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, battenGeo, matDarkWood);
      batten.position.set(
        sx * (L.coopW * 0.5 - 0.012 * S),
        L.coopCenterY,
        sz * (L.coopD * 0.5 - 0.012 * S)
      );
      houseGroup.add(batten);

      for (const [syIdx, sy] of [[1, L.coopCenterY - L.coopH * 0.34], [2, L.coopCenterY + L.coopH * 0.34]]) {
        const strap = makeMesh(`coop_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${syIdx}`, strapGeo, matIron);
        strap.position.set(
          sx * (L.coopW * 0.5 - 0.008 * S),
          sy,
          sz * (L.coopD * 0.5 - 0.008 * S)
        );
        houseGroup.add(strap);

        const riv = makeMesh(`coop_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${syIdx}`, rivetGeo, matBrass);
        riv.position.set(
          sx * (L.coopW * 0.5 + 0.016 * S),
          sy,
          sz * (L.coopD * 0.5 + 0.012 * S)
        );
        houseGroup.add(riv);
      }
    }
  }
  battenGeo.dispose();
  strapGeo.dispose();
  rivetGeo.dispose();

  // Back-3/4 Polish: Rear clean-out shutter panel + iron hinges & slide bolt
  const rearShutterGeo = makeRecessedPanel(
    L.coopW * 0.58, L.coopH * 0.52, 0.028 * S, 0.032 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }
  );
  const rearShutter = markNamedPart(makeMesh('coop_rear_shutter', rearShutterGeo, matDarkWood));
  rearShutter.position.set(0, L.coopCenterY - 0.02 * S, L.coopBackZ - 0.012 * S);
  houseGroup.add(rearShutter);
  rearShutterGeo.dispose();

  const rearBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  const rearBolt = makeMesh('coop_rear_bolt', rearBoltGeo, matBrass);
  rearBolt.position.set(0, L.coopCenterY - 0.02 * S, L.coopBackZ - 0.028 * S);
  houseGroup.add(rearBolt);
  rearBoltGeo.dispose();

  // Left (-X) Side Louver Vent Window
  const sideVentGeo = makeRecessedPanel(
    0.028 * S, L.coopH * 0.38, L.coopD * 0.44, 0.026 * S, 0.012 * S, 0.006 * S, { upAxis: '-x' }
  );
  const sideVent = makeMesh('coop_side_vent', sideVentGeo, matDarkWood);
  sideVent.position.set(-L.coopW * 0.5 - 0.010 * S, L.coopCenterY + 0.04 * S, 0);
  houseGroup.add(sideVent);
  sideVentGeo.dispose();

  // 4. Interior Roosting Loft Details (Shelves, Perches, Straw Nests)
  const shelfGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.024 * S, L.coopD * 0.66, 0.006 * S, 1, 2.6);
  const midShelf = makeMesh('coop_interior_shelf', shelfGeo, matDarkWood);
  midShelf.position.set(0, L.coopCenterY + 0.015 * S, -0.04 * S);
  houseGroup.add(midShelf);
  shelfGeo.dispose();

  const dividerGeo = makeRoundedBox(0.022 * S, L.innerH * 0.48, L.coopD * 0.60, 0.005 * S, 1, 2.6);
  const lowerDivider = makeMesh('coop_interior_divider', dividerGeo, matDarkWood);
  lowerDivider.position.set(0, L.coopCenterY - L.innerH * 0.24, -0.05 * S);
  houseGroup.add(lowerDivider);
  dividerGeo.dispose();

  makeStrutBetween(
    'interior_perch_upper',
    [-L.innerW * 0.48, L.coopCenterY + L.innerH * 0.22, 0.04 * S],
    [L.innerW * 0.48, L.coopCenterY + L.innerH * 0.22, 0.04 * S],
    0.012 * S,
    matWood,
    { embed: 0.008 * S, radialSeg: 8, parent: houseGroup }
  );

  const nestGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 10, hSeg: 7, amp: 0.09, freq: 3.2, scaleX: 1.12, scaleY: 0.38, scaleZ: 1.04, seed: 11
  });
  for (const [ni, nx] of [[1, -L.innerW * 0.25], [2, L.innerW * 0.25]]) {
    const nest = makeMesh(`coop_straw_nest_${ni}`, nestGeo, matStraw);
    nest.position.set(nx, L.coopCenterY - L.innerH * 0.42, -0.05 * S);
    nest.rotation.y = (rand() - 0.5) * 0.4;
    houseGroup.add(nest);
  }
  nestGeo.dispose();

  // 5. Double Hinged Lattice Coop Doors (Zeroed Rest Pose + Safe Sweep Clearance)
  const doorStileW = 0.034 * S;
  const doorRailH = 0.034 * S;
  const doorThick = 0.026 * S;
  const doorHingeZ = L.coopFrontZ + 0.006 * S;

  const stileGeo = makeRoundedBox(doorStileW, L.doorLeafH, doorThick, 0.006 * S, 1, 2.8);
  const railGeo = makeRoundedBox(L.doorLeafW - doorStileW * 1.6, doorRailH, doorThick - 0.006 * S, 0.005 * S, 1, 2.8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 3.0));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 3.0));

  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const pivotX = isLeft ? -L.innerW * 0.5 : L.innerW * 0.5;
    const leafDir = isLeft ? 1 : -1;
    const openAngle = isLeft ? -openAmount * 1.48 : openAmount * 1.48;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, L.coopCenterY, doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [-95, 0] } : { y: [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngle, 0] });

    const outerStile = makeMesh(`door_${side}_outer_stile`, stileGeo, matDarkWood);
    outerStile.position.set(leafDir * (doorStileW * 0.5), 0, 0);
    doorOffset.add(outerStile);

    const innerStile = makeMesh(`door_${side}_inner_stile`, stileGeo, matDarkWood);
    innerStile.position.set(leafDir * (L.doorLeafW - doorStileW * 0.5), 0, 0);
    doorOffset.add(innerStile);

    const topRail = makeMesh(`door_${side}_top_rail`, railGeo, matDarkWood);
    topRail.position.set(leafDir * (L.doorLeafW * 0.5), L.doorLeafH * 0.5 - doorRailH * 0.5, 0);
    doorOffset.add(topRail);

    const botRail = makeMesh(`door_${side}_bot_rail`, railGeo, matDarkWood);
    botRail.position.set(leafDir * (L.doorLeafW * 0.5), -L.doorLeafH * 0.5 + doorRailH * 0.5, 0);
    doorOffset.add(botRail);

    const barCount = 3;
    const barSpan = L.doorLeafW - doorStileW * 2;
    for (let bi = 0; bi < barCount; bi++) {
      const frac = (bi + 1) / (barCount + 1);
      const bx = leafDir * (doorStileW + barSpan * frac);
      makeStrutBetween(
        `door_${side}_bar_${bi + 1}`,
        [bx, -L.doorLeafH * 0.5 + doorRailH * 0.6, 0],
        [bx, L.doorLeafH * 0.5 - doorRailH * 0.6, 0],
        0.007 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: doorOffset }
      );
    }

    for (const [hi, hy] of [[1, L.doorLeafH * 0.30], [2, -L.doorLeafH * 0.30]]) {
      const hStrap = makeMesh(`door_${side}_hinge_${hi}`, hingeStrapGeo, matIron);
      hStrap.position.set(leafDir * 0.032 * S, hy, doorThick * 0.5 + 0.004 * S);
      doorOffset.add(hStrap);
    }

    const latch = makeMesh(`door_${side}_latch`, latchGeo, matBrass);
    latch.position.set(leafDir * (L.doorLeafW - doorStileW * 0.45), 0, doorThick * 0.5 + 0.008 * S);
    doorOffset.add(latch);
  }
  stileGeo.dispose();
  railGeo.dispose();
  hingeStrapGeo.dispose();
  latchGeo.dispose();

  // 6. Flared Shingled Gable Roof, Pediment & Turned Brass Finial
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('coop_flared_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, 0);
  houseGroup.add(roofMesh);
  roofGeo.dispose();

  const gablePts = [
    [-L.coopW * 0.48, 0],
    [L.coopW * 0.48, 0],
    [0, L.roofPitchH - 0.025 * S]
  ];
  const gableGeo = makeBeveledExtrude(gablePts, 0.044 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
  for (const [gTag, gz] of [['f', L.coopFrontZ - 0.024 * S], ['b', L.coopBackZ + 0.024 * S]]) {
    const gable = makeMesh(`coop_gable_${gTag}`, gableGeo, matWood);
    gable.position.set(0, L.coopTopY - 0.012 * S, gz);
    houseGroup.add(gable);
  }
  gableGeo.dispose();

  // Upper gable pigeon entry medallion ring (front) + brass vent ring (back)
  const archRingGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 16);
  const frontEntryRing = makeMesh('gable_entry_ring_f', archRingGeo, matBrass);
  frontEntryRing.position.set(0, L.coopTopY + L.roofPitchH * 0.36, L.coopFrontZ + 0.004 * S);
  houseGroup.add(frontEntryRing);

  const backVentRing = makeMesh('gable_vent_ring_b', archRingGeo, matIron);
  backVentRing.position.set(0, L.coopTopY + L.roofPitchH * 0.36, L.coopBackZ - 0.004 * S);
  houseGroup.add(backVentRing);
  archRingGeo.dispose();

  const entryBackingGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.018 * S, 14);
  entryBackingGeo.rotateX(Math.PI / 2);
  const frontEntryHole = makeMesh('gable_entry_hole', entryBackingGeo, matIron);
  frontEntryHole.position.set(0, L.coopTopY + L.roofPitchH * 0.36, L.coopFrontZ - 0.002 * S);
  houseGroup.add(frontEntryHole);
  entryBackingGeo.dispose();

  // Heavy ridge beam & turned brass finial spire
  const ridgeTopY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, L.roofD + 0.036 * S, 0.010 * S, 1, 2.8));
  const ridgeMesh = markNamedPart(makeMesh('coop_roof_ridge', ridgeGeo, matDarkWood));
  ridgeMesh.position.set(0, ridgeTopY + 0.022 * S, 0);
  houseGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.030 * S, 0.035 * S],
    [0.016 * S, 0.065 * S],
    [0.028 * S, 0.105 * S],
    [0.012 * S, 0.155 * S],
    [0.004 * S, 0.215 * S],
    [0, 0.225 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('coop_roof_finial', finialGeo, matBrass));
  finialMesh.position.set(0, ridgeTopY + 0.036 * S, L.roofD * 0.26);
  houseGroup.add(finialMesh);
  finialGeo.dispose();

  // Front Courier Post Crest Decal on Platform Apron
  const matCourierDecal = makeCanvasDecal('mat_coop_courier_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E9D3';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL POST', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('coop_front_plaque', plinthMesh, matCourierDecal, [L.plinthW * 0.52, L.plinthH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: standGroup
  });

  // 7. Asymmetric Macro Accent: Hanging Brass Lantern & Leather Scroll Tube Rack
  if (L.hasSideLanternAndScrolls) {
    const sideX = L.coopW * 0.5;
    const armOutX = sideX + 0.175 * S;
    const armY = L.coopTopY - 0.11 * S;
    const armZ = -0.02 * S;

    const armCurve = [
      [sideX - 0.015 * S, armY, armZ],
      [sideX + 0.075 * S, armY + 0.032 * S, armZ],
      [armOutX, armY + 0.014 * S, armZ],
      [armOutX, armY - 0.036 * S, armZ]
    ];
    const armGeo = makeTaperedTube(armCurve, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 12, 8);
    const armMesh = markNamedPart(makeMesh('lantern_iron_bracket', armGeo, matIron));
    houseGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [sideX - 0.012 * S, armY - 0.14 * S, armZ],
      [sideX + 0.105 * S, armY + 0.016 * S, armZ],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: houseGroup }
    );

    const lanternY = armY - 0.135 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.048 * S, 0.034 * S],
      [0.020 * S, 0.062 * S],
      [0, 0.072 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('courier_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(armOutX, lanternY + 0.042 * S, armZ);
    houseGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.056 * S, 0.022 * S],
      [0.052 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 12);
    const lanternBase = makeMesh('courier_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(armOutX, lanternY - 0.088 * S, armZ);
    houseGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassCylGeo = new THREE.CylinderGeometry(0.044 * S, 0.040 * S, 0.102 * S, 12);
    const lanternGlass = makeMesh('courier_lantern_glass', glassCylGeo, matGlass, false);
    lanternGlass.position.set(armOutX, lanternY - 0.008 * S, armZ);
    houseGroup.add(lanternGlass);
    glassCylGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.012 * S],
      [0.015 * S, 0.038 * S],
      [0.005 * S, 0.062 * S],
      [0, 0.068 * S]
    ], 10);
    const lanternCore = markNamedPart(makeMesh('courier_lantern_core', flameGeo, matGlow, false));
    lanternCore.position.set(armOutX, lanternY - 0.044 * S, armZ);
    houseGroup.add(lanternCore);
    flameGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ang = mi * Math.PI * 0.5 + Math.PI * 0.25;
      const mx = armOutX + Math.cos(ang) * 0.046 * S;
      const mz = armZ + Math.sin(ang) * 0.046 * S;
      makeStrutBetween(
        `lantern_mullion_${mi + 1}`,
        [mx, lanternY - 0.058 * S, mz],
        [mx, lanternY + 0.046 * S, mz],
        0.005 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: houseGroup }
      );
    }

    // Leather-Strapped Messenger Scroll Rack mounted on +X lower coop wall
    const rackX = sideX + 0.046 * S;
    const rackY = L.coopCenterY - 0.12 * S;
    const rackGeo = makeRoundedBox(0.092 * S, 0.145 * S, 0.175 * S, 0.012 * S, 1, 2.5);
    const rackMesh = markNamedPart(makeMesh('courier_scroll_rack', rackGeo, matLeather));
    rackMesh.position.set(rackX, rackY, -0.02 * S);
    houseGroup.add(rackMesh);
    rackGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.021 * S, 0.012 * S],
      [0.018 * S, 0.175 * S],
      [0.021 * S, 0.195 * S],
      [0, 0.195 * S]
    ], 10);
    const sealGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [si, szOff] of [[1, -0.048 * S], [2, 0], [3, 0.048 * S]]) {
      const sc = makeMesh(`messenger_scroll_${si}`, scrollGeo, matScroll);
      sc.position.set(rackX + 0.004 * S, rackY - 0.025 * S, -0.02 * S + szOff);
      sc.rotation.z = -0.14 + (rand() - 0.5) * 0.06;
      houseGroup.add(sc);

      const seal = makeMesh(`messenger_scroll_seal_${si}`, sealGeo, matWax);
      seal.position.set(rackX + 0.036 * S, rackY + 0.072 * S, -0.02 * S + szOff);
      houseGroup.add(seal);
    }
    scrollGeo.dispose();
    sealGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coopCenterY - 0.06 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.coopW * 0.16, L.deckTopY + 0.006 * S, L.deckFrontZ - 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, ridgeTopY + 0.048 * S, -L.roofD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_coop_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(houseGroup, {
    name: 'col_coop_house',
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