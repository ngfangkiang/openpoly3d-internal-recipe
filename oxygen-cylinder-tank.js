// Asset: oxygen_cylinder_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Pressurized O2 steel cylinder, molded rubber boot & bumper rings, rotary handwheel valve, optional safety collar & twin-gauge brass regulator kit.

export const meta = {
  id: 'oxygen_cylinder_tank',
  name: 'Oxygen Cylinder Tank',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'interactable_valve', 'customizable_colorway'],
  sceneTags: ['oxygen', 'cylinder', 'tank', 'pressurized', 'industrial', 'medical', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hose_port: 'Brass outlet port for flexible gas hoses or manifold pipe connections',
    top_stack: 'Crown of valve assembly for status tags or warning beacons',
    relief_port: 'Side pressure relief valve nozzle for gas hiss or rupture jet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_green',
      options: ['medical_green', 'industrial_blue', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasRegulatorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Medical O2 Cylinder',
      values: { colorway: 'medical_green', accentColor: '', tankHeight: 1.32, hasRegulatorKit: true, hasSafetyCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Tank',
      values: { colorway: 'industrial_blue', accentColor: '', tankHeight: 0.85, hasRegulatorKit: false, hasSafetyCollar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Tank',
      values: { colorway: 'hazard_orange', accentColor: '', tankHeight: 1.65, hasRegulatorKit: true, hasSafetyCollar: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Telemetry Tank',
      values: { colorway: 'medical_green', accentColor: '#00E5FF', tankHeight: 1.32, hasRegulatorKit: true, hasSafetyCollar: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Storage Cylinder',
      values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', tankHeight: 1.15, hasRegulatorKit: false, hasSafetyCollar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'welding_torch_rig',
    'gas_cylinder_trolley',
    'industrial_pressure_manifold',
    'hazard_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_green', 'industrial_blue', 'hazard_orange'], 'medical_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.85, 1.65, 1.32);
  const hasRegulatorKit = options.hasRegulatorKit !== undefined ? Boolean(options.hasRegulatorKit) : true;
  const hasSafetyCollar = options.hasSafetyCollar !== undefined ? Boolean(options.hasSafetyCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasRegulatorKit, hasSafetyCollar, nightMode, scale: scaleVal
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
    medical_green:   { body: '#2E7D57', band: '#EEF5FB', rubber: '#2E333B', iron: '#434C58', brass: '#D4A24C', hose: '#3B8C5A', wheelCap: '#C93B4B', led: '#00E5FF', labelCode: 'MEDICAL O2' },
    industrial_blue: { body: '#2B5EA8', band: '#EEF5FB', rubber: '#2A3038', iron: '#485260', brass: '#D8A648', hose: '#334155', wheelCap: '#E07A2F', led: '#00E5FF', labelCode: 'OXYGEN IND.' },
    hazard_orange:   { body: '#D4622A', band: '#FFF6E5', rubber: '#262A30', iron: '#3A414A', brass: '#C9963E', hose: '#3F4650', wheelCap: '#C93B4B', led: '#FF9E2C', labelCode: 'O2 200 BAR' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_green;
  const ledHex = resolveHex(accentColor, pal.led);
  const capHex = resolveHex(accentColor, pal.wheelCap);

  const S = scaleVal;
  const totalH = tankHeight * S;
  const rTank = 0.132 * S;
  const rBoot = rTank * 1.12;
  const bootH = 0.088 * S;
  const domeH = rTank * 1.18;
  const valveStackH = 0.195 * S;
  const barrelBotY = bootH - 0.016 * S;
  const shoulderStartY = Math.max(barrelBotY + 0.30 * S, totalH - valveStackH - domeH);
  const shoulderTopY = shoulderStartY + domeH;
  const rNeck = 0.036 * S;
  const neckRingH = 0.038 * S;
  const valveBodyY = shoulderTopY + neckRingH + 0.044 * S;
  const valveBodyH = 0.078 * S;
  const valveWheelY = valveBodyY + valveBodyH * 0.5 + 0.046 * S;
  const rWheel = 0.062 * S;
  const bumperLowY = barrelBotY + (shoulderStartY - barrelBotY) * 0.25;
  const bumperHighY = barrelBotY + (shoulderStartY - barrelBotY) * 0.78;
  const regZ = rNeck + 0.088 * S;
  const rGauge = 0.038 * S;
  const rHose = 0.012 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, totalH, rTank, rBoot, bootH, domeH, valveStackH,
    barrelBotY, shoulderStartY, shoulderTopY, rNeck, neckRingH,
    valveBodyY, valveBodyH, valveWheelY, rWheel,
    bumperLowY, bumperHighY, regZ, rGauge, rHose, smooth
  });

  const matTank = makeMat('mat_tank_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35,
    clearcoat: 0.24, clearcoatRoughness: 0.28, weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_tank_band', 'secondary_trim', {
    color: pal.band, roughness: 0.46, metalness: 0.06, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matIron = makeMat('mat_tank_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHose = makeMat('mat_tank_hose', 'cloth_accent', {
    color: pal.hose, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matWheelCap = makeMat('mat_tank_wheel_cap', 'secondary_trim', {
    color: capHex, roughness: 0.36, metalness: 0.12
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#CFEBF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLed = makeMat('mat_tank_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const makeHexPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const makeCirclePts = (rad, segs = 16) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // ---- 1. Molded Rubber Foot Boot + Anti-Roll Tread Lugs ----
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 0.96, 0],
    [L.rBoot, 0.012 * S],
    [L.rBoot * 0.98, L.bootH * 0.65],
    [L.rTank * 1.045, L.bootH * 0.92],
    [L.rTank * 1.02, L.bootH],
    [0, L.bootH]
  ], 24);
  const footBootMesh = markNamedPart(makeMesh('tank_foot_boot', bootGeo, matRubber));
  animGroup.add(footBootMesh);
  bootGeo.dispose();

  const lugGeo = makeRoundedBox(0.034 * S, L.bootH * 0.72, 0.026 * S, 0.007 * S, 2, L.smooth);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const lug = makeMesh(`tank_boot_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(Math.sin(a) * (L.rBoot - 0.004 * S), L.bootH * 0.44, Math.cos(a) * (L.rBoot - 0.004 * S));
    lug.rotation.y = a;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // ---- 2. Main Pressurized Steel Cylinder Body (Watertight Lathe) ----
  const bodyPts = [
    [0, L.barrelBotY],
    [L.rTank * 0.95, L.barrelBotY],
    [L.rTank, L.barrelBotY + 0.022 * S],
    [L.rTank, L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.48],
    [L.rTank * 1.012, L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.50],
    [L.rTank, L.barrelBotY + (L.shoulderStartY - L.barrelBotY) * 0.52],
    [L.rTank, L.shoulderStartY]
  ];
  const domeSteps = 8;
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    const rCurr = L.rNeck + (L.rTank - L.rNeck) * Math.pow(Math.cos(ang), 0.88);
    const yCurr = L.shoulderStartY + L.domeH * Math.sin(ang);
    bodyPts.push([rCurr, yCurr]);
  }
  bodyPts.push([L.rNeck, L.shoulderTopY + 0.018 * S]);
  bodyPts.push([0, L.shoulderTopY + 0.018 * S]);

  const bodyGeo = makeLatheProfile(bodyPts, 28);
  const tankBodyMesh = markNamedPart(makeMesh('tank_cylinder_body', bodyGeo, matTank));
  animGroup.add(tankBodyMesh);
  bodyGeo.dispose();

  // Conformed High-Contrast Shoulder Stripe Band
  const bandPts = [];
  for (let i = 0; i <= 5; i++) {
    const t = 0.08 + (i / 5) * 0.44;
    const ang = t * Math.PI * 0.5;
    const rCurr = L.rNeck + (L.rTank - L.rNeck) * Math.pow(Math.cos(ang), 0.88) + 0.0055 * S;
    const yCurr = L.shoulderStartY + L.domeH * Math.sin(ang);
    bandPts.push([rCurr, yCurr]);
  }
  const bandGeo = makeLatheProfile([
    [bandPts[0][0] - 0.008 * S, bandPts[0][1]],
    ...bandPts,
    [bandPts[bandPts.length - 1][0] - 0.008 * S, bandPts[bandPts.length - 1][1]]
  ], 28);
  const shoulderBandMesh = markNamedPart(makeMesh('tank_shoulder_band', bandGeo, matBand));
  animGroup.add(shoulderBandMesh);
  bandGeo.dispose();

  // Twin Protective Rubber Bumper Rings
  const ringGeo = new THREE.TorusGeometry(L.rTank + 0.007 * S, 0.015 * S, 10, 28);
  ringGeo.rotateX(Math.PI / 2);
  const bumperLow = markNamedPart(makeMesh('tank_bumper_ring_low', ringGeo, matRubber));
  bumperLow.position.set(0, L.bumperLowY, 0);
  animGroup.add(bumperLow);

  const bumperHigh = markNamedPart(makeMesh('tank_bumper_ring_high', ringGeo, matRubber));
  bumperHigh.position.set(0, L.bumperHighY, 0);
  animGroup.add(bumperHigh);
  ringGeo.dispose();

  // ---- 3. Front O2 Identification & Back Inspection Stencil Decals ----
  const matFrontDecal = makeCanvasDecal('mat_tank_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#1E7A4C';
    ctx2d.fillRect(14, 14, w - 28, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelCode, w * 0.5, 43, w - 44);

    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('O2', w * 0.5, 118, w - 48);

    // Pressurized gas diamond hazard sign
    const cx = w * 0.5;
    const cy = 186;
    const rd = 34;
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.rotate(Math.PI / 4);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(-rd * 0.72, -rd * 0.72, rd * 1.44, rd * 1.44);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(-rd * 0.72, -rd * 0.72, rd * 1.44, rd * 1.44);
    ctx2d.restore();

    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('200 BAR', w * 0.5, 236, w - 40);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05 });

  const labelMidY = (L.bumperLowY + L.bumperHighY) * 0.5;
  const labelH = Math.min(0.22 * S, (L.bumperHighY - L.bumperLowY) * 0.62);
  const labelW = labelH * 0.86;
  const tankMidY = (L.barrelBotY + L.shoulderTopY + 0.018 * S) * 0.5;
  mountSurfaceDecal('tank_front_label', tankBodyMesh, matFrontDecal, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, labelMidY - tankMidY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_tank_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EAB308';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP UPRIGHT', w * 0.5, 34, w - 32);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HYDRO TEST: 2028', w * 0.5, 68, w - 32);
    ctx2d.fillText('LOT #OP3D-0200', w * 0.5, 98, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });

  mountSurfaceDecal('tank_back_label', tankBodyMesh, matBackDecal, [labelW * 0.96, labelH * 0.48], {
    face: '-z',
    offsetUV: [0, labelMidY - tankMidY - 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back Wall-Chain Retention Bracket (back_34 hardware detail)
  const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.026 * S, 0.007 * S, 2, L.smooth));
  const backBracket = markNamedPart(makeMesh('tank_back_bracket', backBracketGeo, matIron));
  backBracket.position.set(0, L.bumperHighY + 0.048 * S, -(L.rTank + 0.004 * S));
  animGroup.add(backBracket);
  backBracketGeo.dispose();

  const boltGeo = makeBeveledExtrude(makeHexPts(0.009 * S), 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (const [bi, bx] of [[1, -0.020 * S], [2, 0.020 * S]]) {
    const bolt = makeMesh(`tank_back_bolt_${bi}`, boltGeo, matBrass);
    bolt.position.set(bx, L.bumperHighY + 0.048 * S, -(L.rTank + 0.016 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // ---- 4. Threaded Neck Collar & Forged Brass Valve Body ----
  const neckGeo = makeLatheProfile([
    [0, L.shoulderTopY - 0.010 * S],
    [L.rNeck * 1.38, L.shoulderTopY - 0.010 * S],
    [L.rNeck * 1.42, L.shoulderTopY + 0.006 * S],
    [L.rNeck * 1.32, L.shoulderTopY + L.neckRingH],
    [L.rNeck * 0.92, L.shoulderTopY + L.neckRingH + 0.010 * S],
    [0, L.shoulderTopY + L.neckRingH + 0.010 * S]
  ], 20);
  const neckRing = markNamedPart(makeMesh('tank_neck_ring', neckGeo, matIron));
  animGroup.add(neckRing);
  neckGeo.dispose();

  const valveHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.032 * S), L.valveBodyH, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const valveBody = markNamedPart(makeMesh('tank_valve_body', valveHexGeo, matBrass));
  valveBody.position.set(0, L.valveBodyY, 0);
  animGroup.add(valveBody);
  valveHexGeo.dispose();

  // Side Pressure Relief Valve Plug (-X)
  const reliefGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.015 * S, 0.018 * S],
    [0.011 * S, 0.022 * S],
    [0.011 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 12);
  reliefGeo.rotateZ(Math.PI / 2);
  const reliefPlug = markNamedPart(makeMesh('tank_relief_plug', reliefGeo, matBrass));
  reliefPlug.position.set(-0.022 * S, L.valveBodyY, 0);
  animGroup.add(reliefPlug);
  reliefGeo.dispose();

  // Front Threaded Outlet Boss (+Z)
  const outletGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.024 * S],
    [0.021 * S, 0.028 * S],
    [0.021 * S, 0.042 * S],
    [0.014 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  outletGeo.rotateX(Math.PI / 2);
  const outletBoss = markNamedPart(makeMesh('tank_outlet_boss', outletGeo, matBrass));
  outletBoss.position.set(0, L.valveBodyY, 0.018 * S);
  animGroup.add(outletBoss);
  outletGeo.dispose();

  if (!hasRegulatorKit) {
    const dustCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.019 * S), 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const dustCap = markNamedPart(makeMesh('tank_outlet_cap', dustCapGeo, matRubber));
    dustCap.position.set(0, L.valveBodyY, 0.064 * S);
    animGroup.add(dustCap);
    dustCapGeo.dispose();
  }

  // ---- 5. Articulated Rotary Handwheel Valve (Zeroed Rest Pose) ----
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.013 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const valveStem = makeMesh('tank_valve_stem', stemGeo, matBrass);
  valveStem.position.set(0, L.valveBodyY + L.valveBodyH * 0.42, 0);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveWheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.0115 * S, 10, 24);
  wheelRimGeo.rotateX(Math.PI / 2);
  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', wheelRimGeo, matIron));
  valveWheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.020 * S, -0.012 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const wheelHub = makeMesh('valve_wheel_hub', wheelHubGeo, matIron);
  valveWheelPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.013 * S, 0.008 * S],
    [0.011 * S, 0.020 * S],
    [0, 0.022 * S]
  ], 12);
  const capNut = makeMesh('valve_cap_nut', capNutGeo, matWheelCap);
  valveWheelPivot.add(capNut);
  capNutGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const ang = (si / 4) * Math.PI * 2 + Math.PI / 4;
    makeStrutBetween(
      `valve_wheel_spoke_${si + 1}`,
      [Math.sin(ang) * 0.012 * S, 0, Math.cos(ang) * 0.012 * S],
      [Math.sin(ang) * (L.rWheel - 0.004 * S), 0, Math.cos(ang) * (L.rWheel - 0.004 * S)],
      0.0075 * S,
      matIron,
      { embed: 0.005 * S, radialSeg: 8, parent: valveWheelPivot }
    );
  }

  // ---- 6. Optional Safety Collar Guard & Carry Handles ----
  const upperCollarNodes = [neckRing, valveBody, valveWheelPivot];
  if (hasSafetyCollar) {
    const collarGroup = makeGroup('tank_safety_collar_group');
    animGroup.add(collarGroup);

    const guardRingY = L.valveWheelY + 0.022 * S;
    const rGuard = L.rTank * 0.72;
    const guardTopGeo = new THREE.TorusGeometry(rGuard, 0.013 * S, 10, 26);
    guardTopGeo.rotateX(Math.PI / 2);
    const guardTopRing = markNamedPart(makeMesh('collar_guard_ring', guardTopGeo, matIron));
    guardTopRing.position.set(0, guardRingY, 0);
    collarGroup.add(guardTopRing);
    guardTopGeo.dispose();

    // 3 Strut Pillars (rear + left/right) leaving +Z open for regulator visibility
    const pillarAngles = [Math.PI, Math.PI * 0.42, -Math.PI * 0.42];
    for (const [pi, ang] of pillarAngles.entries()) {
      const botR = L.rNeck * 1.24;
      const pBot = [Math.sin(ang) * botR, L.shoulderTopY + 0.010 * S, Math.cos(ang) * botR];
      const pTop = [Math.sin(ang) * rGuard, guardRingY, Math.cos(ang) * rGuard];
      makeStrutBetween(`collar_strut_${pi + 1}`, pBot, pTop, [0.014 * S, 0.012 * S], matIron, {
        embed: 0.012 * S, radialSeg: 10, parent: collarGroup
      });
    }

    // Twin Ergonomic Carry Handles on ±X
    for (const [hi, sx] of [['l', 1], ['r', -1]]) {
      const handleGeo = makeTaperedTube([
        [sx * rGuard, guardRingY - 0.006 * S, -0.044 * S],
        [sx * (rGuard + 0.028 * S), guardRingY - 0.012 * S, -0.032 * S],
        [sx * (rGuard + 0.032 * S), guardRingY - 0.012 * S, 0.032 * S],
        [sx * rGuard, guardRingY - 0.006 * S, 0.044 * S]
      ], 0.0105 * S, 14, 8);
      const handleMesh = makeMesh(`collar_handle_${hi}`, handleGeo, matRubber);
      collarGroup.add(handleMesh);
      handleGeo.dispose();
    }

    // Shoulder Retention Ring Lug (+X side asymmetry)
    const clipLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.006 * S, 2, L.smooth));
    const clipLug = makeMesh('collar_chain_lug', clipLugGeo, matBrass);
    clipLug.position.set(L.rNeck * 1.44, L.shoulderTopY + L.neckRingH * 0.5, 0);
    collarGroup.add(clipLug);
    clipLugGeo.dispose();

    const clipRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
    clipRingGeo.rotateY(Math.PI / 2);
    const clipRing = makeMesh('collar_chain_ring', clipRingGeo, matIron);
    clipRing.position.set(L.rNeck * 1.44 + 0.018 * S, L.shoulderTopY + L.neckRingH * 0.5, 0);
    collarGroup.add(clipRing);
    clipRingGeo.dispose();

    upperCollarNodes.push(collarGroup);
  }

  // ---- 7. Optional Precision Brass Regulator, Twin Gauges & Coiled Hose ----
  let hoseSocketPos = [0, L.valveBodyY, 0.068 * S];
  let hoseSocketRot = [0, 0, 0];

  const matDialTank = makeCanvasDecal('mat_gauge_tank_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Red danger arc
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.15, Math.PI * 0.28);
    ctx2d.stroke();

    // Green safe arc
    ctx2d.strokeStyle = '#16A34A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.72, Math.PI * 1.85);
    ctx2d.stroke();

    // Ticks
    ctx2d.strokeStyle = '#0F172A';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }

    // Needle
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.65) * r * 0.68, cy + Math.sin(-0.65) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0F172A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.48, r * 1.2);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.04,
    emissive: '#B8E8FF', emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#B8E8FF', nightEmissiveIntensity: 0.55
  });

  const matDialFlow = makeCanvasDecal('mat_gauge_flow_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#0F172A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.95);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E2E8F0';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-1.35) * r * 0.66, cy + Math.sin(-1.35) * r * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('L/MIN', cx, cy + r * 0.48, r * 1.2);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.04,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.75 : 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  if (hasRegulatorKit) {
    const regGroup = makeGroup('tank_regulator_group');
    animGroup.add(regGroup);

    // Connecting brass union nut between outlet boss and manifold
    const unionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.022 * S), 0.026 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const unionNut = makeMesh('reg_union_nut', unionGeo, matBrass);
    unionNut.position.set(0, L.valveBodyY, 0.072 * S);
    regGroup.add(unionNut);
    unionGeo.dispose();

    // Central Regulator Manifold Block
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.054 * S, 0.011 * S, 2, L.smooth));
    const manifoldMesh = markNamedPart(makeMesh('reg_manifold_block', manifoldGeo, matBrass));
    manifoldMesh.position.set(0, L.valveBodyY, L.regZ);
    regGroup.add(manifoldMesh);
    manifoldGeo.dispose();

    // Front Knurled Pressure Adjustment Knob (+Z)
    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.015 * S, 0.014 * S],
      [0.024 * S, 0.018 * S],
      [0.024 * S, 0.036 * S],
      [0.018 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 16);
    knobGeo.rotateX(Math.PI / 2);
    const adjustKnob = markNamedPart(makeMesh('reg_adjust_knob', knobGeo, matRubber));
    adjustKnob.position.set(0, L.valveBodyY, L.regZ + 0.022 * S);
    regGroup.add(adjustKnob);
    knobGeo.dispose();

    // Localized Status LED Pill on Manifold Top
    const ledGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const ledMesh = markNamedPart(makeMesh('reg_status_led', ledGeo, matLed, false));
    ledMesh.position.set(0, L.valveBodyY + 0.030 * S, L.regZ + 0.008 * S);
    regGroup.add(ledMesh);
    ledGeo.dispose();

    // Twin Circular Pressure Gauges (Left = Tank BAR, Right = Flow L/MIN)
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCirclePts(L.rGauge, 18), 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const glassGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.004 * S, 18);
    glassGeo.rotateX(Math.PI / 2);

    const gaugeSpecs = [
      { tag: 'l', gx: 0.056 * S, gy: L.valveBodyY + 0.054 * S, dialMat: matDialTank },
      { tag: 'r', gx: -0.056 * S, gy: L.valveBodyY + 0.054 * S, dialMat: matDialFlow }
    ];
    for (const gs of gaugeSpecs) {
      makeStrutBetween(
        `reg_gauge_stem_${gs.tag}`,
        [Math.sign(gs.gx) * 0.024 * S, L.valveBodyY + 0.014 * S, L.regZ],
        [gs.gx, gs.gy - L.rGauge * 0.72, L.regZ],
        0.0085 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: regGroup }
      );

      const bezel = markNamedPart(makeMesh(`reg_gauge_${gs.tag}_bezel`, bezelGeo, matIron));
      bezel.position.set(gs.gx, gs.gy, L.regZ);
      regGroup.add(bezel);

      mountSurfaceDecal(`reg_gauge_${gs.tag}_dial`, bezel, gs.dialMat, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: regGroup
      });

      const lens = makeMesh(`reg_gauge_${gs.tag}_glass`, glassGeo, matGlass, false);
      lens.position.set(gs.gx, gs.gy, L.regZ + 0.0185 * S);
      regGroup.add(lens);
    }
    bezelGeo.dispose();
    glassGeo.dispose();

    // Bottom Brass Hose Barb + Flexible Coiled Oxygen Hose anchored to +X Bumper Clip
    const barbGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0],
      [0.011 * S, -0.036 * S],
      [0, -0.036 * S]
    ], 12);
    const hoseBarb = makeMesh('reg_hose_barb', barbGeo, matBrass);
    hoseBarb.position.set(0.018 * S, L.valveBodyY - 0.022 * S, L.regZ);
    regGroup.add(hoseBarb);
    barbGeo.dispose();

    const clipY = L.bumperHighY;
    const clipX = L.rTank + 0.022 * S;
    const hoseClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.030 * S, 0.006 * S, 2, L.smooth));
    const hoseClip = markNamedPart(makeMesh('reg_hose_clip', hoseClipGeo, matIron));
    hoseClip.position.set(clipX, clipY, 0.010 * S);
    regGroup.add(hoseClip);
    hoseClipGeo.dispose();

    const hosePts = [
      [0.018 * S, L.valveBodyY - 0.048 * S, L.regZ],
      [0.068 * S, L.shoulderTopY - 0.010 * S, L.regZ + 0.018 * S],
      [L.rTank + 0.042 * S, L.shoulderStartY + 0.020 * S, 0.072 * S],
      [clipX + 0.006 * S, clipY + 0.045 * S, 0.024 * S],
      [clipX + 0.002 * S, clipY, 0.010 * S],
      [clipX + 0.012 * S, clipY - 0.095 * S, -0.012 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 24, 10);
    const hoseMesh = markNamedPart(makeMesh('reg_hose_tube', hoseGeo, matHose));
    regGroup.add(hoseMesh);
    hoseGeo.dispose();

    // Hose Nozzle Coupler Tip
    const tipGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.014 * S, -0.028 * S],
      [0, -0.028 * S]
    ], 12);
    const hoseTip = makeMesh('reg_hose_tip', tipGeo, matBrass);
    hoseTip.position.set(clipX + 0.012 * S, clipY - 0.088 * S, -0.012 * S);
    regGroup.add(hoseTip);
    tipGeo.dispose();

    hoseSocketPos = [clipX + 0.012 * S, clipY - 0.116 * S, -0.012 * S];
    hoseSocketRot = [Math.PI / 2, 0, 0];
    upperCollarNodes.push(regGroup);
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_green;
    const lHex = rHex(applied.accentColor, p.led);
    const cHex = rHex(applied.accentColor, p.wheelCap);
    if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.body);
    if (matByName.mat_tank_band) matByName.mat_tank_band.color.set(p.band);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_iron) matByName.mat_tank_iron.color.set(p.iron);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_hose) matByName.mat_tank_hose.color.set(p.hose);
    if (matByName.mat_tank_wheel_cap) matByName.mat_tank_wheel_cap.color.set(cHex);
    if (matByName.mat_tank_led) {
      matByName.mat_tank_led.color.set(lHex);
      setDayEmissive(matByName.mat_tank_led, lHex, 0.20);
      setNightEmissive(matByName.mat_tank_led, lHex, 1.45);
    }
    if (matByName.mat_gauge_flow_dial) {
      setDayEmissive(matByName.mat_gauge_flow_dial, lHex, 0.08);
      setNightEmissive(matByName.mat_gauge_flow_dial, lHex, 0.75);
    }
    if (matByName.mat_gauge_tank_dial) {
      setDayEmissive(matByName.mat_gauge_tank_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_gauge_tank_dial, '#B8E8FF', 0.55);
    }
  });

  // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
  addSocket('hose_port', animGroup, hoseSocketPos, hoseSocketRot, {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.valveWheelY + (hasSafetyCollar ? 0.036 * S : 0.024 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('relief_port', animGroup, [-0.056 * S, L.valveBodyY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider([footBootMesh, tankBodyMesh], {
    name: 'col_tank_cylinder',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperCollarNodes, {
    name: 'col_tank_valve_assembly',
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