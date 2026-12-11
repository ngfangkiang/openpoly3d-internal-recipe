// Asset: brass_dividers | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated cartographer's brass dividers on a walnut charting plinth with inlaid compass dial and optional locking wing arc.
// Rig: hinge_mechanism (lever_pivot + leg_l_pivot zeroed rest pose, openAmount preview via makeOffsetGroup).

export const meta = {
  id: 'brass_dividers',
  name: 'Brass Dividers',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'drafting_tool', 'customizable_colorway'],
  sceneTags: ['brass', 'dividers', 'cartography', 'drafting', 'caliper', 'instrument', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Center of the inlaid compass-rose charting dial on the walnut plinth',
    top_stack: 'Crown finial apex at the top of the friction hinge',
    slot_1: 'Right divider needle tip calibration point for measurement markers or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'admiralty_gilt', 'gunmetal_cartographer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legLength: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    hasWingArc: {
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
      label: 'Cartographer Brass Dividers',
      values: { colorway: 'antique_brass', accentColor: '', legLength: 0.58, hasWingArc: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Drafting Dividers',
      values: { colorway: 'gunmetal_cartographer', accentColor: '', legLength: 0.44, hasWingArc: false, openAmount: 0.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Admiralty Charting Dividers',
      values: { colorway: 'admiralty_gilt', accentColor: '', legLength: 0.76, hasWingArc: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Navigation Dividers',
      values: { colorway: 'gunmetal_cartographer', accentColor: '#00E5FF', legLength: 0.62, hasWingArc: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Leg Plain Dividers',
      values: { colorway: 'admiralty_gilt', accentColor: '#FF9E2C', legLength: 0.68, hasWingArc: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_parallel_ruler',
    'cartographer_magnifying_loupe',
    'rolled_nautical_chart',
    'brass_pocket_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'admiralty_gilt', 'gunmetal_cartographer'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legLength = clamp(options.legLength, 0.44, 0.76, 0.58);
  const hasWingArc = options.hasWingArc !== undefined ? Boolean(options.hasWingArc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, legLength, hasWingArc, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      brass: '#D4A24C',
      brassDark: '#A67832',
      steel: '#5A6370',
      wood: '#7A4E2D',
      velvet: '#2A4A42',
      jewel: '#FF9E2C'
    },
    admiralty_gilt: {
      brass: '#E5B95C',
      brassDark: '#B58534',
      steel: '#8A96A6',
      wood: '#5E3622',
      velvet: '#6E2532',
      jewel: '#FF3B6B'
    },
    gunmetal_cartographer: {
      brass: '#C29A5B',
      brassDark: '#7C623B',
      steel: '#3E4652',
      wood: '#4A3C32',
      velvet: '#24344D',
      jewel: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const footH = 0.020 * S;
  const plinthW = 0.52 * S;
  const plinthH = 0.064 * S;
  const plinthD = 0.34 * S;
  const plinthTopY = footH + plinthH;
  const legLen = legLength * S;
  const tipClearance = 0.048 * S;
  const hingeY = plinthTopY + tipClearance + legLen;
  const rHinge = 0.048 * S;
  const hingeThick = 0.044 * S;
  const rCrown = 0.028 * S;
  const crownH = 0.115 * S;
  const rDial = 0.105 * S;
  const dialH = 0.014 * S;
  const rPost = 0.016 * S;
  const postZ = -0.105 * S;
  const spreadRad = 0.12 + openAmount * 0.42;
  const arcR = legLen * 0.42;
  const rRivet = 0.008 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    legLen, tipClearance, hingeY, rHinge, hingeThick,
    rCrown, crownH, rDial, dialH, rPost, postZ,
    spreadRad, arcR, rRivet
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBrass = makeMat('mat_divider_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_divider_brass_dark', 'metal_hardware', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_divider_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matJewel = makeMat('mat_divider_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.14,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.20,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_divider_brass) matByName.mat_divider_brass.color.set(p.brass);
    if (matByName.mat_divider_brass_dark) matByName.mat_divider_brass_dark.color.set(p.brassDark);
    if (matByName.mat_divider_steel) matByName.mat_divider_steel.color.set(p.steel);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_divider_jewel) {
      matByName.mat_divider_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_divider_jewel, jHex, 0.20);
      setNightEmissive(matByName.mat_divider_jewel, jHex, 1.45);
    }
  });

  // 1. Sculpted Walnut Charting Plinth, Velvet Liner, Brass Feet & Compass Dial
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 0.016 * S, 0.011 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('chart_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.plinthW - 0.080 * S, 0.008 * S, L.plinthD - 0.080 * S, 0.003 * S, 1, smoothVal);
  const velvetMesh = markNamedPart(makeMesh('plinth_velvet_inlay', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.plinthTopY - 0.013 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.45], [0.024 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8)));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.plinthH * 0.84, 0.046 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matBrassDark);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.045 * S), 0, sz * (L.plinthD * 0.5 - 0.045 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.015 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.015 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_corner_rivet_${tag}`, rivetGeo, matBrassDark);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.footH + L.plinthH * 0.56, sz * (L.plinthD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();

  const dialPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 0.96, L.dialH * 0.65], [L.rDial * 0.88, L.dialH], [0, L.dialH]
  ], lodSeg(24, 16)));
  const dialPad = markNamedPart(makeMesh('compass_dial_pad', dialPadGeo, matBrass));
  dialPad.position.set(0, L.plinthTopY - 0.010 * S, 0.012 * S);
  animGroup.add(dialPad);
  dialPadGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2318',
      primaryColor: '#E5B95C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('compass_rose_decal', dialPad, matCompassDecal, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIVIDERS · NO. IV', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Brass Support Cradle Column (Rear-Mounted for Full-Arc Clearance)
  const postBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0.026 * S, 0.034 * S], [L.rPost, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(16, 10)));
  const postBase = markNamedPart(makeMesh('cradle_post_flange', postBaseGeo, matBrassDark));
  postBase.position.set(0, L.plinthTopY - 0.012 * S, L.postZ);
  animGroup.add(postBase);
  postBaseGeo.dispose();

  const cradlePts = [
    [0, L.plinthTopY + 0.015 * S, L.postZ],
    [0, L.plinthTopY + L.legLen * 0.45, L.postZ - 0.010 * S],
    [0, L.hingeY - 0.045 * S, L.postZ * 0.72],
    [0, L.hingeY, -0.018 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, [L.rPost, L.rPost * 0.88, L.rPost * 0.82, L.rPost * 0.92], lodSeg(16, 10), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  }));
  const cradleArm = markNamedPart(makeMesh('cradle_support_arm', cradleGeo, matBrassDark));
  animGroup.add(cradleArm);
  cradleGeo.dispose();

  const cradleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(14, 8)));
  const cradleCollar = makeMesh('cradle_mid_collar', cradleCollarGeo, matBrass);
  cradleCollar.position.set(0, L.plinthTopY + L.legLen * 0.44, L.postZ - 0.008 * S);
  animGroup.add(cradleCollar);
  cradleCollarGeo.dispose();

  // 3. Top Friction Hinge Knuckle, Crown Finial, Tension Screw & Back Medallion
  const hingeDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hingeThick * 0.5],
    [L.rHinge * 0.82, -L.hingeThick * 0.5],
    [L.rHinge, -L.hingeThick * 0.34],
    [L.rHinge, L.hingeThick * 0.34],
    [L.rHinge * 0.82, L.hingeThick * 0.5],
    [0, L.hingeThick * 0.5]
  ], lodSeg(22, 14)));
  const hingeDrum = markNamedPart(makeMesh('divider_hinge_drum', hingeDrumGeo, matBrass));
  hingeDrum.rotation.x = Math.PI / 2;
  hingeDrum.position.set(0, L.hingeY, 0);
  animGroup.add(hingeDrum);
  hingeDrumGeo.dispose();

  const screwCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHinge * 0.62, 0], [L.rHinge * 0.56, 0.014 * S], [0, 0.016 * S]
  ], lodSeg(16, 10)));
  const screwCapFront = makeMesh('hinge_screw_front', screwCapGeo, matSteel);
  screwCapFront.rotation.x = Math.PI / 2;
  screwCapFront.position.set(0, L.hingeY, L.hingeThick * 0.44);
  animGroup.add(screwCapFront);

  const screwCapBack = makeMesh('hinge_seal_back', screwCapGeo, matBrassDark);
  screwCapBack.rotation.x = -Math.PI / 2;
  screwCapBack.position.set(0, L.hingeY, -L.hingeThick * 0.44);
  animGroup.add(screwCapBack);
  screwCapGeo.dispose();

  const slotBarGeo = makeRoundedBox(L.rHinge * 0.92, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const slotBarBack = makeMesh('hinge_screw_slot_back', slotBarGeo, matSteel);
  slotBarBack.position.set(0, L.hingeY, -L.hingeThick * 0.5 - 0.010 * S);
  slotBarBack.rotation.z = 0.42;
  animGroup.add(slotBarBack);
  slotBarGeo.dispose();

  const hingeJewel = markNamedPart(makeMesh('hinge_sight_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0))), matJewel, false));
  hingeJewel.position.set(0, L.hingeY, L.hingeThick * 0.5 + 0.015 * S);
  animGroup.add(hingeJewel);

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.72, 0],
    [L.rCrown * 0.88, L.crownH * 0.16],
    [L.rCrown * 0.48, L.crownH * 0.36],
    [L.rCrown * 0.66, L.crownH * 0.56],
    [L.rCrown * 1.05, L.crownH * 0.78],
    [L.rCrown * 0.82, L.crownH * 0.94],
    [0, L.crownH]
  ], lodSeg(18, 12)));
  const crownFinial = markNamedPart(makeMesh('divider_crown_finial', crownGeo, matBrass));
  crownFinial.position.set(0, L.hingeY + L.rHinge * 0.78, 0);
  animGroup.add(crownFinial);
  crownGeo.dispose();

  // 4. Articulated Left & Right Divider Legs (Zeroed Rest Pose -> makeOffsetGroup)
  const legLPivot = markNamedPart(mountPivotAtLocal('leg_l_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'divider_leg_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-5, 45] },
    defaultOpenRatio: openAmount
  }));
  const legLOffset = makeOffsetGroup(legLPivot, 'leg_l_open_offset', { rot: [0, 0, L.spreadRad] });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'divider_leg_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 5] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -L.spreadRad] });

  const legPath = [
    [0, -L.rHinge * 0.55, 0],
    [0, -L.legLen * 0.22, 0],
    [0, -L.legLen * 0.56, 0],
    [0, -L.legLen * 0.78, 0]
  ];
  const legStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.032 * S, scaleY: 0.026 * S },
    { t: 0.28, profile: 'rect', scaleX: 0.028 * S, scaleY: 0.022 * S },
    { t: 0.72, profile: 'rect', scaleX: 0.019 * S, scaleY: 0.017 * S },
    { t: 1.0, profile: 'circle', scale: 0.013 * S }
  ];
  const legShaftGeo = bakeConvexEdgeHighlight(makeLoftSurface(legPath, legStations, {
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(10, 8),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1]
  }));

  const cheekLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, 0.022 * S],
    [0.024 * S, 0.022 * S],
    [0.020 * S, -0.052 * S],
    [-0.020 * S, -0.052 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.024 * S, 0.012 * S], [0.021 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 8)));

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 8)));

  const needleLen = L.legLen * 0.24;
  const needleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.0018 * S, needleLen * 0.05],
    [0.0075 * S, needleLen * 0.55],
    [0.0115 * S, needleLen],
    [0, needleLen]
  ], lodSeg(12, 8)));

  const clampScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(10, 6)));

  const legPairs = [
    { side: 'l', host: legLOffset, sgn: 1, zCheek: 0.011 * S },
    { side: 'r', host: leverOffset, sgn: -1, zCheek: -0.011 * S }
  ];

  for (const { side, host, sgn, zCheek } of legPairs) {
    const lug = makeMesh(`leg_${side}_cheek_lug`, cheekLugGeo, matBrassDark);
    lug.position.set(0, -0.008 * S, zCheek);
    host.add(lug);

    const shaft = markNamedPart(makeMesh(`divider_leg_${side}`, legShaftGeo, matBrass));
    host.add(shaft);

    const midCollar = makeMesh(`leg_${side}_mid_collar`, midCollarGeo, matBrassDark);
    midCollar.position.set(0, -L.legLen * 0.30, 0);
    host.add(midCollar);

    const ferrule = makeMesh(`leg_${side}_ferrule`, ferruleGeo, matBrassDark);
    ferrule.position.set(0, -L.legLen * 0.78 - 0.014 * S, 0);
    host.add(ferrule);

    const needle = markNamedPart(makeMesh(`leg_${side}_steel_tip`, needleGeo, matSteel));
    needle.position.set(0, -L.legLen, 0);
    host.add(needle);

    const setScrew = makeMesh(`leg_${side}_tip_screw`, clampScrewGeo, matSteel);
    setScrew.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    setScrew.position.set(sgn * 0.006 * S, -L.legLen * 0.78 + 0.008 * S, 0);
    host.add(setScrew);

    const legRivetF = makeMesh(`leg_${side}_rivet_f`, rivetGeo, matSteel);
    legRivetF.position.set(0, -L.legLen * 0.14, 0.014 * S);
    host.add(legRivetF);

    const legRivetB = makeMesh(`leg_${side}_rivet_b`, rivetGeo, matSteel);
    legRivetB.position.set(0, -L.legLen * 0.14, -0.014 * S);
    host.add(legRivetB);
  }

  legShaftGeo.dispose();
  cheekLugGeo.dispose();
  midCollarGeo.dispose();
  ferruleGeo.dispose();
  needleGeo.dispose();
  clampScrewGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Structure Feature: Curved Brass Locking Wing Arc & Vernier Clamp
  if (hasWingArc) {
    const arcPts = [];
    const arcSamples = 14;
    const maxArcPhi = 1.18;
    for (let i = 0; i <= arcSamples; i++) {
      const phi = (i / arcSamples) * maxArcPhi;
      arcPts.push([-L.arcR * Math.sin(phi), -L.arcR * Math.cos(phi), 0]);
    }
    const wingArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.011 * S, lodSeg(18, 12), lodSeg(8, 6), {
      profile: 'strap',
      aspect: 0.42,
      normalHint: [0, 0, 1],
      capEnds: true
    }));
    const wingArc = markNamedPart(makeMesh('locking_wing_arc', wingArcGeo, matBrass));
    legLOffset.add(wingArc);
    wingArcGeo.dispose();

    const arcStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.020 * S, 0.004 * S, 1, 2.4));
    const arcStop = makeMesh('wing_arc_end_stop', arcStopGeo, matBrassDark);
    const endPhi = maxArcPhi;
    arcStop.position.set(-L.arcR * Math.sin(endPhi), -L.arcR * Math.cos(endPhi), 0);
    arcStop.rotation.z = -endPhi;
    legLOffset.add(arcStop);
    arcStopGeo.dispose();

    const clampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.5));
    const clampHousing = markNamedPart(makeMesh('vernier_clamp_housing', clampHousingGeo, matBrassDark));
    clampHousing.position.set(0, -L.arcR, 0);
    leverOffset.add(clampHousing);
    clampHousingGeo.dispose();

    const thumbScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.007 * S, 0.022 * S],
      [0.022 * S, 0.026 * S],
      [0.022 * S, 0.040 * S],
      [0.014 * S, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(16, 10)));
    const thumbScrew = markNamedPart(makeMesh('wing_lock_thumbscrew', thumbScrewGeo, matBrass));
    thumbScrew.rotation.z = Math.PI / 2;
    thumbScrew.position.set(-0.016 * S, -L.arcR, 0);
    leverOffset.add(thumbScrew);
    thumbScrewGeo.dispose();

    const vernierDot = makeMesh('vernier_sight_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0))), matJewel, false);
    vernierDot.position.set(0, -L.arcR, 0.018 * S);
    leverOffset.add(vernierDot);

    const anchorBridge = makeStrutBetween(
      'wing_arc_anchor_pin',
      [0, -L.arcR, -0.014 * S],
      [0, -L.arcR, 0.014 * S],
      0.006 * S,
      matSteel,
      { embed: 0.004 * S, radialSeg: 8, parent: legLOffset }
    );
    markNamedPart(anchorBridge);
  }

  // 6. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.006 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.rHinge * 0.78 + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0, -L.legLen, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_brass_dividers',
    type: 'box',
    parentNode: animGroup,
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