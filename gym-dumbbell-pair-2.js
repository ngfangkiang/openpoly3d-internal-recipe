// Asset: gym_dumbbell_pair | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro-grade stylized gym dumbbell pair with hex rubber / round urethane heads, knurled chrome handles, and optional floor cradle mat.

export const meta = {
  id: 'gym_dumbbell_pair',
  name: 'Gym Dumbbell Pair',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'weights', 'workout', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front dumbbell ergonomic grip center for hand or strap attachment',
    slot_2: 'Rear dumbbell ergonomic grip center for hand or strap attachment',
    top_stack: 'Upper center clearance plane for small gym accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_rubber_chrome',
      options: ['pro_rubber_chrome', 'olympic_iron_brass', 'neon_studio_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightClass: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.10
    },
    headShape: {
      type: 'select',
      group: 'structure',
      default: 'hex_rubber',
      options: ['hex_rubber', 'round_urethane']
    },
    hasFloorCradle: {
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
      label: 'Pro Hex Rubber Pair',
      values: { colorway: 'pro_rubber_chrome', accentColor: '', weightClass: 1.0, headShape: 'hex_rubber', hasFloorCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Studio Urethane',
      values: { colorway: 'neon_studio_matte', accentColor: '', weightClass: 0.75, headShape: 'round_urethane', hasFloorCradle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Olympic Set',
      values: { colorway: 'olympic_iron_brass', accentColor: '', weightClass: 1.35, headShape: 'hex_rubber', hasFloorCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Studio LED Pair',
      values: { colorway: 'neon_studio_matte', accentColor: '#00E5FF', weightClass: 1.15, headShape: 'round_urethane', hasFloorCradle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Floor-Only Iron Pair',
      values: { colorway: 'olympic_iron_brass', accentColor: '#FF9E2C', weightClass: 1.05, headShape: 'hex_rubber', hasFloorCradle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'gym_kettlebell_set',
    'dumbbell_storage_rack',
    'gym_power_squat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_rubber_chrome', 'olympic_iron_brass', 'neon_studio_matte'], 'pro_rubber_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightClass = clamp(options.weightClass, 0.75, 1.35, 1.0);
  const headShape = pick(options.headShape, ['hex_rubber', 'round_urethane'], 'hex_rubber');
  const hasFloorCradle = options.hasFloorCradle !== undefined ? Boolean(options.hasFloorCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightClass, headShape, hasFloorCradle, nightMode, scale: scaleVal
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
    pro_rubber_chrome:  { rubber: '#2B3038', frame: '#3C434E', chrome: '#C8D3DE', knurl: '#AEB9C5', trim: '#C93B4B', glow: '#FF4B5C', matBase: '#23272E' },
    olympic_iron_brass: { rubber: '#333840', frame: '#454C56', chrome: '#D4A24C', knurl: '#B8893A', trim: '#E6B84C', glow: '#FF9E2C', matBase: '#292C32' },
    neon_studio_matte:  { rubber: '#262B36', frame: '#353C4B', chrome: '#B8C4D0', knurl: '#92A0B0', trim: '#2F6FD6', glow: '#00E5FF', matBase: '#1E222B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_rubber_chrome;
  const accentHex = resolveHex(accentColor, pal.trim);
  const glowHex = resolveHex(accentColor, pal.glow);
  const weightKg = Math.round(weightClass * 20);

  const S = scaleVal;
  const rHead = 0.088 * weightClass * S;
  const rFlat = rHead * Math.cos(Math.PI / 6);
  const headBotDist = headShape === 'hex_rubber' ? rFlat : rHead;
  const headThick = 0.072 * (0.82 + 0.18 * weightClass) * S;
  const headBevel = 0.008 * S;
  const handleLen = 0.148 * S;
  const rGrip = 0.0175 * S;
  const rGripMid = 0.0205 * S;
  const rCollar = 0.029 * S;
  const collarLen = 0.016 * S;
  const headCenterX = handleLen * 0.5 + headThick * 0.5;
  const rCap = rFlat * 0.62;
  const capThick = 0.008 * S;

  const matH = hasFloorCradle ? 0.022 * S : 0;
  const saddleLift = hasFloorCradle ? 0.018 * S : 0;
  const restY = matH + saddleLift;
  const handleCenterY = restY + headBotDist;

  const rowHalfZ = Math.max(0.115 * S, rHead + 0.028 * S);
  const rearYaw = hasFloorCradle ? 0 : 0.22;
  const rearOffsetX = hasFloorCradle ? 0 : 0.018 * S;
  const matW = (headCenterX + headThick * 0.5) * 2 + 0.14 * S;
  const matD = rowHalfZ * 2 + rHead * 2 + 0.11 * S;

  const L = strictLayout({
    S, rHead, rFlat, headBotDist, headThick, headBevel,
    handleLen, rGrip, rGripMid, rCollar, collarLen, headCenterX,
    rCap, capThick, matH, saddleLift, restY, handleCenterY,
    rowHalfZ, rearYaw, rearOffsetX, matW, matD
  });

  const matRubber = makeMat('mat_db_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matMatBase = makeMat('mat_db_floor_mat', 'primary_surface', {
    color: pal.matBase,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_db_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microKind: 'metal'
  });
  const matChrome = makeMat('mat_db_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matKnurl = makeMat('mat_db_knurl', 'metal_hardware', {
    color: pal.knurl,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_db_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.34,
    metalness: 0.32,
    hdrMetalness: 0.55
  });
  const matGlow = makeMat('mat_db_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_rubber_chrome;
    const aHex = rHex(applied.accentColor, p.trim);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_db_rubber) matByName.mat_db_rubber.color.set(p.rubber);
    if (matByName.mat_db_floor_mat) matByName.mat_db_floor_mat.color.set(p.matBase);
    if (matByName.mat_db_frame) matByName.mat_db_frame.color.set(p.frame);
    if (matByName.mat_db_chrome) matByName.mat_db_chrome.color.set(p.chrome);
    if (matByName.mat_db_knurl) matByName.mat_db_knurl.color.set(p.knurl);
    if (matByName.mat_db_accent) matByName.mat_db_accent.color.set(aHex);
    if (matByName.mat_db_glow) {
      matByName.mat_db_glow.color.set(gHex);
      setDayEmissive(matByName.mat_db_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_db_glow, gHex, 1.40);
    }
  });

  const matWeightDecal = makeCanvasDecal('mat_db_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${weightKg}`, cx, cy - 14, w * 0.68);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('KG PRO', cx, cy + 44, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });

  const makeHexPts = (rad) => {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const handleHalf = L.handleLen * 0.5 + 0.012 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleHalf],
    [L.rGrip * 0.96, -handleHalf],
    [L.rGrip, -L.handleLen * 0.36],
    [L.rGripMid, 0],
    [L.rGrip, L.handleLen * 0.36],
    [L.rGrip * 0.96, handleHalf],
    [0, handleHalf]
  ], 14);

  const knurlHalf = L.handleLen * 0.32;
  const knurlGeo = makeLatheProfile([
    [0, -knurlHalf],
    [L.rGrip + 0.0014 * S, -knurlHalf],
    [L.rGripMid + 0.0016 * S, 0],
    [L.rGrip + 0.0014 * S, knurlHalf],
    [0, knurlHalf]
  ], 14);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.86, 0],
    [L.rCollar, L.collarLen * 0.35],
    [L.rCollar, L.collarLen * 0.78],
    [L.rCollar * 0.90, L.collarLen],
    [0, L.collarLen]
  ], 14));

  const ringGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar + 0.0028 * S, 0],
    [L.rCollar + 0.0034 * S, 0.004 * S],
    [L.rCollar + 0.0028 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);

  const headInnerDepth = Math.max(0.014 * S, L.headThick - 2 * L.headBevel);
  const headGeo = headShape === 'hex_rubber'
    ? bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rHead), headInnerDepth, L.headBevel, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
      }))
    : bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.headThick * 0.5],
        [L.rHead * 0.84, -L.headThick * 0.5],
        [L.rHead * 0.98, -L.headThick * 0.36],
        [L.rHead, -L.headThick * 0.14],
        [L.rHead, L.headThick * 0.14],
        [L.rHead * 0.98, L.headThick * 0.36],
        [L.rHead * 0.84, L.headThick * 0.5],
        [0, L.headThick * 0.5]
      ], 18));

  const trimBandGeo = headShape === 'hex_rubber'
    ? bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rHead * 0.88), 0.006 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 1
      }))
    : bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S],
        [L.rHead * 0.88, -0.004 * S],
        [L.rHead * 0.90, 0],
        [L.rHead * 0.88, 0.004 * S],
        [0, 0.004 * S]
      ], 18));

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.capThick * 0.5],
    [L.rCap, -L.capThick * 0.5],
    [L.rCap * 0.95, L.capThick * 0.5],
    [0, L.capThick * 0.5]
  ], 16));

  const buildSingleDumbbell = (idx, posXYZ, yawRad) => {
    const dbGroup = makeGroup(`dumbbell_${idx}_group`);

    const handleMesh = markNamedPart(makeMesh(`dumbbell_${idx}_handle`, handleGeo, matChrome));
    handleMesh.rotation.z = -Math.PI * 0.5;
    dbGroup.add(handleMesh);

    const knurlMesh = makeMesh(`dumbbell_${idx}_grip_knurl`, knurlGeo, matKnurl);
    knurlMesh.rotation.z = -Math.PI * 0.5;
    dbGroup.add(knurlMesh);

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';

      const collarMesh = makeMesh(`dumbbell_${idx}_collar_${side}`, collarGeo, matChrome);
      collarMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      collarMesh.position.set(sgn * (L.handleLen * 0.5 - L.collarLen * 0.82), 0, 0);
      dbGroup.add(collarMesh);

      const ringMesh = makeMesh(`dumbbell_${idx}_ring_${side}`, ringGeo, matAccent);
      ringMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      ringMesh.position.set(sgn * (L.handleLen * 0.5 - L.collarLen * 0.55), 0, 0);
      dbGroup.add(ringMesh);

      const headMesh = markNamedPart(makeMesh(`dumbbell_${idx}_head_${side}`, headGeo, matRubber));
      if (headShape === 'round_urethane') headMesh.rotation.z = -Math.PI * 0.5;
      headMesh.position.set(sgn * L.headCenterX, 0, 0);
      dbGroup.add(headMesh);

      const trimMesh = makeMesh(`dumbbell_${idx}_trim_${side}`, trimBandGeo, matFrame);
      if (headShape === 'round_urethane') trimMesh.rotation.z = -Math.PI * 0.5;
      trimMesh.position.set(sgn * (L.headCenterX + L.headThick * 0.5 - 0.001 * S), 0, 0);
      dbGroup.add(trimMesh);

      const capMesh = makeMesh(`dumbbell_${idx}_cap_${side}`, capGeo, matChrome);
      capMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      capMesh.position.set(sgn * (L.headCenterX + L.headThick * 0.5 + L.capThick * 0.36), 0, 0);
      dbGroup.add(capMesh);

      const decalDiam = L.rCap * 1.62;
      mountSurfaceDecal(`dumbbell_${idx}_weight_decal_${side}`, capMesh, matWeightDecal, [decalDiam, decalDiam], {
        face: sgn > 0 ? '+x' : '-x',
        shape: 'circle',
        surfaceOffset: 0.0038 * S,
        parent: dbGroup
      });
    }

    dbGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    dbGroup.rotation.y = yawRad;
    animGroup.add(dbGroup);
    return dbGroup;
  };

  buildSingleDumbbell(1, [0, L.handleCenterY, L.rowHalfZ], 0);
  buildSingleDumbbell(2, [L.rearOffsetX, L.handleCenterY, -L.rowHalfZ], L.rearYaw);

  handleGeo.dispose();
  knurlGeo.dispose();
  collarGeo.dispose();
  ringGeo.dispose();
  headGeo.dispose();
  trimBandGeo.dispose();
  capGeo.dispose();

  if (hasFloorCradle) {
    const floorMatMesh = markNamedPart(makeMesh(
      'cradle_rubber_mat',
      makeRecessedPanel(L.matW, L.matH, L.matD, 0.022 * S, 0.006 * S, 0.005 * S, { upAxis: '+y' }),
      matMatBase
    ));
    floorMatMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(floorMatMesh);

    const railLen = L.rowHalfZ * 2 + L.rHead * 1.45;
    const railH = L.saddleLift * 0.78;
    const railW = L.headThick * 0.88;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, railLen, 0.005 * S, 2, 2.5));
    const saddleSpan = Math.min(L.rHead * 1.35, L.rowHalfZ * 1.55);
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-saddleSpan * 0.5, 0],
      [-saddleSpan * 0.5, L.saddleLift + 0.026 * S],
      [-saddleSpan * 0.34, L.saddleLift + 0.026 * S],
      [-saddleSpan * 0.24, L.saddleLift * 0.94],
      [saddleSpan * 0.24, L.saddleLift * 0.94],
      [saddleSpan * 0.34, L.saddleLift + 0.026 * S],
      [saddleSpan * 0.5, L.saddleLift + 0.026 * S],
      [saddleSpan * 0.5, 0]
    ], L.headThick * 0.74, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const rx = sx * L.headCenterX;
      const rail = markNamedPart(makeMesh(`cradle_rail_${side}`, railGeo, matFrame));
      rail.position.set(rx, L.matH + railH * 0.5 - 0.003 * S, 0);
      animGroup.add(rail);

      for (const [rIdx, rz] of [[1, L.rowHalfZ], [2, -L.rowHalfZ]]) {
        const saddle = makeMesh(`cradle_saddle_${side}_${rIdx}`, saddleGeo, matRubber);
        saddle.position.set(rx, L.matH - 0.002 * S, rz);
        animGroup.add(saddle);
      }
    }
    railGeo.dispose();
    saddleGeo.dispose();

    const tieBarZ = L.rowHalfZ + L.rHead * 0.62;
    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'front' : 'rear';
      makeStrutBetween(
        `cradle_tiebar_${endTag}`,
        [-L.headCenterX, L.matH + railH * 0.5, sz * tieBarZ],
        [L.headCenterX, L.matH + railH * 0.5, sz * tieBarZ],
        0.011 * S,
        matFrame,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.012 * S), 0.008 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const bumperGeo = makeRoundedBox(0.042 * S, L.matH + 0.004 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * (L.matW * 0.5 - 0.032 * S);
        const bz = sz * (L.matD * 0.5 - 0.032 * S);
        const bumper = makeMesh(`cradle_corner_pad_${cTag}`, bumperGeo, matFrame);
        bumper.position.set(bx, (L.matH + 0.004 * S) * 0.5, bz);
        const bolt = makeMesh(`cradle_corner_bolt_${cTag}`, boltGeo, matChrome);
        bolt.position.set(bx, L.matH + 0.006 * S, bz);
        animGroup.add(bumper, bolt);
      }
    }
    boltGeo.dispose();
    bumperGeo.dispose();

    const ledStrip = markNamedPart(makeMesh(
      'cradle_status_led',
      makeRoundedBox(L.handleLen * 0.88, 0.007 * S, 0.009 * S, 0.0025 * S, 1, 2.6),
      matGlow,
      false
    ));
    ledStrip.position.set(0, L.matH + 0.004 * S, L.matD * 0.5 - 0.016 * S);
    animGroup.add(ledStrip);

    const plaqueFrame = makeMesh(
      'cradle_spec_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
      matChrome
    );
    mountOnBounds(plaqueFrame, floorMatMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_db_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B2028';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`PRO SERIES ${weightKg}KG`, w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.25 });

    mountSurfaceDecal('cradle_plaque_label', plaqueFrame, matPlaqueDecal, [0.104 * S, 0.012 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  addSocket('slot_1', animGroup, [0, L.handleCenterY, L.rowHalfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rearOffsetX, L.handleCenterY, -L.rowHalfZ], [0, L.rearYaw, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.handleCenterY + L.headBotDist, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gym_dumbbell_pair',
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