// Asset: camping_cooler_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged rotomolded camping cooler with hinged insulated lid, T-latches, rope handles, drain plug, and chilled interior.

export const meta = {
  id: 'camping_cooler_box',
  name: 'Camping Cooler Box',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cooler', 'icebox', 'picnic', 'survival', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for chilled drinks, ice packs, or ration pickups',
    top_stack: 'Top center of cooler lid for stacking camp mugs, lanterns, or small gear',
    slot_1: 'Left molded cup holder recessed into the cooler lid',
    slot_2: 'Right molded cup holder recessed into the cooler lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_green',
      options: ['ranger_green', 'cobalt_glacier', 'sunset_ember', 'sand_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasIceAndDrinks: {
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
      label: 'Ranger Camp Cooler',
      values: { colorway: 'ranger_green', accentColor: '', coolerWidth: 0.76, hasIceAndDrinks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Daybox',
      values: { colorway: 'cobalt_glacier', accentColor: '', coolerWidth: 0.58, hasIceAndDrinks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Base Cooler',
      values: { colorway: 'sand_expedition', accentColor: '', coolerWidth: 1.04, hasIceAndDrinks: true, openAmount: 0.55, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Camp Chill-LED',
      values: { colorway: 'cobalt_glacier', accentColor: '#00E5FF', coolerWidth: 0.80, hasIceAndDrinks: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ember Box',
      values: { colorway: 'sunset_ember', accentColor: '#FF9E2C', coolerWidth: 0.92, hasIceAndDrinks: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'folding_camp_chair',
    'insulated_camp_mug',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_green', 'cobalt_glacier', 'sunset_ember', 'sand_expedition'], 'ranger_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.58, 1.04, 0.76);
  const hasIceAndDrinks = options.hasIceAndDrinks !== undefined ? Boolean(options.hasIceAndDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, hasIceAndDrinks, openAmount, nightMode, scale: scaleVal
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
    ranger_green:    { body: '#3B7A57', lid: '#F4EFE6', rubber: '#323840', metal: '#B8C4D0', rope: '#C99E67', canA: '#C93B4B', canB: '#2F6FD6', led: '#00E5FF' },
    cobalt_glacier:  { body: '#2F6FD6', lid: '#F2F6FA', rubber: '#2C333D', metal: '#C2CDD8', rope: '#D8A24A', canA: '#FF9E2C', canB: '#3B8C5A', led: '#00E5FF' },
    sunset_ember:    { body: '#C84B31', lid: '#FAF3E7', rubber: '#33302E', metal: '#C4B69E', rope: '#6E4726', canA: '#2F6FD6', canB: '#E2B44B', led: '#FF9E2C' },
    sand_expedition: { body: '#C9B38C', lid: '#F7F2E8', rubber: '#3B3732', metal: '#9AA4AE', rope: '#5A3A22', canA: '#3B8C5A', canB: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = coolerWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.46 * S;
  const footH = 0.032 * S;
  const wallThick = 0.052 * S;
  const lidH = 0.094 * S;
  const gasketH = 0.010 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidHingeY = footH + baseH + gasketH * 0.6;
  const lidHingeZ = -baseD * 0.5;
  const cupOffsetX = baseW * 0.33;
  const cupOffsetZ = baseD * 0.48;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, gasketH,
    cavityDepth, cavityFloorY, innerW, innerD,
    lidHingeY, lidHingeZ, cupOffsetX, cupOffsetZ, smooth
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.16,
    weathering: 'subtle'
  });
  const matLid = makeMat('mat_cooler_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.42, metalness: 0.03,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_cooler_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.32
  });
  const matIce = makeMat('mat_cooler_ice', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.14, metalness: 0.08
  });
  const matCanA = makeMat('mat_cooler_can_a', 'cloth_accent', {
    color: pal.canA, roughness: 0.24, metalness: 0.48, hdrMetalness: 0.82
  });
  const matCanB = makeMat('mat_cooler_can_b', 'cloth_accent', {
    color: pal.canB, roughness: 0.24, metalness: 0.48, hdrMetalness: 0.82
  });
  const matLed = makeMat('mat_cooler_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_lid) matByName.mat_cooler_lid.color.set(p.lid);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.metal);
    if (matByName.mat_cooler_rope) matByName.mat_cooler_rope.color.set(p.rope);
    if (matByName.mat_cooler_can_a) matByName.mat_cooler_can_a.color.set(p.canA);
    if (matByName.mat_cooler_can_b) matByName.mat_cooler_can_b.color.set(p.canB);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooler_led, lHex, 0.16);
      setNightEmissive(matByName.mat_cooler_led, lHex, 1.35);
    }
  });

  // 1. Primary Insulated Tub Body (Native Upward Hollow Cavity)
  const tubGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.022 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('cooler_body', tubGeo, matBody));
  tubMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Molded rubber lid gasket strips seated cleanly on top rim
  const gasketFBGeo = makeRoundedBox(L.baseW - 0.044 * S, L.gasketH, 0.016 * S, 0.004 * S, 1, 2.2);
  const gasketLRGeo = makeRoundedBox(0.016 * S, L.gasketH, L.baseD - 0.072 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`cooler_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    gFB.position.set(0, L.footH + L.baseH + L.gasketH * 0.35, sz * (L.baseD * 0.5 - 0.026 * S));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`cooler_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matRubber);
    gLR.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.footH + L.baseH + L.gasketH * 0.35, 0);
    animGroup.add(gLR);
  }
  gasketFBGeo.dispose(); gasketLRGeo.dispose();

  // 4 Non-slip Rubber Feet & Vertical Corner Bumper Ribs
  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.012 * S, 2, 2.3);
  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.78, 0.036 * S, 0.010 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const rib = makeMesh(`cooler_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRibGeo, matBody);
      rib.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(rib);
    }
  }
  footGeo.dispose(); cornerRibGeo.dispose();

  // Rear Structural Reinforcement Ribs (Back-3/4 Polish)
  const rearRibGeo = makeRoundedBox(0.026 * S, L.baseH * 0.68, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const [idx, rx] of [[-0.24, -L.baseW * 0.24], [0, 0], [0.24, L.baseW * 0.24]].entries()) {
    const rRib = makeMesh(`cooler_rear_rib_${idx + 1}`, rearRibGeo, matBody);
    rRib.position.set(rx[1], L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Rear Steel Barrel Hinge Knuckles (Back-3/4 Mechanical Bridge)
  const rHinge = 0.016 * S;
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]
  ], 12));
  const hingeXs = [-L.baseW * 0.30, 0, L.baseW * 0.30];
  for (const [hi, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`cooler_hinge_${hi + 1}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Side Rope Carry Handles & Contoured Rubber Grips (Left & Right)
  const bossGeo = makeRoundedBox(0.026 * S, 0.052 * S, 0.046 * S, 0.008 * S, 2, 2.4);
  const gripGeo = makeLatheProfile([
    [0, -0.058 * S], [0.016 * S, -0.058 * S], [0.021 * S, -0.030 * S],
    [0.023 * S, 0], [0.021 * S, 0.030 * S], [0.016 * S, 0.058 * S], [0, 0.058 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xWall = sx * L.baseW * 0.5;
    const yBoss = L.footH + L.baseH * 0.78;
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`cooler_handle_boss_${tag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matRubber);
      boss.position.set(xWall + sx * 0.004 * S, yBoss, sz * 0.095 * S);
      animGroup.add(boss);
    }
    const ropePts = [
      [xWall - sx * 0.006 * S, yBoss, -0.095 * S],
      [xWall + sx * 0.032 * S, yBoss - 0.055 * S, -0.088 * S],
      [xWall + sx * 0.042 * S, yBoss - 0.115 * S, -0.052 * S],
      [xWall + sx * 0.044 * S, yBoss - 0.122 * S, 0],
      [xWall + sx * 0.042 * S, yBoss - 0.115 * S, 0.052 * S],
      [xWall + sx * 0.032 * S, yBoss - 0.055 * S, 0.088 * S],
      [xWall - sx * 0.006 * S, yBoss, 0.095 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.0095 * S, 20, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`cooler_handle_rope_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const grip = makeMesh(`cooler_handle_grip_${tag}`, gripGeo, matRubber);
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(xWall + sx * 0.044 * S, yBoss - 0.122 * S, 0);
    animGroup.add(grip);
  }
  bossGeo.dispose(); gripGeo.dispose();

  // Asymmetric Side Drain Plug Assembly (-X lower front)
  const drainCollarGeo = makeLatheProfile([
    [0, -0.015 * S], [0.026 * S, -0.015 * S], [0.026 * S, 0.010 * S],
    [0.022 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const drainCollar = markNamedPart(makeMesh('cooler_drain_collar', drainCollarGeo, matMetal));
  drainCollar.rotation.z = Math.PI * 0.5;
  drainCollar.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + 0.058 * S, L.baseD * 0.28);
  animGroup.add(drainCollar);
  drainCollarGeo.dispose();

  const drainCapGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.016 * S], [0.017 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const drainCap = makeMesh('cooler_drain_cap', drainCapGeo, matRubber);
  drainCap.rotation.z = Math.PI * 0.5;
  drainCap.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + 0.058 * S, L.baseD * 0.28);
  animGroup.add(drainCap);
  drainCapGeo.dispose();

  // Front Digital Chill-Temp Bezel & LED Indicator + Asymmetric Built-in Bottle Opener
  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const tempBezel = markNamedPart(makeMesh('cooler_temp_bezel', tempBezelGeo, matMetal));
  tempBezel.position.set(0, L.footH + L.baseH * 0.80, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  const tempLedGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const tempLed = makeMesh('cooler_temp_led', tempLedGeo, matLed, false);
  tempLed.position.set(0, L.footH + L.baseH * 0.80, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(tempLed);
  tempLedGeo.dispose();

  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.032 * S], [0.024 * S, 0.032 * S], [0.028 * S, -0.028 * S], [-0.028 * S, -0.028 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const opener = markNamedPart(makeMesh('cooler_bottle_opener', openerGeo, matMetal));
  opener.position.set(L.baseW * 0.34, L.footH + L.baseH * 0.24, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(opener);
  openerGeo.dispose();

  // Front Latch Keepers on Tub Wall
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const keeper = makeMesh(`cooler_latch_keeper_${sx > 0 ? 'l' : 'r'}`, keeperGeo, matMetal);
    keeper.position.set(sx * L.baseW * 0.27, L.footH + L.baseH - 0.072 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(keeper);
  }
  keeperGeo.dispose();

  // Front Brand Badge Decal
  const matBadgeDecal = makeCanvasDecal('mat_cooler_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5D3B3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5D3B3';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.22);
    ctx2d.lineTo(w * 0.54, h * 0.44);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.lineTo(w * 0.74, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC TRAIL', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('cooler_front_badge', tubMesh, matBadgeDecal, [0.22 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Chilled Ice Bed & Beverage Cans (Structure Knob)
  if (hasIceAndDrinks) {
    const iceBedGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.36, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4,
      scaleX: (L.innerW * 0.44) / (Math.min(L.innerW, L.innerD) * 0.36),
      scaleY: 0.36,
      scaleZ: (L.innerD * 0.43) / (Math.min(L.innerW, L.innerD) * 0.36),
      seed: 19
    });
    const iceBed = markNamedPart(makeMesh('cooler_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, L.cavityFloorY + 0.052 * S, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const cubeGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.046 * S, 0.009 * S, 1, 2.2);
    const cubeCoords = [
      [-0.28, 0.20], [0.26, -0.22], [0.02, 0.24], [-0.14, -0.24], [0.18, 0.18]
    ];
    for (const [ci, cc] of cubeCoords.entries()) {
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeGeo, matIce);
      cube.position.set(cc[0] * L.innerW, L.cavityFloorY + 0.095 * S, cc[1] * L.innerD);
      cube.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    const rCan = 0.034 * S;
    const hCan = 0.122 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.88, 0], [rCan, 0.010 * S],
      [rCan, hCan - 0.012 * S], [rCan * 0.86, hCan], [0, hCan]
    ], 14);
    const canCapGeo = makeLatheProfile([
      [0, 0], [rCan * 0.82, 0], [rCan * 0.82, 0.006 * S], [0, 0.006 * S]
    ], 12);

    const canSlots = [
      [-0.30 * L.innerW, -0.06 * L.innerD, matCanA, 0.08],
      [-0.10 * L.innerW, 0.05 * L.innerD, matCanB, -0.06],
      [0.10 * L.innerW, -0.08 * L.innerD, matCanA, 0.05],
      [0.29 * L.innerW, 0.04 * L.innerD, matCanB, -0.09]
    ];
    for (const [ci, cs] of canSlots.entries()) {
      const can = makeMesh(`cooler_can_${ci + 1}`, canGeo, cs[2]);
      can.position.set(cs[0], L.cavityFloorY + 0.085 * S, cs[1]);
      can.rotation.set(cs[3], 0, -cs[3] * 0.7);
      animGroup.add(can);

      const lidTop = makeMesh(`cooler_can_top_${ci + 1}`, canCapGeo, matMetal);
      lidTop.position.set(cs[0], L.cavityFloorY + 0.085 * S + hCan - 0.002 * S, cs[1]);
      lidTop.rotation.set(cs[3], 0, -cs[3] * 0.7);
      animGroup.add(lidTop);
    }
    canGeo.dispose(); canCapGeo.dispose();

    const rBottle = 0.038 * S;
    const hBottle = 0.165 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.9, 0], [rBottle, 0.014 * S],
      [rBottle, hBottle * 0.62], [rBottle * 0.56, hBottle * 0.82],
      [rBottle * 0.56, hBottle], [0, hBottle]
    ], 14);
    const bottle = markNamedPart(makeMesh('cooler_camp_bottle', bottleGeo, matMetal));
    bottle.position.set(0.02 * L.innerW, L.cavityFloorY + 0.072 * S, -0.16 * L.innerD);
    bottle.rotation.z = 0.07;
    animGroup.add(bottle);
    bottleGeo.dispose();
  }

  // 3. Hinged Insulated Lid Assembly (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRoundedBox(L.baseW + 0.016 * S, L.lidH, L.baseD + 0.016 * S, 0.024 * S, 2, L.smooth, 0.96);
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Anti-Slip Deck Pad
  const padGeo = makeRoundedBox(L.baseW * 0.44, 0.010 * S, L.baseD * 0.54, 0.008 * S, 1, 2.3);
  const lidPad = markNamedPart(makeMesh('cooler_lid_pad', padGeo, matRubber));
  lidPad.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.46);
  lidOffset.add(lidPad);
  padGeo.dispose();

  // Twin Molded Cup Holders (Left & Right on Lid Top)
  const rCupOuter = 0.056 * S;
  const rCupInner = 0.042 * S;
  const cupRingGeo = makeLatheProfile([
    [rCupInner, 0], [rCupOuter, 0], [rCupOuter, 0.012 * S],
    [rCupOuter - 0.006 * S, 0.016 * S], [rCupInner + 0.004 * S, 0.016 * S],
    [rCupInner, 0.010 * S], [0, 0.010 * S], [0, 0]
  ], 18);
  for (const sx of [-1, 1]) {
    const cup = makeMesh(`cooler_cupholder_${sx > 0 ? 'l' : 'r'}`, cupRingGeo, matRubber);
    cup.position.set(sx * L.cupOffsetX, L.lidH - 0.004 * S, L.cupOffsetZ);
    lidOffset.add(cup);
  }
  cupRingGeo.dispose();

  // Integrated Fish Ruler Decal on Lid Top Front Edge
  const matRulerDecal = makeCanvasDecal('mat_cooler_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#323840';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4EFE6';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F4EFE6';
    for (let i = 0; i <= 24; i++) {
      const tx = 20 + (i / 24) * (w - 40);
      const tickH = i % 6 === 0 ? 24 : (i % 2 === 0 ? 15 : 9);
      ctx2d.fillRect(tx - 1, 6, 2, tickH);
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0     6     12     18     24 IN', w * 0.5, h * 0.72, w - 32);
  }, { width: 512, height: 64, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('cooler_lid_ruler', lidMesh, matRulerDecal, [L.baseW * 0.72, 0.054 * S], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.35],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4 Brushed Steel Lid Tie-Down Brackets
  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [0.14, 0.86]) {
      const tie = makeMesh(`cooler_tiedown_${sx > 0 ? 'l' : 'r'}_${sz > 0.5 ? 'f' : 'b'}`, tieGeo, matMetal);
      tie.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.lidH * 0.45, L.baseD * sz);
      lidOffset.add(tie);
    }
  }
  tieGeo.dispose();

  // Twin Heavy-Duty Front Rubber T-Latches (Swings Up With Lid)
  const strapGeo = makeRoundedBox(0.032 * S, 0.092 * S, 0.016 * S, 0.005 * S, 1, 2.3);
  const tKnobGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`cooler_latch_strap_${tag}`, strapGeo, matRubber));
    strap.position.set(sx * L.baseW * 0.27, -0.012 * S, L.baseD + 0.014 * S);
    lidOffset.add(strap);

    const knob = makeMesh(`cooler_latch_knob_${tag}`, tKnobGeo, matRubber);
    knob.position.set(sx * L.baseW * 0.27, -0.056 * S, L.baseD + 0.018 * S);
    lidOffset.add(knob);
  }
  strapGeo.dispose(); tKnobGeo.dispose();

  // Interior Underside Night-Camp LED Strip (Illuminates Cavity When Opened in Night Mode)
  const lidLedGeo = makeRoundedBox(L.baseW * 0.36, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  const lidLed = makeMesh('cooler_lid_led', lidLedGeo, matLed, false);
  lidLed.position.set(0, 0.002 * S, L.baseD * 0.78);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  // 4. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [-L.cupOffsetX, L.lidH + 0.006 * S, L.cupOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', lidOffset, [L.cupOffsetX, L.lidH + 0.006 * S, L.cupOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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