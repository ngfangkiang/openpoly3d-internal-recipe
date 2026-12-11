// Asset: subway_ticket_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Metro Ticket Kiosk (hinge_mechanism: left-hinged service bay door + prismatic ticket dispenser slide)
// Massing: Grounded plinth -> stepped lower service cabinet + ergonomic NFC/bill console -> recessed touchscreen bay -> optional illuminated marquee

export const meta = {
  id: 'subway_ticket_kiosk',
  name: 'Subway Ticket Kiosk',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'transit', 'kiosk', 'ticket', 'signage', 'urban', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower maintenance bay for ticket paper rolls, cash cassettes, or diagnostic pickups',
    top_stack: 'Top center of roof cap or marquee housing for cameras, beacons, or small station props',
    slot_1: 'Front ergonomic console shelf for transit cards, coffee cups, or small commuter items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'tokyo_emerald', 'london_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.68,
      max: 1.04,
      step: 0.04
    },
    hasTopMarquee: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Terminal',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.82, hasTopMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wallside Unit',
      values: { colorway: 'tokyo_emerald', accentColor: '', kioskWidth: 0.68, hasTopMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Hub Kiosk',
      values: { colorway: 'london_crimson', accentColor: '', kioskWidth: 1.04, hasTopMarquee: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Express Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskWidth: 0.86, hasTopMarquee: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Emerald Kiosk',
      values: { colorway: 'tokyo_emerald', accentColor: '#FF9E2C', kioskWidth: 0.94, hasTopMarquee: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'subway_turnstile_gate',
    'metro_platform_bench',
    'station_route_map_board',
    'transit_smart_card_reader'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'tokyo_emerald', 'london_crimson'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.68, 1.04, 0.82);
  const hasTopMarquee = options.hasTopMarquee !== undefined ? Boolean(options.hasTopMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasTopMarquee, openAmount, nightMode, scale: scaleVal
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
    metro_blue:     { body: '#2F6FD6', plinth: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', dark: '#3A414A', glow: '#00E5FF', stripe: '#FF9E2C' },
    tokyo_emerald:  { body: '#2E8B57', plinth: '#31373F', steel: '#C2CCD6', brass: '#E0AE52', dark: '#384048', glow: '#4AF2A1', stripe: '#F2C94C' },
    london_crimson: { body: '#C93B4B', plinth: '#2C3038', steel: '#BCC6D2', brass: '#D9A74A', dark: '#3C3F47', glow: '#FF9E2C', stripe: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = kioskWidth * S;
  const bodyD = 0.44 * S;
  const footH = 0.024 * S;
  const plinthH = 0.11 * S;
  const bodyH = 1.62 * S;
  const bodyBotY = footH + plinthH - 0.008 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const bodyFrontZ = bodyD * 0.5;
  const bodyBackZ = -bodyD * 0.5;

  const serviceBayW = bodyW * 0.86;
  const serviceBayH = 0.66 * S;
  const serviceBayD = 0.22 * S;
  const serviceRecess = 0.16 * S;
  const serviceBayY = bodyBotY + 0.05 * S + serviceBayH * 0.5;
  const serviceBayZ = bodyFrontZ + 0.065 * S;
  const serviceFrontZ = serviceBayZ + serviceBayD * 0.5;
  const serviceTopY = serviceBayY + serviceBayH * 0.5;

  const consoleH = 0.105 * S;
  const consoleD = serviceBayD + 0.05 * S;
  const consoleY = serviceTopY + consoleH * 0.5 - 0.008 * S;
  const consoleZ = bodyFrontZ + consoleD * 0.5 - 0.035 * S;
  const consoleFrontZ = consoleZ + consoleD * 0.5;

  const screenBayW = bodyW * 0.84;
  const screenBayH = 0.64 * S;
  const screenBayD = 0.10 * S;
  const screenRecess = 0.044 * S;
  const screenBayY = consoleY + consoleH * 0.5 + 0.055 * S + screenBayH * 0.5;
  const screenBayZ = bodyFrontZ + 0.016 * S;
  const screenFrontZ = screenBayZ + screenBayD * 0.5;
  const screenFloorZ = screenFrontZ - screenRecess;

  const roofH = 0.058 * S;
  const roofY = bodyTopY + roofH * 0.5 - 0.008 * S;
  const roofTopY = roofY + roofH * 0.5;

  const marqueeH = 0.21 * S;
  const marqueeD = 0.14 * S;
  const marqueeW = bodyW * 0.94;
  const marqueeY = roofTopY + 0.095 * S + marqueeH * 0.5;

  const doorW = serviceBayW - 0.046 * S;
  const doorH = serviceBayH - 0.046 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = serviceBayY;
  const doorHingeZ = serviceFrontZ + 0.008 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, bodyH, bodyBotY, bodyCenterY, bodyTopY, bodyFrontZ, bodyBackZ,
    serviceBayW, serviceBayH, serviceBayD, serviceRecess, serviceBayY, serviceBayZ, serviceFrontZ, serviceTopY,
    consoleH, consoleD, consoleY, consoleZ, consoleFrontZ,
    screenBayW, screenBayH, screenBayD, screenRecess, screenBayY, screenBayZ, screenFrontZ, screenFloorZ,
    roofH, roofY, roofTopY, marqueeH, marqueeD, marqueeW, marqueeY,
    doorW, doorH, doorThick, doorHingeX, doorHingeY, doorHingeZ,
    smooth: clamp(roleProfile.smoothness, 2.15, 2.65, 2.35)
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_kiosk_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.65
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1B2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, 72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO TICKETS', 24, 48, w - 130);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(w - 96, 16, 74, 40);
    ctx2d.fillStyle = '#0F1B2B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('M1', w - 59, 44, 66);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 160); ctx2d.lineTo(220, 160); ctx2d.lineTo(290, 230); ctx2d.lineTo(465, 230);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 265); ctx2d.lineTo(185, 265); ctx2d.lineTo(260, 160); ctx2d.lineTo(465, 160);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#4AF2A1';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(150, 108); ctx2d.lineTo(150, 315);
    ctx2d.stroke();

    for (const [sx, sy] of [[80, 160], [150, 160], [220, 160], [340, 230], [425, 230], [150, 265], [385, 160]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#0F1B2B';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1D3554';
    ctx2d.fillRect(24, 345, 220, 132);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 345, 220, 132);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SINGLE RIDE', 134, 400, 196);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('$2.75', 134, 452, 196);

    ctx2d.fillStyle = '#1D3554';
    ctx2d.fillRect(268, 345, 220, 132);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(268, 345, 220, 132);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DAY PASS', 378, 400, 196);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('$9.50', 378, 452, 196);
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    for (const rArc of [18, 32, 46]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, rArc, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.1,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.fillStyle = pal.body;
    ctx2d.beginPath();
    ctx2d.arc(64, h * 0.46, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('M', 64, h * 0.62, 64);
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS & PASSES', 120, h * 0.60, w - 140);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matRearPlateDecal = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO TRANSIT AUTH', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TERMINAL UNIT 04-B', w * 0.5, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_brass) matByName.mat_kiosk_brass.color.set(p.brass);
    if (matByName.mat_kiosk_dark) matByName.mat_kiosk_dark.color.set(p.dark);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.45);
    }
    if (matByName.mat_kiosk_nfc_decal) {
      setDayEmissive(matByName.mat_kiosk_nfc_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_kiosk_nfc_decal, gHex, 1.15);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#FFFFFF', 0.30);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_kiosk_marquee_decal) {
      setDayEmissive(matByName.mat_kiosk_marquee_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_kiosk_marquee_decal, '#FFFFFF', 1.10);
    }
  });

  // 1. Grounded Plinth Base + Leveling Feet + Scuff Rail
  const plinthW = L.bodyW + 0.045 * S;
  const plinthD = L.bodyD + 0.21 * S;
  const plinthZ = 0.085 * S;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.016 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, plinthZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (plinthW * 0.5 - 0.075 * S), 0, plinthZ + sz * (plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const scuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW - 0.06 * S, 0.028 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const scuffBar = makeMesh('kiosk_scuff_bar', scuffGeo, matSteel);
  scuffBar.position.set(0, L.footH + L.plinthH * 0.5, plinthZ + plinthD * 0.5 + 0.008 * S);
  animGroup.add(scuffBar);
  scuffGeo.dispose();

  // 2. Main Kiosk Cabinet Body + Vertical Steel Trim Rails + Sloped Roof Cap
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, L.smooth, 0.985));
  const bodyMesh = markNamedPart(makeMesh('kiosk_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.08 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`kiosk_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyCenterY, L.bodyFrontZ - 0.025 * S);
    animGroup.add(rail);

    for (const [ryIdx, ryFrac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const riv = makeMesh(`kiosk_rail_rivet_${sx > 0 ? 'l' : 'r'}_${ryIdx}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.bodyBotY + L.bodyH * ryFrac, L.bodyFrontZ - 0.025 * S);
      animGroup.add(riv);
    }
  }
  sideRailGeo.dispose();
  rivetGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.032 * S, L.roofH, L.bodyD + 0.036 * S, 0.018 * S, 2, L.smooth, 0.94));
  const roofMesh = markNamedPart(makeMesh('kiosk_roof_cap', roofGeo, matPlinth));
  roofMesh.position.set(0, L.roofY, 0.006 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofVentGeo = makeRoundedBox(L.bodyW * 0.46, 0.016 * S, L.bodyD * 0.34, 0.005 * S, 1, 2.5);
  const roofVent = makeMesh('kiosk_roof_vent', roofVentGeo, matDark);
  roofVent.position.set(0, L.roofTopY + 0.004 * S, -0.02 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // 3. Recessed Touchscreen Interface Bay + Anti-Glare Visor + LED Downlight
  const screenBayGeo = makeRecessedPanel(L.screenBayW, L.screenBayH, L.screenBayD, 0.044 * S, L.screenRecess, 0.012 * S, { face: '+z' });
  const screenBayMesh = markNamedPart(makeMesh('kiosk_screen_bay', screenBayGeo, matPlinth));
  screenBayMesh.position.set(0, L.screenBayY, L.screenBayZ);
  animGroup.add(screenBayMesh);
  screenBayGeo.dispose();

  const screenPlateGeo = new THREE.BoxGeometry(L.screenBayW - 0.096 * S, L.screenBayH - 0.096 * S, 0.010 * S);
  const screenPlate = markNamedPart(makeMesh('kiosk_screen_plate', screenPlateGeo, matDark, false));
  screenPlate.position.set(0, L.screenBayY, L.screenFloorZ + 0.006 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui', screenPlate, matScreenDecal, [L.screenBayW - 0.104 * S, L.screenBayH - 0.104 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = new THREE.BoxGeometry(L.screenBayW - 0.092 * S, L.screenBayH - 0.092 * S, 0.006 * S);
  const glassMesh = makeMesh('kiosk_screen_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.screenBayY, L.screenFrontZ - 0.012 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const visorPts = [[0, 0], [0.145 * S, -0.025 * S], [0.145 * S, 0.008 * S], [0.012 * S, 0.046 * S], [0, 0.046 * S]];
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, L.screenBayW + 0.012 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const visorMesh = markNamedPart(makeMesh('kiosk_visor_hood', visorGeo, matBody));
  visorMesh.position.set(0, L.screenBayY + L.screenBayH * 0.5 - 0.008 * S, L.screenFrontZ - 0.012 * S);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const visorLedGeo = makeRoundedBox(L.screenBayW * 0.68, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const visorLed = makeMesh('kiosk_visor_led', visorLedGeo, matGlow, false);
  visorLed.position.set(0, L.screenBayY + L.screenBayH * 0.5 - 0.016 * S, L.screenFrontZ + 0.042 * S);
  animGroup.add(visorLed);
  visorLedGeo.dispose();

  // 4. Ergonomic Mid Control Console Shelf (NFC Pad, Card Reader, Keypad, Call Button, Ticket Slot)
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, L.consoleH, L.consoleD, 0.016 * S, 2, L.smooth));
  const consoleMesh = markNamedPart(makeMesh('kiosk_console_shelf', consoleGeo, matPlinth));
  consoleMesh.position.set(0, L.consoleY, L.consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleTopY = L.consoleY + L.consoleH * 0.5;
  const rNfc = 0.056 * S;
  const nfcPadGeo = makeLatheProfile([[0, 0], [rNfc, 0], [rNfc * 0.94, 0.014 * S], [0, 0.014 * S]], 16);
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_pad', nfcPadGeo, matDark));
  nfcPad.position.set(-L.bodyW * 0.28, consoleTopY - 0.004 * S, L.consoleFrontZ - 0.095 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_icon', nfcPad, matNfcDecal, [rNfc * 1.62, rNfc * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.5));
  const keypadBase = markNamedPart(makeMesh('kiosk_keypad', keypadGeo, matSteel));
  keypadBase.position.set(0.02 * S, consoleTopY - 0.002 * S, L.consoleFrontZ - 0.095 * S);
  animGroup.add(keypadBase);
  keypadGeo.dispose();

  const keyGeo = new THREE.BoxGeometry(0.024 * S, 0.010 * S, 0.020 * S);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const key = makeMesh(`kiosk_key_${row}_${col}`, keyGeo, col === 3 ? matBrass : matDark, false);
      key.position.set(
        0.02 * S + (col - 1.5) * 0.032 * S,
        consoleTopY + 0.009 * S,
        L.consoleFrontZ - 0.095 * S + (row - 1) * 0.028 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  const cardReaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.095 * S, 0.006 * S, 1, 2.6));
  const cardReader = markNamedPart(makeMesh('kiosk_card_reader', cardReaderGeo, matSteel));
  cardReader.position.set(L.bodyW * 0.28, consoleTopY + 0.005 * S, L.consoleFrontZ - 0.092 * S);
  animGroup.add(cardReader);
  cardReaderGeo.dispose();

  const rPip = 0.009 * S;
  const pipGeo = new THREE.SphereGeometry(rPip, 8, 6);
  const statusPip = makeMesh('kiosk_reader_led', pipGeo, matGlow, false);
  statusPip.position.set(L.bodyW * 0.28 + 0.032 * S, consoleTopY + 0.018 * S, L.consoleFrontZ - 0.056 * S);
  animGroup.add(statusPip);
  pipGeo.dispose();

  const slotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const slotBezel = markNamedPart(makeMesh('kiosk_ticket_slot_bezel', slotBezelGeo, matSteel));
  slotBezel.position.set(L.bodyW * 0.24, L.consoleY, L.consoleFrontZ + 0.004 * S);
  animGroup.add(slotBezel);
  slotBezelGeo.dispose();

  // Prismatic Slide Joint: Dispensed Metro Ticket Card
  const ticketPivot = markNamedPart(mountPivotAtLocal('drawer_ticket_pivot', animGroup, [L.bodyW * 0.24, L.consoleY, L.consoleFrontZ - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.075 * S] },
    defaultOpenRatio: openAmount
  }));
  const ticketOffset = makeOffsetGroup(ticketPivot, 'drawer_ticket_offset', [0, 0, 0], [0, 0, openAmount * 0.068 * S]);

  const ticketGeo = makeRoundedBox(0.088 * S, 0.006 * S, 0.064 * S, 0.002 * S, 1, 2.2);
  const ticketMesh = markNamedPart(makeMesh('kiosk_metro_ticket', ticketGeo, matPaper, false));
  ticketMesh.position.set(0, 0, 0.012 * S);
  ticketOffset.add(ticketMesh);
  ticketGeo.dispose();

  const stripeGeo = new THREE.BoxGeometry(0.082 * S, 0.002 * S, 0.012 * S);
  const ticketStripe = makeMesh('kiosk_ticket_stripe', stripeGeo, matBrass, false);
  ticketStripe.position.set(0, 0.004 * S, 0.022 * S);
  ticketOffset.add(ticketStripe);
  stripeGeo.dispose();

  // 5. Lower Recessed Maintenance Bay + Interior Ticket Roll & Cash Cassette + Hinged Service Door
  const serviceBayGeo = makeRecessedPanel(L.serviceBayW, L.serviceBayH, L.serviceBayD, 0.036 * S, L.serviceRecess, 0.012 * S, { face: '+z' });
  const serviceBayMesh = markNamedPart(makeMesh('kiosk_service_bay', serviceBayGeo, matBody));
  serviceBayMesh.position.set(0, L.serviceBayY, L.serviceBayZ);
  animGroup.add(serviceBayMesh);
  serviceBayGeo.dispose();

  const interiorZ = L.serviceFrontZ - L.serviceRecess + 0.068 * S;
  const rRoll = 0.068 * S;
  const rollGeo = makeLatheProfile([[0, -0.052 * S], [rRoll, -0.052 * S], [rRoll, 0.052 * S], [0, 0.052 * S]], 14);
  const ticketRoll = markNamedPart(makeMesh('kiosk_interior_ticket_roll', rollGeo, matPaper));
  ticketRoll.rotation.z = Math.PI * 0.5;
  ticketRoll.position.set(-L.serviceBayW * 0.22, L.serviceBayY + 0.11 * S, interiorZ);
  animGroup.add(ticketRoll);
  rollGeo.dispose();

  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.serviceBayW * 0.36, 0.24 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const cashCassette = markNamedPart(makeMesh('kiosk_cash_cassette', cassetteGeo, matDark));
  cashCassette.position.set(L.serviceBayW * 0.18, L.serviceBayY - 0.08 * S, interiorZ);
  animGroup.add(cashCassette);
  cassetteGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matSteel));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const pocketFrameGeo = makeRecessedPanel(L.doorW * 0.54, 0.13 * S, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { face: '+z' });
  const pocketFrame = makeMesh('kiosk_coin_return_bin', pocketFrameGeo, matPlinth);
  pocketFrame.position.set(L.doorW * 0.42, L.doorH * 0.22, L.doorThick + 0.008 * S);
  doorOffset.add(pocketFrame);
  pocketFrameGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const doorHandle = makeMesh('kiosk_door_handle', handleGeo, matBrass);
  doorHandle.position.set(L.doorW - 0.048 * S, 0.02 * S, L.doorThick + 0.012 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.026 * S], [0.011 * S, -0.026 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const [hIdx, hy] of [[1, -L.doorH * 0.30], [2, L.doorH * 0.30]]) {
    const knuckle = makeMesh(`kiosk_door_hinge_${hIdx}`, hingeGeo, matDark);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // 6. Asymmetric Side Transit Intercom / Help Call Box (+X side)
  const intercomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.30 * S, 0.16 * S, 0.012 * S, 1, 2.5));
  const intercomMesh = markNamedPart(makeMesh('kiosk_side_intercom', intercomGeo, matPlinth));
  intercomMesh.position.set(L.bodyW * 0.5 + 0.032 * S, L.consoleY + 0.24 * S, 0.04 * S);
  animGroup.add(intercomMesh);
  intercomGeo.dispose();

  const rCallBtn = 0.024 * S;
  const callBtnGeo = makeLatheProfile([[0, 0], [rCallBtn, 0], [rCallBtn * 0.85, 0.018 * S], [0, 0.018 * S]], 12);
  const callBtn = makeMesh('kiosk_help_button', callBtnGeo, matBrass);
  callBtn.rotation.z = -Math.PI * 0.5;
  callBtn.position.set(L.bodyW * 0.5 + 0.068 * S, L.consoleY + 0.19 * S, 0.04 * S);
  animGroup.add(callBtn);
  callBtnGeo.dispose();

  // 7. Back-3/4 Polish: Rear Louver Panel, Power Conduit & Asset Nameplate (-Z)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.68, 0.42 * S, 0.06 * S, 0.028 * S, 0.026 * S, 0.008 * S, { face: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('kiosk_rear_vent_bay', rearBayGeo, matDark));
  rearBayMesh.position.set(0, L.bodyCenterY + 0.18 * S, L.bodyBackZ - 0.010 * S);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const finGeo = new THREE.BoxGeometry(L.bodyW * 0.56, 0.014 * S, 0.018 * S);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`kiosk_rear_fin_${fi}`, finGeo, matSteel, false);
    fin.position.set(0, L.bodyCenterY + 0.04 * S + fi * 0.068 * S, L.bodyBackZ - 0.026 * S);
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.bodyW * 0.26, L.footH + L.plinthH * 0.4, L.bodyBackZ - 0.032 * S],
    [-L.bodyW * 0.26, L.bodyBotY + 0.26 * S, L.bodyBackZ - 0.032 * S],
    [-L.bodyW * 0.26, L.bodyBotY + 0.34 * S, L.bodyBackZ + 0.020 * S]
  ], 0.018 * S, 12, 8);
  const conduitMesh = makeMesh('kiosk_power_conduit', conduitGeo, matDark);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  mountSurfaceDecal('kiosk_rear_nameplate', bodyMesh, matRearPlateDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Structural Feature: Illuminated Overhead Transit Marquee Signbox
  let topStackY = L.roofTopY + 0.012 * S;
  if (hasTopMarquee) {
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.018 * S, 2, L.smooth));
    const marqueeMesh = markNamedPart(makeMesh('kiosk_top_marquee', marqueeGeo, matPlinth));
    marqueeMesh.position.set(0, L.marqueeY, 0.01 * S);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    for (const sx of [-1, 1]) {
      const strutX = sx * (L.marqueeW * 0.34);
      makeStrutBetween(
        `kiosk_marquee_strut_${sx > 0 ? 'l' : 'r'}`,
        [strutX, L.roofTopY - 0.015 * S, 0.01 * S],
        [strutX, L.marqueeY - L.marqueeH * 0.5 + 0.015 * S, 0.01 * S],
        0.022 * S,
        matSteel,
        { parent: animGroup, radialSeg: 10 }
      );

      const beaconGeo = makeRoundedBox(0.022 * S, L.marqueeH * 0.62, L.marqueeD * 0.45, 0.006 * S, 1, 2.4);
      const beacon = makeMesh(`kiosk_marquee_beacon_${sx > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
      beacon.position.set(sx * (L.marqueeW * 0.5 + 0.008 * S), L.marqueeY, 0.01 * S);
      animGroup.add(beacon);
      beaconGeo.dispose();
    }

    mountSurfaceDecal('kiosk_marquee_front', marqueeMesh, matMarqueeDecal, [L.marqueeW - 0.056 * S, L.marqueeH - 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('kiosk_marquee_back', marqueeMesh, matMarqueeDecal, [L.marqueeW - 0.056 * S, L.marqueeH - 0.044 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    topStackY = L.marqueeY + L.marqueeH * 0.5;
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.serviceBayY, interiorZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.14, consoleTopY + 0.004 * S, L.consoleFrontZ - 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_service_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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