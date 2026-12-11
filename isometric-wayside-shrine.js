// Asset: isometric_wayside_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Isometric wayside sanctuary shrine prop with recessed alcove, flared roof, glowing spirit core, and optional flanking stone lanterns.
export const meta = {
  id: 'isometric_wayside_shrine',
  name: 'Isometric Wayside Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'checkpoint_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['isometric', 'shrine', 'prop', 'altar', 'trigger', 'fantasy', 'sanctuary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed shrine sanctuary niche for relics or spirit orbs',
    slot_1: 'Front stone offering tray for candles, incense, or loot pickups',
    top_stack: 'Top finial crown of the shrine roof for status VFX or floating quest icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_granite',
      options: ['moss_granite', 'vermilion_cedar', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasSideLanterns: {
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
      label: 'Mossy Granite Shrine',
      values: { colorway: 'moss_granite', accentColor: '', shrineHeight: 1.85, hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wayside Altar',
      values: { colorway: 'moss_granite', accentColor: '', shrineHeight: 1.45, hasSideLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vermilion Sanctuary',
      values: { colorway: 'vermilion_cedar', accentColor: '', shrineHeight: 2.35, hasSideLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Shrine',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', shrineHeight: 1.95, hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Cedar Waypoint',
      values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', shrineHeight: 1.70, hasSideLanterns: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_path_lantern',
    'ritual_incense_brazier',
    'mossy_torii_arch',
    'wooden_offering_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeGroundFoliageClump,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_granite', 'vermilion_cedar', 'obsidian_arcane'], 'moss_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.45, 2.35, 1.85);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, hasSideLanterns, nightMode, scale: scaleVal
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
    moss_granite: {
      stone: '#808892',
      stoneDark: '#555D67',
      timber: '#8A5C36',
      roof: '#4A5B6B',
      moss: '#56A846',
      brass: '#D4A24C',
      core: '#FF9E2C'
    },
    vermilion_cedar: {
      stone: '#8B8984',
      stoneDark: '#5A5854',
      timber: '#B83B32',
      roof: '#3C4756',
      moss: '#4D9444',
      brass: '#E2B452',
      core: '#FFAE34'
    },
    obsidian_arcane: {
      stone: '#4B5260',
      stoneDark: '#303642',
      timber: '#4E3B4F',
      roof: '#2E394A',
      moss: '#3A7A58',
      brass: '#B8C4D0',
      core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_granite;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const plinthW = (hasSideLanterns ? 1.56 : 1.18) * S;
  const plinthD = 1.12 * S;
  const step1H = 0.14 * S;
  const step2W = 0.96 * S;
  const step2D = 0.86 * S;
  const step2H = 0.12 * S;
  const plinthTopY = step1H + step2H;

  const pedestalW = 0.72 * S;
  const pedestalD = 0.64 * S;
  const pedestalH = Math.max(0.28 * S, totalH * 0.20);
  const altarCapH = 0.075 * S;
  const altarTopY = plinthTopY + pedestalH + altarCapH;

  const houseW = 0.68 * S;
  const houseD = 0.56 * S;
  const houseH = Math.max(0.42 * S, totalH * 0.30);
  const houseTopY = altarTopY + houseH;

  const eaveH = 0.07 * S;
  const roofBaseY = houseTopY + eaveH;
  const roofW = 1.14 * S;
  const roofD = 0.94 * S;
  const roofPitchH = Math.max(0.32 * S, totalH * 0.21);
  const roofThick = 0.062 * S;
  const roofSag = 0.24;
  const spireBaseY = roofBaseY + roofPitchH + roofThick * 0.35;
  const lanternX = Math.max(step2W * 0.5 + 0.18 * S, plinthW * 0.5 - 0.17 * S);
  const lanternZ = 0.16 * S;
  const rPillar = 0.044 * S;
  const rCore = 0.078 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, step1H, step2W, step2D, step2H, plinthTopY,
    pedestalW, pedestalD, pedestalH, altarCapH, altarTopY,
    houseW, houseD, houseH, houseTopY,
    eaveH, roofBaseY, roofW, roofD, roofPitchH, roofThick, roofSag, spireBaseY,
    lanternX, lanternZ, rPillar, rCore
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.62, metalness: 0.06,
    microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_shrine_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'bark'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
    if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.26);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.45);
    }
  });

  // 1. Stepped Isometric Stone Plinth & Foundation
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.step1H, L.plinthD, 0.022 * S, 2, smoothVal, 0.96));
  const plinthLower = markNamedPart(makeMesh('shrine_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H + 0.012 * S, L.step2D, 0.018 * S, 2, smoothVal, 0.96));
  const plinthUpper = markNamedPart(makeMesh('shrine_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.step1H + L.step2H * 0.5 - 0.006 * S, -0.02 * S);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.step2H * 0.72, 0.22 * S, 0.014 * S, 2, smoothVal, 0.97));
  const frontStep = markNamedPart(makeMesh('shrine_front_step', frontStepGeo, matStone));
  frontStep.position.set(0, L.step1H + L.step2H * 0.36 - 0.008 * S, L.step2D * 0.5 + 0.06 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.016 * S, 1, 2.8, 0.92));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const curb = makeMesh(`plinth_bolster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curbGeo, matStone);
      curb.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.step1H + 0.032 * S, sz * (L.plinthD * 0.5 - 0.075 * S));
      curb.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(curb);
    }
  }
  curbGeo.dispose();

  // Asymmetric moss cushions & ground grass tufts for isometric silhouette
  const mossConfigs = [
    [-L.step2W * 0.44, L.step1H + 0.01 * S, -L.step2D * 0.40, 0.095 * S, 1.35, 0.48, 0.95],
    [L.step2W * 0.42, L.step1H + 0.01 * S, L.step2D * 0.36, 0.082 * S, 1.15, 0.45, 1.1],
    [-L.plinthW * 0.38, 0.025 * S, L.plinthD * 0.48, 0.072 * S, 1.25, 0.44, 0.85]
  ];
  mossConfigs.forEach(([mx, my, mz, mr, sx, sy, sz], idx) => {
    const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + idx * 5 });
    const mMesh = makeMesh(`shrine_moss_pad_${idx + 1}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    mMesh.rotation.y = rand() * Math.PI * 2;
    animGroup.add(mMesh);
    mGeo.dispose();
  });

  const tuftCoords = [
    [-L.plinthW * 0.44, 0.01 * S, -L.plinthD * 0.44],
    [L.plinthW * 0.43, 0.01 * S, -L.plinthD * 0.36],
    [L.step2W * 0.46, L.step1H - 0.01 * S, L.step2D * 0.44]
  ];
  tuftCoords.forEach(([tx, ty, tz], idx) => {
    const tuft = makeGroundFoliageClump(`shrine_grass_tuft_${idx + 1}`, matMoss, {
      blades: 5, width: 0.042 * S, height: 0.13 * S, tiltDeg: 26
    });
    tuft.position.set(tx, ty, tz);
    tuft.rotation.y = rand() * Math.PI * 2;
    animGroup.add(tuft);
  });

  // 2. Sculpted Altar Pedestal & Offering Tray
  const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH + 0.016 * S, L.pedestalD, 0.020 * S, 2, smoothVal, 0.92));
  const pedestalMesh = markNamedPart(makeMesh('shrine_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, L.plinthTopY + L.pedestalH * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const altarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.09 * S, L.altarCapH, L.pedestalD + 0.09 * S, 0.016 * S, 2, smoothVal, 1.04));
  const altarCap = markNamedPart(makeMesh('shrine_altar_cap', altarCapGeo, matStoneDark));
  altarCap.position.set(0, L.plinthTopY + L.pedestalH + L.altarCapH * 0.5 - 0.006 * S, -0.02 * S);
  animGroup.add(altarCap);
  altarCapGeo.dispose();

  const offeringTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.068 * S, 0.24 * S, 0.012 * S, 2, smoothVal, 1.05));
  const offeringTray = markNamedPart(makeMesh('shrine_offering_tray', offeringTrayGeo, matStone));
  offeringTray.position.set(0, L.altarTopY - 0.018 * S, L.pedestalD * 0.5 + 0.11 * S);
  animGroup.add(offeringTray);
  offeringTrayGeo.dispose();

  const brazierBowlGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.065 * S, 0.018 * S], [0.048 * S, 0.028 * S],
    [0.082 * S, 0.062 * S], [0.072 * S, 0.068 * S], [0.056 * S, 0.042 * S], [0, 0.040 * S]
  ], 14);
  const brazierBowl = markNamedPart(makeMesh('offering_incense_bowl', brazierBowlGeo, matBrass));
  brazierBowl.position.set(0, L.altarTopY + 0.008 * S, L.pedestalD * 0.5 + 0.11 * S);
  animGroup.add(brazierBowl);
  brazierBowlGeo.dispose();

  const emberGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 3 });
  const emberMesh = makeMesh('offering_bowl_ember', emberGeo, matCore, false);
  emberMesh.position.set(0, L.altarTopY + 0.052 * S, L.pedestalD * 0.5 + 0.11 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // 3. Recessed Sanctuary Niche, Pillars & Hanging Brass Bell
  const houseGeo = makeRecessedPanel(L.houseW, L.houseH, L.houseD, 0.095 * S, L.houseD * 0.62, 0.016 * S, { upAxis: '+z' });
  const houseMesh = markNamedPart(makeMesh('shrine_sanctuary_body', houseGeo, matTimber));
  houseMesh.position.set(0, L.altarTopY + L.houseH * 0.5 - 0.010 * S, -0.02 * S);
  animGroup.add(houseMesh);
  houseGeo.dispose();

  const pillarGeo = makeLatheProfile([
    [0, 0], [L.rPillar * 1.32, 0], [L.rPillar * 1.32, 0.035 * S], [L.rPillar * 1.05, 0.065 * S],
    [L.rPillar * 0.94, L.houseH * 0.52], [L.rPillar * 0.88, L.houseH - 0.055 * S],
    [L.rPillar * 1.24, L.houseH - 0.025 * S], [L.rPillar * 1.24, L.houseH + 0.015 * S], [0, L.houseH + 0.015 * S]
  ], 12);
  const collarRingGeo = new THREE.TorusGeometry(L.rPillar * 1.04, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const px = sx * (L.houseW * 0.5 + 0.018 * S);
    const pzFront = L.houseD * 0.5 - 0.02 * S;
    const pzBack = -L.houseD * 0.5 - 0.02 * S;

    const frontPillar = markNamedPart(makeMesh(`shrine_pillar_front_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matTimber));
    frontPillar.position.set(px, L.altarTopY - 0.012 * S, pzFront);
    animGroup.add(frontPillar);

    const brassBand = makeMesh(`shrine_pillar_collar_${sx > 0 ? 'l' : 'r'}`, collarRingGeo, matBrass);
    brassBand.rotation.x = Math.PI / 2;
    brassBand.position.set(px, L.altarTopY + L.houseH * 0.78, pzFront);
    animGroup.add(brassBand);

    const rearPillar = makeMesh(`shrine_pillar_rear_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matStoneDark);
    rearPillar.position.set(px, L.altarTopY - 0.012 * S, pzBack);
    animGroup.add(rearPillar);
  }
  pillarGeo.dispose();
  collarRingGeo.dispose();

  // Rear architectural timber ribs for back-3/4 visual richness
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.houseH * 0.92, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const rx of [-0.18 * S, 0.18 * S]) {
    const rib = makeMesh(`shrine_back_rib_${rx > 0 ? 'l' : 'r'}`, backRibGeo, matStoneDark);
    rib.position.set(rx, L.altarTopY + L.houseH * 0.48, -L.houseD * 0.5 - 0.028 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  // Asymmetric hanging wooden prayer plaque on right-front pillar
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const plaque = makeMesh('shrine_prayer_plaque', plaqueGeo, matBrass);
  plaque.position.set(-(L.houseW * 0.5 + 0.068 * S), L.altarTopY + L.houseH * 0.60, L.houseD * 0.5 - 0.01 * S);
  plaque.rotation.set(0.06, -0.35, 0.08);
  animGroup.add(plaque);
  plaqueGeo.dispose();
  makeStrutBetween(
    'shrine_plaque_cord',
    [-(L.houseW * 0.5 + 0.022 * S), L.altarTopY + L.houseH * 0.76, L.houseD * 0.5 - 0.015 * S],
    [-(L.houseW * 0.5 + 0.066 * S), L.altarTopY + L.houseH * 0.66, L.houseD * 0.5 - 0.01 * S],
    0.006 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
  );

  // Overhead front lintel & hanging brass temple bell
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.16 * S, 0.062 * S, 0.074 * S, 0.012 * S, 2, smoothVal));
  const lintelMesh = markNamedPart(makeMesh('shrine_front_lintel', lintelGeo, matTimber));
  lintelMesh.position.set(0, L.houseTopY - 0.022 * S, L.houseD * 0.5 - 0.015 * S);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const bellTopY = L.houseTopY - 0.048 * S;
  const bellDropY = bellTopY - 0.075 * S;
  makeStrutBetween('shrine_bell_rod', [0, bellTopY + 0.012 * S, L.houseD * 0.5 - 0.015 * S], [0, bellDropY, L.houseD * 0.5 - 0.015 * S], 0.008 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
  const bellGeo = makeLatheProfile([
    [0, -0.055 * S], [0.044 * S, -0.055 * S], [0.046 * S, -0.036 * S],
    [0.034 * S, 0.005 * S], [0.020 * S, 0.034 * S], [0, 0.042 * S]
  ], 14);
  const bellMesh = markNamedPart(makeMesh('shrine_hanging_bell', bellGeo, matBrass));
  bellMesh.position.set(0, bellDropY - 0.035 * S, L.houseD * 0.5 - 0.015 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // 4. Recessed Sanctuary Lotus Pedestal & Animated Spirit Core (`core_pivot`)
  const coreDishGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.115 * S, 0.024 * S], [0.084 * S, 0.048 * S],
    [0.105 * S, 0.068 * S], [0.070 * S, 0.056 * S], [0, 0.052 * S]
  ], 14);
  const coreDish = markNamedPart(makeMesh('shrine_core_dish', coreDishGeo, matBrass));
  coreDish.position.set(0, L.altarTopY - 0.004 * S, 0.02 * S);
  animGroup.add(coreDish);
  coreDishGeo.dispose();

  const coreCenterY = L.altarTopY + L.houseH * 0.44;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  crystalGeo.scale(0.76, 1.38, 0.76);
  const crystalMesh = markNamedPart(makeMesh('shrine_spirit_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.011 * S, 8, 22);
  const haloRing = makeMesh('shrine_core_ring', haloRingGeo, matBrass, false);
  haloRing.rotation.set(0.45, 0.2, 0.35);
  haloRing.userData.allowFloat = true;
  corePivot.add(haloRing);
  haloRingGeo.dispose();

  // 5. Flared Curved Shrine Roof, Ridge Finials & Lotus Spire
  const eaveCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.14 * S, L.eaveH + 0.014 * S, L.houseD + 0.14 * S, 0.014 * S, 2, smoothVal, 1.08));
  const eaveCornice = markNamedPart(makeMesh('shrine_eave_cornice', eaveCorniceGeo, matTimber));
  eaveCornice.position.set(0, L.houseTopY + L.eaveH * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(eaveCornice);
  eaveCorniceGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('shrine_flared_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY - 0.012 * S, -0.02 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeW = L.roofW * 0.86;
  const ridgeY = L.roofBaseY - 0.012 * S + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.42;
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(ridgeW, 0.068 * S, 0.095 * S, 0.014 * S, 2, smoothVal));
  const ridgeBeam = markNamedPart(makeMesh('shrine_roof_ridge', ridgeGeo, matStoneDark));
  ridgeBeam.position.set(0, ridgeY, -0.02 * S);
  animGroup.add(ridgeBeam);
  ridgeGeo.dispose();

  // Upturned ridge end finials
  const finialPts = [
    [-0.03 * S, 0], [0.055 * S, 0], [0.088 * S, 0.075 * S],
    [0.058 * S, 0.115 * S], [0.012 * S, 0.088 * S], [-0.03 * S, 0.055 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.062 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`shrine_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sx * (ridgeW * 0.5 - 0.02 * S), ridgeY + 0.012 * S, -0.02 * S);
    if (sx < 0) finial.rotation.y = Math.PI;
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Central lotus roof spire (strong top-down focal point)
  const spireGeo = makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.092 * S, 0.028 * S], [0.056 * S, 0.052 * S],
    [0.068 * S, 0.082 * S], [0.038 * S, 0.118 * S], [0.044 * S, 0.148 * S],
    [0.014 * S, 0.195 * S], [0, 0.215 * S]
  ], 14);
  const spireMesh = markNamedPart(makeMesh('shrine_roof_spire', spireGeo, matBrass));
  spireMesh.position.set(0, ridgeY + 0.022 * S, -0.02 * S);
  animGroup.add(spireMesh);
  spireGeo.dispose();

  // Front & back circular medallion bosses with crisp civilization motif decals
  const matSealDecal = makeCanvasDecal('mat_shrine_seal_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#2E3642',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24, clipCircle: true });

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.036 * S, 0.014 * S, 2, 2.6));
  const frontBoss = makeMesh('shrine_front_crest_boss', bossGeo, matStoneDark);
  frontBoss.position.set(0, L.plinthTopY + L.pedestalH * 0.52, L.pedestalD * 0.5 - 0.008 * S);
  animGroup.add(frontBoss);

  const rearBoss = makeMesh('shrine_rear_crest_boss', bossGeo, matStoneDark);
  rearBoss.position.set(0, L.altarTopY + L.houseH * 0.52, -L.houseD * 0.5 - 0.028 * S);
  animGroup.add(rearBoss);
  bossGeo.dispose();

  mountSurfaceDecal('shrine_front_seal_decal', frontBoss, matSealDecal, [0.135 * S, 0.135 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('shrine_rear_seal_decal', rearBoss, matSealDecal, [0.135 * S, 0.135 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Flanking Stone Wayside Lanterns (`hasSideLanterns`)
  if (hasSideLanterns) {
    const lanternH = Math.min(0.92 * S, L.altarTopY + 0.18 * S);
    const lBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.016 * S, 2, smoothVal, 0.90));
    const lShaftGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.056 * S, 0.04 * S],
      [0.044 * S, lanternH * 0.42], [0.068 * S, lanternH * 0.50], [0.095 * S, lanternH * 0.56], [0, lanternH * 0.56]
    ], 12);
    const lBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.16 * S, 0.014 * S, 1, 2.8));
    const lCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0));
    const lCapGeo = makeFlaredRoof(0.32 * S, 0.13 * S, 0.32 * S, 0.032 * S, 0.20, { ridgeAxis: 'x' });
    const lKnobGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.036 * S, 0.022 * S], [0.014 * S, 0.052 * S], [0, 0.062 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.lanternX;
      const lz = L.lanternZ;
      const yawJitter = (rand() - 0.5) * 0.07;

      const lBase = markNamedPart(makeMesh(`shrine_lantern_base_${tag}`, lBaseGeo, matStone));
      lBase.position.set(lx, L.step1H + 0.038 * S, lz);
      lBase.rotation.y = yawJitter;
      animGroup.add(lBase);

      const lShaft = makeMesh(`shrine_lantern_shaft_${tag}`, lShaftGeo, matStoneDark);
      lShaft.position.set(lx, L.step1H + 0.075 * S, lz);
      animGroup.add(lShaft);

      const boxY = L.step1H + 0.075 * S + lanternH * 0.56 + 0.065 * S;
      const lBox = makeMesh(`shrine_lantern_frame_${tag}`, lBoxGeo, matStone);
      lBox.position.set(lx, boxY, lz);
      lBox.rotation.y = yawJitter;
      animGroup.add(lBox);

      // Four corner glow windows protruding cleanly past frame faces
      for (const [wx, wz] of [[0, 0.076 * S], [0, -0.076 * S], [0.076 * S, 0], [-0.076 * S, 0]]) {
        const lGlow = makeMesh(`shrine_lantern_glow_${tag}_${wx > 0 ? 'px' : wx < 0 ? 'nx' : wz > 0 ? 'pz' : 'nz'}`, lCoreGeo, matCore, false);
        lGlow.scale.set(0.55, 0.95, 0.55);
        lGlow.position.set(lx + wx, boxY, lz + wz);
        animGroup.add(lGlow);
      }

      const lCap = markNamedPart(makeMesh(`shrine_lantern_cap_${tag}`, lCapGeo, matRoof));
      lCap.position.set(lx, boxY + 0.068 * S, lz);
      lCap.rotation.y = yawJitter;
      animGroup.add(lCap);

      const lKnob = makeMesh(`shrine_lantern_knob_${tag}`, lKnobGeo, matBrass);
      lKnob.position.set(lx, boxY + 0.205 * S, lz);
      animGroup.add(lKnob);
    }

    lBaseGeo.dispose();
    lShaftGeo.dispose();
    lBoxGeo.dispose();
    lCoreGeo.dispose();
    lCapGeo.dispose();
    lKnobGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.altarTopY + L.houseH * 0.44, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.altarTopY + 0.072 * S, L.pedestalD * 0.5 + 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, ridgeY + 0.24 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthLower, plinthUpper, frontStep], {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedestalMesh, houseMesh, roofMesh], {
    name: 'col_shrine_body',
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