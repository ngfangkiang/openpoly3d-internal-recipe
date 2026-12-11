// Asset: token_change_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Arcade Token Change Machine with recessed vault cavity, hinged service door, illuminated marquee, and dispenser hopper

export const meta = {
  id: 'token_change_machine',
  name: 'Arcade Token Change Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['arcade', 'token', 'change_machine', 'retro_tech', 'kiosk', 'vending', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center surface for stacking a token bucket, trophy, or small prop',
    interior_socket: 'Inside the recessed coin-hopper vault behind the hinged service door',
    slot_1: 'Lower stainless-steel dispenser trough for dispensed token pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'retro_teal', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.54,
      min: 1.28,
      max: 1.82,
      step: 0.06
    },
    hasTopMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoinPile: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Arcade Crimson',
      values: { colorway: 'arcade_crimson', accentColor: '', cabinetHeight: 1.54, hasTopMarquee: true, hasCoinPile: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Counter Changer',
      values: { colorway: 'retro_teal', accentColor: '', cabinetHeight: 1.28, hasTopMarquee: false, hasCoinPile: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Service Vault',
      values: { colorway: 'arcade_crimson', accentColor: '#FF9E2C', cabinetHeight: 1.82, hasTopMarquee: true, hasCoinPile: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Night Arcade',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', cabinetHeight: 1.60, hasTopMarquee: true, hasCoinPile: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Teal Kiosk',
      values: { colorway: 'retro_teal', accentColor: '#FF3B6B', cabinetHeight: 1.42, hasTopMarquee: false, hasCoinPile: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_token_cup',
    'retro_arcade_cabinet',
    'neon_arcade_sign',
    'claw_crane_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'retro_teal', 'cyber_cobalt'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.28, 1.82, 1.54);
  const hasTopMarquee = options.hasTopMarquee !== undefined ? Boolean(options.hasTopMarquee) : true;
  const hasCoinPile = options.hasCoinPile !== undefined ? Boolean(options.hasCoinPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasTopMarquee, hasCoinPile, openAmount, nightMode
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
    arcade_crimson: {
      body: '#C93B4B',
      stripe: '#FFCA3A',
      trim: '#2B313B',
      chrome: '#C2CDD8',
      brass: '#E5B243',
      btn: '#E03C31',
      glow: '#FF9E2C'
    },
    retro_teal: {
      body: '#2C8C88',
      stripe: '#FFF1D0',
      trim: '#2A3338',
      chrome: '#C4CFD6',
      brass: '#E0B04B',
      btn: '#E85D4A',
      glow: '#00E5FF'
    },
    cyber_cobalt: {
      body: '#2F5FC4',
      stripe: '#FF3B6B',
      trim: '#232834',
      chrome: '#B9C6D6',
      brass: '#F0BC42',
      btn: '#FF3B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = cabinetHeight / 1.54;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const cabW = 0.64 * S;
  const cabD = 0.50 * S;
  const footH = 0.042 * S;
  const plinthH = 0.088 * S;
  const lowerH = 0.58 * S;
  const upperH = 0.62 * S;
  const marqueeH = hasTopMarquee ? 0.21 * S : 0.036 * S;
  const wallThick = 0.052 * S;
  const recessD = 0.28 * S;
  const lowerBaseY = footH + plinthH;
  const lowerCenterY = lowerBaseY + lowerH * 0.5;
  const upperBaseY = lowerBaseY + lowerH;
  const upperCenterY = upperBaseY + upperH * 0.5;
  const roofY = upperBaseY + upperH;
  const topSurfaceY = roofY + marqueeH;
  const trayW = cabW * 0.62;
  const trayH = 0.21 * S;
  const trayD = 0.16 * S;
  const trayCenterY = lowerBaseY + lowerH * 0.56;
  const trayFloorY = trayCenterY - trayH * 0.5 + 0.022 * S;
  const doorThick = 0.036 * S;
  const doorW = cabW - 0.036 * S;
  const doorH = upperH - 0.036 * S;
  const doorHingeX = -cabW * 0.5 + 0.018 * S;
  const doorHingeZ = cabD * 0.5;

  const L = strictLayout({
    S, smooth, cabW, cabD, footH, plinthH, lowerH, upperH, marqueeH,
    wallThick, recessD, lowerBaseY, lowerCenterY, upperBaseY, upperCenterY,
    roofY, topSurfaceY, trayW, trayH, trayD, trayCenterY, trayFloorY,
    doorThick, doorW, doorH, doorHingeX, doorHingeZ
  });

  const matBody = makeMat('mat_changer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.32,
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_changer_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.38, metalness: 0.08
  });
  const matTrim = makeMat('mat_changer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matChrome = makeMat('mat_changer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_changer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBtn = makeMat('mat_changer_btn', 'secondary_trim', {
    color: pal.btn, roughness: 0.34, metalness: 0.06
  });
  const matGlass = makeMat('mat_changer_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_changer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_changer_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1632');
    grad.addColorStop(0.5, '#2C1E4A');
    grad.addColorStop(1, '#1B1632');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(68, h * 0.5, 36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B87B14';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2C1E4A';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★', 68, h * 0.52, 56);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOKENS', w * 0.56, h * 0.42, w - 160);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CHANGE • $1 = 4 TOKENS', w * 0.56, h * 0.76, w - 150);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matScreenDecal = makeCanvasDecal('mat_changer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1319';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#203846';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('04 TOKENS', w * 0.5, h * 0.42, w - 28);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('READY • $1 $5 $10', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#7CEEFF', emissiveIntensity: nightMode ? 1.05 : 0.32,
    dayEmissive: '#7CEEFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#7CEEFF', nightEmissiveIntensity: 1.05
  });

  const matBadgeDecal = makeCanvasDecal('mat_changer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOW TO EXCHANGE', w * 0.5, 34, w - 32);

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1. INSERT BILLS / COINS', 24, 78, w - 48);
    ctx2d.fillText('2. TOKENS DROP BELOW', 24, 114, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('NO CHANGE FOR $50+', 24, 152, w - 48);
  }, { width: 256, height: 192, roughness: 0.34, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_changer_body) matByName.mat_changer_body.color.set(p.body);
    if (matByName.mat_changer_stripe) matByName.mat_changer_stripe.color.set(p.stripe);
    if (matByName.mat_changer_trim) matByName.mat_changer_trim.color.set(p.trim);
    if (matByName.mat_changer_chrome) matByName.mat_changer_chrome.color.set(p.chrome);
    if (matByName.mat_changer_brass) matByName.mat_changer_brass.color.set(p.brass);
    if (matByName.mat_changer_btn) matByName.mat_changer_btn.color.set(p.btn);
    if (matByName.mat_changer_glow) {
      matByName.mat_changer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_changer_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_changer_glow, gHex, 1.55);
    }
    if (matByName.mat_changer_marquee_decal) {
      setDayEmissive(matByName.mat_changer_marquee_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_changer_marquee_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_changer_screen_decal) {
      setDayEmissive(matByName.mat_changer_screen_decal, '#7CEEFF', 0.32);
      setNightEmissive(matByName.mat_changer_screen_decal, '#7CEEFF', 1.05);
    }
  });

  // 1. Base Feet & Heavy Plinth
  const rFoot = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot, L.footH * 0.45],
    [rFoot * 0.72, L.footH * 0.65],
    [rFoot * 0.62, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`changer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.036 * S, 0.018 * S, 2, L.smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('changer_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, L.plinthH * 0.56, 0.016 * S, 0.005 * S, 1, 2.8));
  const kickMesh = makeMesh('changer_kickplate', kickGeo, matChrome);
  kickMesh.position.set(0, L.footH + L.plinthH * 0.46, (L.cabD + 0.036 * S) * 0.5 + 0.003 * S);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  // 2. Lower Pedestal Cabinet & Recessed Dispenser Hopper
  const lowerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.024 * S, 2, L.smooth));
  const lowerBody = markNamedPart(makeMesh('changer_lower_cabinet', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, L.trayD * 0.78, 0.012 * S, { upAxis: '+z' });
  const trayMesh = markNamedPart(makeMesh('changer_dispenser_bay', trayGeo, matChrome));
  trayMesh.position.set(0, L.trayCenterY, L.cabD * 0.5 - L.trayD * 0.34);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.022 * S, 0.024 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const trayLip = makeMesh('changer_tray_lip', trayLipGeo, matTrim);
  trayLip.position.set(0, L.trayCenterY - L.trayH * 0.5 + 0.006 * S, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  // Hinged Chrome Dispenser Flap (opens upward around -X)
  const flapPivot = markNamedPart(mountPivotAtLocal('hopper_flap_pivot', animGroup, [0, L.trayCenterY + L.trayH * 0.5 - 0.024 * S, L.cabD * 0.5 + 0.004 * S], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'hopper_flap_offset', { rot: [-openAmount * 0.55, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.052 * S, L.trayH * 0.52, 0.014 * S, 0.005 * S, 1, 2.6));
  const flapMesh = markNamedPart(makeMesh('changer_hopper_flap', flapGeo, matChrome));
  flapMesh.position.set(0, -L.trayH * 0.26, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = makeRoundedBox(L.trayW * 0.58, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const flapBar = makeMesh('changer_flap_pull', flapBarGeo, matTrim);
  flapBar.position.set(0, -L.trayH * 0.44, 0.009 * S);
  flapOffset.add(flapBar);
  flapBarGeo.dispose();

  // Optional Golden Token Pile + Asymmetric Side Cup Dispenser
  if (hasCoinPile) {
    const rToken = 0.020 * S;
    const tokenH = 0.006 * S;
    const tokenGeo = makeLatheProfile([
      [0, 0],
      [rToken, 0],
      [rToken, tokenH],
      [rToken * 0.82, tokenH],
      [rToken * 0.82, tokenH * 0.72],
      [0, tokenH * 0.72]
    ], 12);
    const tokenCoords = [
      [-0.085, 0, 0.008], [-0.045, 0, -0.012], [-0.005, 0, 0.014],
      [0.038, 0, -0.008], [0.082, 0, 0.010], [-0.062, 1, -0.002],
      [0.014, 1, 0.004], [0.058, 1, 0.002], [-0.022, 2, 0.006]
    ];
    for (const [ti, [tx, layer, tz]] of tokenCoords.entries()) {
      const tok = makeMesh(`changer_token_${ti + 1}`, tokenGeo, matBrass);
      tok.position.set(tx * S, L.trayFloorY + layer * tokenH * 0.96, L.cabD * 0.5 - 0.018 * S + tz * S);
      tok.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
      animGroup.add(tok);
    }
    tokenGeo.dispose();

    const rCup = 0.044 * S;
    const cupTubeGeo = makeLatheProfile([
      [0, 0],
      [rCup, 0],
      [rCup, 0.24 * S],
      [rCup * 1.12, 0.255 * S],
      [0, 0.255 * S]
    ], 14);
    const cupTube = markNamedPart(makeMesh('changer_cup_dispenser', cupTubeGeo, matChrome));
    cupTube.position.set(L.cabW * 0.5 + rCup * 0.92, L.lowerBaseY + 0.16 * S, 0.04 * S);
    animGroup.add(cupTube);
    cupTubeGeo.dispose();

    const cupMount = makeStrutBetween(
      'changer_cup_bracket',
      [L.cabW * 0.5 - 0.015 * S, L.lowerBaseY + 0.28 * S, 0.04 * S],
      [L.cabW * 0.5 + rCup * 0.92, L.lowerBaseY + 0.28 * S, 0.04 * S],
      0.016 * S, matTrim, { parent: animGroup }
    );
    cupMount.castShadow = true;
  }

  // 3. Upper Cabinet Vault (True Hollow Recessed Cavity behind Service Door)
  const upperVaultGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallThick, L.recessD, 0.020 * S, { upAxis: '+z' });
  const upperVault = markNamedPart(makeMesh('changer_upper_vault', upperVaultGeo, matBody));
  upperVault.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperVault);
  upperVaultGeo.dispose();

  // Internal Vault Mechanism (Visible when service door opens)
  const rHopper = 0.095 * S;
  const hopperGeo = makeLatheProfile([
    [0, 0],
    [rHopper * 0.65, 0],
    [rHopper * 0.72, 0.06 * S],
    [rHopper, 0.19 * S],
    [rHopper * 0.86, 0.19 * S],
    [rHopper * 0.56, 0.06 * S],
    [0, 0.06 * S]
  ], 14);
  for (const [hi, hx] of [[-0.125 * S, 1], [0.125 * S, 2]].entries()) {
    const hopper = makeMesh(`changer_internal_hopper_${hi + 1}`, hopperGeo, matBrass);
    hopper.position.set(hx[0], L.upperBaseY + L.wallThick + 0.008 * S, 0.02 * S);
    animGroup.add(hopper);
  }
  hopperGeo.dispose();

  const cashboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.012 * S, 1, 2.6));
  const cashbox = markNamedPart(makeMesh('changer_internal_cashbox', cashboxGeo, matTrim));
  cashbox.position.set(-0.11 * S, L.upperCenterY + 0.10 * S, 0.02 * S);
  animGroup.add(cashbox);
  cashboxGeo.dispose();

  const pcbGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const pcb = makeMesh('changer_internal_controller', pcbGeo, matGlow, false);
  pcb.position.set(0.12 * S, L.upperCenterY + 0.11 * S, -0.02 * S);
  animGroup.add(pcb);
  pcbGeo.dispose();

  // 4. Side Racing Stripes, Side Grab Handles & Rear Service Details (4-View Polish)
  const stripeGeo = makeRoundedBox(0.014 * S, L.lowerH + L.upperH - 0.10 * S, 0.075 * S, 0.005 * S, 1, 2.5);
  const sideHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.14 * S, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`changer_side_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matStripe);
    stripe.position.set(sx * (L.cabW * 0.5 + 0.002 * S), L.lowerBaseY + (L.lowerH + L.upperH) * 0.5, -0.04 * S);
    animGroup.add(stripe);

    const sHandle = makeMesh(`changer_side_handle_${sx > 0 ? 'l' : 'r'}`, sideHandleGeo, matChrome);
    sHandle.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.upperCenterY - 0.12 * S, -0.02 * S);
    animGroup.add(sHandle);
  }
  stripeGeo.dispose();
  sideHandleGeo.dispose();

  // Back-3/4 Details: Recessed Rear Hatch, Cooling Louvers & Power Cord Grommet
  const rearHatchGeo = makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.74, 0.044 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('changer_rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.upperCenterY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const louver = makeMesh(`changer_rear_vent_${vi + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.lowerBaseY + 0.24 * S + vi * 0.052 * S, -L.cabD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.08 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const cordBox = makeMesh('changer_rear_power_box', cordBoxGeo, matTrim);
  cordBox.position.set(-0.14 * S, L.lowerBaseY + 0.09 * S, -L.cabD * 0.5 - 0.012 * S);
  animGroup.add(cordBox);
  cordBoxGeo.dispose();

  // 5. Hinged Front Service Door (`door_l_pivot` on viewer-left `-X`)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.upperCenterY, L.doorHingeZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.25, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.014 * S, 2, L.smooth));
  const doorPanel = markNamedPart(makeMesh('changer_service_door', doorPanelGeo, matBody));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const facePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.068 * S, L.doorH - 0.068 * S, 0.018 * S, 0.010 * S, 1, 2.6));
  const facePlate = markNamedPart(makeMesh('changer_faceplate', facePlateGeo, matChrome));
  facePlate.position.set(L.doorW * 0.5, 0, L.doorThick + 0.005 * S);
  doorOffset.add(facePlate);
  facePlateGeo.dispose();

  // Exposed Barrel Hinges on Left Edge (`-X`)
  const rHinge = 0.012 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.036 * S],
    [rHinge, -0.036 * S],
    [rHinge, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  for (const [hi, hy] of [[-L.doorH * 0.30, 1], [L.doorH * 0.30, 2]].entries()) {
    const hinge = makeMesh(`changer_door_hinge_${hi + 1}`, hingeGeo, matTrim);
    hinge.position.set(0, hy[0], L.doorThick * 0.5);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Digital LED Readout Module (Upper Center of Faceplate)
  const screenBezelGeo = makeRecessedPanel(0.28 * S, 0.13 * S, 0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('changer_led_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(L.doorW * 0.5, L.doorH * 0.28, L.doorThick + 0.014 * S);
  doorOffset.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackingGeo = makeRoundedBox(0.23 * S, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const screenBacking = makeMesh('changer_led_backing', screenBackingGeo, matTrim);
  screenBacking.position.set(L.doorW * 0.5, L.doorH * 0.28, L.doorThick + 0.012 * S);
  doorOffset.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('changer_led_readout', screenBacking, matScreenDecal, [0.224 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const screenGlassGeo = makeRoundedBox(0.24 * S, 0.094 * S, 0.006 * S, 0.003 * S, 1, 2.5);
  const screenGlass = makeMesh('changer_led_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.doorW * 0.5, L.doorH * 0.28, L.doorThick + 0.025 * S);
  doorOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // Bill Validator Module (Middle-Left of Faceplate)
  const billBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, 0.034 * S, 0.010 * S, 1, 2.6));
  const billBezel = markNamedPart(makeMesh('changer_bill_validator', billBezelGeo, matTrim));
  billBezel.position.set(L.doorW * 0.30, 0.01 * S, L.doorThick + 0.018 * S);
  doorOffset.add(billBezel);
  billBezelGeo.dispose();

  const billSlotGeo = makeRoundedBox(0.105 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  const billSlot = makeMesh('changer_bill_slot', billSlotGeo, matChrome);
  billSlot.position.set(L.doorW * 0.30, 0.01 * S, L.doorThick + 0.029 * S);
  doorOffset.add(billSlot);
  billSlotGeo.dispose();

  const billLedGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const billLed = makeMesh('changer_bill_led', billLedGeo, matGlow, false);
  billLed.position.set(L.doorW * 0.30, 0.048 * S, L.doorThick + 0.034 * S);
  doorOffset.add(billLed);
  billLedGeo.dispose();

  // Coin Acceptor & Red Return Button (Middle-Right of Faceplate)
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const coinPlate = markNamedPart(makeMesh('changer_coin_acceptor', coinPlateGeo, matTrim));
  coinPlate.position.set(L.doorW * 0.70, 0.01 * S, L.doorThick + 0.016 * S);
  doorOffset.add(coinPlate);
  coinPlateGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.014 * S, 0.048 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const coinSlot = makeMesh('changer_coin_slot', coinSlotGeo, matChrome);
  coinSlot.position.set(L.doorW * 0.70 + 0.022 * S, 0.028 * S, L.doorThick + 0.026 * S);
  doorOffset.add(coinSlot);
  coinSlotGeo.dispose();

  const returnBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const returnBtn = markNamedPart(makeMesh('changer_return_button', returnBtnGeo, matBtn));
  returnBtn.position.set(L.doorW * 0.70 - 0.018 * S, -0.012 * S, L.doorThick + 0.028 * S);
  doorOffset.add(returnBtn);
  returnBtnGeo.dispose();

  // Heavy Vault T-Handle Lock on Right Door Edge (`+X`)
  const rLock = 0.024 * S;
  const lockBossGeo = makeLatheProfile([
    [0, 0],
    [rLock, 0],
    [rLock, 0.022 * S],
    [rLock * 0.75, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const lockBoss = markNamedPart(makeMesh('changer_vault_lock', lockBossGeo, matChrome));
  lockBoss.rotation.x = Math.PI * 0.5;
  lockBoss.position.set(L.doorW - 0.056 * S, -L.doorH * 0.24, L.doorThick + 0.008 * S);
  doorOffset.add(lockBoss);
  lockBossGeo.dispose();

  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const tBar = makeMesh('changer_lock_thandle', tBarGeo, matBrass);
  tBar.position.set(L.doorW - 0.056 * S, -L.doorH * 0.24, L.doorThick + 0.036 * S);
  doorOffset.add(tBar);
  tBarGeo.dispose();

  // Lower Faceplate Instruction Decal
  mountSurfaceDecal('changer_instruction_plate', facePlate, matBadgeDecal, [0.24 * S, 0.145 * S], {
    face: '+z',
    offsetUV: [-0.03 * S, -L.doorH * 0.25],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Top Illuminated Marquee OR Low-Profile Top Cap (`hasTopMarquee`)
  if (hasTopMarquee) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.marqueeH, L.cabD + 0.020 * S, 0.022 * S, 2, L.smooth, 0.94));
    const hoodMesh = markNamedPart(makeMesh('changer_marquee_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.roofY + L.marqueeH * 0.5 - 0.010 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const marqueeFrameGeo = makeRecessedPanel(L.cabW * 0.86, L.marqueeH * 0.68, 0.038 * S, 0.016 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
    const marqueeFrame = markNamedPart(makeMesh('changer_marquee_frame', marqueeFrameGeo, matTrim));
    marqueeFrame.position.set(0, L.roofY + L.marqueeH * 0.48, (L.cabD + 0.020 * S) * 0.5 - 0.004 * S);
    animGroup.add(marqueeFrame);
    marqueeFrameGeo.dispose();

    const marqueeBackGeo = makeRoundedBox(L.cabW * 0.78, L.marqueeH * 0.54, 0.010 * S, 0.003 * S, 1, 2.5);
    const marqueeBack = makeMesh('changer_marquee_backing', marqueeBackGeo, matTrim);
    marqueeBack.position.set(0, L.roofY + L.marqueeH * 0.48, (L.cabD + 0.020 * S) * 0.5 - 0.004 * S);
    animGroup.add(marqueeBack);
    marqueeBackGeo.dispose();

    mountSurfaceDecal('changer_marquee_sign', marqueeBack, matMarqueeDecal, [L.cabW * 0.76, L.marqueeH * 0.50], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const marqueeGlassGeo = makeRoundedBox(L.cabW * 0.80, L.marqueeH * 0.56, 0.008 * S, 0.004 * S, 1, 2.5);
    const marqueeGlass = makeMesh('changer_marquee_lens', marqueeGlassGeo, matGlass, false);
    marqueeGlass.position.set(0, L.roofY + L.marqueeH * 0.48, (L.cabD + 0.020 * S) * 0.5 + 0.010 * S);
    animGroup.add(marqueeGlass);
    marqueeGlassGeo.dispose();

    const neonBarGeo = makeRoundedBox(L.cabW * 0.82, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const neonBar = makeMesh('changer_marquee_neon_bar', neonBarGeo, matGlow, false);
    neonBar.position.set(0, L.roofY + L.marqueeH - 0.018 * S, (L.cabD + 0.020 * S) * 0.5 + 0.002 * S);
    animGroup.add(neonBar);
    neonBarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14 * S, -0.06 * S], [0.16 * S, -0.06 * S], [0.12 * S, 0.065 * S], [-0.10 * S, 0.065 * S]],
      0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`changer_marquee_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matChrome);
      fin.position.set(sx * (L.cabW * 0.5 + 0.014 * S), L.roofY + L.marqueeH * 0.48, 0.02 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.marqueeH, L.cabD + 0.016 * S, 0.012 * S, 1, 2.6));
    const capMesh = markNamedPart(makeMesh('changer_top_cap', capGeo, matTrim));
    capMesh.position.set(0, L.roofY + L.marqueeH * 0.5 - 0.006 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`changer_cap_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
        bolt.position.set(sx * (L.cabW * 0.5 - 0.055 * S), L.topSurfaceY - 0.004 * S, sz * (L.cabD * 0.5 - 0.055 * S));
        animGroup.add(bolt);
      }
    }
    boltGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.upperCenterY, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.trayFloorY + 0.012 * S, L.cabD * 0.5 - 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_changer_cabinet',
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