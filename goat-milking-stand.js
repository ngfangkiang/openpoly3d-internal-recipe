// Asset: goat_milking_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Artisan Wood Dairy Stand
// Articulated stanchion headgate (door_l_pivot) + top brass drop-latch (lever_pivot)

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
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'hinged_stanchion', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'goat', 'milking_stand', 'wood', 'crafting', 'barn', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Padded side milker bench seat for farmer character or small stool props',
    slot_1: 'Center of raised wooden deck platform for goat placement or dairy supplies',
    slot_2: 'Front feed shelf center for grain bowls or treat buckets',
    top_stack: 'Top center of stanchion header beam for barn signs or small lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_barn',
      options: ['cedar_barn', 'weathered_oak', 'painted_sage']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.58,
      max: 0.84,
      step: 0.04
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
      label: 'Cedar Barn Milking Stand',
      values: { colorway: 'cedar_barn', standWidth: 0.68, hasRamp: true, hasMilkingKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Homestead Stand',
      values: { colorway: 'weathered_oak', standWidth: 0.58, hasRamp: false, hasMilkingKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sage Dairy Station',
      values: { colorway: 'painted_sage', standWidth: 0.84, hasRamp: true, hasMilkingKit: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Milking Lantern',
      values: { colorway: 'cedar_barn', standWidth: 0.72, hasRamp: true, hasMilkingKit: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Step-Up Sage Stand',
      values: { colorway: 'painted_sage', standWidth: 0.76, hasRamp: false, hasMilkingKit: true, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'galvanized_milk_can',
    'wooden_hay_feeder',
    'three_legged_milking_stool',
    'farm_grain_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_barn', 'weathered_oak', 'painted_sage'], 'cedar_barn');
  const standWidth = clamp(options.standWidth, 0.58, 0.84, 0.68);
  const hasRamp = options.hasRamp !== undefined ? Boolean(options.hasRamp) : true;
  const hasMilkingKit = options.hasMilkingKit !== undefined ? Boolean(options.hasMilkingKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, standWidth, hasRamp, hasMilkingKit, openAmount, nightMode, scale: scaleVal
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
    cedar_barn:    { wood: '#A46D3E', woodDark: '#6E4524', seat: '#8C3F32', iron: '#3A414A', steel: '#B6C2CE', brass: '#D4A24C', glow: '#FF9E2C', grain: '#E0B963', milk: '#FFF8EB' },
    weathered_oak: { wood: '#8B7356', woodDark: '#5A4A38', seat: '#5E422C', iron: '#353B44', steel: '#A8B3BE', brass: '#C69648', glow: '#FFB142', grain: '#D6AE5A', milk: '#FFF6E5' },
    painted_sage:  { wood: '#6F8F77', woodDark: '#8E623C', seat: '#C48A47', iron: '#3B424C', steel: '#BCC8D4', brass: '#DFAC52', glow: '#FF9E2C', grain: '#E4C06C', milk: '#FFF9EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_barn;

  const S = scaleVal;
  const deckW = standWidth * S;
  const deckD = 1.24 * S;
  const deckTopY = 0.48 * S;
  const plankH = 0.036 * S;
  const apronH = 0.085 * S;
  const apronTopY = deckTopY - plankH;
  const legW = 0.068 * S;
  const footH = 0.032 * S;
  const legH = apronTopY - footH + 0.015 * S;
  const frontZ = deckD * 0.5 - 0.048 * S;
  const rearZ = -deckD * 0.5 + 0.048 * S;
  const postW = 0.064 * S;
  const postX = deckW * 0.5 - postW * 0.5 - 0.008 * S;
  const stanchionH = 0.74 * S;
  const headerH = 0.072 * S;
  const headerTopY = deckTopY + stanchionH;
  const curbH = 0.048 * S;
  const barH = stanchionH - headerH - curbH + 0.018 * S;
  const gatePivotX = 0.070 * S;
  const gatePivotY = deckTopY + curbH * 0.72;
  const feedShelfW = deckW * 0.76;
  const feedShelfD = 0.30 * S;
  const feedShelfH = 0.032 * S;
  const feedShelfTopY = deckTopY + 0.14 * S;
  const feedShelfZ = deckD * 0.5 + feedShelfD * 0.5 - 0.010 * S;
  const benchW = 0.34 * S;
  const benchD = 0.52 * S;
  const benchTopY = 0.34 * S;
  const benchCenterX = -deckW * 0.5 - benchW * 0.5 + 0.014 * S;
  const benchZ = -0.06 * S;
  const rampRunZ = 0.76 * S;
  const rampW = deckW * 0.84;
  const rampThick = 0.036 * S;
  const rampLen = Math.hypot(rampRunZ, deckTopY - rampThick * 0.5);
  const rampPitch = Math.atan2(deckTopY - rampThick * 0.5, rampRunZ);
  const rPailBot = 0.105 * S;
  const rPailTop = 0.132 * S;
  const pailH = 0.26 * S;
  const rPanBot = 0.095 * S;
  const rPanTop = 0.128 * S;
  const panH = 0.095 * S;
  const rRivet = 0.009 * S;
  const rLantern = 0.056 * S;

  const L = strictLayout({
    S, deckW, deckD, deckTopY, plankH, apronH, apronTopY, legW, footH, legH,
    frontZ, rearZ, postW, postX, stanchionH, headerH, headerTopY, curbH, barH,
    gatePivotX, gatePivotY, feedShelfW, feedShelfD, feedShelfH, feedShelfTopY, feedShelfZ,
    benchW, benchD, benchTopY, benchCenterX, benchZ,
    rampRunZ, rampW, rampThick, rampLen, rampPitch,
    rPailBot, rPailTop, pailH, rPanBot, rPanTop, panH, rRivet, rLantern,
    hasRamp, hasMilkingKit
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matSeat = makeMat('mat_seat_leather', 'cloth_accent', {
    color: pal.seat, roughness: 0.64, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_galvanized_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrain = makeMat('mat_feed_grain', 'organic_skin', {
    color: pal.grain, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matMilk = makeMat('mat_fresh_milk', 'primary_surface', {
    color: pal.milk, roughness: 0.18, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_barn;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_seat_leather) matByName.mat_seat_leather.color.set(p.seat);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_galvanized_steel) matByName.mat_galvanized_steel.color.set(p.steel);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_feed_grain) matByName.mat_feed_grain.color.set(p.grain);
    if (matByName.mat_fresh_milk) matByName.mat_fresh_milk.color.set(p.milk);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
  });

  const standBaseGroup = makeGroup('stand_base_group');
  animGroup.add(standBaseGroup);

  const plankCount = 4;
  const plankGap = 0.008 * S;
  const plankW = (L.deckW - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(plankW, L.plankH, L.deckD, 0.008 * S, 2, smooth);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.deckW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
    const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.deckTopY - L.plankH * 0.5, 0);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    standBaseGroup.add(plank);
  }
  plankGeo.dispose();

  const apronThick = 0.044 * S;
  const sideApronGeo = makeRoundedBox(apronThick, L.apronH, L.deckD - 0.056 * S, 0.008 * S, 2, smooth);
  for (const [idx, sx] of [-1, 1].entries()) {
    const apron = makeMesh(`deck_apron_side_${idx === 0 ? 'r' : 'l'}`, sideApronGeo, matWoodDark);
    apron.position.set(sx * (L.deckW * 0.5 - apronThick * 0.5 - 0.012 * S), L.apronTopY - L.apronH * 0.5 + 0.004 * S, 0);
    standBaseGroup.add(apron);
  }
  sideApronGeo.dispose();

  const endApronGeo = makeRoundedBox(L.deckW - apronThick * 2 - 0.020 * S, L.apronH, apronThick, 0.008 * S, 2, smooth);
  const frontApron = markNamedPart(makeMesh('deck_apron_front', endApronGeo, matWoodDark));
  frontApron.position.set(0, L.apronTopY - L.apronH * 0.5 + 0.004 * S, L.deckD * 0.5 - apronThick * 0.5 - 0.014 * S);
  standBaseGroup.add(frontApron);
  const rearApron = makeMesh('deck_apron_rear', endApronGeo, matWoodDark);
  rearApron.position.set(0, L.apronTopY - L.apronH * 0.5 + 0.004 * S, -L.deckD * 0.5 + apronThick * 0.5 + 0.014 * S);
  standBaseGroup.add(rearApron);
  endApronGeo.dispose();

  const legGeo = makeRoundedBox(L.legW, L.legH, L.legW, 0.010 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.012 * S, L.footH, L.legW + 0.012 * S, 0.008 * S, 1, 3.0));
  const legX = L.deckW * 0.5 - L.legW * 0.5 - 0.016 * S;
  const legZ = L.deckD * 0.5 - L.legW * 0.5 - 0.022 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`stand_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * legX, L.footH + L.legH * 0.5 - 0.006 * S, sz * legZ);
      standBaseGroup.add(leg);

      const shoe = makeMesh(`stand_foot_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      standBaseGroup.add(shoe);
    }
  }
  legGeo.dispose();
  shoeGeo.dispose();

  const braceY = 0.14 * S;
  makeStrutBetween('stand_brace_front', [-legX, braceY, legZ], [legX, braceY, legZ], 0.022 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: standBaseGroup });
  makeStrutBetween('stand_brace_rear', [-legX, braceY, -legZ], [legX, braceY, -legZ], 0.022 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: standBaseGroup });
  makeStrutBetween('stand_brace_center', [0, braceY, -legZ], [0, braceY, legZ], 0.020 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: standBaseGroup });

  const stanchionGroup = makeGroup('stanchion_frame_group');
  animGroup.add(stanchionGroup);

  const postGeo = makeRoundedBox(L.postW, L.stanchionH + 0.024 * S, L.postW, 0.010 * S, 2, smooth);
  for (const [idx, sx] of [-1, 1].entries()) {
    const post = markNamedPart(makeMesh(`stanchion_post_${idx === 0 ? 'r' : 'l'}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.deckTopY + L.stanchionH * 0.5 - 0.012 * S, L.frontZ);
    stanchionGroup.add(post);
  }
  postGeo.dispose();

  const headerGeo = makeRoundedBox(L.deckW + 0.024 * S, L.headerH, L.postW + 0.012 * S, 0.012 * S, 2, smooth);
  const headerMesh = markNamedPart(makeMesh('stanchion_header', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerTopY - L.headerH * 0.5, L.frontZ);
  stanchionGroup.add(headerMesh);
  headerGeo.dispose();

  const curbGeo = makeRoundedBox(L.deckW - L.postW * 2 - 0.008 * S, L.curbH, L.postW * 0.72, 0.008 * S, 2, smooth);
  const curbMesh = makeMesh('stanchion_lower_curb', curbGeo, matWoodDark);
  curbMesh.position.set(0, L.deckTopY + L.curbH * 0.5 - 0.006 * S, L.frontZ);
  stanchionGroup.add(curbMesh);
  curbGeo.dispose();

  const fixedBarW = 0.052 * S;
  const fixedBarGeo = makeRoundedBox(fixedBarW, L.barH, 0.032 * S, 0.008 * S, 2, smooth);
  const fixedBar = markNamedPart(makeMesh('stanchion_bar_fixed', fixedBarGeo, matWood));
  fixedBar.position.set(-0.082 * S, L.deckTopY + L.curbH + L.barH * 0.5 - 0.012 * S, L.frontZ);
  stanchionGroup.add(fixedBar);
  fixedBarGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.095 * S, -0.028 * S], [0.028 * S, -0.095 * S], [0, -0.095 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const br = makeMesh(`stanchion_bracket_${idx === 0 ? 'r' : 'l'}`, bracketGeo, matIron);
    br.position.set(sx * (L.postX - L.postW * 0.42), L.headerTopY - L.headerH + 0.010 * S, L.frontZ + L.postW * 0.5 + 0.008 * S);
    if (sx > 0) br.rotation.y = Math.PI;
    stanchionGroup.add(br);

    for (const [bi, by] of [L.headerTopY - L.headerH * 0.5, L.deckTopY + 0.04 * S].entries()) {
      const bolt = makeMesh(`stanchion_bolt_${idx}_${bi}`, boltGeo, matBrass);
      bolt.position.set(sx * L.postX, by, L.frontZ + L.postW * 0.5 + 0.008 * S);
      stanchionGroup.add(bolt);
    }
  }
  bracketGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.gatePivotX, L.gatePivotY, L.frontZ], {
    role: 'stanchion_headgate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-12, 0] },
    defaultOpenRatio: openAmount
  }));
  const gateOpenRad = -openAmount * (12 * Math.PI / 180);
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, gateOpenRad] });

  const gateBarW = 0.044 * S;
  const gateBarH = L.barH - 0.014 * S;
  const gateBarGeo = makeRoundedBox(gateBarW, gateBarH, 0.030 * S, 0.008 * S, 2, smooth);
  const gateBarMesh = markNamedPart(makeMesh('stanchion_gate_bar', gateBarGeo, matWood));
  gateBarMesh.position.set(0, gateBarH * 0.5, 0);
  doorLOffset.add(gateBarMesh);
  gateBarGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 10);
  hingePinGeo.rotateX(Math.PI / 2);
  const hingePin = makeMesh('stanchion_hinge_pin', hingePinGeo, matBrass);
  doorLOffset.add(hingePin);
  hingePinGeo.dispose();

  const gateHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.075 * S, 0.046 * S, 0.006 * S, 1, 2.8));
  const gateHandle = makeMesh('stanchion_gate_tab', gateHandleGeo, matBrass);
  gateHandle.position.set(0, gateBarH - 0.035 * S, 0);
  doorLOffset.add(gateHandle);
  gateHandleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.075 * S, L.headerTopY + 0.016 * S, L.frontZ + L.postW * 0.5 + 0.014 * S], {
    role: 'stanchion_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const latchOpenRad = openAmount * (48 * Math.PI / 180);
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, latchOpenRad] });

  const latchLen = 0.21 * S;
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(latchLen, 0.028 * S, 0.018 * S, 0.006 * S, 1, 3.0));
  const latchBar = markNamedPart(makeMesh('stanchion_latch_bar', latchGeo, matBrass));
  latchBar.position.set(latchLen * 0.44, 0, 0);
  leverOffset.add(latchBar);
  latchGeo.dispose();

  const latchKnob = makeMesh('stanchion_latch_knob', new THREE.SphereGeometry(0.020 * S, 10, 8), matIron);
  latchKnob.position.set(latchLen * 0.92, 0, 0.004 * S);
  leverOffset.add(latchKnob);

  const feedShelfGeo = makeRoundedBox(L.feedShelfW, L.feedShelfH, L.feedShelfD, 0.008 * S, 2, smooth);
  const feedShelf = markNamedPart(makeMesh('feed_shelf', feedShelfGeo, matWood));
  feedShelf.position.set(0, L.feedShelfTopY - L.feedShelfH * 0.5, L.feedShelfZ);
  animGroup.add(feedShelf);
  feedShelfGeo.dispose();

  const lipGeo = makeRoundedBox(L.feedShelfW, 0.042 * S, 0.022 * S, 0.006 * S, 1, smooth);
  const frontLip = makeMesh('feed_shelf_lip', lipGeo, matWoodDark);
  frontLip.position.set(0, L.feedShelfTopY + 0.014 * S, L.feedShelfZ + L.feedShelfD * 0.5 - 0.011 * S);
  animGroup.add(frontLip);
  lipGeo.dispose();

  for (const [idx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `feed_corbel_${idx === 0 ? 'r' : 'l'}`,
      [sx * (L.feedShelfW * 0.36), L.deckTopY - 0.08 * S, L.deckD * 0.5 - 0.02 * S],
      [sx * (L.feedShelfW * 0.36), L.feedShelfTopY - L.feedShelfH * 0.7, L.feedShelfZ + L.feedShelfD * 0.34],
      0.018 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const panProfile = [
    [0, 0], [L.rPanBot, 0], [L.rPanTop, L.panH - 0.010 * S],
    [L.rPanTop + 0.010 * S, L.panH], [L.rPanTop - 0.008 * S, L.panH],
    [L.rPanBot - 0.010 * S, 0.014 * S], [0, 0.014 * S]
  ];
  const panGeo = makeLatheProfile(panProfile, 20);
  const feedPan = markNamedPart(makeMesh('feed_grain_pan', panGeo, matSteel));
  feedPan.position.set(0, L.feedShelfTopY - 0.003 * S, L.feedShelfZ - 0.006 * S);
  animGroup.add(feedPan);
  panGeo.dispose();

  const grainGeo = makeSmoothBlob(L.rPanTop * 0.76, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 19
  });
  const grainMound = makeMesh('feed_grain_mound', grainGeo, matGrain);
  grainMound.position.set(0, L.feedShelfTopY + L.panH * 0.62, L.feedShelfZ - 0.006 * S);
  animGroup.add(grainMound);
  grainGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_dairy_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAIRY STAND', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#E0B963';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 04 · FRESH MILK', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const signBoardGeo = makeRoundedBox(0.32 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, smooth);
  const signBoard = makeMesh('dairy_sign_board', signBoardGeo, matWoodDark);
  signBoard.position.set(0, L.headerTopY - L.headerH * 0.5, L.frontZ + L.postW * 0.5 + 0.012 * S);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  mountSurfaceDecal('dairy_sign_decal', signBoard, matSignDecal, [0.28 * S, 0.092 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const benchGroup = makeGroup('milker_bench_group');
  animGroup.add(benchGroup);

  const benchTopGeo = makeRoundedBox(L.benchW, 0.038 * S, L.benchD, 0.010 * S, 2, smooth);
  const benchTop = markNamedPart(makeMesh('milker_bench_top', benchTopGeo, matWood));
  benchTop.position.set(L.benchCenterX, L.benchTopY - 0.019 * S, L.benchZ);
  benchGroup.add(benchTop);
  benchTopGeo.dispose();

  const padGeo = makeRoundedBox(L.benchW - 0.044 * S, 0.030 * S, L.benchD - 0.056 * S, 0.012 * S, 2, 2.2);
  const seatPad = markNamedPart(makeMesh('milker_seat_pad', padGeo, matSeat));
  seatPad.position.set(L.benchCenterX, L.benchTopY + 0.012 * S, L.benchZ);
  benchGroup.add(seatPad);
  padGeo.dispose();

  const benchLegW = 0.052 * S;
  const benchLegH = L.benchTopY - 0.032 * S - L.footH + 0.012 * S;
  const benchLegGeo = makeRoundedBox(benchLegW, benchLegH, benchLegW, 0.008 * S, 2, smooth);
  const benchShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchLegW + 0.010 * S, L.footH, benchLegW + 0.010 * S, 0.006 * S, 1, 3.0));
  const benchOuterX = L.benchCenterX - L.benchW * 0.5 + benchLegW * 0.5 + 0.018 * S;
  for (const [idx, sz] of [-1, 1].entries()) {
    const bz = L.benchZ + sz * (L.benchD * 0.5 - benchLegW * 0.5 - 0.022 * S);
    const bLeg = makeMesh(`bench_leg_${idx === 0 ? 'b' : 'f'}`, benchLegGeo, matWoodDark);
    bLeg.position.set(benchOuterX, L.footH + benchLegH * 0.5 - 0.006 * S, bz);
    benchGroup.add(bLeg);

    const bShoe = makeMesh(`bench_shoe_${idx === 0 ? 'b' : 'f'}`, benchShoeGeo, matIron);
    bShoe.position.set(benchOuterX, L.footH * 0.5, bz);
    benchGroup.add(bShoe);

    makeStrutBetween(
      `bench_tie_${idx === 0 ? 'b' : 'f'}`,
      [benchOuterX, L.benchTopY - 0.08 * S, bz],
      [-L.deckW * 0.5 + 0.04 * S, L.benchTopY - 0.06 * S, bz],
      0.018 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: benchGroup }
    );
  }
  benchLegGeo.dispose();
  benchShoeGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tack = makeMesh(`seat_tack_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      tack.position.set(L.benchCenterX + sx * (L.benchW * 0.5 - 0.045 * S), L.benchTopY + 0.025 * S, L.benchZ + sz * (L.benchD * 0.5 - 0.055 * S));
      benchGroup.add(tack);
    }
  }
  boltGeo.dispose();

  if (L.hasRamp) {
    const rampGroup = makeGroup('rear_ramp_group');
    animGroup.add(rampGroup);
    const rampCenterY = (L.deckTopY - L.rampThick * 0.5) * 0.5 + L.rampThick * 0.25;
    const rampCenterZ = -L.deckD * 0.5 - L.rampRunZ * 0.5 + 0.014 * S;

    const rampBoardGeo = makeRoundedBox(L.rampW, L.rampThick, L.rampLen, 0.008 * S, 2, smooth);
    const rampBoard = markNamedPart(makeMesh('rear_ramp_board', rampBoardGeo, matWood));
    rampBoard.position.set(0, rampCenterY, rampCenterZ);
    rampBoard.rotation.x = L.rampPitch;
    rampGroup.add(rampBoard);
    rampBoardGeo.dispose();

    const cleatGeo = makeRoundedBox(L.rampW - 0.05 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, smooth);
    const cleatCount = 5;
    for (let c = 0; c < cleatCount; c++) {
      const t = (c + 0.7) / (cleatCount + 0.4);
      const localS = (t - 0.5) * L.rampLen;
      const cy = rampCenterY + localS * Math.sin(L.rampPitch) + (L.rampThick * 0.5 + 0.007 * S) * Math.cos(L.rampPitch);
      const cz = rampCenterZ + localS * Math.cos(L.rampPitch) - (L.rampThick * 0.5 + 0.007 * S) * Math.sin(L.rampPitch);
      const cleat = makeMesh(`ramp_cleat_${c + 1}`, cleatGeo, matWoodDark);
      cleat.position.set(0, cy, cz);
      cleat.rotation.x = L.rampPitch;
      rampGroup.add(cleat);
    }
    cleatGeo.dispose();

    addCollider({
      name: 'col_rear_ramp',
      type: 'box',
      parentNode: animGroup,
      center: [0, rampCenterY, rampCenterZ],
      rot: [L.rampPitch, 0, 0],
      halfExtents: [L.rampW * 0.5, L.rampThick * 0.6, L.rampLen * 0.5],
      layer: 'prop'
    });
  } else {
    const rearCurbGeo = makeRoundedBox(L.deckW - 0.04 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, smooth);
    const rearCurb = makeMesh('rear_deck_stop', rearCurbGeo, matWoodDark);
    rearCurb.position.set(0, L.deckTopY + 0.015 * S, -L.deckD * 0.5 + 0.024 * S);
    animGroup.add(rearCurb);
    rearCurbGeo.dispose();
  }

  if (L.hasMilkingKit) {
    const kitGroup = makeGroup('milking_kit_group');
    animGroup.add(kitGroup);

    const pailX = L.benchCenterX;
    const pailZ = L.benchZ + L.benchD * 0.5 + L.rPailTop + 0.08 * S;
    const pailProfile = [
      [0, 0], [L.rPailBot, 0], [L.rPailTop, L.pailH - 0.012 * S],
      [L.rPailTop + 0.010 * S, L.pailH], [L.rPailTop - 0.008 * S, L.pailH],
      [L.rPailBot - 0.010 * S, 0.016 * S], [0, 0.016 * S]
    ];
    const pailGeo = makeLatheProfile(pailProfile, 22);
    const pailMesh = markNamedPart(makeMesh('milk_pail', pailGeo, matSteel));
    pailMesh.position.set(pailX, 0, pailZ);
    kitGroup.add(pailMesh);
    pailGeo.dispose();

    const milkDiscGeo = new THREE.CylinderGeometry(L.rPailTop * 0.86, L.rPailTop * 0.84, 0.016 * S, 18);
    const milkDisc = makeMesh('milk_pail_surface', milkDiscGeo, matMilk);
    milkDisc.position.set(pailX, L.pailH * 0.74, pailZ);
    kitGroup.add(milkDisc);
    milkDiscGeo.dispose();

    const bailPts = [
      [pailX - L.rPailTop, L.pailH - 0.012 * S, pailZ],
      [pailX - L.rPailTop * 0.85, L.pailH + 0.11 * S, pailZ + 0.025 * S],
      [pailX, L.pailH + 0.155 * S, pailZ + 0.035 * S],
      [pailX + L.rPailTop * 0.85, L.pailH + 0.11 * S, pailZ + 0.025 * S],
      [pailX + L.rPailTop, L.pailH - 0.012 * S, pailZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 14, 6);
    const bailMesh = makeMesh('milk_pail_bail', bailGeo, matIron);
    kitGroup.add(bailMesh);
    bailGeo.dispose();

    const bailGripGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5);
    const bailGrip = makeMesh('milk_pail_grip', bailGripGeo, matWoodDark);
    bailGrip.position.set(pailX, L.pailH + 0.155 * S, pailZ + 0.035 * S);
    kitGroup.add(bailGrip);
    bailGripGeo.dispose();

    const hookStartX = L.postX + L.postW * 0.5 - 0.014 * S;
    const hookY = L.headerTopY - 0.08 * S;
    const hookPts = [
      [hookStartX, hookY, L.frontZ],
      [hookStartX + 0.11 * S, hookY + 0.09 * S, L.frontZ],
      [hookStartX + 0.18 * S, hookY + 0.11 * S, L.frontZ],
      [hookStartX + 0.21 * S, hookY + 0.05 * S, L.frontZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_hook', hookGeo, matIron));
    kitGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = hookStartX + 0.21 * S;
    const lyTop = hookY + 0.048 * S;
    const lanternRing = makeMesh('lantern_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12), matBrass);
    lanternRing.position.set(lx, lyTop - 0.016 * S, L.frontZ);
    kitGroup.add(lanternRing);

    const capGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.65, 0.045 * S], [0, 0.056 * S]], 14);
    const lanternCap = makeMesh('lantern_cap', capGeo, matBrass);
    lanternCap.position.set(lx, lyTop - 0.086 * S, L.frontZ);
    kitGroup.add(lanternCap);
    capGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.05, 0.055 * S],
      [L.rLantern * 0.82, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const lanternGlobe = markNamedPart(makeMesh('lantern_globe', globeGeo, matGlass, false));
    lanternGlobe.position.set(lx, lyTop - 0.194 * S, L.frontZ);
    kitGroup.add(lanternGlobe);
    globeGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.42, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 31
    });
    const lanternFlame = makeMesh('lantern_flame_core', flameGeo, matLanternGlow, false);
    lanternFlame.position.set(lx, lyTop - 0.145 * S, L.frontZ);
    kitGroup.add(lanternFlame);
    flameGeo.dispose();

    const lBaseGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.05, 0.032 * S], [0, 0.036 * S]], 14);
    const lanternBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lanternBase.position.set(lx, lyTop - 0.228 * S, L.frontZ);
    kitGroup.add(lanternBase);
    lBaseGeo.dispose();
  }

  addSocket('seat_point', animGroup, [L.benchCenterX, L.benchTopY + 0.028 * S, L.benchZ], [0, Math.PI / 2, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY, -0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.feedShelfTopY, L.feedShelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY, L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(standBaseGroup, {
    name: 'col_stand_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_stanchion_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY + L.stanchionH * 0.5, L.frontZ],
    halfExtents: [L.deckW * 0.5, L.stanchionH * 0.5, 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_milker_bench',
    type: 'box',
    parentNode: animGroup,
    center: [L.benchCenterX, L.benchTopY * 0.5, L.benchZ],
    halfExtents: [L.benchW * 0.5, L.benchTopY * 0.5, L.benchD * 0.5],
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