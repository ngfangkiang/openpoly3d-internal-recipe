// Asset: wooden_pallet_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// 4-way Euro industrial wooden pallet stack with corner steel plates, optional banding straps, and dock beacon.

export const meta = {
  id: 'wooden_pallet_stack',
  name: 'Wooden Pallet Stack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['warehouse', 'industrial', 'pallet', 'wood', 'cargo', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center of the highest pallet for stacking crates, barrels, or cargo',
    slot_1: 'Front-left top deck cargo anchor for small boxes or supply packs',
    slot_2: 'Rear-right top deck cargo anchor for secondary cargo items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'euro_pine',
      options: ['euro_pine', 'weathered_oak', 'chep_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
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
      label: 'Standard 3-Tier Stack',
      values: { colorway: 'euro_pine', accentColor: '', palletCount: 3, hasStrapping: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Loose Pallet',
      values: { colorway: 'weathered_oak', accentColor: '', palletCount: 1, hasStrapping: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Banded 5-Stack',
      values: { colorway: 'chep_blue', accentColor: '', palletCount: 5, hasStrapping: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Dock Hazard Stack',
      values: { colorway: 'chep_blue', accentColor: '#FF9E2C', palletCount: 4, hasStrapping: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unstrapped Twin Stack',
      values: { colorway: 'weathered_oak', accentColor: '#00E5FF', palletCount: 2, hasStrapping: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'industrial_steel_drum',
    'cardboard_cargo_boxes',
    'hand_pallet_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['euro_pine', 'weathered_oak', 'chep_blue'], 'euro_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletCount = clampInt(options.palletCount, 1, 5, 3);
  const hasStrapping = options.hasStrapping !== undefined ? Boolean(options.hasStrapping) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletCount, hasStrapping, nightMode, scale: scaleVal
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
    euro_pine:     { wood: '#B5844E', woodAlt: '#A37440', block: '#855A30', steel: '#AEB9C4', iron: '#3A414A', strap: '#2E343D', accent: '#E5A324', beacon: '#FF9E2C' },
    weathered_oak: { wood: '#876342', woodAlt: '#755436', block: '#5B3F28', steel: '#8F98A2', iron: '#323840', strap: '#3B3F46', accent: '#D67B28', beacon: '#FF9E2C' },
    chep_blue:     { wood: '#2F659E', woodAlt: '#27578A', block: '#204770', steel: '#B8C4D0', iron: '#353C45', strap: '#262B33', accent: '#F0B429', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.euro_pine;
  const accentHex = resolveHex(accentColor, pal.accent);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palletW = 1.20 * S;
  const palletD = 1.00 * S;
  const boardW = 0.145 * S;
  const runnerH = 0.022 * S;
  const blockH = 0.088 * S;
  const stringerH = 0.022 * S;
  const deckH = 0.028 * S;
  const embedV = 0.004 * S;
  const palletH = runnerH + blockH + stringerH + deckH - embedV * 3;
  const tierStepY = palletH - 0.003 * S;
  const stackTopY = (palletCount - 1) * tierStepY + palletH;
  const hx = palletW * 0.5 - boardW * 0.5;
  const hz = palletD * 0.5 - boardW * 0.5;
  const strapX = 0.265 * S;
  const rNail = 0.008 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, palletW, palletD, boardW, runnerH, blockH, stringerH, deckH,
    embedV, palletH, tierStepY, stackTopY, hx, hz, strapX, rNail, smoothness
  });

  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodAlt = makeMat('mat_pallet_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matBlock = makeMat('mat_pallet_block', 'wood_natural', {
    color: pal.block, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_pallet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_pallet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matStrap = makeMat('mat_pallet_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
  });
  const matAccent = makeMat('mat_pallet_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.42, metalness: 0.08
  });
  const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.euro_pine;
    const aHex = rHex(applied.accentColor, p.accent);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood_alt) matByName.mat_pallet_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_pallet_block) matByName.mat_pallet_block.color.set(p.block);
    if (matByName.mat_pallet_steel) matByName.mat_pallet_steel.color.set(p.steel);
    if (matByName.mat_pallet_iron) matByName.mat_pallet_iron.color.set(p.iron);
    if (matByName.mat_pallet_strap) matByName.mat_pallet_strap.color.set(p.strap);
    if (matByName.mat_pallet_accent) matByName.mat_pallet_accent.color.set(aHex);
    if (matByName.mat_dock_beacon) {
      matByName.mat_dock_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dock_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_dock_beacon, bHex, 1.45);
    }
  });

  const runnerGeo = makeRoundedBox(L.boardW, L.runnerH, L.palletD, 0.004 * S, 1, L.smoothness);
  const blockGeo = makeRoundedBox(L.boardW, L.blockH, L.boardW, 0.005 * S, 1, L.smoothness);
  const stringerGeo = makeRoundedBox(L.palletW, L.stringerH, L.boardW, 0.004 * S, 1, L.smoothness);
  const slatGeo = makeRoundedBox(L.boardW, L.deckH, L.palletD, 0.005 * S, 1, L.smoothness);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const nailGeo = new THREE.SphereGeometry(L.rNail, 6, 4);

  const slatXs = [-L.hx, -L.hx * 0.5, 0, L.hx * 0.5, L.hx];
  const gridXs = [-L.hx, 0, L.hx];
  const gridZs = [-L.hz, 0, L.hz];

  let baseFrontLeftBlock = null;
  let baseRearRightBlock = null;
  let topTierYaw = 0;
  let topTierShiftX = 0;
  let topTierShiftZ = 0;

  for (let tier = 0; tier < palletCount; tier++) {
    const tierGroup = new THREE.Group();
    tierGroup.name = `pallet_tier_${tier + 1}`;
    const baseY = tier * L.tierStepY;
    const yaw = tier === 0 ? 0 : (rand() - 0.5) * (hasStrapping ? 0.032 : 0.095);
    const shiftX = tier === 0 ? 0 : (rand() - 0.5) * (hasStrapping ? 0.010 * S : 0.028 * S);
    const shiftZ = tier === 0 ? 0 : (rand() - 0.5) * (hasStrapping ? 0.010 * S : 0.028 * S);
    tierGroup.position.set(shiftX, baseY, shiftZ);
    tierGroup.rotation.y = yaw;
    animGroup.add(tierGroup);

    if (tier === palletCount - 1) {
      topTierYaw = yaw;
      topTierShiftX = shiftX;
      topTierShiftZ = shiftZ;
    }

    const runnerCenterY = L.runnerH * 0.5;
    const blockCenterY = L.runnerH - L.embedV + L.blockH * 0.5;
    const stringerCenterY = L.runnerH + L.blockH - L.embedV * 2 + L.stringerH * 0.5;
    const deckCenterY = L.runnerH + L.blockH + L.stringerH - L.embedV * 3 + L.deckH * 0.5;

    for (const [ri, rx] of gridXs.entries()) {
      const runner = makeMesh(`pallet_t${tier + 1}_runner_${ri + 1}`, runnerGeo, ri === 1 ? matWoodAlt : matWood);
      runner.position.set(rx, runnerCenterY, 0);
      tierGroup.add(runner);
    }

    for (const [xi, bx] of gridXs.entries()) {
      for (const [zi, bz] of gridZs.entries()) {
        const blk = makeMesh(`pallet_t${tier + 1}_block_${xi}_${zi}`, blockGeo, matBlock);
        blk.position.set(bx, blockCenterY, bz);
        tierGroup.add(blk);
        if (tier === 0 && xi === 0 && zi === 2) baseFrontLeftBlock = blk;
        if (tier === 0 && xi === 2 && zi === 0) baseRearRightBlock = blk;
      }
    }

    for (const [si, sz] of gridZs.entries()) {
      const str = makeMesh(`pallet_t${tier + 1}_stringer_${si + 1}`, stringerGeo, si === 1 ? matWoodAlt : matWood);
      str.position.set(0, stringerCenterY, sz);
      tierGroup.add(str);
    }

    for (const [di, dx] of slatXs.entries()) {
      const slat = makeMesh(`pallet_t${tier + 1}_slat_${di + 1}`, slatGeo, (di + tier) % 2 === 0 ? matWood : matWoodAlt);
      slat.position.set(dx, deckCenterY, 0);
      if (tier === palletCount - 1 && di === 2) markNamedPart(slat);
      tierGroup.add(slat);
    }

    if (tier === 0 || tier === palletCount - 1) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const plate = makeMesh(`pallet_t${tier + 1}_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
          plate.position.set(sx * L.hx, blockCenterY, sz * (L.palletD * 0.5 + 0.002 * S));
          tierGroup.add(plate);

          for (const ny of [-0.018 * S, 0.018 * S]) {
            const nail = makeMesh(`pallet_t${tier + 1}_nail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ny > 0 ? 'u' : 'd'}`, nailGeo, matIron, false);
            nail.position.set(sx * L.hx, blockCenterY + ny, sz * (L.palletD * 0.5 + 0.007 * S));
            tierGroup.add(nail);
          }
        }
      }
    }
  }

  runnerGeo.dispose();
  blockGeo.dispose();
  stringerGeo.dispose();
  slatGeo.dispose();
  bracketGeo.dispose();
  nailGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_pallet_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E140B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#1E140B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EPAL', w * 0.5, h * 0.40, w - 44);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HT-042', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02 });

  if (baseFrontLeftBlock) {
    mountSurfaceDecal('pallet_front_stamp', baseFrontLeftBlock, matStampDecal, [0.115 * S, 0.058 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  if (baseRearRightBlock) {
    mountSurfaceDecal('pallet_rear_stamp', baseRearRightBlock, matStampDecal, [0.115 * S, 0.058 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  if (hasStrapping) {
    const yBot = L.runnerH + 0.008 * S;
    const yTop = L.stackTopY + 0.009 * S;
    const zF = L.palletD * 0.5 + 0.012 * S;
    const zB = -L.palletD * 0.5 - 0.012 * S;
    const cornerCh = 0.014 * S;

    const strapPts = [
      [0, yBot, zF - cornerCh],
      [0, yBot + cornerCh, zF],
      [0, yTop - cornerCh, zF],
      [0, yTop, zF - cornerCh],
      [0, yTop, zB + cornerCh],
      [0, yTop - cornerCh, zB],
      [0, yBot + cornerCh, zB],
      [0, yBot, zB + cornerCh]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 48, 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.24,
      normalHint: [1, 0, 0]
    });
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.6));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.8));

    for (const [si, sx] of [-L.strapX, L.strapX].entries()) {
      const strapMesh = markNamedPart(makeMesh(`pallet_strap_${si + 1}`, strapGeo, matStrap));
      strapMesh.position.set(sx, 0, 0);
      animGroup.add(strapMesh);

      for (const sz of [-1, 1]) {
        const guard = makeMesh(`pallet_corner_guard_${si + 1}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matAccent);
        guard.position.set(sx, L.stackTopY - 0.004 * S, sz * (L.palletD * 0.5 - 0.004 * S));
        animGroup.add(guard);
      }

      const buckle = makeMesh(`pallet_strap_buckle_${si + 1}`, buckleGeo, matSteel);
      buckle.position.set(sx, L.stackTopY + 0.012 * S, 0.04 * S * (si === 0 ? 1 : -1));
      animGroup.add(buckle);
    }

    const tagH = Math.min(0.14 * S, L.stackTopY * 0.45);
    const tagPlateGeo = makeRoundedBox(0.16 * S, tagH, 0.010 * S, 0.003 * S, 1, 2.6);
    const tagPlate = markNamedPart(makeMesh('pallet_shipping_tag', tagPlateGeo, matAccent));
    tagPlate.position.set(L.strapX, Math.max(L.palletH * 0.65, L.stackTopY * 0.56), zF + 0.006 * S);
    animGroup.add(tagPlate);

    const matTagDecal = makeCanvasDecal('mat_cargo_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6F1E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E232B';
      ctx2d.fillRect(0, 0, w, 46);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CARGO LOT 08', w * 0.5, 24, w - 24);
      ctx2d.fillStyle = '#1E232B';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('1500 KG MAX', w * 0.5, 86, w - 24);
      for (let i = 0; i < 16; i++) {
        const bw = (i % 3 === 0) ? 8 : 4;
        ctx2d.fillRect(24 + i * 13, 120, bw, 56);
      }
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.02 });

    mountSurfaceDecal('pallet_tag_label', tagPlate, matTagDecal, [0.145 * S, tagH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    strapGeo.dispose();
    guardGeo.dispose();
    buckleGeo.dispose();
    tagPlateGeo.dispose();
  }

  const beaconGroup = new THREE.Group();
  beaconGroup.name = 'dock_safety_beacon';
  const cosT = Math.cos(topTierYaw);
  const sinT = Math.sin(topTierYaw);
  const localBX = -L.hx;
  const localBZ = L.palletD * 0.5;
  const worldBX = topTierShiftX + localBX * cosT + localBZ * sinT;
  const worldBZ = topTierShiftZ - localBX * sinT + localBZ * cosT;
  beaconGroup.position.set(worldBX, L.stackTopY - L.deckH * 0.5, worldBZ);
  beaconGroup.rotation.y = topTierYaw;
  animGroup.add(beaconGroup);

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const clipMesh = markNamedPart(makeMesh('dock_beacon_housing', clipGeo, matIron));
  clipMesh.position.set(0, 0, 0.006 * S);
  beaconGroup.add(clipMesh);

  const lensGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const lensMesh = markNamedPart(makeMesh('dock_beacon_lens', lensGeo, matBeacon, false));
  lensMesh.position.set(0, 0, 0.022 * S);
  beaconGroup.add(lensMesh);

  clipGeo.dispose();
  lensGeo.dispose();

  addSocket('top_stack', animGroup, [topTierShiftX, L.stackTopY, topTierShiftZ], [0, topTierYaw, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [topTierShiftX - L.palletW * 0.24, L.stackTopY, topTierShiftZ + L.palletD * 0.22], [0, topTierYaw, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [topTierShiftX + L.palletW * 0.24, L.stackTopY, topTierShiftZ - L.palletD * 0.22], [0, topTierYaw, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pallet_stack',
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