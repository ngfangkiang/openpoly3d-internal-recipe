// Asset: stacked_cinder_blocks | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Cross-bonded hollow twin-core CMU cinder block stack on Euro timber pallet
// Features: Steel tension banding, worksite trowel/rebar/LED hazard beacon, stencil decal

export const meta = {
  id: 'stacked_cinder_blocks',
  name: 'Stacked Cinder Blocks',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'cover_barrier',
    'stackable_prop',
    'destructible_cover',
    'customizable_colorway'
  ],
  sceneTags: ['construction', 'cinder_block', 'concrete', 'debris', 'pallet', 'industrial', 'prop', 'cover'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the upper cinder block course for stacking crates, helmets, or tools',
    slot_1: 'Stepped lower block ledge for placing mortar buckets, lanterns, or small pickups',
    front_entry: 'Front +Z clearance anchor for cover alignment and scene spacing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_concrete',
      options: ['site_concrete', 'weathered_slate', 'terracotta_kiln']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPalletAndStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorksiteGear: {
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
      label: 'Site Pallet Stack',
      values: {
        colorway: 'site_concrete',
        accentColor: '',
        stackTiers: 3,
        hasPalletAndStraps: true,
        hasWorksiteGear: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Loose Pile',
      values: {
        colorway: 'weathered_slate',
        accentColor: '',
        stackTiers: 2,
        hasPalletAndStraps: false,
        hasWorksiteGear: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Full Kiln Delivery',
      values: {
        colorway: 'terracotta_kiln',
        accentColor: '',
        stackTiers: 4,
        hasPalletAndStraps: true,
        hasWorksiteGear: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Hazard Stack',
      values: {
        colorway: 'site_concrete',
        accentColor: '#FF9E2C',
        stackTiers: 3,
        hasPalletAndStraps: true,
        hasWorksiteGear: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Unstrapped Stack',
      values: {
        colorway: 'weathered_slate',
        accentColor: '#00E5FF',
        stackTiers: 4,
        hasPalletAndStraps: false,
        hasWorksiteGear: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'construction_wooden_pallet',
    'cement_mixer_drum_prop',
    'industrial_hazard_barricade',
    'stacked_steel_rebar_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_concrete', 'weathered_slate', 'terracotta_kiln'], 'site_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 2, 4, 3);
  const hasPalletAndStraps = options.hasPalletAndStraps !== undefined ? Boolean(options.hasPalletAndStraps) : true;
  const hasWorksiteGear = options.hasWorksiteGear !== undefined ? Boolean(options.hasWorksiteGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stackTiers,
    hasPalletAndStraps,
    hasWorksiteGear,
    nightMode,
    scale: scaleVal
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
    site_concrete: {
      blockA: '#8C939C',
      blockB: '#7A818B',
      wood: '#9C6B3F',
      woodDark: '#78502C',
      steel: '#B4C0CC',
      iron: '#3A414A',
      hazard: '#E8A828',
      beacon: '#FF9E2C'
    },
    weathered_slate: {
      blockA: '#6E7682',
      blockB: '#5B626E',
      wood: '#7E5A3A',
      woodDark: '#5E4128',
      steel: '#9EAAB8',
      iron: '#323842',
      hazard: '#D98A2B',
      beacon: '#FF9E2C'
    },
    terracotta_kiln: {
      blockA: '#A86E58',
      blockB: '#915B47',
      wood: '#A67546',
      woodDark: '#7C5430',
      steel: '#BAC4CE',
      iron: '#3F444C',
      hazard: '#E59F24',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.site_concrete;
  const accentHex = resolveHex(accentColor, pal.beacon);
  const hazardHex = resolveHex(accentColor, pal.hazard);

  const S = scaleVal;
  const blockL = 0.40 * S;
  const blockW = 0.20 * S;
  const blockH = 0.196 * S;
  const blockGap = 0.018 * S;
  const slatH = 0.022 * S;
  const stringerH = 0.088 * S;
  const palletW = 1.04 * S;
  const palletD = 0.94 * S;
  const palletH = slatH * 2 + stringerH;
  const dunnageH = 0.044 * S;
  const stackBaseY = hasPalletAndStraps ? palletH : dunnageH;
  const fullBandTopY = stackBaseY + Math.max(1, stackTiers - 1) * blockH;
  const topCourseY = stackBaseY + (stackTiers - 1) * blockH;
  const topStackY = topCourseY + blockH;
  const footprintW = hasPalletAndStraps ? palletW : blockL * 2 + blockGap + 0.06 * S;
  const footprintD = hasPalletAndStraps ? palletD : blockW * 3 + blockGap * 2 + 0.08 * S;
  const ledgeSlotX = blockL * 0.52;
  const ledgeSlotY = fullBandTopY;
  const ledgeSlotZ = blockW * 0.58;

  const L = strictLayout({
    S,
    blockL,
    blockW,
    blockH,
    blockGap,
    slatH,
    stringerH,
    palletW,
    palletD,
    palletH,
    dunnageH,
    stackBaseY,
    fullBandTopY,
    topCourseY,
    topStackY,
    footprintW,
    footprintD,
    ledgeSlotX,
    ledgeSlotY,
    ledgeSlotZ
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBlockA = makeMat('mat_cinder_block_a', 'stone_mineral', {
    color: pal.blockA,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBlockB = makeMat('mat_cinder_block_b', 'stone_mineral', {
    color: pal.blockB,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matHazard = makeMat('mat_hazard_body', 'primary_surface', {
    color: hazardHex,
    roughness: 0.44,
    metalness: 0.04
  });
  const matBeacon = makeMat('mat_hazard_beacon', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_concrete;
    const aHex = rHex(applied.accentColor, p.beacon);
    const hHex = rHex(applied.accentColor, p.hazard);
    if (matByName.mat_cinder_block_a) matByName.mat_cinder_block_a.color.set(p.blockA);
    if (matByName.mat_cinder_block_b) matByName.mat_cinder_block_b.color.set(p.blockB);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_hazard_body) matByName.mat_hazard_body.color.set(hHex);
    if (matByName.mat_hazard_beacon) {
      matByName.mat_hazard_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_hazard_beacon, aHex, 0.22);
      setNightEmissive(matByName.mat_hazard_beacon, aHex, 1.65);
    }
  });

  // 1. Base Foundation: Euro Shipping Pallet OR Twin Timber Dunnage Skids
  let decalHostMesh = null;

  if (hasPalletAndStraps) {
    const botSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, 0.14 * S, 0.005 * S, 1, smoothVal));
    for (const [idx, sz] of [-1, 0, 1].entries()) {
      const bSlat = makeMesh(`pallet_bottom_slat_${idx + 1}`, botSlatGeo, matWoodDark);
      bSlat.position.set(0, L.slatH * 0.5, sz * (L.palletD * 0.5 - 0.075 * S));
      animGroup.add(bSlat);
    }
    botSlatGeo.dispose();

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.stringerH, L.palletD - 0.028 * S, 0.007 * S, 1, smoothVal));
    for (const [idx, sx] of [-1, 0, 1].entries()) {
      const runner = makeMesh(`pallet_stringer_${idx + 1}`, stringerGeo, matWoodDark);
      runner.position.set(sx * (L.palletW * 0.5 - 0.068 * S), L.slatH + L.stringerH * 0.5, 0);
      animGroup.add(runner);
    }
    stringerGeo.dispose();

    const topSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, 0.148 * S, 0.005 * S, 1, smoothVal));
    const deckCount = 5;
    const deckSpan = L.palletD - 0.16 * S;
    for (let i = 0; i < deckCount; i++) {
      const zPos = -deckSpan * 0.5 + (i / (deckCount - 1)) * deckSpan;
      const tSlat = makeMesh(`pallet_top_slat_${i + 1}`, topSlatGeo, i % 2 === 0 ? matWood : matWoodDark);
      tSlat.position.set(0, L.slatH + L.stringerH + L.slatH * 0.5, zPos);
      animGroup.add(tSlat);
    }
    topSlatGeo.dispose();

    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.stringerH * 0.72, 0.072 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const guard = makeMesh(`pallet_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matIron);
        guard.position.set(
          sx * (L.palletW * 0.5 - 0.030 * S),
          L.slatH + L.stringerH * 0.5,
          sz * (L.palletD * 0.5 - 0.030 * S)
        );
        animGroup.add(guard);
      }
    }
    cornerGuardGeo.dispose();

    const frontTagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.stringerH * 0.86, 0.022 * S, 0.004 * S, 1, 2.6));
    decalHostMesh = markNamedPart(makeMesh('pallet_front_tag_plate', frontTagBoardGeo, matWood));
    decalHostMesh.position.set(0, L.slatH + L.stringerH * 0.5, L.palletD * 0.5 - 0.002 * S);
    animGroup.add(decalHostMesh);
    frontTagBoardGeo.dispose();
  } else {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockL * 2 + 0.06 * S, L.dunnageH, 0.095 * S, 0.006 * S, 1, smoothVal));
    for (const [idx, sz] of [-1, 1].entries()) {
      const skid = markNamedPart(makeMesh(`dunnage_skid_${idx + 1}`, skidGeo, matWoodDark));
      skid.position.set(0, L.dunnageH * 0.5, sz * (L.blockW * 0.95));
      animGroup.add(skid);
    }
    skidGeo.dispose();
  }

  // 2. Sculpted Twin-Core Hollow Cinder Block Geometry
  const halfBL = L.blockL * 0.5;
  const halfBW = L.blockW * 0.5;
  const wallT = 0.034 * S;
  const webT = 0.034 * S;

  const outerPts = [
    [-halfBL, -halfBW],
    [halfBL, -halfBW],
    [halfBL, halfBW],
    [-halfBL, halfBW]
  ];
  const holeLeft = [
    [-halfBL + wallT, -halfBW + wallT],
    [-webT * 0.5, -halfBW + wallT],
    [-webT * 0.5, halfBW - wallT],
    [-halfBL + wallT, halfBW - wallT]
  ];
  const holeRight = [
    [webT * 0.5, -halfBW + wallT],
    [halfBL - wallT, -halfBW + wallT],
    [halfBL - wallT, halfBW - wallT],
    [webT * 0.5, halfBW - wallT]
  ];

  const blockGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(outerPts, L.blockH, 0.007 * S, {
      axis: 'y',
      cornerRadius: 0.011 * S,
      cornerSegments: 2,
      bevelSegments: 2,
      holes: [holeLeft, holeRight]
    }),
    0.14
  );

  // 3. Cross-Bonded Stacked Courses with Stepped Asymmetric Top Tier
  const stepXEven = L.blockL + L.blockGap;
  const stepZEven = L.blockW + L.blockGap;
  const stepXOdd = L.blockW + L.blockGap;
  const stepZOdd = L.blockL + L.blockGap;

  let frontBottomBlock = null;
  let topLeftAnchor = [0, L.topStackY, 0];
  let blockCounter = 0;

  for (let tier = 0; tier < stackTiers; tier++) {
    const isEven = tier % 2 === 0;
    const isTopTier = tier === stackTiers - 1;
    const tierY = L.stackBaseY + tier * L.blockH + L.blockH * 0.5;

    if (isEven) {
      // 2 columns along X x 3 rows along Z (rotated 0)
      for (let ix = 0; ix < 2; ix++) {
        for (let iz = 0; iz < 3; iz++) {
          // Omit front-right two blocks on top tier for stepped hero silhouette
          if (isTopTier && ix === 1 && iz >= 1) continue;
          blockCounter++;
          const bx = (ix - 0.5) * stepXEven + (rand() - 0.5) * 0.006 * S;
          const bz = (iz - 1) * stepZEven + (rand() - 0.5) * 0.006 * S;
          const matChoice = (tier + ix + iz) % 3 === 0 ? matBlockB : matBlockA;
          const blk = makeMesh(`cinder_block_t${tier}_${blockCounter}`, blockGeo, matChoice);
          blk.position.set(bx, tierY, bz);
          blk.rotation.y = (rand() - 0.5) * 0.032;
          animGroup.add(blk);

          if (tier === 0 && ix === 0 && iz === 2) frontBottomBlock = blk;
          if (isTopTier && ix === 0 && iz === 2) {
            topLeftAnchor = [bx - L.blockL * 0.28, tierY + L.blockH * 0.5, bz + L.blockW * 0.18];
          }
        }
      }
    } else {
      // Cross-bonded 3 columns along X x 2 rows along Z (rotated 90 deg)
      for (let ix = 0; ix < 3; ix++) {
        for (let iz = 0; iz < 2; iz++) {
          // Omit front-right two blocks on top tier for stepped hero silhouette
          if (isTopTier && ix >= 1 && iz === 1) continue;
          blockCounter++;
          const bx = (ix - 1) * stepXOdd + (rand() - 0.5) * 0.006 * S;
          const bz = (iz - 0.5) * stepZOdd + (rand() - 0.5) * 0.006 * S;
          const matChoice = (tier + ix + iz) % 3 === 0 ? matBlockB : matBlockA;
          const blk = makeMesh(`cinder_block_t${tier}_${blockCounter}`, blockGeo, matChoice);
          blk.position.set(bx, tierY, bz);
          blk.rotation.y = Math.PI * 0.5 + (rand() - 0.5) * 0.032;
          animGroup.add(blk);

          if (isTopTier && ix === 0 && iz === 1) {
            topLeftAnchor = [bx - L.blockW * 0.12, tierY + L.blockH * 0.5, bz + L.blockL * 0.24];
          }
        }
      }
    }
  }

  // Loose canted cap block resting flat on rear-left of top course for visual storytelling
  const capBlock = markNamedPart(makeMesh('cinder_block_top_cap', blockGeo, matBlockB));
  capBlock.position.set(-0.14 * S, L.topStackY + L.blockH * 0.5, -0.14 * S);
  capBlock.rotation.y = 0.24;
  animGroup.add(capBlock);
  blockGeo.dispose();

  // 4. Steel Tension Banding Straps & Tension Buckles (wrapping intact lower courses)
  if (hasPalletAndStraps) {
    const strapHalfZ = Math.max(L.blockW * 1.5 + L.blockGap, L.blockL + L.blockGap * 0.5) + 0.016 * S;
    const strapBotY = L.stackBaseY - 0.006 * S;
    const strapTopY = L.fullBandTopY + 0.008 * S;
    const rStrap = 0.012 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.018 * S, 0.004 * S, 1, 2.6));

    for (const [sIdx, sx] of [-0.24 * S, 0.24 * S].entries()) {
      const loopPts = [
        [sx, strapBotY, -strapHalfZ],
        [sx, strapTopY, -strapHalfZ],
        [sx, strapTopY, strapHalfZ],
        [sx, strapBotY, strapHalfZ]
      ];
      const strapGeo = makeTaperedTube(loopPts, rStrap, 24, 6, {
        closed: true,
        profile: 'strap',
        aspect: 0.24,
        normalHint: [1, 0, 0]
      });
      const strap = markNamedPart(makeMesh(`steel_banding_strap_${sIdx + 1}`, strapGeo, matSteel));
      animGroup.add(strap);
      strapGeo.dispose();

      const buckle = makeMesh(`strap_tension_buckle_${sIdx + 1}`, buckleGeo, matIron);
      buckle.position.set(sx, (strapBotY + strapTopY) * 0.52, strapHalfZ + 0.006 * S);
      animGroup.add(buckle);
    }
    buckleGeo.dispose();
  }

  // 5. Industrial Lot / Hazard Stencil Decal
  const matStencilDecal = makeCanvasDecal('mat_cinder_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    // Hazard stripes top & bottom
    ctx2d.fillStyle = '#E8A828';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -24; x < w + 24; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18);
      ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x + 14, h - 18);
      ctx2d.lineTo(x + 4, h);
      ctx2d.lineTo(x - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D0D6DE';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 24, w - 20, h - 48);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CMU-200', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#E8A828';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY LOAD · LOT 04', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

  const targetHost = decalHostMesh || frontBottomBlock;
  if (targetHost) {
    mountSurfaceDecal(
      'cinder_lot_stencil',
      targetHost,
      matStencilDecal,
      hasPalletAndStraps ? [0.28 * S, 0.068 * S] : [0.22 * S, 0.11 * S],
      {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      }
    );
  }

  // 6. Optional Worksite Gear: Mason's Trowel, Bundled Rebar Rods & Clip-On LED Hazard Beacon
  if (hasWorksiteGear) {
    // 6a. Mason's Trowel resting on exposed stepped lower ledge
    const trowelGroup = new THREE.Group();
    trowelGroup.name = 'masons_trowel_group';
    trowelGroup.position.set(L.ledgeSlotX - 0.02 * S, L.ledgeSlotY + 0.008 * S, L.ledgeSlotZ - 0.02 * S);
    trowelGroup.rotation.y = 0.42;
    animGroup.add(trowelGroup);

    const bladePts = [
      [0, -0.095 * S],
      [0.058 * S, -0.022 * S],
      [0.044 * S, 0.065 * S],
      [-0.044 * S, 0.065 * S],
      [-0.058 * S, -0.022 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.008 * S, 0.002 * S, {
      axis: 'y',
      cornerRadius: 0.005 * S,
      bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('trowel_blade', bladeGeo, matSteel));
    trowelGroup.add(bladeMesh);
    bladeGeo.dispose();

    const neckGeo = makeTaperedTube(
      [[0, 0.004 * S, 0.052 * S], [0, 0.036 * S, 0.072 * S], [0, 0.044 * S, 0.112 * S]],
      [0.008 * S, 0.007 * S, 0.009 * S],
      10,
      6
    );
    const neckMesh = makeMesh('trowel_neck', neckGeo, matIron);
    trowelGroup.add(neckMesh);
    neckGeo.dispose();

    const handleGeo = makeLatheProfile(
      [
        [0, 0],
        [0.014 * S, 0.004 * S],
        [0.019 * S, 0.045 * S],
        [0.017 * S, 0.095 * S],
        [0.011 * S, 0.116 * S],
        [0, 0.120 * S]
      ],
      10
    );
    const handleMesh = makeMesh('trowel_handle', handleGeo, matWood);
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(0, 0.044 * S, 0.106 * S);
    trowelGroup.add(handleMesh);
    handleGeo.dispose();

    // 6b. Bundled Ribbed Steel Rebar Rods resting across the stepped rear-right ledge
    const rRebar = 0.011 * S;
    const rebarLen = 0.58 * S;
    const rebarOffsets = [
      [-rRebar * 1.15, rRebar],
      [rRebar * 1.15, rRebar],
      [0, rRebar + rRebar * Math.sqrt(3)]
    ];
    for (const [rIdx, [ox, oy]] of rebarOffsets.entries()) {
      const barGeo = makeTaperedTube(
        [[ox, oy, -rebarLen * 0.5], [ox, oy, rebarLen * 0.5]],
        rRebar,
        8,
        8
      );
      const bar = makeMesh(`rebar_rod_${rIdx + 1}`, barGeo, matIron);
      bar.position.set(0.24 * S, L.fullBandTopY, -0.14 * S);
      bar.rotation.y = 0.14;
      animGroup.add(bar);
      barGeo.dispose();
    }
    const tieGeo = new THREE.TorusGeometry(rRebar * 2.35, 0.0045 * S, 6, 12);
    for (const [tIdx, tz] of [-0.14 * S, 0.14 * S].entries()) {
      const tie = makeMesh(`rebar_bundle_tie_${tIdx + 1}`, tieGeo, matHazard);
      tie.position.set(0.24 * S + Math.sin(0.14) * tz, L.fullBandTopY + rRebar * 1.65, -0.14 * S + Math.cos(0.14) * tz);
      tie.rotation.y = 0.14;
      animGroup.add(tie);
    }
    tieGeo.dispose();

    // 6c. Clip-On Industrial LED Hazard Beacon on Top-Left Corner
    const [bx, by, bz] = topLeftAnchor;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.115 * S, 0.012 * S, 1, 2.4));
    const beaconBase = markNamedPart(makeMesh('hazard_beacon_housing', beaconBaseGeo, matHazard));
    beaconBase.position.set(bx, by + 0.032 * S, bz);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.132 * S, 0.006 * S, 1, 2.8));
    const beaconClamp = makeMesh('hazard_beacon_clamp', clampGeo, matIron);
    beaconClamp.position.set(bx, by - 0.012 * S, bz);
    animGroup.add(beaconClamp);
    clampGeo.dispose();

    const rBeacon = 0.038 * S;
    const domeGeo = makeLatheProfile(
      [
        [0, 0],
        [rBeacon, 0],
        [rBeacon * 0.96, 0.048 * S],
        [rBeacon * 0.72, 0.076 * S],
        [rBeacon * 0.34, 0.090 * S],
        [0, 0.094 * S]
      ],
      14
    );
    const beaconDome = markNamedPart(makeMesh('hazard_beacon_lens', domeGeo, matBeacon, false));
    beaconDome.position.set(bx, by + 0.064 * S, bz);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(rBeacon * 1.18, 0.0055 * S, 6, 14);
    const cageRing = makeMesh('hazard_beacon_guard_ring', cageGeo, matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(bx, by + 0.106 * S, bz);
    animGroup.add(cageRing);
    cageGeo.dispose();
  }

  // 7. Ground-Contact Concrete Rubble Chips (sum-of-radii spaced outside base footprint)
  const rubbleSpots = [
    [-L.footprintW * 0.5 - 0.065 * S, 0.24 * S, 0.042 * S, 11],
    [L.footprintW * 0.5 + 0.058 * S, -0.18 * S, 0.036 * S, 23],
    [0.18 * S, L.footprintD * 0.5 + 0.062 * S, 0.034 * S, 37],
    [-0.22 * S, -L.footprintD * 0.5 - 0.055 * S, 0.038 * S, 49]
  ];
  for (const [idx, [rx, rz, rRubble, rSeed]] of rubbleSpots.entries()) {
    const chipGeo = bakeConvexEdgeHighlight(
      makeFaceted(
        makeSmoothBlob(rRubble, {
          wSeg: 7,
          hSeg: 5,
          amp: 0.22,
          freq: 2.6,
          scaleX: 1.25,
          scaleY: 0.58,
          scaleZ: 0.95,
          seed: rSeed
        })
      ),
      0.10
    );
    const chip = makeMesh(`concrete_rubble_chip_${idx + 1}`, chipGeo, idx % 2 === 0 ? matBlockA : matBlockB);
    chip.position.set(rx, rRubble * 0.48, rz);
    chip.rotation.y = rand() * Math.PI * 2;
    animGroup.add(chip);
    chipGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [-0.14 * S, L.topStackY + L.blockH, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.ledgeSlotX, L.ledgeSlotY, L.ledgeSlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('front_entry', animGroup, [0, 0, L.footprintD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cinder_block_stack',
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