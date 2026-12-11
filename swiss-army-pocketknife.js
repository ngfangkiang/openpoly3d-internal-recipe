// Asset: swiss_army_pocketknife | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'swiss_army_pocketknife',
  name: 'Swiss Army Pocketknife',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'articulated_multitool', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'pocketknife', 'multitool', 'swiss_army', 'survival', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center spine of the pocketknife handle for small camp accessories or status markers',
    slot_1: 'Keyring split-ring attachment point for charms, compasses, or carabiners',
    interior_socket: 'Main blade tip trail anchor following the articulated spear-point blade'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_swiss_red',
      options: ['classic_swiss_red', 'alpine_forest', 'midnight_onyx']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.80,
      step: 0.02
    },
    toolLayerCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      label: 'Classic Swiss Red',
      values: { colorway: 'classic_swiss_red', accentColor: '', handleLength: 0.64, toolLayerCount: 3, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Carry',
      values: { colorway: 'alpine_forest', accentColor: '', handleLength: 0.52, toolLayerCount: 2, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Full Fan',
      values: { colorway: 'classic_swiss_red', accentColor: '#FF9E2C', handleLength: 0.78, toolLayerCount: 4, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Glow',
      values: { colorway: 'midnight_onyx', accentColor: '#00E5FF', handleLength: 0.66, toolLayerCount: 3, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alpine 4-Layer Ranger',
      values: { colorway: 'alpine_forest', accentColor: '#FFD166', handleLength: 0.72, toolLayerCount: 4, openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_brass_compass',
    'camp_enamel_mug',
    'folding_camp_lantern',
    'canvas_scout_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_swiss_red', 'alpine_forest', 'midnight_onyx'], 'classic_swiss_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.50, 0.80, 0.64);
  const toolLayerCount = clampInt(options.toolLayerCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, toolLayerCount, openAmount, nightMode, scale: scaleVal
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
    classic_swiss_red: {
      scale: '#C92A35',
      steel: '#CFD8E2',
      liner: '#9AA6B4',
      brass: '#D9A74A',
      cord: '#2F3640',
      rubber: '#343A42',
      glow: '#FF9E2C'
    },
    alpine_forest: {
      scale: '#2D6A4F',
      steel: '#D4DCE4',
      liner: '#8E9AA6',
      brass: '#D4A24C',
      cord: '#8B5A32',
      rubber: '#2A302C',
      glow: '#FFD166'
    },
    midnight_onyx: {
      scale: '#262B34',
      steel: '#BCC6D2',
      liner: '#586270',
      brass: '#C89B4B',
      cord: '#C93B4B',
      rubber: '#1C2026',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_swiss_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyLen = handleLength * S;
  const halfLen = bodyLen * 0.5;
  const bodyH = 0.165 * S;
  const footPadH = 0.008 * S;
  const bodyCenterY = footPadH + bodyH * 0.5;
  const bayPitch = 0.028 * S;
  const linerThick = 0.005 * S;
  const coreDepth = toolLayerCount * bayPitch + linerThick;
  const scaleThick = 0.026 * S;
  const totalDepth = coreDepth + scaleThick * 2;
  const halfCoreZ = coreDepth * 0.5;
  const frontScaleZ = halfCoreZ + scaleThick * 0.5;
  const pinX = halfLen - bodyH * 0.44;
  const pinY = bodyCenterY + bodyH * 0.06;
  const bladeThick = 0.013 * S;
  const rPin = 0.015 * S;
  const rRing = 0.044 * S;

  const L = strictLayout({
    S, bodyLen, halfLen, bodyH, footPadH, bodyCenterY,
    bayPitch, linerThick, coreDepth, scaleThick, totalDepth,
    halfCoreZ, frontScaleZ, pinX, pinY, bladeThick, rPin, rRing,
    toolLayerCount
  });

  const matScale = makeMat('mat_knife_scale', 'primary_surface', {
    color: pal.scale,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matLiner = makeMat('mat_knife_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_knife_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_knife_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_swiss_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_knife_scale) matByName.mat_knife_scale.color.set(p.scale);
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_knife_liner) matByName.mat_knife_liner.color.set(p.liner);
    if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
    if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
    if (matByName.mat_knife_rubber) matByName.mat_knife_rubber.color.set(p.rubber);
    if (matByName.mat_knife_glow) {
      matByName.mat_knife_glow.color.set(gHex);
      setDayEmissive(matByName.mat_knife_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_knife_glow, gHex, 1.40);
    }
  });

  const makeHandleOutline = (lenHalf, hHalf, inset = 0) => {
    const xEnd = lenHalf - inset;
    const yTop = hHalf - inset;
    const yBot = -hHalf + inset;
    const xShoulder = xEnd - (hHalf - inset) * 0.72;
    return [
      [-xShoulder, yTop],
      [xShoulder, yTop],
      [xEnd, yTop * 0.56],
      [xEnd, yBot * 0.56],
      [xShoulder, yBot],
      [0, yBot - 0.008 * S],
      [-xShoulder, yBot],
      [-xEnd, yBot * 0.56],
      [-xEnd, yTop * 0.56]
    ];
  };

  const scalePts = makeHandleOutline(L.halfLen, L.bodyH * 0.5, 0);
  const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts, L.scaleThick, 0.008 * S, {
    axis: 'z',
    cornerRadius: L.bodyH * 0.34,
    cornerSegments: 6,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12
  }), 0.08);

  const frontScale = markNamedPart(makeMesh('knife_scale_front', scaleGeo, matScale));
  frontScale.position.set(0, L.bodyCenterY, L.frontScaleZ);
  animGroup.add(frontScale);

  const backScale = markNamedPart(makeMesh('knife_scale_back', scaleGeo, matScale));
  backScale.position.set(0, L.bodyCenterY, -L.frontScaleZ);
  animGroup.add(backScale);
  scaleGeo.dispose();

  const linerPts = makeHandleOutline(L.halfLen, L.bodyH * 0.5, 0.005 * S);
  const linerGeo = makeBeveledExtrude(linerPts, L.linerThick, 0.0015 * S, {
    axis: 'z',
    cornerRadius: L.bodyH * 0.30,
    cornerSegments: 5,
    bevelSegments: 1
  });
  for (let i = 0; i <= L.toolLayerCount; i++) {
    const lz = -L.halfCoreZ + L.linerThick * 0.5 + i * L.bayPitch;
    const liner = makeMesh(`knife_liner_${i + 1}`, linerGeo, matLiner);
    liner.position.set(0, L.bodyCenterY, lz);
    animGroup.add(liner);
  }
  linerGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLen * 0.72, 0.032 * S, L.coreDepth + 0.006 * S, 0.006 * S, 2, 2.5));
  const spineMesh = markNamedPart(makeMesh('knife_backspring_spine', spineGeo, matLiner));
  spineMesh.position.set(0, L.footPadH + 0.018 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const footGeo = makeRoundedBox(0.082 * S, L.footPadH + 0.006 * S, L.totalDepth * 0.62, 0.004 * S, 1, 2.4);
  for (const [fIdx, fx] of [[1, -L.halfLen * 0.52], [2, L.halfLen * 0.52]]) {
    const pad = makeMesh(`knife_grip_foot_${fIdx}`, footGeo, matRubber);
    pad.position.set(fx, (L.footPadH + 0.006 * S) * 0.5, 0);
    animGroup.add(pad);
  }
  footGeo.dispose();

  const rivetHalfSpan = L.totalDepth * 0.5 + 0.006 * S;
  const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -rivetHalfSpan - 0.004 * S],
    [L.rPin * 0.75, -rivetHalfSpan - 0.002 * S],
    [L.rPin, -rivetHalfSpan + 0.003 * S],
    [L.rPin * 0.88, -L.totalDepth * 0.48],
    [L.rPin * 0.88, L.totalDepth * 0.48],
    [L.rPin, rivetHalfSpan - 0.003 * S],
    [L.rPin * 0.75, rivetHalfSpan + 0.002 * S],
    [0, rivetHalfSpan + 0.004 * S]
  ], 14));
  rivetGeo.rotateX(Math.PI / 2);
  for (const [pName, px, py] of [
    ['pin_left', -L.pinX, L.pinY],
    ['pin_center', 0, L.bodyCenterY - L.bodyH * 0.14],
    ['pin_right', L.pinX, L.pinY]
  ]) {
    const pinMesh = makeMesh(`knife_${pName}`, rivetGeo, matBrass);
    pinMesh.position.set(px, py, 0);
    animGroup.add(pinMesh);
  }
  rivetGeo.dispose();

  const shieldPts = [
    [-0.044 * S, 0.046 * S],
    [0.044 * S, 0.046 * S],
    [0.040 * S, -0.012 * S],
    [0, -0.052 * S],
    [-0.040 * S, -0.012 * S]
  ];
  const shieldBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.010 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  const shieldBezel = markNamedPart(makeMesh('knife_shield_bezel', shieldBezelGeo, matSteel));
  shieldBezel.position.set(0, L.bodyCenterY + 0.006 * S, L.totalDepth * 0.5 + 0.003 * S);
  animGroup.add(shieldBezel);
  shieldBezelGeo.dispose();

  const matCrossDecal = makeCanvasDecal('mat_knife_cross_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B8232E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.12);
    ctx2d.lineTo(w * 0.86, h * 0.12);
    ctx2d.lineTo(w * 0.82, h * 0.58);
    ctx2d.lineTo(w * 0.50, h * 0.88);
    ctx2d.lineTo(w * 0.18, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.42, h * 0.24, w * 0.16, h * 0.46);
    ctx2d.fillRect(w * 0.27, h * 0.39, w * 0.46, h * 0.16);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.08 });
  mountSurfaceDecal('knife_swiss_emblem', shieldBezel, matCrossDecal, [0.076 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const locatorGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const locatorPip = makeMesh('knife_night_locator', locatorGeo, matGlow, false);
  locatorPip.position.set(0, L.bodyCenterY + L.bodyH * 0.35, L.totalDepth * 0.5 + 0.003 * S);
  animGroup.add(locatorPip);
  locatorGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.bodyLen * 0.44, L.bodyH * 0.42, 0.008 * S, 0.004 * S, 1, 2.4);
  const backPlate = markNamedPart(makeMesh('knife_back_badge_plate', backPlateGeo, matLiner));
  backPlate.position.set(0, L.bodyCenterY + 0.004 * S, -L.totalDepth * 0.5 - 0.002 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_knife_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFD8E2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWISS CAMP 91', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('knife_back_serial_decal', backPlate, matBackDecal, [L.bodyLen * 0.39, L.bodyH * 0.34], {
    face: '-z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const bayCenterZ = (bayIdx) => -L.halfCoreZ + L.linerThick + L.bayPitch * 0.5 + bayIdx * L.bayPitch;

  const mainBayZ = bayCenterZ(0);
  const mainBladePivot = markNamedPart(mountPivotAtLocal('main_blade_pivot', animGroup, [L.pinX, L.pinY, mainBayZ], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 0] },
    defaultOpenRatio: openAmount
  }));
  const mainBladeOffset = makeOffsetGroup(mainBladePivot, 'main_blade_open_offset', {
    rot: [0, 0, -openAmount * Math.PI * 0.88]
  });

  const bladeLen = L.bodyLen * 0.74;
  const bladeH = L.bodyH * 0.52;
  const mainBladePts = [
    [0.022 * S, -bladeH * 0.40],
    [0.022 * S, bladeH * 0.40],
    [-bladeLen * 0.14, bladeH * 0.44],
    [-bladeLen * 0.72, bladeH * 0.48],
    [-bladeLen, bladeH * 0.04],
    [-bladeLen * 0.84, -bladeH * 0.44],
    [-bladeLen * 0.16, -bladeH * 0.42]
  ];
  const mainBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainBladePts, L.bladeThick, 0.0045 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.16
  }), 0.14);
  const mainBladeMesh = markNamedPart(makeMesh('knife_main_blade', mainBladeGeo, matSteel));
  mainBladeOffset.add(mainBladeMesh);
  mainBladeGeo.dispose();

  const nailNickGeo = makeRoundedBox(0.058 * S, 0.010 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const nailNick = makeMesh('knife_main_blade_nick', nailNickGeo, matLiner);
  nailNick.position.set(-bladeLen * 0.56, bladeH * 0.24, L.bladeThick * 0.5 + 0.001 * S);
  mainBladeOffset.add(nailNick);
  nailNickGeo.dispose();

  const openerBayZ = bayCenterZ(1);
  const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [-L.pinX, L.pinY, openerBayZ], {
    role: 'tool_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 165] },
    defaultOpenRatio: openAmount
  }));
  const openerOffset = makeOffsetGroup(openerPivot, 'opener_open_offset', {
    rot: [0, 0, openAmount * Math.PI * 0.68]
  });

  const openerLen = L.bodyLen * 0.52;
  const openerH = L.bodyH * 0.46;
  const openerPts = [
    [-0.020 * S, -openerH * 0.36],
    [-0.020 * S, openerH * 0.36],
    [openerLen * 0.45, openerH * 0.42],
    [openerLen * 0.66, openerH * 0.62],
    [openerLen * 0.72, openerH * 0.16],
    [openerLen, openerH * 0.14],
    [openerLen, -openerH * 0.22],
    [openerLen * 0.55, -openerH * 0.36]
  ];
  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(openerPts, L.bladeThick * 0.92, 0.0035 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }), 0.12);
  const openerMesh = markNamedPart(makeMesh('knife_can_opener', openerGeo, matSteel));
  openerOffset.add(openerMesh);
  openerGeo.dispose();

  if (L.toolLayerCount >= 3) {
    const sawBayZ = bayCenterZ(2);
    const sawPivot = markNamedPart(mountPivotAtLocal('saw_blade_pivot', animGroup, [L.pinX, L.pinY, sawBayZ], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-175, 0] },
      defaultOpenRatio: openAmount
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_blade_open_offset', {
      rot: [0, 0, -openAmount * Math.PI * 0.56]
    });

    const sawLen = L.bodyLen * 0.68;
    const sawH = L.bodyH * 0.40;
    const sawPts = [
      [0.020 * S, -sawH * 0.38],
      [0.020 * S, sawH * 0.38],
      [-sawLen * 0.16, sawH * 0.42]
    ];
    const teethCount = 8;
    for (let t = 0; t < teethCount; t++) {
      const u0 = 0.18 + (t / teethCount) * 0.72;
      const uMid = u0 + 0.045;
      sawPts.push([-sawLen * u0, sawH * 0.24]);
      sawPts.push([-sawLen * uMid, sawH * 0.62]);
    }
    sawPts.push([-sawLen, sawH * 0.12]);
    sawPts.push([-sawLen * 0.94, -sawH * 0.38]);
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.bladeThick * 0.88, 0.0028 * S, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelSegments: 1
    }), 0.14);
    const sawMesh = markNamedPart(makeMesh('knife_wood_saw', sawGeo, matSteel));
    sawOffset.add(sawMesh);
    sawGeo.dispose();
  }

  if (L.toolLayerCount >= 4) {
    const fileBayZ = bayCenterZ(3);
    const filePivot = markNamedPart(mountPivotAtLocal('file_blade_pivot', animGroup, [-L.pinX, L.pinY, fileBayZ], {
      role: 'tool_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 160] },
      defaultOpenRatio: openAmount
    }));
    const fileOffset = makeOffsetGroup(filePivot, 'file_blade_open_offset', {
      rot: [0, 0, openAmount * Math.PI * 0.38]
    });

    const fileLen = L.bodyLen * 0.58;
    const fileH = L.bodyH * 0.36;
    const filePts = [
      [-0.020 * S, -fileH * 0.36],
      [-0.020 * S, fileH * 0.36],
      [fileLen * 0.86, fileH * 0.34],
      [fileLen, 0],
      [fileLen * 0.86, -fileH * 0.34]
    ];
    const fileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(filePts, L.bladeThick * 0.85, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    }), 0.12);
    const fileMesh = markNamedPart(makeMesh('knife_metal_file', fileGeo, matSteel));
    fileOffset.add(fileMesh);
    fileGeo.dispose();

    const filePadGeo = makeRoundedBox(fileLen * 0.62, fileH * 0.48, 0.003 * S, 0.0015 * S, 1, 2.2);
    const filePad = makeMesh('knife_file_grit_strip', filePadGeo, matLiner);
    filePad.position.set(fileLen * 0.46, 0, L.bladeThick * 0.45 + 0.001 * S);
    fileOffset.add(filePad);
    filePadGeo.dispose();
  }

  const tweezersPivot = markNamedPart(mountPivotAtLocal('drawer_tweezers_pivot', animGroup, [
    -L.halfLen + 0.030 * S,
    L.bodyCenterY + L.bodyH * 0.12,
    L.frontScaleZ - 0.002 * S
  ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.14 * S, 0] },
    defaultOpenRatio: openAmount
  }));
  const tweezersOffset = makeOffsetGroup(tweezersPivot, 'drawer_tweezers_offset', {
    rot: [0, 0, 0],
    pos: [-openAmount * 0.12 * S, 0, 0]
  });

  const tweezerTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const tweezerTab = makeMesh('knife_tweezers_tab', tweezerTabGeo, matRubber);
  tweezerTab.position.set(-0.024 * S, 0, 0);
  tweezersOffset.add(tweezerTab);
  tweezerTabGeo.dispose();

  const tweezerProngGeo = makeRoundedBox(0.145 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const tweezerProng = makeMesh('knife_tweezers_blade', tweezerProngGeo, matSteel);
  tweezerProng.position.set(0.052 * S, 0, 0);
  tweezersOffset.add(tweezerProng);
  tweezerProngGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const keyringLug = markNamedPart(makeMesh('knife_keyring_lug', lugGeo, matLiner));
  keyringLug.position.set(-L.halfLen - 0.008 * S, L.bodyCenterY - 0.018 * S, 0);
  animGroup.add(keyringLug);
  lugGeo.dispose();

  const splitRingGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 18);
  const splitRing = markNamedPart(makeMesh('knife_split_keyring', splitRingGeo, matSteel));
  splitRing.position.set(-L.halfLen - L.rRing - 0.006 * S, L.bodyCenterY - 0.018 * S, 0);
  animGroup.add(splitRing);
  splitRingGeo.dispose();

  const cordStartX = -L.halfLen - L.rRing * 2 - 0.002 * S;
  const cordY = L.bodyCenterY - 0.018 * S;
  const lanyardPts = [
    [cordStartX + 0.010 * S, cordY + 0.006 * S, 0.006 * S],
    [cordStartX - 0.048 * S, cordY + 0.018 * S, 0.018 * S],
    [cordStartX - 0.112 * S, cordY - 0.004 * S, 0.016 * S],
    [cordStartX - 0.136 * S, cordY - 0.022 * S, 0],
    [cordStartX - 0.112 * S, cordY - 0.010 * S, -0.016 * S],
    [cordStartX - 0.048 * S, cordY + 0.008 * S, -0.018 * S],
    [cordStartX + 0.010 * S, cordY - 0.006 * S, -0.006 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, 0.012 * S, 20, 8, { profile: 'round' });
  const lanyardMesh = markNamedPart(makeMesh('knife_paracord_lanyard', lanyardGeo, matCord));
  animGroup.add(lanyardMesh);
  lanyardGeo.dispose();

  const rBead = 0.024 * S;
  const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [rBead * 0.78, -0.024 * S],
    [rBead, -0.010 * S],
    [rBead * 0.88, 0],
    [rBead, 0.010 * S],
    [rBead * 0.78, 0.024 * S],
    [0, 0.028 * S]
  ], 14));
  beadGeo.rotateZ(Math.PI / 2);
  const lanyardBead = markNamedPart(makeMesh('knife_lanyard_bead', beadGeo, matBrass));
  lanyardBead.position.set(cordStartX - 0.068 * S, cordY + 0.006 * S, 0);
  animGroup.add(lanyardBead);
  beadGeo.dispose();

  const beadRingGeo = new THREE.TorusGeometry(rBead * 0.92, 0.0045 * S, 8, 16);
  beadRingGeo.rotateY(Math.PI / 2);
  const beadGlowRing = makeMesh('knife_lanyard_glow_ring', beadRingGeo, matGlow, false);
  beadGlowRing.position.set(cordStartX - 0.068 * S, cordY + 0.006 * S, 0);
  animGroup.add(beadGlowRing);
  beadRingGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.footPadH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.halfLen - L.rRing - 0.006 * S, L.bodyCenterY - 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', mainBladeOffset, [-bladeLen, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider([frontScale, backScale, spineMesh], {
    name: 'col_pocketknife_body',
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