// Asset: overhead_monkey_bars | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Rig: static_diorama | Archetype: ergonomic_furniture | Pivot: bottom-center
// Calisthenics overhead monkey bars with rubber mat, end ladders, knurled grips, optional gymnastic rings, sign plaque, and rear chalk caddy.

export const meta = {
  id: 'overhead_monkey_bars',
  name: 'Overhead Monkey Bars',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_rig', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'calisthenics', 'monkey_bars', 'playground', 'obstacle', 'park'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front floor approach anchor facing the monkey bars rig',
    grip_center: 'Center overhead rung grip anchor for hanging props or VFX',
    tabletop_center: 'Rear chalk bowl caddy anchor for small fitness pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_slate_orange',
      options: ['pro_slate_orange', 'park_forest_yellow', 'urban_cobalt_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanLength: {
      type: 'number',
      group: 'proportion',
      default: 3.00,
      min: 2.40,
      max: 3.60,
      step: 0.20
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 1
    },
    hasGymRings: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Calisthenics Rig',
      values: { colorway: 'pro_slate_orange', accentColor: '', spanLength: 3.00, rungCount: 8, hasGymRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Park Frame',
      values: { colorway: 'park_forest_yellow', accentColor: '', spanLength: 2.40, rungCount: 6, hasGymRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obstacle Span',
      values: { colorway: 'urban_cobalt_red', accentColor: '', spanLength: 3.60, rungCount: 10, hasGymRings: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Park Training Rig',
      values: { colorway: 'pro_slate_orange', accentColor: '#00E5FF', spanLength: 3.20, rungCount: 9, hasGymRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Classic Monkey Bars',
      values: { colorway: 'park_forest_yellow', accentColor: '#FF9E2C', spanLength: 3.40, rungCount: 9, hasGymRings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'outdoor_pullup_station',
    'gym_weight_bench',
    'calisthenics_parallel_bars',
    'gym_kettlebell_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_slate_orange', 'park_forest_yellow', 'urban_cobalt_red'], 'pro_slate_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanLength = clamp(options.spanLength, 2.40, 3.60, 3.00);
  const rungCount = clampInt(options.rungCount, 6, 10, 8);
  const hasGymRings = options.hasGymRings !== undefined ? Boolean(options.hasGymRings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, spanLength, rungCount, hasGymRings, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_slate_orange:   { frame: '#343C46', accent: '#E86A28', mat: '#2A2F36', matTrim: '#47505C', steel: '#B6C2CE', wood: '#C89B62', strap: '#232830', glow: '#FF9E2C' },
    park_forest_yellow: { frame: '#2E6F40', accent: '#E8B52E', mat: '#3A423C', matTrim: '#5B6A5E', steel: '#BDC7D1', wood: '#B88952', strap: '#2F3630', glow: '#FFF08A' },
    urban_cobalt_red:   { frame: '#2957A8', accent: '#D63B47', mat: '#2B303A', matTrim: '#4C5668', steel: '#C2CDD8', wood: '#C6955E', strap: '#242933', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_slate_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const spanLen = spanLength * S;
  const halfSpan = spanLen * 0.5;
  const frameD = 1.08 * S;
  const halfD = frameD * 0.5;
  const matH = 0.044 * S;
  const matW = spanLen + 0.56 * S;
  const matD = frameD + 0.52 * S;
  const postW = 0.105 * S;
  const railW = 0.092 * S;
  const railH = 0.112 * S;
  const barH = 2.34 * S;
  const plateW = 0.22 * S;
  const plateH = 0.024 * S;
  const rRung = 0.021 * S;
  const rGrip = 0.026 * S;
  const rLadder = 0.019 * S;
  const rBrace = 0.022 * S;
  const rBolt = 0.011 * S;
  const rungSpan = spanLen - 0.44 * S;
  const ringY = 1.54 * S;
  const rRing = 0.115 * S;
  const rRingTube = 0.018 * S;
  const chalkX = -halfSpan - 0.14 * S;
  const chalkY = 1.12 * S;
  const chalkZ = -halfD;

  const L = strictLayout({
    S, spanLen, halfSpan, frameD, halfD, matH, matW, matD,
    postW, railW, railH, barH, plateW, plateH,
    rRung, rGrip, rLadder, rBrace, rBolt, rungSpan,
    ringY, rRing, rRingTube, chalkX, chalkY, chalkZ,
    rungCount, hasGymRings: hasGymRings ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matFrame = makeMat('mat_monkey_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, weathering: 'subtle'
  });
  const matAccent = makeMat('mat_monkey_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.35
  });
  const matSteel = makeMat('mat_monkey_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_monkey_rubber', 'stone_mineral', {
    color: pal.mat, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRubberTrim = makeMat('mat_monkey_mat_trim', 'stone_mineral', {
    color: pal.matTrim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_monkey_grip', 'secondary_trim', {
    color: '#252A30', roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_monkey_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matStrap = makeMat('mat_monkey_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matChalk = makeMat('mat_monkey_chalk', 'stone_mineral', {
    color: '#F3F6FA', roughness: 0.92, metalness: 0.0
  });
  const matGlow = makeMat('mat_monkey_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_slate_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_monkey_frame) matByName.mat_monkey_frame.color.set(p.frame);
    if (matByName.mat_monkey_accent) matByName.mat_monkey_accent.color.set(p.accent);
    if (matByName.mat_monkey_rubber) matByName.mat_monkey_rubber.color.set(p.mat);
    if (matByName.mat_monkey_mat_trim) matByName.mat_monkey_mat_trim.color.set(p.matTrim);
    if (matByName.mat_monkey_steel) matByName.mat_monkey_steel.color.set(p.steel);
    if (matByName.mat_monkey_wood) matByName.mat_monkey_wood.color.set(p.wood);
    if (matByName.mat_monkey_strap) matByName.mat_monkey_strap.color.set(p.strap);
    if (matByName.mat_monkey_glow) {
      matByName.mat_monkey_glow.color.set(gHex);
      setDayEmissive(matByName.mat_monkey_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_monkey_glow, gHex, 1.45);
    }
  });

  const floorMatGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.012 * S, 2, 2.5);
  const floorMat = markNamedPart(makeMesh('monkey_safety_mat', floorMatGeo, matRubber));
  floorMat.position.set(0, L.matH * 0.5, 0);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const edgeLongGeo = makeRoundedBox(L.matW + 0.05 * S, L.matH * 0.78, 0.032 * S, 0.008 * S, 1, 2.6);
  const edgeSideGeo = makeRoundedBox(0.032 * S, L.matH * 0.78, L.matD, 0.008 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const edgeZ = makeMesh(`monkey_mat_edge_${sz > 0 ? 'f' : 'b'}`, edgeLongGeo, matRubberTrim);
    edgeZ.position.set(0, L.matH * 0.39, sz * (L.matD * 0.5 + 0.014 * S));
    animGroup.add(edgeZ);
  }
  for (const sx of [-1, 1]) {
    const edgeX = makeMesh(`monkey_mat_edge_${sx > 0 ? 'r' : 'l'}`, edgeSideGeo, matRubberTrim);
    edgeX.position.set(sx * (L.matW * 0.5 + 0.014 * S), L.matH * 0.39, 0);
    animGroup.add(edgeX);
  }
  edgeLongGeo.dispose();
  edgeSideGeo.dispose();

  const postH = L.barH - L.matH - L.plateH + 0.03 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.016 * S, 2, L.smoothness, 0.96));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.008 * S, 2, 2.6));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.055 * S, L.postW + 0.024 * S, 0.010 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.halfSpan;
      const pz = sz * L.halfD;

      const plate = makeMesh(`post_baseplate_${tag}`, plateGeo, matSteel);
      plate.position.set(px, L.matH + L.plateH * 0.5 - 0.004 * S, pz);
      animGroup.add(plate);

      const post = markNamedPart(makeMesh(`post_${tag}`, postGeo, matFrame));
      post.position.set(px, L.matH + L.plateH - 0.012 * S + postH * 0.5, pz);
      animGroup.add(post);

      const collar = makeMesh(`post_collar_${tag}`, collarGeo, matAccent);
      collar.position.set(px, L.matH + L.plateH + 0.042 * S, pz);
      animGroup.add(collar);

      for (const bx of [-1, 1]) {
        for (const bz of [-1, 1]) {
          const bolt = makeMesh(`anchor_bolt_${tag}_${bx > 0 ? 1 : 0}${bz > 0 ? 1 : 0}`, boltGeo, matSteel, false);
          bolt.position.set(px + bx * L.plateW * 0.34, L.matH + L.plateH - 0.002 * S, pz + bz * L.plateW * 0.34);
          animGroup.add(bolt);
        }
      }
    }
  }
  postGeo.dispose();
  plateGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();

  const railLen = L.spanLen + 0.24 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railW, 0.016 * S, 2, L.smoothness));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH + 0.014 * S, L.railW + 0.014 * S, 0.010 * S, 2, 2.5));
  const gussetPts = [[0, 0], [0.22 * S, 0], [0, -0.22 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'front' : 'back';
    const rz = sz * L.halfD;

    const rail = markNamedPart(makeMesh(`top_rail_${zTag}`, railGeo, matFrame));
    rail.position.set(0, L.barH, rz);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`rail_cap_${zTag}_${sx < 0 ? 'l' : 'r'}`, capGeo, matAccent);
      cap.position.set(sx * (railLen * 0.5 + 0.010 * S), L.barH, rz);
      animGroup.add(cap);

      const gusset = makeMesh(`corner_gusset_${zTag}_${sx < 0 ? 'l' : 'r'}`, gussetGeo, matAccent);
      gusset.position.set(sx * (L.halfSpan - L.postW * 0.42), L.barH - L.railH * 0.42, rz);
      if (sx > 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);

      makeStrutBetween(
        `diag_brace_${zTag}_${sx < 0 ? 'l' : 'r'}`,
        [sx * L.halfSpan, L.barH - 0.44 * S, rz],
        [sx * (L.halfSpan - 0.42 * S), L.barH, rz],
        L.rBrace,
        matSteel,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
      );
    }
  }
  railGeo.dispose();
  capGeo.dispose();
  gussetGeo.dispose();

  const ladderHeights = [0.46 * S, 0.94 * S, 1.42 * S, 1.90 * S];
  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const lx = sx * L.halfSpan;
    for (let i = 0; i < ladderHeights.length; i++) {
      const ly = ladderHeights[i];
      makeStrutBetween(
        `ladder_rung_${sideTag}_${i + 1}`,
        [lx, ly, -L.halfD],
        [lx, ly, L.halfD],
        L.rLadder,
        matSteel,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
      );
    }
  }

  makeStrutBetween(
    'rear_lower_tie_bar',
    [-L.halfSpan, 0.24 * S, -L.halfD],
    [L.halfSpan, 0.24 * S, -L.halfD],
    0.020 * S,
    matFrame,
    { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
  );

  const gripLen = (L.frameD - L.railW) * 0.64;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rGrip, -gripLen * 0.5 + 0.012 * S],
    [L.rGrip, gripLen * 0.5 - 0.012 * S],
    [0, gripLen * 0.5]
  ], 12);
  gripGeo.rotateX(Math.PI * 0.5);

  const gripRingGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rGrip + 0.005 * S, -0.012 * S],
    [L.rGrip + 0.005 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 12);
  gripRingGeo.rotateX(Math.PI * 0.5);

  const rungXs = [];
  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const rx = -L.rungSpan * 0.5 + t * L.rungSpan;
    rungXs.push(rx);

    makeStrutBetween(
      `overhead_rung_${i + 1}`,
      [rx, L.barH, -L.halfD],
      [rx, L.barH, L.halfD],
      L.rRung,
      matSteel,
      { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
    );

    const sleeve = makeMesh(`rung_grip_${i + 1}`, gripGeo, i % 2 === 0 ? matGrip : matAccent);
    sleeve.position.set(rx, L.barH, 0);
    animGroup.add(sleeve);

    for (const sz of [-1, 1]) {
      const collarRing = makeMesh(`rung_collar_${i + 1}_${sz > 0 ? 'f' : 'b'}`, gripRingGeo, matSteel, false);
      collarRing.position.set(rx, L.barH, sz * (gripLen * 0.5 + 0.006 * S));
      animGroup.add(collarRing);
    }
  }
  gripGeo.dispose();
  gripRingGeo.dispose();

  if (hasGymRings) {
    const targetLeft = -0.28 * S;
    const targetRight = 0.28 * S;
    let bestL = rungXs[0];
    let bestR = rungXs[rungXs.length - 1];
    for (const rx of rungXs) {
      if (Math.abs(rx - targetLeft) < Math.abs(bestL - targetLeft)) bestL = rx;
      if (Math.abs(rx - targetRight) < Math.abs(bestR - targetRight)) bestR = rx;
    }
    if (Math.abs(bestR - bestL) < 0.05 * S && rungXs.length >= 2) {
      bestL = rungXs[Math.floor(rungXs.length / 2) - 1];
      bestR = rungXs[Math.floor(rungXs.length / 2)];
    }

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.052 * S, 0.008 * S, 1, 2.6));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 20);

    for (const [idx, rx] of [[0, bestL], [1, bestR]]) {
      const rTag = idx === 0 ? 'l' : 'r';
      const clampMesh = makeMesh(`gym_ring_clamp_${rTag}`, clampGeo, matSteel);
      clampMesh.position.set(rx, L.barH, 0);
      animGroup.add(clampMesh);

      const strapTopY = L.barH - 0.020 * S;
      const strapBotY = L.ringY + L.rRing - 0.004 * S;
      const strapGeo = makeTaperedTube(
        [[rx, strapTopY, 0], [rx, (strapTopY + strapBotY) * 0.5, 0], [rx, strapBotY, 0]],
        0.018 * S,
        6,
        8,
        { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] }
      );
      const strapMesh = makeMesh(`gym_ring_strap_${rTag}`, strapGeo, matStrap);
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const buckle = makeMesh(`gym_ring_buckle_${rTag}`, buckleGeo, matSteel);
      buckle.position.set(rx, strapBotY + 0.14 * S, 0);
      animGroup.add(buckle);

      const ringMesh = markNamedPart(makeMesh(`gym_ring_${rTag}`, ringGeo, matWood));
      ringMesh.position.set(rx, L.ringY, 0);
      animGroup.add(ringMesh);
    }
    clampGeo.dispose();
    buckleGeo.dispose();
    ringGeo.dispose();
  }

  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.082 * S, 0.010 * S, 2, 2.5));
  const lampLensGeo = makeRoundedBox(0.105 * S, 0.014 * S, 0.052 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const lTag = sx < 0 ? 'l' : 'r';
    const lx = sx * (L.halfSpan - 0.58 * S);
    const lz = L.halfD;
    const lampBody = makeMesh(`overhead_lamp_${lTag}`, lampBodyGeo, matFrame);
    lampBody.position.set(lx, L.barH - L.railH * 0.5 - 0.016 * S, lz);
    const lampLens = makeMesh(`overhead_lamp_lens_${lTag}`, lampLensGeo, matGlow, false);
    lampLens.position.set(lx, L.barH - L.railH * 0.5 - 0.038 * S, lz);
    animGroup.add(lampBody, lampLens);
  }
  lampBodyGeo.dispose();
  lampLensGeo.dispose();

  const signX = L.halfSpan + L.postW * 0.5 + 0.14 * S;
  const signY = 1.56 * S;
  const signZ = L.halfD;
  makeStrutBetween('sign_mount_top', [L.halfSpan, signY + 0.09 * S, signZ], [signX - 0.06 * S, signY + 0.09 * S, signZ], 0.014 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
  makeStrutBetween('sign_mount_bot', [L.halfSpan, signY - 0.09 * S, signZ], [signX - 0.06 * S, signY - 0.09 * S, signZ], 0.014 * S, matSteel, { parent: animGroup, embed: 0.018 * S });

  const signW = 0.26 * S;
  const signH = 0.34 * S;
  const signD = 0.042 * S;
  const signHousingGeo = makeRecessedPanel(signW, signH, signD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const signHousing = markNamedPart(makeMesh('rig_spec_plaque', signHousingGeo, matFrame));
  signHousing.position.set(signX, signY, signZ);
  animGroup.add(signHousing);
  signHousingGeo.dispose();

  const signLed = makeMesh('rig_spec_led_bar', makeRoundedBox(signW * 0.72, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6), matGlow, false);
  signLed.position.set(signX, signY + signH * 0.5 + 0.008 * S, signZ);
  animGroup.add(signLed);

  const matSignDecal = makeCanvasDecal('mat_monkey_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E86A28';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E86A28';
    ctx2d.fillRect(24, 24, w - 48, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MONKEY BARS', w * 0.5, 62, w - 64);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UPPER BODY RIG', w * 0.5, 118, w - 64);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(52, 148, w - 104, 84);
    for (let k = 0; k < 5; k++) {
      const gx = 72 + k * ((w - 144) / 4);
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 148);
      ctx2d.lineTo(gx, 232);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, 286, w - 64);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('GRIP DRY · CLEAR BELOW', w * 0.5, 322, w - 64);
  }, { width: 256, height: 360, roughness: 0.34, metalness: 0.12, transparent: false });

  mountSurfaceDecal('rig_spec_plaque_face', signHousing, matSignDecal, [signW - 0.044 * S, signH - 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  makeStrutBetween(
    'chalk_caddy_arm',
    [-L.halfSpan, L.chalkY - 0.05 * S, L.chalkZ],
    [L.chalkX, L.chalkY - 0.05 * S, L.chalkZ],
    0.016 * S,
    matSteel,
    { parent: animGroup, embed: 0.018 * S }
  );
  const chalkBowlGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.088 * S, 0.055 * S],
    [0.096 * S, 0.105 * S],
    [0.084 * S, 0.105 * S],
    [0.072 * S, 0.052 * S],
    [0, 0.022 * S]
  ], 14);
  const chalkBowl = markNamedPart(makeMesh('rear_chalk_bowl', chalkBowlGeo, matFrame));
  chalkBowl.position.set(L.chalkX, L.chalkY - 0.055 * S, L.chalkZ);
  animGroup.add(chalkBowl);
  chalkBowlGeo.dispose();

  const chalkMoundGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 11
  });
  const chalkMound = makeMesh('rear_chalk_mound', chalkMoundGeo, matChalk, false);
  chalkMound.position.set(L.chalkX, L.chalkY + 0.016 * S, L.chalkZ);
  animGroup.add(chalkMound);
  chalkMoundGeo.dispose();

  addSocket('front_entry', animGroup, [0, L.matH, L.matD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('grip_center', animGroup, [0, L.barH - L.rRung, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [L.chalkX, L.chalkY + 0.05 * S, L.chalkZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_floor_mat',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.matH * 0.5, 0],
    halfExtents: [L.matW * 0.5, L.matH * 0.5, L.matD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_end_frame_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.barH * 0.5, 0],
    halfExtents: [L.postW * 0.7, L.barH * 0.5, L.halfD + L.postW * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_end_frame_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.barH * 0.5, 0],
    halfExtents: [L.postW * 0.7, L.barH * 0.5, L.halfD + L.postW * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_overhead_bars',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.barH, 0],
    halfExtents: [railLen * 0.5, L.railH * 0.55, L.halfD + L.railW * 0.5],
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