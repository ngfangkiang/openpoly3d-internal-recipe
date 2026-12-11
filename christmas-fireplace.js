// Asset: christmas_fireplace | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'christmas_fireplace',
  name: 'Christmas Fireplace',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'warm_light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'fireplace', 'hearth', 'mantel', 'cozy', 'winter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the mantel shelf for displaying holiday clocks, snow globes, or figurines',
    slot_1: 'Left mantel shelf surface for candlesticks, mugs, or small seasonal props',
    slot_2: 'Right mantel shelf surface for nutcrackers, pine cones, or small seasonal props',
    interior_socket: 'Inside the recessed firebox grate for additional fire VFX or ember cores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_brick',
      options: ['classic_brick', 'nordic_stone', 'gingerbread_lodge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.36,
      max: 2.08,
      step: 0.08
    },
    stockingCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasGarlandAndWreath: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brick Hearth',
      values: {
        colorway: 'classic_brick',
        accentColor: '',
        hearthWidth: 1.68,
        stockingCount: 3,
        hasGarlandAndWreath: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Nordic Hearth',
      values: {
        colorway: 'nordic_stone',
        accentColor: '',
        hearthWidth: 1.36,
        stockingCount: 0,
        hasGarlandAndWreath: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Lodge Fireplace',
      values: {
        colorway: 'gingerbread_lodge',
        accentColor: '',
        hearthWidth: 2.08,
        stockingCount: 4,
        hasGarlandAndWreath: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Christmas Eve Glow',
      values: {
        colorway: 'classic_brick',
        accentColor: '#FF9E2C',
        hearthWidth: 1.76,
        stockingCount: 3,
        hasGarlandAndWreath: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimal Winter Mantel',
      values: {
        colorway: 'nordic_stone',
        accentColor: '#00E5FF',
        hearthWidth: 1.84,
        stockingCount: 2,
        hasGarlandAndWreath: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'decorated_christmas_tree',
    'wrapped_gift_box_stack',
    'holiday_wreath_door',
    'cozy_hot_cocoa_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_brick', 'nordic_stone', 'gingerbread_lodge'], 'classic_brick');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthWidth = clamp(options.hearthWidth, 1.36, 2.08, 1.68);
  const stockingCount = clampInt(options.stockingCount, 0, 4, 3);
  const hasGarlandAndWreath = options.hasGarlandAndWreath !== undefined ? Boolean(options.hasGarlandAndWreath) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hearthWidth, stockingCount, hasGarlandAndWreath, nightMode, scale: scaleVal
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
    classic_brick: {
      masonry: '#9E4B3B',
      quoin: '#B86A54',
      hearth: '#6C737E',
      wood: '#7A4C2A',
      woodDark: '#56331B',
      iron: '#323842',
      brass: '#D4A24C',
      pine: '#2E6F40',
      festiveRed: '#C93B4B',
      festiveGreen: '#357A4B',
      cream: '#FFF5E4',
      flame: '#FF9E2C',
      ember: '#FF5E1A'
    },
    nordic_stone: {
      masonry: '#87919E',
      quoin: '#A3ACB8',
      hearth: '#59616D',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#2E343D',
      brass: '#DFB664',
      pine: '#326E52',
      festiveRed: '#C4424E',
      festiveGreen: '#2F6FD6',
      cream: '#F5F7FA',
      flame: '#FFA73B',
      ember: '#FF6B2B'
    },
    gingerbread_lodge: {
      masonry: '#8A5D44',
      quoin: '#A8795B',
      hearth: '#5E534D',
      wood: '#6B3E22',
      woodDark: '#472714',
      iron: '#363332',
      brass: '#E0AC48',
      pine: '#296338',
      festiveRed: '#D43D4A',
      festiveGreen: '#3B8C5A',
      cream: '#FFF3DC',
      flame: '#FF9824',
      ember: '#FF5414'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_brick;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hearthW = hearthWidth * S;
  const hearthD = 0.80 * S;
  const hearthSubH = 0.045 * S;
  const hearthH = 0.145 * S;
  const bodyW = hearthW * 0.84;
  const bodyH = 1.16 * S;
  const bodyD = 0.56 * S;
  const bodyZ = -0.10 * S;
  const bodyCenterY = hearthH + bodyH * 0.5 - 0.008 * S;
  const fireboxBorder = Math.min(bodyW * 0.21, bodyH * 0.165);
  const recessDepth = bodyD * 0.66;
  const cavityFloorY = bodyCenterY - bodyH * 0.5 + fireboxBorder;
  const cavityTopY = bodyCenterY + bodyH * 0.5 - fireboxBorder;
  const cavityInnerW = bodyW - fireboxBorder * 2;
  const cavityFrontZ = bodyZ + bodyD * 0.5;
  const cavityBackZ = cavityFrontZ - recessDepth;
  const mantelW = hearthW * 0.96;
  const mantelH = 0.11 * S;
  const mantelD = bodyD + 0.17 * S;
  const mantelZ = bodyZ + 0.055 * S;
  const mantelY = hearthH + bodyH + mantelH * 0.5 - 0.014 * S;
  const mantelTopY = mantelY + mantelH * 0.5;
  const mantelFrontZ = mantelZ + mantelD * 0.5;
  const chimneyW = bodyW * 0.68;
  const chimneyH = 0.92 * S;
  const chimneyD = bodyD * 0.84;
  const chimneyZ = bodyZ - (bodyD - chimneyD) * 0.5;
  const chimneyY = mantelTopY + chimneyH * 0.5 - 0.014 * S;
  const chimneyFrontZ = chimneyZ + chimneyD * 0.5;
  const crownW = chimneyW + 0.09 * S;
  const crownH = 0.09 * S;
  const crownD = chimneyD + 0.09 * S;
  const crownY = mantelTopY + chimneyH + crownH * 0.5 - 0.024 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, hearthW, hearthD, hearthSubH, hearthH,
    bodyW, bodyH, bodyD, bodyZ, bodyCenterY,
    fireboxBorder, recessDepth, cavityFloorY, cavityTopY, cavityInnerW, cavityFrontZ, cavityBackZ,
    mantelW, mantelH, mantelD, mantelZ, mantelY, mantelTopY, mantelFrontZ,
    chimneyW, chimneyH, chimneyD, chimneyZ, chimneyY, chimneyFrontZ,
    crownW, crownH, crownD, crownY, sm
  });

  const matMasonry = makeMat('mat_fp_masonry', 'stone_mineral', {
    color: pal.masonry, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matQuoin = makeMat('mat_fp_quoin', 'stone_mineral', {
    color: pal.quoin, roughness: 0.85, metalness: 0.03, microKind: 'stone'
  });
  const matHearth = makeMat('mat_fp_hearth', 'stone_mineral', {
    color: pal.hearth, roughness: 0.82, metalness: 0.04, microKind: 'stone'
  });
  const matSoot = makeMat('mat_fp_soot', 'stone_mineral', {
    color: '#25262B', roughness: 0.92, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_fp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_fp_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'bark'
  });
  const matIron = makeMat('mat_fp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_fp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matPine = makeMat('mat_fp_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matRedCloth = makeMat('mat_fp_red_cloth', 'cloth_accent', {
    color: pal.festiveRed, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGreenCloth = makeMat('mat_fp_green_cloth', 'cloth_accent', {
    color: pal.festiveGreen, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_fp_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBaubleGold = makeMat('mat_fp_bauble_gold', 'secondary_trim', {
    color: '#F2C14E', roughness: 0.14, metalness: 0.36, hdrMetalness: 0.72
  });
  const matBaubleRed = makeMat('mat_fp_bauble_red', 'secondary_trim', {
    color: '#D93448', roughness: 0.14, metalness: 0.28, hdrMetalness: 0.62
  });
  const matFlame = makeMat('mat_fp_flame', 'emissive_core', {
    color: flameHex, roughness: 0.18, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_fp_ember', 'emissive_core', {
    color: emberHex, roughness: 0.38, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFairy = makeMat('mat_fp_fairy_light', 'emissive_core', {
    color: '#FFF3C4', roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: '#FFE4A3', dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_brick;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_fp_masonry) matByName.mat_fp_masonry.color.set(p.masonry);
    if (matByName.mat_fp_quoin) matByName.mat_fp_quoin.color.set(p.quoin);
    if (matByName.mat_fp_hearth) matByName.mat_fp_hearth.color.set(p.hearth);
    if (matByName.mat_fp_wood) matByName.mat_fp_wood.color.set(p.wood);
    if (matByName.mat_fp_wood_dark) matByName.mat_fp_wood_dark.color.set(p.woodDark);
    if (matByName.mat_fp_iron) matByName.mat_fp_iron.color.set(p.iron);
    if (matByName.mat_fp_brass) matByName.mat_fp_brass.color.set(p.brass);
    if (matByName.mat_fp_pine) matByName.mat_fp_pine.color.set(p.pine);
    if (matByName.mat_fp_red_cloth) matByName.mat_fp_red_cloth.color.set(p.festiveRed);
    if (matByName.mat_fp_green_cloth) matByName.mat_fp_green_cloth.color.set(p.festiveGreen);
    if (matByName.mat_fp_cream) matByName.mat_fp_cream.color.set(p.cream);
    if (matByName.mat_fp_flame) {
      matByName.mat_fp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_fp_flame, fHex, 0.55);
      setNightEmissive(matByName.mat_fp_flame, fHex, 1.85);
    }
    if (matByName.mat_fp_ember) {
      matByName.mat_fp_ember.color.set(eHex);
      setDayEmissive(matByName.mat_fp_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_fp_ember, eHex, 1.55);
    }
    if (matByName.mat_fp_fairy_light) {
      setDayEmissive(matByName.mat_fp_fairy_light, '#FFE4A3', 0.18);
      setNightEmissive(matByName.mat_fp_fairy_light, fHex, 1.45);
    }
  });

  // 1. Stepped Hearth Base & Plinth
  const subBaseGeo = makeRoundedBox(L.hearthW + 0.04 * S, L.hearthSubH, L.hearthD + 0.04 * S, 0.014 * S, { segments: 2, smoothness: L.sm });
  const subBaseMesh = markNamedPart(makeMesh('hearth_subbase', subBaseGeo, matHearth));
  subBaseMesh.position.set(0, L.hearthSubH * 0.5, 0);
  animGroup.add(subBaseMesh);
  subBaseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH - L.hearthSubH + 0.012 * S, L.hearthD, 0.022 * S, { segments: 2, smoothness: L.sm }));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matHearth));
  plinthMesh.position.set(0, L.hearthSubH + (L.hearthH - L.hearthSubH) * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Fireplace Surround with True Recessed Firebox Cavity
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.fireboxBorder, L.recessDepth, 0.020 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('fireplace_body', bodyGeo, matMasonry));
  bodyMesh.position.set(0, L.bodyCenterY, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Soot fireback & hearth liner inside cavity
  const backplateGeo = makeRoundedBox(L.cavityInnerW - 0.03 * S, L.cavityTopY - L.cavityFloorY - 0.03 * S, 0.024 * S, 0.006 * S, 1, 2.8);
  const backplateMesh = makeMesh('firebox_backplate', backplateGeo, matSoot);
  backplateMesh.position.set(0, (L.cavityFloorY + L.cavityTopY) * 0.5, L.cavityBackZ + 0.014 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const linerGeo = makeRoundedBox(L.cavityInnerW - 0.02 * S, 0.024 * S, L.recessDepth - 0.02 * S, 0.006 * S, 1, 2.8);
  const linerMesh = makeMesh('firebox_liner', linerGeo, matSoot);
  linerMesh.position.set(0, L.cavityFloorY + 0.012 * S, L.cavityBackZ + L.recessDepth * 0.5);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Corner quoins on front-left & front-right surround edges
  for (let qi = 0; qi < 4; qi++) {
    const qW = (qi % 2 === 0 ? 0.14 : 0.10) * S;
    const qH = 0.18 * S;
    const qGeo = bakeConvexEdgeHighlight(makeRoundedBox(qW, qH, 0.032 * S, 0.010 * S, 1, 2.5));
    const qY = L.hearthH + 0.15 * S + qi * 0.25 * S;
    for (const sx of [-1, 1]) {
      const qMesh = makeMesh(`surround_quoin_${sx > 0 ? 'l' : 'r'}_${qi + 1}`, qGeo, matQuoin);
      qMesh.position.set(sx * (L.bodyW * 0.5 - qW * 0.42), qY, L.cavityFrontZ + 0.008 * S);
      qMesh.rotation.z = (rand() - 0.5) * 0.04;
      animGroup.add(qMesh);
    }
    qGeo.dispose();
  }

  // Keystone arch header above firebox
  const keystonePts = [
    [-0.085 * S, 0.075 * S],
    [0.085 * S, 0.075 * S],
    [0.062 * S, -0.075 * S],
    [-0.062 * S, -0.075 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const keystoneMesh = markNamedPart(makeMesh('fireplace_keystone', keystoneGeo, matQuoin));
  keystoneMesh.position.set(0, L.cavityTopY + L.fireboxBorder * 0.48, L.cavityFrontZ + 0.010 * S);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  // Back-3/4 craftsmanship: rear masonry buttress & iron flue cleanout hatch
  const rearButtressGeo = makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.78, 0.048 * S, 0.014 * S, 1, 2.6);
  const rearButtress = makeMesh('fireplace_rear_buttress', rearButtressGeo, matQuoin);
  rearButtress.position.set(0, L.bodyCenterY - 0.04 * S, L.bodyZ - L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearButtress);
  rearButtressGeo.dispose();

  const cleanoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const cleanoutMesh = makeMesh('rear_flue_cleanout', cleanoutGeo, matIron);
  cleanoutMesh.position.set(0, L.hearthH + 0.34 * S, L.bodyZ - L.bodyD * 0.5 - 0.036 * S);
  animGroup.add(cleanoutMesh);
  cleanoutGeo.dispose();

  const cleanoutHandleGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 6, 12);
  const cleanoutHandle = makeMesh('rear_cleanout_handle', cleanoutHandleGeo, matBrass);
  cleanoutHandle.position.set(0, L.hearthH + 0.34 * S, L.bodyZ - L.bodyD * 0.5 - 0.056 * S);
  animGroup.add(cleanoutHandle);
  cleanoutHandleGeo.dispose();

  // 3. Chunky Timber Mantel, Under-Trim & Sculpted Corbels
  const mantelTrimGeo = makeRoundedBox(L.bodyW + 0.06 * S, 0.052 * S, L.bodyD + 0.08 * S, 0.012 * S, 1, 2.5);
  const mantelTrim = makeMesh('mantel_under_trim', mantelTrimGeo, matWoodDark);
  mantelTrim.position.set(0, L.mantelY - L.mantelH * 0.5 - 0.016 * S, L.bodyZ + 0.024 * S);
  animGroup.add(mantelTrim);
  mantelTrimGeo.dispose();

  const mantelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelH, L.mantelD, 0.018 * S, { segments: 2, smoothness: L.sm }));
  const mantelMesh = markNamedPart(makeMesh('mantel_shelf', mantelGeo, matWood));
  mantelMesh.position.set(0, L.mantelY, L.mantelZ);
  animGroup.add(mantelMesh);
  mantelGeo.dispose();

  const corbelPts = [
    [-0.02 * S, 0.14 * S],
    [0.14 * S, 0.14 * S],
    [0.12 * S, 0.04 * S],
    [0.055 * S, -0.05 * S],
    [0.025 * S, -0.14 * S],
    [-0.02 * S, -0.14 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.085 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const corbel = markNamedPart(makeMesh(`mantel_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark));
    corbel.position.set(sx * (L.bodyW * 0.37), L.mantelY - L.mantelH * 0.5 - 0.12 * S, L.cavityFrontZ - 0.008 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 4. Upper Chimney Breast, Crown Molding & Top Flue Cap
  const chimneyGeo = makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyD, 0.022 * S, { segments: 2, smoothness: L.sm, taper: 0.88 });
  const chimneyMesh = markNamedPart(makeMesh('chimney_breast', chimneyGeo, matMasonry));
  chimneyMesh.position.set(0, L.chimneyY, L.chimneyZ);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.016 * S, { segments: 2, smoothness: L.sm }));
  const crownMesh = markNamedPart(makeMesh('chimney_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.crownY, L.chimneyZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const flueGeo = makeRoundedBox(L.chimneyW * 0.48, 0.075 * S, L.chimneyD * 0.52, 0.012 * S, 1, 2.8);
  const flueMesh = makeMesh('chimney_flue_collar', flueGeo, matIron);
  flueMesh.position.set(0, L.crownY + L.crownH * 0.5 + 0.025 * S, L.chimneyZ);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  // 5. Iron Fire Grate, Andirons, Logs, Glowing Embers & Stylized Flames
  const grateW = L.cavityInnerW * 0.68;
  const grateY = L.cavityFloorY + 0.065 * S;
  const grateZ = L.cavityBackZ + L.recessDepth * 0.48;
  const railGeo = makeRoundedBox(grateW, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.8);
  for (const [ri, rz] of [[1, grateZ - 0.075 * S], [2, grateZ + 0.075 * S]]) {
    const rail = makeMesh(`fire_grate_rail_${ri}`, railGeo, matIron);
    rail.position.set(0, grateY, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.03 * S], [0.012 * S, 0.055 * S],
    [0.026 * S, 0.095 * S], [0.010 * S, 0.125 * S], [0, 0.135 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ax = sx * grateW * 0.46;
    makeStrutBetween(`andiron_bar_${sx > 0 ? 'l' : 'r'}`, [ax, grateY, grateZ - 0.11 * S], [ax, grateY, grateZ + 0.12 * S], 0.013 * S, matIron, { parent: animGroup });
    makeStrutBetween(`andiron_leg_f_${sx > 0 ? 'l' : 'r'}`, [ax, L.cavityFloorY + 0.016 * S, grateZ + 0.09 * S], [ax, grateY, grateZ + 0.09 * S], 0.013 * S, matIron, { parent: animGroup });
    makeStrutBetween(`andiron_leg_b_${sx > 0 ? 'l' : 'r'}`, [ax, L.cavityFloorY + 0.016 * S, grateZ - 0.09 * S], [ax, grateY, grateZ - 0.09 * S], 0.013 * S, matIron, { parent: animGroup });
    const finial = makeMesh(`andiron_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(ax, grateY + 0.004 * S, grateZ + 0.115 * S);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Firewood logs on grate
  const rLog = 0.044 * S;
  const logLen = grateW * 0.86;
  const logGeo = makeLatheProfile([
    [0, -logLen * 0.5], [rLog * 0.92, -logLen * 0.5], [rLog, -logLen * 0.2],
    [rLog * 0.96, logLen * 0.25], [rLog * 0.88, logLen * 0.5], [0, logLen * 0.5]
  ], 10);
  const logLayout = [
    [1, 0, grateY + rLog * 0.85, grateZ + 0.032 * S, 0.04, 0.08, Math.PI * 0.5],
    [2, 0.01 * S, grateY + rLog * 0.85, grateZ - 0.042 * S, -0.05, -0.06, Math.PI * 0.5],
    [3, -0.02 * S, grateY + rLog * 2.15, grateZ - 0.005 * S, 0.06, 0.22, Math.PI * 0.48]
  ];
  for (const [li, lx, ly, lz, rx, ry, rz] of logLayout) {
    const log = makeMesh(`fire_log_${li}`, logGeo, matWoodDark);
    log.position.set(lx, ly, lz);
    log.rotation.set(rx, ry, rz);
    animGroup.add(log);
  }
  logGeo.dispose();

  // Glowing ember bed & sculpted flames
  const emberGeo = makeSmoothBlob(grateW * 0.34, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.15, scaleY: 0.28, scaleZ: 0.65, seed: 11
  });
  const emberMesh = markNamedPart(makeMesh('fire_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, L.cavityFloorY + 0.048 * S, grateZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const flameMainGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0.025 * S], [0.088 * S, 0.085 * S], [0.064 * S, 0.175 * S],
    [0.030 * S, 0.265 * S], [0.009 * S, 0.325 * S], [0, 0.345 * S]
  ], 10);
  const flameMain = markNamedPart(makeMesh('fire_flame_core', flameMainGeo, matFlame, false));
  flameMain.position.set(0, grateY + rLog * 1.4, grateZ);
  animGroup.add(flameMain);
  flameMainGeo.dispose();

  const flameSideGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0.018 * S], [0.052 * S, 0.062 * S], [0.032 * S, 0.135 * S],
    [0.010 * S, 0.195 * S], [0, 0.215 * S]
  ], 8);
  for (const [fi, fx, fz, fTilt] of [[1, -0.095 * S, 0.015 * S, 0.18], [2, 0.088 * S, -0.012 * S, -0.15]]) {
    const fSide = makeMesh(`fire_flame_tongue_${fi}`, flameSideGeo, matFlame, false);
    fSide.position.set(fx, grateY + rLog * 1.25, grateZ + fz);
    fSide.rotation.z = fTilt;
    animGroup.add(fSide);
  }
  flameSideGeo.dispose();

  // Brass hearth fender bar
  const fenderHalfW = L.cavityInnerW * 0.56;
  const fenderZ = L.hearthD * 0.5 - 0.085 * S;
  const fenderTopY = L.hearthH + 0.095 * S;
  makeStrutBetween('hearth_fender_rail', [-fenderHalfW, fenderTopY, fenderZ], [fenderHalfW, fenderTopY, fenderZ], 0.012 * S, matBrass, { parent: animGroup });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`hearth_fender_post_${sx > 0 ? 'l' : 'r'}`, [sx * fenderHalfW, L.hearthH - 0.006 * S, fenderZ], [sx * fenderHalfW, fenderTopY + 0.025 * S, fenderZ], 0.016 * S, matBrass, { parent: animGroup });
    makeStrutBetween(`hearth_fender_return_${sx > 0 ? 'l' : 'r'}`, [sx * fenderHalfW, fenderTopY, fenderZ], [sx * fenderHalfW, fenderTopY, L.cavityFrontZ - 0.012 * S], 0.011 * S, matBrass, { parent: animGroup });
  }

  // 6. Hero Asymmetry: Right Hearth Tool Stand (-X) & Left Firewood Stack (+X)
  const toolX = -L.hearthW * 0.40;
  const toolZ = L.hearthD * 0.24;
  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.082 * S, 0.018 * S], [0.036 * S, 0.038 * S], [0, 0.042 * S]
  ], 14);
  const standBase = markNamedPart(makeMesh('hearth_tool_stand_base', standBaseGeo, matIron));
  standBase.position.set(toolX, L.hearthH - 0.006 * S, toolZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  makeStrutBetween('hearth_tool_stand_pole', [toolX, L.hearthH + 0.02 * S, toolZ], [toolX, L.hearthH + 0.56 * S, toolZ], 0.011 * S, matIron, { parent: animGroup });
  const standRingGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 6, 12);
  const standRing = makeMesh('hearth_tool_stand_ring', standRingGeo, matBrass);
  standRing.position.set(toolX, L.hearthH + 0.575 * S, toolZ);
  animGroup.add(standRing);
  standRingGeo.dispose();

  makeStrutBetween('hearth_tool_poker', [toolX - 0.032 * S, L.hearthH + 0.05 * S, toolZ + 0.015 * S], [toolX - 0.028 * S, L.hearthH + 0.52 * S, toolZ + 0.012 * S], 0.007 * S, matIron, { parent: animGroup });
  makeStrutBetween('hearth_tool_shovel_shaft', [toolX + 0.032 * S, L.hearthH + 0.08 * S, toolZ - 0.012 * S], [toolX + 0.028 * S, L.hearthH + 0.52 * S, toolZ - 0.010 * S], 0.007 * S, matIron, { parent: animGroup });
  const shovelBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const shovelBlade = makeMesh('hearth_tool_shovel_blade', shovelBladeGeo, matIron);
  shovelBlade.position.set(toolX + 0.032 * S, L.hearthH + 0.075 * S, toolZ - 0.012 * S);
  animGroup.add(shovelBlade);
  shovelBladeGeo.dispose();

  // Left hearth firewood cradle & stacked logs (+X)
  const cradleX = L.hearthW * 0.39;
  const cradleZ = L.hearthD * 0.22;
  const cradleGeo = makeRoundedBox(0.22 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.8);
  const cradleBase = markNamedPart(makeMesh('hearth_wood_cradle', cradleGeo, matIron));
  cradleBase.position.set(cradleX, L.hearthH + 0.008 * S, cradleZ);
  animGroup.add(cradleBase);
  cradleGeo.dispose();

  const rStackLog = 0.038 * S;
  const stackLogGeo = makeLatheProfile([
    [0, -0.115 * S], [rStackLog * 0.94, -0.115 * S], [rStackLog, 0], [rStackLog * 0.92, 0.115 * S], [0, 0.115 * S]
  ], 10);
  const stackOffsets = [
    [1, -0.044 * S, rStackLog * 1.05],
    [2, 0.044 * S, rStackLog * 1.05],
    [3, 0, rStackLog * 2.72]
  ];
  for (const [si, sxOff, syOff] of stackOffsets) {
    const sLog = makeMesh(`hearth_stack_log_${si}`, stackLogGeo, matWoodDark);
    sLog.position.set(cradleX + sxOff, L.hearthH + 0.018 * S + syOff, cradleZ);
    sLog.rotation.x = Math.PI * 0.5;
    sLog.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(sLog);
  }
  stackLogGeo.dispose();

  // 7. Mantelpiece Clock (with Circular Canvas Dial) & Twin Brass Candlesticks
  const clockW = 0.24 * S;
  const clockH = 0.22 * S;
  const clockD = 0.11 * S;
  const clockGeo = bakeConvexEdgeHighlight(makeRoundedBox(clockW, clockH, clockD, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
  const clockMesh = markNamedPart(makeMesh('mantel_clock', clockGeo, matWoodDark));
  clockMesh.position.set(0, L.mantelTopY + clockH * 0.5 - 0.006 * S, L.mantelZ + 0.06 * S);
  animGroup.add(clockMesh);
  clockGeo.dispose();

  const rClockBezel = 0.068 * S;
  const bezelGeo = new THREE.TorusGeometry(rClockBezel, 0.010 * S, 8, 18);
  const bezelMesh = makeMesh('mantel_clock_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.mantelTopY + clockH * 0.52, L.mantelZ + 0.06 * S + clockD * 0.5 + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matClockDial = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#323842';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.36, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08 });

  mountSurfaceDecal('mantel_clock_face', clockMesh, matClockDial, [rClockBezel * 1.78, rClockBezel * 1.78], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin brass candlesticks & warm candles on mantel flanks
  const holderGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.044 * S, 0.015 * S], [0.016 * S, 0.042 * S],
    [0.014 * S, 0.105 * S], [0.036 * S, 0.125 * S], [0.028 * S, 0.135 * S], [0, 0.135 * S]
  ], 12);
  const candleGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.021 * S, 0.095 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
  ], 10);
  const wickFlameGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0.008 * S], [0.008 * S, 0.024 * S], [0, 0.038 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const cx = sx * (L.mantelW * 0.39);
    const cz = L.mantelZ + 0.04 * S;
    const holder = markNamedPart(makeMesh(`mantel_candlestick_${sx > 0 ? 'l' : 'r'}`, holderGeo, matBrass));
    holder.position.set(cx, L.mantelTopY - 0.005 * S, cz);
    animGroup.add(holder);

    const candle = makeMesh(`mantel_candle_${sx > 0 ? 'l' : 'r'}`, candleGeo, matCream);
    candle.position.set(cx, L.mantelTopY + 0.124 * S, cz);
    animGroup.add(candle);

    const cFlame = makeMesh(`mantel_candle_flame_${sx > 0 ? 'l' : 'r'}`, wickFlameGeo, matFlame, false);
    cFlame.position.set(cx, L.mantelTopY + 0.236 * S, cz);
    animGroup.add(cFlame);
  }
  holderGeo.dispose(); candleGeo.dispose(); wickFlameGeo.dispose();

  // 8. Hanging Christmas Stockings (Structure Knob: stockingCount 0..4)
  if (stockingCount > 0) {
    const spanW = L.mantelW * 0.62;
    const cuffGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.072 * S, 0.018 * S, 1, 2.2);
    const bootGeo = makeTaperedTube([
      [0, 0, 0],
      [0, -0.10 * S, 0.004 * S],
      [0.012 * S, -0.20 * S, 0.006 * S],
      [0.078 * S, -0.245 * S, 0.008 * S]
    ], [0.044 * S, 0.042 * S, 0.045 * S, 0.042 * S], 14, 10, { capEnds: true });
    const hookGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, 2.8);

    for (let si = 0; si < stockingCount; si++) {
      const u = stockingCount === 1 ? 0.5 : si / (stockingCount - 1);
      const sx = -spanW * 0.5 + u * spanW;
      const sz = L.mantelFrontZ + 0.018 * S;
      const cuffY = L.mantelY - L.mantelH * 0.5 - 0.018 * S;
      const sockMat = si % 2 === 0 ? matRedCloth : matGreenCloth;

      const hook = makeMesh(`stocking_hook_${si + 1}`, hookGeo, matBrass);
      hook.position.set(sx, L.mantelTopY + 0.006 * S, L.mantelFrontZ - 0.014 * S);
      animGroup.add(hook);

      const cuff = markNamedPart(makeMesh(`stocking_cuff_${si + 1}`, cuffGeo, matCream));
      cuff.position.set(sx, cuffY, sz);
      cuff.rotation.z = (rand() - 0.5) * 0.08;
      animGroup.add(cuff);

      const boot = makeMesh(`stocking_boot_${si + 1}`, bootGeo, sockMat);
      boot.position.set(sx, cuffY - 0.022 * S, sz);
      boot.rotation.z = (rand() - 0.5) * 0.10;
      animGroup.add(boot);
    }
    cuffGeo.dispose(); bootGeo.dispose(); hookGeo.dispose();
  }

  // 9. Pine Garland, Fairy Lights & Chimney Wreath (Structure Knob: hasGarlandAndWreath)
  if (hasGarlandAndWreath) {
    const gHalfW = L.mantelW * 0.45;
    const gY = L.mantelY + 0.015 * S;
    const gZ = L.mantelFrontZ + 0.014 * S;
    const garlandPts = [
      [-gHalfW, gY - 0.045 * S, gZ - 0.018 * S],
      [-gHalfW * 0.65, gY - 0.012 * S, gZ + 0.014 * S],
      [-gHalfW * 0.30, gY - 0.052 * S, gZ + 0.022 * S],
      [0, gY - 0.005 * S, gZ + 0.016 * S],
      [gHalfW * 0.30, gY - 0.052 * S, gZ + 0.022 * S],
      [gHalfW * 0.65, gY - 0.012 * S, gZ + 0.014 * S],
      [gHalfW, gY - 0.045 * S, gZ - 0.018 * S]
    ];
    const garlandGeo = makeTaperedTube(garlandPts, [0.032 * S, 0.044 * S, 0.046 * S, 0.048 * S, 0.046 * S, 0.044 * S, 0.032 * S], 28, 8, { capEnds: true });
    const garlandMesh = markNamedPart(makeMesh('mantel_pine_garland', garlandGeo, matPine));
    animGroup.add(garlandMesh);
    garlandGeo.dispose();

    const rBauble = 0.024 * S;
    const baubleGeo = new THREE.SphereGeometry(rBauble, 10, 8);
    const fairyGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let bi = 0; bi < 5; bi++) {
      const t = (bi + 0.5) / 5;
      const bx = -gHalfW * 0.84 + t * gHalfW * 1.68;
      const dip = Math.sin(t * Math.PI * 2) * 0.022 * S;
      const bauble = makeMesh(`garland_bauble_${bi + 1}`, baubleGeo, bi % 2 === 0 ? matBaubleRed : matBaubleGold);
      bauble.position.set(bx, gY - 0.032 * S - Math.abs(dip), gZ + 0.042 * S);
      animGroup.add(bauble);
    }
    for (let fi = 0; fi < 6; fi++) {
      const t = (fi + 0.5) / 6;
      const fx = -gHalfW * 0.88 + t * gHalfW * 1.76;
      const fairy = makeMesh(`garland_fairy_light_${fi + 1}`, fairyGeo, matFairy, false);
      fairy.position.set(fx, gY - 0.018 * S, gZ + 0.052 * S);
      animGroup.add(fairy);
    }

    // Chimney Breast Holiday Wreath + Velvet Ribbon Bow
    const rWreath = Math.min(L.chimneyW * 0.28, L.chimneyH * 0.25);
    const wreathY = L.mantelTopY + L.chimneyH * 0.55;
    const wreathZ = L.chimneyFrontZ + 0.014 * S;
    const wreathGeo = new THREE.TorusGeometry(rWreath, 0.052 * S, 10, 22);
    const wreathMesh = markNamedPart(makeMesh('chimney_holiday_wreath', wreathGeo, matPine));
    wreathMesh.position.set(0, wreathY, wreathZ);
    animGroup.add(wreathMesh);
    wreathGeo.dispose();

    const bowLoopGeo = makeRoundedBox(0.082 * S, 0.054 * S, 0.032 * S, 0.016 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const loop = makeMesh(`wreath_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matRedCloth);
      loop.position.set(sx * 0.042 * S, wreathY - rWreath - 0.008 * S, wreathZ + 0.042 * S);
      loop.rotation.z = sx * 0.22;
      animGroup.add(loop);
    }
    bowLoopGeo.dispose();

    const bowKnotGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const bowKnot = makeMesh('wreath_bow_knot', bowKnotGeo, matRedCloth);
    bowKnot.position.set(0, wreathY - rWreath - 0.008 * S, wreathZ + 0.050 * S);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (let wi = 0; wi < 4; wi++) {
      const ang = (wi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const wBauble = makeMesh(`wreath_bauble_${wi + 1}`, baubleGeo, wi % 2 === 0 ? matBaubleGold : matBaubleRed);
      wBauble.position.set(Math.cos(ang) * rWreath, wreathY + Math.sin(ang) * rWreath, wreathZ + 0.048 * S);
      animGroup.add(wBauble);
    }
    baubleGeo.dispose();
    fairyGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.mantelTopY, L.mantelZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.mantelW * 0.30, L.mantelTopY, L.mantelZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.mantelW * 0.30, L.mantelTopY, L.mantelZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, grateZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([subBaseMesh, plinthMesh, bodyMesh, mantelMesh], {
    name: 'col_fireplace_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([chimneyMesh, crownMesh], {
    name: 'col_fireplace_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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