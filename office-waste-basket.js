// Asset: office_waste_basket | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_waste_basket',
  name: 'Office Waste Basket',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'office_utility', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'waste_basket', 'trash_bin', 'furniture', 'modern', 'minimalist'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for discarded paper, small props, or liner pickups',
    top_stack: 'Top center of closed lid or rim collar for lightweight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'matte_charcoal', 'nordic_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasPedalLid: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Aluminum Pedal Bin',
      values: { colorway: 'brushed_aluminum', accentColor: '', binHeight: 0.42, hasPedalLid: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Mesh Basket',
      values: { colorway: 'matte_charcoal', accentColor: '', binHeight: 0.34, hasPedalLid: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Nordic Pedal Bin',
      values: { colorway: 'nordic_mint', accentColor: '', binHeight: 0.52, hasPedalLid: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Sensor Charcoal Bin',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', binHeight: 0.44, hasPedalLid: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open-Top Studio Basket',
      values: { colorway: 'nordic_mint', accentColor: '#3FB950', binHeight: 0.48, hasPedalLid: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'adjustable_standing_desk',
    'desktop_monitor_stand',
    'office_filing_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeStrutBetween,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_aluminum', 'matte_charcoal', 'nordic_mint'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.32, 0.54, 0.42);
  const hasPedalLid = options.hasPedalLid !== undefined ? Boolean(options.hasPedalLid) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasPedalLid, openAmount, nightMode, scale: scaleVal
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
    brushed_aluminum: {
      body: '#C4CDD6', metal: '#DCE3EA', rubber: '#2B3038', liner: '#38404B',
      paper: '#F4F1E8', memo: '#DCEAF7', badgeBg: '#2F6FD6', glow: '#00E5FF',
      bodyRough: 0.36, bodyMetal: 0.46
    },
    matte_charcoal: {
      body: '#3C434E', metal: '#B8C4D0', rubber: '#22262C', liner: '#2D333C',
      paper: '#F2EFE6', memo: '#FFE6B8', badgeBg: '#3B8C5A', glow: '#00E5FF',
      bodyRough: 0.52, bodyMetal: 0.14
    },
    nordic_mint: {
      body: '#7FB5A6', metal: '#D4A24C', rubber: '#333A42', liner: '#3E4B49',
      paper: '#F7F3EA', memo: '#FCE3D8', badgeBg: '#2E6F40', glow: '#3FB950',
      bodyRough: 0.46, bodyMetal: 0.06
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseRingH = 0.024 * S;
  const totalBodyH = binHeight * S;
  const rBot = 0.128 * S;
  const rTop = 0.162 * S;
  const wallT = 0.014 * S;
  const rInnerBot = rBot - wallT;
  const rInnerTop = rTop - wallT;
  const innerFloorY = footH + 0.026 * S;
  const rimTopY = footH + totalBodyH;
  const lidDomeH = 0.042 * S;
  const rLid = rTop + 0.006 * S;
  const lidHingeY = rimTopY + 0.008 * S;
  const lidHingeZ = -(rTop + 0.010 * S);
  const pedalY = footH + 0.018 * S;
  const pedalPivotZ = rBot - 0.012 * S;
  const smoothVal = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, footH, baseRingH, totalBodyH, rBot, rTop, wallT,
    rInnerBot, rInnerTop, innerFloorY, rimTopY,
    lidDomeH, rLid, lidHingeY, lidHingeZ, pedalY, pedalPivotZ, smoothVal
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyMetal > 0.3 ? 0.84 : 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.64,
    metalness: 0.04
  });
  const matPaper = makeMat('mat_bin_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.90,
    metalness: 0.0
  });
  const matMemo = makeMat('mat_bin_memo', 'cloth_accent', {
    color: pal.memo,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_bin_sensor_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyMetal > 0.3 ? 0.84 : 0.22
      });
    }
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_paper) matByName.mat_bin_paper.color.set(p.paper);
    if (matByName.mat_bin_memo) matByName.mat_bin_memo.color.set(p.memo);
    if (matByName.mat_bin_sensor_led) {
      matByName.mat_bin_sensor_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_sensor_led, gHex, 0.18);
      setNightEmissive(matByName.mat_bin_sensor_led, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 14);

  const bodyPts = [
    [0, L.footH],
    [L.rBot - 0.008 * S, L.footH],
    [L.rBot, L.footH + 0.010 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.50, L.footH + L.totalBodyH * 0.50],
    [L.rTop, L.rimTopY - 0.012 * S],
    [L.rTop + 0.004 * S, L.rimTopY - 0.003 * S],
    [L.rTop - 0.004 * S, L.rimTopY],
    [L.rInnerTop + 0.002 * S, L.rimTopY],
    [L.rInnerTop, L.rimTopY - 0.012 * S],
    [L.rInnerBot, L.innerFloorY + 0.010 * S],
    [L.rInnerBot - 0.008 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, radSeg);
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const baseRingPts = [
    [0, L.footH - 0.004 * S],
    [L.rBot + 0.005 * S, L.footH - 0.004 * S],
    [L.rBot + 0.008 * S, L.footH + 0.004 * S],
    [L.rBot + 0.007 * S, L.footH + L.baseRingH],
    [L.rBot - 0.004 * S, L.footH + L.baseRingH + 0.004 * S],
    [0, L.footH + L.baseRingH + 0.004 * S]
  ];
  const baseRingGeo = makeLatheProfile(baseRingPts, radSeg);
  const baseRing = markNamedPart(makeMesh('bin_base_ring', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.006 * S, 0.036 * S, 0.006 * S, 1, L.smoothVal);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const footR = L.rBot - 0.028 * S;
    const foot = makeMesh(`bin_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * footR, (L.footH + 0.006 * S) * 0.5, Math.sin(ang) * footR);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const ribH = L.totalBodyH * 0.72;
  const ribMidY = L.footH + L.baseRingH + ribH * 0.5 + 0.022 * S;
  const slopeAng = Math.atan2(L.rTop - L.rBot, L.totalBodyH);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, ribH, 0.012 * S, 0.004 * S, 1, L.smoothVal));
  const ribAngles = [0.42, 0.92, 2.22, 2.72, -2.72, -2.22, -0.92, -0.42];
  for (let i = 0; i < ribAngles.length; i++) {
    const ang = ribAngles[i];
    const rMid = L.rBot + (L.rTop - L.rBot) * ((ribMidY - L.footH) / L.totalBodyH);
    const rib = makeMesh(`bin_flute_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(Math.sin(ang) * (rMid + 0.002 * S), ribMidY, Math.cos(ang) * (rMid + 0.002 * S));
    rib.rotation.order = 'YXZ';
    rib.rotation.y = ang;
    rib.rotation.x = -slopeAng;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.088 * S, 0.007 * S, 2, L.smoothVal));
  const gripY = L.rimTopY - 0.048 * S;
  const rAtGrip = L.rBot + (L.rTop - L.rBot) * ((gripY - L.footH) / L.totalBodyH);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const grip = markNamedPart(makeMesh(`bin_side_grip_${tag}`, gripGeo, matMetal));
    grip.position.set(sgn * (rAtGrip + 0.006 * S), gripY, 0);
    grip.rotation.z = -sgn * slopeAng;
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const linerRingGeo = new THREE.TorusGeometry(L.rInnerTop + 0.002 * S, 0.009 * S, 8, radSeg);
  const linerRing = markNamedPart(makeMesh('bin_inner_liner_rim', linerRingGeo, matLiner));
  linerRing.rotation.x = Math.PI * 0.5;
  linerRing.position.set(0, L.rimTopY - 0.006 * S, 0);
  animGroup.add(linerRing);
  linerRingGeo.dispose();

  const sensorY = L.rimTopY - 0.036 * S;
  const rAtSensor = L.rBot + (L.rTop - L.rBot) * ((sensorY - L.footH) / L.totalBodyH);
  const sensorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.016 * S, 0.006 * S, 2, L.smoothVal));
  const sensorBezel = markNamedPart(makeMesh('bin_sensor_bezel', sensorBezelGeo, matRubber));
  sensorBezel.position.set(0, sensorY, rAtSensor + 0.004 * S);
  sensorBezel.rotation.x = -slopeAng;
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorLedGeo = makeRoundedBox(0.040 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const sensorLed = markNamedPart(makeMesh('bin_sensor_led', sensorLedGeo, matGlow, false));
  sensorLed.position.set(0, sensorY, rAtSensor + 0.011 * S);
  sensorLed.rotation.x = -slopeAng;
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.46);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      ctx2d.save();
      ctx2d.rotate((k * Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.moveTo(-22, -32);
      ctx2d.lineTo(18, -32);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(28, -32);
      ctx2d.lineTo(10, -44);
      ctx2d.lineTo(10, -20);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAPER', w * 0.5, h * 0.78, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('bin_front_recycle_badge', bodyMesh, matRecycleDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearBarY = L.rimTopY - 0.068 * S;
  const rAtRearBar = L.rBot + (L.rTop - L.rBot) * ((rearBarY - L.footH) / L.totalBodyH);
  const rearBarZ = -(rAtRearBar + 0.024 * S);
  const rearBracketGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, L.smoothVal);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const br = makeMesh(`bin_rear_bracket_${tag}`, rearBracketGeo, matMetal);
    br.position.set(sgn * 0.048 * S, rearBarY, -(rAtRearBar + 0.010 * S));
    animGroup.add(br);
  }
  rearBracketGeo.dispose();
  makeStrutBetween(
    'bin_rear_carry_bar',
    [-0.052 * S, rearBarY, rearBarZ],
    [0.052 * S, rearBarY, rearBarZ],
    0.008 * S,
    matMetal,
    { parent: animGroup, embed: 0.006 * S }
  );

  const paperSpecs = [
    { x: -0.036, y: 0.034, z: 0.024, r: 0.036, seed: 11 },
    { x: 0.040, y: 0.038, z: -0.022, r: 0.040, seed: 23 },
    { x: -0.010, y: 0.064, z: -0.028, r: 0.034, seed: 37 },
    { x: 0.018, y: 0.072, z: 0.030, r: 0.032, seed: 51 }
  ];
  for (let i = 0; i < paperSpecs.length; i++) {
    const ps = paperSpecs[i];
    const blobGeo = makeFaceted(makeSmoothBlob(ps.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.4, scaleX: 1.08, scaleY: 0.90, scaleZ: 0.96, seed: ps.seed
    }));
    const ball = makeMesh(`bin_paper_ball_${i + 1}`, blobGeo, matPaper);
    ball.position.set(ps.x * S, L.innerFloorY + ps.y * S, ps.z * S);
    ball.rotation.set((rand() - 0.5) * 0.8, rand() * Math.PI, (rand() - 0.5) * 0.8);
    animGroup.add(ball);
    blobGeo.dispose();
  }

  const memoGeo = makeRoundedBox(0.088 * S, 0.005 * S, 0.064 * S, 0.002 * S, 1, 2.4);
  const memo1 = makeMesh('bin_memo_sheet_1', memoGeo, matMemo);
  memo1.position.set(-0.024 * S, L.innerFloorY + 0.092 * S, 0.016 * S);
  memo1.rotation.set(0.55, 0.42, -0.35);
  const memo2 = makeMesh('bin_memo_sheet_2', memoGeo, matPaper);
  memo2.position.set(0.028 * S, L.innerFloorY + 0.098 * S, -0.012 * S);
  memo2.rotation.set(-0.48, -0.62, 0.42);
  animGroup.add(memo1, memo2);
  memoGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const kn = makeMesh(`bin_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.position.set(sgn * 0.026 * S, 0, 0.010 * S);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rTop, 0.010 * S, 8, radSeg);
  const collarRing = markNamedPart(makeMesh('bin_lid_collar', collarRingGeo, matMetal));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, -0.004 * S, -L.lidHingeZ);
  lidOffset.add(collarRing);
  collarRingGeo.dispose();

  if (hasPedalLid) {
    const lidPts = [
      [0, 0.002 * S],
      [L.rLid - 0.012 * S, 0.002 * S],
      [L.rLid, 0.006 * S],
      [L.rLid, 0.018 * S],
      [L.rLid * 0.86, L.lidDomeH * 0.72],
      [L.rLid * 0.48, L.lidDomeH * 0.96],
      [0, L.lidDomeH]
    ];
    const lidGeo = makeLatheProfile(lidPts, radSeg);
    const lidMesh = markNamedPart(makeMesh('bin_lid_dome', lidGeo, matBody));
    lidMesh.position.set(0, 0, -L.lidHingeZ);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const lidTrimGeo = new THREE.TorusGeometry(L.rLid * 0.54, 0.005 * S, 6, radSeg);
    const lidTrim = makeMesh('bin_lid_trim_ring', lidTrimGeo, matMetal);
    lidTrim.rotation.x = Math.PI * 0.5;
    lidTrim.position.set(0, L.lidDomeH * 0.92, -L.lidHingeZ);
    lidOffset.add(lidTrim);
    lidTrimGeo.dispose();

    const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, L.smoothVal));
    const liftTab = makeMesh('bin_lid_lift_tab', liftTabGeo, matMetal);
    liftTab.position.set(0, 0.010 * S, -L.lidHingeZ + L.rLid + 0.005 * S);
    lidOffset.add(liftTab);
    liftTabGeo.dispose();

    const hingeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, L.smoothVal));
    const hingeHousing = markNamedPart(makeMesh('bin_hinge_housing', hingeHousingGeo, matRubber));
    hingeHousing.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hingeHousing);
    hingeHousingGeo.dispose();

    makeStrutBetween(
      'bin_pedal_linkage_rod',
      [0, L.footH + 0.024 * S, -(L.rBot + 0.010 * S)],
      [0, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.004 * S],
      0.006 * S,
      matMetal,
      { parent: animGroup, embed: 0.008 * S }
    );

    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalY, L.pedalPivotZ], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 22] },
      defaultOpenRatio: openAmount
    }));
    const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.32, 0, 0] });

    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, L.smoothVal));
    const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matMetal);
    pedalArm.position.set(0, 0, 0.024 * S);
    pedalOffset.add(pedalArm);
    pedalArmGeo.dispose();

    const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, L.smoothVal));
    const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
    pedalPad.position.set(0, 0.004 * S, 0.052 * S);
    pedalOffset.add(pedalPad);
    pedalPadGeo.dispose();

    const treadGeo = makeRoundedBox(0.072 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    for (let t = -1; t <= 1; t++) {
      const tread = makeMesh(`bin_pedal_tread_${t + 2}`, treadGeo, matMetal);
      tread.position.set(0, 0.013 * S, 0.052 * S + t * 0.011 * S);
      pedalOffset.add(tread);
    }
    treadGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.totalBodyH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hasPedalLid ? L.lidDomeH : 0.006 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_waste_basket_body',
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