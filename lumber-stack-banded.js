// Asset: lumber_stack_banded | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted kiln-dried timber planks on forklift skids with tensioned steel banding, corner guards, tally tag, and optional weather tarp.

export const meta = {
  id: 'lumber_stack_banded',
  name: 'Banded Lumber Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['lumber', 'wood', 'timber', 'stack', 'banded', 'crafting', 'resource', 'construction', 'warehouse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the banded lumber bundle for stacking crates, tools, or additional bundles',
    slot_1: 'Front-left top corner mount for a work lantern, clipboard, or small prop',
    slot_2: 'Front-right top corner mount for a tool pouch or resource pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_fresh',
      options: ['pine_fresh', 'cedar_kiln', 'dark_oak_yard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.95,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTarpAndChocks: {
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
      label: 'Kiln Pine Bundle',
      values: { colorway: 'pine_fresh', accentColor: '', stackLength: 1.45, tierCount: 4, hasTarpAndChocks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unwrapped Stack',
      values: { colorway: 'cedar_kiln', accentColor: '', stackLength: 1.05, tierCount: 3, hasTarpAndChocks: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Timber Freight',
      values: { colorway: 'dark_oak_yard', accentColor: '', stackLength: 1.95, tierCount: 6, hasTarpAndChocks: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Yard Beacon Stack',
      values: { colorway: 'dark_oak_yard', accentColor: '#FF9E2C', stackLength: 1.55, tierCount: 5, hasTarpAndChocks: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low Cedar Deck',
      values: { colorway: 'cedar_kiln', accentColor: '#00E5FF', stackLength: 1.75, tierCount: 3, hasTarpAndChocks: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'timber_sawhorse_bench',
    'banded_brick_pallet',
    'industrial_tool_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_fresh', 'cedar_kiln', 'dark_oak_yard'], 'pine_fresh');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackLength = clamp(options.stackLength, 1.05, 1.95, 1.45);
  const tierCount = clampInt(options.tierCount, 3, 6, 4);
  const hasTarpAndChocks = options.hasTarpAndChocks !== undefined ? Boolean(options.hasTarpAndChocks) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackLength, tierCount, hasTarpAndChocks, nightMode, scale: scaleVal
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
    pine_fresh:    { woodA: '#C89B62', woodB: '#B18049', woodSkid: '#8B5E34', steel: '#363E48', buckle: '#B8C4D0', guard: '#E6A82E', tarp: '#385C7A', beacon: '#FF9E2C' },
    cedar_kiln:    { woodA: '#A8623D', woodB: '#8E4E2E', woodSkid: '#6B3B24', steel: '#3A3E45', buckle: '#C2B299', guard: '#D45A32', tarp: '#4A5D46', beacon: '#FF9E2C' },
    dark_oak_yard: { woodA: '#7B5436', woodB: '#664329', woodSkid: '#4E3320', steel: '#2D333B', buckle: '#AEB8C4', guard: '#D4A24C', tarp: '#3D4856', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_fresh;
  const guardHex = resolveHex(accentColor, pal.guard);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plankLen = stackLength * S;
  const cols = 4;
  const plankW = 0.165 * S;
  const plankGapZ = 0.012 * S;
  const stackD = cols * plankW + (cols - 1) * plankGapZ;
  const plankH = 0.082 * S;
  const stickerH = 0.018 * S;
  const skidH = 0.074 * S;
  const skidW = 0.112 * S;
  const skidD = stackD + 0.044 * S;
  const stackBotY = skidH - 0.004 * S;
  const tierPitchY = plankH + stickerH;
  const stackH = tierCount * plankH + (tierCount - 1) * stickerH;
  const stackTopY = stackBotY + stackH;
  const skidOffsetX = plankLen * 0.36;
  const strapOffsetX = plankLen * 0.21;
  const strapW = 0.036 * S;
  const strapThick = 0.008 * S;
  const tarpTopOffset = hasTarpAndChocks ? 0.022 * S : 0.008 * S;

  const L = strictLayout({
    S, plankLen, cols, plankW, plankGapZ, stackD, plankH, stickerH,
    skidH, skidW, skidD, stackBotY, tierPitchY, stackH, stackTopY,
    skidOffsetX, strapOffsetX, strapW, strapThick, tarpTopOffset
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWoodA = makeMat('mat_lumber_wood_a', 'wood_natural', {
    color: pal.woodA, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodB = makeMat('mat_lumber_wood_b', 'wood_natural', {
    color: pal.woodB, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodSkid = makeMat('mat_lumber_skid', 'wood_natural', {
    color: pal.woodSkid, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matSteel = makeMat('mat_strap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBuckle = makeMat('mat_strap_buckle', 'metal_hardware', {
    color: pal.buckle, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGuard = makeMat('mat_corner_guard', 'secondary_trim', {
    color: guardHex, roughness: 0.42, metalness: 0.06
  });
  const matTarp = makeMat('mat_weather_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_yard_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_fresh;
    const gHex = rHex(applied.accentColor, p.guard);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_lumber_wood_a) matByName.mat_lumber_wood_a.color.set(p.woodA);
    if (matByName.mat_lumber_wood_b) matByName.mat_lumber_wood_b.color.set(p.woodB);
    if (matByName.mat_lumber_skid) matByName.mat_lumber_skid.color.set(p.woodSkid);
    if (matByName.mat_strap_steel) matByName.mat_strap_steel.color.set(p.steel);
    if (matByName.mat_strap_buckle) matByName.mat_strap_buckle.color.set(p.buckle);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(gHex);
    if (matByName.mat_weather_tarp) matByName.mat_weather_tarp.color.set(p.tarp);
    if (matByName.mat_yard_beacon) {
      matByName.mat_yard_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_yard_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_yard_beacon, bHex, 1.35);
    }
  });

  // 1. Bottom Forklift Skids (resting cleanly on y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smoothVal));
  const skidXs = stackLength >= 1.40 ? [-L.skidOffsetX, 0, L.skidOffsetX] : [-L.skidOffsetX, L.skidOffsetX];
  for (const [si, sx] of skidXs.entries()) {
    const skid = makeMesh(`lumber_skid_${si + 1}`, skidGeo, matWoodSkid);
    skid.position.set(sx, L.skidH * 0.5, 0);
    if (si === 0) markNamedPart(skid);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Stacked Timber Planks & Kiln-Drying Spacer Stickers
  const plankGeoBase = makeRoundedBox(L.plankLen, L.plankH, L.plankW, 0.009 * S, 1, smoothVal);
  const plankGeoLong = makeRoundedBox(L.plankLen + 0.036 * S, L.plankH, L.plankW, 0.009 * S, 1, smoothVal);
  const plankGeoShort = makeRoundedBox(L.plankLen - 0.032 * S, L.plankH, L.plankW, 0.009 * S, 1, smoothVal);
  const stickerGeo = makeRoundedBox(0.036 * S, L.stickerH + 0.008 * S, L.stackD - 0.024 * S, 0.004 * S, 1, 2.4);

  let frontHeroPlank = null;
  let rightHeroPlank = null;
  const frontRowIdx = L.cols - 1;
  const midTierIdx = Math.floor(tierCount * 0.5);

  for (let t = 0; t < tierCount; t++) {
    const yCenter = L.stackBotY + t * L.tierPitchY + L.plankH * 0.5;
    for (let c = 0; c < L.cols; c++) {
      const zCenter = -L.stackD * 0.5 + L.plankW * 0.5 + c * (L.plankW + L.plankGapZ);
      const variant = (t * 5 + c * 3) % 3;
      const geo = variant === 0 ? plankGeoBase : (variant === 1 ? plankGeoLong : plankGeoShort);
      const mat = ((t + c) % 2 === 0) ? matWoodA : matWoodB;
      const plank = makeMesh(`lumber_plank_t${t + 1}_c${c + 1}`, geo, mat);
      const xShift = (rand() - 0.5) * 0.022 * S;
      plank.position.set(xShift, yCenter, zCenter);
      if (t === 0 && c === frontRowIdx) markNamedPart(plank);
      if (t === midTierIdx && c === frontRowIdx) frontHeroPlank = plank;
      if (t === midTierIdx && c === 1) rightHeroPlank = plank;
      animGroup.add(plank);
    }

    if (t < tierCount - 1) {
      const stickY = L.stackBotY + (t + 1) * L.plankH + t * L.stickerH + L.stickerH * 0.5;
      for (const [ki, kx] of [-L.skidOffsetX * 0.92, 0, L.skidOffsetX * 0.92].entries()) {
        const stick = makeMesh(`lumber_sticker_t${t + 1}_${ki + 1}`, stickerGeo, matWoodSkid);
        stick.position.set(kx, stickY, 0);
        animGroup.add(stick);
      }
    }
  }
  plankGeoBase.dispose();
  plankGeoLong.dispose();
  plankGeoShort.dispose();
  stickerGeo.dispose();

  // 3. Tensioned Steel Banding Straps, Corner Protectors & Crimped Buckles
  const strapHalfZ = L.stackD * 0.5 + 0.008 * S;
  const strapBotY = L.stackBotY - 0.005 * S;
  const strapTopY = L.stackTopY + (hasTarpAndChocks ? 0.018 * S : 0.008 * S);
  const strapLoopPts = [
    [0, strapBotY, -strapHalfZ],
    [0, strapBotY, 0],
    [0, strapBotY, strapHalfZ],
    [0, (strapBotY + strapTopY) * 0.5, strapHalfZ],
    [0, strapTopY, strapHalfZ],
    [0, strapTopY, 0],
    [0, strapTopY, -strapHalfZ],
    [0, (strapBotY + strapTopY) * 0.5, -strapHalfZ]
  ];
  const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    strapLoopPts,
    L.strapThick * 0.5,
    24,
    6,
    { closed: true, profile: 'strap', aspect: L.strapW / L.strapThick, widthHint: [1, 0, 0] }
  ));

  const cgArm = 0.064 * S;
  const cgThick = 0.014 * S;
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0],
      [cgArm, 0],
      [cgArm, cgThick],
      [cgThick, cgThick],
      [cgThick, cgArm],
      [0, cgArm]
    ],
    L.strapW + 0.022 * S,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW + 0.016 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  const strapXs = [-L.strapOffsetX, L.strapOffsetX];
  for (const [bi, bx] of strapXs.entries()) {
    const strap = makeMesh(`steel_band_${bi + 1}`, strapGeo, matSteel);
    strap.position.set(bx, 0, 0);
    if (bi === 0) markNamedPart(strap);
    animGroup.add(strap);

    // 4 L-shaped safety corner protectors per strap
    const corners = [
      { tag: 'ft', y: strapTopY + 0.008 * S, z: strapHalfZ + 0.008 * S, rx: Math.PI },
      { tag: 'bt', y: strapTopY + 0.008 * S, z: -strapHalfZ - 0.008 * S, rx: -Math.PI * 0.5 },
      { tag: 'fb', y: strapBotY - 0.008 * S, z: strapHalfZ + 0.008 * S, rx: Math.PI * 0.5 },
      { tag: 'bb', y: strapBotY - 0.008 * S, z: -strapHalfZ - 0.008 * S, rx: 0 }
    ];
    for (const c of corners) {
      const cg = makeMesh(`corner_guard_${bi + 1}_${c.tag}`, cornerGuardGeo, matGuard);
      cg.position.set(bx, c.y, c.z);
      cg.rotation.x = c.rx;
      if (bi === 0 && c.tag === 'ft') markNamedPart(cg);
      animGroup.add(cg);
    }

    // Front (+Z) and Back (-Z) crimped tension buckles with rivets
    const buckleY = L.stackBotY + L.stackH * 0.54;
    for (const sz of [1, -1]) {
      const bTag = sz > 0 ? 'f' : 'b';
      const buckle = makeMesh(`strap_buckle_${bi + 1}_${bTag}`, buckleGeo, matBuckle);
      buckle.position.set(bx, buckleY, sz * (strapHalfZ + 0.008 * S));
      if (bi === 0 && sz > 0) markNamedPart(buckle);
      animGroup.add(buckle);

      for (const ry of [-0.018 * S, 0.018 * S]) {
        const riv = makeMesh(`buckle_rivet_${bi + 1}_${bTag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
        riv.position.set(bx, buckleY + ry, sz * (strapHalfZ + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();
  cornerGuardGeo.dispose();
  buckleGeo.dispose();

  // 4. Front-Right Clip-On Yard Beacon (Localized Day/Night Emissive Focal Accent)
  const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const beaconBody = markNamedPart(makeMesh('yard_beacon_housing', beaconBodyGeo, matSteel));
  beaconBody.position.set(L.strapOffsetX, L.stackBotY + L.stackH * 0.76, strapHalfZ + 0.018 * S);
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.2);
  const beaconLens = markNamedPart(makeMesh('yard_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(L.strapOffsetX, L.stackBotY + L.stackH * 0.76, strapHalfZ + 0.032 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 5. Shipping Tally Plaque & End-Grain Lumber Stamp Decals
  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const tagBoard = markNamedPart(makeMesh('lumber_tally_plaque', tagBoardGeo, matWoodA));
  tagBoard.position.set(-L.strapOffsetX * 0.12, L.stackBotY + L.stackH * 0.56, strapHalfZ + 0.008 * S);
  tagBoard.rotation.z = 0.035;
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  const matTallyDecal = makeCanvasDecal('mat_lumber_tally_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KILN DRIED · GRADE A1', w * 0.5, 36, w - 40);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LOT #408-TIMBER', w * 0.5, 72, w - 40);
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(36 + i * 10, 86, bw, 24);
    }
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('lumber_tally_label', tagBoard, matTallyDecal, [0.21 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (rightHeroPlank) {
    const matStampDecal = makeCanvasDecal('mat_end_grain_stamp', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2514';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3B2514';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('KD-15', w * 0.5, h * 0.58, w * 0.72);
    }, { width: 128, height: 128, roughness: 0.72, metalness: 0.0, clipCircle: true });
    mountSurfaceDecal('lumber_end_stamp', rightHeroPlank, matStampDecal, [0.068 * S, 0.068 * S], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Optional Structure: Folded Weatherproof Top Tarp, Tie-Downs & Skid End Chocks
  if (hasTarpAndChocks) {
    const tarpW = L.plankLen * 0.74;
    const tarpD = L.stackD + 0.036 * S;
    const tarpTopGeo = makeSubdividedSheet(tarpW, tarpD, 0.012 * S, {
      segX: 10, segY: 8, pleatAmp: 0.006 * S, pleatCount: 4, centered: true
    });
    const tarpTop = markNamedPart(makeMesh('lumber_weather_tarp_top', tarpTopGeo, matTarp));
    tarpTop.rotation.x = Math.PI * 0.5;
    tarpTop.position.set(-L.plankLen * 0.05, L.stackTopY + 0.010 * S, 0);
    animGroup.add(tarpTop);
    tarpTopGeo.dispose();

    const flapH = Math.min(L.stackH * 0.42, 0.19 * S);
    const flapGeo = makeSubdividedSheet(tarpW, flapH, 0.010 * S, {
      segX: 8, segY: 5, pleatAmp: 0.007 * S, pleatCount: 4, curveZ: 0.012 * S, centered: false
    });
    for (const sz of [1, -1]) {
      const flap = makeMesh(`lumber_tarp_flap_${sz > 0 ? 'f' : 'b'}`, flapGeo, matTarp);
      flap.position.set(-L.plankLen * 0.05, L.stackTopY + 0.012 * S, sz * (L.stackD * 0.5 + 0.014 * S));
      if (sz < 0) flap.rotation.y = Math.PI;
      animGroup.add(flap);

      // Grommets and tie-down cords anchoring tarp flap corners to outer skids
      for (const sx of [-1, 1]) {
        const gx = -L.plankLen * 0.05 + sx * (tarpW * 0.44);
        const gy = L.stackTopY + 0.012 * S - flapH * 0.84;
        const gz = sz * (L.stackD * 0.5 + 0.020 * S);
        const grom = makeMesh(`tarp_grommet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBuckle);
        grom.position.set(gx, gy, gz);
        animGroup.add(grom);

        const cord = makeStrutBetween(
          `tarp_tie_cord_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
          [gx, gy, gz],
          [sx * L.skidOffsetX, L.skidH * 0.55, sz * (L.skidD * 0.48)],
          0.005 * S,
          matSteel,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
        if (sz > 0 && sx > 0) markNamedPart(cord);
      }
    }
    flapGeo.dispose();

    // Beveled wooden wheel-style dunnage chocks wedged against outer skids
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.068 * S, 0], [0.014 * S, 0.052 * S], [0, 0.052 * S]],
      0.088 * S,
      0.005 * S,
      { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const chock = makeMesh(`skid_chock_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWoodB);
        chock.position.set(sx * L.skidOffsetX, 0, sz * (L.skidD * 0.5 - 0.006 * S));
        if (sz < 0) chock.rotation.y = Math.PI;
        if (sx > 0 && sz > 0) markNamedPart(chock);
        animGroup.add(chock);
      }
    }
    chockGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Sockets & Analytical Physics Collider
  const topSocketY = L.stackTopY + L.tarpTopOffset;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.plankLen * 0.28, topSocketY, L.stackD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.plankLen * 0.28, topSocketY, L.stackD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_lumber_stack',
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