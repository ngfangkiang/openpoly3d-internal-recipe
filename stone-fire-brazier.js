// Asset: stone_fire_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal stone pedestal & hollow fire basin with forged iron cage, glowing ember bed, and stylized flames.

export const meta = {
  id: 'stone_fire_brazier',
  name: 'Stone Fire Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'ignitable_brazier', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'fire', 'stone', 'lighting', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow coal basin for fire VFX, cauldrons, or ritual relics',
    top_stack: 'Above the fire bowl rim for rising smoke/ember VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_forge', 'sandstone_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.50,
      max: 1.15,
      step: 0.05
    },
    hasIronCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isLit: {
      type: 'boolean',
      group: 'state',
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
      label: 'Crypt Granite Brazier',
      values: { colorway: 'crypt_granite', accentColor: '', pedestalHeight: 0.78, hasIronCage: true, isLit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Temple Basin',
      values: { colorway: 'sandstone_temple', accentColor: '', pedestalHeight: 0.50, hasIronCage: false, isLit: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Forge',
      values: { colorway: 'obsidian_forge', accentColor: '#FF5A1F', pedestalHeight: 1.15, hasIronCage: true, isLit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Sentinel',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', pedestalHeight: 0.85, hasIronCage: true, isLit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dormant Unlit Pedestal',
      values: { colorway: 'crypt_granite', accentColor: '', pedestalHeight: 0.95, hasIronCage: false, isLit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_stone_pillar',
    'iron_hanging_brazier',
    'carved_altar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_forge', 'sandstone_temple'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.50, 1.15, 0.78);
  const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasIronCage, isLit, nightMode, scale: scaleVal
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
    crypt_granite: {
      stone: '#7A828E',
      stoneDark: '#525964',
      iron: '#3A414A',
      brass: '#D4A24C',
      charcoal: '#2A2D33',
      ember: '#FF6B1A',
      flame: '#FF9E2C'
    },
    obsidian_forge: {
      stone: '#484E5A',
      stoneDark: '#2E333B',
      iron: '#262B33',
      brass: '#C98A3C',
      charcoal: '#1E2026',
      ember: '#FF4500',
      flame: '#FF8424'
    },
    sandstone_temple: {
      stone: '#C6A87C',
      stoneDark: '#967A52',
      iron: '#4A4038',
      brass: '#E2B44F',
      charcoal: '#332C26',
      ember: '#FF7722',
      flame: '#FFB338'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthLowerH = 0.088 * S;
  const plinthUpperH = 0.072 * S;
  const plinthTopY = plinthLowerH + plinthUpperH;
  const rPlinthBot = 0.39 * S;
  const rPlinthMid = 0.34 * S;
  const rPlinthTop = 0.27 * S;

  const shaftH = Math.max(0.24 * S, pedestalHeight * S - plinthTopY - 0.12 * S);
  const shaftW = 0.34 * S;
  const shaftBotY = plinthTopY - 0.012 * S;
  const shaftTopY = shaftBotY + shaftH;

  const capitalH = 0.13 * S;
  const bowlBaseY = shaftTopY + capitalH - 0.018 * S;
  const bowlH = 0.24 * S;
  const bowlRimY = bowlBaseY + bowlH;
  const bowlFloorY = bowlBaseY + 0.085 * S;
  const rBowlBase = 0.23 * S;
  const rBowlOuter = 0.38 * S;
  const rBowlRimOuter = 0.43 * S;
  const rBowlRimInner = 0.35 * S;
  const rBowlInnerFloor = 0.23 * S;

  const cageH = 0.22 * S;
  const cageTopY = bowlRimY + cageH;
  const topAnchorY = hasIronCage ? cageTopY + 0.04 * S : bowlRimY + 0.06 * S;

  const L = strictLayout({
    S,
    plinthLowerH,
    plinthUpperH,
    plinthTopY,
    rPlinthBot,
    rPlinthMid,
    rPlinthTop,
    shaftH,
    shaftW,
    shaftBotY,
    shaftTopY,
    capitalH,
    bowlBaseY,
    bowlH,
    bowlRimY,
    bowlFloorY,
    rBowlBase,
    rBowlOuter,
    rBowlRimOuter,
    rBowlRimInner,
    rBowlInnerFloor,
    cageH,
    cageTopY,
    topAnchorY
  });

  const dayEmberInt = isLit ? 0.85 : 0.08;
  const nightEmberInt = isLit ? 1.85 : 0.22;
  const dayFlameInt = isLit ? 1.10 : 0.0;
  const nightFlameInt = isLit ? 2.10 : 0.0;

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_brazier_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.44,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? nightEmberInt : dayEmberInt,
    dayEmissive: emberHex,
    dayEmissiveIntensity: dayEmberInt,
    nightEmissive: emberHex,
    nightEmissiveIntensity: nightEmberInt,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    emissive: flameHex,
    emissiveIntensity: nightMode ? nightFlameInt : dayFlameInt,
    dayEmissive: flameHex,
    dayEmissiveIntensity: dayFlameInt,
    nightEmissive: flameHex,
    nightEmissiveIntensity: nightFlameInt,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.74, h * 0.54);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(w * 0.26, h * 0.54);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = flameHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 76);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.52, w * 0.5, h - 72);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.52, w * 0.5, 76);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.18,
    dayEmissive: emberHex,
    dayEmissiveIntensity: isLit ? 0.14 : 0.0,
    nightEmissive: emberHex,
    nightEmissiveIntensity: isLit ? 0.65 : 0.08,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    const lit = applied.isLit !== undefined ? Boolean(applied.isLit) : true;
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_stone_dark) matByName.mat_brazier_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, lit ? 0.85 : 0.08);
      setNightEmissive(matByName.mat_brazier_ember, eHex, lit ? 1.85 : 0.22);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, lit ? 1.10 : 0.0);
      setNightEmissive(matByName.mat_brazier_flame, fHex, lit ? 2.10 : 0.0);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, eHex, lit ? 0.14 : 0.0);
      setNightEmissive(matByName.mat_brazier_rune_decal, eHex, lit ? 0.65 : 0.08);
    }
  });

  // --- Primary Base: Stepped Octagonal Stone Plinth ---
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthLowerH * 0.72],
    [L.rPlinthMid, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('brazier_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.010 * S],
    [L.rPlinthMid * 0.90, L.plinthLowerH - 0.010 * S],
    [L.rPlinthMid * 0.86, L.plinthTopY - 0.016 * S],
    [L.rPlinthTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('brazier_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const buttressH = L.plinthTopY + 0.045 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, buttressH, 0.12 * S, 0.014 * S, 2, 2.35, 0.76));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const foot = makeMesh(`brazier_buttress_${i + 1}`, buttressGeo, matStoneDark);
    foot.position.set(Math.sin(ang) * (L.rPlinthMid * 0.84), buttressH * 0.5, Math.cos(ang) * (L.rPlinthMid * 0.84));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  buttressGeo.dispose();

  // --- Primary Shaft: Tapered Carved Pedestal & Pilasters ---
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.026 * S, 2, 2.4, 0.86));
  const shaftMesh = markNamedPart(makeMesh('brazier_pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.shaftH - 0.02 * S, 0.056 * S, 0.010 * S, 2, 2.5, 0.88));
  for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, -1, -1], [4, 1, -1]]) {
    const pilaster = makeMesh(`brazier_pilaster_${idx}`, pilasterGeo, matStoneDark);
    pilaster.position.set(sx * (L.shaftW * 0.44), L.shaftBotY + L.shaftH * 0.5, sz * (L.shaftW * 0.44));
    animGroup.add(pilaster);
  }
  pilasterGeo.dispose();

  // Forged Iron Shaft Collars & Chunky Brass Rivets
  const lowerBandY = L.shaftBotY + Math.min(0.08 * S, L.shaftH * 0.22);
  const upperBandY = L.shaftTopY - Math.min(0.07 * S, L.shaftH * 0.20);
  const lowerBandW = L.shaftW * 0.99;
  const upperBandW = L.shaftW * 0.90;
  const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowerBandW, 0.036 * S, lowerBandW, 0.008 * S, 2, 2.6));
  const lowerBand = markNamedPart(makeMesh('brazier_iron_band_lower', lowerBandGeo, matIron));
  lowerBand.position.set(0, lowerBandY, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperBandW, 0.038 * S, upperBandW, 0.008 * S, 2, 2.6));
  const upperBand = markNamedPart(makeMesh('brazier_iron_band_upper', upperBandGeo, matIron));
  upperBand.position.set(0, upperBandY, 0);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const rx = Math.sin(ang);
    const rz = Math.cos(ang);
    const rLow = makeMesh(`brazier_band_rivet_low_${i + 1}`, rivetGeo, matBrass);
    rLow.position.set(rx * (lowerBandW * 0.5 + 0.003 * S), lowerBandY, rz * (lowerBandW * 0.5 + 0.003 * S));
    animGroup.add(rLow);

    const rHigh = makeMesh(`brazier_band_rivet_high_${i + 1}`, rivetGeo, matBrass);
    rHigh.position.set(rx * (upperBandW * 0.5 + 0.003 * S), upperBandY, rz * (upperBandW * 0.5 + 0.003 * S));
    animGroup.add(rHigh);
  }

  // Carved Rune Decals on All 4 Pedestal Faces (Front, Back, Left, Right)
  const decalSize = Math.min(L.shaftW * 0.52, L.shaftH * 0.42);
  for (const [dIdx, face] of [[1, '+z'], [2, '-z'], [3, '+x'], [4, '-x']]) {
    mountSurfaceDecal(`brazier_rune_panel_${dIdx}`, shaftMesh, matRuneDecal, [decalSize, decalSize], {
      face,
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // --- Secondary Capital Corbel & Structural Iron Brackets ---
  const capitalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.shaftTopY - 0.015 * S],
    [L.shaftW * 0.54, L.shaftTopY - 0.015 * S],
    [L.rBowlBase * 1.06, L.shaftTopY + L.capitalH * 0.48],
    [L.rBowlOuter * 0.88, L.bowlBaseY + 0.016 * S],
    [0, L.bowlBaseY + 0.016 * S]
  ], 8)));
  const capitalMesh = markNamedPart(makeMesh('brazier_capital_corbel', capitalGeo, matStoneDark));
  capitalMesh.rotation.y = Math.PI / 8;
  animGroup.add(capitalMesh);
  capitalGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const pA = [Math.sin(ang) * (upperBandW * 0.48), upperBandY, Math.cos(ang) * (upperBandW * 0.48)];
    const pB = [Math.sin(ang) * (L.rBowlOuter * 0.90), L.bowlBaseY + L.bowlH * 0.42, Math.cos(ang) * (L.rBowlOuter * 0.90)];
    makeStrutBetween(`brazier_support_bracket_${i + 1}`, pA, pB, [0.018 * S, 0.015 * S], matIron, {
      embed: 0.022 * S,
      radialSeg: 6,
      parent: animGroup
    });
  }

  // --- Primary Hero Fire Bowl: Watertight Hollow Stone Basin ---
  const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.bowlBaseY],
    [L.rBowlBase, L.bowlBaseY],
    [L.rBowlOuter, L.bowlBaseY + L.bowlH * 0.48],
    [L.rBowlRimOuter, L.bowlRimY - 0.032 * S],
    [L.rBowlRimOuter - 0.016 * S, L.bowlRimY],
    [L.rBowlRimInner + 0.016 * S, L.bowlRimY],
    [L.rBowlRimInner, L.bowlRimY - 0.020 * S],
    [L.rBowlInnerFloor, L.bowlFloorY],
    [0, L.bowlFloorY]
  ], 12)));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matStone));
  bowlMesh.rotation.y = Math.PI / 12;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Forged Iron Rim Hoop & 8 Brass Studs
  const hoopPts = [];
  const hoopSegs = 16;
  const rHoop = L.rBowlRimOuter + 0.004 * S;
  const hoopY = L.bowlRimY - 0.044 * S;
  for (let i = 0; i < hoopSegs; i++) {
    const a = (i / hoopSegs) * Math.PI * 2;
    hoopPts.push([Math.sin(a) * rHoop, hoopY, Math.cos(a) * rHoop]);
  }
  const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, 0.019 * S, 24, 6, {
    closed: true,
    profile: 'strap',
    aspect: 1.85,
    normalHint: [0, 1, 0]
  }));
  const hoopMesh = markNamedPart(makeMesh('brazier_rim_hoop', hoopGeo, matIron));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`brazier_rim_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.sin(a) * (rHoop + 0.012 * S), hoopY, Math.cos(a) * (rHoop + 0.012 * S));
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  // --- Conditional Structure Knob: Forged Iron Fire Cage & Side Drop-Ring Handles ---
  if (hasIronCage) {
    const cageRingPts = [];
    const rCageRing = L.rBowlRimOuter * 1.03;
    const cageRingY = L.bowlRimY + L.cageH * 0.56;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      cageRingPts.push([Math.sin(a) * rCageRing, cageRingY, Math.cos(a) * rCageRing]);
    }
    const cageRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(cageRingPts, 0.014 * S, 24, 6, {
      closed: true,
      profile: 'strap',
      aspect: 1.5,
      normalHint: [0, 1, 0]
    }));
    const cageRingMesh = markNamedPart(makeMesh('brazier_cage_ring', cageRingGeo, matIron));
    animGroup.add(cageRingMesh);
    cageRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI * 0.5);
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const ribPts = [
        [sx * (L.rBowlRimInner + 0.028 * S), L.bowlRimY - 0.028 * S, sz * (L.rBowlRimInner + 0.028 * S)],
        [sx * (L.rBowlRimOuter * 1.02), L.bowlRimY + L.cageH * 0.25, sz * (L.rBowlRimOuter * 1.02)],
        [sx * (rCageRing + 0.008 * S), cageRingY, sz * (rCageRing + 0.008 * S)],
        [sx * (L.rBowlRimOuter * 0.92), L.cageTopY, sz * (L.rBowlRimOuter * 0.92)]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.011 * S], 12, 6, {
        profile: 'rect',
        aspect: 1.25
      }));
      const ribMesh = markNamedPart(makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron));
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const finial = makeMesh(`brazier_cage_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(sx * (L.rBowlRimOuter * 0.92), L.cageTopY + 0.016 * S, sz * (L.rBowlRimOuter * 0.92));
      animGroup.add(finial);
    }
    finialGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
    for (const [hIdx, sx] of [[1, 1], [2, -1]]) {
      const boss = makeMesh(`brazier_handle_boss_${hIdx}`, bossGeo, matBrass);
      boss.position.set(sx * (L.rBowlOuter + 0.006 * S), L.bowlBaseY + L.bowlH * 0.56, 0);
      animGroup.add(boss);

      const ring = markNamedPart(makeMesh(`brazier_drop_ring_${hIdx}`, ringGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = sx * 0.16;
      ring.position.set(sx * (L.rBowlOuter + 0.028 * S), L.bowlBaseY + L.bowlH * 0.44, 0);
      animGroup.add(ring);
    }
    bossGeo.dispose();
    ringGeo.dispose();
  }

  // --- Interior Coal Bed, Charred Chunks & Glowing Embers ---
  const emberBedGeo = makeSmoothBlob(L.rBowlInnerFloor * 1.18, {
    wSeg: 14,
    hSeg: 8,
    amp: 0.10,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.34,
    scaleZ: 1.0,
    seed: 19
  });
  const emberBed = markNamedPart(makeMesh('brazier_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.bowlFloorY + 0.028 * S, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = makeFaceted(makeSmoothBlob(0.058 * S, {
    wSeg: 8,
    hSeg: 6,
    amp: 0.22,
    freq: 2.6,
    scaleX: 1.15,
    scaleY: 0.68,
    scaleZ: 0.92,
    seed: 31
  }));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const rad = L.rBowlInnerFloor * (0.58 + rand() * 0.34);
    const coal = makeMesh(`brazier_coal_chunk_${i + 1}`, coalGeo, matCharcoal);
    coal.position.set(Math.sin(a) * rad, L.bowlFloorY + (0.046 + rand() * 0.022) * S, Math.cos(a) * rad);
    coal.rotation.set((rand() - 0.5) * 0.6, a + rand() * 1.5, (rand() - 0.5) * 0.6);
    const sc = 0.78 + rand() * 0.42;
    coal.scale.set(sc, sc * 0.85, sc);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const hotCoalGeo = makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const rad = L.rBowlInnerFloor * 0.42;
    const hot = makeMesh(`brazier_hot_ember_${i + 1}`, hotCoalGeo, matEmber, false);
    hot.position.set(Math.sin(a) * rad, L.bowlFloorY + 0.068 * S, Math.cos(a) * rad);
    hot.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    animGroup.add(hot);
  }
  hotCoalGeo.dispose();

  // --- Standard Energy Core Pivot & Stylized Sculpted Flame Tongues ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlFloorY + 0.065 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.4 }
  }));

  if (isLit) {
    const coreDropGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0.04 * S],
      [0.105 * S, 0.11 * S],
      [0.065 * S, 0.21 * S],
      [0.022 * S, 0.30 * S],
      [0, 0.35 * S]
    ], 10);
    const coreDrop = markNamedPart(makeMesh('brazier_flame_core', coreDropGeo, matEmber, false));
    corePivot.add(coreDrop);
    coreDropGeo.dispose();

    const flameDefs = [
      { name: 'brazier_flame_center', bx: 0.0, bz: 0.0, h: 0.46 * S, r0: 0.11 * S, curlX: 0.03 * S, curlZ: -0.02 * S },
      { name: 'brazier_flame_tongue_1', bx: 0.09 * S, bz: 0.06 * S, h: 0.34 * S, r0: 0.075 * S, curlX: 0.05 * S, curlZ: 0.04 * S },
      { name: 'brazier_flame_tongue_2', bx: -0.10 * S, bz: 0.05 * S, h: 0.31 * S, r0: 0.072 * S, curlX: -0.04 * S, curlZ: 0.05 * S },
      { name: 'brazier_flame_tongue_3', bx: -0.06 * S, bz: -0.09 * S, h: 0.36 * S, r0: 0.078 * S, curlX: -0.05 * S, curlZ: -0.04 * S },
      { name: 'brazier_flame_tongue_4', bx: 0.08 * S, bz: -0.07 * S, h: 0.29 * S, r0: 0.068 * S, curlX: 0.04 * S, curlZ: -0.05 * S }
    ];

    for (const fd of flameDefs) {
      const fPts = [
        [fd.bx, 0.0, fd.bz],
        [fd.bx + fd.curlX * 0.5, fd.h * 0.36, fd.bz + fd.curlZ * 0.5],
        [fd.bx - fd.curlX * 0.35, fd.h * 0.72, fd.bz - fd.curlZ * 0.35],
        [fd.bx + fd.curlX * 0.45, fd.h, fd.bz + fd.curlZ * 0.45]
      ];
      const fGeo = makeTaperedTube(fPts, [fd.r0, fd.r0 * 0.82, fd.r0 * 0.36, 0.005 * S], 10, 7, {
        profile: 'round'
      });
      const fMesh = makeMesh(fd.name, fGeo, matFlame, false);
      corePivot.add(fMesh);
      fGeo.dispose();
    }
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_brazier_pedestal',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bowlBaseY * 0.5, 0],
    halfExtents: [L.rPlinthBot * 0.92, L.bowlBaseY * 0.5, L.rPlinthBot * 0.92],
    layer: 'prop'
  });
  addCollider({
    name: 'col_brazier_bowl',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.bowlBaseY + L.topAnchorY) * 0.5, 0],
    halfExtents: [L.rBowlRimOuter * 1.04, (L.topAnchorY - L.bowlBaseY) * 0.5, L.rBowlRimOuter * 1.04],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}