// Asset: brick_pallet_wrapped | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized construction brick pallet with alternating bond courses, tensioned shrink-wrap, PET strapping, and site marker.

export const meta = {
  id: 'brick_pallet_wrapped',
  name: 'Wrapped Brick Pallet',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'resource_stockpile', 'customizable_colorway'],
  sceneTags: ['construction', 'brick', 'pallet', 'masonry', 'warehouse', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of brick pallet for stacking tools, mortar buckets, or secondary crates',
    slot_1: 'Front forklift entry face for handling tools or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_clay',
      options: ['terracotta_clay', 'cinder_concrete', 'sandstone_buff']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 3,
      max: 8,
      step: 1
    },
    hasShrinkWrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrapping: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wrapped Clay Brick Pallet',
      values: { colorway: 'terracotta_clay', accentColor: '', stackTiers: 6, hasShrinkWrap: true, hasStrapping: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Half-Stack Unwrapped Pallet',
      values: { colorway: 'cinder_concrete', accentColor: '', stackTiers: 3, hasShrinkWrap: false, hasStrapping: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Wrapped Masonry Load',
      values: { colorway: 'sandstone_buff', accentColor: '', stackTiers: 8, hasShrinkWrap: true, hasStrapping: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Marked Pallet',
      values: { colorway: 'terracotta_clay', accentColor: '#FF9E2C', stackTiers: 5, hasShrinkWrap: true, hasStrapping: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Unstrapped Cinder Stack',
      values: { colorway: 'cinder_concrete', accentColor: '#00E5FF', stackTiers: 7, hasShrinkWrap: false, hasStrapping: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cement_bag_stack',
    'wooden_cargo_pallet',
    'construction_hazard_cone',
    'masonry_mortar_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_clay', 'cinder_concrete', 'sandstone_buff'], 'terracotta_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 3, 8, 6);
  const hasShrinkWrap = options.hasShrinkWrap !== undefined ? Boolean(options.hasShrinkWrap) : true;
  const hasStrapping = options.hasStrapping !== undefined ? Boolean(options.hasStrapping) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackTiers, hasShrinkWrap, hasStrapping, nightMode, scale: scaleVal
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
    terracotta_clay: {
      brickA: '#B55239', brickB: '#9E432D', wood: '#9C6B3F', woodDark: '#744D2B',
      guard: '#C9A576', strap: '#2F6FD6', steel: '#B8C4D0', beacon: '#FF9E2C'
    },
    cinder_concrete: {
      brickA: '#7A828E', brickB: '#666E79', wood: '#94673E', woodDark: '#6B4828',
      guard: '#C2A074', strap: '#E09F24', steel: '#B4C0CC', beacon: '#00E5FF'
    },
    sandstone_buff: {
      brickA: '#D2AE7E', brickB: '#BA9465', wood: '#8F6038', woodDark: '#674324',
      guard: '#B99364', strap: '#3B8C5A', steel: '#BCC7D3', beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_clay;
  const strapHex = resolveHex(accentColor, pal.strap);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palletW = 1.18 * S;
  const palletD = 0.98 * S;
  const boardT = 0.022 * S;
  const blockH = 0.082 * S;
  const bearerH = 0.022 * S;
  const palletH = boardT + blockH + bearerH + boardT;
  const stackW = 1.00 * S;
  const stackD = 0.82 * S;
  const brickH = 0.102 * S;
  const brickGap = 0.008 * S;
  const brickShort = 0.162 * S;
  const stackH = stackTiers * brickH;
  const stackTopY = palletH + stackH;
  const wrapClear = 0.020 * S;
  const outerHalfW = stackW * 0.5 + (hasShrinkWrap ? wrapClear : 0.006 * S);
  const outerHalfD = stackD * 0.5 + (hasShrinkWrap ? wrapClear : 0.006 * S);
  const capThick = hasShrinkWrap ? 0.016 * S : 0;
  const totalTopY = stackTopY + capThick + (hasShrinkWrap ? 0.006 * S : 0);
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.60, 2.40);

  const L = strictLayout({
    S, palletW, palletD, boardT, blockH, bearerH, palletH,
    stackW, stackD, brickH, brickGap, brickShort, stackH, stackTopY,
    wrapClear, outerHalfW, outerHalfD, capThick, totalTopY, smoothness,
    stackTiers, hasShrinkWrap, hasStrapping
  });

  const matBrickA = makeMat('mat_brick_primary', 'stone_mineral', {
    color: pal.brickA, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrickB = makeMat('mat_brick_alt', 'stone_mineral', {
    color: pal.brickB, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matGuard = makeMat('mat_edge_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cork', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_band', 'cloth_accent', {
    color: strapHex, roughness: 0.36, metalness: 0.08
  });
  const matSteel = makeMat('mat_steel_clip', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWrap = makeMat('mat_shrink_wrap', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.30, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6, transparentLayer: 'outer'
  });
  const matLabelCard = makeMat('mat_label_card', 'primary_surface', {
    color: '#F2EEE6', roughness: 0.56, metalness: 0.02
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_clay;
    const sHex = rHex(applied.accentColor, p.strap);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brickA);
    if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickB);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_edge_guard) matByName.mat_edge_guard.color.set(p.guard);
    if (matByName.mat_strap_band) matByName.mat_strap_band.color.set(sHex);
    if (matByName.mat_steel_clip) matByName.mat_steel_clip.color.set(p.steel);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_glow, bHex, 0.15);
      setNightEmissive(matByName.mat_beacon_glow, bHex, 1.45);
    }
  });

  // 1. Timber Pallet Base (4-way forklift entry)
  const runnerW = 0.125 * S;
  const runnerX = L.palletW * 0.5 - runnerW * 0.5 - 0.015 * S;
  const runnerGeo = makeRoundedBox(runnerW, L.boardT, L.palletD, 0.005 * S, 1, L.smoothness);
  for (const [idx, rx] of [-runnerX, 0, runnerX].entries()) {
    const runner = makeMesh(`pallet_runner_${idx + 1}`, runnerGeo, matWoodDark);
    runner.position.set(rx, L.boardT * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const blockW = 0.112 * S;
  const blockD = 0.112 * S;
  const blockZ = L.palletD * 0.5 - blockD * 0.5 - 0.022 * S;
  const blockGeo = makeRoundedBox(blockW, L.blockH + 0.008 * S, blockD, 0.006 * S, 1, L.smoothness);
  let frontCenterBlock = null;
  let rearCenterBlock = null;
  for (const [xi, bx] of [-runnerX, 0, runnerX].entries()) {
    for (const [zi, bz] of [-blockZ, 0, blockZ].entries()) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodDark);
      blk.position.set(bx, L.boardT + L.blockH * 0.5, bz);
      animGroup.add(blk);
      if (xi === 1 && zi === 2) frontCenterBlock = blk;
      if (xi === 1 && zi === 0) rearCenterBlock = blk;
    }
  }
  blockGeo.dispose();

  const bearerGeo = makeRoundedBox(L.palletW - 0.014 * S, L.bearerH + 0.006 * S, 0.116 * S, 0.005 * S, 1, L.smoothness);
  for (const [zi, bz] of [-blockZ, 0, blockZ].entries()) {
    const bearer = makeMesh(`pallet_bearer_${zi + 1}`, bearerGeo, matWood);
    bearer.position.set(0, L.boardT + L.blockH + L.bearerH * 0.5, bz);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  const slatCount = 7;
  const slatD = 0.105 * S;
  const slatSpanZ = L.palletD - slatD;
  const slatGeo = makeRoundedBox(L.palletW, L.boardT, slatD, 0.005 * S, 1, L.smoothness);
  const topDeckY = L.palletH - L.boardT * 0.5;
  for (let i = 0; i < slatCount; i++) {
    const u = i / (slatCount - 1);
    const sz = -slatSpanZ * 0.5 + u * slatSpanZ;
    const slat = makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, topDeckY, sz);
    if (i === 0) markNamedPart(slat);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rNail = 0.0065 * S;
  const nailGeo = new THREE.CylinderGeometry(rNail, rNail * 0.8, 0.006 * S, 6);
  for (const [xi, nx] of [-runnerX, 0, runnerX].entries()) {
    for (const [zi, nz] of [-blockZ, blockZ].entries()) {
      const nail = makeMesh(`pallet_nail_${xi + 1}_${zi + 1}`, nailGeo, matSteel, false);
      nail.position.set(nx, L.palletH + 0.001 * S, nz);
      animGroup.add(nail);
    }
  }
  nailGeo.dispose();

  const matPalletStamp = makeCanvasDecal('mat_pallet_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B10';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 14, w - 20, h - 28);
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EPAL', w * 0.5, h * 0.39, w - 32);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HT-15', w * 0.5, h * 0.72, w - 32);
  }, { width: 128, height: 96, roughness: 0.82, metalness: 0.0 });
  if (frontCenterBlock) {
    mountSurfaceDecal('pallet_stamp_front', frontCenterBlock, matPalletStamp, [0.088 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  if (rearCenterBlock) {
    mountSurfaceDecal('pallet_stamp_rear', rearCenterBlock, matPalletStamp, [0.088 * S, 0.062 * S], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // 2. Interlocking Stacked Brick Courses + Inner Masonry Core
  const innerCoreW = L.stackW - 2 * L.brickShort - 0.016 * S;
  const innerCoreD = L.stackD - 2 * L.brickShort - 0.016 * S;
  const innerCoreH = Math.max(L.brickH, L.stackH - L.brickH * 0.65);
  const coreGeo = makeRoundedBox(innerCoreW, innerCoreH, innerCoreD, 0.010 * S, 1, L.smoothness);
  const coreMesh = markNamedPart(makeMesh('brick_stack_core', coreGeo, matBrickB));
  coreMesh.position.set(0, L.palletH + innerCoreH * 0.5 - 0.004 * S, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const bLongX = (L.stackW - 2 * L.brickGap) / 3;
  const bSideZ = (L.stackD - 2 * L.brickShort - 3 * L.brickGap) / 2;
  const bLongZ = (L.stackD - 2 * L.brickGap) / 3;
  const bMidX = (L.stackW - 2 * L.brickShort - 3 * L.brickGap) / 2;
  const bVisualH = L.brickH - 0.004 * S;

  const geoEvenFront = makeRoundedBox(bLongX, bVisualH, L.brickShort, 0.009 * S, 1, L.smoothness);
  const geoEvenSide = makeRoundedBox(L.brickShort, bVisualH, bSideZ, 0.009 * S, 1, L.smoothness);
  const geoOddSide = makeRoundedBox(L.brickShort, bVisualH, bLongZ, 0.009 * S, 1, L.smoothness);
  const geoOddFront = makeRoundedBox(bMidX, bVisualH, L.brickShort, 0.009 * S, 1, L.smoothness);

  for (let tier = 0; tier < L.stackTiers; tier++) {
    const cy = L.palletH + (tier + 0.5) * L.brickH - 0.002 * S;
    const isEven = tier % 2 === 0;
    let bIdx = 0;

    if (isEven) {
      for (const sz of [-1, 1]) {
        const zPos = sz * (L.stackD * 0.5 - L.brickShort * 0.5);
        for (let i = 0; i < 3; i++) {
          const xPos = -L.stackW * 0.5 + bLongX * 0.5 + i * (bLongX + L.brickGap);
          const matUse = (tier + i + (sz > 0 ? 1 : 0)) % 2 === 0 ? matBrickA : matBrickB;
          const b = makeMesh(`brick_t${tier + 1}_${++bIdx}`, geoEvenFront, matUse);
          b.position.set(xPos, cy, zPos + (rand() - 0.5) * 0.004 * S);
          b.rotation.y = (rand() - 0.5) * 0.022;
          animGroup.add(b);
        }
      }
      for (const sx of [-1, 1]) {
        const xPos = sx * (L.stackW * 0.5 - L.brickShort * 0.5);
        for (let j = 0; j < 2; j++) {
          const zPos = -bSideZ * 0.5 - L.brickGap * 0.5 + j * (bSideZ + L.brickGap);
          const matUse = (tier + j + (sx > 0 ? 0 : 1)) % 2 === 0 ? matBrickA : matBrickB;
          const b = makeMesh(`brick_t${tier + 1}_${++bIdx}`, geoEvenSide, matUse);
          b.position.set(xPos + (rand() - 0.5) * 0.004 * S, cy, zPos);
          b.rotation.y = (rand() - 0.5) * 0.022;
          animGroup.add(b);
        }
      }
    } else {
      for (const sx of [-1, 1]) {
        const xPos = sx * (L.stackW * 0.5 - L.brickShort * 0.5);
        for (let j = 0; j < 3; j++) {
          const zPos = -L.stackD * 0.5 + bLongZ * 0.5 + j * (bLongZ + L.brickGap);
          const matUse = (tier + j + (sx > 0 ? 1 : 0)) % 2 === 0 ? matBrickA : matBrickB;
          const b = makeMesh(`brick_t${tier + 1}_${++bIdx}`, geoOddSide, matUse);
          b.position.set(xPos + (rand() - 0.5) * 0.004 * S, cy, zPos);
          b.rotation.y = (rand() - 0.5) * 0.022;
          animGroup.add(b);
        }
      }
      for (const sz of [-1, 1]) {
        const zPos = sz * (L.stackD * 0.5 - L.brickShort * 0.5);
        for (let i = 0; i < 2; i++) {
          const xPos = -bMidX * 0.5 - L.brickGap * 0.5 + i * (bMidX + L.brickGap);
          const matUse = (tier + i + (sz > 0 ? 0 : 1)) % 2 === 0 ? matBrickA : matBrickB;
          const b = makeMesh(`brick_t${tier + 1}_${++bIdx}`, geoOddFront, matUse);
          b.position.set(xPos, cy, zPos + (rand() - 0.5) * 0.004 * S);
          b.rotation.y = (rand() - 0.5) * 0.022;
          animGroup.add(b);
        }
      }
    }
  }

  // Top-course interior fill bricks for crisp top-down view
  const topFillW = (innerCoreW - L.brickGap) * 0.5;
  const topFillD = (innerCoreD - L.brickGap) * 0.5;
  const geoTopFill = makeRoundedBox(topFillW, bVisualH, topFillD, 0.009 * S, 1, L.smoothness);
  const topCourseY = L.palletH + (L.stackTiers - 0.5) * L.brickH - 0.002 * S;
  for (const [xi, sx] of [-1, 1].entries()) {
    for (const [zi, sz] of [-1, 1].entries()) {
      const tf = makeMesh(`brick_top_infill_${xi + 1}_${zi + 1}`, geoTopFill, (xi + zi) % 2 === 0 ? matBrickA : matBrickB);
      tf.position.set(sx * (topFillW * 0.5 + L.brickGap * 0.5), topCourseY, sz * (topFillD * 0.5 + L.brickGap * 0.5));
      animGroup.add(tf);
    }
  }
  geoTopFill.dispose();

  // Asymmetric loose spare bricks on top when unwrapped
  if (!L.hasShrinkWrap) {
    const loose1 = makeMesh('brick_loose_top_1', geoEvenFront, matBrickA);
    loose1.position.set(-L.stackW * 0.22, L.stackTopY + bVisualH * 0.5 - 0.003 * S, L.stackD * 0.14);
    loose1.rotation.y = 0.28;
    animGroup.add(loose1);

    const loose2 = makeMesh('brick_loose_top_2', geoEvenFront, matBrickB);
    loose2.position.set(-L.stackW * 0.18, L.stackTopY + bVisualH * 1.5 - 0.006 * S, L.stackD * 0.10);
    loose2.rotation.y = -0.18;
    animGroup.add(loose2);
  }
  geoEvenFront.dispose();
  geoEvenSide.dispose();
  geoOddSide.dispose();
  geoOddFront.dispose();

  // 3. Corner Cardboard Edge Protectors + Tensioned Shrink-Wrap Film
  if (L.hasShrinkWrap) {
    const gArm = 0.068 * S;
    const gThick = 0.010 * S;
    const guardPts = [
      [0, 0], [gArm, 0], [gArm, gThick], [gThick, gThick], [gThick, gArm], [0, gArm]
    ];
    const guardH = L.stackH - 0.012 * S;
    const guardGeo = makeBeveledExtrude(guardPts, guardH, 0.003 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
    });
    const cornerAngles = [
      { sx: -1, sz: 1, ry: 0 },
      { sx: 1, sz: 1, ry: Math.PI * 0.5 },
      { sx: 1, sz: -1, ry: Math.PI },
      { sx: -1, sz: -1, ry: -Math.PI * 0.5 }
    ];
    for (const [ci, cfg] of cornerAngles.entries()) {
      const gMesh = makeMesh(`corner_guard_${ci + 1}`, guardGeo, matGuard);
      gMesh.position.set(
        cfg.sx * (L.stackW * 0.5 + 0.007 * S),
        L.palletH + L.stackH * 0.5,
        cfg.sz * (L.stackD * 0.5 + 0.007 * S)
      );
      gMesh.rotation.y = cfg.ry;
      animGroup.add(gMesh);
    }
    guardGeo.dispose();

    // Rounded-rectangle cross-section for tensioned polyethylene wrap
    const makeWrapRect = (hw, hd, cr) => {
      const pts = [];
      const corners = [
        [hw - cr, hd - cr, 0],
        [-(hw - cr), hd - cr, Math.PI * 0.5],
        [-(hw - cr), -(hd - cr), Math.PI],
        [hw - cr, -(hd - cr), Math.PI * 1.5]
      ];
      for (const [cx, cz, a0] of corners) {
        for (let k = 0; k <= 3; k++) {
          const ang = a0 + (k / 3) * Math.PI * 0.5;
          pts.push([cx + Math.cos(ang) * cr, cz + Math.sin(ang) * cr]);
        }
      }
      return pts;
    };

    const wrapProfile = makeWrapRect(L.outerHalfW, L.outerHalfD, 0.042 * S);
    const wrapBotY = L.palletH + 0.014 * S;
    const wrapTopY = L.stackTopY + 0.010 * S;
    const wrapPath = [
      [0, wrapBotY, 0],
      [0, wrapBotY + (wrapTopY - wrapBotY) * 0.25, 0],
      [0, wrapBotY + (wrapTopY - wrapBotY) * 0.50, 0],
      [0, wrapBotY + (wrapTopY - wrapBotY) * 0.75, 0],
      [0, wrapTopY, 0]
    ];
    const wrapStations = [
      { t: 0.00, profile: wrapProfile, scale: 0.992 },
      { t: 0.25, profile: wrapProfile, scale: 1.008 },
      { t: 0.50, profile: wrapProfile, scale: 0.995 },
      { t: 0.75, profile: wrapProfile, scale: 1.007 },
      { t: 1.00, profile: wrapProfile, scale: 0.990 }
    ];
    const wrapGeo = makeLoftSurface(wrapPath, wrapStations, {
      tubularSeg: 14, radialSeg: 16, closed: false,
      normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const wrapMesh = markNamedPart(makeMesh('pallet_shrink_wrap', wrapGeo, matWrap, false));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const capGeo = makeRoundedBox(
      L.outerHalfW * 2 - 0.012 * S, L.capThick, L.outerHalfD * 2 - 0.012 * S,
      0.007 * S, 1, L.smoothness
    );
    const capMesh = makeMesh('pallet_top_cap_sheet', capGeo, matWrap, false);
    capMesh.position.set(0, L.stackTopY + L.capThick * 0.5 + 0.002 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 4. PET Strapping Bands, Crimped Steel Seals, Shipping Label & Corner Site Beacon
  const strapClear = 0.011 * S;
  const sHalfW = L.outerHalfW + strapClear;
  const sHalfD = L.outerHalfD + strapClear;
  const sTopY = L.totalTopY + 0.008 * S;
  const sBotY = L.palletH - L.boardT - 0.006 * S;
  const rStrap = 0.009 * S;

  if (L.hasStrapping) {
    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.030 * S, 0.003 * S, 1, 2.8));

    for (const [si, sx] of [-L.stackW * 0.28, L.stackW * 0.28].entries()) {
      const loopPts = [
        [sx, sBotY, -sHalfD],
        [sx, sTopY, -sHalfD],
        [sx, sTopY, sHalfD],
        [sx, sBotY, sHalfD]
      ];
      const strapGeo = makeTaperedTube(loopPts, rStrap, 24, 6, {
        closed: true, profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0]
      });
      const strap = makeMesh(`pallet_strap_z_${si + 1}`, strapGeo, matStrap);
      if (si === 0) markNamedPart(strap);
      animGroup.add(strap);
      strapGeo.dispose();

      const seal = makeMesh(`pallet_strap_seal_z_${si + 1}`, sealGeo, matSteel);
      seal.position.set(sx, sTopY + 0.003 * S, sHalfD * 0.62);
      animGroup.add(seal);
    }

    for (const [si, sz] of [-L.stackD * 0.26, L.stackD * 0.26].entries()) {
      const loopPts = [
        [-sHalfW, sBotY, sz],
        [-sHalfW, sTopY + 0.005 * S, sz],
        [sHalfW, sTopY + 0.005 * S, sz],
        [sHalfW, sBotY, sz]
      ];
      const strapGeo = makeTaperedTube(loopPts, rStrap, 24, 6, {
        closed: true, profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1]
      });
      const strap = makeMesh(`pallet_strap_x_${si + 1}`, strapGeo, matStrap);
      animGroup.add(strap);
      strapGeo.dispose();

      const seal = makeMesh(`pallet_strap_seal_x_${si + 1}`, sealGeo, matSteel);
      seal.position.set(sHalfW * 0.64, sTopY + 0.008 * S, sz);
      seal.rotation.y = Math.PI * 0.5;
      animGroup.add(seal);
    }
    sealGeo.dispose();

    // Shipping manifest card & barcode decal on front (+Z) face
    const cardW = 0.24 * S;
    const cardH = 0.16 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, 0.008 * S, 0.003 * S, 1, 2.8);
    const cardMesh = markNamedPart(makeMesh('shipping_label_card', cardGeo, matLabelCard));
    cardMesh.position.set(
      0,
      L.palletH + Math.min(L.stackH * 0.66, L.stackH - cardH * 0.65),
      L.outerHalfD + 0.008 * S
    );
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const matShippingDecal = makeCanvasDecal('mat_shipping_manifest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(14, 14, w - 28, 36);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('MASONRY PALLET · CLASS A', 22, 39, w - 44);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('WT: 1,450 KG', 22, 82, w - 44);
      ctx2d.font = '18px monospace';
      ctx2d.fillText('LOT #BRK-0482 · KEEP DRY', 22, 108, w - 44);
      for (let bx = 22; bx < w - 28; bx += 8) {
        const bw = (bx * 7) % 5 === 0 ? 5 : 3;
        ctx2d.fillRect(bx, 122, bw, 46);
      }
    }, { width: 256, height: 184, roughness: 0.52, metalness: 0.0 });
    mountSurfaceDecal('shipping_label_decal', cardMesh, matShippingDecal, [cardW * 0.94, cardH * 0.92], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // Asymmetric clip-on site safety marker beacon (front-right upper corner)
  const beaconClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const beaconClip = markNamedPart(makeMesh('site_beacon_housing', beaconClipGeo, matSteel));
  beaconClip.position.set(
    L.outerHalfW - 0.055 * S,
    L.stackTopY - 0.055 * S,
    L.outerHalfD + 0.018 * S
  );
  animGroup.add(beaconClip);
  beaconClipGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1)));
  const beaconLens = makeMesh('site_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(
    L.outerHalfW - 0.055 * S,
    L.stackTopY - 0.048 * S,
    L.outerHalfD + 0.036 * S
  );
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 5. Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.palletH * 0.5, L.palletD * 0.5], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pallet_body',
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