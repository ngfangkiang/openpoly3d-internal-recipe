// Asset: metal_milk_churn | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow double-walled lathe milk churn with rolling hoops, wooden side handles,
// hinged umbrella lid, dairy badge decals, luminous freshness seal, and optional milk + hanging tag.

export const meta = {
  id: 'metal_milk_churn',
  name: 'Metal Milk Churn',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'resource_vessel', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'milk', 'churn', 'metal', 'container', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow churn cavity for liquid pickups or freshness VFX',
    top_stack: 'Top center of closed churn lid for stacking ladles, mugs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_tin',
      options: ['galvanized_tin', 'vintage_cream', 'copper_dairy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    churnHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasMilkAndTag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Galvanized Dairy Churn',
      values: { colorway: 'galvanized_tin', accentColor: '', churnHeight: 0.72, hasMilkAndTag: true, hoopCount: 2, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Cream Can',
      values: { colorway: 'vintage_cream', accentColor: '', churnHeight: 0.56, hasMilkAndTag: false, hoopCount: 1, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Copper Farm Churn',
      values: { colorway: 'copper_dairy', accentColor: '', churnHeight: 0.88, hasMilkAndTag: true, hoopCount: 3, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Chilled Milk Churn',
      values: { colorway: 'galvanized_tin', accentColor: '#00E5FF', churnHeight: 0.76, hasMilkAndTag: true, hoopCount: 2, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Triple-Hoop Vintage Can',
      values: { colorway: 'vintage_cream', accentColor: '#FF9E2C', churnHeight: 0.64, hasMilkAndTag: false, hoopCount: 3, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_milking_stool',
    'brass_milk_ladle',
    'farm_butter_churn',
    'rustic_cheese_wheel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_tin', 'vintage_cream', 'copper_dairy'], 'galvanized_tin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const churnHeight = clamp(options.churnHeight, 0.56, 0.88, 0.72);
  const hasMilkAndTag = options.hasMilkAndTag !== undefined ? Boolean(options.hasMilkAndTag) : true;
  const hoopCount = clampInt(options.hoopCount, 1, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, churnHeight, hasMilkAndTag, hoopCount, openAmount, nightMode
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
    galvanized_tin: {
      body: '#B8C4D0', bodyRough: 0.30, bodyMetal: 0.54, bodyHdrMetal: 0.88,
      trim: '#D4A24C', iron: '#3A414A', wood: '#9C6B3F', leather: '#5A3A22',
      milk: '#FFF6E5', gem: '#FF9E2C', badgeBg: '#2F4858', badgeAccent: '#F2C14E'
    },
    vintage_cream: {
      body: '#EDE4D3', bodyRough: 0.42, bodyMetal: 0.08, bodyHdrMetal: 0.16,
      trim: '#2F6FD6', iron: '#3A414A', wood: '#8B5A32', leather: '#6B4226',
      milk: '#FFF9EE', gem: '#00E5FF', badgeBg: '#244B8A', badgeAccent: '#FFF6E5'
    },
    copper_dairy: {
      body: '#C87850', bodyRough: 0.26, bodyMetal: 0.56, bodyHdrMetal: 0.90,
      trim: '#D4A24C', iron: '#363230', wood: '#6E4726', leather: '#4D2E18',
      milk: '#FFF4DF', gem: '#3FB950', badgeBg: '#4A2B1D', badgeAccent: '#E8B858'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_tin;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = churnHeight / 0.72;
  const H = churnHeight;
  const rBody = 0.172 * S;
  const rFoot = 0.178 * S;
  const rNeck = 0.102 * S;
  const rRim = 0.120 * S;
  const wallT = 0.014 * S;
  const rInner = rBody - wallT;
  const rNeckInner = rNeck - wallT;
  const yFootTop = 0.052 * S;
  const yShoulderBot = H * 0.62;
  const yNeckBot = H * 0.80;
  const yRimTop = H * 0.91;
  const yInnerFloor = 0.042 * S;
  const yMilk = H * 0.73;
  const lidH = H * 0.095;
  const lidHingeY = yRimTop;
  const lidHingeZ = -rRim;
  const segRadial = lodSeg(28, 16);

  const L = strictLayout({
    S, H, rBody, rFoot, rNeck, rRim, wallT, rInner, rNeckInner,
    yFootTop, yShoulderBot, yNeckBot, yRimTop, yInnerFloor, yMilk,
    lidH, lidHingeY, lidHingeZ, segRadial,
    hasMilkAndTag, hoopCount
  });

  const matBody = makeMat('mat_churn_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_churn_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_churn_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_churn_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_churn_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matMilk = makeMat('mat_churn_milk', 'secondary_trim', {
    color: pal.milk,
    roughness: 0.14,
    metalness: 0.04
  });
  const matIndicator = makeMat('mat_churn_indicator', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_tin;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_churn_body) {
      matByName.mat_churn_body.color.set(p.body);
      setBasePbr(matByName.mat_churn_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_churn_trim) matByName.mat_churn_trim.color.set(p.trim);
    if (matByName.mat_churn_iron) matByName.mat_churn_iron.color.set(p.iron);
    if (matByName.mat_churn_wood) matByName.mat_churn_wood.color.set(p.wood);
    if (matByName.mat_churn_leather) matByName.mat_churn_leather.color.set(p.leather);
    if (matByName.mat_churn_milk) matByName.mat_churn_milk.color.set(p.milk);
    if (matByName.mat_churn_indicator) {
      matByName.mat_churn_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_churn_indicator, gHex, 0.18);
      setNightEmissive(matByName.mat_churn_indicator, gHex, 1.35);
    }
  });

  const bodyProfile = [
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.008 * S],
    [L.rFoot, L.yFootTop * 0.72],
    [L.rBody * 0.99, L.yFootTop],
    [L.rBody * 1.02, L.yFootTop + (L.yShoulderBot - L.yFootTop) * 0.48],
    [L.rBody, L.yShoulderBot],
    [L.rBody * 0.95, L.yShoulderBot + (L.yNeckBot - L.yShoulderBot) * 0.22],
    [L.rNeck * 1.18, L.yShoulderBot + (L.yNeckBot - L.yShoulderBot) * 0.72],
    [L.rNeck, L.yNeckBot],
    [L.rNeck, L.yRimTop - 0.032 * S],
    [L.rRim, L.yRimTop - 0.010 * S],
    [L.rRim, L.yRimTop],
    [L.rRim - 0.012 * S, L.yRimTop],
    [L.rNeckInner, L.yRimTop - 0.022 * S],
    [L.rNeckInner, L.yNeckBot],
    [L.rInner, L.yShoulderBot - 0.012 * S],
    [L.rInner, L.yInnerFloor],
    [0, L.yInnerFloor]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, L.segRadial, null, 34);
  const bodyMesh = markNamedPart(makeMesh('churn_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot - 0.006 * S, 0],
    [L.rFoot + 0.009 * S, 0.003 * S],
    [L.rFoot + 0.011 * S, 0.016 * S],
    [L.rFoot + 0.009 * S, 0.034 * S],
    [L.rFoot - 0.006 * S, 0.038 * S],
    [L.rFoot - 0.006 * S, 0]
  ], L.segRadial, null, 30));
  const footRing = markNamedPart(makeMesh('churn_base_ring', footRingGeo, matTrim));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck - 0.003 * S, L.yNeckBot - 0.008 * S],
    [L.rNeck + 0.010 * S, L.yNeckBot - 0.004 * S],
    [L.rNeck + 0.011 * S, L.yNeckBot + 0.014 * S],
    [L.rNeck - 0.003 * S, L.yNeckBot + 0.018 * S],
    [L.rNeck - 0.003 * S, L.yNeckBot - 0.008 * S]
  ], L.segRadial, null, 30));
  const neckCollar = markNamedPart(makeMesh('churn_neck_collar', neckCollarGeo, matTrim));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const hoopFractions = L.hoopCount === 1
    ? [0.50]
    : (L.hoopCount === 2 ? [0.22, 0.84] : [0.16, 0.50, 0.86]);

  for (let hIdx = 0; hIdx < hoopFractions.length; hIdx++) {
    const f = hoopFractions[hIdx];
    const yH = L.yFootTop + (L.yShoulderBot - L.yFootTop) * f;
    const bulge = 1.0 + 0.02 * Math.sin(f * Math.PI);
    const rH = L.rBody * bulge;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rH - 0.004 * S, yH - 0.014 * S],
      [rH + 0.008 * S, yH - 0.010 * S],
      [rH + 0.010 * S, yH],
      [rH + 0.008 * S, yH + 0.010 * S],
      [rH - 0.004 * S, yH + 0.014 * S],
      [rH - 0.004 * S, yH - 0.014 * S]
    ], L.segRadial, null, 28));
    const hoopMesh = markNamedPart(makeMesh(`churn_hoop_${hIdx + 1}`, hoopGeo, matTrim));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const ang = (rIdx / rivetCount) * Math.PI * 2 + Math.PI / 6;
      const rv = makeMesh(`churn_hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matIron);
      rv.position.set(Math.sin(ang) * (rH + 0.009 * S), yH, Math.cos(ang) * (rH + 0.009 * S));
      animGroup.add(rv);
    }
  }

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.022 * S, 0.028 * S],
      [0.022 * S, 0.028 * S],
      [0.028 * S, 0],
      [0.018 * S, -0.028 * S],
      [-0.018 * S, -0.028 * S],
      [-0.028 * S, 0]
    ],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const gripGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.013 * S, -0.034 * S],
    [0.017 * S, -0.016 * S],
    [0.018 * S, 0],
    [0.017 * S, 0.016 * S],
    [0.013 * S, 0.034 * S],
    [0, 0.036 * S]
  ], 14, null, 24);

  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const yEarTop = L.yShoulderBot + (L.yNeckBot - L.yShoulderBot) * 0.56;
    const xEarTop = sx * (L.rNeck + (L.rBody - L.rNeck) * 0.42);
    const yEarBot = L.yShoulderBot - 0.022 * S;
    const xEarBot = sx * (L.rBody - 0.004 * S);

    const earTop = makeMesh(`churn_handle_ear_top_${side}`, earGeo, matIron);
    earTop.position.set(xEarTop, yEarTop, 0);
    earTop.rotation.z = sx * 0.48;
    animGroup.add(earTop);

    const earBot = makeMesh(`churn_handle_ear_bot_${side}`, earGeo, matIron);
    earBot.position.set(xEarBot, yEarBot, 0);
    animGroup.add(earBot);

    const handlePts = [
      [xEarTop - sx * 0.012 * S, yEarTop, 0],
      [xEarTop + sx * 0.048 * S, yEarTop + 0.016 * S, 0],
      [sx * (L.rBody + 0.064 * S), (yEarTop + yEarBot) * 0.5 + 0.008 * S, 0],
      [sx * (L.rBody + 0.056 * S), yEarBot - 0.008 * S, 0],
      [xEarBot - sx * 0.012 * S, yEarBot, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0105 * S, 18, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`churn_handle_${side}`, handleGeo, matIron));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const grip = makeMesh(`churn_handle_grip_${side}`, gripGeo, matWood);
    grip.position.set(sx * (L.rBody + 0.062 * S), (yEarTop + yEarBot) * 0.5, 0);
    grip.rotation.z = sx * 0.14;
    animGroup.add(grip);

    const rvBot = makeMesh(`churn_handle_rivet_${side}`, rivetGeo, matTrim);
    rvBot.position.set(xEarBot + sx * 0.010 * S, yEarBot - 0.014 * S, 0);
    animGroup.add(rvBot);
  }
  earGeo.dispose();
  gripGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.036 * S, 0.042 * S],
      [0.036 * S, 0.042 * S],
      [0.030 * S, -0.034 * S],
      [0, -0.054 * S],
      [-0.030 * S, -0.034 * S]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('churn_latch_plate', latchPlateGeo, matTrim));
  latchPlate.position.set(0, L.yNeckBot + 0.020 * S, L.rNeck + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 16);
  const bezel = makeMesh('churn_indicator_bezel', bezelGeo, matIron);
  bezel.position.set(0, L.yNeckBot + 0.016 * S, L.rNeck + 0.019 * S);
  animGroup.add(bezel);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('churn_freshness_gem', gemGeo, matIndicator, false));
  gemMesh.position.set(0, L.yNeckBot + 0.016 * S, L.rNeck + 0.022 * S);
  gemMesh.scale.set(1, 1, 0.65);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hingeBracket = markNamedPart(makeMesh('churn_rear_hinge_bracket', hingeBracketGeo, matIron));
  hingeBracket.position.set(0, L.lidHingeY - 0.036 * S, -L.rNeck - 0.010 * S);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.068 * S, 12);
  const knuckle = makeMesh('churn_hinge_knuckle', knuckleGeo, matTrim);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const matDairyCrest = makeCanvasDecal('mat_churn_dairy_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.badgeAccent;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.badgeAccent;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE', cx, cy - 34, w * 0.64);
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('DAIRY', cx, cy + 4, w * 0.72);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 04', cx, cy + 44, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('churn_front_badge', bodyMesh, matDairyCrest, [0.155 * S, 0.155 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_churn_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10 GAL', w * 0.5, h * 0.5, w - 32);
  }, { width: 192, height: 96, roughness: 0.48, metalness: 0.14 });

  mountSurfaceDecal('churn_rear_stamp', bodyMesh, matRearStamp, [0.115 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasMilkAndTag) {
    const milkGeo = makeLatheProfile([
      [0, L.yMilk + 0.004 * S],
      [L.rNeckInner * 0.65, L.yMilk + 0.002 * S],
      [L.rNeckInner * 0.96, L.yMilk],
      [L.rInner - 0.003 * S, L.yShoulderBot - 0.016 * S],
      [L.rInner - 0.003 * S, L.yInnerFloor + 0.005 * S],
      [0, L.yInnerFloor + 0.005 * S]
    ], L.segRadial, null, 20);
    const milkMesh = markNamedPart(makeMesh('churn_milk_fill', milkGeo, matMilk, false));
    animGroup.add(milkMesh);
    milkGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (const [bIdx, bx, bz, bs] of [[1, 0.022, 0.018, 1.0], [2, -0.026, -0.012, 0.72], [3, 0.008, -0.028, 0.58]]) {
      const bubble = makeMesh(`churn_milk_bubble_${bIdx}`, bubbleGeo, matMilk, false);
      bubble.position.set(bx * S, L.yMilk + 0.003 * S, bz * S);
      bubble.scale.set(bs, bs * 0.45, bs);
      animGroup.add(bubble);
    }
    bubbleGeo.dispose();

    const neckStrapPts = [];
    const strapSegs = 20;
    const rStrap = L.rNeck + 0.008 * S;
    const yStrap = L.yNeckBot + 0.028 * S;
    for (let i = 0; i < strapSegs; i++) {
      const a = (i / strapSegs) * Math.PI * 2;
      neckStrapPts.push([Math.sin(a) * rStrap, yStrap, Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(neckStrapPts, 0.0075 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.6 });
    const strapMesh = markNamedPart(makeMesh('churn_tag_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const cordPts = [
      [-0.068 * S, yStrap, 0.082 * S],
      [-0.086 * S, yStrap - 0.045 * S, 0.112 * S],
      [-0.098 * S, yStrap - 0.095 * S, 0.132 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0048 * S, 10, 6, { capEnds: true });
    const cordMesh = makeMesh('churn_tag_cord', cordGeo, matLeather);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.024 * S, 0.044 * S],
        [0.024 * S, 0.044 * S],
        [0.032 * S, 0.024 * S],
        [0.032 * S, -0.046 * S],
        [-0.032 * S, -0.046 * S],
        [-0.032 * S, 0.024 * S]
      ],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('churn_dairy_tag', tagGeo, matWood));
    tagMesh.position.set(-0.102 * S, yStrap - 0.128 * S, 0.138 * S);
    tagMesh.rotation.set(-0.22, -0.62, 0.08);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const eyelet = makeMesh('churn_tag_eyelet', new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12), matTrim);
    eyelet.position.set(-0.099 * S, yStrap - 0.096 * S, 0.134 * S);
    eyelet.rotation.set(-0.22, -0.62, 0.08);
    animGroup.add(eyelet);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const rLidOuter = L.rRim + 0.012 * S;
  const lidProfile = [
    [0, 0.002 * S],
    [L.rNeckInner * 0.94, 0.002 * S],
    [L.rRim, 0.002 * S],
    [rLidOuter, 0.004 * S],
    [rLidOuter, 0.022 * S],
    [rLidOuter * 0.94, 0.036 * S],
    [L.rNeck * 0.96, L.lidH * 0.74],
    [L.rNeck * 0.72, L.lidH * 0.96],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, L.segRadial, null, 32);
  const lidMesh = markNamedPart(makeMesh('churn_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rLidOuter - 0.004 * S, 0.005 * S],
    [rLidOuter + 0.006 * S, 0.008 * S],
    [rLidOuter + 0.006 * S, 0.020 * S],
    [rLidOuter - 0.004 * S, 0.023 * S],
    [rLidOuter - 0.004 * S, 0.005 * S]
  ], L.segRadial, null, 28));
  const lidRim = makeMesh('churn_lid_rim', lidRimGeo, matTrim);
  lidRim.position.set(0, 0, L.rRim);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.8));
  const lidStrap = makeMesh('churn_lid_hinge_strap', lidStrapGeo, matIron);
  lidStrap.position.set(0, 0.016 * S, 0.032 * S);
  lidStrap.rotation.x = -0.32;
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const lidHandlePts = [
    [-0.056 * S, L.lidH * 0.78, L.rRim],
    [-0.052 * S, L.lidH + 0.042 * S, L.rRim],
    [0, L.lidH + 0.052 * S, L.rRim],
    [0.052 * S, L.lidH + 0.042 * S, L.rRim],
    [0.056 * S, L.lidH * 0.78, L.rRim]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.0095 * S, 18, 10, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('churn_lid_handle', lidHandleGeo, matIron));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidGripGeo = makeLatheProfile([
    [0, -0.030 * S],
    [0.013 * S, -0.028 * S],
    [0.016 * S, 0],
    [0.013 * S, 0.028 * S],
    [0, 0.030 * S]
  ], 14, null, 24);
  const lidGrip = makeMesh('churn_lid_grip', lidGripGeo, matWood);
  lidGrip.rotation.z = Math.PI * 0.5;
  lidGrip.position.set(0, L.lidH + 0.050 * S, L.rRim);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  for (const sx of [-1, 1]) {
    const rvLid = makeMesh(`churn_lid_rosette_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    rvLid.position.set(sx * 0.056 * S, L.lidH * 0.84, L.rRim);
    rvLid.scale.set(1.5, 1.0, 1.5);
    lidOffset.add(rvLid);
  }

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.054 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('churn_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.004 * S, L.rRim * 2 + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.yMilk, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.062 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_churn_body',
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