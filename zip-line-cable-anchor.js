// Asset: zip_line_cable_anchor | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Concrete plinth + A-frame steel/timber stanchion + grooved winch sheave + brake lever + front cable fairlead & bumper.

export const meta = {
  id: 'zip_line_cable_anchor',
  name: 'Zip Line Cable Anchor',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'cable_anchor', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'zipline', 'cable', 'anchor', 'adventure', 'traversal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    custom_cable_anchor: 'Front fairlead shackle eye (+Z) for connecting a zip-line cable span or trolley',
    top_stack: 'Top cap of winch housing for stacking trail lanterns or small gear',
    slot_1: 'Rear utility hook for hanging spare climbing gear or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_timber',
      options: ['alpine_timber', 'ranger_steel', 'canyon_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasSafetyBumper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverEngage: {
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
      label: 'Alpine Timber Anchor',
      values: { colorway: 'alpine_timber', accentColor: '', postHeight: 1.85, hasSafetyBumper: true, hasBeaconSign: true, leverEngage: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Trail Anchor',
      values: { colorway: 'ranger_steel', accentColor: '', postHeight: 1.45, hasSafetyBumper: false, hasBeaconSign: false, leverEngage: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Canyon Terminal',
      values: { colorway: 'canyon_hazard', accentColor: '', postHeight: 2.30, hasSafetyBumper: true, hasBeaconSign: true, leverEngage: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Anchor',
      values: { colorway: 'ranger_steel', accentColor: '#FF9E2C', postHeight: 1.95, hasSafetyBumper: true, hasBeaconSign: true, leverEngage: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Braked Signal Post',
      values: { colorway: 'canyon_hazard', accentColor: '#00E5FF', postHeight: 2.10, hasSafetyBumper: false, hasBeaconSign: true, leverEngage: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'zip_line_trolley_handle',
    'wooden_launch_platform',
    'climbing_harness_rack',
    'trail_direction_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_timber', 'ranger_steel', 'canyon_hazard'], 'alpine_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.45, 2.35, 1.85);
  const hasSafetyBumper = options.hasSafetyBumper !== undefined ? Boolean(options.hasSafetyBumper) : true;
  const hasBeaconSign = options.hasBeaconSign !== undefined ? Boolean(options.hasBeaconSign) : true;
  const leverEngage = clamp(options.leverEngage, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSafetyBumper, hasBeaconSign, leverEngage, nightMode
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
    alpine_timber: {
      plinth: '#7C848E',
      timber: '#94633B',
      steel: '#495462',
      darkIron: '#303741',
      brass: '#D4A24C',
      accent: '#D94B38',
      glow: '#FF9E2C'
    },
    ranger_steel: {
      plinth: '#6F7880',
      timber: '#3A6B4C',
      steel: '#5A6775',
      darkIron: '#2C333C',
      brass: '#C9A45C',
      accent: '#E07A2E',
      glow: '#00E5FF'
    },
    canyon_hazard: {
      plinth: '#8C7E70',
      timber: '#D99B26',
      steel: '#3D444E',
      darkIron: '#262B32',
      brass: '#B8C4D0',
      accent: '#C93B4B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_timber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const plinthW = 0.96;
  const plinthH = 0.16;
  const plinthD = 1.18;
  const frontPostZ = 0.14;
  const rearAnchorZ = -0.42;
  const postSpreadX = 0.22;
  const postW = 0.13;
  const postD = 0.14;
  const headCenterY = postHeight - 0.18;
  const headW = 0.56;
  const headH = 0.34;
  const headD = 0.44;
  const rSheave = 0.135;
  const sheaveW = 0.17;
  const fairleadZ = frontPostZ + headD * 0.5 + 0.08;
  const rCable = 0.014;
  const rBolt = 0.015;
  const leverX = -headW * 0.5 - 0.055;
  const leverY = headCenterY - 0.02;
  const leverZ = frontPostZ - 0.02;
  const beaconX = headW * 0.5 + 0.14;
  const beaconY = headCenterY + headH * 0.5 + 0.16;

  const L = strictLayout({
    smooth,
    postHeight,
    plinthW,
    plinthH,
    plinthD,
    frontPostZ,
    rearAnchorZ,
    postSpreadX,
    postW,
    postD,
    headCenterY,
    headW,
    headH,
    headD,
    rSheave,
    sheaveW,
    fairleadZ,
    rCable,
    rBolt,
    leverX,
    leverY,
    leverZ,
    beaconX,
    beaconY,
    hasSafetyBumper,
    hasBeaconSign,
    leverEngage
  });

  const matPlinth = makeMat('mat_anchor_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTimber = makeMat('mat_anchor_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anchor_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.31, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_anchor_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_anchor_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.44, metalness: 0.06, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_anchor_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_anchor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_timber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_anchor_plinth) matByName.mat_anchor_plinth.color.set(p.plinth);
    if (matByName.mat_anchor_timber) matByName.mat_anchor_timber.color.set(p.timber);
    if (matByName.mat_anchor_steel) matByName.mat_anchor_steel.color.set(p.steel);
    if (matByName.mat_anchor_dark_iron) matByName.mat_anchor_dark_iron.color.set(p.darkIron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_anchor_accent) matByName.mat_anchor_accent.color.set(p.accent);
    if (matByName.mat_anchor_glow) {
      matByName.mat_anchor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_anchor_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_anchor_glow, gHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const plinthMesh = markNamedPart(makeMesh('anchor_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.06);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.80, 0.036, L.plinthD * 0.78, 0.012, { segments: 2, smoothness: L.smooth }));
  const stepPad = makeMesh('anchor_steel_deck', stepPadGeo, matDarkIron);
  stepPad.position.set(0, L.plinthH + 0.012, -0.06);
  animGroup.add(stepPad);
  stepPadGeo.dispose();

  const deadmanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.19, 0.28, 0.024, { segments: 2, smoothness: L.smooth, taper: 0.88 }));
  const deadman = markNamedPart(makeMesh('anchor_deadman_block', deadmanGeo, matPlinth));
  deadman.position.set(0, L.plinthH + 0.085, L.rearAnchorZ);
  animGroup.add(deadman);
  deadmanGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.032, 0.26, 0.008, { segments: 1, smoothness: 2.5 }));
  const postHeightSpan = L.headCenterY - L.plinthH;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postHeightSpan, L.postD, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
  const cladGeo = makeRoundedBox(L.postW + 0.022, postHeightSpan * 0.74, L.postD * 0.62, 0.014, { segments: 2, smoothness: L.smooth });
  const clevisLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.095, 0.095, 0.012, { segments: 1, smoothness: 2.4 }));
  const turnbuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.075], [0.022, -0.075], [0.032, -0.052], [0.026, 0], [0.032, 0.052], [0.022, 0.075], [0, 0.075]
  ], 10));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpreadX;

    const footPlate = makeMesh(`stanchion_foot_${tag}`, footPlateGeo, matSteel);
    footPlate.position.set(px, L.plinthH + 0.036, L.frontPostZ);
    animGroup.add(footPlate);

    for (const bx of [-0.075, 0.075]) {
      for (const bz of [-0.085, 0.085]) {
        const bolt = makeMesh(`foot_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(px + bx, L.plinthH + 0.056, L.frontPostZ + bz);
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.plinthH + postHeightSpan * 0.5 + 0.02, L.frontPostZ);
    animGroup.add(post);

    const clad = makeMesh(`stanchion_timber_${tag}`, cladGeo, matTimber);
    clad.position.set(px, L.plinthH + postHeightSpan * 0.46, L.frontPostZ);
    clad.rotation.z = (rand() - 0.5) * 0.02;
    animGroup.add(clad);

    const rearLug = makeMesh(`deadman_lug_${tag}`, clevisLugGeo, matSteel);
    rearLug.position.set(px * 0.82, L.plinthH + 0.19, L.rearAnchorZ);
    animGroup.add(rearLug);

    const strutTopPos = [px, L.headCenterY - 0.14, L.frontPostZ - 0.04];
    const strutBotPos = [px * 0.82, L.plinthH + 0.19, L.rearAnchorZ];
    makeStrutBetween(`tension_strut_${tag}`, strutBotPos, strutTopPos, [0.026, 0.022], matDarkIron, {
      embed: 0.028, radialSeg: 10, parent: animGroup
    });

    const midX = (strutTopPos[0] + strutBotPos[0]) * 0.5;
    const midY = (strutTopPos[1] + strutBotPos[1]) * 0.5;
    const midZ = (strutTopPos[2] + strutBotPos[2]) * 0.5;
    const tb = makeMesh(`turnbuckle_${tag}`, turnbuckleGeo, matBrass);
    tb.position.set(midX, midY, midZ);
    const dir = new THREE.Vector3(strutTopPos[0] - strutBotPos[0], strutTopPos[1] - strutBotPos[1], strutTopPos[2] - strutBotPos[2]).normalize();
    tb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    animGroup.add(tb);

    const cornerBolt = makeMesh(`plinth_anchor_bolt_${idx + 1}`, boltGeo, matBrass);
    cornerBolt.position.set(sx * (L.plinthW * 0.36), L.plinthH + 0.036, L.plinthD * 0.32 - 0.06);
    animGroup.add(cornerBolt);
  }
  footPlateGeo.dispose(); postGeo.dispose(); cladGeo.dispose(); clevisLugGeo.dispose(); turnbuckleGeo.dispose();

  const crossBarY = L.plinthH + postHeightSpan * 0.48;
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpreadX * 2 + 0.04, 0.11, 0.09, 0.014, { segments: 2, smoothness: L.smooth }));
  const crossBar = markNamedPart(makeMesh('stanchion_crossbeam', crossBarGeo, matSteel));
  crossBar.position.set(0, crossBarY, L.frontPostZ);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  makeStrutBetween('diag_brace_a', [-L.postSpreadX, L.plinthH + 0.14, L.frontPostZ], [L.postSpreadX, crossBarY, L.frontPostZ], 0.017, matDarkIron, {
    embed: 0.025, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('diag_brace_b', [L.postSpreadX, L.plinthH + 0.14, L.frontPostZ], [-L.postSpreadX, crossBarY, L.frontPostZ], 0.017, matDarkIron, {
    embed: 0.025, radialSeg: 8, parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(0.32, 0.24, 0.09, 0.032, 0.042, 0.010, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_inspection_bay', rearPanelGeo, matDarkIron));
  rearPanel.position.set(0, crossBarY, L.frontPostZ - 0.048);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const hookGeo = makeTaperedTube([
    [0, 0.04, 0], [0, 0.01, -0.055], [0, -0.045, -0.075], [0, -0.06, -0.035], [0, -0.025, -0.02]
  ], [0.012, 0.012, 0.011, 0.010, 0.008], 12, 8);
  const rearHook = makeMesh('rear_utility_hook', hookGeo, matBrass);
  rearHook.position.set(0.11, crossBarY - 0.02, L.frontPostZ - 0.08);
  animGroup.add(rearHook);
  hookGeo.dispose();

  const spareCoilPts = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    spareCoilPts.push([Math.cos(a) * 0.085, Math.sin(a) * 0.11 - 0.11, Math.sin(a * 2) * 0.008]);
  }
  const spareCoilGeo = makeTaperedTube(spareCoilPts, 0.013, 24, 8, { closed: true });
  const spareCoil = makeMesh('rear_spare_cable_coil', spareCoilGeo, matDarkIron);
  spareCoil.position.set(0.11, crossBarY - 0.04, L.frontPostZ - 0.145);
  animGroup.add(spareCoil);
  spareCoilGeo.dispose();

  const winchCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.84, L.headD * 0.78, 0.024, { segments: 2, smoothness: L.smooth }));
  const winchCore = markNamedPart(makeMesh('winch_housing_core', winchCoreGeo, matDarkIron));
  winchCore.position.set(0, L.headCenterY, L.frontPostZ);
  animGroup.add(winchCore);
  winchCoreGeo.dispose();

  const cheekPts = [
    [-L.headD * 0.54, -L.headH * 0.48],
    [L.headD * 0.56, -L.headH * 0.42],
    [L.headD * 0.62, 0.0],
    [L.headD * 0.46, L.headH * 0.52],
    [-L.headD * 0.44, L.headH * 0.52],
    [-L.headD * 0.56, 0.06]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.048, 0.010, {
    axis: 'x', cornerRadius: 0.028, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`winch_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel));
    cheek.position.set(sx * (L.headW * 0.44), L.headCenterY, L.frontPostZ);
    animGroup.add(cheek);

    for (const [bi, by, bz] of [[1, 0.11, -0.11], [2, 0.11, 0.11], [3, -0.11, -0.12], [4, -0.10, 0.13]]) {
      const sideBolt = makeMesh(`cheek_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matBrass);
      sideBolt.rotation.z = Math.PI * 0.5;
      sideBolt.position.set(sx * (L.headW * 0.44 + 0.032), L.headCenterY + by, L.frontPostZ + bz);
      animGroup.add(sideBolt);
    }
  }
  cheekGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.05, 0.062, L.headD + 0.06, 0.016, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
  const topCap = markNamedPart(makeMesh('winch_top_cap', topCapGeo, matSteel));
  topCap.position.set(0, L.headCenterY + L.headH * 0.5 + 0.024, L.frontPostZ);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, 0.026, L.headD * 0.62, 0.008, { segments: 1, smoothness: 2.4 }));
  const topTrim = makeMesh('winch_top_plate', topTrimGeo, matBrass);
  topTrim.position.set(0, L.headCenterY + L.headH * 0.5 + 0.062, L.frontPostZ);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const sheavePivot = markNamedPart(mountPivotAtLocal('sheave_pivot', animGroup, [0, L.headCenterY + 0.01, L.frontPostZ + 0.04], {
    role: 'pulley_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfSw = L.sheaveW * 0.5;
  const sheaveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfSw],
    [L.rSheave * 0.96, -halfSw],
    [L.rSheave, -halfSw * 0.72],
    [L.rSheave * 0.74, -halfSw * 0.45],
    [L.rSheave * 0.70, 0],
    [L.rSheave * 0.74, halfSw * 0.45],
    [L.rSheave, halfSw * 0.72],
    [L.rSheave * 0.96, halfSw],
    [0, halfSw]
  ], 20));
  const sheaveMesh = markNamedPart(makeMesh('winch_cable_sheave', sheaveGeo, matBrass));
  sheaveMesh.rotation.z = Math.PI * 0.5;
  sheavePivot.add(sheaveMesh);
  sheaveGeo.dispose();

  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.headW * 0.52], [0.036, -L.headW * 0.52], [0.042, -L.headW * 0.44],
    [0.042, L.headW * 0.44], [0.036, L.headW * 0.52], [0, L.headW * 0.52]
  ], 12));
  const axleMesh = makeMesh('winch_axle_pin', axleGeo, matSteel);
  axleMesh.rotation.z = Math.PI * 0.5;
  sheavePivot.add(axleMesh);
  axleGeo.dispose();

  const wrapGeo = makeTaperedTube([
    [-0.045, L.rSheave * 0.78, 0], [0, L.rSheave * 0.78, 0.05], [0.045, L.rSheave * 0.78, 0],
    [0.025, 0, -L.rSheave * 0.78], [-0.025, -L.rSheave * 0.78, 0], [-0.045, 0, L.rSheave * 0.78]
  ], L.rCable * 1.15, 22, 8, { closed: true });
  const wrapMesh = makeMesh('sheave_cable_wrap', wrapGeo, matDarkIron);
  sheavePivot.add(wrapMesh);
  wrapGeo.dispose();

  const fairleadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.06], [0.068, -0.06], [0.062, -0.015], [0.044, 0.015], [0.058, 0.055], [0.042, 0.068], [0, 0.068]
  ], 14));
  const fairleadMesh = markNamedPart(makeMesh('cable_fairlead_collar', fairleadGeo, matBrass));
  fairleadMesh.rotation.x = Math.PI * 0.5;
  fairleadMesh.position.set(0, L.headCenterY + 0.01, L.fairleadZ - 0.03);
  animGroup.add(fairleadMesh);
  fairleadGeo.dispose();

  const cableStubLen = L.hasSafetyBumper ? 0.58 : 0.24;
  const cableStubGeo = makeTaperedTube([
    [0, L.headCenterY + 0.01, L.frontPostZ + 0.06],
    [0, L.headCenterY + 0.01, L.fairleadZ + cableStubLen * 0.5],
    [0, L.headCenterY + 0.005, L.fairleadZ + cableStubLen]
  ], L.rCable, 12, 8);
  const cableStub = markNamedPart(makeMesh('zipline_cable_stub', cableStubGeo, matDarkIron));
  animGroup.add(cableStub);
  cableStubGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.headCenterY + 0.005, L.fairleadZ + cableStubLen], {
    role: 'cable_clevis',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 25], y: [-35, 35] }
  }));

  const shackleLoopGeo = makeTaperedTube([
    [0, 0.034, -0.015], [0, 0.042, 0.055], [0, 0.0, 0.095], [0, -0.042, 0.055], [0, -0.034, -0.015]
  ], 0.013, 14, 8);
  const shackleLoop = makeMesh('cable_anchor_shackle', shackleLoopGeo, matSteel);
  shacklePivot.add(shackleLoop);
  shackleLoopGeo.dispose();

  const shacklePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048], [0.014, -0.048], [0.014, 0.048], [0, 0.048]
  ], 8));
  const shacklePin = makeMesh('cable_shackle_pin', shacklePinGeo, matBrass);
  shacklePin.position.set(0, 0, 0);
  shacklePivot.add(shacklePin);
  shacklePinGeo.dispose();

  if (L.hasSafetyBumper) {
    const springPts = [];
    const springTurns = 6;
    const springSamples = 42;
    const rSpring = 0.046;
    for (let i = 0; i <= springSamples; i++) {
      const t = i / springSamples;
      const ang = t * springTurns * Math.PI * 2;
      springPts.push([
        Math.cos(ang) * rSpring,
        L.headCenterY + 0.01 + Math.sin(ang) * rSpring,
        L.fairleadZ + 0.04 + t * 0.34
      ]);
    }
    const springGeo = makeTaperedTube(springPts, 0.0095, 42, 6);
    const springMesh = markNamedPart(makeMesh('safety_bumper_spring', springGeo, matBrass));
    animGroup.add(springMesh);
    springGeo.dispose();

    const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042], [0.068, -0.042], [0.078, -0.02], [0.078, 0.02], [0.062, 0.042], [0, 0.042]
    ], 14));
    const puckMesh = markNamedPart(makeMesh('safety_bumper_puck', puckGeo, matAccent));
    puckMesh.rotation.x = Math.PI * 0.5;
    puckMesh.position.set(0, L.headCenterY + 0.01, L.fairleadZ + 0.42);
    animGroup.add(puckMesh);
    puckGeo.dispose();

    const collarStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.088, 0.036, 0.010, { segments: 1, smoothness: 2.4 }));
    const collarStop = makeMesh('bumper_clamp_collar', collarStopGeo, matSteel);
    collarStop.position.set(0, L.headCenterY + 0.01, L.fairleadZ + 0.48);
    animGroup.add(collarStop);
    collarStopGeo.dispose();
  }

  const quadrantPts = [
    [-0.12, -0.02], [0.12, -0.02], [0.15, 0.06], [0.10, 0.14], [-0.10, 0.14], [-0.15, 0.06]
  ];
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.028, 0.006, {
    axis: 'x', cornerRadius: 0.014, bevelSegments: 1
  }));
  const quadrantMesh = makeMesh('brake_ratchet_quadrant', quadrantGeo, matBrass);
  quadrantMesh.position.set(L.leverX + 0.028, L.leverY + 0.02, L.leverZ);
  animGroup.add(quadrantMesh);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: leverEngage
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-leverEngage * 0.85, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032], [0.044, -0.032], [0.048, 0], [0.044, 0.032], [0, 0.032]
  ], 12));
  const leverHub = makeMesh('brake_lever_hub', leverHubGeo, matSteel);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.34, 0.040, 0.008, { segments: 1, smoothness: 2.4 }));
  const leverArm = markNamedPart(makeMesh('brake_lever_arm', leverArmGeo, matSteel));
  leverArm.position.set(-0.018, 0.16, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.075], [0.024, -0.075], [0.030, -0.05], [0.028, 0.05], [0.032, 0.075], [0, 0.075]
  ], 12));
  const leverGrip = markNamedPart(makeMesh('brake_lever_grip', gripGeo, matAccent));
  leverGrip.position.set(-0.018, 0.34, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.018, 10, 8);
  const statusLed = makeMesh('winch_status_led', statusLedGeo, matGlow, false);
  statusLed.position.set(L.leverX + 0.048, L.headCenterY + 0.10, L.frontPostZ + L.headD * 0.32);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  if (L.hasBeaconSign) {
    const armStart = [L.headW * 0.44, L.headCenterY + 0.08, L.frontPostZ];
    const armElbow = [L.beaconX, L.headCenterY + 0.08, L.frontPostZ];
    const armTop = [L.beaconX, L.beaconY - 0.06, L.frontPostZ];
    makeStrutBetween('beacon_arm_horiz', armStart, armElbow, 0.018, matDarkIron, { embed: 0.024, radialSeg: 8, parent: animGroup });
    makeStrutBetween('beacon_arm_vert', armElbow, armTop, 0.018, matDarkIron, { embed: 0.024, radialSeg: 8, parent: animGroup });

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.03], [0.052, -0.03], [0.058, 0.01], [0.046, 0.035], [0, 0.035]
    ], 12));
    const beaconBase = makeMesh('beacon_lamp_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(L.beaconX, L.beaconY - 0.04, L.frontPostZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.SphereGeometry(0.036, 12, 10);
    const beaconCore = markNamedPart(makeMesh('beacon_lamp_core', beaconCoreGeo, matGlow, false));
    beaconCore.position.set(L.beaconX, L.beaconY + 0.025, L.frontPostZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0.044, -0.03], [0.052, 0.0], [0.048, 0.048], [0.032, 0.075], [0, 0.084]
    ], 14);
    const beaconDome = makeMesh('beacon_lamp_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(L.beaconX, L.beaconY + 0.005, L.frontPostZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.058, 0], [0.046, 0.022], [0.018, 0.032], [0, 0.034]
    ], 12));
    const beaconCap = makeMesh('beacon_lamp_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(L.beaconX, L.beaconY + 0.082, L.frontPostZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.20, 0.028, 0.008, { segments: 1, smoothness: 2.4 }));
    const signBoard = markNamedPart(makeMesh('trail_warning_sign', signBoardGeo, matSteel));
    signBoard.position.set(0, crossBarY, L.frontPostZ + 0.056);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_zipline_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#262B32';
      for (let i = -h; i < w + h; i += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, 0);
        ctx2d.lineTo(i + 20, 0);
        ctx2d.lineTo(i - 4, 24);
        ctx2d.lineTo(i - 24, 24);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(i, h - 24);
        ctx2d.lineTo(i + 20, h - 24);
        ctx2d.lineTo(i - 4, h);
        ctx2d.lineTo(i - 24, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(16, 32, w - 32, h - 64);
      ctx2d.strokeStyle = '#F2C12E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(20, 36, w - 40, h - 72);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ZIP LINE', w * 0.5, h * 0.44, w - 64);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('MAX 120 KG · CLIP IN', w * 0.5, h * 0.67, w - 64);
    }, { width: 384, height: 192, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('zipline_sign_face', signBoard, matSignDecal, [0.34, 0.165], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  boltGeo.dispose();

  addSocket('custom_cable_anchor', shacklePivot, [0, 0, 0.095], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.headH * 0.5 + 0.075, L.frontPostZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.11, crossBarY - 0.05, L.frontPostZ - 0.14], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_anchor_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crossBar, winchCore, topCap], {
    name: 'col_stanchion_head',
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