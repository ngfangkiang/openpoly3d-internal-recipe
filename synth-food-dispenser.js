// Asset: synth_food_dispenser | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'synth_food_dispenser',
  name: 'Synth Food Dispenser',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_dispenser', 'customizable_colorway'],
  sceneTags: ['scifi', 'retro_tech', 'food', 'dispenser', 'vending', 'kiosk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Dispensing tray center for synth meal cubes, drink pods, or pickups',
    slot_1: 'Dispensing bay drip grate shelf for spare cups or canisters',
    top_stack: 'Front roof deck shelf in front of the nutrient canisters for small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_cream',
      options: ['orbital_cream', 'cyber_slate', 'colony_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.15,
      step: 0.05
    },
    canisterCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideRack: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Cream Dispenser',
      values: { colorway: 'orbital_cream', accentColor: '', kioskHeight: 1.85, canisterCount: 3, hasSideRack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single-Tank Unit',
      values: { colorway: 'cyber_slate', accentColor: '', kioskHeight: 1.50, canisterCount: 1, hasSideRack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Colony Ration Kiosk',
      values: { colorway: 'colony_amber', accentColor: '', kioskHeight: 2.15, canisterCount: 3, hasSideRack: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Synth Kiosk',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', kioskHeight: 1.90, canisterCount: 2, hasSideRack: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slim Dual-Hopper Station',
      values: { colorway: 'colony_amber', accentColor: '#FF3B6B', kioskHeight: 1.70, canisterCount: 2, hasSideRack: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'synth_ration_tray',
    'nutrient_canister_pack',
    'retro_canteen_stool',
    'wall_menu_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_cream', 'cyber_slate', 'colony_amber'], 'orbital_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.50, 2.15, 1.85);
  const canisterCount = clampInt(options.canisterCount, 1, 3, 3);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, canisterCount, hasSideRack, openAmount, nightMode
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
    orbital_cream: {
      chassis: '#E8E2D5', trim: '#3D4856', rubber: '#2B3038', steel: '#B8C4D0', brass: '#D4A24C',
      accent: '#00E5FF', gelA: '#00E5FF', gelB: '#FF9E2C', gelC: '#FF3B6B'
    },
    cyber_slate: {
      chassis: '#434C59', trim: '#252B34', rubber: '#1E2229', steel: '#9AA8B8', brass: '#C9973E',
      accent: '#00E5FF', gelA: '#00E5FF', gelB: '#3FB950', gelC: '#FF3B6B'
    },
    colony_amber: {
      chassis: '#D8963E', trim: '#3A342E', rubber: '#262320', steel: '#B2BCC6', brass: '#E0B454',
      accent: '#FF9E2C', gelA: '#FF9E2C', gelB: '#56A846', gelC: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_cream;
  const accentHex = resolveHex(accentColor, pal.accent);

  const footH = 0.042;
  const plinthH = 0.12;
  const bodyW = 0.86;
  const bodyD = 0.64;
  const plinthW = bodyW + 0.048;
  const plinthD = bodyD + 0.048;
  const cabBotY = footH + plinthH;
  const usableH = kioskHeight - cabBotY;
  const lowerH = usableH * 0.37;
  const bayH = usableH * 0.31;
  const upperH = usableH * 0.32;
  const bayBotY = cabBotY + lowerH;
  const bayTopY = bayBotY + bayH;
  const roofY = bayTopY + upperH;
  const bayW = bodyW + 0.016;
  const bayD = bodyD + 0.016;
  const bayBorder = 0.072;
  const bayRecessD = 0.28;
  const bayInnerW = bayW - bayBorder * 2;
  const bayInnerH = bayH - bayBorder * 2;
  const bayCenterY = bayBotY + bayH * 0.5;
  const bayFrontZ = bayD * 0.5;
  const rFoot = 0.048;
  const rCanister = 0.092;
  const canisterH = 0.30;
  const rNozzle = 0.024;
  const rKnob = 0.036;
  const rCup = 0.038;
  const rPod = 0.034;
  const rPipe = 0.016;

  const L = strictLayout({
    footH, plinthH, bodyW, bodyD, plinthW, plinthD,
    cabBotY, lowerH, bayH, upperH, bayBotY, bayTopY, roofY,
    bayW, bayD, bayBorder, bayRecessD, bayInnerW, bayInnerH, bayCenterY, bayFrontZ,
    rFoot, rCanister, canisterH, rNozzle, rKnob, rCup, rPod, rPipe,
    canisterCount, hasSideRack
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matChassis = makeMat('mat_dispenser_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_dispenser_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.14
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_dispenser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_dispenser_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_dispenser_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_dispenser_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGelA = makeMat('mat_nutrient_gel_a', 'emissive_core', {
    color: pal.gelA, roughness: 0.16, metalness: 0.05,
    emissive: pal.gelA, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: pal.gelA, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.gelA, nightEmissiveIntensity: 1.05
  });
  const matGelB = makeMat('mat_nutrient_gel_b', 'emissive_core', {
    color: pal.gelB, roughness: 0.16, metalness: 0.05,
    emissive: pal.gelB, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: pal.gelB, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.gelB, nightEmissiveIntensity: 1.05
  });
  const matGelC = makeMat('mat_nutrient_gel_c', 'emissive_core', {
    color: pal.gelC, roughness: 0.16, metalness: 0.05,
    emissive: pal.gelC, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: pal.gelC, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.gelC, nightEmissiveIntensity: 1.05
  });
  const gelMats = [matGelA, matGelB, matGelC];

  const matScreenDecal = makeCanvasDecal('mat_dispenser_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#142B42';
    ctx2d.fillRect(22, 22, w - 44, 54);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTH-CHOW 9000', w * 0.5, 58, w - 64);

    const cards = [
      { x: 26, label: 'PRO-CUBE', color: '#00E5FF', bar: 0.85 },
      { x: 184, label: 'CARB-GEL', color: '#FF9E2C', bar: 0.68 },
      { x: 342, label: 'VITA-POD', color: '#FF3B6B', bar: 0.92 }
    ];
    for (const c of cards) {
      ctx2d.fillStyle = '#16283B';
      ctx2d.fillRect(c.x, 92, 144, 118);
      ctx2d.strokeStyle = c.color;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(c.x, 92, 144, 118);
      ctx2d.fillStyle = c.color;
      ctx2d.fillRect(c.x + 22, 108, 100, 38);
      ctx2d.fillStyle = '#E8F1F5';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText(c.label, c.x + 72, 174, 130);
      ctx2d.fillStyle = '#243B55';
      ctx2d.fillRect(c.x + 14, 186, 116, 12);
      ctx2d.fillStyle = c.color;
      ctx2d.fillRect(c.x + 14, 186, Math.round(116 * c.bar), 12);
    }
    ctx2d.fillStyle = '#8FE3CF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PRESS LEVER TO SYNTHESIZE RATION', w * 0.5, 236, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_dispenser_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i + 18 - 28, 28);
      ctx2d.lineTo(i - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 36, w - 16, h - 44);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH PRESSURE', w * 0.5, 76, w - 32);
    ctx2d.fillStyle = '#D6DCE5';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SYNTH-FEED SERVICE BAY', w * 0.5, 106, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_cream;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_dispenser_chassis) matByName.mat_dispenser_chassis.color.set(p.chassis);
    if (matByName.mat_dispenser_trim) matByName.mat_dispenser_trim.color.set(p.trim);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_dispenser_steel) matByName.mat_dispenser_steel.color.set(p.steel);
    if (matByName.mat_dispenser_brass) matByName.mat_dispenser_brass.color.set(p.brass);
    if (matByName.mat_dispenser_emissive) {
      matByName.mat_dispenser_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_dispenser_emissive, aHex, 0.28);
      setNightEmissive(matByName.mat_dispenser_emissive, aHex, 1.45);
    }
    if (matByName.mat_nutrient_gel_a) {
      matByName.mat_nutrient_gel_a.color.set(p.gelA);
      setDayEmissive(matByName.mat_nutrient_gel_a, p.gelA, 0.16);
      setNightEmissive(matByName.mat_nutrient_gel_a, p.gelA, 1.05);
    }
    if (matByName.mat_nutrient_gel_b) {
      matByName.mat_nutrient_gel_b.color.set(p.gelB);
      setDayEmissive(matByName.mat_nutrient_gel_b, p.gelB, 0.16);
      setNightEmissive(matByName.mat_nutrient_gel_b, p.gelB, 1.05);
    }
    if (matByName.mat_nutrient_gel_c) {
      matByName.mat_nutrient_gel_c.color.set(p.gelC);
      setDayEmissive(matByName.mat_nutrient_gel_c, p.gelC, 0.16);
      setNightEmissive(matByName.mat_nutrient_gel_c, p.gelC, 1.05);
    }
    if (matByName.mat_dispenser_screen_decal) {
      setDayEmissive(matByName.mat_dispenser_screen_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_dispenser_screen_decal, aHex, 0.85);
    }
  });

  // 1. Leveling feet & heavy base plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.55], [L.rFoot * 0.76, L.footH + 0.012], [0, L.footH + 0.012]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dispenser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.085), 0, sz * (L.plinthD * 0.5 - 0.085));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH + 0.01, L.plinthD, 0.022, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('dispenser_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower chassis cabinet with front cooling vents
  const lowerGeo = makeRoundedBox(L.bodyW, L.lowerH + 0.016, L.bodyD, 0.032, 2, smoothVal, 0.99);
  const lowerMesh = markNamedPart(makeMesh('dispenser_lower_cabinet', lowerGeo, matChassis));
  lowerMesh.position.set(0, L.cabBotY + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const ventBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.72, L.lowerH * 0.44, 0.044, 0.024, 0.018, 0.008, { upAxis: '+z' }));
  const ventBezel = makeMesh('dispenser_lower_vent_bezel', ventBezelGeo, matTrim);
  ventBezel.position.set(0, L.cabBotY + L.lowerH * 0.42, L.bodyD * 0.5 + 0.014);
  animGroup.add(ventBezel);
  ventBezelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.62, 0.016, 0.022, 0.005, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const t = (i - 1.5) * 0.042;
    const louver = makeMesh(`dispenser_vent_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.cabBotY + L.lowerH * 0.42 + t, L.bodyD * 0.5 + 0.026);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Mid-section true hollow dispensing bay
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayRecessD, 0.018, { upAxis: '+z' }));
  const bayMesh = markNamedPart(makeMesh('dispenser_bay_shell', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const grateGeo = makeRoundedBox(L.bayInnerW - 0.024, 0.016, L.bayRecessD - 0.036, 0.006, 1, 2.6);
  const grateMesh = markNamedPart(makeMesh('dispenser_drip_grate', grateGeo, matSteel));
  grateMesh.position.set(0, L.bayBotY + L.bayBorder + 0.008, L.bayFrontZ - L.bayRecessD * 0.5);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const bayLightGeo = makeRoundedBox(L.bayInnerW * 0.72, 0.014, 0.026, 0.005, 1, 2.4);
  const bayLight = makeMesh('dispenser_bay_light', bayLightGeo, matEmissive, false);
  bayLight.position.set(0, L.bayTopY - L.bayBorder - 0.006, L.bayFrontZ - 0.065);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.58, 0], [L.rNozzle * 0.68, 0.024], [L.rNozzle, 0.044], [L.rNozzle * 1.15, 0.072], [0, 0.072]
  ], 12);
  for (const [idx, nx] of [-0.11, 0.11].entries()) {
    const nozzle = makeMesh(`dispenser_nozzle_${idx + 1}`, nozzleGeo, matBrass);
    nozzle.position.set(nx, L.bayTopY - L.bayBorder - 0.068, L.bayFrontZ - L.bayRecessD * 0.52);
    animGroup.add(nozzle);
  }
  nozzleGeo.dispose();

  // 4. Sliding meal tray (prismatic_slide) with synth ration cube & drink pod
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.bayBotY + L.bayBorder + 0.018, L.bayFrontZ - L.bayRecessD * 0.52], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * 0.12] });

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.32, 0.028, 0.19, 0.018, 0.014, 0.006, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('synth_meal_tray', trayGeo, matSteel));
  trayMesh.position.set(0, 0.014, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const cubeGeo = makeRoundedBox(0.11, 0.072, 0.10, 0.016, 2, 2.2);
  const cubeMesh = markNamedPart(makeMesh('synth_ration_cube', cubeGeo, matGelB));
  cubeMesh.position.set(-0.055, 0.052, 0.004);
  drawerOffset.add(cubeMesh);
  cubeGeo.dispose();

  const podGeo = makeLatheProfile([
    [0, 0], [L.rPod * 0.85, 0], [L.rPod, 0.075], [L.rPod * 0.82, 0.098], [L.rPod * 0.45, 0.108], [0, 0.108]
  ], 12);
  const podMesh = markNamedPart(makeMesh('synth_drink_pod', podGeo, matGelA));
  podMesh.position.set(0.075, 0.016, -0.008);
  drawerOffset.add(podMesh);
  podGeo.dispose();

  // 5. Hinged transparent dispensing bay door (door_l_pivot on -X edge, swings forward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayInnerW * 0.5 - 0.010, L.bayCenterY, L.bayFrontZ + 0.008], {
    role: 'bay_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorW = L.bayInnerW + 0.020;
  const doorH = L.bayInnerH + 0.016;
  const frameThick = 0.026;
  const frameDepth = 0.024;
  const doorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameThick, frameDepth, 0.006, 1, 2.5));
  const doorSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, doorH - frameThick * 2 + 0.008, frameDepth, 0.006, 1, 2.5));
  const doorTop = makeMesh('bay_door_frame_top', doorTopGeo, matSteel);
  doorTop.position.set(doorW * 0.5, doorH * 0.5 - frameThick * 0.5, frameDepth * 0.5);
  doorOffset.add(doorTop);
  const doorBot = makeMesh('bay_door_frame_bot', doorTopGeo, matSteel);
  doorBot.position.set(doorW * 0.5, -doorH * 0.5 + frameThick * 0.5, frameDepth * 0.5);
  doorOffset.add(doorBot);
  const doorLeft = makeMesh('bay_door_frame_l', doorSideGeo, matSteel);
  doorLeft.position.set(frameThick * 0.5, 0, frameDepth * 0.5);
  doorOffset.add(doorLeft);
  const doorRight = makeMesh('bay_door_frame_r', doorSideGeo, matSteel);
  doorRight.position.set(doorW - frameThick * 0.5, 0, frameDepth * 0.5);
  doorOffset.add(doorRight);
  doorTopGeo.dispose();
  doorSideGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - frameThick * 1.7, doorH - frameThick * 1.7, 0.008, 0.003, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('bay_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, frameDepth * 0.5);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.12, 0.026, 0.007, 1, 2.6));
  const doorHandle = markNamedPart(makeMesh('bay_door_handle', doorHandleGeo, matBrass));
  doorHandle.position.set(doorW - 0.018, 0, frameDepth + 0.012);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.044, 8);
  for (const hy of [-doorH * 0.30, doorH * 0.30]) {
    const kn = makeMesh(`bay_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matBrass);
    kn.position.set(-L.bayInnerW * 0.5 - 0.010, L.bayCenterY + hy, L.bayFrontZ + 0.008);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 6. Upper display head, recessed UI screen, control buttons & neon marquee strip
  const upperGeo = makeRoundedBox(L.bodyW, L.upperH + 0.012, L.bodyD, 0.036, 2, smoothVal, 0.95);
  const upperMesh = markNamedPart(makeMesh('dispenser_upper_head', upperGeo, matChassis));
  upperMesh.position.set(0, L.bayTopY + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const screenW = L.bodyW * 0.78;
  const screenH = L.upperH * 0.52;
  const screenY = L.bayTopY + L.upperH * 0.58;
  const screenBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(screenW, screenH, 0.056, 0.026, 0.022, 0.010, { upAxis: '+z' }));
  const screenBezel = markNamedPart(makeMesh('dispenser_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(0, screenY, L.bodyD * 0.5 + 0.020);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('dispenser_ui_screen', screenBezel, matScreenDecal, [screenW - 0.060, screenH - 0.058], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022,
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const stripGeo = makeRoundedBox(L.bodyW * 0.80, 0.020, 0.024, 0.007, 1, 2.4);
  const statusStrip = markNamedPart(makeMesh('dispenser_status_strip', stripGeo, matEmissive, false));
  statusStrip.position.set(0, L.roofY - 0.042, L.bodyD * 0.5 + 0.006);
  animGroup.add(statusStrip);
  stripGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.032, 0.024, 0.007, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const bx = (i - 1.5) * 0.11;
    const btnMat = i === 0 ? matEmissive : (i === 3 ? matBrass : matSteel);
    const btn = makeMesh(`dispenser_button_${i + 1}`, btnGeo, btnMat);
    btn.position.set(bx, L.bayTopY + L.upperH * 0.16, L.bodyD * 0.5 + 0.008);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 7. Right-side (+X) kinetic pull lever & coolant conduit
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.14, 0.11, 0.012, 1, 2.5));
  const leverHousing = markNamedPart(makeMesh('dispense_lever_housing', leverHousingGeo, matTrim));
  leverHousing.position.set(L.bodyW * 0.5 + 0.018, L.bayTopY + 0.06, 0.04);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.046, L.bayTopY + 0.06, 0.04], {
    role: 'dispense_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.72, 0, 0] });

  const leverArmGeo = makeTaperedTube([[0, 0, 0], [0.028, 0.08, 0.05], [0.032, 0.21, 0.10]], [0.014, 0.012, 0.011], 10, 8);
  const leverArm = markNamedPart(makeMesh('dispense_lever_arm', leverArmGeo, matSteel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const leverKnob = markNamedPart(makeMesh('dispense_lever_knob', leverKnobGeo, matEmissive));
  leverKnob.position.set(0.032, 0.22, 0.105);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.bodyW * 0.5 - 0.015, L.roofY - 0.12, -0.14],
    [L.bodyW * 0.5 + 0.048, L.roofY - 0.14, -0.14],
    [L.bodyW * 0.5 + 0.048, L.cabBotY + 0.12, -0.14],
    [L.bodyW * 0.5 - 0.015, L.cabBotY + 0.10, -0.14]
  ], L.rPipe, 14, 8);
  const conduitMesh = makeMesh('dispenser_side_conduit', conduitGeo, matBrass);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 8. Top roof deck & configurable nutrient hopper canisters (1..3)
  const roofDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.038, L.bodyD * 0.88, 0.014, 1, 2.6));
  const roofDeck = markNamedPart(makeMesh('dispenser_roof_deck', roofDeckGeo, matTrim));
  roofDeck.position.set(0, L.roofY + 0.014, 0);
  animGroup.add(roofDeck);
  roofDeckGeo.dispose();

  const tankBaseGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 1.12, 0], [L.rCanister * 1.06, 0.032], [L.rCanister * 0.96, 0.042], [0, 0.042]
  ], 14);
  const tankGlassGeo = makeLatheProfile([
    [0, 0], [L.rCanister, 0], [L.rCanister, L.canisterH * 0.82], [L.rCanister * 0.86, L.canisterH], [0, L.canisterH]
  ], 14);
  const tankGelGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.80, 0], [L.rCanister * 0.80, L.canisterH * 0.68], [L.rCanister * 0.68, L.canisterH * 0.74], [0, L.canisterH * 0.74]
  ], 12);
  const tankCapGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 0.94, 0], [L.rCanister * 0.82, 0.032], [L.rCanister * 0.34, 0.056], [0, 0.056]
  ], 14);

  const canisterSpacing = 0.23;
  const canisterZ = -0.08;
  for (let i = 0; i < L.canisterCount; i++) {
    const cx = (i - (L.canisterCount - 1) * 0.5) * canisterSpacing;
    const baseY = L.roofY + 0.026;
    const tBase = makeMesh(`nutrient_tank_base_${i + 1}`, tankBaseGeo, matSteel);
    tBase.position.set(cx, baseY, canisterZ);
    animGroup.add(tBase);

    const tGel = makeMesh(`nutrient_tank_gel_${i + 1}`, tankGelGeo, gelMats[i % gelMats.length], false);
    tGel.position.set(cx, baseY + 0.036, canisterZ);
    animGroup.add(tGel);

    const tGlass = makeMesh(`nutrient_tank_glass_${i + 1}`, tankGlassGeo, matGlass, false);
    tGlass.position.set(cx, baseY + 0.034, canisterZ);
    animGroup.add(tGlass);

    const tCap = makeMesh(`nutrient_tank_cap_${i + 1}`, tankCapGeo, matBrass);
    tCap.position.set(cx, baseY + 0.030 + L.canisterH, canisterZ);
    animGroup.add(tCap);

    const feedGeo = makeTaperedTube([
      [cx, baseY + 0.048 + L.canisterH, canisterZ],
      [cx, baseY + 0.095 + L.canisterH, canisterZ - 0.05],
      [cx, baseY + 0.080 + L.canisterH, canisterZ - 0.15],
      [cx, baseY - 0.010, canisterZ - 0.16]
    ], L.rPipe * 0.85, 10, 8);
    const feedPipe = makeMesh(`nutrient_feed_pipe_${i + 1}`, feedGeo, matBrass);
    animGroup.add(feedPipe);
    feedGeo.dispose();
  }
  tankBaseGeo.dispose();
  tankGlassGeo.dispose();
  tankGelGeo.dispose();
  tankCapGeo.dispose();

  // 9. Optional Left-side (-X) cup rack & badge scanner (structure knob)
  if (L.hasSideRack) {
    const rackBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.34, 0.20, 0.010, 1, 2.5));
    const rackBack = markNamedPart(makeMesh('side_cup_rack_plate', rackBackGeo, matTrim));
    rackBack.position.set(-L.bodyW * 0.5 - 0.012, L.bayCenterY + 0.04, 0.04);
    animGroup.add(rackBack);
    rackBackGeo.dispose();

    const rackShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.18, 0.006, 1, 2.5));
    const rackShelf = makeMesh('side_cup_rack_shelf', rackShelfGeo, matSteel);
    rackShelf.position.set(-L.bodyW * 0.5 - 0.056, L.bayCenterY - 0.11, 0.04);
    animGroup.add(rackShelf);
    rackShelfGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.78, 0], [L.rCup, 0.095], [L.rCup * 1.06, 0.105], [0, 0.105]
    ], 12);
    for (let ci = 0; ci < 2; ci++) {
      const cup = makeMesh(`side_rack_cup_${ci + 1}`, cupGeo, matChassis);
      cup.position.set(-L.bodyW * 0.5 - 0.062, L.bayCenterY - 0.102 + ci * 0.088, 0.04);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const scannerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.11, 0.085, 0.010, 1, 2.6));
    const scanner = markNamedPart(makeMesh('side_badge_scanner', scannerGeo, matTrim));
    scanner.position.set(-L.bodyW * 0.5 - 0.016, L.bayTopY + 0.12, 0.14);
    animGroup.add(scanner);
    scannerGeo.dispose();

    const ledGeo = makeFaceted(new THREE.OctahedronGeometry(0.014, 0));
    const led = makeMesh('side_scanner_led', ledGeo, matEmissive, false);
    led.position.set(-L.bodyW * 0.5 - 0.036, L.bayTopY + 0.14, 0.14);
    animGroup.add(led);
    ledGeo.dispose();
  }

  // 10. Back-3/4 Polish: recessed service bay, heatsink fins, hazard decal & power umbilical
  const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.66, L.lowerH + L.bayH * 0.65, 0.052, 0.032, 0.020, 0.010, { upAxis: '-z' }));
  const rearBay = markNamedPart(makeMesh('dispenser_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.cabBotY + (L.lowerH + L.bayH * 0.65) * 0.5 + 0.04, -L.bodyD * 0.5 - 0.018);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('dispenser_rear_hazard_sign', rearBay, matHazardDecal, [0.34, 0.17], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.020,
    surfaceOffset: 0.0045,
    offsetUV: [0, 0.12],
    parent: animGroup
  });

  const finGeo = makeRoundedBox(L.bodyW * 0.56, 0.016, 0.042, 0.004, 1, 2.4);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`dispenser_rear_heatsink_${fi + 1}`, finGeo, matSteel);
    fin.position.set(0, L.bayTopY + L.upperH * 0.30 + fi * 0.044, -L.bodyD * 0.5 - 0.016);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.10, 0.068, 0.012, 1, 2.5));
  const rearJunction = makeMesh('dispenser_power_junction', rearJunctionGeo, matRubber);
  rearJunction.position.set(-0.18, L.cabBotY + 0.08, -L.bodyD * 0.5 - 0.024);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-0.18, L.cabBotY + 0.11, -L.bodyD * 0.5 - 0.04],
    [-0.12, L.cabBotY + 0.06, -L.bodyD * 0.5 - 0.09],
    [0.06, L.cabBotY + 0.14, -L.bodyD * 0.5 - 0.07],
    [0.14, L.cabBotY + 0.24, -L.bodyD * 0.5 - 0.015]
  ], 0.018, 12, 8);
  const cableMesh = makeMesh('dispenser_power_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // Rear stabilizer brace struts into plinth
  makeStrutBetween('rear_brace_l', [-0.28, L.cabBotY + 0.16, -L.bodyD * 0.5], [-0.30, L.footH + 0.05, -L.plinthD * 0.5 + 0.012], 0.014, matSteel, { parent: animGroup });
  makeStrutBetween('rear_brace_r', [0.28, L.cabBotY + 0.16, -L.bodyD * 0.5], [0.30, L.footH + 0.05, -L.plinthD * 0.5 + 0.012], 0.014, matSteel, { parent: animGroup });

  // Corner bumper trim plates
  const bumperPts = [[-0.028, -0.028], [0.028, -0.028], [0.028, 0.028], [-0.010, 0.028], [-0.028, 0.010]];
  const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bumperPts, 0.026, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`dispenser_front_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matBrass);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.028), L.cabBotY + 0.045, L.bodyD * 0.5 + 0.008);
    if (sx < 0) bumper.rotation.z = Math.PI * 0.5;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Sockets & Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.056, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bayBotY + L.bayBorder + 0.018, L.bayFrontZ - L.bayRecessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.034, 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dispenser_body',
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