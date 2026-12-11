// Asset: giant_tarnished_bronze_bell | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental hollow tarnished bronze bell suspended in a chamfered oak-and-stone belfry frame.
// Features zeroed yoke & clapper hinge pivots, optional gabled canopy roof, spoked ringing wheel, and night glow.

export const meta = {
  id: 'giant_tarnished_bronze_bell',
  name: 'Giant Tarnished Bronze Bell',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'sound_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bell', 'bronze', 'tarnished', 'belfry', 'ancient', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Acoustic resonance center inside the hollow bronze bell for soundwave or arcane VFX',
    slot_1: 'Front stone plinth offering ledge for candles, lanterns, or small relic pickups',
    top_stack: 'Top center of the belfry crossbeam or canopy ridge for stacking props or perched creatures'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_bronze',
      options: ['verdigris_bronze', 'weathered_gilt', 'abyssal_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCanopyRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrikerWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Verdigris Temple Bell',
      values: { colorway: 'verdigris_bronze', accentColor: '', scale: 1.0, hasCanopyRoof: true, hasStrikerWheel: true, swingAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Crypt Bell',
      values: { colorway: 'abyssal_iron', accentColor: '', scale: 0.75, hasCanopyRoof: false, hasStrikerWheel: false, swingAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Tolling Bell',
      values: { colorway: 'weathered_gilt', accentColor: '', scale: 1.25, hasCanopyRoof: true, hasStrikerWheel: true, swingAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcane Toll',
      values: { colorway: 'abyssal_iron', accentColor: '#00E5FF', scale: 1.05, hasCanopyRoof: true, hasStrikerWheel: true, swingAmount: -0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Air Monastery Frame',
      values: { colorway: 'weathered_gilt', accentColor: '#FF9E2C', scale: 1.0, hasCanopyRoof: false, hasStrikerWheel: true, swingAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'iron_belfry_brazier',
    'stone_chapel_altar',
    'hanging_sanctuary_censer',
    'carved_offering_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_bronze', 'weathered_gilt', 'abyssal_iron'], 'verdigris_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const hasStrikerWheel = options.hasStrikerWheel !== undefined ? Boolean(options.hasStrikerWheel) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasCanopyRoof, hasStrikerWheel, swingAmount, nightMode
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
    verdigris_bronze: {
      bronze: '#7C6240',
      patina: '#4E7D70',
      brass: '#C99A49',
      iron: '#3A4049',
      wood: '#6E4A2E',
      stone: '#78808A',
      rope: '#B89B6A',
      glow: '#FF9E2C'
    },
    weathered_gilt: {
      bronze: '#9D7B3E',
      patina: '#5B7462',
      brass: '#E2B44F',
      iron: '#423D39',
      wood: '#7B4E2B',
      stone: '#8B8579',
      rope: '#C4A570',
      glow: '#FFB74D'
    },
    abyssal_iron: {
      bronze: '#4D555E',
      patina: '#3B646B',
      brass: '#9EA8B5',
      iron: '#2B3038',
      wood: '#4B3A32',
      stone: '#5B626E',
      rope: '#8D8274',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.78 * S;
  const plinthD = 1.38 * S;
  const plinthLowH = 0.13 * S;
  const plinthTopH = 0.11 * S;
  const plinthTopY = plinthLowH + plinthTopH;
  const postX = 0.66 * S;
  const postW = 0.16 * S;
  const postD = 0.18 * S;
  const postH = 1.84 * S;
  const beamW = 1.78 * S;
  const beamH = 0.18 * S;
  const beamD = 0.22 * S;
  const beamY = plinthTopY + postH;
  const beamTopY = beamY + beamH;
  const axleY = plinthTopY + postH - 0.18 * S;
  const rAxle = 0.044 * S;
  const rBellLip = 0.50 * S;
  const bellDropH = 1.18 * S;
  const rClapper = 0.092 * S;
  const rWheel = 0.42 * S;
  const roofW = 2.24 * S;
  const roofD = 1.56 * S;
  const roofPitchH = 0.44 * S;
  const roofThick = 0.065 * S;
  const roofBaseY = beamTopY - 0.02 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthLowH, plinthTopH, plinthTopY,
    postX, postW, postD, postH, beamW, beamH, beamD, beamY, beamTopY,
    axleY, rAxle, rBellLip, bellDropH, rClapper, rWheel,
    roofW, roofD, roofPitchH, roofThick, roofBaseY
  });

  const matStone = makeMat('mat_bell_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
  });
  const matPatina = makeMat('mat_bell_patina', 'secondary_trim', {
    color: pal.patina, roughness: 0.62, metalness: 0.18, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_bell_bronze', 'primary_surface', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_bell_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_stone) matByName.mat_bell_stone.color.set(p.stone);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_bell_patina) matByName.mat_bell_patina.color.set(p.patina);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.42);
    }
  });

  // 1. Stepped Chiseled Stone Plinth
  const smoothK = roleProfile.smoothness || 2.35;
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.022 * S, 2, smoothK));
  const plinthLow = markNamedPart(makeMesh('belfry_plinth_base', plinthLowGeo, matStone));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.18 * S, L.plinthTopH, L.plinthD - 0.18 * S, 0.018 * S, 2, smoothK));
  const plinthTop = markNamedPart(makeMesh('belfry_plinth_tier', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthLowH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthLowH + 0.03 * S, 0.14 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBlockGeo, matIron);
      cb.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), (L.plinthLowH + 0.03 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(cb);
    }
  }
  cornerBlockGeo.dispose();

  // 2. Heavy Oak Belfry Frame, Iron Shoes, Buttresses & Crossbeam
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.020 * S, 2, 2.4));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.14 * S, L.postD + 0.045 * S, 0.014 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.075 * S, L.postD + 0.028 * S, 0.010 * S, 1, 2.8));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.17 * S, 0.19 * S, 0.014 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`belfry_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthTopY + L.postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`belfry_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthTopY + 0.065 * S, 0);
    animGroup.add(shoe);

    for (const [ci, cy] of [[1, L.plinthTopY + L.postH * 0.44], [2, L.beamY - 0.06 * S]]) {
      const collar = makeMesh(`belfry_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }

    const bearing = makeMesh(`belfry_bearing_${tag}`, bearingGeo, matIron);
    bearing.position.set(px - sx * (L.postW * 0.5 + 0.028 * S), L.axleY, 0);
    animGroup.add(bearing);

    // Splayed front/back timber buttresses
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `belfry_buttress_${tag}_${zTag}`,
        [px, L.plinthTopY + 0.04 * S, sz * (L.plinthD * 0.5 - 0.18 * S)],
        [px, L.plinthTopY + L.postH * 0.56, sz * (L.postD * 0.35)],
        [0.056 * S, 0.044 * S],
        matWood,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
      const bolt = makeMesh(`belfry_shoe_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      bolt.position.set(px, L.plinthTopY + 0.08 * S, sz * (L.postD * 0.5 + 0.026 * S));
      animGroup.add(bolt);
    }

    // Upper diagonal knee brace from post to crossbeam
    makeStrutBetween(
      `belfry_knee_brace_${tag}`,
      [px - sx * (L.postW * 0.4), L.beamY - 0.34 * S, 0],
      [px - sx * 0.34 * S, L.beamY + 0.02 * S, 0],
      [0.048 * S, 0.048 * S],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); shoeGeo.dispose(); collarGeo.dispose(); bearingGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.022 * S, 2, 2.4));
  const beamMesh = markNamedPart(makeMesh('belfry_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY + L.beamH * 0.5, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.beamH + 0.022 * S, L.beamD + 0.024 * S, 0.010 * S, 1, 2.8));
  for (const [bi, bx] of [[1, -L.postX], [2, 0], [3, L.postX]]) {
    const strap = makeMesh(`belfry_beam_strap_${bi}`, beamStrapGeo, matIron);
    strap.position.set(bx, L.beamY + L.beamH * 0.5, 0);
    animGroup.add(strap);
  }
  beamStrapGeo.dispose();

  // Asymmetric Hero Focal Accent: Wrought-Iron Lantern Sconce on -X Post
  const sconceBracket = makeStrutBetween(
    'belfry_lantern_arm',
    [-L.postX - L.postW * 0.42, L.plinthTopY + L.postH * 0.66, 0.04 * S],
    [-L.postX - 0.28 * S, L.plinthTopY + L.postH * 0.72, 0.14 * S],
    [0.018 * S, 0.014 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  sconceBracket.castShadow = true;

  const lanternX = -L.postX - 0.28 * S;
  const lanternY = L.plinthTopY + L.postH * 0.60;
  const lanternZ = 0.14 * S;
  makeStrutBetween(
    'belfry_lantern_chain',
    [lanternX, L.plinthTopY + L.postH * 0.72, lanternZ],
    [lanternX, lanternY + 0.09 * S, lanternZ],
    0.010 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0.11 * S], [0.025 * S, 0.10 * S], [0.095 * S, 0.04 * S], [0.088 * S, 0.03 * S], [0, 0.03 * S]
  ], lodSeg(10, 8));
  const lanternCap = markNamedPart(makeMesh('belfry_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternY + 0.04 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.068 * S, 0.056 * S, 0.14 * S, 8);
  const lanternGlass = makeMesh('belfry_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternBaseGeo = makeRoundedBox(0.13 * S, 0.035 * S, 0.13 * S, 0.008 * S, 1, 2.6);
  const lanternBase = makeMesh('belfry_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternY - 0.082 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
  const lanternFlame = markNamedPart(makeMesh('belfry_lantern_flame', lanternFlameGeo, matGlow, false));
  lanternFlame.scale.set(0.85, 1.35, 0.85);
  lanternFlame.position.set(lanternX, lanternY - 0.005 * S, lanternZ);
  animGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  // 3. Optional Gabled Belfry Canopy Roof
  if (hasCanopyRoof) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.042 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('belfry_canopy_roof', roofGeo, matPatina));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06 * S, 0.085 * S, 0.11 * S, 0.018 * S, 2, 2.6));
    const ridgeY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.042 * S, 'x') + 0.035 * S;
    const ridgeMesh = makeMesh('belfry_roof_ridge', ridgeGeo, matBronze);
    ridgeMesh.position.set(0, ridgeY, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const gablePts = [
      [-L.roofD * 0.38, 0],
      [L.roofD * 0.38, 0],
      [0, L.roofPitchH * 0.86]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.06 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`belfry_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
      gable.position.set(sx * L.postX, L.roofBaseY + 0.01 * S, 0);
      animGroup.add(gable);
    }
    gableGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0.01 * S], [0.042 * S, 0.06 * S],
      [0.062 * S, 0.11 * S], [0.028 * S, 0.18 * S], [0.008 * S, 0.25 * S], [0, 0.27 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`belfry_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(sx * (L.roofW * 0.46), ridgeY + 0.02 * S, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 4. Swinging Bell Yoke Pivot (Zeroed Rest Pose -> hinge_mechanism baseline lock `lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'bell_yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: swingAmount
  }));
  const bellSwingOffset = makeOffsetGroup(leverPivot, 'bell_swing_offset', {
    rot: [swingAmount * 0.62, 0, 0]
  });

  // Heavy Iron Axle spanning through bearings
  const axleLen = hasStrikerWheel ? (L.postX * 2 + L.postW + 0.22 * S) : (L.postX * 2 + 0.08 * S);
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, axleLen, lodSeg(12, 8));
  const axleMesh = markNamedPart(makeMesh('bell_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(hasStrikerWheel ? 0.07 * S : 0, 0, 0);
  bellSwingOffset.add(axleMesh);
  axleGeo.dispose();

  // Counterweighted Timber Headstock Yoke
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.20 * S, 0.26 * S, 0.024 * S, 2, 2.3));
  const yokeMesh = markNamedPart(makeMesh('bell_headstock_yoke', yokeGeo, matWood));
  yokeMesh.position.set(0, 0.04 * S, 0);
  bellSwingOffset.add(yokeMesh);
  yokeGeo.dispose();

  const yokeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.23 * S, 0.29 * S, 0.010 * S, 1, 2.8));
  for (const [yi, yx] of [[1, -0.26 * S], [2, 0.26 * S]]) {
    const ys = makeMesh(`bell_yoke_strap_${yi}`, yokeStrapGeo, matIron);
    ys.position.set(yx, 0.04 * S, 0);
    bellSwingOffset.add(ys);
  }
  yokeStrapGeo.dispose();

  // 4 Sculpted Bronze Crown Cannons (Suspension Loops bridging Yoke to Bell Shoulder)
  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const cannonGeo = makeTaperedTube([
      [cx * 0.06 * S, 0.02 * S, cz * 0.06 * S],
      [cx * 0.16 * S, -0.04 * S, cz * 0.14 * S],
      [cx * 0.18 * S, -0.14 * S, cz * 0.16 * S],
      [cx * 0.11 * S, -0.18 * S, cz * 0.11 * S]
    ], [0.032 * S, 0.038 * S, 0.034 * S, 0.028 * S], 10, 8);
    const cannon = makeMesh(`bell_crown_cannon_${ci + 1}`, cannonGeo, matBronze);
    bellSwingOffset.add(cannon);
    cannonGeo.dispose();
  }

  // 5. Giant Tarnished Bronze Bell Body (True Hollow Watertight Lathe Profile)
  const bellProfile = [
    [0, -0.10 * S],
    [0.14 * S, -0.11 * S],
    [0.24 * S, -0.17 * S],
    [0.29 * S, -0.26 * S],
    [0.31 * S, -0.44 * S],
    [0.34 * S, -0.66 * S],
    [0.40 * S, -0.88 * S],
    [0.48 * S, -1.07 * S],
    [L.rBellLip, -L.bellDropH + 0.03 * S],
    [L.rBellLip - 0.015 * S, -L.bellDropH],
    [L.rBellLip - 0.058 * S, -L.bellDropH + 0.015 * S],
    [0.41 * S, -1.04 * S],
    [0.33 * S, -0.84 * S],
    [0.27 * S, -0.60 * S],
    [0.23 * S, -0.34 * S],
    [0.15 * S, -0.21 * S],
    [0, -0.19 * S]
  ];
  const bellGeo = makeLatheProfile(bellProfile, lodSeg(28, 18), null, 38);
  const bellMesh = markNamedPart(makeMesh('giant_bronze_bell_body', bellGeo, matBronze));
  bellSwingOffset.add(bellMesh);
  bellGeo.dispose();

  // Cast-Bronze Sound-Bow & Shoulder Patina Rings
  const bandSpecs = [
    ['shoulder', 0.296 * S, 0.024 * S, -0.27 * S, matPatina],
    ['waist_upper', 0.318 * S, 0.018 * S, -0.46 * S, matBrass],
    ['waist_lower', 0.354 * S, 0.018 * S, -0.69 * S, matBrass],
    ['sound_bow', 0.478 * S, 0.028 * S, -1.06 * S, matPatina]
  ];
  for (const [bName, rRing, rTube, yRing, bMat] of bandSpecs) {
    const ringGeo = new THREE.TorusGeometry(rRing, rTube, 8, lodSeg(26, 16));
    const ringMesh = makeMesh(`bell_band_${bName}`, ringGeo, bMat);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, yRing, 0);
    bellSwingOffset.add(ringMesh);
    ringGeo.dispose();
  }

  // 4 Localized Sacred/Arcane Bronze-Framed Rune Medallions around Bell Waist (<= 5% accent emissive)
  const medBezelGeo = makeFaceted(new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.026 * S, 6));
  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (let mi = 0; mi < 4; mi++) {
    const ang = (mi / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rx = Math.sin(ang) * 0.332 * S;
    const rz = Math.cos(ang) * 0.332 * S;

    const bezel = makeMesh(`bell_medallion_bezel_${mi + 1}`, medBezelGeo, matBrass);
    bezel.position.set(rx, -0.575 * S, rz);
    bezel.rotation.set(Math.PI * 0.5, 0, -ang);
    bellSwingOffset.add(bezel);

    const gem = makeMesh(`bell_medallion_rune_${mi + 1}`, medGemGeo, matGlow, false);
    gem.position.set(Math.sin(ang) * 0.348 * S, -0.575 * S, Math.cos(ang) * 0.348 * S);
    gem.rotation.y = ang;
    bellSwingOffset.add(gem);
  }
  medBezelGeo.dispose();
  medGemGeo.dispose();

  // Cast-Bronze Relief Crest & Inscription Decals (Front +Z and Back -Z for 4-view hero detail)
  const matBellCrest = makeCanvasDecal('mat_bell_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#4E7D70';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.62);
    ctx2d.moveTo(w * 0.36, h * 0.42);
    ctx2d.lineTo(w * 0.64, h * 0.42);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANNO MCCXL', w * 0.5, h * 0.78, w - 72);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.35 });

  mountSurfaceDecal('bell_crest_front', bellMesh, matBellCrest, [0.24 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bellSwingOffset
  });
  mountSurfaceDecal('bell_crest_back', bellMesh, matBellCrest, [0.24 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bellSwingOffset
  });

  // 6. Swinging Clapper Pivot (Autonomous Pendulum Joint inside Bell Cavity)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellSwingOffset, [0, -0.20 * S, 0], {
    role: 'clapper_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-26, 26], z: [-18, 18] }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', {
    rot: [swingAmount * 0.24, 0, 0]
  });

  const clapperProfile = [
    [0, 0.02 * S],
    [0.036 * S, -0.02 * S],
    [0.022 * S, -0.14 * S],
    [0.026 * S, -0.68 * S],
    [L.rClapper, -0.78 * S],
    [L.rClapper, -0.87 * S],
    [0.042 * S, -0.96 * S],
    [0.030 * S, -1.04 * S],
    [0, -1.07 * S]
  ];
  const clapperGeo = makeLatheProfile(clapperProfile, lodSeg(14, 10));
  const clapperMesh = markNamedPart(makeMesh('bell_iron_clapper', clapperGeo, matIron));
  clapperOffset.add(clapperMesh);
  clapperGeo.dispose();

  // 7. Optional Side Spoked Ringing Wheel & Braided Hemp Pull-Rope
  if (hasStrikerWheel) {
    const wheelX = L.postX + L.postW * 0.5 + 0.095 * S;
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.032 * S, 8, lodSeg(24, 16));
    const wheelRim = markNamedPart(makeMesh('bell_ringing_wheel', wheelRimGeo, matWood));
    wheelRim.rotation.y = Math.PI * 0.5;
    wheelRim.position.set(wheelX, 0, 0);
    bellSwingOffset.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHubGeo = new THREE.CylinderGeometry(0.085 * S, 0.085 * S, 0.075 * S, 10);
    const wheelHub = makeMesh('bell_wheel_hub', wheelHubGeo, matIron);
    wheelHub.rotation.z = Math.PI * 0.5;
    wheelHub.position.set(wheelX, 0, 0);
    bellSwingOffset.add(wheelHub);
    wheelHubGeo.dispose();

    for (let si = 0; si < 6; si++) {
      const sa = (si / 6) * Math.PI * 2;
      makeStrutBetween(
        `bell_wheel_spoke_${si + 1}`,
        [wheelX, 0, 0],
        [wheelX, Math.sin(sa) * L.rWheel, Math.cos(sa) * L.rWheel],
        0.020 * S,
        matWood,
        { embed: 0.018 * S, radialSeg: 6, parent: bellSwingOffset }
      );
    }

    // Braided Hemp Pull-Rope dropping from wheel rim to coiled pile on plinth
    const ropeDropGeo = makeTaperedTube([
      [wheelX, L.axleY - L.rWheel * 0.15, L.rWheel * 0.94],
      [wheelX + 0.01 * S, L.axleY * 0.62, L.rWheel * 0.88],
      [wheelX - 0.02 * S, L.plinthTopY + 0.34 * S, L.rWheel * 0.72],
      [L.postX + 0.16 * S, L.plinthLowH + 0.08 * S, 0.24 * S]
    ], 0.018 * S, 14, 7);
    const ropeDrop = markNamedPart(makeMesh('bell_pull_rope', ropeDropGeo, matRope));
    animGroup.add(ropeDrop);
    ropeDropGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.095 * S, 0.024 * S, 7, 14);
    for (const [ci, cy] of [[1, L.plinthLowH + 0.024 * S], [2, L.plinthLowH + 0.062 * S]]) {
      const coil = makeMesh(`bell_rope_coil_${ci}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(L.postX + 0.16 * S, cy, 0.24 * S);
      animGroup.add(coil);
    }
    coilGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', bellSwingOffset, [0, -0.78 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasCanopyRoof ? (L.roofBaseY + L.roofPitchH + 0.08 * S) : L.beamTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellMesh, {
    name: 'col_bronze_bell',
    type: 'capsule',
    parentNode: bellSwingOffset,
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