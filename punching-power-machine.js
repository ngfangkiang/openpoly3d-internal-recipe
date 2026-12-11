// Asset: punching_power_machine | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Arcade punching power strength tester with articulated hinged speed-bag lever, recessed LED scoreboard, coin bay, and optional neon crown marquee.
// Rig: hinge_mechanism (lever_pivot +X impact swing, zeroed rest pose, full-arc anti-clip clearance).

export const meta = {
  id: 'punching_power_machine',
  name: 'Arcade Punching Power Machine',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'arcade_minigame', 'customizable_colorway'],
  sceneTags: ['arcade', 'boxing', 'punching', 'minigame', 'retro', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front impact center of the hinged punching bag for hit-spark or shockwave VFX',
    slot_2: 'Coin slot and start console tray for arcade tokens or small props',
    top_stack: 'Top crown surface of the scoreboard tower for signage or trophy props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'cyber_cobalt', 'champion_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.90,
      max: 2.40,
      step: 0.05
    },
    hasCrownMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    punchSwing: {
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
      label: 'Crimson Arcade Boxer',
      values: { colorway: 'arcade_crimson', accentColor: '', machineHeight: 2.15, hasCrownMarquee: true, punchSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Boxer',
      values: { colorway: 'cyber_cobalt', accentColor: '', machineHeight: 1.90, hasCrownMarquee: false, punchSwing: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Champion Heavyweight Rig',
      values: { colorway: 'champion_gold', accentColor: '', machineHeight: 2.40, hasCrownMarquee: true, punchSwing: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Knockout Impact',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', machineHeight: 2.20, hasCrownMarquee: true, punchSwing: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mid-Swing Bare Tower',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', machineHeight: 2.05, hasCrownMarquee: false, punchSwing: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'arcade_basketball_hoop',
    'neon_token_changer',
    'boxing_ring_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_cobalt', 'champion_gold'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineHeight = clamp(options.machineHeight, 1.90, 2.40, 2.15);
  const hasCrownMarquee = options.hasCrownMarquee !== undefined ? Boolean(options.hasCrownMarquee) : true;
  const punchSwing = clamp(options.punchSwing, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineHeight, hasCrownMarquee, punchSwing, nightMode, scale: scaleVal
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
    arcade_crimson: { body: '#C93444', trim: '#2B303A', steel: '#B8C4D0', brass: '#E0AE46', leather: '#8E2430', neon: '#FF3B6B' },
    cyber_cobalt:   { body: '#2B5EC7', trim: '#242936', steel: '#C2CEDB', brass: '#D8B454', leather: '#1E3C72', neon: '#00E5FF' },
    champion_gold:  { body: '#C98A2B', trim: '#2E2A26', steel: '#B4BCC6', brass: '#F2C14E', leather: '#7A2822', neon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const totalH = machineHeight * S;
  const footH = 0.04 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.22 * S;
  const plinthD = 1.06 * S;
  const cabW = 0.66 * S;
  const cabH = 0.88 * S;
  const cabD = 0.64 * S;
  const cabCenterZ = -0.14 * S;
  const cabFrontZ = cabCenterZ + cabD * 0.5;
  const cabRearZ = cabCenterZ - cabD * 0.5;
  const cabTopY = footH + plinthH + cabH;

  const towerW = 0.60 * S;
  const towerD = 0.42 * S;
  const towerRearZ = cabRearZ + 0.02 * S;
  const towerCenterZ = towerRearZ + towerD * 0.5;
  const towerFrontZ = towerRearZ + towerD;
  const marqueeH = hasCrownMarquee ? 0.24 * S : 0.0;
  const towerH = Math.max(0.68 * S, totalH - cabTopY - marqueeH);
  const towerTopY = cabTopY + towerH;

  const boomW = 0.52 * S;
  const boomH = 0.16 * S;
  const boomD = 0.56 * S;
  const boomCenterY = towerTopY - boomH * 0.5 - 0.02 * S;
  const boomCenterZ = towerFrontZ + boomD * 0.5 - 0.04 * S;
  const boomBotY = boomCenterY - boomH * 0.5;

  const bagHingeY = boomBotY - 0.048 * S;
  const bagHingeZ = towerFrontZ + 0.44 * S;
  const bagArmLen = 0.14 * S;
  const bagH = 0.26 * S;
  const rBag = 0.108 * S;
  const rButton = 0.042 * S;

  const L = strictLayout({
    S, smooth, totalH, footH, plinthW, plinthH, plinthD,
    cabW, cabH, cabD, cabCenterZ, cabFrontZ, cabRearZ, cabTopY,
    towerW, towerD, towerRearZ, towerCenterZ, towerFrontZ, marqueeH, towerH, towerTopY,
    boomW, boomH, boomD, boomCenterY, boomCenterZ, boomBotY,
    bagHingeY, bagHingeZ, bagArmLen, bagH, rBag, rButton
  });

  const matBody = makeMat('mat_machine_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_machine_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_machine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_machine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_punch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_arcade_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScoreDecal = makeCanvasDecal('mat_score_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#304056';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POWER SCORE', w * 0.5, 52, w - 48);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 112px monospace';
    ctx2d.fillText('948', w * 0.5, 162, w - 60);
    const barCount = 10;
    const barGap = 8;
    const totalBarW = w - 72;
    const barW = (totalBarW - barGap * (barCount - 1)) / barCount;
    for (let i = 0; i < barCount; i++) {
      ctx2d.fillStyle = i < 4 ? '#3FB950' : (i < 7 ? '#FFCA3A' : '#FF3B6B');
      ctx2d.fillRect(36 + i * (barW + barGap), 192, barW, 34);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.20 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.20
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_banner_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1428');
    grad.addColorStop(0.5, '#3A1226');
    grad.addColorStop(1, '#1B1428');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POWER PUNCH', w * 0.5, 78, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CHAMPIONSHIP ARCADE', w * 0.5, 108, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.20, metalness: 0.06, transparent: false,
    emissive: '#FFE8C2', emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: '#FFE8C2', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFE8C2', nightEmissiveIntensity: 1.15
  });

  const matFrontDecal = makeCanvasDecal('mat_front_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE46';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E0AE46';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TEST YOUR', w * 0.5, 92, w - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('MIGHT!', w * 0.5, 154, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('1 CREDIT / PUNCH', w * 0.5, 212, w - 40);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.14 });

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · 240V AC', w * 0.5, 52, w - 32);
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OP3D-BOXER MK-IV', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_machine_body) matByName.mat_machine_body.color.set(p.body);
    if (matByName.mat_machine_trim) matByName.mat_machine_trim.color.set(p.trim);
    if (matByName.mat_machine_steel) matByName.mat_machine_steel.color.set(p.steel);
    if (matByName.mat_machine_brass) matByName.mat_machine_brass.color.set(p.brass);
    if (matByName.mat_punch_leather) matByName.mat_punch_leather.color.set(p.leather);
    if (matByName.mat_arcade_neon) {
      matByName.mat_arcade_neon.color.set(nHex);
      setDayEmissive(matByName.mat_arcade_neon, nHex, 0.24);
      setNightEmissive(matByName.mat_arcade_neon, nHex, 1.45);
    }
    if (matByName.mat_score_led_decal) {
      setDayEmissive(matByName.mat_score_led_decal, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_score_led_decal, '#FFFFFF', 1.20);
    }
    if (matByName.mat_marquee_banner_decal) {
      setDayEmissive(matByName.mat_marquee_banner_decal, '#FFE8C2', 0.25);
      setNightEmissive(matByName.mat_marquee_banner_decal, '#FFE8C2', 1.15);
    }
  });

  // 1. Base Plinth, Leveling Feet & Front Stance Pad
  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.044 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`machine_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), 0, sz * (L.plinthD * 0.5 - 0.09 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stancePadGeo = makeRoundedBox(L.plinthW * 0.78, 0.024 * S, 0.30 * S, 0.010 * S, 2, L.smooth);
  const stancePad = markNamedPart(makeMesh('stance_pad', stancePadGeo, matSteel));
  stancePad.position.set(0, L.footH + L.plinthH + 0.008 * S, L.plinthD * 0.5 - 0.19 * S);
  animGroup.add(stancePad);
  stancePadGeo.dispose();

  const treadGeo = makeRoundedBox(L.plinthW * 0.64, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const tread = makeMesh(`stance_tread_${i + 1}`, treadGeo, matTrim);
    tread.position.set(0, L.footH + L.plinthH + 0.022 * S, L.plinthD * 0.5 - 0.30 * S + i * 0.068 * S);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  // Side bumper guard rails bridged into the plinth
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.plinthW * 0.5 + 0.024 * S);
    const railY = L.footH + L.plinthH * 0.62;
    const zFront = L.plinthD * 0.5 - 0.14 * S;
    const zRear = -L.plinthD * 0.5 + 0.14 * S;
    makeStrutBetween(`side_rail_${sideTag}`, [railX, railY, zRear], [railX, railY, zFront], 0.016 * S, matSteel, {
      embed: 0.01 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`side_rail_post_f_${sideTag}`, [sx * (L.plinthW * 0.5 - 0.02 * S), railY, zFront], [railX, railY, zFront], 0.015 * S, matSteel, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`side_rail_post_b_${sideTag}`, [sx * (L.plinthW * 0.5 - 0.02 * S), railY, zRear], [railX, railY, zRear], 0.015 * S, matSteel, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 2. Lower Cabinet, Front Coin Bay, Controls & Rear Service Panel
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94
  });
  const cabMesh = markNamedPart(makeMesh('lower_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.footH + L.plinthH + L.cabH * 0.5 - 0.01 * S, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.98, 0.044 * S, L.cabD * 0.98, 0.014 * S, 2, L.smooth));
  const cabCap = makeMesh('cabinet_top_cap', cabCapGeo, matTrim);
  cabCap.position.set(0, L.cabTopY - 0.014 * S, L.cabCenterZ);
  animGroup.add(cabCap);
  cabCapGeo.dispose();

  // Recessed front coin door bay (proud of tapered cabinet front face)
  const coinBayD = 0.056 * S;
  const coinBayGeo = makeRecessedPanel(0.32 * S, 0.34 * S, coinBayD, 0.030 * S, 0.026 * S, 0.008 * S, { face: '+z' });
  const coinBay = markNamedPart(makeMesh('coin_bay_panel', coinBayGeo, matTrim));
  coinBay.position.set(0, L.footH + L.plinthH + 0.34 * S, L.cabFrontZ + 0.008 * S);
  animGroup.add(coinBay);
  coinBayGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const slotMesh = makeMesh(`coin_slot_${sx > 0 ? 'l' : 'r'}`, coinSlotGeo, matSteel);
    slotMesh.position.set(sx * 0.068 * S, L.footH + L.plinthH + 0.39 * S, L.cabFrontZ + 0.026 * S);
    animGroup.add(slotMesh);
  }
  coinSlotGeo.dispose();

  // Glowing tactile START / PUNCH arcade button on upper front apron
  const btnBezelGeo = makeLatheProfile([
    [0, 0], [L.rButton * 1.24, 0], [L.rButton * 1.18, 0.022 * S], [L.rButton * 0.96, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const btnBezel = makeMesh('start_button_bezel', btnBezelGeo, matBrass);
  btnBezel.rotation.x = Math.PI * 0.5;
  btnBezel.position.set(0, L.cabTopY - 0.14 * S, L.cabFrontZ + 0.002 * S);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0], [L.rButton * 0.90, 0], [L.rButton * 0.88, 0.022 * S], [L.rButton * 0.65, 0.032 * S], [0, 0.034 * S]
  ], 14);
  const btnCap = markNamedPart(makeMesh('start_button_cap', btnCapGeo, matNeon, false));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(0, L.cabTopY - 0.14 * S, L.cabFrontZ + 0.018 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // Front cabinet graphic decal (below start button, above coin bay)
  mountSurfaceDecal('front_cabinet_decal', cabMesh, matFrontDecal, [0.24 * S, 0.20 * S], {
    face: '+z',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Asymmetric hero detail: hanging spare boxing glove on left cabinet flank
  const hookX = L.cabW * 0.5 - 0.008 * S;
  const hookY = L.footH + L.plinthH + 0.62 * S;
  const hookZ = L.cabCenterZ + 0.06 * S;
  makeStrutBetween('side_glove_hook', [hookX - 0.02 * S, hookY, hookZ], [hookX + 0.048 * S, hookY + 0.012 * S, hookZ], 0.011 * S, matBrass, {
    embed: 0.01 * S, radialSeg: 8, parent: animGroup
  });
  const gloveCuffGeo = makeRoundedBox(0.064 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.2);
  const gloveCuff = makeMesh('side_glove_cuff', gloveCuffGeo, matTrim);
  gloveCuff.position.set(hookX + 0.046 * S, hookY - 0.036 * S, hookZ);
  gloveCuff.rotation.z = 0.08;
  animGroup.add(gloveCuff);
  gloveCuffGeo.dispose();

  const gloveBodyGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0.008 * S], [0.058 * S, 0.048 * S], [0.054 * S, 0.105 * S], [0.032 * S, 0.132 * S], [0, 0.138 * S]
  ], 12, [0.92, 1.0, 1.08]);
  const gloveBody = markNamedPart(makeMesh('side_boxing_glove', gloveBodyGeo, matLeather));
  gloveBody.position.set(hookX + 0.054 * S, hookY - 0.188 * S, hookZ);
  gloveBody.rotation.z = 0.08;
  animGroup.add(gloveBody);
  gloveBodyGeo.dispose();

  // Corner brass rivets on cabinet front
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const ry of [L.footH + L.plinthH + 0.14 * S, L.cabTopY - 0.08 * S]) {
      const rv = makeMesh(`cab_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(ry * 100)}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cabW * 0.5 - 0.045 * S), ry, L.cabFrontZ - 0.008 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Rear service panel, vent louvers, transport bar & spec decal (back_34 detail)
  const rearPanelGeo = makeRecessedPanel(0.42 * S, 0.52 * S, 0.044 * S, 0.032 * S, 0.020 * S, 0.008 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.footH + L.plinthH + 0.40 * S, L.cabRearZ - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(0.30 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`rear_vent_${i + 1}`, louverGeo, matSteel);
    lv.position.set(0, L.footH + L.plinthH + 0.22 * S + i * 0.056 * S, L.cabRearZ - 0.014 * S);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  makeStrutBetween('rear_transport_bar', [-0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ - 0.045 * S], [0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ - 0.045 * S], 0.014 * S, matSteel, {
    embed: 0.01 * S, radialSeg: 8, parent: animGroup
  });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`rear_bar_post_${sx > 0 ? 'l' : 'r'}`, [sx * 0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ + 0.02 * S], [sx * 0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ - 0.045 * S], 0.013 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
  }

  mountSurfaceDecal('rear_spec_decal', rearPanel, matRearDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Upper Scoreboard Tower & Recessed Digital LED Display
  const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.032 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  });
  const towerMesh = markNamedPart(makeMesh('score_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.cabTopY + L.towerH * 0.5 - 0.015 * S, L.towerCenterZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const scoreW = L.towerW * 0.82;
  const scoreH = Math.min(0.30 * S, L.towerH * 0.42);
  const scoreY = L.cabTopY + L.towerH * 0.46;
  const bezelGeo = makeRecessedPanel(scoreW, scoreH, 0.056 * S, 0.030 * S, 0.028 * S, 0.010 * S, { face: '+z' });
  const scoreBezel = markNamedPart(makeMesh('score_display_bezel', bezelGeo, matTrim));
  scoreBezel.position.set(0, scoreY, L.towerFrontZ + 0.012 * S);
  animGroup.add(scoreBezel);
  bezelGeo.dispose();

  const screenPlateGeo = makeRoundedBox(scoreW - 0.056 * S, scoreH - 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const screenPlate = makeMesh('score_screen_plate', screenPlateGeo, matTrim);
  screenPlate.position.set(0, scoreY, L.towerFrontZ + 0.022 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('score_screen_decal', screenPlate, matScoreDecal, [scoreW - 0.068 * S, scoreH - 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin vertical neon accent strips on tower cheeks
  const stripGeo = makeRoundedBox(0.022 * S, L.towerH * 0.62, 0.026 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`tower_neon_${sx > 0 ? 'l' : 'r'}`, stripGeo, matNeon, false);
    strip.position.set(sx * (L.towerW * 0.5 + 0.004 * S), L.cabTopY + L.towerH * 0.48, L.towerCenterZ + L.towerD * 0.22);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // 4. Cantilevered Overhang Boom, Gussets & Impact Sensor
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, L.boomD, 0.028 * S, 2, L.smooth));
  const boomMesh = markNamedPart(makeMesh('overhang_boom', boomGeo, matBody));
  boomMesh.position.set(0, L.boomCenterY, L.boomCenterZ);
  animGroup.add(boomMesh);
  boomGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.26 * S, 0], [0.26 * S, -0.04 * S], [0.05 * S, -0.22 * S], [0, -0.22 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`boom_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sx * (L.boomW * 0.5 - 0.042 * S), L.boomBotY + 0.02 * S, L.towerFrontZ - 0.02 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Cushioned impact sensor pad + glowing ring + clear protective lens under overhang
  const padGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S], [0.080 * S, 0.032 * S], [0, 0.034 * S]
  ], 16);
  const impactPad = markNamedPart(makeMesh('impact_sensor_pad', padGeo, matTrim));
  impactPad.rotation.x = Math.PI;
  impactPad.position.set(0, L.boomBotY + 0.01 * S, L.towerFrontZ + 0.16 * S);
  animGroup.add(impactPad);
  padGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.072 * S, 0.010 * S, 8, 18);
  const impactRing = makeMesh('impact_sensor_ring', ringGeo, matNeon, false);
  impactRing.rotation.x = Math.PI * 0.5;
  impactRing.position.set(0, L.boomBotY - 0.022 * S, L.towerFrontZ + 0.16 * S);
  animGroup.add(impactRing);
  ringGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.048 * S, 0.016 * S], [0.024 * S, 0.024 * S], [0, 0.026 * S]
  ], 14);
  const sensorLens = makeMesh('impact_sensor_lens', lensGeo, matGlass, false);
  sensorLens.rotation.x = Math.PI;
  sensorLens.position.set(0, L.boomBotY - 0.018 * S, L.towerFrontZ + 0.16 * S);
  animGroup.add(sensorLens);
  lensGeo.dispose();

  // Steel U-yoke hinge bracket descending cleanly from overhang to lever_pivot
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.086 * S, 0.064 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const yoke = makeMesh(`hinge_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matSteel);
    yoke.position.set(sx * 0.056 * S, L.bagHingeY + 0.026 * S, L.bagHingeZ);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  makeStrutBetween('hinge_axle_pin', [-0.078 * S, L.bagHingeY, L.bagHingeZ], [0.078 * S, L.bagHingeY, L.bagHingeZ], 0.015 * S, matBrass, {
    embed: 0.004 * S, radialSeg: 10, parent: animGroup
  });

  // 5. Articulated Hinged Punching Bag Assembly (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.bagHingeY, L.bagHingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: punchSwing
  }));
  const swingRad = punchSwing * (70 * Math.PI / 180);
  const bagSwingOffset = makeOffsetGroup(leverPivot, 'bag_swing_offset', { rot: [swingRad, 0, 0] });

  const armHubGeo = makeLatheProfile([
    [0, -L.bagArmLen], [0.022 * S, -L.bagArmLen], [0.022 * S, -0.052 * S],
    [0.036 * S, -0.046 * S], [0.038 * S, -0.018 * S], [0.030 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const bagArm = markNamedPart(makeMesh('bag_lever_arm', armHubGeo, matSteel));
  bagSwingOffset.add(bagArm);
  armHubGeo.dispose();

  const springGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
  for (let i = 0; i < 3; i++) {
    const coil = makeMesh(`bag_recoil_coil_${i + 1}`, springGeo, matBrass);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, -0.056 * S - i * 0.022 * S, 0);
    bagSwingOffset.add(coil);
  }
  springGeo.dispose();

  // Sculpted teardrop speed-bag (watertight lathe from bottom tip to top swivel collar)
  const bagTopY = -L.bagArmLen + 0.014 * S;
  const bagBotY = bagTopY - L.bagH;
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.38, bagBotY + L.bagH * 0.05],
    [L.rBag * 0.78, bagBotY + L.bagH * 0.18],
    [L.rBag * 0.99, bagBotY + L.bagH * 0.36],
    [L.rBag * 1.00, bagBotY + L.bagH * 0.52],
    [L.rBag * 0.86, bagBotY + L.bagH * 0.72],
    [L.rBag * 0.52, bagBotY + L.bagH * 0.88],
    [L.rBag * 0.28, bagTopY],
    [0, bagTopY + 0.008 * S]
  ], 18);
  const bagMesh = markNamedPart(makeMesh('punching_speed_bag', bagGeo, matLeather));
  bagSwingOffset.add(bagMesh);
  bagGeo.dispose();

  // Stepped equator target stripe & brass swivel collar
  const stripeGeo = makeLatheProfile([
    [0, bagBotY + L.bagH * 0.37],
    [L.rBag * 1.06, bagBotY + L.bagH * 0.38],
    [L.rBag * 1.06, bagBotY + L.bagH * 0.50],
    [0, bagBotY + L.bagH * 0.51]
  ], 18);
  const bagStripe = makeMesh('bag_target_stripe', stripeGeo, matBrass);
  bagSwingOffset.add(bagStripe);
  stripeGeo.dispose();

  // 6. Optional Crown Marquee & Championship Glove Trophy (Structure Knob)
  if (hasCrownMarquee) {
    const crownW = L.towerW * 1.04;
    const crownD = L.towerD * 0.72;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-crownW * 0.5, 0],
      [crownW * 0.5, 0],
      [crownW * 0.44, L.marqueeH * 0.84],
      [crownW * 0.22, L.marqueeH],
      [-crownW * 0.22, L.marqueeH],
      [-crownW * 0.44, L.marqueeH * 0.84]
    ], crownD, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('crown_marquee', crownGeo, matTrim));
    crownMesh.position.set(0, L.towerTopY - 0.016 * S, L.towerCenterZ + 0.03 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    mountSurfaceDecal('marquee_banner_decal', crownMesh, matMarqueeDecal, [crownW * 0.82, L.marqueeH * 0.66], {
      face: '+z',
      offsetUV: [0, -0.008 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const neonArchGeo = makeTaperedTube([
        [sx * crownW * 0.48, L.towerTopY + 0.01 * S, L.towerCenterZ + crownD * 0.46],
        [sx * crownW * 0.44, L.towerTopY + L.marqueeH * 0.74, L.towerCenterZ + crownD * 0.46],
        [sx * crownW * 0.22, L.towerTopY + L.marqueeH * 0.94, L.towerCenterZ + crownD * 0.46]
      ], 0.014 * S, 10, 8, { capEnds: true });
      const neonArch = makeMesh(`marquee_neon_${sx > 0 ? 'l' : 'r'}`, neonArchGeo, matNeon, false);
      animGroup.add(neonArch);
      neonArchGeo.dispose();
    }

    const trophyPlinthGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.058 * S, 0.032 * S], [0.042 * S, 0.044 * S], [0, 0.046 * S]
    ], 12);
    const trophyPlinth = makeMesh('crown_trophy_base', trophyPlinthGeo, matBrass);
    trophyPlinth.position.set(0, L.towerTopY + L.marqueeH - 0.022 * S, L.towerCenterZ + 0.03 * S);
    animGroup.add(trophyPlinth);
    trophyPlinthGeo.dispose();

    const trophyGloveGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0.01 * S], [0.064 * S, 0.052 * S], [0.060 * S, 0.102 * S], [0.034 * S, 0.126 * S], [0, 0.132 * S]
    ], 12, [1.05, 1.0, 0.92]);
    const trophyGlove = markNamedPart(makeMesh('crown_trophy_glove', trophyGloveGeo, matBrass));
    trophyGlove.position.set(0, L.towerTopY + L.marqueeH + 0.018 * S, L.towerCenterZ + 0.03 * S);
    animGroup.add(trophyGlove);
    trophyGloveGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', bagSwingOffset, [0, bagBotY + L.bagH * 0.45, L.rBag + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.cabTopY + 0.008 * S, L.cabFrontZ - 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.towerTopY + (hasCrownMarquee ? L.marqueeH : 0), L.towerCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabMesh], {
    name: 'col_cabinet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([towerMesh, boomMesh], {
    name: 'col_score_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_punching_bag',
    type: 'sphere',
    parentNode: bagSwingOffset,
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