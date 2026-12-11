// Asset: christmas_lamp_post | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'christmas_lamp_post',
  name: 'Christmas Lamp Post',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'winter', 'lamp', 'lantern', 'street', 'festive', 'snow'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Primary lantern core emitter for warm snow-glow or festive sparkle particles',
    wall_mount: 'Upper front shaft bracket for hanging holiday wreaths, bells, or banners',
    top_stack: 'Crown finial mount for optional topper star or perched bird prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_festive',
      options: ['classic_festive', 'frosted_victorian', 'nordic_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.50,
      max: 4.00,
      step: 0.10
    },
    lanternStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_crown',
      options: ['single_crown', 'double_arm', 'triple_boulevard']
    },
    hasWreathAndGarland: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNorthPoleSign: {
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
      label: 'Classic Festive Lamp Post',
      values: {
        colorway: 'classic_festive',
        accentColor: '',
        postHeight: 3.20,
        lanternStyle: 'single_crown',
        hasWreathAndGarland: true,
        hasNorthPoleSign: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Victorian Post',
      values: {
        colorway: 'frosted_victorian',
        accentColor: '',
        postHeight: 2.50,
        lanternStyle: 'single_crown',
        hasWreathAndGarland: false,
        hasNorthPoleSign: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Boulevard Triple Lamp',
      values: {
        colorway: 'nordic_brass',
        accentColor: '',
        postHeight: 4.00,
        lanternStyle: 'triple_boulevard',
        hasWreathAndGarland: true,
        hasNorthPoleSign: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Glowing Christmas Eve Lamp',
      values: {
        colorway: 'classic_festive',
        accentColor: '#FF9E2C',
        postHeight: 3.40,
        lanternStyle: 'double_arm',
        hasWreathAndGarland: true,
        hasNorthPoleSign: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Twin-Arm Winter Street Lamp',
      values: {
        colorway: 'frosted_victorian',
        accentColor: '#8FD3F4',
        postHeight: 3.10,
        lanternStyle: 'double_arm',
        hasWreathAndGarland: true,
        hasNorthPoleSign: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_wooden_bench',
    'christmas_market_stall',
    'snowy_pine_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_festive', 'frosted_victorian', 'nordic_brass'], 'classic_festive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.50, 4.00, 3.20);
  const lanternStyle = pick(options.lanternStyle, ['single_crown', 'double_arm', 'triple_boulevard'], 'single_crown');
  const hasWreathAndGarland = options.hasWreathAndGarland !== undefined ? Boolean(options.hasWreathAndGarland) : true;
  const hasNorthPoleSign = options.hasNorthPoleSign !== undefined ? Boolean(options.hasNorthPoleSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternStyle, hasWreathAndGarland, hasNorthPoleSign, nightMode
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
    classic_festive: {
      iron: '#2F363F',
      brass: '#D9A74A',
      stone: '#7A828E',
      pine: '#2A6B3E',
      ribbon: '#C93B4B',
      bauble: '#E03E4F',
      signWood: '#8B4526',
      snow: '#EEF5FB',
      glass: '#FFF0C8',
      glow: '#FF9E2C'
    },
    frosted_victorian: {
      iron: '#3B4554',
      brass: '#C7D3DF',
      stone: '#8B95A3',
      pine: '#2D6A5A',
      ribbon: '#2F6FD6',
      bauble: '#5EA8F2',
      signWood: '#4E5D70',
      snow: '#F2F8FD',
      glass: '#D6F1FF',
      glow: '#FFE08A'
    },
    nordic_brass: {
      iron: '#3C342E',
      brass: '#E2B456',
      stone: '#7E7A74',
      pine: '#336E45',
      ribbon: '#B8333E',
      bauble: '#F2B83B',
      signWood: '#784A2A',
      snow: '#F4F7FA',
      glass: '#FFECC2',
      glow: '#FFA93A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_festive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = postHeight / 3.20;
  const plinthH = 0.16 * S;
  const rPlinth = 0.28 * S;
  const pedH = 0.52 * S;
  const rPedBot = 0.21 * S;
  const rPedTop = 0.105 * S;
  const lanternTotalH = 0.56 * S;
  const shaftBotY = plinthH + pedH;
  const shaftTopY = lanternStyle === 'single_crown'
    ? postHeight - lanternTotalH
    : postHeight - lanternTotalH * 1.12;
  const rShaftBot = 0.088 * S;
  const rShaftTop = 0.056 * S;
  const armSpanX = 0.44 * S;
  const armBaseY = shaftTopY - 0.14 * S;
  const wreathY = shaftBotY + (shaftTopY - shaftBotY) * 0.72;
  const signY = shaftBotY + (shaftTopY - shaftBotY) * 0.44;
  const L = strictLayout({
    S, postHeight, plinthH, rPlinth, pedH, rPedBot, rPedTop,
    lanternTotalH, shaftBotY, shaftTopY, rShaftBot, rShaftTop,
    armSpanX, armBaseY, wreathY, signY
  });

  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPine = makeMat('mat_lamp_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matRibbon = makeMat('mat_lamp_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBauble = makeMat('mat_lamp_bauble', 'secondary_trim', {
    color: pal.bauble, roughness: 0.14, metalness: 0.42, hdrMetalness: 0.78
  });
  const matSignWood = makeMat('mat_lamp_sign_wood', 'wood_natural', {
    color: pal.signWood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matSnow = makeMat('mat_lamp_snow', 'secondary_trim', {
    color: pal.snow, roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF8E0', roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 2.15 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFairyGlow = makeMat('mat_lamp_fairy_glow', 'emissive_core', {
    color: '#FFF4CC', roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_festive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_pine) matByName.mat_lamp_pine.color.set(p.pine);
    if (matByName.mat_lamp_ribbon) matByName.mat_lamp_ribbon.color.set(p.ribbon);
    if (matByName.mat_lamp_bauble) matByName.mat_lamp_bauble.color.set(p.bauble);
    if (matByName.mat_lamp_sign_wood) matByName.mat_lamp_sign_wood.color.set(p.signWood);
    if (matByName.mat_lamp_snow) matByName.mat_lamp_snow.color.set(p.snow);
    if (matByName.mat_lamp_glass) {
      matByName.mat_lamp_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lamp_glass, gHex, 0.04);
      setNightEmissive(matByName.mat_lamp_glass, gHex, 0.38);
    }
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.30);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 2.15);
    }
    if (matByName.mat_lamp_fairy_glow) {
      setDayEmissive(matByName.mat_lamp_fairy_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_fairy_glow, gHex, 1.85);
    }
  });

  // 1. Octagonal Stone Plinth & Ornate Victorian Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.55],
    [L.rPlinth * 0.90, L.plinthH * 0.72],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 25));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rPedBot, L.plinthH - 0.01 * S],
    [L.rPedBot * 1.04, L.plinthH + L.pedH * 0.14],
    [L.rPedBot * 0.86, L.plinthH + L.pedH * 0.34],
    [L.rPedBot * 0.92, L.plinthH + L.pedH * 0.50],
    [L.rPedTop * 1.28, L.plinthH + L.pedH * 0.76],
    [L.rPedTop * 1.40, L.plinthH + L.pedH * 0.86],
    [L.rPedTop * 1.08, L.plinthH + L.pedH * 0.94],
    [L.rPedTop, L.shaftBotY + 0.012 * S],
    [0, L.shaftBotY + 0.012 * S]
  ], lodSeg(12, 8), null, 35));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // 4 Pedestal Corner Scroll Buttresses & Brass Anchor Bolts
  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const scrollPts = [
      [ca * (L.rPedBot * 0.86), L.plinthH + 0.01 * S, sa * (L.rPedBot * 0.86)],
      [ca * (L.rPedBot * 1.14), L.plinthH + L.pedH * 0.18, sa * (L.rPedBot * 1.14)],
      [ca * (L.rPedBot * 0.96), L.plinthH + L.pedH * 0.48, sa * (L.rPedBot * 0.96)],
      [ca * (L.rPedTop * 0.86), L.plinthH + L.pedH * 0.74, sa * (L.rPedTop * 0.86)]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.022 * S, 0.019 * S, 0.015 * S, 0.012 * S], lodSeg(10, 6), 6);
    const scrollMesh = makeMesh(`pedestal_scroll_${i + 1}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(ca * (L.rPlinth * 0.82), L.plinthH + 0.008 * S, sa * (L.rPlinth * 0.82));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Tapered Main Shaft, Decorative Brass Collars & Upper Capital
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY - 0.015 * S],
    [L.rShaftBot, L.shaftBotY - 0.015 * S],
    [L.rShaftBot * 0.94, L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.25],
    [L.rShaftBot * 0.80, L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.62],
    [L.rShaftTop, L.shaftTopY + 0.015 * S],
    [0, L.shaftTopY + 0.015 * S]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('lamp_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const evalShaftRadiusAtY = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / Math.max(0.01, L.shaftTopY - L.shaftBotY)));
    return L.rShaftBot * (1 - t) + L.rShaftTop * t;
  };

  for (const [cIdx, frac] of [[1, 0.02], [2, 0.50], [3, 0.90]]) {
    const cy = L.shaftBotY + (L.shaftTopY - L.shaftBotY) * frac;
    const rCollar = evalShaftRadiusAtY(cy);
    const collarGeo = makeLatheProfile([
      [0, cy - 0.022 * S],
      [rCollar + 0.014 * S, cy - 0.022 * S],
      [rCollar + 0.026 * S, cy],
      [rCollar + 0.014 * S, cy + 0.022 * S],
      [0, cy + 0.022 * S]
    ], lodSeg(12, 8));
    const collarMesh = makeMesh(`shaft_collar_${cIdx}`, collarGeo, cIdx === 2 ? matBrass : matIron);
    animGroup.add(collarMesh);
    collarGeo.dispose();
  }

  // Upper Capital Bell
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.08 * S],
    [L.rShaftTop * 1.05, L.shaftTopY - 0.08 * S],
    [L.rShaftTop * 1.48, L.shaftTopY - 0.02 * S],
    [L.rShaftTop * 1.85, L.shaftTopY + 0.03 * S],
    [L.rShaftTop * 1.45, L.shaftTopY + 0.055 * S],
    [0, L.shaftTopY + 0.055 * S]
  ], lodSeg(12, 8), null, 30));
  const capMesh = markNamedPart(makeMesh('lamp_capital', capGeo, matIron));
  animGroup.add(capMesh);
  capGeo.dispose();

  // Victorian Ladder-Rest Crossbar with Brass Finials
  const restY = L.shaftTopY - 0.16 * S;
  const restHalfW = 0.20 * S;
  const restBar = makeStrutBetween('lamp_ladder_rest', [-restHalfW, restY, 0], [restHalfW, restY, 0], 0.015 * S, matIron, { parent: animGroup });
  markNamedPart(restBar);
  const restFinialGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const fMesh = makeMesh(`ladder_rest_finial_${sx > 0 ? 'l' : 'r'}`, restFinialGeo, matBrass);
    fMesh.position.set(sx * (restHalfW + 0.012 * S), restY, 0);
    animGroup.add(fMesh);
  }
  restFinialGeo.dispose();

  // 3. Sculpted Lantern Head Builder (Primary + Secondary + Snow Cap)
  const buildLanternHead = (prefix, parent, pos, headScale = 1.0) => {
    const hs = S * headScale;
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(pos[0], pos[1], pos[2]);
    parent.add(grp);

    const cupH = 0.095 * hs;
    const glassH = 0.255 * hs;
    const roofH = 0.155 * hs;
    const rCupBot = 0.068 * hs;
    const rGlassBot = 0.118 * hs;
    const rGlassTop = 0.168 * hs;
    const rEave = 0.228 * hs;

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.015 * hs],
      [rCupBot, -0.015 * hs],
      [rCupBot * 1.15, cupH * 0.35],
      [rGlassBot * 1.08, cupH * 0.85],
      [rGlassBot * 1.14, cupH],
      [0, cupH]
    ], 6, null, 20));
    const cupMesh = markNamedPart(makeMesh(`${prefix}_cup`, cupGeo, matIron));
    grp.add(cupMesh);
    cupGeo.dispose();

    // Inner Brass Socket & Glowing Filament Bulb
    const bulbSocketGeo = makeLatheProfile([
      [0, cupH - 0.008 * hs],
      [0.034 * hs, cupH - 0.008 * hs],
      [0.028 * hs, cupH + 0.042 * hs],
      [0, cupH + 0.042 * hs]
    ], 10);
    const bulbSocket = makeMesh(`${prefix}_bulb_socket`, bulbSocketGeo, matBrass);
    grp.add(bulbSocket);
    bulbSocketGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, cupH + 0.036 * hs],
      [0.024 * hs, cupH + 0.048 * hs],
      [0.048 * hs, cupH + 0.105 * hs],
      [0.042 * hs, cupH + 0.158 * hs],
      [0.018 * hs, cupH + 0.188 * hs],
      [0, cupH + 0.198 * hs]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh(`${prefix}_bulb`, bulbGeo, matBulb, false));
    grp.add(bulbMesh);
    bulbGeo.dispose();

    // Hexagonal Clear Glass Cage (slightly inset inside corner mullions)
    const glassGeo = makeLatheProfile([
      [0, cupH + 0.004 * hs],
      [rGlassBot * 0.92, cupH + 0.004 * hs],
      [rGlassTop * 0.92, cupH + glassH - 0.004 * hs],
      [0, cupH + glassH - 0.004 * hs]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, matGlass, false));
    grp.add(glassMesh);
    glassGeo.dispose();

    // 6 Sculpted Corner Mullion Struts
    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      makeStrutBetween(
        `${prefix}_mullion_${m + 1}`,
        [ca * rGlassBot * 1.02, cupH - 0.008 * hs, sa * rGlassBot * 1.02],
        [ca * rGlassTop * 1.02, cupH + glassH + 0.008 * hs, sa * rGlassTop * 1.02],
        0.011 * hs,
        matIron,
        { parent: grp }
      );
    }

    // Flared Victorian Pagoda Roof Hood + Brass Collar + Finial Spire
    const roofBaseY = cupH + glassH;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, roofBaseY - 0.010 * hs],
      [rGlassTop * 1.05, roofBaseY - 0.010 * hs],
      [rEave, roofBaseY + 0.012 * hs],
      [rEave * 0.94, roofBaseY + 0.032 * hs],
      [rGlassTop * 0.72, roofBaseY + roofH * 0.56],
      [rGlassTop * 0.34, roofBaseY + roofH * 0.88],
      [rGlassTop * 0.22, roofBaseY + roofH],
      [0, roofBaseY + roofH]
    ], 6, null, 22));
    const roofMesh = markNamedPart(makeMesh(`${prefix}_roof`, roofGeo, matIron));
    grp.add(roofMesh);
    roofGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, roofBaseY + roofH - 0.008 * hs],
      [0.036 * hs, roofBaseY + roofH - 0.008 * hs],
      [0.044 * hs, roofBaseY + roofH + 0.022 * hs],
      [0.020 * hs, roofBaseY + roofH + 0.048 * hs],
      [0.028 * hs, roofBaseY + roofH + 0.072 * hs],
      [0.008 * hs, roofBaseY + roofH + 0.115 * hs],
      [0, roofBaseY + roofH + 0.125 * hs]
    ], 10);
    const spireMesh = makeMesh(`${prefix}_finial`, spireGeo, matBrass);
    grp.add(spireMesh);
    spireGeo.dispose();

    if (hasWreathAndGarland) {
      const snowCapGeo = makeLatheProfile([
        [0, roofBaseY + 0.026 * hs],
        [rEave * 0.98, roofBaseY + 0.026 * hs],
        [rEave * 1.01, roofBaseY + 0.056 * hs],
        [rGlassTop * 0.78, roofBaseY + roofH * 0.64],
        [rGlassTop * 0.42, roofBaseY + roofH * 0.94],
        [0, roofBaseY + roofH * 1.02]
      ], 12);
      const snowCapMesh = makeMesh(`${prefix}_snow_cap`, snowCapGeo, matSnow);
      grp.add(snowCapMesh);
      snowCapGeo.dispose();
    }

    return {
      group: grp,
      bulbWorldY: pos[1] + cupH + 0.11 * hs,
      topWorldY: pos[1] + roofBaseY + roofH + 0.125 * hs
    };
  };

  const buildScrollArm = (sideTag, sx, targetX, targetY) => {
    const armPts = [
      [0, L.armBaseY, 0],
      [sx * (targetX * 0.38), L.armBaseY + 0.14 * S, 0],
      [sx * (targetX * 0.78), targetY - 0.06 * S, 0],
      [sx * targetX, targetY + 0.01 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.022 * S], lodSeg(14, 10), 8);
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${sideTag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracePts = [
      [0, L.armBaseY - 0.24 * S, 0],
      [sx * (targetX * 0.34), L.armBaseY - 0.16 * S, 0],
      [sx * (targetX * 0.56), L.armBaseY + 0.04 * S, 0],
      [sx * (targetX * 0.72), targetY - 0.05 * S, 0]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.015 * S, 0.014 * S, 0.012 * S, 0.013 * S], lodSeg(12, 8), 6);
    const braceMesh = makeMesh(`lamp_arm_scroll_${sideTag}`, braceGeo, matBrass);
    animGroup.add(braceMesh);
    braceGeo.dispose();
  };

  let primaryBulbPos = [0, L.shaftTopY + 0.20 * S, 0];
  let highestTopY = L.postHeight;

  if (lanternStyle === 'single_crown') {
    const heroLantern = buildLanternHead('lantern_main', animGroup, [0, L.shaftTopY + 0.045 * S, 0], 1.0);
    primaryBulbPos = [0, heroLantern.bulbWorldY, 0];
    highestTopY = heroLantern.topWorldY;
  } else if (lanternStyle === 'double_arm') {
    const crownSpireGeo = makeLatheProfile([
      [0, L.shaftTopY + 0.045 * S],
      [0.052 * S, L.shaftTopY + 0.045 * S],
      [0.064 * S, L.shaftTopY + 0.10 * S],
      [0.028 * S, L.shaftTopY + 0.18 * S],
      [0.036 * S, L.shaftTopY + 0.23 * S],
      [0.008 * S, L.shaftTopY + 0.34 * S],
      [0, L.shaftTopY + 0.36 * S]
    ], 10);
    const crownSpire = markNamedPart(makeMesh('lamp_center_spire', crownSpireGeo, matBrass));
    animGroup.add(crownSpire);
    crownSpireGeo.dispose();

    const sideLanternY = L.shaftTopY + 0.06 * S;
    buildScrollArm('l', 1, L.armSpanX, sideLanternY);
    buildScrollArm('r', -1, L.armSpanX, sideLanternY);
    const lHead = buildLanternHead('lantern_l', animGroup, [L.armSpanX, sideLanternY, 0], 0.88);
    buildLanternHead('lantern_r', animGroup, [-L.armSpanX, sideLanternY, 0], 0.88);
    primaryBulbPos = [L.armSpanX, lHead.bulbWorldY, 0];
    highestTopY = lHead.topWorldY;
  } else {
    // triple_boulevard: Raised center hero lantern + twin lower flanking scroll arms
    const riserGeo = makeLatheProfile([
      [0, L.shaftTopY + 0.045 * S],
      [0.058 * S, L.shaftTopY + 0.045 * S],
      [0.048 * S, L.shaftTopY + 0.18 * S],
      [0.072 * S, L.shaftTopY + 0.23 * S],
      [0, L.shaftTopY + 0.23 * S]
    ], 10);
    const riserMesh = makeMesh('lamp_center_riser', riserGeo, matIron);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const centerHead = buildLanternHead('lantern_center', animGroup, [0, L.shaftTopY + 0.22 * S, 0], 0.96);
    const sideLanternY = L.shaftTopY + 0.02 * S;
    buildScrollArm('l', 1, L.armSpanX * 1.08, sideLanternY);
    buildScrollArm('r', -1, L.armSpanX * 1.08, sideLanternY);
    buildLanternHead('lantern_l', animGroup, [L.armSpanX * 1.08, sideLanternY, 0], 0.82);
    buildLanternHead('lantern_r', animGroup, [-L.armSpanX * 1.08, sideLanternY, 0], 0.82);
    primaryBulbPos = [0, centerHead.bulbWorldY, 0];
    highestTopY = centerHead.topWorldY;
  }

  // 4. Festive Christmas Wreath, Velvet Bow, Spiral Pine Garland & Snow Drifts
  if (hasWreathAndGarland) {
    const rShaftWreath = evalShaftRadiusAtY(L.wreathY);
    const wreathCenterZ = rShaftWreath + 0.068 * S;
    const rWreath = 0.185 * S;
    const wreathGrp = makeGroup('christmas_wreath_group');
    wreathGrp.position.set(0, L.wreathY, wreathCenterZ);
    animGroup.add(wreathGrp);

    // Brass mounting bracket connecting wreath cleanly to the shaft
    makeStrutBetween(
      'wreath_mount_bracket',
      [0, L.wreathY + rWreath * 0.85, 0],
      [0, L.wreathY + rWreath * 0.85, wreathCenterZ + 0.01 * S],
      0.014 * S,
      matBrass,
      { parent: animGroup }
    );

    const wreathCoreGeo = new THREE.TorusGeometry(rWreath, 0.052 * S, 8, lodSeg(18, 12));
    const wreathCore = markNamedPart(makeMesh('christmas_wreath_core', wreathCoreGeo, matPine));
    wreathGrp.add(wreathCore);
    wreathCoreGeo.dispose();

    const puffGeo = makeSmoothBlob(0.054 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.82, seed: 19
    });
    const baubleGeo = new THREE.SphereGeometry(0.025 * S, 10, 8);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8;
      const puff = makeMesh(`wreath_pine_puff_${i + 1}`, puffGeo, matPine);
      puff.position.set(Math.cos(ang) * rWreath, Math.sin(ang) * rWreath, 0.016 * S);
      puff.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14, ang + (rand() - 0.5) * 0.18);
      wreathGrp.add(puff);

      if (i % 2 === 0 || i === 5) {
        const bAng = ang + Math.PI / 8;
        const bauble = makeMesh(`wreath_bauble_${i + 1}`, baubleGeo, i % 4 === 0 ? matBauble : matBrass);
        bauble.position.set(Math.cos(bAng) * rWreath, Math.sin(bAng) * rWreath, 0.054 * S);
        wreathGrp.add(bauble);
      }
    }
    puffGeo.dispose();
    baubleGeo.dispose();

    // Crimson Velvet Hero Bow at top of wreath
    const bowY = rWreath + 0.012 * S;
    const bowZ = 0.058 * S;
    const knotGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.044 * S, 0.014 * S, 2, 2.3);
    const knotMesh = markNamedPart(makeMesh('wreath_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, bowY, bowZ);
    wreathGrp.add(knotMesh);
    knotGeo.dispose();

    for (const sx of [-1, 1]) {
      const loopPts = [
        [0, bowY, bowZ],
        [sx * 0.075 * S, bowY + 0.058 * S, bowZ + 0.018 * S],
        [sx * 0.118 * S, bowY + 0.016 * S, bowZ + 0.012 * S],
        [sx * 0.082 * S, bowY - 0.036 * S, bowZ + 0.008 * S],
        [0, bowY - 0.008 * S, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.016 * S, 0.026 * S, 0.028 * S, 0.022 * S, 0.015 * S], 12, 8, {
        profile: 'strap', aspect: 0.45
      });
      const loopMesh = makeMesh(`wreath_bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
      wreathGrp.add(loopMesh);
      loopGeo.dispose();

      const tailGeo = makeSubdividedSheet(0.042 * S, 0.16 * S, 0.010 * S, {
        segX: 2, segY: 6, topWidthRatio: 0.75, bottomWidthRatio: 1.15, curveZ: 0.018 * S, centered: false
      });
      const tailMesh = makeMesh(`wreath_bow_tail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matRibbon);
      tailMesh.position.set(sx * 0.022 * S, bowY - 0.012 * S, bowZ + 0.008 * S);
      tailMesh.rotation.z = sx * 0.24;
      wreathGrp.add(tailMesh);
      tailGeo.dispose();
    }

    // Spiral Pine Garland + Fairy Light Bulbs around Main Shaft
    const garY0 = L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.08;
    const garY1 = L.wreathY - rWreath - 0.04 * S;
    const garTurns = 2.25;
    const garlandGeo = wrapRibbonOnSurface(
      (y) => evalShaftRadiusAtY(y) + 0.010 * S,
      garY0,
      garY1,
      { turns: garTurns, samples: 44, thickness: 0.036 * S, width: 0.046 * S, embed: 0.006 * S, profile: 'round' }
    );
    const garlandMesh = markNamedPart(makeMesh('shaft_spiral_garland', garlandGeo, matPine));
    animGroup.add(garlandMesh);
    garlandGeo.dispose();

    const ribbonSpiralGeo = wrapRibbonOnSurface(
      (y) => evalShaftRadiusAtY(y) + 0.026 * S,
      garY0 + 0.03 * S,
      garY1 - 0.02 * S,
      { turns: garTurns, samples: 40, thickness: 0.010 * S, width: 0.028 * S, embed: 0.002 * S, startDeg: 18, profile: 'strap' }
    );
    const ribbonSpiralMesh = makeMesh('shaft_spiral_ribbon', ribbonSpiralGeo, matRibbon);
    animGroup.add(ribbonSpiralMesh);
    ribbonSpiralGeo.dispose();

    const fairyGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    const fairyCount = 8;
    for (let f = 0; f < fairyCount; f++) {
      const u = (f + 0.5) / fairyCount;
      const fy = garY0 + (garY1 - garY0) * u;
      const fang = u * garTurns * Math.PI * 2;
      const fr = evalShaftRadiusAtY(fy) + 0.044 * S;
      const fairyMesh = makeMesh(`garland_fairy_bulb_${f + 1}`, fairyGeo, matFairyGlow, false);
      fairyMesh.position.set(Math.cos(fang) * fr, fy, Math.sin(fang) * fr);
      animGroup.add(fairyMesh);
    }
    fairyGeo.dispose();

    // Base Snow Cushions nestled onto plinth top (y >= plinthH, zero floor lift)
    const driftGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.05, seed: 31
    });
    for (const [dIdx, dx, dz, rotY] of [[1, 0.14 * S, 0.12 * S, 0.4], [2, -0.15 * S, 0.08 * S, 1.9], [3, 0.02 * S, -0.16 * S, 3.1]]) {
      const drift = makeMesh(`plinth_snow_drift_${dIdx}`, driftGeo, matSnow);
      drift.position.set(dx, L.plinthH + 0.018 * S, dz);
      drift.rotation.y = rotY;
      animGroup.add(drift);
    }
    driftGeo.dispose();
  }

  // 5. Cantilevered North Pole Holiday Sign (Macro Asymmetric Focal Accent)
  if (hasNorthPoleSign) {
    const signArmLen = 0.62 * S;
    const signArmPts = [
      [0, L.signY, 0],
      [signArmLen * 0.45, L.signY, 0],
      [signArmLen * 0.92, L.signY, 0],
      [signArmLen, L.signY + 0.045 * S, 0],
      [signArmLen - 0.032 * S, L.signY + 0.068 * S, 0]
    ];
    const signArmGeo = makeTaperedTube(signArmPts, [0.018 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.010 * S], 12, 8);
    const signArmMesh = markNamedPart(makeMesh('north_pole_sign_arm', signArmGeo, matIron));
    animGroup.add(signArmMesh);
    signArmGeo.dispose();

    const signBracePts = [
      [0, L.signY - 0.20 * S, 0],
      [signArmLen * 0.24, L.signY - 0.12 * S, 0],
      [signArmLen * 0.48, L.signY - 0.01 * S, 0]
    ];
    const signBraceGeo = makeTaperedTube(signBracePts, [0.013 * S, 0.012 * S, 0.012 * S], 10, 6);
    const signBraceMesh = makeMesh('north_pole_sign_brace', signBraceGeo, matBrass);
    animGroup.add(signBraceMesh);
    signBraceGeo.dispose();

    const signCenterX = signArmLen * 0.56;
    const signW = 0.44 * S;
    const signH = 0.19 * S;
    const signD = 0.036 * S;
    const signBoardY = L.signY - 0.155 * S;

    // Twin Brass Hanging Chains bridging sign arm directly to signboard (zero floating!)
    for (const [cIdx, cx] of [[1, signCenterX - signW * 0.30], [2, signCenterX + signW * 0.30]]) {
      makeStrutBetween(
        `sign_chain_${cIdx}`,
        [cx, L.signY + 0.005 * S, 0],
        [cx, signBoardY + signH * 0.46, 0],
        0.009 * S,
        matBrass,
        { parent: animGroup }
      );
    }

    // Pointed Festive Signboard Plaque
    const hw = signW * 0.5;
    const hh = signH * 0.5;
    const signPts = [
      [-hw, hh],
      [hw * 0.78, hh],
      [hw * 1.08, 0],
      [hw * 0.78, -hh],
      [-hw, -hh]
    ];
    const signBoardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(signPts, signD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const signBoardMesh = markNamedPart(makeMesh('north_pole_signboard', signBoardGeo, matSignWood));
    signBoardMesh.position.set(signCenterX, signBoardY, 0);
    animGroup.add(signBoardMesh);
    signBoardGeo.dispose();

    // Painted Front & Back Holiday Decals (with explicit maxWidth)
    const matSignDecal = makeCanvasDecal('mat_north_pole_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#9E2430';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.font = 'bold 56px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NORTH POLE', w * 0.5, h * 0.44, w - 52);
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('FESTIVE VILLAGE', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('north_pole_decal_front', signBoardMesh, matSignDecal, [signW * 0.80, signH * 0.76], {
      face: '+z', offsetUV: [-0.02 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('north_pole_decal_back', signBoardMesh, matSignDecal, [signW * 0.80, signH * 0.76], {
      face: '-z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', animGroup, primaryBulbPos, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.wreathY, evalShaftRadiusAtY(L.wreathY) + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, highestTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.pedH) * 0.5, 0],
    halfExtents: [L.rPlinth, (L.plinthH + L.pedH) * 0.5, L.rPlinth],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.postHeight * 0.5, 0],
    radius: lanternStyle === 'single_crown' ? 0.22 * S : L.armSpanX * 0.75,
    height: L.postHeight,
    axis: 'y',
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