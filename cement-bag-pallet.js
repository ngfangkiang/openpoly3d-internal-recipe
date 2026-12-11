// Asset: cement_bag_pallet | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cement_bag_pallet',
  name: 'Cement Bag Pallet',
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
  affordances: ['placeable_floor', 'stackable_cargo', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['construction', 'cement', 'pallet', 'industrial', 'warehouse', 'material', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cement bag stack for stacking tools, cones, or extra pallets',
    slot_1: 'Front-left pallet corner anchor for hazard markers or status beacons',
    slot_2: 'Front-right pallet corner anchor for hand tools or site lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'portland_kraft',
      options: ['portland_kraft', 'quickset_blue', 'masonry_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackLayers: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasStrapsAndTarp: {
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
      label: 'Standard Portland Stack',
      values: { colorway: 'portland_kraft', accentColor: '', stackLayers: 4, hasStrapsAndTarp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Unstrapped Batch',
      values: { colorway: 'masonry_red', accentColor: '', stackLayers: 2, hasStrapsAndTarp: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Quickset Freight',
      values: { colorway: 'quickset_blue', accentColor: '', stackLayers: 5, hasStrapsAndTarp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Hazard Stack',
      values: { colorway: 'portland_kraft', accentColor: '#FF9E2C', stackLayers: 4, hasStrapsAndTarp: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Mid-Tier Stack',
      values: { colorway: 'quickset_blue', accentColor: '#00E5FF', stackLayers: 3, hasStrapsAndTarp: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'construction_barrier_cone',
    'steel_rebar_bundle',
    'wooden_tool_crate',
    'portable_site_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['portland_kraft', 'quickset_blue', 'masonry_red'], 'portland_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackLayers = clampInt(options.stackLayers, 2, 5, 4);
  const hasStrapsAndTarp = options.hasStrapsAndTarp !== undefined ? Boolean(options.hasStrapsAndTarp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackLayers, hasStrapsAndTarp, nightMode, scale: scaleVal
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
    portland_kraft: {
      bag: '#C8A97E',
      bagAlt: '#BFA074',
      wood: '#9C6B3F',
      woodDark: '#7C532E',
      tarp: '#2F6FD6',
      strap: '#2E333B',
      guard: '#E69F24',
      steel: '#B4C0CC',
      beacon: '#FF9E2C',
      ink: '#C93B4B',
      labelTitle: 'PORTLAND 42.5N'
    },
    quickset_blue: {
      bag: '#D2CCC0',
      bagAlt: '#C6C0B4',
      wood: '#94673E',
      woodDark: '#744E2C',
      tarp: '#3B8C5A',
      strap: '#273140',
      guard: '#2F6FD6',
      steel: '#B8C4D0',
      beacon: '#00E5FF',
      ink: '#1E5BB8',
      labelTitle: 'QUICKSET PRO'
    },
    masonry_red: {
      bag: '#C59F76',
      bagAlt: '#B9926A',
      wood: '#8F5E36',
      woodDark: '#6E4726',
      tarp: '#4C5664',
      strap: '#342E2B',
      guard: '#C93B4B',
      steel: '#AEB8C4',
      beacon: '#FF7A2F',
      ink: '#A82A36',
      labelTitle: 'MASONRY MIX'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.portland_kraft;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palW = 1.20 * S;
  const palD = 1.00 * S;
  const runnerH = 0.024 * S;
  const runnerW = 0.132 * S;
  const blockH = 0.092 * S;
  const blockW = 0.122 * S;
  const blockD = 0.122 * S;
  const stringerH = 0.024 * S;
  const stringerD = 0.112 * S;
  const deckH = 0.024 * S;
  const slatW = 0.148 * S;
  const deckTopY = 0.150 * S;

  const bagL = 0.54 * S;
  const bagW = 0.35 * S;
  const bagH = 0.138 * S;
  const layerStepY = 0.128 * S;
  const stackTopY = deckTopY + (stackLayers - 1) * layerStepY + bagH - 0.008 * S;
  const rNail = 0.009 * S;
  const rStrap = 0.014 * S;
  const rBeacon = 0.024 * S;

  const L = strictLayout({
    S, palW, palD, runnerH, runnerW, blockH, blockW, blockD,
    stringerH, stringerD, deckH, slatW, deckTopY,
    bagL, bagW, bagH, layerStepY, stackTopY,
    stackLayers, hasStrapsAndTarp,
    rNail, rStrap, rBeacon
  });

  const smoothWood = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4));
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matBag = makeMat('mat_bag_kraft', 'primary_surface', {
    color: pal.bag, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matBagAlt = makeMat('mat_bag_kraft_alt', 'primary_surface', {
    color: pal.bagAlt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matTarp = makeMat('mat_corner_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.64, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_cargo_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.42, metalness: 0.06, microKind: 'rubber'
  });
  const matGuard = makeMat('mat_edge_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.44, metalness: 0.05
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBeacon = makeMat('mat_hazard_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.portland_kraft;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_dark) matByName.mat_pallet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bag_kraft) matByName.mat_bag_kraft.color.set(p.bag);
    if (matByName.mat_bag_kraft_alt) matByName.mat_bag_kraft_alt.color.set(p.bagAlt);
    if (matByName.mat_corner_tarp) matByName.mat_corner_tarp.color.set(p.tarp);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_edge_guard) matByName.mat_edge_guard.color.set(p.guard);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_hazard_beacon) {
      matByName.mat_hazard_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hazard_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_hazard_beacon, bHex, 1.45);
    }
  });

  const palletGroup = makeGroup('pallet_assembly');
  animGroup.add(palletGroup);

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.palD, 0.006 * S, 1, smoothWood));
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.008 * S, 1, smoothWood));
  const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palW - 0.012 * S, L.stringerH, L.stringerD, 0.006 * S, 1, smoothWood));
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatW, L.deckH, L.palD, 0.006 * S, 1, smoothWood));
  const nailGeo = new THREE.SphereGeometry(L.rNail, 6, 5);

  const runnerXs = [-0.49 * S, 0, 0.49 * S];
  const blockZs = [-0.41 * S, 0, 0.41 * S];

  for (const [ri, rx] of runnerXs.entries()) {
    const runner = markNamedPart(makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWoodDark));
    runner.position.set(rx, L.runnerH * 0.5, 0);
    palletGroup.add(runner);
  }

  let frontCenterBlock = null;
  let backCenterBlock = null;
  for (const [xi, bx] of runnerXs.entries()) {
    for (const [zi, bz] of blockZs.entries()) {
      const blk = makeMesh(`pallet_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodDark);
      blk.position.set(bx, 0.020 * S + L.blockH * 0.5, bz);
      palletGroup.add(blk);
      if (xi === 1 && zi === 2) frontCenterBlock = blk;
      if (xi === 1 && zi === 0) backCenterBlock = blk;
    }
  }

  for (const [si, sz] of blockZs.entries()) {
    const str = markNamedPart(makeMesh(`pallet_stringer_${si + 1}`, stringerGeo, matWood));
    str.position.set(0, 0.106 * S + L.stringerH * 0.5, sz);
    palletGroup.add(str);
  }

  const slatXs = [-0.505 * S, -0.303 * S, -0.101 * S, 0.101 * S, 0.303 * S, 0.505 * S];
  for (const [di, dx] of slatXs.entries()) {
    const slat = markNamedPart(makeMesh(`pallet_deck_slat_${di + 1}`, slatGeo, di % 2 === 0 ? matWood : matWoodDark));
    slat.position.set(dx, L.deckTopY - L.deckH * 0.5, 0);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    palletGroup.add(slat);

    for (const nz of [-0.41 * S, 0.41 * S]) {
      const nail = makeMesh(`pallet_nail_${di + 1}_${nz > 0 ? 'f' : 'b'}`, nailGeo, matSteel, false);
      nail.position.set(dx, L.deckTopY + 0.002 * S, nz);
      palletGroup.add(nail);
    }
  }
  runnerGeo.dispose(); blockGeo.dispose(); stringerGeo.dispose(); slatGeo.dispose(); nailGeo.dispose();

  const matPalletStamp = makeCanvasDecal('mat_pallet_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B0E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B1B0E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EPAL · HT', w * 0.5, h * 0.5, w - 30);
  }, { width: 160, height: 80, roughness: 0.82, metalness: 0.02 });

  if (frontCenterBlock) {
    mountSurfaceDecal('pallet_stamp_front', frontCenterBlock, matPalletStamp, [0.095 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: palletGroup
    });
  }
  if (backCenterBlock) {
    mountSurfaceDecal('pallet_stamp_back', backCenterBlock, matPalletStamp, [0.095 * S, 0.048 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: palletGroup
    });
  }

  const stackGroup = makeGroup('cement_bag_stack');
  animGroup.add(stackGroup);

  const bagBodyGeo = makeRoundedBox(L.bagW, L.bagH, L.bagL, 0.042 * S, 2, 2.25);
  const bagSeamGeo = makeRoundedBox(L.bagW * 0.84, 0.026 * S, 0.022 * S, 0.008 * S, 1, 2.5);

  const topBags = [];
  const frontBags = [];
  const backBags = [];

  for (let ly = 0; ly < L.stackLayers; ly++) {
    const flip = ly % 2 === 1 ? -1 : 1;
    const baseY = L.deckTopY + ly * L.layerStepY + L.bagH * 0.5 - 0.008 * S;

    const specs = [
      { x: -0.375 * S * flip, z: -0.20 * S * flip, rotY: 0, isFront: flip < 0, isBack: flip > 0 },
      { x: 0, z: -0.20 * S * flip, rotY: 0, isFront: flip < 0, isBack: flip > 0 },
      { x: 0.375 * S * flip, z: -0.20 * S * flip, rotY: 0, isFront: flip < 0, isBack: flip > 0 },
      { x: -0.285 * S * flip, z: 0.275 * S * flip, rotY: Math.PI * 0.5, isFront: flip > 0, isBack: flip < 0 },
      { x: 0.285 * S * flip, z: 0.275 * S * flip, rotY: Math.PI * 0.5, isFront: flip > 0, isBack: flip < 0 }
    ];

    for (const [bi, sp] of specs.entries()) {
      const bagMat = (ly + bi) % 2 === 0 ? matBag : matBagAlt;
      const bagMesh = makeMesh(`cement_bag_l${ly + 1}_${bi + 1}`, bagBodyGeo, bagMat);
      const jitterX = (rand() - 0.5) * 0.010 * S;
      const jitterZ = (rand() - 0.5) * 0.010 * S;
      const jitterYaw = (rand() - 0.5) * 0.045;
      bagMesh.position.set(sp.x + jitterX, baseY, sp.z + jitterZ);
      bagMesh.rotation.y = sp.rotY + jitterYaw;
      stackGroup.add(bagMesh);

      for (const ez of [-1, 1]) {
        const seam = makeMesh(`bag_seam_l${ly + 1}_${bi + 1}_${ez > 0 ? 'a' : 'b'}`, bagSeamGeo, bagMat, false);
        seam.position.set(0, 0, ez * (L.bagL * 0.5 - 0.006 * S));
        bagMesh.add(seam);
      }

      if (ly === L.stackLayers - 1) topBags.push(bagMesh);
      if (ly === Math.floor(L.stackLayers * 0.5) && sp.isFront && bi === 3) frontBags.push(bagMesh);
      if (ly === Math.floor(L.stackLayers * 0.5) && sp.isBack && bi === 1) backBags.push(bagMesh);
    }
  }
  bagBodyGeo.dispose(); bagSeamGeo.dispose();

  const matBagTopDecal = makeCanvasDecal('mat_bag_label_top', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bag;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ink;
    ctx2d.fillRect(0, 18, w, 46);
    ctx2d.fillRect(0, h - 32, w, 16);
    ctx2d.strokeStyle = '#2B241E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, 41, w - 36);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('50 KG', w * 0.5, h * 0.56, w - 40);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HIGH STRENGTH CEMENT', w * 0.5, h * 0.77, w - 36);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.01 });

  const matBagSideDecal = makeCanvasDecal('mat_bag_label_side', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ink;
    ctx2d.fillRect(8, 12, w - 16, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50 KG · OPC', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.86, metalness: 0.01 });

  for (const [ti, tBag] of topBags.entries()) {
    mountSurfaceDecal(`bag_top_label_${ti + 1}`, tBag, matBagTopDecal, [0.22 * S, 0.30 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tBag
    });
  }
  for (const [fi, fBag] of frontBags.entries()) {
    mountSurfaceDecal(`bag_front_label_${fi + 1}`, fBag, matBagSideDecal, [0.28 * S, 0.058 * S], {
      face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: fBag
    });
  }
  for (const [bki, bkBag] of backBags.entries()) {
    mountSurfaceDecal(`bag_back_label_${bki + 1}`, bkBag, matBagSideDecal, [0.20 * S, 0.056 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bkBag
    });
  }

  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const beaconClip = markNamedPart(makeMesh('site_beacon_bracket', clipBaseGeo, matSteel));
  beaconClip.position.set(-0.49 * S, 0.070 * S, L.palD * 0.5 - 0.010 * S);
  animGroup.add(beaconClip);
  clipBaseGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.048 * S, 0.042 * S, 0.026 * S, 0.010 * S, 2, 2.2);
  const beaconLens = markNamedPart(makeMesh('site_hazard_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(-0.49 * S, 0.074 * S, L.palD * 0.5 + 0.014 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  if (L.hasStrapsAndTarp) {
    const strapBotY = L.deckTopY - L.deckH - 0.004 * S;
    const strapTopY = L.stackTopY + 0.008 * S;
    const strapFrontZ = L.palD * 0.475;
    const strapBackZ = -L.palD * 0.475;

    const guardProfile = [
      [-0.042 * S, 0.042 * S],
      [0.016 * S, 0.042 * S],
      [0.016 * S, 0.022 * S],
      [-0.020 * S, 0.022 * S],
      [-0.020 * S, -0.042 * S],
      [-0.042 * S, -0.042 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardProfile, 0.088 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.064 * S, 0.020 * S, 0.005 * S, 1, 2.8));

    for (const [si, sx] of [-0.34 * S, 0.34 * S].entries()) {
      const loopPts = [
        [sx, strapBotY, strapFrontZ],
        [sx, strapTopY - 0.025 * S, strapFrontZ],
        [sx, strapTopY, strapFrontZ - 0.035 * S],
        [sx, strapTopY, strapBackZ + 0.035 * S],
        [sx, strapTopY - 0.025 * S, strapBackZ],
        [sx, strapBotY, strapBackZ]
      ];
      const strapGeo = makeTaperedTube(loopPts, L.rStrap, 28, 8, {
        closed: true, profile: 'strap', aspect: 0.30, normalHint: [1, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`cargo_strap_${si + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const frontGuard = makeMesh(`strap_guard_f_${si + 1}`, guardGeo, matGuard);
      frontGuard.position.set(sx, strapTopY - 0.012 * S, strapFrontZ - 0.010 * S);
      frontGuard.rotation.y = Math.PI;
      animGroup.add(frontGuard);

      const backGuard = makeMesh(`strap_guard_b_${si + 1}`, guardGeo, matGuard);
      backGuard.position.set(sx, strapTopY - 0.012 * S, strapBackZ + 0.010 * S);
      animGroup.add(backGuard);

      const buckle = makeMesh(`strap_buckle_${si + 1}`, buckleGeo, matSteel);
      buckle.position.set(sx, L.deckTopY + (L.stackTopY - L.deckTopY) * 0.52, strapFrontZ + 0.008 * S);
      animGroup.add(buckle);
    }
    guardGeo.dispose(); buckleGeo.dispose();

    const tarpTopGeo = makeSubdividedSheet(0.52 * S, 0.44 * S, 0.014 * S, {
      segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.04,
      curveZ: 0.016 * S, pleatAmp: 0.010 * S, pleatCount: 3, centered: true
    });
    const tarpTop = markNamedPart(makeMesh('protective_tarp_top', tarpTopGeo, matTarp));
    tarpTop.rotation.x = Math.PI * 0.5;
    tarpTop.rotation.z = -0.08;
    tarpTop.position.set(0.32 * S, L.stackTopY + 0.012 * S, -0.24 * S);
    animGroup.add(tarpTop);
    tarpTopGeo.dispose();

    const tarpDrapeGeo = makeSubdividedSheet(0.46 * S, 0.24 * S, 0.013 * S, {
      segX: 8, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.08,
      curveZ: 0.022 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const tarpDrape = makeMesh('protective_tarp_drape', tarpDrapeGeo, matTarp);
    tarpDrape.rotation.y = Math.PI * 0.5;
    tarpDrape.position.set(L.palW * 0.475, L.stackTopY + 0.008 * S, -0.24 * S);
    animGroup.add(tarpDrape);
    tarpDrapeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.palW * 0.42, L.deckTopY, L.palD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.palW * 0.42, L.deckTopY, L.palD * 0.42], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stackGroup, {
    name: 'col_cement_stack',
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