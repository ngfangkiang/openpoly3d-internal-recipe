// Asset: urban_manhole_grate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hinged cast-iron urban storm manhole grate with hollow catch basin, drainage bars, telemetry LED, and optional safety cone.

export const meta = {
  id: 'urban_manhole_grate',
  name: 'Urban Manhole Grate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_trigger', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'manhole', 'grate', 'sewer', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside storm-drain catch basin for rising steam VFX, sewer loot, or trigger pickups',
    top_stack: 'Top center of hinged cast-iron grate lid for stacking cones, crates, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'municipal_brass', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasSafetyCone: {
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
      label: 'Cast-Iron Street Grate',
      values: { colorway: 'cast_iron', accentColor: '', grateDiameter: 0.92, hasSafetyCone: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Drain',
      values: { colorway: 'cast_iron', accentColor: '', grateDiameter: 0.72, hasSafetyCone: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Municipal Access',
      values: { colorway: 'municipal_brass', accentColor: '', grateDiameter: 1.16, hasSafetyCone: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Maintenance Hatch',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', grateDiameter: 0.96, hasSafetyCone: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Utility Grate',
      values: { colorway: 'municipal_brass', accentColor: '#FF9E2C', grateDiameter: 1.04, hasSafetyCone: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_fire_hydrant',
    'traffic_safety_barricade',
    'urban_utility_junction_box',
    'cast_iron_street_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'municipal_brass', 'hazard_yellow'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateDiameter = clamp(options.grateDiameter, 0.72, 1.18, 0.92);
  const hasSafetyCone = options.hasSafetyCone !== undefined ? Boolean(options.hasSafetyCone) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grateDiameter, hasSafetyCone, openAmount, nightMode, scale: scaleVal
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
    cast_iron:       { asphalt: '#2F343D', concrete: '#7A828E', iron: '#3A414A', hardware: '#B8C4D0', cone: '#E86A24', glow: '#FF9E2C' },
    municipal_brass: { asphalt: '#333740', concrete: '#8A877E', iron: '#434952', hardware: '#D4A24C', cone: '#D9483B', glow: '#FF9E2C' },
    hazard_yellow:   { asphalt: '#2A2F36', concrete: '#6E7682', iron: '#353C45', hardware: '#E5B82E', cone: '#F2B705', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rLid = grateDiameter * 0.5 * S;
  const rFrameOuter = rLid + 0.075 * S;
  const rHole = rLid - 0.058 * S;
  const rCollarOuter = rFrameOuter + 0.068 * S;
  const padW = (rCollarOuter * 2 + 0.16 * S);
  const padD = (rCollarOuter * 2 + 0.16 * S);
  const padH = 0.18 * S;
  const padBorder = Math.max(0.08 * S, (padW - rHole * 2) * 0.5);
  const basinDepth = padH * 0.74;
  const collarH = 0.032 * S;
  const frameH = 0.036 * S;
  const lidThick = 0.042 * S;
  const lidHingeY = padH + collarH + frameH * 0.65;
  const lidHingeZ = -rLid;
  const rHub = rLid * 0.24;
  const rConeBase = 0.135 * S;
  const coneH = 0.38 * S;
  const coneX = -(rCollarOuter + rConeBase + 0.045 * S);
  const coneZ = rCollarOuter * 0.32;
  const barCount = grateDiameter >= 1.04 ? 5 : (grateDiameter <= 0.80 ? 3 : 4);

  const L = strictLayout({
    S, rLid, rFrameOuter, rHole, rCollarOuter,
    padW, padD, padH, padBorder, basinDepth,
    collarH, frameH, lidThick, lidHingeY, lidHingeZ,
    rHub, rConeBase, coneH, coneX, coneZ, barCount
  });

  const makeCirclePts = (radius, segs, cw = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matAsphalt = makeMat('mat_asphalt_pad', 'stone_mineral', {
    color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matConcrete = makeMat('mat_concrete_collar', 'stone_mineral', {
    color: pal.concrete, roughness: 0.82, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCone = makeMat('mat_safety_cone', 'primary_surface', {
    color: pal.cone, roughness: 0.44, metalness: 0.04
  });
  const matReflective = makeMat('mat_reflective_band', 'secondary_trim', {
    color: '#F4F7FA', roughness: 0.22, metalness: 0.14
  });
  const matBasinWater = makeMat('mat_basin_water', 'secondary_trim', {
    color: '#1A2B32', roughness: 0.14, metalness: 0.16
  });
  const matSensorGlow = makeMat('mat_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_asphalt_pad) matByName.mat_asphalt_pad.color.set(p.asphalt);
    if (matByName.mat_concrete_collar) matByName.mat_concrete_collar.color.set(p.concrete);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_safety_cone) matByName.mat_safety_cone.color.set(p.cone);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_sensor_glow, gHex, 1.38);
    }
  });

  const padGeo = makeRecessedPanel(L.padW, L.padH, L.padD, L.padBorder, L.basinDepth, 0.016 * S, { upAxis: '+y' });
  const padMesh = markNamedPart(makeMesh('asphalt_street_pad', padGeo, matAsphalt));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const waterY = L.padH - L.basinDepth + 0.010 * S;
  const waterGeo = makeBeveledExtrude(makeCirclePts(L.rHole * 0.96, 20), 0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
  const waterMesh = markNamedPart(makeMesh('sewer_basin_floor', waterGeo, matBasinWater));
  waterMesh.position.set(0, waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pipeCollarGeo = makeLatheProfile([
    [0.0, 0.0],
    [0.072 * S, 0.0],
    [0.078 * S, 0.012 * S],
    [0.078 * S, 0.055 * S],
    [0.058 * S, 0.062 * S],
    [0.0, 0.062 * S]
  ], 14);
  const pipeCollar = markNamedPart(makeMesh('sewer_outflow_pipe', pipeCollarGeo, matConcrete));
  pipeCollar.rotation.z = -Math.PI * 0.5;
  pipeCollar.position.set(L.rHole * 0.62, waterY + 0.052 * S, 0);
  animGroup.add(pipeCollar);
  pipeCollarGeo.dispose();

  const rungPts = [
    [-0.11 * S, 0, 0.02 * S],
    [-0.11 * S, 0, -0.055 * S],
    [0.11 * S, 0, -0.055 * S],
    [0.11 * S, 0, 0.02 * S]
  ];
  const rungGeo = makeTaperedTube(rungPts, 0.011 * S, 10, 6, { capEnds: true });
  for (const [rIdx, ry] of [[1, waterY + 0.042 * S], [2, waterY + 0.095 * S]]) {
    const rung = makeMesh(`sewer_ladder_rung_${rIdx}`, rungGeo, matHardware);
    rung.position.set(0, ry, L.rHole * 0.88);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  const basinBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const basinBeacon = markNamedPart(makeMesh('sewer_sensor_beacon', basinBeaconGeo, matSensorGlow, false));
  basinBeacon.position.set(-L.rHole * 0.48, waterY + 0.038 * S, -L.rHole * 0.34);
  animGroup.add(basinBeacon);
  basinBeaconGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCollarOuter),
    L.collarH,
    0.008 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [makeCirclePts(L.rHole, 24, true)] }
  ));
  const collarMesh = markNamedPart(makeMesh('concrete_curb_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.padH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rFrameOuter, 28),
    L.frameH,
    0.007 * S,
    { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rHole, 24, true)] }
  ));
  const frameMesh = markNamedPart(makeMesh('cast_iron_frame', frameGeo, matIron));
  frameMesh.position.set(0, L.padH + L.collarH + L.frameH * 0.5 - 0.014 * S, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 6)));
  const boltRingR = (L.rLid + L.rFrameOuter) * 0.5 + 0.008 * S;
  const boltY = L.padH + L.collarH + L.frameH - 0.012 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`frame_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(ang) * boltRingR, boltY, Math.sin(ang) * boltRingR);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  for (const [kTag, kx] of [['l', 0.14 * S], ['r', -0.14 * S]]) {
    const knuckle = makeMesh(`frame_hinge_knuckle_${kTag}`, knuckleGeo, matIron);
    knuckle.position.set(kx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.028 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.195 * S], [0.019 * S, -0.195 * S], [0.022 * S, -0.185 * S],
    [0.022 * S, 0.185 * S], [0.019 * S, 0.195 * S], [0, 0.195 * S]
  ], 12);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', hingePinGeo, matHardware));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.054 * S, 0.095 * S, 0.012 * S, 2, 2.4));
  const latchHousing = markNamedPart(makeMesh('front_latch_housing', latchHousingGeo, matIron));
  latchHousing.position.set(0, L.padH + L.collarH + 0.012 * S, L.rFrameOuter + 0.010 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matHardware);
  ledBezel.position.set(0.052 * S, L.padH + L.collarH + 0.036 * S, L.rFrameOuter + 0.018 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.2));
  const ledLens = markNamedPart(makeMesh('status_led_lens', ledLensGeo, matSensorGlow, false));
  ledLens.position.set(0.052 * S, L.padH + L.collarH + 0.044 * S, L.rFrameOuter + 0.020 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_street_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x + 16 - h * 0.45, h);
      ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(18, 16, w - 36, h - 32);
    ctx2d.strokeStyle = '#E5B82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORM DRAIN M-04', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 84, roughness: 0.62, metalness: 0.06 });

  mountSurfaceDecal('street_hazard_stencil', padMesh, matStencilDecal, [0.36 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [L.padW * 0.25, -L.padD * 0.39],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rLid, 28),
    L.lidThick,
    0.007 * S,
    { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rHole + 0.008 * S, 24, true)] }
  ));
  const lidRimMesh = markNamedPart(makeMesh('grate_lid_rim', lidRimGeo, matIron));
  lidRimMesh.position.set(0, L.lidThick * 0.5 - 0.004 * S, L.rLid);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const barW = 0.032 * S;
  const barH = L.lidThick * 0.72;
  const spanStep = (L.rHole * 1.62) / (L.barCount + 1);
  for (let i = 0; i < L.barCount; i++) {
    const bx = -L.rHole * 0.81 + spanStep * (i + 1);
    const halfChord = Math.sqrt(Math.max(0.01, L.rHole * L.rHole - bx * bx));
    const barLen = halfChord * 2 + 0.036 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barLen, 0.006 * S, 1, 2.5));
    const barMesh = makeMesh(`grate_bar_long_${i + 1}`, barGeo, matIron);
    barMesh.position.set(bx, L.lidThick * 0.56, L.rLid);
    lidOffset.add(barMesh);
    barGeo.dispose();
  }

  for (const [cIdx, czOff] of [[1, -L.rHole * 0.42], [2, 0], [3, L.rHole * 0.42]]) {
    const halfChordX = Math.sqrt(Math.max(0.01, L.rHole * L.rHole - czOff * czOff));
    const crossLen = halfChordX * 2 + 0.036 * S;
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossLen, barH * 0.78, 0.026 * S, 0.005 * S, 1, 2.5));
    const crossMesh = makeMesh(`grate_bar_cross_${cIdx}`, crossGeo, matIron);
    crossMesh.position.set(0, L.lidThick * 0.34, L.rLid + czOff);
    lidOffset.add(crossMesh);
    crossGeo.dispose();
  }

  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rHub),
    L.lidThick + 0.008 * S,
    0.006 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const hubMesh = markNamedPart(makeMesh('grate_center_hub', hubGeo, matHardware));
  hubMesh.position.set(0, L.lidThick * 0.52, L.rLid);
  lidOffset.add(hubMesh);
  hubGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_manhole_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO', cx, cy - 14, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WATER', cx, cy + 16, w * 0.58);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.32 });

  const emblemDia = L.rHub * 1.56;
  mountSurfaceDecal('grate_center_emblem', hubMesh, matEmblemDecal, [emblemDia, emblemDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  for (const [sTag, sx] of [['l', 0.082 * S], ['r', -0.082 * S]]) {
    const strap = makeMesh(`lid_hinge_strap_${sTag}`, strapGeo, matHardware);
    strap.position.set(sx, L.lidThick * 0.42, 0.036 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const pryHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const pryHandle = markNamedPart(makeMesh('lid_pry_handle', pryHandleGeo, matHardware));
  pryHandle.position.set(0, L.lidThick * 0.64, L.rLid * 2 - 0.014 * S);
  lidOffset.add(pryHandle);
  pryHandleGeo.dispose();

  if (hasSafetyCone) {
    const coneBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeOctagonPts(L.rConeBase),
      0.036 * S,
      0.008 * S,
      { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
    ));
    const coneBase = markNamedPart(makeMesh('safety_cone_base', coneBaseGeo, matIron));
    coneBase.position.set(L.coneX, 0.018 * S, L.coneZ);
    animGroup.add(coneBase);
    coneBaseGeo.dispose();

    const coneBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rConeBase * 0.72, 0],
      [L.rConeBase * 0.68, 0.035 * S],
      [L.rConeBase * 0.24, L.coneH - 0.025 * S],
      [L.rConeBase * 0.20, L.coneH],
      [0, L.coneH]
    ], 18);
    const coneBody = markNamedPart(makeMesh('safety_cone_body', coneBodyGeo, matCone));
    coneBody.position.set(L.coneX, 0.028 * S, L.coneZ);
    animGroup.add(coneBody);
    coneBodyGeo.dispose();

    for (const [bIdx, y0, y1, r0, r1] of [
      [1, L.coneH * 0.34, L.coneH * 0.50, L.rConeBase * 0.56, L.rConeBase * 0.48],
      [2, L.coneH * 0.62, L.coneH * 0.76, L.rConeBase * 0.43, L.rConeBase * 0.36]
    ]) {
      const bandGeo = makeLatheProfile([
        [0, y0], [r0, y0], [r1, y1], [0, y1]
      ], 18);
      const bandMesh = makeMesh(`safety_cone_band_${bIdx}`, bandGeo, matReflective);
      bandMesh.position.set(L.coneX, 0.028 * S, L.coneZ);
      animGroup.add(bandMesh);
      bandGeo.dispose();
    }

    const coneCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.044 * S, 0.010 * S, 2, 2.2));
    const coneCap = markNamedPart(makeMesh('safety_cone_beacon', coneCapGeo, matSensorGlow, false));
    coneCap.position.set(L.coneX, 0.028 * S + L.coneH + 0.010 * S, L.coneZ);
    animGroup.add(coneCap);
    coneCapGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, waterY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_manhole_base',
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