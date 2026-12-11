// Asset: paint_pan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized workshop paint roller tray with ribbed ramp, deep paint well, pour spout, and optional resting roller.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'paint_pan',
  name: 'Workshop Paint Pan',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['workshop', 'paint', 'tray', 'pan', 'roller', 'crafting', 'tool', 'diy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the front paint reservoir well for dipping brushes or liquid VFX',
    top_stack: 'Upper center plane of the tray for placing small tools or accessories',
    front_entry: 'Front floor clearance anchor facing the deep reservoir end'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_pro',
      options: ['galvanized_pro', 'cobalt_plastic', 'studio_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasRoller: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 4,
      max: 10,
      step: 1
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
      label: 'Galvanized Pro Tray',
      values: { colorway: 'galvanized_pro', accentColor: '', trayWidth: 0.42, hasRoller: true, ribCount: 7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trim Pan',
      values: { colorway: 'cobalt_plastic', accentColor: '#FF6B4A', trayWidth: 0.32, hasRoller: false, ribCount: 4, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Contractor Pan',
      values: { colorway: 'studio_brass', accentColor: '#3B8C5A', trayWidth: 0.56, hasRoller: true, ribCount: 10, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Shift Workshop Pan',
      values: { colorway: 'cobalt_plastic', accentColor: '#00E5FF', trayWidth: 0.44, hasRoller: true, ribCount: 8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Studio Pan',
      values: { colorway: 'studio_brass', accentColor: '#FF9E2C', trayWidth: 0.50, hasRoller: false, ribCount: 6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'paint_roller_brush',
    'metal_paint_can',
    'wooden_step_ladder',
    'canvas_drop_cloth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_pro', 'cobalt_plastic', 'studio_brass'], 'galvanized_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.32, 0.56, 0.42);
  const hasRoller = options.hasRoller !== undefined ? Boolean(options.hasRoller) : true;
  const ribCount = clampInt(options.ribCount, 4, 10, 7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasRoller, ribCount, nightMode, scale: scaleVal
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
    galvanized_pro: {
      body: '#B8C4D0', rim: '#8C99A8', trim: '#3A414A', paint: '#2F6FD6',
      handle: '#C93B4B', wood: '#B48352', ferrule: '#D4A24C', rubber: '#2C3138',
      bodyRough: 0.32, bodyMetal: 0.54, bodyHdrMetal: 0.88
    },
    cobalt_plastic: {
      body: '#2C5AA0', rim: '#1F4178', trim: '#3A414A', paint: '#FF9E2C',
      handle: '#E8EEF5', wood: '#A87948', ferrule: '#B8C4D0', rubber: '#262B32',
      bodyRough: 0.44, bodyMetal: 0.04, bodyHdrMetal: 0.08
    },
    studio_brass: {
      body: '#C89B54', rim: '#9C7338', trim: '#46382C', paint: '#C93B4B',
      handle: '#3B8C5A', wood: '#8B5A32', ferrule: '#E6B84C', rubber: '#2E2A26',
      bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.90
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_pro;
  const paintHex = resolveHex(accentColor, pal.paint);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayL = 0.52 * S;
  const footH = 0.014 * S;
  const wellH = 0.116 * S;
  const wallT = 0.018 * S;
  const floorT = 0.016 * S;
  const rimH = 0.018 * S;
  const rimOut = 0.022 * S;
  const innerW = trayW - wallT * 2;
  const innerL = trayL - wallT * 2;
  const cavityFloorY = footH + floorT;
  const trayTopY = footH + wellH;
  const zRampBack = -innerL * 0.5 + 0.004 * S;
  const zRampFront = 0.042 * S;
  const rampTopH = (wellH - floorT) * 0.78;
  const rampLowH = 0.008 * S;
  const rampAngle = Math.atan2(rampTopH - rampLowH, zRampFront - zRampBack);
  const wellCenterZ = (zRampFront + innerL * 0.5) * 0.5;
  const paintDepth = (wellH - floorT) * 0.42;
  const rRoller = 0.036 * S;
  const rWire = 0.0055 * S;
  const rHandle = 0.019 * S;

  const L = strictLayout({
    S, trayW, trayL, footH, wellH, wallT, floorT, rimH, rimOut,
    innerW, innerL, cavityFloorY, trayTopY,
    zRampBack, zRampFront, rampTopH, rampLowH, rampAngle,
    wellCenterZ, paintDepth, rRoller, rWire, rHandle,
    smooth: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_pan_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRim = makeMat('mat_pan_rim', 'secondary_trim', {
    color: pal.rim, roughness: Math.min(0.46, pal.bodyRough + 0.06), metalness: pal.bodyMetal * 0.9, hdrMetalness: pal.bodyHdrMetal * 0.9
  });
  const matMetal = makeMat('mat_pan_metal', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkTrim = makeMat('mat_pan_dark_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78
  });
  const matRubber = makeMat('mat_pan_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_pan_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matFerrule = makeMat('mat_pan_ferrule', 'metal_hardware', {
    color: pal.ferrule, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_pan_handle', 'secondary_trim', {
    color: pal.handle, roughness: 0.48, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matPaint = makeMat('mat_pan_paint', 'glass_clear', {
    color: paintHex, roughness: 0.10, metalness: 0.06,
    clearcoat: 0.92, clearcoatRoughness: 0.08,
    emissive: paintHex, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: paintHex, dayEmissiveIntensity: 0.04,
    nightEmissive: paintHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matNap = makeMat('mat_roller_nap', 'cloth_accent', {
    color: paintHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_pan_led', 'emissive_core', {
    color: paintHex, roughness: 0.14, metalness: 0.12,
    emissive: paintHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: paintHex, dayEmissiveIntensity: 0.14,
    nightEmissive: paintHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_pro;
    const pHex = rHex(applied.accentColor, p.paint);
    if (matByName.mat_pan_body) {
      matByName.mat_pan_body.color.set(p.body);
      setBasePbr(matByName.mat_pan_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_pan_rim) matByName.mat_pan_rim.color.set(p.rim);
    if (matByName.mat_pan_dark_trim) matByName.mat_pan_dark_trim.color.set(p.trim);
    if (matByName.mat_pan_rubber) matByName.mat_pan_rubber.color.set(p.rubber);
    if (matByName.mat_pan_wood) matByName.mat_pan_wood.color.set(p.wood);
    if (matByName.mat_pan_ferrule) matByName.mat_pan_ferrule.color.set(p.ferrule);
    if (matByName.mat_pan_handle) matByName.mat_pan_handle.color.set(p.handle);
    if (matByName.mat_roller_nap) matByName.mat_roller_nap.color.set(pHex);
    if (matByName.mat_pan_paint) {
      matByName.mat_pan_paint.color.set(pHex);
      setDayEmissive(matByName.mat_pan_paint, pHex, 0.04);
      setNightEmissive(matByName.mat_pan_paint, pHex, 0.22);
    }
    if (matByName.mat_pan_led) {
      matByName.mat_pan_led.color.set(pHex);
      setDayEmissive(matByName.mat_pan_led, pHex, 0.14);
      setNightEmissive(matByName.mat_pan_led, pHex, 1.45);
    }
  });

  // 1. Hollow Recessed Paint Pan Basin
  const basinGeo = makeRecessedPanel(L.trayW, L.wellH, L.trayL, L.wallT, L.wellH - L.floorT, 0.010 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('pan_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.footH + L.wellH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 2. Continuous Rolled Perimeter Rim Flange (with inner opening hole)
  const oW = L.trayW * 0.5 + L.rimOut;
  const oL = L.trayL * 0.5 + L.rimOut;
  const iW = L.innerW * 0.5 + 0.002 * S;
  const iL = L.innerL * 0.5 + 0.002 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-oW, -oL], [oW, -oL], [oW, oL], [-oW, oL]],
    L.rimH, 0.005 * S,
    {
      axis: 'y',
      cornerRadius: 0.016 * S,
      bevelSegments: 2,
      holes: [[[-iW, -iL], [-iW, iL], [iW, iL], [iW, -iL]]]
    }
  ));
  const rimMesh = markNamedPart(makeMesh('pan_rim_flange', rimGeo, matRim));
  rimMesh.position.set(0, L.trayTopY + L.rimH * 0.5 - 0.006 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 3. Asymmetric Front-Left Corner Pour Spout
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.020 * S], [0.036 * S, -0.020 * S], [0.018 * S, 0.038 * S], [-0.018 * S, 0.038 * S]],
    0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const spoutMesh = markNamedPart(makeMesh('pan_pour_spout', spoutGeo, matRim));
  spoutMesh.position.set(L.trayW * 0.5 + 0.006 * S, L.trayTopY + 0.004 * S, L.trayL * 0.5 + 0.006 * S);
  spoutMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 4. Sloped Roll-Off Ramp Wedge inside Basin
  const rampW = L.innerW - 0.006 * S;
  const rampGeo = makeBeveledExtrude(
    [
      [L.zRampBack, 0],
      [L.zRampFront, 0],
      [L.zRampFront, L.rampLowH],
      [L.zRampBack, L.rampTopH]
    ],
    rampW, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const rampMesh = markNamedPart(makeMesh('pan_ramp_wedge', rampGeo, matBody));
  rampMesh.position.set(0, L.cavityFloorY + 0.002 * S, 0);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const evalRampY = (zVal) => {
    const t = Math.max(0, Math.min(1, (zVal - L.zRampBack) / (L.zRampFront - L.zRampBack)));
    return L.cavityFloorY + 0.002 * S + L.rampTopH * (1 - t) + L.rampLowH * t;
  };

  // 5. Raised Traction Ribs across the Sloped Ramp
  const ribW = rampW - 0.024 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.009 * S, 0.012 * S, 0.003 * S, 1, L.smooth));
  for (let i = 0; i < ribCount; i++) {
    const u = ribCount === 1 ? 0.5 : i / (ribCount - 1);
    const rz = L.zRampBack + (L.zRampFront - L.zRampBack) * (0.12 + u * 0.74);
    const ry = evalRampY(rz) + 0.0015 * S;
    const rib = makeMesh(`pan_ramp_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(0, ry, rz);
    rib.rotation.x = L.rampAngle;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 6. Glossy Liquid Paint Pool + Ramp Paint Drips
  const poolW = L.innerW - 0.006 * S;
  const poolZStart = L.zRampFront - 0.018 * S;
  const poolZEnd = L.innerL * 0.5 - 0.003 * S;
  const poolL = Math.max(0.06 * S, poolZEnd - poolZStart);
  const poolGeo = makeRoundedBox(poolW, L.paintDepth, poolL, 0.008 * S, 2, 2.4);
  const poolMesh = markNamedPart(makeMesh('pan_paint_pool', poolGeo, matPaint));
  poolMesh.position.set(0, L.cavityFloorY + L.paintDepth * 0.5 + 0.001 * S, (poolZStart + poolZEnd) * 0.5);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const dripGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.072 * S, 0.003 * S, 1, 2.4);
  for (const [idx, dxFrac, dzOff] of [[1, -0.24, -0.022], [2, 0.05, -0.032], [3, 0.28, -0.018]]) {
    const dz = L.zRampFront + dzOff * S;
    const drip = makeMesh(`pan_paint_drip_${idx}`, dripGeo, matPaint);
    drip.position.set(dxFrac * poolW, evalRampY(dz) + 0.002 * S, dz);
    drip.rotation.x = L.rampAngle;
    animGroup.add(drip);
  }
  dripGeo.dispose();

  // 7. Four Non-Slip Rubber Feet, Side Carry Grips & Rear Ladder Hooks
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.footH + 0.008 * S, 0.064 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pan_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.trayL * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.115 * S, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const grip = markNamedPart(makeMesh(`pan_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber));
    grip.position.set(sx * (L.trayW * 0.5 + L.rimOut + 0.004 * S), L.trayTopY + 0.003 * S, -0.02 * S);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.028 * S, 0], [0.028 * S, 0.068 * S], [0.014 * S, 0.068 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]],
    0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`pan_rear_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matDarkTrim);
    hook.position.set(sx * (L.trayW * 0.32), L.footH + 0.018 * S, -L.trayL * 0.5 - 0.020 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const rearBrace = makeStrutBetween(
    'pan_rear_brace',
    [-L.trayW * 0.32, L.footH + 0.048 * S, -L.trayL * 0.5 - 0.010 * S],
    [L.trayW * 0.32, L.footH + 0.048 * S, -L.trayL * 0.5 - 0.010 * S],
    0.007 * S,
    matDarkTrim,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearBrace);

  // 8. Asymmetric Magnetic Brush Clip + Night-Shift LED Indicator on Right Rim
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.062 * S, 0.007 * S, 2, 2.4));
  const clipMesh = markNamedPart(makeMesh('pan_brush_clip', clipGeo, matDarkTrim));
  clipMesh.position.set(-(L.trayW * 0.5 + L.rimOut * 0.55), L.trayTopY + 0.010 * S, 0.095 * S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.2));
  const ledMesh = markNamedPart(makeMesh('pan_clip_led', ledGeo, matLed, false));
  ledMesh.position.set(-(L.trayW * 0.5 + L.rimOut * 0.55 + 0.016 * S), L.trayTopY + 0.012 * S, 0.095 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 9. Wooden Paint Stir Stick resting across the Front-Right Well Corner
  const stickGeo = makeRoundedBox(0.024 * S, 0.007 * S, 0.24 * S, 0.003 * S, 1, 2.4);
  const stickMesh = markNamedPart(makeMesh('pan_stir_stick', stickGeo, matWood));
  stickMesh.position.set(-L.innerW * 0.28, L.trayTopY + 0.002 * S, L.wellCenterZ + 0.04 * S);
  stickMesh.rotation.set(-0.26, 0.42, 0.06);
  animGroup.add(stickMesh);
  stickGeo.dispose();

  // 10. Optional 9-Inch Paint Roller resting on the Ribbed Ramp
  if (hasRoller) {
    const rollerZ = (L.zRampBack + L.zRampFront) * 0.48;
    const rollerY = evalRampY(rollerZ) + L.rRoller - 0.004 * S;
    const napLen = L.innerW * 0.70;
    const halfNap = napLen * 0.5;

    const napGeo = makeLatheProfile([
      [0, -halfNap],
      [L.rRoller * 0.72, -halfNap],
      [L.rRoller, -halfNap + 0.010 * S],
      [L.rRoller * 1.03, 0],
      [L.rRoller, halfNap - 0.010 * S],
      [L.rRoller * 0.72, halfNap],
      [0, halfNap]
    ], 20);
    const napMesh = markNamedPart(makeMesh('roller_nap', napGeo, matNap));
    napMesh.rotation.z = -Math.PI * 0.5;
    napMesh.position.set(0, rollerY, rollerZ);
    animGroup.add(napMesh);
    napGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rRoller * 0.70, 0],
      [L.rRoller * 0.70, 0.012 * S],
      [L.rRoller * 0.44, 0.018 * S],
      [0, 0.018 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`roller_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matDarkTrim);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (halfNap - 0.004 * S), rollerY, rollerZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const handleZStart = -L.trayL * 0.5 - 0.025 * S;
    const handleYStart = L.trayTopY + 0.036 * S;
    const wirePts = [
      [halfNap + 0.008 * S, rollerY, rollerZ],
      [halfNap + 0.032 * S, rollerY + 0.004 * S, rollerZ],
      [halfNap + 0.030 * S, rollerY + 0.016 * S, rollerZ - 0.055 * S],
      [0.028 * S, handleYStart + 0.004 * S, rollerZ - 0.115 * S],
      [0, handleYStart, handleZStart + 0.020 * S],
      [0, handleYStart, handleZStart - 0.012 * S]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 22, 10, { capEnds: true });
    const wireMesh = markNamedPart(makeMesh('roller_frame_wire', wireGeo, matMetal));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.68, 0],
      [L.rHandle * 0.84, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const ferrule = makeMesh('roller_ferrule', ferruleGeo, matFerrule);
    ferrule.rotation.x = -Math.PI * 0.5 + 0.14;
    ferrule.position.set(0, handleYStart, handleZStart);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.82, 0],
      [L.rHandle * 1.06, 0.042 * S],
      [L.rHandle * 0.92, 0.095 * S],
      [L.rHandle * 1.02, 0.132 * S],
      [L.rHandle * 0.74, 0.150 * S],
      [0, 0.154 * S]
    ], 18);
    const handleMesh = markNamedPart(makeMesh('roller_handle', handleGeo, matHandle));
    handleMesh.rotation.x = -Math.PI * 0.5 + 0.14;
    handleMesh.position.set(0, handleYStart + 0.003 * S, handleZStart - 0.020 * S);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 11. Front Brand Label & Rear Spec Badge Decals
  const matFrontDecal = makeCanvasDecal('mat_pan_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, 16, 18, h - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-COAT 9"', 44, h * 0.38, w - 58);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DEEP WELL · 1.5L', 44, h * 0.72, w - 58);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('pan_front_label', basinMesh, matFrontDecal, [L.trayW * 0.56, L.wellH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_pan_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C99A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LADDER LOCK', w * 0.5, h * 0.5, w - 24);
  }, { width: 192, height: 64, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('pan_rear_badge', basinMesh, matRearDecal, [L.trayW * 0.38, L.wellH * 0.34], {
    face: '-z',
    offsetUV: [0, 0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.paintDepth, L.wellCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.trayTopY + L.rimH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('front_entry', animGroup, [0, 0, L.trayL * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_paint_pan_body',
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