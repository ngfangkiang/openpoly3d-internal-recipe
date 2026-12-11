// Asset: oversized_eraser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Dual-tone vinyl rubber block with chamfered chisel ends, sliding cardboard sleeve, chrome binder clip, and rubber shavings.
// Rig: hinge_mechanism (prismatic_slide X sleeve) | Align: bottom-only | 4-View Stylized Vinyl Chibi

export const meta = {
  id: 'oversized_eraser',
  name: 'Oversized Eraser',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'slidable_sleeve', 'bouncy_obstacle', 'customizable_colorway'],
  sceneTags: ['stationery', 'eraser', 'school', 'oversized', 'prop', 'minigame', 'vinyl'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sliding cardboard sleeve for stacking pencils, dice, or small props',
    slot_1: 'Left pencil-rubber bevel face for attaching mini props, stickers, or status VFX',
    slot_2: 'Right ink-rubber bevel face for attaching mini props, stickers, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_duotone',
      options: ['classic_duotone', 'pastel_mint', 'retro_kraft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eraserLength: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasShavings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sleeveSlide: {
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
      label: 'Classic Pink & Blue',
      values: { colorway: 'classic_duotone', accentColor: '', eraserLength: 1.48, hasShavings: true, sleeveSlide: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Block',
      values: { colorway: 'pastel_mint', accentColor: '', eraserLength: 1.10, hasShavings: false, sleeveSlide: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Kraft Obstacle',
      values: { colorway: 'retro_kraft', accentColor: '', eraserLength: 1.85, hasShavings: true, sleeveSlide: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Studio Eraser',
      values: { colorway: 'classic_duotone', accentColor: '#00E5FF', eraserLength: 1.50, hasShavings: true, sleeveSlide: -0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Mint Slide',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', eraserLength: 1.70, hasShavings: false, sleeveSlide: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oversized_wooden_pencil',
    'giant_plastic_ruler',
    'jumbo_paperclip_arch',
    'oversized_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_duotone', 'pastel_mint', 'retro_kraft'], 'classic_duotone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eraserLength = clamp(options.eraserLength, 1.10, 1.85, 1.48);
  const hasShavings = options.hasShavings !== undefined ? Boolean(options.hasShavings) : true;
  const sleeveSlide = clamp(options.sleeveSlide, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, eraserLength, hasShavings, sleeveSlide, nightMode, scale: scaleVal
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
    classic_duotone: {
      rubberA: '#E87A82',
      rubberB: '#4A7BC7',
      seam: '#3B4252',
      sleeve: '#FFF6E5',
      sleeveTrim: '#C93B4B',
      metal: '#B8C4D0',
      clipBody: '#3A414A',
      glow: '#FF9E2C'
    },
    pastel_mint: {
      rubberA: '#7FD1AE',
      rubberB: '#F29EB8',
      seam: '#485A56',
      sleeve: '#EEF5FB',
      sleeveTrim: '#2F6FD6',
      metal: '#C8D4E0',
      clipBody: '#465466',
      glow: '#00E5FF'
    },
    retro_kraft: {
      rubberA: '#E2A978',
      rubberB: '#4D6B53',
      seam: '#4A3A2E',
      sleeve: '#C99B66',
      sleeveTrim: '#6E4726',
      metal: '#D4A24C',
      clipBody: '#3A322C',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_duotone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyLen = eraserLength * S;
  const halfLen = bodyLen * 0.5;
  const bodyH = 0.32 * S;
  const bodyD = 0.58 * S;
  const halfD = bodyD * 0.5;
  const bevelRun = 0.14 * S;
  const splitX = bodyLen * 0.14;
  const seamHalfW = 0.005 * S;
  const sleeveThick = 0.016 * S;
  const sleeveGap = 0.008 * S;
  const sleeveLen = bodyLen * 0.50;
  const sleeveInnerH = bodyH + sleeveGap * 2;
  const sleeveInnerD = bodyD + sleeveGap * 2;
  const sleeveOuterH = sleeveInnerH + sleeveThick * 2;
  const sleeveOuterD = sleeveInnerD + sleeveThick * 2;
  const rubberBaseY = sleeveThick + sleeveGap;
  const maxSlide = Math.max(0.05 * S, halfLen - bevelRun - sleeveLen * 0.5 - 0.025 * S);

  const L = strictLayout({
    S, bodyLen, halfLen, bodyH, bodyD, halfD, bevelRun, splitX, seamHalfW,
    sleeveThick, sleeveGap, sleeveLen, sleeveInnerH, sleeveInnerD,
    sleeveOuterH, sleeveOuterD, rubberBaseY, maxSlide
  });

  const smoothVal = Math.min(2.65, Math.max(2.15, roleProfile.smoothness || 2.35));

  const matRubberA = makeMat('mat_eraser_rubber_a', 'primary_surface', {
    color: pal.rubberA, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'rubber', normalScale: 0.35, weathering: 'subtle'
  });
  const matRubberB = makeMat('mat_eraser_rubber_b', 'secondary_trim', {
    color: pal.rubberB, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'rubber', normalScale: 0.42, weathering: 'subtle'
  });
  const matSeam = makeMat('mat_eraser_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matSleeve = makeMat('mat_sleeve_cardboard', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18, weathering: 'subtle'
  });
  const matSleeveTrim = makeMat('mat_sleeve_trim', 'secondary_trim', {
    color: pal.sleeveTrim, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.15
  });
  const matMetal = makeMat('mat_stationery_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matClipBody = makeMat('mat_clip_steel', 'metal_hardware', {
    color: pal.clipBody, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_eraser_glow_seal', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_duotone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eraser_rubber_a) matByName.mat_eraser_rubber_a.color.set(p.rubberA);
    if (matByName.mat_eraser_rubber_b) matByName.mat_eraser_rubber_b.color.set(p.rubberB);
    if (matByName.mat_eraser_seam) matByName.mat_eraser_seam.color.set(p.seam);
    if (matByName.mat_sleeve_cardboard) matByName.mat_sleeve_cardboard.color.set(p.sleeve);
    if (matByName.mat_sleeve_trim) matByName.mat_sleeve_trim.color.set(p.sleeveTrim);
    if (matByName.mat_stationery_metal) matByName.mat_stationery_metal.color.set(p.metal);
    if (matByName.mat_clip_steel) matByName.mat_clip_steel.color.set(p.clipBody);
    if (matByName.mat_eraser_glow_seal) {
      matByName.mat_eraser_glow_seal.color.set(gHex);
      setDayEmissive(matByName.mat_eraser_glow_seal, gHex, 0.18);
      setNightEmissive(matByName.mat_eraser_glow_seal, gHex, 1.35);
    }
  });

  // Primary rubber halves with angled chisel ends (trapezoidal profile extruded along Z)
  const pinkPts = [
    [-L.halfLen, 0],
    [L.splitX - L.seamHalfW, 0],
    [L.splitX - L.seamHalfW, L.bodyH],
    [-L.halfLen + L.bevelRun, L.bodyH]
  ];
  const pinkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinkPts, L.bodyD, 0.022 * S, {
    axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const pinkMesh = markNamedPart(makeMesh('eraser_pink_block', pinkGeo, matRubberA));
  pinkMesh.position.set(0, L.rubberBaseY, 0);
  animGroup.add(pinkMesh);
  pinkGeo.dispose();

  const bluePts = [
    [L.splitX + L.seamHalfW, 0],
    [L.halfLen, 0],
    [L.halfLen - L.bevelRun, L.bodyH],
    [L.splitX + L.seamHalfW, L.bodyH]
  ];
  const blueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bluePts, L.bodyD, 0.022 * S, {
    axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const blueMesh = markNamedPart(makeMesh('eraser_blue_block', blueGeo, matRubberB));
  blueMesh.position.set(0, L.rubberBaseY, 0);
  animGroup.add(blueMesh);
  blueGeo.dispose();

  const seamGeo = makeRoundedBox(0.036 * S, L.bodyH - 0.016 * S, L.bodyD - 0.016 * S, 0.008 * S, 1, smoothVal);
  const seamMesh = markNamedPart(makeMesh('eraser_seam_band', seamGeo, matSeam));
  seamMesh.position.set(L.splitX, L.rubberBaseY + L.bodyH * 0.5, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // Molded tactile grip ribs on the exposed pink chisel slope
  const slopeAngle = Math.atan2(L.bodyH, L.bevelRun);
  const ribGeo = makeRoundedBox(0.026 * S, 0.016 * S, L.bodyD * 0.58, 0.006 * S, 1, 2.3);
  for (let i = 0; i < 3; i++) {
    const tFrac = 0.28 + i * 0.22;
    const rx = -L.halfLen + L.bevelRun * tFrac;
    const ry = L.rubberBaseY + L.bodyH * tFrac;
    const rib = makeMesh(`eraser_grip_rib_${i + 1}`, ribGeo, matRubberA);
    rib.position.set(rx - 0.004 * S, ry + 0.003 * S, 0);
    rib.rotation.z = slopeAngle;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Embossed ink-end nib emblem on the right blue bevel slope
  const nibPts = [
    [0, 0.068 * S],
    [0.042 * S, 0.005 * S],
    [0.024 * S, -0.056 * S],
    [-0.024 * S, -0.056 * S],
    [-0.042 * S, 0.005 * S]
  ];
  const nibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nibPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const nibMesh = markNamedPart(makeMesh('eraser_ink_badge', nibGeo, matSeam));
  nibMesh.position.set(L.halfLen - L.bevelRun * 0.52 + 0.004 * S, L.rubberBaseY + L.bodyH * 0.52 + 0.004 * S, 0);
  nibMesh.rotation.set(0, Math.PI * 0.5, -(Math.PI * 0.5 - slopeAngle));
  animGroup.add(nibMesh);
  nibGeo.dispose();

  // Prismatic sliding cardboard sleeve assembly
  const sleevePivot = markNamedPart(mountPivotAtLocal('drawer_sleeve_pivot', animGroup, [0, 0, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: sleeveSlide
  }));
  const sleeveOffset = makeOffsetGroup(sleevePivot, 'sleeve_slide_offset', {
    rot: [0, 0, 0],
    pos: [sleeveSlide * L.maxSlide, 0, 0]
  });

  const topBotGeo = makeRoundedBox(L.sleeveLen, L.sleeveThick, L.sleeveOuterD, 0.007 * S, 1, smoothVal);
  const sleeveBotMesh = markNamedPart(makeMesh('sleeve_bottom_panel', topBotGeo, matSleeve));
  sleeveBotMesh.position.set(0, L.sleeveThick * 0.5, 0);
  sleeveOffset.add(sleeveBotMesh);

  const sleeveTopMesh = markNamedPart(makeMesh('sleeve_top_panel', topBotGeo, matSleeve));
  sleeveTopMesh.position.set(0, L.sleeveOuterH - L.sleeveThick * 0.5, 0);
  sleeveOffset.add(sleeveTopMesh);
  topBotGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.sleeveLen - 0.006 * S, L.sleeveInnerH, L.sleeveThick, 0.005 * S, 1, smoothVal);
  const sleeveFrontMesh = markNamedPart(makeMesh('sleeve_front_wall', sideWallGeo, matSleeve));
  sleeveFrontMesh.position.set(0, L.sleeveOuterH * 0.5, L.sleeveInnerD * 0.5 + L.sleeveThick * 0.5);
  sleeveOffset.add(sleeveFrontMesh);

  const sleeveBackMesh = markNamedPart(makeMesh('sleeve_back_wall', sideWallGeo, matSleeve));
  sleeveBackMesh.position.set(0, L.sleeveOuterH * 0.5, -(L.sleeveInnerD * 0.5 + L.sleeveThick * 0.5));
  sleeveOffset.add(sleeveBackMesh);
  sideWallGeo.dispose();

  // 4 chunky rounded corner fold rails along X (stepped proud for zero Z-fighting)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen + 0.008 * S, 0.028 * S, 0.028 * S, 0.010 * S, 1, 2.3));
  const railCoords = [
    ['tl', L.sleeveOuterH - 0.008 * S, L.sleeveOuterD * 0.5 - 0.006 * S],
    ['tr', L.sleeveOuterH - 0.008 * S, -(L.sleeveOuterD * 0.5 - 0.006 * S)],
    ['bl', 0.015 * S, L.sleeveOuterD * 0.5 - 0.006 * S],
    ['br', 0.015 * S, -(L.sleeveOuterD * 0.5 - 0.006 * S)]
  ];
  for (const [tag, ry, rz] of railCoords) {
    const rail = makeMesh(`sleeve_corner_rail_${tag}`, railGeo, matSleeveTrim);
    rail.position.set(0, ry, rz);
    sleeveOffset.add(rail);
  }
  railGeo.dispose();

  // Twin perimeter cuff bands near left and right ends of sleeve
  const cuffYBot = 0.011 * S;
  const cuffYTop = L.sleeveOuterH + 0.008 * S;
  const cuffZ = L.sleeveOuterD * 0.5 + 0.008 * S;
  const cuffPath = [
    [0, cuffYBot, -cuffZ],
    [0, cuffYTop, -cuffZ],
    [0, cuffYTop, cuffZ],
    [0, cuffYBot, cuffZ]
  ];
  const cuffGeo = bakeConvexEdgeHighlight(makeTaperedTube(cuffPath, 0.010 * S, 24, 8, {
    closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
  }));
  for (const [tag, cx] of [['l', -(L.sleeveLen * 0.5 - 0.045 * S)], ['r', L.sleeveLen * 0.5 - 0.045 * S]]) {
    const cuff = markNamedPart(makeMesh(`sleeve_cuff_${tag}`, cuffGeo, matSleeveTrim));
    cuff.position.set(cx, 0, 0);
    sleeveOffset.add(cuff);
  }
  cuffGeo.dispose();

  // 4 chunky stationery rivets on front and back sleeve corners
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`sleeve_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (L.sleeveLen * 0.5 - 0.095 * S), L.sleeveOuterH * 0.5, sz * (L.sleeveOuterD * 0.5 + 0.005 * S));
      rv.scale.set(1.0, 1.0, 0.55);
      sleeveOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Glossy luminous quality seal medallion on front-right of sleeve (high-contrast affordance + nightMode accent)
  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('sleeve_glow_seal', sealGeo, matGlow, false));
  sealMesh.position.set(L.sleeveLen * 0.28, L.sleeveOuterH * 0.52, L.sleeveOuterD * 0.5 + 0.016 * S);
  sealMesh.scale.set(1.0, 1.0, 0.42);
  sleeveOffset.add(sealMesh);
  sealGeo.dispose();

  // Hero asymmetry: oversized folded-steel binder clip clamped to the rear-top edge of the sleeve
  const clipX = -L.sleeveLen * 0.24;
  const clipW = 0.16 * S;
  const clipH = 0.095 * S;
  const clipD = 0.095 * S;
  const clipPts = [
    [-clipD * 0.5, 0],
    [clipD * 0.5, 0],
    [clipD * 0.34, clipH],
    [-clipD * 0.34, clipH]
  ];
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, clipW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const clipMesh = markNamedPart(makeMesh('sleeve_clip_body', clipGeo, matClipBody));
  clipMesh.position.set(clipX, L.sleeveOuterH - 0.012 * S, -(L.sleeveOuterD * 0.5 - 0.032 * S));
  sleeveOffset.add(clipMesh);
  clipGeo.dispose();

  const rWire = 0.010 * S;
  const wireFwdPath = [
    [clipX - clipW * 0.32, L.sleeveOuterH + clipH - 0.018 * S, -(L.sleeveOuterD * 0.5 - 0.028 * S)],
    [clipX - clipW * 0.42, L.sleeveOuterH + clipH + 0.035 * S, -(L.sleeveOuterD * 0.5 - 0.095 * S)],
    [clipX, L.sleeveOuterH + clipH + 0.048 * S, -(L.sleeveOuterD * 0.5 - 0.155 * S)],
    [clipX + clipW * 0.42, L.sleeveOuterH + clipH + 0.035 * S, -(L.sleeveOuterD * 0.5 - 0.095 * S)],
    [clipX + clipW * 0.32, L.sleeveOuterH + clipH - 0.018 * S, -(L.sleeveOuterD * 0.5 - 0.028 * S)]
  ];
  const wireFwdGeo = makeTaperedTube(wireFwdPath, rWire, 18, 8, { profile: 'round' });
  const wireFwd = markNamedPart(makeMesh('sleeve_clip_wire_fwd', wireFwdGeo, matMetal));
  sleeveOffset.add(wireFwd);
  wireFwdGeo.dispose();

  const wireRearPath = [
    [clipX - clipW * 0.32, L.sleeveOuterH + clipH - 0.018 * S, -(L.sleeveOuterD * 0.5 - 0.028 * S)],
    [clipX - clipW * 0.42, L.sleeveOuterH + clipH + 0.042 * S, -(L.sleeveOuterD * 0.5 + 0.055 * S)],
    [clipX, L.sleeveOuterH + clipH + 0.056 * S, -(L.sleeveOuterD * 0.5 + 0.105 * S)],
    [clipX + clipW * 0.42, L.sleeveOuterH + clipH + 0.042 * S, -(L.sleeveOuterD * 0.5 + 0.055 * S)],
    [clipX + clipW * 0.32, L.sleeveOuterH + clipH - 0.018 * S, -(L.sleeveOuterD * 0.5 - 0.028 * S)]
  ];
  const wireRearGeo = makeTaperedTube(wireRearPath, rWire, 18, 8, { profile: 'round' });
  const wireRear = markNamedPart(makeMesh('sleeve_clip_wire_rear', wireRearGeo, matMetal));
  sleeveOffset.add(wireRear);
  wireRearGeo.dispose();

  // Crisp 512px top stationery label decal + front/back ruler stripe decals
  const matTopLabel = makeCanvasDecal('mat_eraser_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.sleeveTrim;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.rubberB;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.fillStyle = pal.sleeveTrim;
    ctx2d.fillRect(46, 50, w - 92, 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEGA ERASER', w * 0.5, 84, w - 120);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SOFT VINYL · PENCIL & INK', w * 0.5, 162, w - 120);
    ctx2d.fillStyle = pal.rubberA;
    ctx2d.fillRect(68, 200, w * 0.36, 16);
    ctx2d.fillStyle = pal.rubberB;
    ctx2d.fillRect(w * 0.54, 200, w * 0.32, 16);
  }, {
    width: 512, height: 256, roughness: 0.52, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.22
  });
  mountSurfaceDecal('sleeve_top_label_decal', sleeveTopMesh, matTopLabel, [L.sleeveLen * 0.72, L.sleeveOuterD * 0.68], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matSideStripe = makeCanvasDecal('mat_eraser_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.sleeveTrim;
    ctx2d.fillRect(0, 14, w, 24);
    ctx2d.fillStyle = pal.rubberB;
    ctx2d.fillRect(0, h - 34, w, 20);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 2000 · EXTRA CLEAN', w * 0.5, h * 0.5, w - 80);
    ctx2d.fillStyle = pal.sleeveTrim;
    for (let tx = 36; tx < w - 36; tx += 28) {
      ctx2d.fillRect(tx, h - 52, 4, 16);
    }
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.04 });

  mountSurfaceDecal('sleeve_front_stripe_decal', sleeveFrontMesh, matSideStripe, [L.sleeveLen * 0.68, L.sleeveInnerH * 0.62], {
    face: '+z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });
  mountSurfaceDecal('sleeve_back_stripe_decal', sleeveBackMesh, matSideStripe, [L.sleeveLen * 0.68, L.sleeveInnerH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  // Optional scattered curled rubber shavings resting cleanly on y = 0 outside body bounds
  if (hasShavings) {
    const shavingSpecs = [
      { x: -L.halfLen - 0.10 * S, z: L.halfD * 0.55, yaw: 0.4, mat: matRubberA, curl: 1 },
      { x: -L.halfLen + 0.08 * S, z: L.halfD + 0.14 * S, yaw: -0.7, mat: matRubberA, curl: 1 },
      { x: -L.halfLen * 0.48, z: L.halfD + 0.16 * S, yaw: 1.2, mat: matRubberA, curl: 0 },
      { x: L.halfLen + 0.11 * S, z: -L.halfD * 0.35, yaw: 2.1, mat: matRubberB, curl: 1 },
      { x: L.halfLen - 0.06 * S, z: L.halfD + 0.15 * S, yaw: -1.6, mat: matRubberB, curl: 1 },
      { x: L.halfLen * 0.45, z: -(L.halfD + 0.14 * S), yaw: 0.8, mat: matRubberB, curl: 0 },
      { x: -L.halfLen * 0.25, z: -(L.halfD + 0.16 * S), yaw: -2.4, mat: matRubberA, curl: 1 }
    ];
    const rShaving = 0.015 * S;
    for (let i = 0; i < shavingSpecs.length; i++) {
      const sp = shavingSpecs[i];
      if (sp.curl === 1) {
        const pts = [
          [-0.06 * S, rShaving, 0.01 * S],
          [-0.02 * S, rShaving * 1.45, -0.03 * S],
          [0.03 * S, rShaving * 1.25, 0.02 * S],
          [0.07 * S, rShaving * 0.95, -0.01 * S]
        ];
        const shGeo = makeTaperedTube(pts, [rShaving * 0.55, rShaving, rShaving * 0.9, rShaving * 0.45], 12, 6, {
          profile: 'ribbon', aspect: 0.55
        });
        const sh = makeMesh(`eraser_shaving_${i + 1}`, shGeo, sp.mat);
        sh.position.set(sp.x, 0.002 * S, sp.z);
        sh.rotation.y = sp.yaw + (rand() - 0.5) * 0.25;
        animGroup.add(sh);
        shGeo.dispose();
      } else {
        const crumbGeo = makeSmoothBlob(0.026 * S, {
          wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.4, scaleY: 0.55, scaleZ: 0.9, seed: 11 + i
        });
        const crumb = makeMesh(`eraser_shaving_${i + 1}`, crumbGeo, sp.mat);
        crumb.position.set(sp.x, 0.014 * S, sp.z);
        crumb.rotation.y = sp.yaw;
        animGroup.add(crumb);
        crumbGeo.dispose();
      }
    }
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', sleeveOffset, [0, L.sleeveOuterH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.halfLen + L.bevelRun * 0.5, L.rubberBaseY + L.bodyH * 0.5, 0], [0, 0, slopeAngle], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.halfLen - L.bevelRun * 0.5, L.rubberBaseY + L.bodyH * 0.5, 0], [0, 0, -slopeAngle], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([pinkMesh, blueMesh], {
    name: 'col_eraser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([sleeveTopMesh, sleeveBotMesh, sleeveFrontMesh, sleeveBackMesh], {
    name: 'col_eraser_sleeve',
    type: 'box',
    parentNode: sleeveOffset,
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