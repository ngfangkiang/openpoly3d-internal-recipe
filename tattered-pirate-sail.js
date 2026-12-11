// Asset: tattered_pirate_sail | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'tattered_pirate_sail',
  name: 'Tattered Pirate Sail',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.3,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'sail', 'mast', 'maritime', 'cove', 'nautical', 'tattered', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front timber deck approach point for pirate props or character staging',
    roof_mount: 'Masthead finial mount for perched birds, beacons, or weather VFX',
    deck_slot_1: 'Port-side deck staging point for rum kegs, chests, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'black_corsair',
      options: ['black_corsair', 'bleached_canvas', 'crimson_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.8,
      min: 3.6,
      max: 6.2,
      step: 0.2
    },
    sailWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasCrowsNestAndLantern: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Black Corsair Mast',
      values: { colorway: 'black_corsair', accentColor: '', mastHeight: 4.8, sailWidth: 3.2, hasCrowsNestAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Skiff Mast',
      values: { colorway: 'bleached_canvas', accentColor: '', mastHeight: 3.6, sailWidth: 2.4, hasCrowsNestAndLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Galleon Mainmast',
      values: { colorway: 'crimson_raider', accentColor: '', mastHeight: 6.2, sailWidth: 4.2, hasCrowsNestAndLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Harbor Watch Mast',
      values: { colorway: 'black_corsair', accentColor: '#FF9E2C', mastHeight: 5.0, sailWidth: 3.4, hasCrowsNestAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Broad Raider Rig',
      values: { colorway: 'crimson_raider', accentColor: '#00E5FF', mastHeight: 4.4, sailWidth: 3.8, hasCrowsNestAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_ship_cannon',
    'harbor_wooden_pier',
    'barnacle_treasure_chest',
    'skull_cove_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['black_corsair', 'bleached_canvas', 'crimson_raider'], 'black_corsair');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 3.6, 6.2, 4.8);
  const sailWidth = clamp(options.sailWidth, 2.4, 4.2, 3.2);
  const hasCrowsNestAndLantern = options.hasCrowsNestAndLantern !== undefined ? Boolean(options.hasCrowsNestAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, sailWidth, hasCrowsNestAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    black_corsair:   { sail: '#2B303A', patch: '#4A433D', emblem: '#F4EBD9', wood: '#6E4726', deck: '#8C6239', stone: '#6D7680', brass: '#D4A24C', glow: '#FF9E2C' },
    bleached_canvas: { sail: '#E6DAC3', patch: '#C8B28E', emblem: '#2E2A27', wood: '#7D5432', deck: '#9C6B3F', stone: '#788088', brass: '#CFA049', glow: '#FFAE38' },
    crimson_raider:  { sail: '#8C2D38', patch: '#5E242B', emblem: '#F7E7C8', wood: '#5A3A22', deck: '#7A5230', stone: '#636A73', brass: '#E2B44F', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.black_corsair;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthBaseH = 0.16 * S;
  const plinthDeckH = 0.22 * S;
  const plinthTopY = plinthBaseH + plinthDeckH - 0.02 * S;
  const plinthW = Math.max(2.35, sailWidth * 0.74) * S;
  const plinthD = 2.05 * S;
  const mastH = mastHeight * S;
  const mastTopY = plinthTopY + mastH;
  const rMastBase = 0.165 * S;
  const rMastTop = 0.088 * S;
  const yardSpan = (sailWidth + 0.58) * S;
  const upperYardY = plinthTopY + mastH * (hasCrowsNestAndLantern ? 0.72 : 0.80);
  const lowerYardY = plinthTopY + mastH * 0.25;
  const sailW = sailWidth * S;
  const sailH = Math.max(1.25 * S, upperYardY - lowerYardY - 0.16 * S);
  const sailCenterY = (upperYardY + lowerYardY) * 0.5;
  const yardZ = rMastBase * 0.92 + 0.08 * S;
  const yardCant = 0.055;
  const nestY = plinthTopY + mastH * 0.835;

  const L = strictLayout({
    S,
    plinthBaseH,
    plinthDeckH,
    plinthTopY,
    plinthW,
    plinthD,
    mastH,
    mastTopY,
    rMastBase,
    rMastTop,
    yardSpan,
    upperYardY,
    lowerYardY,
    sailW,
    sailH,
    sailCenterY,
    yardZ,
    yardCant,
    nestY,
    hasCrowsNestAndLantern
  });

  const smooth = roleProfile.smoothness || 2.45;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matSail = makeMat('mat_pirate_sail_cloth', 'cloth_accent', {
    color: pal.sail, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold', weathering: weather, side: THREE.DoubleSide
  });
  const matPatch = makeMat('mat_pirate_sail_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth_fold', weathering: weather
  });
  const matWood = makeMat('mat_pirate_mast_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weather
  });
  const matDeck = makeMat('mat_pirate_deck_wood', 'wood_natural', {
    color: pal.deck, roughness: 0.72, metalness: 0.02, weathering: weather
  });
  const matStone = makeMat('mat_pirate_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weather
  });
  const matRope = makeMat('mat_pirate_rope', 'secondary_trim', {
    color: '#C7A97B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_pirate_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pirate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLanternGlow = makeMat('mat_pirate_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.black_corsair;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pirate_sail_cloth) matByName.mat_pirate_sail_cloth.color.set(p.sail);
    if (matByName.mat_pirate_sail_patch) matByName.mat_pirate_sail_patch.color.set(p.patch);
    if (matByName.mat_pirate_mast_wood) matByName.mat_pirate_mast_wood.color.set(p.wood);
    if (matByName.mat_pirate_deck_wood) matByName.mat_pirate_deck_wood.color.set(p.deck);
    if (matByName.mat_pirate_plinth_stone) matByName.mat_pirate_plinth_stone.color.set(p.stone);
    if (matByName.mat_pirate_brass) matByName.mat_pirate_brass.color.set(p.brass);
    if (matByName.mat_pirate_lantern_glow) {
      matByName.mat_pirate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pirate_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_pirate_lantern_glow, gHex, 1.55);
    }
  });

  // --- 1. Plinth & Weathered Ship Deck Base ---
  const plinthBaseGeo = makeRoundedBox(L.plinthW + 0.24 * S, L.plinthBaseH, L.plinthD + 0.24 * S, 0.06 * S, 2, smooth, 0.94);
  const plinthBase = markNamedPart(makeMesh('sail_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW, L.plinthDeckH, L.plinthD, 0.05 * S, 2, smooth, 0.96);
  const deckMesh = markNamedPart(makeMesh('sail_deck_plinth', deckGeo, matDeck));
  deckMesh.position.set(0, L.plinthBaseH + L.plinthDeckH * 0.5 - 0.02 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const plankGeo = makeRoundedBox(L.plinthW - 0.16 * S, 0.026 * S, 0.24 * S, 0.008 * S, 1, 2.5);
  for (let pi = 0; pi < 5; pi++) {
    const pz = -L.plinthD * 0.36 + (pi / 4) * L.plinthD * 0.72;
    const plank = makeMesh(`deck_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matDeck : matWood);
    plank.position.set(0, L.plinthTopY + 0.008 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Corner iron deck brackets & cleats
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthDeckH + 0.02 * S, 0.18 * S, 0.02 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`deck_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      br.position.set(sx * (L.plinthW * 0.5 - 0.07 * S), L.plinthBaseH + L.plinthDeckH * 0.5 - 0.02 * S, sz * (L.plinthD * 0.5 - 0.07 * S));
      animGroup.add(br);
      const rv = makeMesh(`deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.07 * S), L.plinthTopY + 0.018 * S, sz * (L.plinthD * 0.5 - 0.07 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // --- 2. Main Mast, Mast Step & Iron Hoops ---
  const mastStepGeo = makeRoundedBox(0.68 * S, 0.24 * S, 0.68 * S, 0.04 * S, 2, 2.5, 0.86);
  const mastStep = markNamedPart(makeMesh('mast_step_collar', mastStepGeo, matWood));
  mastStep.position.set(0, L.plinthTopY + 0.11 * S, 0);
  animGroup.add(mastStep);
  mastStepGeo.dispose();

  const mastProfile = [
    [0, 0],
    [L.rMastBase * 1.12, 0],
    [L.rMastBase * 1.05, 0.24 * S],
    [L.rMastBase * 0.94, L.mastH * 0.34],
    [L.rMastBase * 0.80, L.mastH * 0.68],
    [L.rMastTop * 1.12, L.mastH * 0.88],
    [L.rMastTop, L.mastH],
    [0, L.mastH]
  ];
  const mastGeo = makeLatheProfile(mastProfile, 14);
  const mastMesh = markNamedPart(makeMesh('pirate_main_mast', mastGeo, matWood));
  mastMesh.position.set(0, L.plinthTopY - 0.02 * S, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const evalMastRadius = (yWorld) => {
    const t = clamp((yWorld - L.plinthTopY) / L.mastH, 0, 1, 0);
    return L.rMastBase * (1 - t) + L.rMastTop * t;
  };

  for (const [hi, frac] of [0.14, 0.38, 0.62, 0.90].entries()) {
    const hy = L.plinthTopY + L.mastH * frac;
    const rBand = evalMastRadius(hy) + 0.016 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S], [rBand, -0.036 * S], [rBand + 0.008 * S, 0], [rBand, 0.036 * S], [0, 0.036 * S]
    ], 14));
    const hoop = makeMesh(`mast_iron_hoop_${hi + 1}`, hoopGeo, hi === 3 ? matBrass : matIron);
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  // Masthead brass finial & crosstree spreader
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMastTop * 1.18, 0], [L.rMastTop * 0.82, 0.06 * S],
    [L.rMastTop * 1.32, 0.14 * S], [L.rMastTop * 0.95, 0.22 * S], [0, 0.26 * S]
  ], 12));
  const finial = markNamedPart(makeMesh('mast_finial_cap', finialGeo, matBrass));
  finial.position.set(0, L.mastTopY - 0.03 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // Belaying pin rail wrapped around lower mast
  const pinRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.12 * S, 0.018 * S, 1, 2.5));
  const pinRail = markNamedPart(makeMesh('mast_belaying_rail', pinRailGeo, matWood));
  pinRail.position.set(0, L.plinthTopY + 0.72 * S, -L.rMastBase - 0.05 * S);
  animGroup.add(pinRail);
  pinRailGeo.dispose();

  const pinGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.09 * S], [0.026 * S, 0.15 * S], [0, 0.18 * S]], 8);
  for (const [bi, bx] of [-0.18 * S, -0.06 * S, 0.06 * S, 0.18 * S].entries()) {
    const bPin = makeMesh(`belaying_pin_${bi + 1}`, pinGeo, matBrass);
    bPin.position.set(bx, L.plinthTopY + 0.68 * S, -L.rMastBase - 0.06 * S);
    animGroup.add(bPin);
  }
  pinGeo.dispose();

  // --- 3. Upper & Lower Yardarms + Parrel Collars ---
  const buildYardarm = (name, yPos, span, rMid, rTip, cantRad) => {
    const half = span * 0.5;
    const yardGeo = makeLatheProfile([
      [0, -half],
      [rTip, -half],
      [rTip * 1.32, -half * 0.76],
      [rMid, 0],
      [rTip * 1.32, half * 0.76],
      [rTip, half],
      [0, half]
    ], 12);
    const yard = markNamedPart(makeMesh(name, yardGeo, matWood));
    yard.rotation.z = -Math.PI * 0.5 + cantRad;
    yard.position.set(0, yPos, L.yardZ);
    animGroup.add(yard);
    yardGeo.dispose();

    const parrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, L.yardZ + L.rMastBase * 1.3, 0.024 * S, 1, 2.6));
    const parrel = makeMesh(`${name}_parrel`, parrelGeo, matIron);
    parrel.position.set(0, yPos, L.yardZ * 0.45);
    animGroup.add(parrel);
    parrelGeo.dispose();

    for (const sx of [-1, 1]) {
      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, rTip * 2.5, rTip * 2.5, 0.015 * S, 1, 2.5));
      const cap = makeMesh(`${name}_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.position.set(
        sx * (half - 0.06 * S) * Math.cos(cantRad),
        yPos + sx * (half - 0.06 * S) * Math.sin(cantRad),
        L.yardZ
      );
      cap.rotation.z = cantRad;
      animGroup.add(cap);
      capGeo.dispose();
    }
  };

  buildYardarm('yardarm_upper', L.upperYardY, L.yardSpan, 0.088 * S, 0.044 * S, L.yardCant);
  buildYardarm('yardarm_lower', L.lowerYardY, L.yardSpan * 0.88, 0.072 * S, 0.038 * S, -L.yardCant * 0.55);

  // --- 4. Billowing Tattered Main Sail, Stitched Patches & Ragged Strips ---
  const sailGeo = makeSubdividedSheet(L.sailW, L.sailH, 0.032 * S, {
    segX: 14,
    segY: 12,
    topWidthRatio: 0.98,
    bottomWidthRatio: 0.88,
    curveZ: 0.36 * S,
    wrapCurvX: 0.34 / S,
    pleatAmp: 0.042 * S,
    pleatCount: 4,
    centered: true
  });
  const sailMesh = markNamedPart(makeMesh('pirate_main_sail', sailGeo, matSail));
  sailMesh.position.set(0, L.sailCenterY, L.yardZ + 0.055 * S);
  sailMesh.rotation.z = L.yardCant * 0.5;
  animGroup.add(sailMesh);
  sailGeo.dispose();

  // Tattered hanging hem strips below lower sail edge
  const tatterSpecs = [
    { xFrac: -0.38, w: 0.28, h: 0.46, rotZ: 0.08, curveZ: 0.08 },
    { xFrac: -0.19, w: 0.34, h: 0.32, rotZ: -0.05, curveZ: 0.11 },
    { xFrac: 0.02,  w: 0.30, h: 0.52, rotZ: 0.04, curveZ: 0.13 },
    { xFrac: 0.22,  w: 0.32, h: 0.36, rotZ: -0.07, curveZ: 0.10 },
    { xFrac: 0.39,  w: 0.24, h: 0.44, rotZ: -0.09, curveZ: 0.07 }
  ];
  for (const [ti, ts] of tatterSpecs.entries()) {
    const stripGeo = makeSubdividedSheet(ts.w * S, ts.h * S, 0.022 * S, {
      segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.36,
      curveZ: ts.curveZ * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const strip = makeMesh(`sail_tatter_strip_${ti + 1}`, stripGeo, ti === 2 ? matPatch : matSail);
    strip.position.set(
      ts.xFrac * L.sailW * 0.92,
      L.lowerYardY + 0.14 * S,
      L.yardZ + 0.055 * S + (1 - Math.abs(ts.xFrac) * 1.4) * 0.07 * S
    );
    strip.rotation.z = ts.rotZ;
    animGroup.add(strip);
    stripGeo.dispose();
  }

  // Front & back stitched canvas repair patches (clear of main Jolly Roger center)
  const patchFrontGeo = makeCurvedPatch(0.46 * S, 0.38 * S, 0.020 * S, 0.16, 0.10, { segX: 6, segY: 6, oval: 0.15 });
  const patchFront = makeMesh('sail_repair_patch_front', patchFrontGeo, matPatch);
  patchFront.position.set(L.sailW * 0.29, L.sailCenterY + L.sailH * 0.22, L.yardZ + 0.27 * S);
  patchFront.rotation.set(-0.08, 0.24, 0.14);
  animGroup.add(patchFront);
  patchFrontGeo.dispose();

  const patchBackGeo = makeCurvedPatch(0.52 * S, 0.42 * S, 0.020 * S, -0.14, -0.08, { segX: 6, segY: 6, oval: 0.15 });
  const patchBack = makeMesh('sail_repair_patch_back', patchBackGeo, matPatch);
  patchBack.position.set(-L.sailW * 0.24, L.sailCenterY - L.sailH * 0.14, L.yardZ + 0.24 * S);
  patchBack.rotation.set(0.06, -0.20, -0.12);
  animGroup.add(patchBack);
  patchBackGeo.dispose();

  // Rope lashing loops binding upper sail edge to upper yardarm
  for (let li = 0; li < 6; li++) {
    const lxFrac = -0.40 + (li / 5) * 0.80;
    const lx = lxFrac * L.sailW;
    const ly = L.upperYardY + lx * Math.sin(L.yardCant);
    const loopPts = [
      [lx, ly + 0.085 * S, L.yardZ],
      [lx, ly + 0.055 * S, L.yardZ + 0.095 * S],
      [lx, ly - 0.085 * S, L.yardZ + 0.075 * S],
      [lx, ly - 0.065 * S, L.yardZ - 0.075 * S]
    ];
    const lashGeo = makeTaperedTube(loopPts, 0.018 * S, 10, 6, { closed: true });
    const lash = makeMesh(`sail_yard_lashing_${li + 1}`, lashGeo, matRope);
    animGroup.add(lash);
    lashGeo.dispose();
  }

  // --- 5. 512px Jolly Roger Skull & Crossed Cutlasses Sail Decal ---
  const matJollyRoger = makeCanvasDecal('mat_jolly_roger_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.46;

    // Crossed cutlass blades behind skull
    ctx2d.save();
    for (const dir of [-1, 1]) {
      ctx2d.save();
      ctx2d.translate(cx, cy + 36);
      ctx2d.rotate(dir * 0.62);
      ctx2d.fillStyle = pal.emblem;
      ctx2d.beginPath();
      ctx2d.moveTo(-175, -14);
      ctx2d.quadraticCurveTo(10, -28, 170, -6);
      ctx2d.lineTo(192, 6);
      ctx2d.quadraticCurveTo(10, 14, -175, 16);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = pal.brass;
      ctx2d.fillRect(-150, -34, 18, 68);
      ctx2d.restore();
    }
    ctx2d.restore();

    // Stylized chunky vinyl skull cranium
    ctx2d.fillStyle = pal.emblem;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 28, 108, 96, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Jaw block
    ctx2d.beginPath();
    ctx2d.roundRect(cx - 58, cy + 34, 116, 62, 18);
    ctx2d.fill();

    // Eye sockets & pirate eyepatch strap
    ctx2d.fillStyle = pal.sail;
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 42, cy - 22, 26, 28, -0.1, 0, Math.PI * 2);
    ctx2d.ellipse(cx + 42, cy - 22, 26, 28, 0.1, 0, Math.PI * 2);
    ctx2d.fill();

    // Nasal cavity
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 2);
    ctx2d.lineTo(cx - 14, cy + 30);
    ctx2d.lineTo(cx + 14, cy + 30);
    ctx2d.closePath();
    ctx2d.fill();

    // Teeth gaps
    ctx2d.lineWidth = 8;
    ctx2d.strokeStyle = pal.sail;
    for (const tx of [-30, 0, 30]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + tx, cy + 56);
      ctx2d.lineTo(cx + tx, cy + 94);
      ctx2d.stroke();
    }

    // Gold headband / bandana accent
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 36, 98, Math.PI * 1.12, Math.PI * 1.88);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04, alphaTest: 0.35 });

  mountSurfaceDecal('sail_jolly_roger_emblem', sailMesh, matJollyRoger, [L.sailW * 0.56, L.sailH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.010 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-side maritime compass stamp on deck mast step (polishes back_34 view)
  const matCompassDecal = makeCanvasDecal('mat_deck_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.wood,
      primaryColor: pal.brass,
      accentColor: pal.emblem
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('mast_step_compass_plaque', mastStep, matCompassDecal, [0.22 * S, 0.22 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // --- 6. Skinned Masthead Tattered Pennant (Hybrid Skinning Soft Cloth) ---
  const pennantW = 1.28 * S;
  const pennantH = 0.26 * S;
  const pennantGeo = makeSubdividedSheet(pennantW, pennantH, 0.018 * S, {
    segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.22,
    curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: true
  });
  pennantGeo.translate(pennantW * 0.5, 0, 0);
  const pennantRig = bindAutoSkinByAxis('masthead_pennant', pennantGeo, matSail, {
    boneCount: 3,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: animGroup,
    ignoreGroundAlign: true
  });
  pennantGeo.dispose();
  pennantRig.group.position.set(L.rMastTop * 0.85, L.mastTopY - 0.16 * S, 0);
  pennantRig.mesh.receiveShadow = false;
  markNamedPart(pennantRig.group);

  // --- 7. Rigging Shrouds, Yard Lifts & Clew Sheets ---
  const shroudAnchorX = L.plinthW * 0.42;
  const shroudAnchorZ = -0.18 * S;
  const shroudTopY = L.hasCrowsNestAndLantern ? L.nestY - 0.06 * S : L.mastTopY - 0.34 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const deadeyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    const deadeye = makeMesh(`shroud_deadeye_${tag}`, deadeyeGeo, matIron);
    deadeye.position.set(sx * shroudAnchorX, L.plinthTopY + 0.05 * S, shroudAnchorZ);
    animGroup.add(deadeye);
    deadeyeGeo.dispose();

    // Twin port/starboard shrouds
    makeStrutBetween(
      `mast_shroud_fwd_${tag}`,
      [sx * shroudAnchorX, L.plinthTopY + 0.08 * S, shroudAnchorZ + 0.09 * S],
      [sx * evalMastRadius(shroudTopY) * 0.85, shroudTopY, 0.02 * S],
      0.017 * S, matRope, { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
      `mast_shroud_aft_${tag}`,
      [sx * shroudAnchorX, L.plinthTopY + 0.08 * S, shroudAnchorZ - 0.16 * S],
      [sx * evalMastRadius(shroudTopY) * 0.85, shroudTopY, -0.02 * S],
      0.017 * S, matRope, { parent: animGroup, embed: 0.02 * S }
    );

    // Upper yardarm topping lifts
    const tipX = sx * (L.yardSpan * 0.45) * Math.cos(L.yardCant);
    const tipY = L.upperYardY + sx * (L.yardSpan * 0.45) * Math.sin(L.yardCant);
    makeStrutBetween(
      `yard_lift_${tag}`,
      [sx * L.rMastTop * 0.8, L.mastTopY - 0.18 * S, 0.02 * S],
      [tipX, tipY, L.yardZ],
      0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S }
    );

    // Lower yardarm clew sheets to deck
    const lowTipX = sx * (L.yardSpan * 0.39) * Math.cos(-L.yardCant * 0.55);
    const lowTipY = L.lowerYardY + sx * (L.yardSpan * 0.39) * Math.sin(-L.yardCant * 0.55);
    makeStrutBetween(
      `sail_sheet_${tag}`,
      [lowTipX, lowTipY, L.yardZ],
      [sx * (L.plinthW * 0.38), L.plinthTopY + 0.06 * S, L.plinthD * 0.34],
      0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S }
    );
  }

  // Aft backstay rope from masthead to rear deck cleat
  makeStrutBetween(
    'mast_aft_backstay',
    [0, L.mastTopY - 0.24 * S, -L.rMastTop * 0.85],
    [0, L.plinthTopY + 0.06 * S, -L.plinthD * 0.42],
    0.018 * S, matRope, { parent: animGroup, embed: 0.02 * S }
  );

  // --- 8. Conditional Crow's Nest, Ratlines & Glowing Harbor Lantern ---
  if (L.hasCrowsNestAndLantern) {
    const nestW = 0.88 * S;
    const nestH = 0.44 * S;
    const nestGeo = makeRecessedPanel(nestW, nestH, nestW, 0.085 * S, nestH * 0.72, 0.022 * S, { upAxis: '+y' });
    const nestMesh = markNamedPart(makeMesh('crows_nest_tub', nestGeo, matWood));
    nestMesh.position.set(0, L.nestY + nestH * 0.5, 0);
    animGroup.add(nestMesh);
    nestGeo.dispose();

    const nestBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(nestW + 0.04 * S, 0.065 * S, nestW + 0.04 * S, 0.018 * S, 1, 2.5));
    const nestBand = makeMesh('crows_nest_iron_band', nestBandGeo, matIron);
    nestBand.position.set(0, L.nestY + nestH * 0.78, 0);
    animGroup.add(nestBand);
    nestBandGeo.dispose();

    // 4 timber support knees bracing crow's nest to mast
    for (const [kx, kz, kTag] of [[1, 0, 'l'], [-1, 0, 'r'], [0, 1, 'f'], [0, -1, 'b']]) {
      makeStrutBetween(
        `crows_nest_knee_${kTag}`,
        [kx * evalMastRadius(L.nestY - 0.32 * S) * 0.8, L.nestY - 0.32 * S, kz * evalMastRadius(L.nestY - 0.32 * S) * 0.8],
        [kx * (nestW * 0.40), L.nestY + 0.04 * S, kz * (nestW * 0.40)],
        0.036 * S, matWood, { parent: animGroup, embed: 0.025 * S }
      );
    }

    // 4 wooden ratline ladder rungs along port shrouds
    for (let ri = 0; ri < 4; ri++) {
      const f = 0.16 + ri * 0.17;
      const ry = L.plinthTopY + 0.08 * S + (shroudTopY - (L.plinthTopY + 0.08 * S)) * f;
      const rx = shroudAnchorX * (1 - f) + evalMastRadius(shroudTopY) * 0.85 * f;
      const zFwd = (shroudAnchorZ + 0.09 * S) * (1 - f) + 0.02 * S * f;
      const zAft = (shroudAnchorZ - 0.16 * S) * (1 - f) - 0.02 * S * f;
      makeStrutBetween(
        `ratline_rung_${ri + 1}`,
        [rx, ry, zFwd],
        [rx, ry, zAft],
        0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S }
      );
    }

    // Hanging Harbor Lantern on port-front davit arm off the crow's nest
    const davitY = L.nestY + nestH * 0.68;
    const lanX = nestW * 0.5 + 0.32 * S;
    const lanZ = 0.24 * S;
    makeStrutBetween('lantern_davit_arm', [nestW * 0.42, davitY, 0.12 * S], [lanX, davitY + 0.06 * S, lanZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanX, davitY + 0.05 * S, lanZ], [lanX, davitY - 0.16 * S, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.02 * S], [0.115 * S, -0.02 * S], [0.095 * S, 0.05 * S], [0.04 * S, 0.095 * S], [0, 0.11 * S]
    ], 10));
    const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, davitY - 0.22 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.03 * S, 1, 2.4);
    const lanCore = markNamedPart(makeMesh('harbor_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, davitY - 0.34 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.055 * S, 0.19 * S, 0.016 * S, 1, 2.5));
    const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, davitY - 0.46 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();
  }

  // --- 9. Hero Asymmetric Deck Storytelling Props (Clamped Inside Plinth) ---
  // Starboard rum barrel (flat bottom on deck)
  const rBarrel = 0.21 * S;
  const barrelH = 0.56 * S;
  const barrelX = -(L.plinthW * 0.5 - rBarrel - 0.14 * S);
  const barrelZ = L.plinthD * 0.5 - rBarrel - 0.20 * S;
  const barrelGeo = makeLatheProfile([
    [0, 0], [rBarrel * 0.82, 0], [rBarrel, barrelH * 0.5], [rBarrel * 0.82, barrelH], [0, barrelH]
  ], 12);
  const barrel = markNamedPart(makeMesh('deck_rum_barrel', barrelGeo, matWood));
  barrel.position.set(barrelX, L.plinthTopY, barrelZ);
  animGroup.add(barrel);
  barrelGeo.dispose();

  for (const [bhi, bhFrac] of [0.24, 0.76].entries()) {
    const rHoop = rBarrel * 0.94;
    const bHoopGeo = makeLatheProfile([[0, -0.022 * S], [rHoop, -0.022 * S], [rHoop, 0.022 * S], [0, 0.022 * S]], 12);
    const bHoop = makeMesh(`barrel_hoop_${bhi + 1}`, bHoopGeo, matIron);
    bHoop.position.set(barrelX, L.plinthTopY + barrelH * bhFrac, barrelZ);
    animGroup.add(bHoop);
    bHoopGeo.dispose();
  }

  // Coiled deck rope next to barrel
  const coilPts = [];
  for (let ci = 0; ci <= 18; ci++) {
    const ang = (ci / 18) * Math.PI * 4.0;
    const rCoil = (0.09 + (ci / 18) * 0.11) * S;
    coilPts.push([
      barrelX + 0.42 * S + Math.cos(ang) * rCoil,
      L.plinthTopY + 0.032 * S + (ci / 18) * 0.03 * S,
      barrelZ - 0.18 * S + Math.sin(ang) * rCoil
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.028 * S, 24, 6);
  const coilMesh = markNamedPart(makeMesh('deck_rope_coil', coilGeo, matRope));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Port-side timber supply crate + barnacle rock accent
  const crateW = 0.44 * S;
  const crateH = 0.36 * S;
  const crateX = L.plinthW * 0.5 - crateW * 0.5 - 0.14 * S;
  const crateZ = -(L.plinthD * 0.5 - crateW * 0.5 - 0.18 * S);
  const crateGeo = makeRoundedBox(crateW, crateH, crateW, 0.025 * S, 1, 2.5);
  const crateMesh = markNamedPart(makeMesh('deck_supply_crate', crateGeo, matDeck));
  crateMesh.position.set(crateX, L.plinthTopY + crateH * 0.5, crateZ);
  crateMesh.rotation.y = 0.24;
  animGroup.add(crateMesh);
  crateGeo.dispose();

  const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.1, seed: 19 });
  const rockMesh = makeMesh('plinth_cove_rock', rockGeo, matStone);
  rockMesh.position.set(L.plinthW * 0.34, L.plinthBaseH * 0.55, L.plinthD * 0.38);
  animGroup.add(rockMesh);
  rockGeo.dispose();
  rivetGeo.dispose();

  // --- 10. Sockets & Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('deck_slot_1', animGroup, [L.plinthW * 0.24, L.plinthTopY, L.plinthD * 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, deckMesh], {
    name: 'col_sail_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([mastMesh, sailMesh], {
    name: 'col_sail_mast_rig',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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