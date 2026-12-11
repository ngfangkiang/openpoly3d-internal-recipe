// Asset: angled_broom_and_dustpan | Pack: interior | OpenPoly3D V1.0 Recipe
// Upright standing angled broom & hinged windbreak dustpan set with comb teeth and optional clip-on detail brush.
// Rig: hinge_mechanism (lid_pivot on dustpan upper-rear rim) | Align: bottom-only

export const meta = {
  id: 'angled_broom_and_dustpan',
  name: 'Angled Broom and Dustpan',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'cleaning_tool_set', 'customizable_colorway'],
  sceneTags: ['broom', 'dustpan', 'cleaning', 'interior', 'household', 'utility', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside the dustpan scoop cavity for swept debris or small pickups',
    top_stack: 'Top surface of the hinged dustpan windbreak lid',
    grip: 'Broom handle upper grip anchor for handheld tool pairing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_mint',
      options: ['nordic_mint', 'terracotta_oak', 'studio_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasCaddyBrush: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Mint Set',
      values: { colorway: 'nordic_mint', accentColor: '', handleHeight: 1.22, hasCaddyBrush: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closet Duo',
      values: { colorway: 'studio_charcoal', accentColor: '', handleHeight: 0.95, hasCaddyBrush: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Workshop Set',
      values: { colorway: 'terracotta_oak', accentColor: '', handleHeight: 1.45, hasCaddyBrush: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'LED Dust-Finder Mode',
      values: { colorway: 'studio_charcoal', accentColor: '#00E5FF', handleHeight: 1.25, hasCaddyBrush: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Terracotta Set',
      values: { colorway: 'terracotta_oak', accentColor: '#FF9E2C', handleHeight: 1.15, hasCaddyBrush: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'utility_mop_and_bucket',
    'wall_cleaning_caddy_rack',
    'pedal_kitchen_trash_bin',
    'laundry_wicker_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_mint', 'terracotta_oak', 'studio_charcoal'], 'nordic_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.95, 1.45, 1.22);
  const hasCaddyBrush = options.hasCaddyBrush !== undefined ? Boolean(options.hasCaddyBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasCaddyBrush, openAmount, nightMode, scale: S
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
    nordic_mint: {
      body: '#68B4A0',
      pole: '#D4B082',
      rubber: '#343C44',
      metal: '#B8C4D0',
      bristle: '#E8DEC8',
      tip: '#438977',
      led: '#00E5FF'
    },
    terracotta_oak: {
      body: '#C86D4E',
      pole: '#9C6B3F',
      rubber: '#3A312C',
      metal: '#D4A24C',
      bristle: '#E2C99E',
      tip: '#7E422E',
      led: '#FF9E2C'
    },
    studio_charcoal: {
      body: '#48505C',
      pole: '#7E8894',
      rubber: '#232830',
      metal: '#C4CFD9',
      bristle: '#C6CCD4',
      tip: '#D94A4A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const poleH = handleHeight * S;
  const panW = 0.28 * S;
  const panD = 0.26 * S;
  const panH = 0.112 * S;
  const panX = -0.095 * S;
  const panZ = 0.01 * S;
  const panWallT = 0.014 * S;
  const panPoleZ = panZ - panD * 0.5 - 0.044 * S;
  const panPoleTopY = poleH * 0.86;
  const lidHingeY = panH + 0.008 * S;
  const lidHingeZ = panZ - panD * 0.5 + 0.012 * S;
  const clipY = poleH * 0.58;

  const broomW = 0.25 * S;
  const broomD = 0.056 * S;
  const broomX = 0.195 * S;
  const broomZ = panPoleZ + 0.012 * S;
  const bristleHShort = 0.112 * S;
  const bristleHTall = 0.162 * S;
  const shroudH = 0.072 * S;
  const shroudMidY = (bristleHShort + bristleHTall) * 0.5 + shroudH * 0.35;
  const rPole = 0.015 * S;
  const rGrip = 0.022 * S;
  const rFerrule = 0.021 * S;

  const L = strictLayout({
    S,
    poleH,
    panW,
    panD,
    panH,
    panX,
    panZ,
    panWallT,
    panPoleZ,
    panPoleTopY,
    lidHingeY,
    lidHingeZ,
    clipY,
    broomW,
    broomD,
    broomX,
    broomZ,
    bristleHShort,
    bristleHTall,
    shroudH,
    shroudMidY,
    rPole,
    rGrip,
    rFerrule
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_cleaner_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04
  });
  const matPole = makeMat('mat_cleaner_pole', 'wood_natural', {
    color: pal.pole, roughness: 0.70, metalness: 0.04, microKind: 'wood'
  });
  const matRubber = makeMat('mat_cleaner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cleaner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBristle = makeMat('mat_broom_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTip = makeMat('mat_broom_tip', 'secondary_trim', {
    color: pal.tip, roughness: 0.76, metalness: 0.02
  });
  const matLed = makeMat('mat_dustpan_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cleaner_body) matByName.mat_cleaner_body.color.set(p.body);
    if (matByName.mat_cleaner_pole) matByName.mat_cleaner_pole.color.set(p.pole);
    if (matByName.mat_cleaner_rubber) matByName.mat_cleaner_rubber.color.set(p.rubber);
    if (matByName.mat_cleaner_metal) matByName.mat_cleaner_metal.color.set(p.metal);
    if (matByName.mat_broom_bristle) matByName.mat_broom_bristle.color.set(p.bristle);
    if (matByName.mat_broom_tip) matByName.mat_broom_tip.color.set(p.tip);
    if (matByName.mat_dustpan_led) {
      matByName.mat_dustpan_led.color.set(lHex);
      setDayEmissive(matByName.mat_dustpan_led, lHex, 0.15);
      setNightEmissive(matByName.mat_dustpan_led, lHex, 1.45);
    }
  });

  // ---- 1. DUSTPAN SCOOP BASE, CHEEKS, RUBBER LIP & COMB TEETH ----
  const panFloorGeo = makeRoundedBox(L.panW - L.panWallT * 1.4, 0.016 * S, L.panD, 0.005 * S, 2, smoothVal);
  const panFloor = markNamedPart(makeMesh('dustpan_floor', panFloorGeo, matBody));
  panFloor.position.set(L.panX, 0.008 * S, L.panZ);
  animGroup.add(panFloor);
  panFloorGeo.dispose();

  const cheekPts = [
    [-L.panD * 0.5, 0.004 * S],
    [L.panD * 0.5, 0.004 * S],
    [L.panD * 0.5 - 0.010 * S, 0.026 * S],
    [L.panD * 0.16, L.panH * 0.64],
    [-L.panD * 0.5 + 0.018 * S, L.panH],
    [-L.panD * 0.5, L.panH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.panWallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`dustpan_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(L.panX + sgn * (L.panW * 0.5 - L.panWallT * 0.5), 0, L.panZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const backWallH = L.panH - 0.008 * S;
  const backWallGeo = makeRoundedBox(L.panW - L.panWallT * 1.6, backWallH, 0.018 * S, 0.005 * S, 2, smoothVal);
  const backWall = markNamedPart(makeMesh('dustpan_back_wall', backWallGeo, matBody));
  backWall.position.set(L.panX, 0.010 * S + backWallH * 0.5, L.panZ - L.panD * 0.5 + 0.009 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const lipPts = [
    [-0.008 * S, 0.001 * S],
    [0.044 * S, 0.0005 * S],
    [0.042 * S, 0.006 * S],
    [-0.008 * S, 0.016 * S]
  ];
  const lipGeo = makeBeveledExtrude(lipPts, L.panW - 0.006 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  });
  const rubberLip = markNamedPart(makeMesh('dustpan_rubber_lip', lipGeo, matRubber));
  rubberLip.position.set(L.panX, 0, L.panZ + L.panD * 0.5);
  animGroup.add(rubberLip);
  lipGeo.dispose();

  const combBarW = L.panW * 0.74;
  const combBarGeo = makeRoundedBox(combBarW, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const combBar = markNamedPart(makeMesh('dustpan_comb_bar', combBarGeo, matRubber));
  combBar.position.set(L.panX, L.panH - 0.016 * S, L.panZ - L.panD * 0.5 + 0.022 * S);
  animGroup.add(combBar);
  combBarGeo.dispose();

  const toothGeo = makeRoundedBox(0.011 * S, 0.026 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.6, taper: 0.45 });
  const toothCount = 7;
  for (let i = 0; i < toothCount; i++) {
    const u = i / (toothCount - 1) - 0.5;
    const tooth = makeMesh(`dustpan_comb_tooth_${i + 1}`, toothGeo, matRubber);
    tooth.position.set(L.panX + u * (combBarW - 0.024 * S), L.panH - 0.001 * S, L.panZ - L.panD * 0.5 + 0.024 * S);
    tooth.rotation.x = 0.22;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // ---- 2. HINGED WINDBREAK LID (lid_pivot at upper-rear rim) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.panX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidLen = L.panD * 0.62;
  const lidW = L.panW + 0.008 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, 0.018 * S, lidLen, 0.006 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('dustpan_windbreak_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0.006 * S, lidLen * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = makeRoundedBox(lidW * 0.86, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const lidRim = makeMesh('dustpan_lid_front_trim', lidRimGeo, matRubber);
  lidRim.position.set(0, 0.008 * S, lidLen - 0.006 * S);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const ledBarGeo = makeRoundedBox(lidW * 0.52, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const ledBar = markNamedPart(makeMesh('dustpan_led_finder', ledBarGeo, matLed, false));
  ledBar.position.set(0, 0.007 * S, lidLen + 0.002 * S);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.014 * S], [0.012 * S, -0.014 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(10, 8));
  for (const sgn of [-1, 1]) {
    const kn = makeMesh(`dustpan_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sgn * (lidW * 0.34), 0, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_cleaner_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWEEP PRO', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('dustpan_lid_badge', lidMesh, matBadgeDecal, [0.115 * S, 0.042 * S], {
    face: '+y',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- 3. DUSTPAN REAR YOKE, UPRIGHT HANDLE & SNAP-IN BROOM CLIP ----
  const yokeHubY = L.panH * 0.68;
  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.044 * S, 0.010 * S, 2, 2.6));
  const yokeHub = markNamedPart(makeMesh('dustpan_yoke_hub', yokeHubGeo, matMetal));
  yokeHub.position.set(L.panX, yokeHubY, L.panPoleZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `dustpan_yoke_arm_${sgn > 0 ? 'l' : 'r'}`,
      [L.panX + sgn * 0.018 * S, yokeHubY, L.panPoleZ],
      [L.panX + sgn * (L.panW * 0.28), L.panH * 0.54, L.panZ - L.panD * 0.5 + 0.012 * S],
      0.011 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S, radialSeg: lodSeg(8, 6) }
    );
  }

  const panPoleBaseY = yokeHubY + 0.010 * S;
  const panPoleLen = L.panPoleTopY - panPoleBaseY - 0.13 * S;
  const panPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.15, 0],
    [L.rPole, 0.03 * S],
    [L.rPole, panPoleLen],
    [0, panPoleLen]
  ], lodSeg(12, 8));
  const panPole = markNamedPart(makeMesh('dustpan_handle_pole', panPoleGeo, matPole));
  panPole.position.set(L.panX, panPoleBaseY, L.panPoleZ);
  animGroup.add(panPole);
  panPoleGeo.dispose();

  const gripLen = 0.15 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.20, 0],
    [L.rGrip, 0.025 * S],
    [L.rGrip * 1.06, gripLen * 0.55],
    [L.rGrip * 0.94, gripLen * 0.90],
    [L.rGrip * 0.68, gripLen],
    [0, gripLen]
  ], lodSeg(12, 8));
  const panGrip = markNamedPart(makeMesh('dustpan_handle_grip', gripGeo, matRubber));
  panGrip.position.set(L.panX, panPoleBaseY + panPoleLen - 0.012 * S, L.panPoleZ);
  animGroup.add(panGrip);

  const ringCollarGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.06, 0], [L.rGrip * 1.08, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  const panGripRing = makeMesh('dustpan_grip_collar', ringCollarGeo, matMetal);
  panGripRing.position.set(L.panX, panPoleBaseY + panPoleLen - 0.018 * S, L.panPoleZ);
  animGroup.add(panGripRing);

  const hangLoopGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, lodSeg(14, 10));
  const panLoop = makeMesh('dustpan_hang_loop', hangLoopGeo, matBody);
  panLoop.position.set(L.panX, panPoleBaseY + panPoleLen + gripLen - 0.004 * S, L.panPoleZ);
  animGroup.add(panLoop);

  // Snap-in clip collar bridging dustpan pole -> broom pole
  const clipHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.046 * S, 0.008 * S, 2, 2.6));
  const clipHub = markNamedPart(makeMesh('dustpan_clip_collar', clipHubGeo, matBody));
  clipHub.position.set(L.panX, L.clipY, L.panPoleZ);
  animGroup.add(clipHub);
  clipHubGeo.dispose();

  makeStrutBetween(
    'dustpan_clip_bridge',
    [L.panX, L.clipY, L.panPoleZ],
    [L.broomX - 0.018 * S, L.clipY, L.broomZ],
    0.011 * S,
    matMetal,
    { parent: animGroup, embed: 0.014 * S, radialSeg: lodSeg(8, 6) }
  );

  const clipJawGeo = makeBeveledExtrude([
    [-0.026 * S, -0.024 * S],
    [0.022 * S, -0.024 * S],
    [0.022 * S, -0.013 * S],
    [-0.013 * S, -0.013 * S],
    [-0.013 * S, 0.013 * S],
    [0.022 * S, 0.013 * S],
    [0.022 * S, 0.024 * S],
    [-0.026 * S, 0.024 * S]
  ], 0.036 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const clipJaw = markNamedPart(makeMesh('dustpan_broom_clip', clipJawGeo, matRubber));
  clipJaw.position.set(L.broomX, L.clipY, L.broomZ);
  animGroup.add(clipJaw);
  clipJawGeo.dispose();

  // ---- 4. ANGLED BROOM HEAD, LAYERED BRISTLES & HANDLE ----
  const halfBW = L.broomW * 0.5;
  const evalBristleTopY = (xLocal) => {
    const t = (xLocal + halfBW) / L.broomW;
    return L.bristleHShort + t * (L.bristleHTall - L.bristleHShort);
  };

  // Core angled bristle wedge (flat bottom on y = 0, sloped top)
  const bristleCorePts = [
    [-halfBW, 0],
    [halfBW, 0],
    [halfBW - 0.006 * S, L.bristleHTall + 0.010 * S],
    [-halfBW + 0.006 * S, L.bristleHShort + 0.010 * S]
  ];
  const bristleCoreGeo = makeBeveledExtrude(bristleCorePts, L.broomD * 0.78, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const bristleCore = markNamedPart(makeMesh('broom_bristle_core', bristleCoreGeo, matBristle));
  bristleCore.position.set(L.broomX, 0, L.broomZ);
  animGroup.add(bristleCore);
  bristleCoreGeo.dispose();

  // 7 sculpted bristle tuft ribs for tactile depth from front & back
  const tuftCount = 7;
  for (let i = 0; i < tuftCount; i++) {
    const u = (i + 0.5) / tuftCount - 0.5;
    const xLoc = u * (L.broomW - 0.028 * S);
    const tH = evalBristleTopY(xLoc) - 0.004 * S;
    const tuftGeo = makeRoundedBox(0.024 * S, tH, L.broomD * 0.94, 0.006 * S, {
      segments: 1, smoothness: 2.4, taper: 0.86
    });
    const tuft = makeMesh(`broom_bristle_tuft_${i + 1}`, tuftGeo, matBristle);
    tuft.position.set(L.broomX + xLoc, tH * 0.5, L.broomZ);
    animGroup.add(tuft);
    tuftGeo.dispose();
  }

  // Flagged split-tip accent band along bottom sweeping edge
  const tipBandGeo = makeRoundedBox(L.broomW + 0.006 * S, 0.024 * S, L.broomD * 1.02, 0.005 * S, 1, 2.5);
  const tipBand = markNamedPart(makeMesh('broom_bristle_tip_band', tipBandGeo, matTip));
  tipBand.position.set(L.broomX, 0.012 * S, L.broomZ);
  animGroup.add(tipBand);
  tipBandGeo.dispose();

  // Angled broom shroud cap (follows exact 14-degree slope)
  const shroudPts = [
    [-halfBW - 0.006 * S, L.bristleHShort - 0.014 * S],
    [halfBW + 0.006 * S, L.bristleHTall - 0.014 * S],
    [halfBW - 0.008 * S, L.bristleHTall + L.shroudH * 0.72],
    [0.036 * S, L.bristleHTall + L.shroudH * 0.95],
    [-0.036 * S, L.bristleHShort + L.shroudH * 1.12],
    [-halfBW + 0.008 * S, L.bristleHShort + L.shroudH * 0.74]
  ];
  const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.broomD + 0.014 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const shroudMesh = markNamedPart(makeMesh('broom_angled_shroud', shroudGeo, matBody));
  shroudMesh.position.set(L.broomX, 0, L.broomZ);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Rubber furniture-guard bumpers at left/right shroud ends
  const bumperGeo = makeRoundedBox(0.018 * S, 0.044 * S, L.broomD + 0.024 * S, 0.007 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const bY = sgn > 0 ? L.bristleHTall + 0.016 * S : L.bristleHShort + 0.016 * S;
    const bumper = makeMesh(`broom_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(L.broomX + sgn * (halfBW + 0.004 * S), bY, L.broomZ);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  mountSurfaceDecal('broom_shroud_badge', shroudMesh, matBadgeDecal, [0.095 * S, 0.034 * S], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Ferrule collar + upright broom handle + ergonomic top grip
  const ferruleBaseY = L.shroudMidY + 0.022 * S;
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 1.35, 0],
    [L.rFerrule * 1.15, 0.032 * S],
    [L.rPole * 1.12, 0.072 * S],
    [0, 0.072 * S]
  ], lodSeg(12, 8));
  const broomFerrule = markNamedPart(makeMesh('broom_neck_ferrule', ferruleGeo, matMetal));
  broomFerrule.position.set(L.broomX, ferruleBaseY, L.broomZ);
  animGroup.add(broomFerrule);
  ferruleGeo.dispose();

  const broomPoleBaseY = ferruleBaseY + 0.056 * S;
  const broomPoleLen = L.poleH - broomPoleBaseY - gripLen + 0.012 * S;
  const broomPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole, 0],
    [L.rPole, broomPoleLen],
    [0, broomPoleLen]
  ], lodSeg(12, 8));
  const broomPole = markNamedPart(makeMesh('broom_handle_pole', broomPoleGeo, matPole));
  broomPole.position.set(L.broomX, broomPoleBaseY, L.broomZ);
  animGroup.add(broomPole);
  broomPoleGeo.dispose();

  const broomGrip = markNamedPart(makeMesh('broom_handle_grip', gripGeo, matRubber));
  broomGrip.position.set(L.broomX, broomPoleBaseY + broomPoleLen - 0.012 * S, L.broomZ);
  animGroup.add(broomGrip);

  const broomGripRing = makeMesh('broom_grip_collar', ringCollarGeo, matMetal);
  broomGripRing.position.set(L.broomX, broomPoleBaseY + broomPoleLen - 0.018 * S, L.broomZ);
  animGroup.add(broomGripRing);

  const broomLoop = makeMesh('broom_hang_loop', hangLoopGeo, matBody);
  broomLoop.position.set(L.broomX, broomPoleBaseY + broomPoleLen + gripLen - 0.004 * S, L.broomZ);
  animGroup.add(broomLoop);

  gripGeo.dispose();
  ringCollarGeo.dispose();
  hangLoopGeo.dispose();

  // ---- 5. STRUCTURE KNOB: CLIP-ON MINI DETAIL BRUSH & REAR UTILITY HOOK ----
  if (hasCaddyBrush) {
    const caddyY = L.poleH * 0.42;
    const caddyCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.040 * S, 0.044 * S, 0.008 * S, 2, 2.6));
    const caddyCollar = markNamedPart(makeMesh('caddy_brush_holster', caddyCollarGeo, matBody));
    caddyCollar.position.set(L.panX, caddyY, L.panPoleZ);
    animGroup.add(caddyCollar);
    caddyCollarGeo.dispose();

    const brushX = L.panX - 0.068 * S;
    makeStrutBetween(
      'caddy_brush_arm',
      [L.panX, caddyY, L.panPoleZ],
      [brushX + 0.010 * S, caddyY, L.panPoleZ],
      0.009 * S,
      matMetal,
      { parent: animGroup, embed: 0.010 * S, radialSeg: lodSeg(8, 6) }
    );

    const miniBackGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const miniBack = markNamedPart(makeMesh('caddy_detail_brush_body', miniBackGeo, matBody));
    miniBack.position.set(brushX, caddyY - 0.015 * S, L.panPoleZ);
    animGroup.add(miniBack);
    miniBackGeo.dispose();

    const miniBristleGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    const miniBristle = makeMesh('caddy_detail_brush_bristles', miniBristleGeo, matBristle);
    miniBristle.position.set(brushX - 0.022 * S, caddyY - 0.022 * S, L.panPoleZ);
    animGroup.add(miniBristle);
    miniBristleGeo.dispose();

    const miniGripGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.014 * S, 0.045 * S], [0.010 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(10, 8));
    const miniGrip = makeMesh('caddy_detail_brush_handle', miniGripGeo, matRubber);
    miniGrip.position.set(brushX, caddyY + 0.038 * S, L.panPoleZ);
    animGroup.add(miniGrip);
    miniGripGeo.dispose();

    // Rear hanging hook on back of dustpan pole (-Z detail for back_34 view)
    const hookGeo = makeBeveledExtrude([
      [-0.012 * S, 0.020 * S],
      [0.012 * S, 0.020 * S],
      [0.012 * S, -0.028 * S],
      [0.034 * S, -0.028 * S],
      [0.034 * S, -0.006 * S],
      [0.024 * S, -0.006 * S],
      [0.024 * S, -0.018 * S],
      [-0.012 * S, -0.018 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const rearHook = makeMesh('dustpan_rear_utility_hook', hookGeo, matMetal);
    rearHook.position.set(L.panX, caddyY, L.panPoleZ - 0.024 * S);
    rearHook.rotation.y = Math.PI;
    animGroup.add(rearHook);
    hookGeo.dispose();
  }

  // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('interior_socket', animGroup, [L.panX, 0.032 * S, L.panZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.018 * S, lidLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip', animGroup, [L.broomX, L.poleH - gripLen * 0.5, L.broomZ], [0, 0, 0], {
    provides: 'tool',
    accepts: ['vfx_status']
  });

  addAutoCollider([panFloor, backWall, rubberLip], {
    name: 'col_dustpan_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bristleCore, shroudMesh], {
    name: 'col_broom_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([panPole, broomPole, broomGrip], {
    name: 'col_handles_upright',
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