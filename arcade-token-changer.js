// Asset: arcade_token_changer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright arcade token changer kiosk with hinged vault door, bill/coin acceptors, LED display, token tray, and illuminated marquee.
// Rig: hinge_mechanism (door_l_pivot, chute_flap_pivot) | Sockets: interior_socket, slot_1, top_stack.

export const meta = {
  id: 'arcade_token_changer',
  name: 'Arcade Token Changer',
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
  sceneTags: ['arcade', 'retro', 'token', 'changer', 'kiosk', 'machine', 'vending', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed vault bay for cashbox, token hopper, or repair pickups',
    slot_1: 'Front stainless token dispenser tray for dispensed coin stacks or small props',
    top_stack: 'Top center roof or marquee crown for placing trophies, signs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'cyber_navy', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.86,
      step: 0.02
    },
    hasMarqueeCrown: {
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
      label: 'Classic Red Arcade Changer',
      values: { colorway: 'classic_red', accentColor: '', cabinetWidth: 0.68, hasMarqueeCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Floor Unit',
      values: { colorway: 'mint_retro', accentColor: '', cabinetWidth: 0.56, hasMarqueeCrown: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dual-Hopper Service Open',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', cabinetWidth: 0.86, hasMarqueeCrown: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Neon Night Kiosk',
      values: { colorway: 'cyber_navy', accentColor: '#00E5FF', cabinetWidth: 0.72, hasMarqueeCrown: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat-Top Mint Changer',
      values: { colorway: 'mint_retro', accentColor: '#FF3B6B', cabinetWidth: 0.80, hasMarqueeCrown: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'arcade_prize_claw_machine',
    'neon_arcade_wall_sign',
    'brass_arcade_token_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'cyber_navy', 'mint_retro'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.86, 0.68);
  const hasMarqueeCrown = options.hasMarqueeCrown !== undefined ? Boolean(options.hasMarqueeCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasMarqueeCrown, openAmount, nightMode, scale: scaleVal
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
    classic_red: { body: '#C93B4B', trim: '#2E333B', stripe: '#F2B83B', iron: '#3A414A', chrome: '#C4D0DC', brass: '#E2B04A', glow: '#FF9E2C' },
    cyber_navy:  { body: '#263B5E', trim: '#222730', stripe: '#00C8E6', iron: '#343B46', chrome: '#B8C6D6', brass: '#D9A74A', glow: '#00E5FF' },
    mint_retro:  { body: '#4FA892', trim: '#343A40', stripe: '#F5E6C8', iron: '#434A54', chrome: '#CBD5DF', brass: '#E0B24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.042 * S;
  const pedW = (cabinetWidth + 0.04) * S;
  const pedH = 0.42 * S;
  const pedD = 0.56 * S;
  const cabW = cabinetWidth * S;
  const cabH = 0.96 * S;
  const cabD = 0.52 * S;
  const cabBaseY = footH + pedH - 0.012 * S;
  const cabCenterY = cabBaseY + cabH * 0.5;
  const cabTopY = cabBaseY + cabH;
  const cabFrontZ = cabD * 0.5;
  const doorW = cabW - 0.072 * S;
  const doorH = cabH - 0.072 * S;
  const doorThick = 0.044 * S;
  const marqueeH = 0.24 * S;
  const marqueeD = cabD * 0.84;
  const topStackY = hasMarqueeCrown ? cabTopY + marqueeH - 0.010 * S : cabTopY + 0.022 * S;
  const rFoot = 0.036 * S;
  const rToken = 0.024 * S;
  const rButton = 0.022 * S;
  const rHinge = 0.015 * S;
  const rCable = 0.014 * S;

  const L = strictLayout({
    S, footH, pedW, pedH, pedD, cabW, cabH, cabD,
    cabBaseY, cabCenterY, cabTopY, cabFrontZ,
    doorW, doorH, doorThick, marqueeH, marqueeD, topStackY,
    rFoot, rToken, rButton, rHinge, rCable
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const matBody = makeMat('mat_changer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_changer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_changer_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.36, metalness: 0.12
  });
  const matIron = makeMat('mat_changer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_changer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_changer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_changer_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_changer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_changer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#12263A';
    ctx2d.fillRect(18, 18, w - 36, 74);
    ctx2d.fillStyle = '#00FF9C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$1 = 4 TOKENS', w * 0.5, 55, w - 48);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('INSERT $1 • $5 • $10', w * 0.5, 134, w - 44);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('READY  [ 0040 ]', w * 0.5, 190, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.08,
    transparent: false,
    emissive: '#35D4FF', emissiveIntensity: nightMode ? 1.05 : 0.28,
    dayEmissive: '#35D4FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#35D4FF', nightEmissiveIntensity: 1.05
  });

  const matMarqueeDecal = makeCanvasDecal('mat_changer_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1F3A');
    grad.addColorStop(0.5, '#352256');
    grad.addColorStop(1, '#1B1F3A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(24, 24, w - 48, 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, h - 40, w - 48, 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOKENS', w * 0.5, h * 0.44, w - 72);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('★ ARCADE CHANGE ★', w * 0.5, h * 0.72, w - 72);
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.06,
    transparent: false,
    emissive: '#FFE4A8', emissiveIntensity: nightMode ? 1.10 : 0.22,
    dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.10
  });

  const matServiceDecal = makeCanvasDecal('mat_changer_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(16, 16, w - 32, 40);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE PANEL', w * 0.5, 36, w - 40);
    ctx2d.fillStyle = '#D6DEE8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('120V AC / 60Hz', w * 0.5, 86, w - 40);
    ctx2d.fillText('MODEL TC-8800', w * 0.5, 114, w - 40);
  }, { width: 256, height: 144, roughness: 0.45, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_changer_body) matByName.mat_changer_body.color.set(p.body);
    if (matByName.mat_changer_trim) matByName.mat_changer_trim.color.set(p.trim);
    if (matByName.mat_changer_stripe) matByName.mat_changer_stripe.color.set(p.stripe);
    if (matByName.mat_changer_iron) matByName.mat_changer_iron.color.set(p.iron);
    if (matByName.mat_changer_chrome) matByName.mat_changer_chrome.color.set(p.chrome);
    if (matByName.mat_changer_brass) matByName.mat_changer_brass.color.set(p.brass);
    if (matByName.mat_changer_glow) {
      matByName.mat_changer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_changer_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_changer_glow, gHex, 1.35);
    }
    if (matByName.mat_changer_screen_decal) {
      setDayEmissive(matByName.mat_changer_screen_decal, '#35D4FF', 0.28);
      setNightEmissive(matByName.mat_changer_screen_decal, '#35D4FF', 1.05);
    }
    if (matByName.mat_changer_marquee_decal) {
      setDayEmissive(matByName.mat_changer_marquee_decal, '#FFE4A8', 0.22);
      setNightEmissive(matByName.mat_changer_marquee_decal, '#FFE4A8', 1.10);
    }
  });

  // 1. Leveling Feet & Heavy Pedestal Base
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.65, L.footH * 0.72], [L.rFoot * 0.65, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`changer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.pedW * 0.5 - 0.068 * S), 0, sz * (L.pedD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, 2, smoothVal, 0.96));
  const pedMesh = markNamedPart(makeMesh('pedestal_base', pedGeo, matTrim));
  pedMesh.position.set(0, L.footH + L.pedH * 0.5 - 0.006 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.08 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const kickMesh = makeMesh('pedestal_kickplate', kickGeo, matChrome);
  kickMesh.position.set(0, L.footH + 0.10 * S, L.pedD * 0.5 + 0.004 * S);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.032 * S, L.cabD + 0.024 * S, 0.010 * S, 1, 2.6));
  const collarMesh = makeMesh('pedestal_collar', collarGeo, matIron);
  collarMesh.position.set(0, L.cabBaseY + 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Main Hollow-Front Armored Cabinet & Interior Coin Hoppers
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.056 * S, 0.18 * S, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Interior Vault Hardware (visible when door swings open)
  const hopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.34, 0.24 * S, 0.13 * S, 0.012 * S, 1, 2.6));
  for (const [hi, hx] of [[1, -L.cabW * 0.20], [2, L.cabW * 0.20]]) {
    const hopper = markNamedPart(makeMesh(`vault_hopper_${hi}`, hopperGeo, matIron));
    hopper.position.set(hx, L.cabBaseY + 0.26 * S, L.cabFrontZ - 0.115 * S);
    animGroup.add(hopper);
  }
  hopperGeo.dispose();

  const cashboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.62, 0.20 * S, 0.12 * S, 0.010 * S, 1, 2.6));
  const cashbox = markNamedPart(makeMesh('vault_cashbox', cashboxGeo, matChrome));
  cashbox.position.set(0, L.cabBaseY + 0.62 * S, L.cabFrontZ - 0.115 * S);
  animGroup.add(cashbox);
  cashboxGeo.dispose();

  const tokenColGeo = new THREE.CylinderGeometry(L.rToken, L.rToken, 0.11 * S, 14);
  for (const [ti, tx] of [[1, -L.cabW * 0.22], [2, -L.cabW * 0.14], [3, L.cabW * 0.16]]) {
    const tCol = makeMesh(`vault_token_stack_${ti}`, tokenColGeo, matBrass);
    tCol.position.set(tx, L.cabBaseY + 0.43 * S, L.cabFrontZ - 0.11 * S);
    animGroup.add(tCol);
  }
  tokenColGeo.dispose();

  // Side Racing Stripes, Corner Bumpers & Asymmetric Side Token Cup Caddy
  const sideStripeGeo = makeRoundedBox(0.014 * S, L.cabH * 0.72, L.cabD * 0.54, 0.005 * S, 1, 2.6);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, L.cabD + 0.018 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stripe = makeMesh(`side_stripe_${tag}`, sideStripeGeo, matStripe);
    stripe.position.set(sx * (L.cabW * 0.5 + 0.003 * S), L.cabCenterY, 0);
    animGroup.add(stripe);

    const bumper = makeMesh(`side_bumper_${tag}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.cabBaseY + 0.06 * S, 0);
    animGroup.add(bumper);
  }
  sideStripeGeo.dispose();
  bumperGeo.dispose();

  // Asymmetric Right-Side Token Cup Holder (Hero Asymmetry)
  const caddyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.14 * S, 0.12 * S, 0.012 * S, 1, 2.6));
  const caddyBracket = markNamedPart(makeMesh('side_cup_caddy', caddyBracketGeo, matIron));
  caddyBracket.position.set(-(L.cabW * 0.5 + 0.032 * S), L.cabBaseY + 0.44 * S, 0.04 * S);
  animGroup.add(caddyBracket);
  caddyBracketGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.095 * S], [0.038 * S, 0.095 * S], [0.031 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const sideCup = makeMesh('side_token_cup', cupGeo, matStripe);
  sideCup.position.set(-(L.cabW * 0.5 + 0.044 * S), L.cabBaseY + 0.50 * S, 0.04 * S);
  animGroup.add(sideCup);
  cupGeo.dispose();

  // 3. Back-3/4 & Top-Down Detail (Cooling Louvers, Service Plate, Power Cord, Roof Cap)
  const rearVentGeo = makeRecessedPanel(L.cabW * 0.64, 0.26 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_cooling_vent', rearVentGeo, matIron));
  rearVent.position.set(0, L.cabCenterY + 0.20 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.cabCenterY + 0.12 * S + li * 0.040 * S, -L.cabD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.26;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.52, 0.22 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const rearPlate = makeMesh('rear_service_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.cabCenterY - 0.18 * S, -L.cabD * 0.5 - 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_service_label', rearPlate, matServiceDecal, [L.cabW * 0.44, 0.17 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordPts = [
    [L.cabW * 0.24, L.cabBaseY + 0.10 * S, -L.cabD * 0.5 + 0.015 * S],
    [L.cabW * 0.24, L.cabBaseY + 0.06 * S, -L.cabD * 0.5 - 0.045 * S],
    [L.cabW * 0.18, L.footH + 0.16 * S, -L.pedD * 0.5 - 0.040 * S],
    [L.cabW * 0.10, L.footH + 0.04 * S, -L.pedD * 0.5 - 0.025 * S],
    [0.02 * S, L.footH + 0.018 * S, -L.pedD * 0.5 + 0.012 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCable, 18, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.03 * S, 0.026 * S, L.cabD - 0.03 * S, 0.010 * S, 1, 2.6));
  const roofCap = markNamedPart(makeMesh('cabinet_roof_cap', roofCapGeo, matIron));
  roofCap.position.set(0, L.cabTopY + 0.006 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // 4. Optional Illuminated Top Marquee Crown
  if (hasMarqueeCrown) {
    const mqGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, L.marqueeH, L.marqueeD, 0.024 * S, 2, smoothVal, 0.92));
    const mqMesh = markNamedPart(makeMesh('marquee_crown', mqGeo, matBody));
    mqMesh.position.set(0, L.cabTopY + L.marqueeH * 0.5 - 0.008 * S, -0.012 * S);
    animGroup.add(mqMesh);
    mqGeo.dispose();

    const mqBezelGeo = makeRecessedPanel(L.cabW * 0.84, L.marqueeH * 0.72, 0.034 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
    const mqBezel = makeMesh('marquee_bezel', mqBezelGeo, matChrome);
    mqBezel.position.set(0, L.cabTopY + L.marqueeH * 0.5 - 0.006 * S, L.marqueeD * 0.5 - 0.004 * S);
    animGroup.add(mqBezel);
    mqBezelGeo.dispose();

    mountSurfaceDecal('marquee_sign_decal', mqBezel, matMarqueeDecal, [L.cabW * 0.76, L.marqueeH * 0.56], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const mqStripGeo = makeRoundedBox(L.cabW * 0.80, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const mqStrip = makeMesh('marquee_glow_strip', mqStripGeo, matGlow, false);
    mqStrip.position.set(0, L.cabTopY + L.marqueeH - 0.012 * S, L.marqueeD * 0.5 - 0.006 * S);
    animGroup.add(mqStrip);
    mqStripGeo.dispose();
  }

  // 5. Hinged Front Service Vault Door (Zeroed Rest Pose, Hinge on -X Edge)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.cabCenterY, L.cabFrontZ + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.016 * S, 2, smoothVal));
  const doorPanel = markNamedPart(makeMesh('vault_door_panel', doorPanelGeo, matIron));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Barrel Hinges on -X Door Edge
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072 * S, 10);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matChrome);
    hinge.position.set(0.002 * S, hy, L.doorThick * 0.45);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const doorFaceZ = L.doorThick;

  // LED Display Bezel, Screen Decal & Protective Glass
  const dispW = L.doorW * 0.78;
  const dispH = 0.21 * S;
  const dispY = L.doorH * 0.30;
  const dispBezelGeo = makeRecessedPanel(dispW, dispH, 0.032 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const dispBezel = markNamedPart(makeMesh('led_display_bezel', dispBezelGeo, matTrim));
  dispBezel.position.set(L.doorW * 0.5, dispY, doorFaceZ + 0.010 * S);
  doorOffset.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('led_display_screen', dispBezel, matScreenDecal, [dispW - 0.044 * S, dispH - 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const dispGlassGeo = makeRoundedBox(dispW - 0.040 * S, dispH - 0.040 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const dispGlass = makeMesh('led_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(L.doorW * 0.5, dispY, doorFaceZ + 0.023 * S);
  doorOffset.add(dispGlass);
  dispGlassGeo.dispose();

  // Bill Acceptor (Left) & Coin Acceptor + Reject Button (Right)
  const acceptY = L.doorH * 0.04;
  const billBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.17 * S, 0.032 * S, 0.010 * S, 1, 2.6));
  const billBezel = markNamedPart(makeMesh('bill_acceptor_bezel', billBezelGeo, matTrim));
  billBezel.position.set(L.doorW * 0.28, acceptY, doorFaceZ + 0.012 * S);
  doorOffset.add(billBezel);
  billBezelGeo.dispose();

  const billMouthGeo = makeRoundedBox(0.105 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const billMouth = makeMesh('bill_acceptor_slot', billMouthGeo, matChrome);
  billMouth.position.set(L.doorW * 0.28, acceptY - 0.015 * S, doorFaceZ + 0.028 * S);
  doorOffset.add(billMouth);
  billMouthGeo.dispose();

  const billLedGeo = makeRoundedBox(0.092 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const billLed = makeMesh('bill_acceptor_led', billLedGeo, matGlow, false);
  billLed.position.set(L.doorW * 0.28, acceptY + 0.042 * S, doorFaceZ + 0.028 * S);
  doorOffset.add(billLed);
  billLedGeo.dispose();

  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.17 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const coinPlate = markNamedPart(makeMesh('coin_acceptor_plate', coinPlateGeo, matChrome));
  coinPlate.position.set(L.doorW * 0.72, acceptY, doorFaceZ + 0.010 * S);
  doorOffset.add(coinPlate);
  coinPlateGeo.dispose();

  const coinBtnGeo = makeRoundedBox(L.rButton * 2.1, L.rButton * 2.1, 0.020 * S, 0.006 * S, 1, 2.4);
  const coinBtn = makeMesh('coin_reject_button', coinBtnGeo, matGlow, false);
  coinBtn.position.set(L.doorW * 0.72, acceptY + 0.032 * S, doorFaceZ + 0.024 * S);
  doorOffset.add(coinBtn);
  coinBtnGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.016 * S, 0.046 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const coinSlot = makeMesh('coin_entry_slot', coinSlotGeo, matTrim);
  coinSlot.position.set(L.doorW * 0.72, acceptY - 0.032 * S, doorFaceZ + 0.022 * S);
  doorOffset.add(coinSlot);
  coinSlotGeo.dispose();

  // Chrome T-Handle Vault Lock (Right Edge of Door)
  const lockHousingGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.028 * S, 12);
  const lockHousing = makeMesh('vault_lock_housing', lockHousingGeo, matBrass);
  lockHousing.rotation.x = Math.PI * 0.5;
  lockHousing.position.set(L.doorW - 0.044 * S, -L.doorH * 0.14, doorFaceZ + 0.012 * S);
  doorOffset.add(lockHousing);
  lockHousingGeo.dispose();

  const tHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.012 * S], [0.034 * S, 0.012 * S], [0.034 * S, -0.012 * S], [-0.034 * S, -0.012 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tHandle = markNamedPart(makeMesh('vault_t_handle', tHandleGeo, matChrome));
  tHandle.position.set(L.doorW - 0.044 * S, -L.doorH * 0.14, doorFaceZ + 0.030 * S);
  doorOffset.add(tHandle);
  tHandleGeo.dispose();

  // Lower Recessed Token Dispenser Cup & Hinged Flap
  const trayW = L.doorW * 0.58;
  const trayH = 0.17 * S;
  const trayD = 0.075 * S;
  const trayY = -L.doorH * 0.28;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.020 * S, 0.056 * S, 0.010 * S, { upAxis: '+z' });
  const trayMesh = markNamedPart(makeMesh('token_dispenser_tray', trayGeo, matChrome));
  trayMesh.position.set(L.doorW * 0.5, trayY, doorFaceZ + trayD * 0.5 - 0.014 * S);
  doorOffset.add(trayMesh);
  trayGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('chute_flap_pivot', doorOffset, [L.doorW * 0.5, trayY + trayH * 0.34, doorFaceZ + 0.022 * S], {
    role: 'chute_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: 0
  }));
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW - 0.046 * S, trayH * 0.54, 0.010 * S, 0.004 * S, 1, 2.4));
  const flapMesh = makeMesh('token_chute_flap', flapGeo, matGlass, false);
  flapMesh.position.set(0, -trayH * 0.27, 0.004 * S);
  flapPivot.add(flapMesh);
  flapGeo.dispose();

  // Gleaming Brass Arcade Tokens inside the Dispenser Tray
  const coinGeo = new THREE.CylinderGeometry(L.rToken, L.rToken, 0.006 * S, 14);
  for (const [ci, cx, cy, cz, rx] of [
    [1, -0.045, 0.005, 0.012, 0.0],
    [2, -0.012, 0.005, 0.018, 0.0],
    [3,  0.032, 0.005, 0.010, 0.0],
    [4, -0.026, 0.011, 0.015, 0.14],
    [5,  0.014, 0.011, 0.016, -0.12]
  ]) {
    const coin = makeMesh(`dispensed_token_${ci}`, coinGeo, matBrass);
    coin.position.set(L.doorW * 0.5 + cx * S, trayY - trayH * 0.5 + 0.024 * S + cy * S, doorFaceZ + cz * S);
    coin.rotation.x = rx;
    doorOffset.add(coin);
  }
  coinGeo.dispose();

  // Decorative Front LED Accent Bar below Display
  const accentBarGeo = makeRoundedBox(L.doorW * 0.76, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const accentBar = makeMesh('door_accent_led_bar', accentBarGeo, matGlow, false);
  accentBar.position.set(L.doorW * 0.5, -L.doorH * 0.43, doorFaceZ + 0.006 * S);
  doorOffset.add(accentBar);
  accentBarGeo.dispose();

  // 6. Standard Hardware Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cabBaseY + 0.44 * S, L.cabFrontZ - 0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', doorOffset, [L.doorW * 0.5, trayY - trayH * 0.22, doorFaceZ + 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arcade_token_changer',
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