// Asset: halloween_banner | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Halloween festival banner standard with stepped stone plinth, wrought-iron scrolls, skinned swaying cloth banner, optional bat-wing finial + header plaque, and optional hanging jack-o'-lanterns.
// Rig: static_diorama + flag_pivot (4-bone skinned cloth) | Align: bottom-only | Pivot: bottom-center

export const meta = {
  id: 'halloween_banner',
  name: 'Halloween Festival Banner',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'holiday_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['halloween', 'holiday', 'banner', 'pumpkin', 'lantern', 'festival', 'signage', 'spooky'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial apex for floating spirit VFX or festival toppers',
    slot_1: 'Front-left plinth ledge for placing extra candles or mini pumpkins',
    slot_2: 'Front-right plinth ledge for placing extra candles or mini pumpkins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pumpkin_harvest',
      options: ['pumpkin_harvest', 'haunted_violet', 'crimson_gothic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.30,
      max: 3.40,
      step: 0.10
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBatCrest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pumpkin Harvest Standard',
      values: {
        colorway: 'pumpkin_harvest',
        accentColor: '',
        bannerHeight: 2.85,
        bannerWidth: 1.05,
        hasLanterns: true,
        hasBatCrest: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Haunted Post',
      values: {
        colorway: 'haunted_violet',
        accentColor: '',
        bannerHeight: 2.30,
        bannerWidth: 0.80,
        hasLanterns: false,
        hasBatCrest: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Crimson Festival Banner',
      values: {
        colorway: 'crimson_gothic',
        accentColor: '',
        bannerHeight: 3.40,
        bannerWidth: 1.35,
        hasLanterns: true,
        hasBatCrest: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Jack-o-Lantern Glow',
      values: {
        colorway: 'haunted_violet',
        accentColor: '#FF9E2C',
        bannerHeight: 2.95,
        bannerWidth: 1.10,
        hasLanterns: true,
        hasBatCrest: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Gothic Crest Banner',
      values: {
        colorway: 'crimson_gothic',
        accentColor: '#39FF14',
        bannerHeight: 2.65,
        bannerWidth: 1.25,
        hasLanterns: false,
        hasBatCrest: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'spooky_candy_cauldron',
    'halloween_wooden_signpost',
    'witch_hat_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pumpkin_harvest', 'haunted_violet', 'crimson_gothic'], 'pumpkin_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.30, 3.40, 2.85);
  const bannerWidth = clamp(options.bannerWidth, 0.80, 1.35, 1.05);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const hasBatCrest = options.hasBatCrest !== undefined ? Boolean(options.hasBatCrest) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasLanterns, hasBatCrest, nightMode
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
    pumpkin_harvest: {
      wood: '#7A4E2D',
      stone: '#6D727E',
      cloth: '#3D2452',
      clothTrim: '#E67E22',
      iron: '#343942',
      brass: '#D4A24C',
      pumpkin: '#E86F1F',
      stem: '#3B6E38',
      glow: '#FF9E2C'
    },
    haunted_violet: {
      wood: '#543C38',
      stone: '#5E6270',
      cloth: '#261C3D',
      clothTrim: '#9B5DE5',
      iron: '#2C303A',
      brass: '#C9A255',
      pumpkin: '#D96B27',
      stem: '#2F5E3A',
      glow: '#FF9E2C'
    },
    crimson_gothic: {
      wood: '#5E3426',
      stone: '#64666E',
      cloth: '#6B1829',
      clothTrim: '#D4A24C',
      iron: '#2B2D33',
      brass: '#E0B24C',
      pumpkin: '#DE5B1C',
      stem: '#3D5C2E',
      glow: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pumpkin_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bannerHeight / 2.85;
  const plinthW = Math.max(0.74 * S, bannerWidth * 0.68);
  const plinthD = 0.62 * S;
  const plinthH = 0.24 * S;
  const collarH = 0.10 * S;
  const plinthTopY = plinthH + collarH;
  const rPost = 0.068 * S;
  const postTopY = bannerHeight - (hasBatCrest ? 0.34 * S : 0.14 * S);
  const crossbarY = postTopY - 0.22 * S;
  const crossbarW = bannerWidth + (hasLanterns ? 0.54 * S : 0.28 * S);
  const rCrossbar = 0.042 * S;
  const bannerW = bannerWidth;
  const bannerH = Math.max(1.10 * S, (crossbarY - plinthTopY) * 0.68);
  const bannerTopY = crossbarY - rCrossbar - 0.055 * S;
  const bannerZ = rPost + 0.022 * S;
  const rLantern = 0.135 * S;
  const lanternX = crossbarW * 0.5 - 0.11 * S;
  const lanternChainLen = 0.32 * S;
  const lanternY = crossbarY - rCrossbar - lanternChainLen - rLantern * 0.92;
  const rPumpkin = 0.115 * S;
  const plaqueW = Math.min(bannerW * 0.88, 0.96 * S);
  const plaqueH = 0.20 * S;
  const plaqueD = 0.048 * S;
  const plaqueY = crossbarY + rCrossbar + plaqueH * 0.52;
  const topSocketY = hasBatCrest ? bannerHeight + 0.02 * S : postTopY + 0.14 * S;
  const plinthSlotX = plinthW * 0.34;
  const plinthSlotZ = plinthD * 0.26;

  const L = strictLayout({
    S,
    plinthW,
    plinthD,
    plinthH,
    collarH,
    plinthTopY,
    rPost,
    postTopY,
    crossbarY,
    crossbarW,
    rCrossbar,
    bannerW,
    bannerH,
    bannerTopY,
    bannerZ,
    rLantern,
    lanternX,
    lanternChainLen,
    lanternY,
    rPumpkin,
    plaqueW,
    plaqueH,
    plaqueD,
    plaqueY,
    topSocketY,
    plinthSlotX,
    plinthSlotZ,
    hasLanterns,
    hasBatCrest
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.clothTrim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPumpkin = makeMat('mat_pumpkin_skin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.46, metalness: 0.02
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matCloth = makeCanvasDecal('mat_banner_cloth', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);

    // Ornate woven border
    ctx2d.strokeStyle = pal.clothTrim;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    // Corner diamond accents
    ctx2d.fillStyle = pal.brass;
    for (const [cx, cy] of [[56, 56], [w - 56, 56], [56, h - 56], [w - 56, h - 56]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 14);
      ctx2d.lineTo(cx + 14, cy);
      ctx2d.lineTo(cx, cy + 14);
      ctx2d.lineTo(cx - 14, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Crescent moon halo behind emblem
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.56, h * 0.38, w * 0.20, 0, Math.PI * 2);
    ctx2d.fill();

    // Stylized Jack-o'-Lantern crest in center
    ctx2d.fillStyle = pal.pumpkin;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.50, w * 0.22, h * 0.14, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E2D0A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    // Pumpkin stem
    ctx2d.fillStyle = pal.stem;
    ctx2d.fillRect(w * 0.48, h * 0.33, w * 0.04, h * 0.05);

    // Carved eyes & grin
    ctx2d.fillStyle = '#FFE066';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.39, h * 0.47);
    ctx2d.lineTo(w * 0.46, h * 0.47);
    ctx2d.lineTo(w * 0.425, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.47);
    ctx2d.lineTo(w * 0.61, h * 0.47);
    ctx2d.lineTo(w * 0.575, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, h * 0.53);
    ctx2d.lineTo(w * 0.42, h * 0.57);
    ctx2d.lineTo(w * 0.47, h * 0.54);
    ctx2d.lineTo(w * 0.50, h * 0.57);
    ctx2d.lineTo(w * 0.53, h * 0.54);
    ctx2d.lineTo(w * 0.58, h * 0.57);
    ctx2d.lineTo(w * 0.64, h * 0.53);
    ctx2d.lineTo(w * 0.58, h * 0.60);
    ctx2d.lineTo(w * 0.42, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();

    // Lower festive text
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALLOWEEN', w * 0.5, h * 0.77, w - 110);

    // Bottom chevrons
    ctx2d.strokeStyle = pal.clothTrim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.86);
    ctx2d.lineTo(w * 0.5, h * 0.91);
    ctx2d.lineTo(w * 0.78, h * 0.86);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    roughness: 0.82,
    metalness: 0.0,
    transparent: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCF70';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRICK OR TREAT', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512,
    height: 128,
    roughness: 0.56,
    metalness: 0.12,
    transparent: false,
    dayEmissive: '#3A1E08',
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pumpkin_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.clothTrim);
    if (matByName.mat_pumpkin_skin) matByName.mat_pumpkin_skin.color.set(p.pumpkin);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
    if (matByName.mat_banner_plaque_decal) {
      setDayEmissive(matByName.mat_banner_plaque_decal, '#3A1E08', 0.08);
      setNightEmissive(matByName.mat_banner_plaque_decal, gHex, 0.45);
    }
  });

  // 1. Stepped Carved Stone Plinth & Iron Corner Straps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, smoothVal, 0.92));
  const plinthMesh = markNamedPart(makeMesh('banner_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, L.collarH, L.plinthD * 0.74, 0.022 * S, 2, smoothVal, 0.88));
  const collarMesh = markNamedPart(makeMesh('banner_plinth_collar', collarGeo, matStone));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.plinthH * 0.82, 0.064 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`plinth_corner_bracket_${tag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.47 - 0.018 * S), L.plinthH * 0.44, sz * (L.plinthD * 0.47 - 0.018 * S));
      animGroup.add(brk);

      const rv = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.47 + 0.010 * S), L.plinthH * 0.66, sz * (L.plinthD * 0.47 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Forged iron socket shoe anchoring post into plinth
  const shoeGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 2.05, 0],
    [L.rPost * 1.95, 0.045 * S],
    [L.rPost * 1.48, 0.14 * S],
    [L.rPost * 1.24, 0.24 * S],
    [0, 0.24 * S]
  ], 14);
  const shoeMesh = markNamedPart(makeMesh('banner_post_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.plinthTopY - 0.02 * S, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  // 2. Central Carved Timber Post + Reinforcement Bands
  const postLen = L.postTopY - (L.plinthTopY - 0.04 * S);
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.02, postLen * 0.18],
    [L.rPost * 0.96, postLen * 0.55],
    [L.rPost * 0.90, postLen * 0.92],
    [L.rPost * 1.08, postLen * 0.97],
    [L.rPost * 0.86, postLen],
    [0, postLen]
  ], 14);
  const postMesh = markNamedPart(makeMesh('banner_main_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY - 0.04 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const ironBandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPost * 1.18, -0.028 * S],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.18, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  for (const [idx, yFrac] of [[1, 0.28], [2, 0.62]]) {
    const band = makeMesh(`post_iron_band_${idx}`, ironBandGeo, matIron);
    band.position.set(0, L.plinthTopY + postLen * yFrac, 0);
    animGroup.add(band);
  }
  ironBandGeo.dispose();

  // Rear structural iron spine plate for back_34 visual depth
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, postLen * 0.42, 0.026 * S, 0.008 * S, 1, 2.8));
  const backSpine = makeMesh('post_rear_spine', backSpineGeo, matIron);
  backSpine.position.set(0, L.plinthTopY + postLen * 0.48, -(L.rPost + 0.006 * S));
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  // 3. Crossbar, Junction Hub, Wrought-Iron Scroll Brackets & Endcaps
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarW * 0.5],
    [L.rCrossbar * 0.88, -L.crossbarW * 0.5],
    [L.rCrossbar * 1.02, -L.crossbarW * 0.35],
    [L.rCrossbar * 1.08, 0],
    [L.rCrossbar * 1.02, L.crossbarW * 0.35],
    [L.rCrossbar * 0.88, L.crossbarW * 0.5],
    [0, L.crossbarW * 0.5]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, L.rCrossbar * 3.1, L.rPost * 2.55, 0.018 * S, 2, 2.6));
  const hubMesh = markNamedPart(makeMesh('crossbar_center_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // Brass centerpiece medallion on front & back of crossbar hub
  const medGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.014 * S],
    [0.032 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const med = makeMesh(`hub_medallion_${tag}`, medGeo, matBrass);
    med.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    med.position.set(0, L.crossbarY, sz * (L.rPost * 1.24));
    animGroup.add(med);
  }
  medGeo.dispose();

  // Crossbar iron endcaps + wrought-iron S-scroll braces
  const endcapGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.26, 0],
    [L.rCrossbar * 1.38, 0.04 * S],
    [L.rCrossbar * 0.82, 0.095 * S],
    [L.rCrossbar * 1.12, 0.135 * S],
    [0.012 * S, 0.185 * S],
    [0, 0.195 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbar_endcap_${side}`, endcapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarW * 0.5 - 0.015 * S), L.crossbarY, 0);
    animGroup.add(cap);

    const scrollPts = [
      [sx * (L.rPost * 0.72), L.crossbarY - 0.34 * S, 0],
      [sx * (L.rPost + 0.12 * S), L.crossbarY - 0.25 * S, 0],
      [sx * (L.rPost + 0.22 * S), L.crossbarY - 0.12 * S, 0],
      [sx * (L.rPost + 0.32 * S), L.crossbarY - 0.012 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.020 * S], 14, 8, {
      profile: 'rect', capEnds: true
    });
    const scroll = makeMesh(`crossbar_scroll_${side}`, scrollGeo, matIron);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const scrollRivet = makeMesh(`crossbar_scroll_rivet_${side}`, rivetGeo, matBrass);
    scrollRivet.position.set(sx * (L.rPost + 0.20 * S), L.crossbarY - 0.16 * S, 0.018 * S);
    animGroup.add(scrollRivet);
  }
  endcapGeo.dispose();

  // 4. Skinned Swaying Cloth Banner + Hanging Rings + Bottom Weighted Dowel
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14);
  const ringCount = 3;
  for (let i = 0; i < ringCount; i++) {
    const frac = ringCount === 1 ? 0 : (i / (ringCount - 1)) * 2 - 1;
    const rx = frac * (L.bannerW * 0.38);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - L.rCrossbar * 0.82, L.bannerZ * 0.45);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.8 }
  }));

  // Top banner sleeve rod bridging rings and cloth
  const sleeveRodGeo = makeLatheProfile([
    [0, -(L.bannerW * 0.52)],
    [0.026 * S, -(L.bannerW * 0.52)],
    [0.026 * S, L.bannerW * 0.52],
    [0, L.bannerW * 0.52]
  ], 10);
  const sleeveRod = markNamedPart(makeMesh('banner_top_rod', sleeveRodGeo, matBrass));
  sleeveRod.rotation.z = -Math.PI * 0.5;
  sleeveRod.position.set(0, 0.012 * S, 0);
  flagPivot.add(sleeveRod);
  sleeveRodGeo.dispose();

  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.022 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.90,
    curveZ: 0.055 * S,
    pleatAmp: 0.014 * S,
    pleatCount: 3,
    centered: false
  });
  const bannerRig = bindAutoSkinByAxis('banner_cloth', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  markNamedPart(bannerRig.mesh);
  clothGeo.dispose();

  // Weighted brass hem bar + tassels mounted on tipBone so they sway naturally
  const hemW = L.bannerW * 0.92;
  const hemRodGeo = makeLatheProfile([
    [0, -hemW * 0.5],
    [0.020 * S, -hemW * 0.5],
    [0.020 * S, hemW * 0.5],
    [0, hemW * 0.5]
  ], 10);
  const hemRod = makeMesh('banner_hem_rod', hemRodGeo, matBrass);
  hemRod.rotation.z = -Math.PI * 0.5;
  hemRod.position.set(0, bannerRig.tipLocalPos[1], bannerRig.tipLocalPos[2]);
  bannerRig.tipBone.add(hemRod);
  hemRodGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.14 * S],
    [0.028 * S, -0.12 * S],
    [0.018 * S, -0.04 * S],
    [0.022 * S, -0.02 * S],
    [0.012 * S, 0],
    [0, 0]
  ], 10);
  for (const sx of [-1, 1]) {
    const tassel = makeMesh(`banner_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matTrim);
    tassel.position.set(sx * (hemW * 0.46), bannerRig.tipLocalPos[1] - 0.012 * S, bannerRig.tipLocalPos[2]);
    bannerRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // 5. Optional Top Bat-Wing Finial & Header Signboard Plaque
  if (L.hasBatCrest) {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.014 * S, 2, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('banner_header_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(0, L.plaqueY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    // Front and rear decals for 4-view polish
    mountSurfaceDecal('banner_plaque_front_text', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('banner_plaque_back_text', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin iron mounting straps bridging crossbar to header plaque
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `plaque_mount_strap_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.plaqueW * 0.34, L.crossbarY, 0],
        [sx * L.plaqueW * 0.34, L.plaqueY, 0],
        0.016 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Bat-wing wrought-iron crest at top of post
    const batPts = [
      [0, 0.06 * S],
      [0.08 * S, 0.14 * S],
      [0.24 * S, 0.18 * S],
      [0.34 * S, 0.08 * S],
      [0.25 * S, -0.02 * S],
      [0.18 * S, 0.02 * S],
      [0.12 * S, -0.05 * S],
      [0, -0.08 * S],
      [-0.12 * S, -0.05 * S],
      [-0.18 * S, 0.02 * S],
      [-0.25 * S, -0.02 * S],
      [-0.34 * S, 0.08 * S],
      [-0.24 * S, 0.18 * S],
      [-0.08 * S, 0.14 * S]
    ];
    const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const batMesh = markNamedPart(makeMesh('banner_bat_crest', batGeo, matIron));
    batMesh.position.set(0, L.postTopY + 0.11 * S, 0);
    animGroup.add(batMesh);
    batGeo.dispose();

    // Glowing moon gem centered in the bat crest
    const moonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1)));
    const moonGem = makeMesh('banner_crest_gem', moonGemGeo, matGlow, false);
    moonGem.position.set(0, L.postTopY + 0.11 * S, 0.014 * S);
    animGroup.add(moonGem);
    moonGemGeo.dispose();
  } else {
    // Simple sculpted brass finial acorn when bat crest is off
    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rPost * 1.15, 0],
      [L.rPost * 1.28, 0.045 * S],
      [L.rPost * 0.96, 0.11 * S],
      [0.012 * S, 0.16 * S],
      [0, 0.17 * S]
    ], 12);
    const finial = markNamedPart(makeMesh('banner_simple_finial', finialGeo, matBrass));
    finial.position.set(0, L.postTopY - 0.01 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 6. Optional Twin Hanging Jack-o'-Lanterns & Plinth Mini Pumpkins
  if (L.hasLanterns) {
    const lanternBodyGeo = makeSmoothBlob(L.rLantern, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 5.0, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.08, seed: 13
    });
    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.42, 0],
      [L.rLantern * 0.34, 0.032 * S],
      [L.rLantern * 0.18, 0.062 * S],
      [0, 0.068 * S]
    ], 10);
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.014 * S], [0.022 * S, -0.014 * S], [0, 0.022 * S]],
      0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * L.lanternX;

      // Wrought-iron hanging chain rod bridging crossbar to lantern cap
      makeStrutBetween(
        `lantern_chain_${side}`,
        [lx, L.crossbarY - L.rCrossbar * 0.5, 0],
        [lx, L.lanternY + L.rLantern * 0.92, 0],
        0.012 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const pumpBody = markNamedPart(makeMesh(`hanging_lantern_${side}`, lanternBodyGeo, matPumpkin));
      pumpBody.position.set(lx, L.lanternY, 0);
      animGroup.add(pumpBody);

      const cap = makeMesh(`hanging_lantern_cap_${side}`, lanternCapGeo, matIron);
      cap.position.set(lx, L.lanternY + L.rLantern * 0.78, 0);
      animGroup.add(cap);

      // Front and rear carved glowing eyes & grin so both front_34 and back_34 shine
      for (const sz of [1, -1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        for (const ex of [-1, 1]) {
          const eye = makeMesh(`lantern_eye_${side}_${fTag}_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
          eye.position.set(lx + ex * 0.044 * S, L.lanternY + 0.024 * S, sz * (L.rLantern * 0.98));
          animGroup.add(eye);
        }
        const mouth = makeMesh(`lantern_mouth_${side}_${fTag}`, mouthGeo, matGlow, false);
        mouth.position.set(lx, L.lanternY - 0.036 * S, sz * (L.rLantern * 0.98));
        animGroup.add(mouth);
      }
    }
    lanternBodyGeo.dispose();
    lanternCapGeo.dispose();
    eyeGeo.dispose();
    mouthGeo.dispose();

    // Base decorative pumpkins resting cleanly on plinth corners
    const miniPumpGeo = makeSmoothBlob(L.rPumpkin, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 5.0, scaleX: 1.10, scaleY: 0.80, scaleZ: 1.10, seed: 29
    });
    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [0.008 * S, 0.038 * S, 0.006 * S], [0.022 * S, 0.062 * S, 0.014 * S]],
      [0.018 * S, 0.013 * S, 0.008 * S],
      8, 6, { capEnds: true }
    );
    const pumpY = L.plinthH + L.rPumpkin * 0.76;
    for (const [pIdx, px, pz] of [
      [1, -L.plinthW * 0.36, L.plinthD * 0.24],
      [2, L.plinthW * 0.36, -L.plinthD * 0.20]
    ]) {
      const mp = makeMesh(`plinth_pumpkin_${pIdx}`, miniPumpGeo, matPumpkin);
      mp.position.set(px, pumpY, pz);
      mp.rotation.y = (rand() - 0.5) * 0.5;
      animGroup.add(mp);

      const st = makeMesh(`plinth_pumpkin_stem_${pIdx}`, stemGeo, matStem);
      st.position.set(px, pumpY + L.rPumpkin * 0.68, pz);
      st.rotation.y = pIdx * 1.1;
      animGroup.add(st);
    }
    miniPumpGeo.dispose();
    stemGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthSlotX, L.plinthH, L.plinthSlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plinthSlotX, L.plinthH, L.plinthSlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, crossbarMesh], {
    name: 'col_banner_frame',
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