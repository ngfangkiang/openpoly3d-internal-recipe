// Asset: wet_floor_caution_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Folding A-frame caution sign with cut-through carry handles, dual-sided 512px warning graphics,
// articulated fold-stop scissor stays, anti-slip rubber boots, and optional clip-on strobe beacon.

export const meta = {
  id: 'wet_floor_caution_sign',
  name: 'Wet Floor Caution Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'foldable_prop', 'customizable_colorway'],
  sceneTags: ['sign', 'caution', 'wet_floor', 'safety', 'hazard', 'janitorial', 'interior', 'commercial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex ridge or beacon crown for attaching status indicators or hanging tags',
    front_entry: 'Front floor clearance point in front of the primary warning face'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hazard_orange', 'clean_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.88,
      step: 0.02
    },
    spreadAngle: {
      type: 'number',
      group: 'proportion',
      default: 18,
      min: 12,
      max: 26,
      step: 2
    },
    hasWarningBeacon: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Safety Yellow',
      values: { colorway: 'safety_yellow', accentColor: '', signHeight: 0.72, spreadAngle: 18, hasWarningBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folding Sign',
      values: { colorway: 'safety_yellow', accentColor: '', signHeight: 0.58, spreadAngle: 12, hasWarningBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Heavy-Duty Hazard Sign',
      values: { colorway: 'hazard_orange', accentColor: '', signHeight: 0.88, spreadAngle: 22, hasWarningBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Strobe Sign',
      values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', signHeight: 0.76, spreadAngle: 20, hasWarningBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean-Teal A-Frame',
      values: { colorway: 'clean_teal', accentColor: '#00E5FF', signHeight: 0.66, spreadAngle: 26, hasWarningBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'retractable_belt_stanchion',
    'construction_sawhorse_barricade',
    'janitor_mop_bucket_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hazard_orange', 'clean_teal'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 0.58, 0.88, 0.72);
  const spreadAngle = clamp(options.spreadAngle, 12, 26, 18);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, spreadAngle, hasWarningBeacon, nightMode, scale: scaleVal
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
    safety_yellow: { body: '#F4C424', trim: '#2B3038', metal: '#B8C4D0', glow: '#FF9E2C', dome: '#FFB43B', decalBg: '#F6CB38' },
    hazard_orange: { body: '#EB6B24', trim: '#262B33', metal: '#A9B6C4', glow: '#FF5E2B', dome: '#FF7C38', decalBg: '#F07A34' },
    clean_teal:    { body: '#2E9CA6', trim: '#2A343E', metal: '#C4D0DC', glow: '#00E5FF', dome: '#5CE6FF', decalBg: '#39AAB4' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpreadRad = (spreadAngle * Math.PI) / 180;
  const panelLen = signHeight * S;
  const topW = 0.25 * S;
  const botW = 0.34 * S;
  const boardThick = 0.022 * S;
  const footH = 0.034 * S;
  const footW = 0.064 * S;
  const footD = 0.056 * S;
  const apexY = panelLen * Math.cos(halfSpreadRad) + footH * 0.55;
  const footSpreadZ = panelLen * Math.sin(halfSpreadRad);
  const rHingeKnuckle = 0.018 * S;
  const rHingePin = 0.0085 * S;
  const handleW = topW * 0.46;
  const handleTopY = panelLen * 0.055;
  const handleBotY = panelLen * 0.145;
  const stayFrac = 0.54;
  const stayY = apexY - panelLen * stayFrac * Math.cos(halfSpreadRad);
  const stayZ = panelLen * stayFrac * Math.sin(halfSpreadRad);
  const stayHalfW = (topW * 0.5 + (botW * 0.5 - topW * 0.5) * stayFrac) - 0.012 * S;
  const rStay = 0.0065 * S;
  const rRivet = 0.011 * S;
  const beaconBaseH = 0.036 * S;
  const beaconCoreH = 0.044 * S;
  const rBeaconBase = 0.042 * S;
  const rBeaconDome = 0.036 * S;
  const rBeaconCore = 0.016 * S;
  const beaconTopY = apexY + rHingeKnuckle + beaconBaseH + 0.068 * S;
  const apexTopY = apexY + rHingeKnuckle + 0.006 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, halfSpreadRad, panelLen, topW, botW, boardThick,
    footH, footW, footD, apexY, footSpreadZ,
    rHingeKnuckle, rHingePin, handleW, handleTopY, handleBotY,
    stayFrac, stayY, stayZ, stayHalfW, rStay, rRivet,
    beaconBaseH, beaconCoreH, rBeaconBase, rBeaconDome, rBeaconCore,
    beaconTopY, apexTopY, smoothness
  });

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matMetal = makeMat('mat_sign_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_sign_reflector', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDome = makeMat('mat_beacon_dome', 'glass_clear', {
    color: pal.dome, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.60, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_metal) matByName.mat_sign_metal.color.set(p.metal);
    if (matByName.mat_beacon_dome) matByName.mat_beacon_dome.color.set(p.dome);
    if (matByName.mat_sign_reflector) {
      matByName.mat_sign_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_sign_reflector, gHex, 0.14);
      setNightEmissive(matByName.mat_sign_reflector, gHex, 1.45);
    }
  });

  const drawCautionGraphic = (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(24, 24, w - 48, 84);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, 68, w - 80);

    const triTopY = 132;
    const triBotY = 342;
    const triHalfW = 128;
    ctx2d.fillStyle = '#E53935';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, triTopY);
    ctx2d.lineTo(w * 0.5 + triHalfW, triBotY);
    ctx2d.lineTo(w * 0.5 - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, triTopY + 34);
    ctx2d.lineTo(w * 0.5 + triHalfW - 30, triBotY - 18);
    ctx2d.lineTo(w * 0.5 - triHalfW + 30, triBotY - 18);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#181B20';
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 16, 206, 15, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 6, 224);
    ctx2d.lineTo(w * 0.5 - 12, 268);
    ctx2d.stroke();

    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 1, 236);
    ctx2d.lineTo(w * 0.5 - 38, 224);
    ctx2d.moveTo(w * 0.5 - 1, 236);
    ctx2d.lineTo(w * 0.5 + 32, 254);
    ctx2d.stroke();

    ctx2d.lineWidth = 13;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 12, 268);
    ctx2d.lineTo(w * 0.5 + 28, 286);
    ctx2d.lineTo(w * 0.5 + 48, 306);
    ctx2d.moveTo(w * 0.5 - 12, 268);
    ctx2d.lineTo(w * 0.5 - 42, 302);
    ctx2d.stroke();

    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 66, 314);
    ctx2d.quadraticCurveTo(w * 0.5 - 30, 306, w * 0.5, 314);
    ctx2d.quadraticCurveTo(w * 0.5 + 30, 322, w * 0.5 + 66, 314);
    ctx2d.stroke();

    ctx2d.fillStyle = '#181B20';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.5, 404, w - 76);

    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(46, 440, w - 92, 6);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SLIPPERY WHEN WET', w * 0.5, 468, w - 84);
  };

  const matCautionDecal = makeCanvasDecal('mat_sign_caution_decal', drawCautionGraphic, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.04, transparent: false
  });

  const boardPts = [
    [-L.topW * 0.5, 0],
    [-L.botW * 0.5, -L.panelLen],
    [L.botW * 0.5, -L.panelLen],
    [L.topW * 0.5, 0]
  ];
  const handleHole = [
    [-L.handleW * 0.5, -L.handleTopY],
    [L.handleW * 0.5, -L.handleTopY],
    [L.handleW * 0.5, -L.handleBotY],
    [-L.handleW * 0.5, -L.handleBotY]
  ];
  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, L.boardThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, holes: [handleHole]
  }));
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.008 * S, 2, L.smoothness));
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.94, 0.016 * S, L.boardThick + 0.008 * S, 0.005 * S, 1, 2.4));
  const botBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.botW * 0.72, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const reflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.panelLen * 0.16, 0.008 * S, 0.003 * S, 1, 2.6));

  const frontPivot = mountPivotAtLocal('front_panel_pivot', animGroup, [0, L.apexY, 0]);
  const frontOffset = makeOffsetGroup(frontPivot, 'front_panel_offset', { rot: [-L.halfSpreadRad, 0, 0] });

  const frontBoard = markNamedPart(makeMesh('sign_front_board', boardGeo, matBody));
  frontOffset.add(frontBoard);

  const frontGrip = makeMesh('sign_handle_grip_f', gripGeo, matTrim);
  frontGrip.position.set(0, -L.handleTopY + 0.006 * S, 0);
  frontOffset.add(frontGrip);

  const frontBumper = makeMesh('sign_front_bumper_bot', botBumperGeo, matTrim);
  frontBumper.position.set(0, -L.panelLen * 0.94, L.boardThick * 0.5 + 0.004 * S);
  frontOffset.add(frontBumper);

  const decalW = L.topW * 0.80;
  const decalH = L.panelLen * 0.66;
  mountSurfaceDecal('sign_front_decal', frontBoard, matCautionDecal, [decalW, decalH], {
    face: '+z',
    offsetUV: [0, -L.panelLen * 0.055],
    surfaceOffset: 0.0045 * S,
    parent: frontOffset
  });

  const rearPivot = markNamedPart(mountPivotAtLocal('rear_panel_pivot', animGroup, [0, L.apexY, 0], {
    role: 'fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 12] },
    defaultOpenRatio: 0
  }));
  const rearOffset = makeOffsetGroup(rearPivot, 'rear_panel_offset', { rot: [L.halfSpreadRad, 0, 0] });

  const rearBoard = markNamedPart(makeMesh('sign_rear_board', boardGeo, matBody));
  rearOffset.add(rearBoard);

  const rearGrip = makeMesh('sign_handle_grip_r', gripGeo, matTrim);
  rearGrip.position.set(0, -L.handleTopY + 0.006 * S, 0);
  rearOffset.add(rearGrip);

  const rearBumper = makeMesh('sign_rear_bumper_bot', botBumperGeo, matTrim);
  rearBumper.position.set(0, -L.panelLen * 0.94, -(L.boardThick * 0.5 + 0.004 * S));
  rearOffset.add(rearBumper);

  mountSurfaceDecal('sign_rear_decal', rearBoard, matCautionDecal, [decalW, decalH], {
    face: '-z',
    offsetUV: [0, -L.panelLen * 0.055],
    surfaceOffset: 0.0045 * S,
    parent: rearOffset
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footX = sx * (L.botW * 0.5 - L.footW * 0.42);
    const reflX = sx * (L.topW * 0.5 + (L.botW * 0.5 - L.topW * 0.5) * 0.82 - 0.022 * S);

    const footF = markNamedPart(makeMesh(`sign_foot_f${tag}`, footGeo, matTrim));
    footF.position.set(footX, -L.panelLen, 0);
    footF.rotation.x = L.halfSpreadRad;
    frontOffset.add(footF);

    const footR = markNamedPart(makeMesh(`sign_foot_r${tag}`, footGeo, matTrim));
    footR.position.set(footX, -L.panelLen, 0);
    footR.rotation.x = -L.halfSpreadRad;
    rearOffset.add(footR);

    const reflF = makeMesh(`sign_reflector_f${tag}`, reflGeo, matGlow, false);
    reflF.position.set(reflX, -L.panelLen * 0.80, L.boardThick * 0.5 + 0.003 * S);
    frontOffset.add(reflF);

    const reflR = makeMesh(`sign_reflector_r${tag}`, reflGeo, matGlow, false);
    reflR.position.set(reflX, -L.panelLen * 0.80, -(L.boardThick * 0.5 + 0.003 * S));
    rearOffset.add(reflR);
  }
  boardGeo.dispose(); footGeo.dispose(); gripGeo.dispose(); botBumperGeo.dispose(); reflGeo.dispose();

  const knuckleSeg = lodSeg(14, 10);
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rHingeKnuckle * 0.85, -0.024 * S], [L.rHingeKnuckle, -0.020 * S],
    [L.rHingeKnuckle, 0.020 * S], [L.rHingeKnuckle * 0.85, 0.024 * S], [0, 0.024 * S]
  ], knuckleSeg);
  knuckleGeo.rotateZ(-Math.PI * 0.5);

  for (const [kName, kx] of [['sign_hinge_knuckle_l', L.topW * 0.34], ['sign_hinge_knuckle_c', 0], ['sign_hinge_knuckle_r', -L.topW * 0.34]]) {
    const kn = markNamedPart(makeMesh(kName, knuckleGeo, matBody));
    kn.position.set(kx, L.apexY, 0);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinHalfL = L.topW * 0.5 + 0.012 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinHalfL], [L.rHingePin, -pinHalfL], [L.rHingePin, pinHalfL], [0, pinHalfL]
  ], lodSeg(12, 8));
  pinGeo.rotateZ(-Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('sign_hinge_pin', pinGeo, matMetal));
  hingePin.position.set(0, L.apexY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rHingePin * 1.45, -0.006 * S], [L.rHingePin * 1.35, 0.005 * S], [0, 0.008 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`sign_hinge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (pinHalfL + 0.002 * S), L.apexY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pFront = [sx * L.stayHalfW, L.stayY, L.stayZ];
    const pRear = [sx * L.stayHalfW, L.stayY, -L.stayZ];
    const pMid = [sx * (L.stayHalfW + 0.004 * S), L.stayY + 0.022 * S, 0];

    makeStrutBetween(`sign_stay_front_${tag}`, pFront, pMid, L.rStay, matMetal, { embedA: 0.014 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`sign_stay_rear_${tag}`, pRear, pMid, L.rStay, matMetal, { embedA: 0.014 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup });

    const rivet = makeMesh(`sign_stay_rivet_${tag}`, rivetGeo, matTrim);
    rivet.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  if (hasWarningBeacon) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.beaconBaseH, 0.068 * S, 0.009 * S, 2, L.smoothness));
    const clampMesh = markNamedPart(makeMesh('beacon_clamp_base', clampGeo, matTrim));
    clampMesh.position.set(0, L.apexY + L.rHingeKnuckle * 0.5 + L.beaconBaseH * 0.45, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.018 * S, 8);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`beacon_clamp_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
      bolt.position.set(sx * 0.028 * S, L.apexY + L.rHingeKnuckle * 0.4, 0.035 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const bezelY = L.apexY + L.rHingeKnuckle * 0.5 + L.beaconBaseH * 0.90;
    const bezelGeo = makeLatheProfile([
      [0, 0], [L.rBeaconBase, 0], [L.rBeaconBase, 0.012 * S], [L.rBeaconBase * 0.92, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(18, 12));
    const bezelMesh = markNamedPart(makeMesh('beacon_bezel_ring', bezelGeo, matMetal));
    bezelMesh.position.set(0, bezelY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bezelY + 0.016 * S + L.beaconCoreH * 0.5, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 48, spinAxis: 'y' }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeaconCore, 0)));
    coreGeo.scale(1.0, 1.35, 1.0);
    const coreMesh = markNamedPart(makeMesh('beacon_led_core', coreGeo, matGlow, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconDome, 0],
      [L.rBeaconDome * 0.96, 0.022 * S],
      [L.rBeaconDome * 0.88, 0.044 * S],
      [L.rBeaconDome * 0.62, 0.060 * S],
      [L.rBeaconDome * 0.25, 0.068 * S],
      [0, 0.070 * S]
    ], lodSeg(20, 12));
    const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matDome, false));
    domeMesh.position.set(0, bezelY + 0.014 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, hasWarningBeacon ? L.beaconTopY : L.apexTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.footSpreadZ + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sign_body',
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