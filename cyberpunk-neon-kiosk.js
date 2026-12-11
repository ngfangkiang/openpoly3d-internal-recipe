// Asset: cyberpunk_neon_kiosk | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Standalone miniature diorama cyber-ramen & tech street kiosk with neon signage, recessed bay & rooftop AC.
// Rig: static_diorama | Sockets: front_entry, roof_mount, window_sill_1, wall_mount

export const meta = {
  id: 'cyberpunk_neon_kiosk',
  name: 'Cyberpunk Neon Kiosk',
  pack: 'cyberpunk_district',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'kiosk', 'neon', 'street_stall', 'scifi', 'building', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Customer ordering zone in front of the serving counter',
    roof_mount: 'Upper canopy roof deck for holographic beacons or roof props',
    window_sill_1: 'Front serving counter ledge for cyber-noodle bowls or drinks',
    wall_mount: 'Right-hand structural wall mount for modular street signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo',
      options: ['neo_tokyo', 'chrome_synth', 'acid_alley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasHoloSignAndAc: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Tokyo Street Kiosk',
      values: { colorway: 'neo_tokyo', accentColor: '', kioskWidth: 3.2, hasHoloSignAndAc: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Booth',
      values: { colorway: 'chrome_synth', accentColor: '', kioskWidth: 2.6, hasHoloSignAndAc: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Acid-Alley Hub',
      values: { colorway: 'acid_alley', accentColor: '', kioskWidth: 3.8, hasHoloSignAndAc: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Neon Stall',
      values: { colorway: 'neo_tokyo', accentColor: '#FF3B6B', kioskWidth: 3.4, hasHoloSignAndAc: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Kiosk',
      values: { colorway: 'chrome_synth', accentColor: '#00E5FF', kioskWidth: 3.6, hasHoloSignAndAc: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cyber_street_vending',
    'neon_alley_lamp',
    'hover_delivery_scooter',
    'holo_billboard_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo', 'chrome_synth', 'acid_alley'], 'neo_tokyo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 2.6, 3.8, 3.2);
  const hasHoloSignAndAc = options.hasHoloSignAndAc !== undefined ? Boolean(options.hasHoloSignAndAc) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasHoloSignAndAc, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    neo_tokyo: {
      hull: '#2E3544', plinth: '#68707D', armor: '#222732', metal: '#8C97A8',
      awning: '#C93B4B', seat: '#C93B4B', neonA: '#00E5FF', neonB: '#FF3B6B'
    },
    chrome_synth: {
      hull: '#D4DBE6', plinth: '#4A515E', armor: '#343B48', metal: '#6E7A8C',
      awning: '#2F6FD6', seat: '#2F6FD6', neonA: '#00E5FF', neonB: '#FF9E2C'
    },
    acid_alley: {
      hull: '#394340', plinth: '#3E434C', armor: '#242A28', metal: '#C99546',
      awning: '#D96B27', seat: '#D96B27', neonA: '#39FF88', neonB: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonA);
  const neonSecondaryHex = pal.neonB;

  const S = scaleVal;
  const wallTaper = 0.94;
  const plinthW = (kioskWidth + 1.10) * S;
  const plinthH = 0.22 * S;
  const plinthD = 3.50 * S;
  const bodyW = kioskWidth * S;
  const bodyH = 2.55 * S;
  const bodyD = 2.30 * S;
  const wallBaseY = plinthH - 0.02 * S;
  const roofY = wallBaseY + bodyH - 0.04 * S;
  const canopyW = (kioskWidth + 0.66) * S;
  const canopyH = 0.22 * S;
  const canopyD = 3.05 * S;
  const counterW = kioskWidth * 0.68 * S;
  const counterH = 0.10 * S;
  const counterD = 0.48 * S;
  const counterY = wallBaseY + 1.02 * S;
  const winW = kioskWidth * 0.64 * S;
  const winH = 1.12 * S;
  const winD = 0.22 * S;
  const rStool = 0.19 * S;
  const rPipe = 0.042 * S;
  const rBeacon = 0.048 * S;

  const L = strictLayout({
    S, wallTaper,
    plinthW, plinthH, plinthD,
    bodyW, bodyH, bodyD, wallBaseY, roofY,
    canopyW, canopyH, canopyD,
    counterW, counterH, counterD, counterY,
    winW, winH, winD, rStool, rPipe, rBeacon,
    hasHoloSignAndAc
  });

  const wallScaleAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - L.wallBaseY) / L.bodyH));

  const matPlinth = makeMat('mat_kiosk_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHull = makeMat('mat_kiosk_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matArmor = makeMat('mat_kiosk_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.66, metalness: 0.18, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matAwning = makeMat('mat_kiosk_awning', 'cloth_accent', {
    color: pal.awning, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_kiosk_neon_primary', 'emissive_core', {
    color: neonPrimaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_kiosk_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.40
  });

  registerMaterialEffect(matNeonPrimary, { pulseHz: 0.55, pulseAmpRange: [0.90, 1.08] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
    const nA = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_hull) matByName.mat_kiosk_hull.color.set(p.hull);
    if (matByName.mat_kiosk_armor) matByName.mat_kiosk_armor.color.set(p.armor);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_awning) matByName.mat_kiosk_awning.color.set(p.awning);
    if (matByName.mat_kiosk_neon_primary) {
      matByName.mat_kiosk_neon_primary.color.set(nA);
      setDayEmissive(matByName.mat_kiosk_neon_primary, nA, 0.28);
      setNightEmissive(matByName.mat_kiosk_neon_primary, nA, 1.55);
    }
    if (matByName.mat_kiosk_neon_secondary) {
      matByName.mat_kiosk_neon_secondary.color.set(p.neonB);
      setDayEmissive(matByName.mat_kiosk_neon_secondary, p.neonB, 0.24);
      setNightEmissive(matByName.mat_kiosk_neon_secondary, p.neonB, 1.40);
    }
  });

  // 1. Stepped Street Plinth
  const plinth = markNamedPart(makeMesh('kiosk_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matPlinth));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const curb = makeMesh('kiosk_plinth_curb', makeRoundedBox(L.plinthW - 0.18 * S, 0.04 * S, L.plinthD - 0.18 * S, 0.02 * S, 1, 2.5), matArmor);
  curb.position.set(0, L.plinthH + 0.01 * S, 0);
  animGroup.add(curb);

  // 2. Main Tapered Kiosk Hull, Base Armor & Corner Pylons
  const hull = markNamedPart(makeMesh('kiosk_main_hull', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.08 * S, 2, 2.45, L.wallTaper), matHull));
  hull.position.set(0, L.wallBaseY + L.bodyH * 0.5, 0);
  animGroup.add(hull);

  const baseArmor = makeMesh('kiosk_base_armor', makeRoundedBox(L.bodyW + 0.08 * S, 0.54 * S, L.bodyD + 0.08 * S, 0.04 * S, 2, 2.5), matArmor);
  baseArmor.position.set(0, L.wallBaseY + 0.27 * S, 0);
  animGroup.add(baseArmor);

  const waistTrim = makeMesh('kiosk_waist_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.12 * S, 0.08 * S, L.bodyD + 0.12 * S, 0.02 * S, 1, 2.5)), matMetal);
  waistTrim.position.set(0, L.wallBaseY + 0.58 * S, 0);
  animGroup.add(waistTrim);

  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.bodyH + 0.02 * S, 0.22 * S, 0.035 * S, 1, 2.55));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pylon = makeMesh(`kiosk_corner_pylon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pylonGeo, matArmor);
      pylon.position.set(sx * (L.bodyW * 0.48), L.wallBaseY + L.bodyH * 0.5, sz * (L.bodyD * 0.48));
      animGroup.add(pylon);
    }
  }
  pylonGeo.dispose();

  // 3. Front Recessed Service Window, Menu Screen, Counter & Stools
  const winBotY = L.counterY + 0.02 * S;
  const winCenterY = winBotY + L.winH * 0.5;
  const frontWallZAtWin = L.bodyD * 0.5 * wallScaleAtY(winBotY);
  const bayCenterZ = frontWallZAtWin + L.winD * 0.5 - 0.05 * S;

  const serviceBay = markNamedPart(makeMesh('kiosk_service_bay', makeRecessedPanel(L.winW, L.winH, L.winD, 0.09 * S, 0.14 * S, 0.02 * S), matArmor));
  serviceBay.position.set(0, winCenterY, bayCenterZ);
  animGroup.add(serviceBay);

  const menuBacking = makeMesh('kiosk_menu_backing', makeRoundedBox(L.winW - 0.22 * S, L.winH - 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.6), matArmor);
  menuBacking.position.set(0, winCenterY, bayCenterZ - L.winD * 0.5 + 0.095 * S);
  animGroup.add(menuBacking);

  const menuDecalMat = makeCanvasDecal('mat_kiosk_menu_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: '#121826', primaryColor: neonPrimaryHex, accentColor: neonSecondaryHex
    });
    ctx2d.fillStyle = 'rgba(10, 14, 24, 0.78)';
    ctx2d.fillRect(36, 48, w - 72, h - 96);
    ctx2d.strokeStyle = neonPrimaryHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(36, 48, w - 72, h - 96);
    ctx2d.fillStyle = neonPrimaryHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CYBER RAMEN 24H', w * 0.5, 138, w - 110);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('01 SYNTH NOODLE   45 CR', w * 0.5, 224, w - 120);
    ctx2d.fillText('02 NEON BAO SET   32 CR', w * 0.5, 286, w - 120);
    ctx2d.fillText('03 VOLT MATCHA    18 CR', w * 0.5, 348, w - 120);
    ctx2d.fillStyle = neonSecondaryHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('OPEN // TAP TO ORDER', w * 0.5, 422, w - 120);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('kiosk_menu_screen', menuBacking, menuDecalMat, [L.winW - 0.26 * S, L.winH - 0.26 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const serviceGlass = makeMesh('kiosk_service_glass', makeRoundedBox(L.winW - 0.20 * S, L.winH - 0.20 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
  serviceGlass.position.set(0, winCenterY, bayCenterZ + L.winD * 0.5 - 0.032 * S);
  animGroup.add(serviceGlass);

  const counterZ = frontWallZAtWin + L.counterD * 0.5 - 0.04 * S;
  const counter = markNamedPart(makeMesh('kiosk_serving_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.025 * S, 2, 2.45)), matMetal));
  counter.position.set(0, L.counterY, counterZ);
  animGroup.add(counter);

  const counterNeon = makeMesh('kiosk_counter_neon_strip', makeRoundedBox(L.counterW - 0.16 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6), matNeonPrimary, false);
  counterNeon.position.set(0, L.counterY - L.counterH * 0.5 - 0.012 * S, counterZ + L.counterD * 0.5 - 0.035 * S);
  animGroup.add(counterNeon);

  for (const sx of [-1, 1]) {
    const bx = sx * (L.counterW * 0.36);
    makeStrutBetween(
      `kiosk_counter_brace_${sx > 0 ? 'l' : 'r'}`,
      [bx, L.counterY - 0.38 * S, frontWallZAtWin - 0.02 * S],
      [bx, L.counterY - L.counterH * 0.35, counterZ + L.counterD * 0.32],
      0.032 * S, matArmor, { parent: animGroup, embed: 0.025 * S }
    );
  }

  // Asymmetric POS order terminal on counter right
  const posBase = makeMesh('kiosk_pos_terminal', makeRoundedBox(0.24 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5), matArmor);
  posBase.position.set(L.counterW * 0.32, L.counterY + L.counterH * 0.5 + 0.08 * S, counterZ + 0.02 * S);
  posBase.rotation.y = -0.22;
  animGroup.add(posBase);

  const posScreen = makeMesh('kiosk_pos_glow', makeRoundedBox(0.18 * S, 0.11 * S, 0.02 * S, 0.006 * S, 1, 2.6), matNeonSecondary, false);
  posScreen.position.set(L.counterW * 0.32 - 0.018 * S, L.counterY + L.counterH * 0.5 + 0.095 * S, counterZ + 0.105 * S);
  posScreen.rotation.set(-0.26, -0.22, 0);
  animGroup.add(posScreen);

  // 2 Grounded Street Stools (strictly clamped inside plinth footprint)
  const stoolPedGeo = makeLatheProfile([
    [0, 0], [L.rStool * 0.78, 0], [L.rStool * 0.72, 0.04 * S],
    [0.055 * S, 0.09 * S], [0.055 * S, 0.54 * S], [L.rStool * 0.55, 0.58 * S], [0, 0.58 * S]
  ], 14);
  const stoolSeatGeo = makeLatheProfile([
    [0, 0], [L.rStool * 0.92, 0], [L.rStool, 0.04 * S],
    [L.rStool * 0.94, 0.10 * S], [L.rStool * 0.65, 0.12 * S], [0, 0.12 * S]
  ], 14);
  const stoolZ = Math.min(L.plinthD * 0.5 - L.rStool - 0.08 * S, counterZ + L.counterD * 0.5 + 0.32 * S);
  const stoolMaxX = L.plinthW * 0.5 - L.rStool - 0.10 * S;
  for (const [si, sx] of [[1, -0.58 * S], [2, 0.58 * S]]) {
    const cx = Math.max(-stoolMaxX, Math.min(stoolMaxX, sx));
    const ped = makeMesh(`kiosk_stool_base_${si}`, stoolPedGeo, matMetal);
    ped.position.set(cx, L.plinthH + 0.02 * S, stoolZ);
    const seat = makeMesh(`kiosk_stool_seat_${si}`, stoolSeatGeo, matAwning);
    seat.position.set(cx, L.plinthH + 0.59 * S, stoolZ);
    animGroup.add(ped, seat);
  }
  stoolPedGeo.dispose();
  stoolSeatGeo.dispose();

  // 4. Cantilevered Roof Canopy, Ribbed Awning & Top-Down Detail
  const canopyZ = 0.24 * S;
  const roofDeck = markNamedPart(makeMesh('kiosk_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.05 * S, 2, 2.45)), matArmor));
  roofDeck.position.set(0, L.roofY + L.canopyH * 0.5, canopyZ);
  animGroup.add(roofDeck);

  const canopyNeon = makeMesh('kiosk_canopy_neon_bar', makeRoundedBox(L.canopyW - 0.24 * S, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.6), matNeonPrimary, false);
  canopyNeon.position.set(0, L.roofY + L.canopyH * 0.5, canopyZ + L.canopyD * 0.5 + 0.014 * S);
  animGroup.add(canopyNeon);

  const awning = markNamedPart(makeMesh('kiosk_front_awning', makeRoundedBox(L.winW + 0.36 * S, 0.10 * S, 0.68 * S, 0.028 * S, 2, 2.4), matAwning));
  awning.position.set(0, L.roofY - 0.18 * S, frontWallZAtWin + 0.30 * S);
  awning.rotation.x = 0.24;
  animGroup.add(awning);

  for (const sx of [-1, 1]) {
    const rx = sx * (L.winW * 0.44);
    makeStrutBetween(
      `kiosk_awning_rod_${sx > 0 ? 'l' : 'r'}`,
      [rx, L.roofY + 0.02 * S, frontWallZAtWin + 0.14 * S],
      [rx, L.roofY - 0.24 * S, frontWallZAtWin + 0.54 * S],
      0.022 * S, matMetal, { parent: animGroup, embed: 0.025 * S }
    );
  }

  const roofHatch = makeMesh('kiosk_roof_hatch', makeRoundedBox(0.86 * S, 0.10 * S, 0.72 * S, 0.025 * S, 2, 2.5), matMetal);
  roofHatch.position.set(-0.22 * S, L.roofY + L.canopyH + 0.04 * S, -0.35 * S);
  animGroup.add(roofHatch);

  // 5. Back-3/4 & Side Architectural Storytelling
  const backDoorH = 1.72 * S;
  const backWallZ = -(L.bodyD * 0.5 * wallScaleAtY(L.wallBaseY + 0.04 * S));
  const backDoor = markNamedPart(makeMesh('kiosk_back_door', makeRecessedPanel(0.92 * S, backDoorH, 0.20 * S, 0.09 * S, 0.13 * S, 0.02 * S), matArmor));
  backDoor.position.set(-0.42 * S, L.wallBaseY + backDoorH * 0.5, backWallZ - 0.05 * S);
  backDoor.rotation.y = Math.PI;
  animGroup.add(backDoor);

  const hazardMat = makeCanvasDecal('mat_kiosk_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(28, 34, w - 56, h - 68);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STAFF ONLY', w * 0.5, h * 0.5 + 14, w - 80);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('kiosk_back_hazard_sign', backDoor, hazardMat, [0.58 * S, 0.24 * S], {
    face: '+z', insideRecess: true, offsetUV: [0, 0.22 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const breakerBox = makeMesh('kiosk_back_breaker_box', makeRoundedBox(0.56 * S, 0.72 * S, 0.22 * S, 0.025 * S, 2, 2.5), matMetal);
  breakerBox.position.set(0.62 * S, L.wallBaseY + 1.24 * S, backWallZ - 0.06 * S);
  animGroup.add(breakerBox);

  for (const [pi, px] of [[1, 0.50 * S], [2, 0.74 * S]]) {
    makeStrutBetween(
      `kiosk_back_conduit_${pi}`,
      [px, L.wallBaseY + 1.56 * S, backWallZ - 0.06 * S],
      [px, L.roofY + 0.04 * S, backWallZ - 0.06 * S],
      L.rPipe * 0.75, matMetal, { parent: animGroup, embed: 0.03 * S }
    );
  }

  const backVent = makeMesh('kiosk_back_vent', makeRecessedPanel(0.76 * S, 0.42 * S, 0.16 * S, 0.06 * S, 0.09 * S, 0.015 * S), matArmor);
  backVent.position.set(0.58 * S, L.wallBaseY + 2.08 * S, backWallZ - 0.04 * S);
  backVent.rotation.y = Math.PI;
  animGroup.add(backVent);

  // Left (-X) Side Mini-Vending Alcove & Supply Crate
  const sideWallXAtMid = L.bodyW * 0.5 * wallScaleAtY(L.wallBaseY + 0.65 * S);
  const sideVending = makeMesh('kiosk_side_vending_niche', makeRecessedPanel(0.20 * S, 1.18 * S, 0.74 * S, 0.07 * S, 0.12 * S, 0.018 * S, { upAxis: '-x' }), matArmor);
  sideVending.position.set(-(sideWallXAtMid + 0.05 * S), L.wallBaseY + 1.28 * S, -0.15 * S);
  animGroup.add(sideVending);

  const sideVendGlow = makeMesh('kiosk_side_vending_glow', makeRoundedBox(0.03 * S, 0.86 * S, 0.05 * S, 0.008 * S, 1, 2.6), matNeonSecondary, false);
  sideVendGlow.position.set(-(sideWallXAtMid + 0.14 * S), L.wallBaseY + 1.28 * S, 0.24 * S);
  animGroup.add(sideVendGlow);

  const crateHalf = 0.24 * S;
  const crateX = -Math.min(L.plinthW * 0.5 - crateHalf - 0.08 * S, L.bodyW * 0.5 + 0.28 * S);
  const crateZ = Math.min(L.plinthD * 0.5 - crateHalf - 0.10 * S, L.bodyD * 0.5 - 0.22 * S);
  const supplyCrate = makeMesh('kiosk_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateHalf * 2, 0.44 * S, crateHalf * 2, 0.03 * S, 2, 2.5)), matAwning);
  supplyCrate.position.set(crateX, L.plinthH + 0.24 * S, crateZ);
  supplyCrate.rotation.y = 0.16;
  animGroup.add(supplyCrate);

  // Right (+X) Side Vertical Cooling Pipes
  for (const [ci, cz] of [[1, -0.34 * S], [2, 0.34 * S]]) {
    makeStrutBetween(
      `kiosk_side_pipe_${ci}`,
      [sideWallXAtMid + 0.05 * S, L.wallBaseY + 0.24 * S, cz],
      [sideWallXAtMid + 0.05 * S, L.roofY + 0.04 * S, cz],
      L.rPipe, matMetal, { parent: animGroup, embed: 0.03 * S }
    );
  }

  // 6. Structure Toggle: Rooftop Holo Billboard, AC Condenser, Antenna & Side Blade Sign
  if (hasHoloSignAndAc) {
    const signX = L.bodyW * 0.14;
    const signY = L.roofY + L.canopyH + 0.68 * S;
    const signZ = canopyZ + 0.34 * S;
    const signW = L.bodyW * 0.62;
    const signH = 0.88 * S;
    const signD = 0.18 * S;

    const roofSign = markNamedPart(makeMesh('kiosk_rooftop_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.035 * S, 2, 2.45)), matArmor));
    roofSign.position.set(signX, signY, signZ);
    animGroup.add(roofSign);

    const signTopNeon = makeMesh('kiosk_rooftop_sign_neon', makeRoundedBox(signW - 0.12 * S, 0.045 * S, signD + 0.03 * S, 0.01 * S, 1, 2.6), matNeonSecondary, false);
    signTopNeon.position.set(signX, signY + signH * 0.5 + 0.016 * S, signZ);
    animGroup.add(signTopNeon);

    for (const sx of [-1, 1]) {
      const px = signX + sx * (signW * 0.36);
      makeStrutBetween(`kiosk_sign_post_${sx > 0 ? 'l' : 'r'}`, [px, L.roofY + L.canopyH - 0.02 * S, signZ], [px, signY - signH * 0.45, signZ], 0.038 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
      makeStrutBetween(`kiosk_sign_brace_${sx > 0 ? 'l' : 'r'}`, [px, L.roofY + L.canopyH - 0.02 * S, signZ - 0.52 * S], [px, signY + 0.12 * S, signZ - 0.04 * S], 0.026 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
    }

    const billboardDecalMat = makeCanvasDecal('mat_kiosk_billboard_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
        bgColor: '#0E1320', primaryColor: neonPrimaryHex, accentColor: neonSecondaryHex
      });
      ctx2d.strokeStyle = neonSecondaryHex;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 92px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NEO KIOSK', w * 0.5, h * 0.48, w - 72);
      ctx2d.fillStyle = neonPrimaryHex;
      ctx2d.font = 'bold 46px monospace';
      ctx2d.fillText('SECTOR 09 // RAMEN & TECH', w * 0.5, h * 0.78, w - 80);
    }, {
      width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.10,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.20,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('kiosk_billboard_front', roofSign, billboardDecalMat, [signW - 0.14 * S, signH - 0.14 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('kiosk_billboard_back', roofSign, billboardDecalMat, [signW - 0.14 * S, signH - 0.14 * S], {
      face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rooftop AC Condenser Unit (offset toward -X for hero asymmetry)
    const acX = -L.bodyW * 0.30;
    const acY = L.roofY + L.canopyH + 0.28 * S;
    const acZ = -0.24 * S;
    const acUnit = markNamedPart(makeMesh('kiosk_roof_ac_unit', makeRoundedBox(0.76 * S, 0.52 * S, 0.52 * S, 0.035 * S, 2, 2.5), matMetal));
    acUnit.position.set(acX, acY, acZ);
    animGroup.add(acUnit);

    const fanBezelGeo = makeLatheProfile([
      [0.14 * S, 0], [0.19 * S, 0], [0.19 * S, 0.04 * S], [0.14 * S, 0.04 * S]
    ], 14);
    const fanBezel = makeMesh('kiosk_ac_fan_bezel', fanBezelGeo, matArmor);
    fanBezel.rotation.x = Math.PI * 0.5;
    fanBezel.position.set(acX - 0.10 * S, acY, acZ + 0.25 * S);
    animGroup.add(fanBezel);
    fanBezelGeo.dispose();

    const acPipeGeo = makeTaperedTube([
      [acX + 0.36 * S, acY - 0.10 * S, acZ],
      [acX + 0.56 * S, acY - 0.10 * S, acZ],
      [acX + 0.58 * S, L.roofY + L.canopyH - 0.04 * S, acZ]
    ], L.rPipe * 0.72, 10, 8);
    animGroup.add(makeMesh('kiosk_ac_conduit_pipe', acPipeGeo, matArmor));
    acPipeGeo.dispose();

    // Comms Antenna Mast + Beacon
    const antX = -L.bodyW * 0.36;
    const antZ = -0.82 * S;
    makeStrutBetween('kiosk_roof_antenna_mast', [antX, L.roofY + L.canopyH - 0.02 * S, antZ], [antX, L.roofY + L.canopyH + 1.12 * S, antZ], [0.032 * S, 0.014 * S], matMetal, { parent: animGroup, embed: 0.03 * S });
    const beacon = makeMesh('kiosk_antenna_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matNeonSecondary, false);
    beacon.position.set(antX, L.roofY + L.canopyH + 1.15 * S, antZ);
    animGroup.add(beacon);

    // Hanging Side Neon Blade Sign (+X wall)
    const bladeX = sideWallXAtMid + 0.38 * S;
    const bladeY = L.wallBaseY + 1.66 * S;
    const bladeZ = 0.05 * S;
    const bladeSign = markNamedPart(makeMesh('kiosk_side_blade_sign', makeRoundedBox(0.44 * S, 1.04 * S, 0.10 * S, 0.022 * S, 2, 2.5), matArmor));
    bladeSign.position.set(bladeX, bladeY, bladeZ);
    animGroup.add(bladeSign);

    const bladeNeon = makeMesh('kiosk_side_blade_neon', makeRoundedBox(0.05 * S, 0.90 * S, 0.12 * S, 0.01 * S, 1, 2.6), matNeonPrimary, false);
    bladeNeon.position.set(bladeX + 0.21 * S, bladeY, bladeZ);
    animGroup.add(bladeNeon);

    for (const dy of [-0.32 * S, 0.32 * S]) {
      makeStrutBetween(
        `kiosk_blade_bracket_${dy > 0 ? 'top' : 'bot'}`,
        [sideWallXAtMid - 0.03 * S, bladeY + dy, bladeZ],
        [bladeX - 0.19 * S, bladeY + dy, bladeZ],
        0.024 * S, matMetal, { parent: animGroup, embed: 0.025 * S }
      );
    }
  }

  // 7. Standard Building Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.bodyD * 0.5 + 0.62 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.roofY + L.canopyH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('window_sill_1', animGroup, [-0.22 * S, L.counterY + L.counterH * 0.5, counterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [L.bodyW * 0.5 + 0.04 * S, L.wallBaseY + L.bodyH * 0.62, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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