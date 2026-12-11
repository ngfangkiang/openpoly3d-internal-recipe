// Asset: goat_milking_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'goat_milking_stand',
  name: 'Goat Milking Stand',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'goat', 'milking_stand', 'ranch', 'wood', 'crafting', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top center of the raised wooden deck where a dairy goat stands',
    interior_socket: 'Inside the front enamel feed bowl for grain, treats, or status VFX',
    seat_point: 'Milker side stool position beside the stand for seating a farmer',
    top_stack: 'Top center of the stanchion header beam for hanging signs or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'barn_red_pine', 'galvanized_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standLength: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.98,
      max: 1.38,
      step: 0.05
    },
    hasRamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMilkingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Oak Dairy Stand',
      values: { colorway: 'heritage_oak', accentColor: '', standLength: 1.18, hasRamp: true, hasMilkingKit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ranch Stand',
      values: { colorway: 'galvanized_ranch', accentColor: '', standLength: 0.98, hasRamp: false, hasMilkingKit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Barn Red Station',
      values: { colorway: 'barn_red_pine', accentColor: '', standLength: 1.38, hasRamp: true, hasMilkingKit: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Milking',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', standLength: 1.22, hasRamp: true, hasMilkingKit: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Compact Open-Gate Kit',
      values: { colorway: 'galvanized_ranch', accentColor: '#3B8C5A', standLength: 1.10, hasRamp: false, hasMilkingKit: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'stainless_milk_can',
    'wooden_hay_feeder',
    'farm_cheese_press',
    'rustic_barn_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'barn_red_pine', 'galvanized_ranch'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standLength = clamp(options.standLength, 0.98, 1.38, 1.18);
  const hasRamp = options.hasRamp !== undefined ? Boolean(options.hasRamp) : true;
  const hasMilkingKit = options.hasMilkingKit !== undefined ? Boolean(options.hasMilkingKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standLength, hasRamp, hasMilkingKit, openAmount, nightMode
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
    heritage_oak:     { wood: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', bowl: '#C93B4B', glow: '#FF9E2C' },
    barn_red_pine:    { wood: '#B4824E', trim: '#9E3238', iron: '#343A42', steel: '#C2CDD8', brass: '#DEB052', bowl: '#2F6FD6', glow: '#FFB347' },
    galvanized_ranch: { wood: '#8A7967', trim: '#525964', iron: '#3D4652', steel: '#C8D3DE', brass: '#C79B4B', bowl: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const deckW = 0.62 * S;
  const deckL = standLength * S;
  const deckTopY = 0.54 * S;
  const deckThick = 0.046 * S;
  const deckBotY = deckTopY - deckThick;
  const apronH = 0.088 * S;
  const legW = 0.064 * S;
  const legInsetX = deckW * 0.5 - 0.062 * S;
  const legInsetZ = deckL * 0.5 - 0.078 * S;
  const stanchionZ = deckL * 0.5 - 0.068 * S;
  const stanchionPostH = 0.78 * S;
  const headgateTopY = deckTopY + stanchionPostH;
  const headerH = 0.068 * S;
  const stanchionHalfW = deckW * 0.5 - 0.048 * S;
  const neckHalfGap = 0.072 * S;
  const barW = 0.044 * S;
  const barH = stanchionPostH - 0.065 * S;
  const feedTrayW = 0.34 * S;
  const feedTrayD = 0.26 * S;
  const feedTrayH = 0.085 * S;
  const feedTrayZ = deckL * 0.5 + feedTrayD * 0.5 + 0.012 * S;
  const feedTrayY = deckTopY + 0.24 * S;
  const feedBowlTopY = feedTrayY + feedTrayH * 0.5 + 0.042 * S;
  const rampLen = 0.78 * S;
  const rampThick = 0.036 * S;
  const rampW = deckW - 0.08 * S;
  const rampPivotY = deckTopY - 0.014 * S;
  const rampHypot = Math.hypot(rampLen, rampThick);
  const rampAngle = Math.asin(clamp((rampPivotY - 0.002) / rampHypot, 0.12, 0.90, 0.67)) - Math.atan2(rampThick, rampLen);
  const stoolX = deckW * 0.5 + 0.22 * S;
  const stoolZ = -0.06 * S;
  const stoolH = 0.34 * S;
  const rStoolTop = 0.145 * S;
  const pailX = deckW * 0.5 + 0.16 * S;
  const pailZ = 0.26 * S;
  const pailH = 0.24 * S;
  const rPailTop = 0.112 * S;
  const rPailBot = 0.086 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, deckW, deckL, deckTopY, deckThick, deckBotY, apronH, legW,
    legInsetX, legInsetZ, stanchionZ, stanchionPostH, headgateTopY, headerH,
    stanchionHalfW, neckHalfGap, barW, barH,
    feedTrayW, feedTrayD, feedTrayH, feedTrayZ, feedTrayY, feedBowlTopY,
    rampLen, rampThick, rampW, rampPivotY, rampAngle,
    stoolX, stoolZ, stoolH, rStoolTop, pailX, pailZ, pailH, rPailTop, rPailBot,
    smoothness, hasRamp, hasMilkingKit
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'primary_surface', {
    color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBowl = makeMat('mat_stand_bowl', 'stone_mineral', {
    color: pal.bowl, roughness: 0.16, metalness: 0.06
  });
  const matGrain = makeMat('mat_stand_grain', 'organic_skin', {
    color: '#E2C285', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matMilk = makeMat('mat_stand_milk', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE8B8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_bowl) matByName.mat_stand_bowl.color.set(p.bowl);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Elevated Deck Planks & Anti-Slip Cleats
  const plankCount = 5;
  const plankGap = 0.008 * S;
  const plankW = (L.deckW - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(plankW, L.deckThick, L.deckL, 0.008 * S, 2, L.smoothness);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.deckW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
    const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i === 0 || i === plankCount - 1 ? matTrim : matWood);
    plank.position.set(px, L.deckBotY + L.deckThick * 0.5, 0);
    plank.rotation.z = (rand() - 0.5) * 0.016;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const matStripGeo = makeRoundedBox(L.deckW - 0.10 * S, 0.012 * S, 0.075 * S, 0.004 * S, 1, 2.5);
  for (const [idx, sz] of [-0.30, -0.06, 0.18].entries()) {
    const strip = makeMesh(`deck_grip_strip_${idx + 1}`, matStripGeo, matRubber);
    strip.position.set(0, L.deckTopY + 0.004 * S, sz * L.deckL);
    animGroup.add(strip);
  }
  matStripGeo.dispose();

  // 2. Under-Frame Aprons, Legs, Iron Shoes, Brackets & Braces
  const apronSideGeo = makeRoundedBox(0.038 * S, L.apronH, L.deckL - 0.10 * S, 0.007 * S, 1, L.smoothness);
  const apronEndGeo = makeRoundedBox(L.deckW - 0.08 * S, L.apronH, 0.038 * S, 0.007 * S, 1, L.smoothness);
  const apronY = L.deckBotY - L.apronH * 0.5 + 0.008 * S;

  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const sideApron = makeMesh(`deck_apron_${tag}`, apronSideGeo, matTrim);
    sideApron.position.set(sx * (L.legInsetX - 0.006 * S), apronY, 0);
    animGroup.add(sideApron);
  }
  const frontApron = markNamedPart(makeMesh('deck_apron_front', apronEndGeo, matTrim));
  frontApron.position.set(0, apronY, L.legInsetZ + 0.006 * S);
  animGroup.add(frontApron);

  const rearApron = makeMesh('deck_apron_rear', apronEndGeo, matTrim);
  rearApron.position.set(0, apronY, -(L.legInsetZ + 0.006 * S));
  animGroup.add(rearApron);
  apronSideGeo.dispose();
  apronEndGeo.dispose();

  const legH = L.deckBotY + 0.016 * S;
  const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.010 * S, 2, L.smoothness);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.018 * S, 0.038 * S, L.legW + 0.018 * S, 0.008 * S, 1, 3.0));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, 0.068 * S, L.legW + 0.016 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
    for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
      const lx = sx * L.legInsetX;
      const lz = sz * L.legInsetZ;
      const leg = makeMesh(`stand_leg_${xTag}_${zTag}`, legGeo, matWood);
      leg.position.set(lx, legH * 0.5, lz);
      animGroup.add(leg);

      const shoe = makeMesh(`stand_shoe_${xTag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(lx, 0.019 * S, lz);
      animGroup.add(shoe);

      const bracket = makeMesh(`stand_bracket_${xTag}_${zTag}`, bracketGeo, matIron);
      bracket.position.set(lx, apronY, lz);
      animGroup.add(bracket);

      const rivet = makeMesh(`stand_rivet_${xTag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(lx + sx * (L.legW * 0.5 + 0.010 * S), apronY, lz);
      animGroup.add(rivet);
    }

    makeStrutBetween(
      `side_stretcher_${xTag}`,
      [sx * L.legInsetX, 0.16 * S, -L.legInsetZ],
      [sx * L.legInsetX, 0.16 * S, L.legInsetZ],
      0.020 * S, matTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `side_brace_f_${xTag}`,
      [sx * L.legInsetX, 0.16 * S, L.legInsetZ * 0.35],
      [sx * L.legInsetX, apronY, L.legInsetZ * 0.88],
      0.017 * S, matWood, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `side_brace_b_${xTag}`,
      [sx * L.legInsetX, 0.16 * S, -L.legInsetZ * 0.35],
      [sx * L.legInsetX, apronY, -L.legInsetZ * 0.88],
      0.017 * S, matWood, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'front_cross_stretcher',
    [-L.legInsetX, 0.18 * S, L.legInsetZ],
    [L.legInsetX, 0.18 * S, L.legInsetZ],
    0.019 * S, matTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_cross_stretcher',
    [-L.legInsetX, 0.18 * S, -L.legInsetZ],
    [L.legInsetX, 0.18 * S, -L.legInsetZ],
    0.019 * S, matTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  legGeo.dispose();
  shoeGeo.dispose();
  bracketGeo.dispose();

  // 3. Front Stanchion / Headgate Frame
  const postW = 0.056 * S;
  const postGeo = makeRoundedBox(postW, L.stanchionPostH + 0.024 * S, postW, 0.009 * S, 2, L.smoothness);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.018 * S, 0.028 * S, postW + 0.018 * S, 0.007 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.016 * S, 0.044 * S, postW + 0.016 * S, 0.006 * S, 1, 3.0));

  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const px = sx * L.stanchionHalfW;
    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.deckTopY + L.stanchionPostH * 0.5 - 0.012 * S, L.stanchionZ);
    animGroup.add(post);

    const cap = makeMesh(`stanchion_cap_${tag}`, capGeo, matBrass);
    cap.position.set(px, L.headgateTopY + 0.014 * S, L.stanchionZ);
    animGroup.add(cap);

    const collar = makeMesh(`stanchion_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.deckTopY + 0.022 * S, L.stanchionZ);
    animGroup.add(collar);

    makeStrutBetween(
      `stanchion_gusset_${tag}`,
      [px, L.deckTopY + 0.006 * S, L.stanchionZ - 0.24 * S],
      [px, L.deckTopY + 0.28 * S, L.stanchionZ],
      0.018 * S, matTrim, { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  capGeo.dispose();
  collarGeo.dispose();

  const headerGeo = makeRoundedBox(L.deckW + 0.02 * S, L.headerH, 0.058 * S, 0.010 * S, 2, L.smoothness);
  const headerBeam = markNamedPart(makeMesh('stanchion_header_beam', headerGeo, matTrim));
  headerBeam.position.set(0, L.headgateTopY - L.headerH * 0.5 - 0.015 * S, L.stanchionZ);
  animGroup.add(headerBeam);
  headerGeo.dispose();

  const sillGeo = makeRoundedBox(L.deckW - 0.04 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, L.smoothness);
  const sillBeam = makeMesh('stanchion_sill_beam', sillGeo, matTrim);
  sillBeam.position.set(0, L.deckTopY + 0.021 * S, L.stanchionZ);
  animGroup.add(sillBeam);
  sillGeo.dispose();

  // Fixed Right Neck Bar (-X) with sculpted cheek bevel
  const fixedBarX = -(L.neckHalfGap + L.barW * 0.5);
  const fixedBarGeo = makeRoundedBox(L.barW, L.barH, 0.036 * S, 0.008 * S, 2, L.smoothness);
  const fixedBar = markNamedPart(makeMesh('stanchion_fixed_bar', fixedBarGeo, matWood));
  fixedBar.position.set(fixedBarX, L.deckTopY + 0.040 * S + L.barH * 0.5, L.stanchionZ);
  animGroup.add(fixedBar);
  fixedBarGeo.dispose();

  // Articulated Swinging Stanchion Bar (+X) via lever_pivot on +Z face (zero sweep collision!)
  const swingPivotX = L.neckHalfGap + L.barW * 0.5;
  const swingPivotY = L.deckTopY + 0.042 * S;
  const swingPivotZ = L.stanchionZ + 0.036 * S;

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.058 * S, 0.007 * S, 1, 3.0));
  const hingeBracket = makeMesh('stanchion_hinge_bracket', hingeBracketGeo, matIron);
  hingeBracket.position.set(swingPivotX, swingPivotY, L.stanchionZ + 0.020 * S);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [swingPivotX, swingPivotY, swingPivotZ], {
    role: 'stanchion_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-34, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'stanchion_open_offset', { rot: [0, 0, -openAmount * 0.54] });

  const swingBarGeo = makeRoundedBox(L.barW, L.barH + 0.075 * S, 0.034 * S, 0.008 * S, 2, L.smoothness);
  const swingBar = markNamedPart(makeMesh('stanchion_swing_bar', swingBarGeo, matWood));
  swingBar.position.set(0, (L.barH + 0.075 * S) * 0.5 - 0.012 * S, 0);
  leverOffset.add(swingBar);
  swingBarGeo.dispose();

  const handleKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.004 * S], [0.022 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0, 0.052 * S]
  ], 12);
  const handleKnob = makeMesh('stanchion_handle_knob', handleKnobGeo, matBrass);
  handleKnob.position.set(0, L.barH + 0.058 * S, 0);
  leverOffset.add(handleKnob);
  handleKnobGeo.dispose();

  const hingePin = makeMesh('stanchion_hinge_pin', rivetGeo, matBrass);
  hingePin.position.set(0, 0, 0.018 * S);
  leverOffset.add(hingePin);

  // Top U-Keeper & Brass Locking Latch on header beam
  const keeperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, -0.020 * S], [0.048 * S, -0.020 * S], [0.048 * S, 0.026 * S], [0.026 * S, 0.026 * S], [0.026 * S, 0.004 * S], [-0.026 * S, 0.004 * S], [-0.026 * S, 0.026 * S], [-0.048 * S, 0.026 * S]],
    0.032 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const keeper = makeMesh('stanchion_latch_keeper', keeperGeo, matIron);
  keeper.position.set(swingPivotX, L.headgateTopY - L.headerH * 0.5 - 0.015 * S, L.stanchionZ + 0.040 * S);
  animGroup.add(keeper);
  keeperGeo.dispose();

  const latchPinGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.8);
  const latchPin = makeMesh('stanchion_latch_bar', latchPinGeo, matBrass);
  latchPin.position.set(swingPivotX - 0.012 * S, L.headgateTopY - 0.005 * S, L.stanchionZ + 0.044 * S);
  animGroup.add(latchPin);
  latchPinGeo.dispose();

  // 4. Cantilevered Front Feed Tray, Enamel Bowl & Oat Mound
  const trayGeo = makeRecessedPanel(L.feedTrayW, L.feedTrayH, L.feedTrayD, 0.028 * S, L.feedTrayH * 0.68, 0.010 * S, { upAxis: '+y' });
  const feedTray = markNamedPart(makeMesh('feed_tray_box', trayGeo, matTrim));
  feedTray.position.set(0, L.feedTrayY, L.feedTrayZ);
  animGroup.add(feedTray);
  trayGeo.dispose();

  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    makeStrutBetween(
      `feed_corbel_${tag}`,
      [sx * (L.feedTrayW * 0.36), L.deckTopY + 0.06 * S, L.stanchionZ],
      [sx * (L.feedTrayW * 0.36), L.feedTrayY - L.feedTrayH * 0.38, L.feedTrayZ + L.feedTrayD * 0.25],
      0.016 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const bowlGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.106 * S, 0.056 * S], [0.114 * S, 0.072 * S],
    [0.104 * S, 0.078 * S], [0.094 * S, 0.068 * S], [0.072 * S, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const feedBowl = markNamedPart(makeMesh('feed_enamel_bowl', bowlGeo, matBowl));
  feedBowl.position.set(0, L.feedTrayY - L.feedTrayH * 0.14, L.feedTrayZ);
  animGroup.add(feedBowl);
  bowlGeo.dispose();

  const grainGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.4, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.05, seed: 19
  });
  const grainMound = makeMesh('feed_grain_mound', grainGeo, matGrain);
  grainMound.position.set(0, L.feedTrayY + 0.022 * S, L.feedTrayZ);
  animGroup.add(grainMound);
  grainGeo.dispose();

  // Front Farm Plaque Decal on Feed Tray (+Z face)
  const matPlaqueDecal = makeCanvasDecal('mat_dairy_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAIRY STAND', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('feed_tray_plaque', feedTray, matPlaqueDecal, [0.22 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Rear Walk-Up Cleated Ramp (hasRamp)
  if (hasRamp) {
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', animGroup, [0, L.rampPivotY, -L.deckL * 0.5], {
      role: 'ramp_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 75] },
      defaultOpenRatio: 0
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_slope_offset', { rot: [-L.rampAngle, 0, 0] });

    const rampBoardGeo = makeRoundedBox(L.rampW, L.rampThick, L.rampLen, 0.008 * S, 2, L.smoothness);
    const rampBoard = markNamedPart(makeMesh('walk_ramp_board', rampBoardGeo, matWood));
    rampBoard.position.set(0, -L.rampThick * 0.5, -L.rampLen * 0.5);
    rampOffset.add(rampBoard);
    rampBoardGeo.dispose();

    const cleatGeo = makeRoundedBox(L.rampW - 0.04 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    for (let c = 0; c < 5; c++) {
      const cz = -0.10 * S - c * ((L.rampLen - 0.20 * S) / 4);
      const cleat = makeMesh(`ramp_cleat_${c + 1}`, cleatGeo, matTrim);
      cleat.position.set(0, 0.007 * S, cz);
      rampOffset.add(cleat);
    }
    cleatGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.11 * S, 0.004 * S, 1, 3.0));
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const strap = makeMesh(`ramp_hinge_strap_${tag}`, strapGeo, matIron);
      strap.position.set(sx * (L.rampW * 0.34), 0.004 * S, -0.048 * S);
      rampOffset.add(strap);
    }
    strapGeo.dispose();

    const rampMidY = L.rampPivotY - (L.rampLen * 0.5) * Math.sin(L.rampAngle);
    const rampMidZ = -L.deckL * 0.5 - (L.rampLen * 0.5) * Math.cos(L.rampAngle);
    addCollider({
      name: 'col_walk_ramp',
      type: 'box',
      parentNode: animGroup,
      center: [0, rampMidY, rampMidZ],
      rot: [-L.rampAngle, 0, 0],
      halfExtents: [L.rampW * 0.5, L.rampThick * 0.65, L.rampLen * 0.5],
      layer: 'prop'
    });
  }

  // 6. Optional Hero Asymmetry: Milking Stool, Steel Milk Pail & Hanging Barn Lantern (hasMilkingKit)
  if (hasMilkingKit) {
    // 3-Legged Milker's Stool (+X side, zero overlap)
    const stoolTopGeo = makeLatheProfile([
      [0, 0], [L.rStoolTop - 0.012 * S, 0], [L.rStoolTop, 0.012 * S],
      [L.rStoolTop, 0.032 * S], [L.rStoolTop - 0.010 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const stoolTop = markNamedPart(makeMesh('milking_stool_seat', stoolTopGeo, matWood));
    stoolTop.position.set(L.stoolX, L.stoolH - 0.042 * S, L.stoolZ);
    animGroup.add(stoolTop);
    stoolTopGeo.dispose();

    for (let s = 0; s < 3; s++) {
      const ang = (s * Math.PI * 2) / 3 + 0.35;
      const topR = L.rStoolTop * 0.62;
      const botR = L.rStoolTop * 0.88;
      makeStrutBetween(
        `stool_leg_${s + 1}`,
        [L.stoolX + Math.cos(ang) * botR, 0.002 * S, L.stoolZ + Math.sin(ang) * botR],
        [L.stoolX + Math.cos(ang) * topR, L.stoolH - 0.032 * S, L.stoolZ + Math.sin(ang) * topR],
        [0.015 * S, 0.018 * S], matTrim, { embedA: 0.0, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Brushed Steel Milk Pail with Creamy Milk & Bail Handle
    const pailGeo = makeLatheProfile([
      [0, 0], [L.rPailBot, 0], [L.rPailTop, L.pailH - 0.012 * S],
      [L.rPailTop + 0.008 * S, L.pailH - 0.006 * S], [L.rPailTop + 0.006 * S, L.pailH],
      [L.rPailTop - 0.006 * S, L.pailH], [L.rPailTop - 0.010 * S, L.pailH - 0.014 * S],
      [L.rPailBot - 0.010 * S, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const milkPail = markNamedPart(makeMesh('steel_milk_pail', pailGeo, matSteel));
    milkPail.position.set(L.pailX, 0, L.pailZ);
    animGroup.add(milkPail);
    pailGeo.dispose();

    const milkFillGeo = makeLatheProfile([
      [0, 0], [L.rPailTop - 0.016 * S, 0], [L.rPailTop - 0.016 * S, 0.012 * S], [0, 0.014 * S]
    ], 16);
    const milkFill = makeMesh('milk_pail_liquid', milkFillGeo, matMilk);
    milkFill.position.set(L.pailX, L.pailH * 0.72, L.pailZ);
    animGroup.add(milkFill);
    milkFillGeo.dispose();

    const bailPts = [];
    for (let b = 0; b <= 10; b++) {
      const t = b / 10;
      const a = Math.PI * t;
      bailPts.push([
        L.pailX + Math.cos(a) * (L.rPailTop + 0.006 * S),
        L.pailH - 0.018 * S + Math.sin(a) * 0.105 * S,
        L.pailZ + Math.sin(a) * 0.045 * S
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, 14, 6);
    const bailHandle = makeMesh('milk_pail_bail', bailGeo, matBrass);
    animGroup.add(bailHandle);
    bailGeo.dispose();

    // Hanging Barn Brass Lantern on Left Stanchion Post (+X)
    const hookPts = [
      [L.stanchionHalfW + 0.015 * S, L.headgateTopY - 0.10 * S, L.stanchionZ],
      [L.stanchionHalfW + 0.11 * S, L.headgateTopY - 0.02 * S, L.stanchionZ],
      [L.stanchionHalfW + 0.19 * S, L.headgateTopY - 0.04 * S, L.stanchionZ],
      [L.stanchionHalfW + 0.21 * S, L.headgateTopY - 0.09 * S, L.stanchionZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0085 * S, 12, 6);
    const lanternHook = makeMesh('barn_lantern_hook', hookGeo, matIron);
    animGroup.add(lanternHook);
    hookGeo.dispose();

    const lanX = L.stanchionHalfW + 0.21 * S;
    const lanTopY = L.headgateTopY - 0.095 * S;
    const lanRing = makeMesh('barn_lantern_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass);
    lanRing.position.set(lanX, lanTopY - 0.008 * S, L.stanchionZ);
    animGroup.add(lanRing);

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.048 * S, 0.018 * S], [0.022 * S, 0.040 * S], [0, 0.046 * S]
    ], 14);
    const lanCap = markNamedPart(makeMesh('barn_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.068 * S, L.stanchionZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.054 * S, 0.018 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const lanBase = makeMesh('barn_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.192 * S, L.stanchionZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.040 * S, 0], [0.048 * S, 0.044 * S], [0.040 * S, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const lanGlass = makeMesh('barn_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.156 * S, L.stanchionZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    const lanCore = makeMesh('barn_lantern_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.114 * S, L.stanchionZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.feedBowlTopY, L.feedTrayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('seat_point', animGroup, [L.stoolX, L.stoolH, L.stoolZ], [0, -Math.PI / 2, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headgateTopY, L.stanchionZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_stand_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY * 0.5, 0],
    halfExtents: [L.deckW * 0.52, L.deckTopY * 0.5, L.deckL * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stanchion_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY + L.stanchionPostH * 0.5, L.stanchionZ],
    halfExtents: [L.deckW * 0.52, L.stanchionPostH * 0.5, 0.08 * S],
    layer: 'prop'
  });
  addAutoCollider(feedTray, {
    name: 'col_feed_tray',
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