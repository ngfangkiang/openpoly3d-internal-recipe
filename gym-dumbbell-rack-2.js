// Asset: gym_dumbbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial multi-tier angled steel dumbbell rack with graduated hex rubber dumbbells
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'gym_dumbbell_rack',
  name: 'Gym Dumbbell Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_storage', 'gym_fitness_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'rack', 'weights', 'equipment', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top header ledge for small gym accessories like timer, towel, or bottle',
    slot_1: 'Bottom tier heavy dumbbell bay',
    slot_2: 'Upper or middle tier dumbbell bay',
    slot_3: 'Top tier light dumbbell bay'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_matte_iron',
      options: ['pro_matte_iron', 'crimson_athletic', 'volt_cyber_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.16,
      max: 1.96,
      step: 0.20
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasDumbbells: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro 3-Tier Loaded Rack',
      values: { colorway: 'pro_matte_iron', accentColor: '', rackWidth: 1.56, tierCount: 3, hasDumbbells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Home Rack',
      values: { colorway: 'crimson_athletic', accentColor: '', rackWidth: 1.16, tierCount: 2, hasDumbbells: true, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Commercial Wide 3-Tier',
      values: { colorway: 'crimson_athletic', accentColor: '', rackWidth: 1.96, tierCount: 3, hasDumbbells: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio LED Rack',
      values: { colorway: 'volt_cyber_gym', accentColor: '#00E5FF', rackWidth: 1.56, tierCount: 3, hasDumbbells: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty 2-Tier Frame',
      values: { colorway: 'pro_matte_iron', accentColor: '#FF9E2C', rackWidth: 1.56, tierCount: 2, hasDumbbells: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_adjustable_bench',
    'gym_kettlebell_set',
    'gym_squat_power_rack',
    'gym_olympic_barbell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_matte_iron', 'crimson_athletic', 'volt_cyber_gym'], 'pro_matte_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.16, 1.96, 1.56);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasDumbbells = options.hasDumbbells !== undefined ? Boolean(options.hasDumbbells) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasDumbbells, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_matte_iron:   { frame: '#323842', accent: '#D4A24C', chrome: '#C4D0DC', rubber: '#262A30', pad: '#3C424C', glow: '#FF9E2C' },
    crimson_athletic: { frame: '#2E333C', accent: '#C93B4B', chrome: '#C8D4E0', rubber: '#23272D', pad: '#45353A', glow: '#FF5252' },
    volt_cyber_gym:   { frame: '#272D38', accent: '#2F6FD6', chrome: '#B8C6D4', rubber: '#1F2329', pad: '#2E3A4A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_matte_iron;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = (tierCount === 3 ? 1.04 : 0.78) * S;
  const rackD = 0.68 * S;
  const footH = 0.028 * S;
  const skidH = 0.062 * S;
  const frameThick = 0.056 * S;
  const innerW = rackW - frameThick * 2;
  const sideX = rackW * 0.5 - frameThick * 0.5;
  const trayTilt = 0.14;
  const trayD = 0.275 * S;
  const headerH = 0.088 * S;
  const headerY = rackH - headerH * 0.5;
  const pairCount = rackWidth >= 1.85 ? 4 : (rackWidth >= 1.45 ? 3 : 2);

  const L = strictLayout({
    S, rackW, rackH, rackD, footH, skidH, frameThick, innerW, sideX,
    trayTilt, trayD, headerH, headerY, tierCount, pairCount
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_dumbbell_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_dumbbell_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matPad = makeMat('mat_rack_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_matte_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_dumbbell_chrome) matByName.mat_dumbbell_chrome.color.set(p.chrome);
    if (matByName.mat_dumbbell_rubber) matByName.mat_dumbbell_rubber.color.set(p.rubber);
    if (matByName.mat_rack_pad) matByName.mat_rack_pad.color.set(p.pad);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.18);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
  });

  // 1. Floor Rubber Feet, Base Skids & Sculpted A-Frame Side Uprights
  const footGeo = makeRoundedBox(L.frameThick + 0.036 * S, L.footH, 0.14 * S, 0.008 * S, 2, 2.4);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.014 * S, L.skidH, L.rackD - 0.04 * S, 0.010 * S, 2, 2.55));
  const sideY0 = L.footH + L.skidH - 0.010 * S;
  const sideTopY = L.rackH;
  const sideFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [L.rackD * 0.42, sideY0],
      [-L.rackD * 0.42, sideY0],
      [-L.rackD * 0.36, sideTopY],
      [L.rackD * 0.02, sideTopY],
      [L.rackD * 0.42, sideY0 + 0.10 * S]
    ],
    L.frameThick, 0.009 * S,
    {
      axis: 'x',
      cornerRadius: 0.018 * S,
      bevelSegments: 2,
      holes: [[
        [L.rackD * 0.22, sideY0 + 0.095 * S],
        [-L.rackD * 0.24, sideY0 + 0.095 * S],
        [-L.rackD * 0.22, sideTopY - 0.12 * S],
        [-L.rackD * 0.05, sideTopY - 0.12 * S]
      ]]
    }
  ));

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [L.rackD * 0.34, sideY0 + 0.01 * S],
      [-L.rackD * 0.34, sideY0 + 0.01 * S],
      [-L.rackD * 0.31, sideY0 + 0.12 * S],
      [L.rackD * 0.28, sideY0 + 0.12 * S]
    ],
    0.014 * S, 0.004 * S,
    { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));

  const rBolt = 0.010 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.sideX, L.footH * 0.5, sz * (L.rackD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx * L.sideX, L.footH + L.skidH * 0.5 - 0.004 * S, 0);
    animGroup.add(skid);

    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, sideFrameGeo, matFrame));
    upright.position.set(sx * L.sideX, 0, 0);
    animGroup.add(upright);

    const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matAccent);
    gusset.position.set(sx * (L.sideX + L.frameThick * 0.5 + 0.005 * S), 0, 0);
    animGroup.add(gusset);

    for (const [bi, bz, by] of [
      [1, L.rackD * 0.24, sideY0 + 0.065 * S],
      [2, -L.rackD * 0.24, sideY0 + 0.065 * S],
      [3, -L.rackD * 0.18, sideTopY - 0.055 * S]
    ]) {
      const bolt = makeMesh(`rack_bolt_${tag}_${bi}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.sideX + L.frameThick * 0.5 + 0.012 * S), by, bz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); skidGeo.dispose(); sideFrameGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  // Asymmetric side towel/band hook on right (-X) upright
  const hookBase = makeMesh('rack_side_hook_base', makeRoundedBox(0.018 * S, 0.08 * S, 0.048 * S, 0.005 * S, 1, 2.5), matAccent);
  hookBase.position.set(-(L.sideX + L.frameThick * 0.5 + 0.007 * S), L.rackH * 0.62, -L.rackD * 0.26);
  animGroup.add(hookBase);
  makeStrutBetween(
    'rack_side_hook_peg',
    [-(L.sideX + L.frameThick * 0.5 + 0.004 * S), L.rackH * 0.62, -L.rackD * 0.26],
    [-(L.sideX + L.frameThick * 0.5 + 0.072 * S), L.rackH * 0.64, -L.rackD * 0.26],
    0.011 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
  );

  // 2. Rear Structural Crossbeams, X-Bracing & Recessed Service Plate (BACK 3/4 Detail)
  const rearZ = -L.rackD * 0.34;
  const lowBeamY = sideY0 + 0.08 * S;
  const midBeamY = L.rackH * 0.56;
  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.03 * S, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.5));
  const rearBeamLow = markNamedPart(makeMesh('rack_rear_beam_low', crossBeamGeo, matFrame));
  rearBeamLow.position.set(0, lowBeamY, rearZ);
  const rearBeamMid = markNamedPart(makeMesh('rack_rear_beam_mid', crossBeamGeo, matFrame));
  rearBeamMid.position.set(0, midBeamY, rearZ + 0.02 * S);
  animGroup.add(rearBeamLow, rearBeamMid);
  crossBeamGeo.dispose();

  makeStrutBetween('rack_rear_brace_a', [-L.innerW * 0.44, lowBeamY, rearZ], [L.innerW * 0.44, midBeamY, rearZ + 0.02 * S], 0.016 * S, matAccent, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('rack_rear_brace_b', [L.innerW * 0.44, lowBeamY, rearZ], [-L.innerW * 0.44, midBeamY, rearZ + 0.02 * S], 0.016 * S, matAccent, { parent: animGroup, embed: 0.016 * S });

  const rearPlateW = Math.min(0.46 * S, L.innerW * 0.42);
  const rearPlateH = (midBeamY - lowBeamY) * 0.64;
  const rearServicePanel = markNamedPart(makeMesh(
    'rack_rear_service_panel',
    makeRecessedPanel(rearPlateW, rearPlateH, 0.028 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearServicePanel.position.set(0, (lowBeamY + midBeamY) * 0.5, rearZ - 0.012 * S);
  animGroup.add(rearServicePanel);

  const matRearDecal = makeCanvasDecal('mat_rack_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(22, 24, w - 44, 42);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEAVY DUTY RACK', w * 0.5, 54, w - 60);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX LOAD: 600 KG', w * 0.5, 118, w - 56);
    ctx2d.fillStyle = '#9BA7B6';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('CHECK BOLTS MONTHLY', w * 0.5, 162, w - 56);
    ctx2d.fillText('COMMERCIAL GRADE', w * 0.5, 198, w - 56);
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('rack_rear_spec_label', rearServicePanel, matRearDecal, [rearPlateW * 0.78, rearPlateH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Top Header Beam, Branding Plaque & Localized Under-Header LED Accent
  const headerZ = -L.rackD * 0.17;
  const topBeam = markNamedPart(makeMesh(
    'rack_top_header_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.03 * S, L.headerH, 0.14 * S, 0.012 * S, 2, 2.5)),
    matFrame
  ));
  topBeam.position.set(0, L.headerY, headerZ);
  animGroup.add(topBeam);

  const plaqueW = Math.min(0.68 * S, L.innerW * 0.62);
  const plaqueH = L.headerH * 0.78;
  const headerPlaque = markNamedPart(makeMesh(
    'rack_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.6)),
    matAccent
  ));
  headerPlaque.position.set(0, L.headerY, headerZ + 0.072 * S);
  animGroup.add(headerPlaque);

  const matHeaderDecal = makeCanvasDecal('mat_rack_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IRONCORE PRO', w * 0.5, 68, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEX SERIES  ·  5 - 30 KG', w * 0.5, 114, w - 48);
  }, { width: 512, height: 144, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('rack_header_branding', headerPlaque, matHeaderDecal, [plaqueW * 0.92, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledStrip = markNamedPart(makeMesh(
    'rack_header_led_strip',
    makeRoundedBox(L.innerW * 0.76, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  ));
  ledStrip.position.set(0, L.headerY - L.headerH * 0.5 - 0.004 * S, headerZ + 0.048 * S);
  animGroup.add(ledStrip);

  // 4. Multi-Tier Angled Dumbbell Shelves & Graduated Hex Rubber Dumbbells
  const tierConfigs = L.tierCount === 3
    ? [
      { idx: 1, y: 0.23 * S, z: 0.14 * S, rHexMin: 0.078 * S, rHexMax: 0.088 * S, headThick: 0.072 * S },
      { idx: 2, y: 0.54 * S, z: 0.04 * S, rHexMin: 0.064 * S, rHexMax: 0.073 * S, headThick: 0.064 * S },
      { idx: 3, y: 0.82 * S, z: -0.06 * S, rHexMin: 0.050 * S, rHexMax: 0.059 * S, headThick: 0.056 * S }
    ]
    : [
      { idx: 1, y: 0.24 * S, z: 0.12 * S, rHexMin: 0.076 * S, rHexMax: 0.086 * S, headThick: 0.070 * S },
      { idx: 2, y: 0.56 * S, z: -0.02 * S, rHexMin: 0.056 * S, rHexMax: 0.066 * S, headThick: 0.060 * S }
    ];

  const railH = 0.044 * S;
  const railD = 0.052 * S;
  const padH = 0.010 * S;
  const railSpanZ = 0.19 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.032 * S, railH, railD, 0.008 * S, 2, 2.5));
  const padGeo = makeRoundedBox(L.innerW - 0.016 * S, padH, railD - 0.008 * S, 0.004 * S, 1, 2.4);
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.020 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const ribGeo = makeRoundedBox(0.032 * S, railH * 0.86, railSpanZ + railD, 0.006 * S, 1, 2.4);
  const trimStripGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5);

  // Reusable knurled chrome handle lathe profile along +Y, rotated to Z per dumbbell
  const handleLen = 0.132 * S;
  const rHandleMid = 0.0175 * S;
  const rHandleEnd = 0.0145 * S;
  const rCollar = 0.023 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleLen * 0.5],
    [rCollar, -handleLen * 0.5],
    [rCollar, -handleLen * 0.43],
    [rHandleEnd, -handleLen * 0.36],
    [rHandleMid, 0],
    [rHandleEnd, handleLen * 0.36],
    [rCollar, handleLen * 0.43],
    [rCollar, handleLen * 0.5],
    [0, handleLen * 0.5]
  ], 10);
  handleGeo.rotateX(Math.PI * 0.5);

  const hexPtsUnit = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexPtsUnit.push([Math.cos(a), Math.sin(a)]);
  }

  for (const tc of tierConfigs) {
    const tierGroup = makeGroup(`rack_tier_${tc.idx}`);
    tierGroup.position.set(0, tc.y, tc.z);
    tierGroup.rotation.x = L.trayTilt;
    animGroup.add(tierGroup);

    const railF = markNamedPart(makeMesh(`rack_tier_rail_f_${tc.idx}`, railGeo, matFrame));
    railF.position.set(0, 0, railSpanZ * 0.5);
    const railB = markNamedPart(makeMesh(`rack_tier_rail_b_${tc.idx}`, railGeo, matFrame));
    railB.position.set(0, 0, -railSpanZ * 0.5);
    tierGroup.add(railF, railB);

    const padF = makeMesh(`rack_tier_pad_f_${tc.idx}`, padGeo, matPad);
    padF.position.set(0, railH * 0.5 + padH * 0.5 - 0.002 * S, railSpanZ * 0.5);
    const padB = makeMesh(`rack_tier_pad_b_${tc.idx}`, padGeo, matPad);
    padB.position.set(0, railH * 0.5 + padH * 0.5 - 0.002 * S, -railSpanZ * 0.5);
    tierGroup.add(padF, padB);

    const frontLip = makeMesh(`rack_tier_lip_${tc.idx}`, lipGeo, matFrame);
    frontLip.position.set(0, 0.012 * S, railSpanZ * 0.5 + railD * 0.5 + 0.006 * S);
    const frontTrim = makeMesh(`rack_tier_trim_${tc.idx}`, trimStripGeo, matAccent);
    frontTrim.position.set(0, 0.012 * S, railSpanZ * 0.5 + railD * 0.5 + 0.016 * S);
    tierGroup.add(frontLip, frontTrim);

    const ribPositions = L.innerW >= 1.50 * S ? [-L.innerW * 0.28, 0, L.innerW * 0.28] : [0];
    for (const [ri, rx] of ribPositions.entries()) {
      const rib = makeMesh(`rack_tier_rib_${tc.idx}_${ri + 1}`, ribGeo, matFrame);
      rib.position.set(rx, -0.003 * S, 0);
      tierGroup.add(rib);
    }

    const padTopLocalY = railH * 0.5 + padH - 0.002 * S;
    addSocket(`slot_${tc.idx}`, tierGroup, [0, padTopLocalY, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'tool']
    });

    if (hasDumbbells) {
      const totalDumbbells = L.pairCount * 2;
      const usableW = L.innerW - 0.08 * S;
      const slotW = usableW / totalDumbbells;
      const maxAllowedR = Math.min(tc.rHexMax, slotW * 0.44);
      const minAllowedR = Math.min(tc.rHexMin, maxAllowedR * 0.90);

      for (let di = 0; di < totalDumbbells; di++) {
        const pairIdx = Math.floor(di / 2);
        const frac = L.pairCount > 1 ? pairIdx / (L.pairCount - 1) : 0.5;
        const rHex = minAllowedR + (maxAllowedR - minAllowedR) * (1 - frac);
        const flatApothem = rHex * Math.cos(Math.PI / 6);
        const dx = -usableW * 0.5 + slotW * (di + 0.5);
        const dy = padTopLocalY + flatApothem - 0.003 * S;
        const headOffsetZ = handleLen * 0.5 + tc.headThick * 0.5 - 0.008 * S;

        const dbGroup = makeGroup(`dumbbell_t${tc.idx}_${di + 1}`);
        dbGroup.position.set(dx, dy, 0);
        dbGroup.rotation.y = (rand() - 0.5) * 0.035;
        tierGroup.add(dbGroup);

        const handleMesh = makeMesh(`dumbbell_handle_t${tc.idx}_${di + 1}`, handleGeo, matChrome);
        dbGroup.add(handleMesh);

        const scaledHexPts = hexPtsUnit.map(([px, py]) => [px * rHex, py * rHex]);
        const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scaledHexPts, tc.headThick, 0.008 * S, {
          axis: 'z',
          cornerRadius: 0.010 * S,
          bevelSegments: 1
        }));
        const capGeo = makeLatheProfile([
          [0, 0],
          [rHex * 0.42, 0],
          [rHex * 0.38, 0.007 * S],
          [0, 0.007 * S]
        ], 8);
        capGeo.rotateX(Math.PI * 0.5);

        for (const sz of [-1, 1]) {
          const headMesh = makeMesh(`dumbbell_head_t${tc.idx}_${di + 1}_${sz > 0 ? 'f' : 'b'}`, headGeo, matRubber);
          headMesh.position.set(0, 0, sz * headOffsetZ);
          dbGroup.add(headMesh);

          const capMesh = makeMesh(`dumbbell_cap_t${tc.idx}_${di + 1}_${sz > 0 ? 'f' : 'b'}`, capGeo, matAccent);
          capMesh.position.set(0, 0, sz * (headOffsetZ + tc.headThick * 0.5 + 0.002 * S));
          if (sz < 0) capMesh.rotation.y = Math.PI;
          dbGroup.add(capMesh);
        }
        headGeo.dispose();
        capGeo.dispose();
      }
    }
  }
  railGeo.dispose(); padGeo.dispose(); lipGeo.dispose(); ribGeo.dispose(); trimStripGeo.dispose(); handleGeo.dispose();

  // 5. Top Socket & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.rackH, headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dumbbell_rack_main',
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