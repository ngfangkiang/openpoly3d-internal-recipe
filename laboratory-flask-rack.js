// Asset: laboratory_flask_rack | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (clinical_lab_pro) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted multi-flask borosilicate glassware rack with spill tray, C-clamp retainers, telemetry bar & glowing reagents

export const meta = {
  id: 'laboratory_flask_rack',
  name: 'Laboratory Flask Rack',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_display', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'chemistry', 'flask', 'glassware', 'rack', 'edu', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center anchor above the rack for floating telemetry labels or UI callouts',
    slot_1: 'Center tray deck anchor for supplementary sample vials or reaction VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'anodized_cobalt', 'heritage_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    flaskCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasTelemetryBar: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical 4-Flask Rack',
      values: { colorway: 'clinical_white', accentColor: '', rackWidth: 0.96, flaskCount: 4, hasTelemetryBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Flask Bench Rack',
      values: { colorway: 'anodized_cobalt', accentColor: '', rackWidth: 0.76, flaskCount: 3, hasTelemetryBar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 5-Flask Array',
      values: { colorway: 'anodized_cobalt', accentColor: '', rackWidth: 1.18, flaskCount: 5, hasTelemetryBar: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Lab',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', rackWidth: 1.02, flaskCount: 4, hasTelemetryBar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heritage Oak 5-Flask Rack',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', rackWidth: 1.08, flaskCount: 5, hasTelemetryBar: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'optical_lab_microscope',
    'dna_double_helix_stand',
    'periodic_table_holo_board',
    'bunsen_burner_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'anodized_cobalt', 'heritage_oak'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.76, 1.18, 0.96);
  const flaskCount = clampInt(options.flaskCount, 3, 5, 4);
  const hasTelemetryBar = options.hasTelemetryBar !== undefined ? Boolean(options.hasTelemetryBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, flaskCount, hasTelemetryBar, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_white: {
      frame: '#E6EEF5',
      tray: '#2B333E',
      metal: '#B8C6D4',
      brass: '#D4A24C',
      stopper: '#4A525D',
      glow: '#00E5FF',
      reagentA: '#00D4F0',
      reagentB: '#3FB950',
      reagentC: '#FF9E2C'
    },
    anodized_cobalt: {
      frame: '#2F6FD6',
      tray: '#222834',
      metal: '#C2CEDB',
      brass: '#E2B45A',
      stopper: '#3B424E',
      glow: '#38F2FF',
      reagentA: '#38F2FF',
      reagentB: '#FF4F8B',
      reagentC: '#7CE84B'
    },
    heritage_oak: {
      frame: '#8F5E38',
      tray: '#4A311E',
      metal: '#D4A24C',
      brass: '#E6BD68',
      stopper: '#B68554',
      glow: '#FF9E2C',
      reagentA: '#FF9E2C',
      reagentB: '#2FD6B8',
      reagentC: '#E84A70'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseW = rackWidth * S;
  const baseH = 0.095 * S;
  const baseD = 0.38 * S;
  const trayFloorY = footH + baseH - 0.022 * S;
  const matH = 0.014 * S;
  const dripMatTopY = trayFloorY + matH;
  const uprightX = baseW * 0.5 - 0.068 * S;
  const uprightH = 0.52 * S;
  const topRailY = dripMatTopY + uprightH - 0.048 * S;
  const clampRailY = dripMatTopY + 0.305 * S;
  const clampRailZ = -0.092 * S;
  const handleArchH = 0.135 * S;
  const innerSpanW = Math.max(0.42 * S, (uprightX - 0.045 * S) * 2);
  const slotStep = innerSpanW / flaskCount;
  const rFlaskMax = Math.min(0.088 * S, slotStep * 0.41);
  const sensorY = topRailY + handleArchH + 0.045 * S;
  const topAnchorY = hasTelemetryBar ? sensorY + 0.14 * S : topRailY + handleArchH + 0.12 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, trayFloorY, matH, dripMatTopY,
    uprightX, uprightH, topRailY, clampRailY, clampRailZ, handleArchH,
    innerSpanW, slotStep, rFlaskMax, sensorY, topAnchorY,
    flaskCount, hasTelemetryBar
  });

  const isOak = colorway === 'heritage_oak';
  const matFrame = makeMat('mat_rack_frame', isOak ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: isOak ? 0.68 : 0.36,
    metalness: isOak ? 0.03 : 0.08,
    hdrClearcoat: isOak ? 0.18 : 0.45
  });
  const matTray = makeMat('mat_rack_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matStopper = makeMat('mat_rack_stopper', 'secondary_trim', {
    color: pal.stopper, roughness: 0.82, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReagentA = makeMat('mat_reagent_a', 'emissive_core', {
    color: pal.reagentA, roughness: 0.14, metalness: 0.06,
    emissive: pal.reagentA, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.reagentA, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.reagentA, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matReagentB = makeMat('mat_reagent_b', 'primary_surface', {
    color: pal.reagentB, roughness: 0.14, metalness: 0.06,
    emissive: pal.reagentB, emissiveIntensity: nightMode ? 0.82 : 0.12,
    dayEmissive: pal.reagentB, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.reagentB, nightEmissiveIntensity: 0.82
  });
  const matReagentC = makeMat('mat_reagent_c', 'cloth_accent', {
    color: pal.reagentC, roughness: 0.14, metalness: 0.06,
    emissive: pal.reagentC, emissiveIntensity: nightMode ? 0.82 : 0.12,
    dayEmissive: pal.reagentC, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.reagentC, nightEmissiveIntensity: 0.82
  });

  const matPlaque = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EAF4FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAB FLASK RACK · ISO-09', 28, h * 0.36, w - 120);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('pH 7.4  |  21.5 C  |  BORO-3.3', 28, h * 0.72, w - 120);
    for (let i = 0; i < 3; i++) {
      ctx2d.fillStyle = i === 0 ? glowHex : (i === 1 ? '#3FB950' : '#FF9E2C');
      ctx2d.beginPath();
      ctx2d.arc(w - 46, 38 + i * 38, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 152, roughness: 0.24, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_tray) matByName.mat_rack_tray.color.set(p.tray);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_stopper) matByName.mat_rack_stopper.color.set(p.stopper);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
    if (matByName.mat_reagent_a) {
      matByName.mat_reagent_a.color.set(p.reagentA);
      setDayEmissive(matByName.mat_reagent_a, p.reagentA, 0.22);
      setNightEmissive(matByName.mat_reagent_a, p.reagentA, 1.15);
    }
    if (matByName.mat_reagent_b) {
      matByName.mat_reagent_b.color.set(p.reagentB);
      setDayEmissive(matByName.mat_reagent_b, p.reagentB, 0.12);
      setNightEmissive(matByName.mat_reagent_b, p.reagentB, 0.82);
    }
    if (matByName.mat_reagent_c) {
      matByName.mat_reagent_c.color.set(p.reagentC);
      setDayEmissive(matByName.mat_reagent_c, p.reagentC, 0.12);
      setNightEmissive(matByName.mat_reagent_c, p.reagentC, 0.82);
    }
    if (matByName.mat_rack_plaque_decal) {
      setDayEmissive(matByName.mat_rack_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_rack_plaque_decal, gHex, 1.10);
    }
  });

  // 1. Base spill-containment tray, rubber leveling feet, drip mat, front plaque & rear service recess
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.042 * S, 0.022 * S, 0.014 * S, { upAxis: '+y' });
  const baseTray = markNamedPart(makeMesh('rack_base_tray', baseGeo, matFrame));
  baseTray.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseTray);
  baseGeo.dispose();

  const matGeo = makeRoundedBox(L.baseW - 0.105 * S, L.matH, L.baseD - 0.105 * S, 0.005 * S, 2, roleProfile.smoothness);
  const dripMat = markNamedPart(makeMesh('rack_drip_mat', matGeo, matTray));
  dripMat.position.set(0, L.trayFloorY + L.matH * 0.5, 0);
  animGroup.add(dripMat);
  matGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.012 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTray);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.028 * S, 0.008 * S, 2, 2.55));
  const plaqueBezel = markNamedPart(makeMesh('rack_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, baseTray, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();
  mountSurfaceDecal('rack_plaque_face', plaqueBezel, matPlaque, [0.285 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(L.baseW * 0.54, L.baseH * 0.62, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('rack_rear_panel', rearPanelGeo, matTray);
  rearPanel.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rearStud = makeMesh(`rack_rear_ground_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
    rearStud.position.set(sx * (L.baseW * 0.34), L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rearStud);
  }

  // 2. Sculpted A-frame side uprights, base flanges, rails & arched carry handle
  const uprightPts = [
    [-0.105 * S, 0],
    [0.088 * S, 0],
    [0.052 * S, L.uprightH],
    [-0.082 * S, L.uprightH]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uprightPts, 0.036 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.22 * S, 0.006 * S, 2, 2.5));
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, 0.068 * S, 0.008 * S, 2, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const upright = markNamedPart(makeMesh(`rack_upright_${sideTag}`, uprightGeo, matFrame));
    upright.position.set(sx * L.uprightX, L.dripMatTopY - 0.014 * S, -0.015 * S);
    animGroup.add(upright);

    const flange = makeMesh(`rack_flange_${sideTag}`, flangeGeo, matMetal);
    flange.position.set(sx * L.uprightX, L.dripMatTopY + 0.006 * S, -0.015 * S);
    animGroup.add(flange);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rack_flange_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      bolt.position.set(sx * L.uprightX, L.dripMatTopY + 0.020 * S, -0.015 * S + sz * 0.082 * S);
      animGroup.add(bolt);
    }

    const handleBoss = makeMesh(`rack_handle_boss_${sideTag}`, bossGeo, matMetal);
    handleBoss.position.set(sx * L.uprightX, L.dripMatTopY + L.uprightH - 0.004 * S, -0.028 * S);
    animGroup.add(handleBoss);
  }
  uprightGeo.dispose();
  flangeGeo.dispose();
  bossGeo.dispose();

  const railLen = L.uprightX * 2 + 0.016 * S;
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.030 * S, 0.038 * S, 0.008 * S, 2, 2.5));
  const topRail = markNamedPart(makeMesh('rack_top_rail', topRailGeo, matMetal));
  topRail.position.set(0, L.topRailY, -0.028 * S);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const clampRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.5));
  const clampRail = markNamedPart(makeMesh('rack_clamp_rail', clampRailGeo, matMetal));
  clampRail.position.set(0, L.clampRailY, L.clampRailZ);
  animGroup.add(clampRail);
  clampRailGeo.dispose();

  const handlePts = [
    [-L.uprightX, L.dripMatTopY + L.uprightH - 0.006 * S, -0.028 * S],
    [-L.uprightX * 0.88, L.topRailY + L.handleArchH * 0.84, -0.028 * S],
    [-L.uprightX * 0.44, L.topRailY + L.handleArchH, -0.028 * S],
    [0, L.topRailY + L.handleArchH + 0.008 * S, -0.028 * S],
    [L.uprightX * 0.44, L.topRailY + L.handleArchH, -0.028 * S],
    [L.uprightX * 0.88, L.topRailY + L.handleArchH * 0.84, -0.028 * S],
    [L.uprightX, L.dripMatTopY + L.uprightH - 0.006 * S, -0.028 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, lodSeg(22, 14), lodSeg(10, 8), {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('rack_carry_handle', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 3. Borosilicate glassware flasks, opaque glossy reagents, stoppers, siphon & neck C-clamps
  const latheSeg = lodSeg(18, 12);
  const liqSeg = lodSeg(16, 10);
  const reagentMats = [matReagentA, matReagentB, matReagentC];
  const fillFracs = [0.46, 0.60, 0.50, 0.66, 0.54];
  const rNeckBase = 0.025 * S;

  const makeErlenmeyerPairs = (rBot, hTotal, rNeck) => [
    [0, 0],
    [rBot * 0.88, 0],
    [rBot, 0.022 * S],
    [rBot * 0.96, hTotal * 0.14],
    [rNeck * 1.18, hTotal * 0.62],
    [rNeck, hTotal * 0.72],
    [rNeck, hTotal * 0.94],
    [rNeck * 1.24, hTotal * 0.98],
    [rNeck * 1.12, hTotal],
    [0, hTotal]
  ];

  const makeFlorencePairs = (rBelly, hTotal, rNeck) => [
    [0, 0],
    [rBelly * 0.62, 0],
    [rBelly * 0.86, hTotal * 0.08],
    [rBelly, hTotal * 0.26],
    [rBelly * 0.94, hTotal * 0.44],
    [rNeck * 1.22, hTotal * 0.62],
    [rNeck, hTotal * 0.72],
    [rNeck, hTotal * 0.94],
    [rNeck * 1.22, hTotal * 0.98],
    [rNeck * 1.08, hTotal],
    [0, hTotal]
  ];

  const makeVolumetricPairs = (rBelly, hTotal, rNeck) => [
    [0, 0],
    [rBelly * 0.74, 0],
    [rBelly * 0.98, hTotal * 0.16],
    [rBelly * 0.92, hTotal * 0.32],
    [rNeck * 1.15, hTotal * 0.50],
    [rNeck * 0.92, hTotal * 0.60],
    [rNeck * 0.92, hTotal * 0.94],
    [rNeck * 1.20, hTotal * 0.98],
    [rNeck * 1.04, hTotal],
    [0, hTotal]
  ];

  const stopperGeo = makeLatheProfile([
    [0, 0],
    [rNeckBase * 0.78, 0],
    [rNeckBase * 1.04, 0.044 * S],
    [rNeckBase * 0.92, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(12, 8));

  const thumbKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.016 * S],
    [0.017 * S, 0.020 * S],
    [0.017 * S, 0.032 * S],
    [0, 0.034 * S]
  ], lodSeg(10, 8)));

  const bubbleGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (let i = 0; i < L.flaskCount; i++) {
    const u = L.flaskCount === 1 ? 0 : (i / (L.flaskCount - 1)) * 2 - 1;
    const fx = u * (L.innerSpanW * 0.5 - L.rFlaskMax - 0.012 * S);
    const fz = 0.022 * S;
    const fy = L.dripMatTopY - 0.003 * S;
    const kind = i % 3;
    const rOuter = L.rFlaskMax * (kind === 1 ? 0.96 : (kind === 2 ? 0.90 : 1.0));
    const fH = (kind === 2 ? 0.43 : (kind === 1 ? 0.39 : 0.405)) * S;
    const rNeck = kind === 2 ? rNeckBase * 0.92 : rNeckBase;

    const glassPairs = kind === 0
      ? makeErlenmeyerPairs(rOuter, fH, rNeck)
      : (kind === 1 ? makeFlorencePairs(rOuter, fH, rNeck) : makeVolumetricPairs(rOuter, fH, rNeck));
    const glassGeo = makeLatheProfile(glassPairs, latheSeg);
    const glassMesh = markNamedPart(makeMesh(`lab_flask_glass_${i + 1}`, glassGeo, matGlass, false));
    glassMesh.position.set(fx, fy, fz);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const fillH = fH * fillFracs[i % fillFracs.length];
    const rLiqInset = 0.009 * S;
    const rLiqBot = Math.max(0.014 * S, rOuter - rLiqInset);
    const rLiqTop = kind === 0
      ? Math.max(rNeck * 0.72, rLiqBot * (1.0 - (fillH / (fH * 0.72)) * 0.56))
      : Math.max(rNeck * 0.78, rLiqBot * 0.76);
    const liqPairs = [
      [0, 0.008 * S],
      [rLiqBot * 0.84, 0.008 * S],
      [rLiqBot * 0.96, fillH * 0.28],
      [rLiqTop * 1.04, fillH * 0.78],
      [rLiqTop, fillH],
      [0, fillH]
    ];
    const liqGeo = makeLatheProfile(liqPairs, liqSeg);
    const liqMat = reagentMats[i % reagentMats.length];
    const liqMesh = makeMesh(`lab_flask_liquid_${i + 1}`, liqGeo, liqMat);
    liqMesh.position.set(fx, fy, fz);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const b1 = makeMesh(`lab_flask_bubble_${i + 1}`, bubbleGeo, matGlow, false);
    b1.position.set(fx + (i % 2 === 0 ? 0.014 : -0.014) * S, fy + fillH * 0.65, fz + 0.012 * S);
    animGroup.add(b1);

    if (kind === 2) {
      const gradRing = makeMesh(`lab_flask_grad_ring_${i + 1}`, new THREE.TorusGeometry(rNeck + 0.003 * S, 0.0028 * S, 6, 16), matBrass);
      gradRing.rotation.x = Math.PI / 2;
      gradRing.position.set(fx, fy + fH * 0.78, fz);
      animGroup.add(gradRing);
    }

    if (i === L.flaskCount - 1) {
      const siphonPts = [
        [fx, fy + fH - 0.025 * S, fz],
        [fx, fy + fH + 0.055 * S, fz],
        [fx - 0.035 * S, fy + fH + 0.088 * S, fz - 0.012 * S],
        [fx - 0.078 * S, fy + fH + 0.068 * S, fz - 0.024 * S],
        [fx - 0.095 * S, fy + fH + 0.012 * S, fz - 0.026 * S]
      ];
      const siphonGeo = makeTaperedTube(siphonPts, 0.0075 * S, lodSeg(16, 10), 8, { profile: 'round' });
      const siphon = markNamedPart(makeMesh('lab_condenser_siphon', siphonGeo, matGlass, false));
      animGroup.add(siphon);
      siphonGeo.dispose();
    }

    const stopper = makeMesh(`lab_flask_stopper_${i + 1}`, stopperGeo, matStopper);
    stopper.position.set(fx, fy + fH - 0.022 * S, fz);
    animGroup.add(stopper);

    // Neck retention C-clamp collar + strut arm back to rear clamp rail + brass thumbscrew
    const collarR = rNeck + 0.007 * S;
    const collarGeo = new THREE.TorusGeometry(collarR, 0.0065 * S, 8, 18, Math.PI * 1.65);
    const collar = makeMesh(`lab_clamp_collar_${i + 1}`, collarGeo, matMetal);
    collar.rotation.set(Math.PI / 2, 0, Math.PI * 0.675);
    collar.position.set(fx, L.clampRailY, fz);
    animGroup.add(collar);
    collarGeo.dispose();

    makeStrutBetween(
      `lab_clamp_arm_${i + 1}`,
      [fx, L.clampRailY, L.clampRailZ],
      [fx, L.clampRailY, fz - collarR],
      0.0075 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const knob = makeMesh(`lab_clamp_knob_${i + 1}`, thumbKnobGeo, matBrass);
    knob.rotation.x = -Math.PI / 2;
    knob.position.set(fx, L.clampRailY, L.clampRailZ - 0.012 * S);
    animGroup.add(knob);
  }
  stopperGeo.dispose();
  thumbKnobGeo.dispose();
  bubbleGeo.dispose();
  studGeo.dispose();

  // 4. Optional overhead telemetry bar, cooling louvers & orbiting calibration prism
  if (L.hasTelemetryBar) {
    const barW = L.innerSpanW * 0.72;
    const barY = L.topRailY + 0.022 * S;
    const barZ = -0.072 * S;

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `telemetry_standoff_${sx > 0 ? 'l' : 'r'}`,
        [sx * (barW * 0.36), L.topRailY, -0.028 * S],
        [sx * (barW * 0.36), barY, barZ],
        0.009 * S,
        matMetal,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.046 * S, 0.048 * S, 0.010 * S, 2, roleProfile.smoothness));
    const barMesh = markNamedPart(makeMesh('rack_telemetry_bar', barGeo, matTray));
    barMesh.position.set(0, barY, barZ);
    animGroup.add(barMesh);
    barGeo.dispose();

    const ledStripGeo = makeRoundedBox(barW * 0.82, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const ledStrip = makeMesh('rack_telemetry_led', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, barY, barZ + 0.022 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const finGeo = makeRoundedBox(0.012 * S, 0.030 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let f = -2; f <= 2; f++) {
      const fin = makeMesh(`rack_telemetry_fin_${f + 3}`, finGeo, matMetal);
      fin.position.set(f * (barW * 0.14), barY, barZ - 0.026 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sensorY, -0.028 * S], {
      role: 'energy_core',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('rack_calibration_prism', prismGeo, matGlow, false));
    prismGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.sensorY, -0.028 * S], {
      role: 'vfx_spinner',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.062 * S, 0.0055 * S, 8, 20);
    const ringMesh = makeMesh('rack_calibration_ring', ringGeo, matMetal);
    ringMesh.rotation.set(0.55, 0, 0.25);
    ringPivot.add(ringMesh);
    ringGeo.dispose();
  }

  // 5. Sockets & collider
  addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.dripMatTopY, 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_flask_rack',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}