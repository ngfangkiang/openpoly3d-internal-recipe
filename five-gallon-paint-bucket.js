// Asset: five_gallon_paint_bucket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'five_gallon_paint_bucket',
  name: 'Five Gallon Paint Bucket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['paint', 'bucket', 'workshop', 'crafting', 'industrial', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bucket cavity on the wet paint surface for dip tools or status VFX',
    top_stack: 'Top center of the closed bucket lid for stacking cans, brushes, or small props',
    slot_1: 'Adjacent floor work-zone beside the bucket for a painter brush, rag, or stir paddle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'contractor_white',
      options: ['contractor_white', 'safety_amber', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.34,
      max: 0.50,
      step: 0.02
    },
    hasPainterKit: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Contractor White Bucket',
      values: { colorway: 'contractor_white', accentColor: '', bucketHeight: 0.40, hasPainterKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Pail',
      values: { colorway: 'cobalt_pro', accentColor: '', bucketHeight: 0.34, hasPainterKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Safety Amber Tub',
      values: { colorway: 'safety_amber', accentColor: '', bucketHeight: 0.50, hasPainterKit: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Road-Paint Pail',
      values: { colorway: 'safety_amber', accentColor: '#00E5FF', bucketHeight: 0.42, hasPainterKit: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pro Cobalt Open Drum',
      values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', bucketHeight: 0.46, hasPainterKit: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'paint_roller_tray',
    'wooden_step_ladder',
    'drop_cloth_bundle',
    'putty_knife_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['contractor_white', 'safety_amber', 'cobalt_pro'], 'contractor_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.34, 0.50, 0.40);
  const hasPainterKit = options.hasPainterKit !== undefined ? Boolean(options.hasPainterKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasPainterKit, openAmount, nightMode, scale: scaleVal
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
    contractor_white: {
      body: '#EEF2F6',
      lid: '#D8E0E8',
      paint: '#2F6FD6',
      grip: '#2E333B',
      steel: '#B8C4D0',
      wood: '#9C6B3F',
      cloth: '#E2C285',
      glow: '#FF9E2C'
    },
    safety_amber: {
      body: '#E89B2D',
      lid: '#3A414A',
      paint: '#FF9E2C',
      grip: '#262B33',
      steel: '#A8B4C0',
      wood: '#8A5B32',
      cloth: '#D9C8A9',
      glow: '#00E5FF'
    },
    cobalt_pro: {
      body: '#2C5AA0',
      lid: '#E6ECF2',
      paint: '#C93B4B',
      grip: '#343A44',
      steel: '#C0CCD8',
      wood: '#9C6B3F',
      cloth: '#E5D5B5',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.contractor_white;
  const paintHex = resolveHex(accentColor, pal.paint);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hBucket = bucketHeight * S;
  const rBot = 0.144 * S;
  const rTop = 0.172 * S;
  const wallT = 0.012 * S;
  const innerFloorY = 0.020 * S;
  const paintY = hBucket * 0.76;
  const earY = hBucket * 0.865;
  const earX = rTop + 0.018 * S;
  const lidHingeY = hBucket + 0.004 * S;
  const lidHingeZ = -(rTop + 0.015 * S);
  const lidTopY = 0.028 * S;
  const handleRestRotX = openAmount > 0.12 ? 0.62 : 0.36;
  const kitCenterX = rTop + 0.118 * S;
  const kitCenterZ = 0.055 * S;
  const L = strictLayout({
    S, hBucket, rBot, rTop, wallT, innerFloorY, paintY,
    earY, earX, lidHingeY, lidHingeZ, lidTopY, handleRestRotX,
    kitCenterX, kitCenterZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matBucket = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.02, weathering: weather
  });
  const matLid = makeMat('mat_bucket_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.48, metalness: 0.02, weathering: weather
  });
  const matPaint = makeMat('mat_paint_wet', 'cloth_accent', {
    color: paintHex, roughness: 0.14, metalness: 0.05
  });
  const matSteel = makeMat('mat_bail_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_bail_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_brush_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#D8C7A4', roughness: 0.84, metalness: 0.0
  });
  const matCloth = makeMat('mat_drop_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_seal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.contractor_white;
    const pHex = rHex(applied.accentColor, p.paint);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.body);
    if (matByName.mat_bucket_lid) matByName.mat_bucket_lid.color.set(p.lid);
    if (matByName.mat_paint_wet) matByName.mat_paint_wet.color.set(pHex);
    if (matByName.mat_bail_steel) matByName.mat_bail_steel.color.set(p.steel);
    if (matByName.mat_bail_grip) matByName.mat_bail_grip.color.set(p.grip);
    if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.wood);
    if (matByName.mat_drop_cloth) matByName.mat_drop_cloth.color.set(p.cloth);
    if (matByName.mat_seal_glow) {
      matByName.mat_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_seal_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_seal_glow, gHex, 1.35);
    }
  });

  const evalWallR = (y) => L.rBot + (L.rTop - L.rBot) * clamp(y / L.hBucket, 0, 1, 0);
  const segRad = lodSeg(28, 16);

  const rRib1 = evalWallR(L.hBucket * 0.78);
  const rRib2 = evalWallR(L.hBucket * 0.86);
  const rRib3 = evalWallR(L.hBucket * 0.94);
  const ribOut = 0.010 * S;

  const bucketProfile = [
    [0, 0],
    [L.rBot - 0.014 * S, 0],
    [L.rBot, 0.008 * S],
    [L.rBot + 0.004 * S, 0.022 * S],
    [L.rBot + 0.002 * S, 0.032 * S],
    [evalWallR(L.hBucket * 0.74), L.hBucket * 0.74],
    [rRib1 + ribOut, L.hBucket * 0.765],
    [rRib1 + ribOut, L.hBucket * 0.790],
    [evalWallR(L.hBucket * 0.81), L.hBucket * 0.81],
    [rRib2 + ribOut, L.hBucket * 0.845],
    [rRib2 + ribOut, L.hBucket * 0.870],
    [evalWallR(L.hBucket * 0.89), L.hBucket * 0.89],
    [rRib3 + ribOut, L.hBucket * 0.925],
    [rRib3 + ribOut, L.hBucket * 0.950],
    [L.rTop + 0.013 * S, L.hBucket - 0.010 * S],
    [L.rTop + 0.013 * S, L.hBucket],
    [L.rTop - L.wallT, L.hBucket],
    [L.rTop - L.wallT, L.hBucket - 0.012 * S],
    [L.rBot - L.wallT, L.innerFloorY + 0.012 * S],
    [L.rBot - L.wallT - 0.012 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bucketGeo = makeLatheProfile(bucketProfile, segRad, null, 38);
  const bucketMesh = markNamedPart(makeMesh('bucket_body', bucketGeo, matBucket));
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const rPaint = evalWallR(L.paintY) - L.wallT + 0.002 * S;
  const paintFillGeo = makeLatheProfile([
    [0, L.paintY - 0.016 * S],
    [rPaint - 0.008 * S, L.paintY - 0.016 * S],
    [rPaint, L.paintY],
    [rPaint - 0.014 * S, L.paintY + 0.004 * S],
    [rPaint * 0.45, L.paintY + 0.001 * S],
    [0, L.paintY + 0.002 * S]
  ], segRad, null, 45);
  const paintFill = markNamedPart(makeMesh('bucket_paint_fill', paintFillGeo, matPaint));
  animGroup.add(paintFill);
  paintFillGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.048 * S, 0.007 * S, 1, smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.042 * S, 0.024 * S, 0.005 * S, 1, smooth));
  const bossGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.028 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`bucket_ear_${tag}`, earGeo, matBucket));
    ear.position.set(sx * (L.rTop + 0.009 * S), L.earY, 0);
    animGroup.add(ear);

    const gusset = makeMesh(`bucket_ear_gusset_${tag}`, gussetGeo, matBucket);
    gusset.position.set(sx * (L.rTop + 0.004 * S), L.earY - 0.036 * S, 0);
    gusset.rotation.z = sx * 0.22;
    animGroup.add(gusset);

    const boss = makeMesh(`bucket_ear_boss_${tag}`, bossGeo, matSteel);
    boss.rotation.z = Math.PI / 2;
    boss.position.set(sx * (L.rTop + 0.014 * S), L.earY, 0);
    animGroup.add(boss);
  }
  earGeo.dispose(); gussetGeo.dispose(); bossGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.hBucket * 0.34, 0.012 * S, 0.004 * S, 1, smooth));
  const rearPlaque = makeMesh('bucket_rear_gauge_ridge', rearPlaqueGeo, matLid);
  const rMidWall = evalWallR(L.hBucket * 0.44);
  rearPlaque.position.set(0, L.hBucket * 0.44, -(rMidWall + 0.002 * S));
  rearPlaque.rotation.x = 0.07;
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const dripSpecs = [
    [1, 0.38, L.hBucket * 0.72, 0.010 * S],
    [2, 0.56, L.hBucket * 0.80, 0.008 * S],
    [3, 0.24, L.hBucket * 0.85, 0.007 * S]
  ];
  for (const [dIdx, az, yEnd, rDrop] of dripSpecs) {
    const pts = [];
    const rads = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = L.hBucket - (L.hBucket - yEnd) * t;
      const rSurf = evalWallR(y) + (y > L.hBucket * 0.75 ? 0.011 * S : 0.003 * S);
      pts.push([Math.sin(az) * rSurf, y, Math.cos(az) * rSurf]);
      rads.push(rDrop * (t < 0.15 ? 1.1 : (t > 0.82 ? 1.35 : 0.68)));
    }
    const dripGeo = makeTaperedTube(pts, rads, 10, 8, { capEnds: true });
    const dripMesh = makeMesh(`paint_drip_${dIdx}`, dripGeo, matPaint);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.026 * S, 0.012 * S, 0.005 * S, 1, smooth));
  const badgeFrame = makeMesh('bucket_front_swatch_frame', badgeFrameGeo, matGrip);
  const rBadgeY = evalWallR(L.hBucket * 0.64);
  badgeFrame.position.set(0, L.hBucket * 0.64, rBadgeY + 0.003 * S);
  badgeFrame.rotation.x = -0.07;
  animGroup.add(badgeFrame);
  badgeFrameGeo.dispose();

  const swatchGlowGeo = makeRoundedBox(0.058 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, smooth);
  const swatchGlow = makeMesh('bucket_swatch_glow', swatchGlowGeo, matGlow, false);
  swatchGlow.position.set(0, L.hBucket * 0.64, rBadgeY + 0.008 * S);
  swatchGlow.rotation.x = -0.07;
  animGroup.add(swatchGlow);
  swatchGlowGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bucket_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = paintHex;
    ctx2d.fillRect(0, h * 0.28, w, h * 0.18);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLYCOAT 5-GAL', w * 0.5, h * 0.21, w - 48);
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PRO SATIN ENAMEL', w * 0.5, h * 0.66, w - 48);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('INTERIOR · EXTERIOR · 18.9 L', w * 0.5, h * 0.84, w - 48);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('bucket_front_label', bucketMesh, matFrontLabel, [L.rTop * 1.42, L.hBucket * 0.44], {
    face: '+z',
    offsetUV: [0, -L.hBucket * 0.12],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_bucket_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F7F9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TECH SPEC · 5 US GAL', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#525964';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(28, 72 + i * 24, w - 56, 8);
    }
    ctx2d.fillStyle = '#1E2228';
    for (let i = 0; i < 16; i++) {
      ctx2d.fillRect(36 + i * 11, 182, i % 3 === 0 ? 6 : 3, 46);
    }
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.02 });

  mountSurfaceDecal('bucket_back_label', bucketMesh, matBackLabel, [L.rTop * 0.84, L.hBucket * 0.34], {
    face: '-z',
    offsetUV: [0, -L.hBucket * 0.14],
    surfaceOffset: 0.008 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.earY, 0], {
    role: 'bail_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_pose_offset', { rot: [L.handleRestRotX, 0, 0] });

  const bailArcR = L.earX + 0.022 * S;
  const bailPts = [];
  const arcSamples = 14;
  bailPts.push([-L.earX + 0.010 * S, 0, 0]);
  bailPts.push([-L.earX - 0.008 * S, 0, 0]);
  for (let i = 0; i <= arcSamples; i++) {
    const theta = Math.PI - (i / arcSamples) * Math.PI;
    bailPts.push([Math.cos(theta) * bailArcR, Math.sin(theta) * (bailArcR * 0.96), 0]);
  }
  bailPts.push([L.earX + 0.008 * S, 0, 0]);
  bailPts.push([L.earX - 0.010 * S, 0, 0]);

  const bailWireGeo = makeTaperedTube(bailPts, 0.0055 * S, 22, 8, { capEnds: true });
  const bailWire = markNamedPart(makeMesh('bucket_bail_wire', bailWireGeo, matSteel));
  handleOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripLen = 0.096 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.012 * S, -gripLen * 0.5],
    [0.015 * S, -gripLen * 0.40],
    [0.0125 * S, -gripLen * 0.22],
    [0.016 * S, 0],
    [0.0125 * S, gripLen * 0.22],
    [0.015 * S, gripLen * 0.40],
    [0.012 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14, null, 40);
  const bailGrip = markNamedPart(makeMesh('bucket_bail_grip', gripGeo, matGrip));
  bailGrip.rotation.z = Math.PI / 2;
  bailGrip.position.set(0, bailArcR * 0.96, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLidOuter = L.rTop + 0.022 * S;
  const rLidInner = L.rTop + 0.016 * S;
  const lidGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rTop - 0.022 * S, 0.006 * S],
    [L.rTop - 0.012 * S, 0.014 * S],
    [rLidInner, 0.014 * S],
    [rLidInner, -0.018 * S],
    [rLidOuter, -0.018 * S],
    [rLidOuter, 0.022 * S],
    [rLidOuter - 0.008 * S, L.lidTopY],
    [L.rTop - 0.014 * S, L.lidTopY],
    [L.rTop - 0.022 * S, 0.016 * S],
    [0, 0.016 * S]
  ], segRad, null, 38);
  const lidMesh = markNamedPart(makeMesh('bucket_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, smooth));
  const hingeStrap = makeMesh('lid_hinge_strap', hingeStrapGeo, matLid);
  hingeStrap.position.set(0, -0.004 * S, 0.004 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const pryTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, smooth));
  const pryTab = markNamedPart(makeMesh('lid_pry_tab', pryTabGeo, matLid));
  pryTab.position.set(0, -0.010 * S, lidCenterZ + rLidOuter + 0.006 * S);
  lidOffset.add(pryTab);
  pryTabGeo.dispose();

  const latchGlowGeo = makeRoundedBox(0.036 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, smooth);
  const latchGlow = makeMesh('lid_latch_indicator', latchGlowGeo, matGlow, false);
  latchGlow.position.set(0, 0.006 * S, lidCenterZ + rLidOuter + 0.004 * S);
  lidOffset.add(latchGlow);
  latchGlowGeo.dispose();

  const spoutX = L.rTop * 0.44;
  const spoutZ = lidCenterZ + L.rTop * 0.36;
  const spoutCollarGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.018 * S],
    [0.024 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 16, null, 38);
  const spoutCollar = markNamedPart(makeMesh('lid_spout_collar', spoutCollarGeo, matGrip));
  spoutCollar.position.set(spoutX, 0.014 * S, spoutZ);
  lidOffset.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutCapGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.023 * S, 0.021 * S],
    [0, 0.021 * S]
  ], 14, null, 36);
  const spoutCap = makeMesh('lid_spout_cap', spoutCapGeo, matPaint);
  spoutCap.position.set(spoutX, 0.030 * S, spoutZ);
  lidOffset.add(spoutCap);
  spoutCapGeo.dispose();

  const spoutRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 8, 12);
  const spoutRing = makeMesh('lid_spout_ring', spoutRingGeo, matLid);
  spoutRing.rotation.x = Math.PI / 2;
  spoutRing.position.set(spoutX + 0.018 * S, 0.044 * S, spoutZ + 0.010 * S);
  lidOffset.add(spoutRing);
  spoutRingGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_lid_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = paintHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STIR WELL', w * 0.5, h * 0.25, w * 0.65);
    ctx2d.fillText('5 US GAL', w * 0.5, h * 0.82, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.02 });

  mountSurfaceDecal('lid_top_seal_decal', lidMesh, matLidDecal, [L.rTop * 0.96, L.rTop * 0.96], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.022 * S, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  if (hasPainterKit) {
    const padW = 0.145 * S;
    const padH = 0.014 * S;
    const padD = 0.215 * S;
    const clothGeo = makeRoundedBox(padW, padH, padD, 0.006 * S, 2, smooth);
    const dropCloth = markNamedPart(makeMesh('painter_drop_cloth', clothGeo, matCloth));
    dropCloth.position.set(L.kitCenterX, padH * 0.5, L.kitCenterZ);
    dropCloth.rotation.y = -0.18;
    animGroup.add(dropCloth);
    clothGeo.dispose();

    const brushGroup = new THREE.Group();
    brushGroup.name = 'painter_brush_assembly';
    brushGroup.position.set(L.kitCenterX - 0.016 * S, padH + 0.011 * S, L.kitCenterZ + 0.012 * S);
    brushGroup.rotation.y = 0.26;
    animGroup.add(brushGroup);

    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.012 * S, -0.068 * S],
        [0.012 * S, -0.068 * S],
        [0.022 * S, 0.018 * S],
        [-0.022 * S, 0.018 * S]
      ],
      0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const brushHandle = markNamedPart(makeMesh('brush_handle', handleGeo, matWood));
    brushHandle.position.set(0, 0, -0.022 * S);
    brushGroup.add(brushHandle);
    handleGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, smooth));
    const brushFerrule = makeMesh('brush_ferrule', ferruleGeo, matBrass);
    brushFerrule.position.set(0, 0, 0.012 * S);
    brushGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.046 * S, 0.015 * S, 0.040 * S, 0.004 * S, 1, smooth, 0.88);
    const brushBristles = makeMesh('brush_bristles', bristleGeo, matBristle);
    brushBristles.position.set(0, 0, 0.042 * S);
    brushGroup.add(brushBristles);
    bristleGeo.dispose();

    const tipGeo = makeRoundedBox(0.047 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, smooth);
    const brushPaintTip = makeMesh('brush_paint_tip', tipGeo, matPaint);
    brushPaintTip.position.set(0, 0, 0.056 * S);
    brushGroup.add(brushPaintTip);
    tipGeo.dispose();

    const stirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.008 * S, 0.195 * S, 0.003 * S, 1, smooth));
    const stirPaddle = markNamedPart(makeMesh('stir_paddle', stirGeo, matWood));
    stirPaddle.position.set(L.kitCenterX + 0.036 * S, padH + 0.004 * S, L.kitCenterZ - 0.010 * S);
    stirPaddle.rotation.y = -0.32;
    animGroup.add(stirPaddle);
    stirGeo.dispose();

    const stirTipGeo = makeRoundedBox(0.025 * S, 0.009 * S, 0.048 * S, 0.003 * S, 1, smooth);
    const stirPaintTip = makeMesh('stir_paint_tip', stirTipGeo, matPaint);
    stirPaintTip.position.set(L.kitCenterX + 0.013 * S, padH + 0.0045 * S, L.kitCenterZ + 0.062 * S);
    stirPaintTip.rotation.y = -0.32;
    animGroup.add(stirPaintTip);
    stirTipGeo.dispose();

    const pryKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.006 * S, 0.088 * S, 0.002 * S, 1, smooth));
    const lidPryKey = makeMesh('lid_pry_key', pryKeyGeo, matSteel);
    lidPryKey.position.set(L.kitCenterX - 0.036 * S, padH + 0.003 * S, L.kitCenterZ - 0.056 * S);
    lidPryKey.rotation.y = 0.65;
    animGroup.add(lidPryKey);
    pryKeyGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.paintY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.kitCenterX, 0.016 * S, L.kitCenterZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(bucketMesh, {
    name: 'col_bucket_body',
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