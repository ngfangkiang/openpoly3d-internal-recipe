// Asset: giant_clothespin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant wooden clothespin with articulated spring-loaded jaw hinge.
// Features double-coil torsion spring, brand stamps, optional metal reinforcement, and clamped banner.

export const meta = {
  id: 'giant_clothespin',
  name: 'Giant Clothespin',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_clamp', 'spring_hinge', 'customizable_colorway'],
  sceneTags: ['clothespin', 'giant', 'minigame', 'obstacle', 'wood', 'spring', 'prop', 'stylized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the circular jaw keyhole for clamped pickups or status VFX',
    top_stack: 'Crown of the stationary rear handle for stacking small props or trophies',
    slot_1: 'Crown of the articulated front handle that moves with the clamp lever'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_birch',
      options: ['natural_birch', 'painted_arcade', 'industrial_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.6,
      step: 0.1
    },
    hasMetalReinforcement: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClampedBanner: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Birch Clothespin',
      values: {
        colorway: 'natural_birch',
        accentColor: '',
        pinHeight: 2.0,
        hasMetalReinforcement: true,
        hasClampedBanner: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Minimalist Wooden Pin',
      values: {
        colorway: 'natural_birch',
        accentColor: '',
        pinHeight: 1.4,
        hasMetalReinforcement: false,
        hasClampedBanner: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Arcade Snapper',
      values: {
        colorway: 'painted_arcade',
        accentColor: '',
        pinHeight: 2.6,
        hasMetalReinforcement: true,
        hasClampedBanner: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Workshop Clamp',
      values: {
        colorway: 'industrial_walnut',
        accentColor: '#00E5FF',
        pinHeight: 2.1,
        hasMetalReinforcement: true,
        hasClampedBanner: false,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Playful Banner Pin',
      values: {
        colorway: 'painted_arcade',
        accentColor: '#FF9E2C',
        pinHeight: 1.8,
        hasMetalReinforcement: false,
        hasClampedBanner: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'giant_laundry_basket',
    'oversized_spool_of_thread',
    'bouncy_spring_bumper',
    'giant_sewing_button_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_birch', 'painted_arcade', 'industrial_walnut'], 'natural_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 1.4, 2.6, 2.0);
  const hasMetalReinforcement = options.hasMetalReinforcement !== undefined ? Boolean(options.hasMetalReinforcement) : true;
  const hasClampedBanner = options.hasClampedBanner !== undefined ? Boolean(options.hasClampedBanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pinHeight, hasMetalReinforcement, hasClampedBanner, openAmount, nightMode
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
    natural_birch: {
      wood: '#C89B65',
      trim: '#8A5D36',
      spring: '#B8C4D0',
      iron: '#3E4652',
      brass: '#D4A24C',
      cloth: '#C93B4B',
      glow: '#FF9E2C'
    },
    painted_arcade: {
      wood: '#2F6FD6',
      trim: '#1E468A',
      spring: '#D2DCE6',
      iron: '#363E4A',
      brass: '#F2C14E',
      cloth: '#FFF6E5',
      glow: '#00E5FF'
    },
    industrial_walnut: {
      wood: '#6E4726',
      trim: '#4A2F19',
      spring: '#9AA6B5',
      iron: '#2E343D',
      brass: '#D89B3C',
      cloth: '#3B8C5A',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_birch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = pinHeight / 2.0;
  const H = pinHeight;
  const pinW = 0.42 * S;
  const halfW = pinW * 0.5;
  const springY = 0.44 * H;
  const keyholeY = 0.24 * H;
  const seamGap = 0.008 * S;
  const uInnerBase = seamGap * 0.5;
  const uOuterBase = 0.165 * S;
  const uOuterMid = 0.185 * S;
  const uOuterTop = 0.255 * S;
  const uInnerTop = 0.135 * S;
  const handleTopCenterZ = (uOuterTop + uInnerTop) * 0.5;
  const rAxle = 0.040 * S;
  const rCoil = 0.070 * S;
  const rWire = 0.020 * S;
  const rRivet = 0.014 * S;
  const coilStartX = halfW + 0.016 * S;
  const coilEndX = halfW + 0.088 * S;

  const L = strictLayout({
    S, H, pinW, halfW, springY, keyholeY, seamGap,
    uInnerBase, uOuterBase, uOuterMid, uOuterTop, uInnerTop,
    handleTopCenterZ, rAxle, rCoil, rWire, rRivet, coilStartX, coilEndX,
    hasMetalReinforcement, hasClampedBanner
  });

  const matWood = makeMat('mat_pin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSpring = makeMat('mat_pin_spring', 'metal_hardware', {
    color: pal.spring,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_pin_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_birch;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pin_wood) matByName.mat_pin_wood.color.set(p.wood);
    if (matByName.mat_pin_trim) matByName.mat_pin_trim.color.set(p.trim);
    if (matByName.mat_pin_spring) matByName.mat_pin_spring.color.set(p.spring);
    if (matByName.mat_pin_iron) matByName.mat_pin_iron.color.set(p.iron);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_cloth) matByName.mat_pin_cloth.color.set(p.cloth);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.35);
    }
  });

  const baseProfile = [
    [L.uInnerBase, 0.008 * S],
    [L.uOuterBase * 0.88, 0.008 * S],
    [L.uOuterBase, 0.045 * S],
    [L.uOuterMid, 0.40 * L.H],
    [L.uOuterMid - 0.026 * S, 0.422 * L.H],
    [L.uOuterMid - 0.026 * S, 0.458 * L.H],
    [L.uOuterMid, 0.48 * L.H],
    [L.uOuterTop, 0.96 * L.H],
    [L.uOuterTop - 0.026 * S, L.H],
    [L.uInnerTop + 0.016 * S, L.H],
    [L.uInnerTop, 0.96 * L.H],
    [L.uInnerBase + 0.018 * S, 0.50 * L.H],
    [L.uInnerBase + 0.046 * S, 0.468 * L.H],
    [L.uInnerBase + 0.056 * S, 0.44 * L.H],
    [L.uInnerBase + 0.046 * S, 0.412 * L.H],
    [L.uInnerBase, 0.37 * L.H],
    [L.uInnerBase + 0.042 * S, 0.28 * L.H],
    [L.uInnerBase + 0.052 * S, 0.24 * L.H],
    [L.uInnerBase + 0.042 * S, 0.20 * L.H],
    [L.uInnerBase, 0.14 * L.H]
  ];

  const rearPts = baseProfile.map(([u, v]) => [-u, v]).reverse();
  const frontPts = baseProfile.map(([u, v]) => [u, v - L.springY]);

  const rearGeo = makeBeveledExtrude(rearPts, L.pinW, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const rearMesh = markNamedPart(makeMesh('clothespin_rear_body', rearGeo, matWood));
  animGroup.add(rearMesh);
  rearGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW * 0.88, 0.018 * S, L.uOuterBase * 0.78, 0.006 * S, 2, 2.4));
  const rearFootPad = makeMesh('clothespin_rear_foot_pad', footPadGeo, matTrim);
  rearFootPad.position.set(0, 0.009 * S, -(L.uOuterBase * 0.48));
  animGroup.add(rearFootPad);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.springY, 0], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.30, 0, 0] });

  const frontGeo = makeBeveledExtrude(frontPts, L.pinW, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const frontMesh = markNamedPart(makeMesh('clothespin_front_body', frontGeo, matWood));
  leverOffset.add(frontMesh);
  frontGeo.dispose();

  const frontFootPad = makeMesh('clothespin_front_foot_pad', footPadGeo, matTrim);
  frontFootPad.position.set(0, -L.springY + 0.009 * S, L.uOuterBase * 0.48);
  leverOffset.add(frontFootPad);
  footPadGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW * 0.72, 0.026 * S, 0.020 * S, 0.008 * S, 2, 2.3));
  const slopeAngle = Math.atan2(L.uOuterTop - L.uOuterMid, 0.48 * L.H);
  for (const [idx, yFrac] of [0.78, 0.84, 0.90].entries()) {
    const tSlope = (yFrac - 0.48) / 0.48;
    const zOuter = L.uOuterMid + (L.uOuterTop - L.uOuterMid) * tSlope;
    const yWorld = yFrac * L.H;

    const rearRib = makeMesh(`clothespin_rear_grip_rib_${idx + 1}`, ribGeo, matTrim);
    rearRib.position.set(0, yWorld, -(zOuter + 0.004 * S));
    rearRib.rotation.x = -slopeAngle;
    animGroup.add(rearRib);

    const frontRib = makeMesh(`clothespin_front_grip_rib_${idx + 1}`, ribGeo, matTrim);
    frontRib.position.set(0, yWorld - L.springY, zOuter + 0.004 * S);
    frontRib.rotation.x = slopeAngle;
    leverOffset.add(frontRib);
  }
  ribGeo.dispose();

  const axleHalfLen = L.coilEndX + 0.032 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen],
    [L.rAxle * 0.85, -axleHalfLen],
    [L.rAxle * 1.18, -axleHalfLen + 0.016 * S],
    [L.rAxle * 1.18, -L.coilEndX],
    [L.rAxle, -L.coilEndX + 0.006 * S],
    [L.rAxle, L.coilEndX - 0.006 * S],
    [L.rAxle * 1.18, L.coilEndX],
    [L.rAxle * 1.18, axleHalfLen - 0.016 * S],
    [L.rAxle * 0.85, axleHalfLen],
    [0, axleHalfLen]
  ], 18);
  const axleMesh = markNamedPart(makeMesh('spring_fulcrum_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.springY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.springY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sx of [-1, 1]) {
    const coreGem = makeMesh(`spring_hub_core_${sx > 0 ? 'l' : 'r'}`, coreGemGeo, matGlow, false);
    coreGem.position.set(sx * (axleHalfLen + 0.006 * S), 0, 0);
    coreGem.scale.set(0.55, 1.0, 1.0);
    corePivot.add(coreGem);
  }
  coreGemGeo.dispose();

  const grooveZ = L.uOuterMid - 0.010 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const helixPts = [];
    const turns = 3.25;
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      const xPos = sx * (L.coilStartX + (L.coilEndX - L.coilStartX) * t);
      const yPos = L.springY + Math.sin(ang) * L.rCoil;
      const zPos = Math.cos(ang) * L.rCoil;
      helixPts.push([xPos, yPos, zPos]);
    }
    const coilGeo = makeTaperedTube(helixPts, L.rWire, 36, 10, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`spring_coil_${tag}`, coilGeo, matSpring));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const rearArmPts = [
      [sx * L.coilStartX, L.springY + L.rCoil * 0.72, -L.rCoil * 0.68],
      [sx * (L.halfW + 0.012 * S), L.springY + 0.020 * S, -grooveZ * 0.82],
      [sx * (L.halfW - 0.015 * S), L.springY, -grooveZ],
      [sx * (L.halfW * 0.45), L.springY, -grooveZ]
    ];
    const rearArmGeo = makeTaperedTube(rearArmPts, L.rWire * 0.92, 16, 8, { capEnds: true });
    animGroup.add(makeMesh(`spring_arm_rear_${tag}`, rearArmGeo, matSpring));
    rearArmGeo.dispose();

    const frontArmPts = [
      [sx * L.coilStartX, L.rCoil * 0.72, L.rCoil * 0.68],
      [sx * (L.halfW + 0.012 * S), 0.020 * S, grooveZ * 0.82],
      [sx * (L.halfW - 0.015 * S), 0, grooveZ],
      [sx * (L.halfW * 0.45), 0, grooveZ]
    ];
    const frontArmGeo = makeTaperedTube(frontArmPts, L.rWire * 0.92, 16, 8, { capEnds: true });
    leverOffset.add(makeMesh(`spring_arm_front_${tag}`, frontArmGeo, matSpring));
    frontArmGeo.dispose();
  }

  const bridgePtsRear = [[-L.halfW * 0.55, L.springY, -grooveZ], [L.halfW * 0.55, L.springY, -grooveZ]];
  const bridgeRearGeo = makeTaperedTube(bridgePtsRear, L.rWire * 0.95, 8, 8, { capEnds: true });
  animGroup.add(makeMesh('spring_bridge_rear', bridgeRearGeo, matSpring));
  bridgeRearGeo.dispose();

  const bridgePtsFront = [[-L.halfW * 0.55, 0, grooveZ], [L.halfW * 0.55, 0, grooveZ]];
  const bridgeFrontGeo = makeTaperedTube(bridgePtsFront, L.rWire * 0.95, 8, 8, { capEnds: true });
  leverOffset.add(makeMesh('spring_bridge_front', bridgeFrontGeo, matSpring));
  bridgeFrontGeo.dispose();

  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW * 0.48, 0.095 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const rearKeeper = markNamedPart(makeMesh('spring_keeper_rear', keeperGeo, matIron));
  rearKeeper.position.set(0, L.springY, -(grooveZ + 0.006 * S));
  animGroup.add(rearKeeper);

  const frontKeeper = markNamedPart(makeMesh('spring_keeper_front', keeperGeo, matIron));
  frontKeeper.position.set(0, 0, grooveZ + 0.006 * S);
  leverOffset.add(frontKeeper);
  keeperGeo.dispose();

  for (const sx of [-1, 1]) {
    const rearRiv = makeMesh(`keeper_rivet_rear_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rearRiv.position.set(sx * L.pinW * 0.16, L.springY, -(grooveZ + 0.020 * S));
    animGroup.add(rearRiv);

    const frontRiv = makeMesh(`keeper_rivet_front_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    frontRiv.position.set(sx * L.pinW * 0.16, 0, grooveZ + 0.020 * S);
    leverOffset.add(frontRiv);
  }

  if (L.hasMetalReinforcement) {
    const jawGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW + 0.016 * S, 0.11 * S, 0.048 * S, 0.010 * S, 2, 2.4));
    const rearGuard = markNamedPart(makeMesh('jaw_guard_rear', jawGuardGeo, matIron));
    rearGuard.position.set(0, 0.078 * S, -(L.uOuterBase - 0.016 * S));
    animGroup.add(rearGuard);

    const frontGuard = markNamedPart(makeMesh('jaw_guard_front', jawGuardGeo, matIron));
    frontGuard.position.set(0, -L.springY + 0.078 * S, L.uOuterBase - 0.016 * S);
    leverOffset.add(frontGuard);
    jawGuardGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW + 0.014 * S, 0.036 * S, (L.uOuterTop - L.uInnerTop) + 0.012 * S, 0.010 * S, 2, 2.3));
    const rearCap = makeMesh('handle_crown_cap_rear', crownCapGeo, matBrass);
    rearCap.position.set(0, L.H - 0.010 * S, -L.handleTopCenterZ);
    animGroup.add(rearCap);

    const frontCap = makeMesh('handle_crown_cap_front', crownCapGeo, matBrass);
    frontCap.position.set(0, L.H - L.springY - 0.010 * S, L.handleTopCenterZ);
    leverOffset.add(frontCap);
    crownCapGeo.dispose();

    for (const sx of [-1, 1]) {
      const rJawR = makeMesh(`jaw_rivet_rear_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rJawR.position.set(sx * L.pinW * 0.34, 0.078 * S, -(L.uOuterBase + 0.008 * S));
      animGroup.add(rJawR);

      const fJawR = makeMesh(`jaw_rivet_front_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      fJawR.position.set(sx * L.pinW * 0.34, -L.springY + 0.078 * S, L.uOuterBase + 0.008 * S);
      leverOffset.add(fJawR);
    }
  }
  rivetGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_pin_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT PIN', w * 0.5, h * 0.40, w - 64);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('NO. 01 HEAVY', w * 0.5, h * 0.72, w - 64);
  }, { width: 320, height: 160, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('clothespin_front_stamp', frontMesh, matStampDecal, [0.24 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, 0.20 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: leverOffset
  });
  mountSurfaceDecal('clothespin_rear_stamp', rearMesh, matStampDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, 0.22 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasClampedBanner) {
    const bannerW = 0.50 * S;
    const bannerH = 0.26 * S;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.016 * S, {
      segX: 12,
      segY: 6,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.92,
      curveZ: 0.035 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2,
      centered: true
    });
    const bannerMesh = markNamedPart(makeMesh('clamped_banner_cloth', bannerGeo, matCloth));
    bannerMesh.position.set(L.halfW + bannerW * 0.44, L.keyholeY - 0.015 * S, -0.006 * S);
    bannerMesh.rotation.z = -0.10;
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    const pinchPlugGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.042 * S, 0.012 * S, 2, 2.2);
    const pinchPlug = makeMesh('clamped_banner_pinch_fold', pinchPlugGeo, matCloth);
    pinchPlug.position.set(L.halfW - 0.035 * S, L.keyholeY, -0.012 * S);
    animGroup.add(pinchPlug);
    pinchPlugGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 16);
    const grommet = makeMesh('clamped_banner_grommet', grommetGeo, matBrass);
    grommet.position.set(L.halfW + bannerW * 0.78, L.keyholeY + bannerH * 0.20, 0.012 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cordPts = [
      [L.halfW + bannerW * 0.78, L.keyholeY + bannerH * 0.18, 0.014 * S],
      [L.halfW + bannerW * 0.84, L.keyholeY - 0.02 * S, 0.018 * S],
      [L.halfW + bannerW * 0.82, L.keyholeY - 0.16 * S, 0.012 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.008 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh('clamped_banner_cord', cordGeo, matBrass));
    cordGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.026 * S, -0.050 * S],
      [0.020 * S, -0.015 * S],
      [0.014 * S, 0.008 * S],
      [0, 0.012 * S]
    ], 12);
    const tassel = makeMesh('clamped_banner_tassel', tasselGeo, matBrass);
    tassel.position.set(L.halfW + bannerW * 0.82, L.keyholeY - 0.16 * S, 0.012 * S);
    animGroup.add(tassel);
    tasselGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_banner_emblem_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 36, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3B2314';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('01', w * 0.5, h * 0.52, 64);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

    mountSurfaceDecal('clamped_banner_emblem', bannerMesh, matBannerDecal, [0.28 * S, 0.14 * S], {
      face: '+z',
      offsetUV: [-0.02 * S, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.keyholeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.H, -L.handleTopCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0, L.H - L.springY, L.handleTopCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([rearMesh, axleMesh], {
    name: 'col_clothespin_rear',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frontMesh, {
    name: 'col_clothespin_front',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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