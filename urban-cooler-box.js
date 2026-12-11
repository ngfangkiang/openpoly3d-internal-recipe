// Asset: urban_cooler_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_cooler_box',
  name: 'Urban Cooler Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'prop_interactive', 'customizable_colorway'],
  sceneTags: ['urban', 'cooler', 'icebox', 'outdoor', 'street', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for drinks, ice packs, or loot pickups',
    top_stack: 'Top center of closed cooler lid for stacking cups, gear, or small props',
    slot_1: 'Left molded lid cupholder slot for beverage cans or tumblers',
    slot_2: 'Right molded lid cupholder slot for beverage cans or tumblers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_cobalt',
      options: ['street_cobalt', 'retro_crimson', 'tactical_olive', 'neon_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasIceAndDrinks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRollerKit: {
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
      label: 'Street Cobalt Roller',
      values: { colorway: 'street_cobalt', accentColor: '', coolerWidth: 0.72, hasIceAndDrinks: true, hasRollerKit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Carry Cooler',
      values: { colorway: 'retro_crimson', accentColor: '', coolerWidth: 0.56, hasIceAndDrinks: false, hasRollerKit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Party Tailgate Icebox',
      values: { colorway: 'tactical_olive', accentColor: '', coolerWidth: 0.92, hasIceAndDrinks: true, hasRollerKit: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Chillbox',
      values: { colorway: 'neon_slate', accentColor: '#00E5FF', coolerWidth: 0.76, hasIceAndDrinks: true, hasRollerKit: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Picnic Box',
      values: { colorway: 'retro_crimson', accentColor: '#FF9E2C', coolerWidth: 0.84, hasIceAndDrinks: false, hasRollerKit: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'portable_bluetooth_speaker',
    'insulated_thermos_flask',
    'street_vendor_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_cobalt', 'retro_crimson', 'tactical_olive', 'neon_slate'], 'street_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.56, 0.92, 0.72);
  const hasIceAndDrinks = options.hasIceAndDrinks !== undefined ? Boolean(options.hasIceAndDrinks) : true;
  const hasRollerKit = options.hasRollerKit !== undefined ? Boolean(options.hasRollerKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, hasIceAndDrinks, hasRollerKit, openAmount, nightMode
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
    street_cobalt:  { body: '#2F6FD6', lid: '#EEF5FB', rubber: '#2E333B', metal: '#B8C4D0', liner: '#DCE8F2', canA: '#C93B4B', canB: '#FF9E2C', led: '#00E5FF' },
    retro_crimson:  { body: '#C93B4B', lid: '#FFF6E5', rubber: '#32353C', metal: '#C6CED8', liner: '#E8EEF2', canA: '#2F6FD6', canB: '#3B8C5A', led: '#FF9E2C' },
    tactical_olive: { body: '#4A5D44', lid: '#D8D4C8', rubber: '#2A2D32', metal: '#8E99A8', liner: '#D5DDD4', canA: '#D4A24C', canB: '#C93B4B', led: '#3FB950' },
    neon_slate:     { body: '#3A414A', lid: '#525964', rubber: '#22262C', metal: '#B8C4D0', liner: '#C8D6E2', canA: '#FF3B6B', canB: '#00E5FF', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseW = coolerWidth;
  const baseH = 0.36;
  const baseD = 0.44;
  const footH = 0.032;
  const wallT = 0.048;
  const recessD = baseH * 0.78;
  const lidH = 0.084;
  const lidOverhang = 0.014;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rWheel = 0.062;
  const tireW = 0.038;
  const rCan = 0.033;
  const canH = 0.122;
  const cavityFloorY = footH + baseH - recessD;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, recessD, lidH, lidOverhang,
    lidHingeY, lidHingeZ, rWheel, tireW, rCan, canH, cavityFloorY, smoothness
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matLid = makeMat('mat_cooler_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.38, metalness: 0.04,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_cooler_liner', 'primary_surface', {
    color: pal.liner, roughness: 0.46, metalness: 0.02
  });
  const matIceBed = makeMat('mat_cooler_ice_bed', 'stone_mineral', {
    color: '#D8F1FA', roughness: 0.34, metalness: 0.04
  });
  const matIceCube = makeMat('mat_cooler_ice_cube', 'glass_clear', {
    color: '#BCE8FA', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matCanA = makeMat('mat_cooler_can_a', 'cloth_accent', {
    color: pal.canA, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.78
  });
  const matCanB = makeMat('mat_cooler_can_b', 'cloth_accent', {
    color: pal.canB, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.78
  });
  const matLed = makeMat('mat_cooler_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_cooler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, h - 24, w - 28, 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN CHILL', w * 0.5, h * 0.44, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });

  const matTempDecal = makeCanvasDecal('mat_cooler_temp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14191F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4552';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-4°C', w * 0.5, h * 0.52, w - 20);
  }, {
    width: 128, height: 64, roughness: 0.18, metalness: 0.1,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_lid) matByName.mat_cooler_lid.color.set(p.lid);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.metal);
    if (matByName.mat_cooler_liner) matByName.mat_cooler_liner.color.set(p.liner);
    if (matByName.mat_cooler_can_a) matByName.mat_cooler_can_a.color.set(p.canA);
    if (matByName.mat_cooler_can_b) matByName.mat_cooler_can_b.color.set(p.canB);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooler_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cooler_led, lHex, 1.45);
    }
    if (matByName.mat_cooler_temp_decal) {
      setDayEmissive(matByName.mat_cooler_temp_decal, lHex, 0.25);
      setNightEmissive(matByName.mat_cooler_temp_decal, lHex, 1.15);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.018, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016, 0.044, L.baseD + 0.016, 0.012, { segments: 2, smoothness: L.smoothness }));
  const skirtMesh = markNamedPart(makeMesh('cooler_base_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.footH + 0.026, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const rimCollarGeo = makeRoundedBox(L.baseW - L.wallT * 1.15, 0.012, L.baseD - L.wallT * 1.15, 0.004, { segments: 1, smoothness: 2.2 });
  const rimCollar = makeMesh('cooler_cavity_floor_liner', rimCollarGeo, matLiner);
  rimCollar.position.set(0, L.cavityFloorY + 0.005, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.footH + 0.008, 0.088, 0.010, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.068));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ribGeo = makeRoundedBox(0.022, L.baseH * 0.56, 0.018, 0.006, { segments: 1, smoothness: 2.2 });
  const ribOffsets = [-L.baseW * 0.36, -L.baseW * 0.14, L.baseW * 0.14, L.baseW * 0.36];
  for (const [idx, rx] of ribOffsets.entries()) {
    const fRib = makeMesh(`cooler_front_rib_${idx + 1}`, ribGeo, matBody);
    fRib.position.set(rx, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.003);
    animGroup.add(fRib);

    const bRib = makeMesh(`cooler_back_rib_${idx + 1}`, ribGeo, matBody);
    bRib.position.set(rx, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.003);
    animGroup.add(bRib);
  }
  ribGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.38, 0.095, 0.016, 0.006, { segments: 1, smoothness: 2.4 }));
  const backPlate = makeMesh('cooler_back_spec_plate', backPlateGeo, matRubber);
  backPlate.position.set(0, L.footH + L.baseH * 0.54, -L.baseD * 0.5 - 0.004);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const latchRecvGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.072, 0.026, 0.008, { segments: 1, smoothness: 2.4 }));
  const latchX = L.baseW * 0.27;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const recv = makeMesh(`cooler_latch_receiver_${sideTag}`, latchRecvGeo, matRubber);
    recv.position.set(sx * latchX, L.lidHingeY - 0.056, L.baseD * 0.5 + 0.008);
    animGroup.add(recv);
  }
  latchRecvGeo.dispose();

  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.062, 0.022, 0.007, { segments: 1, smoothness: 2.5 }));
  const tempBezel = markNamedPart(makeMesh('cooler_temp_bezel', tempBezelGeo, matRubber));
  tempBezel.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.006);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  mountSurfaceDecal('cooler_temp_screen', tempBezel, matTempDecal, [0.088, 0.040], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const statusLedGeo = makeRoundedBox(0.018, 0.010, 0.010, 0.003, { segments: 1, smoothness: 2.2 });
  const statusLed = makeMesh('cooler_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(0, L.lidHingeY - 0.088, L.baseD * 0.5 + 0.010);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  mountSurfaceDecal('cooler_front_brand_badge', baseMesh, matBrandDecal, [Math.min(0.26, L.baseW * 0.36), 0.088], {
    face: '+z',
    offsetUV: [0, -0.048],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.046, 0.042, 0.006, { segments: 1, smoothness: 2.3 }));
  const gripGeo = makeRoundedBox(0.026, 0.028, 0.135, 0.010, { segments: 2, smoothness: 2.4 });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideX = sx * (L.baseW * 0.5 + 0.006);
    const handleY = L.footH + L.baseH * 0.68;
    for (const [bIdx, bz] of [[1, -0.078], [2, 0.078]]) {
      const br = makeMesh(`cooler_handle_bracket_${sideTag}_${bIdx}`, bracketGeo, matMetal);
      br.position.set(sideX, handleY, bz);
      animGroup.add(br);
    }
    const bailPts = [
      [sideX, handleY, -0.078],
      [sideX + sx * 0.046, handleY - 0.042, -0.068],
      [sideX + sx * 0.046, handleY - 0.042, 0.068],
      [sideX, handleY, 0.078]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0085, lodSeg(14, 8), lodSeg(8, 6));
    const bail = makeMesh(`cooler_handle_bail_${sideTag}`, bailGeo, matMetal);
    animGroup.add(bail);
    bailGeo.dispose();

    const grip = makeMesh(`cooler_handle_grip_${sideTag}`, gripGeo, matRubber);
    grip.position.set(sideX + sx * 0.046, handleY - 0.042, 0);
    animGroup.add(grip);
  }
  bracketGeo.dispose();
  gripGeo.dispose();

  const plugProfile = [
    [0, 0], [0.022, 0], [0.024, 0.008], [0.018, 0.012],
    [0.018, 0.024], [0.022, 0.026], [0.020, 0.036], [0, 0.036]
  ];
  const plugGeo = makeLatheProfile(plugProfile, lodSeg(12, 8));
  const drainPlug = markNamedPart(makeMesh('cooler_drain_plug', plugGeo, matRubber));
  drainPlug.rotation.z = -Math.PI * 0.5;
  drainPlug.position.set(L.baseW * 0.5 - 0.006, L.footH + 0.056, L.baseD * 0.5 - 0.088);
  animGroup.add(drainPlug);
  plugGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.046, 0.024, 0.007, { segments: 1, smoothness: 2.3 }));
  const hingeX = L.baseW * 0.30;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`cooler_rear_hinge_${sideTag}`, hingeKnuckleGeo, matMetal);
    kn.position.set(sx * hingeX, L.lidHingeY - 0.020, L.lidHingeZ - 0.008);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  if (hasRollerKit) {
    const wheelX = -L.baseW * 0.5 - L.tireW * 0.5 - 0.008;
    const wheelZ = L.baseD * 0.5 - 0.082;
    const tireProfile = [
      [0, -L.tireW * 0.5], [L.rWheel * 0.72, -L.tireW * 0.5],
      [L.rWheel, -L.tireW * 0.36], [L.rWheel, L.tireW * 0.36],
      [L.rWheel * 0.72, L.tireW * 0.5], [0, L.tireW * 0.5]
    ];
    const tireGeo = makeLatheProfile(tireProfile, lodSeg(18, 12));
    const hubGeo = makeLatheProfile([
      [0, -L.tireW * 0.54], [L.rWheel * 0.48, -L.tireW * 0.54],
      [L.rWheel * 0.48, L.tireW * 0.54], [0, L.tireW * 0.54]
    ], lodSeg(14, 10));

    for (const [wTag, sz] of [['f', 1], ['b', -1]]) {
      const wz = sz * wheelZ;
      const tire = markNamedPart(makeMesh(`cooler_wheel_tire_${wTag}`, tireGeo, matRubber));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(wheelX, L.rWheel, wz);
      animGroup.add(tire);

      const hub = makeMesh(`cooler_wheel_hub_${wTag}`, hubGeo, matMetal);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(wheelX, L.rWheel, wz);
      animGroup.add(hub);

      const axle = makeStrutBetween(`cooler_wheel_axle_${wTag}`, [-L.baseW * 0.5 + 0.025, L.rWheel, wz], [wheelX, L.rWheel, wz], 0.011, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup });
      axle.castShadow = true;
    }
    tireGeo.dispose();
    hubGeo.dispose();

    const towBaseX = L.baseW * 0.5 + 0.014;
    const towPts = [
      [towBaseX, L.footH + 0.065, -0.095],
      [towBaseX + 0.065, L.lidHingeY - 0.015, -0.095],
      [towBaseX + 0.065, L.lidHingeY - 0.015, 0.095],
      [towBaseX, L.footH + 0.065, 0.095]
    ];
    const towGeo = makeTaperedTube(towPts, 0.010, lodSeg(16, 10), lodSeg(8, 6));
    const towFrame = markNamedPart(makeMesh('cooler_tow_handle_frame', towGeo, matMetal));
    animGroup.add(towFrame);
    towGeo.dispose();

    const towGripGeo = makeRoundedBox(0.032, 0.032, 0.145, 0.012, { segments: 2, smoothness: 2.4 });
    const towGrip = makeMesh('cooler_tow_handle_grip', towGripGeo, matRubber);
    towGrip.position.set(towBaseX + 0.065, L.lidHingeY - 0.015, 0);
    animGroup.add(towGrip);
    towGripGeo.dispose();

    const towMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.044, 0.042, 0.006, { segments: 1, smoothness: 2.3 }));
    for (const [mIdx, mz] of [[1, -0.095], [2, 0.095]]) {
      const tm = makeMesh(`cooler_tow_mount_${mIdx}`, towMountGeo, matRubber);
      tm.position.set(L.baseW * 0.5 + 0.006, L.footH + 0.065, mz);
      animGroup.add(tm);
    }
    towMountGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.baseH * 0.36, 0.048, 0.010, { segments: 1, smoothness: 2.4 }));
    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const bump = makeMesh(`cooler_front_bumper_${cTag}`, bumperGeo, matRubber);
      bump.position.set(sx * (L.baseW * 0.5 - 0.010), L.footH + L.baseH * 0.22, L.baseD * 0.5 - 0.010);
      animGroup.add(bump);
    }
    bumperGeo.dispose();
  }

  if (hasIceAndDrinks) {
    const innerW = L.baseW - L.wallT * 2.2;
    const innerD = L.baseD - L.wallT * 2.2;
    const iceBedGeo = makeSmoothBlob(0.14, {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.07, freq: 3.4,
      scaleX: (innerW * 0.48) / 0.14, scaleY: 0.46, scaleZ: (innerD * 0.46) / 0.14, seed: 19
    });
    const iceBed = markNamedPart(makeMesh('cooler_ice_bed', iceBedGeo, matIceBed));
    iceBed.position.set(0, L.cavityFloorY + 0.068, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const canProfile = [
      [0, 0], [L.rCan * 0.86, 0], [L.rCan, 0.010],
      [L.rCan, L.canH - 0.014], [L.rCan * 0.84, L.canH], [0, L.canH]
    ];
    const canGeo = makeLatheProfile(canProfile, lodSeg(14, 10));
    const canCapGeo = makeLatheProfile([
      [0, L.canH - 0.002], [L.rCan * 0.82, L.canH - 0.002],
      [L.rCan * 0.82, L.canH + 0.003], [0, L.canH + 0.003]
    ], lodSeg(12, 8));

    const cols = L.baseW >= 0.72 ? 3 : 2;
    const rows = 2;
    const xSpan = innerW * 0.64;
    const zSpan = innerD * 0.46;
    let canIdx = 0;
    for (let c = 0; c < cols; c++) {
      const cx = cols === 1 ? 0 : -xSpan * 0.5 + (c / (cols - 1)) * xSpan;
      for (let r = 0; r < rows; r++) {
        canIdx += 1;
        const cz = -zSpan * 0.5 + r * zSpan;
        const canMat = (c + r) % 2 === 0 ? matCanA : matCanB;
        const can = makeMesh(`cooler_drink_can_${canIdx}`, canGeo, canMat);
        const tiltX = (rand() - 0.5) * 0.10;
        const tiltZ = (rand() - 0.5) * 0.10;
        const canY = L.cavityFloorY + 0.095;
        can.position.set(cx, canY, cz);
        can.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(can);

        const cap = makeMesh(`cooler_drink_can_cap_${canIdx}`, canCapGeo, matMetal);
        cap.position.copy(can.position);
        cap.rotation.copy(can.rotation);
        animGroup.add(cap);
      }
    }
    canGeo.dispose();
    canCapGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044, 0.038, 0.042, 0.006, { segments: 1, smoothness: 2.2 })));
    const cubeSlots = [
      [-innerW * 0.28, 0.0], [0.0, innerD * 0.16], [innerW * 0.26, -innerD * 0.12],
      [-innerW * 0.10, -innerD * 0.20], [innerW * 0.12, innerD * 0.20]
    ];
    for (const [ci, [ix, iz]] of cubeSlots.entries()) {
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeGeo, matIceCube, false);
      cube.position.set(ix, L.cavityFloorY + 0.122 + (ci % 2) * 0.014, iz);
      cube.rotation.set(0.25 * ci, 0.65 * ci, 0.18 * ci);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    const innerLedGeo = makeRoundedBox(innerW * 0.52, 0.012, 0.014, 0.004, { segments: 1, smoothness: 2.2 });
    const innerLed = makeMesh('cooler_interior_led', innerLedGeo, matLed, false);
    innerLed.position.set(0, L.lidHingeY - 0.022, L.baseD * 0.5 - L.wallT - 0.006);
    animGroup.add(innerLed);
    innerLedGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.020, { segments: 2, smoothness: L.smoothness, taper: 0.96 });
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = makeRoundedBox(L.baseW - 0.012, 0.014, L.baseD - 0.012, 0.005, { segments: 1, smoothness: 2.2 });
  const gasketMesh = makeMesh('cooler_lid_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.006, L.baseD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.56, 0.014, lidD * 0.62, 0.006, { segments: 1, smoothness: 2.4 }));
  const deckMesh = makeMesh('cooler_lid_top_deck', deckGeo, matBody);
  deckMesh.position.set(0, L.lidH + 0.004, L.baseD * 0.5);
  lidOffset.add(deckMesh);
  deckGeo.dispose();

  const treadGeo = makeRoundedBox(lidW * 0.44, 0.008, 0.018, 0.003, { segments: 1, smoothness: 2.2 });
  for (const [tIdx, tz] of [[1, -0.065], [2, 0.0], [3, 0.065]]) {
    const tread = makeMesh(`cooler_lid_tread_${tIdx}`, treadGeo, matRubber);
    tread.position.set(0, L.lidH + 0.013, L.baseD * 0.5 + tz);
    lidOffset.add(tread);
  }
  treadGeo.dispose();

  const cupRingGeo = new THREE.TorusGeometry(0.044, 0.009, 8, lodSeg(16, 12));
  const cupX = L.baseW * 0.34;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ring = makeMesh(`cooler_cupholder_${sideTag}`, cupRingGeo, matRubber);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(sx * cupX, L.lidH + 0.004, L.baseD * 0.5);
    lidOffset.add(ring);
  }
  cupRingGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.078, 0.018, 0.006, { segments: 1, smoothness: 2.3 }));
  const knobGeo = makeRoundedBox(0.050, 0.018, 0.024, 0.006, { segments: 1, smoothness: 2.3 });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const strap = makeMesh(`cooler_lid_latch_${sideTag}`, strapGeo, matRubber);
    strap.position.set(sx * latchX, 0.004, L.baseD + L.lidOverhang + 0.005);
    lidOffset.add(strap);

    const knob = makeMesh(`cooler_lid_latch_tab_${sideTag}`, knobGeo, matMetal);
    knob.position.set(sx * latchX, -0.032, L.baseD + L.lidOverhang + 0.008);
    lidOffset.add(knob);
  }
  strapGeo.dispose();
  knobGeo.dispose();

  const lidHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.044, 0.022, 0.006, { segments: 1, smoothness: 2.3 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lh = makeMesh(`cooler_lid_hinge_${sideTag}`, lidHingeGeo, matMetal);
    lh.position.set(sx * hingeX, 0.026, -0.008);
    lidOffset.add(lh);
  }
  lidHingeGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [cupX, L.lidH + 0.006, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', lidOffset, [-cupX, L.lidH + 0.006, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cooler_body',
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