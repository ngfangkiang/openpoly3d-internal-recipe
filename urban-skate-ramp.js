// Asset: urban_skate_ramp | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Quarter-pipe urban skate ramp with steel coping, street graffiti cheeks, rear framing, and modular rail/hubba attachments.
// Coordinates: +Z front entry, +Y up, +X left, -X right, bottom-center grounded at y = 0.

export const meta = {
  id: 'urban_skate_ramp',
  name: 'Urban Skate Ramp',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'skate_obstacle', 'grind_coping', 'customizable_colorway'],
  sceneTags: ['urban', 'skatepark', 'ramp', 'quarter_pipe', 'street', 'graffiti', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rear deck platform for drop-in props, boombox, or pickup placement',
    slot_1: 'Left coping lip anchor for grind sparks or trick trail VFX',
    slot_2: 'Right coping lip anchor for grind sparks or trick trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'plywood_street',
      options: ['plywood_street', 'concrete_metro', 'neon_underground']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.6,
      step: 0.2
    },
    hasSafetyRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGrindBox: {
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
      label: 'Street Quarter Pipe',
      values: { colorway: 'plywood_street', accentColor: '', rampWidth: 2.6, hasSafetyRail: true, hasSideGrindBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Ramp',
      values: { colorway: 'concrete_metro', accentColor: '', rampWidth: 1.8, hasSafetyRail: false, hasSideGrindBox: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Vert Quarter Pipe',
      values: { colorway: 'plywood_street', accentColor: '#FF9E2C', rampWidth: 3.6, hasSafetyRail: true, hasSideGrindBox: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Underground Night Park',
      values: { colorway: 'neon_underground', accentColor: '#00E5FF', rampWidth: 2.8, hasSafetyRail: true, hasSideGrindBox: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Street Hubba Ledge Rig',
      values: { colorway: 'concrete_metro', accentColor: '#FF3B6B', rampWidth: 2.4, hasSafetyRail: false, hasSideGrindBox: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_grind_rail',
    'skatepark_funbox',
    'urban_traffic_cone',
    'boombox_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['plywood_street', 'concrete_metro', 'neon_underground'], 'plywood_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampWidth = clamp(options.rampWidth, 1.8, 3.6, 2.6);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const hasSideGrindBox = options.hasSideGrindBox !== undefined ? Boolean(options.hasSideGrindBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rampWidth, hasSafetyRail, hasSideGrindBox, nightMode, scale: scaleVal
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
    plywood_street: {
      surface: '#B98752',
      cheek: '#4A525E',
      frame: '#343A44',
      steel: '#B8C4D0',
      hubba: '#7A828E',
      cone: '#F26422',
      accent: '#FF9E2C'
    },
    concrete_metro: {
      surface: '#8C949E',
      cheek: '#59616B',
      frame: '#2E333B',
      steel: '#C4CED8',
      hubba: '#6B737E',
      cone: '#E8532A',
      accent: '#FF3B6B'
    },
    neon_underground: {
      surface: '#3B424E',
      cheek: '#262B34',
      frame: '#1C2028',
      steel: '#A8B6C6',
      hubba: '#363D48',
      cone: '#FF5A36',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.plywood_street;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const W = rampWidth * S;
  const H = 1.28 * S;
  const D = 2.12 * S;
  const zFront = D * 0.5;
  const zRear = -D * 0.5;
  const deckD = 0.68 * S;
  const zLip = zRear + deckD;
  const transD = D - deckD;
  const toeH = 0.032 * S;
  const sideThick = 0.092 * S;
  const coreW = W - sideThick * 1.85;
  const rCoping = 0.038 * S;
  const rTube = 0.022 * S;
  const railH = 0.88 * S;
  const hubbaW = 0.56 * S;
  const hubbaH = 0.44 * S;
  const hubbaD = 1.48 * S;

  const L = strictLayout({
    S, W, H, D, zFront, zRear, deckD, zLip, transD, toeH,
    sideThick, coreW, rCoping, rTube, railH, hubbaW, hubbaH, hubbaD
  });

  const surfaceMicro = colorway === 'plywood_street' ? 'wood' : 'stone';
  const matSurface = makeMat('mat_ramp_surface', colorway === 'plywood_street' ? 'wood_natural' : 'stone_mineral', {
    color: pal.surface,
    roughness: colorway === 'plywood_street' ? 0.74 : 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: surfaceMicro,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCheek = makeMat('mat_ramp_cheek', 'primary_surface', {
    color: pal.cheek,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_ramp_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.52,
    metalness: 0.24,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHubba = makeMat('mat_ramp_hubba', 'stone_mineral', {
    color: pal.hubba,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matCone = makeMat('mat_ramp_cone', 'cloth_accent', {
    color: pal.cone,
    roughness: 0.42,
    metalness: 0.04
  });
  const matWhite = makeMat('mat_ramp_stripe', 'secondary_trim', {
    color: '#EEF5FB',
    roughness: 0.46,
    metalness: 0.03
  });
  const matRubber = makeMat('mat_ramp_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_ramp_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.plywood_street;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ramp_surface) matByName.mat_ramp_surface.color.set(p.surface);
    if (matByName.mat_ramp_cheek) matByName.mat_ramp_cheek.color.set(p.cheek);
    if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_ramp_hubba) matByName.mat_ramp_hubba.color.set(p.hubba);
    if (matByName.mat_ramp_cone) matByName.mat_ramp_cone.color.set(p.cone);
    if (matByName.mat_ramp_emissive) {
      matByName.mat_ramp_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_ramp_emissive, aHex, 0.18);
      setNightEmissive(matByName.mat_ramp_emissive, aHex, 1.45);
    }
  });

  // Helper to build quarter-pipe 2D side profile (u = z, v = y)
  const arcMax = Math.PI * 0.45;
  const sinMax = Math.sin(arcMax);
  const cosDen = 1 - Math.cos(arcMax);
  const buildQuarterPipePts = (zBack, zTip, yTop, yToe, steps) => {
    const pts = [
      [zBack, 0],
      [zTip, 0],
      [zTip, yToe]
    ];
    const run = zTip - (zBack + L.deckD);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const a = t * arcMax;
      const u = zTip - run * (Math.sin(a) / sinMax);
      const v = yToe + (yTop - yToe) * ((1 - Math.cos(a)) / cosDen);
      pts.push([u, v]);
    }
    pts.push([zBack, yTop]);
    return pts;
  };

  // 1. Primary Quarter-Pipe Riding Surface Core
  const corePts = buildQuarterPipePts(L.zRear, L.zFront, L.H, L.toeH, 12);
  const coreGeo = makeBeveledExtrude(corePts, L.coreW, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  });
  const coreMesh = markNamedPart(makeMesh('ramp_transition_core', coreGeo, matSurface));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Sculpted Outer Cheek Walls (slightly proud of core to frame silhouette cleanly)
  const cheekPts = buildQuarterPipePts(L.zRear - 0.014 * S, L.zFront + 0.012 * S, L.H + 0.016 * S, L.toeH + 0.012 * S, 12);
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const cheekL = markNamedPart(makeMesh('ramp_cheek_l', cheekGeo, matCheek));
  cheekL.position.set(L.W * 0.5 - L.sideThick * 0.5, 0, 0);
  animGroup.add(cheekL);

  const cheekR = markNamedPart(makeMesh('ramp_cheek_r', cheekGeo, matCheek));
  cheekR.position.set(-(L.W * 0.5 - L.sideThick * 0.5), 0, 0);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  // 3. Tubular Steel Grind Coping & End Caps
  const copingY = L.H + L.rCoping * 0.28;
  const copingZ = L.zLip + L.rCoping * 0.24;
  const copingHalfX = L.W * 0.5 + 0.016 * S;
  const copingGeo = makeTaperedTube(
    [[-copingHalfX, copingY, copingZ], [copingHalfX, copingY, copingZ]],
    L.rCoping,
    12,
    14,
    { capEnds: true }
  );
  const copingMesh = markNamedPart(makeMesh('ramp_grind_coping', copingGeo, matSteel));
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.rCoping * 2.4, L.rCoping * 2.4, 0.008 * S, 2, 2.5));
  for (const [ci, cx] of [[1, -L.W * 0.34], [2, 0], [3, L.W * 0.34]]) {
    const collar = makeMesh(`coping_bracket_${ci}`, collarGeo, matFrame);
    collar.position.set(cx, copingY - 0.014 * S, copingZ - 0.012 * S);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 4. Galvanized Steel Front Entry Apron & Domed Rivets
  const apronW = L.coreW + 0.01 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW, 0.022 * S, 0.24 * S, 0.006 * S, 2, 2.5));
  const apronMesh = markNamedPart(makeMesh('ramp_entry_apron', apronGeo, matSteel));
  apronMesh.position.set(0, 0.011 * S, L.zFront + 0.06 * S);
  apronMesh.rotation.x = 0.06;
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const boltCount = Math.max(4, Math.round(rampWidth * 2));
  for (let i = 0; i < boltCount; i++) {
    const bx = -apronW * 0.44 + (apronW * 0.88 * i) / (boltCount - 1);
    const bolt = makeMesh(`apron_bolt_${i + 1}`, boltGeo, matFrame);
    bolt.position.set(bx, 0.024 * S, L.zFront + 0.08 * S);
    animGroup.add(bolt);
  }

  // 5. Top Deck Non-Slip Grip Plate & Side Trim Rails
  const gripGeo = makeRoundedBox(L.coreW - 0.04 * S, 0.016 * S, L.deckD - 0.08 * S, 0.005 * S, 2, 2.4);
  const gripMesh = markNamedPart(makeMesh('ramp_deck_grip', gripGeo, matRubber));
  gripMesh.position.set(0, L.H + 0.008 * S, L.zRear + L.deckD * 0.5);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Side LED Underglow / Accent Bars on Cheek Faces
  const ledGeo = makeRoundedBox(0.022 * S, 0.036 * S, L.D * 0.58, 0.006 * S, 2, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ledBar = makeMesh(`cheek_led_strip_${sideTag}`, ledGeo, matEmissive, false);
    ledBar.position.set(sx * (L.W * 0.5 + 0.008 * S), 0.14 * S, -0.14 * S);
    animGroup.add(ledBar);
  }
  ledGeo.dispose();

  // 6. Back-3/4 Architectural Framing, Cross-Bracing & Recessed Rear Gear Bay
  const postCount = rampWidth >= 3.0 ? 4 : 3;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.H + 0.01 * S, 0.072 * S, 0.010 * S, 2, 2.5));
  const postXs = [];
  for (let i = 0; i < postCount; i++) {
    const px = -L.coreW * 0.44 + (L.coreW * 0.88 * i) / (postCount - 1);
    postXs.push(px);
    const post = makeMesh(`rear_support_post_${i + 1}`, postGeo, matFrame);
    post.position.set(px, L.H * 0.5, L.zRear - 0.030 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.04 * S, 0.09 * S, 0.078 * S, 0.010 * S, 2, 2.5));
  const ledgerTop = markNamedPart(makeMesh('rear_top_ledger', ledgerGeo, matFrame));
  ledgerTop.position.set(0, L.H - 0.055 * S, L.zRear - 0.034 * S);
  animGroup.add(ledgerTop);
  ledgerGeo.dispose();

  // Diagonal Cross-Bracing Struts between rear posts
  for (let i = 0; i < postXs.length - 1; i++) {
    const xA = postXs[i];
    const xB = postXs[i + 1];
    const zBrace = L.zRear - 0.034 * S;
    makeStrutBetween(`rear_brace_a_${i + 1}`, [xA, 0.12 * S, zBrace], [xB, L.H - 0.12 * S, zBrace], 0.018 * S, matSteel, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`rear_brace_b_${i + 1}`, [xB, 0.12 * S, zBrace], [xA, L.H - 0.12 * S, zBrace], 0.018 * S, matSteel, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // Rear Recessed Stencil Sign Plate (protrudes cleanly from rear wall)
  const rearSignW = Math.min(0.92 * S, L.coreW * 0.42);
  const rearSignH = 0.34 * S;
  const rearSignGeo = makeRecessedPanel(rearSignW, rearSignH, 0.048 * S, 0.036 * S, 0.018 * S, 0.008 * S, { face: '-z' });
  const rearSignMesh = markNamedPart(makeMesh('rear_park_plaque', rearSignGeo, matFrame));
  rearSignMesh.position.set(0, L.H * 0.54, L.zRear - 0.046 * S);
  animGroup.add(rearSignMesh);
  rearSignGeo.dispose();

  // 7. Street Graffiti & Urban Stencil Decals
  const matGraffitiL = makeCanvasDecal('mat_graffiti_left', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(22, 26, 34, 0.82)';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 24, w - 28, h - 48, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.72);
    ctx2d.lineTo(w * 0.34, h * 0.24);
    ctx2d.lineTo(w * 0.42, h * 0.48);
    ctx2d.lineTo(w - 42, h * 0.32);
    ctx2d.lineTo(w * 0.54, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = '900 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.lineWidth = 12;
    ctx2d.strokeStyle = '#181C24';
    ctx2d.strokeText('SK8 PARK', w * 0.5, h * 0.46, w - 72);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('SK8 PARK', w * 0.5, h * 0.46, w - 72);
    ctx2d.font = '800 32px sans-serif';
    ctx2d.fillStyle = accentHex;
    ctx2d.fillText('DROP IN // ZONE 04', w * 0.5, h * 0.72, w - 80);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('graffiti_decal_l', cheekL, matGraffitiL, [0.88 * S, 0.44 * S], {
    face: '+x',
    offsetUV: [0.34 * S, -0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matGraffitiR = makeCanvasDecal('mat_graffiti_right', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(16, 20, w - 32, h - 40);
    ctx2d.fillStyle = '#F2B83B';
    for (let s = -4; s < 14; s++) {
      ctx2d.beginPath();
      ctx2d.moveTo(s * 48, 20);
      ctx2d.lineTo(s * 48 + 22, 20);
      ctx2d.lineTo(s * 48 - 10, 64);
      ctx2d.lineTo(s * 48 - 32, 64);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 26, w - 44, h - 52);
    ctx2d.font = '900 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('GRIND ZONE', w * 0.5, h * 0.54, w - 80);
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('HELMET RECOMMENDED', w * 0.5, h * 0.76, w - 80);
  }, { width: 512, height: 256, roughness: 0.50, metalness: 0.04 });

  mountSurfaceDecal('graffiti_decal_r', cheekR, matGraffitiR, [0.84 * S, 0.42 * S], {
    face: '-x',
    offsetUV: [-0.34 * S, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.font = '900 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillText('CITY SKATE', w * 0.5, h * 0.42, w - 60);
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillStyle = accentHex;
    ctx2d.fillText('QUARTER PIPE // 1.3M', w * 0.5, h * 0.72, w - 60);
  }, { width: 512, height: 192, roughness: 0.44, metalness: 0.08, transparent: false });

  mountSurfaceDecal('rear_plaque_decal', rearSignMesh, matRearStencil, [rearSignW - 0.09 * S, rearSignH - 0.09 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Structure Knob A: Safety Guardrail, Rear Access Ladder & Asymmetric Overhead Floodlight
  let railGroup = null;
  if (hasSafetyRail) {
    railGroup = makeGroup('safety_rail_assembly');
    animGroup.add(railGroup);

    const railHalfX = L.W * 0.5 - 0.055 * S;
    const railZ = L.zRear + 0.055 * S;
    const returnZ = L.zLip - 0.10 * S;
    const topBarY = L.H + L.railH;
    const midBarY = L.H + L.railH * 0.52;

    const topRailPts = [
      [-railHalfX, topBarY, returnZ],
      [-railHalfX, topBarY, railZ],
      [railHalfX, topBarY, railZ],
      [railHalfX, topBarY, returnZ]
    ];
    const topRailGeo = makeTaperedTube(topRailPts, L.rTube, 20, 10, { capEnds: true });
    railGroup.add(markNamedPart(makeMesh('safety_rail_top', topRailGeo, matSteel)));
    topRailGeo.dispose();

    const midRailPts = [
      [-railHalfX, midBarY, returnZ],
      [-railHalfX, midBarY, railZ],
      [railHalfX, midBarY, railZ],
      [railHalfX, midBarY, returnZ]
    ];
    const midRailGeo = makeTaperedTube(midRailPts, L.rTube * 0.78, 20, 8, { capEnds: true });
    railGroup.add(makeMesh('safety_rail_mid', midRailGeo, matSteel));
    midRailGeo.dispose();

    const stanchionXs = rampWidth >= 3.0
      ? [-railHalfX, -railHalfX * 0.34, railHalfX * 0.34, railHalfX]
      : [-railHalfX, 0, railHalfX];
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.5));

    for (const [si, sx] of stanchionXs.entries()) {
      makeStrutBetween(`rail_post_rear_${si + 1}`, [sx, L.H - 0.02 * S, railZ], [sx, topBarY, railZ], L.rTube * 0.92, matFrame, {
        embed: 0.015 * S, radialSeg: 10, parent: railGroup
      });
      const flange = makeMesh(`rail_flange_rear_${si + 1}`, flangeGeo, matFrame);
      flange.position.set(sx, L.H + 0.012 * S, railZ);
      railGroup.add(flange);
    }

    for (const [sideTag, sx] of [['l', railHalfX], ['r', -railHalfX]]) {
      makeStrutBetween(`rail_post_side_${sideTag}`, [sx, L.H - 0.02 * S, returnZ], [sx, topBarY, returnZ], L.rTube * 0.92, matFrame, {
        embed: 0.015 * S, radialSeg: 10, parent: railGroup
      });
      const flange = makeMesh(`rail_flange_side_${sideTag}`, flangeGeo, matFrame);
      flange.position.set(sx, L.H + 0.012 * S, returnZ);
      railGroup.add(flange);
    }
    flangeGeo.dispose();

    // Asymmetric Rear-Left Access Ladder (+X)
    const ladX = L.W * 0.30;
    const ladHalfW = 0.20 * S;
    const ladZBot = L.zRear - 0.16 * S;
    const ladZTop = L.zRear - 0.06 * S;
    for (const [ls, sgn] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(`ladder_rail_${ls}`, [ladX + sgn * ladHalfW, 0, ladZBot], [ladX + sgn * ladHalfW, L.H + 0.08 * S, ladZTop], 0.018 * S, matSteel, {
        embed: 0.012 * S, radialSeg: 8, parent: railGroup
      });
    }
    for (let r = 0; r < 4; r++) {
      const f = (r + 1) / 5;
      const ry = L.H * f;
      const rz = ladZBot + (ladZTop - ladZBot) * f;
      makeStrutBetween(`ladder_rung_${r + 1}`, [ladX - ladHalfW, ry, rz], [ladX + ladHalfW, ry, rz], 0.014 * S, matSteel, {
        embed: 0.010 * S, radialSeg: 8, parent: railGroup
      });
    }

    // Asymmetric Overhead Park Floodlight Mast on Rear-Left Corner (+X)
    const mastX = railHalfX;
    const mastTopY = topBarY + 0.72 * S;
    const mastPts = [
      [mastX, topBarY - 0.04 * S, railZ],
      [mastX, mastTopY - 0.10 * S, railZ],
      [mastX - 0.04 * S, mastTopY, railZ + 0.12 * S],
      [mastX - 0.14 * S, mastTopY - 0.02 * S, railZ + 0.34 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.026 * S, 0.024 * S, 0.022 * S, 0.020 * S], 14, 10, { capEnds: true });
    railGroup.add(markNamedPart(makeMesh('floodlight_mast', mastGeo, matFrame)));
    mastGeo.dispose();

    const lampHeadGeo = makeRecessedPanel(0.32 * S, 0.14 * S, 0.22 * S, 0.024 * S, 0.036 * S, 0.010 * S, { face: '-y' });
    const lampHead = markNamedPart(makeMesh('floodlight_housing', lampHeadGeo, matFrame));
    lampHead.position.set(mastX - 0.15 * S, mastTopY - 0.05 * S, railZ + 0.38 * S);
    lampHead.rotation.x = -0.32;
    lampHead.rotation.z = 0.14;
    railGroup.add(lampHead);
    lampHeadGeo.dispose();

    const lampLensGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.4);
    const lampLens = makeMesh('floodlight_lens', lampLensGeo, matEmissive, false);
    lampLens.position.set(mastX - 0.15 * S, mastTopY - 0.105 * S, railZ + 0.40 * S);
    lampLens.rotation.x = -0.32;
    lampLens.rotation.z = 0.14;
    railGroup.add(lampLens);
    lampLensGeo.dispose();
  }

  // 9. Structure Knob B: Asymmetric Side Street Grind Hubba + Safety Cone + Spray Cans (-X)
  let hubbaGroup = null;
  if (hasSideGrindBox) {
    hubbaGroup = makeGroup('side_grind_hubba_cluster');
    animGroup.add(hubbaGroup);

    const hubbaX = -(L.W * 0.5 + L.hubbaW * 0.5 + 0.028 * S);
    const hubbaZ = L.zRear + L.hubbaD * 0.5 + 0.06 * S;

    const hubbaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubbaW, L.hubbaH, L.hubbaD, 0.020 * S, 2, 2.4, 0.96));
    const hubbaMesh = markNamedPart(makeMesh('side_grind_hubba', hubbaGeo, matHubba));
    hubbaMesh.position.set(hubbaX, L.hubbaH * 0.5, hubbaZ);
    hubbaGroup.add(hubbaMesh);
    hubbaGeo.dispose();

    // Angle-Iron Steel Grind Coping along both top long edges of the hubba
    const angleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, L.hubbaD + 0.012 * S, 0.008 * S, 2, 2.5));
    for (const [sideTag, sx] of [['in', 1], ['out', -1]]) {
      const edgeIron = makeMesh(`hubba_coping_${sideTag}`, angleGeo, matSteel);
      edgeIron.position.set(hubbaX + sx * (L.hubbaW * 0.46), L.hubbaH - 0.008 * S, hubbaZ);
      hubbaGroup.add(edgeIron);
    }
    angleGeo.dispose();

    // Heavy Traffic Cone near Front-Right Entry (sum-of-radii spaced clear of cheek & hubba)
    const coneX = hubbaX - 0.04 * S;
    const coneZ = L.zFront - 0.14 * S;
    const coneBaseGeo = makeRoundedBox(0.28 * S, 0.036 * S, 0.28 * S, 0.010 * S, 2, 2.5);
    const coneBase = makeMesh('traffic_cone_base', coneBaseGeo, matRubber);
    coneBase.position.set(coneX, 0.018 * S, coneZ);
    coneBase.rotation.y = 0.22;
    hubbaGroup.add(coneBase);
    coneBaseGeo.dispose();

    const coneBodyGeo = makeLatheProfile([
      [0, 0.02 * S],
      [0.105 * S, 0.02 * S],
      [0.098 * S, 0.06 * S],
      [0.036 * S, 0.42 * S],
      [0.028 * S, 0.45 * S],
      [0, 0.45 * S]
    ], 14);
    const coneBody = markNamedPart(makeMesh('traffic_cone_body', coneBodyGeo, matCone));
    coneBody.position.set(coneX, 0, coneZ);
    hubbaGroup.add(coneBody);
    coneBodyGeo.dispose();

    const coneStripeGeo = makeLatheProfile([
      [0.074 * S, 0.20 * S],
      [0.056 * S, 0.30 * S]
    ], 14);
    const coneStripe = makeMesh('traffic_cone_stripe', coneStripeGeo, matWhite);
    coneStripe.position.set(coneX, 0, coneZ);
    hubbaGroup.add(coneStripe);
    coneStripeGeo.dispose();

    // Two Stylized Spray Paint Cans resting on top of the Side Hubba
    const rCan = 0.036 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [rCan, 0],
      [rCan, 0.135 * S],
      [rCan * 0.84, 0.158 * S],
      [rCan * 0.84, 0.185 * S],
      [0, 0.185 * S]
    ], 12);
    const canPositions = [
      [hubbaX - 0.06 * S, L.hubbaH - 0.004 * S, hubbaZ - 0.42 * S, matEmissive],
      [hubbaX + 0.07 * S, L.hubbaH - 0.004 * S, hubbaZ - 0.32 * S, matCone]
    ];
    for (const [ci, [cx, cy, cz, cMat]] of canPositions.entries()) {
      const can = makeMesh(`spray_can_${ci + 1}`, canGeo, cMat);
      can.position.set(cx, cy, cz);
      hubbaGroup.add(can);
    }
    canGeo.dispose();
  }

  boltGeo.dispose();

  // 10. Sockets & Analytical Physics Colliders (OBB slope + deck box)
  addSocket('top_stack', animGroup, [0, L.H + 0.016 * S, L.zRear + L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_1', animGroup, [L.W * 0.34, copingY + L.rCoping, copingZ], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.W * 0.34, copingY + L.rCoping, copingZ], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });

  addCollider({
    name: 'col_ramp_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.H * 0.5, L.zRear + L.deckD * 0.5],
    halfExtents: [L.W * 0.5, L.H * 0.5, L.deckD * 0.5],
    layer: 'prop'
  });

  const slopeAngle = Math.atan2(L.H - L.toeH, L.transD);
  const slopeLen = Math.hypot(L.transD, L.H - L.toeH);
  addCollider({
    name: 'col_ramp_transition_obb',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.H + L.toeH) * 0.38, L.zLip + L.transD * 0.5],
    rot: [slopeAngle, 0, 0],
    halfExtents: [L.W * 0.5, 0.14 * S, slopeLen * 0.48],
    layer: 'prop'
  });

  if (hubbaGroup) {
    addAutoCollider(hubbaGroup, {
      name: 'col_side_hubba',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (railGroup) {
    addAutoCollider(railGroup, {
      name: 'col_safety_rail',
      type: 'box',
      parentNode: animGroup,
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