// Asset: urban_claw_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban arcade claw machine with recessed prize chute, sliding gantry claw, illuminated marquee, and vinyl plushies.

export const meta = {
  id: 'urban_claw_machine',
  name: 'Urban Claw Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'articulated_claw', 'customizable_colorway'],
  sceneTags: ['urban', 'arcade', 'claw_machine', 'retro_tech', 'neon', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior prize deck for placing custom plushies or collectibles',
    top_stack: 'Top roof deck for stacking signage, speakers, or urban street props',
    slot_1: 'Inside the 3-prong claw grip for attaching a grabbed prize'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shibuya_neon',
      options: ['shibuya_neon', 'retro_cherry', 'cyber_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasPrizes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNeonTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Shibuya Neon Claw',
      values: { colorway: 'shibuya_neon', accentColor: '', cabinetWidth: 0.86, hasPrizes: true, hasNeonTopper: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Cabinet',
      values: { colorway: 'retro_cherry', accentColor: '', cabinetWidth: 0.72, hasPrizes: false, hasNeonTopper: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Cyber Mint Deluxe',
      values: { colorway: 'cyber_mint', accentColor: '', cabinetWidth: 1.04, hasPrizes: true, hasNeonTopper: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'shibuya_neon', accentColor: '#00E5FF', cabinetWidth: 0.90, hasPrizes: true, hasNeonTopper: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retro Street Standard',
      values: { colorway: 'retro_cherry', accentColor: '#FF9E2C', cabinetWidth: 0.96, hasPrizes: true, hasNeonTopper: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'neon_vending_machine',
    'retro_crt_arcade_cabinet',
    'urban_street_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shibuya_neon', 'retro_cherry', 'cyber_mint'], 'shibuya_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.04, 0.86);
  const hasPrizes = options.hasPrizes !== undefined ? Boolean(options.hasPrizes) : true;
  const hasNeonTopper = options.hasNeonTopper !== undefined ? Boolean(options.hasNeonTopper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasPrizes, hasNeonTopper, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    shibuya_neon: {
      body: '#2C354C',
      trim: '#E8EDF5',
      dark: '#1D2230',
      chrome: '#C4CEDB',
      neon: '#FF3B6B',
      neonAlt: '#00E5FF',
      deck: '#3A4664',
      plushA: '#FF8A80',
      plushB: '#FFD166',
      plushC: '#6EE7B7'
    },
    retro_cherry: {
      body: '#C93B4B',
      trim: '#FFF6E5',
      dark: '#2B242A',
      chrome: '#D2DAE4',
      neon: '#FF9E2C',
      neonAlt: '#FFE066',
      deck: '#9E2B39',
      plushA: '#F4C6A8',
      plushB: '#6EC6FF',
      plushC: '#FFB4A2'
    },
    cyber_mint: {
      body: '#2E8B7A',
      trim: '#EEF5FB',
      dark: '#1F2A30',
      chrome: '#BAC8D4',
      neon: '#00E5FF',
      neonAlt: '#FF5C8A',
      deck: '#246E60',
      plushA: '#FF9EBB',
      plushB: '#FDE68A',
      plushC: '#A78BFA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.shibuya_neon;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = 1.0;
  const cabW = cabinetWidth * S;
  const cabD = 0.78 * S;
  const halfW = cabW * 0.5;
  const halfD = cabD * 0.5;
  const footH = 0.048 * S;
  const plinthH = 0.042 * S;
  const lowerH = 0.76 * S;
  const lowerY0 = footH + plinthH;
  const lowerTopY = lowerY0 + lowerH;
  const showcaseH = 0.78 * S;
  const showcaseTopY = lowerTopY + showcaseH;
  const headerH = 0.28 * S;
  const roofY = showcaseTopY + headerH;
  const pillarW = 0.056 * S;
  const glassThick = 0.010 * S;
  const deckD = 0.17 * S;
  const deckH = 0.11 * S;
  const chuteW = cabW * 0.34;
  const chuteH = 0.30 * S;
  const chuteX = -halfW + chuteW * 0.5 + 0.07 * S;
  const chuteY = lowerY0 + 0.24 * S;
  const gantryY = showcaseTopY - 0.042 * S;
  const gantryTravelX = Math.max(0.08, halfW - pillarW - 0.11 * S);
  const gantryOffsetX = (openAmount - 0.35) * gantryTravelX * 1.1;
  const clawMaxDrop = 0.36 * S;
  const clawDropAmt = openAmount * clawMaxDrop;

  const L = strictLayout({
    S, cabW, cabD, halfW, halfD, footH, plinthH, lowerH, lowerY0, lowerTopY,
    showcaseH, showcaseTopY, headerH, roofY, pillarW, glassThick, deckD, deckH,
    chuteW, chuteH, chuteX, chuteY, gantryY, gantryTravelX, gantryOffsetX,
    clawMaxDrop, clawDropAmt, hasPrizes, hasNeonTopper
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matBody = makeMat('mat_claw_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_claw_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.06
  });
  const matDeck = makeMat('mat_claw_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.48, metalness: 0.08
  });
  const matDark = makeMat('mat_claw_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.72, metalness: 0.22,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_claw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_claw_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matFlapGlass = makeMat('mat_claw_flap_glass', 'glass_clear', {
    color: '#B8E0F8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_claw_neon', 'emissive_core', {
    color: neonHex, roughness: 0.18, metalness: 0.06,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonAlt = makeMat('mat_claw_neon_alt', 'emissive_core', {
    color: pal.neonAlt, roughness: 0.20, metalness: 0.06,
    emissive: pal.neonAlt, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: pal.neonAlt, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.neonAlt, nightEmissiveIntensity: 1.35
  });
  const matPlushA = makeMat('mat_claw_plush_a', 'cloth_accent', {
    color: pal.plushA, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPlushB = makeMat('mat_claw_plush_b', 'cloth_accent', {
    color: pal.plushB, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPlushC = makeMat('mat_claw_plush_c', 'cloth_accent', {
    color: pal.plushC, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_claw_plush_eye', 'organic_skin', {
    color: '#1A1E26', roughness: 0.12, metalness: 0.08
  });

  const matMarqueeDecal = makeCanvasDecal('mat_claw_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1F3A');
    grad.addColorStop(0.5, '#2E2554');
    grad.addColorStop(1, '#182A46');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.strokeStyle = pal.neonAlt;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN CLAW', w * 0.5, h * 0.44, w - 88);

    ctx2d.fillStyle = pal.neonAlt;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ARCADE PRIZE CATCHER · 24H', w * 0.5, h * 0.76, w - 96);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBackdropDecal = makeCanvasDecal('mat_claw_backdrop_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#171E38');
    bg.addColorStop(0.65, '#262C52');
    bg.addColorStop(1, '#3B2858');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0,229,255,0.28)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#12162A';
    const bldgs = [[20, 290, 56], [84, 240, 68], [160, 270, 54], [224, 210, 74], [308, 250, 66], [384, 225, 62], [452, 275, 48]];
    for (const [bx, by, bw] of bldgs) {
      ctx2d.fillRect(bx, by, bw, h - by);
    }

    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAB & WIN!', w * 0.5, 108, w - 64);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DROP ZONE · COLLECT ALL', w * 0.5, 162, w - 72);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.42, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.48 : 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.48
  });

  const matLedDecal = makeCanvasDecal('mat_claw_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384458';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CR:03  30s', w * 0.5, h * 0.54, w - 24);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.16, metalness: 0.06,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.35 : 0.42,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.35
  });

  const matSideArtDecal = makeCanvasDecal('mat_claw_side_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = neonHex;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.18);
    ctx2d.lineTo(w, h * 0.04);
    ctx2d.lineTo(w, h * 0.28);
    ctx2d.lineTo(0, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.neonAlt;
    ctx2d.fillRect(24, h * 0.52, w - 48, 12);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAW ZONE', w * 0.5, h * 0.72, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('STREET SERIES · NO.08', w * 0.5, h * 0.86, w - 40);
  }, { width: 256, height: 256, transparent: false, roughness: 0.40, metalness: 0.05 });

  const matCoinDecal = makeCanvasDecal('mat_claw_coin_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1 PLAY', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('INSERT COIN', w * 0.5, h * 0.68, w - 28);
  }, { width: 192, height: 128, transparent: false, roughness: 0.36, metalness: 0.12 });

  const matRearWarnDecal = makeCanvasDecal('mat_claw_rear_warn', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE PANEL', w * 0.5, 14, w - 16);
    ctx2d.fillStyle = '#1C2028';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('AC 240V · 50Hz', w * 0.5, h * 0.56, w - 20);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('DISCONNECT BEFORE OPEN', w * 0.5, h * 0.80, w - 20);
  }, { width: 256, height: 128, transparent: false, roughness: 0.52, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shibuya_neon;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_claw_body) matByName.mat_claw_body.color.set(p.body);
    if (matByName.mat_claw_trim) matByName.mat_claw_trim.color.set(p.trim);
    if (matByName.mat_claw_deck) matByName.mat_claw_deck.color.set(p.deck);
    if (matByName.mat_claw_dark) matByName.mat_claw_dark.color.set(p.dark);
    if (matByName.mat_claw_chrome) matByName.mat_claw_chrome.color.set(p.chrome);
    if (matByName.mat_claw_plush_a) matByName.mat_claw_plush_a.color.set(p.plushA);
    if (matByName.mat_claw_plush_b) matByName.mat_claw_plush_b.color.set(p.plushB);
    if (matByName.mat_claw_plush_c) matByName.mat_claw_plush_c.color.set(p.plushC);
    if (matByName.mat_claw_neon) {
      matByName.mat_claw_neon.color.set(nHex);
      setDayEmissive(matByName.mat_claw_neon, nHex, 0.32);
      setNightEmissive(matByName.mat_claw_neon, nHex, 1.55);
    }
    if (matByName.mat_claw_neon_alt) {
      matByName.mat_claw_neon_alt.color.set(p.neonAlt);
      setDayEmissive(matByName.mat_claw_neon_alt, p.neonAlt, 0.25);
      setNightEmissive(matByName.mat_claw_neon_alt, p.neonAlt, 1.35);
    }
    if (matByName.mat_claw_marquee_decal) {
      setDayEmissive(matByName.mat_claw_marquee_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_claw_marquee_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_claw_backdrop_decal) {
      setDayEmissive(matByName.mat_claw_backdrop_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_claw_backdrop_decal, '#FFFFFF', 0.48);
    }
    if (matByName.mat_claw_led_decal) {
      setDayEmissive(matByName.mat_claw_led_decal, '#FF3B6B', 0.42);
      setNightEmissive(matByName.mat_claw_led_decal, '#FF3B6B', 1.35);
    }
  });

  // 1. Leveling Feet & Kickplate Plinth
  const rFoot = 0.042 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot, L.footH * 0.38],
    [rFoot * 0.56, L.footH * 0.52],
    [rFoot * 0.56, L.footH],
    [0, L.footH]
  ], lodSeg(14, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`claw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.halfW - 0.085 * S), 0, sz * (L.halfD - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.04 * S, L.plinthH + 0.012 * S, L.cabD - 0.04 * S, 0.012 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('claw_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet Body & Corner Trim Bumpers
  const lowerGeo = makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.024 * S, 2, smoothVal, 0.985);
  const lowerMesh = markNamedPart(makeMesh('claw_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerY0 + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const beltTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.044 * S, L.cabD + 0.024 * S, 0.012 * S, 2, smoothVal));
  const beltTrim = markNamedPart(makeMesh('claw_belt_trim', beltTrimGeo, matTrim));
  beltTrim.position.set(0, L.lowerTopY, 0);
  animGroup.add(beltTrim);
  beltTrimGeo.dispose();

  mountSurfaceDecal('claw_side_art_l', lowerMesh, matSideArtDecal, [L.cabD * 0.66, L.lowerH * 0.68], {
    face: '+x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('claw_side_art_r', lowerMesh, matSideArtDecal, [L.cabD * 0.66, L.lowerH * 0.68], {
    face: '-x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Recessed Prize Chute Bay + Hinged Retrieval Flap (door_l_pivot)
  const chuteBayD = 0.16 * S;
  const chuteBayGeo = makeRecessedPanel(L.chuteW, L.chuteH, chuteBayD, 0.028 * S, 0.13 * S, 0.010 * S, { face: '+z' });
  const chuteBay = markNamedPart(makeMesh('claw_prize_chute_bay', chuteBayGeo, matDark));
  chuteBay.position.set(L.chuteX, L.chuteY, L.halfD - chuteBayD * 0.5 + 0.022 * S);
  animGroup.add(chuteBay);
  chuteBayGeo.dispose();

  const chuteFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.chuteW + 0.026 * S, L.chuteH + 0.026 * S, 0.026 * S, 0.022 * S, 0.020 * S, 0.008 * S, { face: '+z', omitBack: true }));
  const chuteFrame = makeMesh('claw_prize_chute_frame', chuteFrameGeo, matChrome);
  chuteFrame.position.set(L.chuteX, L.chuteY, L.halfD + 0.014 * S);
  animGroup.add(chuteFrame);
  chuteFrameGeo.dispose();

  const flapH = L.chuteH - 0.068 * S;
  const flapW = L.chuteW - 0.068 * S;
  const flapHingeY = L.chuteY + flapH * 0.5;
  const flapHingeZ = L.halfD + 0.004 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.chuteX, flapHingeY, flapHingeZ], {
    role: 'chute_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'chute_flap_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const flapGeo = makeRoundedBox(flapW, flapH, 0.014 * S, 0.004 * S, 1, 2.4);
  const flapMesh = makeMesh('claw_chute_flap', flapGeo, matFlapGlass, false);
  flapMesh.position.set(0, -flapH * 0.5, 0);
  doorLOffset.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW * 0.64, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const flapBar = makeMesh('claw_chute_flap_handle', flapBarGeo, matChrome);
  flapBar.position.set(0, -flapH + 0.026 * S, 0.008 * S);
  doorLOffset.add(flapBar);
  flapBarGeo.dispose();

  // 4. Coin Acceptor & Service Door Panel (Front Right)
  const coinPanelW = L.cabW * 0.30;
  const coinPanelH = 0.34 * S;
  const coinPanelX = L.halfW - coinPanelW * 0.5 - 0.08 * S;
  const coinPanelY = L.lowerY0 + 0.30 * S;
  const coinPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(coinPanelW, coinPanelH, 0.036 * S, 0.022 * S, 0.020 * S, 0.008 * S, { face: '+z' }));
  const coinPanel = markNamedPart(makeMesh('claw_coin_panel', coinPanelGeo, matDark));
  coinPanel.position.set(coinPanelX, coinPanelY, L.halfD + 0.008 * S);
  animGroup.add(coinPanel);
  coinPanelGeo.dispose();

  const coinBackingGeo = makeRoundedBox(coinPanelW - 0.052 * S, 0.11 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const coinBacking = makeMesh('claw_coin_sign_plate', coinBackingGeo, matDark);
  coinBacking.position.set(coinPanelX, coinPanelY + 0.082 * S, L.halfD + 0.016 * S);
  animGroup.add(coinBacking);
  coinBackingGeo.dispose();

  mountSurfaceDecal('claw_coin_sign_decal', coinBacking, matCoinDecal, [coinPanelW - 0.062 * S, 0.098 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const coinSlotGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rejectBtn = makeMesh(`claw_coin_reject_${sx > 0 ? 'l' : 'r'}`, coinSlotGeo, matNeon, false);
    rejectBtn.position.set(coinPanelX + sx * 0.042 * S, coinPanelY - 0.034 * S, L.halfD + 0.020 * S);
    animGroup.add(rejectBtn);
  }
  coinSlotGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10);
  const lockCyl = makeMesh('claw_coin_lock', lockCylGeo, matChrome);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(coinPanelX, coinPanelY - 0.11 * S, L.halfD + 0.020 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  // 5. Rear Service Access Panel, Ventilation Louvers & Power Box (Back-3/4 Polish)
  const rearDoorW = L.cabW * 0.62;
  const rearDoorH = L.lowerH * 0.68;
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.022 * S, 0.008 * S, 1, 2.6));
  const rearDoor = markNamedPart(makeMesh('claw_rear_service_door', rearDoorGeo, matDeck));
  rearDoor.position.set(0, L.lowerY0 + L.lowerH * 0.50, -L.halfD - 0.006 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(rearDoorW * 0.72, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`claw_rear_louver_${li + 1}`, louverGeo, matDark);
    louver.position.set(0, L.lowerY0 + 0.20 * S + li * 0.036 * S, -L.halfD - 0.018 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('claw_rear_warn_decal', rearDoor, matRearWarnDecal, [0.24 * S, 0.12 * S], {
    face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pwrBoxGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.034 * S, 0.008 * S, 1, 2.5);
  const pwrBox = makeMesh('claw_rear_power_box', pwrBoxGeo, matDark);
  pwrBox.position.set(L.halfW - 0.14 * S, L.lowerY0 + 0.10 * S, -L.halfD - 0.016 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  // 6. Protruding Control Deck Console + Joystick (lever_pivot) + Arcade Buttons + LED Display
  const deckZ = L.halfD + L.deckD * 0.44;
  const deckY = L.lowerTopY - L.deckH * 0.42;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, L.deckH, L.deckD, 0.022 * S, 2, smoothVal));
  const deckMesh = markNamedPart(makeMesh('claw_control_deck', deckGeo, matDeck));
  deckMesh.position.set(0, deckY, deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const wristRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.02 * S, 0.026 * S, 0.028 * S, 0.010 * S, 2, smoothVal));
  const wristRail = makeMesh('claw_wrist_rail', wristRailGeo, matChrome);
  wristRail.position.set(0, deckY + L.deckH * 0.36, deckZ + L.deckD * 0.48);
  animGroup.add(wristRail);
  wristRailGeo.dispose();

  const deckTopY = deckY + L.deckH * 0.5;
  const joyX = -L.cabW * 0.22;
  const joyZ = deckZ + 0.012 * S;

  const joyBaseGeo = new THREE.CylinderGeometry(0.044 * S, 0.050 * S, 0.016 * S, lodSeg(14, 10));
  const joyBase = makeMesh('claw_joystick_bezel', joyBaseGeo, matDark);
  joyBase.position.set(joyX, deckTopY + 0.006 * S, joyZ);
  animGroup.add(joyBase);
  joyBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [joyX, deckTopY + 0.012 * S, joyZ], {
    role: 'joystick_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0.10, 0, -0.14 * (openAmount - 0.3)] });

  const rStick = 0.009 * S;
  const stickH = 0.078 * S;
  const stickMesh = makeMesh('claw_joystick_shaft', new THREE.CylinderGeometry(rStick, rStick, stickH, 10), matChrome);
  stickMesh.position.set(0, stickH * 0.5, 0);
  leverOffset.add(stickMesh);

  const rBall = 0.028 * S;
  const ballGeo = makeSmoothBlob(rBall, { wSeg: 14, hSeg: 10, amp: 0.0, freq: 1.0, seed: 3 });
  const ballMesh = makeMesh('claw_joystick_balltop', ballGeo, matNeon, false);
  ballMesh.position.set(0, stickH + rBall * 0.72, 0);
  leverOffset.add(ballMesh);
  ballGeo.dispose();

  const rBtn = 0.032 * S;
  const btnCollarGeo = new THREE.CylinderGeometry(rBtn * 1.18, rBtn * 1.24, 0.016 * S, 14);
  const btnCapGeo = new THREE.CylinderGeometry(rBtn * 0.92, rBtn * 0.98, 0.018 * S, 14);
  const btnConfigs = [
    ['claw_btn_drop', L.cabW * 0.02, matNeon],
    ['claw_btn_bonus', L.cabW * 0.14, matNeonAlt]
  ];
  for (const [bName, bx, bMat] of btnConfigs) {
    const collar = makeMesh(`${bName}_collar`, btnCollarGeo, matDark);
    collar.position.set(bx, deckTopY + 0.006 * S, joyZ);
    animGroup.add(collar);
    const cap = makeMesh(bName, btnCapGeo, bMat, false);
    cap.position.set(bx, deckTopY + 0.018 * S, joyZ);
    animGroup.add(cap);
  }
  btnCollarGeo.dispose();
  btnCapGeo.dispose();

  const ledBoxGeo = makeRoundedBox(0.16 * S, 0.058 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const ledBox = markNamedPart(makeMesh('claw_led_counter', ledBoxGeo, matDark));
  ledBox.position.set(L.cabW * 0.30, deckTopY + 0.022 * S, deckZ - 0.036 * S);
  ledBox.rotation.x = -0.32;
  animGroup.add(ledBox);
  ledBoxGeo.dispose();

  mountSurfaceDecal('claw_led_counter_decal', ledBox, matLedDecal, [0.142 * S, 0.044 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.004 * S, parent: ledBox
  });

  // 7. Showcase Display Chamber (Floor, Chute Collar, 4 Corner Pillars, LED Bars, Backplate, 3 Glass Panes)
  const deckFloorY = L.lowerTopY + 0.022 * S;
  const floorGeo = makeRoundedBox(L.cabW - L.pillarW * 1.6, 0.030 * S, L.cabD - L.pillarW * 1.6, 0.008 * S, 1, 2.5);
  const floorMesh = makeMesh('claw_showcase_floor', floorGeo, matTrim);
  floorMesh.position.set(0, deckFloorY, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const chuteCollarW = L.chuteW * 0.92;
  const chuteCollarD = 0.26 * S;
  const chuteCollarH = 0.16 * S;
  const chuteCollarX = L.chuteX;
  const chuteCollarZ = L.halfD - chuteCollarD * 0.5 - 0.055 * S;
  const chuteCollarGeo = makeRecessedPanel(chuteCollarW, chuteCollarH, chuteCollarD, 0.018 * S, chuteCollarH * 0.85, 0.006 * S, { upAxis: '+y' });
  const chuteCollar = markNamedPart(makeMesh('claw_prize_drop_chute', chuteCollarGeo, matDark));
  chuteCollar.position.set(chuteCollarX, deckFloorY + chuteCollarH * 0.5, chuteCollarZ);
  animGroup.add(chuteCollar);
  chuteCollarGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.showcaseH + 0.03 * S, L.pillarW, 0.012 * S, 2, smoothVal));
  const ledStripGeo = makeRoundedBox(0.014 * S, L.showcaseH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.halfW - L.pillarW * 0.5);
      const pz = sz * (L.halfD - L.pillarW * 0.5);
      const pillar = makeMesh(`claw_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matChrome);
      pillar.position.set(px, L.lowerTopY + L.showcaseH * 0.5, pz);
      animGroup.add(pillar);
    }
    const strip = makeMesh(`claw_led_strip_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matNeonAlt, false);
    strip.position.set(sx * (L.halfW - L.pillarW - 0.006 * S), L.lowerTopY + L.showcaseH * 0.5, L.halfD - L.pillarW - 0.006 * S);
    animGroup.add(strip);
  }
  pillarGeo.dispose();
  ledStripGeo.dispose();

  const backWallW = L.cabW - L.pillarW * 1.4;
  const backWallGeo = makeRoundedBox(backWallW, L.showcaseH + 0.01 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  const backWall = markNamedPart(makeMesh('claw_showcase_backwall', backWallGeo, matBody));
  backWall.position.set(0, L.lowerTopY + L.showcaseH * 0.5, -L.halfD + 0.022 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  mountSurfaceDecal('claw_backdrop_decal', backWall, matBackdropDecal, [backWallW - 0.04 * S, L.showcaseH - 0.06 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const frontGlassW = L.cabW - L.pillarW * 2.0 + 0.012 * S;
  const sideGlassD = L.cabD - L.pillarW * 2.0 + 0.012 * S;
  const frontGlassGeo = new THREE.BoxGeometry(frontGlassW, L.showcaseH - 0.01 * S, L.glassThick);
  const frontGlass = markNamedPart(makeMesh('claw_glass_front', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.lowerTopY + L.showcaseH * 0.5, L.halfD - L.pillarW * 0.5);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = new THREE.BoxGeometry(L.glassThick, L.showcaseH - 0.01 * S, sideGlassD);
  for (const sx of [-1, 1]) {
    const sGlass = makeMesh(`claw_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * (L.halfW - L.pillarW * 0.5), L.lowerTopY + L.showcaseH * 0.5, 0);
    animGroup.add(sGlass);
  }
  sideGlassGeo.dispose();

  // 8. Overhead Gantry Rails + Sliding Trolley (gantry_x_pivot) + 3-Prong Mechanical Claw (claw_drop_pivot)
  const rRail = 0.011 * S;
  for (const sz of [-1, 1]) {
    const railZ = sz * (L.halfD - L.pillarW - 0.055 * S);
    makeStrutBetween(
      `claw_gantry_rail_${sz > 0 ? 'f' : 'b'}`,
      [-L.halfW + L.pillarW * 0.6, L.gantryY, railZ],
      [L.halfW - L.pillarW * 0.6, L.gantryY, railZ],
      rRail, matChrome, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const gantryXPivot = markNamedPart(mountPivotAtLocal('gantry_x_pivot', animGroup, [0, L.gantryY, 0], {
    role: 'gantry_slide_x',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.gantryTravelX, L.gantryTravelX] },
    defaultOpenRatio: openAmount
  }));
  const gantryXOffset = makeOffsetGroup(gantryXPivot, 'gantry_x_offset', { rot: [0, 0, 0], pos: [L.gantryOffsetX, 0, 0] });

  const bridgeSpanZ = (L.halfD - L.pillarW - 0.055 * S) * 2;
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, bridgeSpanZ + 0.03 * S, 0.008 * S, 1, 2.5));
  const bridgeMesh = makeMesh('claw_gantry_bridge', bridgeGeo, matDark);
  bridgeMesh.position.set(0, -0.012 * S, 0);
  gantryXOffset.add(bridgeMesh);
  bridgeGeo.dispose();

  const trolleyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  const trolleyMesh = markNamedPart(makeMesh('claw_trolley_carriage', trolleyGeo, matChrome));
  trolleyMesh.position.set(0, -0.038 * S, 0.02 * S);
  gantryXOffset.add(trolleyMesh);
  trolleyGeo.dispose();

  const clawRestY = -0.14 * S;
  const clawDropPivot = markNamedPart(mountPivotAtLocal('claw_drop_pivot', gantryXOffset, [0, clawRestY, 0.02 * S], {
    role: 'claw_drop_y',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.clawMaxDrop, 0] },
    defaultOpenRatio: openAmount
  }));
  const clawDropOffset = makeOffsetGroup(clawDropPivot, 'claw_drop_offset', { rot: [0, 0, 0], pos: [0, -L.clawDropAmt, 0] });

  makeStrutBetween(
    'claw_winch_cable',
    [0, -0.058 * S, 0.02 * S],
    [0, clawRestY - L.clawDropAmt, 0.02 * S],
    0.006 * S, matDark, { embed: 0.012 * S, radialSeg: 8, parent: gantryXOffset }
  );

  const hubGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.030 * S, -0.036 * S],
    [0.036 * S, -0.010 * S],
    [0.026 * S, 0.034 * S],
    [0.018 * S, 0.048 * S],
    [0, 0.048 * S]
  ], lodSeg(14, 10));
  const hubMesh = markNamedPart(makeMesh('claw_servo_hub', hubGeo, matChrome));
  clawDropOffset.add(hubMesh);
  hubGeo.dispose();

  const rProng = 0.0085 * S;
  for (let pi = 0; pi < 3; pi++) {
    const ang = (pi * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const prongPts = [
      [ca * 0.022 * S, -0.022 * S, sa * 0.022 * S],
      [ca * 0.072 * S, -0.058 * S, sa * 0.072 * S],
      [ca * 0.088 * S, -0.118 * S, sa * 0.088 * S],
      [ca * 0.044 * S, -0.168 * S, sa * 0.044 * S]
    ];
    const prongGeo = makeTaperedTube(prongPts, [rProng * 1.15, rProng, rProng * 0.9, rProng * 0.72], 12, 8, { capEnds: true });
    const prongMesh = makeMesh(`claw_prong_${pi + 1}`, prongGeo, matChrome);
    clawDropOffset.add(prongMesh);
    prongGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tipMesh = makeMesh(`claw_prong_tip_${pi + 1}`, tipGeo, matNeon, false);
    tipMesh.position.set(ca * 0.044 * S, -0.168 * S, sa * 0.044 * S);
    clawDropOffset.add(tipMesh);
    tipGeo.dispose();
  }

  // 9. Stylized Vinyl Plushies & Capsules (hasPrizes Structure Knob)
  if (L.hasPrizes) {
    const prizeGroup = makeGroup('claw_prizes_group');
    animGroup.add(prizeGroup);
    const prizeMats = [matPlushA, matPlushB, matPlushC];
    const plushCoords = [
      [0.14 * L.cabW, 0.14 * S, 0, 1.00],
      [0.26 * L.cabW, -0.04 * S, 1, 0.96],
      [0.06 * L.cabW, -0.14 * S, 2, 1.04],
      [-0.18 * L.cabW, -0.14 * S, 0, 0.98],
      [0.24 * L.cabW, -0.19 * S, 2, 0.92],
      [0.02 * L.cabW, 0.06 * S, 1, 0.94]
    ];

    const rPlush = 0.066 * S;
    const plushBodyGeo = makeSmoothBlob(rPlush, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.95, seed: 11 });
    const earGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const eyeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (let idx = 0; idx < plushCoords.length; idx++) {
      const [px, pz, mIdx, sc] = plushCoords[idx];
      const pMat = prizeMats[mIdx % prizeMats.length];
      const plush = makeGroup(`claw_plush_${idx + 1}`);
      const py = deckFloorY + 0.015 * S + rPlush * 0.84 * sc + (idx === 5 ? 0.075 * S : 0);
      plush.position.set(px, py, pz);
      plush.rotation.set((rand() - 0.5) * 0.26, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.22);

      const body = makeMesh(`claw_plush_body_${idx + 1}`, plushBodyGeo, pMat);
      body.scale.setScalar(sc);
      plush.add(body);

      for (const sx of [-1, 1]) {
        const ear = makeMesh(`claw_plush_ear_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, earGeo, pMat);
        ear.position.set(sx * 0.044 * S * sc, 0.048 * S * sc, 0);
        ear.scale.setScalar(sc);
        plush.add(ear);

        const eye = makeMesh(`claw_plush_eye_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye, false);
        eye.position.set(sx * 0.022 * S * sc, 0.012 * S * sc, 0.056 * S * sc);
        plush.add(eye);
      }
      prizeGroup.add(plush);
    }
    plushBodyGeo.dispose();
    earGeo.dispose();
    eyeGeo.dispose();
  }

  // 10. Crown Marquee Header & Roof Hardware (Top-Down Polish)
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.headerH, L.cabD + 0.032 * S, 0.024 * S, 2, smoothVal));
  const headerMesh = markNamedPart(makeMesh('claw_marquee_header', headerGeo, matBody));
  headerMesh.position.set(0, L.showcaseTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const marqueeW = L.cabW - 0.06 * S;
  const marqueeH = L.headerH - 0.06 * S;
  const marqueeFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(marqueeW + 0.028 * S, marqueeH + 0.028 * S, 0.036 * S, 0.022 * S, 0.022 * S, 0.008 * S, { face: '+z' }));
  const marqueeFrame = markNamedPart(makeMesh('claw_marquee_frame', marqueeFrameGeo, matTrim));
  marqueeFrame.position.set(0, L.showcaseTopY + L.headerH * 0.5, L.halfD + 0.020 * S);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  const marqueeBackingGeo = makeRoundedBox(marqueeW - 0.02 * S, marqueeH - 0.02 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const marqueeBacking = makeMesh('claw_marquee_panel', marqueeBackingGeo, matDark, false);
  marqueeBacking.position.set(0, L.showcaseTopY + L.headerH * 0.5, L.halfD + 0.028 * S);
  animGroup.add(marqueeBacking);
  marqueeBackingGeo.dispose();

  mountSurfaceDecal('claw_marquee_decal', marqueeBacking, matMarqueeDecal, [marqueeW - 0.03 * S, marqueeH - 0.03 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const roofHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.52, 0.022 * S, L.cabD * 0.44, 0.008 * S, 1, 2.5));
  const roofHatch = makeMesh('claw_roof_hatch', roofHatchGeo, matDeck);
  roofHatch.position.set(0, L.roofY + 0.008 * S, -0.06 * S);
  animGroup.add(roofHatch);
  roofHatchGeo.dispose();

  const speakerGeo = new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.020 * S, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const spk = makeMesh(`claw_roof_speaker_${sx > 0 ? 'l' : 'r'}`, speakerGeo, matDark);
    spk.position.set(sx * (L.halfW - 0.14 * S), L.roofY + 0.008 * S, L.halfD - 0.16 * S);
    animGroup.add(spk);
  }
  speakerGeo.dispose();

  // 11. Optional Asymmetric Urban Neon Topper Sign (hasNeonTopper Structure Knob)
  if (L.hasNeonTopper) {
    const topperGroup = makeGroup('claw_neon_topper');
    animGroup.add(topperGroup);

    const signW = L.cabW * 0.58;
    const signH = 0.18 * S;
    const signX = L.cabW * 0.08;
    const signY = L.roofY + 0.16 * S;
    const signZ = L.halfD * 0.24;

    for (const sx of [-1, 1]) {
      const postX = signX + sx * signW * 0.34;
      makeStrutBetween(
        `claw_topper_post_${sx > 0 ? 'l' : 'r'}`,
        [postX, L.roofY - 0.01 * S, signZ],
        [postX, signY - signH * 0.42, signZ],
        0.014 * S, matChrome, { embed: 0.012 * S, radialSeg: 10, parent: topperGroup }
      );
    }

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.044 * S, 0.016 * S, 2, smoothVal));
    const signBoard = markNamedPart(makeMesh('claw_topper_board', signBoardGeo, matDark));
    signBoard.position.set(signX, signY, signZ);
    signBoard.rotation.z = -0.05;
    topperGroup.add(signBoard);
    signBoardGeo.dispose();

    const neonLoopPts = [
      [-signW * 0.44, -signH * 0.36, 0.026 * S],
      [signW * 0.44, -signH * 0.36, 0.026 * S],
      [signW * 0.44, signH * 0.36, 0.026 * S],
      [-signW * 0.44, signH * 0.36, 0.026 * S]
    ];
    const neonLoopGeo = makeTaperedTube(neonLoopPts, 0.011 * S, 24, 8, { closed: true });
    const neonLoop = makeMesh('claw_topper_neon_tube', neonLoopGeo, matNeon, false);
    signBoard.add(neonLoop);
    neonLoopGeo.dispose();

    const boltPts = [
      [-0.018 * S, 0.072 * S],
      [0.036 * S, 0.072 * S],
      [0.008 * S, 0.012 * S],
      [0.046 * S, 0.012 * S],
      [-0.028 * S, -0.076 * S],
      [-0.004 * S, -0.008 * S],
      [-0.044 * S, -0.008 * S]
    ];
    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const boltMesh = makeMesh('claw_topper_bolt_emblem', boltGeo, matNeonAlt, false);
    boltMesh.position.set(signX - signW * 0.42, signY + 0.04 * S, signZ + 0.026 * S);
    boltMesh.rotation.z = 0.14;
    topperGroup.add(boltMesh);
    boltGeo.dispose();
  }

  // 12. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.08 * L.cabW, deckFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.02 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', clawDropOffset, [0, -0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_claw_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.roofY * 0.5, 0],
    halfExtents: [L.halfW + 0.015 * S, L.roofY * 0.5, L.halfD + 0.015 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_claw_control_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, deckY, deckZ],
    halfExtents: [L.halfW - 0.02 * S, L.deckH * 0.55, L.deckD * 0.55],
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