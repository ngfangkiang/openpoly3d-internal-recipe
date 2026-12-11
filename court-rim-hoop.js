// Asset: court_rim_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Portable stylized basketball court hoop with articulated breakaway rim, woven diamond net, and optional LED shot clock.
// Uses hinge_mechanism (lever_pivot) for spring-loaded dunk flex and nightMode emissive court accents.

export const meta = {
  id: 'court_rim_hoop',
  name: 'Court Rim Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'basketball_goal', 'breakaway_rim', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'rim', 'court', 'sports', 'arcade', 'streetball', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the breakaway rim ring for basketball scoring pickups or swish VFX',
    top_stack: 'Top center crown above the backboard or shot clock for status icons or beacons',
    slot_1: 'Front top deck of the weighted base tank for resting a basketball or water bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_classic',
      options: ['street_classic', 'arena_pro', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.05,
      step: 0.05
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rimFlex: {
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
      label: 'Street Classic Hoop',
      values: { colorway: 'street_classic', accentColor: '', hoopHeight: 2.65, hasShotClock: true, rimFlex: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Playground Mini Hoop',
      values: { colorway: 'street_classic', accentColor: '', hoopHeight: 2.20, hasShotClock: false, rimFlex: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Arena Championship Hoop',
      values: { colorway: 'arena_pro', accentColor: '', hoopHeight: 3.05, hasShotClock: true, rimFlex: 0.2, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Night Court Hoop',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', hoopHeight: 2.75, hasShotClock: true, rimFlex: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streetball Practice Hoop',
      values: { colorway: 'arena_pro', accentColor: '#FF9E2C', hoopHeight: 2.50, hasShotClock: false, rimFlex: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'court_basketball_rack',
    'court_bench_bleacher',
    'court_scoreboard_totem',
    'street_court_floodlight'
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
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_classic', 'arena_pro', 'neon_arcade'], 'street_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.20, 3.05, 2.65);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopHeight, hasShotClock, rimFlex, nightMode, scale: scaleVal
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
    street_classic: {
      base: '#2D343E',
      pad: '#C93B4B',
      steel: '#3A414A',
      frame: '#B8C4D0',
      rim: '#E85D2A',
      net: '#F4F1EA',
      led: '#FF9E2C'
    },
    arena_pro: {
      base: '#252B36',
      pad: '#2F6FD6',
      steel: '#323944',
      frame: '#C6D1DC',
      rim: '#E65322',
      net: '#F8F9FB',
      led: '#FF3B6B'
    },
    neon_arcade: {
      base: '#232538',
      pad: '#3F3785',
      steel: '#2E3347',
      frame: '#8FA4C2',
      rim: '#FF5A36',
      net: '#E8F7FF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const rimHex = resolveHex(accentColor, pal.rim);

  const S = scaleVal;
  const skidH = 0.024 * S;
  const baseW = 0.92 * S;
  const baseH = 0.24 * S;
  const baseD = 1.24 * S;
  const baseZ = -0.56 * S;
  const baseTopY = skidH + baseH;
  const baseFrontZ = baseZ + baseD * 0.5;
  const baseRearZ = baseZ - baseD * 0.5;

  const mastZ = -0.34 * S;
  const mastW = 0.145 * S;
  const mastD = 0.145 * S;
  const rimY = hoopHeight * S;
  const boardW = 1.44 * S;
  const boardH = 0.96 * S;
  const boardD = 0.068 * S;
  const boardZ = 0.16 * S;
  const boardCenterY = rimY + 0.30 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardFrontZ = boardZ + boardD * 0.5;
  const boardRearZ = boardZ - boardD * 0.5;
  const mastTopY = boardCenterY + 0.16 * S;
  const padH = Math.min(1.58 * S, mastTopY - baseTopY - 0.34 * S);

  const rRim = 0.235 * S;
  const rRimTube = 0.015 * S;
  const rimPivotZ = boardFrontZ + 0.048 * S;
  const rimCenterOffsetZ = rRim + 0.085 * S;
  const netLen = 0.42 * S;
  const rNetBot = rRim * 0.56;
  const rWheel = 0.068 * S;

  const clockW = 0.56 * S;
  const clockH = 0.36 * S;
  const clockD = 0.15 * S;
  const clockY = boardTopY + 0.26 * S;
  const clockZ = boardZ - 0.02 * S;

  const L = strictLayout({
    S, skidH, baseW, baseH, baseD, baseZ, baseTopY, baseFrontZ, baseRearZ,
    mastZ, mastW, mastD, rimY, boardW, boardH, boardD, boardZ,
    boardCenterY, boardBotY, boardTopY, boardFrontZ, boardRearZ, mastTopY, padH,
    rRim, rRimTube, rimPivotZ, rimCenterOffsetZ, netLen, rNetBot, rWheel,
    clockW, clockH, clockD, clockY, clockZ, hasShotClock
  });

  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base,
    roughness: 0.62,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matFrame = makeMat('mat_hoop_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRim = makeMat('mat_hoop_rim', 'metal_hardware', {
    color: rimHex,
    roughness: 0.28,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: pal.net,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#22262C',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_classic;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextRim = rHex(applied.accentColor, p.rim);
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(nextRim);
    if (matByName.mat_hoop_net) matByName.mat_hoop_net.color.set(p.net);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(nextLed);
      setDayEmissive(matByName.mat_hoop_led, nextLed, 0.14);
      setNightEmissive(matByName.mat_hoop_led, nextLed, 1.45);
    }
  });

  // 1. Weighted Portable Base Tank, Skid Pads, Transport Wheels & Rear Ballast Hatch
  const skidGeo = makeRoundedBox(0.18 * S, L.skidH, 0.18 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const skid = makeMesh(`hoop_base_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidGeo, matRubber);
      skid.position.set(sx * (L.baseW * 0.5 - 0.14 * S), L.skidH * 0.5, L.baseZ + sz * (L.baseD * 0.5 - 0.16 * S));
      animGroup.add(skid);
    }
  }
  skidGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.052 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.90,
    taperAnchor: 'bottom'
  });
  const baseTank = markNamedPart(makeMesh('hoop_base_tank', baseGeo, matBase));
  baseTank.position.set(0, L.skidH + L.baseH * 0.5, L.baseZ);
  animGroup.add(baseTank);
  baseGeo.dispose();

  const baseFrontDecalMat = makeCanvasDecal('mat_hoop_base_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F1EA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COURT PRO 24', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('hoop_base_front_plate', baseTank, baseFrontDecalMat, [0.46 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear ballast fill recess + twist cap + side handles (top-down & back_34 detail)
  const hatchGeo = makeRecessedPanel(0.28 * S, 0.036 * S, 0.24 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const hatchMesh = makeMesh('hoop_ballast_hatch', hatchGeo, matSteel);
  hatchMesh.position.set(0, L.baseTopY + 0.008 * S, L.baseRearZ + 0.24 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.016 * S],
    [0.054 * S, 0.034 * S], [0.044 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const capMesh = makeMesh('hoop_ballast_cap', capGeo, matRim);
  capMesh.position.set(0, L.baseTopY + 0.002 * S, L.baseRearZ + 0.24 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const handleGeo = makeTaperedTube([
    [0, 0, -0.10 * S], [0.048 * S, 0, -0.075 * S], [0.048 * S, 0, 0.075 * S], [0, 0, 0.10 * S]
  ], 0.014 * S, 12, 8);
  for (const sx of [-1, 1]) {
    const hMesh = makeMesh(`hoop_base_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
    hMesh.position.set(sx * (L.baseW * 0.45), L.skidH + L.baseH * 0.56, L.baseRearZ + 0.30 * S);
    if (sx < 0) hMesh.rotation.y = Math.PI;
    animGroup.add(hMesh);
  }
  handleGeo.dispose();

  // Front transport caster wheels + axle bar
  const wheelGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rWheel * 0.85, -0.024 * S], [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S], [L.rWheel * 0.85, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rWheel * 0.45, -0.028 * S], [L.rWheel * 0.45, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const wheelY = L.rWheel;
  const wheelZ = L.baseFrontZ - 0.03 * S;
  for (const sx of [-1, 1]) {
    const wx = sx * (L.baseW * 0.36);
    const wMesh = makeMesh(`hoop_caster_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
    wMesh.rotation.z = Math.PI * 0.5;
    wMesh.position.set(wx, wheelY, wheelZ);
    animGroup.add(wMesh);

    const hub = makeMesh(`hoop_caster_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matFrame);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, wheelY, wheelZ);
    animGroup.add(hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  makeStrutBetween('hoop_caster_axle', [-L.baseW * 0.40, wheelY, wheelZ], [L.baseW * 0.40, wheelY, wheelZ], 0.014 * S, matSteel, {
    embed: 0.015 * S,
    radialSeg: 8,
    parent: animGroup
  });

  // 2. Main Stanchion Mast, Bolted Anchor Plate, Padded Column, Struts & Rear Crank Adjuster
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.036 * S, 0.32 * S, 0.010 * S, 1, 2.8));
  const flange = makeMesh('hoop_mast_flange', flangeGeo, matSteel);
  flange.position.set(0, L.baseTopY + 0.010 * S, L.mastZ);
  animGroup.add(flange);
  flangeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hoop_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFrame);
      bolt.position.set(sx * 0.115 * S, L.baseTopY + 0.030 * S, L.mastZ + sz * 0.115 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const mastH = L.mastTopY - L.baseTopY + 0.06 * S;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.022 * S, 1, 2.6));
  const mastMesh = markNamedPart(makeMesh('hoop_main_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.baseTopY + mastH * 0.5 - 0.03 * S, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Protective foam stanchion pad + 3 stepped Velcro cinch straps + front number decal
  const padW = L.mastW + 0.088 * S;
  const padD = L.mastD + 0.092 * S;
  const padGeo = makeRoundedBox(padW, L.padH, padD, 0.038 * S, { segments: 2, smoothness: 2.35 });
  const padMesh = markNamedPart(makeMesh('hoop_mast_pad', padGeo, matPad));
  padMesh.position.set(0, L.baseTopY + 0.035 * S + L.padH * 0.5, L.mastZ + 0.008 * S);
  animGroup.add(padMesh);
  padGeo.dispose();

  const strapGeo = makeRoundedBox(padW + 0.018 * S, 0.038 * S, padD + 0.018 * S, 0.010 * S, 1, 2.8);
  for (const [idx, frac] of [[1, 0.18], [2, 0.50], [3, 0.82]]) {
    const strap = makeMesh(`hoop_pad_strap_${idx}`, strapGeo, matBase);
    strap.position.set(0, L.baseTopY + 0.035 * S + L.padH * frac, L.mastZ + 0.008 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const padDecalMat = makeCanvasDecal('mat_hoop_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4F1EA';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', w * 0.5, h * 0.34, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.22, h * 0.56, w * 0.56, 8);
    ctx2d.fillStyle = '#F4F1EA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COURT', w * 0.5, h * 0.74, w - 20);
  }, { width: 128, height: 192, roughness: 0.58, metalness: 0.04 });
  mountSurfaceDecal('hoop_pad_front_badge', padMesh, padDecalMat, [0.15 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [0, 0.12 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Twin diagonal stabilizer braces from rear base corners to mid-upper mast
  const braceTopY = L.baseTopY + L.padH * 0.92;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_diag_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.34), L.baseTopY - 0.01 * S, L.baseRearZ + 0.16 * S],
      [sx * (L.mastW * 0.42), braceTopY, L.mastZ - L.mastD * 0.35],
      0.022 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Rear height-adjuster crank assembly (back_34 mechanical focal detail)
  const crankY = L.baseTopY + L.padH * 0.64;
  const crankBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.095 * S, 0.014 * S, 1, 2.8));
  const crankBox = makeMesh('hoop_adjuster_gearbox', crankBoxGeo, matSteel);
  crankBox.position.set(0, crankY, L.mastZ - padD * 0.5 - 0.032 * S);
  animGroup.add(crankBox);
  crankBoxGeo.dispose();

  makeStrutBetween(
    'hoop_adjuster_rod',
    [0, crankY + 0.05 * S, L.mastZ - padD * 0.5 - 0.035 * S],
    [0, L.mastTopY - 0.14 * S, L.mastZ - L.mastD * 0.45],
    0.014 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const crankArmGeo = makeTaperedTube([
    [0, 0, 0], [0, 0, -0.075 * S], [0.065 * S, -0.065 * S, -0.075 * S], [0.065 * S, -0.065 * S, -0.155 * S]
  ], 0.011 * S, 12, 8);
  const crankArm = makeMesh('hoop_adjuster_crank', crankArmGeo, matRim);
  crankArm.position.set(0, crankY, L.mastZ - padD * 0.5 - 0.068 * S);
  animGroup.add(crankArm);
  crankArmGeo.dispose();

  // 3. Cantilevered Extension Boom Arms & Rear H-Frame Support
  const boomUpperY = L.boardCenterY + 0.18 * S;
  const boomLowerY = L.boardCenterY - 0.24 * S;
  const hFrameZ = L.boardRearZ - 0.028 * S;

  for (const sx of [-1, 1]) {
    const bx = sx * 0.18 * S;
    makeStrutBetween(
      `hoop_boom_upper_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.mastW * 0.36), L.mastTopY - 0.05 * S, L.mastZ + 0.02 * S],
      [bx, boomUpperY, hFrameZ],
      0.026 * S,
      matSteel,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `hoop_boom_lower_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.mastW * 0.36), L.mastTopY - 0.34 * S, L.mastZ + 0.02 * S],
      [bx, boomLowerY, hFrameZ],
      0.026 * S,
      matSteel,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  // Cross-brace truss between upper & lower boom arms
  makeStrutBetween(
    'hoop_boom_cross_truss',
    [-0.14 * S, L.mastTopY - 0.28 * S, (L.mastZ + hFrameZ) * 0.5],
    [0.14 * S, boomUpperY - 0.06 * S, (L.mastZ + hFrameZ) * 0.5 + 0.06 * S],
    0.016 * S,
    matFrame,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // Rear Steel H-Frame bolted behind the backboard (back_34 detail)
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.78, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const [idx, hy] of [[1, boomUpperY], [2, boomLowerY]]) {
    const hBar = makeMesh(`hoop_hframe_horiz_${idx}`, hBarGeo, matSteel);
    hBar.position.set(0, hy, hFrameZ);
    animGroup.add(hBar);
  }
  hBarGeo.dispose();

  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.boardH * 0.76, 0.046 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`hoop_hframe_vert_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matSteel);
    vBar.position.set(sx * 0.22 * S, L.boardCenterY, hFrameZ);
    animGroup.add(vBar);
  }
  vBarGeo.dispose();

  // 4. Tempered Acrylic Backboard, Perimeter Frame, Shooter's Square, Bottom Pad & LED Strip
  const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.052 * S, L.boardD * 0.62, 0.014 * S, {
    upAxis: '+z'
  });
  const boardFrame = markNamedPart(makeMesh('hoop_backboard_frame', boardFrameGeo, matFrame));
  boardFrame.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const glassGeo = makeRoundedBox(L.boardW - 0.088 * S, L.boardH - 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('hoop_backboard_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardZ + 0.008 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const boardGraphicMat = makeCanvasDecal('mat_hoop_board_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    // Inner shooter's target square above rim
    const sqW = w * 0.34;
    const sqH = h * 0.38;
    const sqX = (w - sqW) * 0.5;
    const sqY = h * 0.46;
    ctx2d.strokeStyle = '#FF5A36';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
  }, { width: 512, height: 340, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('hoop_backboard_markings', glassMesh, boardGraphicMat, [L.boardW - 0.12 * S, L.boardH - 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Protective lower backboard foam bumper (stepped cleanly proud of frame)
  const botPadGeo = makeRoundedBox(L.boardW + 0.036 * S, 0.072 * S, L.boardD + 0.030 * S, 0.020 * S, 1, 2.4);
  const botPad = makeMesh('hoop_board_bottom_pad', botPadGeo, matPad);
  botPad.position.set(0, L.boardBotY - 0.008 * S, L.boardZ + 0.004 * S);
  animGroup.add(botPad);
  botPadGeo.dispose();

  const cornerPadGeo = makeRoundedBox(0.072 * S, 0.24 * S, L.boardD + 0.030 * S, 0.018 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const cPad = makeMesh(`hoop_board_corner_pad_${sx > 0 ? 'l' : 'r'}`, cornerPadGeo, matPad);
    cPad.position.set(sx * (L.boardW * 0.5 + 0.008 * S), L.boardBotY + 0.10 * S, L.boardZ + 0.004 * S);
    animGroup.add(cPad);
  }
  cornerPadGeo.dispose();

  // Localized LED accent strip along top inner edge (<= 10% accent area for nightMode)
  const ledTopGeo = makeRoundedBox(L.boardW - 0.14 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const ledTop = markNamedPart(makeMesh('hoop_board_led_strip', ledTopGeo, matLed, false));
  ledTop.position.set(0, L.boardTopY - 0.044 * S, L.boardFrontZ + 0.002 * S);
  animGroup.add(ledTop);
  ledTopGeo.dispose();

  // 5. Spring-Box Bracket & Articulated Breakaway Rim + Woven Net (lever_pivot -> rim_flex_offset)
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const mountPlate = markNamedPart(makeMesh('hoop_rim_mount_plate', mountPlateGeo, matRim));
  mountPlate.position.set(0, L.rimY - 0.025 * S, L.boardFrontZ + 0.012 * S);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const springHousingGeo = makeRoundedBox(0.14 * S, 0.068 * S, 0.090 * S, 0.014 * S, 1, 2.6);
  const springHousing = makeMesh('hoop_breakaway_spring_box', springHousingGeo, matSteel);
  springHousing.position.set(0, L.rimY - 0.056 * S, L.boardFrontZ + 0.058 * S);
  animGroup.add(springHousing);
  springHousingGeo.dispose();

  const rimPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.rimY, L.rimPivotZ], {
    role: 'rim_breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.44, 0, 0] });

  // Rim neck gusset plate bridging pivot box to steel hoop ring
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0], [0.068 * S, 0], [0.052 * S, 0.095 * S], [-0.052 * S, 0.095 * S]],
    0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const gussetMesh = makeMesh('hoop_rim_neck_gusset', gussetGeo, matRim);
  gussetMesh.position.set(0, -0.006 * S, 0.005 * S);
  rimOffset.add(gussetMesh);
  gussetGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 28);
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', rimRingGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterOffsetZ);
  rimOffset.add(rimRing);
  rimRingGeo.dispose();

  // 12 under-rim net hooks + 12 helical diamond-mesh woven net cords + bottom hem ring
  const hookGeo = new THREE.TorusGeometry(0.011 * S, 0.004 * S, 6, 10);
  const numHooks = 12;
  for (let i = 0; i < numHooks; i++) {
    const ang = (i / numHooks) * Math.PI * 2;
    const hx = Math.cos(ang) * (L.rRim * 0.96);
    const hz = L.rimCenterOffsetZ + Math.sin(ang) * (L.rRim * 0.96);
    const hook = makeMesh(`hoop_rim_hook_${i + 1}`, hookGeo, matRim);
    hook.position.set(hx, -L.rRimTube * 1.05, hz);
    hook.rotation.y = -ang;
    rimOffset.add(hook);
  }
  hookGeo.dispose();

  const cordPairs = 6;
  for (let i = 0; i < cordPairs; i++) {
    const baseAng = (i / cordPairs) * Math.PI * 2;
    for (const dir of [-1, 1]) {
      const pts = [];
      const steps = 6;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const twist = dir * t * (Math.PI * 0.58);
        const a = baseAng + twist;
        const rad = L.rRim * 0.95 * (1 - t) + L.rNetBot * t - Math.sin(t * Math.PI) * 0.022 * S;
        const py = -L.rRimTube - t * L.netLen;
        pts.push([Math.cos(a) * rad, py, L.rimCenterOffsetZ + Math.sin(a) * rad]);
      }
      const cordGeo = makeTaperedTube(pts, 0.0055 * S, 8, 5);
      const cord = makeMesh(`hoop_net_cord_${i + 1}_${dir > 0 ? 'cw' : 'ccw'}`, cordGeo, matNet, false);
      rimOffset.add(cord);
      cordGeo.dispose();
    }
  }

  const netHemGeo = new THREE.TorusGeometry(L.rNetBot, 0.0065 * S, 6, 20);
  const netHem = markNamedPart(makeMesh('hoop_net_hem_ring', netHemGeo, matNet, false));
  netHem.rotation.x = Math.PI * 0.5;
  netHem.position.set(0, -L.rRimTube - L.netLen, L.rimCenterOffsetZ);
  rimOffset.add(netHem);
  netHemGeo.dispose();

  // 6. Optional Top Shot Clock Module (structure knob toggles full assembly)
  if (L.hasShotClock) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hoop_clock_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.16 * S, L.boardTopY - 0.06 * S, hFrameZ],
        [sx * 0.16 * S, L.clockY - L.clockH * 0.38, L.clockZ],
        0.018 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const clockBodyGeo = makeRecessedPanel(L.clockW, L.clockH, L.clockD, 0.036 * S, 0.036 * S, 0.014 * S, {
      upAxis: '+z'
    });
    const clockBody = markNamedPart(makeMesh('hoop_shot_clock_body', clockBodyGeo, matBase));
    clockBody.position.set(0, L.clockY, L.clockZ);
    animGroup.add(clockBody);
    clockBodyGeo.dispose();

    const clockVisorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clockW + 0.024 * S, 0.026 * S, L.clockD + 0.060 * S, 0.008 * S, 1, 2.8));
    const clockVisor = makeMesh('hoop_shot_clock_visor', clockVisorGeo, matSteel);
    clockVisor.position.set(0, L.clockY + L.clockH * 0.5 + 0.008 * S, L.clockZ + 0.022 * S);
    animGroup.add(clockVisor);
    clockVisorGeo.dispose();

    const clockScreenMat = makeCanvasDecal('mat_hoop_shot_clock_ui', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1016';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2A3342';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF4D2E';
      ctx2d.font = 'bold 112px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('24', w * 0.5, h * 0.46, w - 44);
      ctx2d.fillStyle = '#FFCC33';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('01:48', w * 0.5, h * 0.82, w - 48);
    }, {
      width: 256,
      height: 168,
      transparent: false,
      roughness: 0.22,
      metalness: 0.08,
      emissive: '#FF6A3D',
      emissiveIntensity: nightMode ? 1.15 : 0.45,
      dayEmissive: '#FF6A3D',
      dayEmissiveIntensity: 0.45,
      nightEmissive: '#FF6A3D',
      nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('hoop_shot_clock_screen', clockBody, clockScreenMat, [L.clockW - 0.084 * S, L.clockH - 0.084 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.036 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Asymmetric side buzzer horn on right (+X) side of shot clock
    const hornGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.035 * S], [0.056 * S, 0.085 * S],
      [0.050 * S, 0.090 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const hornMesh = makeMesh('hoop_shot_clock_horn', hornGeo, matFrame);
    hornMesh.rotation.x = Math.PI * 0.5;
    hornMesh.position.set(L.clockW * 0.5 + 0.034 * S, L.clockY, L.clockZ - 0.015 * S);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    makeStrutBetween(
      'hoop_horn_bracket',
      [L.clockW * 0.5 - 0.01 * S, L.clockY, L.clockZ - 0.01 * S],
      [L.clockW * 0.5 + 0.034 * S, L.clockY, L.clockZ - 0.01 * S],
      0.012 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', rimOffset, [0, 0, L.rimCenterOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasShotClock ? L.clockY + L.clockH * 0.5 + 0.024 * S : L.boardTopY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY, L.baseFrontZ - 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.skidH + L.baseH * 0.5, L.baseZ],
    halfExtents: [L.baseW * 0.5, (L.skidH + L.baseH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_mast',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseTopY + (L.mastTopY - L.baseTopY) * 0.5, L.mastZ],
    halfExtents: [padW * 0.5, (L.mastTopY - L.baseTopY) * 0.5, padD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ],
    halfExtents: [L.boardW * 0.52, L.boardH * 0.52, L.boardD * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_rim',
    type: 'box',
    parentNode: rimOffset,
    center: [0, -0.02 * S, L.rimCenterOffsetZ],
    halfExtents: [L.rRim + L.rRimTube, 0.04 * S, L.rRim + L.rRimTube],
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