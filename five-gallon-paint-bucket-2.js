// Asset: five_gallon_paint_bucket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized 5-gallon HDPE paint pail with hollow interior, glossy paint pool, hinged snap-on lid,
// articulated wire bail handle, pour spout, and clip-on paintbrush.

export const meta = {
  id: 'five_gallon_paint_bucket',
  name: 'Five-Gallon Paint Bucket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['paint', 'bucket', 'workshop', 'renovation', 'crafting', 'industrial', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside paint pail cavity for paint stirrer, roller, or liquid VFX',
    top_stack: 'Center recessed pan of snap-on lid for stacking another pail or small prop',
    rim_tool_slot: 'Front upper rim lip for resting a paintbrush or stir stick'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_white',
      options: ['pro_white', 'hazard_yellow', 'studio_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.37,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    hasPourSpoutAndBrush: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro White Contractor Pail',
      values: { colorway: 'pro_white', accentColor: '', bucketHeight: 0.37, hasPourSpoutAndBrush: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Primer Pail',
      values: { colorway: 'studio_cobalt', accentColor: '', bucketHeight: 0.30, hasPourSpoutAndBrush: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Safety-Yellow Pail',
      values: { colorway: 'hazard_yellow', accentColor: '', bucketHeight: 0.44, hasPourSpoutAndBrush: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'UV Luminous Coating Pail',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', bucketHeight: 0.37, hasPourSpoutAndBrush: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Industrial Trim Pail',
      values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', bucketHeight: 0.42, hasPourSpoutAndBrush: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'paint_roller_and_tray',
    'wooden_step_ladder',
    'canvas_drop_cloth_bundle',
    'contractor_tool_tote'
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

  const colorway = pick(options.colorway, ['pro_white', 'hazard_yellow', 'studio_cobalt'], 'pro_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.30, 0.46, 0.37);
  const hasPourSpoutAndBrush = options.hasPourSpoutAndBrush !== undefined ? Boolean(options.hasPourSpoutAndBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasPourSpoutAndBrush, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const PALETTES = {
    pro_white:     { body: '#F0F2F5', trim: '#2E3A48', paint: '#E85D2A', metal: '#B8C4D0', wood: '#C4925E', bristle: '#E6D6B8', glow: '#FF9E2C', labelBg: '#233042' },
    hazard_yellow: { body: '#F2B830', trim: '#2E333B', paint: '#C93B4B', metal: '#B0BCC8', wood: '#B37D47', bristle: '#DFC9A4', glow: '#FF9E2C', labelBg: '#1F2329' },
    studio_cobalt: { body: '#2F6FD6', trim: '#EEF5FB', paint: '#3FB950', metal: '#C0CCD8', wood: '#C99866', bristle: '#EAE0C8', glow: '#00E5FF', labelBg: '#1B2D4F' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_white;
  const paintHex = resolveHex(accentColor, pal.paint);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const h = bucketHeight * S;
  const rBot = 0.132 * S;
  const rTop = 0.156 * S;
  const wallThick = 0.014 * S;
  const baseThick = 0.022 * S;
  const lidH = 0.036 * S;
  const rLid = rTop + 0.011 * S;
  const lidHingeY = h;
  const lidHingeZ = -rTop;
  const earY = h - 0.046 * S;
  const rEarOut = rTop + 0.018 * S;
  const rBail = rTop + 0.038 * S;
  const paintY = h * 0.72;
  const rPaintPool = (rBot + (rTop - rBot) * 0.72) - wallThick + 0.002 * S;

  const L = strictLayout({
    S, h, rBot, rTop, wallThick, baseThick, lidH, rLid,
    lidHingeY, lidHingeZ, earY, rEarOut, rBail, paintY, rPaintPool
  });

  const matBody = makeMat('mat_pail_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.02, weathering: weatherMode
  });
  const matTrim = makeMat('mat_pail_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.02, microKind: 'rubber', weathering: weatherMode
  });
  const matPaint = makeMat('mat_pail_paint', 'cloth_accent', {
    color: paintHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matMetal = makeMat('mat_pail_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlowBadge = makeMat('mat_pail_glow_badge', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_white;
    const pHex = rHex(applied.accentColor, p.paint);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pail_body) matByName.mat_pail_body.color.set(p.body);
    if (matByName.mat_pail_trim) matByName.mat_pail_trim.color.set(p.trim);
    if (matByName.mat_pail_paint) matByName.mat_pail_paint.color.set(pHex);
    if (matByName.mat_pail_metal) matByName.mat_pail_metal.color.set(p.metal);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_pail_glow_badge) {
      matByName.mat_pail_glow_badge.color.set(gHex);
      setDayEmissive(matByName.mat_pail_glow_badge, gHex, 0.14);
      setNightEmissive(matByName.mat_pail_glow_badge, gHex, 1.30);
    }
  });

  const radSeg = lodSeg(24, 14);
  const rAt = (frac) => L.rBot + (L.rTop - L.rBot) * frac;

  const shellProfile = [
    [0, 0],
    [L.rBot - 0.008 * S, 0],
    [L.rBot + 0.003 * S, 0.009 * S],
    [L.rBot, 0.022 * S],
    [rAt(0.70), L.h * 0.70],
    [rAt(0.73) + 0.007 * S, L.h * 0.73],
    [rAt(0.76), L.h * 0.76],
    [rAt(0.81) + 0.007 * S, L.h * 0.81],
    [rAt(0.84), L.h * 0.84],
    [rAt(0.89) + 0.008 * S, L.h * 0.89],
    [L.rTop + 0.004 * S, L.h - 0.010 * S],
    [L.rTop + 0.008 * S, L.h - 0.003 * S],
    [L.rTop, L.h],
    [L.rTop - L.wallThick, L.h],
    [L.rBot - L.wallThick, L.baseThick],
    [0, L.baseThick]
  ];
  const shellGeo = makeLatheProfile(shellProfile, radSeg, null, 38);
  const pailShell = markNamedPart(makeMesh('pail_shell', shellGeo, matBody));
  pailShell.userData.aoOccluder = false;
  animGroup.add(pailShell);
  shellGeo.dispose();

  const chimeGeo = makeLatheProfile([
    [L.rBot - 0.004 * S, 0.002 * S],
    [L.rBot + 0.006 * S, 0.004 * S],
    [L.rBot + 0.006 * S, 0.020 * S],
    [L.rBot - 0.002 * S, 0.022 * S],
    [L.rBot - 0.004 * S, 0.002 * S]
  ], radSeg, null, 32);
  const chimeRing = makeMesh('pail_bottom_chime_ring', chimeGeo, matTrim);
  animGroup.add(chimeRing);
  chimeGeo.dispose();

  const collarY0 = L.h * 0.765;
  const collarY1 = L.h * 0.835;
  const rCollar = rAt(0.80) + 0.009 * S;
  const collarGeo = makeLatheProfile([
    [rAt(0.765), collarY0],
    [rCollar, collarY0 + 0.004 * S],
    [rCollar, collarY1 - 0.004 * S],
    [rAt(0.835), collarY1],
    [rAt(0.765), collarY0]
  ], radSeg, null, 32);
  const trimCollar = markNamedPart(makeMesh('pail_trim_collar', collarGeo, matTrim));
  animGroup.add(trimCollar);
  collarGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, L.paintY - 0.016 * S],
    [L.rPaintPool, L.paintY - 0.016 * S],
    [L.rPaintPool, L.paintY + 0.004 * S],
    [L.rPaintPool * 0.65, L.paintY + 0.001 * S],
    [L.rPaintPool * 0.30, L.paintY + 0.004 * S],
    [0, L.paintY + 0.002 * S]
  ], radSeg, null, 45);
  const paintPool = markNamedPart(makeMesh('paint_liquid_pool', poolGeo, matPaint));
  animGroup.add(paintPool);
  poolGeo.dispose();

  const meniscusGeo = makeLatheProfile([
    [L.rPaintPool - 0.006 * S, L.paintY],
    [L.rPaintPool + 0.002 * S, L.paintY],
    [L.rPaintPool + 0.002 * S, L.paintY + 0.022 * S],
    [L.rPaintPool - 0.004 * S, L.paintY + 0.014 * S],
    [L.rPaintPool - 0.006 * S, L.paintY]
  ], radSeg, null, 35);
  const meniscusRing = makeMesh('paint_meniscus_ring', meniscusGeo, matPaint);
  animGroup.add(meniscusRing);
  meniscusGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.042 * S, 0.009 * S, 2, smoothK));
  const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`pail_ear_${tag}`, earGeo, matBody));
    ear.position.set(sx * (L.rTop + 0.004 * S), L.earY, 0);
    animGroup.add(ear);

    const pin = makeMesh(`pail_ear_pin_${tag}`, pinGeo, matMetal);
    pin.position.set(sx * L.rEarOut, L.earY, 0);
    animGroup.add(pin);
  }
  earGeo.dispose();
  pinGeo.dispose();

  const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.022 * S, 0.007 * S, 2, smoothK));
  const rearGrip = makeMesh('pail_rear_grip', rearGripGeo, matTrim);
  rearGrip.position.set(0, 0.056 * S, -(rAt(0.15) + 0.004 * S));
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  const gaugeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.h * 0.52, 0.012 * S, 0.004 * S, 1, 2.4));
  const gaugeBar = makeMesh('pail_back_gauge_bar', gaugeBarGeo, matTrim);
  gaugeBar.position.set(0, L.h * 0.42, -(rAt(0.42) + 0.003 * S));
  gaugeBar.rotation.x = 0.064;
  animGroup.add(gaugeBar);
  gaugeBarGeo.dispose();

  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let i = 1; i <= 4; i++) {
    const frac = 0.18 + i * 0.12;
    const tick = makeMesh(`pail_tick_${i}`, tickGeo, matTrim);
    tick.position.set(0, L.h * frac, -(rAt(frac) + 0.005 * S));
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_pail_label_decal', (ctx2d, w, hPx) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, hPx);
    ctx2d.fillStyle = paintHex;
    ctx2d.fillRect(0, 0, w, hPx * 0.28);
    ctx2d.fillRect(0, hPx * 0.84, w, hPx * 0.16);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, hPx - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROCOAT 5G', w * 0.5, hPx * 0.48, w - 56);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LATEX · 18.9 L / 5 GAL', w * 0.5, hPx * 0.70, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('pail_front_label', pailShell, matLabelDecal, [0.22 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.earY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 125] }
  }));
  const handleRotX = openAmount > 0.05 ? (-1.78 - openAmount * 0.22) : -0.38;
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [handleRotX, 0, 0] });

  const bailPts = [];
  const bailSegs = 14;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const px = Math.cos(ang) * L.rBail;
    const py = Math.sin(ang) * L.rBail;
    bailPts.push([px, py, 0]);
  }
  bailPts[0] = [-L.rEarOut, 0, 0];
  bailPts[bailPts.length - 1] = [L.rEarOut, 0, 0];

  const bailGeo = makeTaperedTube(bailPts, 0.0062 * S, lodSeg(22, 14), lodSeg(8, 6), {
    profile: 'round', capEnds: true, normalHint: [0, 0, 1]
  });
  const bailWire = markNamedPart(makeMesh('bail_wire', bailGeo, matMetal));
  handleOffset.add(bailWire);
  bailGeo.dispose();

  const gripHalfL = 0.052 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL],
    [0.013 * S, -gripHalfL],
    [0.016 * S, -gripHalfL * 0.72],
    [0.0135 * S, -gripHalfL * 0.42],
    [0.0165 * S, -gripHalfL * 0.16],
    [0.0165 * S, gripHalfL * 0.16],
    [0.0135 * S, gripHalfL * 0.42],
    [0.016 * S, gripHalfL * 0.72],
    [0.013 * S, gripHalfL],
    [0, gripHalfL]
  ], lodSeg(16, 10), null, 36);
  const bailGrip = markNamedPart(makeMesh('bail_grip_roller', gripGeo, matTrim));
  bailGrip.rotation.z = -Math.PI * 0.5;
  bailGrip.position.set(0, L.rBail, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidProfile = [
    [0, 0.006 * S],
    [L.rTop - 0.012 * S, 0.006 * S],
    [L.rTop - 0.006 * S, -0.004 * S],
    [L.rLid, -0.004 * S],
    [L.rLid + 0.003 * S, 0.012 * S],
    [L.rLid, L.lidH - 0.004 * S],
    [L.rTop + 0.002 * S, L.lidH],
    [L.rTop - 0.018 * S, L.lidH],
    [L.rTop - 0.024 * S, L.lidH - 0.014 * S],
    [0, L.lidH - 0.014 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radSeg, null, 34);
  const lidMesh = markNamedPart(makeMesh('pail_lid', lidGeo, matTrim));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matTrim);
  hingeKnuckle.position.set(0, 0.004 * S, -0.004 * S);
  lidOffset.add(hingeKnuckle);
  knuckleGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0.020 * S, -0.024 * S], [-0.020 * S, -0.024 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pullTab = markNamedPart(makeMesh('lid_pull_tab', tabGeo, matPaint));
  pullTab.position.set(0, 0.006 * S, L.rTop + L.rLid + 0.004 * S);
  lidOffset.add(pullTab);
  tabGeo.dispose();

  const badgeGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.005 * S],
    [0.023 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(16, 10), null, 32);
  const safetyBadge = markNamedPart(makeMesh('lid_safety_badge', badgeGeo, matGlowBadge, false));
  safetyBadge.position.set(-0.048 * S, L.lidH - 0.014 * S, L.rTop - 0.028 * S);
  lidOffset.add(safetyBadge);
  badgeGeo.dispose();

  if (hasPourSpoutAndBrush) {
    const spoutBaseGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.032 * S, 0.010 * S],
      [0.024 * S, 0.014 * S],
      [0.024 * S, 0.030 * S],
      [0, 0.030 * S]
    ], lodSeg(16, 10), null, 32);
    const spoutBase = markNamedPart(makeMesh('lid_pour_spout_base', spoutBaseGeo, matBody));
    spoutBase.position.set(0.062 * S, L.lidH - 0.014 * S, L.rTop + 0.048 * S);
    lidOffset.add(spoutBase);
    spoutBaseGeo.dispose();

    const spoutCapGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.029 * S, 0.018 * S],
      [0.025 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(16, 10), null, 32);
    const spoutCap = markNamedPart(makeMesh('lid_pour_spout_cap', spoutCapGeo, matPaint));
    spoutCap.position.set(0.062 * S, L.lidH + 0.006 * S, L.rTop + 0.048 * S);
    lidOffset.add(spoutCap);
    spoutCapGeo.dispose();

    const dripPts = [
      [0.048 * S, L.h - 0.012 * S, rAt(0.96) + 0.004 * S],
      [0.052 * S, L.h - 0.046 * S, rAt(0.87) + 0.008 * S],
      [0.050 * S, L.h - 0.082 * S, rAt(0.77) + 0.009 * S],
      [0.054 * S, L.h - 0.114 * S, rAt(0.68) + 0.007 * S]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.008 * S, 0.0055 * S, 0.007 * S, 0.010 * S], 12, 8, {
      profile: 'round', capEnds: true
    });
    const dripMain = makeMesh('pail_paint_drip_main', dripGeo, matPaint);
    animGroup.add(dripMain);
    dripGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.0075 * S, 8, 8);
    const dripDrop = makeMesh('pail_paint_drip_drop', dropGeo, matPaint);
    dripDrop.position.set(0.072 * S, L.h - 0.056 * S, rAt(0.84) + 0.006 * S);
    dripDrop.scale.set(0.85, 1.35, 0.7);
    animGroup.add(dripDrop);
    dropGeo.dispose();

    const clipAng = -0.68;
    const clipR = rAt(0.82) + 0.010 * S;
    const clipGroup = new THREE.Group();
    clipGroup.position.set(Math.sin(clipAng) * clipR, L.h * 0.80, Math.cos(clipAng) * clipR);
    clipGroup.rotation.y = clipAng;
    animGroup.add(clipGroup);

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.034 * S, 0.007 * S, 2, smoothK));
    const brushClip = markNamedPart(makeMesh('rim_brush_clip', clipGeo, matTrim));
    brushClip.position.set(0, 0, 0.008 * S);
    clipGroup.add(brushClip);
    clipGeo.dispose();

    const handlePts = [
      [-0.012 * S, 0.0], [0.012 * S, 0.0],
      [0.017 * S, 0.048 * S], [0.011 * S, 0.095 * S],
      [0.015 * S, 0.138 * S], [0.0, 0.148 * S],
      [-0.015 * S, 0.138 * S], [-0.011 * S, 0.095 * S],
      [-0.017 * S, 0.048 * S]
    ];
    const brushHandleGeo = makeBeveledExtrude(handlePts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    });
    const brushHandle = markNamedPart(makeMesh('paint_brush_handle', brushHandleGeo, matWood));
    brushHandle.position.set(0, -0.012 * S, 0.024 * S);
    brushHandle.rotation.x = 0.08;
    clipGroup.add(brushHandle);
    brushHandleGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.034 * S, 0.022 * S, 0.005 * S, 2, 2.5));
    const brushFerrule = makeMesh('paint_brush_ferrule', ferruleGeo, matMetal);
    brushFerrule.position.set(0, -0.026 * S, 0.023 * S);
    clipGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.046 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4, 0.88);
    const brushBristles = makeMesh('paint_brush_bristles', bristleGeo, matBristle);
    brushBristles.position.set(0, -0.068 * S, 0.023 * S);
    clipGroup.add(brushBristles);
    bristleGeo.dispose();

    const tipGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.019 * S, 0.005 * S, 2, 2.3, 0.82);
    const brushTip = makeMesh('paint_brush_tip', tipGeo, matPaint);
    brushTip.position.set(0, -0.092 * S, 0.023 * S);
    clipGroup.add(brushTip);
    tipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.paintY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH - 0.014 * S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rim_tool_slot', animGroup, [0, L.h, L.rTop], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_paint_bucket_body',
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