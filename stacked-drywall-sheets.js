// Asset: stacked_drywall_sheets | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stacked_drywall_sheets',
  name: 'Stacked Drywall Sheets',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['construction', 'drywall', 'gypsum', 'building_material', 'jobsite', 'prop', 'warehouse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of top drywall sheet for stacking additional materials or props',
    slot_1: 'Left upper deck surface for placing jobsite tools or buckets',
    slot_2: 'Right upper deck surface for placing tape rolls, fasteners, or small supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'standard_regular',
      options: ['standard_regular', 'moisture_greenboard', 'fire_rated_type_x']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheetCount: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 6,
      max: 16,
      step: 2
    },
    sheetLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.40,
      step: 0.10
    },
    hasJobsiteTools: {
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
      label: 'Standard Jobsite Bundle',
      values: { colorway: 'standard_regular', accentColor: '', sheetCount: 10, sheetLength: 2.10, hasJobsiteTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Stack',
      values: { colorway: 'standard_regular', accentColor: '', sheetCount: 6, sheetLength: 1.60, hasJobsiteTools: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Fire-Rated Pallet',
      values: { colorway: 'fire_rated_type_x', accentColor: '', sheetCount: 16, sheetLength: 2.40, hasJobsiteTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Greenboard',
      values: { colorway: 'moisture_greenboard', accentColor: '#FF9E2C', sheetCount: 12, sheetLength: 2.10, hasJobsiteTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Moisture-Resistant Pack',
      values: { colorway: 'moisture_greenboard', accentColor: '#00E5FF', sheetCount: 8, sheetLength: 1.90, hasJobsiteTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pallet_cement_bags',
    'stacked_lumber_planks',
    'construction_sawhorse',
    'drywall_mud_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['standard_regular', 'moisture_greenboard', 'fire_rated_type_x'], 'standard_regular');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheetCount = clampInt(options.sheetCount, 6, 16, 10);
  const sheetLength = clamp(options.sheetLength, 1.60, 2.40, 2.10);
  const hasJobsiteTools = options.hasJobsiteTools !== undefined ? Boolean(options.hasJobsiteTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheetCount, sheetLength, hasJobsiteTools, nightMode, scale: scaleVal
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
    standard_regular: {
      paper: '#D9D6CE',
      gypsum: '#EFECE4',
      tape: '#2F6FD6',
      wood: '#A67446',
      bucket: '#2F6FD6',
      handle: '#E6A835',
      beacon: '#FF9E2C',
      code: 'STD 1/2" REGULAR'
    },
    moisture_greenboard: {
      paper: '#9DC4A0',
      gypsum: '#E7EFE7',
      tape: '#2E6F40',
      wood: '#8E5B34',
      bucket: '#3B8C5A',
      handle: '#D4A24C',
      beacon: '#FF9E2C',
      code: 'MR 1/2" GREENBOARD'
    },
    fire_rated_type_x: {
      paper: '#DEC7C3',
      gypsum: '#F2EAE8',
      tape: '#C93B4B',
      wood: '#734B2B',
      bucket: '#C93B4B',
      handle: '#E6B84C',
      beacon: '#FF9E2C',
      code: 'TYPE X 5/8" FIRE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.standard_regular;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const sheetLen = sheetLength * S;
  const sheetD = 1.12 * S;
  const sheetH = 0.032 * S;
  const skidH = 0.092 * S;
  const skidW = 0.115 * S;
  const skidD = sheetD * 0.96;
  const stackH = sheetCount * sheetH;
  const stackTopY = skidH + stackH;
  const strapCount = sheetLength >= 2.0 ? 3 : 2;
  const rBucketBot = 0.128 * S;
  const rBucketTop = 0.148 * S;
  const bucketH = 0.31 * S;
  const rTapeOuter = 0.072 * S;
  const rTapeInner = 0.038 * S;
  const rBeacon = 0.036 * S;
  const L = strictLayout({
    S, sheetCount, sheetLen, sheetD, sheetH, skidH, skidW, skidD,
    stackH, stackTopY, strapCount, rBucketBot, rBucketTop, bucketH,
    rTapeOuter, rTapeInner, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matPaper = makeMat('mat_drywall_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.82, metalness: 0.02, microKind: 'cloth', weathering: 'subtle'
  });
  const matGypsum = makeMat('mat_drywall_gypsum', 'stone_mineral', {
    color: pal.gypsum, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matTape = makeMat('mat_drywall_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.48, metalness: 0.04
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_strap_steel', 'metal_hardware', {
    color: '#464F5B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBlade = makeMat('mat_tool_blade', 'metal_hardware', {
    color: '#BCC7D4', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBucket = makeMat('mat_mud_bucket', 'cloth_accent', {
    color: pal.bucket, roughness: 0.42, metalness: 0.05
  });
  const matBucketLid = makeMat('mat_mud_bucket_lid', 'secondary_trim', {
    color: '#F3EFE6', roughness: 0.44, metalness: 0.04
  });
  const matGrip = makeMat('mat_tool_grip', 'secondary_trim', {
    color: pal.handle, roughness: 0.56, metalness: 0.04, microKind: 'rubber'
  });
  const matPlacard = makeMat('mat_shipping_placard', 'primary_surface', {
    color: '#EFEAD8', roughness: 0.72, metalness: 0.02
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.standard_regular;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_drywall_paper) matByName.mat_drywall_paper.color.set(p.paper);
    if (matByName.mat_drywall_gypsum) matByName.mat_drywall_gypsum.color.set(p.gypsum);
    if (matByName.mat_drywall_tape) matByName.mat_drywall_tape.color.set(p.tape);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_mud_bucket) matByName.mat_mud_bucket.color.set(p.bucket);
    if (matByName.mat_tool_grip) matByName.mat_tool_grip.color.set(p.handle);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.35);
    }
  });

  const skidXs = [-L.sheetLen * 0.38, 0, L.sheetLen * 0.38];
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.010 * S, 1, smoothVal);
  const skidBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH * 0.42, 0.055 * S, 0.008 * S, 1, 2.8));
  const nailGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);

  for (const [idx, sx] of skidXs.entries()) {
    const skid = markNamedPart(makeMesh(`dunnage_skid_${idx + 1}`, skidGeo, matWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    skid.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const endBlock = makeMesh(`dunnage_end_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, skidBlockGeo, matWood);
      endBlock.position.set(sx, L.skidH * 0.24, sz * (L.skidD * 0.5 - 0.032 * S));
      animGroup.add(endBlock);

      const nail = makeMesh(`dunnage_nail_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, nailGeo, matSteel, false);
      nail.rotation.x = Math.PI * 0.5;
      nail.position.set(sx, L.skidH * 0.24, sz * (L.skidD * 0.5 + 0.002 * S));
      animGroup.add(nail);
    }
  }
  skidGeo.dispose();
  skidBlockGeo.dispose();
  nailGeo.dispose();

  const sheetGeo = makeRoundedBox(L.sheetLen, L.sheetH, L.sheetD, 0.0055 * S, 1, 2.6);
  const coreTrimGeo = makeRoundedBox(L.sheetLen + 0.006 * S, L.sheetH * 0.52, L.sheetD - 0.024 * S, 0.003 * S, 1, 2.8);
  let topSheetMesh = null;

  for (let i = 0; i < L.sheetCount; i++) {
    const isTop = i === L.sheetCount - 1;
    const jitterX = isTop ? 0 : (rand() - 0.5) * 0.012 * S;
    const jitterZ = isTop ? 0 : (rand() - 0.5) * 0.010 * S;
    const jitterYaw = isTop ? 0 : (rand() - 0.5) * 0.008;
    const yCenter = L.skidH + (i + 0.5) * L.sheetH;

    const sheet = makeMesh(`drywall_sheet_${i + 1}`, sheetGeo, matPaper);
    sheet.position.set(jitterX, yCenter, jitterZ);
    sheet.rotation.y = jitterYaw;
    if (isTop) {
      topSheetMesh = markNamedPart(sheet);
    }
    animGroup.add(sheet);

    if (i % 2 === 0) {
      const coreBand = makeMesh(`gypsum_core_edge_${i + 1}`, coreTrimGeo, matGypsum, false);
      coreBand.position.set(jitterX, yCenter, jitterZ);
      coreBand.rotation.y = jitterYaw;
      animGroup.add(coreBand);
    }
  }
  sheetGeo.dispose();
  coreTrimGeo.dispose();

  const pairCount = Math.floor(L.sheetCount / 2);
  const endTapeGeo = makeRoundedBox(0.014 * S, L.sheetH * 1.82, L.sheetD * 0.94, 0.004 * S, 1, 2.8);
  for (let p = 0; p < pairCount; p++) {
    const py = L.skidH + (p * 2 + 1.0) * L.sheetH;
    for (const sx of [-1, 1]) {
      const tapeBand = makeMesh(`end_tape_${sx > 0 ? 'r' : 'l'}_${p + 1}`, endTapeGeo, matTape, false);
      tapeBand.position.set(sx * (L.sheetLen * 0.5 + 0.006 * S), py, 0);
      animGroup.add(tapeBand);
    }
  }
  endTapeGeo.dispose();

  const strapXs = L.strapCount === 3
    ? [-L.sheetLen * 0.34, 0, L.sheetLen * 0.34]
    : [-L.sheetLen * 0.28, L.sheetLen * 0.28];

  const yBotS = L.skidH - 0.006 * S;
  const yTopS = L.stackTopY + 0.010 * S;
  const zFrontS = L.sheetD * 0.5 + 0.010 * S;
  const zBackS = -zFrontS;
  const ch = 0.028 * S;
  const strapPts = [
    [0, yBotS, zBackS + ch],
    [0, yBotS, zFrontS - ch],
    [0, yBotS + ch, zFrontS],
    [0, yTopS - ch, zFrontS],
    [0, yTopS, zFrontS - ch],
    [0, yTopS, zBackS + ch],
    [0, yTopS - ch, zBackS],
    [0, yBotS + ch, zBackS]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0052 * S, 28, 8, {
    closed: true, profile: 'strap', aspect: 3.4, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.068 * S, 0.004 * S, 1, 3.0));
  const guardPts = [
    [-0.052 * S, 0.012 * S],
    [0.012 * S, 0.012 * S],
    [0.012 * S, -0.052 * S],
    [0, -0.052 * S],
    [0, 0],
    [-0.052 * S, 0]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.072 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));

  for (const [sIdx, sx] of strapXs.entries()) {
    const strap = markNamedPart(makeMesh(`tension_strap_${sIdx + 1}`, strapGeo, matSteel));
    strap.position.set(sx, 0, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`strap_buckle_${sIdx + 1}`, buckleGeo, matBlade);
    buckle.position.set(sx, yTopS + 0.006 * S, 0.06 * S * (sIdx % 2 === 0 ? 1 : -1));
    animGroup.add(buckle);

    const guardF = makeMesh(`corner_guard_f_${sIdx + 1}`, guardGeo, matSteel);
    guardF.position.set(sx, L.stackTopY + 0.002 * S, L.sheetD * 0.5 + 0.002 * S);
    animGroup.add(guardF);

    const guardB = makeMesh(`corner_guard_b_${sIdx + 1}`, guardGeo, matSteel);
    guardB.position.set(sx, L.stackTopY + 0.002 * S, -L.sheetD * 0.5 - 0.002 * S);
    guardB.rotation.y = Math.PI;
    animGroup.add(guardB);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  guardGeo.dispose();

  const placardGeo = makeRoundedBox(0.24 * S, 0.145 * S, 0.012 * S, 0.004 * S, 1, 2.8);
  const placardMesh = markNamedPart(makeMesh('shipping_placard', placardGeo, matPlacard));
  placardMesh.position.set(L.sheetLen * 0.16, L.skidH + L.stackH * 0.52, L.sheetD * 0.5 + 0.009 * S);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_drywall_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(44, 52, 64, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);

    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(18, 16, w - 36, 36);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`GYPSUM BOARD  •  ${pal.code}`, w * 0.5, 34, w - 56);

    ctx2d.fillStyle = '#2E3540';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('1220 x 2440 MM   ASTM C1396', w * 0.5, h * 0.56, w - 64);

    ctx2d.strokeStyle = 'rgba(46, 53, 64, 0.45)';
    ctx2d.lineWidth = 2;
    for (let x = 60; x < w - 50; x += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 42);
      ctx2d.lineTo(x, h - 22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('KEEP DRY  •  STORE FLAT ON DUNNAGE', w * 0.5, h - 54, w - 64);
  }, { width: 512, height: 224, roughness: 0.78, metalness: 0.02 });

  if (topSheetMesh) {
    mountSurfaceDecal('drywall_top_stencil', topSheetMesh, matTopStencil, [L.sheetLen * 0.42, L.sheetD * 0.36], {
      face: '+y',
      offsetUV: [0.06 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matPlacardDecal = makeCanvasDecal('mat_shipping_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #DW-408  •  KEEP DRY', w * 0.5, 17, w - 16);

    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText(`QTY: ${sheetCount} SHEETS`, w * 0.5, 58, w - 20);

    for (let bx = 26; bx < w - 26; bx += 7) {
      const bw = (bx % 3 === 0) ? 4 : 2;
      ctx2d.fillRect(bx, 78, bw, 34);
    }
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });

  mountSurfaceDecal('shipping_placard_label', placardMesh, matPlacardDecal, [0.21 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasJobsiteTools) {
    const bx = -L.sheetLen * 0.28;
    const bz = -L.sheetD * 0.14;
    const bucketPts = [
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH - 0.026 * S],
      [L.rBucketTop + 0.011 * S, L.bucketH - 0.022 * S],
      [L.rBucketTop + 0.011 * S, L.bucketH - 0.004 * S],
      [L.rBucketTop, L.bucketH],
      [0, L.bucketH]
    ];
    const bucketGeo = makeLatheProfile(bucketPts, 18);
    const bucketMesh = markNamedPart(makeMesh('joint_compound_bucket', bucketGeo, matBucket));
    bucketMesh.position.set(bx, L.stackTopY, bz);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const lidPts = [
      [0, 0],
      [L.rBucketTop + 0.014 * S, 0],
      [L.rBucketTop + 0.014 * S, 0.024 * S],
      [L.rBucketTop - 0.006 * S, 0.030 * S],
      [L.rBucketTop - 0.018 * S, 0.022 * S],
      [0, 0.022 * S]
    ];
    const lidGeo = makeLatheProfile(lidPts, 18);
    const lidMesh = makeMesh('mud_bucket_lid', lidGeo, matBucketLid);
    lidMesh.position.set(bx, L.stackTopY + L.bucketH - 0.006 * S, bz);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const bailPts = [
      [-L.rBucketTop - 0.006 * S, L.bucketH * 0.84, 0],
      [-L.rBucketTop * 0.72, L.bucketH * 0.66, L.rBucketTop * 0.92],
      [0, L.bucketH * 0.58, L.rBucketTop * 1.12],
      [L.rBucketTop * 0.72, L.bucketH * 0.66, L.rBucketTop * 0.92],
      [L.rBucketTop + 0.006 * S, L.bucketH * 0.84, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.005 * S, 16, 6);
    const bailMesh = makeMesh('mud_bucket_bail', bailGeo, matBlade);
    bailMesh.position.set(bx, L.stackTopY, bz);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const bailGripGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.2);
    const bailGrip = makeMesh('mud_bucket_grip', bailGripGeo, matGrip);
    bailGrip.position.set(bx, L.stackTopY + L.bucketH * 0.58, bz + L.rBucketTop * 1.12);
    animGroup.add(bailGrip);
    bailGripGeo.dispose();

    const knifeX = -L.sheetLen * 0.06;
    const knifeZ = L.sheetD * 0.22;
    const bladePts = [
      [-0.085 * S, -0.055 * S],
      [0.085 * S, -0.055 * S],
      [0.042 * S, 0.058 * S],
      [-0.042 * S, 0.058 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.006 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const knifeBlade = markNamedPart(makeMesh('taping_knife_blade', bladeGeo, matBlade));
    knifeBlade.position.set(knifeX, L.stackTopY + 0.004 * S, knifeZ);
    knifeBlade.rotation.y = 0.42;
    animGroup.add(knifeBlade);
    bladeGeo.dispose();

    const gripGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.125 * S, 0.009 * S, 1, 2.3);
    const knifeGrip = makeMesh('taping_knife_grip', gripGeo, matGrip);
    knifeGrip.position.set(knifeX + Math.sin(0.42) * 0.098 * S, L.stackTopY + 0.012 * S, knifeZ + Math.cos(0.42) * 0.098 * S);
    knifeGrip.rotation.y = 0.42;
    animGroup.add(knifeGrip);
    gripGeo.dispose();

    const tapeRollPts = [
      [0, 0],
      [L.rTapeOuter, 0],
      [L.rTapeOuter, 0.056 * S],
      [L.rTapeInner, 0.056 * S],
      [L.rTapeInner, 0.012 * S],
      [0, 0.012 * S]
    ];
    const tapeRollGeo = makeLatheProfile(tapeRollPts, 18);
    const tapeRoll = markNamedPart(makeMesh('joint_tape_roll', tapeRollGeo, matBucketLid));
    tapeRoll.position.set(L.sheetLen * 0.26, L.stackTopY, -L.sheetD * 0.16);
    animGroup.add(tapeRoll);
    tapeRollGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0.005 * S], [0.005 * S, 0.005 * S], [0.005 * S, -0.024 * S], [0, -0.024 * S], [0, 0], [-0.024 * S, 0]],
      L.sheetLen * 0.34, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    for (const [bIdx, bzOff] of [[1, 0.032 * S], [2, 0.072 * S]]) {
      const bead = makeMesh(`metal_corner_bead_${bIdx}`, beadGeo, matBlade);
      bead.position.set(L.sheetLen * 0.24, L.stackTopY + 0.024 * S, L.sheetD * 0.24 + bzOff);
      bead.rotation.y = -0.08 + bIdx * 0.05;
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const beaconX = L.sheetLen * 0.42;
    const beaconZ = L.sheetD * 0.38;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.095 * S, 0.010 * S, 1, 2.6));
    const beaconBase = markNamedPart(makeMesh('work_beacon_base', beaconBaseGeo, matSteel));
    beaconBase.position.set(beaconX, L.stackTopY + 0.018 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensPts = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.92, 0.058 * S],
      [L.rBeacon * 0.56, 0.082 * S],
      [0, 0.086 * S]
    ];
    const beaconLensGeo = makeLatheProfile(beaconLensPts, 14);
    const beaconLens = markNamedPart(makeMesh('work_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, L.stackTopY + 0.032 * S, beaconZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.006 * S, 0.005 * S, 6, 14);
    const cageRing = makeMesh('work_beacon_cage', cageRingGeo, matSteel, false);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(beaconX, L.stackTopY + 0.078 * S, beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.sheetLen * 0.28, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.sheetLen * 0.28, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drywall_stack',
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