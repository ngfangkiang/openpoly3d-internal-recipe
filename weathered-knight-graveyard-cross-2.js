// Asset: weathered_knight_graveyard_cross | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi weathered knight memorial cross on a stepped mossy burial plinth with
// optional crusader greathelm, planted broadsword, draped pennant, and chained vigil lantern.

export const meta = {
  id: 'weathered_knight_graveyard_cross',
  name: 'Weathered Knight Graveyard Cross',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_memorial', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['medieval', 'graveyard', 'cross', 'knight', 'memorial', 'stone', 'moss', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Offering spot on the front plinth step for candles, flowers, or small relics',
    top_stack: 'Crown finial atop the stone cross for perched birds, wreaths, or status VFX',
    slot_1: 'Side mound anchor for leaning weapons, shields, or memorial props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'ashen_basalt', 'sunlit_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crossHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.40,
      max: 2.15,
      step: 0.05
    },
    hasKnightRelics: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVigilLantern: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Paladin Memorial',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        crossHeight: 1.75,
        hasKnightRelics: true,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Weathered Field Marker',
      values: {
        colorway: 'ashen_basalt',
        accentColor: '',
        crossHeight: 1.40,
        hasKnightRelics: false,
        hasVigilLantern: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Crusader Cenotaph',
      values: {
        colorway: 'sunlit_sandstone',
        accentColor: '',
        crossHeight: 2.10,
        hasKnightRelics: true,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Midnight Spectral Vigil',
      values: {
        colorway: 'ashen_basalt',
        accentColor: '#00E5FF',
        crossHeight: 1.85,
        hasKnightRelics: true,
        hasVigilLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lantern Shrine Cross',
      values: {
        colorway: 'sunlit_sandstone',
        accentColor: '#FF9E2C',
        crossHeight: 1.65,
        hasKnightRelics: false,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'medieval_iron_cemetery_gate',
    'weathered_stone_sarcophagus',
    'mossy_graveyard_lantern_post',
    'cracked_knight_memorial_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeSubdividedSheet,
    makeDiamondBlade, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    makeGroundFoliageClump, makeFoliageAlphaTexture,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'ashen_basalt', 'sunlit_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crossHeight = clamp(options.crossHeight, 1.40, 2.15, 1.75);
  const hasKnightRelics = options.hasKnightRelics !== undefined ? Boolean(options.hasKnightRelics) : true;
  const hasVigilLantern = options.hasVigilLantern !== undefined ? Boolean(options.hasVigilLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, crossHeight, hasKnightRelics, hasVigilLantern, nightMode, scale: S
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
    mossy_granite: {
      stone: '#7D8590',
      stoneDark: '#5A626D',
      soil: '#5E4B3C',
      moss: '#4D8C46',
      cloth: '#A63A46',
      steel: '#9DA9B6',
      iron: '#3A414A',
      brass: '#C99B48',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    ashen_basalt: {
      stone: '#5D636E',
      stoneDark: '#3F454F',
      soil: '#463E38',
      moss: '#3E6B52',
      cloth: '#35588A',
      steel: '#8896A6',
      iron: '#2D333B',
      brass: '#B89452',
      leather: '#483222',
      glow: '#00E5FF'
    },
    sunlit_sandstone: {
      stone: '#B8A284',
      stoneDark: '#8E795E',
      soil: '#785B40',
      moss: '#638C45',
      cloth: '#8F323E',
      steel: '#A8B2BC',
      iron: '#45423E',
      brass: '#D8A64A',
      leather: '#6A4428',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundW = 1.26 * S;
  const moundH = 0.18 * S;
  const moundD = 1.08 * S;
  const plinth1W = 0.88 * S;
  const plinth1H = 0.16 * S;
  const plinth1D = 0.66 * S;
  const plinth2W = 0.62 * S;
  const plinth2H = 0.15 * S;
  const plinth2D = 0.46 * S;
  const plinthTopY = moundH * 0.58 + plinth1H + plinth2H - 0.03 * S;
  const shaftH = Math.max(0.95 * S, crossHeight * S - plinthTopY);
  const shaftW = 0.28 * S;
  const shaftD = 0.21 * S;
  const armW = 0.94 * S;
  const armH = 0.22 * S;
  const armD = 0.236 * S;
  const armY = plinthTopY + shaftH * 0.68;

  const L = strictLayout({
    S,
    moundW,
    moundH,
    moundD,
    plinth1W,
    plinth1H,
    plinth1D,
    plinth2W,
    plinth2H,
    plinth2D,
    plinthTopY,
    shaftH,
    shaftW,
    shaftD,
    armW,
    armH,
    armD,
    armY,
    hasKnightRelics,
    hasVigilLantern
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.42);
  const matStone = makeMat('mat_cross_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_cross_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matSoil = makeMat('mat_cross_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.01, aoBottom: 0.55
  });
  const matMoss = makeMat('mat_cross_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.62
  });
  const matCloth = makeMat('mat_cross_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matLeather = makeMat('mat_cross_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matSteel = makeMat('mat_cross_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cross_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_cross_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_cross_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_cross_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 256, seed: 19, baseColor: '#3A6B35', tipColor: pal.moss
  });
  const matGrassTuft = makeMat('mat_cross_grass_tuft', 'primary_surface', {
    color: '#FFFFFF',
    map: grassTex,
    alphaTest: 0.35,
    roughness: 0.82,
    metalness: 0.01,
    side: THREE.DoubleSide,
    aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cross_stone) matByName.mat_cross_stone.color.set(p.stone);
    if (matByName.mat_cross_stone_dark) matByName.mat_cross_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_cross_soil) matByName.mat_cross_soil.color.set(p.soil);
    if (matByName.mat_cross_moss) matByName.mat_cross_moss.color.set(p.moss);
    if (matByName.mat_cross_cloth) matByName.mat_cross_cloth.color.set(p.cloth);
    if (matByName.mat_cross_steel) matByName.mat_cross_steel.color.set(p.steel);
    if (matByName.mat_cross_iron) matByName.mat_cross_iron.color.set(p.iron);
    if (matByName.mat_cross_brass) matByName.mat_cross_brass.color.set(p.brass);
    if (matByName.mat_cross_glow) {
      matByName.mat_cross_glow.color.set(g);
      setDayEmissive(matByName.mat_cross_glow, g, 0.20);
      setNightEmissive(matByName.mat_cross_glow, g, 1.45);
    }
  });

  const baseGroup = makeGroup('grave_base_group');
  animGroup.add(baseGroup);

  const moundGeo = makeSmoothBlob(0.50 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6,
    scaleX: L.moundW / S, scaleY: (L.moundH * 0.92) / S, scaleZ: L.moundD / S, seed: 11
  });
  moundGeo.computeBoundingBox();
  const moundShiftY = -moundGeo.boundingBox.min.y;
  const moundMesh = markNamedPart(makeMesh('grave_earth_mound', moundGeo, matSoil));
  moundMesh.position.set(0, moundShiftY, 0.02 * S);
  baseGroup.add(moundMesh);
  moundGeo.dispose();

  const plinth1Y = L.moundH * 0.48 + L.plinth1H * 0.5;
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.032 * S, 2, smoothVal, 0.94));
  const plinth1 = markNamedPart(makeMesh('plinth_tier_lower', plinth1Geo, matStoneDark));
  plinth1.position.set(0, plinth1Y, -0.02 * S);
  baseGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Y = plinth1Y + L.plinth1H * 0.5 + L.plinth2H * 0.5 - 0.015 * S;
  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.026 * S, 2, smoothVal, 0.92));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_upper', plinth2Geo, matStone));
  plinth2.position.set(0, plinth2Y, -0.02 * S);
  baseGroup.add(plinth2);
  plinth2Geo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 23
  })));
  cobbleGeo.computeBoundingBox();
  const cobbleBaseLift = -cobbleGeo.boundingBox.min.y;
  const cobbleCoords = [
    [-0.46, 0.30, 0.85], [0.44, 0.28, 1.05], [-0.50, -0.22, 0.95],
    [0.48, -0.26, 0.82], [-0.18, 0.42, 0.78], [0.22, 0.40, 0.90]
  ];
  for (const [idx, [cx, cz, sc]] of cobbleCoords.entries()) {
    const cob = makeMesh(`grave_cobble_${idx + 1}`, cobbleGeo, idx % 2 === 0 ? matStone : matStoneDark);
    cob.scale.set(sc, sc, sc);
    cob.position.set(cx * S, cobbleBaseLift * sc + 0.01 * S, cz * S);
    cob.rotation.set(0, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.06);
    baseGroup.add(cob);
  }
  cobbleGeo.dispose();

  const crossGroup = makeGroup('cross_monolith_group');
  crossGroup.position.set(0, L.plinthTopY - 0.035 * S, -0.02 * S);
  crossGroup.rotation.set(0.025, 0, -0.042);
  animGroup.add(crossGroup);

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.028 * S, 2, smoothVal, 0.90));
  const shaftMesh = markNamedPart(makeMesh('cross_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftH * 0.5, 0);
  crossGroup.add(shaftMesh);
  shaftGeo.dispose();

  const armLocalY = L.armY - (L.plinthTopY - 0.035 * S);
  const armHalfW = L.armW * 0.5;
  const armHalfH = L.armH * 0.5;
  const armPts = [
    [-armHalfW, -armHalfH * 1.12],
    [-armHalfW * 0.76, -armHalfH * 0.86],
    [armHalfW * 0.76, -armHalfH * 0.86],
    [armHalfW, -armHalfH * 1.12],
    [armHalfW, armHalfH * 1.12],
    [armHalfW * 0.76, armHalfH * 0.86],
    [-armHalfW * 0.76, armHalfH * 0.86],
    [-armHalfW, armHalfH * 1.12]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armD, 0.022 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const armMesh = markNamedPart(makeMesh('cross_arm', armGeo, matStone));
  armMesh.position.set(0, armLocalY, 0);
  crossGroup.add(armMesh);
  armGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.14, 0.11 * S, L.shaftD * 1.16, 0.022 * S, 2, smoothVal, 0.84));
  const capMesh = markNamedPart(makeMesh('cross_crown_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.shaftH + 0.025 * S, 0);
  crossGroup.add(capMesh);
  capGeo.dispose();

  const rRing = 0.24 * S;
  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rRing, 0.036 * S, 10, 24));
  const ringMesh = markNamedPart(makeMesh('cross_celtic_ring', ringGeo, matStoneDark));
  ringMesh.position.set(0, armLocalY, 0);
  crossGroup.add(ringMesh);
  ringGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 1)));
  const bossMesh = markNamedPart(makeMesh('cross_center_medallion', bossGeo, matBrass));
  bossMesh.scale.set(1.0, 1.0, 0.42);
  bossMesh.position.set(0, armLocalY, L.armD * 0.5 + 0.016 * S);
  crossGroup.add(bossMesh);
  bossGeo.dispose();

  const plaqueY = L.shaftH * 0.34;
  const taperAtPlaque = 1 - 0.10 * (plaqueY / L.shaftH);
  const zShaftAtPlaque = L.shaftD * 0.5 * taperAtPlaque;
  const plaqueD = 0.048 * S;
  const plaqueRecess = 0.018 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.shaftW * 0.82, 0.34 * S, plaqueD, 0.028 * S, plaqueRecess, 0.008 * S, { upAxis: '+z' }
  ));
  const plaqueMesh = markNamedPart(makeMesh('cross_epitaph_plaque', plaqueGeo, matStoneDark));
  plaqueMesh.position.set(0, plaqueY, zShaftAtPlaque + plaqueD * 0.5 - 0.006 * S);
  crossGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const epitaphMat = makeCanvasDecal('mat_cross_epitaph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.stoneDark,
      primaryColor: pal.brass,
      accentColor: pal.cloth
    });
    ctx2d.fillStyle = 'rgba(30, 32, 38, 0.68)';
    ctx2d.fillRect(42, h * 0.66, w - 84, h * 0.22);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(42, h * 0.66, w - 84, h * 0.22);
    ctx2d.fillStyle = '#EFE5D0';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIR ALDRIC', w * 0.5, h * 0.77, w - 110);
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.16 });
  mountSurfaceDecal('cross_epitaph_crest', plaqueMesh, epitaphMat, [L.shaftW * 0.58, 0.26 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: plaqueRecess,
    surfaceOffset: 0.0045 * S,
    parent: crossGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.shaftH * 0.58, 0.14 * S, 0.022 * S, 2, smoothVal, 0.72));
  const buttressMesh = markNamedPart(makeMesh('cross_rear_buttress', buttressGeo, matStoneDark));
  buttressMesh.position.set(0, L.shaftH * 0.28, -L.shaftD * 0.5 - 0.032 * S);
  crossGroup.add(buttressMesh);
  buttressGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.032 * S, 0.044 * S, L.shaftD + 0.032 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [si, sy] of [[1, L.shaftH * 0.16], [2, L.shaftH * 0.54]]) {
    const strap = makeMesh(`cross_iron_band_${si}`, strapGeo, matIron);
    strap.position.set(0, sy, 0);
    crossGroup.add(strap);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`cross_band_rivet_${si}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.shaftW * 0.36), sy, -L.shaftD * 0.5 - 0.018 * S);
      crossGroup.add(rv);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const mossGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.95, seed: 31
  });
  const mossCap = makeMesh('moss_patch_crown', mossGeo, matMoss);
  mossCap.position.set(-0.04 * S, L.shaftH + 0.075 * S, 0.02 * S);
  crossGroup.add(mossCap);

  const mossArmL = makeMesh('moss_patch_arm_l', mossGeo, matMoss);
  mossArmL.scale.set(1.15, 0.9, 0.95);
  mossArmL.position.set(-armHalfW * 0.62, armLocalY + armHalfH * 0.88, 0.02 * S);
  crossGroup.add(mossArmL);

  const mossPlinthR = makeMesh('moss_patch_plinth_r', mossGeo, matMoss);
  mossPlinthR.scale.set(1.3, 0.85, 1.1);
  mossPlinthR.position.set(L.plinth1W * 0.34, plinth1Y + L.plinth1H * 0.46, L.plinth1D * 0.24);
  baseGroup.add(mossPlinthR);
  mossGeo.dispose();

  for (const [ti, tx, tz, rotY] of [
    [1, -0.44 * S, 0.18 * S, 0.3],
    [2, 0.46 * S, 0.14 * S, 1.4],
    [3, -0.34 * S, -0.34 * S, 2.2],
    [4, 0.38 * S, -0.32 * S, 0.9]
  ]) {
    const tuft = makeGroundFoliageClump(`grave_grass_tuft_${ti}`, matGrassTuft, {
      blades: 5, width: 0.16 * S, height: 0.18 * S, tiltDeg: 18
    });
    tuft.position.set(tx, L.moundH * 0.32, tz);
    tuft.rotation.y = rotY;
    baseGroup.add(tuft);
  }

  if (L.hasKnightRelics) {
    const helmGroup = makeGroup('knight_greathelm_group');
    helmGroup.position.set(armHalfW * 0.66, armLocalY + armHalfH * 0.86, 0.01 * S);
    helmGroup.rotation.set(0.14, -0.38, -0.22);
    crossGroup.add(helmGroup);

    const helmPts = [
      [0, 0], [0.115 * S, 0], [0.125 * S, 0.04 * S],
      [0.122 * S, 0.17 * S], [0.112 * S, 0.23 * S],
      [0.088 * S, 0.265 * S], [0, 0.275 * S]
    ];
    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile(helmPts, 16, [1.0, 1.0, 1.12]));
    const helmMesh = markNamedPart(makeMesh('knight_greathelm_shell', helmGeo, matSteel));
    helmMesh.position.set(0, -0.025 * S, 0);
    helmGroup.add(helmMesh);
    helmGeo.dispose();

    const visorBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.8));
    const visorBand = makeMesh('knight_helm_visor_band', visorBandGeo, matBrass);
    visorBand.position.set(0, 0.135 * S, 0.122 * S);
    helmGroup.add(visorBand);
    visorBandGeo.dispose();

    const slitGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6);
    const visorSlit = makeMesh('knight_helm_eye_slit', slitGeo, matIron);
    visorSlit.position.set(0, 0.135 * S, 0.136 * S);
    helmGroup.add(visorSlit);
    slitGeo.dispose();

    const crestVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.16 * S, 0.032 * S, 0.006 * S, 1, 2.8));
    const crestVert = makeMesh('knight_helm_face_cross', crestVertGeo, matBrass);
    crestVert.position.set(0, 0.11 * S, 0.124 * S);
    helmGroup.add(crestVert);
    crestVertGeo.dispose();

    const sashGeo = makeSubdividedSheet(0.16 * S, 0.44 * S, 0.016 * S, {
      segX: 6, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.18,
      curveZ: 0.055 * S, wrapCurvX: 0.9, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const sashMesh = markNamedPart(makeMesh('knight_draped_sash', sashGeo, matCloth));
    sashMesh.receiveShadow = false;
    sashMesh.position.set(-armHalfW * 0.54, armLocalY + armHalfH * 0.92, L.armD * 0.5 + 0.012 * S);
    sashMesh.rotation.set(0.08, 0.12, 0.08);
    crossGroup.add(sashMesh);
    sashGeo.dispose();

    const sashWrapGeo = makeRoundedBox(0.17 * S, 0.032 * S, L.armD + 0.028 * S, 0.010 * S, 1, 2.6);
    const sashWrap = makeMesh('knight_sash_top_wrap', sashWrapGeo, matCloth);
    sashWrap.position.set(-armHalfW * 0.54, armLocalY + armHalfH * 0.90, 0);
    crossGroup.add(sashWrap);
    sashWrapGeo.dispose();

    const swordGroup = makeGroup('knight_planted_sword_group');
    swordGroup.position.set(-0.34 * S, L.moundH * 0.44, 0.24 * S);
    swordGroup.rotation.set(0.14, 0.42, -0.18);
    animGroup.add(swordGroup);

    const bladeLen = 0.62 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.072 * S, 0.056 * S, 0.018 * S, 0.82));
    const bladeMesh = markNamedPart(makeMesh('knight_sword_blade', bladeGeo, matSteel));
    bladeMesh.rotation.z = Math.PI;
    bladeMesh.position.set(0, bladeLen * 0.88, 0);
    swordGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardY = bladeLen * 0.88;
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const guardMesh = markNamedPart(makeMesh('knight_sword_guard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const gripPts = [
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.11 * S], [0.024 * S, 0.22 * S], [0, 0.22 * S]
    ];
    const gripGeo = makeLatheProfile(gripPts, 10);
    const gripMesh = makeMesh('knight_sword_grip', gripGeo, matLeather);
    gripMesh.position.set(0, guardY + 0.014 * S, 0);
    swordGroup.add(gripMesh);
    gripGeo.dispose();

    const rPommel = 0.036 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rPommel, 1)));
    const pommelMesh = makeMesh('knight_sword_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(0, guardY + 0.245 * S, 0);
    swordGroup.add(pommelMesh);
    pommelGeo.dispose();
  }

  if (L.hasVigilLantern) {
    const bracketX = -armHalfW * 0.84;
    const bracketY = armLocalY - armHalfH * 0.80;
    makeStrutBetween('lantern_hook_bar', [bracketX, armLocalY, 0], [bracketX, bracketY - 0.06 * S, 0.02 * S], 0.015 * S, matIron, {
      parent: crossGroup, embed: 0.02 * S
    });
    const lanternTopY = bracketY - 0.16 * S;
    makeStrutBetween('lantern_chain_link', [bracketX, bracketY - 0.04 * S, 0.02 * S], [bracketX, lanternTopY, 0.02 * S], 0.010 * S, matIron, {
      parent: crossGroup, embed: 0.015 * S
    });

    const lanternGroup = makeGroup('vigil_lantern_group');
    lanternGroup.position.set(bracketX, lanternTopY, 0.02 * S);
    lanternGroup.rotation.z = 0.042;
    crossGroup.add(lanternGroup);

    const roofPts = [
      [0, 0], [0.095 * S, 0], [0.068 * S, 0.048 * S], [0.024 * S, 0.082 * S], [0, 0.088 * S]
    ];
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile(roofPts, 8));
    const lanternRoof = markNamedPart(makeMesh('vigil_lantern_cap', lanternRoofGeo, matIron));
    lanternRoof.position.set(0, -0.075 * S, 0);
    lanternGroup.add(lanternRoof);
    lanternRoofGeo.dispose();

    const lanternGlassGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.115 * S, 0.016 * S, 1, 2.5);
    const lanternGlass = makeMesh('vigil_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.148 * S, 0);
    lanternGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const rCandle = 0.032 * S;
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(rCandle, 1));
    const flameMesh = markNamedPart(makeMesh('vigil_lantern_flame', flameGeo, matGlow, false));
    flameMesh.scale.set(0.85, 1.35, 0.85);
    flameMesh.position.set(0, -0.155 * S, 0);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.032 * S, 0.145 * S, 0.010 * S, 1, 2.6));
    const lanternBase = makeMesh('vigil_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, -0.228 * S, 0);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * 0.060 * S, -0.075 * S, sz * 0.060 * S],
          [sx * 0.060 * S, -0.228 * S, sz * 0.060 * S],
          0.008 * S,
          matIron,
          { parent: lanternGroup, embed: 0.010 * S }
        );
      }
    }
  } else {
    const candleX = 0.24 * S;
    const candleZ = L.plinth1D * 0.30;
    const candleBaseY = plinth1Y + L.plinth1H * 0.48;
    const waxPts = [[0, 0], [0.034 * S, 0], [0.030 * S, 0.11 * S], [0, 0.11 * S]];
    const waxGeo = makeLatheProfile(waxPts, 10);
    const waxMesh = markNamedPart(makeMesh('plinth_vigil_candle', waxGeo, matStone));
    waxMesh.position.set(candleX, candleBaseY, candleZ);
    baseGroup.add(waxMesh);
    waxGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1));
    const flameMesh = makeMesh('plinth_candle_flame', flameGeo, matGlow, false);
    flameMesh.scale.set(0.8, 1.45, 0.8);
    flameMesh.position.set(candleX, candleBaseY + 0.132 * S, candleZ);
    baseGroup.add(flameMesh);
    flameGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, plinth1Y + L.plinth1H * 0.5, L.plinth1D * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', crossGroup, [0, L.shaftH + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.36 * S, L.moundH * 0.45, 0.24 * S], [0, -0.35, 0], {
    accepts: ['weapon_melee', 'shield', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_grave_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(crossGroup, {
    name: 'col_cross_monolith',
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