// Asset: iron_ember_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Forged dungeon iron ember brazier on faceted stone plinth with curved scroll legs, hollow firebowl, glowing coal bed, sculpted flame core, and optional spiked spark crown.

export const meta = {
  id: 'iron_ember_brazier',
  name: 'Iron Ember Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'heat_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'brazier', 'ember', 'fire', 'iron', 'lighting', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of glowing ember bed for fire, smoke, or arcane flame VFX emitters',
    top_stack: 'Upper rim clearance anchor for floating status runes or suspended kettle props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_sanctum', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasSparkCrown: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.22, legCount: 3, hasSparkCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Hearth Bowl',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 0.85, legCount: 3, hasSparkCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctum Brazier',
      values: { colorway: 'gilded_sanctum', accentColor: '', brazierHeight: 1.65, legCount: 4, hasSparkCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Crypt Beacon',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', brazierHeight: 1.30, legCount: 4, hasSparkCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Quad Firebowl',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF3B6B', brazierHeight: 1.10, legCount: 4, hasSparkCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_wall_sconce',
    'iron_fire_poker_rack',
    'dungeon_stone_pillar',
    'hanging_chain_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_sanctum', 'obsidian_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.85, 1.65, 1.22);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasSparkCrown = options.hasSparkCrown !== undefined ? Boolean(options.hasSparkCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasSparkCrown, nightMode, scale: scaleVal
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
    forged_iron:    { stone: '#6E7682', iron: '#383E48', trim: '#C68E45', steel: '#8B96A4', char: '#262324', ember: '#FF6B1A', flame: '#FFB338' },
    gilded_sanctum: { stone: '#8D867A', iron: '#443E3A', trim: '#DFB04F', steel: '#B9C2CC', char: '#2B2420', ember: '#FF8424', flame: '#FFD15C' },
    obsidian_crypt: { stone: '#4E5462', iron: '#272C36', trim: '#7E8FA6', steel: '#9BA8BA', char: '#1C1E26', ember: '#FF4538', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH1 = 0.105 * S;
  const plinthH2 = 0.068 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.39 * S;
  const rPlinthMid = 0.35 * S;
  const rPlinthTop = 0.30 * S;

  const bowlH = 0.30 * S;
  const bowlRimY = Math.max(plinthTopY + 0.42 * S, totalH);
  const bowlBotY = bowlRimY - bowlH;
  const bowlInnerFloorY = bowlBotY + 0.085 * S;
  const rBowlBot = 0.16 * S;
  const rBowlBelly = 0.34 * S;
  const rBowlRim = 0.37 * S;
  const rBowlInner = 0.30 * S;

  const braceRingY = plinthTopY + (bowlBotY - plinthTopY) * 0.44;
  const rBraceRing = 0.215 * S;
  const rLegFoot = 0.235 * S;
  const emberCenterY = bowlInnerFloorY + 0.095 * S;
  const crownRiseH = 0.155 * S;
  const crownRingY = bowlRimY + crownRiseH;
  const rCrownRing = rBowlRim * 0.96;
  const topSocketY = hasSparkCrown ? crownRingY + 0.075 * S : bowlRimY + 0.06 * S;

  const plaqueW = 0.18 * S;
  const plaqueH = 0.105 * S;
  const plaqueD = 0.026 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY,
    rPlinthBot, rPlinthMid, rPlinthTop,
    bowlH, bowlRimY, bowlBotY, bowlInnerFloorY,
    rBowlBot, rBowlBelly, rBowlRim, rBowlInner,
    braceRingY, rBraceRing, rLegFoot, emberCenterY,
    crownRiseH, crownRingY, rCrownRing, topSocketY,
    plaqueW, plaqueH, plaqueD, legCount, hasSparkCrown
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_brazier_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_brazier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matChar = makeMat('mat_brazier_char', 'stone_mineral', {
    color: pal.char,
    roughness: 0.91,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.80 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.80,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.34,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
    if (matByName.mat_brazier_steel) matByName.mat_brazier_steel.color.set(p.steel);
    if (matByName.mat_brazier_char) matByName.mat_brazier_char.color.set(p.char);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.80);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.34);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.65);
    }
  });

  const baseColliderNodes = [];
  const bowlColliderNodes = [];

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH1 * 0.72],
    [L.rPlinthMid, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('brazier_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  baseColliderNodes.push(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.008 * S],
    [L.rPlinthMid - 0.022 * S, L.plinthH1 - 0.008 * S],
    [L.rPlinthMid - 0.026 * S, L.plinthH1 + L.plinthH2 * 0.76],
    [L.rPlinthTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('brazier_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  baseColliderNodes.push(plinthUpper);
  plinthUpperGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.006 * S, 1, 2.5));
  const plaqueZ = L.rPlinthBot * Math.cos(Math.PI / 8) - 0.012 * S;
  const plaqueFront = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matTrim));
  plaqueFront.position.set(0, L.plinthH1 * 0.56, plaqueZ);
  animGroup.add(plaqueFront);

  const plaqueBack = makeMesh('brazier_back_plaque', plaqueGeo, matIron);
  plaqueBack.position.set(0, L.plinthH1 * 0.56, -plaqueZ);
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_brazier_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB04F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.62, h * 0.42, w * 0.5, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.42, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IGNIS', w * 0.5, h * 0.78, w * 0.76);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.24,
    dayEmissive: '#4A2408',
    dayEmissiveIntensity: 0.08,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  mountSurfaceDecal('brazier_front_emblem', plaqueFront, matEmblemDecal, [L.plaqueW * 0.84, L.plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const colSegs = lodSeg(14, 10);
  const colBotY = L.plinthTopY - 0.018 * S;
  const colTopY = L.bowlBotY + 0.032 * S;
  const colSpan = colTopY - colBotY;
  const colGeo = makeLatheProfile([
    [0, colBotY],
    [0.105 * S, colBotY],
    [0.105 * S, colBotY + 0.032 * S],
    [0.068 * S, colBotY + colSpan * 0.14],
    [0.056 * S, colBotY + colSpan * 0.42],
    [0.084 * S, colBotY + colSpan * 0.50],
    [0.056 * S, colBotY + colSpan * 0.58],
    [0.066 * S, colBotY + colSpan * 0.86],
    [0.112 * S, colTopY],
    [0, colTopY]
  ], colSegs);
  const centerColumn = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(centerColumn);
  baseColliderNodes.push(centerColumn);
  colGeo.dispose();

  const braceRingGeo = new THREE.TorusGeometry(L.rBraceRing, 0.020 * S, lodSeg(10, 8), lodSeg(24, 16));
  const braceRing = markNamedPart(makeMesh('brazier_brace_ring', braceRingGeo, matTrim));
  braceRing.rotation.x = Math.PI / 2;
  braceRing.position.set(0, L.braceRingY, 0);
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.102 * S, 0.010 * S, 1, 2.6, 0.82));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.052 * S, 0.009 * S, 1, 2.5));
  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.044 * S, 0.010 * S, 1, 2.4));
  const legBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  const legStartAngle = L.legCount === 3 ? Math.PI / 6 : Math.PI / 4;
  for (let i = 0; i < L.legCount; i++) {
    const ang = legStartAngle + (i / L.legCount) * Math.PI * 2;
    const cA = Math.cos(ang);
    const sA = Math.sin(ang);

    const legPts = [
      [cA * L.rLegFoot, L.plinthTopY - 0.012 * S, sA * L.rLegFoot],
      [cA * (L.rLegFoot + 0.045 * S), L.plinthTopY + (L.braceRingY - L.plinthTopY) * 0.52, sA * (L.rLegFoot + 0.045 * S)],
      [cA * L.rBraceRing, L.braceRingY, sA * L.rBraceRing],
      [cA * (L.rBraceRing + 0.075 * S), L.bowlBotY + 0.02 * S, sA * (L.rBraceRing + 0.075 * S)],
      [cA * (L.rBowlBelly + 0.022 * S), L.bowlBotY + L.bowlH * 0.56, sA * (L.rBowlBelly + 0.022 * S)],
      [cA * (L.rBowlRim + 0.006 * S), L.bowlRimY - 0.028 * S, sA * (L.rBowlRim + 0.006 * S)]
    ];
    const legRadii = [0.028 * S, 0.025 * S, 0.024 * S, 0.026 * S, 0.025 * S, 0.022 * S];
    const legGeo = makeTaperedTube(legPts, legRadii, lodSeg(16, 12), 6, {
      profile: 'rect',
      squareness: 0.72,
      aspect: 0.74
    });
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    baseColliderNodes.push(legMesh);
    legGeo.dispose();

    const footShoe = makeMesh(`brazier_foot_shoe_${i + 1}`, footShoeGeo, matIron);
    footShoe.position.set(cA * L.rLegFoot, L.plinthTopY + 0.012 * S, sA * L.rLegFoot);
    footShoe.rotation.y = -ang + Math.PI / 2;
    animGroup.add(footShoe);

    const ringClamp = makeMesh(`brazier_ring_clamp_${i + 1}`, clampGeo, matTrim);
    ringClamp.position.set(cA * L.rBraceRing, L.braceRingY, sA * L.rBraceRing);
    ringClamp.rotation.y = -ang;
    animGroup.add(ringClamp);

    const rimBracket = makeMesh(`brazier_leg_bracket_${i + 1}`, finialGeo, matTrim);
    rimBracket.position.set(cA * (L.rBowlRim + 0.004 * S), L.bowlRimY - 0.032 * S, sA * (L.rBowlRim + 0.004 * S));
    rimBracket.rotation.y = -ang + Math.PI / 2;
    animGroup.add(rimBracket);

    const legBolt = makeMesh(`brazier_leg_bolt_${i + 1}`, legBoltGeo, matSteel);
    legBolt.position.set(cA * (L.rBowlRim + 0.025 * S), L.bowlRimY - 0.032 * S, sA * (L.rBowlRim + 0.025 * S));
    animGroup.add(legBolt);

    makeStrutBetween(
      `brazier_strut_${i + 1}`,
      [0, L.braceRingY - 0.02 * S, 0],
      [cA * L.rBraceRing, L.braceRingY, sA * L.rBraceRing],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footShoeGeo.dispose();
  clampGeo.dispose();
  finialGeo.dispose();
  legBoltGeo.dispose();

  const bowlSegs = lodSeg(22, 16);
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + 0.012 * S],
    [L.rBowlBelly * 0.86, L.bowlBotY + L.bowlH * 0.28],
    [L.rBowlBelly, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlRim * 0.96, L.bowlRimY - 0.044 * S],
    [L.rBowlRim + 0.018 * S, L.bowlRimY - 0.022 * S],
    [L.rBowlRim + 0.018 * S, L.bowlRimY],
    [L.rBowlInner + 0.012 * S, L.bowlRimY],
    [L.rBowlInner, L.bowlRimY - 0.036 * S],
    [L.rBowlInner * 0.82, L.bowlInnerFloorY + 0.045 * S],
    [L.rBowlInner * 0.45, L.bowlInnerFloorY + 0.012 * S],
    [0, L.bowlInnerFloorY]
  ], bowlSegs);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlColliderNodes.push(bowlMesh);
  bowlGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowlBelly * 0.985, L.bowlRimY - 0.095 * S],
    [L.rBowlBelly + 0.016 * S, L.bowlRimY - 0.095 * S],
    [L.rBowlBelly + 0.018 * S, L.bowlRimY - 0.052 * S],
    [L.rBowlBelly * 0.985, L.bowlRimY - 0.052 * S]
  ], bowlSegs));
  const upperBand = markNamedPart(makeMesh('brazier_upper_band', upperBandGeo, matTrim));
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const lowerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowlBelly * 0.85, L.bowlBotY + L.bowlH * 0.24],
    [L.rBowlBelly * 0.89 + 0.012 * S, L.bowlBotY + L.bowlH * 0.24],
    [L.rBowlBelly * 0.91 + 0.012 * S, L.bowlBotY + L.bowlH * 0.34],
    [L.rBowlBelly * 0.85, L.bowlBotY + L.bowlH * 0.34]
  ], bowlSegs));
  const lowerBand = makeMesh('brazier_lower_band', lowerBandGeo, matTrim);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rivetCount = 8;
  for (let r = 0; r < rivetCount; r++) {
    const rAng = (r / rivetCount) * Math.PI * 2;
    const rivet = makeMesh(`brazier_bowl_rivet_${r + 1}`, rivetGeo, matSteel);
    rivet.position.set(
      Math.cos(rAng) * (L.rBowlBelly + 0.020 * S),
      L.bowlRimY - 0.074 * S,
      Math.sin(rAng) * (L.rBowlBelly + 0.020 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.4));
  const ringHandleGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = markNamedPart(makeMesh(`brazier_handle_boss_${tag}`, bossGeo, matTrim));
    boss.position.set(sx * (L.rBowlBelly + 0.012 * S), L.bowlRimY - 0.115 * S, 0);
    animGroup.add(boss);

    const handleRing = markNamedPart(makeMesh(`brazier_handle_ring_${tag}`, ringHandleGeo, matSteel));
    handleRing.rotation.y = Math.PI / 2;
    handleRing.rotation.x = sx * 0.18;
    handleRing.position.set(sx * (L.rBowlBelly + 0.040 * S), L.bowlRimY - 0.158 * S, 0);
    animGroup.add(handleRing);
  }
  bossGeo.dispose();
  ringHandleGeo.dispose();

  const ashMoundGeo = makeSmoothBlob(L.rBowlInner * 0.86, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 13
  });
  const ashMound = markNamedPart(makeMesh('brazier_charcoal_bed', ashMoundGeo, matChar));
  ashMound.position.set(0, L.bowlInnerFloorY + 0.062 * S, 0);
  animGroup.add(ashMound);
  ashMoundGeo.dispose();

  const emberGlowGeo = makeSmoothBlob(L.rBowlInner * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 4.2, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 29
  });
  const emberGlow = markNamedPart(makeMesh('brazier_ember_bed_glow', emberGlowGeo, matEmber, false));
  emberGlow.position.set(0, L.bowlInnerFloorY + 0.088 * S, 0);
  animGroup.add(emberGlow);
  emberGlowGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  const coalPositions = [
    [-0.12, 0.02, 0.09, 1.05],
    [0.13, 0.015, 0.07, 0.95],
    [-0.08, 0.025, -0.11, 1.10],
    [0.10, 0.02, -0.10, 0.90],
    [0.01, 0.032, 0.14, 0.88],
    [-0.15, 0.01, -0.02, 0.92],
    [0.04, 0.04, -0.03, 1.15]
  ];
  for (let c = 0; c < coalPositions.length; c++) {
    const [cx, cy, cz, cScale] = coalPositions[c];
    const coalMat = c % 2 === 0 ? matEmber : matChar;
    const coal = makeMesh(`brazier_coal_${c + 1}`, coalGeo, coalMat, c % 2 !== 0);
    coal.position.set(cx * S, L.bowlInnerFloorY + 0.092 * S + cy * S, cz * S);
    coal.scale.set(cScale, cScale * 0.72, cScale * 0.92);
    coal.rotation.set(rand() * 1.6, rand() * 3.1, rand() * 1.4);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const billetDefs = [
    [[-0.17 * S, 0.01 * S, -0.06 * S], [0.02 * S, 0.07 * S, 0.02 * S], [0.16 * S, 0.03 * S, 0.09 * S]],
    [[0.15 * S, 0.01 * S, -0.08 * S], [-0.01 * S, 0.08 * S, -0.01 * S], [-0.14 * S, 0.04 * S, 0.11 * S]],
    [[-0.05 * S, 0.02 * S, -0.16 * S], [0.03 * S, 0.075 * S, 0.01 * S], [0.07 * S, 0.025 * S, 0.15 * S]]
  ];
  for (let b = 0; b < billetDefs.length; b++) {
    const bPts = billetDefs[b].map(([bx, by, bz]) => [bx, L.bowlInnerFloorY + 0.088 * S + by, bz]);
    const billetGeo = makeTaperedTube(bPts, [0.024 * S, 0.028 * S, 0.022 * S], 8, 7, { profile: 'round' });
    const billet = makeMesh(`brazier_charred_log_${b + 1}`, billetGeo, matChar);
    animGroup.add(billet);
    billetGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { bobAmpMeters: 0.014 * S, bobHz: 1.5 }
  }));

  const flameSpecs = [
    { name: 'brazier_flame_center', pts: [[0, -0.01 * S, 0], [0.018 * S, 0.09 * S, -0.01 * S], [-0.012 * S, 0.19 * S, 0.01 * S], [0.005 * S, 0.27 * S, 0]], radii: [0.056 * S, 0.048 * S, 0.026 * S, 0.004 * S], mat: matFlame },
    { name: 'brazier_flame_l', pts: [[-0.065 * S, -0.01 * S, 0.035 * S], [-0.082 * S, 0.065 * S, 0.045 * S], [-0.048 * S, 0.145 * S, 0.02 * S], [-0.032 * S, 0.195 * S, 0.01 * S]], radii: [0.038 * S, 0.032 * S, 0.018 * S, 0.003 * S], mat: matEmber },
    { name: 'brazier_flame_r', pts: [[0.068 * S, -0.01 * S, -0.03 * S], [0.086 * S, 0.06 * S, -0.04 * S], [0.052 * S, 0.135 * S, -0.018 * S], [0.036 * S, 0.185 * S, -0.008 * S]], radii: [0.036 * S, 0.030 * S, 0.016 * S, 0.003 * S], mat: matEmber }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeTaperedTube(fs.pts, fs.radii, 10, 8, { profile: 'round' });
    const fMesh = markNamedPart(makeMesh(fs.name, fGeo, fs.mat, false));
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  if (L.hasSparkCrown) {
    const crownRingGeo = new THREE.TorusGeometry(L.rCrownRing, 0.016 * S, lodSeg(10, 8), lodSeg(24, 16));
    const crownRing = markNamedPart(makeMesh('brazier_spark_crown_ring', crownRingGeo, matIron));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, L.crownRingY, 0);
    animGroup.add(crownRing);
    bowlColliderNodes.push(crownRing);
    crownRingGeo.dispose();

    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.068 * S], [0.024 * S, 0.018 * S], [0.012 * S, -0.012 * S], [-0.012 * S, -0.012 * S], [-0.024 * S, 0.018 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const picketCount = L.legCount * 2;
    for (let p = 0; p < picketCount; p++) {
      const pAng = legStartAngle + (p / picketCount) * Math.PI * 2;
      const cP = Math.cos(pAng);
      const sP = Math.sin(pAng);
      makeStrutBetween(
        `brazier_crown_picket_${p + 1}`,
        [cP * L.rBowlRim * 0.96, L.bowlRimY - 0.01 * S, sP * L.rBowlRim * 0.96],
        [cP * L.rCrownRing, L.crownRingY + 0.006 * S, sP * L.rCrownRing],
        [0.013 * S, 0.011 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );

      const spear = makeMesh(`brazier_crown_finial_${p + 1}`, spearGeo, matTrim);
      spear.position.set(cP * L.rCrownRing, L.crownRingY + 0.016 * S, sP * L.rCrownRing);
      spear.rotation.y = -pAng + Math.PI / 2;
      animGroup.add(spear);

      const nextAng = legStartAngle + ((p + 1) / picketCount) * Math.PI * 2;
      const midAng = (pAng + nextAng) * 0.5;
      const rSwag = L.rBowlRim + 0.014 * S;
      const swagPts = [
        [cP * rSwag, L.bowlRimY - 0.028 * S, sP * rSwag],
        [Math.cos(midAng) * (rSwag + 0.016 * S), L.bowlRimY - 0.115 * S, Math.sin(midAng) * (rSwag + 0.016 * S)],
        [Math.cos(nextAng) * rSwag, L.bowlRimY - 0.028 * S, Math.sin(nextAng) * rSwag]
      ];
      const swagGeo = makeTaperedTube(swagPts, 0.010 * S, 10, 6, { profile: 'round' });
      const swagMesh = makeMesh(`brazier_chain_swag_${p + 1}`, swagGeo, matSteel);
      animGroup.add(swagMesh);
      swagGeo.dispose();
    }
    spearGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.emberCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseColliderNodes, {
    name: 'col_brazier_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlColliderNodes, {
    name: 'col_brazier_bowl',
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