// Asset: bronze_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ceremonial cast-bronze bell on a timber belfry stand with swinging headstock, clapper, pull-lever, and optional flared canopy roof.

export const meta = {
  id: 'bronze_bell',
  name: 'Ceremonial Bronze Bell',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'sound_emitter', 'customizable_colorway'],
  sceneTags: ['bell', 'bronze', 'belfry', 'shrine', 'trigger', 'alarm', 'prop', 'ceremonial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow bronze bell cavity for acoustic shockwave or status VFX',
    top_stack: 'Apex of the belfry beam or canopy roof for perched birds, banners, or status signifiers',
    slot_1: 'Front stone plinth step for placing a striker mallet, incense bowl, or offering pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_bronze',
      options: ['temple_bronze', 'verdigris_antique', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasCanopyRoof: {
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
      label: 'Temple Bronze Belfry',
      values: { colorway: 'temple_bronze', accentColor: '', bellRadius: 0.32, hasCanopyRoof: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Signal Bell',
      values: { colorway: 'verdigris_antique', accentColor: '', bellRadius: 0.24, hasCanopyRoof: false, swingAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Sanctuary Bell',
      values: { colorway: 'imperial_gold', accentColor: '', bellRadius: 0.40, hasCanopyRoof: true, swingAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Shrine Bell',
      values: { colorway: 'verdigris_antique', accentColor: '#00E5FF', bellRadius: 0.34, hasCanopyRoof: true, swingAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Frame Alarm Bell',
      values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', bellRadius: 0.36, hasCanopyRoof: false, swingAmount: -0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bell_mallet',
    'stone_shrine_lantern',
    'ceremonial_incense_brazier',
    'hanging_bronze_gong'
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

  const colorway = pick(options.colorway, ['temple_bronze', 'verdigris_antique', 'imperial_gold'], 'temple_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellRadius = clamp(options.bellRadius, 0.24, 0.40, 0.32);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellRadius, hasCanopyRoof, swingAmount, nightMode, scale: scaleVal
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
    temple_bronze: {
      bronze: '#9E6E3B',
      trim: '#D9A74E',
      wood: '#7A4B2A',
      stone: '#7A818B',
      iron: '#383F48',
      roof: '#495866',
      rope: '#C43B46',
      glow: '#FF9E2C'
    },
    verdigris_antique: {
      bronze: '#5A8778',
      trim: '#B89B5E',
      wood: '#5C4332',
      stone: '#6D7678',
      iron: '#313940',
      roof: '#3C5452',
      rope: '#D49B42',
      glow: '#00E5FF'
    },
    imperial_gold: {
      bronze: '#C9963B',
      trim: '#F0C85B',
      wood: '#6B2D26',
      stone: '#8B857B',
      iron: '#3A3432',
      roof: '#7B342E',
      rope: '#C93B4B',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBellLip = bellRadius * S;
  const rBellCrown = rBellLip * 0.56;
  const bellH = rBellLip * 2.15;
  const plinthBotH = 0.10 * S;
  const plinthTopH = 0.08 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const postW = 0.11 * S;
  const postD = 0.11 * S;
  const postX = rBellLip + 0.19 * S;
  const plinthTopW = postX * 2 + 0.30 * S;
  const plinthTopD = 0.68 * S;
  const plinthBotW = plinthTopW + 0.14 * S;
  const plinthBotD = plinthTopD + 0.14 * S;
  const yokeW = rBellCrown * 2.35;
  const yokeH = 0.13 * S;
  const yokeD = 0.15 * S;
  const yokeDrop = 0.075 * S;
  const bellClearance = 0.24 * S;
  const axleY = plinthTopY + bellClearance + bellH + yokeDrop;
  const beamY = axleY + 0.26 * S;
  const beamH = 0.12 * S;
  const beamD = 0.14 * S;
  const beamW = postX * 2 + 0.36 * S;
  const postTopY = beamY + beamH * 0.42;
  const roofBaseY = beamY + beamH * 0.5 - 0.014 * S;
  const roofW = postX * 2 + 0.56 * S;
  const roofD = 0.88 * S;
  const roofPitchH = 0.28 * S;
  const roofThick = 0.045 * S;
  const rAxle = 0.026 * S;
  const rClapper = rBellLip * 0.16;
  const clapperPivotDrop = yokeDrop + bellH * 0.16;
  const clapperLen = bellH * 0.80;
  const swingRad = swingAmount * (42 * Math.PI / 180);
  const leverPivotX = postX + postW * 0.5 + 0.042 * S;

  const L = strictLayout({
    S, rBellLip, rBellCrown, bellH,
    plinthBotH, plinthTopH, plinthTopY,
    postW, postD, postX,
    plinthTopW, plinthTopD, plinthBotW, plinthBotD,
    yokeW, yokeH, yokeD, yokeDrop, bellClearance,
    axleY, beamY, beamH, beamD, beamW, postTopY,
    roofBaseY, roofW, roofD, roofPitchH, roofThick,
    rAxle, rClapper, clapperPivotDrop, clapperLen,
    swingRad, leverPivotX, hasCanopyRoof
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_bell_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_bell_bronze', 'primary_surface', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bell_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matRoof = makeMat('mat_bell_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.62, metalness: 0.06, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_stone) matByName.mat_bell_stone.color.set(p.stone);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_roof) matByName.mat_bell_roof.color.set(p.roof);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth Base
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.018 * S, 2, smoothVal, 0.96));
  const plinthBot = markNamedPart(makeMesh('bell_plinth_lower', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.016 * S, 2, smoothVal, 0.97));
  const plinthTop = markNamedPart(makeMesh('bell_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9E6E3B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F0C85B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SANCTUM BELL', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('bell_plinth_plaque', plinthBot, matPlaqueDecal, [0.32 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Heavy Timber Belfry Frame, Sleepers, Buttresses & Hardware
  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.48, 0.065 * S, L.plinthTopD - 0.08 * S, 0.012 * S, 2, smoothVal));
  const postH = L.postTopY - (L.plinthTopY - 0.015 * S);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014 * S, 2, smoothVal, 0.95));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.095 * S, L.postD + 0.028 * S, 0.010 * S, 1, 2.8));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.11 * S, L.postD + 0.036 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sleeper = makeMesh(`frame_sleeper_${tag}`, sleeperGeo, matWood);
    sleeper.position.set(px, L.plinthTopY + 0.028 * S, 0);
    animGroup.add(sleeper);

    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthTopY - 0.015 * S + postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`frame_iron_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthTopY + 0.075 * S, 0);
    animGroup.add(shoe);

    const bearing = makeMesh(`frame_axle_bearing_${tag}`, bearingGeo, matIron);
    bearing.position.set(px, L.axleY, 0);
    animGroup.add(bearing);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `frame_buttress_${tag}_${zTag}`,
        [px, L.plinthTopY + 0.045 * S, sz * (L.plinthTopD * 0.36)],
        [px, L.plinthTopY + 0.42 * S, sz * (L.postD * 0.25)],
        [0.032 * S, 0.028 * S],
        matWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const rivet = makeMesh(`frame_bearing_rivet_${tag}_${zTag}`, rivetGeo, matTrim);
      rivet.position.set(px, L.axleY, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }

    // Upper knee brace between post and top beam
    makeStrutBetween(
      `frame_upper_brace_${tag}`,
      [px - sx * (L.postW * 0.35), L.beamY - 0.20 * S, 0],
      [px - sx * (0.20 * S), L.beamY - 0.02 * S, 0],
      [0.026 * S, 0.026 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  sleeperGeo.dispose(); postGeo.dispose(); shoeGeo.dispose(); bearingGeo.dispose(); rivetGeo.dispose();

  // Top Cross-Beam & End Caps
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, smoothVal));
  const topBeam = markNamedPart(makeMesh('frame_top_beam', beamGeo, matWood));
  topBeam.position.set(0, L.beamY, 0);
  animGroup.add(topBeam);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.beamH + 0.016 * S, L.beamD + 0.016 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    cap.position.set(sx * (L.beamW * 0.5 - 0.008 * S), L.beamY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Twin Front Sanctuary Lanterns on Uprights (Day/Night Affordance)
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0.006 * S], [0.036 * S, 0.028 * S], [0.016 * S, 0.048 * S], [0, 0.056 * S]
  ], lodSeg(12, 8));
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.006 * S], [0.042 * S, 0.024 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * L.postX;
    const ly = L.axleY + 0.14 * S;
    const lz = L.postD * 0.5 + 0.11 * S;

    makeStrutBetween(
      `lantern_arm_${tag}`,
      [lx, ly + 0.045 * S, L.postD * 0.35],
      [lx, ly + 0.045 * S, lz],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matTrim);
    lCap.position.set(lx, ly + 0.012 * S, lz);
    animGroup.add(lCap);

    const lCore = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
    lCore.position.set(lx, ly - 0.018 * S, lz);
    animGroup.add(lCore);

    const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matTrim);
    lBase.position.set(lx, ly - 0.064 * S, lz);
    animGroup.add(lBase);
  }
  lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternCoreGeo.dispose();

  // 3. Optional Flared Canopy Roof (Structure Knob)
  let topSocketY = L.beamY + L.beamH * 0.5;
  if (L.hasCanopyRoof) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.045 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('belfry_canopy_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.045 * S, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.96, 0.055 * S, 0.072 * S, 0.012 * S, 1, 2.8));
    const ridgeMesh = makeMesh('belfry_roof_ridge', ridgeGeo, matTrim);
    ridgeMesh.position.set(0, ridgeY + 0.018 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.008 * S], [0.024 * S, 0.042 * S], [0.038 * S, 0.075 * S], [0.012 * S, 0.125 * S], [0, 0.145 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      const fx = sx * (L.roofW * 0.46);
      const fy = L.roofBaseY + evalFlaredRoofY(fx, 0, L.roofW, L.roofPitchH, L.roofD, 0.045 * S, 'x');
      const finial = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
      finial.position.set(fx, fy + 0.02 * S, 0);
      animGroup.add(finial);
    }
    const apexFinial = makeMesh('roof_apex_finial', finialGeo, matTrim);
    apexFinial.position.set(0, ridgeY + 0.035 * S, 0);
    apexFinial.scale.set(1.15, 1.15, 1.15);
    animGroup.add(apexFinial);
    finialGeo.dispose();

    // Twin gable king-post struts bridging top beam to roof ridge
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `roof_king_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.beamY + L.beamH * 0.35, 0],
        [sx * L.postX, ridgeY - 0.01 * S, 0],
        0.036 * S,
        matWood,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    topSocketY = ridgeY + 0.19 * S;
  }

  // 4. Articulated Swinging Bronze Bell Assembly (Zeroed Rest Pose)
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.axleY, 0], {
    role: 'bell_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: swingAmount
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [L.swingRad, 0, 0] });

  // Horizontal Forged Iron Axle Shaft spanning between bearings
  const axleLen = L.postX * 2 + L.postW + 0.14 * S;
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, axleLen, lodSeg(14, 10));
  const axleMesh = makeMesh('bell_axle_shaft', axleGeo, matIron);
  axleMesh.rotation.z = Math.PI / 2;
  bellOffset.add(axleMesh);
  axleGeo.dispose();

  // Heavy Timber Headstock Yoke
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.018 * S, 2, smoothVal, 0.92));
  const yokeMesh = markNamedPart(makeMesh('bell_headstock_yoke', yokeGeo, matWood));
  yokeMesh.position.set(0, 0.018 * S, 0);
  bellOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Yoke Circular Crest Medallion Decal
  const matMedallion = makeCanvasDecal('mat_yoke_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#4A2E16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F0C85B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#D9A74E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2B1B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', cx, cy + 2, rad * 1.1);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.45 });

  mountSurfaceDecal('yoke_front_medallion', yokeMesh, matMedallion, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: bellOffset
  });

  // Forged Iron Yoke Straps clamping the bell crown
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.yokeH + 0.028 * S, L.yokeD + 0.022 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`yoke_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.rBellCrown * 0.62), 0.012 * S, 0);
    bellOffset.add(strap);
  }
  strapGeo.dispose();

  // Bell Crown Suspension Cannon (Looped Bronze Arch)
  const cannonGeo = new THREE.TorusGeometry(0.068 * S, 0.020 * S, 10, 18, Math.PI);
  const cannonMesh = makeMesh('bell_crown_cannon', cannonGeo, matBronze);
  cannonMesh.position.set(0, -L.yokeDrop - 0.005 * S, 0);
  bellOffset.add(cannonMesh);
  cannonGeo.dispose();

  // Watertight Hollow Double-Walled Cast-Bronze Bell Shell (Lathe Profile)
  const yTop = -L.yokeDrop;
  const yBot = yTop - L.bellH;
  const wallT = Math.max(0.024 * S, L.rBellLip * 0.095);
  const bellPts = [
    [0, yTop - wallT * 1.35],
    [L.rBellCrown * 0.56, yTop - wallT * 1.45],
    [L.rBellCrown * 0.80, yTop - L.bellH * 0.16],
    [L.rBellLip * 0.54, yTop - L.bellH * 0.42],
    [L.rBellLip * 0.64, yTop - L.bellH * 0.68],
    [L.rBellLip * 0.80, yTop - L.bellH * 0.86],
    [L.rBellLip - wallT * 1.18, yBot + 0.012 * S],
    [L.rBellLip - wallT * 0.45, yBot],
    [L.rBellLip, yBot + 0.016 * S],
    [L.rBellLip * 0.96, yBot + L.bellH * 0.11],
    [L.rBellLip * 0.78, yTop - L.bellH * 0.72],
    [L.rBellLip * 0.68, yTop - L.bellH * 0.46],
    [L.rBellCrown * 0.98, yTop - L.bellH * 0.18],
    [L.rBellCrown * 0.82, yTop - L.bellH * 0.05],
    [L.rBellCrown * 0.45, yTop - 0.005 * S],
    [0, yTop]
  ];
  const bellGeo = makeLatheProfile(bellPts, lodSeg(28, 18), null, 45);
  const bellMesh = markNamedPart(makeMesh('bronze_bell_body', bellGeo, matBronze));
  bellOffset.add(bellMesh);
  bellGeo.dispose();

  // Raised Cast-Bronze Decorative Bands & Bosses (Sound Bow + Shoulder)
  const bandSpecs = [
    { name: 'bell_band_shoulder', y: yTop - L.bellH * 0.19, r: L.rBellCrown * 0.98, tube: 0.013 * S },
    { name: 'bell_band_waist', y: yTop - L.bellH * 0.48, r: L.rBellLip * 0.69, tube: 0.011 * S },
    { name: 'bell_band_soundbow', y: yBot + L.bellH * 0.13, r: L.rBellLip * 0.96, tube: 0.015 * S }
  ];
  for (const b of bandSpecs) {
    const tGeo = new THREE.TorusGeometry(b.r, b.tube, 8, lodSeg(24, 16));
    const bMesh = makeMesh(b.name, tGeo, matTrim);
    bMesh.rotation.x = Math.PI / 2;
    bMesh.position.set(0, b.y, 0);
    bellOffset.add(bMesh);
    tGeo.dispose();
  }

  // Sculpted Front & Back Striking Medallion Bosses (4-View Detail)
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.042 * S, 0.042 * S], [0, 0.060 * S], [0.042 * S, 0.042 * S],
      [0.060 * S, 0], [0.042 * S, -0.042 * S], [0, -0.060 * S],
      [-0.042 * S, -0.042 * S], [-0.060 * S, 0]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sz of [1, -1]) {
    const boss = makeMesh(`bell_strike_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matTrim);
    boss.position.set(0, yTop - L.bellH * 0.62, sz * (L.rBellLip * 0.73));
    boss.rotation.x = sz * -0.22;
    bellOffset.add(boss);
  }
  bossGeo.dispose();

  // 5. Internal Articulated Bronze Clapper
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, -L.clapperPivotDrop, 0], {
    role: 'bell_clapper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: -swingAmount * 0.45
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [-L.swingRad * 0.45, 0, 0] });

  const clapperGeo = makeLatheProfile([
    [0, -L.clapperLen - 0.065 * S],
    [L.rClapper * 0.34, -L.clapperLen - 0.045 * S],
    [L.rClapper * 0.24, -L.clapperLen - 0.012 * S],
    [L.rClapper * 0.95, -L.clapperLen + L.rClapper * 0.55],
    [L.rClapper, -L.clapperLen + L.rClapper * 1.05],
    [L.rClapper * 0.52, -L.clapperLen + L.rClapper * 1.75],
    [0.013 * S, -L.clapperLen + L.rClapper * 2.15],
    [0.014 * S, -0.012 * S],
    [0.024 * S, 0],
    [0, 0.012 * S]
  ], lodSeg(16, 12));
  const clapperMesh = markNamedPart(makeMesh('bell_clapper_body', clapperGeo, matTrim));
  clapperOffset.add(clapperMesh);
  clapperGeo.dispose();

  // 6. Side Ringing Crank & Hanging Pull Rope (Hero Asymmetry + lever_pivot Contract)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.axleY, 0], {
    role: 'pull_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: swingAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [L.swingRad, 0, 0] });

  const crankPts = [
    [0, 0, 0],
    [0.018 * S, 0.045 * S, 0.095 * S],
    [0.022 * S, 0.025 * S, 0.21 * S],
    [0.022 * S, -0.045 * S, 0.25 * S]
  ];
  const crankGeo = makeTaperedTube(crankPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S], 12, 8, { profile: 'rect', capEnds: true });
  const crankMesh = markNamedPart(makeMesh('bell_ringing_crank', crankGeo, matIron));
  leverOffset.add(crankMesh);
  crankGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14);
  const eyeletMesh = makeMesh('bell_crank_eyelet', eyeletGeo, matTrim);
  eyeletMesh.rotation.y = Math.PI / 2;
  eyeletMesh.position.set(0.022 * S, -0.058 * S, 0.25 * S);
  leverOffset.add(eyeletMesh);
  eyeletGeo.dispose();

  const ropeLen = Math.min(0.62 * S, L.axleY - L.plinthTopY - 0.34 * S);
  const ropePts = [
    [0.022 * S, -0.068 * S, 0.25 * S],
    [0.028 * S, -0.068 * S - ropeLen * 0.35, 0.26 * S],
    [0.018 * S, -0.068 * S - ropeLen * 0.72, 0.245 * S],
    [0.022 * S, -0.068 * S - ropeLen, 0.25 * S]
  ];
  const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 12, 8, { profile: 'round', capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('bell_pull_rope', ropeGeo, matRope));
  leverOffset.add(ropeMesh);
  ropeGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.11 * S],
    [0.036 * S, -0.098 * S],
    [0.026 * S, -0.032 * S],
    [0.030 * S, -0.014 * S],
    [0.016 * S, 0.008 * S],
    [0, 0.014 * S]
  ], lodSeg(12, 8));
  const tasselMesh = makeMesh('bell_pull_tassel', tasselGeo, matRope);
  tasselMesh.position.set(0.022 * S, -0.068 * S - ropeLen, 0.25 * S);
  leverOffset.add(tasselMesh);
  tasselGeo.dispose();

  const tasselCollarGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
  const tasselCollar = makeMesh('bell_tassel_collar', tasselCollarGeo, matTrim);
  tasselCollar.rotation.x = Math.PI / 2;
  tasselCollar.position.set(0.022 * S, -0.068 * S - ropeLen - 0.018 * S, 0.25 * S);
  leverOffset.add(tasselCollar);
  tasselCollarGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', bellOffset, [0, yBot + L.bellH * 0.32, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthTopD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([plinthBot, plinthTop, topBeam], {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellMesh, {
    name: 'col_bronze_bell',
    type: 'capsule',
    parentNode: bellOffset,
    layer: 'mechanism'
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