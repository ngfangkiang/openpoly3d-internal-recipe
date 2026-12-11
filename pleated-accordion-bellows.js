// Asset: pleated_accordion_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted pleated accordion forge bellows with articulated upper paddle, multi-fold leather gusset, brass tuyere nozzle, and optional cradle stand.

export const meta = {
  id: 'pleated_accordion_bellows',
  name: 'Pleated Accordion Bellows',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_pump', 'crafting_station_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'forge', 'bellows', 'accordion', 'artisan', 'blacksmith', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front brass tuyere nozzle tip for air-blast or ember puff VFX',
    top_stack: 'Top center of upper bellows paddle for small tools or resting props',
    interior_socket: 'Internal pleated bellows air chamber center for status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'dwarven_forge', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    pleatCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasForgeStand: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Bellows',
      values: { colorway: 'artisan_oak', accentColor: '', bellowsWidth: 0.52, pleatCount: 6, hasForgeStand: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Handheld Bellows',
      values: { colorway: 'artisan_oak', accentColor: '', bellowsWidth: 0.42, pleatCount: 4, hasForgeStand: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Bellows',
      values: { colorway: 'dwarven_forge', accentColor: '', bellowsWidth: 0.64, pleatCount: 8, hasForgeStand: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Ember-Lit Night Bellows',
      values: { colorway: 'dwarven_forge', accentColor: '#FF9E2C', bellowsWidth: 0.54, pleatCount: 6, hasForgeStand: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Royal Hearth Bellows',
      values: { colorway: 'royal_velvet', accentColor: '#00E5FF', bellowsWidth: 0.58, pleatCount: 7, hasForgeStand: false, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'forged_tongs_rack',
    'glowing_coal_brazier',
    'quench_water_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'dwarven_forge', 'royal_velvet'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsWidth = clamp(options.bellowsWidth, 0.42, 0.64, 0.52);
  const pleatCount = clampInt(options.pleatCount, 4, 8, 6);
  const hasForgeStand = options.hasForgeStand !== undefined ? Boolean(options.hasForgeStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bellowsWidth, pleatCount, hasForgeStand, openAmount, nightMode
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
    artisan_oak:   { wood: '#9C6B3F', leather: '#5A3A22', trimLeather: '#3F2716', brass: '#D4A24C', iron: '#3A414A', ember: '#FF9E2C' },
    dwarven_forge: { wood: '#5E3D26', leather: '#473026', trimLeather: '#2E1E18', brass: '#E0A842', iron: '#2F353F', ember: '#FF6B2B' },
    royal_velvet:  { wood: '#6E3B2E', leather: '#8C2836', trimLeather: '#591822', brass: '#E8BC54', iron: '#383E4A', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const halfW = bellowsWidth * 0.5;
  const chamberLen = 0.54;
  const handleLen = 0.24;
  const paddleThick = 0.036;
  const standH = hasForgeStand ? 0.165 : 0.038;
  const lowerPaddleBotY = standH;
  const lowerPaddleTopY = lowerPaddleBotY + paddleThick;
  const minStackH = 0.115 + pleatCount * 0.011;
  const hingeY = lowerPaddleTopY + minStackH * 0.5;
  const chamberCenterZ = -0.04;
  const hingeZ = chamberCenterZ + chamberLen * 0.5 + 0.015;
  const nozzleLen = 0.26;
  const nozzleTipZ = hingeZ + 0.055 + nozzleLen;
  const maxOpenRad = 24 * Math.PI / 180;
  const openRad = openAmount * maxOpenRad;
  const rNozzleBase = 0.052;
  const rNozzleTip = 0.022;
  const rCollar = 0.064;
  const rMedallion = Math.min(halfW * 0.42, 0.105);
  const rStud = 0.010;
  const rFoot = 0.026;
  const rPin = 0.012;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    bellowsWidth, halfW, chamberLen, handleLen, paddleThick, standH,
    lowerPaddleBotY, lowerPaddleTopY, minStackH, hingeY, chamberCenterZ,
    hingeZ, nozzleLen, nozzleTipZ, maxOpenRad, openRad, pleatCount,
    hasForgeStand, rNozzleBase, rNozzleTip, rCollar, rMedallion, rStud,
    rFoot, rPin, smooth
  });

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matTrimLeather = makeMat('mat_bellows_trim_leather', 'secondary_trim', {
    color: pal.trimLeather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_trim_leather) matByName.mat_bellows_trim_leather.color.set(p.trimLeather);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.35);
    }
  });

  // 2D teardrop paddle outline (X = width, Y = Z-axis after +90 deg X rotation: +Y -> +Z nozzle, -Y -> -Z handle)
  const paddlePts = [
    [-0.072, L.chamberLen * 0.5 + 0.015],
    [0.072, L.chamberLen * 0.5 + 0.015],
    [L.halfW * 0.72, L.chamberLen * 0.24],
    [L.halfW, -0.02],
    [L.halfW * 0.90, -L.chamberLen * 0.28],
    [L.halfW * 0.44, -L.chamberLen * 0.46],
    [0.044, -L.chamberLen * 0.52],
    [0.046, -L.chamberLen * 0.5 - L.handleLen],
    [0.0, -L.chamberLen * 0.5 - L.handleLen - 0.026],
    [-0.046, -L.chamberLen * 0.5 - L.handleLen],
    [-0.044, -L.chamberLen * 0.52],
    [-L.halfW * 0.44, -L.chamberLen * 0.46],
    [-L.halfW * 0.90, -L.chamberLen * 0.28],
    [-L.halfW, -0.02],
    [-L.halfW * 0.72, L.chamberLen * 0.24]
  ];

  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, L.paddleThick, 0.008, {
    axis: 'z', cornerRadius: 0.014, bevelSegments: 2, smoothBevel: true
  }));

  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', paddleGeo, matWood));
  lowerPaddle.rotation.x = Math.PI / 2;
  lowerPaddle.position.set(0, L.lowerPaddleBotY + L.paddleThick * 0.5, L.chamberCenterZ);
  animGroup.add(lowerPaddle);

  // Lower brass perimeter studs
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const studAngles = [-2.55, -2.05, -1.55, -1.05, -0.55, 0.55, 1.05, 1.55, 2.05, 2.55];
  for (const [si, ang] of studAngles.entries()) {
    const sx = Math.sin(ang) * (L.halfW - 0.024);
    const sz = L.chamberCenterZ + Math.cos(ang) * (L.chamberLen * 0.44) - (Math.cos(ang) > 0 ? 0.015 : 0.0);
    const s = makeMesh(`bellows_lower_stud_${si + 1}`, studGeo, matBrass, false);
    s.position.set(sx, L.lowerPaddleBotY + L.paddleThick * 0.52, sz);
    animGroup.add(s);
  }

  // Lower handle leather grip wrap
  const gripGeo = makeRoundedBox(0.104, L.paddleThick + 0.014, 0.145, 0.014, 2, L.smooth);
  const lowerGrip = markNamedPart(makeMesh('bellows_lower_grip', gripGeo, matTrimLeather));
  lowerGrip.position.set(0, L.lowerPaddleBotY + L.paddleThick * 0.5, L.chamberCenterZ - L.chamberLen * 0.5 - L.handleLen * 0.52);
  animGroup.add(lowerGrip);

  // Rear hanging loop + brass eyelet on lower handle (back_34 detail)
  const eyeletGeo = makeLatheProfile([
    [0, -0.022], [0.020, -0.022], [0.024, -0.014], [0.024, 0.014], [0.020, 0.022], [0, 0.022]
  ], 14);
  const rearEyelet = makeMesh('bellows_rear_eyelet', eyeletGeo, matBrass);
  rearEyelet.position.set(0, L.lowerPaddleBotY + L.paddleThick * 0.5, L.chamberCenterZ - L.chamberLen * 0.5 - L.handleLen + 0.010);
  animGroup.add(rearEyelet);
  eyeletGeo.dispose();

  const loopPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    loopPts.push([Math.sin(a) * 0.036, Math.cos(a) * 0.010, -Math.cos(a) * 0.048 - 0.042]);
  }
  const hangLoopGeo = makeTaperedTube(loopPts, 0.008, 16, 8, { closed: true, profile: 'strap', aspect: 1.4 });
  const hangLoop = markNamedPart(makeMesh('bellows_hang_loop', hangLoopGeo, matTrimLeather));
  hangLoop.position.set(0, L.lowerPaddleBotY + L.paddleThick * 0.5, L.chamberCenterZ - L.chamberLen * 0.5 - L.handleLen - 0.008);
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // Bottom brass air-intake clapper valve ring
  const valveGeo = makeLatheProfile([
    [0, 0], [0.072, 0], [0.076, 0.008], [0.068, 0.016], [0, 0.016]
  ], 16);
  const intakeValve = makeMesh('bellows_intake_valve', valveGeo, matBrass);
  intakeValve.position.set(0, L.lowerPaddleBotY - 0.012, L.chamberCenterZ - 0.04);
  animGroup.add(intakeValve);
  valveGeo.dispose();

  // Support structure: forged bench cradle stand OR standalone tripod bun feet
  if (L.hasForgeStand) {
    const standFrontZ = L.chamberCenterZ + 0.14;
    const standRearZ = L.chamberCenterZ - 0.18;
    const standFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.028, 0.072, 0.008, 1, L.smooth));
    const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsWidth * 0.72, 0.032, 0.048, 0.009, 2, L.smooth));

    for (const [tag, fz, spanW] of [['front', standFrontZ, L.halfW * 0.56], ['rear', standRearZ, L.halfW * 0.68]]) {
      const bar = makeMesh(`stand_cradle_${tag}`, cradleBarGeo, matIron);
      bar.scale.x = (spanW * 2.15) / (L.bellowsWidth * 0.72);
      bar.position.set(0, L.lowerPaddleBotY - 0.008, fz);
      animGroup.add(bar);

      for (const sx of [-1, 1]) {
        const footX = sx * (spanW + 0.032);
        const foot = makeMesh(`stand_foot_${tag}_${sx > 0 ? 'l' : 'r'}`, standFootGeo, matBrass);
        foot.position.set(footX, 0.014, fz);
        animGroup.add(foot);

        const leg = makeStrutBetween(
          `stand_leg_${tag}_${sx > 0 ? 'l' : 'r'}`,
          [footX, 0.018, fz],
          [sx * (spanW * 0.85), L.lowerPaddleBotY + 0.008, fz],
          [0.018, 0.022],
          matIron,
          { embed: 0.012, radialSeg: 10, parent: animGroup }
        );
        if (leg) leg.castShadow = true;
      }
    }

    const stretcher = markNamedPart(makeStrutBetween(
      'stand_stretcher_beam',
      [0, L.standH * 0.44, standRearZ],
      [0, L.standH * 0.44, standFrontZ],
      0.022,
      matWood,
      { embed: 0.018, radialSeg: 10, parent: animGroup }
    ));
    if (stretcher) stretcher.castShadow = true;

    const crossF = makeStrutBetween(
      'stand_brace_f',
      [-L.halfW * 0.56, L.standH * 0.44, standFrontZ],
      [L.halfW * 0.56, L.standH * 0.44, standFrontZ],
      0.015,
      matIron,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
    const crossR = makeStrutBetween(
      'stand_brace_r',
      [-L.halfW * 0.68, L.standH * 0.44, standRearZ],
      [L.halfW * 0.68, L.standH * 0.44, standRearZ],
      0.015,
      matIron,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
    if (crossF && crossR) { crossF.castShadow = true; crossR.castShadow = true; }

    standFootGeo.dispose();
    cradleBarGeo.dispose();
  } else {
    const bunFootGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, 0.014], [L.rFoot * 0.78, L.standH + 0.010], [0, L.standH + 0.010]
    ], 12);
    const footCoords = [
      ['f', 0, L.chamberCenterZ + L.chamberLen * 0.34],
      ['rl', L.halfW * 0.56, L.chamberCenterZ - L.chamberLen * 0.24],
      ['rr', -L.halfW * 0.56, L.chamberCenterZ - L.chamberLen * 0.24]
    ];
    for (const [ft, fx, fz] of footCoords) {
      const fMesh = makeMesh(`bellows_bun_foot_${ft}`, bunFootGeo, matBrass);
      fMesh.position.set(fx, 0, fz);
      animGroup.add(fMesh);
    }
    bunFootGeo.dispose();
  }

  // Front hinge block, brass collar, ember core & tapered blast nozzle (tuyere)
  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148, L.minStackH + L.paddleThick * 1.15, 0.082, 0.014, 2, L.smooth));
  const hingeBlock = markNamedPart(makeMesh('bellows_hinge_block', hingeBlockGeo, matIron));
  hingeBlock.position.set(0, L.hingeY, L.hingeZ + 0.018);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.92, 0],
    [L.rCollar, 0.012],
    [L.rCollar * 0.96, 0.048],
    [L.rCollar * 1.04, 0.056],
    [L.rCollar * 0.88, 0.072],
    [0, 0.072]
  ], 18));
  const nozzleCollar = markNamedPart(makeMesh('bellows_nozzle_collar', collarGeo, matBrass));
  nozzleCollar.rotation.x = Math.PI / 2;
  nozzleCollar.position.set(0, L.hingeY, L.hingeZ + 0.036);
  animGroup.add(nozzleCollar);
  collarGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNozzleBase, 0],
    [L.rNozzleBase * 0.84, L.nozzleLen * 0.28],
    [L.rNozzleTip * 1.38, L.nozzleLen * 0.72],
    [L.rNozzleTip * 1.24, L.nozzleLen * 0.88],
    [L.rNozzleTip * 1.42, L.nozzleLen * 0.94],
    [L.rNozzleTip, L.nozzleLen],
    [0, L.nozzleLen]
  ], 18));
  const nozzleMesh = markNamedPart(makeMesh('bellows_nozzle_cone', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI / 2;
  nozzleMesh.position.set(0, L.hingeY, L.hingeZ + 0.055);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // Dark inner bore cap at nozzle tip
  const boreGeo = makeLatheProfile([
    [0, 0], [L.rNozzleTip * 0.68, 0], [L.rNozzleTip * 0.68, 0.012], [0, 0.012]
  ], 12);
  const boreMesh = makeMesh('bellows_nozzle_bore', boreGeo, matIron, false);
  boreMesh.rotation.x = Math.PI / 2;
  boreMesh.position.set(0, L.hingeY, L.nozzleTipZ - 0.008);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  // Controlled localized emissive ember sight-glass band on collar
  const emberRingGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 1.03, 0], [L.rCollar * 1.06, 0.012], [L.rCollar * 1.03, 0.024], [0, 0.024]
  ], 18);
  const emberCore = markNamedPart(makeMesh('bellows_ember_core', emberRingGeo, matEmber, false));
  emberCore.rotation.x = Math.PI / 2;
  emberCore.position.set(0, L.hingeY, L.hingeZ + 0.058);
  animGroup.add(emberCore);
  emberRingGeo.dispose();

  // Horizontal hinge axle pin bridging clevis ears
  const hingePin = makeStrutBetween(
    'bellows_hinge_pin',
    [-0.088, L.hingeY, L.hingeZ],
    [0.088, L.hingeY, L.hingeZ],
    L.rPin,
    matBrass,
    { embed: 0.004, radialSeg: 10, parent: animGroup }
  );
  if (hingePin) hingePin.castShadow = true;

  // Articulated upper paddle pivot (Zeroed Rest Pose; preview openAmount sunk into leverOffset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'bellows_paddle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [L.openRad, 0, 0] });

  const upperPaddleBotLocalY = L.minStackH * 0.5;
  const upperPaddleCenterLocalY = upperPaddleBotLocalY + L.paddleThick * 0.5;
  const upperPaddleLocalZ = L.chamberCenterZ - L.hingeZ;

  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', paddleGeo, matWood));
  upperPaddle.rotation.x = Math.PI / 2;
  upperPaddle.position.set(0, upperPaddleCenterLocalY, upperPaddleLocalZ);
  leverOffset.add(upperPaddle);
  paddleGeo.dispose();

  // Upper handle grip wrap
  const upperGrip = markNamedPart(makeMesh('bellows_upper_grip', gripGeo, matTrimLeather));
  upperGrip.position.set(0, upperPaddleCenterLocalY, upperPaddleLocalZ - L.chamberLen * 0.5 - L.handleLen * 0.52);
  leverOffset.add(upperGrip);
  gripGeo.dispose();

  // Upper brass perimeter studs
  for (const [si, ang] of studAngles.entries()) {
    const sx = Math.sin(ang) * (L.halfW - 0.024);
    const sz = upperPaddleLocalZ + Math.cos(ang) * (L.chamberLen * 0.44) - (Math.cos(ang) > 0 ? 0.015 : 0.0);
    const s = makeMesh(`bellows_upper_stud_${si + 1}`, studGeo, matBrass, false);
    s.position.set(sx, upperPaddleCenterLocalY + L.paddleThick * 0.46, sz);
    leverOffset.add(s);
  }
  studGeo.dispose();

  // Asymmetric left-side brass locking clasp on upper paddle
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.048, 0.036, 0.006, 1, L.smooth));
  const claspMesh = markNamedPart(makeMesh('bellows_side_clasp', claspGeo, matBrass));
  claspMesh.position.set(L.halfW * 0.48, upperPaddleCenterLocalY - 0.012, upperPaddleLocalZ - L.chamberLen * 0.42);
  claspMesh.rotation.z = -0.06 + (rand() - 0.5) * 0.04;
  leverOffset.add(claspMesh);
  claspGeo.dispose();

  // Top-down hero focal medallion + circular canvas decal crest
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.08, 0],
    [L.rMedallion * 1.12, 0.008],
    [L.rMedallion * 0.98, 0.016],
    [0, 0.016]
  ], 24));
  const topMedallion = markNamedPart(makeMesh('bellows_top_medallion', medallionGeo, matBrass));
  topMedallion.position.set(0, upperPaddleCenterLocalY + L.paddleThick * 0.5 - 0.004, upperPaddleLocalZ - 0.02);
  leverOffset.add(topMedallion);
  medallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bellows_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2516';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BC54';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 26, cy + 6);
    ctx2d.lineTo(cx, cy - 6);
    ctx2d.lineTo(cx - 26, cy + 6);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', cx, cy + 36, w * 0.62);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24
  });

  const decalDiam = L.rMedallion * 1.78;
  mountSurfaceDecal('bellows_crest_decal', topMedallion, matCrestDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: leverOffset
  });

  // Analytical pleated accordion bellows chamber loft connecting lower paddle to articulated upper paddle
  const hingeRadius = L.hingeZ - L.chamberCenterZ;
  const topAnchorY = L.hingeY + upperPaddleBotLocalY * Math.cos(L.openRad) + hingeRadius * Math.sin(L.openRad);
  const topAnchorZ = L.hingeZ + upperPaddleBotLocalY * Math.sin(L.openRad) - hingeRadius * Math.cos(L.openRad);
  const botAnchorY = L.lowerPaddleTopY - 0.012;
  const topEmbedY = topAnchorY + 0.012;

  const pleatProfile2D = [];
  const profileSegs = 20;
  for (let p = 0; p < profileSegs; p++) {
    const a = (p / profileSegs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const frontTaper = sa > 0 ? 1.0 - 0.58 * Math.pow(sa, 1.35) : 1.0 - 0.08 * Math.abs(sa);
    const px = ca * (L.halfW * 0.88) * frontTaper;
    const pz = sa * (L.chamberLen * 0.45);
    pleatProfile2D.push([px, pz]);
  }

  const totalStops = L.pleatCount * 2;
  const loftPath = [];
  const loftStations = [];
  for (let i = 0; i <= totalStops; i++) {
    const t = i / totalStops;
    const py = botAnchorY + t * (topEmbedY - botAnchorY);
    const pz = L.chamberCenterZ + t * (topAnchorZ - L.chamberCenterZ);
    const isValley = i % 2 === 1;
    const sc = isValley ? 0.80 : (i === 0 || i === totalStops ? 0.94 : 1.0);
    loftPath.push([0, py, pz]);
    loftStations.push({
      t,
      profile: pleatProfile2D,
      scaleX: sc,
      scaleY: sc
    });
  }

  const chamberGeo = makeLoftSurface(loftPath, loftStations, {
    tubularSeg: totalStops * 2,
    radialSeg: profileSegs,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: false,
    smoothCapNormals: false
  });
  const chamberMesh = markNamedPart(makeMesh('bellows_pleated_chamber', chamberGeo, matLeather));
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Sculpted outer pleat ridge piping rings for crisp accordion shadow definition
  const ringPts = pleatProfile2D.map(([px, pz]) => [px * 1.01, 0, pz * 1.01]);
  const pleatRibGeo = makeTaperedTube(ringPts, 0.0085, 24, 6, {
    closed: true, profile: 'd_trim', normalHint: [0, 1, 0]
  });
  for (let ri = 1; ri < L.pleatCount; ri++) {
    const t = (ri * 2) / totalStops;
    const py = botAnchorY + t * (topEmbedY - botAnchorY);
    const pz = L.chamberCenterZ + t * (topAnchorZ - L.chamberCenterZ);
    const rib = makeMesh(`bellows_pleat_rib_${ri}`, pleatRibGeo, matTrimLeather, false);
    rib.position.set(0, py, pz);
    rib.rotation.x = t * L.openRad;
    animGroup.add(rib);
  }
  pleatRibGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('vfx_muzzle', animGroup, [0, L.hingeY, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_breath']
  });
  addSocket('top_stack', leverOffset, [0, upperPaddleCenterLocalY + L.paddleThick * 0.5 + 0.016, upperPaddleLocalZ - 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, (botAnchorY + topAnchorY) * 0.5, L.chamberCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bellows_body',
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