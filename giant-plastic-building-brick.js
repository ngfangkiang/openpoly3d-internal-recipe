// Asset: giant_plastic_building_brick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_plastic_building_brick',
  name: 'Giant Plastic Building Brick',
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
  affordances: ['placeable_floor', 'stackable_top', 'platform_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'brick', 'plastic', 'block', 'minigame', 'platformer', 'colorful'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center for stacking another brick, trophy, or small prop',
    front_entry: 'Front center floor anchor for obstacle alignment or trigger VFX',
    snap_left: 'Left side face (+X) for adjacent brick snapping',
    snap_right: 'Right side face (-X) for adjacent brick snapping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'cobalt_blue', 'sunshine_yellow', 'mint_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    studCols: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasMiniTopBrick: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    brickHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.34,
      max: 0.66,
      step: 0.04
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
      label: 'Classic 2x4 Red Brick',
      values: { colorway: 'classic_red', accentColor: '', studCols: 4, hasMiniTopBrick: true, brickHeight: 0.48, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2x2 Blue Block',
      values: { colorway: 'cobalt_blue', accentColor: '', studCols: 2, hasMiniTopBrick: false, brickHeight: 0.34, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo 2x4 Yellow Tower Brick',
      values: { colorway: 'sunshine_yellow', accentColor: '', studCols: 4, hasMiniTopBrick: true, brickHeight: 0.66, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Neon Arcade 2x3 Glow Brick',
      values: { colorway: 'mint_neon', accentColor: '#00E5FF', studCols: 3, hasMiniTopBrick: true, brickHeight: 0.52, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat 2x3 Cobalt Tile',
      values: { colorway: 'cobalt_blue', accentColor: '#FF9E2C', studCols: 3, hasMiniTopBrick: false, brickHeight: 0.40, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'giant_plastic_brick_arch',
    'toy_spring_bounce_pad',
    'plastic_brick_stair_ramp',
    'giant_foam_puzzle_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'cobalt_blue', 'sunshine_yellow', 'mint_neon'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const studCols = clampInt(options.studCols, 2, 4, 4);
  const hasMiniTopBrick = options.hasMiniTopBrick !== undefined ? Boolean(options.hasMiniTopBrick) : true;
  const brickHeight = clamp(options.brickHeight, 0.34, 0.66, 0.48);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, studCols, hasMiniTopBrick, brickHeight, nightMode, scale: scaleVal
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
    classic_red:     { primary: '#D9383A', mini: '#F2B830', rubber: '#333A45', metal: '#C4CED8', led: '#00E5FF' },
    cobalt_blue:     { primary: '#2B6CE0', mini: '#FF7A2F', rubber: '#2D3440', metal: '#CBD5E1', led: '#FF9E2C' },
    sunshine_yellow: { primary: '#F2B824', mini: '#2F8F5B', rubber: '#3A3E46', metal: '#B8C4D0', led: '#FF3B6B' },
    mint_neon:       { primary: '#2BB888', mini: '#5B4CE6', rubber: '#2A303B', metal: '#C2D0DC', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const studRows = 2;
  const pitch = 0.40 * S;
  const footH = 0.026 * S;
  const skirtH = 0.044 * S;
  const bodyH = brickHeight * S;
  const brickW = studCols * pitch;
  const brickD = studRows * pitch;
  const skirtW = brickW - 0.028 * S;
  const skirtD = brickD - 0.028 * S;
  const skirtCenterY = footH + skirtH * 0.5 - 0.008 * S;
  const bodyBottomY = footH + skirtH - 0.016 * S;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const deckY = bodyBottomY + bodyH;
  const bezelH = 0.018 * S;
  const deckTopY = deckY + bezelH - 0.008 * S;
  const rStud = 0.118 * S;
  const studH = 0.095 * S;
  const miniW = pitch - 0.016 * S;
  const miniD = brickD - 0.016 * S;
  const miniH = 0.19 * S;
  const miniStudH = 0.072 * S;
  const rMiniStud = 0.106 * S;
  const rHandle = 0.018 * S;
  const topStackY = hasMiniTopBrick ? deckTopY + miniH + miniStudH : deckTopY + studH;

  const L = strictLayout({
    S, studCols, studRows, pitch, footH, skirtH, bodyH,
    brickW, brickD, skirtW, skirtD, skirtCenterY, bodyBottomY, bodyCenterY,
    deckY, bezelH, deckTopY, rStud, studH,
    miniW, miniD, miniH, miniStudH, rMiniStud, rHandle, topStackY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matPrimary = makeMat('mat_brick_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'glossy',
    weathering: 'none'
  });

  const matMini = makeMat('mat_brick_mini', 'secondary_trim', {
    color: pal.mini,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.20,
    surfaceFinish: 'glossy',
    weathering: 'none'
  });

  const matRubber = makeMat('mat_brick_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55,
    weathering: 'subtle'
  });

  const matMetal = makeMat('mat_brick_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });

  const matLed = makeMat('mat_brick_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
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
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.primary);
    if (matByName.mat_brick_mini) matByName.mat_brick_mini.color.set(p.mini);
    if (matByName.mat_brick_rubber) matByName.mat_brick_rubber.color.set(p.rubber);
    if (matByName.mat_brick_metal) matByName.mat_brick_metal.color.set(p.metal);
    if (matByName.mat_brick_led) {
      matByName.mat_brick_led.color.set(lHex);
      setDayEmissive(matByName.mat_brick_led, lHex, 0.14);
      setNightEmissive(matByName.mat_brick_led, lHex, 1.45);
    }
  });

  // 1. Matte rubber corner feet (grounded at y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.014 * S, { segments: 1, smoothness: 2.4 }));
  let footIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`brick_rubber_foot_${footIdx++}`, footGeo, matRubber);
      foot.position.set(sx * (L.skirtW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.skirtD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Stepped lower interlocking plinth skirt
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW, L.skirtH, L.skirtD, 0.018 * S, { segments: 2, smoothness: smoothVal }));
  const skirtMesh = markNamedPart(makeMesh('brick_base_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.skirtCenterY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 3. Main injection-molded glossy ABS brick body
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW, L.bodyH, L.brickD, 0.028 * S, { segments: 2, smoothness: smoothVal }));
  const bodyMesh = markNamedPart(makeMesh('brick_main_body', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4. Stepped top deck bezel
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW - 0.056 * S, L.bezelH, L.brickD - 0.056 * S, 0.010 * S, { segments: 1, smoothness: 2.3 }));
  const bezelMesh = markNamedPart(makeMesh('brick_top_deck_bezel', bezelGeo, matPrimary));
  bezelMesh.position.set(0, L.deckY + L.bezelH * 0.5 - 0.008 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 5. Sculpted watertight lathe studs & base accent collars
  const segRadial = lodSeg(18, 12);
  const studProfile = [
    [0, 0],
    [L.rStud * 1.07, 0],
    [L.rStud * 1.05, 0.012 * S],
    [L.rStud, 0.020 * S],
    [L.rStud, L.studH - 0.018 * S],
    [L.rStud * 0.92, L.studH - 0.004 * S],
    [L.rStud * 0.80, L.studH],
    [L.rStud * 0.62, L.studH - 0.006 * S],
    [0, L.studH - 0.006 * S]
  ];
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile(studProfile, segRadial));

  const collarProfile = [
    [0, 0],
    [L.rStud * 1.13, 0],
    [L.rStud * 1.13, 0.012 * S],
    [L.rStud * 1.04, 0.017 * S],
    [0, 0.017 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, segRadial);

  const studStartX = -((L.studCols - 1) * L.pitch) * 0.5;
  const studStartZ = -((L.studRows - 1) * L.pitch) * 0.5;

  for (let c = 0; c < L.studCols; c++) {
    for (let r = 0; r < L.studRows; r++) {
      const sx = studStartX + c * L.pitch;
      const sz = studStartZ + r * L.pitch;

      const stud = makeMesh(`brick_stud_${c}_${r}`, studGeo, matPrimary);
      stud.position.set(sx, L.deckTopY - 0.010 * S, sz);
      animGroup.add(stud);

      const collar = makeMesh(`brick_stud_collar_${c}_${r}`, collarGeo, matLed, false);
      collar.position.set(sx, L.deckTopY - 0.006 * S, sz);
      animGroup.add(collar);
    }
  }
  studGeo.dispose();
  collarGeo.dispose();

  // 6. Front (+Z) & Back (-Z) recessed lower molding bays & localized LED accent strips
  const bayW = Math.min(L.brickW * 0.56, 0.68 * S);
  const bayH = Math.min(L.bodyH * 0.34, 0.16 * S);
  const bayD = 0.028 * S;
  const bayY = L.bodyBottomY + L.bodyH * 0.28;

  const frontBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('brick_recess_front', frontBayGeo, matRubber));
  frontBay.position.set(0, bayY, L.brickD * 0.5 + 0.006 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const backBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const backBay = markNamedPart(makeMesh('brick_recess_back', backBayGeo, matRubber));
  backBay.position.set(0, bayY, -(L.brickD * 0.5 + 0.006 * S));
  animGroup.add(backBay);
  backBayGeo.dispose();

  const ledStripGeo = makeRoundedBox(bayW - 0.056 * S, 0.018 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  for (const [sIdx, sz] of [[1, 1], [2, -1]]) {
    const strip = makeMesh(`brick_led_strip_${sIdx === 1 ? 'f' : 'b'}`, ledStripGeo, matLed, false);
    strip.position.set(0, bayY, sz * (L.brickD * 0.5 + 0.014 * S));
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  // 7. Side (+X / -X) carry-handle grab rails & bolted brackets
  const handleSpanZ = L.brickD * 0.42;
  const handleY = L.bodyCenterY;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.048 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.brickW * 0.5);
    const barOutX = sx * (L.brickW * 0.5 + 0.042 * S);

    const railGeo = makeTaperedTube([
      [wallX - sx * 0.012 * S, handleY, -handleSpanZ * 0.5],
      [barOutX, handleY, -handleSpanZ * 0.44],
      [barOutX, handleY, handleSpanZ * 0.44],
      [wallX - sx * 0.012 * S, handleY, handleSpanZ * 0.5]
    ], L.rHandle, 12, 8, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh(`brick_handle_${sideTag}`, railGeo, matMetal));
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const [bIdx, bz] of [[1, -handleSpanZ * 0.48], [2, handleSpanZ * 0.48]]) {
      const bracket = makeMesh(`brick_handle_mount_${sideTag}_${bIdx}`, bracketGeo, matRubber);
      bracket.position.set(wallX + sx * 0.008 * S, handleY, bz);
      animGroup.add(bracket);
    }
  }
  bracketGeo.dispose();

  // 8. Front & Rear molded ABS spec decals
  const matBadgeDecal = makeCanvasDecal('mat_brick_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EEF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(22, 22, 18, h - 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`MEGA-BRICK 2x${studCols}`, 56, h * 0.38, w - 80);
    ctx2d.fillStyle = '#9FB2C8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ABS+ INTERLOCK · SPEC V1', 56, h * 0.72, w - 80);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

  const badgeW = Math.min(L.brickW * 0.48, 0.52 * S);
  const badgeH = Math.min(L.bodyH * 0.24, 0.12 * S);
  const badgeOffsetY = L.bodyH * 0.24;

  mountSurfaceDecal('brick_front_badge', bodyMesh, matBadgeDecal, [badgeW, badgeH], {
    face: '+z',
    offsetUV: [0, badgeOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('brick_back_badge', bodyMesh, matBadgeDecal, [badgeW, badgeH], {
    face: '-z',
    offsetUV: [0, badgeOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional snapped-on asymmetric mini 1x2 accent brick (structure knob)
  let miniBrickGroup = null;
  if (hasMiniTopBrick) {
    const miniColX = studStartX + (L.studCols - 1) * L.pitch;
    const miniBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.miniW, L.miniH, L.miniD, 0.020 * S, { segments: 2, smoothness: smoothVal }));
    const miniBody = markNamedPart(makeMesh('mini_brick_body', miniBodyGeo, matMini));
    miniBody.position.set(miniColX, L.deckTopY + L.miniH * 0.5 - 0.008 * S, 0);
    animGroup.add(miniBody);
    miniBodyGeo.dispose();

    const miniStudProfile = [
      [0, 0],
      [L.rMiniStud * 1.06, 0],
      [L.rMiniStud, 0.014 * S],
      [L.rMiniStud, L.miniStudH - 0.014 * S],
      [L.rMiniStud * 0.84, L.miniStudH],
      [L.rMiniStud * 0.62, L.miniStudH - 0.005 * S],
      [0, L.miniStudH - 0.005 * S]
    ];
    const miniStudGeo = bakeConvexEdgeHighlight(makeLatheProfile(miniStudProfile, segRadial));
    const miniClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.024 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));

    for (let r = 0; r < L.studRows; r++) {
      const sz = studStartZ + r * L.pitch;
      const mStud = makeMesh(`mini_brick_stud_${r}`, miniStudGeo, matMini);
      mStud.position.set(miniColX, L.deckTopY + L.miniH - 0.016 * S, sz);
      animGroup.add(mStud);

      const mClip = makeMesh(`mini_brick_latch_${r === 0 ? 'b' : 'f'}`, miniClipGeo, matMetal);
      mClip.position.set(miniColX, L.deckTopY + L.miniH * 0.48, (r === 0 ? -1 : 1) * (L.miniD * 0.5 + 0.006 * S));
      animGroup.add(mClip);
    }
    miniStudGeo.dispose();
    miniClipGeo.dispose();
    miniBrickGroup = miniBody;
  }

  // 10. Sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.brickD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.brickW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.brickW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_brick_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (miniBrickGroup) {
    addAutoCollider(miniBrickGroup, {
      name: 'col_mini_top_brick',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}