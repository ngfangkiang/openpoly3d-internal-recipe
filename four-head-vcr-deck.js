// Asset: four_head_vcr_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Four-Head Hi-Fi VHS VCR Deck with hinged cassette dust flap, sliding tape carriage, VFD display, and jog/shuttle dial.
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'four_head_vcr_deck',
  name: 'Four-Head VCR Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro', 'vcr', 'vhs', 'electronics', 'vintage', '80s', '90s', 'hifi', 'deck'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of VCR chassis for stacking a CRT TV, remote control, or VHS tape box',
    interior_socket: 'Inside the VHS cassette loading bay for inserting a VHS tape pickup',
    slot_1: 'Rear A/V port cluster for connecting composite RCA or coaxial cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_hifi',
      options: ['obsidian_hifi', 'champagne_silver', 'woodgrain_80s']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.94,
      step: 0.04
    },
    hasVhsTape: {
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
      min: 0.65,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Hi-Fi Deck',
      values: { colorway: 'obsidian_hifi', accentColor: '', deckWidth: 0.78, hasVhsTape: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver Deck',
      values: { colorway: 'champagne_silver', accentColor: '', deckWidth: 0.66, hasVhsTape: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Woodgrain 80s Ejected',
      values: { colorway: 'woodgrain_80s', accentColor: '', deckWidth: 0.94, hasVhsTape: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight VFD Playback',
      values: { colorway: 'obsidian_hifi', accentColor: '#00E5FF', deckWidth: 0.82, hasVhsTape: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Studio Deck',
      values: { colorway: 'champagne_silver', accentColor: '#FF9E2C', deckWidth: 0.86, hasVhsTape: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'vhs_cassette_stack',
    'infrared_vcr_remote',
    'crt_media_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_hifi', 'champagne_silver', 'woodgrain_80s'], 'obsidian_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.66, 0.94, 0.78);
  const hasVhsTape = options.hasVhsTape !== undefined ? Boolean(options.hasVhsTape) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasVhsTape, openAmount, nightMode, scale: scaleVal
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
    obsidian_hifi: {
      chassis: '#2A2F38', fascia: '#1F242C', trim: '#A8B4C2', cheek: '#232830',
      buttons: '#38404C', gold: '#D4A24C', vfd: '#00E5FF', powerLed: '#3FB950', recLed: '#FF3B6B'
    },
    champagne_silver: {
      chassis: '#8A929E', fascia: '#B8C0CA', trim: '#DCE3EC', cheek: '#6D7580',
      buttons: '#9BA4B0', gold: '#E0B45A', vfd: '#2CF5B8', powerLed: '#3FB950', recLed: '#FF4D5A'
    },
    woodgrain_80s: {
      chassis: '#353942', fascia: '#262A32', trim: '#C8B088', cheek: '#7A4B2A',
      buttons: '#4A505C', gold: '#D9A441', vfd: '#FF9E2C', powerLed: '#FF9E2C', recLed: '#FF3B4E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_hifi;
  const vfdHex = resolveHex(accentColor, pal.vfd);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const bodyH = 0.165 * S;
  const bodyD = 0.48 * S;
  const footH = 0.030 * S;
  const rFoot = 0.042 * S;
  const fasciaD = 0.088 * S;
  const rearBoxD = bodyD - fasciaD;
  const rearBoxZ = -bodyD * 0.5 + rearBoxD * 0.5;
  const fasciaBackZ = bodyD * 0.5 - fasciaD;
  const frontZ = bodyD * 0.5;
  const bodyCenterY = footH + bodyH * 0.5;
  const upperBandH = bodyH * 0.56;
  const lowerBandH = bodyH - upperBandH;
  const upperCenterY = footH + lowerBandH + upperBandH * 0.5;
  const lowerCenterY = footH + lowerBandH * 0.5;

  const slotW = deckW * 0.44;
  const slotH = upperBandH * 0.74;
  const slotX = -deckW * 0.5 + 0.036 * S + slotW * 0.5;
  const slotTopY = upperCenterY + slotH * 0.5;
  const slotCenterZ = fasciaBackZ + fasciaD * 0.5;

  const vfdW = deckW * 0.30;
  const vfdH = upperBandH * 0.68;
  const vfdX = slotX + slotW * 0.5 + 0.026 * S + vfdW * 0.5;

  const dialX = deckW * 0.5 - 0.068 * S;
  const dialY = upperCenterY - 0.004 * S;
  const rDial = 0.036 * S;
  const flapH = slotH - 0.012 * S;
  const traySlideMax = 0.095 * S;

  const L = strictLayout({
    S, deckW, bodyH, bodyD, footH, rFoot, fasciaD, rearBoxD, rearBoxZ,
    fasciaBackZ, frontZ, bodyCenterY, upperBandH, lowerBandH, upperCenterY, lowerCenterY,
    slotW, slotH, slotX, slotTopY, slotCenterZ, vfdW, vfdH, vfdX, dialX, dialY, rDial,
    flapH, traySlideMax, hasVhsTape, openAmount
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matChassis = makeMat('mat_vcr_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.62, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matFascia = makeMat('mat_vcr_fascia', 'primary_surface', {
    color: pal.fascia, roughness: 0.44, metalness: 0.24, microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_vcr_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCheek = makeMat('mat_vcr_cheek', colorway === 'woodgrain_80s' ? 'wood_natural' : 'secondary_trim', {
    color: pal.cheek,
    roughness: colorway === 'woodgrain_80s' ? 0.72 : 0.58,
    metalness: colorway === 'woodgrain_80s' ? 0.03 : 0.16,
    microTexture: true,
    microKind: colorway === 'woodgrain_80s' ? 'wood' : 'panel_lines'
  });
  const matRubber = makeMat('mat_vcr_rubber', 'secondary_trim', {
    color: '#1A1D22', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matButton = makeMat('mat_vcr_button', 'secondary_trim', {
    color: pal.buttons, roughness: 0.42, metalness: 0.18
  });
  const matGold = makeMat('mat_vcr_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_vcr_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTapeShell = makeMat('mat_vcr_tape_shell', 'secondary_trim', {
    color: '#20242A', roughness: 0.52, metalness: 0.06, microTexture: true, microKind: 'knurled_grip'
  });
  const matTapeSpool = makeMat('mat_vcr_tape_spool', 'secondary_trim', {
    color: '#ECE9DF', roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_vcr_glass', 'glass_clear', {
    color: '#1E2D38', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matPowerLed = makeMat('mat_vcr_power_led', 'emissive_core', {
    color: pal.powerLed, roughness: 0.18, metalness: 0.08,
    emissive: pal.powerLed, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: pal.powerLed, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.powerLed, nightEmissiveIntensity: 1.45
  });
  const matRecLed = makeMat('mat_vcr_rec_led', 'emissive_core', {
    color: pal.recLed, roughness: 0.18, metalness: 0.08,
    emissive: pal.recLed, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: pal.recLed, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.recLed, nightEmissiveIntensity: 1.30
  });
  const matVfdGlow = makeMat('mat_vcr_vfd_glow', 'emissive_core', {
    color: vfdHex, roughness: 0.16, metalness: 0.06,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.25,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_vcr_rca_yellow', 'cloth_accent', { color: '#E8C538', roughness: 0.38, metalness: 0.08 });
  const matRcaWhite = makeMat('mat_vcr_rca_white', 'cloth_accent', { color: '#E8EDF2', roughness: 0.38, metalness: 0.08 });
  const matRcaRed = makeMat('mat_vcr_rca_red', 'cloth_accent', { color: '#D93B48', roughness: 0.38, metalness: 0.08 });

  const matVfdDecal = makeCanvasDecal('mat_vcr_vfd_decal', (ctx, w, h) => {
    ctx.fillStyle = '#071219';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#153242';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.fillStyle = vfdHex;
    ctx.font = 'bold 58px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('12:00', 24, h * 0.42, w * 0.48);

    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('SP  4-HEAD  HI-FI', 24, h * 0.78, w * 0.56);

    ctx.fillStyle = '#3FB950';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('STEREO', w - 22, h * 0.28, w * 0.32);

    const bars = 9;
    const barW = 14;
    const startX = w - 22 - bars * (barW + 4);
    for (let i = 0; i < bars; i++) {
      const bx = startX + i * (barW + 4);
      ctx.fillStyle = i >= 7 ? '#FF3B6B' : (i >= 5 ? '#FF9E2C' : vfdHex);
      ctx.fillRect(bx, h * 0.48, barW, 12);
      if (i < 7) ctx.fillRect(bx, h * 0.66, barW, 12);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.08,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.24,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matFlapDecal = makeCanvasDecal('mat_vcr_flap_decal', (ctx, w, h) => {
    ctx.fillStyle = '#181C22';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#C8A24C';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#E6EDF5';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('VHS', 28, h * 0.50, 120);
    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('4-HEAD HI-FI STEREO', w - 28, h * 0.50, w - 180);
  }, { width: 512, height: 112, roughness: 0.36, metalness: 0.22 });

  const matTopBadgeDecal = makeCanvasDecal('mat_vcr_top_badge', (ctx, w, h) => {
    ctx.fillStyle = '#1D222B';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8FA0B4';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#E0E8F2';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DA-4 PRO HELICAL SCAN', w * 0.5, h * 0.38, w - 32);
    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 17px monospace';
    ctx.fillText('AUTO TRACKING · 4 VIDEO HEADS', w * 0.5, h * 0.72, w - 32);
  }, { width: 384, height: 96, roughness: 0.34, metalness: 0.24 });

  const matRearSpecDecal = makeCanvasDecal('mat_vcr_rear_spec', (ctx, w, h) => {
    ctx.fillStyle = '#DCE2E8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#222830';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#1A1F26';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('MODEL: OP-VCR4000', 22, 18, w - 44);
    ctx.font = '18px monospace';
    ctx.fillText('4-HEAD HI-FI STEREO DECK', 22, 52, w - 44);
    ctx.fillText('AC 120V ~ 60Hz  24W', 22, 82, w - 44);
  }, { width: 320, height: 128, roughness: 0.52, metalness: 0.08 });

  const matTapeLabelDecal = makeCanvasDecal('mat_vcr_tape_label', (ctx, w, h) => {
    ctx.fillStyle = '#F5EFE2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#D93B48';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillRect(0, 26, w, 12);
    ctx.fillStyle = '#1E242C';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('T-120 HQ · MASTER ARCHIVE', w * 0.5, h * 0.68, w - 28);
  }, { width: 320, height: 96, roughness: 0.58, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_hifi;
    const glowHex = rHex(applied.accentColor, p.vfd);
    if (matByName.mat_vcr_chassis) matByName.mat_vcr_chassis.color.set(p.chassis);
    if (matByName.mat_vcr_fascia) matByName.mat_vcr_fascia.color.set(p.fascia);
    if (matByName.mat_vcr_trim) matByName.mat_vcr_trim.color.set(p.trim);
    if (matByName.mat_vcr_cheek) matByName.mat_vcr_cheek.color.set(p.cheek);
    if (matByName.mat_vcr_button) matByName.mat_vcr_button.color.set(p.buttons);
    if (matByName.mat_vcr_gold) matByName.mat_vcr_gold.color.set(p.gold);
    if (matByName.mat_vcr_power_led) {
      matByName.mat_vcr_power_led.color.set(p.powerLed);
      setDayEmissive(matByName.mat_vcr_power_led, p.powerLed, 0.28);
      setNightEmissive(matByName.mat_vcr_power_led, p.powerLed, 1.45);
    }
    if (matByName.mat_vcr_rec_led) {
      matByName.mat_vcr_rec_led.color.set(p.recLed);
      setDayEmissive(matByName.mat_vcr_rec_led, p.recLed, 0.22);
      setNightEmissive(matByName.mat_vcr_rec_led, p.recLed, 1.30);
    }
    if (matByName.mat_vcr_vfd_glow) {
      matByName.mat_vcr_vfd_glow.color.set(glowHex);
      setDayEmissive(matByName.mat_vcr_vfd_glow, glowHex, 0.25);
      setNightEmissive(matByName.mat_vcr_vfd_glow, glowHex, 1.35);
    }
    if (matByName.mat_vcr_vfd_decal) {
      setDayEmissive(matByName.mat_vcr_vfd_decal, glowHex, 0.24);
      setNightEmissive(matByName.mat_vcr_vfd_decal, glowHex, 1.15);
    }
  });

  // 1. Feet (4 watertight lathe feet with metallic collar rings)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.96, L.footH * 0.65],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.25],
    [L.rFoot * 1.04, L.footH * 0.25],
    [L.rFoot * 1.04, L.footH * 0.48],
    [0, L.footH * 0.48]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - 0.085 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.082 * S);
      const foot = makeMesh(`vcr_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`vcr_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matGold);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main Rear/Mid Chassis Box (stops cleanly behind the recessed front fascia bays)
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.bodyH, L.rearBoxD, 0.014 * S, 2, smooth));
  const chassisMesh = markNamedPart(makeMesh('vcr_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, L.rearBoxZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Lower full-width front fascia block (sits cleanly below the upper cassette & VFD bays)
  const lowerFasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.008 * S, L.lowerBandH, L.fasciaD + 0.010 * S, 0.010 * S, 2, smooth));
  const lowerFascia = markNamedPart(makeMesh('vcr_lower_fascia', lowerFasciaGeo, matFascia));
  lowerFascia.position.set(0, L.lowerCenterY, L.fasciaBackZ + L.fasciaD * 0.5 - 0.005 * S);
  animGroup.add(lowerFascia);
  lowerFasciaGeo.dispose();

  // Upper front fascia filler piers (left end, center divider, right dial block, top rail)
  const leftPierW = (L.slotX - L.slotW * 0.5) - (-L.deckW * 0.5 + 0.004 * S);
  const leftPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(leftPierW, L.upperBandH, L.fasciaD, 0.008 * S, 1, smooth));
  const leftPier = makeMesh('vcr_fascia_pier_l', leftPierGeo, matFascia);
  leftPier.position.set(-L.deckW * 0.5 + 0.004 * S + leftPierW * 0.5, L.upperCenterY, L.slotCenterZ);
  animGroup.add(leftPier);
  leftPierGeo.dispose();

  const midPierW = (L.vfdX - L.vfdW * 0.5) - (L.slotX + L.slotW * 0.5);
  const midPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(midPierW + 0.006 * S, L.upperBandH, L.fasciaD, 0.006 * S, 1, smooth));
  const midPier = makeMesh('vcr_fascia_pier_mid', midPierGeo, matFascia);
  midPier.position.set(L.slotX + L.slotW * 0.5 + midPierW * 0.5, L.upperCenterY, L.slotCenterZ);
  animGroup.add(midPier);
  midPierGeo.dispose();

  const rightPierW = (L.deckW * 0.5 - 0.004 * S) - (L.vfdX + L.vfdW * 0.5);
  const rightPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(rightPierW + 0.004 * S, L.upperBandH, L.fasciaD, 0.008 * S, 1, smooth));
  const rightPier = makeMesh('vcr_fascia_pier_r', rightPierGeo, matFascia);
  rightPier.position.set(L.vfdX + L.vfdW * 0.5 + rightPierW * 0.5 - 0.002 * S, L.upperCenterY, L.slotCenterZ);
  animGroup.add(rightPier);
  rightPierGeo.dispose();

  const topHeaderH = (L.upperBandH - L.slotH) * 0.5 + 0.006 * S;
  const topHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.012 * S, topHeaderH, L.fasciaD, 0.006 * S, 1, smooth));
  const topHeader = makeMesh('vcr_fascia_top_rail', topHeaderGeo, matFascia);
  topHeader.position.set(0, L.footH + L.bodyH - topHeaderH * 0.5, L.slotCenterZ);
  animGroup.add(topHeader);
  topHeaderGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.016 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const waistTrim = markNamedPart(makeMesh('vcr_waist_trim', waistTrimGeo, matTrim));
  waistTrim.position.set(0, L.footH + L.lowerBandH, L.frontZ + 0.004 * S);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // Side Cheek Panels (Woodgrain on 80s colorway, sculpted dark/silver cheeks otherwise)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH - 0.012 * S, L.bodyD - 0.024 * S, 0.006 * S, 1, smooth));
  const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`vcr_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.deckW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(cheek);

    for (const sz of [-0.36, 0.34]) {
      const screw = makeMesh(`vcr_side_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matTrim);
      screw.rotation.z = Math.PI * 0.5;
      screw.position.set(sx * (L.deckW * 0.5 + 0.011 * S), L.bodyCenterY - 0.032 * S, sz * L.bodyD);
      animGroup.add(screw);
    }
  }
  cheekGeo.dispose();
  screwGeo.dispose();

  // 3. Top Stamped Lid, Louvered Cooling Vents & Top Spec Badge (Top-Down Detail)
  const topCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.028 * S, 0.012 * S, L.bodyD - 0.032 * S, 0.005 * S, 1, smooth));
  const topCover = markNamedPart(makeMesh('vcr_top_cover', topCoverGeo, matChassis));
  topCover.position.set(0, L.footH + L.bodyH + 0.004 * S, -0.004 * S);
  animGroup.add(topCover);
  topCoverGeo.dispose();

  const ventPanelGeo = makeRecessedPanel(L.deckW * 0.34, 0.012 * S, 0.12 * S, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const ventSlatGeo = makeRoundedBox(L.deckW * 0.30, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (const [vIdx, vx] of [[1, -L.deckW * 0.22], [2, L.deckW * 0.22]]) {
    const vent = makeMesh(`vcr_top_vent_${vIdx}`, ventPanelGeo, matRubber);
    vent.position.set(vx, L.footH + L.bodyH + 0.008 * S, -L.bodyD * 0.16);
    animGroup.add(vent);

    for (let s = 0; s < 4; s++) {
      const slat = makeMesh(`vcr_top_slat_${vIdx}_${s}`, ventSlatGeo, matChassis);
      slat.position.set(vx, L.footH + L.bodyH + 0.011 * S, -L.bodyD * 0.21 + s * 0.024 * S);
      animGroup.add(slat);
    }
  }
  ventPanelGeo.dispose();
  ventSlatGeo.dispose();

  mountSurfaceDecal('vcr_top_badge_decal', topCover, matTopBadgeDecal, [0.24 * S, 0.062 * S], {
    face: '+y',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Recessed VHS Cassette Bay + Hinged Dust Flap + Sliding Tape Carriage
  const bayGeo = makeRecessedPanel(L.slotW, L.slotH, L.fasciaD, 0.010 * S, L.fasciaD * 0.82, 0.005 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('vcr_cassette_bay', bayGeo, matRubber));
  bayMesh.position.set(L.slotX, L.upperCenterY, L.slotCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [L.slotX, L.slotTopY - 0.008 * S, L.frontZ - 0.006 * S], {
    role: 'cassette_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 1.38, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.024 * S, L.flapH, 0.009 * S, 0.003 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('vcr_cassette_flap', flapGeo, matFascia));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('vcr_flap_decal', flapMesh, matFlapDecal, [L.slotW - 0.044 * S, L.flapH * 0.72], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: flapOffset
  });

  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_cassette_pivot', animGroup, [L.slotX, L.upperCenterY - 0.007 * S, L.slotCenterZ - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', [0, 0, 0], [0, 0, openAmount * L.traySlideMax]);

  const cradleW = L.slotW - 0.036 * S;
  const cradleD = L.fasciaD * 0.72;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.008 * S, cradleD, 0.002 * S, 1, 2.6));
  const cradleMesh = markNamedPart(makeMesh('vcr_tape_cradle', cradleGeo, matSteel));
  cradleMesh.position.set(0, -0.016 * S, 0);
  trayOffset.add(cradleMesh);
  cradleGeo.dispose();

  const railGeo = makeRoundedBox(0.008 * S, 0.016 * S, cradleD, 0.002 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`vcr_cradle_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    rail.position.set(sx * (cradleW * 0.5 - 0.005 * S), -0.008 * S, 0);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  if (hasVhsTape) {
    const tapeW = cradleW - 0.018 * S;
    const tapeH = 0.024 * S;
    const tapeD = cradleD * 0.92;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.6));
    const tapeMesh = markNamedPart(makeMesh('vcr_vhs_cassette', tapeGeo, matTapeShell));
    tapeMesh.position.set(0, 0.001 * S, 0.002 * S);
    trayOffset.add(tapeMesh);
    tapeGeo.dispose();

    const rReel = 0.018 * S;
    const reelGeo = new THREE.CylinderGeometry(rReel, rReel, 0.006 * S, 14);
    for (const sx of [-1, 1]) {
      const reel = makeMesh(`vcr_vhs_reel_${sx > 0 ? 'l' : 'r'}`, reelGeo, matTapeSpool);
      reel.position.set(sx * (tapeW * 0.24), tapeH * 0.5 + 0.001 * S, 0.002 * S);
      trayOffset.add(reel);
    }
    reelGeo.dispose();

    mountSurfaceDecal('vcr_vhs_spine_decal', tapeMesh, matTapeLabelDecal, [tapeW * 0.82, tapeH * 0.68], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: trayOffset
    });
  }

  // 5. Recessed VFD Clock / Counter Display + Protective Glass Lens
  const vfdBayGeo = makeRecessedPanel(L.vfdW, L.vfdH, L.fasciaD, 0.010 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' });
  const vfdBay = markNamedPart(makeMesh('vcr_vfd_bay', vfdBayGeo, matRubber));
  vfdBay.position.set(L.vfdX, L.upperCenterY, L.slotCenterZ);
  animGroup.add(vfdBay);
  vfdBayGeo.dispose();

  const vfdBackPlateGeo = makeRoundedBox(L.vfdW - 0.022 * S, L.vfdH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const vfdBackPlate = makeMesh('vcr_vfd_screen', vfdBackPlateGeo, matRubber);
  vfdBackPlate.position.set(L.vfdX, L.upperCenterY, L.frontZ - 0.018 * S);
  animGroup.add(vfdBackPlate);
  vfdBackPlateGeo.dispose();

  mountSurfaceDecal('vcr_vfd_display_decal', vfdBackPlate, matVfdDecal, [L.vfdW - 0.028 * S, L.vfdH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.018 * S, L.vfdH - 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const vfdGlass = markNamedPart(makeMesh('vcr_vfd_glass', vfdGlassGeo, matGlass, false));
  vfdGlass.position.set(L.vfdX, L.upperCenterY, L.frontZ - 0.004 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // 6. Pro Rotary Jog / Shuttle Dial (Right Upper Fascia)
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [L.dialX, L.dialY, L.frontZ], {
    role: 'jog_shuttle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const shuttleGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.014 * S],
    [L.rDial * 0.88, 0.018 * S],
    [L.rDial * 0.72, 0.018 * S],
    [L.rDial * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], 20);
  const shuttleMesh = markNamedPart(makeMesh('vcr_jog_shuttle', shuttleGeo, matTrim));
  shuttleMesh.rotation.x = Math.PI * 0.5;
  jogPivot.add(shuttleMesh);
  shuttleGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
  const dimple = makeMesh('vcr_jog_dimple', dimpleGeo, matVfdGlow, false);
  dimple.position.set(0, L.rDial * 0.44, 0.023 * S);
  jogPivot.add(dimple);
  dimpleGeo.dispose();

  // 7. Lower Fascia Tactile Controls (Power, Eject, Transport Buttons, Front A/V Jacks)
  const powerBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const powerBtn = markNamedPart(makeMesh('vcr_power_button', powerBtnGeo, matButton));
  powerBtn.position.set(-L.deckW * 0.5 + 0.048 * S, L.lowerCenterY, L.frontZ + 0.004 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const powerLed = makeMesh('vcr_power_led', ledGeo, matPowerLed, false);
  powerLed.position.set(-L.deckW * 0.5 + 0.048 * S, L.lowerCenterY + 0.018 * S, L.frontZ + 0.005 * S);
  animGroup.add(powerLed);

  const ejectBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const ejectBtn = markNamedPart(makeMesh('vcr_eject_button', ejectBtnGeo, matTrim));
  ejectBtn.position.set(-L.deckW * 0.5 + 0.112 * S, L.lowerCenterY, L.frontZ + 0.004 * S);
  animGroup.add(ejectBtn);
  ejectBtnGeo.dispose();

  const transBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const transStartX = -L.deckW * 0.18;
  const transStep = 0.044 * S;
  for (let i = 0; i < 5; i++) {
    const bx = transStartX + i * transStep;
    const btn = makeMesh(`vcr_transport_btn_${i + 1}`, transBtnGeo, i === 2 ? matTrim : matButton);
    btn.position.set(bx, L.lowerCenterY, L.frontZ + 0.004 * S);
    animGroup.add(btn);
    if (i === 4) {
      const recPip = makeMesh('vcr_rec_led', ledGeo, matRecLed, false);
      recPip.position.set(bx, L.lowerCenterY + 0.016 * S, L.frontZ + 0.005 * S);
      animGroup.add(recPip);
    }
  }
  transBtnGeo.dispose();
  ledGeo.dispose();

  // Front-Right Utility Composite A/V Input Jacks (Yellow / White / Red)
  const frontAvBayGeo = makeRecessedPanel(0.115 * S, 0.032 * S, 0.018 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' });
  const frontAvBay = makeMesh('vcr_front_av_bay', frontAvBayGeo, matRubber);
  frontAvBay.position.set(L.deckW * 0.5 - 0.088 * S, L.lowerCenterY, L.frontZ - 0.002 * S);
  animGroup.add(frontAvBay);
  frontAvBayGeo.dispose();

  const rJack = 0.0085 * S;
  const jackRingGeo = makeLatheProfile([
    [0, 0],
    [rJack, 0],
    [rJack, 0.012 * S],
    [rJack * 0.65, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  const frontAvMats = [matRcaYellow, matRcaWhite, matRcaRed];
  for (let j = 0; j < 3; j++) {
    const jack = makeMesh(`vcr_front_rca_${j + 1}`, jackRingGeo, frontAvMats[j]);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(L.deckW * 0.5 - 0.118 * S + j * 0.030 * S, L.lowerCenterY, L.frontZ - 0.006 * S);
    animGroup.add(jack);
  }

  // 8. Rear I/O Panel, 6x RCA Composite Jacks, Coaxial RF Connectors, AC Inlet & Spec Plate (Back-3/4 Polish)
  const rearZ = -L.bodyD * 0.5;
  const rearIoPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.44, L.bodyH * 0.64, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearIoPlate = markNamedPart(makeMesh('vcr_rear_io_plate', rearIoPlateGeo, matRubber));
  rearIoPlate.position.set(-L.deckW * 0.18, L.bodyCenterY, rearZ - 0.004 * S);
  animGroup.add(rearIoPlate);
  rearIoPlateGeo.dispose();

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const rca = makeMesh(`vcr_rear_rca_${row}_${col}`, jackRingGeo, frontAvMats[col]);
      rca.rotation.x = -Math.PI * 0.5;
      rca.position.set(
        -L.deckW * 0.30 + col * 0.034 * S,
        L.bodyCenterY + (row === 0 ? 0.020 * S : -0.020 * S),
        rearZ - 0.008 * S
      );
      animGroup.add(rca);
    }
  }
  jackRingGeo.dispose();

  const coaxGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.010 * S],
    [0.009 * S, 0.012 * S],
    [0.009 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  for (let c = 0; c < 2; c++) {
    const coax = makeMesh(`vcr_rear_coax_${c + 1}`, coaxGeo, matSteel);
    coax.rotation.x = -Math.PI * 0.5;
    coax.position.set(-L.deckW * 0.06, L.bodyCenterY + (c === 0 ? 0.022 * S : -0.022 * S), rearZ - 0.006 * S);
    animGroup.add(coax);
  }
  coaxGeo.dispose();

  const acInletGeo = makeRecessedPanel(0.052 * S, 0.034 * S, 0.014 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const acInlet = markNamedPart(makeMesh('vcr_rear_ac_inlet', acInletGeo, matRubber));
  acInlet.position.set(L.deckW * 0.38, L.bodyCenterY - 0.018 * S, rearZ - 0.003 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  mountSurfaceDecal('vcr_rear_spec_decal', chassisMesh, matRearSpecDecal, [0.16 * S, 0.064 * S], {
    face: '-z',
    offsetUV: [-L.deckW * 0.16, 0.008 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOffset, [0, 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.deckW * 0.18, L.bodyCenterY, rearZ - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_vcr_deck',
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