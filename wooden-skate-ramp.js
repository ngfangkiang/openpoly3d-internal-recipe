// Asset: wooden_skate_ramp | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Quarter-pipe wooden skate ramp with birch transition, steel coping, rear timber bracing, and optional safety rail.
// Static diorama prop with analytical slope OBB collider, side snap sockets, and localized night-session LED accents.

export const meta = {
  id: 'wooden_skate_ramp',
  name: 'Wooden Skate Ramp',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'skate_obstacle', 'modular_side_snap', 'customizable_colorway'],
  sceneTags: ['skate', 'ramp', 'quarter_pipe', 'wood', 'street', 'park', 'obstacle', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level entry threshold at the base of the ramp transition',
    top_stack: 'Top rear platform deck center for skater drop-in or prop placement',
    snap_left: 'Left side flush alignment point for chaining wider skate ramps',
    snap_right: 'Right side flush alignment point for chaining wider skate ramps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_street',
      options: ['birch_street', 'redwood_park', 'neon_indoor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.50,
      max: 3.00,
      step: 0.10
    },
    rampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.75,
      max: 1.50,
      step: 0.05
    },
    hasSafetyRail: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Birch Street Quarter Pipe',
      values: { colorway: 'birch_street', accentColor: '', rampWidth: 2.20, rampHeight: 1.10, hasSafetyRail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Backyard Mini Launch',
      values: { colorway: 'birch_street', accentColor: '', rampWidth: 1.50, rampHeight: 0.75, hasSafetyRail: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Pro Redwood Half-Pipe Bank',
      values: { colorway: 'redwood_park', accentColor: '', rampWidth: 3.00, rampHeight: 1.50, hasSafetyRail: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night-Session Ramp',
      values: { colorway: 'neon_indoor', accentColor: '#00E5FF', rampWidth: 2.30, rampHeight: 1.15, hasSafetyRail: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Street Plaza Bank',
      values: { colorway: 'redwood_park', accentColor: '#FF9E2C', rampWidth: 2.60, rampHeight: 0.90, hasSafetyRail: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_skate_grind_rail',
    'wooden_skate_funbox',
    'skatepark_concrete_ledge',
    'retro_wooden_skateboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_street', 'redwood_park', 'neon_indoor'], 'birch_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampWidth = clamp(options.rampWidth, 1.50, 3.00, 2.20);
  const rampHeight = clamp(options.rampHeight, 0.75, 1.50, 1.10);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rampWidth, rampHeight, hasSafetyRail, nightMode, scale: scaleVal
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
    birch_street: { plywood: '#D8B27C', timber: '#8D5E34', side: '#B37A48', steel: '#BCC7D4', iron: '#3A414A', grip: '#2C3138', accent: '#FF6B35' },
    redwood_park: { plywood: '#C48A54', timber: '#6E3F24', side: '#8E4D2D', steel: '#B4BFC9', iron: '#363230', grip: '#2A2826', accent: '#FF9E2C' },
    neon_indoor:  { plywood: '#C8A986', timber: '#4B5260', side: '#3B4252', steel: '#C4D0DC', iron: '#2A2F38', grip: '#22262E', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_street;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const W = rampWidth * S;
  const halfW = W * 0.5;
  const H = rampHeight * S;
  const deckD = 0.56 * S;
  const transD = Math.max(1.25 * S, H * 1.48);
  const D = deckD + transD;
  const halfD = D * 0.5;
  const zFront = halfD;
  const zRear = -halfD;
  const zLip = zRear + deckD;
  const sillH = 0.068 * S;
  const cheekThick = 0.056 * S;
  const innerW = W - cheekThick * 2;
  const plyThick = 0.044 * S;
  const toeH = 0.026 * S;
  const deckPlankH = 0.034 * S;
  const rCoping = 0.034 * S;
  const rRail = 0.022 * S;
  const railH = 0.78 * S;
  const maxAngle = Math.PI * 0.45;

  const L = strictLayout({
    S, W, halfW, H, D, halfD, deckD, transD, zFront, zRear, zLip,
    sillH, cheekThick, innerW, plyThick, toeH, deckPlankH, rCoping, rRail, railH, maxAngle,
    hasSafetyRail
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matPlywood = makeMat('mat_ramp_plywood', 'wood_natural', {
    color: pal.plywood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matTimber = makeMat('mat_ramp_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matSide = makeMat('mat_ramp_side', 'primary_surface', {
    color: pal.side, roughness: 0.64, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matGrip = makeMat('mat_ramp_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
  });
  const matLed = makeMat('mat_ramp_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_street;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ramp_plywood) matByName.mat_ramp_plywood.color.set(p.plywood);
    if (matByName.mat_ramp_timber) matByName.mat_ramp_timber.color.set(p.timber);
    if (matByName.mat_ramp_side) matByName.mat_ramp_side.color.set(p.side);
    if (matByName.mat_ramp_grip) matByName.mat_ramp_grip.color.set(p.grip);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
    if (matByName.mat_ramp_led) {
      matByName.mat_ramp_led.color.set(aHex);
      setDayEmissive(matByName.mat_ramp_led, aHex, 0.12);
      setNightEmissive(matByName.mat_ramp_led, aHex, 1.45);
    }
  });

  const sMax = Math.sin(L.maxAngle);
  const cMax = 1 - Math.cos(L.maxAngle);
  const evalCurve = (t) => {
    const ang = t * L.maxAngle;
    const z = L.zFront - L.transD * (Math.sin(ang) / sMax);
    const y = L.toeH + (L.H - L.toeH) * ((1 - Math.cos(ang)) / cMax);
    const dz = -L.transD * (Math.cos(ang) / sMax);
    const dy = (L.H - L.toeH) * (Math.sin(ang) / cMax);
    const invLen = 1 / Math.max(1e-5, Math.hypot(dz, dy));
    const tz = dz * invLen;
    const ty = dy * invLen;
    return { z, y, outZ: ty, outY: -tz, inZ: -ty, inY: tz };
  };

  // 1. Ground Sill Runners (flush on y = 0)
  const sideSillGeo = makeRoundedBox(0.072 * S, L.sillH, L.D - 0.08 * S, 0.010 * S, 2, smoothVal);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sill = markNamedPart(makeMesh(`ramp_sill_${tag}`, sideSillGeo, matTimber));
    sill.position.set(sx * (L.halfW - L.cheekThick - 0.028 * S), L.sillH * 0.5, -0.02 * S);
    animGroup.add(sill);
  }
  sideSillGeo.dispose();

  const crossSillGeo = makeRoundedBox(L.innerW - 0.04 * S, L.sillH * 0.92, 0.076 * S, 0.010 * S, 2, smoothVal);
  const rearSill = markNamedPart(makeMesh('ramp_sill_rear', crossSillGeo, matTimber));
  rearSill.position.set(0, L.sillH * 0.46, L.zRear + 0.056 * S);
  animGroup.add(rearSill);

  const midSill = makeMesh('ramp_sill_mid', crossSillGeo, matTimber);
  midSill.position.set(0, L.sillH * 0.46, L.zLip + 0.24 * S);
  animGroup.add(midSill);
  crossSillGeo.dispose();

  // 2. Outer Side Cheek Panels (quarter-pipe silhouette)
  const cheekPts = [[L.zFront - 0.015 * S, 0], [L.zFront - 0.015 * S, L.toeH]];
  const curveSteps = 14;
  for (let i = 1; i <= curveSteps; i++) {
    const pt = evalCurve(i / curveSteps);
    cheekPts.push([pt.z - 0.008 * S, Math.max(0.01 * S, pt.y - 0.008 * S)]);
  }
  cheekPts.push([L.zRear, L.H], [L.zRear, 0]);

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`ramp_cheek_${tag}`, cheekGeo, matSide));
    cheek.position.set(sx * (L.halfW - L.cheekThick * 0.5), 0, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 3. Curved Birch Plywood Riding Surface Shell (stepped proud of cheeks to prevent Z-fighting)
  const ridePts = [];
  for (let i = 0; i <= curveSteps; i++) {
    const pt = evalCurve(i / curveSteps);
    ridePts.push([pt.z, pt.y]);
  }
  for (let i = curveSteps; i >= 0; i--) {
    const pt = evalCurve(i / curveSteps);
    const uz = Math.max(L.zRear + 0.03 * S, pt.z + pt.inZ * L.plyThick);
    const uy = Math.max(0.006 * S, pt.y + pt.inY * L.plyThick);
    ridePts.push([uz, uy]);
  }
  const rideGeo = makeBeveledExtrude(ridePts, L.innerW + 0.022 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  });
  const rideMesh = markNamedPart(makeMesh('ramp_riding_surface', rideGeo, matPlywood));
  animGroup.add(rideMesh);
  rideGeo.dispose();

  // 4. Steel Entry Toe Plate & Domed Rivets
  const toePts = [];
  const toeSteps = 6;
  for (let i = 0; i <= toeSteps; i++) {
    const pt = evalCurve((i / toeSteps) * 0.18);
    toePts.push([pt.z + pt.outZ * 0.008 * S, pt.y + pt.outY * 0.008 * S]);
  }
  for (let i = toeSteps; i >= 0; i--) {
    const pt = evalCurve((i / toeSteps) * 0.18);
    toePts.push([pt.z - pt.outZ * 0.003 * S, Math.max(0.004 * S, pt.y - pt.outY * 0.003 * S)]);
  }
  toePts.push([L.zFront + 0.036 * S, 0.004 * S], [L.zFront + 0.036 * S, 0.011 * S]);

  const toeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toePts, L.innerW - 0.016 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const toePlate = markNamedPart(makeMesh('ramp_toe_plate', toeGeo, matSteel));
  animGroup.add(toePlate);
  toeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const toeRivetPt = evalCurve(0.15);
  const rivetCount = Math.max(5, Math.round(L.innerW / (0.36 * S)));
  for (let i = 0; i < rivetCount; i++) {
    const frac = rivetCount > 1 ? i / (rivetCount - 1) : 0.5;
    const rx = (frac - 0.5) * (L.innerW - 0.18 * S);
    const rv = makeMesh(`ramp_toe_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(rx, toeRivetPt.y + toeRivetPt.outY * 0.010 * S, toeRivetPt.z + toeRivetPt.outZ * 0.010 * S);
    animGroup.add(rv);
  }

  // 5. Steel Coping Pipe & Side End-Collar Brackets
  const copingLen = L.W + 0.048 * S;
  const copingHalf = copingLen * 0.5;
  const copingProfile = [
    [0, -copingHalf],
    [L.rCoping * 0.85, -copingHalf],
    [L.rCoping, -copingHalf + 0.012 * S],
    [L.rCoping, copingHalf - 0.012 * S],
    [L.rCoping * 0.85, copingHalf],
    [0, copingHalf]
  ];
  const copingGeo = bakeConvexEdgeHighlight(makeLatheProfile(copingProfile, 16));
  const copingMesh = markNamedPart(makeMesh('ramp_coping_pipe', copingGeo, matSteel));
  copingMesh.rotation.z = -Math.PI * 0.5;
  copingMesh.position.set(0, L.H + L.rCoping * 0.52, L.zLip - L.rCoping * 0.15);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.rCoping * 2.55, L.rCoping * 2.55, 0.010 * S, 2, smoothVal));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`ramp_coping_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sx * (L.halfW - 0.012 * S), L.H + L.rCoping * 0.36, L.zLip - L.rCoping * 0.15);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 6. Top Platform Deck Planks & Anti-Slip Grip Strip
  const plankCount = 4;
  const deckSpanZ = L.deckD - L.rCoping * 1.45 - 0.02 * S;
  const plankD = deckSpanZ / plankCount - 0.009 * S;
  const plankGeo = makeRoundedBox(L.W + 0.024 * S, L.deckPlankH, plankD, 0.008 * S, 2, smoothVal);
  for (let i = 0; i < plankCount; i++) {
    const pz = L.zRear + 0.018 * S + (i + 0.5) * (deckSpanZ / plankCount);
    const plank = markNamedPart(makeMesh(`ramp_deck_plank_${i + 1}`, plankGeo, matPlywood));
    plank.position.set(0, L.H + L.deckPlankH * 0.5, pz);
    plank.rotation.z = (rand() - 0.5) * 0.008;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const gripGeo = makeRoundedBox(L.W - 0.14 * S, 0.010 * S, 0.11 * S, 0.004 * S, 1, 2.5);
  const gripStrip = markNamedPart(makeMesh('ramp_deck_grip', gripGeo, matGrip));
  gripStrip.position.set(0, L.H + L.deckPlankH + 0.003 * S, L.zLip - L.rCoping * 1.4 - 0.095 * S);
  animGroup.add(gripStrip);
  gripGeo.dispose();

  // 7. Exposed Rear Timber Framing, Under-Curve Stringers & Diagonal X-Bracing (back_34 detail)
  const postW = 0.076 * S;
  const postH = L.H - L.sillH + 0.018 * S;
  const rearPostGeo = makeRoundedBox(postW, postH, postW, 0.010 * S, 2, smoothVal);
  const rearPostZ = L.zRear + postW * 0.65;
  for (const [tag, px] of [['l', L.halfW - L.cheekThick - postW * 0.55], ['c', 0], ['r', -(L.halfW - L.cheekThick - postW * 0.55)]]) {
    const post = markNamedPart(makeMesh(`ramp_rear_post_${tag}`, rearPostGeo, matTimber));
    post.position.set(px, L.sillH + postH * 0.5 - 0.008 * S, rearPostZ);
    animGroup.add(post);
  }
  rearPostGeo.dispose();

  const stringerGeo = makeRoundedBox(L.innerW + 0.014 * S, 0.064 * S, 0.056 * S, 0.008 * S, 2, smoothVal);
  const stringerSpecs = [
    [1, 0.88, L.zRear + 0.08 * S],
    [2, 0.62, L.zLip - 0.04 * S],
    [3, 0.34, evalCurve(0.45).z - 0.065 * S]
  ];
  for (const [idx, yFrac, sz] of stringerSpecs) {
    const st = makeMesh(`ramp_stringer_${idx}`, stringerGeo, matTimber);
    st.position.set(0, L.H * yFrac, sz);
    animGroup.add(st);
  }
  stringerGeo.dispose();

  const braceX = L.halfW - L.cheekThick - postW * 0.55;
  const braceBotY = L.sillH + 0.03 * S;
  const braceTopY = L.H - 0.06 * S;
  makeStrutBetween('ramp_rear_brace_1', [-braceX, braceBotY, rearPostZ - 0.014 * S], [braceX, braceTopY, rearPostZ - 0.014 * S], 0.026 * S, matTimber, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('ramp_rear_brace_2', [braceX, braceBotY, rearPostZ + 0.014 * S], [-braceX, braceTopY, rearPostZ + 0.014 * S], 0.026 * S, matTimber, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const [idx, bx, by] of [
    [1, braceX, L.sillH + 0.04 * S],
    [2, -braceX, L.sillH + 0.04 * S],
    [3, braceX, L.H - 0.055 * S],
    [4, -braceX, L.H - 0.055 * S]
  ]) {
    const br = makeMesh(`ramp_rear_bracket_${idx}`, bracketGeo, matIron);
    br.position.set(bx, by, L.zRear + 0.014 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  // 8. Side Graphic Plaques, Bolts & Skate Park Decals
  const plaqueW = Math.min(0.68 * S, L.deckD * 1.15);
  const plaqueH = Math.min(0.42 * S, L.H * 0.44);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, plaqueH, plaqueW, 0.008 * S, 2, smoothVal));
  const plaqueY = L.H * 0.48;
  const plaqueZ = L.zRear + L.deckD * 0.68;

  const matSkateDecal = makeCanvasDecal('mat_ramp_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SKATE', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PARK // 01', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 160, roughness: 0.44, metalness: 0.08 });

  for (const [tag, sx, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const plaque = markNamedPart(makeMesh(`ramp_side_plaque_${tag}`, plaqueGeo, matTimber));
    plaque.position.set(sx * (L.halfW + 0.002 * S), plaqueY, plaqueZ);
    animGroup.add(plaque);

    mountSurfaceDecal(`ramp_side_decal_${tag}`, plaque, matSkateDecal, [plaqueW * 0.86, plaqueH * 0.82], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [bi, by, bz] of [
      [1, plaqueH * 0.36, plaqueW * 0.40],
      [2, plaqueH * 0.36, -plaqueW * 0.40],
      [3, -plaqueH * 0.36, plaqueW * 0.40],
      [4, -plaqueH * 0.36, -plaqueW * 0.40]
    ]) {
      const bolt = makeMesh(`ramp_plaque_bolt_${tag}_${bi}`, rivetGeo, matIron);
      bolt.position.set(sx * (L.halfW + 0.011 * S), plaqueY + by, plaqueZ + bz);
      animGroup.add(bolt);
    }
  }
  plaqueGeo.dispose();
  rivetGeo.dispose();

  // 9. Localized Under-Coping & Rear Corner Night-Session LED Accents (<= 10% budget)
  const ledStripGeo = makeRoundedBox(L.innerW * 0.78, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5);
  const copingLed = markNamedPart(makeMesh('ramp_coping_led', ledStripGeo, matLed, false));
  copingLed.position.set(0, L.H - 0.016 * S, L.zLip + 0.008 * S);
  animGroup.add(copingLed);
  ledStripGeo.dispose();

  const markerLedGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const marker = makeMesh(`ramp_rear_led_${tag}`, markerLedGeo, matLed, false);
    marker.position.set(sx * (L.halfW - 0.09 * S), L.H + L.deckPlankH * 0.5, L.zRear - 0.004 * S);
    animGroup.add(marker);
  }
  markerLedGeo.dispose();

  // 10. Optional Rear Safety Guardrail (structure knob)
  if (L.hasSafetyRail) {
    const railBaseY = L.H + L.deckPlankH;
    const railZ = L.zRear + 0.055 * S;
    const railSpanHalf = L.halfW - 0.08 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.086 * S, 0.006 * S, 1, 2.6));
    const postLathe = makeLatheProfile([
      [0, 0],
      [L.rRail * 1.15, 0],
      [L.rRail, 0.025 * S],
      [L.rRail, L.railH],
      [0, L.railH]
    ], 12);

    const postXs = [-railSpanHalf, 0, railSpanHalf];
    for (const [idx, px] of postXs.entries()) {
      const fl = makeMesh(`ramp_rail_flange_${idx + 1}`, flangeGeo, matIron);
      fl.position.set(px, railBaseY + 0.006 * S, railZ);
      animGroup.add(fl);

      const post = markNamedPart(makeMesh(`ramp_rail_post_${idx + 1}`, postLathe, matSteel));
      post.position.set(px, railBaseY + 0.006 * S, railZ);
      animGroup.add(post);
    }
    flangeGeo.dispose();
    postLathe.dispose();

    const topBarPts = [
      [-railSpanHalf, railBaseY + L.railH * 0.72, railZ + 0.14 * S],
      [-railSpanHalf, railBaseY + L.railH, railZ + 0.05 * S],
      [-railSpanHalf, railBaseY + L.railH, railZ],
      [0, railBaseY + L.railH, railZ],
      [railSpanHalf, railBaseY + L.railH, railZ],
      [railSpanHalf, railBaseY + L.railH, railZ + 0.05 * S],
      [railSpanHalf, railBaseY + L.railH * 0.72, railZ + 0.14 * S]
    ];
    const topBarGeo = makeTaperedTube(topBarPts, L.rRail * 1.08, 22, 10, { capEnds: true });
    const topBar = markNamedPart(makeMesh('ramp_rail_top', topBarGeo, matSteel));
    animGroup.add(topBar);
    topBarGeo.dispose();

    const midBarGeo = makeTaperedTube([
      [-railSpanHalf, railBaseY + L.railH * 0.50, railZ],
      [railSpanHalf, railBaseY + L.railH * 0.50, railZ]
    ], L.rRail * 0.85, 8, 10, { capEnds: true });
    const midBar = markNamedPart(makeMesh('ramp_rail_mid', midBarGeo, matSteel));
    animGroup.add(midBar);
    midBarGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Colliders (including angled OBB ramp slope)
  addSocket('front_entry', animGroup, [0, 0, L.zFront + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.H + L.deckPlankH, L.zRear + L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addSocket('snap_left', animGroup, [L.halfW, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.halfW, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addCollider({
    name: 'col_ramp_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.H * 0.5, L.zRear + L.deckD * 0.5],
    halfExtents: [L.halfW, L.H * 0.5 + L.deckPlankH * 0.5, L.deckD * 0.5],
    layer: 'prop'
  });

  const slopeDiag = Math.hypot(L.transD, L.H);
  const slopePitch = Math.atan2(L.H, L.transD);
  addCollider({
    name: 'col_ramp_slope',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.H * 0.36, L.zLip + L.transD * 0.52],
    rot: [slopePitch, 0, 0],
    halfExtents: [L.halfW, 0.14 * S, slopeDiag * 0.48],
    layer: 'prop'
  });

  if (L.hasSafetyRail) {
    addCollider({
      name: 'col_ramp_rail',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.H + L.deckPlankH + L.railH * 0.5, L.zRear + 0.06 * S],
      halfExtents: [L.halfW, L.railH * 0.5, 0.06 * S],
      layer: 'prop'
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