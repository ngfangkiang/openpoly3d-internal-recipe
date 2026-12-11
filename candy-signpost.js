// Asset: candy_signpost | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-chibi candy-cane wayfinder post with spiral ribbon, staggered frosted arrow signs,
// swirl lollipop finial, stepped wafer plinth, and optional hanging glowing sugar lantern.

export const meta = {
  id: 'candy_signpost',
  name: 'Candy Fairytale Signpost',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'directional_signage', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['candy', 'fairytale', 'signpost', 'wayfinder', 'lollipop', 'gingerbread', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach ground point in front of the candy signpost',
    roof_mount: 'Top finial crown mount for a fairy bird, star topper, or floating VFX halo',
    lantern_fx: 'Glowing sugar lantern core anchor for warm sparkle or firefly VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'peppermint_berry',
      options: ['peppermint_berry', 'caramel_mint', 'blueberry_cotton']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.05
    },
    signCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSugarLantern: {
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
      label: 'Peppermint Berry Crossroads',
      values: { colorway: 'peppermint_berry', accentColor: '', postHeight: 2.55, signCount: 3, hasSugarLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Caramel Trail Marker',
      values: { colorway: 'caramel_mint', accentColor: '', postHeight: 2.10, signCount: 1, hasSugarLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cotton Candy Plaza Sign',
      values: { colorway: 'blueberry_cotton', accentColor: '', postHeight: 3.20, signCount: 3, hasSugarLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Sugar Lantern Post',
      values: { colorway: 'peppermint_berry', accentColor: '#FF9E2C', postHeight: 2.65, signCount: 2, hasSugarLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caramel Mint Twin Pointer',
      values: { colorway: 'caramel_mint', accentColor: '#FF3B6B', postHeight: 2.40, signCount: 2, hasSugarLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gingerbread_cottage',
    'lollipop_street_lamp',
    'gumdrop_garden_bench',
    'peppermint_footbridge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['peppermint_berry', 'caramel_mint', 'blueberry_cotton'], 'peppermint_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.20, 2.55);
  const signCount = clampInt(options.signCount, 1, 3, 3);
  const hasSugarLantern = options.hasSugarLantern !== undefined ? Boolean(options.hasSugarLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasSugarLantern, nightMode, scale: scaleVal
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
    peppermint_berry: {
      wafer: '#B87744',
      boardAlt: '#8E5230',
      frosting: '#FFF6E8',
      stripe: '#E84363',
      gumdrop: '#49C6A8',
      brass: '#E2B254',
      glow: '#FF9E2C'
    },
    caramel_mint: {
      wafer: '#C2854B',
      boardAlt: '#7A4B2A',
      frosting: '#F4FFF8',
      stripe: '#3FB98C',
      gumdrop: '#F47E4A',
      brass: '#D9A448',
      glow: '#FFD166'
    },
    blueberry_cotton: {
      wafer: '#A97455',
      boardAlt: '#6D4B7A',
      frosting: '#F7F4FF',
      stripe: '#5B8EF2',
      gumdrop: '#FF75A8',
      brass: '#E4C067',
      glow: '#6BE5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.peppermint_berry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.44 * S;
  const plinthH = 0.14 * S;
  const rFrosting = 0.36 * S;
  const frostingH = 0.13 * S;
  const postBaseY = plinthH + frostingH * 0.55;
  const postTopY = postHeight * S;
  const rPostBot = 0.086 * S;
  const rPostTop = 0.062 * S;
  const rLollipop = 0.21 * S;
  const lollipopThick = 0.068 * S;
  const lollipopCenterY = postTopY + 0.04 * S + rLollipop;
  const signW = 0.86 * S;
  const signH = 0.22 * S;
  const signD = 0.056 * S;
  const lanternArmY = postTopY - 0.16 * S;
  const lanternArmOutX = -0.46 * S;
  const lanternHookTipY = postTopY + 0.02 * S;
  const rLantern = 0.115 * S;
  const lanternBodyH = 0.22 * S;
  const lanternCenterY = lanternHookTipY - 0.11 * S - lanternBodyH * 0.5;

  const L = strictLayout({
    S,
    rPlinth,
    plinthH,
    rFrosting,
    frostingH,
    postBaseY,
    postTopY,
    rPostBot,
    rPostTop,
    rLollipop,
    lollipopThick,
    lollipopCenterY,
    signW,
    signH,
    signD,
    lanternArmY,
    lanternArmOutX,
    lanternHookTipY,
    rLantern,
    lanternBodyH,
    lanternCenterY
  });

  const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
    color: pal.wafer,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matBoardAlt = makeMat('mat_candy_board_alt', 'wood_natural', {
    color: pal.boardAlt,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
    color: pal.frosting,
    roughness: 0.54,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.34,
    metalness: 0.06
  });
  const matGumdrop = makeMat('mat_candy_gumdrop', 'cloth_accent', {
    color: pal.gumdrop,
    roughness: 0.14,
    metalness: 0.08
  });
  const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF7E6',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matGlowCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.peppermint_berry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
    if (matByName.mat_candy_board_alt) matByName.mat_candy_board_alt.color.set(p.boardAlt);
    if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
    if (matByName.mat_candy_gumdrop) matByName.mat_candy_gumdrop.color.set(p.gumdrop);
    if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.75);
    }
  });

  // ---- 1. Stepped Wafer Plinth, Whipped Frosting Mound & Grounded Candy Scatter ----
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.28],
    [L.rPlinth * 0.96, L.plinthH * 0.88],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 18);
  const plinthMesh = markNamedPart(makeMesh('wafer_plinth_base', plinthGeo, matWafer));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frostingGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rFrosting, L.plinthH - 0.01 * S],
    [L.rFrosting * 1.03, L.plinthH + L.frostingH * 0.34],
    [L.rFrosting * 0.84, L.plinthH + L.frostingH * 0.78],
    [L.rPostBot * 1.65, L.plinthH + L.frostingH],
    [0, L.plinthH + L.frostingH]
  ], 20);
  const frostingMesh = markNamedPart(makeMesh('frosting_base_mound', frostingGeo, matFrosting));
  animGroup.add(frostingMesh);
  frostingGeo.dispose();

  const pipingGeo = new THREE.TorusGeometry(L.rFrosting * 0.94, 0.026 * S, 8, 22);
  const pipingRing = makeMesh('frosting_piping_rim', pipingGeo, matFrosting);
  pipingRing.rotation.x = Math.PI * 0.5;
  pipingRing.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(pipingRing);
  pipingGeo.dispose();

  const gumdropSpecs = [
    [1, 0.24 * S, 0.14 * S, 0.056 * S, matGumdrop],
    [2, -0.22 * S, 0.16 * S, 0.048 * S, matStripe],
    [3, 0.14 * S, -0.22 * S, 0.052 * S, matGumdrop]
  ];
  for (const [idx, gx, gz, rGum, gMat] of gumdropSpecs) {
    const gumGeo = makeSmoothBlob(rGum, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.6, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 11 + idx
    });
    const gum = makeMesh(`base_gumdrop_${idx}`, gumGeo, gMat);
    gum.position.set(gx, L.plinthH + rGum * 0.82, gz);
    gum.rotation.set((rand() - 0.5) * 0.10, idx * 1.1, (rand() - 0.5) * 0.10);
    animGroup.add(gum);
    gumGeo.dispose();
  }

  const mintGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.058 * S, 0.012 * S],
    [0.052 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 14);
  const mintSpots = [
    [1, -0.18 * S, -0.18 * S, 0.14],
    [2, 0.04 * S, 0.27 * S, -0.10]
  ];
  for (const [idx, mx, mz, tilt] of mintSpots) {
    const mint = makeMesh(`base_peppermint_${idx}`, mintGeo, idx === 1 ? matStripe : matFrosting);
    mint.position.set(mx, L.plinthH + 0.008 * S, mz);
    mint.rotation.set(tilt, idx * 0.9, -tilt * 0.6);
    animGroup.add(mint);
  }
  mintGeo.dispose();

  // ---- 2. Tapered Candy-Cane Post & Conformed Spiral Ribbon ----
  const evalPostR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.postBaseY) / Math.max(0.01, L.postTopY - L.postBaseY)));
    return L.rPostBot + (L.rPostTop - L.rPostBot) * t;
  };

  const postGeo = makeLatheProfile([
    [0, L.plinthH * 0.5],
    [L.rPostBot * 1.08, L.plinthH * 0.5],
    [L.rPostBot, L.postBaseY],
    [evalPostR(L.postBaseY + (L.postTopY - L.postBaseY) * 0.5), L.postBaseY + (L.postTopY - L.postBaseY) * 0.5],
    [L.rPostTop, L.postTopY],
    [L.rPostTop * 0.85, L.postTopY + 0.04 * S],
    [0, L.postTopY + 0.04 * S]
  ], 18);
  const postMesh = markNamedPart(makeMesh('candy_post_shaft', postGeo, matFrosting));
  animGroup.add(postMesh);
  postGeo.dispose();

  const ribbonGeo = wrapRibbonOnSurface(
    (y) => evalPostR(y),
    L.postBaseY + 0.05 * S,
    L.postTopY - 0.05 * S,
    { turns: 4.5, samples: 68, thickness: 0.010 * S, width: 0.044 * S, embed: 0.003 * S, profile: 'strap' }
  );
  const ribbonMesh = markNamedPart(makeMesh('candy_post_spiral_stripe', ribbonGeo, matStripe));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const baseCollarGeo = makeLatheProfile([
    [0, L.postBaseY - 0.02 * S],
    [L.rPostBot * 1.48, L.postBaseY - 0.02 * S],
    [L.rPostBot * 1.56, L.postBaseY + 0.03 * S],
    [L.rPostBot * 1.32, L.postBaseY + 0.08 * S],
    [0, L.postBaseY + 0.08 * S]
  ], 16);
  const baseCollar = makeMesh('post_base_collar', baseCollarGeo, matBrass);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, L.postTopY - 0.04 * S],
    [L.rPostTop * 1.42, L.postTopY - 0.04 * S],
    [L.rPostTop * 1.54, L.postTopY + 0.01 * S],
    [L.rPostTop * 1.28, L.postTopY + 0.06 * S],
    [0, L.postTopY + 0.06 * S]
  ], 16);
  const topCollar = markNamedPart(makeMesh('post_crown_collar', topCollarGeo, matBrass));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // ---- 3. Hero Swirl Lollipop Finial (Front + Back Decals) ----
  const lolliPts = [];
  const lolliSegs = 24;
  for (let i = 0; i < lolliSegs; i++) {
    const a = (i / lolliSegs) * Math.PI * 2;
    lolliPts.push([Math.cos(a) * L.rLollipop, Math.sin(a) * L.rLollipop]);
  }
  const lolliGeo = makeBeveledExtrude(lolliPts, L.lollipopThick, 0.016 * S, {
    axis: 'z',
    bevelSegments: 2,
    smoothBevel: true
  });
  const lolliMesh = markNamedPart(makeMesh('lollipop_finial_disc', lolliGeo, matFrosting));
  lolliMesh.position.set(0, L.lollipopCenterY, 0);
  animGroup.add(lolliMesh);
  lolliGeo.dispose();

  const lolliRimGeo = new THREE.TorusGeometry(L.rLollipop * 0.99, 0.015 * S, 8, 26);
  const lolliRim = makeMesh('lollipop_finial_rim', lolliRimGeo, matStripe);
  lolliRim.position.set(0, L.lollipopCenterY, 0);
  animGroup.add(lolliRim);
  lolliRimGeo.dispose();

  const matLolliSwirl = makeCanvasDecal('mat_lollipop_swirl_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.46;
    ctx2d.fillStyle = pal.frosting;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = w * 0.085;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    const turns = 3.1;
    const steps = 110;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      const rr = t * maxR;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = pal.gumdrop;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, roughness: 0.24, metalness: 0.05, clipCircle: true });

  const lolliDecalDia = L.rLollipop * 1.72;
  mountSurfaceDecal('lollipop_swirl_front', lolliMesh, matLolliSwirl, [lolliDecalDia, lolliDecalDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('lollipop_swirl_back', lolliMesh, matLolliSwirl, [lolliDecalDia, lolliDecalDia], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 4. Directional Frosted Candy Arrow Boards (1 to 3 via signCount) ----
  const signConfigs = [
    {
      idx: 1,
      dir: 1,
      yRatio: 0.80,
      yawDeg: -10,
      rollDeg: 2.2,
      label: 'SUGAR BAY',
      backLabel: 'GUMDROP WAY',
      mat: matWafer,
      accentHex: pal.stripe
    },
    {
      idx: 2,
      dir: -1,
      yRatio: 0.62,
      yawDeg: 14,
      rollDeg: -2.6,
      label: 'WAFFLE WOOD',
      backLabel: 'CREAM RIDGE',
      mat: matBoardAlt,
      accentHex: pal.gumdrop
    },
    {
      idx: 3,
      dir: 1,
      yRatio: 0.45,
      yawDeg: 22,
      rollDeg: 1.8,
      label: 'MINT PLAZA',
      backLabel: 'BERRY LANE',
      mat: matWafer,
      accentHex: pal.stripe
    }
  ];

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const postSpan = L.postTopY - L.postBaseY;

  for (let sIdx = 0; sIdx < signCount; sIdx++) {
    const cfg = signConfigs[sIdx];
    const signY = L.postBaseY + postSpan * cfg.yRatio;
    const rHost = evalPostR(signY);
    const signGroup = new THREE.Group();
    signGroup.name = `sign_board_group_${cfg.idx}`;
    signGroup.position.set(0, signY, 0);
    signGroup.rotation.set(0, (cfg.yawDeg * Math.PI) / 180, (cfg.rollDeg * Math.PI) / 180);
    animGroup.add(signGroup);

    const halfW = L.signW * 0.5;
    const halfH = L.signH * 0.5;
    const tipInset = 0.16 * S;
    const d = cfg.dir;
    const arrowPts = d > 0
      ? [
          [-halfW * 0.42, -halfH],
          [halfW - tipInset, -halfH],
          [halfW, 0],
          [halfW - tipInset, halfH],
          [-halfW * 0.42, halfH]
        ]
      : [
          [halfW * 0.42, -halfH],
          [halfW * 0.42, halfH],
          [-(halfW - tipInset), halfH],
          [-halfW, 0],
          [-(halfW - tipInset), -halfH]
        ];

    const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.signD, 0.011 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 2,
      smoothBevel: true
    }));
    const plankMesh = markNamedPart(makeMesh(`candy_sign_plank_${cfg.idx}`, plankGeo, cfg.mat));
    plankMesh.position.set(d * 0.14 * S, 0, 0);
    signGroup.add(plankMesh);
    plankGeo.dispose();

    // Piped icing trim hugging the top edge of the arrow board
    const icingPts = d > 0
      ? [
          [-halfW * 0.36 + 0.14 * S, halfH + 0.004 * S, 0],
          [0.10 * S, halfH + 0.012 * S, 0],
          [halfW - tipInset + 0.12 * S, halfH + 0.004 * S, 0],
          [halfW + 0.08 * S, 0.015 * S, 0]
        ]
      : [
          [halfW * 0.36 - 0.14 * S, halfH + 0.004 * S, 0],
          [-0.10 * S, halfH + 0.012 * S, 0],
          [-(halfW - tipInset) - 0.12 * S, halfH + 0.004 * S, 0],
          [-halfW - 0.08 * S, 0.015 * S, 0]
        ];
    const icingGeo = makeTaperedTube(icingPts, [0.022 * S, 0.028 * S, 0.025 * S, 0.018 * S], 14, 8, {
      profile: 'round',
      capEnds: true
    });
    const icingMesh = makeMesh(`sign_icing_trim_${cfg.idx}`, icingGeo, matFrosting);
    signGroup.add(icingMesh);
    icingGeo.dispose();

    // Brass mounting collar & rivets bridging post to plank
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      rHost * 2.45,
      L.signH * 0.62,
      rHost * 2.35,
      0.018 * S,
      2,
      2.4
    ));
    const clampMesh = makeMesh(`sign_clamp_collar_${cfg.idx}`, clampGeo, matBrass);
    signGroup.add(clampMesh);
    clampGeo.dispose();

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`sign_rivet_${cfg.idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGumdrop);
      riv.position.set(d * (rHost + 0.06 * S), 0, sz * (L.signD * 0.5 + 0.010 * S));
      signGroup.add(riv);
    }

    const drawSignLabel = (textStr, bgCol, accentCol) => (ctx2d, w, h) => {
      ctx2d.fillStyle = bgCol;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.frosting;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = accentCol;
      ctx2d.beginPath();
      ctx2d.arc(36, h * 0.5, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFDF8';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(textStr, w * 0.54, h * 0.52, w - 76);
    };

    const decalBg = cfg.mat === matWafer ? '#7B4622' : '#532F1B';
    const matFrontDecal = makeCanvasDecal(
      `mat_sign_front_decal_${cfg.idx}`,
      drawSignLabel(cfg.label, decalBg, cfg.accentHex),
      { width: 256, height: 96, roughness: 0.42, metalness: 0.04 }
    );
    const matBackDecal = makeCanvasDecal(
      `mat_sign_back_decal_${cfg.idx}`,
      drawSignLabel(cfg.backLabel, decalBg, cfg.accentHex),
      { width: 256, height: 96, roughness: 0.42, metalness: 0.04 }
    );

    const decW = L.signW * 0.54;
    const decH = L.signH * 0.64;
    mountSurfaceDecal(`sign_decal_front_${cfg.idx}`, plankMesh, matFrontDecal, [decW, decH], {
      face: '+z',
      offsetUV: [d * 0.06 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
    mountSurfaceDecal(`sign_decal_back_${cfg.idx}`, plankMesh, matBackDecal, [decW, decH], {
      face: '-z',
      offsetUV: [-d * 0.06 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }
  rivetGeo.dispose();

  // ---- 5. Optional Asymmetric Hanging Sugar Lantern (hasSugarLantern) ----
  if (hasSugarLantern) {
    const armPts = [
      [0, L.lanternArmY, 0],
      [L.lanternArmOutX * 0.45, L.lanternArmY + 0.16 * S, 0],
      [L.lanternArmOutX * 0.92, L.lanternArmY + 0.24 * S, 0],
      [L.lanternArmOutX, L.lanternHookTipY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.024 * S, 0.020 * S, 0.018 * S], 18, 10, {
      profile: 'round',
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('lantern_hook_arm', armGeo, matStripe));
    animGroup.add(armMesh);
    armGeo.dispose();

    const braceMesh = makeStrutBetween(
      'lantern_arm_brace',
      [-L.rPostTop * 0.6, L.lanternArmY - 0.18 * S, 0],
      [L.lanternArmOutX * 0.52, L.lanternArmY + 0.14 * S, 0],
      [0.015 * S, 0.013 * S],
      matBrass,
      { embed: 0.018 * S, parent: animGroup }
    );
    markNamedPart(braceMesh);

    const lanternCapTopY = L.lanternCenterY + L.lanternBodyH * 0.5 + 0.048 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [L.lanternArmOutX, L.lanternHookTipY + 0.01 * S, 0],
      [L.lanternArmOutX, lanternCapTopY - 0.015 * S, 0],
      0.012 * S,
      matBrass,
      { embed: 0.012 * S, parent: animGroup }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, L.lanternCenterY + L.lanternBodyH * 0.5 - 0.01 * S],
      [L.rLantern * 1.18, L.lanternCenterY + L.lanternBodyH * 0.5 - 0.01 * S],
      [L.rLantern * 1.05, L.lanternCenterY + L.lanternBodyH * 0.5 + 0.025 * S],
      [L.rLantern * 0.42, lanternCapTopY],
      [0, lanternCapTopY + 0.012 * S]
    ], 14);
    const lanternCap = markNamedPart(makeMesh('sugar_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternArmOutX, 0, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseBotY = L.lanternCenterY - L.lanternBodyH * 0.5 - 0.042 * S;
    const lanternBaseGeo = makeLatheProfile([
      [0, lanternBaseBotY],
      [L.rLantern * 0.36, lanternBaseBotY + 0.015 * S],
      [L.rLantern * 1.08, L.lanternCenterY - L.lanternBodyH * 0.5 + 0.01 * S],
      [0, L.lanternCenterY - L.lanternBodyH * 0.5 + 0.01 * S]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('sugar_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternArmOutX, 0, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, L.lanternCenterY - L.lanternBodyH * 0.48],
      [L.rLantern * 0.86, L.lanternCenterY - L.lanternBodyH * 0.48],
      [L.rLantern * 0.96, L.lanternCenterY],
      [L.rLantern * 0.88, L.lanternCenterY + L.lanternBodyH * 0.48],
      [0, L.lanternCenterY + L.lanternBodyH * 0.48]
    ], 14);
    const glassMesh = markNamedPart(makeMesh('sugar_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(L.lanternArmOutX, 0, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.52, 0)));
    const coreMesh = markNamedPart(makeMesh('sugar_lantern_core', coreGeo, matGlowCore, false));
    coreMesh.position.set(L.lanternArmOutX, L.lanternCenterY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ang = (rIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = L.lanternArmOutX + Math.cos(ang) * L.rLantern * 0.98;
      const rz = Math.sin(ang) * L.rLantern * 0.98;
      makeStrutBetween(
        `lantern_cage_rib_${rIdx + 1}`,
        [rx, L.lanternCenterY - L.lanternBodyH * 0.5, rz],
        [rx, L.lanternCenterY + L.lanternBodyH * 0.5, rz],
        0.008 * S,
        matBrass,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.lollipopCenterY + L.rLollipop + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  if (hasSugarLantern) {
    addSocket('lantern_fx', animGroup, [L.lanternArmOutX, L.lanternCenterY, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addAutoCollider([plinthMesh, frostingMesh], {
    name: 'col_signpost_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, lolliMesh], {
    name: 'col_signpost_shaft',
    type: 'capsule',
    axis: 'y',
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