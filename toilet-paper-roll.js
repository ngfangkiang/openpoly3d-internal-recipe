// Asset: toilet_paper_roll | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
export const meta = {
  id: 'toilet_paper_roll',
  name: 'Stylized Toilet Paper Roll',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['bathroom_fixture', 'spinning_roll', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['bathroom', 'toilet_paper', 'roll', 'dispenser', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cover deck for resting a small phone, candle, or diffuser',
    interior_socket: 'Front plinth tray for small bathroom accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_walnut',
      options: ['spa_walnut', 'nordic_chrome', 'pastel_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.72,
      max: 1.25,
      step: 0.05
    },
    hasSpareRoll: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spa Walnut Dispenser',
      values: { colorway: 'spa_walnut', accentColor: '', rollThickness: 1.0, hasSpareRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Nordic Single',
      values: { colorway: 'nordic_chrome', accentColor: '', rollThickness: 0.75, hasSpareRoll: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Pastel Twin',
      values: { colorway: 'pastel_ceramic', accentColor: '', rollThickness: 1.25, hasSpareRoll: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Sensor Spa',
      values: { colorway: 'spa_walnut', accentColor: '#FF9E2C', rollThickness: 0.95, hasSpareRoll: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Ceramic Single',
      values: { colorway: 'pastel_ceramic', accentColor: '#00E5FF', rollThickness: 1.15, hasSpareRoll: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'wooden_bath_stool',
    'wall_mounted_towel_rack',
    'bamboo_laundry_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_walnut', 'nordic_chrome', 'pastel_ceramic'], 'spa_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollThickness = clamp(options.rollThickness, 0.72, 1.25, 1.0);
  const hasSpareRoll = options.hasSpareRoll !== undefined ? Boolean(options.hasSpareRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollThickness, hasSpareRoll, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    spa_walnut: {
      paper: '#F7F3EA', core: '#9C734B', body: '#7D512D', metal: '#D4A24C',
      trim: '#3B322C', band: '#5C8D73', glow: '#FF9E2C'
    },
    nordic_chrome: {
      paper: '#F4F7FA', core: '#A6835E', body: '#DCE3EC', metal: '#B8C4D0',
      trim: '#39424E', band: '#2F6FD6', glow: '#00E5FF'
    },
    pastel_ceramic: {
      paper: '#FFF6EE', core: '#B0855B', body: '#E8D5C8', metal: '#DFB06B',
      trim: '#5A4A44', band: '#E07A86', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rollW = 0.20 * S;
  const rCoreInner = 0.029 * S;
  const rCoreOuter = 0.036 * S;
  const rRollOuter = (0.058 + 0.044 * rollThickness) * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.26 * S;
  const plinthW = rollW + 0.12 * S;
  const armX = rollW * 0.5 + 0.026 * S;
  const armThick = 0.020 * S;
  const rollY = plinthH + rRollOuter + 0.115 * S;
  const rollZ = 0.014 * S;
  const backZ = rollZ - rRollOuter - 0.040 * S;
  const backW = rollW + 0.095 * S;
  const backThick = 0.036 * S;
  const lidHingeY = rollY + rRollOuter + 0.034 * S;
  const backH = lidHingeY - plinthH + 0.012 * S;
  const coverDepth = (rollZ - backZ) + rRollOuter * 0.84;
  const spareX = -(armX + armThick * 0.5 + rRollOuter + 0.034 * S);
  const spareTrayW = rRollOuter * 2.0 + 0.088 * S;
  const spareTrayH = 0.036 * S;
  const spareTrayD = 0.236 * S;

  const L = strictLayout({
    S, rollW, rCoreInner, rCoreOuter, rRollOuter,
    plinthH, plinthD, plinthW, armX, armThick,
    rollY, rollZ, backZ, backW, backThick, lidHingeY, backH, coverDepth,
    spareX, spareTrayW, spareTrayH, spareTrayD
  });

  const matPaper = makeMat('mat_tp_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matCore = makeMat('mat_tp_core', 'wood_natural', {
    color: pal.core, roughness: 0.90, metalness: 0.0, microKind: 'cork', normalScale: 0.45
  });
  const matBody = makeMat('mat_tp_body', 'wood_natural', {
    color: pal.body, roughness: colorway === 'spa_walnut' ? 0.68 : 0.42, metalness: 0.04
  });
  const matMetal = makeMat('mat_tp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_tp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
  });
  const matBand = makeMat('mat_tp_band', 'cloth_accent', {
    color: pal.band, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_tp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tp_paper) matByName.mat_tp_paper.color.set(p.paper);
    if (matByName.mat_tp_core) matByName.mat_tp_core.color.set(p.core);
    if (matByName.mat_tp_body) {
      matByName.mat_tp_body.color.set(p.body);
      matByName.mat_tp_body.roughness = applied.colorway === 'spa_walnut' ? 0.68 : 0.42;
    }
    if (matByName.mat_tp_metal) matByName.mat_tp_metal.color.set(p.metal);
    if (matByName.mat_tp_trim) matByName.mat_tp_trim.color.set(p.trim);
    if (matByName.mat_tp_band) matByName.mat_tp_band.color.set(p.band);
    if (matByName.mat_tp_glow) {
      matByName.mat_tp_glow.color.set(g);
      setDayEmissive(matByName.mat_tp_glow, g, 0.16);
      setNightEmissive(matByName.mat_tp_glow, g, 1.45);
    }
  });

  const plinth = markNamedPart(makeMesh(
    'plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, roleProfile.smoothness),
    matBody
  ));
  plinth.position.set(0, L.plinthH * 0.5 + 0.008 * S, 0);
  animGroup.add(plinth);

  const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sensorBezel = markNamedPart(makeMesh(
    'plinth_sensor_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
    matMetal
  ));
  mountOnBounds(sensorBezel, plinth, '+z', 0.006 * S, [0, 0, 0], animGroup);

  const sensorLed = makeMesh(
    'plinth_sensor_led',
    makeRoundedBox(0.064 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  mountOnBounds(sensorLed, sensorBezel, '+z', 0.002 * S, [0, 0, 0], animGroup);

  const backCol = markNamedPart(makeMesh(
    'back_column',
    makeRoundedBox(L.backW, L.backH, L.backThick, 0.012 * S, 2, roleProfile.smoothness),
    matBody
  ));
  backCol.position.set(0, L.plinthH + L.backH * 0.5 - 0.004 * S, L.backZ);
  animGroup.add(backCol);

  const rearPanel = makeMesh(
    'back_rear_recess',
    makeRecessedPanel(L.backW * 0.72, L.backH * 0.68, 0.018 * S, 0.016 * S, 0.010 * S, 0.004 * S),
    matTrim
  );
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.plinthH + L.backH * 0.52, L.backZ - L.backThick * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rivet = makeMesh(`back_rivet_${tag}`, rivetGeo, matMetal);
    rivet.position.set(sx * (L.backW * 0.40), L.lidHingeY - 0.024 * S, L.backZ - L.backThick * 0.5 - 0.002 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const armSpanZ = (L.rollZ + 0.016 * S) - (L.backZ - 0.006 * S);
  const armPts = [
    [0, -0.022 * S],
    [armSpanZ, -0.016 * S],
    [armSpanZ + 0.014 * S, 0],
    [armSpanZ, 0.018 * S],
    [0, 0.028 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armThick, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.017 * S, 0.008 * S], [0.013 * S, 0.018 * S], [0, 0.022 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`support_arm_${tag}`, armGeo, matMetal));
    arm.position.set(sx * L.armX, L.rollY, L.backZ - 0.006 * S);
    animGroup.add(arm);

    const finial = makeMesh(`spindle_finial_${tag}`, finialGeo, matMetal);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.armX + L.armThick * 0.5 - 0.002 * S), L.rollY, L.rollZ);
    animGroup.add(finial);
  }
  armGeo.dispose();
  finialGeo.dispose();

  makeStrutBetween(
    'spindle_axle',
    [-L.armX, L.rollY, L.rollZ],
    [L.armX, L.rollY, L.rollZ],
    0.011 * S,
    matMetal,
    { parent: animGroup, embed: 0.010 * S, radialSeg: 12 }
  );

  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollY, L.rollZ], {
    role: 'roll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const hw = L.rollW * 0.5;
  const rIn = L.rCoreOuter - 0.002 * S;
  const rOut = L.rRollOuter;
  const bev = 0.012 * S;
  const paperRollGeo = makeLatheProfile([
    [rIn, -hw],
    [rOut - bev, -hw],
    [rOut, -hw + bev],
    [rOut + 0.003 * S, 0],
    [rOut, hw - bev],
    [rOut - bev, hw],
    [rIn, hw],
    [rIn, -hw]
  ], 24);
  const paperRollMesh = markNamedPart(makeMesh('tp_roll_body', paperRollGeo, matPaper));
  paperRollMesh.rotation.z = -Math.PI * 0.5;
  rollPivot.add(paperRollMesh);
  paperRollGeo.dispose();

  const coreHw = hw + 0.003 * S;
  const coreGeo = makeLatheProfile([
    [L.rCoreInner, -coreHw],
    [L.rCoreOuter, -coreHw],
    [L.rCoreOuter, coreHw],
    [L.rCoreInner, coreHw],
    [L.rCoreInner, -coreHw]
  ], 18);
  const coreMesh = markNamedPart(makeMesh('tp_roll_core', coreGeo, matCore));
  coreMesh.rotation.z = -Math.PI * 0.5;
  rollPivot.add(coreMesh);
  coreGeo.dispose();

  const rPly1 = L.rCoreOuter + (L.rRollOuter - L.rCoreOuter) * 0.36;
  const rPly2 = L.rCoreOuter + (L.rRollOuter - L.rCoreOuter) * 0.68;
  const plyGeo1 = new THREE.TorusGeometry(rPly1, 0.0018 * S, 6, 20);
  const plyGeo2 = new THREE.TorusGeometry(rPly2, 0.0018 * S, 6, 22);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ring1 = makeMesh(`tp_roll_ply_${tag}_1`, plyGeo1, matPaper, false);
    ring1.rotation.y = Math.PI * 0.5;
    ring1.position.set(sx * (hw - 0.0005 * S), 0, 0);
    const ring2 = makeMesh(`tp_roll_ply_${tag}_2`, plyGeo2, matPaper, false);
    ring2.rotation.y = Math.PI * 0.5;
    ring2.position.set(sx * (hw - 0.0005 * S), 0, 0);
    rollPivot.add(ring1, ring2);
  }
  plyGeo1.dispose();
  plyGeo2.dispose();

  const tailLen = L.rollY - L.plinthH - 0.032 * S;
  const tailGeo = makeSubdividedSheet(L.rollW * 0.96, tailLen, 0.0045 * S, {
    segX: 8, segY: 12,
    topWidthRatio: 1.0, bottomWidthRatio: 0.98,
    curveZ: 0.015 * S, slopeZ: 0.010 * S,
    pleatAmp: 0.0018 * S, pleatCount: 2,
    centered: false
  });
  const tailMesh = markNamedPart(makeMesh('tp_sheet_tail', tailGeo, matPaper));
  tailMesh.position.set(0, L.rollY + 0.008 * S, L.rollZ + L.rRollOuter - 0.004 * S);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const matQuiltDecal = makeCanvasDecal('mat_tp_quilt_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(170, 162, 148, 0.42)';
    ctx2d.lineWidth = 3;
    const step = 44;
    for (let y = -h; y < h * 2; y += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y + w);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w, y);
      ctx2d.lineTo(0, y + w);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(140, 132, 120, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 10]);
    for (const py of [h * 0.34, h * 0.68]) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, py);
      ctx2d.lineTo(w - 14, py);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(155, 148, 136, 0.35)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOFT PLY', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('tp_sheet_quilt_decal', tailMesh, matQuiltDecal, [L.rollW * 0.88, tailLen * 0.86], {
    face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.backZ + 0.012 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeBarrelGeo = makeLatheProfile([[0, -L.backW * 0.38], [0.011 * S, -L.backW * 0.38], [0.011 * S, L.backW * 0.38], [0, L.backW * 0.38]], 12);
  const hingeBarrel = makeMesh('cover_hinge_barrel', hingeBarrelGeo, matMetal);
  hingeBarrel.rotation.z = -Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cover_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.backW * 0.30), -0.008 * S, -0.008 * S);
    animGroup.add(knuckle);
    knuckle.position.set(sx * (L.backW * 0.30), L.lidHingeY - 0.008 * S, L.backZ + 0.004 * S);
  }
  knuckleGeo.dispose();

  const coverW = L.rollW + 0.056 * S;
  const coverTop = markNamedPart(makeMesh(
    'cover_hood_top',
    bakeConvexEdgeHighlight(makeRoundedBox(coverW, 0.016 * S, L.coverDepth, 0.006 * S, 2, 2.5)),
    matMetal
  ));
  coverTop.position.set(0, 0.006 * S, L.coverDepth * 0.5);
  lidOffset.add(coverTop);

  const tearLip = makeMesh(
    'cover_tear_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(coverW - 0.008 * S, 0.012 * S, 0.036 * S, 0.004 * S, 2, 2.5)),
    matMetal
  );
  tearLip.position.set(0, -0.004 * S, L.coverDepth + 0.012 * S);
  tearLip.rotation.x = 0.42;
  lidOffset.add(tearLip);

  const pullTab = makeMesh(
    'cover_pull_tab',
    makeRoundedBox(0.052 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5),
    matBody
  );
  pullTab.position.set(0, 0.014 * S, L.coverDepth - 0.024 * S);
  lidOffset.add(pullTab);

  if (hasSpareRoll) {
    const spareTray = markNamedPart(makeMesh(
      'spare_tray_base',
      makeRoundedBox(L.spareTrayW, L.spareTrayH, L.spareTrayD, 0.012 * S, 2, roleProfile.smoothness),
      matBody
    ));
    spareTray.position.set(L.spareX + 0.018 * S, L.spareTrayH * 0.5 + 0.008 * S, 0);
    animGroup.add(spareTray);

    const dowelH = L.rollW + 0.055 * S;
    const dowelGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.014 * S, 0.018 * S], [0.012 * S, dowelH], [0, dowelH]
    ], 14);
    const dowel = makeMesh('spare_dowel_post', dowelGeo, matMetal);
    dowel.position.set(L.spareX, L.spareTrayH + 0.002 * S, 0);
    animGroup.add(dowel);
    dowelGeo.dispose();

    const dowelCap = makeMesh('spare_dowel_cap', new THREE.SphereGeometry(0.018 * S, 12, 8), matMetal);
    dowelCap.position.set(L.spareX, L.spareTrayH + dowelH + 0.006 * S, 0);
    animGroup.add(dowelCap);

    const spareY = L.spareTrayH + 0.008 * S + hw;
    const spareGeo = makeLatheProfile([
      [rIn, -hw],
      [rOut - bev, -hw],
      [rOut, -hw + bev],
      [rOut + 0.003 * S, 0],
      [rOut, hw - bev],
      [rOut - bev, hw],
      [rIn, hw],
      [rIn, -hw]
    ], 22);
    const spareRoll = markNamedPart(makeMesh('spare_roll_body', spareGeo, matPaper));
    spareRoll.position.set(L.spareX, spareY, 0);
    animGroup.add(spareRoll);
    spareGeo.dispose();

    const spareCoreGeo = makeLatheProfile([
      [L.rCoreInner, -coreHw],
      [L.rCoreOuter, -coreHw],
      [L.rCoreOuter, coreHw],
      [L.rCoreInner, coreHw],
      [L.rCoreInner, -coreHw]
    ], 16);
    const spareCore = makeMesh('spare_roll_core', spareCoreGeo, matCore);
    spareCore.position.set(L.spareX, spareY, 0);
    animGroup.add(spareCore);
    spareCoreGeo.dispose();

    const bandGeo = makeLatheProfile([
      [rOut + 0.001 * S, -0.028 * S],
      [rOut + 0.006 * S, -0.026 * S],
      [rOut + 0.006 * S, 0.026 * S],
      [rOut + 0.001 * S, 0.028 * S],
      [rOut + 0.001 * S, -0.028 * S]
    ], 22);
    const spareBand = makeMesh('spare_roll_band', bandGeo, matBand);
    spareBand.position.set(L.spareX, spareY, 0);
    animGroup.add(spareBand);
    bandGeo.dispose();

    const topPlyGeo = new THREE.TorusGeometry(rPly1, 0.0018 * S, 6, 20);
    const topPly = makeMesh('spare_roll_ply_top', topPlyGeo, matPaper, false);
    topPly.rotation.x = Math.PI * 0.5;
    topPly.position.set(L.spareX, spareY + hw - 0.0005 * S, 0);
    animGroup.add(topPly);
    topPlyGeo.dispose();
  }

  addSocket('top_stack', lidOffset, [0, 0.016 * S, L.coverDepth * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.008 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_tp_dispenser_main',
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