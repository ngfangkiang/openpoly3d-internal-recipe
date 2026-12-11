// Asset: card_wax_taper | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted brass chamberstick wax taper with wax-sealed parchment card on a walnut stationery tray
// Supports colorway palettes, taper height, optional wax-seal kit, and day/night flame glow

export const meta = {
  id: 'card_wax_taper',
  name: 'Card Wax Taper',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'inspectable_card', 'customizable_colorway'],
  sceneTags: ['candle', 'wax', 'taper', 'card', 'seal', 'lamp', 'stationery', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_vfx: 'Flame tip anchor for animated fire particles or warm light VFX',
    top_stack: 'Tray surface anchor beside the card stand for small stationery props',
    front_entry: 'Front presentation edge of the stationery tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'ivory_parchment', 'midnight_plum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    taperHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.28,
      max: 0.64,
      step: 0.04
    },
    hasSealKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Taper & Card',
      values: { colorway: 'royal_crimson', accentColor: '', taperHeight: 0.44, hasSealKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Card Taper',
      values: { colorway: 'ivory_parchment', accentColor: '', taperHeight: 0.28, hasSealKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ceremonial Taper Set',
      values: { colorway: 'royal_crimson', accentColor: '', taperHeight: 0.64, hasSealKit: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Study Glow',
      values: { colorway: 'midnight_plum', accentColor: '#FF9E2C', taperHeight: 0.48, hasSealKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Taper',
      values: { colorway: 'ivory_parchment', accentColor: '#00E5FF', taperHeight: 0.56, hasSealKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_desk_lantern',
    'quill_inkwell_set',
    'wax_sealed_scroll',
    'vintage_table_candlestick'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'ivory_parchment', 'midnight_plum'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const taperHeight = clamp(options.taperHeight, 0.28, 0.64, 0.44);
  const hasSealKit = options.hasSealKit !== undefined ? Boolean(options.hasSealKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, taperHeight, hasSealKit, nightMode, scale: scaleVal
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
    royal_crimson: {
      wood: '#6E4726',
      brass: '#D4A24C',
      wax: '#FFF4DE',
      seal: '#B8293D',
      card: '#F6EBD8',
      ribbon: '#9E2334',
      flame: '#FF9E2C'
    },
    ivory_parchment: {
      wood: '#9C6B3F',
      brass: '#C99E52',
      wax: '#FFF8EA',
      seal: '#3B7A57',
      card: '#FCF5E5',
      ribbon: '#2E6F40',
      flame: '#FFB347'
    },
    midnight_plum: {
      wood: '#46353B',
      brass: '#C49A48',
      wax: '#EBD9E6',
      seal: '#7A2E6E',
      card: '#EFE6DC',
      ribbon: '#5E2456',
      flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const footH = 0.016 * S;
  const trayW = 0.56 * S;
  const trayH = 0.042 * S;
  const trayD = 0.38 * S;
  const trayRecess = 0.014 * S;
  const deckY = footH + trayH - trayRecess;

  const candleX = -0.115 * S;
  const candleZ = -0.015 * S;
  const rSaucer = 0.118 * S;
  const rCup = 0.042 * S;
  const cupTopY = deckY + 0.068 * S;
  const taperH = taperHeight * S;
  const rTaperBot = 0.025 * S;
  const rTaperTop = 0.016 * S;
  const taperTopY = cupTopY + taperH;
  const wickH = 0.024 * S;
  const rFlame = 0.017 * S;
  const flameH = 0.056 * S;
  const flameCenterY = taperTopY + wickH + flameH * 0.42;

  const cardX = 0.135 * S;
  const cardZ = 0.012 * S;
  const cardW = 0.172 * S;
  const cardH = 0.222 * S;
  const cardD = 0.014 * S;
  const cardTiltX = -0.25;
  const cardYawY = -0.22;
  const rSeal = 0.032 * S;

  const stampX = 0.018 * S;
  const stampZ = 0.114 * S;
  const rStamp = 0.022 * S;
  const rSpare = 0.012 * S;

  const L = strictLayout({
    S, footH, trayW, trayH, trayD, trayRecess, deckY,
    candleX, candleZ, rSaucer, rCup, cupTopY, taperH, rTaperBot, rTaperTop, taperTopY,
    wickH, rFlame, flameH, flameCenterY,
    cardX, cardZ, cardW, cardH, cardD, cardTiltX, cardYawY, rSeal,
    stampX, stampZ, rStamp, rSpare
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_holder', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matWax = makeMat('mat_wax_body', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
    color: pal.seal, roughness: 0.30, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.25
  });
  const matCard = makeMat('mat_card_paper', 'cloth_accent', {
    color: pal.card, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_seal_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWick = makeMat('mat_iron_wick', 'metal_hardware', {
    color: '#2A2624', roughness: 0.52, metalness: 0.28
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF2B8', roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.15 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.02,
    transparent: true, opacity: nightMode ? 0.48 : 0.26, depthWrite: false,
    renderOrder: 6,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_brass_holder) matByName.mat_brass_holder.color.set(p.brass);
    if (matByName.mat_wax_body) matByName.mat_wax_body.color.set(p.wax);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_card_paper) matByName.mat_card_paper.color.set(p.card);
    if (matByName.mat_seal_ribbon) matByName.mat_seal_ribbon.color.set(p.ribbon);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.15);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      matByName.mat_flame_halo.opacity = isNight ? 0.48 : 0.26;
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.25);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.45);
    }
  });

  // 1. Sculpted Walnut Stationery Tray & Brass Hardware
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, L.trayRecess, 0.009 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('stationery_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, L.footH * 0.45],
    [0.020 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 12);
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.007 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), 0, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const cap = makeMesh(`tray_corner_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH + 0.004 * S, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // 2. Brass Chamberstick Saucer, Finger Ring, Cup & Hero Wax Taper
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.72, 0],
    [L.rSaucer * 0.88, 0.012 * S],
    [L.rSaucer, 0.026 * S],
    [L.rSaucer * 0.96, 0.032 * S],
    [L.rSaucer * 0.84, 0.020 * S],
    [L.rSaucer * 0.56, 0.014 * S],
    [0, 0.014 * S]
  ], 24));
  const saucerMesh = markNamedPart(makeMesh('chamberstick_saucer', saucerGeo, matBrass));
  saucerMesh.position.set(L.candleX, L.deckY - 0.004 * S, L.candleZ);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const handlePts = [
    [L.candleX - L.rSaucer * 0.86, L.deckY + 0.020 * S, L.candleZ],
    [L.candleX - L.rSaucer * 1.18, L.deckY + 0.036 * S, L.candleZ],
    [L.candleX - L.rSaucer * 1.24, L.deckY + 0.072 * S, L.candleZ],
    [L.candleX - L.rSaucer * 0.96, L.deckY + 0.078 * S, L.candleZ],
    [L.candleX - L.rSaucer * 0.82, L.deckY + 0.044 * S, L.candleZ],
    [L.candleX - L.rSaucer * 0.88, L.deckY + 0.018 * S, L.candleZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 18, 10, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('chamberstick_handle', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.024 * S, 0.004 * S, 2, smoothVal));
  const thumbTab = makeMesh('chamberstick_thumb_tab', thumbTabGeo, matBrass);
  thumbTab.position.set(L.candleX - L.rSaucer * 1.04, L.deckY + 0.082 * S, L.candleZ);
  thumbTab.rotation.z = 0.24;
  animGroup.add(thumbTab);
  thumbTabGeo.dispose();

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCup * 1.15, 0],
    [L.rCup * 0.82, 0.014 * S],
    [L.rCup * 0.64, 0.026 * S],
    [L.rCup * 0.86, 0.036 * S],
    [L.rCup * 0.78, 0.052 * S],
    [L.rCup * 1.12, 0.062 * S],
    [L.rCup * 1.02, 0.068 * S],
    [L.rCup * 0.72, 0.060 * S],
    [0, 0.048 * S]
  ], 20));
  const cupMesh = markNamedPart(makeMesh('chamberstick_cup', cupGeo, matBrass));
  cupMesh.position.set(L.candleX, L.deckY + 0.006 * S, L.candleZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const waxPoolGeo = makeSmoothBlob(L.rCup * 0.74, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.04, scaleY: 0.34, scaleZ: 0.96, seed: 11
  });
  const waxPool = makeMesh('taper_wax_pool', waxPoolGeo, matWax);
  waxPool.position.set(L.candleX, L.cupTopY - 0.002 * S, L.candleZ);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  const taperGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rTaperBot, -0.016 * S],
    [L.rTaperBot * 0.96, L.taperH * 0.25],
    [L.rTaperBot * 0.84, L.taperH * 0.60],
    [L.rTaperTop * 1.08, L.taperH * 0.92],
    [L.rTaperTop, L.taperH],
    [L.rTaperTop * 0.74, L.taperH - 0.006 * S],
    [0, L.taperH - 0.009 * S]
  ], 20);
  const taperMesh = markNamedPart(makeMesh('wax_taper_body', taperGeo, matWax));
  taperMesh.position.set(L.candleX, L.cupTopY, L.candleZ);
  animGroup.add(taperMesh);
  taperGeo.dispose();

  const dripSpecs = [
    { ang: 0.45, len: Math.min(0.11 * S, L.taperH * 0.34), rad: 0.0055 * S },
    { ang: 1.85, len: Math.min(0.075 * S, L.taperH * 0.24), rad: 0.0048 * S },
    { ang: 3.45, len: Math.min(0.135 * S, L.taperH * 0.42), rad: 0.0058 * S },
    { ang: 5.10, len: Math.min(0.062 * S, L.taperH * 0.20), rad: 0.0046 * S }
  ];
  for (const [dIdx, dSpec] of dripSpecs.entries()) {
    const ca = Math.cos(dSpec.ang);
    const sa = Math.sin(dSpec.ang);
    const rTop = L.rTaperTop * 0.94;
    const rMid = L.rTaperTop + (L.rTaperBot - L.rTaperTop) * (dSpec.len / L.taperH) * 0.55;
    const rEnd = L.rTaperTop + (L.rTaperBot - L.rTaperTop) * (dSpec.len / L.taperH);
    const dripPts = [
      [L.candleX + ca * (rTop * 0.75), L.taperTopY - 0.002 * S, L.candleZ + sa * (rTop * 0.75)],
      [L.candleX + ca * (rTop + 0.0025 * S), L.taperTopY - dSpec.len * 0.22, L.candleZ + sa * (rTop + 0.0025 * S)],
      [L.candleX + ca * (rMid + 0.0030 * S), L.taperTopY - dSpec.len * 0.65, L.candleZ + sa * (rMid + 0.0030 * S)],
      [L.candleX + ca * (rEnd + 0.0038 * S), L.taperTopY - dSpec.len, L.candleZ + sa * (rEnd + 0.0038 * S)]
    ];
    const dripRadii = [dSpec.rad * 0.75, dSpec.rad * 0.68, dSpec.rad * 0.85, dSpec.rad * 1.18];
    const dripGeo = makeTaperedTube(dripPts, dripRadii, 10, 8, { capEnds: true });
    const dripMesh = makeMesh(`wax_drip_${dIdx + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const wickPts = [
    [L.candleX, L.taperTopY - 0.008 * S, L.candleZ],
    [L.candleX + 0.002 * S, L.taperTopY + L.wickH * 0.52, L.candleZ + 0.001 * S],
    [L.candleX + 0.004 * S, L.taperTopY + L.wickH, L.candleZ + 0.002 * S]
  ];
  const wickGeo = makeTaperedTube(wickPts, [0.0032 * S, 0.0026 * S, 0.0018 * S], 8, 6, { capEnds: true });
  const wickMesh = markNamedPart(makeMesh('taper_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.58, L.flameH * 0.14],
    [L.rFlame * 0.82, L.flameH * 0.34],
    [L.rFlame * 0.54, L.flameH * 0.66],
    [L.rFlame * 0.18, L.flameH * 0.88],
    [0, L.flameH]
  ], 14);
  const flameCore = markNamedPart(makeMesh('taper_flame_core', flameCoreGeo, matFlameCore, false));
  flameCore.position.set(L.candleX + 0.003 * S, L.taperTopY + L.wickH - 0.005 * S, L.candleZ + 0.001 * S);
  animGroup.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rFlame * 0.95, L.flameH * 0.18],
    [L.rFlame * 1.24, L.flameH * 0.40],
    [L.rFlame * 0.84, L.flameH * 0.74],
    [L.rFlame * 0.28, L.flameH * 1.04],
    [0, L.flameH * 1.18]
  ], 14);
  const flameHalo = makeMesh('taper_flame_halo', flameHaloGeo, matFlameHalo, false);
  flameHalo.position.set(L.candleX + 0.003 * S, L.taperTopY + L.wickH - 0.006 * S, L.candleZ + 0.001 * S);
  animGroup.add(flameHalo);
  flameHaloGeo.dispose();

  // 3. Brass Card Easel & Wax-Sealed Parchment Card
  const cardStandGroup = makeGroup('card_display_group');
  cardStandGroup.position.set(L.cardX, L.deckY, L.cardZ);
  cardStandGroup.rotation.y = L.cardYawY;
  animGroup.add(cardStandGroup);

  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.88, 0.016 * S, 0.072 * S, 0.005 * S, 2, smoothVal));
  const standBase = markNamedPart(makeMesh('card_stand_base', standBaseGeo, matBrass));
  standBase.position.set(0, 0.005 * S, 0.004 * S);
  cardStandGroup.add(standBase);
  standBaseGeo.dispose();

  const standLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.90, 0.022 * S, 0.014 * S, 0.004 * S, 2, smoothVal));
  const standLip = makeMesh('card_stand_lip', standLipGeo, matBrass);
  standLip.position.set(0, 0.015 * S, 0.032 * S);
  cardStandGroup.add(standLip);
  standLipGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `card_stand_strut_${tag}`,
      [sx * L.cardW * 0.30, 0.010 * S, -0.024 * S],
      [sx * L.cardW * 0.26, L.cardH * 0.62, -0.024 * S],
      0.0055 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: cardStandGroup }
    );
  }

  const cardHolder = makeGroup('card_tilt_holder');
  cardHolder.position.set(0, 0.012 * S, 0.018 * S);
  cardHolder.rotation.x = L.cardTiltX;
  cardStandGroup.add(cardHolder);

  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.004 * S, 2, smoothVal);
  const cardMesh = markNamedPart(makeMesh('wax_seal_card', cardGeo, matCard));
  cardMesh.position.set(0, L.cardH * 0.5, 0);
  cardHolder.add(cardMesh);
  cardGeo.dispose();

  const matCardDecal = makeCanvasDecal('mat_card_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FCF4E3';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#C99A45';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#8C5E2A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL INVITATION', w * 0.5, 96, w - 96);

    ctx2d.strokeStyle = '#C99A45';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(86, 118);
    ctx2d.lineTo(w - 86, 118);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5C4330';
    ctx2d.font = 'italic 22px Georgia, serif';
    ctx2d.fillText('By Candle & Wax Seal', w * 0.5, 162, w - 96);

    ctx2d.strokeStyle = '#7A5B43';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const ly = 204 + i * 32;
      const pad = i === 3 ? 115 : 74;
      ctx2d.beginPath();
      ctx2d.moveTo(pad, ly);
      ctx2d.lineTo(w - pad, ly);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.80, metalness: 0.05 });

  mountSurfaceDecal('card_front_decal', cardMesh, matCardDecal, [L.cardW * 0.90, L.cardH * 0.90], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: cardHolder
  });

  const sealY = L.cardH * 0.24;
  const sealZ = L.cardD * 0.5 + 0.003 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ribPts = [
      [0, sealY, sealZ - 0.001 * S],
      [sx * 0.018 * S, sealY - 0.024 * S, sealZ + 0.002 * S],
      [sx * 0.032 * S, sealY - 0.048 * S, sealZ + 0.003 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.010 * S, 0.008 * S], 8, 6, {
      profile: 'ribbon', aspect: 0.30, normalHint: [0, 0, 1], capEnds: true
    });
    const ribMesh = makeMesh(`card_seal_ribbon_${tag}`, ribGeo, matRibbon);
    cardHolder.add(ribMesh);
    ribGeo.dispose();
  }

  const sealBlobGeo = makeSmoothBlob(L.rSeal, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 4.2, scaleX: 1.06, scaleY: 1.0, scaleZ: 0.30, seed: 23
  });
  const sealMesh = markNamedPart(makeMesh('card_wax_seal', sealBlobGeo, matSeal));
  sealMesh.position.set(0, sealY, sealZ + 0.004 * S);
  cardHolder.add(sealMesh);
  sealBlobGeo.dispose();

  const sealRingGeo = new THREE.TorusGeometry(L.rSeal * 0.68, 0.0042 * S, 8, 18);
  const sealRing = makeMesh('card_seal_ring', sealRingGeo, matSeal);
  sealRing.position.set(0, sealY, sealZ + 0.009 * S);
  cardHolder.add(sealRing);
  sealRingGeo.dispose();

  const matSealCrest = makeCanvasDecal('mat_wax_seal_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#9E1E30';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5D076';
    ctx2d.font = 'bold 96px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R', w * 0.5, h * 0.53, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('card_seal_crest', sealMesh, matSealCrest, [L.rSeal * 1.25, L.rSeal * 1.25], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: cardHolder
  });

  // 4. Optional Wax Seal Kit (Brass Stamp, Spare Taper Pair & Snuffer)
  if (hasSealKit) {
    const stampDieGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rStamp, 0],
      [L.rStamp * 0.96, 0.010 * S],
      [L.rStamp * 0.46, 0.022 * S],
      [L.rStamp * 0.54, 0.030 * S],
      [0, 0.030 * S]
    ], 18));
    const stampDie = markNamedPart(makeMesh('wax_seal_stamp_die', stampDieGeo, matBrass));
    stampDie.position.set(L.stampX, L.deckY - 0.003 * S, L.stampZ);
    animGroup.add(stampDie);
    stampDieGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0.026 * S],
      [L.rStamp * 0.44, 0.026 * S],
      [L.rStamp * 0.36, 0.044 * S],
      [L.rStamp * 0.66, 0.078 * S],
      [L.rStamp * 0.62, 0.098 * S],
      [L.rStamp * 0.28, 0.112 * S],
      [0, 0.116 * S]
    ], 16);
    const stampHandle = markNamedPart(makeMesh('wax_seal_stamp_handle', stampHandleGeo, matWood));
    stampHandle.position.set(L.stampX, L.deckY - 0.003 * S, L.stampZ);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    const spareLen = 0.165 * S;
    const spareGeo = makeLatheProfile([
      [0, -spareLen * 0.5],
      [L.rSpare, -spareLen * 0.5],
      [L.rSpare * 0.96, spareLen * 0.35],
      [L.rSpare * 0.72, spareLen * 0.5],
      [0, spareLen * 0.5]
    ], 14);
    for (const [sIdx, szOff, yawOff] of [[1, 0.116 * S, 0.06], [2, 0.140 * S, -0.04]]) {
      const spare = makeMesh(`spare_wax_taper_${sIdx}`, spareGeo, sIdx === 1 ? matSeal : matWax);
      spare.rotation.z = -Math.PI * 0.5;
      spare.rotation.y = yawOff + (rand() - 0.5) * 0.05;
      spare.position.set(-0.145 * S, L.deckY + L.rSpare - 0.003 * S, szOff);
      animGroup.add(spare);
    }
    spareGeo.dispose();

    const bundleStrapPts = [
      [-0.145 * S, L.deckY + 0.002 * S, 0.102 * S],
      [-0.145 * S, L.deckY + L.rSpare * 2.15, 0.106 * S],
      [-0.145 * S, L.deckY + L.rSpare * 2.15, 0.150 * S],
      [-0.145 * S, L.deckY + 0.002 * S, 0.154 * S]
    ];
    const bundleStrapGeo = makeTaperedTube(bundleStrapPts, 0.004 * S, 14, 8, {
      closed: true, profile: 'strap', aspect: 2.0, normalHint: [1, 0, 0]
    });
    const bundleStrap = makeMesh('spare_taper_strap', bundleStrapGeo, matBrass);
    animGroup.add(bundleStrap);
    bundleStrapGeo.dispose();

    const snufferBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.018 * S, 0.008 * S],
      [0.012 * S, 0.032 * S],
      [0.005 * S, 0.042 * S],
      [0, 0.045 * S]
    ], 14));
    const snufferBell = markNamedPart(makeMesh('taper_snuffer_bell', snufferBellGeo, matBrass));
    snufferBell.position.set(0.055 * S, L.deckY - 0.003 * S, -0.132 * S);
    animGroup.add(snufferBell);
    snufferBellGeo.dispose();

    makeStrutBetween(
      'taper_snuffer_rod',
      [0.055 * S, L.deckY + 0.034 * S, -0.132 * S],
      [-0.125 * S, L.deckY + 0.010 * S, -0.142 * S],
      [0.0042 * S, 0.0052 * S],
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }

  addSocket('flame_vfx', animGroup, [L.candleX, L.flameCenterY, L.candleZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [L.cardX, L.deckY, L.cardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.trayD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_wax_taper',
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