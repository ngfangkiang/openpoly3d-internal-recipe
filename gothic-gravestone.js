// Asset: gothic_gravestone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Victorian gothic headstone diorama with stepped plinth, recessed epitaph decal,
// votive candles, moss scatter, and optional wrought-iron perimeter fence with hanging lantern.

export const meta = {
  id: 'gothic_gravestone',
  name: 'Gothic Gravestone',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'night_glow', 'customizable_colorway'],
  sceneTags: ['gravestone', 'tombstone', 'cemetery', 'gothic', 'victorian', 'stone', 'monument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Front plinth offering ledge for flowers, skulls, or small props',
    roof_mount: 'Top apex of the gothic headstone for perched creatures or spirit wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_limestone', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.78,
      max: 1.38,
      step: 0.06
    },
    hasIronFenceAndLantern: {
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
      label: 'Weathered Granite Monument',
      values: { colorway: 'weathered_granite', accentColor: '', stoneHeight: 1.05, hasIronFenceAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Mossy Marker',
      values: { colorway: 'mossy_limestone', accentColor: '', stoneHeight: 0.78, hasIronFenceAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Tombstone',
      values: { colorway: 'obsidian_crypt', accentColor: '', stoneHeight: 1.38, hasIronFenceAndLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Spectral Lantern Grave',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', stoneHeight: 1.14, hasIronFenceAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Limestone Stele',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', stoneHeight: 1.26, hasIronFenceAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'victorian_iron_cemetery_gate',
    'gothic_stone_crypt',
    'wrought_iron_street_lamp',
    'gnarled_graveyard_oak'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_limestone', 'obsidian_crypt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 0.78, 1.38, 1.05);
  const hasIronFenceAndLantern = options.hasIronFenceAndLantern !== undefined ? Boolean(options.hasIronFenceAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasIronFenceAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_granite: {
      stone: '#7C8490', stoneDark: '#555C66', soil: '#5C4A3B', moss: '#4E8C4A',
      iron: '#343A44', brass: '#C89B4C', wax: '#F2E8D5', glow: '#FF9E2C', decalBg: '#474D56'
    },
    mossy_limestone: {
      stone: '#9A978A', stoneDark: '#6E6C62', soil: '#564738', moss: '#569E48',
      iron: '#3D4249', brass: '#B8964A', wax: '#F5EFE0', glow: '#FFB84D', decalBg: '#5C5A50'
    },
    obsidian_crypt: {
      stone: '#4B515E', stoneDark: '#313640', soil: '#3D373A', moss: '#3B6E5C',
      iron: '#242933', brass: '#D4A24C', wax: '#E8E2D9', glow: '#00E5FF', decalBg: '#262B34'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const turfH = 0.065 * S;
  const plinthW = 1.08 * S;
  const plinthD = 0.86 * S;
  const plinthLowerH = 0.11 * S;
  const plinthUpperH = 0.095 * S;
  const plinthLowerY = turfH - 0.012 * S;
  const plinthUpperY = plinthLowerY + plinthLowerH - 0.012 * S;
  const plinthTopY = plinthUpperY + plinthUpperH;
  const stoneW = 0.62 * S;
  const stoneH = stoneHeight * S;
  const slabD = 0.16 * S;
  const slabZ = -0.07 * S;

  const L = strictLayout({
    S, turfH, plinthW, plinthD, plinthLowerH, plinthUpperH,
    plinthLowerY, plinthUpperY, plinthTopY, stoneW, stoneH, slabD, slabZ,
    hasIronFenceAndLantern
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_grave_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_grave_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matSoil = makeMat('mat_grave_soil', 'primary_surface', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.55
  });
  const matMoss = makeMat('mat_grave_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.62
  });
  const matIron = makeMat('mat_grave_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_grave_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_grave_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matGlass = makeMat('mat_grave_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_grave_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
    if (matByName.mat_grave_stone_dark) matByName.mat_grave_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_grave_soil) matByName.mat_grave_soil.color.set(p.soil);
    if (matByName.mat_grave_moss) matByName.mat_grave_moss.color.set(p.moss);
    if (matByName.mat_grave_iron) matByName.mat_grave_iron.color.set(p.iron);
    if (matByName.mat_grave_brass) matByName.mat_grave_brass.color.set(p.brass);
    if (matByName.mat_grave_wax) matByName.mat_grave_wax.color.set(p.wax);
    if (matByName.mat_grave_glow) {
      matByName.mat_grave_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grave_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_grave_glow, gHex, 1.55);
    }
  });

  // 1. Grounded turf pad + two-tier stepped gothic plinth
  const turfGeo = makeRoundedBox(L.plinthW + 0.16 * S, L.turfH, L.plinthD + 0.16 * S, 0.032 * S, 2, 2.25, 0.94);
  const turfMesh = markNamedPart(makeMesh('grave_earth_pad', turfGeo, matSoil));
  turfMesh.position.set(0, L.turfH * 0.5, 0);
  animGroup.add(turfMesh);
  turfGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.022 * S, 2, smoothVal, 0.96));
  const plinthLower = markNamedPart(makeMesh('grave_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.plinthLowerY + L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthUpperH, L.plinthD - 0.14 * S, 0.020 * S, 2, smoothVal, 0.95));
  const plinthUpper = markNamedPart(makeMesh('grave_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthUpperY + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Sculpted gothic lancet headstone assembly (subtle weathered tilt)
  const headstoneGroup = makeGroup('headstone_assembly');
  headstoneGroup.position.set(0, L.plinthTopY - 0.024 * S, L.slabZ);
  headstoneGroup.rotation.z = -0.026;
  animGroup.add(headstoneGroup);

  const halfW = L.stoneW * 0.5;
  const shoulderY = L.stoneH * 0.66;
  const archStartY = L.stoneH * 0.72;
  const headstonePts = [
    [-halfW, 0],
    [halfW, 0],
    [halfW * 0.96, shoulderY],
    [halfW * 0.84, archStartY],
    [halfW * 0.62, L.stoneH * 0.86],
    [halfW * 0.30, L.stoneH * 0.95],
    [0, L.stoneH],
    [-halfW * 0.30, L.stoneH * 0.95],
    [-halfW * 0.62, L.stoneH * 0.86],
    [-halfW * 0.84, archStartY],
    [-halfW * 0.96, shoulderY]
  ];
  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headstonePts, L.slabD, 0.020 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const slabMesh = markNamedPart(makeMesh('gravestone_slab', slabGeo, matStone));
  headstoneGroup.add(slabMesh);
  slabGeo.dispose();

  // Stepped collar molding at headstone base
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW + 0.08 * S, 0.068 * S, L.slabD + 0.075 * S, 0.016 * S, 2, smoothVal, 0.92));
  const collarMesh = markNamedPart(makeMesh('gravestone_base_collar', collarGeo, matStoneDark));
  collarMesh.position.set(0, 0.036 * S, 0);
  headstoneGroup.add(collarMesh);
  collarGeo.dispose();

  // Flanking carved stone colonnettes on front edges
  const rPillar = 0.028 * S;
  const pillarH = shoulderY - 0.05 * S;
  const pillarGeo = makeLatheProfile([
    [0, 0], [rPillar * 1.35, 0], [rPillar * 1.35, 0.04 * S],
    [rPillar * 0.92, 0.07 * S], [rPillar * 0.88, pillarH - 0.07 * S],
    [rPillar * 1.32, pillarH - 0.03 * S], [rPillar * 1.20, pillarH], [0, pillarH]
  ], 10);
  for (const sgn of [-1, 1]) {
    const pil = makeMesh(`gravestone_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matStoneDark);
    pil.position.set(sgn * (halfW - 0.038 * S), 0.052 * S, L.slabD * 0.5 + 0.008 * S);
    headstoneGroup.add(pil);
  }
  pillarGeo.dispose();

  // Crown gothic cross finial + tiny glowing core gem
  const finialStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.18 * S, 0.058 * S, 0.012 * S, 2, smoothVal));
  const finialStem = markNamedPart(makeMesh('gravestone_finial_stem', finialStemGeo, matStoneDark));
  finialStem.position.set(0, L.stoneH + 0.068 * S, 0);
  headstoneGroup.add(finialStem);
  finialStemGeo.dispose();

  const finialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.052 * S, 0.050 * S, 0.011 * S, 2, smoothVal));
  const finialBar = makeMesh('gravestone_finial_crossbar', finialBarGeo, matStoneDark);
  finialBar.position.set(0, L.stoneH + 0.095 * S, 0);
  headstoneGroup.add(finialBar);
  finialBarGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const finialGem = makeMesh('gravestone_finial_gem', finialGemGeo, matGlow, false);
  finialGem.position.set(0, L.stoneH + 0.095 * S, 0.026 * S);
  headstoneGroup.add(finialGem);
  finialGemGeo.dispose();

  // Front recessed epitaph plaque + 512px gothic inscription decal
  const plaqueW = L.stoneW * 0.66;
  const plaqueH = Math.min(L.stoneH * 0.44, 0.46 * S);
  const plaqueD = 0.032 * S;
  const plaqueY = L.stoneH * 0.44;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('gravestone_epitaph_frame', plaqueGeo, matStoneDark));
  plaqueMesh.position.set(0, plaqueY, L.slabD * 0.5 + 0.018 * S);
  headstoneGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matEpitaphDecal = makeCanvasDecal('mat_grave_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8B89A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#8F8778';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = '#E6DEC8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 92px Georgia, serif';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.34, w - 90);
    ctx2d.strokeStyle = '#C89B4C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.52);
    ctx2d.lineTo(w * 0.76, h * 0.52);
    ctx2d.stroke();
    ctx2d.fillStyle = '#CFC7B4';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.67, w - 90);
    ctx2d.fillStyle = '#A69F90';
    ctx2d.font = 'italic 28px Georgia, serif';
    ctx2d.fillText('IN PACE REQUIESCAT', w * 0.5, h * 0.81, w - 90);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.05 });
  mountSurfaceDecal('gravestone_epitaph_decal', plaqueMesh, matEpitaphDecal, [plaqueW - 0.068 * S, plaqueH - 0.068 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: headstoneGroup
  });

  // 4 brass corner rivets on epitaph plaque
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (plaqueW * 0.5 - 0.016 * S), plaqueY + sy * (plaqueH * 0.5 - 0.016 * S), L.slabD * 0.5 + 0.036 * S);
      headstoneGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Back-3/4 sculpted detail: rear stone buttress, iron brace band, and carved stone rosette
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.stoneH * 0.56, 0.095 * S, 0.016 * S, 2, smoothVal, 0.72));
  const buttressMesh = markNamedPart(makeMesh('gravestone_back_buttress', buttressGeo, matStoneDark));
  buttressMesh.position.set(0, L.stoneH * 0.28 + 0.02 * S, -L.slabD * 0.5 - 0.028 * S);
  headstoneGroup.add(buttressMesh);
  buttressGeo.dispose();

  const backBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW * 0.82, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const backBand = makeMesh('gravestone_back_iron_band', backBandGeo, matIron);
  backBand.position.set(0, L.stoneH * 0.42, -L.slabD * 0.5 - 0.012 * S);
  headstoneGroup.add(backBand);
  backBandGeo.dispose();

  const rRosette = 0.088 * S;
  const rosetteGeo = makeLatheProfile([
    [0, 0], [rRosette, 0], [rRosette * 0.92, 0.018 * S],
    [rRosette * 0.55, 0.026 * S], [rRosette * 0.28, 0.034 * S], [0, 0.036 * S]
  ], 12);
  const rosette = makeMesh('gravestone_back_rosette', rosetteGeo, matStoneDark);
  rosette.rotation.x = -Math.PI * 0.5;
  rosette.position.set(0, L.stoneH * 0.72, -L.slabD * 0.5 - 0.004 * S);
  headstoneGroup.add(rosette);
  rosetteGeo.dispose();

  // 3. Asymmetric foreground storytelling: votive candles (left) + mossy boulder & turf tufts (right/back)
  const dishX = 0.24 * S;
  const dishZ = 0.22 * S;
  const rDish = 0.095 * S;
  const dishGeo = makeLatheProfile([
    [0, 0], [rDish * 0.85, 0], [rDish, 0.018 * S], [rDish * 0.90, 0.026 * S], [0, 0.016 * S]
  ], 12);
  const candleDish = markNamedPart(makeMesh('grave_candle_dish', dishGeo, matStoneDark));
  candleDish.position.set(dishX, L.plinthTopY - 0.004 * S, dishZ);
  animGroup.add(candleDish);
  dishGeo.dispose();

  const candleDefs = [
    ['tall', -0.024 * S, 0.012 * S, 0.024 * S, 0.135 * S],
    ['short', 0.030 * S, -0.014 * S, 0.020 * S, 0.088 * S]
  ];
  const flameGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.009 * S], [0.009 * S, 0.024 * S], [0, 0.042 * S]
  ], 8);
  for (const [tag, dx, dz, rCandle, hCandle] of candleDefs) {
    const cGeo = makeLatheProfile([
      [0, 0], [rCandle * 1.06, 0], [rCandle, hCandle * 0.4],
      [rCandle * 0.94, hCandle * 0.92], [rCandle * 0.72, hCandle], [0, hCandle * 0.96]
    ], 10);
    const cMesh = makeMesh(`grave_candle_${tag}`, cGeo, matWax);
    cMesh.position.set(dishX + dx, L.plinthTopY + 0.010 * S, dishZ + dz);
    cMesh.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(cMesh);
    cGeo.dispose();

    const fMesh = makeMesh(`grave_candle_flame_${tag}`, flameGeo, matGlow, false);
    fMesh.position.set(dishX + dx, L.plinthTopY + 0.010 * S + hCandle + 0.002 * S, dishZ + dz);
    animGroup.add(fMesh);
  }
  flameGeo.dispose();

  const sideRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.96, seed: 13
  })));
  const sideRock = markNamedPart(makeMesh('grave_side_boulder', sideRockGeo, matStoneDark));
  sideRock.position.set(-0.29 * S, L.plinthTopY + 0.052 * S, 0.20 * S);
  sideRock.rotation.set(0.08, 0.45, -0.06);
  animGroup.add(sideRock);
  sideRockGeo.dispose();

  const mossSpecs = [
    [1, -0.34 * S, L.plinthTopY + 0.018 * S, 0.05 * S, 0.095 * S, 1.35, 0.45, 1.05],
    [2, 0.30 * S, L.plinthTopY + 0.014 * S, -0.22 * S, 0.088 * S, 1.25, 0.42, 1.15],
    [3, -0.18 * S, L.plinthUpperY + 0.016 * S, 0.36 * S, 0.075 * S, 1.40, 0.40, 0.85],
    [4, 0.44 * S, L.turfH + 0.015 * S, 0.36 * S, 0.085 * S, 1.20, 0.48, 1.10]
  ];
  for (const [mi, mx, my, mz, rMoss, sx, sy, sz] of mossSpecs) {
    const mGeo = makeSmoothBlob(rMoss, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + mi });
    const mMesh = makeMesh(`grave_moss_cluster_${mi}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 4. Optional Wrought-Iron Perimeter Fence + Hanging Gothic Lantern (Structure Knob)
  if (hasIronFenceAndLantern) {
    const fx = L.plinthW * 0.5 - 0.068 * S;
    const fz = L.plinthD * 0.5 - 0.068 * S;
    const postBaseY = L.plinthLowerY + L.plinthLowerH - 0.016 * S;
    const postH = 0.40 * S;
    const rPost = 0.018 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [rPost * 1.65, 0], [rPost * 1.45, 0.036 * S],
      [rPost * 0.92, 0.055 * S], [rPost * 0.88, postH - 0.065 * S],
      [rPost * 1.55, postH - 0.045 * S], [rPost * 0.55, postH - 0.015 * S], [0, postH + 0.045 * S]
    ], 8);

    const postCoords = [
      ['fl', fx, fz],
      ['fr', -fx, fz],
      ['bl', fx, -fz],
      ['br', -fx, -fz]
    ];
    for (const [tag, px, pz] of postCoords) {
      const pMesh = makeMesh(`fence_post_${tag}`, postGeo, matIron);
      pMesh.position.set(px, postBaseY, pz);
      animGroup.add(pMesh);
    }
    postGeo.dispose();

    const railLowY = postBaseY + 0.11 * S;
    const railHighY = postBaseY + 0.30 * S;
    const railSegments = [
      ['left', [fx, railLowY, fz], [fx, railLowY, -fz], [fx, railHighY, fz], [fx, railHighY, -fz]],
      ['right', [-fx, railLowY, fz], [-fx, railLowY, -fz], [-fx, railHighY, fz], [-fx, railHighY, -fz]],
      ['back', [fx, railLowY, -fz], [-fx, railLowY, -fz], [fx, railHighY, -fz], [-fx, railHighY, -fz]]
    ];
    for (const [sideTag, aLow, bLow, aHigh, bHigh] of railSegments) {
      makeStrutBetween(`fence_rail_${sideTag}_bot`, aLow, bLow, 0.010 * S, matIron, { parent: animGroup, embed: 0.014 * S });
      makeStrutBetween(`fence_rail_${sideTag}_top`, aHigh, bHigh, 0.010 * S, matIron, { parent: animGroup, embed: 0.014 * S });
      for (let pi = 1; pi <= 3; pi++) {
        const t = pi / 4;
        const px = aLow[0] + (bLow[0] - aLow[0]) * t;
        const pz = aLow[2] + (bLow[2] - aLow[2]) * t;
        makeStrutBetween(`fence_picket_${sideTag}_${pi}`, [px, railLowY - 0.01 * S, pz], [px, railHighY + 0.045 * S, pz], 0.0075 * S, matIron, { parent: animGroup, embed: 0.012 * S });
      }
    }

    // Asymmetric shepherd's-hook lantern post rising from front-left corner post
    const hookPts = [
      [fx, postBaseY + postH - 0.02 * S, fz],
      [fx, postBaseY + postH + 0.36 * S, fz],
      [fx - 0.04 * S, postBaseY + postH + 0.50 * S, fz + 0.01 * S],
      [fx - 0.16 * S, postBaseY + postH + 0.53 * S, fz + 0.02 * S],
      [fx - 0.21 * S, postBaseY + postH + 0.47 * S, fz + 0.02 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8);
    const hookMesh = markNamedPart(makeMesh('grave_lantern_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = fx - 0.21 * S;
    const lyTop = postBaseY + postH + 0.47 * S;
    const lz = fz + 0.02 * S;
    const lanTopY = lyTop - 0.068 * S;
    makeStrutBetween('grave_lantern_chain', [lx, lyTop + 0.01 * S, lz], [lx, lanTopY - 0.01 * S, lz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0.065 * S], [0.022 * S, 0.056 * S], [0.072 * S, 0.018 * S], [0.080 * S, 0], [0, 0]
    ], 6);
    const lanCap = markNamedPart(makeMesh('grave_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lx, lanTopY - 0.055 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.062 * S, 0.115 * S], [0, 0.115 * S]
    ], 6);
    const lanGlass = makeMesh('grave_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lx, lanTopY - 0.168 * S, lz);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const lanCore = markNamedPart(makeMesh('grave_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lx, lanTopY - 0.112 * S, lz);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.028 * S], [0.020 * S, -0.020 * S], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0, 0.016 * S]
    ], 6);
    const lanBase = makeMesh('grave_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lx, lanTopY - 0.180 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.plinthTopY + L.stoneH + 0.15 * S, L.slabZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_gravestone_main',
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