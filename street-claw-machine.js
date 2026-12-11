// Asset: street_claw_machine | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Street-side arcade claw crane machine with glass showcase, plushie hoard, X-Y claw gantry,
// hinged prize chute door, illuminated marquee, and optional striped street weather canopy.

export const meta = {
  id: 'street_claw_machine',
  name: 'Street Claw Machine',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'interactive_arcade', 'openable_chute', 'customizable_colorway'],
  sceneTags: ['arcade', 'claw_machine', 'street', 'minigame', 'vending', 'plushie', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass prize deck for spawning custom plushies or capsule prizes',
    slot_1: 'Inside lower prize dispenser chute tray for dispensed reward pickups',
    top_stack: 'Top center of marquee roof for stacking promotional mascots or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sakura_arcade',
      options: ['sakura_arcade', 'cyber_tokyo', 'retro_mint']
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
      step: 0.02
    },
    hasStreetCanopy: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sakura Street Claw',
      values: {
        colorway: 'sakura_arcade',
        accentColor: '',
        cabinetWidth: 0.86,
        hasStreetCanopy: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Retro Mini',
      values: {
        colorway: 'retro_mint',
        accentColor: '',
        cabinetWidth: 0.72,
        hasStreetCanopy: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Festival Crane',
      values: {
        colorway: 'sakura_arcade',
        accentColor: '#FF9E2C',
        cabinetWidth: 1.02,
        hasStreetCanopy: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Cyber Neon Night',
      values: {
        colorway: 'cyber_tokyo',
        accentColor: '#00E5FF',
        cabinetWidth: 0.90,
        hasStreetCanopy: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Canopy-Free Mint',
      values: {
        colorway: 'retro_mint',
        accentColor: '#FF3B6B',
        cabinetWidth: 0.96,
        hasStreetCanopy: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'street_gachapon_bank',
    'neon_arcade_stool',
    'retro_token_changer',
    'street_vending_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sakura_arcade', 'cyber_tokyo', 'retro_mint'], 'sakura_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.04, 0.86);
  const hasStreetCanopy = options.hasStreetCanopy !== undefined ? Boolean(options.hasStreetCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasStreetCanopy, openAmount, nightMode, scale: scaleVal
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
    sakura_arcade: {
      body: '#F26B8A',
      trim: '#FFF6E5',
      dark: '#353B48',
      neon: '#00E5FF',
      awningA: '#FF6B8B',
      awningB: '#FFF6E5',
      plushA: '#FFD166',
      plushB: '#95E1D3',
      plushC: '#C8A2FF',
      btn: '#FF9E2C'
    },
    cyber_tokyo: {
      body: '#2C344E',
      trim: '#465272',
      dark: '#1F2433',
      neon: '#FF3B6B',
      awningA: '#232A40',
      awningB: '#00E5FF',
      plushA: '#FF6B9D',
      plushB: '#4ECDC4',
      plushC: '#FFE66D',
      btn: '#00E5FF'
    },
    retro_mint: {
      body: '#48B59B',
      trim: '#F7EFE1',
      dark: '#3A4548',
      neon: '#FF9E2C',
      awningA: '#E85D5D',
      awningB: '#F7EFE1',
      plushA: '#F4A261',
      plushB: '#E76F51',
      plushC: '#A8DADC',
      btn: '#E85D5D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sakura_arcade;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.74 * S;
  const footH = 0.045 * S;
  const baseH = 0.80 * S;
  const baseTopY = footH + baseH;
  const glassH = 0.82 * S;
  const glassTopY = baseTopY + glassH;
  const marqueeH = 0.25 * S;
  const roofY = glassTopY + marqueeH;
  const postW = 0.056 * S;
  const deckD = 0.20 * S;
  const deckH = 0.11 * S;
  const deckTopY = baseTopY - 0.015 * S;
  const chuteW = cabW * 0.34;
  const chuteH = 0.30 * S;
  const chuteCenterX = -cabW * 0.24;
  const chuteCenterY = footH + 0.32 * S;
  const gantryY = glassTopY - 0.065 * S;
  const gantryTravelX = cabW * 0.5 - postW - 0.11 * S;
  const clawDropMax = 0.34 * S;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

  const L = strictLayout({
    S, cabW, cabD, footH, baseH, baseTopY, glassH, glassTopY, marqueeH, roofY,
    postW, deckD, deckH, deckTopY, chuteW, chuteH, chuteCenterX, chuteCenterY,
    gantryY, gantryTravelX, clawDropMax, smooth, hasStreetCanopy
  });

  const matBody = makeMat('mat_claw_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_claw_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06
  });
  const matDark = makeMat('mat_claw_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_claw_chrome', 'metal_hardware', {
    color: '#C8D3DF', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_claw_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_claw_neon', 'emissive_core', {
    color: neonHex, roughness: 0.18, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matButton = makeMat('mat_claw_button', 'emissive_core', {
    color: pal.btn, roughness: 0.16, metalness: 0.08,
    emissive: pal.btn, emissiveIntensity: nightMode ? 1.10 : 0.16,
    dayEmissive: pal.btn, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.btn, nightEmissiveIntensity: 1.10
  });
  const matAwningA = makeMat('mat_claw_awning_a', 'cloth_accent', {
    color: pal.awningA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_claw_awning_b', 'cloth_accent', {
    color: pal.awningB, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPlushA = makeMat('mat_plush_a', 'cloth_accent', {
    color: pal.plushA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlushB = makeMat('mat_plush_b', 'cloth_accent', {
    color: pal.plushB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlushC = makeMat('mat_plush_c', 'cloth_accent', {
    color: pal.plushC, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_plush_eye', 'glass_clear', {
    color: '#1E2229', roughness: 0.10, metalness: 0.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1F3B');
    grad.addColorStop(0.5, '#3A1F5D');
    grad.addColorStop(1, '#1B1F3B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#00E5FF';
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.arc(38 + i * 86, 30, 6, 0, Math.PI * 2);
      ctx2d.arc(38 + i * 86, h - 30, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAW STAR', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STREET PRIZE ARCADE', w * 0.5, h * 0.74, w - 80);
  }, {
    width: 512, height: 160, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matBackdropDecal = makeCanvasDecal('mat_backdrop_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2B3252');
    grad.addColorStop(1, '#4A3F78');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 9; i++) {
      const ang = (i / 9) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.48);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w, h * 0.48 + Math.sin(ang) * h);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang + 0.22) * w, h * 0.48 + Math.sin(ang + 0.22) * h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WIN A PLUSH!', w * 0.5, 86, w - 48);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
  }, {
    width: 512, height: 512, roughness: 0.35, metalness: 0.04, transparent: false,
    emissive: '#D6E8FF', emissiveIntensity: nightMode ? 0.42 : 0.05,
    dayEmissive: '#D6E8FF', dayEmissiveIntensity: 0.05,
    nightEmissive: '#D6E8FF', nightEmissiveIntensity: 0.42
  });

  const matCoinDecal = makeCanvasDecal('mat_coin_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222834';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1 PLAY', w * 0.5, 58, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('INSERT COIN', w * 0.5, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.15, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C333D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OP-CLAW 100V', w * 0.5, 48, w - 32);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('SERVICE ACCESS PANEL', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sakura_arcade;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_claw_body) matByName.mat_claw_body.color.set(p.body);
    if (matByName.mat_claw_trim) matByName.mat_claw_trim.color.set(p.trim);
    if (matByName.mat_claw_dark) matByName.mat_claw_dark.color.set(p.dark);
    if (matByName.mat_claw_awning_a) matByName.mat_claw_awning_a.color.set(p.awningA);
    if (matByName.mat_claw_awning_b) matByName.mat_claw_awning_b.color.set(p.awningB);
    if (matByName.mat_plush_a) matByName.mat_plush_a.color.set(p.plushA);
    if (matByName.mat_plush_b) matByName.mat_plush_b.color.set(p.plushB);
    if (matByName.mat_plush_c) matByName.mat_plush_c.color.set(p.plushC);
    if (matByName.mat_claw_neon) {
      matByName.mat_claw_neon.color.set(nHex);
      setDayEmissive(matByName.mat_claw_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_claw_neon, nHex, 1.55);
    }
    if (matByName.mat_claw_button) {
      matByName.mat_claw_button.color.set(p.btn);
      setDayEmissive(matByName.mat_claw_button, p.btn, 0.16);
      setNightEmissive(matByName.mat_claw_button, p.btn, 1.10);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_backdrop_decal) {
      setDayEmissive(matByName.mat_backdrop_decal, '#D6E8FF', 0.05);
      setNightEmissive(matByName.mat_backdrop_decal, '#D6E8FF', 0.42);
    }
  });

  // 1. Leveling feet & recessed toe-kick base
  const rFoot = 0.048 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.45],
    [rFoot * 0.56, L.footH * 0.55], [rFoot * 0.56, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.04 * S, 0.07 * S, L.cabD - 0.04 * S, 0.012 * S, 2, L.smooth);
  const plinthMesh = makeMesh('cabinet_plinth', plinthGeo, matDark);
  plinthMesh.position.set(0, L.footH + 0.032 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet Body
  const baseGeo = makeRoundedBox(L.cabW, L.baseH, L.cabD, 0.024 * S, 2, L.smooth, 0.992);
  const baseMesh = markNamedPart(makeMesh('cabinet_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.042 * S, L.cabD + 0.018 * S, 0.010 * S, 2, L.smooth));
  const baseTrim = makeMesh('cabinet_mid_trim', baseTrimGeo, matTrim);
  baseTrim.position.set(0, L.baseTopY - 0.018 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // 3. Recessed Prize Chute Bay & Hinged Door (BLIND_SEALED_DOOR compliant)
  const chuteRecessD = 0.048 * S;
  const chuteHousingGeo = makeRecessedPanel(L.chuteW, L.chuteH, chuteRecessD, 0.028 * S, 0.034 * S, 0.008 * S, { face: '+z' });
  const chuteHousing = markNamedPart(makeMesh('prize_chute_housing', chuteHousingGeo, matTrim));
  chuteHousing.position.set(L.chuteCenterX, L.chuteCenterY, L.cabD * 0.5 + chuteRecessD * 0.5 - 0.008 * S);
  animGroup.add(chuteHousing);
  chuteHousingGeo.dispose();

  const chuteInteriorGeo = makeRoundedBox(L.chuteW - 0.062 * S, L.chuteH - 0.062 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const chuteInterior = makeMesh('prize_chute_interior', chuteInteriorGeo, matDark);
  chuteInterior.position.set(L.chuteCenterX, L.chuteCenterY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(chuteInterior);
  chuteInteriorGeo.dispose();

  const doorW = L.chuteW - 0.064 * S;
  const doorH = L.chuteH - 0.064 * S;
  const doorHingeX = L.chuteCenterX - doorW * 0.5;
  const doorHingeZ = L.cabD * 0.5 + chuteRecessD - 0.006 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.chuteCenterY, doorHingeZ], {
    role: 'chute_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.38, 0] });

  const flapGeo = makeRoundedBox(doorW, doorH, 0.014 * S, 0.005 * S, 1, 2.4);
  const flapMesh = markNamedPart(makeMesh('prize_chute_door', flapGeo, matGlass, false));
  flapMesh.position.set(doorW * 0.5, 0, 0.006 * S);
  doorOffset.add(flapMesh);
  flapGeo.dispose();

  const flapHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, doorH * 0.55, 0.018 * S, 0.005 * S, 1, 2.5));
  const flapHandle = makeMesh('prize_chute_handle', flapHandleGeo, matChrome);
  flapHandle.position.set(doorW - 0.022 * S, 0, 0.016 * S);
  doorOffset.add(flapHandle);
  flapHandleGeo.dispose();

  // 4. Front-Right Coin Acceptor Module
  const coinW = L.cabW * 0.28;
  const coinH = 0.26 * S;
  const coinX = L.cabW * 0.24;
  const coinY = L.footH + 0.34 * S;
  const coinBoxGeo = makeRecessedPanel(coinW, coinH, 0.036 * S, 0.020 * S, 0.020 * S, 0.006 * S, { face: '+z' });
  const coinBox = markNamedPart(makeMesh('coin_acceptor_box', coinBoxGeo, matDark));
  coinBox.position.set(coinX, coinY, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const coinSlot = makeMesh('coin_slot_bezel', coinSlotGeo, matChrome);
  coinSlot.position.set(coinX - coinW * 0.18, coinY + 0.025 * S, L.cabD * 0.5 + 0.026 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const rejectBtnGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.3);
  const rejectBtn = makeMesh('coin_reject_button', rejectBtnGeo, matButton, false);
  rejectBtn.position.set(coinX + coinW * 0.18, coinY + 0.025 * S, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(rejectBtn);
  rejectBtnGeo.dispose();

  mountSurfaceDecal('coin_instruction_decal', baseMesh, matCoinDecal, [coinW * 0.92, 0.10 * S], {
    face: '+z',
    offsetUV: [coinX, coinY - (L.footH + L.baseH * 0.5) + 0.21 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Protruding Arcade Control Deck, Joystick & Pushbuttons
  const deckGeo = makeRoundedBox(L.cabW * 0.94, L.deckH, L.deckD, 0.018 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckTopY - L.deckH * 0.5, L.cabD * 0.5 + L.deckD * 0.5 - 0.024 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.014 * S, L.deckD * 0.78, 0.006 * S, 1, 2.5));
  const deckPlate = makeMesh('control_deck_plate', deckPlateGeo, matChrome);
  deckPlate.position.set(0, L.deckTopY + 0.004 * S, L.cabD * 0.5 + L.deckD * 0.5 - 0.024 * S);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const deckNeonGeo = makeRoundedBox(L.cabW * 0.86, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const deckNeon = makeMesh('control_deck_led_strip', deckNeonGeo, matNeon, false);
  deckNeon.position.set(0, L.deckTopY - L.deckH * 0.5, L.cabD * 0.5 + L.deckD - 0.020 * S);
  animGroup.add(deckNeon);
  deckNeonGeo.dispose();

  // Joystick (lever_pivot)
  const joyX = -L.cabW * 0.16;
  const joyZ = L.cabD * 0.5 + L.deckD * 0.52 - 0.024 * S;
  const washerGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.010 * S], [0, 0.010 * S]], 14);
  const joyWasher = makeMesh('joystick_dust_washer', washerGeo, matDark);
  joyWasher.position.set(joyX, L.deckTopY + 0.008 * S, joyZ);
  animGroup.add(joyWasher);
  washerGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [joyX, L.deckTopY + 0.014 * S, joyZ], {
    role: 'arcade_joystick',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [openAmount * 0.28, 0, -openAmount * 0.22] });

  const shaftGeo = makeLatheProfile([[0, -0.01 * S], [0.009 * S, -0.01 * S], [0.009 * S, 0.072 * S], [0, 0.072 * S]], 10);
  const joyShaft = makeMesh('joystick_shaft', shaftGeo, matChrome);
  leverOffset.add(joyShaft);
  shaftGeo.dispose();

  const rBall = 0.028 * S;
  const joyBall = markNamedPart(makeMesh('joystick_ball_top', new THREE.SphereGeometry(rBall, 14, 10), matButton));
  joyBall.position.set(0, 0.088 * S, 0);
  leverOffset.add(joyBall);

  // Two convex arcade buttons
  const btnCollarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.014 * S], [0, 0.014 * S]], 14);
  const btnCapGeo = makeLatheProfile([[0, 0.010 * S], [0.024 * S, 0.010 * S], [0.022 * S, 0.024 * S], [0.012 * S, 0.028 * S], [0, 0.029 * S]], 14);
  for (const [bIdx, bx, bz] of [[1, L.cabW * 0.10, joyZ + 0.008 * S], [2, L.cabW * 0.22, joyZ - 0.010 * S]]) {
    const collar = makeMesh(`arcade_btn_collar_${bIdx}`, btnCollarGeo, matDark);
    collar.position.set(bx, L.deckTopY + 0.008 * S, bz);
    animGroup.add(collar);
    const cap = makeMesh(`arcade_btn_cap_${bIdx}`, btnCapGeo, bIdx === 1 ? matButton : matNeon, false);
    cap.position.set(bx, L.deckTopY + 0.008 * S, bz);
    animGroup.add(cap);
  }
  btnCollarGeo.dispose();
  btnCapGeo.dispose();

  // 6. Glass Showcase Frame, Corner Posts, Interior Floor & Rear Backboard
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.glassH + 0.032 * S, L.postW, 0.012 * S, 2, L.smooth));
  const ledStripGeo = makeRoundedBox(0.014 * S, L.glassH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`showcase_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
      post.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.baseTopY + L.glassH * 0.5, sz * (L.cabD * 0.5 - L.postW * 0.5));
      animGroup.add(post);
    }
    const frontLed = makeMesh(`showcase_led_strip_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matNeon, false);
    frontLed.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.baseTopY + L.glassH * 0.5, L.cabD * 0.5 - 0.002 * S);
    animGroup.add(frontLed);
  }
  postGeo.dispose();
  ledStripGeo.dispose();

  const innerW = L.cabW - L.postW * 2;
  const innerD = L.cabD - L.postW * 2;
  const prizeDeckGeo = makeRoundedBox(innerW + 0.02 * S, 0.032 * S, innerD + 0.02 * S, 0.008 * S, 1, 2.4);
  const prizeDeck = makeMesh('showcase_prize_deck', prizeDeckGeo, matTrim);
  prizeDeck.position.set(0, L.baseTopY + 0.016 * S, 0);
  animGroup.add(prizeDeck);
  prizeDeckGeo.dispose();

  // Rear solid cabinet wall + vibrant interior backdrop
  const rearWallGeo = makeRoundedBox(L.cabW - 0.012 * S, L.glassH + 0.02 * S, 0.048 * S, 0.012 * S, 2, L.smooth);
  const rearWall = markNamedPart(makeMesh('showcase_rear_wall', rearWallGeo, matBody));
  rearWall.position.set(0, L.baseTopY + L.glassH * 0.5, -L.cabD * 0.5 + 0.024 * S);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  mountSurfaceDecal('showcase_backdrop_decal', rearWall, matBackdropDecal, [innerW * 0.94, L.glassH * 0.88], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // Interior drop chute acrylic walls (front-left corner)
  const chuteWallH = 0.24 * S;
  const chuteBoxW = L.chuteW * 0.88;
  const chuteBoxD = 0.24 * S;
  const chuteWallGeoX = makeRoundedBox(0.014 * S, chuteWallH, chuteBoxD, 0.004 * S, 1, 2.2);
  const chuteWallX = makeMesh('interior_chute_wall_x', chuteWallGeoX, matGlass, false);
  chuteWallX.position.set(L.chuteCenterX + chuteBoxW * 0.5, L.baseTopY + 0.028 * S + chuteWallH * 0.5, L.cabD * 0.5 - L.postW - chuteBoxD * 0.5);
  animGroup.add(chuteWallX);
  chuteWallGeoX.dispose();

  const chuteWallGeoZ = makeRoundedBox(chuteBoxW, chuteWallH, 0.014 * S, 0.004 * S, 1, 2.2);
  const chuteWallZ = makeMesh('interior_chute_wall_z', chuteWallGeoZ, matGlass, false);
  chuteWallZ.position.set(L.chuteCenterX, L.baseTopY + 0.028 * S + chuteWallH * 0.5, L.cabD * 0.5 - L.postW - chuteBoxD);
  animGroup.add(chuteWallZ);
  chuteWallGeoZ.dispose();

  const chuteRimGeo = makeRoundedBox(chuteBoxW + 0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const chuteRim = makeMesh('interior_chute_rim', chuteRimGeo, matNeon, false);
  chuteRim.position.set(L.chuteCenterX, L.baseTopY + 0.028 * S + chuteWallH, L.cabD * 0.5 - L.postW - chuteBoxD);
  animGroup.add(chuteRim);
  chuteRimGeo.dispose();

  // 7. Interior Plushie Hoard & Gachapon Capsules (analytically spaced clear of chute & glass)
  const rPlush = 0.068 * S;
  const plushBodyGeo = makeSmoothBlob(rPlush, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 1.12, scaleZ: 0.92, seed: 11 });
  const plushEarGeo = new THREE.SphereGeometry(rPlush * 0.36, 8, 6);
  const plushEyeGeo = new THREE.SphereGeometry(rPlush * 0.13, 6, 6);
  const plushSpecs = [
    { x: 0.14, y: 0.072, z: 0.10, ry: -0.35, mat: matPlushA },
    { x: 0.19, y: 0.072, z: -0.09, ry: 0.52, mat: matPlushB },
    { x: 0.01, y: 0.072, z: -0.11, ry: 0.18, mat: matPlushC },
    { x: -0.18, y: 0.072, z: -0.12, ry: 0.72, mat: matPlushA },
    { x: 0.08, y: 0.175, z: -0.02, ry: -0.62, mat: matPlushB },
    { x: -0.07, y: 0.168, z: -0.13, ry: 0.25, mat: matPlushC }
  ];
  for (let i = 0; i < plushSpecs.length; i++) {
    const ps = plushSpecs[i];
    const px = clamp(ps.x * S, -innerW * 0.36, innerW * 0.36, ps.x * S);
    const pz = ps.z * S;
    const py = L.baseTopY + 0.028 * S + ps.y * S;
    const pGroup = new THREE.Group();
    pGroup.name = `plush_prize_${i + 1}`;
    pGroup.position.set(px, py, pz);
    pGroup.rotation.set((rand() - 0.5) * 0.16, ps.ry, (rand() - 0.5) * 0.16);

    const body = makeMesh(`plush_body_${i + 1}`, plushBodyGeo, ps.mat);
    pGroup.add(body);
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`plush_ear_${i + 1}_${sx > 0 ? 'l' : 'r'}`, plushEarGeo, ps.mat);
      ear.position.set(sx * rPlush * 0.62, rPlush * 0.88, 0);
      pGroup.add(ear);
      const eye = makeMesh(`plush_eye_${i + 1}_${sx > 0 ? 'l' : 'r'}`, plushEyeGeo, matEye, false);
      eye.position.set(sx * rPlush * 0.34, rPlush * 0.22, rPlush * 0.84);
      pGroup.add(eye);
    }
    animGroup.add(pGroup);
  }
  plushBodyGeo.dispose();
  plushEarGeo.dispose();
  plushEyeGeo.dispose();

  const rCapsule = 0.038 * S;
  const capGeo = new THREE.SphereGeometry(rCapsule, 10, 8);
  const capsuleCoords = [
    [0.24, 0.038, 0.17, matNeon],
    [0.03, 0.038, 0.19, matButton],
    [-0.14, 0.038, -0.22, matPlushB],
    [0.23, 0.038, -0.21, matPlushA]
  ];
  for (let i = 0; i < capsuleCoords.length; i++) {
    const [cx, cy, cz, cMat] = capsuleCoords[i];
    const cap = makeMesh(`prize_capsule_${i + 1}`, capGeo, cMat);
    cap.position.set(clamp(cx * S, -innerW * 0.38, innerW * 0.38, cx * S), L.baseTopY + 0.028 * S + cy * S, cz * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 8. Overhead Gantry Rails, Carriage (gantry_pivot) & 3-Prong Mechanical Claw (claw_drop_pivot)
  for (const [rIdx, rz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    makeStrutBetween(`gantry_rail_${rIdx}`,
      [-L.cabW * 0.5 + L.postW * 0.5, L.gantryY, rz],
      [L.cabW * 0.5 - L.postW * 0.5, L.gantryY, rz],
      0.011 * S, matChrome, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const gantryPivot = markNamedPart(mountPivotAtLocal('gantry_pivot', animGroup, [0, L.gantryY, 0], {
    role: 'gantry_x_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.gantryTravelX, L.gantryTravelX] }
  }));
  const gantryOffset = makeOffsetGroup(gantryPivot, 'gantry_slide_offset', [0, 0, 0], [openAmount * L.gantryTravelX * 0.48, 0, 0]);

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.19 * S, 0.010 * S, 1, 2.5));
  const carriageMesh = markNamedPart(makeMesh('gantry_carriage', carriageGeo, matDark));
  gantryOffset.add(carriageMesh);
  carriageGeo.dispose();

  const clawDropPivot = markNamedPart(mountPivotAtLocal('claw_drop_pivot', gantryOffset, [0, -0.028 * S, 0], {
    role: 'claw_winch_drop',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.clawDropMax, 0] }
  }));
  const dropDist = 0.12 * S + openAmount * (L.clawDropMax - 0.12 * S);
  const clawOffset = makeOffsetGroup(clawDropPivot, 'claw_drop_offset', [0, 0, 0], [0, -dropDist, 0]);

  const rCable = 0.005 * S;
  const cableGeo = new THREE.CylinderGeometry(rCable, rCable, dropDist + 0.03 * S, 8);
  const cableMesh = makeMesh('claw_winch_cable', cableGeo, matDark);
  cableMesh.position.set(0, dropDist * 0.5 + 0.015 * S, 0);
  clawOffset.add(cableMesh);
  cableGeo.dispose();

  const clawHubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.026 * S, -0.055 * S], [0.038 * S, -0.032 * S],
    [0.034 * S, 0.025 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]
  ], 14);
  const clawHub = markNamedPart(makeMesh('claw_actuator_hub', clawHubGeo, matChrome));
  clawOffset.add(clawHub);
  clawHubGeo.dispose();

  const prongPts = [
    [0.018 * S, -0.042 * S, 0],
    [0.072 * S, -0.095 * S, 0],
    [0.082 * S, -0.155 * S, 0],
    [0.044 * S, -0.205 * S, 0]
  ];
  const prongGeo = makeTaperedTube(prongPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S], 12, 8);
  const tipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let p = 0; p < 3; p++) {
    const pAng = (p * Math.PI * 2) / 3;
    const prongGroup = new THREE.Group();
    prongGroup.rotation.y = pAng;
    const prong = makeMesh(`claw_prong_${p + 1}`, prongGeo, matChrome);
    prongGroup.add(prong);
    const tip = makeMesh(`claw_prong_tip_${p + 1}`, tipGeo, matDark);
    tip.position.set(0.044 * S, -0.205 * S, 0);
    prongGroup.add(tip);
    clawOffset.add(prongGroup);
  }
  prongGeo.dispose();
  tipGeo.dispose();

  // 9. Clear Glass Showcase Panels (Front, Left, Right)
  const glassThick = 0.010 * S;
  const frontGlassGeo = makeRoundedBox(innerW + 0.012 * S, L.glassH - 0.012 * S, glassThick, 0.002 * S, 1, 2.0);
  const frontGlass = markNamedPart(makeMesh('showcase_glass_front', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.baseTopY + L.glassH * 0.5, L.cabD * 0.5 - L.postW * 0.5);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = makeRoundedBox(glassThick, L.glassH - 0.012 * S, innerD + 0.012 * S, 0.002 * S, 1, 2.0);
  for (const sx of [-1, 1]) {
    const sideGlass = makeMesh(`showcase_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sideGlass.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.baseTopY + L.glassH * 0.5, 0);
    animGroup.add(sideGlass);
  }
  sideGlassGeo.dispose();

  // 10. Illuminated Marquee Header & Top-Down Roof Detail
  const marqueeGeo = makeRoundedBox(L.cabW + 0.016 * S, L.marqueeH, L.cabD + 0.016 * S, 0.022 * S, 2, L.smooth);
  const marqueeMesh = markNamedPart(makeMesh('marquee_header', marqueeGeo, matBody));
  marqueeMesh.position.set(0, L.glassTopY + L.marqueeH * 0.5, 0);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const lightboxW = L.cabW - 0.08 * S;
  const lightboxH = L.marqueeH - 0.065 * S;
  const lightboxGeo = makeRecessedPanel(lightboxW, lightboxH, 0.032 * S, 0.018 * S, 0.018 * S, 0.006 * S, { face: '+z' });
  const lightbox = makeMesh('marquee_lightbox_frame', lightboxGeo, matTrim);
  lightbox.position.set(0, L.glassTopY + L.marqueeH * 0.5, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(lightbox);
  lightboxGeo.dispose();

  mountSurfaceDecal('marquee_front_sign', lightbox, matMarqueeDecal, [lightboxW - 0.032 * S, lightboxH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Roof cooling vent hatch (top-down polish)
  const roofVentGeo = makeRecessedPanel(L.cabW * 0.42, 0.032 * S, L.cabD * 0.36, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const roofVent = makeMesh('roof_cooling_vent', roofVentGeo, matDark);
  roofVent.position.set(0, L.roofY + 0.012 * S, -0.06 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // 11. Back-3/4 Polish (Service Grille, Serial Plate, Coiled Power Cable)
  const rearVentW = L.cabW * 0.52;
  const rearVentH = 0.28 * S;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.028 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '-z' });
  const rearVent = makeMesh('rear_service_vent', rearVentGeo, matDark);
  rearVent.position.set(0, L.footH + 0.34 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(rearVentW - 0.056 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`rear_vent_louver_${lv + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.footH + 0.26 * S + lv * 0.052 * S, -L.cabD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.32;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', baseMesh, matRearPlate, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const cablePts = [
    [L.cabW * 0.28, L.footH + 0.22 * S, -L.cabD * 0.5],
    [L.cabW * 0.32, L.footH + 0.16 * S, -L.cabD * 0.5 - 0.036 * S],
    [L.cabW * 0.24, L.footH + 0.11 * S, -L.cabD * 0.5 - 0.038 * S],
    [L.cabW * 0.28, L.footH + 0.05 * S, -L.cabD * 0.5 - 0.020 * S]
  ];
  const powerCableGeo = makeTaperedTube(cablePts, 0.010 * S, 14, 8);
  const powerCable = makeMesh('rear_power_cable', powerCableGeo, matDark);
  animGroup.add(powerCable);
  powerCableGeo.dispose();

  // 12. Optional Street Canopy, Side Token Box & Asymmetric Mascot Topper
  if (L.hasStreetCanopy) {
    const stripeCount = 6;
    const awningTotalW = L.cabW + 0.06 * S;
    const stripeW = awningTotalW / stripeCount;
    const awningProfile = [
      [0, 0.08 * S],
      [0.32 * S, -0.07 * S],
      [0.32 * S, -0.145 * S],
      [0.27 * S, -0.135 * S],
      [0.27 * S, -0.085 * S],
      [0, 0.04 * S]
    ];
    const stripeGeo = makeBeveledExtrude(awningProfile, stripeW - 0.004 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    for (let st = 0; st < stripeCount; st++) {
      const sx = -awningTotalW * 0.5 + (st + 0.5) * stripeW;
      const stripe = makeMesh(`street_awning_stripe_${st + 1}`, stripeGeo, st % 2 === 0 ? matAwningA : matAwningB);
      stripe.position.set(sx, L.roofY - 0.025 * S, L.cabD * 0.5 - 0.005 * S);
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`awning_support_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.cabW * 0.5 - 0.02 * S), L.glassTopY + 0.04 * S, L.cabD * 0.5 - 0.01 * S],
        [sx * (L.cabW * 0.5 - 0.02 * S), L.roofY - 0.105 * S, L.cabD * 0.5 + 0.25 * S],
        0.009 * S, matChrome, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Hero Asymmetry: Side-mounted compact token/bill changer on +X flank
    const changerW = 0.12 * S;
    const changerH = 0.34 * S;
    const changerD = 0.24 * S;
    const changerGeo = bakeConvexEdgeHighlight(makeRoundedBox(changerW, changerH, changerD, 0.016 * S, 2, L.smooth));
    const changer = markNamedPart(makeMesh('side_token_changer', changerGeo, matTrim));
    changer.position.set(L.cabW * 0.5 + changerW * 0.5 - 0.014 * S, L.baseTopY - 0.24 * S, 0.08 * S);
    animGroup.add(changer);
    changerGeo.dispose();

    const changerSlotGeo = makeRoundedBox(0.020 * S, 0.06 * S, 0.08 * S, 0.005 * S, 1, 2.2);
    const changerSlot = makeMesh('side_token_tray', changerSlotGeo, matDark);
    changerSlot.position.set(L.cabW * 0.5 + changerW - 0.012 * S, L.baseTopY - 0.32 * S, 0.08 * S);
    animGroup.add(changerSlot);
    changerSlotGeo.dispose();

    // Hero Asymmetry: Tilted star signifier topper on top-left corner (-X)
    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
      const rStar = k % 2 === 0 ? 0.115 * S : 0.052 * S;
      starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const starTopper = markNamedPart(makeMesh('roof_star_topper', starGeo, matNeon, false));
    starTopper.position.set(-L.cabW * 0.32, L.roofY + 0.115 * S, 0.10 * S);
    starTopper.rotation.set(0, 0.18, 0.14);
    animGroup.add(starTopper);
    starGeo.dispose();

    makeStrutBetween('roof_star_post',
      [-L.cabW * 0.32, L.roofY - 0.01 * S, 0.10 * S],
      [-L.cabW * 0.32, L.roofY + 0.065 * S, 0.10 * S],
      0.014 * S, matChrome, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 13. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.06 * S, L.baseTopY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.chuteCenterX, L.chuteCenterY - L.chuteH * 0.25, L.cabD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_claw_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.roofY * 0.5, 0],
    halfExtents: [L.cabW * 0.5 + (L.hasStreetCanopy ? 0.055 * S : 0.01 * S), L.roofY * 0.5, L.cabD * 0.5 + 0.015 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_control_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY - L.deckH * 0.5, L.cabD * 0.5 + L.deckD * 0.5 - 0.02 * S],
    halfExtents: [L.cabW * 0.47, L.deckH * 0.5 + 0.04 * S, L.deckD * 0.5],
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