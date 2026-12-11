// Asset: kayak_paddle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Upright two-piece expedition kayak paddle with feathered dihedral blades, indexed grips, quick-lock ferrule, and optional drip rings + safety leash.

export const meta = {
  id: 'kayak_paddle',
  name: 'Expedition Kayak Paddle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equippable_tool', 'two_handed_optional', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'paddle', 'water', 'expedition', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Primary lower hand grip zone along the indexed paddle shaft',
    grip_offhand: 'Upper off-hand grip zone for two-handed paddling',
    top_stack: 'Upper blade tip anchor for water trail VFX or hanging strap'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'cedar_artisan', 'glacier_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paddleLength: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.40,
      step: 0.05
    },
    bladeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.16,
      max: 0.25,
      step: 0.015
    },
    hasDripRingsAndLeash: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Expedition Paddle',
      values: { colorway: 'alpine_orange', accentColor: '', paddleLength: 2.15, bladeWidth: 0.20, hasDripRingsAndLeash: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Whitewater Paddle',
      values: { colorway: 'glacier_carbon', accentColor: '', paddleLength: 1.85, bladeWidth: 0.16, hasDripRingsAndLeash: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sea-Touring Paddle',
      values: { colorway: 'cedar_artisan', accentColor: '', paddleLength: 2.40, bladeWidth: 0.25, hasDripRingsAndLeash: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night-Rescue Reflective Paddle',
      values: { colorway: 'alpine_orange', accentColor: '#00E5FF', paddleLength: 2.20, bladeWidth: 0.21, hasDripRingsAndLeash: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Blade Artisan Cedar',
      values: { colorway: 'cedar_artisan', accentColor: '#FF9E2C', paddleLength: 2.00, bladeWidth: 0.24, hasDripRingsAndLeash: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'expedition_touring_kayak',
    'camp_life_vest',
    'waterproof_dry_bag',
    'wooden_lake_dock_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'cedar_artisan', 'glacier_carbon'], 'alpine_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paddleLength = clamp(options.paddleLength, 1.85, 2.40, 2.15);
  const bladeWidth = clamp(options.bladeWidth, 0.16, 0.25, 0.20);
  const hasDripRingsAndLeash = options.hasDripRingsAndLeash !== undefined ? Boolean(options.hasDripRingsAndLeash) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, paddleLength, bladeWidth, hasDripRingsAndLeash, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_orange:  { blade: '#E86428', shaft: '#4A525E', grip: '#2B3038', ferrule: '#D4A24C', rubber: '#262B32', tipGuard: '#3A414A', accent: '#00E5FF', badgeBg: '#1F2937' },
    cedar_artisan:  { blade: '#A96B3B', shaft: '#6E4726', grip: '#5A3A22', ferrule: '#D4A24C', rubber: '#332820', tipGuard: '#4A321F', accent: '#FF9E2C', badgeBg: '#3E2716' },
    glacier_carbon: { blade: '#2F6FD6', shaft: '#323842', grip: '#242930', ferrule: '#B8C4D0', rubber: '#22262E', tipGuard: '#1E293B', accent: '#00E5FF', badgeBg: '#172554' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalLen = paddleLength * S;
  const halfLen = totalLen * 0.5;
  const bladeLen = clamp(totalLen * 0.235, 0.36 * S, 0.56 * S, 0.48 * S);
  const bladeW = bladeWidth * S;
  const bladeThick = 0.020 * S;
  const shaftHalfLen = halfLen - bladeLen + 0.055 * S;
  const rShaft = 0.0175 * S;
  const rFerrule = 0.0235 * S;
  const ferruleHalfH = 0.068 * S;
  const rGrip = 0.0225 * S;
  const gripLen = 0.24 * S;
  const gripOffset = Math.min(shaftHalfLen * 0.48, 0.32 * S);
  const hoselLen = 0.088 * S;
  const dripOffset = shaftHalfLen - 0.055 * S;
  const rDrip = 0.044 * S;
  const featherRad = 0.58;

  const L = strictLayout({
    S, totalLen, halfLen, bladeLen, bladeW, bladeThick,
    shaftHalfLen, rShaft, rFerrule, ferruleHalfH,
    rGrip, gripLen, gripOffset, hoselLen, dripOffset, rDrip, featherRad
  });

  const matBlade = makeMat('mat_paddle_blade', 'primary_surface', {
    color: pal.blade,
    roughness: colorway === 'cedar_artisan' ? 0.50 : 0.40,
    metalness: 0.06,
    microKind: colorway === 'cedar_artisan' ? 'wood' : 'carbon_weave'
  });
  const matShaft = makeMat('mat_paddle_shaft', colorway === 'cedar_artisan' ? 'wood_natural' : 'secondary_trim', {
    color: pal.shaft,
    roughness: colorway === 'cedar_artisan' ? 0.70 : 0.58,
    metalness: colorway === 'cedar_artisan' ? 0.02 : 0.14,
    microKind: colorway === 'cedar_artisan' ? 'wood' : 'carbon_weave'
  });
  const matGrip = makeMat('mat_paddle_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.02,
    microKind: colorway === 'cedar_artisan' ? 'leather' : 'knurled_grip'
  });
  const matFerrule = makeMat('mat_paddle_ferrule', 'metal_hardware', {
    color: pal.ferrule,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_paddle_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matTipGuard = makeMat('mat_paddle_tip_guard', 'secondary_trim', {
    color: pal.tipGuard,
    roughness: 0.72,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_paddle_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_paddle_blade) matByName.mat_paddle_blade.color.set(p.blade);
    if (matByName.mat_paddle_shaft) matByName.mat_paddle_shaft.color.set(p.shaft);
    if (matByName.mat_paddle_grip) matByName.mat_paddle_grip.color.set(p.grip);
    if (matByName.mat_paddle_ferrule) matByName.mat_paddle_ferrule.color.set(p.ferrule);
    if (matByName.mat_paddle_rubber) matByName.mat_paddle_rubber.color.set(p.rubber);
    if (matByName.mat_paddle_tip_guard) matByName.mat_paddle_tip_guard.color.set(p.tipGuard);
    if (matByName.mat_paddle_accent) {
      matByName.mat_paddle_accent.color.set(aHex);
      setDayEmissive(matByName.mat_paddle_accent, aHex, 0.18);
      setNightEmissive(matByName.mat_paddle_accent, aHex, 1.35);
    }
  });

  // 1. Two-piece shaft halves (watertight lathe profiles)
  const makeShaftHalfGeo = (yStart, yEnd) => makeLatheProfile([
    [0, yStart],
    [L.rShaft * 0.96, yStart],
    [L.rShaft, yStart + 0.02 * S],
    [L.rShaft, yEnd - 0.02 * S],
    [L.rShaft * 0.96, yEnd],
    [0, yEnd]
  ], 16);

  const lowerShaftGeo = makeShaftHalfGeo(-L.shaftHalfLen, 0.008 * S);
  const lowerShaftMesh = markNamedPart(makeMesh('paddle_shaft_lower', lowerShaftGeo, matShaft));
  animGroup.add(lowerShaftMesh);
  lowerShaftGeo.dispose();

  const upperShaftGeo = makeShaftHalfGeo(-0.008 * S, L.shaftHalfLen);
  const upperShaftMesh = markNamedPart(makeMesh('paddle_shaft_upper', upperShaftGeo, matShaft));
  animGroup.add(upperShaftMesh);
  upperShaftGeo.dispose();

  // 2. Central quick-lock ferrule coupling + stepped collars + detent pin
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.ferruleHalfH],
    [L.rFerrule * 0.88, -L.ferruleHalfH],
    [L.rFerrule, -L.ferruleHalfH + 0.012 * S],
    [L.rFerrule, -0.014 * S],
    [L.rFerrule * 1.12, -0.010 * S],
    [L.rFerrule * 1.12, 0.010 * S],
    [L.rFerrule, 0.014 * S],
    [L.rFerrule, L.ferruleHalfH - 0.012 * S],
    [L.rFerrule * 0.88, L.ferruleHalfH],
    [0, L.ferruleHalfH]
  ], 18), 0.12);
  const ferruleMesh = markNamedPart(makeMesh('paddle_ferrule_coupler', ferruleGeo, matFerrule));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const detentBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, roleProfile.smoothness));
  const detentBoss = makeMesh('ferrule_detent_boss', detentBossGeo, matTipGuard);
  detentBoss.position.set(0, 0.032 * S, L.rFerrule * 0.88);
  animGroup.add(detentBoss);
  detentBossGeo.dispose();

  const detentPinGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const detentPin = makeMesh('ferrule_detent_pin', detentPinGeo, matAccent, false);
  detentPin.position.set(0, 0.032 * S, L.rFerrule + 0.009 * S);
  animGroup.add(detentPin);
  detentPinGeo.dispose();

  // 3. Ergonomic indexed grips with spiral wrap & retention rings
  const gripCoreGeo = makeLatheProfile([
    [0, -L.gripLen * 0.5],
    [L.rShaft * 1.06, -L.gripLen * 0.5],
    [L.rGrip * 0.96, -L.gripLen * 0.42],
    [L.rGrip * 1.08, 0],
    [L.rGrip * 0.96, L.gripLen * 0.42],
    [L.rShaft * 1.06, L.gripLen * 0.5],
    [0, L.gripLen * 0.5]
  ], 16);

  const gripWrapGeo = wrapRibbonOnSurface(
    (y) => {
      const u = Math.min(1, Math.abs(y) / (L.gripLen * 0.5));
      return L.rGrip * (1.07 - 0.10 * u * u);
    },
    -L.gripLen * 0.42,
    L.gripLen * 0.42,
    { turns: 6.5, samples: 72, thickness: 0.0045 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap' }
  );

  const retentionRingGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rGrip * 1.08, -0.011 * S],
    [L.rGrip * 1.16, -0.004 * S],
    [L.rGrip * 1.16, 0.004 * S],
    [L.rGrip * 1.08, 0.011 * S],
    [0, 0.011 * S]
  ], 16);

  const safetyBandGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rShaft * 1.14, -0.016 * S],
    [L.rShaft * 1.18, -0.008 * S],
    [L.rShaft * 1.18, 0.008 * S],
    [L.rShaft * 1.14, 0.016 * S],
    [0, 0.016 * S]
  ], 16);

  for (const [tag, sy] of [['lower', -1], ['upper', 1]]) {
    const gy = sy * L.gripOffset;
    const gCore = markNamedPart(makeMesh(`paddle_grip_${tag}`, gripCoreGeo, matRubber));
    gCore.position.set(0, gy, 0);
    animGroup.add(gCore);

    const gWrap = makeMesh(`paddle_grip_wrap_${tag}`, gripWrapGeo, matGrip);
    gWrap.position.set(0, gy, 0);
    animGroup.add(gWrap);

    for (const [rTag, rDir] of [['in', -sy], ['out', sy]]) {
      const rMesh = makeMesh(`grip_collar_${tag}_${rTag}`, retentionRingGeo, matFerrule);
      rMesh.position.set(0, gy + rDir * (L.gripLen * 0.5), 0);
      animGroup.add(rMesh);
    }

    const sBand = markNamedPart(makeMesh(`paddle_safety_band_${tag}`, safetyBandGeo, matAccent, false));
    sBand.position.set(0, gy + sy * (L.gripLen * 0.5 + 0.045 * S), 0);
    animGroup.add(sBand);
  }
  gripCoreGeo.dispose();
  gripWrapGeo.dispose();
  retentionRingGeo.dispose();
  safetyBandGeo.dispose();

  // 4. Expedition compass-wave badge decal (shared by both blades)
  const matBladeBadge = makeCanvasDecal('mat_paddle_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ferrule;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.62, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.38, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.50, w * 0.50, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.74, w * 0.78, h * 0.62);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXP-01', w * 0.5, h * 0.34, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.18, clipCircle: true });

  // 5. Asymmetric dihedral kayak blades (lower unfeathered, upper feathered)
  const hw = L.bladeW * 0.5;
  const bl = L.bladeLen;
  const bladePts2D = [
    [-0.028 * S, 0],
    [-hw * 0.68, bl * 0.22],
    [-hw * 1.00, bl * 0.56],
    [-hw * 0.94, bl * 0.82],
    [-hw * 0.48, bl * 0.96],
    [hw * 0.18, bl * 1.00],
    [hw * 0.76, bl * 0.90],
    [hw * 0.98, bl * 0.64],
    [hw * 0.74, bl * 0.28],
    [0.028 * S, 0]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts2D, L.bladeThick, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2,
    smoothBevel: true
  }), 0.14);

  const tipGuardPts2D = [
    [-hw * 0.78, bl * 0.84],
    [-hw * 0.48, bl * 0.965],
    [hw * 0.18, bl * 1.008],
    [hw * 0.76, bl * 0.905],
    [hw * 0.82, bl * 0.83],
    [hw * 0.62, bl * 0.88],
    [hw * 0.14, bl * 0.955],
    [-hw * 0.42, bl * 0.915]
  ];
  const tipGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipGuardPts2D, L.bladeThick * 1.32, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }), 0.12);

  const hoselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rShaft * 1.18, -0.024 * S],
    [L.rShaft * 1.34, 0.012 * S],
    [L.rShaft * 1.24, L.hoselLen * 0.72],
    [L.rShaft * 0.95, L.hoselLen],
    [0, L.hoselLen]
  ], 16), 0.10);

  const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [0, 0.02 * S, 0],
    [0, bl * 0.28, 0.002 * S],
    [0, bl * 0.56, 0.001 * S],
    [0, bl * 0.76, 0]
  ], [0.020 * S, 0.016 * S, 0.012 * S, 0.006 * S], 14, 10, {
    profile: 'd_trim', aspect: 0.92, normalHint: [0, 0, 1]
  }), 0.10);

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const [tag, sy, rotY] of [['bottom', -1, 0], ['top', 1, L.featherRad]]) {
    const bladeAssembly = markNamedPart(makeGroup(`blade_assembly_${tag}`));
    const rootY = sy * (L.halfLen - L.bladeLen);
    bladeAssembly.position.set(0, rootY, 0);
    bladeAssembly.rotation.set(sy < 0 ? Math.PI : 0, rotY, 0);
    animGroup.add(bladeAssembly);

    const hosel = makeMesh(`paddle_hosel_${tag}`, hoselGeo, matTipGuard);
    hosel.position.set(0, -0.022 * S, 0);
    bladeAssembly.add(hosel);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`hosel_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matFerrule);
      riv.position.set(0, 0.010 * S, sz * (L.rShaft * 1.28));
      bladeAssembly.add(riv);
    }

    const bladeMesh = markNamedPart(makeMesh(`paddle_blade_${tag}`, bladeGeo, matBlade));
    bladeAssembly.add(bladeMesh);

    const spineMesh = makeMesh(`paddle_spine_${tag}`, spineGeo, matShaft);
    bladeAssembly.add(spineMesh);

    const guardMesh = makeMesh(`paddle_tip_guard_${tag}`, tipGuardGeo, matTipGuard);
    bladeAssembly.add(guardMesh);

    mountSurfaceDecal(`paddle_badge_${tag}`, bladeMesh, matBladeBadge, [L.bladeW * 0.44, L.bladeW * 0.44], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, bl * 0.14],
      surfaceOffset: 0.0045 * S,
      parent: bladeAssembly
    });
  }
  bladeGeo.dispose();
  tipGuardGeo.dispose();
  hoselGeo.dispose();
  spineGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Drip Rings & Asymmetric Safety Leash Carabiner (structure knob)
  if (hasDripRingsAndLeash) {
    const dripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [L.rShaft * 1.18, -0.016 * S],
      [L.rShaft * 1.28, -0.006 * S],
      [L.rDrip, 0.012 * S],
      [L.rDrip * 0.96, 0.020 * S],
      [L.rShaft * 1.24, 0.008 * S],
      [L.rShaft * 1.14, 0.016 * S],
      [0, 0.016 * S]
    ], 18), 0.08);

    for (const [tag, sy] of [['bottom', -1], ['top', 1]]) {
      const drip = markNamedPart(makeMesh(`paddle_drip_ring_${tag}`, dripGeo, matRubber));
      drip.position.set(0, sy * L.dripOffset, 0);
      if (sy < 0) drip.rotation.x = Math.PI;
      animGroup.add(drip);
    }
    dripGeo.dispose();

    // Asymmetric focal accent: velcro leash wrap + anodized carabiner + coiled cord loop
    const leashY = -L.ferruleHalfH - 0.055 * S;
    const leashCollarGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rShaft * 1.32, -0.022 * S],
      [L.rShaft * 1.40, -0.014 * S],
      [L.rShaft * 1.40, 0.014 * S],
      [L.rShaft * 1.32, 0.022 * S],
      [0, 0.022 * S]
    ], 16);
    const leashCollar = markNamedPart(makeMesh('paddle_leash_collar', leashCollarGeo, matRubber));
    leashCollar.position.set(0, leashY, 0);
    animGroup.add(leashCollar);
    leashCollarGeo.dispose();

    const clipTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, roleProfile.smoothness));
    const clipTab = makeMesh('paddle_leash_tab', clipTabGeo, matTipGuard);
    clipTab.position.set(L.rShaft * 1.55, leashY, 0);
    animGroup.add(clipTab);
    clipTabGeo.dispose();

    const carabinerGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    const carabiner = markNamedPart(makeMesh('paddle_leash_carabiner', carabinerGeo, matFerrule));
    carabiner.position.set(L.rShaft * 1.55 + 0.022 * S, leashY - 0.016 * S, 0);
    carabiner.rotation.y = 0.25;
    animGroup.add(carabiner);
    carabinerGeo.dispose();

    const cordGeo = makeTaperedTube([
      [L.rShaft * 1.55 + 0.024 * S, leashY - 0.030 * S, 0],
      [L.rShaft * 1.85 + 0.026 * S, leashY - 0.075 * S, 0.014 * S],
      [L.rShaft * 1.60 + 0.010 * S, leashY - 0.125 * S, -0.008 * S],
      [L.rShaft * 1.10, leashY - 0.110 * S, -0.012 * S],
      [L.rShaft * 1.25, leashY - 0.012 * S, -0.006 * S]
    ], [0.0055 * S, 0.0060 * S, 0.0060 * S, 0.0055 * S, 0.0050 * S], 18, 8, {
      profile: 'round'
    });
    const cordMesh = makeMesh('paddle_leash_cord', cordGeo, matAccent, false);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  addSocket('grip', animGroup, [0, -L.gripOffset, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('grip_offhand', animGroup, [0, L.gripOffset, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('top_stack', animGroup, [0, L.halfLen, 0], [0, 0, 0], { accepts: ['vfx_trail', 'prop_small'] });

  addAutoCollider(animGroup, {
    name: 'col_paddle_main',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}