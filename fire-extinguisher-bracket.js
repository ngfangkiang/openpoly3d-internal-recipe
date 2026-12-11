// Asset: fire_extinguisher_bracket | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted heavy-duty fire extinguisher bracket with hinged quick-release retention strap,
// anti-rattle rubber cradle, inspection tag, and optional emergency beacon safety placard.

export const meta = {
  id: 'fire_extinguisher_bracket',
  name: 'Fire Extinguisher Bracket',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'equipment_mount', 'customizable_colorway'],
  sceneTags: ['safety', 'fire', 'extinguisher', 'bracket', 'wall_mount', 'industrial', 'emergency', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower rubber-lined cradle cup for mounting a fire extinguisher cylinder',
    top_stack: 'Top edge of upper wall flange or placard for optional strobe or warning indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_red',
      options: ['safety_red', 'industrial_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cylinderDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.13,
      max: 0.24,
      step: 0.01
    },
    hasSafetyPlacard: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Wall Bracket',
      values: {
        colorway: 'safety_red',
        accentColor: '',
        cylinderDiameter: 0.18,
        hasSafetyPlacard: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Vehicle Bracket',
      values: {
        colorway: 'industrial_steel',
        accentColor: '',
        cylinderDiameter: 0.13,
        hasSafetyPlacard: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Industrial Cradle',
      values: {
        colorway: 'safety_red',
        accentColor: '',
        cylinderDiameter: 0.24,
        hasSafetyPlacard: true,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Emergency Night Beacon',
      values: {
        colorway: 'industrial_steel',
        accentColor: '#00E5FF',
        cylinderDiameter: 0.19,
        hasSafetyPlacard: true,
        openAmount: 0.6,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Marine Bracket',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        cylinderDiameter: 0.22,
        hasSafetyPlacard: false,
        openAmount: 0.4,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'abc_dry_powder_extinguisher',
    'emergency_fire_alarm_callpoint',
    'fire_hose_reel_cabinet',
    'wall_mounted_exit_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_red', 'industrial_steel', 'hazard_yellow'], 'safety_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cylinderDiameter = clamp(options.cylinderDiameter, 0.13, 0.24, 0.18);
  const hasSafetyPlacard = options.hasSafetyPlacard !== undefined ? Boolean(options.hasSafetyPlacard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cylinderDiameter, hasSafetyPlacard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    roleHint: 'industrial_heavy_hazard',
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_red: {
      body: '#C93B4B',
      trim: '#3A414A',
      steel: '#B8C4D0',
      rubber: '#2B3038',
      accent: '#F2B83B',
      beacon: '#FF3B30'
    },
    industrial_steel: {
      body: '#5E6875',
      trim: '#323842',
      steel: '#C4CFD9',
      rubber: '#262A31',
      accent: '#FF9E2C',
      beacon: '#00E5FF'
    },
    hazard_yellow: {
      body: '#E0A82E',
      trim: '#2F353F',
      steel: '#B8C4D0',
      rubber: '#252930',
      accent: '#C93B4B',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rCyl = (cylinderDiameter * 0.5) * S;
  const hasDualStraps = cylinderDiameter >= 0.16;
  const plateT = 0.018 * S;
  const plateW = Math.max(0.155 * S, rCyl * 1.92);
  const spineH = (hasDualStraps ? 0.46 : 0.34) * S;
  const cradleFloorH = 0.022 * S;
  const cradleLipH = 0.064 * S;
  const padH = 0.014 * S;
  const cradleCenterZ = plateT + rCyl + 0.022 * S;
  const rCup = rCyl + 0.014 * S;
  const rStrap = rCyl + 0.012 * S;
  const strapHalfT = 0.006 * S;
  const strapAspect = 3.1;
  const strapLowerY = (hasDualStraps ? 0.185 : 0.195) * S;
  const strapUpperY = 0.355 * S;
  const hingeX = -(rStrap + 0.016 * S);
  const hingeZ = cradleCenterZ - rStrap * 0.22;
  const catchX = rStrap + 0.016 * S;
  const placardW = Math.max(0.24 * S, plateW * 1.32);
  const placardH = 0.165 * S;
  const placardT = 0.016 * S;
  const placardY = spineH + placardH * 0.5 + 0.024 * S;

  const L = strictLayout({
    S,
    rCyl,
    hasDualStraps,
    hasSafetyPlacard,
    plateT,
    plateW,
    spineH,
    cradleFloorH,
    cradleLipH,
    padH,
    cradleCenterZ,
    rCup,
    rStrap,
    strapHalfT,
    strapAspect,
    strapLowerY,
    strapUpperY,
    hingeX,
    hingeZ,
    catchX,
    placardW,
    placardH,
    placardT,
    placardY
  });

  const matBody = makeMat('mat_bracket_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.38,
    hdrMetalness: 0.62,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bracket_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.44,
    hdrMetalness: 0.72,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_bracket_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bracket_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_bracket_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.52,
    metalness: 0.05
  });
  const matBeacon = makeMat('mat_bracket_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bracket_body) matByName.mat_bracket_body.color.set(p.body);
    if (matByName.mat_bracket_trim) matByName.mat_bracket_trim.color.set(p.trim);
    if (matByName.mat_bracket_steel) matByName.mat_bracket_steel.color.set(p.steel);
    if (matByName.mat_bracket_rubber) matByName.mat_bracket_rubber.color.set(p.rubber);
    if (matByName.mat_bracket_accent) matByName.mat_bracket_accent.color.set(p.accent);
    if (matByName.mat_bracket_beacon) {
      matByName.mat_bracket_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bracket_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_bracket_beacon, bHex, 1.55);
    }
  });

  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.spineH, L.plateT, 0.008 * S, {
    segments: 2,
    smoothness: 2.5
  }));
  const backplateMesh = markNamedPart(makeMesh('bracket_backplate', backplateGeo, matBody));
  backplateMesh.position.set(0, L.spineH * 0.5, L.plateT * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.spineH * 0.84, 0.008 * S, 0.003 * S, {
    segments: 1,
    smoothness: 2.6
  }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rearRail = makeMesh(`bracket_rear_rail_${idx === 0 ? 'l' : 'r'}`, rearRailGeo, matTrim);
    rearRail.position.set(sx * (L.plateW * 0.34), L.spineH * 0.5, 0.004 * S);
    animGroup.add(rearRail);
  }
  rearRailGeo.dispose();

  const flangePts = [
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.036 * S],
    [0.018 * S, L.spineH * 0.90],
    [0, L.spineH * 0.90]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.014 * S, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const flange = markNamedPart(makeMesh(`bracket_side_flange_${idx === 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
    flange.position.set(sx * (L.plateW * 0.5 - 0.008 * S), 0.014 * S, L.plateT - 0.004 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const boltHeadGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.004 * S, 12);
  const boltRows = [L.spineH * 0.14, L.spineH * 0.88];
  for (const [rIdx, by] of boltRows.entries()) {
    for (const [cIdx, sx] of [-1, 1].entries()) {
      const tag = `${rIdx === 0 ? 'b' : 't'}_${cIdx === 0 ? 'l' : 'r'}`;
      const bx = sx * (L.plateW * 0.5 - 0.026 * S);
      const washer = makeMesh(`bracket_washer_${tag}`, washerGeo, matSteel);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(bx, by, L.plateT + 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`bracket_bolt_${tag}`, boltHeadGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, L.plateT + 0.008 * S);
      animGroup.add(bolt);
    }
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  const cradlePts = [];
  const halfBackW = Math.min(L.plateW * 0.5, L.rCup + 0.012 * S);
  cradlePts.push([-halfBackW, 0.006 * S]);
  cradlePts.push([halfBackW, 0.006 * S]);
  const arcSegs = 14;
  for (let i = 0; i <= arcSegs; i++) {
    const a = (i / arcSegs) * Math.PI;
    const px = Math.cos(a) * (L.rCup + 0.012 * S);
    const pz = L.cradleCenterZ + Math.sin(a) * (L.rCup + 0.012 * S);
    cradlePts.push([px, pz]);
  }
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.cradleFloorH, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const cradleBaseMesh = markNamedPart(makeMesh('cradle_base', cradleBaseGeo, matBody));
  cradleBaseMesh.rotation.x = Math.PI * 0.5;
  cradleBaseMesh.position.set(0, L.cradleFloorH * 0.5, 0);
  animGroup.add(cradleBaseMesh);
  cradleBaseGeo.dispose();

  const lipPoints = [];
  const lipCount = 16;
  for (let i = 0; i <= lipCount; i++) {
    const a = -0.18 + (i / lipCount) * (Math.PI + 0.36);
    lipPoints.push([
      Math.cos(a) * (L.rCup + 0.004 * S),
      L.cradleFloorH + L.cradleLipH * 0.44,
      L.cradleCenterZ + Math.sin(a) * (L.rCup + 0.004 * S)
    ]);
  }
  const lipGeo = bakeConvexEdgeHighlight(makeTaperedTube(lipPoints, 0.008 * S, 20, 8, {
    profile: 'strap',
    aspect: (L.cradleLipH * 0.52) / (0.008 * S),
    normalHint: [0, 1, 0],
    capEnds: true
  }));
  const cradleLipMesh = markNamedPart(makeMesh('cradle_cup_lip', lipGeo, matBody));
  animGroup.add(cradleLipMesh);
  lipGeo.dispose();

  const padProfile = [
    [0, 0],
    [L.rCyl * 0.94, 0],
    [L.rCyl * 0.96, L.padH * 0.55],
    [L.rCyl * 0.88, L.padH],
    [L.rCyl * 0.52, L.padH],
    [L.rCyl * 0.46, L.padH * 0.72],
    [L.rCyl * 0.24, L.padH * 0.72],
    [L.rCyl * 0.20, L.padH],
    [0, L.padH]
  ];
  const padGeo = makeLatheProfile(padProfile, 20);
  const padMesh = markNamedPart(makeMesh('cradle_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.cradleFloorH - 0.002 * S, L.cradleCenterZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.62, 0.036 * S, 0.020 * S, 0.006 * S, {
    segments: 2,
    smoothness: 2.3
  }));
  const bumperLower = markNamedPart(makeMesh('back_bumper_lower', bumperGeo, matRubber));
  bumperLower.position.set(0, L.strapLowerY, L.plateT + 0.008 * S);
  animGroup.add(bumperLower);
  if (L.hasDualStraps) {
    const bumperUpper = makeMesh('back_bumper_upper', bumperGeo, matRubber);
    bumperUpper.position.set(0, L.strapUpperY, L.plateT + 0.008 * S);
    animGroup.add(bumperUpper);
  }
  bumperGeo.dispose();

  const strapHeights = L.hasDualStraps ? [L.strapLowerY, L.strapUpperY] : [L.strapLowerY];
  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.032 * S, 0.005 * S, {
    segments: 1,
    smoothness: 2.6
  }));

  for (const [idx, sy] of strapHeights.entries()) {
    const sTag = idx === 0 ? 'lower' : 'upper';
    makeStrutBetween(
      `hinge_lug_${sTag}`,
      [-L.plateW * 0.42, sy, L.plateT * 0.6],
      [L.hingeX, sy, L.hingeZ],
      [0.012 * S, 0.011 * S],
      matTrim,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const knuckle = makeMesh(`hinge_knuckle_${sTag}`, knuckleGeo, matSteel);
    knuckle.position.set(L.hingeX, sy, L.hingeZ);
    animGroup.add(knuckle);

    makeStrutBetween(
      `catch_arm_${sTag}`,
      [L.plateW * 0.42, sy, L.plateT * 0.6],
      [L.catchX, sy, L.hingeZ],
      [0.012 * S, 0.011 * S],
      matTrim,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const catchLug = makeMesh(`catch_strike_${sTag}`, catchGeo, matSteel);
    catchLug.position.set(L.catchX + 0.004 * S, sy, L.hingeZ + 0.008 * S);
    animGroup.add(catchLug);
  }
  knuckleGeo.dispose();
  catchGeo.dispose();

  const strapPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.strapLowerY, L.hingeZ], {
    role: 'strap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const strapOpenOffset = makeOffsetGroup(strapPivot, 'strap_open_offset', {
    rot: [0, -openAmount * 1.42, 0]
  });

  const strapArcPts = [];
  const linerArcPts = [];
  const strapSegs = 16;
  const cxLocal = -L.hingeX;
  const czLocal = L.cradleCenterZ - L.hingeZ;
  for (let i = 0; i <= strapSegs; i++) {
    const a = Math.PI + 0.14 - (i / strapSegs) * (Math.PI + 0.28);
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    strapArcPts.push([cxLocal + cosA * L.rStrap, 0, czLocal + sinA * L.rStrap]);
    linerArcPts.push([cxLocal + cosA * (L.rStrap - 0.007 * S), 0, czLocal + sinA * (L.rStrap - 0.007 * S)]);
  }
  const strapBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapArcPts, L.strapHalfT, 20, 8, {
    profile: 'strap',
    aspect: L.strapAspect,
    normalHint: [0, 1, 0],
    capEnds: true
  }));
  const linerBandGeo = makeTaperedTube(linerArcPts, 0.0038 * S, 18, 6, {
    profile: 'strap',
    aspect: 3.6,
    normalHint: [0, 1, 0],
    capEnds: true
  });

  const lowerStrapMesh = markNamedPart(makeMesh('retention_strap_lower', strapBandGeo, matBody));
  strapOpenOffset.add(lowerStrapMesh);
  const lowerLinerMesh = makeMesh('retention_liner_lower', linerBandGeo, matRubber);
  strapOpenOffset.add(lowerLinerMesh);

  if (L.hasDualStraps) {
    const dy = L.strapUpperY - L.strapLowerY;
    const upperStrapMesh = markNamedPart(makeMesh('retention_strap_upper', strapBandGeo, matBody));
    upperStrapMesh.position.set(0, dy, 0);
    strapOpenOffset.add(upperStrapMesh);

    const upperLinerMesh = makeMesh('retention_liner_upper', linerBandGeo, matRubber);
    upperLinerMesh.position.set(0, dy, 0);
    strapOpenOffset.add(upperLinerMesh);

    makeStrutBetween(
      'strap_tie_hinge',
      [0.006 * S, 0, 0.004 * S],
      [0.006 * S, dy, 0.004 * S],
      0.0075 * S,
      matTrim,
      { embed: 0.012 * S, radialSeg: 8, parent: strapOpenOffset }
    );
    makeStrutBetween(
      'strap_tie_latch',
      [cxLocal * 2 - 0.008 * S, 0, 0.004 * S],
      [cxLocal * 2 - 0.008 * S, dy, 0.004 * S],
      0.0075 * S,
      matTrim,
      { embed: 0.012 * S, radialSeg: 8, parent: strapOpenOffset }
    );
  }
  strapBandGeo.dispose();
  linerBandGeo.dispose();

  const leverYLocal = L.hasDualStraps ? (L.strapUpperY - L.strapLowerY) * 0.5 : 0;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', strapOpenOffset, [cxLocal * 2 + 0.004 * S, leverYLocal, 0.012 * S], {
    role: 'latch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, openAmount * 0.92, 0]
  });

  const leverPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.044 * S, 8);
  const leverPin = makeMesh('latch_pivot_pin', leverPinGeo, matSteel);
  leverOffset.add(leverPin);
  leverPinGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.014 * S], [0.056 * S, -0.012 * S], [0.068 * S, 0], [0.056 * S, 0.012 * S], [0, 0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('latch_lever_arm', leverArmGeo, matSteel));
  leverArm.rotation.y = Math.PI * 0.5;
  leverArm.position.set(0.004 * S, 0, 0.004 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.032 * S, 0.007 * S, {
    segments: 2,
    smoothness: 2.2
  }));
  const leverGrip = markNamedPart(makeMesh('latch_lever_grip', leverGripGeo, matAccent));
  leverGrip.position.set(0.008 * S, 0, 0.064 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const tagRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0026 * S, 6, 12);
  const tagRing = makeMesh('inspection_tag_ring', tagRingGeo, matSteel);
  tagRing.position.set(L.catchX + 0.014 * S, L.strapLowerY - 0.028 * S, L.hingeZ + 0.012 * S);
  tagRing.rotation.y = 0.45;
  animGroup.add(tagRing);
  tagRingGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.032 * S], [0.018 * S, 0.032 * S], [0.022 * S, 0.018 * S], [0.022 * S, -0.036 * S], [-0.022 * S, -0.036 * S], [-0.022 * S, 0.018 * S]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const tagPlate = markNamedPart(makeMesh('inspection_tag_plate', tagPlateGeo, matAccent));
  tagPlate.position.set(L.catchX + 0.022 * S, L.strapLowerY - 0.066 * S, L.hingeZ + 0.016 * S);
  tagPlate.rotation.set(0.08, 0.35, -0.14);
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matCautionDecal = makeCanvasDecal('mat_bracket_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B22';
    ctx2d.fillRect(w * 0.16, h * 0.20, w * 0.68, h * 0.60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUICK RELEASE', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('bracket_caution_decal', backplateMesh, matCautionDecal, [L.plateW * 0.72, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -L.spineH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasSafetyPlacard) {
    for (const [idx, sx] of [-1, 1].entries()) {
      makeStrutBetween(
        `placard_strut_${idx === 0 ? 'l' : 'r'}`,
        [sx * (L.plateW * 0.30), L.spineH - 0.025 * S, L.plateT * 0.55],
        [sx * (L.plateW * 0.30), L.placardY - L.placardH * 0.38, L.placardT * 0.55],
        0.011 * S,
        matTrim,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.placardW, L.placardH, L.placardT, 0.008 * S, {
      segments: 2,
      smoothness: 2.5
    }));
    const placardMesh = markNamedPart(makeMesh('safety_placard_plate', placardGeo, matTrim));
    placardMesh.position.set(0, L.placardY, L.placardT * 0.5);
    animGroup.add(placardMesh);
    placardGeo.dispose();

    const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.placardW * 0.58, 0.024 * S, 0.024 * S, 0.006 * S, {
      segments: 2,
      smoothness: 2.4
    }));
    const beaconHousing = markNamedPart(makeMesh('placard_beacon_housing', beaconHousingGeo, matTrim));
    beaconHousing.position.set(0, L.placardY + L.placardH * 0.5 + 0.010 * S, L.placardT * 0.65);
    animGroup.add(beaconHousing);
    beaconHousingGeo.dispose();

    const beaconLensGeo = makeRoundedBox(L.placardW * 0.46, 0.012 * S, 0.014 * S, 0.004 * S, {
      segments: 2,
      smoothness: 2.2
    });
    const beaconLens = markNamedPart(makeMesh('placard_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(0, L.placardY + L.placardH * 0.5 + 0.010 * S, L.placardT + 0.008 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_safety_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B82532';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.roundRect(42, 68, 86, 178, 18);
      ctx2d.fill();
      ctx2d.fillStyle = '#B82532';
      ctx2d.fillRect(62, 114, 46, 62);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(72, 48, 26, 24);
      ctx2d.fillRect(62, 42, 56, 12);

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FIRE', 158, 108, w - 196);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('EXTINGUISHER', 158, 162, w - 196);

      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(158, 202, w - 202, 42);
      ctx2d.fillStyle = '#22262E';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PULL LATCH TO RELEASE', 158 + (w - 202) * 0.5, 224, w - 220);
    }, { width: 512, height: 320, roughness: 0.30, metalness: 0.06 });

    mountSurfaceDecal('safety_placard_decal', placardMesh, matSignDecal, [L.placardW * 0.90, L.placardH * 0.86], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const miniBeaconGeo = makeRoundedBox(L.plateW * 0.38, 0.014 * S, 0.012 * S, 0.004 * S, {
      segments: 1,
      smoothness: 2.2
    });
    const miniBeacon = markNamedPart(makeMesh('bracket_status_led', miniBeaconGeo, matBeacon, false));
    miniBeacon.position.set(0, L.spineH - 0.022 * S, L.plateT + 0.005 * S);
    animGroup.add(miniBeacon);
    miniBeaconGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cradleFloorH + L.padH, L.cradleCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasSafetyPlacard ? L.placardY + L.placardH * 0.5 + 0.022 * S : L.spineH, L.plateT * 0.5],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(backplateMesh, {
    name: 'col_bracket_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cradleBaseMesh, cradleLipMesh], {
    name: 'col_bracket_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(strapOpenOffset, {
    name: 'col_bracket_strap',
    type: 'box',
    parentNode: strapOpenOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}