// Asset: coin_pusher_arcade | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright arcade coin pusher cabinet with prismatic sliding pusher shelf, hinged prize chute flap,
// side drop lever, multi-layered coin cascade, recessed showcase glass, and day/night marquee lighting.

export const meta = {
  id: 'coin_pusher_arcade',
  name: 'Coin Pusher Arcade',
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
  affordances: ['placeable_floor', 'interactive_arcade', 'sliding_pusher', 'customizable_colorway'],
  sceneTags: ['arcade', 'coin_pusher', 'retro', 'cabinet', 'minigame', 'carnival', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of reciprocating coin pusher shelf for bonus tokens or prize capsules',
    slot_1: 'Lower prize-dispensing trough for dropped coins or small reward pickups',
    top_stack: 'Upper cabinet crown platform for stacking plushies, trophies, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'cyber_neon', 'royal_casino']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasJackpotTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pusherSlide: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Pusher',
      values: {
        colorway: 'classic_carnival',
        accentColor: '',
        cabinetWidth: 0.88,
        scale: 1.0,
        hasJackpotTopper: true,
        pusherSlide: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Casino Unit',
      values: {
        colorway: 'royal_casino',
        accentColor: '',
        cabinetWidth: 0.72,
        scale: 0.82,
        hasJackpotTopper: false,
        pusherSlide: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Jackpot Cabinet',
      values: {
        colorway: 'royal_casino',
        accentColor: '#FF9E2C',
        cabinetWidth: 1.08,
        scale: 1.18,
        hasJackpotTopper: true,
        pusherSlide: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Cyber Neon Night Mode',
      values: {
        colorway: 'cyber_neon',
        accentColor: '#00E5FF',
        cabinetWidth: 0.92,
        scale: 1.0,
        hasJackpotTopper: true,
        pusherSlide: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Pusher',
      values: {
        colorway: 'cyber_neon',
        accentColor: '#FF3B6B',
        cabinetWidth: 1.00,
        scale: 0.95,
        hasJackpotTopper: false,
        pusherSlide: 1.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'retro_claw_machine',
    'arcade_token_changer',
    'neon_prize_counter',
    'classic_arcade_stool'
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
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'cyber_neon', 'royal_casino'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.08, 0.88);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);
  const hasJackpotTopper = options.hasJackpotTopper !== undefined ? Boolean(options.hasJackpotTopper) : true;
  const pusherSlide = clamp(options.pusherSlide, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, scale: scaleVal, hasJackpotTopper, pusherSlide, nightMode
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
    classic_carnival: {
      body: '#C93B4B',
      cheek: '#2F6FD6',
      trim: '#2D3440',
      chrome: '#C8D2DC',
      gold: '#F2B83B',
      deck: '#263849',
      glow: '#FF9E2C',
      glowAlt: '#00E5FF',
      marqueeBg: '#1B1F3B',
      marqueeTitle: 'GOLDEN CASCADE'
    },
    cyber_neon: {
      body: '#2C3147',
      cheek: '#1F2335',
      trim: '#161A26',
      chrome: '#B8C4D0',
      gold: '#FFCA3A',
      deck: '#1A2436',
      glow: '#00E5FF',
      glowAlt: '#FF3B6B',
      marqueeBg: '#0E1328',
      marqueeTitle: 'NEON JACKPOT'
    },
    royal_casino: {
      body: '#255942',
      cheek: '#6E2B38',
      trim: '#2B2420',
      chrome: '#D9B15F',
      gold: '#F5C443',
      deck: '#1D4232',
      glow: '#FFCA3A',
      glowAlt: '#FF3B6B',
      marqueeBg: '#2A1219',
      marqueeTitle: 'ROYAL MINT 777'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.74 * S;
  const footH = 0.042 * S;
  const plinthH = 0.088 * S;
  const lowerH = 0.72 * S;
  const apronH = 0.13 * S;
  const deckY = footH + plinthH + lowerH;
  const playfieldY = deckY + apronH;
  const chamberH = 0.66 * S;
  const marqueeBotY = playfieldY + chamberH;
  const marqueeH = 0.27 * S;
  const roofY = marqueeBotY + marqueeH;
  const wallT = 0.052 * S;
  const innerW = cabW - wallT * 2;
  const innerD = cabD - wallT * 1.4;
  const frontZ = cabD * 0.5;
  const rearZ = -cabD * 0.5;
  const apronD = 0.17 * S;
  const pusherW = innerW - 0.036 * S;
  const pusherH = 0.072 * S;
  const pusherD = 0.25 * S;
  const pusherY = playfieldY + 0.072 * S;
  const pusherHomeZ = rearZ + wallT + pusherD * 0.5 + 0.025 * S;
  const pusherStroke = 0.14 * S;
  const rCoin = 0.024 * S;
  const coinH = 0.006 * S;
  const rPeg = 0.011 * S;
  const rBulb = 0.017 * S;
  const rFoot = 0.034 * S;
  const rKnob = 0.032 * S;
  const rBeacon = 0.064 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, apronH,
    deckY, playfieldY, chamberH, marqueeBotY, marqueeH, roofY,
    wallT, innerW, innerD, frontZ, rearZ, apronD,
    pusherW, pusherH, pusherD, pusherY, pusherHomeZ, pusherStroke,
    rCoin, coinH, rPeg, rBulb, rFoot, rKnob, rBeacon,
    hasJackpotTopper
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matCheek = makeMat('mat_cab_cheek', 'primary_surface', {
    color: pal.cheek, roughness: 0.48, metalness: 0.05, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.08, microTexture: true, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_playfield_deck', 'cloth_accent', {
    color: pal.deck, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matChrome = makeMat('mat_cab_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_arcade_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_showcase_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matGlow = makeMat('mat_arcade_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowAlt = makeMat('mat_arcade_glow_alt', 'emissive_core', {
    color: pal.glowAlt, roughness: 0.16, metalness: 0.12,
    emissive: pal.glowAlt, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.glowAlt, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glowAlt, nightEmissiveIntensity: 1.25
  });

  const matMarquee = makeCanvasDecal('mat_arcade_marquee', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.marqueeBg);
    grad.addColorStop(0.5, '#2A1D4A');
    grad.addColorStop(1, pal.marqueeBg);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.gold;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = glowHex;
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pal.marqueeTitle, w * 0.5, h * 0.44, w - 72);
    ctx.fillStyle = pal.gold;
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('INSERT COIN  •  BONUS x2', w * 0.5, h * 0.76, w - 80);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matBackboard = makeCanvasDecal('mat_arcade_backboard', (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1C2240');
    bg.addColorStop(1, '#0F1528');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#F2B83B';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = 'rgba(242,184,59,0.16)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.18);
      ctx.lineTo(w * (0.05 + i * 0.18), h);
      ctx.lineTo(w * (0.14 + i * 0.18), h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#FFCA3A';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JACKPOT 500', w * 0.5, h * 0.22, w - 64);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('DROP ZONE  ▼  PUSH TO WIN', w * 0.5, h * 0.86, w - 64);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.36, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
  });

  const matServicePlate = makeCanvasDecal('mat_service_plate', (ctx, w, h) => {
    ctx.fillStyle = '#2A2F38';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#FFCA3A';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ARCADE UNIT CP-09', w * 0.5, h * 0.36, w - 40);
    ctx.fillStyle = '#DCE4EE';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('240V AC  •  AUTHORIZED SERVICE', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_cheek) matByName.mat_cab_cheek.color.set(p.cheek);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_playfield_deck) matByName.mat_playfield_deck.color.set(p.deck);
    if (matByName.mat_cab_chrome) matByName.mat_cab_chrome.color.set(p.chrome);
    if (matByName.mat_arcade_gold) matByName.mat_arcade_gold.color.set(p.gold);
    if (matByName.mat_arcade_glow) {
      matByName.mat_arcade_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcade_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_arcade_glow, gHex, 1.45);
    }
    if (matByName.mat_arcade_glow_alt) {
      matByName.mat_arcade_glow_alt.color.set(p.glowAlt);
      setDayEmissive(matByName.mat_arcade_glow_alt, p.glowAlt, 0.22);
      setNightEmissive(matByName.mat_arcade_glow_alt, p.glowAlt, 1.25);
    }
    if (matByName.mat_arcade_marquee) {
      setDayEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 0.92);
    }
    if (matByName.mat_arcade_backboard) {
      setDayEmissive(matByName.mat_arcade_backboard, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_arcade_backboard, '#FFFFFF', 0.55);
    }
  });

  // 1. Base Leveling Feet & Kickplate Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.62, L.footH * 0.62],
    [L.rFoot * 0.62, L.footH + 0.015 * S],
    [0, L.footH + 0.015 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.40), 0, sz * (L.cabD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, L.plinthH, L.cabD * 0.94, 0.016 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('cab_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Pedestal Cabinet, Side Cheeks & Recessed Prize Trough
  const lowerBodyGeo = makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.022 * S, 2, smoothVal, 1.02);
  const lowerBody = markNamedPart(makeMesh('cab_lower_body', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.footH + L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lowerH * 0.88, L.cabD * 0.86, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`cab_lower_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCheek);
    cheek.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.footH + L.plinthH + L.lowerH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Front Coin Service Door (Upper Lower-Body)
  const svcW = L.cabW * 0.44;
  const svcH = L.lowerH * 0.34;
  const svcGeo = makeRecessedPanel(svcW, svcH, 0.036 * S, 0.026 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const svcDoor = markNamedPart(makeMesh('cab_service_door', svcGeo, matTrim));
  svcDoor.position.set(0, L.deckY - svcH * 0.5 - 0.045 * S, L.frontZ + 0.016 * S);
  animGroup.add(svcDoor);
  svcGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10);
  const lockCyl = makeMesh('cab_service_lock', lockCylGeo, matChrome);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(svcW * 0.28, L.deckY - svcH * 0.5 - 0.045 * S, L.frontZ + 0.026 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const coinReturnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const coinReturn = makeMesh('cab_coin_return_bezel', coinReturnGeo, matChrome);
  coinReturn.position.set(-svcW * 0.22, L.deckY - svcH * 0.5 - 0.045 * S, L.frontZ + 0.024 * S);
  animGroup.add(coinReturn);
  coinReturnGeo.dispose();

  // Lower Recessed Prize-Dispensing Trough (Forward Stepped Housing with True Cavity)
  const trayW = L.cabW * 0.64;
  const trayH = 0.22 * S;
  const trayD = 0.14 * S;
  const trayY = L.footH + L.plinthH + 0.065 * S + trayH * 0.5;
  const trayZ = L.frontZ + trayD * 0.5 - 0.012 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.028 * S, trayD * 0.74, 0.010 * S, { face: '+z' });
  const prizeTray = markNamedPart(makeMesh('cab_prize_tray', trayGeo, matTrim));
  prizeTray.position.set(0, trayY, trayZ);
  animGroup.add(prizeTray);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.018 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const trayLip = makeMesh('cab_prize_tray_lip', trayLipGeo, matChrome);
  trayLip.position.set(0, trayY - trayH * 0.5 + 0.012 * S, trayZ + trayD * 0.5 + 0.006 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  // Hinged Prize Chute Flap (`door_prize_pivot`, opens inward/outward cleanly inside recessed tray)
  const prizePivot = markNamedPart(mountPivotAtLocal(
    'door_prize_pivot',
    animGroup,
    [0, trayY + trayH * 0.5 - 0.032 * S, trayZ + trayD * 0.5 - 0.028 * S],
    {
      role: 'prize_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: 0.0
    }
  ));
  const flapW = trayW - 0.072 * S;
  const flapH = trayH * 0.56;
  const flapGeo = makeRoundedBox(flapW, flapH, 0.014 * S, 0.004 * S, 1, 2.6);
  const flapMesh = markNamedPart(makeMesh('cab_prize_flap', flapGeo, matGlass, false));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  prizePivot.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW * 0.92, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const flapBar = makeMesh('cab_prize_flap_bar', flapBarGeo, matChrome);
  flapBar.position.set(0, -flapH + 0.012 * S, 0.006 * S);
  prizePivot.add(flapBar);
  flapBarGeo.dispose();

  // 3. Control Apron Deck, Coin Drop Chutes & Arcade Buttons
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.apronH, L.cabD + L.apronD, 0.024 * S, 2, smoothVal));
  const apronMesh = markNamedPart(makeMesh('cab_control_apron', apronGeo, matCheek));
  apronMesh.position.set(0, L.deckY + L.apronH * 0.5, L.apronD * 0.5);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const bumperTubeGeo = makeTaperedTube([
    [-L.cabW * 0.49, L.deckY + L.apronH * 0.52, L.frontZ + L.apronD + 0.004 * S],
    [0, L.deckY + L.apronH * 0.52, L.frontZ + L.apronD + 0.014 * S],
    [L.cabW * 0.49, L.deckY + L.apronH * 0.52, L.frontZ + L.apronD + 0.004 * S]
  ], 0.016 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
  const apronBumper = makeMesh('cab_apron_bumper', bumperTubeGeo, matChrome);
  animGroup.add(apronBumper);
  bumperTubeGeo.dispose();

  const btnRingGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.022 * S, 12);
  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.020 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 12);
  for (const [bIdx, bx, matCap] of [
    ['l', -L.cabW * 0.24, matGlow],
    ['c', 0, matGlowAlt],
    ['r', L.cabW * 0.24, matGlow]
  ]) {
    const bz = L.frontZ + L.apronD * 0.54;
    const ring = makeMesh(`arcade_btn_bezel_${bIdx}`, btnRingGeo, matTrim);
    ring.position.set(bx, L.playfieldY + 0.008 * S, bz);
    animGroup.add(ring);
    const cap = makeMesh(`arcade_btn_cap_${bIdx}`, btnCapGeo, matCap, false);
    cap.position.set(bx, L.playfieldY + 0.016 * S, bz);
    animGroup.add(cap);
  }
  btnRingGeo.dispose();
  btnCapGeo.dispose();

  // Dual Angled Coin-Insert Slot Chutes on Apron
  const chuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.028 * S], [0.032 * S, -0.028 * S], [0.026 * S, 0.042 * S], [-0.026 * S, 0.042 * S]],
    0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const chute = makeMesh(`coin_drop_chute_${sx > 0 ? 'l' : 'r'}`, chuteGeo, matChrome);
    chute.position.set(sx * (L.cabW * 0.36), L.playfieldY + 0.030 * S, L.frontZ + L.apronD * 0.36);
    chute.rotation.x = -0.32;
    animGroup.add(chute);
  }
  chuteGeo.dispose();

  // Side Bonus-Drop Crank Lever (`lever_pivot` on +X side cheek)
  const leverHubGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 0.036 * S, 12);
  const leverHub = makeMesh('cab_lever_hub', leverHubGeo, matChrome);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(L.cabW * 0.5 + 0.016 * S, L.deckY + L.apronH * 0.5, L.frontZ * 0.52);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.cabW * 0.5 + 0.028 * S, L.deckY + L.apronH * 0.5, L.frontZ * 0.52],
    {
      role: 'bonus_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 36] },
      defaultOpenRatio: 0.0
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.26, 0, 0] });
  const leverArm = makeStrutBetween(
    'cab_lever_arm',
    [0, 0, 0],
    [0.038 * S, 0.17 * S, 0.025 * S],
    [0.014 * S, 0.011 * S],
    matChrome,
    { embedA: 0.016 * S, embedB: 0.018 * S, radialSeg: 8, parent: leverOffset }
  );
  markNamedPart(leverArm);
  const leverKnobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const leverKnob = makeMesh('cab_lever_knob', leverKnobGeo, matGlow, false);
  leverKnob.position.set(0.038 * S, 0.17 * S, 0.025 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Hollow Showcase Playfield Chamber (Rear Wall, Side Walls, Playfield Floor & Glass)
  const rearWallGeo = makeRoundedBox(L.cabW, L.chamberH, L.wallT, 0.014 * S, 1, smoothVal);
  const rearWall = markNamedPart(makeMesh('cab_chamber_rear', rearWallGeo, matBody));
  rearWall.position.set(0, L.playfieldY + L.chamberH * 0.5, L.rearZ + L.wallT * 0.5);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  mountSurfaceDecal('cab_backboard_graphic', rearWall, matBackboard, [L.innerW * 0.90, L.chamberH * 0.78], {
    face: '+z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3D Brass Pachinko/Bumper Pegs on Upper Backboard
  const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg * 1.15, 0.034 * S, 8);
  const pegZ = L.rearZ + L.wallT + 0.014 * S;
  for (let row = 0; row < 2; row++) {
    const count = row === 0 ? 5 : 4;
    const py = L.playfieldY + L.chamberH * (0.64 - row * 0.16);
    for (let col = 0; col < count; col++) {
      const u = count > 1 ? (col / (count - 1) - 0.5) : 0;
      const px = u * (L.innerW * (row === 0 ? 0.68 : 0.52));
      const peg = makeMesh(`playfield_peg_${row}_${col}`, pegGeo, matGold);
      peg.rotation.x = Math.PI * 0.5;
      peg.position.set(px, py, pegZ);
      animGroup.add(peg);
    }
  }
  pegGeo.dispose();

  // Left & Right Showcase Side Walls + Chrome Front Stiles + Neon Accent Strips
  const sideWallD = L.cabD * 0.56;
  const sideWallGeo = makeRoundedBox(L.wallT, L.chamberH, sideWallD, 0.012 * S, 1, smoothVal);
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.chamberH + 0.012 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const neonStripGeo = makeRoundedBox(0.014 * S, L.chamberH * 0.86, 0.014 * S, 0.004 * S, 1, 2.4);
  const sideGlassD = L.cabD - sideWallD - 0.036 * S;
  const sideGlassGeo = new THREE.BoxGeometry(0.010 * S, L.chamberH - 0.04 * S, sideGlassD);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideWall = makeMesh(`cab_chamber_side_${tag}`, sideWallGeo, matBody);
    sideWall.position.set(sx * (L.cabW * 0.5 - L.wallT * 0.5), L.playfieldY + L.chamberH * 0.5, L.rearZ + sideWallD * 0.5 + 0.010 * S);
    animGroup.add(sideWall);

    const stile = makeMesh(`cab_front_stile_${tag}`, stileGeo, matChrome);
    stile.position.set(sx * (L.cabW * 0.5 - 0.022 * S), L.playfieldY + L.chamberH * 0.5, L.frontZ - 0.022 * S);
    animGroup.add(stile);

    const strip = makeMesh(`cab_neon_strip_${tag}`, neonStripGeo, matGlowAlt, false);
    strip.position.set(sx * (L.cabW * 0.5 - 0.044 * S), L.playfieldY + L.chamberH * 0.5, L.frontZ - 0.022 * S);
    animGroup.add(strip);

    const sGlass = makeMesh(`cab_side_glass_${tag}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * (L.cabW * 0.5 - 0.024 * S), L.playfieldY + L.chamberH * 0.5, L.frontZ - sideGlassD * 0.5 - 0.034 * S);
    animGroup.add(sGlass);
  }
  sideWallGeo.dispose();
  stileGeo.dispose();
  neonStripGeo.dispose();
  sideGlassGeo.dispose();

  // Lower Stationary Playfield Shelf & Drop Gutter Lip
  const lowerShelfD = L.innerD * 0.72;
  const lowerShelfH = 0.068 * S;
  const lowerShelfZ = L.rearZ + L.wallT + lowerShelfD * 0.5;
  const lowerShelfGeo = makeRoundedBox(L.innerW - 0.012 * S, lowerShelfH, lowerShelfD, 0.010 * S, 1, 2.6);
  const lowerShelf = markNamedPart(makeMesh('playfield_lower_deck', lowerShelfGeo, matDeck));
  lowerShelf.position.set(0, L.playfieldY + lowerShelfH * 0.5, lowerShelfZ);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  const dropLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const dropLip = makeMesh('playfield_drop_lip', dropLipGeo, matChrome);
  dropLip.position.set(0, L.playfieldY + lowerShelfH - 0.004 * S, lowerShelfZ + lowerShelfD * 0.5 + 0.006 * S);
  animGroup.add(dropLip);
  dropLipGeo.dispose();

  // 5. Reciprocating Coin Pusher Shelf (`drawer_pusher_pivot` -> `pusher_slide_offset`)
  const pusherPivot = markNamedPart(mountPivotAtLocal(
    'drawer_pusher_pivot',
    animGroup,
    [0, L.pusherY, L.pusherHomeZ],
    {
      role: 'pusher_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.pusherStroke] },
      defaultOpenRatio: pusherSlide
    }
  ));
  const pusherOffset = makeOffsetGroup(pusherPivot, 'pusher_slide_offset', {
    pos: [0, 0, pusherSlide * L.pusherStroke]
  });

  const pusherGeo = makeRoundedBox(L.pusherW, L.pusherH, L.pusherD, 0.012 * S, 2, smoothVal);
  const pusherMesh = markNamedPart(makeMesh('pusher_shelf_body', pusherGeo, matCheek));
  pusherMesh.position.set(0, L.pusherH * 0.5, 0);
  pusherOffset.add(pusherMesh);
  pusherGeo.dispose();

  const pusherFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pusherW + 0.008 * S, L.pusherH * 0.86, 0.022 * S, 0.006 * S, 1, 2.8));
  const pusherFace = makeMesh('pusher_chrome_lip', pusherFaceGeo, matChrome);
  pusherFace.position.set(0, L.pusherH * 0.5, L.pusherD * 0.5 + 0.006 * S);
  pusherOffset.add(pusherFace);
  pusherFaceGeo.dispose();

  // Twin Rear Guide Rods Bridging Pusher Shelf into Rear Wall (Zero Floating Gap at Full Stroke)
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pusher_guide_rod_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.pusherW * 0.32), L.pusherH * 0.5, -L.pusherD * 0.5],
      [sx * (L.pusherW * 0.32), L.pusherH * 0.5, -L.pusherD * 0.5 - L.pusherStroke - 0.045 * S],
      0.014 * S,
      matChrome,
      { embedA: 0.018 * S, embedB: 0.020 * S, radialSeg: 8, parent: pusherOffset }
    );
  }

  // 6. Layered Gold Coin Cascades & Bonus Prize Gems (Moving Pusher + Lower Deck + Prize Tray)
  const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, L.coinH, 8);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

  // Upper Pusher Coins (Parented to pusherOffset so they travel with the shelf)
  const upperCols = Math.max(4, Math.floor((L.pusherW - 0.06 * S) / (L.rCoin * 2.35)));
  const upperTopY = L.pusherH + L.coinH * 0.5;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < upperCols; col++) {
      const u = upperCols > 1 ? (col / (upperCols - 1) - 0.5) : 0;
      const cx = u * (L.pusherW - 0.09 * S) + (rand() - 0.5) * 0.008 * S;
      const cz = (row === 0 ? 0.055 : -0.025) * S + (rand() - 0.5) * 0.010 * S;
      const stackH = (col + row) % 3 === 0 ? 2 : 1;
      for (let st = 0; st < stackH; st++) {
        const coin = makeMesh(`upper_coin_${row}_${col}_${st}`, coinGeo, matGold);
        coin.position.set(cx, upperTopY + st * (L.coinH + 0.001 * S), cz);
        animGroup.updateMatrixWorld;
        pusherOffset.add(coin);
      }
    }
  }

  // Lower Playfield Coins & Teetering Edge Prize Gem
  const lowerCols = Math.max(5, Math.floor((L.innerW - 0.08 * S) / (L.rCoin * 2.3)));
  const lowerTopY = L.playfieldY + lowerShelfH + L.coinH * 0.5;
  const lowerFrontZ = lowerShelfZ + lowerShelfD * 0.5 - 0.042 * S;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < lowerCols; col++) {
      const u = lowerCols > 1 ? (col / (lowerCols - 1) - 0.5) : 0;
      const cx = u * (L.innerW - 0.11 * S) + (rand() - 0.5) * 0.008 * S;
      const cz = lowerFrontZ - row * (L.rCoin * 2.25) + (rand() - 0.5) * 0.006 * S;
      const stackH = (col % 2 === 0 && row === 0) ? 2 : 1;
      for (let st = 0; st < stackH; st++) {
        const coin = makeMesh(`lower_coin_${row}_${col}_${st}`, coinGeo, matGold);
        coin.position.set(cx, lowerTopY + st * (L.coinH + 0.001 * S), cz);
        animGroup.add(coin);
      }
    }
  }

  const bonusGemA = markNamedPart(makeMesh('playfield_bonus_gem_a', gemGeo, matGlow, false));
  bonusGemA.position.set(-L.innerW * 0.18, lowerTopY + 0.024 * S, lowerFrontZ - 0.012 * S);
  bonusGemA.rotation.set(0.25, 0.6, 0.15);
  animGroup.add(bonusGemA);

  const bonusGemB = makeMesh('playfield_bonus_gem_b', gemGeo, matGlowAlt, false);
  bonusGemB.position.set(L.innerW * 0.21, upperTopY + 0.024 * S, 0.032 * S);
  bonusGemB.rotation.set(-0.2, 0.9, 0.3);
  pusherOffset.add(bonusGemB);

  // Spilled Coins Inside Lower Prize Trough
  for (let i = 0; i < 4; i++) {
    const tCoin = makeMesh(`tray_coin_${i}`, coinGeo, matGold);
    tCoin.position.set(
      (i - 1.5) * (L.rCoin * 2.3),
      trayY - trayH * 0.5 + 0.030 * S + L.coinH * 0.5,
      trayZ + 0.008 * S + (i % 2 === 0 ? 0.012 : -0.010) * S
    );
    animGroup.add(tCoin);
  }
  coinGeo.dispose();
  gemGeo.dispose();

  // Front Showcase Glass Pane (Unobstructed Clear View into Playfield)
  const frontGlassGeo = new THREE.BoxGeometry(L.innerW - 0.014 * S, L.chamberH - 0.032 * S, 0.010 * S);
  const frontGlass = markNamedPart(makeMesh('cab_front_glass', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.playfieldY + L.chamberH * 0.5, L.frontZ - 0.022 * S);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  // 7. Illuminated Marquee Crown & Chase Bulbs
  const marqueeBoxD = L.cabD + 0.055 * S;
  const marqueeGeo = makeRoundedBox(L.cabW + 0.032 * S, L.marqueeH, marqueeBoxD, 0.022 * S, 2, smoothVal);
  const marqueeBox = markNamedPart(makeMesh('cab_marquee_crown', marqueeGeo, matBody));
  marqueeBox.position.set(0, L.marqueeBotY + L.marqueeH * 0.5, 0.026 * S);
  animGroup.add(marqueeBox);
  marqueeGeo.dispose();

  const marqueeRecessGeo = makeRecessedPanel(L.cabW * 0.90, L.marqueeH * 0.66, 0.036 * S, 0.020 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const marqueeFrame = markNamedPart(makeMesh('cab_marquee_frame', marqueeRecessGeo, matChrome));
  marqueeFrame.position.set(0, L.marqueeBotY + L.marqueeH * 0.48, L.frontZ + 0.056 * S);
  animGroup.add(marqueeFrame);
  marqueeRecessGeo.dispose();

  mountSurfaceDecal('cab_marquee_sign', marqueeFrame, matMarquee, [L.cabW * 0.84, L.marqueeH * 0.56], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Marquee Brow Chase Bulbs
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
  const bulbCount = 7;
  for (let i = 0; i < bulbCount; i++) {
    const u = i / (bulbCount - 1) - 0.5;
    const bulb = makeMesh(`marquee_bulb_${i}`, bulbGeo, i % 2 === 0 ? matGlow : matGlowAlt, false);
    bulb.position.set(u * (L.cabW * 0.82), L.roofY - 0.024 * S, L.frontZ + 0.058 * S);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // Top-Down Roof Details: Speaker Grilles & Rear Grab Handles
  const roofVentGeo = makeRecessedPanel(L.cabW * 0.28, 0.022 * S, L.cabD * 0.28, 0.016 * S, 0.012 * S, 0.004 * S, { face: '+y' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`roof_speaker_vent_${sx > 0 ? 'l' : 'r'}`, roofVentGeo, matTrim);
    vent.position.set(sx * (L.cabW * 0.28), L.roofY + 0.006 * S, -0.06 * S);
    animGroup.add(vent);
  }
  roofVentGeo.dispose();

  // 8. Structure Knob: Jackpot Crown Topper Arch, Beacon Dome & Asymmetric Bonus Badge
  let topSocketY = L.roofY;
  if (L.hasJackpotTopper) {
    const archSpan = L.cabW * 0.62;
    const archH = 0.24 * S;
    const archGeo = makeTaperedTube([
      [-archSpan * 0.5, L.roofY - 0.015 * S, 0.04 * S],
      [-archSpan * 0.44, L.roofY + archH * 0.72, 0.04 * S],
      [0, L.roofY + archH, 0.04 * S],
      [archSpan * 0.44, L.roofY + archH * 0.72, 0.04 * S],
      [archSpan * 0.5, L.roofY - 0.015 * S, 0.04 * S]
    ], 0.020 * S, 18, 8);
    const topperArch = markNamedPart(makeMesh('topper_chrome_arch', archGeo, matChrome));
    animGroup.add(topperArch);
    archGeo.dispose();

    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.12, L.rBeacon * 1.25, 0.036 * S, 12);
    const beaconBase = makeMesh('topper_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0, L.roofY + 0.016 * S, 0.04 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.065 * S],
      [L.rBeacon * 0.64, 0.115 * S],
      [0, 0.128 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('topper_jackpot_beacon', beaconDomeGeo, matGlow, false));
    beaconDome.position.set(0, L.roofY + 0.030 * S, 0.04 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Asymmetric Hero Focal Accent: Side "+X" Bonus Star Pennant on Crown Arch
    const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.075 * S, -0.038 * S],
        [0.075 * S, -0.038 * S],
        [0.092 * S, 0.0],
        [0.075 * S, 0.038 * S],
        [-0.075 * S, 0.038 * S]
      ],
      0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const bonusBadge = markNamedPart(makeMesh('topper_bonus_badge', badgeGeo, matGold));
    bonusBadge.position.set(archSpan * 0.48, L.roofY + archH * 0.62, 0.055 * S);
    bonusBadge.rotation.z = -0.22;
    animGroup.add(bonusBadge);
    badgeGeo.dispose();

    topSocketY = L.roofY + archH + 0.020 * S;
  }

  // 9. Back-3/4 Polish: Rear Louver Vent, Service Plate Decal & Coiled Power Cord
  const backVentGeo = makeRecessedPanel(L.cabW * 0.56, 0.24 * S, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, { face: '-z' });
  const backVent = makeMesh('cab_rear_vent', backVentGeo, matTrim);
  backVent.position.set(0, L.playfieldY + L.chamberH * 0.54, L.rearZ - 0.012 * S);
  animGroup.add(backVent);
  backVentGeo.dispose();

  mountSurfaceDecal('cab_rear_service_plate', lowerBody, matServicePlate, [L.cabW * 0.44, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const cordBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const cordBox = makeMesh('cab_rear_power_box', cordBoxGeo, matTrim);
  cordBox.position.set(-L.cabW * 0.24, L.footH + L.plinthH + 0.16 * S, L.rearZ - 0.014 * S);
  animGroup.add(cordBox);
  cordBoxGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.cabW * 0.24, L.footH + L.plinthH + 0.14 * S, L.rearZ - 0.024 * S],
    [-L.cabW * 0.28, L.footH + L.plinthH + 0.06 * S, L.rearZ - 0.055 * S],
    [-L.cabW * 0.18, L.footH + 0.018 * S, L.rearZ - 0.042 * S],
    [-L.cabW * 0.10, L.footH + 0.018 * S, L.rearZ + 0.012 * S]
  ], 0.009 * S, 14, 6);
  const powerCord = makeMesh('cab_rear_power_cord', cordGeo, matTrim);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', pusherOffset, [0, L.pusherH + 0.012 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, trayY - trayH * 0.5 + 0.036 * S, trayZ + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arcade_cabinet',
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