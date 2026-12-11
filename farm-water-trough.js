// Asset: farm_water_trough | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi farm water trough with hollow basin, forged iron straps, hand pump & cozy barn lantern.
export const meta = {
  id: 'farm_water_trough',
  name: 'Farm Water Trough',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'livestock_water_station', 'water_source', 'customizable_colorway'],
  sceneTags: ['farm', 'trough', 'water', 'livestock', 'rural', 'pump', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front livestock drinking approach facing +Z',
    water_surface: 'Top center of water basin for floating props or splash VFX',
    pipe_port: 'Water inlet spout nozzle for stream or refill pipe VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'galvanized_barn', 'mossy_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 1.95,
      step: 0.10
    },
    hasHandPump: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waterLevel: {
      type: 'number',
      group: 'state',
      default: 0.78,
      min: 0.15,
      max: 0.95,
      step: 0.10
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Barn Trough',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.55, hasHandPump: true, waterLevel: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Basin',
      values: { colorway: 'galvanized_barn', accentColor: '', troughLength: 1.15, hasHandPump: false, waterLevel: 0.35, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ranch Watering Station',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.95, hasHandPump: true, waterLevel: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Stone Trough',
      values: { colorway: 'mossy_stone', accentColor: '#FF9E2C', troughLength: 1.65, hasHandPump: true, waterLevel: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Metal Trough',
      values: { colorway: 'galvanized_barn', accentColor: '#00E5FF', troughLength: 1.75, hasHandPump: false, waterLevel: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_hay_bale_stack',
    'wooden_barn_fence',
    'farm_grain_silo',
    'rustic_farm_windmill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'galvanized_barn', 'mossy_stone'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.15, 1.95, 1.55);
  const hasHandPump = options.hasHandPump !== undefined ? Boolean(options.hasHandPump) : true;
  const waterLevel = clamp(options.waterLevel, 0.15, 0.95, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, hasHandPump, waterLevel, nightMode, scale: scaleVal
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
    weathered_oak:   { basin: '#8F6038', timber: '#6B4424', iron: '#3A414A', brass: '#D4A24C', water: '#3FA7D6', moss: '#56A846', glow: '#FF9E2C' },
    galvanized_barn: { basin: '#9AA6B2', timber: '#7A502E', iron: '#434C56', brass: '#D4A24C', water: '#46B3E6', moss: '#56A846', glow: '#FFAE38' },
    mossy_stone:     { basin: '#7D858E', timber: '#5F3F26', iron: '#363C44', brass: '#C89B4B', water: '#3798B8', moss: '#4E9A44', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const troughW = troughLength * S;
  const troughD = 0.68 * S;
  const troughH = 0.44 * S;
  const wallThick = 0.068 * S;
  const cavityDepth = troughH * 0.76;
  const skidH = 0.075 * S;
  const legH = 0.14 * S;
  const basinBotY = skidH + legH - 0.02 * S;
  const basinCenterY = basinBotY + troughH * 0.5;
  const troughTopY = basinBotY + troughH;
  const cavityFloorY = troughTopY - cavityDepth;
  const waterY = cavityFloorY + cavityDepth * waterLevel;
  const rimH = 0.042 * S;
  const skidSpanX = troughW * 0.36;
  const pumpPostX = -troughW * 0.5 - 0.10 * S;
  const lanternPostX = troughW * 0.5 + 0.08 * S;
  const pumpSpoutX = -troughW * 0.5 + 0.16 * S;
  const pumpSpoutY = troughTopY + 0.34 * S;

  const L = strictLayout({
    S, troughW, troughD, troughH, wallThick, cavityDepth,
    skidH, legH, basinBotY, basinCenterY, troughTopY, cavityFloorY,
    waterY, rimH, skidSpanX, pumpPostX, lanternPostX, pumpSpoutX, pumpSpoutY,
    hasHandPump
  });

  const isMetalBasin = colorway === 'galvanized_barn';
  const isStoneBasin = colorway === 'mossy_stone';
  const basinSlot = isMetalBasin ? 'metal_hardware' : isStoneBasin ? 'stone_mineral' : 'wood_natural';
  const matBasin = makeMat('mat_trough_basin', basinSlot, {
    color: pal.basin,
    roughness: isMetalBasin ? 0.38 : isStoneBasin ? 0.88 : 0.76,
    metalness: isMetalBasin ? 0.52 : 0.02,
    hdrMetalness: isMetalBasin ? 0.82 : 0.04,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTimber = makeMat('mat_trough_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.16,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.08
  });
  registerMaterialEffect(matWater, { scrollUV: [0.02, 0.015] });

  const matMoss = makeMat('mat_trough_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_trough_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trough_basin) matByName.mat_trough_basin.color.set(p.basin);
    if (matByName.mat_trough_timber) matByName.mat_trough_timber.color.set(p.timber);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_moss) matByName.mat_trough_moss.color.set(p.moss);
    if (matByName.mat_trough_lantern_glow) {
      matByName.mat_trough_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trough_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_trough_lantern_glow, gHex, 1.50);
    }
  });

  // 1. Grounded Timber Trestle Skids & Legs
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.troughD + 0.16 * S, 0.018 * S, 2, 2.4));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.legH + 0.04 * S, 0.11 * S, 0.015 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const xPos = sx * L.skidSpanX;
    const skid = markNamedPart(makeMesh(`trough_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTimber));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const leg = makeMesh(`trough_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matTimber);
      leg.position.set(xPos, L.skidH + L.legH * 0.5, sz * (L.troughD * 0.30));
      animGroup.add(leg);
    }
  }
  skidGeo.dispose();
  legGeo.dispose();

  const tieBeam = markNamedPart(makeMesh(
    'trough_tie_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.skidSpanX * 2 + 0.16 * S, 0.068 * S, 0.088 * S, 0.012 * S, 2, 2.5)),
    matTimber
  ));
  tieBeam.position.set(0, L.skidH + L.legH * 0.42, 0);
  animGroup.add(tieBeam);

  // Diagonal knee braces from tie beam up to basin underside
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trough_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.skidSpanX - 0.03 * S), L.skidH + L.legH * 0.45, 0],
      [sx * (L.skidSpanX - 0.24 * S), L.basinBotY + 0.03 * S, 0],
      0.026 * S,
      matTimber,
      { parent: animGroup, embed: 0.025 * S }
    );
  }

  // 2. Primary Hollow Trough Basin
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBasin));
  basinMesh.position.set(0, L.basinCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Chunky Stepped Timber Rim Caps (inset/protruded to prevent coplanar Z-fighting)
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.032 * S, L.rimH, L.wallThick + 0.028 * S, 0.012 * S, 2, 2.4));
  const rimShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.028 * S, L.rimH - 0.006 * S, L.troughD - L.wallThick * 1.6, 0.012 * S, 2, 2.4));
  for (const sz of [-1, 1]) {
    const rimL = makeMesh(`trough_rim_${sz > 0 ? 'front' : 'back'}`, rimLongGeo, matTimber);
    rimL.position.set(0, L.troughTopY + L.rimH * 0.35, sz * (L.troughD * 0.5 - L.wallThick * 0.45));
    animGroup.add(rimL);
  }
  for (const sx of [-1, 1]) {
    const rimS = makeMesh(`trough_rim_${sx > 0 ? 'l' : 'r'}`, rimShortGeo, matTimber);
    rimS.position.set(sx * (L.troughW * 0.5 - L.wallThick * 0.45), L.troughTopY + L.rimH * 0.32, 0);
    animGroup.add(rimS);
  }
  rimLongGeo.dispose();
  rimShortGeo.dispose();

  // 3. Forged Iron Binding Straps, Corner Brackets & 1.5x Chunky Rivets
  const strapCount = troughLength >= 1.70 ? 3 : 2;
  const strapLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.022 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const strapEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, L.troughD + 0.022 * S, 0.005 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let i = 0; i < strapCount; i++) {
    const frac = strapCount === 2 ? (i === 0 ? 0.28 : 0.72) : (0.22 + i * 0.28);
    const sy = L.basinBotY + L.troughH * frac;
    for (const sz of [-1, 1]) {
      const sBar = makeMesh(`trough_strap_fb_${i + 1}_${sz > 0 ? 'f' : 'b'}`, strapLongGeo, matIron);
      sBar.position.set(0, sy, sz * (L.troughD * 0.5 + 0.007 * S));
      animGroup.add(sBar);

      for (const rxFrac of [-0.42, 0.42]) {
        const rv = makeMesh(`trough_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}_${rxFrac > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(rxFrac * L.troughW, sy, sz * (L.troughD * 0.5 + 0.013 * S));
        animGroup.add(rv);
      }
    }
    for (const sx of [-1, 1]) {
      const sEnd = makeMesh(`trough_strap_lr_${i + 1}_${sx > 0 ? 'l' : 'r'}`, strapEndGeo, matIron);
      sEnd.position.set(sx * (L.troughW * 0.5 + 0.007 * S), sy, 0);
      animGroup.add(sEnd);
    }
  }
  strapLongGeo.dispose();
  strapEndGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.troughH - 0.02 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cp = makeMesh(`trough_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      cp.position.set(sx * (L.troughW * 0.5 - 0.008 * S), L.basinCenterY, sz * (L.troughD * 0.5 - 0.008 * S));
      animGroup.add(cp);
    }
  }
  cornerGeo.dispose();

  // Front Drain Bung + Back Hitching Rings (4-View Polish)
  const drainCollarGeo = makeLatheProfile(
    [[0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.024 * S, 0.022 * S], [0.020 * S, 0.042 * S], [0, 0.044 * S]],
    12
  );
  const drainBung = markNamedPart(makeMesh('trough_drain_bung', drainCollarGeo, matBrass));
  drainBung.rotation.x = Math.PI * 0.5;
  drainBung.position.set(L.troughW * 0.28, L.basinBotY + 0.095 * S, L.troughD * 0.5 - 0.004 * S);
  animGroup.add(drainBung);
  drainCollarGeo.dispose();

  const rRing = 0.040 * S;
  const hitchRingGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const hPlate = makeMesh(`trough_hitch_plate_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.072 * S, 0.018 * S, 0.008 * S, 1, 2.6), matIron);
    hPlate.position.set(sx * L.troughW * 0.28, L.basinCenterY + 0.02 * S, -L.troughD * 0.5 - 0.008 * S);
    const hRing = makeMesh(`trough_hitch_ring_${sx > 0 ? 'l' : 'r'}`, hitchRingGeo, matIron);
    hRing.position.set(sx * L.troughW * 0.28, L.basinCenterY - 0.012 * S, -L.troughD * 0.5 - 0.024 * S);
    hRing.rotation.x = 0.22;
    animGroup.add(hPlate, hRing);
  }
  hitchRingGeo.dispose();

  // Front Rustic Farm Brand Decal
  const matPlaqueDecal = makeCanvasDecal('mat_farm_trough_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2716';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5CE';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING WELL', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('trough_front_plaque', basinMesh, matPlaqueDecal, [0.34 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Water Surface, Floating Ladle & Moss Accents
  const innerW = L.troughW - L.wallThick * 2 - 0.018 * S;
  const innerD = L.troughD - L.wallThick * 2 - 0.018 * S;
  const waterGeo = makeRoundedBox(innerW, 0.036 * S, innerD, 0.010 * S, 2, 2.5);
  const waterMesh = markNamedPart(makeMesh('trough_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.018 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Floating Wooden Dipper Ladle (Top-Down Focal Accent)
  const ladleBowlGeo = makeLatheProfile(
    [
      [0, 0], [0.044 * S, 0.008 * S], [0.072 * S, 0.040 * S], [0.076 * S, 0.068 * S],
      [0.064 * S, 0.068 * S], [0.056 * S, 0.038 * S], [0.032 * S, 0.018 * S], [0, 0.016 * S]
    ],
    14
  );
  const ladleBowl = markNamedPart(makeMesh('trough_ladle_bowl', ladleBowlGeo, matTimber));
  ladleBowl.position.set(L.troughW * 0.18, L.waterY - 0.022 * S, 0.04 * S);
  ladleBowl.rotation.set(0.08, -0.35, -0.10);
  animGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  const ladleHandleGeo = makeTaperedTube(
    [
      [L.troughW * 0.18 + 0.055 * S, L.waterY + 0.028 * S, 0.02 * S],
      [L.troughW * 0.18 + 0.16 * S, L.waterY + 0.065 * S, -0.02 * S],
      [L.troughW * 0.18 + 0.25 * S, L.waterY + 0.088 * S, -0.05 * S]
    ],
    [0.014 * S, 0.012 * S, 0.016 * S],
    8,
    8
  );
  const ladleHandle = makeMesh('trough_ladle_handle', ladleHandleGeo, matTimber);
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  // Ground Moss / Grass Tufts tucked neatly against skid corners
  const mossGeo = makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, seed: 11 });
  for (const [mi, mx, mz] of [
    [1, L.skidSpanX + 0.06 * S, L.troughD * 0.42],
    [2, -L.skidSpanX + 0.08 * S, -L.troughD * 0.44],
    [3, 0.12 * S, -L.troughD * 0.38]
  ]) {
    const tuft = makeMesh(`trough_moss_tuft_${mi}`, mossGeo, matMoss);
    tuft.position.set(mx, 0.032 * S, mz);
    animGroup.add(tuft);
  }
  mossGeo.dispose();

  // 5. Cozy Brass Barn Lantern on +X Rear Corner Post (Always Active for Night Mode)
  const lanternPostH = L.troughTopY + 0.56 * S;
  const lanternPost = markNamedPart(makeMesh(
    'lantern_post',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, lanternPostH, 0.095 * S, 0.014 * S, 2, 2.5)),
    matTimber
  ));
  lanternPost.position.set(L.lanternPostX, lanternPostH * 0.5, -L.troughD * 0.26);
  animGroup.add(lanternPost);

  // Bridge lantern post horizontally into trough end wall & skid
  makeStrutBetween(
    'lantern_post_brace',
    [L.lanternPostX, L.skidH + 0.04 * S, -L.troughD * 0.26],
    [L.skidSpanX, L.skidH + 0.04 * S, -L.troughD * 0.26],
    0.032 * S,
    matTimber,
    { parent: animGroup, embed: 0.025 * S }
  );

  const hookTipX = L.lanternPostX + 0.16 * S;
  const hookTipY = lanternPostH - 0.05 * S;
  const hookZ = -L.troughD * 0.26;
  const hookGeo = makeTaperedTube(
    [
      [L.lanternPostX, lanternPostH - 0.14 * S, hookZ],
      [L.lanternPostX + 0.09 * S, lanternPostH + 0.02 * S, hookZ],
      [hookTipX, hookTipY, hookZ]
    ],
    [0.014 * S, 0.012 * S, 0.010 * S],
    10,
    8
  );
  const hookMesh = makeMesh('lantern_hook_arm', hookGeo, matIron);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanCenterY = hookTipY - 0.14 * S;
  makeStrutBetween('lantern_hang_link', [hookTipX, hookTipY, hookZ], [hookTipX, lanCenterY + 0.095 * S, hookZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

  const lanCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.056 * S, 0.032 * S], [0.022 * S, 0.052 * S], [0, 0.056 * S]], 12);
  const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(hookTipX, lanCenterY + 0.052 * S, hookZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.072 * S, 0.024 * S], [0.058 * S, 0.042 * S], [0, 0.042 * S]], 12);
  const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(hookTipX, lanCenterY - 0.090 * S, hookZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanCoreGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.052 * S], [0.042 * S, 0.104 * S], [0, 0.104 * S]], 12);
  const lanCore = markNamedPart(makeMesh('lantern_glass_core', lanCoreGeo, matLanternGlow, false));
  lanCore.position.set(hookTipX, lanCenterY - 0.050 * S, hookZ);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ang = c * (Math.PI * 0.5) + Math.PI * 0.25;
    const cx = hookTipX + Math.cos(ang) * 0.054 * S;
    const cz = hookZ + Math.sin(ang) * 0.054 * S;
    makeStrutBetween(`lantern_bar_${c + 1}`, [cx, lanCenterY - 0.052 * S, cz], [cx, lanCenterY + 0.056 * S, cz], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S });
  }

  // 6. Hero Asymmetric Cast-Iron Hand Pump & Wooden Bucket (Structure Knob)
  let pumpColliderTargets = [];
  if (hasHandPump) {
    const pumpStandH = L.troughTopY + 0.02 * S;
    const pumpStand = markNamedPart(makeMesh(
      'pump_timber_stand',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, pumpStandH, 0.22 * S, 0.018 * S, 2, 2.4)),
      matTimber
    ));
    pumpStand.position.set(L.pumpPostX, pumpStandH * 0.5, 0);
    animGroup.add(pumpStand);

    makeStrutBetween(
      'pump_stand_tie',
      [L.pumpPostX, L.skidH + 0.04 * S, 0],
      [-L.skidSpanX, L.skidH + 0.04 * S, 0],
      0.036 * S,
      matTimber,
      { parent: animGroup, embed: 0.025 * S }
    );

    const pumpColGeo = makeLatheProfile(
      [
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S], [0.068 * S, 0.058 * S],
        [0.052 * S, 0.14 * S], [0.048 * S, 0.34 * S], [0.066 * S, 0.40 * S],
        [0.072 * S, 0.48 * S], [0.058 * S, 0.54 * S], [0.036 * S, 0.57 * S], [0, 0.58 * S]
      ],
      16
    );
    const pumpColumn = markNamedPart(makeMesh('pump_iron_column', pumpColGeo, matIron));
    pumpColumn.position.set(L.pumpPostX, pumpStandH - 0.01 * S, 0);
    animGroup.add(pumpColumn);
    pumpColGeo.dispose();

    const spoutY = pumpStandH + 0.34 * S;
    const spoutGeo = makeTaperedTube(
      [
        [L.pumpPostX + 0.04 * S, spoutY + 0.02 * S, 0],
        [L.pumpPostX + 0.16 * S, spoutY + 0.01 * S, 0],
        [L.pumpSpoutX, spoutY - 0.035 * S, 0]
      ],
      [0.032 * S, 0.026 * S, 0.022 * S],
      10,
      10
    );
    const pumpSpout = markNamedPart(makeMesh('pump_iron_spout', spoutGeo, matIron));
    animGroup.add(pumpSpout);
    spoutGeo.dispose();

    const nozzleCollar = makeMesh('pump_spout_collar', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12), matBrass);
    nozzleCollar.rotation.y = Math.PI * 0.5;
    nozzleCollar.position.set(L.pumpSpoutX - 0.008 * S, spoutY - 0.030 * S, 0);
    animGroup.add(nozzleCollar);

    const handleGeo = makeTaperedTube(
      [
        [L.pumpPostX, pumpStandH + 0.48 * S, 0],
        [L.pumpPostX - 0.14 * S, pumpStandH + 0.52 * S, 0],
        [L.pumpPostX - 0.28 * S, pumpStandH + 0.40 * S, 0],
        [L.pumpPostX - 0.35 * S, pumpStandH + 0.26 * S, 0]
      ],
      [0.018 * S, 0.015 * S, 0.015 * S, 0.022 * S],
      12,
      8
    );
    const pumpHandle = markNamedPart(makeMesh('pump_lever_handle', handleGeo, matIron));
    animGroup.add(pumpHandle);
    handleGeo.dispose();

    const handleBulb = makeMesh('pump_handle_bulb', makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05 }), matBrass);
    handleBulb.position.set(L.pumpPostX - 0.35 * S, pumpStandH + 0.25 * S, 0);
    animGroup.add(handleBulb);

    // Glossy Water Stream & Splash Ripple when basin has water
    if (waterLevel > 0.30) {
      const streamGeo = makeTaperedTube(
        [
          [L.pumpSpoutX, spoutY - 0.035 * S, 0],
          [L.pumpSpoutX + 0.035 * S, (spoutY + L.waterY) * 0.5, 0],
          [L.pumpSpoutX + 0.055 * S, L.waterY - 0.01 * S, 0]
        ],
        [0.015 * S, 0.012 * S, 0.018 * S],
        10,
        8
      );
      const waterStream = makeMesh('pump_water_stream', streamGeo, matWater, false);
      animGroup.add(waterStream);
      streamGeo.dispose();

      const splashRing = makeMesh('pump_splash_ring', new THREE.TorusGeometry(0.055 * S, 0.011 * S, 8, 16), matWater, false);
      splashRing.rotation.x = Math.PI * 0.5;
      splashRing.position.set(L.pumpSpoutX + 0.055 * S, L.waterY + 0.002 * S, 0);
      animGroup.add(splashRing);
    }

    // Companion Wooden Farm Bucket (Sum-of-Radii Spaced Clear of Trough & Pump Stand)
    const rBucket = 0.145 * S;
    const bucketX = L.pumpPostX - 0.02 * S;
    const bucketZ = L.troughD * 0.5 + rBucket + 0.035 * S;
    const bucketGeo = makeLatheProfile(
      [
        [0, 0], [0.112 * S, 0], [rBucket, 0.26 * S],
        [0.126 * S, 0.26 * S], [0.098 * S, 0.028 * S], [0, 0.028 * S]
      ],
      16
    );
    const bucketMesh = markNamedPart(makeMesh('farm_water_bucket', bucketGeo, matTimber));
    bucketMesh.position.set(bucketX, 0, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [hi, hy, hr] of [[1, 0.075 * S, 0.123 * S], [2, 0.205 * S, 0.141 * S]]) {
      const hoop = makeMesh(`bucket_hoop_${hi}`, new THREE.TorusGeometry(hr, 0.008 * S, 6, 16), matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(bucketX, hy, bucketZ);
      animGroup.add(hoop);
    }

    const bailGeo = makeTaperedTube(
      [
        [bucketX - rBucket + 0.01 * S, 0.25 * S, bucketZ],
        [bucketX - rBucket * 0.65, 0.37 * S, bucketZ + 0.04 * S],
        [bucketX, 0.41 * S, bucketZ + 0.06 * S],
        [bucketX + rBucket * 0.65, 0.37 * S, bucketZ + 0.04 * S],
        [bucketX + rBucket - 0.01 * S, 0.25 * S, bucketZ]
      ],
      0.007 * S,
      12,
      6
    );
    const bucketBail = makeMesh('bucket_bail_handle', bailGeo, matIron);
    animGroup.add(bucketBail);
    bailGeo.dispose();

    pumpColliderTargets = [pumpStand, pumpColumn, pumpHandle];
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.troughD * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('water_surface', animGroup, [0, L.waterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [L.pumpSpoutX, L.pumpSpoutY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([basinMesh, tieBeam], {
    name: 'col_trough_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pumpColliderTargets.length > 0) {
    addAutoCollider(pumpColliderTargets, {
      name: 'col_hand_pump',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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