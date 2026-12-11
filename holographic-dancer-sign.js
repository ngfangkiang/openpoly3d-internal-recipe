// Asset: holographic_dancer_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama + core_pivot/ring_outer_pivot
// Features: Armored gantry totem, stylized holo dancer centerpiece, cantilevered marquees, 4-view detail

export const meta = {
  id: 'holographic_dancer_sign',
  name: 'Holographic Dancer Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'signage_display', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'hologram', 'dancer', 'sign', 'neon', 'billboard', 'arcade', 'sci-fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead projector canopy for beacons, antennas, or mini drones',
    slot_1: 'Central emitter stage above projection lens for alternate holographic VFX cores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_magenta',
      options: ['cyber_magenta', 'neon_cyan', 'golden_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.20,
      step: 0.10
    },
    hasSideMarquees: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    holoRingCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Cyber Magenta Lounge Sign',
      values: { colorway: 'cyber_magenta', accentColor: '', signHeight: 2.65, hasSideMarquees: true, holoRingCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Holo Totem',
      values: { colorway: 'neon_cyan', accentColor: '', signHeight: 2.20, hasSideMarquees: false, holoRingCount: 1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcade Plaza Beacon',
      values: { colorway: 'golden_arcade', accentColor: '', signHeight: 3.20, hasSideMarquees: true, holoRingCount: 3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Club Sign',
      values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', signHeight: 2.75, hasSideMarquees: true, holoRingCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Tall Hologram Pylon',
      values: { colorway: 'neon_cyan', accentColor: '#FF9E2C', signHeight: 2.90, hasSideMarquees: false, holoRingCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_ramen_shop_sign',
    'cyberpunk_vending_kiosk',
    'street_holo_projector_bollard',
    'arcade_neon_arrow_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeVinylHead, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_magenta', 'neon_cyan', 'golden_arcade'], 'cyber_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.20, 3.20, 2.65);
  const hasSideMarquees = options.hasSideMarquees !== undefined ? Boolean(options.hasSideMarquees) : true;
  const holoRingCount = clampInt(options.holoRingCount, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasSideMarquees, holoRingCount, nightMode, scale: scaleVal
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
    cyber_magenta: { body: '#2B2F3C', trim: '#1E212B', hardware: '#B8C4D0', holo: '#FF3B9A', secondary: '#00E5FF', screenBg: '#100C1E' },
    neon_cyan:     { body: '#263442', trim: '#19222C', hardware: '#C4D2DE', holo: '#00E5FF', secondary: '#FF5E94', screenBg: '#091824' },
    golden_arcade: { body: '#362B3A', trim: '#231C26', hardware: '#D4A24C', holo: '#FFB830', secondary: '#FF3B6B', screenBg: '#1B1222' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
  const holoHex = resolveHex(accentColor, pal.holo);
  const secHex = pal.secondary;

  const S = scaleVal;
  const totalH = signHeight * S;
  const footH = 0.055 * S;
  const pedW = 1.08 * S;
  const pedH = 0.54 * S;
  const pedD = 0.74 * S;
  const pedCenterY = footH + pedH * 0.5;
  const pedTopY = footH + pedH;

  const headerW = pedW * 1.10;
  const headerH = 0.34 * S;
  const headerD = 0.42 * S;
  const headerBotY = totalH - headerH;
  const headerCenterY = headerBotY + headerH * 0.5;

  const pylonSpanHalfX = pedW * 0.44;
  const pylonW = 0.13 * S;
  const pylonD = 0.24 * S;
  const pylonH = headerBotY - pedTopY + 0.08 * S;
  const pylonCenterY = pedTopY + (headerBotY - pedTopY) * 0.5;

  const emitterZ = 0.02 * S;
  const emitterTopY = pedTopY + 0.085 * S;
  const stageH = headerBotY - emitterTopY - 0.06 * S;
  const stageMidY = emitterTopY + stageH * 0.52;
  const dancerH = Math.min(stageH * 0.68, 1.12 * S);

  const L = strictLayout({
    S, totalH, footH, pedW, pedH, pedD, pedCenterY, pedTopY,
    headerW, headerH, headerD, headerBotY, headerCenterY,
    pylonSpanHalfX, pylonW, pylonD, pylonH, pylonCenterY,
    emitterZ, emitterTopY, stageH, stageMidY, dancerH,
    hasSideMarquees, holoRingCount
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, microTexture: true, microKind: 'panel_lines'
  });
  const matTrimDark = makeMat('mat_sign_trim_dark', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.08, microTexture: true, microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#22262E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matLensGlass = makeMat('mat_emitter_glass', 'glass_clear', {
    color: '#B8EEFF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matHoloDancer = makeMat('mat_holo_dancer', 'emissive_core', {
    color: holoHex, roughness: 0.16, metalness: 0.12,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.42,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHoloAccent = makeMat('mat_holo_accent', 'emissive_core', {
    color: secHex, roughness: 0.14, metalness: 0.14,
    emissive: secHex, emissiveIntensity: nightMode ? 1.35 : 0.34,
    dayEmissive: secHex, dayEmissiveIntensity: 0.34,
    nightEmissive: secHex, nightEmissiveIntensity: 1.35
  });
  const beamAlphaTex = makeVfxAlphaGradient('vertical_fade', {
    size: 128, wrap: 'clamp', colorRamp: [holoHex, secHex, '#FFFFFF']
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'emissive_core', {
    color: holoHex, map: beamAlphaTex, roughness: 0.18, metalness: 0.05,
    transparent: true, opacity: nightMode ? 0.34 : 0.20, depthWrite: false,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.32,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true, renderOrder: 4
  });

  registerMaterialEffect(matHoloDancer, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.18] });
  registerMaterialEffect(matHoloBeam, { scrollUV: [0, 0.35], pulseHz: 1.2, pulseAmpRange: [0.8, 1.15] });

  const matMarqueeDecal = makeCanvasDecal('mat_header_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = secHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEO STAGE', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = holoHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LIVE HOLO · 24H', w * 0.5, h * 0.72, w - 80);
  }, {
    width: 512, height: 160, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: secHex, dayEmissiveIntensity: 0.24,
    nightEmissive: secHex, nightEmissiveIntensity: 0.95
  });

  const matPedPanelDecal = makeCanvasDecal('mat_pedestal_panel_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: pal.screenBg, primaryColor: secHex, accentColor: holoHex
    });
    ctx2d.fillStyle = 'rgba(10, 14, 24, 0.78)';
    ctx2d.fillRect(24, 22, w - 48, h - 44);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 22, w - 48, h - 44);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOLO-09', w * 0.5, h * 0.40, w - 80);
    ctx2d.fillStyle = secHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SYNC ACTIVE', w * 0.5, h * 0.68, w - 80);
  }, {
    width: 384, height: 192, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.18,
    nightEmissive: holoHex, nightEmissiveIntensity: 0.78, nightUseAccent: true
  });

  const matRearHazardDecal = makeCanvasDecal('mat_rear_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B422';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 8, 28);
      ctx2d.lineTo(i - 26, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B422';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 34, w - 16, h - 42);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = '#E6B422';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HOLO CORE UNIT', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 160, roughness: 0.52, metalness: 0.08, transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
    const hHex = rHex(applied.accentColor, p.holo);
    const sHex = p.secondary;
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim_dark) matByName.mat_sign_trim_dark.color.set(p.trim);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_holo_dancer) {
      matByName.mat_holo_dancer.color.set(hHex);
      setDayEmissive(matByName.mat_holo_dancer, hHex, 0.42);
      setNightEmissive(matByName.mat_holo_dancer, hHex, 1.45);
    }
    if (matByName.mat_holo_accent) {
      matByName.mat_holo_accent.color.set(sHex);
      setDayEmissive(matByName.mat_holo_accent, sHex, 0.34);
      setNightEmissive(matByName.mat_holo_accent, sHex, 1.35);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(hHex);
      matByName.mat_holo_beam.opacity = applied.nightMode ? 0.34 : 0.20;
      setDayEmissive(matByName.mat_holo_beam, hHex, 0.32);
      setNightEmissive(matByName.mat_holo_beam, hHex, 1.15);
    }
    if (matByName.mat_header_marquee_decal) {
      setDayEmissive(matByName.mat_header_marquee_decal, sHex, 0.24);
      setNightEmissive(matByName.mat_header_marquee_decal, sHex, 0.95);
    }
    if (matByName.mat_pedestal_panel_decal) {
      setDayEmissive(matByName.mat_pedestal_panel_decal, hHex, 0.18);
      setNightEmissive(matByName.mat_pedestal_panel_decal, hHex, 0.78);
    }
    if (matByName.mat_side_marquee_decal) {
      setDayEmissive(matByName.mat_side_marquee_decal, hHex, 0.22);
      setNightEmissive(matByName.mat_side_marquee_decal, hHex, 0.92);
    }
  });

  // ---- 1. Armored Pedestal Base & Corner Bumpers ----
  const pedPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 1.06, L.footH * 1.15, L.pedD * 1.06, 0.018 * S, 2, smooth));
  const pedPlinth = markNamedPart(makeMesh('pedestal_plinth', pedPlinthGeo, matRubber));
  pedPlinth.position.set(0, L.footH * 0.575, 0);
  animGroup.add(pedPlinth);
  pedPlinthGeo.dispose();

  const pedMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.045 * S, 2, smooth, 0.90));
  const pedMain = markNamedPart(makeMesh('pedestal_housing', pedMainGeo, matBody));
  pedMain.position.set(0, L.pedCenterY, 0);
  animGroup.add(pedMain);
  pedMainGeo.dispose();

  const pedCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.94, 0.048 * S, L.pedD * 0.94, 0.016 * S, 2, 2.6));
  const pedCollar = makeMesh('pedestal_top_collar', pedCollarGeo, matTrimDark);
  pedCollar.position.set(0, L.pedTopY - 0.012 * S, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.022 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bump = makeMesh(`pedestal_bumper_${tag}`, bumperGeo, matTrimDark);
      bump.position.set(sx * (L.pedW * 0.46), L.footH + 0.12 * S, sz * (L.pedD * 0.44));
      animGroup.add(bump);

      const bolt = makeMesh(`pedestal_bolt_${tag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.pedW * 0.38), L.pedCenterY + 0.14 * S, sz * (L.pedD * 0.475));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // Front recessed console bay + decal
  const frontBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.045 * S, 0.014 * S, 2, 2.6));
  const frontBay = markNamedPart(makeMesh('pedestal_console_frame', frontBayGeo, matTrimDark));
  frontBay.position.set(0, L.pedCenterY - 0.01 * S, L.pedD * 0.485);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  mountSurfaceDecal('pedestal_console_screen', frontBay, matPedPanelDecal, [0.46 * S, 0.20 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower emitter dish (watertight lathe)
  const dishPairs = [
    [0, -0.02 * S],
    [0.30 * S, -0.02 * S],
    [0.32 * S, 0.025 * S],
    [0.27 * S, 0.075 * S],
    [0.21 * S, 0.082 * S],
    [0.19 * S, 0.048 * S],
    [0, 0.048 * S]
  ];
  const emitterDishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPairs, lodSeg(24, 16)));
  const emitterDish = markNamedPart(makeMesh('emitter_dish_ring', emitterDishGeo, matHardware));
  emitterDish.position.set(0, L.pedTopY, L.emitterZ);
  animGroup.add(emitterDish);
  emitterDishGeo.dispose();

  const lensCoreGeo = makeLatheProfile([
    [0, 0.044 * S], [0.185 * S, 0.044 * S], [0.185 * S, 0.068 * S], [0.11 * S, 0.084 * S], [0, 0.088 * S]
  ], lodSeg(20, 12));
  const lensCore = makeMesh('emitter_lens_core', lensCoreGeo, matHoloAccent, false);
  lensCore.position.set(0, L.pedTopY, L.emitterZ);
  animGroup.add(lensCore);
  lensCoreGeo.dispose();

  const lensDomeGeo = makeLatheProfile([
    [0, 0.056 * S], [0.205 * S, 0.056 * S], [0.195 * S, 0.078 * S], [0.12 * S, 0.094 * S], [0, 0.098 * S]
  ], lodSeg(20, 12));
  const lensDome = makeMesh('emitter_lens_glass', lensDomeGeo, matLensGlass, false);
  lensDome.position.set(0, L.pedTopY, L.emitterZ);
  animGroup.add(lensDome);
  lensDomeGeo.dispose();

  // ---- 2. Rear Power Pack & Conduits (Back-3/4 Polish) ----
  const rearPackW = L.pedW * 0.64;
  const rearPackH = L.pedH * 0.78;
  const rearPackD = 0.20 * S;
  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPackW, rearPackH, rearPackD, 0.024 * S, 2, 2.5));
  const rearPack = markNamedPart(makeMesh('rear_power_pack', rearPackGeo, matTrimDark));
  rearPack.position.set(0, L.footH + rearPackH * 0.5 + 0.04 * S, -L.pedD * 0.5 - rearPackD * 0.34);
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  mountSurfaceDecal('rear_hazard_stencil', rearPack, matRearHazardDecal, [rearPackW * 0.62, rearPackH * 0.46], {
    face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: animGroup
  });

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPackW * 0.78, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matHardware);
    fin.position.set(0, L.footH + 0.08 * S + fi * 0.044 * S, -L.pedD * 0.5 - rearPackD * 0.84);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Twin rear power cables curving from generator into gantry pylons
  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * (rearPackW * 0.44), L.footH + rearPackH * 0.66, -L.pedD * 0.5 - rearPackD * 0.25],
      [sx * (L.pylonSpanHalfX * 0.88), L.pedTopY + 0.08 * S, -L.pedD * 0.42],
      [sx * (L.pylonSpanHalfX * 1.02), L.pedTopY + 0.36 * S, -0.06 * S],
      [sx * (L.pylonSpanHalfX * 0.96), L.pedTopY + 0.56 * S, 0]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.022 * S, lodSeg(14, 10), 8, { profile: 'round' });
    const cable = makeMesh(`rear_power_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // ---- 3. Twin Swept Gantry Pylons & Neon Edge Strips ----
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * S, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.24, 0.068 * S, L.pylonD * 1.20, 0.014 * S, 2, 2.6));
  const stripGeo = makeRoundedBox(0.022 * S, L.pylonH * 0.78, 0.024 * S, 0.006 * S, 1, 2.8);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonSpanHalfX;

    const pylon = markNamedPart(makeMesh(`gantry_pylon_${side}`, pylonGeo, matBody));
    pylon.position.set(px, L.pylonCenterY, 0);
    animGroup.add(pylon);

    const botCollar = makeMesh(`pylon_collar_bot_${side}`, collarGeo, matHardware);
    botCollar.position.set(px, L.pedTopY + 0.05 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`pylon_collar_top_${side}`, collarGeo, matHardware);
    topCollar.position.set(px, L.headerBotY - 0.05 * S, 0);
    animGroup.add(topCollar);

    const neonStrip = makeMesh(`pylon_neon_strip_${side}`, stripGeo, matHoloAccent, false);
    neonStrip.position.set(px - sx * (L.pylonW * 0.48), L.pylonCenterY, L.pylonD * 0.28);
    animGroup.add(neonStrip);
  }
  pylonGeo.dispose();
  collarGeo.dispose();
  stripGeo.dispose();

  // ---- 4. Overhead Projector Canopy & Front Marquee ----
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.036 * S, 2, smooth, 1.04));
  const headerMesh = markNamedPart(makeMesh('header_canopy', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.86, 0.052 * S, L.headerD * 0.82, 0.016 * S, 2, 2.5));
  const headerCap = makeMesh('header_top_cap', headerCapGeo, matTrimDark);
  headerCap.position.set(0, L.totalH + 0.016 * S, 0);
  animGroup.add(headerCap);
  headerCapGeo.dispose();

  // Top-down polish: recessed vent grille on canopy roof
  const roofVentGeo = makeRecessedPanel(L.headerW * 0.46, 0.044 * S, L.headerD * 0.44, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' });
  const roofVent = makeMesh('header_roof_vent', roofVentGeo, matHardware);
  roofVent.position.set(0, L.totalH + 0.032 * S, -0.02 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // Asymmetric top-left telemetry antenna mast
  const antBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.045 * S, 0.06 * S], [0.022 * S, 0.09 * S], [0, 0.09 * S]
  ], 12));
  const antBase = makeMesh('header_antenna_base', antBaseGeo, matHardware);
  antBase.position.set(L.headerW * 0.36, L.totalH + 0.02 * S, -0.04 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  makeStrutBetween('header_antenna_mast',
    [L.headerW * 0.36, L.totalH + 0.08 * S, -0.04 * S],
    [L.headerW * 0.40, L.totalH + 0.34 * S, -0.06 * S],
    [0.014 * S, 0.007 * S], matHardware, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const antTip = makeMesh('header_antenna_beacon', new THREE.SphereGeometry(0.020 * S, 10, 8), matHoloDancer, false);
  antTip.position.set(L.headerW * 0.40, L.totalH + 0.35 * S, -0.06 * S);
  animGroup.add(antTip);

  // Front marquee screen frame + full-bleed decal
  const marqueeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.88, L.headerH * 0.72, 0.038 * S, 0.012 * S, 2, 2.6));
  const marqueeFrame = markNamedPart(makeMesh('header_marquee_frame', marqueeFrameGeo, matTrimDark));
  marqueeFrame.position.set(0, L.headerCenterY, L.headerD * 0.5 + 0.008 * S);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  mountSurfaceDecal('header_marquee_screen', marqueeFrame, matMarqueeDecal, [L.headerW * 0.80, L.headerH * 0.58], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Upper downward projector lens housing
  const upperLensGeo = makeLatheProfile([
    [0, 0.02 * S], [0.17 * S, 0.02 * S], [0.15 * S, -0.04 * S], [0.10 * S, -0.062 * S], [0, -0.062 * S]
  ], lodSeg(18, 12));
  const upperLens = makeMesh('upper_projector_housing', upperLensGeo, matHardware);
  upperLens.position.set(0, L.headerBotY, L.emitterZ);
  animGroup.add(upperLens);
  upperLensGeo.dispose();

  const upperGlow = makeMesh('upper_projector_glow', new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.016 * S, 16), matHoloAccent, false);
  upperGlow.position.set(0, L.headerBotY - 0.060 * S, L.emitterZ);
  animGroup.add(upperGlow);

  // ---- 5. Optional Cantilevered Side Neon Marquees (Structure Knob) ----
  if (hasSideMarquees) {
    const matSideDecal = makeCanvasDecal('mat_side_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.screenBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = holoHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      const chars = ['D', 'A', 'N', 'C', 'E'];
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      for (let i = 0; i < chars.length; i++) {
        ctx2d.fillStyle = i % 2 === 0 ? holoHex : secHex;
        ctx2d.fillText(chars[i], w * 0.5, 62 + i * 74, w - 32);
      }
    }, {
      width: 128, height: 420, roughness: 0.20, metalness: 0.10, transparent: false,
      dayEmissive: holoHex, dayEmissiveIntensity: 0.22,
      nightEmissive: holoHex, nightEmissiveIntensity: 0.92, nightUseAccent: true
    });

    const bladeW = 0.22 * S;
    const bladeH = Math.min(L.stageH * 0.62, 0.94 * S);
    const bladeD = 0.068 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.016 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bladeX = sx * (L.pylonSpanHalfX + L.pylonW * 0.5 + bladeW * 0.5 + 0.08 * S);
      const bladeY = L.stageMidY + (sx > 0 ? 0.06 * S : -0.04 * S);

      const blade = markNamedPart(makeMesh(`side_marquee_blade_${side}`, bladeGeo, matTrimDark));
      blade.position.set(bladeX, bladeY, 0.02 * S);
      animGroup.add(blade);

      mountSurfaceDecal(`side_marquee_front_${side}`, blade, matSideDecal, [bladeW * 0.78, bladeH * 0.88], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
      });
      mountSurfaceDecal(`side_marquee_back_${side}`, blade, matSideDecal, [bladeW * 0.78, bladeH * 0.88], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
      });

      for (const dy of [-bladeH * 0.30, bladeH * 0.30]) {
        makeStrutBetween(`side_marquee_strut_${side}_${dy > 0 ? 't' : 'b'}`,
          [sx * (L.pylonSpanHalfX + L.pylonW * 0.35), bladeY + dy, 0.02 * S],
          [bladeX - sx * (bladeW * 0.38), bladeY + dy, 0.02 * S],
          0.018 * S, matHardware, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    bladeGeo.dispose();
  }

  // ---- 6. Volumetric Holographic Projection Beam ----
  const beamH = L.stageH * 0.92;
  const beamGeo = makeLatheProfile([
    [0.16 * S, 0],
    [0.34 * S, beamH * 0.55],
    [0.14 * S, beamH]
  ], lodSeg(24, 16));
  const beamMesh = makeMesh('holo_projection_beam', beamGeo, matHoloBeam, false);
  beamMesh.position.set(0, L.emitterTopY - 0.01 * S, L.emitterZ);
  beamMesh.userData.allowFloat = true;
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // ---- 7. Rotating Holographic Dancer Centerpiece (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stageMidY, L.emitterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.85 }
  }));

  const dH = L.dancerH;
  const rHead = dH * 0.115;

  // Stylized vinyl head
  const headGeo = makeVinylHead(rHead * 2.0, lodSeg(16, 12));
  const dancerHead = markNamedPart(makeMesh('holo_dancer_head', headGeo, matHoloDancer, false));
  dancerHead.position.set(0, dH * 0.36, 0.01 * S);
  dancerHead.userData.allowFloat = true;
  corePivot.add(dancerHead);
  headGeo.dispose();

  // Holographic cyber-visor headband & twin flowing ribbon pigtails
  const visorGeo = makeBeveledExtrude([
    [-rHead * 0.85, 0.018 * S], [rHead * 0.85, 0.018 * S],
    [rHead * 0.72, -0.022 * S], [-rHead * 0.72, -0.022 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const dancerVisor = makeMesh('holo_dancer_visor', visorGeo, matHoloAccent, false);
  dancerVisor.position.set(0, dH * 0.365, rHead * 0.82);
  dancerVisor.userData.allowFloat = true;
  corePivot.add(dancerVisor);
  visorGeo.dispose();

  for (const sx of [-1, 1]) {
    const hairPts = [
      [sx * rHead * 0.82, dH * 0.40, -rHead * 0.18],
      [sx * rHead * 1.65, dH * 0.34, -rHead * 0.55],
      [sx * rHead * 2.15, dH * 0.20, -rHead * 0.88],
      [sx * rHead * 1.85, dH * 0.06, -rHead * 1.05]
    ];
    const hairGeo = makeTaperedTube(hairPts, [0.024 * S, 0.030 * S, 0.022 * S, 0.008 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1]
    });
    const hairMesh = makeMesh(`holo_dancer_ribbon_${sx > 0 ? 'l' : 'r'}`, hairGeo, matHoloAccent, false);
    hairMesh.userData.allowFloat = true;
    corePivot.add(hairMesh);
    hairGeo.dispose();
  }

  // Sculpted dancing torso (curved S-arch loft)
  const torsoPath = [
    [0, dH * 0.02, -0.01 * S],
    [0, dH * 0.14, 0.02 * S],
    [0, dH * 0.25, 0.01 * S]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: dH * 0.072, scaleY: dH * 0.062 },
    { t: 0.48, profile: 'circle', scaleX: dH * 0.056, scaleY: dH * 0.048 },
    { t: 1.0, profile: 'circle', scaleX: dH * 0.088, scaleY: dH * 0.068 }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const dancerTorso = markNamedPart(makeMesh('holo_dancer_torso', torsoGeo, matHoloDancer, false));
  dancerTorso.userData.allowFloat = true;
  corePivot.add(dancerTorso);
  torsoGeo.dispose();

  // Flared holographic stage skirt (watertight lathe)
  const skirtGeo = makeLatheProfile([
    [0, -dH * 0.13],
    [dH * 0.195, -dH * 0.13],
    [dH * 0.145, -dH * 0.04],
    [dH * 0.072, dH * 0.045],
    [0, dH * 0.045]
  ], lodSeg(20, 14));
  const dancerSkirt = markNamedPart(makeMesh('holo_dancer_skirt', skirtGeo, matHoloAccent, false));
  dancerSkirt.position.set(0, 0, -0.005 * S);
  dancerSkirt.userData.allowFloat = true;
  corePivot.add(dancerSkirt);
  skirtGeo.dispose();

  // Asymmetric dancing arms (Left raised gracefully high, Right swept outward)
  const armLPts = [
    [dH * 0.08, dH * 0.23, 0.01 * S],
    [dH * 0.18, dH * 0.34, 0.04 * S],
    [dH * 0.14, dH * 0.48, 0.06 * S],
    [dH * 0.06, dH * 0.54, 0.08 * S]
  ];
  const armLGeo = makeTaperedTube(armLPts, [dH * 0.032, dH * 0.026, dH * 0.022, dH * 0.016], 10, 8);
  const dancerArmL = makeMesh('holo_dancer_arm_l', armLGeo, matHoloDancer, false);
  dancerArmL.userData.allowFloat = true;
  corePivot.add(dancerArmL);
  armLGeo.dispose();

  const armRPts = [
    [-dH * 0.08, dH * 0.23, 0.01 * S],
    [-dH * 0.20, dH * 0.19, 0.05 * S],
    [-dH * 0.28, dH * 0.24, 0.09 * S],
    [-dH * 0.32, dH * 0.29, 0.11 * S]
  ];
  const armRGeo = makeTaperedTube(armRPts, [dH * 0.032, dH * 0.026, dH * 0.022, dH * 0.016], 10, 8);
  const dancerArmR = makeMesh('holo_dancer_arm_r', armRGeo, matHoloDancer, false);
  dancerArmR.userData.allowFloat = true;
  corePivot.add(dancerArmR);
  armRGeo.dispose();

  // Dynamic poised dancing legs (Left standing pirouette, Right bent arabesque)
  const legLPts = [
    [dH * 0.05, -dH * 0.06, 0],
    [dH * 0.045, -dH * 0.24, 0.02 * S],
    [dH * 0.03, -dH * 0.42, 0.01 * S]
  ];
  const legLGeo = makeTaperedTube(legLPts, [dH * 0.044, dH * 0.034, dH * 0.020], 10, 8);
  const dancerLegL = makeMesh('holo_dancer_leg_l', legLGeo, matHoloDancer, false);
  dancerLegL.userData.allowFloat = true;
  corePivot.add(dancerLegL);
  legLGeo.dispose();

  const legRPts = [
    [-dH * 0.05, -dH * 0.06, 0],
    [-dH * 0.11, -dH * 0.20, 0.07 * S],
    [-dH * 0.06, -dH * 0.33, -0.06 * S]
  ];
  const legRGeo = makeTaperedTube(legRPts, [dH * 0.044, dH * 0.034, dH * 0.020], 10, 8);
  const dancerLegR = makeMesh('holo_dancer_leg_r', legRGeo, matHoloDancer, false);
  dancerLegR.userData.allowFloat = true;
  corePivot.add(dancerLegR);
  legRGeo.dispose();

  // ---- 8. Counter-Rotating Holographic Data Rings (ring_outer_pivot) ----
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.stageMidY - dH * 0.14, L.emitterZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -14, spinAxis: 'y' }
  }));

  const diamondGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (let ri = 0; ri < holoRingCount; ri++) {
    const rRing = (0.24 + ri * 0.045) * S;
    const yOff = (ri - (holoRingCount - 1) * 0.5) * 0.16 * S;
    const ringMat = ri % 2 === 0 ? matHoloAccent : matHoloDancer;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 8, lodSeg(28, 18));
    const ringMesh = makeMesh(`holo_stage_ring_${ri + 1}`, ringGeo, ringMat, false);
    ringMesh.rotation.x = Math.PI * 0.5 + (ri === 1 ? 0.18 : -0.10);
    ringMesh.position.set(0, yOff, 0);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const beatCount = 4;
    for (let bi = 0; bi < beatCount; bi++) {
      const ang = (bi / beatCount) * Math.PI * 2 + ri * 0.45;
      const beat = makeMesh(`holo_beat_node_${ri + 1}_${bi + 1}`, diamondGeo, ringMat, false);
      beat.position.set(Math.cos(ang) * rRing, yOff + 0.02 * S, Math.sin(ang) * rRing);
      beat.userData.allowFloat = true;
      ringPivot.add(beat);
    }
  }
  diamondGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.totalH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.emitterTopY + 0.02 * S, L.emitterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([pedPlinth, pedMain, rearPack], {
    name: 'col_sign_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headerMesh, headerCap], {
    name: 'col_sign_canopy',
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