// Asset: paint_roller_and_tray | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi paint roller with bent wire frame, ribbed roll-off tray, clip-on worklight, and optional companion paint can + angled trim brush.
// Rig: static_diorama with autonomous roller_arm_pivot + roller_drum_pivot | Zeroed Rest Pose | 4-View Polished

export const meta = {
  id: 'paint_roller_and_tray',
  name: 'Paint Roller and Tray',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'paint', 'roller', 'tray', 'tool', 'diy', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    roller_grip: 'Ergonomic paint roller handle grip for character hand or workshop rack mounting',
    tray_top: 'Center of the paint tray well for stacking stir sticks or small brushes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sky_acrylic',
      options: ['sky_acrylic', 'sunburst_ochre', 'mint_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasTrimBrushAndCan: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rollerPose: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sky Acrylic Studio Kit',
      values: { colorway: 'sky_acrylic', accentColor: '', trayWidth: 0.44, hasTrimBrushAndCan: true, rollerPose: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Tray Only',
      values: { colorway: 'mint_enamel', accentColor: '', trayWidth: 0.34, hasTrimBrushAndCan: false, rollerPose: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Sunburst Pro Kit',
      values: { colorway: 'sunburst_ochre', accentColor: '', trayWidth: 0.56, hasTrimBrushAndCan: true, rollerPose: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Shift Fluorescent Kit',
      values: { colorway: 'sky_acrylic', accentColor: '#00E5FF', trayWidth: 0.46, hasTrimBrushAndCan: true, rollerPose: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coral Roller Only',
      values: { colorway: 'sunburst_ochre', accentColor: '#FF3B6B', trayWidth: 0.50, hasTrimBrushAndCan: false, rollerPose: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_step_ladder',
    'sealed_paint_bucket',
    'painter_drop_cloth',
    'angled_trim_brush'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sky_acrylic', 'sunburst_ochre', 'mint_enamel'], 'sky_acrylic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.34, 0.56, 0.44);
  const hasTrimBrushAndCan = options.hasTrimBrushAndCan !== undefined ? Boolean(options.hasTrimBrushAndCan) : true;
  const rollerPose = clamp(options.rollerPose, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasTrimBrushAndCan, rollerPose, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sky_acrylic:    { tray: '#3D4654', rim: '#525E70', paint: '#2F88E8', nap: '#F4F1EA', handle: '#E05A3A', rubber: '#2C323B', steel: '#C2CDD8', wood: '#B4824E', lamp: '#FF9E2C' },
    sunburst_ochre: { tray: '#463F3A', rim: '#615850', paint: '#F0A82B', nap: '#FAF4E6', handle: '#2E6FD6', rubber: '#2A2F36', steel: '#C5CED6', wood: '#9C6B3F', lamp: '#FFE066' },
    mint_enamel:    { tray: '#37484C', rim: '#4E6368', paint: '#3CB882', nap: '#F2F7F4', handle: '#D94B5C', rubber: '#262E33', steel: '#BCC8D4', wood: '#A97848', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sky_acrylic;
  const paintHex = resolveHex(accentColor, pal.paint);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.58 * S;
  const trayH = 0.115 * S;
  const footH = 0.016 * S;
  const wallT = 0.026 * S;
  const innerW = trayW - wallT * 2;
  const innerD = trayD - wallT * 2;
  const recessD = trayH - 0.020 * S;
  const trayTopY = footH + trayH;
  const wellFloorY = trayTopY - recessD;
  const rampBackZ = -innerD * 0.5 + 0.004 * S;
  const rampFrontZ = 0.045 * S;
  const rampTopY = trayTopY - 0.022 * S;
  const rampBotY = wellFloorY + 0.008 * S;
  const rampPitchX = Math.atan2(rampTopY - rampBotY, rampFrontZ - rampBackZ);
  const paintSurfaceY = wellFloorY + 0.036 * S;

  const rollerW = Math.min(innerW - 0.055 * S, 0.28 * S);
  const rRoller = 0.038 * S;
  const rWire = 0.0065 * S;
  const rGrip = 0.022 * S;
  const handleLen = 0.165 * S;

  const rCan = 0.092 * S;
  const canH = 0.215 * S;
  const canX = trayW * 0.5 + 0.022 * S + rCan + 0.034 * S;
  const canZ = -0.035 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallT, innerW, innerD, recessD,
    trayTopY, wellFloorY, rampBackZ, rampFrontZ, rampTopY, rampBotY, rampPitchX, paintSurfaceY,
    rollerW, rRoller, rWire, rGrip, handleLen,
    rCan, canH, canX, canZ,
    smooth: roleProfile.smoothness || 2.35
  });

  const matTray = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.tray, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRim = makeMat('mat_tray_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.38, metalness: 0.10
  });
  const matPaint = makeMat('mat_wet_paint', 'primary_surface', {
    color: paintHex, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy',
    emissive: paintHex, emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: paintHex, dayEmissiveIntensity: 0.0,
    nightEmissive: paintHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matNap = makeMat('mat_roller_nap', 'cloth_accent', {
    color: pal.nap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matHandle = makeMat('mat_roller_handle', 'secondary_trim', {
    color: pal.handle, roughness: 0.42, metalness: 0.04
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#D8C29D', roughness: 0.84, metalness: 0.0
  });
  const matLamp = makeMat('mat_clip_lamp_lens', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sky_acrylic;
    const pHex = rHex(applied.accentColor, p.paint);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_tray_body) matByName.mat_tray_body.color.set(p.tray);
    if (matByName.mat_tray_rim) matByName.mat_tray_rim.color.set(p.rim);
    if (matByName.mat_roller_nap) matByName.mat_roller_nap.color.set(p.nap);
    if (matByName.mat_roller_handle) matByName.mat_roller_handle.color.set(p.handle);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_chrome_steel) matByName.mat_chrome_steel.color.set(p.steel);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_wet_paint) {
      matByName.mat_wet_paint.color.set(pHex);
      setDayEmissive(matByName.mat_wet_paint, pHex, 0.0);
      setNightEmissive(matByName.mat_wet_paint, pHex, 0.22);
    }
    if (matByName.mat_clip_lamp_lens) {
      matByName.mat_clip_lamp_lens.color.set(lHex);
      setDayEmissive(matByName.mat_clip_lamp_lens, lHex, 0.16);
      setNightEmissive(matByName.mat_clip_lamp_lens, lHex, 1.45);
    }
  });

  // ---- 1. Primary Paint Tray Basin, Rolled Lip & Rubber Feet ----
  const trayGroup = animGroup;
  const trayBaseGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+y' });
  const trayBaseMesh = markNamedPart(makeMesh('paint_tray_basin', trayBaseGeo, matTray));
  trayBaseMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  trayGroup.add(trayBaseMesh);
  trayBaseGeo.dispose();

  const outHW = L.trayW * 0.5 + 0.015 * S;
  const outHD = L.trayD * 0.5 + 0.015 * S;
  const inHW = L.innerW * 0.5 + 0.004 * S;
  const inHD = L.innerD * 0.5 + 0.004 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-outHW, -outHD], [outHW, -outHD], [outHW, outHD], [-outHW, outHD]],
    0.015 * S, 0.005 * S,
    {
      axis: 'y',
      cornerRadius: 0.024 * S,
      bevelSegments: 2,
      holes: [[[-inHW, -inHD], [-inHW, inHD], [inHW, inHD], [inHW, -inHD]]]
    }
  ));
  const rimMesh = markNamedPart(makeMesh('paint_tray_rim', rimGeo, matRim));
  rimMesh.position.set(0, L.trayTopY + 0.002 * S, 0);
  trayGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.trayD * 0.5 - 0.048 * S));
      trayGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.13 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const sideGrip = makeMesh(`tray_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matRubber);
    sideGrip.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.trayTopY - 0.026 * S, 0.02 * S);
    trayGroup.add(sideGrip);
  }
  sideGripGeo.dispose();

  // ---- 2. Sloped Roll-Off Ramp, Traction Ribs & Wet Paint Pool ----
  const rampGeo = makeBeveledExtrude(
    [
      [L.rampBackZ, L.wellFloorY - 0.003 * S],
      [L.rampFrontZ, L.wellFloorY - 0.003 * S],
      [L.rampFrontZ, L.rampBotY],
      [L.rampBackZ, L.rampTopY]
    ],
    L.innerW - 0.008 * S, 0.004 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const rampMesh = markNamedPart(makeMesh('paint_tray_ramp', rampGeo, matTray));
  trayGroup.add(rampMesh);
  rampGeo.dispose();

  const ribCount = 6;
  const ribGeo = makeRoundedBox(L.innerW - 0.036 * S, 0.009 * S, 0.014 * S, 0.0035 * S, 1, 2.2);
  for (let i = 0; i < ribCount; i++) {
    const t = (i + 0.75) / (ribCount + 0.5);
    const rz = L.rampBackZ + t * (L.rampFrontZ - L.rampBackZ);
    const ry = L.rampTopY + t * (L.rampBotY - L.rampTopY);
    const rib = makeMesh(`tray_ramp_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(0, ry + 0.004 * S, rz);
    rib.rotation.x = L.rampPitchX;
    trayGroup.add(rib);
  }
  ribGeo.dispose();

  const poolD = (L.innerD * 0.5 - 0.005 * S) - (L.rampFrontZ - 0.045 * S);
  const poolCenterZ = (L.rampFrontZ - 0.045 * S + (L.innerD * 0.5 - 0.005 * S)) * 0.5;
  const poolH = L.paintSurfaceY - L.wellFloorY;
  const poolGeo = makeRoundedBox(L.innerW - 0.008 * S, poolH, poolD, 0.006 * S, 2, 2.4);
  const poolMesh = markNamedPart(makeMesh('tray_paint_pool', poolGeo, matPaint, false));
  poolMesh.position.set(0, L.wellFloorY + poolH * 0.5, poolCenterZ);
  trayGroup.add(poolMesh);
  poolGeo.dispose();

  const splashGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.55, scaleY: 0.16, scaleZ: 1.15, seed: 11 });
  const splashSpecs = [
    [-L.innerW * 0.20, 0.55, 1.0],
    [L.innerW * 0.16, 0.35, 0.85],
    [L.innerW * 0.02, 0.78, 1.15]
  ];
  splashSpecs.forEach(([sx, tRamp, sc], idx) => {
    const sz = L.rampBackZ + tRamp * (L.rampFrontZ - L.rampBackZ);
    const sy = L.rampTopY + tRamp * (L.rampBotY - L.rampTopY);
    const sp = makeMesh(`tray_paint_splash_${idx + 1}`, splashGeo, matPaint, false);
    sp.position.set(sx, sy + 0.005 * S, sz);
    sp.rotation.set(L.rampPitchX, idx * 0.9, 0);
    sp.scale.set(sc, 1.0, sc);
    trayGroup.add(sp);
  });
  splashGeo.dispose();

  // ---- 3. Rear Maker Plate Decal (Back-3/4 Polish) & Clip-On Worklight ----
  const matRearPlate = makeCanvasDecal('mat_tray_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 22, 26, h - 44);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO TRAY', 58, h * 0.38, w - 76);
    ctx2d.fillStyle = '#9AA7B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY 9-IN', 58, h * 0.68, w - 76);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('tray_rear_badge', trayBaseMesh, matRearPlate, [0.16 * S, 0.062 * S], {
    face: '-z',
    offsetUV: [0, -0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: trayGroup
  });

  const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.046 * S, 0.008 * S, 2, L.smooth));
  const clipLampBody = markNamedPart(makeMesh('tray_clip_lamp_body', clipBodyGeo, matRubber));
  clipLampBody.position.set(L.trayW * 0.5 - 0.012 * S, L.trayTopY + 0.018 * S, -L.trayD * 0.5 + 0.034 * S);
  trayGroup.add(clipLampBody);
  clipBodyGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const lampLens = markNamedPart(makeMesh('tray_clip_lamp_lens', lampLensGeo, matLamp, false));
  lampLens.position.set(L.trayW * 0.5 - 0.012 * S, L.trayTopY + 0.020 * S, -L.trayD * 0.5 + 0.056 * S);
  trayGroup.add(lampLens);
  lampLensGeo.dispose();

  // ---- 4. Articulated Paint Roller Assembly (Wire Frame + Plush Nap + Handle) ----
  const rollerRestT = 0.42;
  const rollerRestZ = L.rampBackZ + rollerRestT * (L.rampFrontZ - L.rampBackZ);
  const rollerRestY = L.rampTopY + rollerRestT * (L.rampBotY - L.rampTopY) + L.rRoller + 0.006 * S;

  const rollerArmPivot = markNamedPart(mountPivotAtLocal('roller_arm_pivot', trayGroup, [0, rollerRestY, rollerRestZ], {
    role: 'tool_handle_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 15] },
    defaultOpenRatio: rollerPose
  }));
  const rollerArmOffset = makeOffsetGroup(rollerArmPivot, 'roller_arm_offset', {
    rot: [L.rampPitchX * 0.55 - rollerPose * 0.55, 0.14, 0],
    pos: [0, rollerPose * 0.055 * S, 0]
  });

  const rollerDrumPivot = markNamedPart(mountPivotAtLocal('roller_drum_pivot', rollerArmOffset, [0, 0, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollerDrumOffset = makeOffsetGroup(rollerDrumPivot, 'roller_drum_offset', {
    rot: [rollerPose * 2.4, 0, 0]
  });

  const halfRW = L.rollerW * 0.5;
  const napProfile = [
    [0, -halfRW],
    [L.rRoller * 0.76, -halfRW],
    [L.rRoller * 0.96, -halfRW + 0.010 * S],
    [L.rRoller, -halfRW + 0.024 * S],
    [L.rRoller, halfRW - 0.024 * S],
    [L.rRoller * 0.96, halfRW - 0.010 * S],
    [L.rRoller * 0.76, halfRW],
    [0, halfRW]
  ];
  const napGeo = makeLatheProfile(napProfile, 22);
  const napMesh = markNamedPart(makeMesh('roller_nap_sleeve', napGeo, matNap));
  napMesh.rotation.z = -Math.PI * 0.5;
  rollerDrumOffset.add(napMesh);
  napGeo.dispose();

  const coatW = L.rollerW * 0.80;
  const coatProfile = [
    [0, -coatW * 0.5],
    [L.rRoller + 0.0028 * S, -coatW * 0.5],
    [L.rRoller + 0.0034 * S, 0],
    [L.rRoller + 0.0028 * S, coatW * 0.5],
    [0, coatW * 0.5]
  ];
  const coatGeo = makeLatheProfile(coatProfile, 22);
  const coatMesh = markNamedPart(makeMesh('roller_wet_coat', coatGeo, matPaint));
  coatMesh.rotation.z = -Math.PI * 0.5;
  rollerDrumOffset.add(coatMesh);
  coatGeo.dispose();

  const capProfile = [
    [0, -0.008 * S],
    [L.rRoller * 0.66, -0.008 * S],
    [L.rRoller * 0.72, 0],
    [L.rRoller * 0.55, 0.010 * S],
    [0, 0.010 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, 16);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`roller_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matRubber);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfRW + 0.002 * S), 0, 0);
    rollerDrumOffset.add(cap);
  }
  capGeo.dispose();

  const wirePts = [
    [halfRW * 0.75, 0, 0],
    [-halfRW - 0.012 * S, 0, 0],
    [-halfRW - 0.032 * S, 0.002 * S, -0.008 * S],
    [-halfRW - 0.034 * S, 0.008 * S, -0.048 * S],
    [-halfRW * 0.55, 0.014 * S, -0.095 * S],
    [0, 0.016 * S, -0.145 * S],
    [0, 0.016 * S, -0.215 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 26, 10, { capEnds: true });
  const wireMesh = markNamedPart(makeMesh('roller_wire_frame', wireGeo, matSteel));
  rollerArmOffset.add(wireMesh);
  wireGeo.dispose();

  const ferruleZ = -0.210 * S;
  const ferruleProfile = [
    [0, 0],
    [L.rWire * 1.9, 0],
    [L.rGrip * 0.78, 0.024 * S],
    [0, 0.024 * S]
  ];
  const ferruleGeo = makeLatheProfile(ferruleProfile, 16);
  const ferruleMesh = markNamedPart(makeMesh('roller_handle_ferrule', ferruleGeo, matSteel));
  ferruleMesh.rotation.x = -Math.PI * 0.5;
  ferruleMesh.position.set(0, 0.016 * S, ferruleZ);
  rollerArmOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const hLen = L.handleLen;
  const handleProfile = [
    [0, 0],
    [L.rGrip * 0.76, 0],
    [L.rGrip * 0.96, hLen * 0.16],
    [L.rGrip * 0.84, hLen * 0.40],
    [L.rGrip * 1.12, hLen * 0.72],
    [L.rGrip * 1.04, hLen * 0.92],
    [L.rGrip * 0.65, hLen],
    [0, hLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, 18);
  const handleMesh = markNamedPart(makeMesh('roller_handle_body', handleGeo, matHandle));
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleMesh.position.set(0, 0.016 * S, ferruleZ - 0.020 * S);
  rollerArmOffset.add(handleMesh);
  handleGeo.dispose();

  const gripWrapProfile = [
    [0, hLen * 0.22],
    [L.rGrip * 0.94, hLen * 0.22],
    [L.rGrip * 0.89, hLen * 0.42],
    [L.rGrip * 1.15, hLen * 0.72],
    [L.rGrip * 1.09, hLen * 0.84],
    [0, hLen * 0.84]
  ];
  const gripWrapGeo = makeLatheProfile(gripWrapProfile, 18);
  const gripWrapMesh = makeMesh('roller_handle_grip', gripWrapGeo, matRubber);
  gripWrapMesh.rotation.x = -Math.PI * 0.5;
  gripWrapMesh.position.set(0, 0.016 * S, ferruleZ - 0.020 * S);
  rollerArmOffset.add(gripWrapMesh);
  gripWrapGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 14);
  const hangRing = makeMesh('roller_hang_ring', hangRingGeo, matSteel);
  hangRing.rotation.x = Math.PI * 0.5;
  hangRing.position.set(0, 0.016 * S, ferruleZ - 0.020 * S - hLen - 0.008 * S);
  rollerArmOffset.add(hangRing);
  hangRingGeo.dispose();

  // ---- 5. Companion Paint Can & Angled Trim Brush (Structure Knob) ----
  const canNodes = [];
  if (hasTrimBrushAndCan) {
    const canProfile = [
      [0, 0],
      [L.rCan * 0.98, 0],
      [L.rCan * 1.03, 0.009 * S],
      [L.rCan, 0.018 * S],
      [L.rCan, L.canH - 0.016 * S],
      [L.rCan * 1.04, L.canH - 0.006 * S],
      [L.rCan * 1.02, L.canH],
      [L.rCan * 0.82, L.canH],
      [L.rCan * 0.82, L.canH - 0.026 * S],
      [0, L.canH - 0.026 * S]
    ];
    const canGeo = makeLatheProfile(canProfile, 24);
    const canMesh = markNamedPart(makeMesh('paint_can_body', canGeo, matSteel));
    canMesh.position.set(L.canX, 0, L.canZ);
    trayGroup.add(canMesh);
    canNodes.push(canMesh);
    canGeo.dispose();

    const canPaintProfile = [
      [0, L.canH - 0.028 * S],
      [L.rCan * 0.80, L.canH - 0.028 * S],
      [L.rCan * 0.80, L.canH - 0.018 * S],
      [0, L.canH - 0.018 * S]
    ];
    const canPaintGeo = makeLatheProfile(canPaintProfile, 20);
    const canPaintMesh = makeMesh('paint_can_liquid', canPaintGeo, matPaint, false);
    canPaintMesh.position.set(L.canX, 0, L.canZ);
    trayGroup.add(canPaintMesh);
    canPaintGeo.dispose();

    const earGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`paint_can_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
      ear.position.set(L.canX + sx * (L.rCan + 0.004 * S), L.canH - 0.036 * S, L.canZ);
      trayGroup.add(ear);
    }
    earGeo.dispose();

    const bailPts = [];
    const bailSegs = 12;
    for (let i = 0; i <= bailSegs; i++) {
      const ang = (i / bailSegs) * Math.PI;
      const bx = L.canX + Math.cos(ang) * (L.rCan + 0.012 * S);
      const by = (L.canH - 0.036 * S) - Math.sin(ang) * (L.rCan * 0.96);
      const bz = L.canZ - Math.sin(ang) * (L.rCan * 0.42);
      bailPts.push([bx, Math.max(0.024 * S, by), bz]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0036 * S, 18, 8, { capEnds: true });
    const bailMesh = makeMesh('paint_can_bail', bailGeo, matSteel);
    trayGroup.add(bailMesh);
    bailGeo.dispose();

    const dripPts = [
      [L.canX + 0.026 * S, L.canH - 0.004 * S, L.canZ + L.rCan * 0.92],
      [L.canX + 0.030 * S, L.canH - 0.026 * S, L.canZ + L.rCan * 1.00],
      [L.canX + 0.028 * S, L.canH - 0.068 * S, L.canZ + L.rCan * 0.99]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.009 * S, 0.007 * S, 0.005 * S], 10, 8, { capEnds: true });
    const dripMesh = makeMesh('paint_can_drip', dripGeo, matPaint, false);
    trayGroup.add(dripMesh);
    dripGeo.dispose();

    const matCanLabel = makeCanvasDecal('mat_paint_can_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3EA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = paintHex;
      ctx2d.fillRect(0, 0, w, h * 0.34);
      ctx2d.fillStyle = '#252B34';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ACRYLIC', w * 0.5, h * 0.58, w - 24);
      ctx2d.fillStyle = '#5A6574';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('SATIN FINISH', w * 0.5, h * 0.80, w - 24);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.05 });
    mountSurfaceDecal('paint_can_label_decal', canMesh, matCanLabel, [0.115 * S, 0.11 * S], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: trayGroup
    });

    // Angled Trim Brush resting across the paint can rim
    const brushGroup = makeOffsetGroup(trayGroup, 'trim_brush_rest_offset', {
      rot: [0, -0.42, 0],
      pos: [L.canX, L.canH + 0.011 * S, L.canZ]
    });
    const brushHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.145 * S, 0.005 * S, 2, L.smooth, 0.72));
    const brushHandle = markNamedPart(makeMesh('trim_brush_handle', brushHandleGeo, matWood));
    brushHandle.position.set(0, 0, -0.052 * S);
    brushGroup.add(brushHandle);
    canNodes.push(brushHandle);
    brushHandleGeo.dispose();

    const brushFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.017 * S, 0.032 * S, 0.004 * S, 1, 2.6));
    const brushFerrule = makeMesh('trim_brush_ferrule', brushFerruleGeo, matSteel);
    brushFerrule.position.set(0, 0, 0.030 * S);
    brushGroup.add(brushFerrule);
    brushFerruleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.042 * S, 0.015 * S, 0.052 * S, 0.004 * S, 2, 2.2, 0.85);
    const bristleMesh = makeMesh('trim_brush_bristles', bristleGeo, matBristle);
    bristleMesh.position.set(0, 0, 0.068 * S);
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();

    const bristleTipGeo = makeRoundedBox(0.043 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.2);
    const bristleTip = makeMesh('trim_brush_paint_tip', bristleTipGeo, matPaint, false);
    bristleTip.position.set(0, 0, 0.086 * S);
    brushGroup.add(bristleTip);
    bristleTipGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('roller_grip', rollerArmOffset, [0, 0.016 * S, ferruleZ - 0.020 * S - hLen * 0.5], [0, 0, 0], {
    accepts: ['tool', 'prop_small'],
    provides: 'tool'
  });
  addSocket('tray_top', trayGroup, [0, L.paintSurfaceY + 0.010 * S, poolCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([trayBaseMesh, rimMesh, rollerArmPivot], {
    name: 'col_paint_tray_and_roller',
    type: 'box',
    parentNode: trayGroup,
    layer: 'prop'
  });
  if (hasTrimBrushAndCan && canNodes.length > 0) {
    addAutoCollider(canNodes, {
      name: 'col_paint_can',
      type: 'capsule',
      parentNode: trayGroup,
      axis: 'y',
      layer: 'prop'
    });
  }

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