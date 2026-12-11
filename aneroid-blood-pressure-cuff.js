// Asset: aneroid_blood_pressure_cuff | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical aneroid sphygmomanometer with coiled cuff, 512px dial gauge, articulated needle,
// dual rubber air tubing, ribbed inflation bulb, knurled bleed valve, and optional clinic tray.

export const meta = {
  id: 'aneroid_blood_pressure_cuff',
  name: 'Aneroid Blood Pressure Cuff',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'clinical_diagnostic', 'animated_gauge_needle', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'sphygmomanometer', 'blood_pressure', 'cuff', 'diagnostic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Inflation bulb grip anchor for handheld clinical interaction',
    slot_1: 'Tray or tabletop center reference anchor for small diagnostic accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_navy',
      options: ['clinic_navy', 'pediatric_teal', 'cardio_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cuffWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.11,
      max: 0.18,
      step: 0.01
    },
    hasClinicalTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureMmHg: {
      type: 'number',
      group: 'state',
      default: 120,
      min: 0,
      max: 300,
      step: 10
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
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Adult Clinic Kit',
      values: { colorway: 'clinic_navy', accentColor: '', cuffWidth: 0.14, hasClinicalTray: true, pressureMmHg: 120, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pediatric Compact Cuff',
      values: { colorway: 'pediatric_teal', accentColor: '', cuffWidth: 0.11, hasClinicalTray: false, pressureMmHg: 90, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Bariatric Trauma Kit',
      values: { colorway: 'cardio_crimson', accentColor: '', cuffWidth: 0.18, hasClinicalTray: true, pressureMmHg: 180, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Ward Luminous',
      values: { colorway: 'clinic_navy', accentColor: '#00E5FF', cuffWidth: 0.15, hasClinicalTray: true, pressureMmHg: 140, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tabletop Loose Cuff',
      values: { colorway: 'cardio_crimson', accentColor: '#FF9E2C', cuffWidth: 0.14, hasClinicalTray: false, pressureMmHg: 0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'clinical_stethoscope',
    'digital_pulse_oximeter',
    'medical_exam_cart',
    'infrared_forehead_thermometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_navy', 'pediatric_teal', 'cardio_crimson'], 'clinic_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cuffWidth = clamp(options.cuffWidth, 0.11, 0.18, 0.14);
  const hasClinicalTray = options.hasClinicalTray !== undefined ? Boolean(options.hasClinicalTray) : true;
  const pressureMmHg = clamp(options.pressureMmHg, 0, 300, 120);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, cuffWidth, hasClinicalTray, pressureMmHg, nightMode, scale: scaleVal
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
    clinic_navy:    { cuff: '#27446B', velcro: '#1B2D47', tray: '#E8EEF4', rubber: '#262B33', chrome: '#C4CFD9', brass: '#D4A857', lume: '#38E8A8' },
    pediatric_teal: { cuff: '#2B8A8E', velcro: '#1C5E61', tray: '#EEF6F6', rubber: '#2B323B', chrome: '#C8D3DC', brass: '#D9B15F', lume: '#00E5FF' },
    cardio_crimson: { cuff: '#9E2A3B', velcro: '#691B27', tray: '#F2ECEC', rubber: '#252930', chrome: '#C2CCD6', brass: '#D4A24C', lume: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_navy;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const trayW = 0.36 * S;
  const trayD = 0.25 * S;
  const trayH = 0.026 * S;
  const trayRecess = 0.017 * S;
  const trayFootH = 0.006 * S;
  const baseFloorY = hasClinicalTray ? (trayFootH + trayH - trayRecess) : 0;

  const cuffH = cuffWidth * S;
  const rCuffOuter = 0.056 * S;
  const rCuffInner = 0.036 * S;
  const cuffX = -0.072 * S;
  const cuffZ = -0.010 * S;

  const rGauge = 0.036 * S;
  const rDial = 0.029 * S;
  const gaugeDepth = 0.024 * S;
  const gaugeX = 0.070 * S;
  const gaugeZ = -0.032 * S;
  const gaugeCenterY = baseFloorY + rGauge + 0.014 * S;

  const rBulb = 0.022 * S;
  const bulbLen = 0.088 * S;
  const bulbX = 0.068 * S;
  const bulbZ = 0.056 * S;
  const bulbY = baseFloorY + rBulb;
  const rValve = 0.011 * S;
  const rTube = 0.0048 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayRecess, trayFootH, baseFloorY,
    cuffH, rCuffOuter, rCuffInner, cuffX, cuffZ,
    rGauge, rDial, gaugeDepth, gaugeX, gaugeZ, gaugeCenterY,
    rBulb, bulbLen, bulbX, bulbZ, bulbY, rValve, rTube
  });

  const matCuff = makeMat('mat_cuff_fabric', 'cloth_accent', {
    color: pal.cuff, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matVelcro = makeMat('mat_cuff_velcro', 'secondary_trim', {
    color: pal.velcro, roughness: 0.90, metalness: 0.01, microKind: 'cloth'
  });
  const matLabelCloth = makeMat('mat_cuff_label_cloth', 'primary_surface', {
    color: '#F4F7FA', roughness: 0.78, metalness: 0.01, microKind: 'cloth'
  });
  const matTray = makeMat('mat_clinical_tray', 'primary_surface', {
    color: pal.tray, roughness: roleProfile.roughnessLadder.primary || 0.38, metalness: 0.08
  });
  const matRubber = makeMat('mat_rubber_tube', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_chrome_hardware', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_dial_glass', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLume = makeMat('mat_dial_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.16, metalness: 0.08,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_navy;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_cuff_fabric) matByName.mat_cuff_fabric.color.set(p.cuff);
    if (matByName.mat_cuff_velcro) matByName.mat_cuff_velcro.color.set(p.velcro);
    if (matByName.mat_clinical_tray) matByName.mat_clinical_tray.color.set(p.tray);
    if (matByName.mat_rubber_tube) matByName.mat_rubber_tube.color.set(p.rubber);
    if (matByName.mat_chrome_hardware) matByName.mat_chrome_hardware.color.set(p.chrome);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_dial_lume) {
      matByName.mat_dial_lume.color.set(lHex);
      setDayEmissive(matByName.mat_dial_lume, lHex, 0.12);
      setNightEmissive(matByName.mat_dial_lume, lHex, 1.35);
    }
  });

  // ---- 1. Optional Clinical Instrument Tray ----
  if (hasClinicalTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayRecess, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('clinical_tray_body', trayGeo, matTray));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.032 * S, L.trayFootH + 0.004 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.028 * S), (L.trayFootH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.028 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const hBar = makeMesh(`tray_side_lip_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matChrome);
      hBar.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayFootH + L.trayH - 0.006 * S, 0);
      animGroup.add(hBar);
    }
    handleBarGeo.dispose();

    const matTrayLabel = makeCanvasDecal('mat_tray_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2A38';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#60A5FA';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ANEROID BP KIT', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.15 });
    mountSurfaceDecal('tray_front_label', trayMesh, matTrayLabel, [0.11 * S, 0.018 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0022 * S,
      parent: animGroup
    });
  }

  // ---- 2. Coiled Fabric Arm Cuff ----
  const cuffGroup = makeGroup('cuff_assembly');
  cuffGroup.position.set(L.cuffX, L.baseFloorY, L.cuffZ);
  animGroup.add(cuffGroup);

  const cuffWallPts = [
    [L.rCuffInner + 0.004 * S, 0],
    [L.rCuffOuter - 0.005 * S, 0],
    [L.rCuffOuter, 0.007 * S],
    [L.rCuffOuter, L.cuffH - 0.007 * S],
    [L.rCuffOuter - 0.005 * S, L.cuffH],
    [L.rCuffInner + 0.005 * S, L.cuffH],
    [L.rCuffInner, L.cuffH - 0.007 * S],
    [L.rCuffInner, 0.007 * S],
    [L.rCuffInner + 0.004 * S, 0]
  ];
  const cuffBodyGeo = makeLatheProfile(cuffWallPts, 24);
  const cuffBody = markNamedPart(makeMesh('bp_cuff_body', cuffBodyGeo, matCuff));
  cuffGroup.add(cuffBody);
  cuffBodyGeo.dispose();

  const pipingGeo = new THREE.TorusGeometry((L.rCuffOuter + L.rCuffInner) * 0.5, 0.0042 * S, 8, 24);
  for (const [tag, py] of [['top', L.cuffH - 0.002 * S], ['bot', 0.004 * S]]) {
    const pipe = makeMesh(`cuff_piping_${tag}`, pipingGeo, matVelcro);
    pipe.rotation.x = Math.PI * 0.5;
    pipe.position.set(0, py, 0);
    cuffGroup.add(pipe);
  }
  pipingGeo.dispose();

  const flapGeo = makeRoundedBox(0.058 * S, L.cuffH * 0.90, 0.012 * S, 0.004 * S, 2, 2.3);
  const velcroFlap = markNamedPart(makeMesh('cuff_velcro_flap', flapGeo, matCuff));
  velcroFlap.position.set(0.022 * S, L.cuffH * 0.50, L.rCuffOuter - 0.001 * S);
  velcroFlap.rotation.y = 0.36;
  cuffGroup.add(velcroFlap);
  flapGeo.dispose();

  const velcroPadGeo = makeRoundedBox(0.044 * S, L.cuffH * 0.72, 0.006 * S, 0.002 * S, 1, 2.4);
  const velcroPad = makeMesh('cuff_velcro_pad', velcroPadGeo, matVelcro);
  velcroPad.position.set(0.024 * S, L.cuffH * 0.50, L.rCuffOuter + 0.005 * S);
  velcroPad.rotation.y = 0.36;
  cuffGroup.add(velcroPad);
  velcroPadGeo.dispose();

  const labelPlateGeo = makeRoundedBox(0.046 * S, L.cuffH * 0.56, 0.007 * S, 0.002 * S, 1, 2.4);
  const labelPlate = markNamedPart(makeMesh('cuff_artery_label_plate', labelPlateGeo, matLabelCloth));
  labelPlate.position.set(-0.020 * S, L.cuffH * 0.52, L.rCuffOuter - 0.002 * S);
  labelPlate.rotation.y = -0.34;
  cuffGroup.add(labelPlate);
  labelPlateGeo.dispose();

  const sizeLabelText = cuffWidth <= 0.12 ? 'PEDIATRIC 16-22cm' : (cuffWidth >= 0.17 ? 'LARGE 32-42cm' : 'ADULT 22-32cm');
  const matCuffDecal = makeCanvasDecal('mat_cuff_sizing_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#27446B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5 + 22, 62);
    ctx2d.lineTo(w * 0.5 - 22, 62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTERY', w * 0.5, 96, w - 28);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(sizeLabelText, w * 0.5, 138, w - 24);
    ctx2d.fillStyle = '#475569';
    ctx2d.fillRect(28, 168, w - 56, 8);
    ctx2d.fillRect(28, 192, w - 92, 6);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('cuff_artery_decal', labelPlate, matCuffDecal, [0.040 * S, L.cuffH * 0.48], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.002 * S,
    parent: cuffGroup
  });

  const dRingAnchorGeo = makeRoundedBox(0.016 * S, L.cuffH * 0.62, 0.018 * S, 0.004 * S, 1, 2.3);
  const dRingAnchor = makeMesh('cuff_dring_anchor', dRingAnchorGeo, matVelcro);
  dRingAnchor.position.set(-L.rCuffOuter - 0.002 * S, L.cuffH * 0.50, -0.004 * S);
  cuffGroup.add(dRingAnchor);
  dRingAnchorGeo.dispose();

  const dRingLoopPts = [
    [0, -L.cuffH * 0.28, -0.007 * S],
    [0, -L.cuffH * 0.28,  0.007 * S],
    [0,  L.cuffH * 0.28,  0.007 * S],
    [0,  L.cuffH * 0.28, -0.007 * S]
  ];
  const dRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(dRingLoopPts, 0.0036 * S, 16, 8, { closed: true }));
  const dRing = markNamedPart(makeMesh('cuff_metal_dring', dRingGeo, matChrome));
  dRing.position.set(-L.rCuffOuter - 0.010 * S, L.cuffH * 0.50, -0.004 * S);
  cuffGroup.add(dRing);
  dRingGeo.dispose();

  const clipTabGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  const clipTab = makeMesh('cuff_gauge_clip_tab', clipTabGeo, matVelcro);
  clipTab.position.set(L.rCuffOuter - 0.001 * S, L.cuffH * 0.66, -0.012 * S);
  cuffGroup.add(clipTab);
  clipTabGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.008 * S, 0.014 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (const [gIdx, gz] of [[1, -0.012 * S], [2, 0.012 * S]]) {
    const grom = makeMesh(`cuff_tube_grommet_${gIdx}`, grommetGeo, matRubber);
    grom.rotation.z = -Math.PI * 0.5;
    grom.position.set(L.rCuffOuter - 0.006 * S, 0.022 * S, gz);
    cuffGroup.add(grom);
  }
  grommetGeo.dispose();

  // ---- 3. Aneroid Pressure Gauge (Manometer) & Stand ----
  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.028 * S, 0.008 * S], [0.016 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const gaugeStand = markNamedPart(makeMesh('gauge_cradle_stand', standBaseGeo, matRubber));
  gaugeStand.position.set(L.gaugeX, L.baseFloorY, L.gaugeZ);
  animGroup.add(gaugeStand);
  standBaseGeo.dispose();

  const gaugeTiltGroup = makeGroup('gauge_head_tilt');
  gaugeTiltGroup.position.set(L.gaugeX, L.gaugeCenterY, L.gaugeZ);
  gaugeTiltGroup.rotation.set(-0.56, -0.18, 0);
  animGroup.add(gaugeTiltGroup);

  const caseGeo = makeLatheProfile([
    [0, -L.gaugeDepth * 0.55],
    [L.rGauge * 0.78, -L.gaugeDepth * 0.55],
    [L.rGauge * 0.96, -L.gaugeDepth * 0.35],
    [L.rGauge, 0],
    [L.rGauge, L.gaugeDepth * 0.42],
    [L.rGauge * 0.90, L.gaugeDepth * 0.50],
    [L.rDial, L.gaugeDepth * 0.48],
    [L.rDial, L.gaugeDepth * 0.24],
    [0, L.gaugeDepth * 0.24]
  ], 24);
  const gaugeCase = markNamedPart(makeMesh('aneroid_gauge_case', caseGeo, matChrome));
  gaugeCase.rotation.x = Math.PI * 0.5;
  gaugeTiltGroup.add(gaugeCase);
  caseGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rGauge + 0.002 * S, 0.0065 * S, 10, 24);
  const gaugeBumper = markNamedPart(makeMesh('gauge_rubber_bumper', bumperGeo, matRubber));
  gaugeBumper.position.set(0, 0, L.gaugeDepth * 0.10);
  gaugeTiltGroup.add(gaugeBumper);
  bumperGeo.dispose();

  const ribGeo = makeRoundedBox(0.006 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`gauge_bumper_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.cos(ang) * (L.rGauge + 0.006 * S), Math.sin(ang) * (L.rGauge + 0.006 * S), L.gaugeDepth * 0.08);
    rib.rotation.z = ang;
    gaugeTiltGroup.add(rib);
  }
  ribGeo.dispose();

  const backClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.007 * S, 0.002 * S, 1, 2.4));
  const backClip = makeMesh('gauge_rear_clip', backClipGeo, matChrome);
  backClip.position.set(0, 0.004 * S, -L.gaugeDepth * 0.55 - 0.004 * S);
  backClip.rotation.x = 0.08;
  gaugeTiltGroup.add(backClip);
  backClipGeo.dispose();

  const dialPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dialPts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
  }
  const dialPlateGeo = makeBeveledExtrude(dialPts, 0.004 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 });
  const dialPlate = markNamedPart(makeMesh('gauge_dial_plate', dialPlateGeo, matLabelCloth));
  dialPlate.position.set(0, 0, L.gaugeDepth * 0.26);
  gaugeTiltGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_aneroid_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#F7F9FB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Color-coded clinical pressure arcs (0..300 mmHg -> -225 deg to +45 deg in canvas)
    const arcZones = [
      { start: 0, end: 120, color: '#22C55E' },
      { start: 120, end: 150, color: '#F59E0B' },
      { start: 150, end: 300, color: '#EF4444' }
    ];
    for (const z of arcZones) {
      const a0 = (135 + (z.start / 300) * 270) * (Math.PI / 180);
      const a1 = (135 + (z.end / 300) * 270) * (Math.PI / 180);
      ctx2d.strokeStyle = z.color;
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.86, a0, a1);
      ctx2d.stroke();
    }

    // Graduated ticks & labels
    for (let v = 0; v <= 300; v += 10) {
      const deg = 135 + (v / 300) * 270;
      const rad = deg * (Math.PI / 180);
      const isMajor = v % 40 === 0 || v === 300;
      const rIn = r * (isMajor ? 0.68 : 0.76);
      const rOut = r * 0.84;
      ctx2d.strokeStyle = '#1E293B';
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(rad) * rIn, cy + Math.sin(rad) * rIn);
      ctx2d.lineTo(cx + Math.cos(rad) * rOut, cy + Math.sin(rad) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const rTxt = r * 0.54;
        ctx2d.fillStyle = '#0F172A';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(v), cx + Math.cos(rad) * rTxt, cy + Math.sin(rad) * rTxt, 64);
      }
    }

    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('mmHg', cx, cy + r * 0.42, 120);
    ctx2d.fillStyle = '#64748B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ANEROID', cx, cy - r * 0.24, 130);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal('gauge_dial_decal', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0018 * S,
    parent: gaugeTiltGroup
  });

  const lumeRingGeo = new THREE.TorusGeometry(L.rDial * 0.94, 0.0014 * S, 6, 24);
  const lumeRing = makeMesh('gauge_lume_ring', lumeRingGeo, matLume, false);
  lumeRing.position.set(0, 0, L.gaugeDepth * 0.34);
  gaugeTiltGroup.add(lumeRing);
  lumeRingGeo.dispose();

  // Articulated 3D Gauge Needle (Zeroed Rest Pose -> preview angle in offset group)
  const needleAngleZ = ((150 - pressureMmHg) / 150) * (Math.PI * 0.75);
  const needlePivot = markNamedPart(mountPivotAtLocal('gauge_needle_pivot', gaugeTiltGroup, [0, 0, L.gaugeDepth * 0.36], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'gauge_needle_offset', { rot: [0, 0, needleAngleZ] });

  const needleGeo = makeBeveledExtrude([
    [-0.0022 * S, -0.006 * S],
    [ 0.0022 * S, -0.006 * S],
    [ 0.0008 * S,  L.rDial * 0.78],
    [-0.0008 * S,  L.rDial * 0.78]
  ], 0.0018 * S, 0.0004 * S, { axis: 'z', bevelSegments: 1 });
  const needleBlade = markNamedPart(makeMesh('gauge_needle_blade', needleGeo, matRubber));
  needleOffset.add(needleBlade);
  needleGeo.dispose();

  const needleTipGeo = makeRoundedBox(0.0026 * S, 0.0065 * S, 0.0022 * S, 0.0006 * S, 1, 2.2);
  const needleTip = makeMesh('gauge_needle_lume_tip', needleTipGeo, matLume, false);
  needleTip.position.set(0, L.rDial * 0.72, 0.0008 * S);
  needleOffset.add(needleTip);
  needleTipGeo.dispose();

  const needleCapGeo = makeLatheProfile([[0, 0], [0.0042 * S, 0], [0.0038 * S, 0.0032 * S], [0, 0.0038 * S]], 12);
  const needleCap = makeMesh('gauge_needle_cap', needleCapGeo, matChrome);
  needleCap.rotation.x = Math.PI * 0.5;
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  const glassGeo = makeLatheProfile([
    [L.rDial * 1.02, 0],
    [L.rDial * 0.75, 0.0024 * S],
    [L.rDial * 0.40, 0.0038 * S],
    [0, 0.0042 * S]
  ], 20);
  const gaugeGlass = markNamedPart(makeMesh('gauge_watch_glass', glassGeo, matGlass, false));
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(0, 0, L.gaugeDepth * 0.43);
  gaugeTiltGroup.add(gaugeGlass);
  glassGeo.dispose();

  const gaugeStemGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0072 * S, 0.010 * S], [0.0052 * S, 0.018 * S], [0.0046 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const gaugeStem = markNamedPart(makeMesh('gauge_hose_stem', gaugeStemGeo, matBrass));
  gaugeStem.rotation.x = Math.PI;
  gaugeStem.position.set(0, -L.rGauge + 0.004 * S, 0);
  gaugeTiltGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  // ---- 4. Hand Inflation Bulb & Knurled Bleed Valve ----
  const bulbGroup = makeGroup('inflation_bulb_assembly');
  bulbGroup.position.set(L.bulbX, L.bulbY, L.bulbZ);
  bulbGroup.rotation.set(0, -0.32, 0);
  animGroup.add(bulbGroup);

  const bulbGeo = makeLatheProfile([
    [0, -L.bulbLen * 0.48],
    [L.rBulb * 0.42, -L.bulbLen * 0.45],
    [L.rBulb * 0.88, -L.bulbLen * 0.25],
    [L.rBulb, -L.bulbLen * 0.02],
    [L.rBulb * 0.86, L.bulbLen * 0.22],
    [L.rBulb * 0.48, L.bulbLen * 0.42],
    [L.rBulb * 0.36, L.bulbLen * 0.50],
    [0, L.bulbLen * 0.50]
  ], 18);
  const bulbMesh = markNamedPart(makeMesh('inflation_bulb_body', bulbGeo, matRubber));
  bulbMesh.rotation.z = Math.PI * 0.5;
  bulbGroup.add(bulbMesh);
  bulbGeo.dispose();

  const bulbRibGeo = makeRoundedBox(L.bulbLen * 0.56, 0.0038 * S, 0.0038 * S, 0.0014 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bRib = makeMesh(`bulb_grip_rib_${i + 1}`, bulbRibGeo, matRubber);
    bRib.position.set(0.002 * S, Math.sin(a) * (L.rBulb * 0.90), Math.cos(a) * (L.rBulb * 0.90));
    bulbGroup.add(bRib);
  }
  bulbRibGeo.dispose();

  const intakeCapGeo = makeLatheProfile([
    [0, 0], [L.rBulb * 0.42, 0], [L.rBulb * 0.44, 0.008 * S], [L.rBulb * 0.30, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const intakeCap = makeMesh('bulb_intake_valve', intakeCapGeo, matChrome);
  intakeCap.rotation.z = -Math.PI * 0.5;
  intakeCap.position.set(L.bulbLen * 0.44, 0, 0);
  bulbGroup.add(intakeCap);
  intakeCapGeo.dispose();

  const valveNeckGeo = makeLatheProfile([
    [0, 0], [L.rBulb * 0.38, 0], [L.rBulb * 0.38, 0.016 * S], [L.rBulb * 0.28, 0.028 * S], [L.rBulb * 0.24, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const valveNeck = markNamedPart(makeMesh('bulb_valve_neck', valveNeckGeo, matChrome));
  valveNeck.rotation.z = Math.PI * 0.5;
  valveNeck.position.set(-L.bulbLen * 0.46, 0, 0);
  bulbGroup.add(valveNeck);
  valveNeckGeo.dispose();

  // Articulated Bleed Valve Thumb-Screw (Zeroed Rest Pose)
  const valveAngleY = (pressureMmHg / 300) * Math.PI * 0.85;
  const valvePivot = markNamedPart(mountPivotAtLocal('valve_knob_pivot', bulbGroup, [-L.bulbLen * 0.46 - 0.014 * S, L.rBulb * 0.32, 0], {
    role: 'bleed_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_knob_offset', { rot: [0, valveAngleY, 0] });

  const valveStemGeo = makeLatheProfile([[0, 0], [0.0042 * S, 0], [0.0042 * S, 0.012 * S], [0, 0.012 * S]], 10);
  const valveStem = makeMesh('valve_thumb_stem', valveStemGeo, matBrass);
  valveOffset.add(valveStem);
  valveStemGeo.dispose();

  const cogPts = makeCogPoints(12, L.rValve, L.rValve * 0.84, 0.48);
  const valveWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.006 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 }));
  const valveWheel = markNamedPart(makeMesh('valve_knurled_wheel', valveWheelGeo, matBrass));
  valveWheel.position.set(0, 0.013 * S, 0);
  valveOffset.add(valveWheel);
  valveWheelGeo.dispose();

  // ---- 5. Dual Flexible Rubber Air Tubing & Hose Ferrules ----
  const tubeY = L.baseFloorY + L.rTube + 0.002 * S;
  const tube1Pts = [
    [L.cuffX + L.rCuffOuter + 0.006 * S, L.baseFloorY + 0.022 * S, L.cuffZ - 0.012 * S],
    [L.cuffX + L.rCuffOuter + 0.024 * S, tubeY + 0.004 * S, L.cuffZ - 0.042 * S],
    [0.005 * S, tubeY, -0.072 * S],
    [L.gaugeX - 0.018 * S, tubeY + 0.003 * S, L.gaugeZ - 0.030 * S],
    [L.gaugeX - 0.004 * S, L.baseFloorY + 0.016 * S, L.gaugeZ + 0.008 * S],
    [L.gaugeX - 0.002 * S, L.gaugeCenterY - L.rGauge * 0.85, L.gaugeZ + 0.018 * S]
  ];
  const tube1Geo = makeTaperedTube(tube1Pts, L.rTube, 22, 8);
  const tube1Mesh = markNamedPart(makeMesh('air_tube_to_gauge', tube1Geo, matRubber));
  animGroup.add(tube1Mesh);
  tube1Geo.dispose();

  const bulbNozzleX = L.bulbX - Math.cos(0.32) * (L.bulbLen * 0.46 + 0.032 * S);
  const bulbNozzleZ = L.bulbZ - Math.sin(0.32) * (L.bulbLen * 0.46 + 0.032 * S);
  const tube2Pts = [
    [L.cuffX + L.rCuffOuter + 0.006 * S, L.baseFloorY + 0.022 * S, L.cuffZ + 0.012 * S],
    [L.cuffX + L.rCuffOuter + 0.026 * S, tubeY + 0.004 * S, L.cuffZ + 0.056 * S],
    [-0.010 * S, tubeY, 0.078 * S],
    [bulbNozzleX - 0.018 * S, tubeY + 0.004 * S, bulbNozzleZ + 0.022 * S],
    [bulbNozzleX, L.bulbY, bulbNozzleZ]
  ];
  const tube2Geo = makeTaperedTube(tube2Pts, L.rTube, 20, 8);
  const tube2Mesh = markNamedPart(makeMesh('air_tube_to_bulb', tube2Geo, matRubber));
  animGroup.add(tube2Mesh);
  tube2Geo.dispose();

  const clampGeo = makeLatheProfile([[0, 0], [0.0068 * S, 0], [0.0068 * S, 0.008 * S], [0, 0.008 * S]], 10);
  const clamp1 = makeMesh('hose_ferrule_bulb', clampGeo, matChrome);
  clamp1.rotation.set(0, -0.32, Math.PI * 0.5);
  clamp1.position.set(bulbNozzleX, L.bulbY, bulbNozzleZ);
  animGroup.add(clamp1);
  clampGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('grip', bulbGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseFloorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bp_cuff_kit',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cuffGroup, {
    name: 'col_cuff_wrap',
    type: 'capsule',
    axis: 'y',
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