// Asset: yoga_mat | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'yoga_mat',
  name: 'Stylized Yoga Mat',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'exercise_mat', 'customizable_colorway'],
  sceneTags: ['yoga', 'mat', 'gym', 'fitness', 'wellness', 'studio', 'cork', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center practice zone on top of the yoga mat for props or foot IK placement',
    top_stack: 'Top surface of the companion cork block stack or mat head bolster'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_zen',
      options: ['sage_zen', 'coral_studio', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.55,
      max: 2.05,
      step: 0.10
    },
    hasRollCuff: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasYogaKit: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Zen Studio Mat',
      values: { colorway: 'sage_zen', accentColor: '', matLength: 1.80, hasRollCuff: true, hasYogaKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Mat',
      values: { colorway: 'midnight_slate', accentColor: '', matLength: 1.55, hasRollCuff: false, hasYogaKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Coral Studio Set',
      values: { colorway: 'coral_studio', accentColor: '', matLength: 2.05, hasRollCuff: true, hasYogaKit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Smart Flow Mat',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', matLength: 1.85, hasRollCuff: true, hasYogaKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat Coral Mat + Kit',
      values: { colorway: 'coral_studio', accentColor: '#FF9E2C', matLength: 1.70, hasRollCuff: false, hasYogaKit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kettlebell_set',
    'adjustable_dumbbell',
    'foam_roller',
    'gym_water_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_zen', 'coral_studio', 'midnight_slate'], 'sage_zen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 1.55, 2.05, 1.80);
  const hasRollCuff = options.hasRollCuff !== undefined ? Boolean(options.hasRollCuff) : true;
  const hasYogaKit = options.hasYogaKit !== undefined ? Boolean(options.hasYogaKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, hasRollCuff, hasYogaKit, nightMode, scale: S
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
    sage_zen: {
      foam: '#6B9080',
      grip: '#2F3E3B',
      trim: '#A4C3B2',
      strap: '#E9DFCE',
      cork: '#C89F72',
      steel: '#C4CFD8',
      brass: '#D4A24C',
      bottle: '#4C7A6B',
      led: '#5CE1E6'
    },
    coral_studio: {
      foam: '#D96B62',
      grip: '#473034',
      trim: '#F2A699',
      strap: '#FFF3E4',
      cork: '#CFA476',
      steel: '#CFD8E0',
      brass: '#E0AE52',
      bottle: '#E68A73',
      led: '#FF9E2C'
    },
    midnight_slate: {
      foam: '#3A4A63',
      grip: '#202733',
      trim: '#697E9E',
      strap: '#D4DCE6',
      cork: '#B8926A',
      steel: '#B8C4D0',
      brass: '#C9A258',
      bottle: '#2D3A4E',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_zen;
  const ledHex = resolveHex(accentColor, pal.led);

  const matW = 0.66 * S;
  const matL = matLength * S;
  const baseH = 0.006 * S;
  const topH = 0.012 * S;
  const matTopY = baseH + topH;
  const halfW = matW * 0.5;
  const halfL = matL * 0.5;
  const rRoll = 0.078 * S;
  const blockW = 0.23 * S;
  const blockH = 0.095 * S;
  const blockD = 0.15 * S;
  const rBottle = 0.042 * S;
  const bottleH = 0.24 * S;

  const L = strictLayout({
    S, matW, matL, baseH, topH, matTopY, halfW, halfL,
    rRoll, blockW, blockH, blockD, rBottle, bottleH,
    smooth: roleProfile.smoothness || 2.35
  });

  const matFoam = makeMat('mat_yoga_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_yoga_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_yoga_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_yoga_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_yoga_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.02, microKind: 'cork'
  });
  const matSteel = makeMat('mat_yoga_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_yoga_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBottle = makeMat('mat_yoga_bottle', 'primary_surface', {
    color: pal.bottle, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
  });
  const matLed = makeMat('mat_yoga_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_zen;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_yoga_foam) matByName.mat_yoga_foam.color.set(p.foam);
    if (matByName.mat_yoga_grip) matByName.mat_yoga_grip.color.set(p.grip);
    if (matByName.mat_yoga_trim) matByName.mat_yoga_trim.color.set(p.trim);
    if (matByName.mat_yoga_strap) matByName.mat_yoga_strap.color.set(p.strap);
    if (matByName.mat_yoga_cork) matByName.mat_yoga_cork.color.set(p.cork);
    if (matByName.mat_yoga_steel) matByName.mat_yoga_steel.color.set(p.steel);
    if (matByName.mat_yoga_brass) matByName.mat_yoga_brass.color.set(p.brass);
    if (matByName.mat_yoga_bottle) matByName.mat_yoga_bottle.color.set(p.bottle);
    if (matByName.mat_yoga_led) {
      matByName.mat_yoga_led.color.set(lHex);
      setDayEmissive(matByName.mat_yoga_led, lHex, 0.18);
      setNightEmissive(matByName.mat_yoga_led, lHex, 1.45);
    }
  });

  const matGroup = makeGroup('yoga_mat_group');
  animGroup.add(matGroup);

  const gripBase = markNamedPart(makeMesh(
    'mat_grip_base',
    makeRoundedBox(L.matW - 0.008 * S, L.baseH, L.matL - 0.008 * S, 0.004 * S, 1, 2.4),
    matGrip
  ));
  gripBase.position.set(0, L.baseH * 0.5, 0);
  matGroup.add(gripBase);

  const topPad = markNamedPart(makeMesh(
    'mat_top_pad',
    makeRoundedBox(L.matW, L.topH, L.matL, 0.006 * S, 2, L.smooth),
    matFoam
  ));
  topPad.position.set(0, L.baseH + L.topH * 0.5, 0);
  matGroup.add(topPad);

  const sideTrimGeo = makeRoundedBox(0.012 * S, L.topH + 0.003 * S, L.matL - 0.024 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const sideTrim = makeMesh(`mat_trim_${sgn > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sgn * (L.halfW + 0.002 * S), L.baseH + L.topH * 0.5 + 0.001 * S, 0);
    matGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  const endTrimGeo = makeRoundedBox(L.matW - 0.024 * S, L.topH + 0.003 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const endTrim = makeMesh(`mat_trim_${sgn > 0 ? 'f' : 'b'}`, endTrimGeo, matTrim);
    endTrim.position.set(0, L.baseH + L.topH * 0.5 + 0.001 * S, sgn * (L.halfL + 0.002 * S));
    matGroup.add(endTrim);
  }
  endTrimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.topH + 0.006 * S, 0.042 * S, 0.008 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`mat_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matGrip);
      corner.position.set(sx * (L.halfW - 0.012 * S), L.baseH + L.topH * 0.5 + 0.002 * S, sz * (L.halfL - 0.012 * S));
      matGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const rEyelet = 0.014 * S;
  const eyeletGeo = new THREE.TorusGeometry(rEyelet, 0.0045 * S, 8, 14);
  const washerGeo = new THREE.CylinderGeometry(rEyelet * 1.18, rEyelet * 1.18, 0.005 * S, 12);
  for (const sgn of [-1, 1]) {
    const ex = sgn * (L.halfW - 0.11 * S);
    const ez = L.halfL - 0.048 * S;
    const eyelet = makeMesh(`mat_eyelet_${sgn > 0 ? 'l' : 'r'}`, eyeletGeo, matBrass);
    eyelet.rotation.x = Math.PI * 0.5;
    eyelet.position.set(ex, L.matTopY + 0.003 * S, ez);
    const washer = makeMesh(`mat_eyelet_washer_${sgn > 0 ? 'l' : 'r'}`, washerGeo, matGrip);
    washer.position.set(ex, L.matTopY + 0.0015 * S, ez);
    matGroup.add(eyelet, washer);
  }
  eyeletGeo.dispose();
  washerGeo.dispose();

  const gripBarGeo = makeRoundedBox(L.matW * 0.72, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.5);
  const barZList = [
    ['f1', L.halfL - 0.16 * S],
    ['f2', L.halfL - 0.21 * S],
    ['b1', -L.halfL + 0.24 * S],
    ['b2', -L.halfL + 0.29 * S]
  ];
  for (const [bTag, bz] of barZList) {
    const bar = makeMesh(`mat_grip_bar_${bTag}`, gripBarGeo, matTrim);
    bar.position.set(0, L.matTopY + 0.002 * S, bz);
    matGroup.add(bar);
  }
  gripBarGeo.dispose();

  const smartBarZ = L.halfL - 0.042 * S;
  const smartBar = markNamedPart(makeMesh(
    'mat_smart_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.matW * 0.34, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.5)),
    matSteel
  ));
  smartBar.position.set(0, L.matTopY + 0.006 * S, smartBarZ);
  const smartLed = markNamedPart(makeMesh(
    'mat_smart_led',
    makeRoundedBox(L.matW * 0.22, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4),
    matLed,
    false
  ));
  smartLed.position.set(0, L.matTopY + 0.013 * S, smartBarZ);
  matGroup.add(smartBar, smartLed);

  const brandTab = markNamedPart(makeMesh(
    'mat_brand_tag',
    makeRoundedBox(0.088 * S, 0.006 * S, 0.038 * S, 0.002 * S, 1, 2.4),
    matStrap
  ));
  brandTab.position.set(-L.halfW + 0.075 * S, L.matTopY + 0.0025 * S, L.halfL - 0.095 * S);
  matGroup.add(brandTab);

  const rivetGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.032 * S], [2, 0.032 * S]]) {
    const riv = makeMesh(`mat_brand_rivet_${ri}`, rivetGeo, matBrass);
    riv.position.set(-L.halfW + 0.075 * S + rx, L.matTopY + 0.006 * S, L.halfL - 0.095 * S);
    matGroup.add(riv);
  }
  rivetGeo.dispose();

  const matGuideDecal = makeCanvasDecal('mat_alignment_guide_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 248, 236, 0.85)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w * 0.5, h - 44);
    ctx2d.moveTo(44, h * 0.5);
    ctx2d.lineTo(w - 44, h * 0.5);
    ctx2d.moveTo(64, h * 0.25);
    ctx2d.lineTo(w - 64, h * 0.25);
    ctx2d.moveTo(64, h * 0.75);
    ctx2d.lineTo(w - 64, h * 0.75);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 58, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255, 248, 236, 0.78)';
    for (let k = 0; k < 8; k++) {
      const ang = (k * Math.PI) / 4;
      ctx2d.save();
      ctx2d.translate(w * 0.5 + Math.cos(ang) * 32, h * 0.5 + Math.sin(ang) * 32);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = 'rgba(255, 248, 236, 0.90)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ZEN FLOW STUDIO', w * 0.5, h - 54, w - 120);
  }, { width: 256, height: 512, roughness: 0.76, metalness: 0.02 });

  mountSurfaceDecal('mat_alignment_decal', topPad, matGuideDecal, [L.matW * 0.76, L.matL * 0.52], {
    face: '+y',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: matGroup
  });

  let stackTopY = L.matTopY;
  let stackPos = [0, L.matTopY, -L.halfL + 0.14 * S];

  if (hasRollCuff) {
    const rollZ = -L.halfL + L.rRoll + 0.032 * S;
    const rollY = L.matTopY + L.rRoll - 0.006 * S;
    const rollHalfLen = L.halfW + 0.006 * S;

    const rollGeo = makeLatheProfile([
      [0, -rollHalfLen],
      [L.rRoll * 0.88, -rollHalfLen],
      [L.rRoll, -rollHalfLen + 0.014 * S],
      [L.rRoll, rollHalfLen - 0.014 * S],
      [L.rRoll * 0.88, rollHalfLen],
      [0, rollHalfLen]
    ], 18);
    const rollMesh = markNamedPart(makeMesh('roll_outer_shell', rollGeo, matFoam));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.position.set(0, rollY, rollZ);
    matGroup.add(rollMesh);
    rollGeo.dispose();

    const spiralMidGeo = new THREE.TorusGeometry(L.rRoll * 0.56, 0.011 * S, 8, 16);
    const spiralCoreGeo = new THREE.CylinderGeometry(L.rRoll * 0.24, L.rRoll * 0.24, 0.010 * S, 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const midRing = makeMesh(`roll_spiral_mid_${tag}`, spiralMidGeo, matGrip);
      midRing.rotation.y = Math.PI * 0.5;
      midRing.position.set(sgn * (rollHalfLen + 0.001 * S), rollY, rollZ);
      const coreCap = makeMesh(`roll_core_${tag}`, spiralCoreGeo, matTrim);
      coreCap.rotation.z = Math.PI * 0.5;
      coreCap.position.set(sgn * (rollHalfLen + 0.002 * S), rollY, rollZ);
      matGroup.add(midRing, coreCap);
    }
    spiralMidGeo.dispose();
    spiralCoreGeo.dispose();

    const rStrap = L.rRoll + 0.006 * S;
    const strapPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      strapPts.push([0, Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 20, 6, {
      closed: true, profile: 'strap', aspect: 2.8, widthHint: [1, 0, 0]
    });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.032 * S, 0.003 * S, 1, 2.5));
    const claspGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 12);
    const strapX = L.matW * 0.28;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const strap = markNamedPart(makeMesh(`roll_strap_${tag}`, strapGeo, matStrap));
      strap.position.set(sgn * strapX, rollY, rollZ);
      const buckle = makeMesh(`roll_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(sgn * strapX, rollY + L.rRoll + 0.008 * S, rollZ + 0.018 * S);
      const clasp = makeMesh(`roll_strap_clasp_${tag}`, claspGeo, matBrass);
      clasp.position.set(sgn * strapX, rollY + L.rRoll + 0.014 * S, rollZ - 0.012 * S);
      matGroup.add(strap, buckle, clasp);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
    claspGeo.dispose();

    const handlePts = [
      [-strapX, rollY + L.rRoll + 0.014 * S, rollZ - 0.012 * S],
      [-strapX * 0.45, rollY + L.rRoll + 0.056 * S, rollZ - 0.012 * S],
      [strapX * 0.45, rollY + L.rRoll + 0.056 * S, rollZ - 0.012 * S],
      [strapX, rollY + L.rRoll + 0.014 * S, rollZ - 0.012 * S]
    ];
    const carryHandle = markNamedPart(makeMesh(
      'roll_carry_handle',
      makeTaperedTube(handlePts, 0.006 * S, 16, 6, { profile: 'strap', aspect: 2.6, widthHint: [0, 0, 1] }),
      matStrap
    ));
    matGroup.add(carryHandle);

    stackTopY = rollY + L.rRoll;
    stackPos = [0, stackTopY, rollZ];
  }

  if (hasYogaKit) {
    const kitGroup = makeGroup('yoga_kit_group');
    animGroup.add(kitGroup);

    const blockX = L.halfW + L.blockW * 0.5 + 0.065 * S;
    const blockZ = -L.halfL * 0.28;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.014 * S, 2, 2.3));

    const blockBot = markNamedPart(makeMesh('yoga_block_bot', blockGeo, matCork));
    blockBot.position.set(blockX, L.blockH * 0.5, blockZ);
    blockBot.rotation.y = (rand() - 0.5) * 0.05;

    const blockTop = markNamedPart(makeMesh('yoga_block_top', blockGeo, matCork));
    blockTop.position.set(blockX + 0.004 * S, L.blockH * 1.5 - 0.001 * S, blockZ - 0.004 * S);
    blockTop.rotation.y = 0.06 + (rand() - 0.5) * 0.04;
    kitGroup.add(blockBot, blockTop);
    blockGeo.dispose();

    const blockBadge = makeMesh(
      'yoga_block_badge',
      makeRoundedBox(0.064 * S, 0.004 * S, 0.032 * S, 0.0015 * S, 1, 2.4),
      matBrass
    );
    blockBadge.position.set(blockX + 0.004 * S, L.blockH * 2.0 + 0.001 * S, blockZ - 0.004 * S);
    blockBadge.rotation.y = blockTop.rotation.y;
    kitGroup.add(blockBadge);

    const bottleX = L.halfW + L.rBottle + 0.085 * S;
    const bottleZ = blockZ + L.blockD * 0.5 + L.rBottle + 0.065 * S;

    const bumperGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 1.04, 0],
      [L.rBottle * 1.06, 0.036 * S],
      [L.rBottle * 0.96, 0.042 * S],
      [0, 0.042 * S]
    ], 14);
    const bottleBumper = makeMesh('bottle_base_bumper', bumperGeo, matGrip);
    bottleBumper.position.set(bottleX, 0, bottleZ);
    bumperGeo.dispose();

    const bodyGeo = makeLatheProfile([
      [0, 0.032 * S],
      [L.rBottle * 0.98, 0.032 * S],
      [L.rBottle, L.bottleH * 0.68],
      [L.rBottle * 0.72, L.bottleH * 0.84],
      [L.rBottle * 0.68, L.bottleH * 0.88],
      [0, L.bottleH * 0.88]
    ], 16);
    const bottleBody = markNamedPart(makeMesh('bottle_body', bodyGeo, matBottle));
    bottleBody.position.set(bottleX, 0, bottleZ);
    bodyGeo.dispose();

    const neckGeo = makeLatheProfile([
      [0, L.bottleH * 0.84],
      [L.rBottle * 0.74, L.bottleH * 0.84],
      [L.rBottle * 0.74, L.bottleH * 0.90],
      [0, L.bottleH * 0.90]
    ], 14);
    const bottleNeck = makeMesh('bottle_neck_ring', neckGeo, matSteel);
    bottleNeck.position.set(bottleX, 0, bottleZ);
    neckGeo.dispose();

    const ledRing = makeMesh('bottle_led_ring', new THREE.TorusGeometry(L.rBottle * 0.75, 0.004 * S, 8, 16), matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(bottleX, L.bottleH * 0.885, bottleZ);

    const capGeo = makeLatheProfile([
      [0, L.bottleH * 0.89],
      [L.rBottle * 0.76, L.bottleH * 0.89],
      [L.rBottle * 0.76, L.bottleH * 1.02],
      [L.rBottle * 0.66, L.bottleH * 1.05],
      [0, L.bottleH * 1.05]
    ], 14);
    const bottleCap = markNamedPart(makeMesh('bottle_cap', capGeo, matGrip));
    bottleCap.position.set(bottleX, 0, bottleZ);
    capGeo.dispose();

    const capLoop = makeMesh('bottle_carry_loop', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matSteel);
    capLoop.position.set(bottleX, L.bottleH * 1.08, bottleZ);

    kitGroup.add(bottleBumper, bottleBody, bottleNeck, ledRing, bottleCap, capLoop);

    addAutoCollider(kitGroup, {
      name: 'col_yoga_kit',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });

    stackTopY = L.blockH * 2.0;
    stackPos = [blockX + 0.004 * S, stackTopY, blockZ - 0.004 * S];
  }

  addSocket('tabletop_center', animGroup, [0, L.matTopY, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addSocket('top_stack', animGroup, stackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(matGroup, {
    name: 'col_yoga_mat',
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