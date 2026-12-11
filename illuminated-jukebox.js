// Asset: illuminated_jukebox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized Art Deco illuminated jukebox with neon U-arch, hinged glass service door, spinning vinyl turntable & optional side pilasters.
// Hierarchy: anim_root -> door_l_pivot (hinged glass door), turntable_pivot (spinning 45-RPM platter), tonearm_pivot.

export const meta = {
  id: 'illuminated_jukebox',
  name: 'Illuminated Jukebox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'audio_player', 'customizable_colorway'],
  sceneTags: ['retro', 'jukebox', 'music', 'diner', 'neon', 'vintage', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of spinning vinyl platter inside showcase bay for record or relic pickups',
    top_stack: 'Crown apex of jukebox arch for small trophies, neon toppers, or collectibles',
    slot_1: 'Front selector deck ledge for tokens, coins, or small diner props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wurlitzer_cherry',
      options: ['wurlitzer_cherry', 'mint_diner', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.28,
      max: 1.84,
      step: 0.04
    },
    hasSidePilasters: {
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
      label: 'Classic Cherry Bubbler',
      values: { colorway: 'wurlitzer_cherry', accentColor: '', cabinetHeight: 1.56, hasSidePilasters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Table-Top',
      values: { colorway: 'mint_diner', accentColor: '', cabinetHeight: 1.28, hasSidePilasters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ballroom Jukebox',
      values: { colorway: 'wurlitzer_cherry', accentColor: '#FF9E2C', cabinetHeight: 1.84, hasSidePilasters: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Lounge',
      values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', cabinetHeight: 1.60, hasSidePilasters: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamline Open Diner',
      values: { colorway: 'mint_diner', accentColor: '#FF3B6B', cabinetHeight: 1.44, hasSidePilasters: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_crate',
    'neon_diner_sign',
    'retro_arcade_cabinet',
    'classic_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wurlitzer_cherry', 'mint_diner', 'midnight_chrome'], 'wurlitzer_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.28, 1.84, 1.56);
  const hasSidePilasters = options.hasSidePilasters !== undefined ? Boolean(options.hasSidePilasters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasSidePilasters, openAmount, nightMode, scale: scaleVal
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
    wurlitzer_cherry: {
      wood: '#7E3524',
      trimDark: '#2E2320',
      chrome: '#C8D2DC',
      brass: '#D4A24C',
      cloth: '#8C2D2D',
      neonPrimary: '#FF9E2C',
      neonSecondary: '#FF3B6B',
      vinyl: '#1D2026',
      labelBg: '#F4C44E'
    },
    mint_diner: {
      wood: '#58A89A',
      trimDark: '#2C3A3B',
      chrome: '#D2DCE4',
      brass: '#E2B857',
      cloth: '#D8C7A8',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      vinyl: '#1F232A',
      labelBg: '#FF7096'
    },
    midnight_chrome: {
      wood: '#2B3242',
      trimDark: '#1C2029',
      chrome: '#BDC8D6',
      brass: '#C9A45C',
      cloth: '#384152',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF9E2C',
      vinyl: '#181B20',
      labelBg: '#39C5BB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.wurlitzer_cherry;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSecondaryHex = pal.neonSecondary;

  const S = scaleVal;
  const totalH = cabinetHeight * S;
  const cabW = 0.80 * S;
  const cabD = 0.56 * S;
  const footH = 0.045 * S;
  const plinthH = 0.095 * S;
  const plinthY = footH + plinthH * 0.5;
  const bodyBaseY = footH + plinthH;
  const archR = cabW * 0.5;
  const lowerBodyH = Math.max(0.42 * S, (totalH - bodyBaseY - archR) * 0.56);
  const consoleH = 0.14 * S;
  const bayH = Math.max(0.28 * S, totalH - bodyBaseY - lowerBodyH - consoleH - archR);
  const consoleY = bodyBaseY + lowerBodyH + consoleH * 0.5;
  const consoleTopY = bodyBaseY + lowerBodyH + consoleH;
  const consoleD = cabD + 0.085 * S;
  const consoleFrontZ = consoleD * 0.5;
  const bayCenterY = consoleTopY + bayH * 0.5;
  const archSpringY = consoleTopY + bayH;
  const bayW = cabW - 0.14 * S;
  const bayRecessD = 0.18 * S;
  const rPlatter = Math.min(bayW * 0.34, 0.17 * S);
  const rVinyl = rPlatter * 0.88;
  const rArchTube = 0.024 * S;
  const rPilasterTube = 0.018 * S;
  const rMedallion = 0.068 * S;
  const platterBaseY = consoleTopY + 0.032 * S;
  const platterTopLocalY = 0.036 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, cabW, cabD, footH, plinthH, plinthY, bodyBaseY, archR,
    lowerBodyH, consoleH, bayH, consoleY, consoleTopY, consoleD, consoleFrontZ,
    bayCenterY, archSpringY, bayW, bayRecessD, rPlatter, rVinyl, rArchTube,
    rPilasterTube, rMedallion, platterBaseY, platterTopLocalY, smoothness,
    hasSidePilasters: hasSidePilasters ? 1 : 0
  });

  const matWood = makeMat('mat_jukebox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
  });
  const matTrimDark = makeMat('mat_jukebox_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.84, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_jukebox_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matChrome = makeMat('mat_jukebox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrass = makeMat('mat_jukebox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matVinyl = makeMat('mat_jukebox_vinyl', 'secondary_trim', {
    color: pal.vinyl, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_jukebox_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_jukebox_neon_primary', 'emissive_core', {
    color: neonPrimaryHex, roughness: 0.16, metalness: 0.05,
    emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.26,
    nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_jukebox_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex, roughness: 0.18, metalness: 0.05,
    emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wurlitzer_cherry;
    const n1 = rHex(applied.accentColor, p.neonPrimary);
    const n2 = p.neonSecondary;
    if (matByName.mat_jukebox_wood) matByName.mat_jukebox_wood.color.set(p.wood);
    if (matByName.mat_jukebox_dark) matByName.mat_jukebox_dark.color.set(p.trimDark);
    if (matByName.mat_jukebox_cloth) matByName.mat_jukebox_cloth.color.set(p.cloth);
    if (matByName.mat_jukebox_chrome) matByName.mat_jukebox_chrome.color.set(p.chrome);
    if (matByName.mat_jukebox_brass) matByName.mat_jukebox_brass.color.set(p.brass);
    if (matByName.mat_jukebox_vinyl) matByName.mat_jukebox_vinyl.color.set(p.vinyl);
    if (matByName.mat_jukebox_neon_primary) {
      matByName.mat_jukebox_neon_primary.color.set(n1);
      setDayEmissive(matByName.mat_jukebox_neon_primary, n1, 0.26);
      setNightEmissive(matByName.mat_jukebox_neon_primary, n1, 1.55);
    }
    if (matByName.mat_jukebox_neon_secondary) {
      matByName.mat_jukebox_neon_secondary.color.set(n2);
      setDayEmissive(matByName.mat_jukebox_neon_secondary, n2, 0.22);
      setNightEmissive(matByName.mat_jukebox_neon_secondary, n2, 1.35);
    }
  });

  // 1. Stepped Feet & Plinth Base
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`jukebox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrimDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.plinthH, L.cabD + 0.048 * S, 0.022 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('jukebox_plinth', plinthGeo, matTrimDark));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.062 * S, 0.028 * S, L.cabD + 0.062 * S, 0.010 * S, 2, 2.6));
  const kickplate = makeMesh('jukebox_kickplate', kickplateGeo, matBrass);
  kickplate.position.set(0, L.footH + 0.028 * S, 0);
  animGroup.add(kickplate);
  kickplateGeo.dispose();

  // 2. Lower Speaker Cabinet & Art Deco Grille
  const lowerCabGeo = makeRecessedPanel(L.cabW, L.lowerBodyH, L.cabD, 0.075 * S, 0.065 * S, 0.018 * S, { upAxis: '+z' });
  const lowerCab = markNamedPart(makeMesh('jukebox_lower_cabinet', lowerCabGeo, matWood));
  lowerCab.position.set(0, L.bodyBaseY + L.lowerBodyH * 0.5, 0);
  animGroup.add(lowerCab);
  lowerCabGeo.dispose();

  const speakerClothGeo = makeRoundedBox(L.cabW - 0.16 * S, L.lowerBodyH - 0.16 * S, 0.020 * S, 0.008 * S, 1, 2.2);
  const speakerCloth = makeMesh('jukebox_speaker_cloth', speakerClothGeo, matCloth);
  speakerCloth.position.set(0, L.bodyBaseY + L.lowerBodyH * 0.5, L.cabD * 0.5 - 0.056 * S);
  animGroup.add(speakerCloth);
  speakerClothGeo.dispose();

  const ribCount = 5;
  const ribW = L.cabW - 0.18 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.018 * S, 0.028 * S, 0.007 * S, 2, 2.4));
  for (let i = 0; i < ribCount; i++) {
    const t = (i / (ribCount - 1)) - 0.5;
    const rib = makeMesh(`jukebox_grille_rib_${i + 1}`, ribGeo, matChrome);
    rib.position.set(0, L.bodyBaseY + L.lowerBodyH * 0.5 + t * (L.lowerBodyH - 0.22 * S), L.cabD * 0.5 - 0.022 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const vFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lowerBodyH - 0.17 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  for (const [idx, fx] of [[1, -0.14 * S], [2, 0], [3, 0.14 * S]]) {
    const fin = makeMesh(`jukebox_grille_vfin_${idx}`, vFinGeo, matChrome);
    fin.position.set(fx, L.bodyBaseY + L.lowerBodyH * 0.5, L.cabD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  vFinGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, 0.016 * S],
    [L.rMedallion * 0.72, 0.030 * S],
    [L.rMedallion * 0.35, 0.038 * S],
    [0, 0.042 * S]
  ], lodSeg(18, 12)));
  const medallion = markNamedPart(makeMesh('jukebox_speaker_medallion', medallionGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.bodyBaseY + L.lowerBodyH * 0.5, L.cabD * 0.5 - 0.004 * S);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const medGlowGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion * 0.38, 0],
    [L.rMedallion * 0.32, 0.014 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const medGlow = makeMesh('jukebox_medallion_core', medGlowGeo, matNeonSecondary, false);
  medGlow.rotation.x = Math.PI * 0.5;
  medGlow.position.set(0, L.bodyBaseY + L.lowerBodyH * 0.5, L.cabD * 0.5 + 0.030 * S);
  animGroup.add(medGlow);
  medGlowGeo.dispose();

  // 3. Mid Selector Console Deck, Coin Slot & Song Title Strip
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.consoleH, L.consoleD, 0.024 * S, 2, L.smoothness));
  const consoleMesh = markNamedPart(makeMesh('jukebox_selector_console', consoleGeo, matWood));
  consoleMesh.position.set(0, L.consoleY, 0.026 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.046 * S, 0.024 * S, L.consoleD + 0.012 * S, 0.009 * S, 2, 2.5));
  const consoleBand = makeMesh('jukebox_console_trim', consoleBandGeo, matChrome);
  consoleBand.position.set(0, L.consoleY - L.consoleH * 0.34, 0.026 * S);
  animGroup.add(consoleBand);
  consoleBandGeo.dispose();

  const buttonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const btnCount = 7;
  for (let i = 0; i < btnCount; i++) {
    const bx = ((i / (btnCount - 1)) - 0.5) * (L.cabW * 0.56);
    const btn = makeMesh(`jukebox_selector_btn_${i + 1}`, buttonGeo, i % 2 === 0 ? matBrass : matChrome);
    btn.position.set(bx, L.consoleY + 0.018 * S, 0.026 * S + L.consoleD * 0.5 + 0.004 * S);
    animGroup.add(btn);
  }
  buttonGeo.dispose();

  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.026 * S, 0.010 * S, 2, 2.6));
  const coinBezel = markNamedPart(makeMesh('jukebox_coin_bezel', coinBezelGeo, matChrome));
  coinBezel.position.set(L.cabW * 0.39, L.consoleY + 0.008 * S, 0.026 * S + L.consoleD * 0.5 + 0.005 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.012 * S, 0.040 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const coinSlot = makeMesh('jukebox_coin_slot', coinSlotGeo, matTrimDark);
  coinSlot.position.set(L.cabW * 0.39, L.consoleY + 0.012 * S, 0.026 * S + L.consoleD * 0.5 + 0.016 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const matTrackListDecal = makeCanvasDecal('mat_jukebox_tracklist', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(24, 24, w - 48, 34);
    ctx2d.fillStyle = '#B8293A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HI-FI STEREO 45 SELECTION', w * 0.5, 48, w - 64);
    const tracks = ['A1  MIDNIGHT SWING', 'A2  NEON BOULEVARD', 'B1  CHERRY SODA BOP', 'B2  STARLIGHT GROOVE'];
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    for (let ti = 0; ti < tracks.length; ti++) {
      const col = ti % 2;
      const row = Math.floor(ti / 2);
      const tx = 28 + col * (w * 0.47);
      const ty = 84 + row * 28;
      ctx2d.fillStyle = row % 2 === 0 ? '#FFE8B3' : '#C8F0FF';
      ctx2d.fillRect(tx - 6, ty - 18, w * 0.43, 22);
      ctx2d.fillStyle = '#1E242E';
      ctx2d.fillText(tracks[ti], tx, ty - 2, w * 0.41);
    }
  }, {
    width: 512, height: 144, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF0CC', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFE4A3', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('jukebox_tracklist_decal', consoleMesh, matTrackListDecal, [L.cabW * 0.58, L.consoleH * 0.46], {
    face: '+z',
    offsetUV: [-0.04 * S, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Upper Turntable Showcase Bay & Vaulted Arch Crown
  const upperBayGeo = makeRecessedPanel(L.cabW, L.bayH, L.cabD, 0.070 * S, L.bayRecessD, 0.016 * S, { upAxis: '+z' });
  const upperBay = markNamedPart(makeMesh('jukebox_upper_bay', upperBayGeo, matWood));
  upperBay.position.set(0, L.bayCenterY, 0);
  animGroup.add(upperBay);
  upperBayGeo.dispose();

  const bayBackGeo = makeRoundedBox(L.bayW - 0.02 * S, L.bayH - 0.02 * S, 0.016 * S, 0.006 * S, 1, 2.2);
  const bayBack = makeMesh('jukebox_bay_backdrop', bayBackGeo, matTrimDark);
  bayBack.position.set(0, L.bayCenterY, L.cabD * 0.5 - L.bayRecessD + 0.010 * S);
  animGroup.add(bayBack);
  bayBackGeo.dispose();

  const eqBarGeo = makeRoundedBox(0.024 * S, 0.090 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  for (let ei = 0; ei < 7; ei++) {
    const ex = ((ei / 6) - 0.5) * (L.bayW * 0.62);
    const hScale = 0.45 + 0.55 * Math.sin(((ei + 1) / 8) * Math.PI);
    const bar = makeMesh(`jukebox_eq_bar_${ei + 1}`, eqBarGeo, ei % 2 === 0 ? matNeonSecondary : matNeonPrimary, false);
    bar.scale.set(1, hScale, 1);
    bar.position.set(ex, L.bayCenterY + 0.02 * S, L.cabD * 0.5 - L.bayRecessD + 0.022 * S);
    animGroup.add(bar);
  }
  eqBarGeo.dispose();

  // Vaulted semicircular wooden arch crown
  const archPts = [];
  const archSegs = lodSeg(18, 12);
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    archPts.push([Math.cos(a) * L.archR, Math.sin(a) * L.archR]);
  }
  archPts.push([-L.archR, -0.012 * S]);
  archPts.push([L.archR, -0.012 * S]);
  const archCrownGeo = makeBeveledExtrude(archPts, L.cabD - 0.024 * S, 0.018 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  });
  const archCrown = markNamedPart(makeMesh('jukebox_arch_crown', archCrownGeo, matWood));
  archCrown.position.set(0, L.archSpringY, 0);
  animGroup.add(archCrown);
  archCrownGeo.dispose();

  // Crown recessed chrome sunburst dome on front of arch
  const innerArchR = L.archR - 0.075 * S;
  const innerArchPts = [];
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    innerArchPts.push([Math.cos(a) * innerArchR, Math.sin(a) * innerArchR]);
  }
  innerArchPts.push([-innerArchR, 0]);
  innerArchPts.push([innerArchR, 0]);
  const archFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerArchPts, 0.032 * S, 0.008 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  }));
  const archFace = makeMesh('jukebox_arch_faceplate', archFaceGeo, matTrimDark);
  archFace.position.set(0, L.archSpringY + 0.006 * S, L.cabD * 0.5 - 0.014 * S);
  animGroup.add(archFace);
  archFaceGeo.dispose();

  const rayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, innerArchR * 0.86, 0.022 * S, 0.006 * S, 1, 2.4));
  for (let ri = 0; ri < 5; ri++) {
    const ang = -0.96 + (ri / 4) * 1.92;
    const ray = makeMesh(`jukebox_arch_ray_${ri + 1}`, rayGeo, matChrome);
    ray.position.set(
      Math.sin(ang) * innerArchR * 0.44,
      L.archSpringY + 0.012 * S + Math.cos(ang) * innerArchR * 0.44,
      L.cabD * 0.5 + 0.006 * S
    );
    ray.rotation.z = -ang;
    animGroup.add(ray);
  }
  rayGeo.dispose();

  // Top-down crest finial along crown apex
  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.cabD * 0.68, 0.014 * S, 2, 2.6));
  const finial = markNamedPart(makeMesh('jukebox_crown_finial', finialGeo, matChrome));
  finial.position.set(0, L.archSpringY + L.archR + 0.008 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // 5. Spinning Vinyl Turntable & Articulated Tonearm inside Showcase Bay
  const platterZ = L.cabD * 0.5 - L.bayRecessD * 0.52;
  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [-0.035 * S, L.platterBaseY, platterZ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33, spinAxis: 'y' }
  }));

  const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.45, 0],
    [L.rPlatter, 0.008 * S],
    [L.rPlatter, 0.026 * S],
    [L.rPlatter * 0.94, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(22, 14)));
  const platterMesh = makeMesh('jukebox_turntable_platter', platterGeo, matChrome);
  turntablePivot.add(platterMesh);
  platterGeo.dispose();

  const vinylGeo = makeLatheProfile([
    [0, 0.030 * S],
    [L.rVinyl, 0.030 * S],
    [L.rVinyl, 0.036 * S],
    [0.010 * S, 0.036 * S],
    [0.008 * S, 0.058 * S],
    [0, 0.060 * S]
  ], lodSeg(24, 14));
  const vinylMesh = markNamedPart(makeMesh('jukebox_vinyl_record', vinylGeo, matVinyl));
  turntablePivot.add(vinylMesh);
  vinylGeo.dispose();

  const matVinylLabel = makeCanvasDecal('mat_jukebox_vinyl_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D2026';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D2026';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('45 RPM', w * 0.5, h * 0.36, w * 0.62);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('RETRO HI-FI', w * 0.5, h * 0.72, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });
  mountSurfaceDecal('jukebox_vinyl_label_decal', vinylMesh, matVinylLabel, [L.rVinyl * 0.84, L.rVinyl * 0.84], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: turntablePivot
  });

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.bayW * 0.34, L.platterBaseY + 0.036 * S, platterZ - 0.04 * S], {
    role: 'tonearm_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-24, 18] }
  }));
  const toneGimbalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.034 * S],
    [0.026 * S, -0.034 * S],
    [0.026 * S, 0.012 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 12));
  tonearmPivot.add(makeMesh('jukebox_tonearm_gimbal', toneGimbalGeo, matBrass));
  toneGimbalGeo.dispose();

  const armTubeGeo = makeTaperedTube([
    [0, 0.012 * S, 0],
    [-0.045 * S, 0.018 * S, 0.042 * S],
    [-0.115 * S, 0.014 * S, 0.072 * S],
    [-0.155 * S, 0.006 * S, 0.068 * S]
  ], [0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], 12, 8);
  tonearmPivot.add(makeMesh('jukebox_tonearm_shaft', armTubeGeo, matChrome));
  armTubeGeo.dispose();

  const stylusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.2));
  const stylus = makeMesh('jukebox_tonearm_stylus', stylusGeo, matBrass);
  stylus.position.set(-0.162 * S, 0.004 * S, 0.066 * S);
  tonearmPivot.add(stylus);
  stylusGeo.dispose();

  // 6. Hinged Front Glass Service Door (Zeroed Rest Pose + Open Offset Group)
  const doorW = L.bayW + 0.024 * S;
  const doorH = L.bayH + 0.012 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.bayCenterY, L.cabD * 0.5 + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const frameThick = 0.028 * S;
  const frameDepth = 0.026 * S;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameThick, frameDepth, 0.007 * S, 2, 2.6));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, doorH - frameThick * 1.6, frameDepth, 0.007 * S, 2, 2.6));
  for (const [tag, ry] of [['top', doorH * 0.5 - frameThick * 0.5], ['bot', -doorH * 0.5 + frameThick * 0.5]]) {
    const rail = makeMesh(`jukebox_door_rail_${tag}`, hRailGeo, matChrome);
    rail.position.set(doorW * 0.5, ry, frameDepth * 0.5);
    doorLOffset.add(rail);
  }
  for (const [tag, rx] of [['l', frameThick * 0.5], ['r', doorW - frameThick * 0.5]]) {
    const stile = makeMesh(`jukebox_door_stile_${tag}`, vRailGeo, matChrome);
    stile.position.set(rx, 0, frameDepth * 0.5);
    doorLOffset.add(stile);
  }
  hRailGeo.dispose(); vRailGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - frameThick * 1.85, doorH - frameThick * 1.85, 0.008 * S, 0.002 * S, 1, 2.0);
  const glassPane = markNamedPart(makeMesh('jukebox_door_glass', glassGeo, matGlass, false));
  glassPane.position.set(doorW * 0.5, 0, frameDepth * 0.5);
  doorLOffset.add(glassPane);
  glassGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const doorHandle = makeMesh('jukebox_door_handle', handleGeo, matBrass);
  doorHandle.position.set(doorW - frameThick * 0.5, 0, frameDepth + 0.008 * S);
  doorLOffset.add(doorHandle);
  handleGeo.dispose();

  // 7. Signature Illuminated Neon U-Arch & Chrome Clamping Collars
  const archTubePts = [];
  const archRadiusOuter = L.archR + 0.018 * S;
  const tubeZ = L.cabD * 0.5 + 0.012 * S;
  archTubePts.push([-archRadiusOuter, L.bodyBaseY + 0.03 * S, tubeZ]);
  archTubePts.push([-archRadiusOuter, L.archSpringY, tubeZ]);
  const uSegs = lodSeg(16, 10);
  for (let i = 1; i < uSegs; i++) {
    const a = Math.PI - (i / uSegs) * Math.PI;
    archTubePts.push([Math.cos(a) * archRadiusOuter, L.archSpringY + Math.sin(a) * archRadiusOuter, tubeZ]);
  }
  archTubePts.push([archRadiusOuter, L.archSpringY, tubeZ]);
  archTubePts.push([archRadiusOuter, L.bodyBaseY + 0.03 * S, tubeZ]);

  const neonArchGeo = makeTaperedTube(archTubePts, L.rArchTube, lodSeg(34, 20), lodSeg(10, 8), { capEnds: true });
  const neonArch = markNamedPart(makeMesh('jukebox_neon_arch', neonArchGeo, matNeonPrimary, false));
  animGroup.add(neonArch);
  neonArchGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.6));
  for (const angDeg of [22, 60, 90, 120, 158]) {
    const rad = (angDeg * Math.PI) / 180;
    const collar = makeMesh(`jukebox_arch_collar_${angDeg}`, collarGeo, matChrome);
    collar.position.set(Math.cos(rad) * archRadiusOuter, L.archSpringY + Math.sin(rad) * archRadiusOuter, tubeZ - 0.004 * S);
    collar.rotation.z = rad - Math.PI * 0.5;
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 8. Optional Sculpted Side Pilasters (Structural Silhouette Knob)
  if (hasSidePilasters) {
    const pilH = L.lowerBodyH + L.consoleH + L.bayH - 0.04 * S;
    const pilY = L.bodyBaseY + pilH * 0.5 + 0.02 * S;
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, pilH, 0.16 * S, 0.016 * S, 2, 2.4));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.042 * S, 0.18 * S, 0.012 * S, 2, 2.5));
    const pilTubeGeo = makeTaperedTube([
      [0, -pilH * 0.44, 0],
      [0, pilH * 0.44, 0]
    ], L.rPilasterTube, 8, 8, { capEnds: true });
    const pilRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.cabW * 0.5 + 0.028 * S);

      const pilHousing = markNamedPart(makeMesh(`jukebox_pilaster_${sideTag}`, pilBaseGeo, matWood));
      pilHousing.position.set(px, pilY, 0.06 * S);
      animGroup.add(pilHousing);

      const pilCapTop = makeMesh(`jukebox_pilaster_cap_top_${sideTag}`, pilCapGeo, matChrome);
      pilCapTop.position.set(px, pilY + pilH * 0.5 + 0.008 * S, 0.06 * S);
      animGroup.add(pilCapTop);

      const pilCapBot = makeMesh(`jukebox_pilaster_cap_bot_${sideTag}`, pilCapGeo, matBrass);
      pilCapBot.position.set(px, pilY - pilH * 0.5 - 0.008 * S, 0.06 * S);
      animGroup.add(pilCapBot);

      const pilTube = makeMesh(`jukebox_pilaster_neon_${sideTag}`, pilTubeGeo, matNeonSecondary, false);
      pilTube.position.set(px + sx * 0.028 * S, pilY, 0.115 * S);
      animGroup.add(pilTube);

      for (const [ri, ryFrac] of [[1, -0.26], [2, 0.0], [3, 0.26]]) {
        const ring = makeMesh(`jukebox_pilaster_ring_${sideTag}_${ri}`, pilRingGeo, matChrome);
        ring.position.set(px + sx * 0.024 * S, pilY + ryFrac * pilH, 0.112 * S);
        animGroup.add(ring);
      }
    }
    pilBaseGeo.dispose(); pilCapGeo.dispose(); pilTubeGeo.dispose(); pilRingGeo.dispose();
  }

  // 9. Back-3/4 Polish: Recessed Service Panel, Louvers, Grab Handle, Power Cord & Serial Plate
  const rearPanelH = L.lowerBodyH + L.consoleH * 0.8;
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.72, rearPanelH, 0.044 * S, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('jukebox_rear_service_panel', rearPanelGeo, matTrimDark));
  rearPanel.position.set(0, L.bodyBaseY + rearPanelH * 0.5 + 0.04 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.52, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`jukebox_rear_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.bodyBaseY + 0.16 * S + li * 0.044 * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const grabGeo = makeTaperedTube([
    [-0.14 * S, L.bayCenterY, -L.cabD * 0.5 + 0.01 * S],
    [-0.14 * S, L.bayCenterY, -L.cabD * 0.5 - 0.048 * S],
    [0.14 * S, L.bayCenterY, -L.cabD * 0.5 - 0.048 * S],
    [0.14 * S, L.bayCenterY, -L.cabD * 0.5 + 0.01 * S]
  ], 0.012 * S, 16, 8);
  animGroup.add(makeMesh('jukebox_rear_handle', grabGeo, matChrome));
  grabGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-0.18 * S, L.bodyBaseY + 0.08 * S, -L.cabD * 0.5 + 0.008 * S],
    [-0.20 * S, L.bodyBaseY + 0.04 * S, -L.cabD * 0.5 - 0.042 * S],
    [-0.12 * S, L.footH + 0.02 * S, -L.cabD * 0.5 - 0.068 * S],
    [-0.04 * S, L.footH + 0.012 * S, -L.cabD * 0.5 - 0.045 * S]
  ], 0.010 * S, 14, 8, { capEnds: true });
  animGroup.add(makeMesh('jukebox_power_cord', cordGeo, matTrimDark));
  cordGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_jukebox_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D27A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL 1015-DX', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('115V AC  60HZ  HI-FI AMP', w * 0.5, 76, w - 32);
    ctx2d.fillText('SER NO. 884-2910-RT', w * 0.5, 102, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });
  mountSurfaceDecal('jukebox_serial_plate_decal', rearPanel, matSerialDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', turntablePivot, [0, L.platterTopLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archSpringY + L.archR + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.consoleTopY, L.consoleFrontZ - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jukebox_body',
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