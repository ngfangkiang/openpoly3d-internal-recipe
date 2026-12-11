// Asset: window_flower_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
  id: 'window_flower_box',
  name: 'Window Flower Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_sill', 'wall_mountable', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['planter', 'flower_box', 'window', 'garden', 'foliage', 'cozy', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center soil bed anchor for bird perches, butterfly VFX, or garden gnome props',
    slot_1: 'Left planter bed slot for small botanical pickups or herb markers',
    slot_2: 'Right planter bed slot for small botanical pickups or herb markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_oak',
      options: ['cottage_oak', 'terracotta_bloom', 'royal_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.40,
      step: 0.05
    },
    bloomClusterCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasTrellisAndLantern: {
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
      label: 'Cottage Oak Window Box',
      values: { colorway: 'cottage_oak', accentColor: '', boxWidth: 1.05, bloomClusterCount: 4, hasTrellisAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sill Planter',
      values: { colorway: 'terracotta_bloom', accentColor: '', boxWidth: 0.80, bloomClusterCount: 3, hasTrellisAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Botanical Veranda Box',
      values: { colorway: 'royal_sage', accentColor: '', boxWidth: 1.40, bloomClusterCount: 5, hasTrellisAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Evening Planter',
      values: { colorway: 'cottage_oak', accentColor: '#FF9E2C', boxWidth: 1.10, bloomClusterCount: 4, hasTrellisAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Terracotta Trough',
      values: { colorway: 'terracotta_bloom', accentColor: '#FF3B6B', boxWidth: 1.25, bloomClusterCount: 5, hasTrellisAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_watering_can',
    'wrought_iron_wall_lantern',
    'cottage_wooden_shutter',
    'potted_herb_trio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_oak', 'terracotta_bloom', 'royal_sage'], 'cottage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.80, 1.40, 1.05);
  const bloomClusterCount = clampInt(options.bloomClusterCount, 3, 5, 4);
  const hasTrellisAndLantern = options.hasTrellisAndLantern !== undefined ? Boolean(options.hasTrellisAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, bloomClusterCount, hasTrellisAndLantern, nightMode, scale: scaleVal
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
    cottage_oak: {
      wood: '#9C6B3F',
      trim: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      soil: '#4A3222',
      foliage: '#56A846',
      foliageDark: '#2E6F40',
      petalA: '#C93B4B',
      petalB: '#FF8A80',
      petalC: '#FFF6E5',
      glow: '#FF9E2C'
    },
    terracotta_bloom: {
      wood: '#B85D3B',
      trim: '#8C4227',
      iron: '#2E333B',
      brass: '#E2B04A',
      soil: '#422C1E',
      foliage: '#4E9E40',
      foliageDark: '#296338',
      petalA: '#FF9E2C',
      petalB: '#FFF6E5',
      petalC: '#FF3B6B',
      glow: '#00E5FF'
    },
    royal_sage: {
      wood: '#4B7865',
      trim: '#355849',
      iron: '#343B44',
      brass: '#D4A24C',
      soil: '#3E2A1E',
      foliage: '#5EB34E',
      foliageDark: '#2E6F40',
      petalA: '#FF3B6B',
      petalB: '#FFF6E5',
      petalC: '#2F6FD6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const troughW = boxWidth * S;
  const troughH = 0.28 * S;
  const troughD = 0.36 * S;
  const corbelH = 0.08 * S;
  const trayH = 0.032 * S;
  const troughBotY = corbelH;
  const troughCenterY = troughBotY + troughH * 0.5;
  const troughTopY = troughBotY + troughH;
  const rimW = troughW + 0.044 * S;
  const rimH = 0.036 * S;
  const rimD = troughD + 0.044 * S;
  const soilSurfaceY = troughTopY - 0.035 * S;
  const trellisH = 0.42 * S;
  const trellisZ = -troughD * 0.5 + 0.028 * S;

  const L = strictLayout({
    S,
    troughW,
    troughH,
    troughD,
    corbelH,
    trayH,
    troughBotY,
    troughCenterY,
    troughTopY,
    rimW,
    rimH,
    rimD,
    soilSurfaceY,
    trellisH,
    trellisZ,
    bloomClusterCount,
    hasTrellisAndLantern,
    smoothness: roleProfile.smoothness || 2.45
  });

  // Materials (5-Tier PBR Roughness Ladder: 0.90 soil -> 0.74 wood -> 0.46 petals -> 0.24 brass -> 0.12 emissive)
  const matTrough = makeMat('mat_flowerbox_trough', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_flowerbox_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.70,
    metalness: 0.04
  });
  const matIron = makeMat('mat_flowerbox_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_flowerbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_flowerbox_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.01,
    aoBottom: 0.45
  });
  const matFoliage = makeMat('mat_flowerbox_foliage', 'primary_surface', {
    color: pal.foliage,
    roughness: 0.62,
    metalness: 0.02,
    aoShadowTint: 'warm_peach'
  });
  const matFoliageDark = makeMat('mat_flowerbox_foliage_dark', 'secondary_trim', {
    color: pal.foliageDark,
    roughness: 0.66,
    metalness: 0.02
  });
  const matPetalA = makeMat('mat_flowerbox_petal_a', 'organic_skin', {
    color: pal.petalA,
    roughness: 0.44,
    metalness: 0.03,
    aoShadowTint: 'warm_peach'
  });
  const matPetalB = makeMat('mat_flowerbox_petal_b', 'organic_skin', {
    color: pal.petalB,
    roughness: 0.46,
    metalness: 0.03,
    aoShadowTint: 'warm_peach'
  });
  const matPetalC = makeMat('mat_flowerbox_petal_c', 'cloth_accent', {
    color: pal.petalC,
    roughness: 0.48,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_flowerbox_glow', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.cottage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_flowerbox_trough) matByName.mat_flowerbox_trough.color.set(p.wood);
    if (matByName.mat_flowerbox_trim) matByName.mat_flowerbox_trim.color.set(p.trim);
    if (matByName.mat_flowerbox_iron) matByName.mat_flowerbox_iron.color.set(p.iron);
    if (matByName.mat_flowerbox_brass) matByName.mat_flowerbox_brass.color.set(p.brass);
    if (matByName.mat_flowerbox_soil) matByName.mat_flowerbox_soil.color.set(p.soil);
    if (matByName.mat_flowerbox_foliage) matByName.mat_flowerbox_foliage.color.set(p.foliage);
    if (matByName.mat_flowerbox_foliage_dark) matByName.mat_flowerbox_foliage_dark.color.set(p.foliageDark);
    if (matByName.mat_flowerbox_petal_a) matByName.mat_flowerbox_petal_a.color.set(p.petalA);
    if (matByName.mat_flowerbox_petal_b) matByName.mat_flowerbox_petal_b.color.set(p.petalB);
    if (matByName.mat_flowerbox_petal_c) matByName.mat_flowerbox_petal_c.color.set(p.petalC);
    if (matByName.mat_flowerbox_glow) {
      matByName.mat_flowerbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flowerbox_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_flowerbox_glow, gHex, 1.45);
    }
  });

  // 1. Primary Planter Trough (Hollow +Y cavity via makeRecessedPanel + flared upper lip)
  const troughGeo = makeRecessedPanel(
    L.troughW,
    L.troughH,
    L.troughD,
    0.038 * S,
    L.troughH * 0.68,
    0.014 * S,
    { upAxis: '+y' }
  );
  const troughMesh = markNamedPart(makeMesh('planter_trough_body', troughGeo, matTrough));
  troughMesh.position.set(0, L.troughCenterY, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Molded Drainage Drip Tray under trough
  const dripTrayGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.troughW - 0.024 * S, L.trayH, L.troughD - 0.024 * S, 0.010 * S, 2, L.smoothness)
  );
  const dripTray = markNamedPart(makeMesh('planter_drip_tray', dripTrayGeo, matTrimWood));
  dripTray.position.set(0, L.troughBotY - L.trayH * 0.5 + 0.008 * S, 0);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  // Rear Wall-Mount Ledger Plate (Back 3/4 view detail)
  const backLedgerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.troughW - 0.04 * S, 0.065 * S, 0.028 * S, 0.008 * S, 2, L.smoothness)
  );
  const backLedger = markNamedPart(makeMesh('planter_rear_ledger', backLedgerGeo, matIron));
  backLedger.position.set(0, L.troughBotY + 0.045 * S, -L.troughD * 0.5 - 0.006 * S);
  animGroup.add(backLedger);
  backLedgerGeo.dispose();

  // 2. Twin Wrought-Iron Under-Brackets / Sill Corbels (planted at y = 0)
  const corbelPts = [
    [-L.troughD * 0.48, 0],
    [L.troughD * 0.42, 0],
    [L.troughD * 0.46, L.corbelH + 0.018 * S],
    [-L.troughD * 0.48, L.corbelH + 0.018 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(corbelPts, 0.048 * S, 0.008 * S, {
      axis: 'x',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    })
  );
  const strapBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.044 * S, L.troughH + 0.016 * S, L.troughD + 0.022 * S, 0.009 * S, 2, L.smoothness)
  );
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [bIdx, sgn] of [[-1, -1], [1, 1]].entries()) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * (L.troughW * 0.33);

    const corbel = markNamedPart(makeMesh(`planter_corbel_${tag}`, corbelGeo, matIron));
    corbel.position.set(bx, 0, 0);
    animGroup.add(corbel);

    const strap = makeMesh(`planter_iron_strap_${tag}`, strapBandGeo, matIron);
    strap.position.set(bx, L.troughCenterY, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const rivet = makeMesh(`planter_strap_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      rivet.position.set(bx, L.troughBotY + L.troughH * 0.72, sz * (L.troughD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
    void bIdx;
  }
  corbelGeo.dispose();
  strapBandGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Brass Botanical Nameplate + 512px Decal
  const plaqueFrameGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.26 * S, 0.088 * S, 0.022 * S, 0.007 * S, 2, L.smoothness)
  );
  const plaqueFrame = markNamedPart(makeMesh('planter_front_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, troughMesh, '+z', 0.008 * S, [0, -0.015 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_flowerbox_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    // Decorative corner botanical leaves
    ctx2d.fillStyle = '#56A846';
    for (const cx of [38, w - 38]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA BOTANICA', w * 0.5, h * 0.5, w - 120);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.32 });

  mountSurfaceDecal('planter_plaque_label', plaqueFrame, matPlaqueDecal, [0.22 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Organic Mounded Potting Soil Bed (Top-down readability)
  const rSoilBlob = L.troughD * 0.42;
  const soilGeo = makeSmoothBlob(rSoilBlob, {
    wSeg: 14,
    hSeg: 10,
    amp: 0.06,
    freq: 3.2,
    scaleX: (L.troughW * 0.86) / (rSoilBlob * 2),
    scaleY: 0.34,
    scaleZ: 0.88,
    seed: 19
  });
  const soilMound = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMound.position.set(0, L.soilSurfaceY - 0.015 * S, 0);
  animGroup.add(soilMound);
  soilGeo.dispose();

  // 5. Lush Cloud-Puff Foliage Cushions & Cascading Front Ivy Vines
  const rLeafPuff = 0.115 * S;
  const leafPuffGeo = makeSmoothBlob(rLeafPuff, {
    wSeg: 10,
    hSeg: 8,
    amp: 0.11,
    freq: 2.8,
    scaleX: 1.28,
    scaleY: 0.68,
    scaleZ: 1.15,
    seed: 31
  });

  const foliageCount = bloomClusterCount + 2;
  for (let i = 0; i < foliageCount; i++) {
    const t = foliageCount > 1 ? i / (foliageCount - 1) - 0.5 : 0;
    const fx = t * (L.troughW * 0.76);
    const fz = (i % 2 === 0 ? 0.045 : -0.042) * S;
    const leafMat = i % 2 === 0 ? matFoliage : matFoliageDark;
    const leafCushion = makeMesh(`planter_foliage_puff_${i + 1}`, leafPuffGeo, leafMat);
    leafCushion.position.set(fx, L.soilSurfaceY + 0.032 * S, fz);
    leafCushion.rotation.set((i % 2 === 0 ? 0.06 : -0.05), i * 0.65, (i % 3 - 1) * 0.05);
    animGroup.add(leafCushion);
  }
  leafPuffGeo.dispose();

  // Trailing Ivy Vines draped over the front lip (+Z)
  for (const [vIdx, vxRatio] of [[-0.32, 0.28]].entries()) {
    for (const vxNorm of vxRatio) {
      const vx = vxNorm * L.troughW;
      const vinePts = [
        [vx, L.soilSurfaceY + 0.02 * S, L.troughD * 0.25],
        [vx + 0.018 * S, L.troughTopY + 0.012 * S, L.troughD * 0.50],
        [vx - 0.015 * S, L.troughCenterY + 0.02 * S, L.troughD * 0.5 + 0.034 * S],
        [vx + 0.010 * S, L.troughBotY + 0.045 * S, L.troughD * 0.5 + 0.026 * S]
      ];
      const vineGeo = makeTaperedTube(
        vinePts,
        [0.024 * S, 0.028 * S, 0.022 * S, 0.010 * S],
        12,
        8,
        { profile: 'round', capEnds: true }
      );
      const tag = vxNorm < 0 ? 'r' : 'l';
      const vineMesh = markNamedPart(makeMesh(`planter_trailing_vine_${tag}`, vineGeo, matFoliageDark));
      animGroup.add(vineMesh);
      vineGeo.dispose();
    }
    void vIdx;
  }

  // 6. Sculpted Vinyl Chibi Flower Clusters + Glowing Nectar Dewdrop Cores
  const rBloomCup = 0.072 * S;
  const bloomCupGeo = makeLatheProfile(
    [
      [0, 0],
      [rBloomCup * 0.48, 0.012 * S],
      [rBloomCup, 0.048 * S],
      [rBloomCup * 0.86, 0.078 * S],
      [rBloomCup * 0.32, 0.054 * S],
      [0, 0.046 * S]
    ],
    10
  );
  const rNectar = 0.026 * S;
  const nectarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rNectar, 1)));
  const petalMats = [matPetalA, matPetalB, matPetalC];

  for (let b = 0; b < bloomClusterCount; b++) {
    const u = bloomClusterCount > 1 ? b / (bloomClusterCount - 1) - 0.5 : 0;
    const bx = u * (L.troughW * 0.68);
    const bz = ((b % 2 === 0 ? 1 : -1) * 0.032) * S;
    const stemTopY = L.soilSurfaceY + (0.115 + (b % 2) * 0.028) * S;

    makeStrutBetween(
      `flower_stem_${b + 1}`,
      [bx * 0.92, L.soilSurfaceY - 0.01 * S, bz * 0.8],
      [bx, stemTopY, bz],
      0.016 * S,
      matFoliageDark,
      { parent: animGroup, embed: 0.015 * S }
    );

    const pMat = petalMats[b % petalMats.length];
    const blossom = markNamedPart(makeMesh(`flower_blossom_${b + 1}`, bloomCupGeo, pMat));
    blossom.position.set(bx, stemTopY - 0.012 * S, bz);
    blossom.rotation.set(0.18 + (b % 2) * 0.08, (b - 1.5) * 0.25, (b % 2 === 0 ? -0.08 : 0.08));
    animGroup.add(blossom);

    const nectarCore = makeMesh(`flower_nectar_core_${b + 1}`, nectarGeo, matGlow, false);
    nectarCore.position.set(bx, stemTopY + 0.042 * S, bz + 0.010 * S);
    animGroup.add(nectarCore);
  }
  bloomCupGeo.dispose();
  nectarGeo.dispose();

  // 7. Structure Knob: Rear Arched Wrought-Iron Trellis & Asymmetric Hanging Garden Lantern
  if (hasTrellisAndLantern) {
    const postHalfSpan = L.troughW * 0.40;
    const archTopY = L.troughTopY + L.trellisH;

    // Trellis outer arch tube embedded deep into planter rear wall
    const archPts = [
      [-postHalfSpan, L.troughBotY + 0.06 * S, L.trellisZ],
      [-postHalfSpan, L.troughTopY + L.trellisH * 0.62, L.trellisZ],
      [-postHalfSpan * 0.55, archTopY - 0.02 * S, L.trellisZ],
      [0, archTopY + 0.035 * S, L.trellisZ],
      [postHalfSpan * 0.55, archTopY - 0.02 * S, L.trellisZ],
      [postHalfSpan, L.troughTopY + L.trellisH * 0.62, L.trellisZ],
      [postHalfSpan, L.troughBotY + 0.06 * S, L.trellisZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.018 * S, 18, 8, { profile: 'round', capEnds: true });
    const trellisArch = markNamedPart(makeMesh('trellis_wrought_arch', archGeo, matIron));
    animGroup.add(trellisArch);
    archGeo.dispose();

    // Horizontal Trellis Crossbar & Center Vertical Finial Spindle
    makeStrutBetween(
      'trellis_crossbar_mid',
      [-postHalfSpan, L.troughTopY + L.trellisH * 0.44, L.trellisZ],
      [postHalfSpan, L.troughTopY + L.trellisH * 0.44, L.trellisZ],
      0.013 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      'trellis_center_spindle',
      [0, L.soilSurfaceY, L.trellisZ],
      [0, archTopY + 0.035 * S, L.trellisZ],
      0.012 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    // Asymmetric Hero Accent: Hanging Brass Fairy Lantern on Left (+X) Side Bracket
    const lanternX = postHalfSpan * 0.68;
    const armTipZ = L.trellisZ + 0.14 * S;
    const armY = L.troughTopY + L.trellisH * 0.78;

    makeStrutBetween(
      'lantern_hanger_arm',
      [lanternX, armY - 0.02 * S, L.trellisZ],
      [lanternX, armY, armTipZ],
      0.013 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const lanternPivot = markNamedPart(
      mountPivotAtLocal('beacon_core', animGroup, [lanternX, armY - 0.095 * S, armTipZ], {
        role: 'lantern_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-15, 15], z: [-15, 15] }
      })
    );

    makeStrutBetween(
      'lantern_suspension_chain',
      [0, 0.095 * S, 0],
      [0, 0.032 * S, 0],
      0.008 * S,
      matBrass,
      { parent: lanternPivot, embed: 0.012 * S }
    );

    const lanternCapGeo = makeLatheProfile(
      [
        [0, 0.045 * S],
        [0.056 * S, 0.012 * S],
        [0.048 * S, 0],
        [0, 0]
      ],
      10
    );
    const lanternCap = makeMesh('lantern_brass_hood', lanternCapGeo, matBrass);
    lanternCap.position.set(0, 0.012 * S, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.062 * S, 0.076 * S, 0.062 * S, 0.014 * S, 2, L.smoothness, 0.86)
    );
    const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(0, -0.024 * S, 0);
    lanternPivot.add(lanternCore);
    lanternCoreGeo.dispose();
  }

  // 8. Standard Bound Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.soilSurfaceY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.troughW * 0.28, L.soilSurfaceY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.troughW * 0.28, L.soilSurfaceY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_window_flower_box',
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