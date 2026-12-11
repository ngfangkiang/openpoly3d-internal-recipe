// Asset: warehouse_wooden_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// 4-way forklift wooden warehouse pallet with tiered timber deck, spacer blocks, steel corner guards & dock RFID beacon

export const meta = {
  id: 'warehouse_wooden_pallet',
  name: 'Warehouse Wooden Pallet',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'stackable_surface', 'forklift_pickup', 'customizable_colorway'],
  sceneTags: ['warehouse', 'pallet', 'wood', 'logistics', 'industrial', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck surface for stacking pallets, crates, or cargo loads',
    slot_1: 'Front-left deck quadrant for small boxes, kegs, or parcels',
    slot_2: 'Front-right deck quadrant for small boxes, kegs, or parcels',
    slot_3: 'Rear-center deck zone for stacked supplies or equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_pine',
      options: ['natural_pine', 'heat_treated_oak', 'blue_chep_pool']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletLength: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    stackLayers: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 3,
      step: 1
    },
    hasHardwareReinforce: {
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
      label: 'Standard Pine Pallet',
      values: { colorway: 'natural_pine', accentColor: '', palletLength: 1.20, stackLayers: 1, hasHardwareReinforce: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Half-Pallet',
      values: { colorway: 'heat_treated_oak', accentColor: '', palletLength: 0.90, stackLayers: 1, hasHardwareReinforce: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Triple-Stack Depot',
      values: { colorway: 'blue_chep_pool', accentColor: '', palletLength: 1.40, stackLayers: 3, hasHardwareReinforce: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Dock Beacon Pallet',
      values: { colorway: 'blue_chep_pool', accentColor: '#FF9E2C', palletLength: 1.20, stackLayers: 2, hasHardwareReinforce: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Double-Stack Export Oak',
      values: { colorway: 'heat_treated_oak', accentColor: '#00E5FF', palletLength: 1.10, stackLayers: 2, hasHardwareReinforce: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'industrial_steel_drum',
    'warehouse_pallet_jack',
    'cardboard_cargo_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_pine', 'heat_treated_oak', 'blue_chep_pool'], 'natural_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletLength = clamp(options.palletLength, 0.90, 1.40, 1.20);
  const stackLayers = clampInt(options.stackLayers, 1, 3, 1);
  const hasHardwareReinforce = options.hasHardwareReinforce !== undefined ? Boolean(options.hasHardwareReinforce) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletLength, stackLayers, hasHardwareReinforce, nightMode, scale: scaleVal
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
    natural_pine:     { woodMain: '#B98A54', woodAlt: '#A47542', woodBlock: '#8C6134', steel: '#A8B4C0', iron: '#3C434D', beacon: '#FF9E2C' },
    heat_treated_oak: { woodMain: '#8E5E35', woodAlt: '#7A4E2A', woodBlock: '#633D1F', steel: '#9AA3AD', iron: '#353A42', beacon: '#FF9E2C' },
    blue_chep_pool:   { woodMain: '#2F6396', woodAlt: '#265380', woodBlock: '#1F446B', steel: '#B8C4D0', iron: '#323942', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palletW = palletLength * S;
  const palletD = 0.96 * S;
  const boardH = 0.026 * S;
  const topBoardH = 0.028 * S;
  const blockH = 0.098 * S;
  const embed = 0.006 * S;
  const runnerD = 0.145 * S;
  const blockW = 0.140 * S;
  const blockD = 0.132 * S;
  const stringerW = 0.132 * S;
  const slatCount = 7;
  const slatD = 0.104 * S;
  const edgeX = palletW * 0.5 - blockW * 0.5 - 0.006 * S;
  const edgeZ = palletD * 0.5 - runnerD * 0.5;
  const layerStepH = (boardH + blockH + boardH + topBoardH) - embed * 3;
  const totalH = layerStepH * stackLayers;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, palletW, palletD, boardH, topBoardH, blockH, embed,
    runnerD, blockW, blockD, stringerW, slatCount, slatD,
    edgeX, edgeZ, layerStepH, totalH, smooth,
    stackLayers, hasHardwareReinforce: hasHardwareReinforce ? 1 : 0
  });

  const matWoodMain = makeMat('mat_pallet_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodAlt = makeMat('mat_pallet_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodBlock = makeMat('mat_pallet_wood_block', 'wood_natural', {
    color: pal.woodBlock, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_pallet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_pallet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBeacon = makeMat('mat_pallet_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_wood_main) matByName.mat_pallet_wood_main.color.set(p.woodMain);
    if (matByName.mat_pallet_wood_alt) matByName.mat_pallet_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_pallet_wood_block) matByName.mat_pallet_wood_block.color.set(p.woodBlock);
    if (matByName.mat_pallet_steel) matByName.mat_pallet_steel.color.set(p.steel);
    if (matByName.mat_pallet_iron) matByName.mat_pallet_iron.color.set(p.iron);
    if (matByName.mat_pallet_beacon) {
      matByName.mat_pallet_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pallet_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_pallet_beacon, bHex, 1.45);
    }
  });

  const matBrandDecal = makeCanvasDecal('mat_pallet_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B0E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.43, h * 0.38, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B1B0E';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EPAL', w * 0.5, h * 0.42, w * 0.72);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HT-042', w * 0.5, h * 0.72, w * 0.68);
  }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02 });

  const matSpecDecal = makeCanvasDecal('mat_pallet_spec_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#26180C';
    ctx2d.fillRect(10, 12, w - 20, 14);
    ctx2d.fillRect(10, h - 26, w - 20, 14);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 1500KG', w * 0.5, h * 0.42, w - 32);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('4-WAY LIFT', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 160, roughness: 0.78, metalness: 0.02 });

  const matDeckDecal = makeCanvasDecal('mat_pallet_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(38, 24, 12, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(38, 24, 12, 0.82)';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOAD ZONE · ISO', w * 0.5, h * 0.5, w - 36);
  }, { width: 320, height: 96, roughness: 0.76, metalness: 0.02 });

  const runnerGeo = makeRoundedBox(L.palletW, L.boardH, L.runnerD, 0.005 * S, 2, L.smooth);
  const blockGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.006 * S, 1, L.smooth);
  const stringerGeo = makeRoundedBox(L.stringerW, L.boardH, L.palletD - 0.012 * S, 0.004 * S, 1, L.smooth);
  const slatGeo = makeRoundedBox(L.palletW, L.topBoardH, L.slatD, 0.005 * S, 2, L.smooth);
  const rNail = 0.0075 * S;
  const nailGeo = new THREE.CylinderGeometry(rNail, rNail, 0.006 * S, 6);

  const gThick = 0.010 * S;
  const gArm = 0.072 * S;
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [gArm, 0], [gArm, gThick], [gThick, gThick], [gThick, gArm], [0, gArm]],
    L.blockH - 0.014 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const entryStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.8));

  const xCols = [-L.edgeX, 0, L.edgeX];
  const zRows = [-L.edgeZ, 0, L.edgeZ];
  const slatStepZ = (L.palletD - L.slatD) / (L.slatCount - 1);

  let heroFrontBlock = null;
  let heroRearBlock = null;
  let heroLeftBlock = null;
  let heroRightBlock = null;
  let heroCenterSlat = null;
  let heroRfidAnchor = null;

  for (let tier = 0; tier < L.stackLayers; tier++) {
    const tierGroup = new THREE.Group();
    tierGroup.name = `pallet_tier_${tier + 1}`;
    const y0 = tier * L.layerStepH;
    tierGroup.position.set(0, y0, 0);
    if (tier > 0) {
      const tierYaw = (rand() - 0.5) * 0.055;
      tierGroup.rotation.y = tierYaw;
    }
    animGroup.add(tierGroup);

    const yRunner = L.boardH * 0.5;
    for (let zi = 0; zi < zRows.length; zi++) {
      const matUse = zi === 1 ? matWoodAlt : matWoodMain;
      const runner = makeMesh(`pallet_t${tier + 1}_runner_${zi + 1}`, runnerGeo, matUse);
      runner.position.set(0, yRunner, zRows[zi]);
      if (tier === 0 && zi === 1) markNamedPart(runner);
      tierGroup.add(runner);
    }

    const yBlock = L.boardH - L.embed + L.blockH * 0.5;
    for (let xi = 0; xi < xCols.length; xi++) {
      for (let zi = 0; zi < zRows.length; zi++) {
        const blk = makeMesh(`pallet_t${tier + 1}_block_${xi + 1}_${zi + 1}`, blockGeo, matWoodBlock);
        blk.position.set(xCols[xi], yBlock, zRows[zi]);
        tierGroup.add(blk);

        if (tier === L.stackLayers - 1) {
          if (xi === 1 && zi === 2) heroFrontBlock = blk;
          if (xi === 1 && zi === 0) heroRearBlock = blk;
          if (xi === 2 && zi === 1) heroLeftBlock = blk;
          if (xi === 0 && zi === 1) heroRightBlock = blk;
          if (xi === 0 && zi === 2) heroRfidAnchor = { x: xCols[xi], y: y0 + yBlock, z: zRows[zi], tierGroup };
        }
      }
    }

    const yStringer = L.boardH - L.embed + L.blockH - L.embed + L.boardH * 0.5;
    for (let xi = 0; xi < xCols.length; xi++) {
      const strMesh = makeMesh(`pallet_t${tier + 1}_stringer_${xi + 1}`, stringerGeo, matWoodAlt);
      strMesh.position.set(xCols[xi], yStringer, 0);
      if (tier === 0 && xi === 1) markNamedPart(strMesh);
      tierGroup.add(strMesh);
    }

    const ySlat = L.boardH - L.embed + L.blockH - L.embed + L.boardH - L.embed + L.topBoardH * 0.5;
    for (let si = 0; si < L.slatCount; si++) {
      const sz = -(L.palletD - L.slatD) * 0.5 + si * slatStepZ;
      const matSlat = si % 2 === 0 ? matWoodMain : matWoodAlt;
      const slat = makeMesh(`pallet_t${tier + 1}_slat_${si + 1}`, slatGeo, matSlat);
      slat.position.set(0, ySlat, sz);
      slat.rotation.y = (rand() - 0.5) * 0.012;
      if (tier === L.stackLayers - 1 && si === Math.floor(L.slatCount / 2)) {
        markNamedPart(slat);
        heroCenterSlat = slat;
      }
      tierGroup.add(slat);
    }

    if (tier === L.stackLayers - 1) {
      const yNail = ySlat + L.topBoardH * 0.5 + 0.001 * S;
      const nailRows = [0, 3, 6];
      let nIdx = 1;
      for (const si of nailRows) {
        const sz = -(L.palletD - L.slatD) * 0.5 + si * slatStepZ;
        for (const cx of xCols) {
          for (const dx of [-0.024 * S, 0.024 * S]) {
            const nail = makeMesh(`pallet_nail_${nIdx++}`, nailGeo, matIron, false);
            nail.position.set(cx + dx, yNail, sz + (rand() - 0.5) * 0.008 * S);
            tierGroup.add(nail);
          }
        }
      }
    }

    if (hasHardwareReinforce) {
      const cornerConfigs = [
        { tag: 'fl', sx: 1, sz: 1, rotY: Math.PI },
        { tag: 'fr', sx: -1, sz: 1, rotY: -Math.PI * 0.5 },
        { tag: 'bl', sx: 1, sz: -1, rotY: Math.PI * 0.5 },
        { tag: 'br', sx: -1, sz: -1, rotY: 0 }
      ];
      for (const c of cornerConfigs) {
        const guard = makeMesh(`pallet_t${tier + 1}_guard_${c.tag}`, cornerGuardGeo, matSteel);
        guard.position.set(
          c.sx * (L.edgeX + L.blockW * 0.5 + 0.006 * S),
          yBlock,
          c.sz * (L.edgeZ + L.blockD * 0.5 + 0.006 * S)
        );
        guard.rotation.y = c.rotY;
        if (tier === 0 && c.tag === 'fl') markNamedPart(guard);
        tierGroup.add(guard);
      }

      for (const sz of [-1, 1]) {
        const strip = makeMesh(`pallet_t${tier + 1}_entry_strip_${sz > 0 ? 'f' : 'b'}`, entryStripGeo, matIron);
        strip.position.set(0, ySlat - 0.004 * S, sz * (L.palletD * 0.5 + 0.003 * S));
        tierGroup.add(strip);
      }
    }
  }

  if (hasHardwareReinforce && heroRfidAnchor) {
    const tagHost = heroRfidAnchor.tierGroup;
    const tagX = heroRfidAnchor.x;
    const tagY = L.boardH - L.embed + L.blockH * 0.5;
    const tagZ = L.edgeZ + L.blockD * 0.5 + 0.008 * S;

    const rfidHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.8));
    const rfidHousing = markNamedPart(makeMesh('pallet_rfid_housing', rfidHousingGeo, matIron));
    rfidHousing.position.set(tagX, tagY, tagZ);
    tagHost.add(rfidHousing);
    rfidHousingGeo.dispose();

    const rfidLensGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6);
    const rfidLens = markNamedPart(makeMesh('pallet_rfid_beacon', rfidLensGeo, matBeacon, false));
    rfidLens.position.set(tagX, tagY, tagZ + 0.008 * S);
    tagHost.add(rfidLens);
    rfidLensGeo.dispose();
  }

  if (heroFrontBlock) {
    mountSurfaceDecal('pallet_front_stamp', heroFrontBlock, matBrandDecal, [0.105 * S, 0.072 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: heroFrontBlock.parent
    });
  }
  if (heroRearBlock) {
    mountSurfaceDecal('pallet_rear_stamp', heroRearBlock, matBrandDecal, [0.105 * S, 0.072 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: heroRearBlock.parent
    });
  }
  if (heroLeftBlock) {
    mountSurfaceDecal('pallet_left_spec', heroLeftBlock, matSpecDecal, [0.102 * S, 0.064 * S], {
      face: '+x', surfaceOffset: 0.0045 * S, parent: heroLeftBlock.parent
    });
  }
  if (heroRightBlock) {
    mountSurfaceDecal('pallet_right_spec', heroRightBlock, matSpecDecal, [0.102 * S, 0.064 * S], {
      face: '-x', surfaceOffset: 0.0045 * S, parent: heroRightBlock.parent
    });
  }
  if (heroCenterSlat) {
    mountSurfaceDecal('pallet_deck_stencil', heroCenterSlat, matDeckDecal, [0.28 * S, 0.078 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: heroCenterSlat.parent
    });
  }

  runnerGeo.dispose();
  blockGeo.dispose();
  stringerGeo.dispose();
  slatGeo.dispose();
  nailGeo.dispose();
  cornerGuardGeo.dispose();
  entryStripGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.palletW * 0.24, L.totalH, L.palletD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.palletW * 0.24, L.totalH, L.palletD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [0, L.totalH, -L.palletD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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