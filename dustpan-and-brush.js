// Asset: dustpan_and_brush | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi nested dustpan & bench brush set with hinged rear wind-guard flap,
// bristle-cleaning comb bar, ergonomic wooden brush, and optional swept floor debris.

export const meta = {
  id: 'dustpan_and_brush',
  name: 'Dustpan and Brush',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cleaning_tool', 'customizable_colorway'],
  sceneTags: ['household', 'cleaning', 'dustpan', 'brush', 'cozy', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of dustpan scoop tray for swept debris or small pickups',
    top_stack: 'Top surface of rear wind-guard flap for stacking small items',
    slot_1: 'Hand brush cradle anchor for attaching tags or utility charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_birch',
      options: ['nordic_birch', 'artisan_walnut', 'studio_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasSweptDebris: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Birch Set',
      values: { colorway: 'nordic_birch', accentColor: '', panWidth: 0.34, hasSweptDebris: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Clean',
      values: { colorway: 'studio_coral', accentColor: '', panWidth: 0.26, hasSweptDebris: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Workshop Dustpan',
      values: { colorway: 'artisan_walnut', accentColor: '', panWidth: 0.42, hasSweptDebris: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night UV Sanitize Mode',
      values: { colorway: 'artisan_walnut', accentColor: '#00E5FF', panWidth: 0.36, hasSweptDebris: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fresh Wide Birch',
      values: { colorway: 'nordic_birch', accentColor: '#FF9E2C', panWidth: 0.38, hasSweptDebris: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_long_broom',
    'cleaning_spray_bottle',
    'galvanized_mop_bucket',
    'utility_wall_hook_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_birch', 'artisan_walnut', 'studio_coral'], 'nordic_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panWidth = clamp(options.panWidth, 0.26, 0.42, 0.34);
  const hasSweptDebris = options.hasSweptDebris !== undefined ? Boolean(options.hasSweptDebris) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, panWidth, hasSweptDebris, openAmount, nightMode, scale: scaleVal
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
    nordic_birch:   { pan: '#EDE4D3', trim: '#6E9B84', rubber: '#3B424C', wood: '#C69764', bristle: '#D6C29F', metal: '#D4A24C', accent: '#FF9E2C', paper: '#FFF6E5' },
    artisan_walnut: { pan: '#486882', trim: '#32485C', rubber: '#2F2925', wood: '#6E4726', bristle: '#B89B74', metal: '#D4A24C', accent: '#FF9E2C', paper: '#F2E7D5' },
    studio_coral:   { pan: '#D96B52', trim: '#B34D39', rubber: '#2F3D52', wood: '#D8B384', bristle: '#E4D4B7', metal: '#B8C4D0', accent: '#00E5FF', paper: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_birch;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const panW = panWidth * S;
  const panD = 0.25 * S;
  const panH = 0.092 * S;
  const wallT = 0.015 * S;
  const floorT = 0.013 * S;
  const footH = 0.006 * S;
  const zRear = -0.105 * S;
  const zFront = zRear + panD;
  const panCenterZ = (zRear + zFront) * 0.5;
  const lipD = 0.038 * S;
  const handleLen = 0.165 * S;
  const lidHingeY = footH + floorT + panH - 0.010 * S;
  const lidHingeZ = zRear + wallT + 0.004 * S;
  const lidD = 0.086 * S;
  const lidW = panW - wallT * 2.2 - 0.012 * S;
  const brushLen = panW * 0.68;
  const brushD = 0.052 * S;
  const brushBlockH = 0.024 * S;
  const bristleH = 0.054 * S;
  const brushZ = zFront - 0.068 * S;
  const brushPivotX = -panW * 0.5 + wallT * 0.5;
  const brushPivotY = footH + floorT + bristleH + brushBlockH * 0.45;
  const L = strictLayout({
    S, panW, panD, panH, wallT, floorT, footH, zRear, zFront, panCenterZ,
    lipD, handleLen, lidHingeY, lidHingeZ, lidD, lidW,
    brushLen, brushD, brushBlockH, bristleH, brushZ, brushPivotX, brushPivotY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matPan = makeMat('mat_pan_body', 'primary_surface', {
    color: pal.pan, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matRubber = makeMat('mat_rubber_lip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBristle = makeMat('mat_brush_bristles', 'cloth_accent', {
    color: pal.bristle, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_debris_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matAccentLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_birch;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pan_body) matByName.mat_pan_body.color.set(p.pan);
    if (matByName.mat_pan_trim) matByName.mat_pan_trim.color.set(p.trim);
    if (matByName.mat_rubber_lip) matByName.mat_rubber_lip.color.set(p.rubber);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_brush_bristles) matByName.mat_brush_bristles.color.set(p.bristle);
    if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
    if (matByName.mat_debris_paper) matByName.mat_debris_paper.color.set(p.paper);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.16);
      setNightEmissive(matByName.mat_status_led, lHex, 1.35);
    }
  });

  // 1. Dustpan Floor, Rubber Anti-Slip Feet & Front Scoop Lip
  const floorGeo = makeRoundedBox(L.panW, L.floorT, L.panD, 0.005 * S, 2, smooth);
  const floorMesh = markNamedPart(makeMesh('pan_floor', floorGeo, matPan));
  floorMesh.position.set(0, L.footH + L.floorT * 0.5, L.panCenterZ);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const footGeo = makeRoundedBox(0.038 * S, L.footH + 0.003 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, fz] of [L.zRear + 0.035 * S, L.zFront - 0.032 * S].entries()) {
      const foot = makeMesh(`pan_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.panW * 0.5 - 0.036 * S), (L.footH + 0.003 * S) * 0.5, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ribGeo = makeRoundedBox(0.010 * S, 0.006 * S, L.panD * 0.68, 0.003 * S, 1, 2.4);
  for (const [rIdx, rx] of [-L.panW * 0.22, L.panW * 0.22].entries()) {
    const rib = makeMesh(`pan_floor_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(rx, L.footH + L.floorT + 0.001 * S, L.panCenterZ + 0.005 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const lipGeo = makeBeveledExtrude(
    [
      [-0.008 * S, L.footH + L.floorT - 0.001 * S],
      [L.lipD, 0.004 * S],
      [L.lipD, 0.001 * S],
      [-0.008 * S, L.footH - 0.001 * S]
    ],
    L.panW - 0.016 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }
  );
  const lipMesh = markNamedPart(makeMesh('pan_rubber_lip', lipGeo, matRubber));
  lipMesh.position.set(0, 0, L.zFront);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // 2. Sculpted Tapered Side Walls, Rear Wall & Rim Trim
  const sideWallGeo = makeBeveledExtrude(
    [
      [L.zRear, L.footH + L.floorT - 0.004 * S],
      [L.zFront - 0.004 * S, L.footH + L.floorT - 0.004 * S],
      [L.zFront - 0.006 * S, L.footH + L.floorT + 0.016 * S],
      [L.zRear + L.panD * 0.52, L.footH + L.floorT + L.panH * 0.76],
      [L.zRear + 0.022 * S, L.footH + L.floorT + L.panH],
      [L.zRear, L.footH + L.floorT + L.panH]
    ],
    L.wallT, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  );
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wall = markNamedPart(makeMesh(`pan_wall_${sideTag}`, sideWallGeo, matPan));
    wall.position.set(sx * (L.panW * 0.5 - L.wallT * 0.5), 0, 0);
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  const backWallGeo = makeRoundedBox(L.panW - L.wallT * 1.6, L.panH + 0.004 * S, L.wallT, 0.006 * S, 2, smooth);
  const backWall = markNamedPart(makeMesh('pan_wall_back', backWallGeo, matPan));
  backWall.position.set(0, L.footH + L.floorT + L.panH * 0.5 - 0.002 * S, L.zRear + L.wallT * 0.5);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const rimTrimGeo = makeTaperedTube(
    [
      [0, L.footH + L.floorT + L.panH + 0.002 * S, L.zRear + 0.012 * S],
      [0, L.footH + L.floorT + L.panH * 0.78, L.zRear + L.panD * 0.52],
      [0, L.footH + L.floorT + 0.018 * S, L.zFront - 0.010 * S]
    ],
    [0.0085 * S, 0.0080 * S, 0.0065 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const trim = makeMesh(`pan_rim_trim_${sideTag}`, rimTrimGeo, matTrim);
    trim.position.set(sx * (L.panW * 0.5 - L.wallT * 0.5), 0, 0);
    animGroup.add(trim);
  }
  rimTrimGeo.dispose();

  // 3. Bristle-Cleaning Comb Bar & Teeth along Upper Rear Rim
  const combBarW = L.panW * 0.62;
  const combBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(combBarW, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const combBar = markNamedPart(makeMesh('pan_comb_bar', combBarGeo, matTrim));
  combBar.position.set(0, L.footH + L.floorT + L.panH * 0.68, L.zRear + L.wallT + 0.003 * S);
  animGroup.add(combBar);
  combBarGeo.dispose();

  const toothGeo = makeRoundedBox(0.007 * S, 0.007 * S, 0.018 * S, 0.0025 * S, 1, 2.4);
  const toothCount = 7;
  for (let i = 0; i < toothCount; i++) {
    const tx = -combBarW * 0.42 + (combBarW * 0.84) * (i / (toothCount - 1));
    const tooth = makeMesh(`pan_comb_tooth_${i + 1}`, toothGeo, matTrim);
    tooth.position.set(tx, L.footH + L.floorT + L.panH * 0.68, L.zRear + L.wallT + 0.014 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // 4. Ergonomic Dustpan Handle, Brass Collar, Rubber Grip, Hanging Loop & Status LED
  const handleBaseY = L.footH + L.floorT + L.panH * 0.66;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.028 * S, 0.009 * S, 2, 2.6));
  const handleCollar = markNamedPart(makeMesh('pan_handle_collar', collarGeo, matMetal));
  handleCollar.position.set(0, handleBaseY, L.zRear - 0.006 * S);
  animGroup.add(handleCollar);
  collarGeo.dispose();

  const handlePts = [
    [0, handleBaseY, L.zRear - 0.004 * S],
    [0, handleBaseY + 0.016 * S, L.zRear - L.handleLen * 0.42],
    [0, handleBaseY + 0.034 * S, L.zRear - L.handleLen * 0.82],
    [0, handleBaseY + 0.040 * S, L.zRear - L.handleLen]
  ];
  const handleStemGeo = makeTaperedTube(handlePts, [0.016 * S, 0.017 * S, 0.019 * S, 0.014 * S], 18, 12, {
    profile: 'round', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
  });
  const handleStem = markNamedPart(makeMesh('pan_handle_stem', handleStemGeo, matWood));
  animGroup.add(handleStem);
  handleStemGeo.dispose();

  const gripPts = [
    [0, handleBaseY + 0.012 * S, L.zRear - L.handleLen * 0.30],
    [0, handleBaseY + 0.026 * S, L.zRear - L.handleLen * 0.62],
    [0, handleBaseY + 0.036 * S, L.zRear - L.handleLen * 0.86]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.0195 * S, 0.021 * S, 0.019 * S], 14, 12, {
    profile: 'round', aspect: 0.82, normalHint: [0, 1, 0], capEnds: true
  });
  const handleGrip = markNamedPart(makeMesh('pan_handle_grip', gripGeo, matRubber));
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const rHangRing = 0.015 * S;
  const hangRingGeo = new THREE.TorusGeometry(rHangRing, 0.0045 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('pan_hang_ring', hangRingGeo, matMetal));
  hangRing.rotation.x = Math.PI * 0.42;
  hangRing.position.set(0, handleBaseY + 0.042 * S, L.zRear - L.handleLen - 0.008 * S);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.006 * S, 12);
  const ledBezel = makeMesh('pan_status_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(0, handleBaseY + 0.019 * S, L.zRear - 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 1)));
  const ledGem = markNamedPart(makeMesh('pan_status_gem', ledGemGeo, matAccentLed, false));
  ledGem.scale.set(1.0, 0.55, 1.0);
  ledGem.position.set(0, handleBaseY + 0.022 * S, L.zRear - 0.008 * S);
  animGroup.add(ledGem);
  ledGemGeo.dispose();

  // Rear Brand Badge Decal on Back Wall (-Z)
  const matBackBadge = makeCanvasDecal('mat_pan_back_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F3640';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIDY CO.', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pan_back_decal', backWall, matBackBadge, [0.095 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Hinged Rear Wind-Guard Flap (lid_pivot at upper-rear rim, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', L.lidW * 0.34], ['r', -L.lidW * 0.34]]) {
    const knuckle = makeMesh(`lid_hinge_${hTag}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(hx, 0, -0.002 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const windGuardGeo = makeRoundedBox(L.lidW, 0.012 * S, L.lidD, 0.005 * S, 2, smooth);
  const windGuard = markNamedPart(makeMesh('pan_wind_guard', windGuardGeo, matPan));
  windGuard.position.set(0, 0.003 * S, L.lidD * 0.5);
  lidOffset.add(windGuard);
  windGuardGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.008 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const lidTrim = makeMesh('lid_front_trim', lidTrimGeo, matTrim);
  lidTrim.position.set(0, 0.003 * S, L.lidD - 0.003 * S);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const tabGeo = makeRoundedBox(0.052 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const liftTab = makeMesh('lid_lift_tab', tabGeo, matMetal);
  liftTab.position.set(0, 0.008 * S, L.lidD + 0.006 * S);
  lidOffset.add(liftTab);
  tabGeo.dispose();

  const matLidBadge = makeCanvasDecal('mat_lid_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#6E9B84';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWEEP', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('lid_top_decal', windGuard, matLidBadge, [0.105 * S, 0.038 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Articulated Hand Bench Brush (Docked cleanly in front scoop bay, handle extending to -X)
  const brushPivot = markNamedPart(mountPivotAtLocal('brush_pivot', animGroup, [L.brushPivotX, L.brushPivotY, L.brushZ], {
    role: 'tool_dock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 25], z: [-10, 55] },
    defaultOpenRatio: 0
  }));
  const brushOffset = makeOffsetGroup(brushPivot, 'brush_offset', { rot: [0, 0, 0] });

  const blockCenterX = -L.brushPivotX;
  const brushBlockGeo = makeRoundedBox(L.brushLen, L.brushBlockH, L.brushD, 0.009 * S, 2, smooth);
  const brushBlock = markNamedPart(makeMesh('brush_block', brushBlockGeo, matWood));
  brushBlock.position.set(blockCenterX, 0, 0);
  brushOffset.add(brushBlock);
  brushBlockGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brushLen * 0.72, 0.006 * S, L.brushD * 0.34, 0.0025 * S, 1, 2.5));
  const brushInlay = makeMesh('brush_inlay_trim', inlayGeo, matTrim);
  brushInlay.position.set(blockCenterX, L.brushBlockH * 0.5 + 0.001 * S, 0);
  brushOffset.add(brushInlay);
  inlayGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rvIdx, rvx] of [-L.brushLen * 0.30, L.brushLen * 0.30].entries()) {
    const rivet = makeMesh(`brush_rivet_${rvIdx}`, rivetGeo, matMetal);
    rivet.position.set(blockCenterX + rvx, L.brushBlockH * 0.5 + 0.002 * S, 0);
    brushOffset.add(rivet);
  }
  rivetGeo.dispose();

  // Brush Ferrule Collar, Ergonomic Handle & Hanging Ring (extending toward -X)
  const bHandleStartX = blockCenterX - L.brushLen * 0.46;
  const bCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.032 * S, 0.007 * S, 2, 2.5));
  const bCollar = markNamedPart(makeMesh('brush_collar', bCollarGeo, matMetal));
  bCollar.position.set(bHandleStartX, 0.002 * S, 0);
  brushOffset.add(bCollar);
  bCollarGeo.dispose();

  const bHandlePts = [
    [bHandleStartX, 0.002 * S, 0],
    [bHandleStartX - 0.055 * S, 0.016 * S, 0.006 * S],
    [bHandleStartX - 0.115 * S, 0.028 * S, 0.012 * S],
    [bHandleStartX - 0.155 * S, 0.032 * S, 0.014 * S]
  ];
  const bHandleGeo = makeTaperedTube(bHandlePts, [0.013 * S, 0.0145 * S, 0.016 * S, 0.011 * S], 16, 12, {
    profile: 'round', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
  });
  const bHandle = markNamedPart(makeMesh('brush_handle', bHandleGeo, matWood));
  brushOffset.add(bHandle);
  bHandleGeo.dispose();

  const bGripPts = [
    [bHandleStartX - 0.045 * S, 0.013 * S, 0.005 * S],
    [bHandleStartX - 0.095 * S, 0.024 * S, 0.010 * S],
    [bHandleStartX - 0.132 * S, 0.030 * S, 0.013 * S]
  ];
  const bGripGeo = makeTaperedTube(bGripPts, [0.0165 * S, 0.0178 * S, 0.0155 * S], 12, 12, {
    profile: 'round', aspect: 0.80, normalHint: [0, 1, 0], capEnds: true
  });
  const bGrip = markNamedPart(makeMesh('brush_grip_sleeve', bGripGeo, matRubber));
  brushOffset.add(bGrip);
  bGripGeo.dispose();

  const rBrushRing = 0.012 * S;
  const bRingGeo = new THREE.TorusGeometry(rBrushRing, 0.0038 * S, 8, 16);
  const bRing = markNamedPart(makeMesh('brush_hang_ring', bRingGeo, matMetal));
  bRing.rotation.x = Math.PI * 0.45;
  bRing.position.set(bHandleStartX - 0.162 * S, 0.033 * S, 0.014 * S);
  brushOffset.add(bRing);
  bRingGeo.dispose();

  // Sculpted Tapered Bristle Core & Staggered Tuft Clusters (Embedded 8 mm into pan floor)
  const bristleCoreH = L.bristleH + 0.010 * S;
  const bristleCoreGeo = makeRoundedBox(L.brushLen * 0.88, bristleCoreH, L.brushD * 0.72, 0.006 * S, 2, 2.3, 0.84);
  const bristleCore = markNamedPart(makeMesh('brush_bristle_core', bristleCoreGeo, matBristle));
  bristleCore.position.set(blockCenterX, -L.brushBlockH * 0.35 - bristleCoreH * 0.5, 0);
  brushOffset.add(bristleCore);
  bristleCoreGeo.dispose();

  const tuftGeo = makeRoundedBox(0.028 * S, bristleCoreH * 0.96, 0.018 * S, 0.005 * S, 1, 2.3, 0.78);
  const tuftCols = 5;
  for (let row = 0; row < 2; row++) {
    const rz = row === 0 ? -L.brushD * 0.24 : L.brushD * 0.24;
    for (let col = 0; col < tuftCols; col++) {
      const tx = blockCenterX - L.brushLen * 0.36 + (L.brushLen * 0.72) * (col / (tuftCols - 1));
      const tuft = makeMesh(`brush_tuft_${row}_${col}`, tuftGeo, matBristle);
      tuft.position.set(tx, -L.brushBlockH * 0.38 - bristleCoreH * 0.48, rz);
      tuft.rotation.set((row === 0 ? -0.06 : 0.06) + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
      brushOffset.add(tuft);
    }
  }
  tuftGeo.dispose();

  // 7. Optional Structure Knob: Swept Floor Debris (Dust Puffs & Crumpled Paper Balls)
  if (hasSweptDebris) {
    const paperGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.016 * S, {
      wSeg: 7, hSeg: 5, amp: 0.22, freq: 3.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 19
    })));
    const paperSpecs = [
      [-L.panW * 0.14, L.zFront - 0.018 * S, 1.0],
      [L.panW * 0.16, L.zFront - 0.026 * S, 0.82]
    ];
    for (const [pIdx, [px, pz, pSc]] of paperSpecs.entries()) {
      const paper = makeMesh(`debris_paper_${pIdx + 1}`, paperGeo, matPaper);
      paper.scale.setScalar(pSc);
      paper.position.set(px, L.footH + L.floorT + 0.010 * S * pSc, pz);
      paper.rotation.set(rand() * 0.8, rand() * 3.1, rand() * 0.8);
      animGroup.add(paper);
    }
    paperGeo.dispose();

    const puffGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.1, seed: 31
    });
    const puffSpecs = [
      [0.01 * S, L.zFront - 0.016 * S, 1.05],
      [-L.panW * 0.06, L.zFront - 0.032 * S, 0.85],
      [L.panW * 0.09, L.zFront - 0.014 * S, 0.78]
    ];
    for (const [dIdx, [dx, dz, dSc]] of puffSpecs.entries()) {
      const puff = makeMesh(`debris_puff_${dIdx + 1}`, puffGeo, matBristle);
      puff.scale.setScalar(dSc);
      puff.position.set(dx, L.footH + L.floorT + 0.007 * S * dSc, dz);
      puff.rotation.y = rand() * Math.PI;
      animGroup.add(puff);
    }
    puffGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.floorT + 0.012 * S, L.zFront - 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', brushOffset, [blockCenterX, L.brushBlockH * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dustpan_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(brushOffset, {
    name: 'col_brush_body',
    type: 'box',
    parentNode: brushOffset,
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