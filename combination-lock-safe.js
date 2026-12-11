// Asset: combination_lock_safe | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: recessed armored safe cabinet & beveled vault door; Secondary: rotary combination dial, 3-spoke handle, barrel hinges, deadbolts; Tertiary: rivets, plaques, interior bullion & shelf.

export const meta = {
  id: 'combination_lock_safe',
  name: 'Combination Lock Safe',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'interactive_lock', 'customizable_colorway'],
  sceneTags: ['safe', 'vault', 'combination_lock', 'retro_tech', 'security', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower interior vault bay for gold bars, relics, or mission pickups',
    slot_1: 'Upper interior steel shelf for documents, cash stacks, or small items',
    top_stack: 'Flat reinforced top cap for lamps, ledgers, or desktop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bank_slate',
      options: ['bank_slate', 'brass_vault', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.60,
      max: 1.16,
      step: 0.04
    },
    hasInteriorLoot: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bank Safe',
      values: { colorway: 'bank_slate', accentColor: '', safeHeight: 0.84, hasInteriorLoot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'tactical_olive', accentColor: '', safeHeight: 0.60, hasInteriorLoot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Vault',
      values: { colorway: 'brass_vault', accentColor: '', safeHeight: 1.16, hasInteriorLoot: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Vault',
      values: { colorway: 'bank_slate', accentColor: '#00E5FF', safeHeight: 0.88, hasInteriorLoot: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Brass Safe',
      values: { colorway: 'brass_vault', accentColor: '#FF9E2C', safeHeight: 1.04, hasInteriorLoot: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_cash_register',
    'analog_security_terminal',
    'brass_keycard_reader',
    'deposit_lockbox_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bank_slate', 'brass_vault', 'tactical_olive'], 'bank_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeHeight = clamp(options.safeHeight, 0.60, 1.16, 0.84);
  const hasInteriorLoot = options.hasInteriorLoot !== undefined ? Boolean(options.hasInteriorLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeHeight, hasInteriorLoot, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    bank_slate:     { body: '#45505E', trim: '#2E3540', hardware: '#C4CED8', brass: '#D4A24C', velvet: '#7E2B38', gold: '#F2B83B', cash: '#589C62', led: '#3FB950' },
    brass_vault:    { body: '#3B424D', trim: '#282D35', hardware: '#D9A74A', brass: '#E8BC5C', velvet: '#274C6B', gold: '#FFCA3A', cash: '#64A86E', led: '#FF9E2C' },
    tactical_olive: { body: '#4B5748', trim: '#313830', hardware: '#9EA8B0', brass: '#C79B4B', velvet: '#4A3A2A', gold: '#E5B03B', cash: '#5C9866', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.bank_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = 0.68 * S;
  const bodyH = safeHeight * S;
  const bodyD = 0.58 * S;
  const footH = 0.046 * S;
  const wallThick = 0.062 * S;
  const recessDepth = bodyD - wallThick * 1.25;
  const capH = 0.034 * S;
  const doorThick = 0.056 * S;
  const doorW = bodyW - wallThick * 1.55;
  const doorH = bodyH - wallThick * 1.55;
  const doorCenterY = footH + bodyH * 0.5;
  const doorHingeX = bodyW * 0.5 - 0.018 * S;
  const doorHingeZ = bodyD * 0.5 + 0.022 * S;
  const doorFrontZ = doorThick * 0.5 + 0.004 * S;
  const innerW = bodyW - wallThick * 2.0;
  const innerH = bodyH - wallThick * 2.0;
  const innerBotY = footH + wallThick;
  const innerBackZ = bodyD * 0.5 - recessDepth;
  const shelfY = innerBotY + innerH * 0.50;
  const topSurfaceY = footH + bodyH + capH;
  const rDial = 0.088 * S;
  const rHub = 0.036 * S;
  const rBolt = 0.017 * S;
  const rPin = 0.018 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallThick, recessDepth, capH,
    doorThick, doorW, doorH, doorCenterY, doorHingeX, doorHingeZ, doorFrontZ,
    innerW, innerH, innerBotY, innerBackZ, shelfY, topSurfaceY,
    rDial, rHub, rBolt, rPin
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.32, hdrMetalness: 0.55,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_safe_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_safe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_safe_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matCash = makeMat('mat_safe_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.82, metalness: 0.02
  });
  const matLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bank_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_hardware) matByName.mat_safe_hardware.color.set(p.hardware);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_velvet) matByName.mat_safe_velvet.color.set(p.velvet);
    if (matByName.mat_safe_gold) matByName.mat_safe_gold.color.set(p.gold);
    if (matByName.mat_safe_cash) matByName.mat_safe_cash.color.set(p.cash);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(lHex);
      setDayEmissive(matByName.mat_safe_led, lHex, 0.22);
      setNightEmissive(matByName.mat_safe_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Cabinet Body (upAxis: '+z' front-opening cavity)
  const bodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+z' })
  );
  const bodyMesh = markNamedPart(makeMesh('safe_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Bottom plinth trim & 4 rubberized cast-iron feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, 0.028 * S, L.bodyD + 0.022 * S, 0.009 * S, 2, smoothVal));
  const plinth = markNamedPart(makeMesh('safe_base_plinth', plinthGeo, matTrim));
  plinth.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, L.footH * 0.35],
    [0.044 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`safe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.072 * S), 0, sz * (L.bodyD * 0.5 - 0.072 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top armored crown cap + twin lifting eye-bolts (top_down polish)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, L.capH, L.bodyD - 0.018 * S, 0.011 * S, 2, smoothVal, 0.96));
  const capMesh = markNamedPart(makeMesh('safe_top_cap', capGeo, matTrim));
  capMesh.position.set(0, L.footH + L.bodyH + L.capH * 0.5 - 0.006 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const eyeCollarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const eyeRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14);
  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const tag = idx < 0 ? 'l' : 'r';
    const ex = sx * (L.bodyW * 0.33);
    const collar = makeMesh(`safe_eye_collar_${tag}`, eyeCollarGeo, matBrass);
    collar.position.set(ex, L.topSurfaceY - 0.008 * S, -0.02 * S);
    animGroup.add(collar);
    const ring = makeMesh(`safe_eye_ring_${tag}`, eyeRingGeo, matHardware);
    ring.position.set(ex, L.topSurfaceY + 0.022 * S, -0.02 * S);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  eyeCollarGeo.dispose();
  eyeRingGeo.dispose();

  // Corner bumper guards & side carry handles
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH - 0.024 * S, 0.046 * S, 0.010 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`safe_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(guard);
    }
    const sideX = sx * (L.bodyW * 0.5 + 0.016 * S);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.5));
    for (const [bTag, bz] of [['f', 0.075 * S], ['b', -0.075 * S]]) {
      const brk = makeMesh(`safe_side_brk_${sx > 0 ? 'l' : 'r'}_${bTag}`, bracketGeo, matTrim);
      brk.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.58, bz);
      animGroup.add(brk);
    }
    bracketGeo.dispose();
    const grip = makeStrutBetween(
      `safe_side_handle_${sx > 0 ? 'l' : 'r'}`,
      [sideX, L.footH + L.bodyH * 0.58, -0.075 * S],
      [sideX, L.footH + L.bodyH * 0.58, 0.075 * S],
      0.013 * S, matHardware, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
    grip.castShadow = true;
  }
  cornerGuardGeo.dispose();

  // Rear (-Z) armored inspection plate, vertical ribs & serial decal (back_34 polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.54, 0.024 * S, 0.032 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }));
  const rearPlate = markNamedPart(makeMesh('safe_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.78, 0.022 * S, 0.007 * S, 1, 2.5));
  for (const [rTag, rx] of [['l', -L.bodyW * 0.36], ['r', L.bodyW * 0.36]]) {
    const rib = makeMesh(`safe_rear_rib_${rTag}`, ribGeo, matTrim);
    rib.position.set(rx, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_safe_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-IV ARMORED', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SN 884-OP3D-V1', w * 0.5, 88, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('safe_rear_spec_plaque', rearPlate, matRearSpecDecal, [0.24 * S, 0.11 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior velvet floor lining & mid-height steel shelf
  const linerGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.016 * S, L.recessDepth - 0.024 * S, 0.004 * S, 1, 2.5);
  const liner = makeMesh('safe_velvet_liner', linerGeo, matVelvet);
  liner.position.set(0, L.innerBotY + 0.008 * S, L.innerBackZ + L.recessDepth * 0.5 - 0.004 * S);
  animGroup.add(liner);
  linerGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.020 * S, L.recessDepth - 0.048 * S, 0.005 * S, 1, 2.5));
  const shelf = markNamedPart(makeMesh('safe_interior_shelf', shelfGeo, matTrim));
  shelf.position.set(0, L.shelfY, L.innerBackZ + (L.recessDepth - 0.048 * S) * 0.5 + 0.008 * S);
  animGroup.add(shelf);
  shelfGeo.dispose();

  // Interior loot (structural knob: hasInteriorLoot)
  if (hasInteriorLoot) {
    const barW = 0.105 * S;
    const barH = 0.044 * S;
    const barD = 0.195 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barD, 0.008 * S, 1, 2.4, 0.84));
    const barPositions = [
      [-0.068 * S, L.innerBotY + 0.016 * S + barH * 0.5, -0.02 * S],
      [0.068 * S, L.innerBotY + 0.016 * S + barH * 0.5, -0.02 * S],
      [0, L.innerBotY + 0.016 * S + barH * 1.48, -0.02 * S]
    ];
    for (const [bi, pos] of barPositions.entries()) {
      const bar = makeMesh(`safe_gold_bar_${bi + 1}`, barGeo, matGold);
      bar.position.set(pos[0], pos[1], pos[2]);
      bar.rotation.y = (bi === 2 ? 0.06 : (bi === 0 ? -0.04 : 0.03));
      animGroup.add(bar);
    }
    barGeo.dispose();

    const cashGeo = makeRoundedBox(0.115 * S, 0.034 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    const strapGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.072 * S, 0.003 * S, 1, 2.5);
    for (const [ci, cx, cy, cz, ry] of [
      [1, -0.085 * S, L.shelfY + 0.027 * S, -0.015 * S, 0.12],
      [2, -0.082 * S, L.shelfY + 0.061 * S, -0.018 * S, -0.08]
    ]) {
      const stack = makeMesh(`safe_cash_stack_${ci}`, cashGeo, matCash);
      stack.position.set(cx, cy, cz);
      stack.rotation.y = ry;
      animGroup.add(stack);
      const strap = makeMesh(`safe_cash_strap_${ci}`, strapGeo, matBrass);
      strap.position.set(cx, cy, cz);
      strap.rotation.y = ry;
      animGroup.add(strap);
    }
    cashGeo.dispose();
    strapGeo.dispose();

    const capsuleBaseGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.036 * S, 0.024 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const capsuleBase = makeMesh('safe_datacore_base', capsuleBaseGeo, matHardware);
    capsuleBase.position.set(0.095 * S, L.shelfY + 0.010 * S, -0.02 * S);
    animGroup.add(capsuleBase);
    capsuleBaseGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.076 * S, 12);
    const core = makeMesh('safe_datacore_glow', coreGeo, matLed, false);
    core.position.set(0.095 * S, L.shelfY + 0.072 * S, -0.02 * S);
    animGroup.add(core);
    coreGeo.dispose();
  }

  // Front top brand plaque decal
  const matFrontNameDecal = makeCanvasDecal('mat_safe_brand_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IRONCLAD SAFE', w * 0.5, 44, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.36 });
  mountSurfaceDecal('safe_front_brand_plaque', bodyMesh, matFrontNameDecal, [0.26 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.5 - L.wallThick * 0.52],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Heavy body-side hinge knuckles (left -X side)
  const knuckleGeo = makeLatheProfile([
    [0, -0.038 * S], [L.rPin, -0.038 * S], [L.rPin * 1.15, -0.028 * S],
    [L.rPin * 1.15, 0.028 * S], [L.rPin, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.030 * S, 0.005 * S, 1, 2.5));
  for (const [hTag, hy] of [['top', L.doorCenterY + L.doorH * 0.30], ['bot', L.doorCenterY - L.doorH * 0.30]]) {
    const kn = makeMesh(`safe_hinge_knuckle_${hTag}`, knuckleGeo, matBrass);
    kn.position.set(-L.doorHingeX, hy, L.doorHingeZ);
    animGroup.add(kn);
    const leaf = makeMesh(`safe_hinge_leaf_${hTag}`, hingeLeafGeo, matTrim);
    leaf.position.set(-L.doorHingeX - 0.006 * S, hy, L.doorHingeZ - 0.018 * S);
    animGroup.add(leaf);
  }
  knuckleGeo.dispose();
  hingeLeafGeo.dispose();

  // 2. Hinged Vault Door Assembly (Zeroed Rest Pose: door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  const doorCenterX = L.doorHingeX;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.014 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('safe_door_slab', doorGeo, matBody));
  doorMesh.position.set(doorCenterX, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorTrimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW - 0.048 * S, L.doorH - 0.048 * S, 0.018 * S, 0.024 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }));
  const doorTrim = makeMesh('safe_door_bezel', doorTrimGeo, matTrim);
  doorTrim.position.set(doorCenterX, 0, L.doorThick * 0.5 - 0.002 * S);
  doorOffset.add(doorTrim);
  doorTrimGeo.dispose();

  // Door-side hinge straps bridging cleanly to door_l_pivot axis
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.020 * S, 0.005 * S, 1, 2.5));
  for (const [sTag, sy] of [['top', L.doorH * 0.30], ['bot', -L.doorH * 0.30]]) {
    const strap = makeMesh(`safe_door_hinge_strap_${sTag}`, doorStrapGeo, matBrass);
    strap.position.set(0.028 * S, sy, 0.008 * S);
    doorOffset.add(strap);
  }
  doorStrapGeo.dispose();

  // Door perimeter rivets (1.5x chunky vinyl hardware)
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const rx of [doorCenterX - L.doorW * 0.41, doorCenterX + L.doorW * 0.41]) {
    for (const ry of [-L.doorH * 0.41, 0, L.doorH * 0.41]) {
      const rvt = makeMesh(`safe_door_rivet_${rx > doorCenterX ? 'r' : 'l'}_${ry > 0 ? 't' : (ry < 0 ? 'b' : 'm')}`, rivetGeo, matBrass);
      rvt.position.set(rx, ry, L.doorThick * 0.5 + 0.006 * S);
      doorOffset.add(rvt);
    }
  }
  rivetGeo.dispose();

  // 3 Heavy Steel Locking Deadbolts on the opening (+X) edge of door
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.044 * S], [L.rBolt * 0.78, 0.052 * S], [0, 0.052 * S]
  ], 10);
  for (const [bi, by] of [[1, L.doorH * 0.28], [2, 0], [3, -L.doorH * 0.28]]) {
    const bolt = makeMesh(`safe_deadbolt_${bi}`, boltGeo, matHardware);
    bolt.rotation.z = -Math.PI * 0.5;
    bolt.position.set(doorCenterX + L.doorW * 0.5 - 0.008 * S, by, -0.004 * S);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Status LED housing above combination dial (high-contrast focal affordance)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.018 * S], [0.042 * S, 0.018 * S], [0.036 * S, -0.018 * S], [-0.036 * S, -0.018 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const ledBezel = makeMesh('safe_led_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(doorCenterX, L.doorH * 0.34, L.doorFrontZ + 0.006 * S);
  doorOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const ledLens = markNamedPart(makeMesh('safe_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(doorCenterX, L.doorH * 0.34, L.doorFrontZ + 0.014 * S);
  doorOffset.add(ledLens);
  ledLensGeo.dispose();

  // 3. Rotary Combination Lock Dial (Zeroed Rest Pose: dial_pivot)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', doorOffset, [doorCenterX, L.doorH * 0.11, L.doorFrontZ + 0.008 * S], {
    role: 'combination_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.16, 0.014 * S],
    [L.rDial * 1.04, 0.022 * S], [0, 0.022 * S]
  ], 20);
  const dialBezel = makeMesh('safe_dial_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(doorCenterX, L.doorH * 0.11, L.doorFrontZ + 0.004 * S);
  doorOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const dialDrumGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S],
    [L.rDial * 0.88, 0.032 * S], [L.rDial * 0.44, 0.034 * S],
    [L.rDial * 0.42, 0.048 * S], [L.rDial * 0.32, 0.052 * S], [0, 0.052 * S]
  ], 22);
  const dialDrum = markNamedPart(makeMesh('safe_combination_dial', dialDrumGeo, matTrim));
  dialDrum.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialDrum);
  dialDrumGeo.dispose();

  const matDialFaceDecal = makeCanvasDecal('mat_safe_dial_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#1B2028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 40; i++) {
      const ang = (i / 40) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 4 === 0;
      const r0 = major ? rad * 0.72 : rad * 0.82;
      const r1 = rad * 0.92;
      ctx2d.strokeStyle = major ? '#FFF6E5' : '#9AA6B4';
      ctx2d.lineWidth = major ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.92);
    ctx2d.lineTo(cx - 12, cy - rad * 0.70);
    ctx2d.lineTo(cx + 12, cy - rad * 0.70);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const [lbl, idx] of [['0', 0], ['25', 10], ['50', 20], ['75', 30]]) {
      const ang = (idx / 40) * Math.PI * 2 - Math.PI * 0.5;
      const tx = cx + Math.cos(ang) * rad * 0.55;
      const ty = cy + Math.sin(ang) * rad * 0.55;
      ctx2d.fillText(lbl, tx, ty, 64);
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.24 });

  const dialPlateGeo = new THREE.CylinderGeometry(L.rDial * 0.86, L.rDial * 0.86, 0.008 * S, 20);
  const dialPlate = makeMesh('safe_dial_face_plate', dialPlateGeo, matTrim);
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, 0, 0.032 * S);
  dialPivot.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('safe_dial_numbers_decal', dialPlate, matDialFaceDecal, [L.rDial * 1.54, L.rDial * 1.54], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dialPivot
  });

  // 4. 3-Spoke Vault Wheel Handle (Zeroed Rest Pose: handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', doorOffset, [doorCenterX, -L.doorH * 0.19, L.doorFrontZ + 0.012 * S], {
    role: 'vault_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_turn_offset', { rot: [0, 0, -openAmount * 0.95] });

  const hubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub * 0.92, 0.036 * S],
    [L.rHub * 0.72, 0.052 * S], [0, 0.056 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('safe_handle_hub', hubGeo, matHardware));
  hubMesh.rotation.x = Math.PI * 0.5;
  handleOffset.add(hubMesh);
  hubGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const spokeLen = 0.095 * S;
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
    const tipX = Math.cos(ang) * spokeLen;
    const tipY = Math.sin(ang) * spokeLen;
    makeStrutBetween(
      `safe_handle_spoke_${i + 1}`,
      [0, 0, 0.036 * S],
      [tipX, tipY, 0.044 * S],
      [0.011 * S, 0.009 * S],
      matHardware,
      { embed: 0.008 * S, radialSeg: 10, parent: handleOffset }
    );
    const knob = makeMesh(`safe_handle_knob_${i + 1}`, knobGeo, matBrass);
    knob.position.set(tipX, tipY, 0.044 * S);
    handleOffset.add(knob);
  }
  knobGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.innerBotY + 0.020 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.012 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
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