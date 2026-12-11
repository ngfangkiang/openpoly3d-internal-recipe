// Asset: giant_toy_building_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Vinyl Chibi Playroom Obstacle
export const meta = {
  id: 'giant_toy_building_block',
  name: 'Giant Toy Building Block',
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
  affordances: ['placeable_floor', 'stackable_top', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['toy', 'block', 'brick', 'minigame', 'obstacle', 'playroom', 'casual', 'giant'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Open top stud deck for stacking another giant toy block or small prop',
    slot_1: 'Front-left stud anchor for attaching mini toy accessories or powerups',
    slot_2: 'Rear-left stud anchor for attaching mini flags or collectible tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'sunny_yellow', 'ocean_blue', 'mint_pastel']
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
    hasMiniTopper: {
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
      label: 'Classic 2x4 Toy Block',
      values: { colorway: 'classic_red', accentColor: '', studCols: 4, hasMiniTopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2x2 Cube Brick',
      values: { colorway: 'sunny_yellow', accentColor: '', studCols: 2, hasMiniTopper: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo 2x4 Play Brick',
      values: { colorway: 'ocean_blue', accentColor: '', studCols: 4, hasMiniTopper: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Arcade Glow Block',
      values: { colorway: 'ocean_blue', accentColor: '#00E5FF', studCols: 3, hasMiniTopper: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean 2x3 Pastel Brick',
      values: { colorway: 'mint_pastel', accentColor: '#FF9E2C', studCols: 3, hasMiniTopper: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_toy_alphabet_cube',
    'toy_block_arch_bridge',
    'bouncy_spring_bumper_pad',
    'mini_stacking_ring_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'sunny_yellow', 'ocean_blue', 'mint_pastel'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const studCols = clampInt(options.studCols, 2, 4, 4);
  const hasMiniTopper = options.hasMiniTopper !== undefined ? Boolean(options.hasMiniTopper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, studCols, hasMiniTopper, nightMode, scale: scaleVal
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
    classic_red:  { primary: '#D93B48', trim: '#FFF5E1', topper: '#F4B83A', rubber: '#3A424E', metal: '#C6D0DA', glow: '#00E5FF' },
    sunny_yellow: { primary: '#F2B830', trim: '#FFF7E8', topper: '#2F76D8', rubber: '#3D444F', metal: '#D4A24C', glow: '#FF3B6B' },
    ocean_blue:   { primary: '#2F6FD6', trim: '#EEF6FC', topper: '#F26444', rubber: '#2F3742', metal: '#B8C4D0', glow: '#00E5FF' },
    mint_pastel:  { primary: '#49B882', trim: '#FFF8EB', topper: '#FF7D8C', rubber: '#47515C', metal: '#D8B25C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const studPitch = 0.42 * S;
  const studRows = 2;
  const brickW = studCols * studPitch + 0.14 * S;
  const brickD = studRows * studPitch + 0.14 * S;
  const skirtH = 0.085 * S;
  const bodyH = 0.64 * S;
  const bodyCenterY = skirtH + bodyH * 0.5 - 0.015 * S;
  const bodyTopY = skirtH + bodyH - 0.015 * S;
  const deckTrimH = 0.028 * S;
  const deckTopY = bodyTopY + 0.014 * S;
  const rStud = 0.132 * S;
  const studH = 0.148 * S;
  const rRingTube = 0.014 * S;
  const topperW = 0.41 * S;
  const topperD = studPitch + 0.36 * S;
  const topperH = 0.31 * S;
  const topperBaseY = deckTopY + studH * 0.52;
  const rMiniStud = 0.108 * S;
  const miniStudH = 0.112 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, studCols, studRows, studPitch, brickW, brickD, skirtH, bodyH,
    bodyCenterY, bodyTopY, deckTrimH, deckTopY, rStud, studH, rRingTube,
    topperW, topperD, topperH, topperBaseY, rMiniStud, miniStudH, smooth, hasMiniTopper
  });

  const matPrimary = makeMat('mat_block_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm', weathering: 'none'
  });
  const matTrim = makeMat('mat_block_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.02, aoMode: 'warm', weathering: 'none'
  });
  const matTopper = makeMat('mat_block_topper', 'primary_surface', {
    color: pal.topper, roughness: 0.34, metalness: 0.04,
    clearcoat: 0.38, clearcoatRoughness: 0.20, aoMode: 'warm', weathering: 'none'
  });
  const matRubber = makeMat('mat_block_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matMetal = makeMat('mat_block_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_block_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_primary) matByName.mat_block_primary.color.set(p.primary);
    if (matByName.mat_block_trim) matByName.mat_block_trim.color.set(p.trim);
    if (matByName.mat_block_topper) matByName.mat_block_topper.color.set(p.topper);
    if (matByName.mat_block_rubber) matByName.mat_block_rubber.color.set(p.rubber);
    if (matByName.mat_block_metal) matByName.mat_block_metal.color.set(p.metal);
    if (matByName.mat_block_glow) {
      matByName.mat_block_glow.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_block_glow, gHex, 1.35);
    }
  });

  const blockGroup = makeGroup('block_main_group');
  animGroup.add(blockGroup);

  const skirtGeo = makeRoundedBox(L.brickW - 0.036 * S, L.skirtH, L.brickD - 0.036 * S, 0.022 * S, 2, L.smooth);
  const skirtMesh = markNamedPart(makeMesh('brick_base_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  blockGroup.add(skirtMesh);
  skirtGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW, L.bodyH, L.brickD, 0.042 * S, 2, L.smooth));
  const bodyMesh = markNamedPart(makeMesh('brick_body_main', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  blockGroup.add(bodyMesh);
  bodyGeo.dispose();

  const deckGeo = makeRoundedBox(L.brickW - 0.056 * S, L.deckTrimH, L.brickD - 0.056 * S, 0.016 * S, 1, L.smooth);
  const deckMesh = markNamedPart(makeMesh('brick_top_deck_trim', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckTopY - L.deckTrimH * 0.5, 0);
  blockGroup.add(deckMesh);
  deckGeo.dispose();

  const frontRecessW = Math.min(L.brickW - 0.24 * S, 1.18 * S);
  const frontRecessH = L.bodyH * 0.52;
  const panelD = 0.044 * S;
  const recessDepth = 0.022 * S;

  const frontBayGeo = makeRecessedPanel(frontRecessW, frontRecessH, panelD, 0.038 * S, recessDepth, 0.010 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('brick_front_recess', frontBayGeo, matTrim));
  frontBay.position.set(0, L.bodyCenterY, L.brickD * 0.5 + 0.014 * S);
  blockGroup.add(frontBay);
  frontBayGeo.dispose();

  const backBayGeo = makeRecessedPanel(frontRecessW, frontRecessH, panelD, 0.038 * S, recessDepth, 0.010 * S, { upAxis: '-z' });
  const backBay = markNamedPart(makeMesh('brick_back_recess', backBayGeo, matTrim));
  backBay.position.set(0, L.bodyCenterY, -(L.brickD * 0.5 + 0.014 * S));
  blockGroup.add(backBay);
  backBayGeo.dispose();

  const plateW = frontRecessW - 0.11 * S;
  const plateH = frontRecessH - 0.11 * S;
  const plateGeo = makeRoundedBox(plateW, plateH, 0.022 * S, 0.008 * S, 1, 2.4);
  const frontPlate = markNamedPart(makeMesh('brick_front_nameplate', plateGeo, matPrimary));
  frontPlate.position.set(0, L.bodyCenterY, L.brickD * 0.5 + 0.020 * S);
  blockGroup.add(frontPlate);

  const backPlate = markNamedPart(makeMesh('brick_back_nameplate', plateGeo, matRubber));
  backPlate.position.set(0, L.bodyCenterY, -(L.brickD * 0.5 + 0.020 * S));
  blockGroup.add(backPlate);
  plateGeo.dispose();

  const sideBayGeoL = makeRecessedPanel(panelD, L.bodyH * 0.44, L.brickD * 0.54, 0.036 * S, recessDepth, 0.010 * S, { upAxis: '+x' });
  const sideBayL = markNamedPart(makeMesh('brick_side_recess_l', sideBayGeoL, matTrim));
  sideBayL.position.set(L.brickW * 0.5 + 0.014 * S, L.bodyCenterY, 0);
  blockGroup.add(sideBayL);
  sideBayGeoL.dispose();

  const sideBayGeoR = makeRecessedPanel(panelD, L.bodyH * 0.44, L.brickD * 0.54, 0.036 * S, recessDepth, 0.010 * S, { upAxis: '-x' });
  const sideBayR = markNamedPart(makeMesh('brick_side_recess_r', sideBayGeoR, matTrim));
  sideBayR.position.set(-(L.brickW * 0.5 + 0.014 * S), L.bodyCenterY, 0);
  blockGroup.add(sideBayR);
  sideBayGeoR.dispose();

  const gripBarGeo = makeRoundedBox(0.026 * S, 0.044 * S, L.brickD * 0.34, 0.010 * S, 1, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`brick_side_grip_${tag}`, gripBarGeo, matMetal);
    grip.position.set(sx * (L.brickW * 0.5 + 0.024 * S), L.bodyCenterY, 0);
    blockGroup.add(grip);
  }
  gripBarGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.bodyH - 0.068 * S, 0.088 * S, 0.024 * S, 1, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const bx = sx * (L.brickW * 0.5 - 0.026 * S);
      const bz = sz * (L.brickD * 0.5 - 0.026 * S);
      const bumper = makeMesh(`brick_bumper_${sxTag}_${szTag}`, bumperGeo, matRubber);
      bumper.position.set(bx, L.bodyCenterY, bz);
      blockGroup.add(bumper);

      const rivetTop = makeMesh(`brick_rivet_top_${sxTag}_${szTag}`, rivetGeo, matMetal);
      rivetTop.position.set(sx * (L.brickW * 0.5 - 0.018 * S), L.bodyCenterY + L.bodyH * 0.30, sz * (L.brickD * 0.5 + 0.014 * S));
      blockGroup.add(rivetTop);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_block_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F3742';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D93B48';
    ctx2d.fillRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF8EB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`PLAY 2x${studCols}`, w * 0.5, h * 0.5, w - 72);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.06, transparent: false });

  mountSurfaceDecal('brick_front_badge', frontPlate, matFrontDecal, [plateW * 0.86, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: blockGroup
  });

  const matBackDecal = makeCanvasDecal('mat_block_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F3742';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`SERIES 0${studCols} · SAFE`, w * 0.5, h * 0.38, w - 52);
    ctx2d.fillStyle = '#EEF6FC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STACKABLE BLOCK', w * 0.5, h * 0.70, w - 52);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

  mountSurfaceDecal('brick_back_spec_decal', backPlate, matBackDecal, [plateW * 0.86, plateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: blockGroup
  });

  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rStud * 1.06, -0.018 * S],
    [L.rStud * 1.06, 0.012 * S],
    [L.rStud, 0.026 * S],
    [L.rStud, L.studH - 0.024 * S],
    [L.rStud * 0.90, L.studH],
    [L.rStud * 0.62, L.studH],
    [L.rStud * 0.54, L.studH - 0.008 * S],
    [0, L.studH - 0.008 * S]
  ], 16));

  const ringGeo = new THREE.TorusGeometry(L.rStud + 0.004 * S, L.rRingTube, 8, 16);
  const startX = -((L.studCols - 1) * L.studPitch) * 0.5;
  const startZ = -((L.studRows - 1) * L.studPitch) * 0.5;

  for (let c = 0; c < L.studCols; c++) {
    for (let r = 0; r < L.studRows; r++) {
      const sx = startX + c * L.studPitch;
      const sz = startZ + r * L.studPitch;
      const stud = makeMesh(`brick_stud_${c + 1}_${r + 1}`, studGeo, matPrimary);
      stud.position.set(sx, L.deckTopY, sz);
      blockGroup.add(stud);

      const isCornerRing = (c === 0 || c === L.studCols - 1);
      const ring = makeMesh(`brick_stud_ring_${c + 1}_${r + 1}`, ringGeo, isCornerRing ? matGlow : matTrim, false);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(sx, L.deckTopY + L.rRingTube * 0.72, sz);
      blockGroup.add(ring);
    }
  }
  studGeo.dispose();
  ringGeo.dispose();

  let topperGroup = null;
  if (L.hasMiniTopper) {
    topperGroup = makeGroup('mini_topper_group');
    const topperX = startX + (L.studCols - 1) * L.studPitch;
    topperGroup.position.set(topperX, L.topperBaseY, 0);
    animGroup.add(topperGroup);

    const topperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topperW, L.topperH, L.topperD, 0.032 * S, 2, L.smooth));
    const topperBody = markNamedPart(makeMesh('mini_topper_body', topperBodyGeo, matTopper));
    topperBody.position.set(0, L.topperH * 0.5, 0);
    topperGroup.add(topperBody);
    topperBodyGeo.dispose();

    const topperRimGeo = makeRoundedBox(L.topperW + 0.016 * S, 0.032 * S, L.topperD + 0.016 * S, 0.010 * S, 1, 2.4);
    const topperRim = makeMesh('mini_topper_rim', topperRimGeo, matTrim);
    topperRim.position.set(0, 0.022 * S, 0);
    topperGroup.add(topperRim);
    topperRimGeo.dispose();

    const miniStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [L.rMiniStud * 1.05, -0.014 * S],
      [L.rMiniStud, 0.018 * S],
      [L.rMiniStud, L.miniStudH - 0.018 * S],
      [L.rMiniStud * 0.88, L.miniStudH],
      [0, L.miniStudH]
    ], 14));
    for (let r = 0; r < 2; r++) {
      const ms = makeMesh(`mini_topper_stud_${r + 1}`, miniStudGeo, matTopper);
      ms.position.set(0, L.topperH, startZ + r * L.studPitch);
      topperGroup.add(ms);
    }
    miniStudGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rad = i % 2 === 0 ? 0.068 * S : 0.032 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.005 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const starEmblem = markNamedPart(makeMesh('mini_topper_star_emblem', starGeo, matGlow, false));
    starEmblem.position.set(0, L.topperH * 0.54, L.topperD * 0.5 + 0.008 * S);
    topperGroup.add(starEmblem);
    starGeo.dispose();
  }

  const stackX = L.hasMiniTopper ? startX + ((L.studCols - 2) * L.studPitch) * 0.5 : 0;
  addSocket('top_stack', animGroup, [stackX, L.deckTopY + L.studH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [startX, L.deckTopY + L.studH, startZ + L.studPitch], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [startX, L.deckTopY + L.studH, startZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(blockGroup, {
    name: 'col_block_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (topperGroup) {
    addAutoCollider(topperGroup, {
      name: 'col_block_topper',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}