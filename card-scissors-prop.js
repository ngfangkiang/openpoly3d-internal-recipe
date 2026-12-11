// Asset: card_scissors_prop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Articulated vinyl-chibi tabletop scissors mounted on a cutting-mat plinth with optional backdrop playing card.
// Rig: hinge_mechanism (lever_pivot + blade_r_pivot + core_pivot), zeroed rest pose, full-arc sweep clearance.

export const meta = {
  id: 'card_scissors_prop',
  name: 'Card Scissors Prop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['scissors', 'card', 'minigame', 'tabletop', 'craft', 'prop', 'casual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front cutting-mat stage slot for tokens, cards, or status VFX',
    top_stack: 'Plinth corner pad for stacking tabletop dice, tokens, or small props',
    slot_1: 'Front scissor blade tip anchor for snipping trail or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_red',
      options: ['arcade_red', 'royal_gold', 'cyber_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasBackdropCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Arcade Red Card Scissors',
      values: { colorway: 'arcade_red', accentColor: '', bladeLength: 0.54, hasBackdropCard: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Craft Shears',
      values: { colorway: 'cyber_mint', accentColor: '', bladeLength: 0.42, hasBackdropCard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Card Shears',
      values: { colorway: 'royal_gold', accentColor: '', bladeLength: 0.68, hasBackdropCard: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Mode',
      values: { colorway: 'cyber_mint', accentColor: '#00E5FF', bladeLength: 0.56, hasBackdropCard: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Gold Bench Shears',
      values: { colorway: 'royal_gold', accentColor: '#FF9E2C', bladeLength: 0.62, hasBackdropCard: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'card_rock_prop',
    'card_paper_prop',
    'tabletop_score_counter',
    'arcade_prize_token_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_red', 'royal_gold', 'cyber_mint'], 'arcade_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.42, 0.68, 0.54);
  const hasBackdropCard = options.hasBackdropCard !== undefined ? Boolean(options.hasBackdropCard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasBackdropCard, openAmount, nightMode, scale: scaleVal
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
    arcade_red: { plinth: '#2F5D50', handle: '#D93B48', steel: '#C2CEDB', brass: '#D8A64A', card: '#FFF6E5', cardInk: '#C93B4B', gem: '#FF9E2C' },
    royal_gold: { plinth: '#2E3B55', handle: '#2F6FD6', steel: '#CCD6E0', brass: '#E6B84C', card: '#FAF2E1', cardInk: '#2F4F8F', gem: '#FF3B6B' },
    cyber_mint: { plinth: '#283340', handle: '#2EB89A', steel: '#B9C8D8', brass: '#98A8B8', card: '#EEF5FB', cardInk: '#1F7A68', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_red;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.056 * S;
  const plinthD = 0.42 * S;
  const plinthTopY = footH + plinthH;
  const recessDepth = 0.014 * S;
  const matInsertH = 0.008 * S;
  const bladeLen = bladeLength * S;
  const bladeW = 0.064 * S;
  const bladeThick = 0.012 * S;
  const handleDropY = 0.24 * S;
  const handleOffX = 0.078 * S;
  const rLoopX = 0.056 * S;
  const rLoopY = 0.074 * S;
  const rLoopTube = 0.016 * S;
  const pivotY = plinthTopY + handleDropY + rLoopY + rLoopTube + 0.045 * S;
  const bladeZFront = 0.068 * S;
  const bladeZRear = 0.044 * S;
  const pinFrontZ = 0.088 * S;
  const standTopZ = 0.022 * S;
  const standZ = -0.028 * S;
  const cardZ = -0.125 * S;
  const cardW = 0.44 * S;
  const cardH = 0.66 * S;
  const cardThick = 0.022 * S;
  const openRad = openAmount * 0.48;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, recessDepth, matInsertH,
    bladeLen, bladeW, bladeThick, handleDropY, handleOffX, rLoopX, rLoopY, rLoopTube,
    pivotY, bladeZFront, bladeZRear, pinFrontZ, standTopZ, standZ,
    cardZ, cardW, cardH, cardThick, openRad, smooth, hasBackdropCard
  });

  const matPlinth = makeMat('mat_plinth_base', 'primary_surface', {
    color: pal.plinth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHandle = makeMat('mat_handle_vinyl', 'cloth_accent', {
    color: pal.handle, roughness: 0.38, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28
  });
  const matSteel = makeMat('mat_steel_blade', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCard = makeMat('mat_card_stock', 'wood_natural', {
    color: pal.card, roughness: 0.72, metalness: 0.02
  });
  const matGem = makeMat('mat_pivot_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_red;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_handle_vinyl) matByName.mat_handle_vinyl.color.set(p.handle);
    if (matByName.mat_steel_blade) matByName.mat_steel_blade.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
    if (matByName.mat_pivot_gem) {
      matByName.mat_pivot_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pivot_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_pivot_gem, gHex, 1.35);
    }
  });

  // 1. Cutting-Mat Plinth & Feet
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.044 * S, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('plinth_body', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const matInsertGeo = makeRoundedBox(L.plinthW - 0.096 * S, L.matInsertH, L.plinthD - 0.096 * S, 0.003 * S, 1, 2.4);
  const matInsert = makeMesh('plinth_mat_insert', matInsertGeo, matPlinth);
  matInsert.position.set(0, L.plinthTopY - L.recessDepth + L.matInsertH * 0.5, 0);
  animGroup.add(matInsert);
  matInsertGeo.dispose();

  const matCuttingGridDecal = makeCanvasDecal('mat_cutting_mat_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#244A40';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.42)';
    ctx2d.lineWidth = 2;
    const step = 32;
    for (let x = step; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUTTING STAGE', w * 0.5, h - 22, w - 48);
  }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02, transparent: false });

  mountSurfaceDecal('plinth_cutting_grid', matInsert, matCuttingGridDecal, [L.plinthW - 0.115 * S, L.plinthD - 0.115 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, L.smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH + 0.010 * S, 0.056 * S, 0.010 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const corner = makeMesh(`plinth_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.plinthTopY + 0.008 * S, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 2. Central Support Stand & Brass Fulcrum Axle
  const standBaseGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.064 * S, 0.016 * S],
    [0.044 * S, 0.032 * S],
    [0.032 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 16);
  const standBase = markNamedPart(makeMesh('stand_pedestal_base', standBaseGeo, matBrass));
  standBase.position.set(0, L.plinthTopY - 0.010 * S, L.standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const neckPts = [
    [0, L.plinthTopY + 0.022 * S, L.standZ],
    [0, L.plinthTopY + 0.14 * S, L.standZ - 0.016 * S],
    [0, L.pivotY - 0.11 * S, L.standZ - 0.008 * S],
    [0, L.pivotY, L.standTopZ - 0.008 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.024 * S, 0.019 * S, 0.017 * S, 0.020 * S], 14, 10, { capEnds: true });
  const standNeck = markNamedPart(makeMesh('stand_neck_strut', neckGeo, matSteel));
  animGroup.add(standNeck);
  neckGeo.dispose();

  const axleLen = L.pinFrontZ - (L.standTopZ - 0.016 * S);
  const axleGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.018 * S],
    [0.022 * S, 0.022 * S],
    [0.022 * S, axleLen - 0.014 * S],
    [0.030 * S, axleLen - 0.010 * S],
    [0.028 * S, axleLen],
    [0, axleLen]
  ], 16);
  const standAxle = markNamedPart(makeMesh('stand_pivot_boss', axleGeo, matBrass));
  standAxle.rotation.x = Math.PI * 0.5;
  standAxle.position.set(0, L.pivotY, L.standTopZ - 0.016 * S);
  animGroup.add(standAxle);
  axleGeo.dispose();

  // 3. Energy Core Focal Gem on Front Fulcrum
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pivotY, L.pinFrontZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.036 * S, 0.008 * S],
    [0.026 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const pivotBezel = makeMesh('pivot_cap_bezel', bezelGeo, matBrass);
  pivotBezel.rotation.x = Math.PI * 0.5;
  corePivot.add(pivotBezel);
  bezelGeo.dispose();

  const pivotGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const pivotGem = markNamedPart(makeMesh('pivot_core_gem', pivotGemGeo, matGem, false));
  pivotGem.position.set(0, 0, 0.012 * S);
  pivotGem.scale.set(1.0, 1.0, 0.68);
  corePivot.add(pivotGem);
  pivotGemGeo.dispose();

  // 4. Articulated Scissor Halves (Front = lever_pivot, Rear = blade_r_pivot)
  const buildHalf = (prefix, pivotName, zPos, sideSign, openAngle) => {
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.pivotY, zPos], {
      role: 'scissor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sideSign > 0 ? { z: [0, 34] } : { z: [-34, 0] },
      defaultOpenRatio: openAmount
    }));
    const offsetGrp = makeOffsetGroup(pivot, `${prefix}_open_offset`, { rot: [0, 0, openAngle] });

    // Blade profile: cutting edge near x = 0, curved spine on -sideSign * X
    const sp = -sideSign;
    const bladePts = [
      [sp * 0.008 * S, -0.075 * S],
      [sp * 0.034 * S, -0.055 * S],
      [sp * L.bladeW, 0.035 * S],
      [sp * (L.bladeW * 0.92), L.bladeLen * 0.42],
      [sp * (L.bladeW * 0.62), L.bladeLen * 0.78],
      [sp * 0.004 * S, L.bladeLen],
      [-sp * 0.007 * S, L.bladeLen * 0.94],
      [-sp * 0.010 * S, L.bladeLen * 0.35],
      [-sp * 0.012 * S, -0.065 * S]
    ];
    if (sp < 0) bladePts.reverse();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.0035 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh(`${prefix}_blade_steel`, bladeGeo, matSteel));
    offsetGrp.add(bladeMesh);
    bladeGeo.dispose();

    // Decorative brass spine ridge
    const ridgePts = [
      [sp * (L.bladeW * 0.62), 0.04 * S, sideSign * (L.bladeThick * 0.48)],
      [sp * (L.bladeW * 0.54), L.bladeLen * 0.44, sideSign * (L.bladeThick * 0.48)],
      [sp * (L.bladeW * 0.28), L.bladeLen * 0.76, sideSign * (L.bladeThick * 0.46)]
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, [0.0055 * S, 0.0045 * S, 0.0025 * S], 10, 6, { capEnds: true });
    const ridgeMesh = makeMesh(`${prefix}_blade_ridge`, ridgeGeo, matBrass);
    offsetGrp.add(ridgeMesh);
    ridgeGeo.dispose();

    // Curved steel tang shank descending into the vinyl handle on +sideSign * X
    const hx = sideSign * L.handleOffX;
    const hy = -L.handleDropY;
    const shankPts = [
      [0, -0.045 * S, 0],
      [sideSign * 0.022 * S, -0.105 * S, 0],
      [hx * 0.72, hy + L.rLoopY * 0.85, 0],
      [hx * 0.86, hy + L.rLoopY * 0.45, 0]
    ];
    const shankGeo = makeTaperedTube(shankPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S], 10, 8, { capEnds: true });
    const shankMesh = makeMesh(`${prefix}_handle_shank`, shankGeo, matSteel);
    offsetGrp.add(shankMesh);
    shankGeo.dispose();

    // Brass bolster collar bridging shank to glossy vinyl handle loop
    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.021 * S, 0],
      [0.023 * S, 0.014 * S],
      [0.018 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const collarMesh = makeMesh(`${prefix}_handle_collar`, collarGeo, matBrass);
    collarMesh.position.set(hx * 0.82, hy + L.rLoopY * 0.56, 0);
    collarMesh.rotation.z = sideSign * 0.28;
    offsetGrp.add(collarMesh);
    collarGeo.dispose();

    // Chunky glossy vinyl finger loop (closed oval tube)
    const loopPts = [];
    const loopSegs = 20;
    for (let i = 0; i < loopSegs; i++) {
      const a = (i / loopSegs) * Math.PI * 2;
      loopPts.push([
        hx + Math.cos(a) * L.rLoopX,
        hy + Math.sin(a) * L.rLoopY,
        0
      ]);
    }
    const loopGeo = makeTaperedTube(loopPts, L.rLoopTube, 24, 10, { closed: true });
    const loopMesh = markNamedPart(makeMesh(`${prefix}_handle_loop`, loopGeo, matHandle));
    offsetGrp.add(loopMesh);
    loopGeo.dispose();

    // Sculpted thumb rest spur on outer edge of handle loop
    const spurPts = [
      [hx + sideSign * (L.rLoopX * 0.88), hy - L.rLoopY * 0.35, 0],
      [hx + sideSign * (L.rLoopX + 0.032 * S), hy - L.rLoopY * 0.62, 0],
      [hx + sideSign * (L.rLoopX + 0.044 * S), hy - L.rLoopY * 0.86, 0]
    ];
    const spurGeo = makeTaperedTube(spurPts, [0.013 * S, 0.010 * S, 0.006 * S], 8, 8, { capEnds: true });
    const spurMesh = makeMesh(`${prefix}_handle_spur`, spurGeo, matHandle);
    offsetGrp.add(spurMesh);
    spurGeo.dispose();

    return { pivot, offsetGrp };
  };

  const frontHalf = buildHalf('front', 'lever_pivot', L.bladeZFront, 1, L.openRad);
  buildHalf('rear', 'blade_r_pivot', L.bladeZRear, -1, -L.openRad);

  // 5. Optional Backdrop Playing Card Assembly (structure knob)
  if (L.hasBackdropCard) {
    const holderW = L.cardW + 0.056 * S;
    const holderH = 0.044 * S;
    const holderD = L.cardThick + 0.036 * S;
    const holderGeo = makeRecessedPanel(holderW, holderH, holderD, 0.014 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
    const cardHolder = markNamedPart(makeMesh('card_holder_channel', holderGeo, matBrass));
    cardHolder.position.set(0, L.plinthTopY + holderH * 0.5 - 0.008 * S, L.cardZ);
    animGroup.add(cardHolder);
    holderGeo.dispose();

    const cardCenterY = L.plinthTopY + 0.016 * S + L.cardH * 0.5;
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.016 * S, 2, L.smooth);
    const cardSlab = markNamedPart(makeMesh('card_slab', cardGeo, matCard));
    cardSlab.position.set(0, cardCenterY, L.cardZ);
    animGroup.add(cardSlab);
    cardGeo.dispose();

    // 4 Brass Corner Brackets on Playing Card
    const cardBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.cardThick + 0.012 * S, 0.007 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const cb = makeMesh(`card_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cardBracketGeo, matBrass);
        cb.position.set(
          sx * (L.cardW * 0.5 - 0.016 * S),
          cardCenterY + sy * (L.cardH * 0.5 - 0.016 * S),
          L.cardZ
        );
        animGroup.add(cb);
      }
    }
    cardBracketGeo.dispose();

    // Top Card Crest Gem
    const crestBezelGeo = makeRoundedBox(0.072 * S, 0.036 * S, L.cardThick + 0.014 * S, 0.008 * S, 1, L.smooth);
    const crestBezel = makeMesh('card_top_bezel', crestBezelGeo, matBrass);
    crestBezel.position.set(0, cardCenterY + L.cardH * 0.5 + 0.006 * S, L.cardZ);
    animGroup.add(crestBezel);
    crestBezelGeo.dispose();

    const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const crestGem = makeMesh('card_top_gem', crestGemGeo, matGem, false);
    crestGem.position.set(0, cardCenterY + L.cardH * 0.5 + 0.012 * S, L.cardZ + L.cardThick * 0.5 + 0.008 * S);
    animGroup.add(crestGem);
    crestGemGeo.dispose();

    // Front Playing-Card Artwork Decal
    const matCardFrontDecal = makeCanvasDecal('mat_card_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.card;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.cardInk;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#D8A64A';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      // Corner indices
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('S', 34, 62, 48);
      ctx2d.textAlign = 'right';
      ctx2d.fillText('S', w - 34, h - 38, 48);

      // Center sunburst medallion
      ctx2d.fillStyle = 'rgba(216, 166, 74, 0.22)';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.46, 68, 0, Math.PI * 2);
      ctx2d.fill();

      // Stylized crossed blades icon
      ctx2d.strokeStyle = pal.cardInk;
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.34, h * 0.30);
      ctx2d.lineTo(w * 0.66, h * 0.60);
      ctx2d.moveTo(w * 0.66, h * 0.30);
      ctx2d.lineTo(w * 0.34, h * 0.60);
      ctx2d.stroke();

      // Bottom banner
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.fillRect(36, h - 98, w - 72, 42);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SCISSORS', w * 0.5, h - 69, w - 92);
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.04, transparent: false });

    mountSurfaceDecal('card_front_artwork', cardSlab, matCardFrontDecal, [L.cardW * 0.88, L.cardH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Back Playing-Card Ornate Pattern Decal
    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(16, 16, w - 32, h - 32);

      // Diamond lattice pattern
      ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.35)';
      ctx2d.lineWidth = 3;
      const step = 32;
      for (let y = 24; y < h - 24; y += step) {
        for (let x = 24; x < w - 24; x += step) {
          ctx2d.beginPath();
          ctx2d.moveTo(x + step * 0.5, y);
          ctx2d.lineTo(x + step, y + step * 0.5);
          ctx2d.lineTo(x + step * 0.5, y + step);
          ctx2d.lineTo(x, y + step * 0.5);
          ctx2d.closePath();
          ctx2d.stroke();
        }
      }

      // Center emblem
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 40, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.cardInk;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 26, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.06, transparent: false });

    mountSurfaceDecal('card_back_artwork', cardSlab, matCardBackDecal, [L.cardW * 0.88, L.cardH * 0.88], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.plinthTopY - 0.004 * S, 0.125 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.plinthW * 0.34, L.plinthTopY - 0.004 * S, 0.115 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', frontHalf.offsetGrp, [0, L.bladeLen, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_scissors_body',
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