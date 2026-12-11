// Asset: stacked_cinder_blocks | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized 2-core hollow cinder block stack with optional timber pallet, tension straps, trowel & night beacon.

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
  affordances: ['placeable_floor', 'destructible_cover', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['construction', 'cinder_block', 'concrete', 'pallet', 'debris', 'industrial', 'site_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper flat tier of the cinder block stack for placing small tools or props',
    slot_1: 'Stepped front-left masonry shelf for placing a trowel, bucket, or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_concrete',
      options: ['raw_concrete', 'weathered_site', 'hazard_depot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackLayers: {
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
    hasSiteProps: {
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
      values: { colorway: 'raw_concrete', accentColor: '', stackLayers: 3, hasPalletAndStraps: true, hasSiteProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Unstrapped Pile',
      values: { colorway: 'weathered_site', accentColor: '', stackLayers: 2, hasPalletAndStraps: false, hasSiteProps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Depot Load',
      values: { colorway: 'hazard_depot', accentColor: '', stackLayers: 4, hasPalletAndStraps: true, hasSiteProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hazard Stack',
      values: { colorway: 'hazard_depot', accentColor: '#FF9E2C', stackLayers: 3, hasPalletAndStraps: true, hasSiteProps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Mason Stack',
      values: { colorway: 'weathered_site', accentColor: '#00E5FF', stackLayers: 4, hasPalletAndStraps: false, hasSiteProps: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'construction_safety_cone',
    'wooden_shipping_pallet',
    'cement_bag_stack',
    'steel_rebar_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_concrete', 'weathered_site', 'hazard_depot'], 'raw_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackLayers = clampInt(options.stackLayers, 2, 4, 3);
  const hasPalletAndStraps = options.hasPalletAndStraps !== undefined ? Boolean(options.hasPalletAndStraps) : true;
  const hasSiteProps = options.hasSiteProps !== undefined ? Boolean(options.hasSiteProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackLayers, hasPalletAndStraps, hasSiteProps, nightMode, scale: scaleVal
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
    raw_concrete: {
      stoneA: '#8B929B',
      stoneB: '#777F88',
      stoneDark: '#5E6670',
      wood: '#9C6B3F',
      woodDark: '#754E2B',
      strap: '#2E333B',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      beacon: '#FF9E2C',
      housing: '#E09F24'
    },
    weathered_site: {
      stoneA: '#7F8488',
      stoneB: '#6C7074',
      stoneDark: '#53575C',
      wood: '#825B3A',
      woodDark: '#5E4128',
      strap: '#38414C',
      steel: '#9DA8B4',
      brass: '#C69546',
      beacon: '#00E5FF',
      housing: '#444C56'
    },
    hazard_depot: {
      stoneA: '#868E99',
      stoneB: '#707884',
      stoneDark: '#525964',
      wood: '#A67242',
      woodDark: '#6E4726',
      strap: '#262B33',
      steel: '#BCC8D4',
      brass: '#E2AC3E',
      beacon: '#FF9E2C',
      housing: '#F2B124'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const blkL = 0.40 * S;
  const blkW = 0.20 * S;
  const blkH = 0.20 * S;
  const blkBevel = 0.008 * S;
  const blkGap = 0.008 * S;
  const palletW = 0.96 * S;
  const palletD = 0.96 * S;
  const palletBotH = 0.018 * S;
  const palletStrH = 0.086 * S;
  const palletTopH = 0.020 * S;
  const palletH = palletBotH + palletStrH + palletTopH;
  const stackBaseY = hasPalletAndStraps ? palletH : 0;
  const layerStepY = blkH - 0.002 * S;
  const lowerFullH = (stackLayers - 1) * layerStepY;
  const shelfY = stackBaseY + lowerFullH;
  const topY = stackBaseY + stackLayers * layerStepY;
  const stackHalfX = blkL + blkGap * 0.5;
  const stackHalfZ = blkW * 2 + blkGap * 1.5;

  const L = strictLayout({
    S, stackLayers, hasPalletAndStraps, hasSiteProps,
    blkL, blkW, blkH, blkBevel, blkGap,
    palletW, palletD, palletBotH, palletStrH, palletTopH, palletH,
    stackBaseY, layerStepY, lowerFullH, shelfY, topY,
    stackHalfX, stackHalfZ
  });

  const matStoneA = makeMat('mat_cinder_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.90, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_cinder_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_cinder_mortar', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.92, metalness: 0.01,
    microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pallet_runner', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_poly_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.44, metalness: 0.06,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHousing = makeMat('mat_beacon_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.08
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cinder_stone_a) matByName.mat_cinder_stone_a.color.set(p.stoneA);
    if (matByName.mat_cinder_stone_b) matByName.mat_cinder_stone_b.color.set(p.stoneB);
    if (matByName.mat_cinder_mortar) matByName.mat_cinder_mortar.color.set(p.stoneDark);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_pallet_runner) matByName.mat_pallet_runner.color.set(p.woodDark);
    if (matByName.mat_poly_strap) matByName.mat_poly_strap.color.set(p.strap);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_beacon_housing) matByName.mat_beacon_housing.color.set(p.housing);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.55);
    }
  });

  // 1. Hollow 2-core CMU cinder block reusable geometry
  const halfL = L.blkL * 0.5;
  const halfW = L.blkW * 0.5;
  const wallT = 0.036 * S;
  const webHalf = 0.018 * S;
  const hOutX = halfL - wallT;
  const hOutZ = halfW - wallT;
  const outerRect = [
    [-halfL, -halfW],
    [halfL, -halfW],
    [halfL, halfW],
    [-halfL, halfW]
  ];
  const holeL = [
    [-hOutX, -hOutZ],
    [-hOutX, hOutZ],
    [-webHalf, hOutZ],
    [-webHalf, -hOutZ]
  ];
  const holeR = [
    [webHalf, -hOutZ],
    [webHalf, hOutZ],
    [hOutX, hOutZ],
    [hOutX, -hOutZ]
  ];
  const blockGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(outerRect, L.blkH - 2 * L.blkBevel, L.blkBevel, {
      axis: 'y',
      cornerRadius: 0.010 * S,
      cornerSegments: 2,
      bevelSegments: 2,
      holes: [holeL, holeR]
    }),
    0.14
  );

  // 2. Optional timber shipping pallet + metal corner brackets + shipping stencil
  let frontDeckSlat = null;
  if (L.hasPalletAndStraps) {
    const botBoardGeo = makeRoundedBox(L.palletW, L.palletBotH, 0.115 * S, 0.005 * S, 1, 2.6);
    for (const [idx, bz] of [-0.41 * S, 0, 0.41 * S].entries()) {
      const m = makeMesh(`pallet_bot_board_${idx + 1}`, botBoardGeo, matWoodDark);
      m.position.set(0, L.palletBotH * 0.5, bz);
      animGroup.add(m);
    }
    botBoardGeo.dispose();

    const runnerGeo = makeRoundedBox(0.068 * S, L.palletStrH, L.palletD - 0.022 * S, 0.006 * S, 1, 2.6);
    for (const [idx, rx] of [-0.41 * S, 0, 0.41 * S].entries()) {
      const m = markNamedPart(makeMesh(`pallet_runner_${idx + 1}`, runnerGeo, matWoodDark));
      m.position.set(rx, L.palletBotH + L.palletStrH * 0.5, 0);
      animGroup.add(m);
    }
    runnerGeo.dispose();

    const topSlatGeo = makeRoundedBox(L.palletW, L.palletTopH, 0.118 * S, 0.005 * S, 1, 2.5);
    const slatCount = 6;
    for (let i = 0; i < slatCount; i++) {
      const t = i / (slatCount - 1);
      const sz = (-0.415 + t * 0.83) * S;
      const slat = makeMesh(`pallet_top_slat_${i + 1}`, topSlatGeo, matWood);
      slat.position.set(0, L.palletBotH + L.palletStrH + L.palletTopH * 0.5, sz);
      animGroup.add(slat);
      if (i === slatCount - 1) frontDeckSlat = slat;
    }
    topSlatGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.palletStrH + 0.014 * S, 0.056 * S, 0.007 * S, 1, 2.8));
    const nailGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const br = makeMesh(`pallet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
        br.position.set(sx * (L.palletW * 0.5 - 0.022 * S), L.palletBotH + L.palletStrH * 0.5, sz * (L.palletD * 0.5 - 0.022 * S));
        animGroup.add(br);

        const nail = makeMesh(`pallet_nail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, nailGeo, matSteel);
        nail.position.set(sx * (L.palletW * 0.5 - 0.036 * S), L.palletH + 0.002 * S, sz * (L.palletD * 0.5 - 0.036 * S));
        animGroup.add(nail);
      }
    }
    bracketGeo.dispose();
    nailGeo.dispose();

    // Front pallet shipping placard + stencil decal
    const placardGeo = makeRoundedBox(0.28 * S, 0.078 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    const placard = markNamedPart(makeMesh('pallet_stencil_plate', placardGeo, matWood));
    placard.position.set(0, L.palletBotH + L.palletStrH * 0.52, L.palletD * 0.5 - 0.006 * S);
    animGroup.add(placard);
    placardGeo.dispose();

    const matStencilDecal = makeCanvasDecal('mat_pallet_stencil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#F2B124';
      for (let sx = -h; sx < w + h; sx += 24) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 10, 0);
        ctx2d.lineTo(sx - 6, 16);
        ctx2d.lineTo(sx - 16, 16);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#E8EEF5';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 20, w - 12, h - 26);
      ctx2d.fillStyle = '#F4F7FA';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CMU-400 · 640KG', w * 0.5, h * 0.62, w - 28);
    }, { width: 256, height: 96, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('pallet_front_stencil', placard, matStencilDecal, [0.24 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Cross-bonded interlocking cinder block stack (stepped asymmetric top course)
  let blockCount = 0;
  for (let ly = 0; ly < L.stackLayers; ly++) {
    const isOdd = ly % 2 === 1;
    const isTop = ly === L.stackLayers - 1;
    const yPos = L.stackBaseY + ly * L.layerStepY + L.blkH * 0.5;

    if (!isOdd) {
      for (let ix = 0; ix < 2; ix++) {
        for (let iz = 0; iz < 4; iz++) {
          if (isTop && ((ix === 1 && iz >= 2) || (ix === 0 && iz === 3))) continue;
          blockCount += 1;
          const cx = (ix - 0.5) * (L.blkL + L.blkGap) + (rand() - 0.5) * 0.005 * S;
          const cz = (iz - 1.5) * (L.blkW + L.blkGap) + (rand() - 0.5) * 0.005 * S;
          const yaw = (rand() - 0.5) * 0.032;
          const mat = (ly + ix + iz) % 3 === 0 ? matStoneB : matStoneA;
          const blk = makeMesh(`cinder_block_l${ly + 1}_${blockCount}`, blockGeo, mat);
          blk.position.set(cx, yPos, cz);
          blk.rotation.y = yaw;
          if (ly === 0 && ix === 0 && iz === 0) markNamedPart(blk);
          animGroup.add(blk);
        }
      }
    } else {
      for (let ix = 0; ix < 4; ix++) {
        for (let iz = 0; iz < 2; iz++) {
          if (isTop && ((ix >= 2 && iz === 1) || (ix === 3 && iz === 0))) continue;
          blockCount += 1;
          const cx = (ix - 1.5) * (L.blkW + L.blkGap) + (rand() - 0.5) * 0.005 * S;
          const cz = (iz - 0.5) * (L.blkL + L.blkGap) + (rand() - 0.5) * 0.005 * S;
          const yaw = Math.PI * 0.5 + (rand() - 0.5) * 0.032;
          const mat = (ly + ix + iz) % 3 === 0 ? matStoneB : matStoneA;
          const blk = makeMesh(`cinder_block_l${ly + 1}_${blockCount}`, blockGeo, mat);
          blk.position.set(cx, yPos, cz);
          blk.rotation.y = yaw;
          if (ly === 1 && ix === 0 && iz === 0) markNamedPart(blk);
          animGroup.add(blk);
        }
      }
    }
  }

  // 4. Tensioned perimeter poly-straps & steel crimp seals around lower full courses
  if (L.hasPalletAndStraps) {
    const strapBotY = L.palletBotH + L.palletStrH - 0.004 * S;
    const strapTopY = L.shelfY + 0.006 * S;
    const strapZ = L.stackHalfZ + 0.010 * S;
    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.052 * S, 0.003 * S, 1, 2.8));

    for (const [sIdx, sx] of [-0.21 * S, 0.21 * S].entries()) {
      const loopPts = [
        [sx, strapBotY, -strapZ],
        [sx, strapTopY, -strapZ],
        [sx, strapTopY, strapZ],
        [sx, strapBotY, strapZ]
      ];
      const strapGeo = makeTaperedTube(loopPts, 0.012 * S, 24, 8, {
        closed: true,
        profile: 'strap',
        aspect: 0.28,
        normalHint: [1, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`tension_strap_${sIdx + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const seal = makeMesh(`strap_crimp_seal_${sIdx + 1}`, sealGeo, matSteel);
      seal.position.set(sx, strapTopY + 0.004 * S, 0);
      animGroup.add(seal);
    }
    sealGeo.dispose();
  }

  // 5. Ground rubble chips around base (ensures rich silhouette & >= 16 meshes in every preset)
  const chipSpecs = [
    [-L.stackHalfX - 0.08 * S, L.stackHalfZ - 0.14 * S, 0.042 * S, 0.5],
    [L.stackHalfX + 0.07 * S, -L.stackHalfZ + 0.12 * S, 0.036 * S, 1.4],
    [-L.stackHalfX + 0.14 * S, -L.stackHalfZ - 0.07 * S, 0.045 * S, 2.3],
    [L.stackHalfX - 0.16 * S, L.stackHalfZ + 0.08 * S, 0.034 * S, 3.1],
    [0.04 * S, L.stackHalfZ + 0.09 * S, 0.028 * S, 4.0]
  ];
  for (const [idx, spec] of chipSpecs.entries()) {
    const [cx, cz, rChip, rotY] = spec;
    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rChip, {
      wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.8, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 11 + idx * 5
    })));
    const chip = makeMesh(`concrete_rubble_${idx + 1}`, chipGeo, idx % 2 === 0 ? matStoneDark : matStoneB);
    chip.position.set(cx, rChip * 0.42, cz);
    chip.rotation.y = rotY;
    animGroup.add(chip);
    chipGeo.dispose();
  }

  // 6. Optional Site Props: Mason's trowel, galvanized mortar bucket, spare block & clip-on LED beacon
  if (L.hasSiteProps) {
    // 6a. Mason's Trowel resting on the stepped front-left shelf
    const trowelX = 0.21 * S;
    const trowelZ = 0.21 * S;
    const bladePts = [
      [0, 0.11 * S],
      [0.056 * S, 0.015 * S],
      [0.042 * S, -0.055 * S],
      [-0.042 * S, -0.055 * S],
      [-0.056 * S, 0.015 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.008 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const trowelBlade = markNamedPart(makeMesh('mason_trowel_blade', bladeGeo, matSteel));
    trowelBlade.position.set(trowelX, L.shelfY + 0.005 * S, trowelZ);
    trowelBlade.rotation.y = -0.45;
    animGroup.add(trowelBlade);
    bladeGeo.dispose();

    const shankGeo = makeTaperedTube([
      [trowelX + 0.02 * S, L.shelfY + 0.008 * S, trowelZ - 0.04 * S],
      [trowelX + 0.03 * S, L.shelfY + 0.042 * S, trowelZ - 0.065 * S],
      [trowelX + 0.048 * S, L.shelfY + 0.048 * S, trowelZ - 0.098 * S]
    ], [0.007 * S, 0.006 * S, 0.007 * S], 10, 8);
    const trowelShank = makeMesh('mason_trowel_shank', shankGeo, matSteel);
    animGroup.add(trowelShank);
    shankGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0.004 * S],
      [0.016 * S, 0.028 * S],
      [0.019 * S, 0.072 * S],
      [0.015 * S, 0.106 * S],
      [0, 0.112 * S]
    ], 12);
    const trowelHandle = makeMesh('mason_trowel_handle', handleGeo, matWood);
    trowelHandle.position.set(trowelX + 0.048 * S, L.shelfY + 0.048 * S, trowelZ - 0.096 * S);
    trowelHandle.rotation.set(-Math.PI * 0.48, -0.45, 0);
    animGroup.add(trowelHandle);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0.002 * S],
      [0.015 * S, 0.018 * S],
      [0, 0.020 * S]
    ], 10);
    const ferrule = makeMesh('mason_trowel_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(trowelX + 0.046 * S, L.shelfY + 0.048 * S, trowelZ - 0.092 * S);
    ferrule.rotation.set(-Math.PI * 0.48, -0.45, 0);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    // 6b. Galvanized Mortar Bucket on the upper-rear terrace
    const bktX = -0.20 * S;
    const bktZ = -0.18 * S;
    const bktH = 0.21 * S;
    const rBktBot = 0.088 * S;
    const rBktTop = 0.118 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [rBktBot, 0],
      [rBktTop, bktH - 0.012 * S],
      [rBktTop + 0.008 * S, bktH],
      [rBktTop - 0.008 * S, bktH],
      [rBktTop - 0.012 * S, bktH - 0.055 * S],
      [0, bktH - 0.055 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('mortar_bucket', bucketGeo, matSteel));
    bucketMesh.position.set(bktX, L.topY - 0.002 * S, bktZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const mortarFillGeo = makeSmoothBlob(rBktTop * 0.86, {
      wSeg: 10, hSeg: 6, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 23
    });
    const mortarFill = makeMesh('mortar_bucket_fill', mortarFillGeo, matStoneDark);
    mortarFill.position.set(bktX, L.topY + bktH - 0.052 * S, bktZ);
    animGroup.add(mortarFill);
    mortarFillGeo.dispose();

    const bailGeo = makeTaperedTube([
      [bktX - rBktTop, L.topY + bktH - 0.014 * S, bktZ],
      [bktX - rBktTop * 0.72, L.topY + bktH - 0.018 * S, bktZ + rBktTop * 0.82],
      [bktX, L.topY + bktH - 0.022 * S, bktZ + rBktTop * 1.08],
      [bktX + rBktTop * 0.72, L.topY + bktH - 0.018 * S, bktZ + rBktTop * 0.82],
      [bktX + rBktTop, L.topY + bktH - 0.014 * S, bktZ]
    ], 0.005 * S, 16, 6);
    const bailMesh = makeMesh('mortar_bucket_bail', bailGeo, matBrass);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // 6c. Clip-on Construction LED Warning Beacon (day/night focal affordance)
    const bcnX = -0.26 * S;
    const bcnZ = 0.14 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.086 * S, 0.008 * S, 1, 2.8));
    const bcnBase = markNamedPart(makeMesh('hazard_beacon_base', clampGeo, matHousing));
    bcnBase.position.set(bcnX, L.topY + 0.018 * S, bcnZ);
    animGroup.add(bcnBase);
    clampGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.004 * S],
      [0.038 * S, 0.038 * S],
      [0.032 * S, 0.072 * S],
      [0.018 * S, 0.086 * S],
      [0, 0.090 * S]
    ], 14);
    const bcnLens = markNamedPart(makeMesh('hazard_beacon_lens', lensGeo, matBeacon, false));
    bcnLens.position.set(bcnX, L.topY + 0.036 * S, bcnZ);
    animGroup.add(bcnLens);
    lensGeo.dispose();

    const capRingGeo = makeLatheProfile([
      [0.034 * S, 0],
      [0.042 * S, 0.004 * S],
      [0.042 * S, 0.016 * S],
      [0.034 * S, 0.018 * S]
    ], 14);
    const bcnRing = makeMesh('hazard_beacon_collar', capRingGeo, matSteel);
    bcnRing.position.set(bcnX, L.topY + 0.034 * S, bcnZ);
    animGroup.add(bcnRing);
    capRingGeo.dispose();

    // 6d. Spare Cinder Block resting flat on the ground beside the stack (sum-of-radii spaced)
    const spareX = (L.hasPalletAndStraps ? L.palletW * 0.5 : L.stackHalfX) + L.blkW * 0.65 + 0.06 * S;
    const spareZ = 0.24 * S;
    const spareBlk = markNamedPart(makeMesh('cinder_block_spare', blockGeo, matStoneB));
    spareBlk.position.set(spareX, L.blkH * 0.5, spareZ);
    spareBlk.rotation.y = 1.12;
    animGroup.add(spareBlk);
  }

  blockGeo.dispose();

  // Keep reference to frontDeckSlat if needed for future decal expansion
  void frontDeckSlat;

  addSocket('top_stack', animGroup, [0.06 * S, L.topY, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0.22 * S, L.shelfY, 0.20 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cinder_stack',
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