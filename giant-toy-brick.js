// Asset: giant_toy_brick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_toy_brick',
  name: 'Giant Toy Brick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'obstacle_cover', 'customizable_colorway'],
  sceneTags: ['toy', 'brick', 'block', 'minigame', 'obstacle', 'colorful', 'playroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center stud deck for stacking giant bricks, trophies, or props',
    slot_1: 'Left top stud cluster mount for small props or pickups',
    slot_2: 'Right top stud cluster mount for small props or pickups',
    snap_left: 'Left end face alignment socket for chaining adjacent toy bricks',
    snap_right: 'Right end face alignment socket for chaining adjacent toy bricks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'royal_blue', 'sunny_yellow', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brickLength: {
      type: 'select',
      group: 'structure',
      default: '2x4',
      options: ['2x2', '2x4', '2x6']
    },
    hasStackedMiniBrick: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideAxlePorts: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 2x4 Giant Brick',
      values: { colorway: 'classic_red', accentColor: '', brickLength: '2x4', hasStackedMiniBrick: true, hasSideAxlePorts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2x2 Cube Brick',
      values: { colorway: 'sunny_yellow', accentColor: '', brickLength: '2x2', hasStackedMiniBrick: false, hasSideAxlePorts: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand 2x6 Mega Beam',
      values: { colorway: 'royal_blue', accentColor: '', brickLength: '2x6', hasStackedMiniBrick: true, hasSideAxlePorts: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Glow Light-Brick',
      values: { colorway: 'royal_blue', accentColor: '#00E5FF', brickLength: '2x4', hasStackedMiniBrick: true, hasSideAxlePorts: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel 2x6 Technic Brick',
      values: { colorway: 'mint_pastel', accentColor: '#FF3B6B', brickLength: '2x6', hasStackedMiniBrick: false, hasSideAxlePorts: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_toy_ramp',
    'oversized_dice_block',
    'bouncy_rubber_bumper',
    'toy_domino_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'royal_blue', 'sunny_yellow', 'mint_pastel'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brickLength = pick(options.brickLength, ['2x2', '2x4', '2x6'], '2x4');
  const hasStackedMiniBrick = options.hasStackedMiniBrick !== undefined ? Boolean(options.hasStackedMiniBrick) : true;
  const hasSideAxlePorts = options.hasSideAxlePorts !== undefined ? Boolean(options.hasSideAxlePorts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, brickLength, hasStackedMiniBrick, hasSideAxlePorts, nightMode, scale: scaleVal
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
    classic_red:  { primary: '#D9383A', secondary: '#F5B82E', cap: '#E85658', rubber: '#333A45', metal: '#B8C4D0', led: '#00E5FF', lens: '#9BE8FF', badgeBg: '#2A303B' },
    royal_blue:   { primary: '#2B6DE0', secondary: '#FF7A3D', cap: '#4B88F0', rubber: '#2E3440', metal: '#C2CDD8', led: '#FF9E2C', lens: '#FFD49B', badgeBg: '#1F2633' },
    sunny_yellow: { primary: '#F2B824', secondary: '#2F80ED', cap: '#FFD04D', rubber: '#3A3E47', metal: '#B8C4D0', led: '#FF3B6B', lens: '#FF9EB5', badgeBg: '#2B2F38' },
    mint_pastel:  { primary: '#49B89B', secondary: '#FF7096', cap: '#6CD1B7', rubber: '#3E4652', metal: '#C7D2DC', led: '#FFE14D', lens: '#FFF2A6', badgeBg: '#2C3A3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cols = brickLength === '2x2' ? 2 : brickLength === '2x6' ? 6 : 4;
  const rows = 2;
  const pitch = 0.42 * S;
  const bodyW = cols * pitch;
  const bodyD = rows * pitch;
  const bodyH = 0.48 * S;
  const baseSkirtH = 0.042 * S;
  const deckY = baseSkirtH + bodyH;
  const topLipH = 0.016 * S;
  const topDeckY = deckY + topLipH * 0.5;
  const bodyCenterY = baseSkirtH + bodyH * 0.5 - 0.004 * S;
  const rStud = 0.31 * pitch;
  const studH = 0.112 * S;
  const miniW = 2 * pitch - 0.016 * S;
  const miniD = 2 * pitch - 0.016 * S;
  const miniH = 0.24 * S;
  const miniX = cols === 2 ? 0 : (cols * 0.5 - 1.0) * pitch;
  const rPort = 0.068 * S;
  const rBushing = 0.046 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, cols, rows, pitch, bodyW, bodyD, bodyH, baseSkirtH, deckY, topLipH, topDeckY,
    bodyCenterY, rStud, studH, miniW, miniD, miniH, miniX, rPort, rBushing, smoothVal
  });

  const matPrimary = makeMat('mat_brick_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    hdrClearcoat: 0.78,
    hdrClearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matSecondary = makeMat('mat_brick_secondary', 'secondary_trim', {
    color: pal.secondary,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.58,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matStudCap = makeMat('mat_stud_cap', 'primary_surface', {
    color: pal.cap,
    roughness: 0.32,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matRubber = makeMat('mat_rubber_bumper', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_metal_pin', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLedCore = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedLens = makeMat('mat_led_lens', 'glass_clear', {
    color: pal.lens,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const glowHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.primary);
    if (matByName.mat_brick_secondary) matByName.mat_brick_secondary.color.set(p.secondary);
    if (matByName.mat_stud_cap) matByName.mat_stud_cap.color.set(p.cap);
    if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
    if (matByName.mat_metal_pin) matByName.mat_metal_pin.color.set(p.metal);
    if (matByName.mat_led_lens) matByName.mat_led_lens.color.set(p.lens);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(glowHex);
      setDayEmissive(matByName.mat_led_core, glowHex, 0.22);
      setNightEmissive(matByName.mat_led_core, glowHex, 1.55);
    }
  });

  // Primary Massing: Floor-grip rubberized skirt + glossy ABS brick body + top bevel lip
  const skirtGeo = makeRoundedBox(L.bodyW - 0.024 * S, L.baseSkirtH, L.bodyD - 0.024 * S, 0.012 * S, 1, 2.5);
  const skirtMesh = markNamedPart(makeMesh('brick_base_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.baseSkirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW, L.bodyH + 0.008 * S, L.bodyD, 0.032 * S, 2, L.smoothVal),
    0.08
  );
  const bodyMesh = markNamedPart(makeMesh('brick_body_shell', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topLipGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.064 * S, L.topLipH, L.bodyD - 0.064 * S, 0.006 * S, 1, 2.4),
    0.06
  );
  const topLipMesh = markNamedPart(makeMesh('brick_top_bevel_lip', topLipGeo, matPrimary));
  topLipMesh.position.set(0, L.deckY, 0);
  animGroup.add(topLipMesh);
  topLipGeo.dispose();

  // Secondary Corner Bumper Guards
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.072 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`brick_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.bodyW * 0.5 - 0.018 * S),
        L.baseSkirtH + 0.032 * S,
        sz * (L.bodyD * 0.5 - 0.018 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Recessed End Lift-Grip Panels on +X / -X
  const endGripW = 0.036 * S;
  const endGripH = 0.16 * S;
  const endGripD = L.bodyD * 0.54;
  for (const [sideTag, sx, upAxis] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const gripGeo = makeRecessedPanel(endGripW, endGripH, endGripD, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis });
    const gripMesh = markNamedPart(makeMesh(`brick_end_handle_${sideTag}`, gripGeo, matRubber));
    gripMesh.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyCenterY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // Sculpted Interlocking Top Stud Matrix (2x2 / 2x4 / 2x6)
  const studSeg = lodSeg(18, 12);
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStud * 1.05, 0],
    [L.rStud * 1.05, L.studH * 0.14],
    [L.rStud, L.studH * 0.24],
    [L.rStud, L.studH * 0.86],
    [L.rStud * 0.90, L.studH],
    [L.rStud * 0.66, L.studH],
    [L.rStud * 0.60, L.studH * 0.84],
    [0, L.studH * 0.84]
  ], studSeg), 0.07);

  const studCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStud * 0.52, 0],
    [L.rStud * 0.52, L.studH * 0.08],
    [L.rStud * 0.44, L.studH * 0.14],
    [0, L.studH * 0.14]
  ], lodSeg(14, 10));

  for (let r = 0; r < L.rows; r++) {
    const sz = (r - (L.rows - 1) * 0.5) * L.pitch;
    for (let c = 0; c < L.cols; c++) {
      const sx = (c - (L.cols - 1) * 0.5) * L.pitch;
      const stud = makeMesh(`brick_stud_r${r + 1}_c${c + 1}`, studGeo, matPrimary);
      stud.position.set(sx, L.deckY - 0.006 * S, sz);
      animGroup.add(stud);

      const cap = makeMesh(`brick_stud_cap_r${r + 1}_c${c + 1}`, studCapGeo, matStudCap);
      cap.position.set(sx, L.deckY - 0.006 * S + L.studH * 0.84, sz);
      animGroup.add(cap);
    }
  }

  // Front LED Light-Brick Module (+Z) & Rear Mold Spec Plate (-Z)
  const ledX = L.cols > 2 ? -L.bodyW * 0.18 : 0;
  const ledY = L.cols > 2 ? L.bodyCenterY : L.bodyCenterY + 0.08 * S;

  const ledBezelGeo = makeRecessedPanel(0.26 * S, 0.13 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const ledBezel = markNamedPart(makeMesh('brick_front_led_bezel', ledBezelGeo, matRubber));
  ledBezel.position.set(ledX, ledY, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = makeRoundedBox(0.196 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledCore = markNamedPart(makeMesh('brick_front_led_core', ledCoreGeo, matLedCore, false));
  ledCore.position.set(ledX, ledY, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.212 * S, 0.080 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('brick_front_led_lens', ledLensGeo, matLedLens, false));
  ledLens.position.set(ledX, ledY, L.bodyD * 0.5 + 0.025 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(0.32 * S, 0.15 * S, 0.030 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('brick_rear_mold_plate', rearPlateGeo, matRubber));
  rearPlate.position.set(0, L.bodyCenterY, -(L.bodyD * 0.5 + 0.008 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Side Technic-Style Axle Ports (Structure Toggle)
  if (hasSideAxlePorts) {
    const portXs = L.cols === 2
      ? [-0.28 * S, 0.28 * S]
      : L.cols === 4
        ? [-0.66 * S, 0.0, 0.66 * S]
        : [-1.06 * S, -0.56 * S, 0.56 * S, 1.06 * S];
    const portY = L.cols === 2 ? L.bodyCenterY + 0.08 * S : L.bodyCenterY;

    const portRingGeo = makeLatheProfile([
      [0, 0],
      [L.rPort, 0],
      [L.rPort, 0.022 * S],
      [L.rPort * 0.88, 0.028 * S],
      [L.rBushing, 0.028 * S],
      [L.rBushing, 0.010 * S],
      [0, 0.010 * S]
    ], lodSeg(16, 10));

    const bushingGeo = makeLatheProfile([
      [0, 0],
      [L.rBushing * 0.92, 0],
      [L.rBushing * 0.92, 0.014 * S],
      [L.rBushing * 0.52, 0.018 * S],
      [L.rBushing * 0.42, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(12, 8));

    for (const [sideTag, sz, rotX] of [['f', 1, Math.PI * 0.5], ['b', -1, -Math.PI * 0.5]]) {
      for (const [idx, px] of portXs.entries()) {
        if (sideTag === 'b' && Math.abs(px) < 0.20 * S) continue;
        const ring = makeMesh(`brick_axle_port_${sideTag}_${idx + 1}`, portRingGeo, matRubber);
        ring.rotation.x = rotX;
        ring.position.set(px, portY, sz * (L.bodyD * 0.5 - 0.006 * S));
        animGroup.add(ring);

        const bush = makeMesh(`brick_axle_bushing_${sideTag}_${idx + 1}`, bushingGeo, matMetal);
        bush.rotation.x = rotX;
        bush.position.set(px, portY, sz * (L.bodyD * 0.5 + 0.004 * S));
        animGroup.add(bush);
      }
    }
    portRingGeo.dispose();
    bushingGeo.dispose();
  }

  // Printed Toy Brick Decals (+Z Brand Serial Badge & -Z Mold Spec Stamp)
  const matFrontBadge = makeCanvasDecal('mat_brick_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCE3A';
    ctx2d.fillRect(18, 18, 18, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY-BRICK', 48, h * 0.38, w - 64);
    ctx2d.fillStyle = '#9BE8FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(`SERIES ${brickLength.toUpperCase()}`, 48, h * 0.72, w - 64);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.08 });

  const frontBadgeOffsetU = L.cols > 2 ? L.bodyW * 0.20 : 0;
  const frontBadgeOffsetV = L.cols > 2 ? 0 : -0.11 * S;
  mountSurfaceDecal('brick_front_badge_decal', bodyMesh, matFrontBadge, [0.30 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [frontBadgeOffsetU, frontBadgeOffsetV],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearBadge = makeCanvasDecal('mat_brick_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY3D ABS', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX LOAD 400KG', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('brick_rear_badge_decal', rearPlate, matRearBadge, [0.24 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.012 * S,
    parent: animGroup
  });

  // Asymmetric Companion Stacked 2x2 Mini-Brick (Structure Toggle)
  if (hasStackedMiniBrick) {
    const miniBodyGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.miniW, L.miniH, L.miniD, 0.024 * S, 2, L.smoothVal),
      0.08
    );
    const miniBody = markNamedPart(makeMesh('stacked_mini_brick_body', miniBodyGeo, matSecondary));
    miniBody.position.set(L.miniX, L.topDeckY + L.miniH * 0.5 - 0.004 * S, 0);
    animGroup.add(miniBody);
    miniBodyGeo.dispose();

    const miniDeckY = L.topDeckY + L.miniH - 0.004 * S;
    for (let mr = 0; mr < 2; mr++) {
      const msz = (mr - 0.5) * L.pitch;
      for (let mc = 0; mc < 2; mc++) {
        const msx = L.miniX + (mc - 0.5) * L.pitch;
        const mStud = makeMesh(`mini_brick_stud_r${mr + 1}_c${mc + 1}`, studGeo, matSecondary);
        mStud.position.set(msx, miniDeckY - 0.006 * S, msz);
        animGroup.add(mStud);

        const mCap = makeMesh(`mini_brick_stud_cap_r${mr + 1}_c${mc + 1}`, studCapGeo, matMetal);
        mCap.position.set(msx, miniDeckY - 0.006 * S + L.studH * 0.84, msz);
        animGroup.add(mCap);
      }
    }

    const matMiniEmblem = makeCanvasDecal('mat_mini_brick_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A303B';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A303B';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('★', w * 0.5, h * 0.52, w * 0.7);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.08 });

    mountSurfaceDecal('mini_brick_front_emblem', miniBody, matMiniEmblem, [0.14 * S, 0.14 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  studGeo.dispose();
  studCapGeo.dispose();

  // Sockets & Analytical Colliders
  const topStackY = hasStackedMiniBrick && L.cols === 2
    ? L.topDeckY + L.miniH + L.studH - 0.010 * S
    : L.deckY + L.studH - 0.006 * S;
  const slot1X = L.cols > 2 ? -L.pitch * (L.cols === 6 ? 1.5 : 1.0) : -L.pitch * 0.5;
  const slot2X = L.cols > 2 ? L.pitch * (L.cols === 6 ? 1.5 : 1.0) : L.pitch * 0.5;
  const slot2Y = hasStackedMiniBrick ? L.topDeckY + L.miniH + L.studH - 0.010 * S : L.deckY + L.studH - 0.006 * S;

  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [slot1X, L.deckY + L.studH - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [slot2X, slot2Y, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('snap_left', animGroup, [-L.bodyW * 0.5, L.bodyCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.bodyW * 0.5, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_toy_brick',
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