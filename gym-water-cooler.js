// Asset: gym_water_cooler | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Floor-standing athletic hydration station with hinged lower cabinet, sliding drip tray, dual push-taps, 5-gallon jug, and optional side cup dispenser.
// Rig: hinge_mechanism (door_front_pivot, tray_drip_pivot, tap_cold_pivot, tap_hot_pivot) | Align: bottom-only

export const meta = {
  id: 'gym_water_cooler',
  name: 'Gym Water Cooler',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_cabinet', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'water_cooler', 'hydration', 'appliance', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'On the stainless drip tray grate beneath the dispensing spouts for cups or shaker bottles',
    interior_socket: 'Inside the lower hinged storage cabinet shelf for spare bottles or gym towels',
    top_stack: 'Top center cap of the 5-gallon water jug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_slate',
      options: ['pro_slate', 'arctic_white', 'titanium_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.32,
      max: 0.44,
      step: 0.02
    },
    hasCupDispenser: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Slate Hydration Station',
      values: { colorway: 'pro_slate', accentColor: '', widthSpan: 0.36, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Cooler',
      values: { colorway: 'arctic_white', accentColor: '', widthSpan: 0.32, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Titanium Open Service',
      values: { colorway: 'titanium_volt', accentColor: '', widthSpan: 0.44, hasCupDispenser: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gym Glow Station',
      values: { colorway: 'pro_slate', accentColor: '#00E5FF', widthSpan: 0.38, hasCupDispenser: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Cooler',
      values: { colorway: 'arctic_white', accentColor: '#3FB950', widthSpan: 0.40, hasCupDispenser: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_locker_bank',
    'gym_towel_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_slate', 'arctic_white', 'titanium_volt'], 'pro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.32, 0.44, 0.36);
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasCupDispenser, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_slate:     { body: '#363D47', panel: '#252A32', steel: '#BCC6D1', rubber: '#1F2329', cold: '#2F6FD6', hot: '#D9463E', glow: '#00E5FF', water: '#4DC4F0', jug: '#9EE0FA', towel: '#E8EDF2' },
    arctic_white:  { body: '#E5EAF0', panel: '#C8D1DC', steel: '#C4CFD9', rubber: '#333942', cold: '#2678E8', hot: '#E04F44', glow: '#2FD6FF', water: '#52CCF5', jug: '#A6E6FF', towel: '#2F6FD6' },
    titanium_volt: { body: '#49505C', panel: '#2B3038', steel: '#B2BDC9', rubber: '#1C2026', cold: '#2B8AE8', hot: '#E85A34', glow: '#A3E635', water: '#46BFE8', jug: '#98DCF5', towel: '#3A414A' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const bodyW = widthSpan * S;
  const bodyD = 0.38 * S;
  const footH = 0.032 * S;
  const cabH = 0.44 * S;
  const beltH = 0.024 * S;
  const bayBoxH = 0.34 * S;
  const headerH = 0.145 * S;
  const topCapH = 0.032 * S;
  const wallT = 0.028 * S;
  const bayBorder = 0.038 * S;
  const bayDepth = 0.145 * S;
  const doorW = bodyW - 0.046 * S;
  const doorH = cabH - 0.044 * S;
  const doorT = 0.022 * S;
  const cabCenterY = footH + cabH * 0.5;
  const beltY = footH + cabH + beltH * 0.5;
  const bayCenterY = footH + cabH + beltH + bayBoxH * 0.5;
  const headerCenterY = footH + cabH + beltH + bayBoxH + headerH * 0.5;
  const cabinetTopY = footH + cabH + beltH + bayBoxH + headerH;
  const collarY = cabinetTopY + topCapH;
  const rJug = Math.min(bodyW, bodyD) * 0.37;
  const jugH = 0.43 * S;
  const trayW = bodyW - bayBorder * 2 - 0.012 * S;
  const trayH = 0.044 * S;
  const trayD = bayDepth - 0.012 * S;
  const trayStroke = 0.095 * S;
  const rCupTube = 0.044 * S;
  const cupTubeH = 0.36 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyD, footH, cabH, beltH, bayBoxH, headerH, topCapH,
    wallT, bayBorder, bayDepth, doorW, doorH, doorT,
    cabCenterY, beltY, bayCenterY, headerCenterY, cabinetTopY, collarY,
    rJug, jugH, trayW, trayH, trayD, trayStroke, rCupTube, cupTubeH
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35, weathering: roleProfile.weatheringPreset
  });
  const matPanel = makeMat('mat_cooler_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.52, metalness: 0.12, hdrMetalness: 0.28, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_cooler_dark_metal', 'metal_hardware', {
    color: '#2B3038', roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matColdTap = makeMat('mat_cooler_cold_tap', 'cloth_accent', {
    color: pal.cold, roughness: 0.38, metalness: 0.06
  });
  const matHotTap = makeMat('mat_cooler_hot_tap', 'cloth_accent', {
    color: pal.hot, roughness: 0.38, metalness: 0.06
  });
  const matCup = makeMat('mat_cooler_cup', 'cloth_accent', {
    color: '#F3EFE6', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowel = makeMat('mat_cooler_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matJugGlass = makeMat('mat_cooler_jug_glass', 'glass_clear', {
    color: pal.jug, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matWater = makeMat('mat_cooler_water', 'secondary_trim', {
    color: pal.water, roughness: 0.12, metalness: 0.08
  });
  const matGlow = makeMat('mat_cooler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_cooler_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E344B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(62, h * 0.52, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(62, h * 0.52 - 38);
    ctx2d.lineTo(42, h * 0.52 - 6);
    ctx2d.lineTo(82, h * 0.52 - 6);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('4.0°C CHILLED', 108, 92, w - 132);
    ctx2d.fillStyle = '#7CC6E8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HYDRATION STATION · FILTER OK', 108, 140, w - 132);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#26384B';
      ctx2d.fillRect(108 + i * 56, 174, 44, 34);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_cooler_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('GYM-H2O PRO SERIES', 18, 42, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('220-240V ~ 50Hz | 480W', 18, 76, w - 36);
    ctx2d.fillText('R600a CHILLER UNIT', 18, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_panel) matByName.mat_cooler_panel.color.set(p.panel);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_cold_tap) matByName.mat_cooler_cold_tap.color.set(p.cold);
    if (matByName.mat_cooler_hot_tap) matByName.mat_cooler_hot_tap.color.set(p.hot);
    if (matByName.mat_cooler_towel) matByName.mat_cooler_towel.color.set(p.towel);
    if (matByName.mat_cooler_water) matByName.mat_cooler_water.color.set(p.water);
    if (matByName.mat_cooler_jug_glass) matByName.mat_cooler_jug_glass.color.set(p.jug);
    if (matByName.mat_cooler_glow) {
      matByName.mat_cooler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cooler_glow, gHex, 1.45);
    }
    if (matByName.mat_cooler_display_decal) {
      setDayEmissive(matByName.mat_cooler_display_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_cooler_display_decal, gHex, 0.85);
    }
  });

  // 1. Rubber leveling feet & base plinth
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.65], [rFoot * 0.72, L.footH + 0.01 * S], [0, L.footH + 0.01 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower storage cabinet (hollow recessed cavity for openable front door)
  const cabGeo = makeRecessedPanel(L.bodyW, L.cabH, L.bodyD, L.wallT, L.bodyD * 0.72, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cooler_lower_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const innerShelf = makeMesh('cooler_cabinet_shelf', makeRoundedBox(L.bodyW - L.wallT * 2 - 0.012 * S, 0.016 * S, L.bodyD * 0.62, 0.004 * S, 1, 2.5), matSteel);
  innerShelf.position.set(0, L.cabCenterY - 0.02 * S, -0.02 * S);
  animGroup.add(innerShelf);

  const rTowel = 0.044 * S;
  const towelGeo = makeLatheProfile([[0, 0], [rTowel, 0], [rTowel * 0.98, 0.16 * S], [0, 0.16 * S]], 12);
  const towelMesh = markNamedPart(makeMesh('cooler_spare_towel', towelGeo, matTowel));
  towelMesh.rotation.z = Math.PI * 0.5;
  towelMesh.position.set(0.08 * S, L.cabCenterY + 0.032 * S, -0.03 * S);
  animGroup.add(towelMesh);
  towelGeo.dispose();

  // 3. Hinged lower cabinet door (hinged on -X edge, swings outward toward +Z via -Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_front_pivot', animGroup, [-L.doorW * 0.5, L.cabCenterY, L.bodyD * 0.5 + 0.006 * S], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_front_offset', { rot: [0, -openAmount * 1.42, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.008 * S, 2, L.smooth));
  const doorPanel = markNamedPart(makeMesh('cooler_door_panel', doorPanelGeo, matPanel));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorHandle = makeMesh('cooler_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matSteel);
  doorHandle.position.set(L.doorW - 0.032 * S, 0.04 * S, L.doorT + 0.011 * S);
  doorOffset.add(doorHandle);

  const louverGeo = makeRoundedBox(L.doorW * 0.62, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`cooler_door_louver_${i + 1}`, louverGeo, matDarkMetal);
    louver.position.set(L.doorW * 0.44, -L.doorH * 0.24 - i * 0.028 * S, L.doorT + 0.005 * S);
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 8);
  for (const [hIdx, hy] of [-L.doorH * 0.32, L.doorH * 0.32].entries()) {
    const hinge = makeMesh(`cooler_door_hinge_${hIdx + 1}`, hingeGeo, matSteel);
    hinge.position.set(-L.doorW * 0.5, L.cabCenterY + hy, L.bodyD * 0.5);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 4. Mid-waist steel accent belt (cleanly separates lower cabinet from dispensing housing)
  const midBelt = markNamedPart(makeMesh('cooler_waist_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, L.beltH, L.bodyD + 0.014 * S, 0.008 * S, 2, L.smooth)), matSteel));
  midBelt.position.set(0, L.beltY, 0);
  animGroup.add(midBelt);

  // 5. Recessed dispensing bay housing
  const bayGeo = makeRecessedPanel(L.bodyW, L.bayBoxH, L.bodyD, L.bayBorder, L.bayDepth, 0.012 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('cooler_dispense_housing', bayGeo, matBody));
  bayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayBackZ = L.bodyD * 0.5 - L.bayDepth;
  const backsplash = makeMesh('cooler_bay_backsplash', makeRoundedBox(L.bodyW - L.bayBorder * 2 - 0.012 * S, L.bayBoxH - L.bayBorder * 2 - 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matSteel);
  backsplash.position.set(0, L.bayCenterY, bayBackZ + 0.006 * S);
  animGroup.add(backsplash);

  const bayLight = makeMesh('cooler_bay_downlight', makeRoundedBox(L.trayW * 0.68, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.5), matGlow, false);
  bayLight.position.set(0, L.bayCenterY + L.bayBoxH * 0.5 - L.bayBorder - 0.006 * S, bayBackZ + L.bayDepth * 0.45);
  animGroup.add(bayLight);

  // 6. Dual articulated dispensing taps (cold & hot)
  const tapY = L.bayCenterY + L.bayBoxH * 0.5 - L.bayBorder - 0.032 * S;
  const tapZ = bayBackZ + L.bayDepth * 0.54;
  const rNozzle = 0.012 * S;
  const nozzleGeo = makeLatheProfile([[0, 0], [rNozzle * 0.65, 0], [rNozzle * 0.85, 0.026 * S], [rNozzle * 1.15, 0.038 * S], [0, 0.038 * S]], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4));

  for (const [tapTag, tapX, tapMat, isHot] of [['cold', -0.056 * S, matColdTap, false], ['hot', 0.056 * S, matHotTap, true]]) {
    const tapPivot = markNamedPart(mountPivotAtLocal(`tap_${tapTag}_pivot`, animGroup, [tapX, tapY, tapZ], {
      role: 'dispenser_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 0] },
      defaultOpenRatio: 0
    }));
    const tapOffset = makeOffsetGroup(tapPivot, `tap_${tapTag}_offset`, { rot: [0, 0, 0] });

    const collar = makeMesh(`cooler_tap_${tapTag}_collar`, makeRoundedBox(0.044 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.5), matDarkMetal);
    collar.position.set(0, 0.014 * S, -0.004 * S);
    const nozzle = makeMesh(`cooler_tap_${tapTag}_nozzle`, nozzleGeo, matSteel);
    nozzle.position.set(0, -0.024 * S, 0.004 * S);
    const paddle = makeMesh(`cooler_tap_${tapTag}_paddle`, paddleGeo, tapMat);
    paddle.position.set(0, -0.048 * S, -0.014 * S);
    tapOffset.add(collar, nozzle, paddle);

    if (isHot) {
      const safetyTab = makeMesh('cooler_tap_hot_safety', makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
      safetyTab.position.set(0, -0.014 * S, -0.024 * S);
      tapOffset.add(safetyTab);
    }
  }
  nozzleGeo.dispose();
  paddleGeo.dispose();

  // 7. Removable sliding drip tray (prismatic_slide)
  const trayY = L.bayCenterY - L.bayBoxH * 0.5 + L.bayBorder + L.trayH * 0.5 + 0.002 * S;
  const trayPivot = markNamedPart(mountPivotAtLocal('tray_drip_pivot', animGroup, [0, trayY, bayBackZ + L.trayD * 0.5 + 0.008 * S], {
    role: 'drip_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount * 0.35
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_drip_offset', { pos: [0, 0, openAmount * 0.35 * L.trayStroke] });

  const trayBasin = markNamedPart(makeMesh('cooler_drip_basin', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.68, 0.006 * S, { upAxis: '+y' }), matRubber));
  trayOffset.add(trayBasin);

  const gratePlate = makeMesh('cooler_drip_grate', makeRoundedBox(L.trayW - 0.016 * S, 0.008 * S, L.trayD - 0.016 * S, 0.003 * S, 1, 2.5), matSteel);
  gratePlate.position.set(0, L.trayH * 0.5 + 0.002 * S, 0);
  trayOffset.add(gratePlate);

  const grateRibGeo = makeRoundedBox(L.trayW - 0.032 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`cooler_drip_rib_${i + 1}`, grateRibGeo, matDarkMetal);
    rib.position.set(0, L.trayH * 0.5 + 0.008 * S, -L.trayD * 0.30 + i * (L.trayD * 0.20));
    trayOffset.add(rib);
  }
  grateRibGeo.dispose();

  // 8. Upper fascia header, telemetry display bezel & LED indicators
  const headerMesh = markNamedPart(makeMesh('cooler_header_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.headerH, L.bodyD, 0.014 * S, 2, L.smooth)), matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);

  const screenBezelW = L.bodyW * 0.68;
  const screenBezelH = L.headerH * 0.56;
  const screenBezel = markNamedPart(makeMesh('cooler_display_bezel', bakeConvexEdgeHighlight(makeRoundedBox(screenBezelW, screenBezelH, 0.018 * S, 0.006 * S, 2, 2.5)), matDarkMetal));
  screenBezel.position.set(-L.bodyW * 0.08, L.headerCenterY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('cooler_display_screen', screenBezel, matDisplayDecal, [screenBezelW * 0.88, screenBezelH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rLed = 0.0085 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  for (const [idx, ly, lMat] of [[1, 0.026 * S, matGlow], [2, 0, matColdTap], [3, -0.026 * S, matHotTap]]) {
    const led = makeMesh(`cooler_status_led_${idx}`, ledGeo, lMat, false);
    led.position.set(L.bodyW * 0.36, L.headerCenterY + ly, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 9. Top cap & jug seat collar
  const topCap = markNamedPart(makeMesh('cooler_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.topCapH, L.bodyD * 0.96, 0.012 * S, 2, L.smooth)), matPanel));
  topCap.position.set(0, L.cabinetTopY + L.topCapH * 0.5, 0);
  animGroup.add(topCap);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rJug * 0.72, 0],
    [L.rJug * 0.74, 0.020 * S],
    [L.rJug * 0.56, 0.036 * S],
    [0, 0.036 * S]
  ], 16);
  const jugCollar = markNamedPart(makeMesh('cooler_jug_collar', collarGeo, matSteel));
  jugCollar.position.set(0, L.collarY - 0.006 * S, 0);
  animGroup.add(jugCollar);
  collarGeo.dispose();

  // 10. 5-gallon translucent polycarbonate water jug + opaque inner chilled water volume
  const waterGeo = makeLatheProfile([
    [0, 0.03 * S],
    [L.rJug * 0.44, 0.03 * S],
    [L.rJug * 0.88, 0.095 * S],
    [L.rJug * 0.90, L.jugH * 0.74],
    [0, L.jugH * 0.74]
  ], 14);
  const waterMesh = markNamedPart(makeMesh('cooler_water_volume', waterGeo, matWater, false));
  waterMesh.position.set(0, L.collarY + 0.012 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const jugGeo = makeLatheProfile([
    [0, 0],
    [L.rJug * 0.34, 0],
    [L.rJug * 0.36, 0.045 * S],
    [L.rJug * 0.96, 0.105 * S],
    [L.rJug, 0.14 * S],
    [L.rJug, L.jugH * 0.38],
    [L.rJug * 0.93, L.jugH * 0.42],
    [L.rJug, L.jugH * 0.46],
    [L.rJug, L.jugH * 0.68],
    [L.rJug * 0.93, L.jugH * 0.72],
    [L.rJug, L.jugH * 0.76],
    [L.rJug * 0.95, L.jugH * 0.88],
    [L.rJug * 0.72, L.jugH * 0.97],
    [0, L.jugH]
  ], 18);
  const jugMesh = markNamedPart(makeMesh('cooler_water_jug', jugGeo, matJugGlass, false));
  jugMesh.position.set(0, L.collarY + 0.010 * S, 0);
  animGroup.add(jugMesh);
  jugGeo.dispose();

  const sealGeo = makeLatheProfile([[0, 0], [L.rJug * 0.42, 0], [L.rJug * 0.42, 0.024 * S], [0, 0.024 * S]], 14);
  const neckSeal = makeMesh('cooler_jug_seal_ring', sealGeo, matColdTap);
  neckSeal.position.set(0, L.collarY + 0.022 * S, 0);
  animGroup.add(neckSeal);
  sealGeo.dispose();

  const topJugCap = makeMesh('cooler_jug_base_cap', makeRoundedBox(L.rJug * 0.65, 0.018 * S, L.rJug * 0.65, 0.008 * S, 2, 2.5), matColdTap);
  topJugCap.position.set(0, L.collarY + L.jugH + 0.014 * S, 0);
  animGroup.add(topJugCap);

  // 11. Optional side cup dispenser (+X side)
  if (hasCupDispenser) {
    const cupX = L.bodyW * 0.5 + L.rCupTube + 0.022 * S;
    const cupBaseY = L.bayCenterY - 0.06 * S;
    const cupMidY = cupBaseY + L.cupTubeH * 0.5;

    for (const [bIdx, by] of [cupBaseY + 0.07 * S, cupBaseY + L.cupTubeH - 0.07 * S].entries()) {
      makeStrutBetween(
        `cooler_cup_bracket_${bIdx + 1}`,
        [L.bodyW * 0.5 - 0.016 * S, by, 0],
        [cupX, by, 0],
        0.012 * S,
        matSteel,
        { parent: animGroup, embed: 0.012 * S }
      );
      const ringGeo = makeLatheProfile([[0, 0], [L.rCupTube + 0.008 * S, 0], [L.rCupTube + 0.008 * S, 0.018 * S], [0, 0.018 * S]], 14);
      const ring = makeMesh(`cooler_cup_collar_${bIdx + 1}`, ringGeo, matDarkMetal);
      ring.position.set(cupX, by - 0.009 * S, 0);
      animGroup.add(ring);
      ringGeo.dispose();
    }

    const cupStackGeo = makeLatheProfile([
      [0, 0],
      [L.rCupTube * 0.68, 0],
      [L.rCupTube * 0.80, L.cupTubeH * 0.72],
      [0, L.cupTubeH * 0.72]
    ], 12);
    const cupStack = makeMesh('cooler_cup_stack', cupStackGeo, matCup, false);
    cupStack.position.set(cupX, cupBaseY + 0.022 * S, 0);
    animGroup.add(cupStack);
    cupStackGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0],
      [L.rCupTube, 0],
      [L.rCupTube, L.cupTubeH],
      [0, L.cupTubeH]
    ], 14);
    const cupTube = markNamedPart(makeMesh('cooler_cup_dispenser_tube', tubeGeo, matJugGlass, false));
    cupTube.position.set(cupX, cupBaseY, 0);
    animGroup.add(cupTube);
    tubeGeo.dispose();

    const cupLidGeo = makeLatheProfile([
      [0, 0],
      [L.rCupTube + 0.007 * S, 0],
      [L.rCupTube + 0.005 * S, 0.024 * S],
      [L.rCupTube * 0.75, 0.032 * S],
      [0, 0.032 * S]
    ], 14);
    const cupLid = makeMesh('cooler_cup_dispenser_lid', cupLidGeo, matDarkMetal);
    cupLid.position.set(cupX, cupBaseY + L.cupTubeH - 0.004 * S, 0);
    animGroup.add(cupLid);
    cupLidGeo.dispose();

    const cupLipGeo = makeLatheProfile([
      [0, 0],
      [L.rCupTube * 1.08, 0],
      [L.rCupTube * 0.96, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    const cupLip = makeMesh('cooler_cup_dispenser_lip', cupLipGeo, matDarkMetal);
    cupLip.position.set(cupX, cupBaseY - 0.022 * S, 0);
    animGroup.add(cupLip);
    cupLipGeo.dispose();

    const sideAccent = makeMesh('cooler_cup_accent_ring', makeRoundedBox(0.012 * S, L.cupTubeH * 0.14, 0.018 * S, 0.004 * S, 1, 2.5), matColdTap);
    sideAccent.position.set(cupX + L.rCupTube + 0.002 * S, cupMidY, 0);
    animGroup.add(sideAccent);
  }

  // 12. Rear service condenser coil, cooling fins, power grommet & spec decal (-Z face)
  const rearZ = -L.bodyD * 0.5;
  const coilTopY = L.cabinetTopY - 0.08 * S;
  const coilBotY = L.footH + 0.18 * S;
  const coilHalfW = L.bodyW * 0.34;

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cooler_rear_manifold_${sx > 0 ? 'l' : 'r'}`,
      [sx * coilHalfW, coilBotY, rearZ - 0.018 * S],
      [sx * coilHalfW, coilTopY, rearZ - 0.018 * S],
      0.008 * S,
      matDarkMetal,
      { parent: animGroup, embed: 0.006 * S }
    );
    makeStrutBetween(
      `cooler_rear_standoff_top_${sx > 0 ? 'l' : 'r'}`,
      [sx * coilHalfW, coilTopY - 0.03 * S, rearZ + 0.012 * S],
      [sx * coilHalfW, coilTopY - 0.03 * S, rearZ - 0.018 * S],
      0.007 * S,
      matSteel,
      { parent: animGroup, embed: 0.006 * S }
    );
    makeStrutBetween(
      `cooler_rear_standoff_bot_${sx > 0 ? 'l' : 'r'}`,
      [sx * coilHalfW, coilBotY + 0.03 * S, rearZ + 0.012 * S],
      [sx * coilHalfW, coilBotY + 0.03 * S, rearZ - 0.018 * S],
      0.007 * S,
      matSteel,
      { parent: animGroup, embed: 0.006 * S }
    );
  }

  for (let i = 0; i < 7; i++) {
    const fy = coilBotY + 0.04 * S + i * ((coilTopY - coilBotY - 0.08 * S) / 6);
    makeStrutBetween(
      `cooler_rear_coil_fin_${i + 1}`,
      [-coilHalfW, fy, rearZ - 0.018 * S],
      [coilHalfW, fy, rearZ - 0.018 * S],
      0.0045 * S,
      matDarkMetal,
      { parent: animGroup, embed: 0.005 * S }
    );
  }

  const rearServicePlate = markNamedPart(makeMesh('cooler_rear_service_plate', makeRoundedBox(L.bodyW * 0.72, 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.5), matPanel));
  rearServicePlate.position.set(0, L.footH + 0.085 * S, rearZ - 0.006 * S);
  animGroup.add(rearServicePlate);

  mountSurfaceDecal('cooler_rear_spec_plate', rearServicePlate, matRearSpecDecal, [L.bodyW * 0.42, 0.072 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.08, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordGrommet = makeMesh('cooler_power_grommet', makeRoundedBox(0.032 * S, 0.022 * S, 0.008 * S, 1, 2.5), matRubber);
  cordGrommet.position.set(L.bodyW * 0.24, L.footH + 0.085 * S, rearZ - 0.014 * S);
  animGroup.add(cordGrommet);

  // 13. Standard sockets & analytical colliders
  addSocket('cup_slot', trayOffset, [0, L.trayH * 0.5 + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [-0.04 * S, L.cabCenterY + 0.008 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.collarY + L.jugH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([cabMesh, bayMesh, headerMesh], {
    name: 'col_cooler_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_cooler_jug',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.collarY + L.jugH * 0.52, 0],
    radius: L.rJug,
    height: L.jugH,
    axis: 'y',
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