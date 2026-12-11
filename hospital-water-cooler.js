// Asset: hospital_water_cooler | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical freestanding water cooler with 5-gallon carboy, recessed dispenser bay, hinged lower cabinet & side cup dispenser.
export const meta = {
  id: 'hospital_water_cooler',
  name: 'Hospital Water Cooler',
  pack: 'hospital_clinic',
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
  affordances: ['placeable_floor', 'openable_cabinet', 'water_dispenser', 'hospital_fixture'],
  sceneTags: ['hospital', 'clinic', 'water_cooler', 'dispenser', 'medical', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray grate center for placing paper cups or reusable water bottles',
    interior_socket: 'Inside lower storage cabinet shelf for spare cup sleeves or sanitizing supplies',
    top_stack: 'Top collar mount for 5-gallon water carboy or filtration cap'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'sterile_mint', 'stainless_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.12,
      step: 0.04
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
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Cooler',
      values: { colorway: 'clinical_white', accentColor: '', bodyHeight: 0.98, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Unit',
      values: { colorway: 'sterile_mint', accentColor: '', bodyHeight: 0.86, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Tall Ward Dispenser (Open)',
      values: { colorway: 'stainless_ward', accentColor: '', bodyHeight: 1.12, hasCupDispenser: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Shift Ward Glow',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', bodyHeight: 1.00, hasCupDispenser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Mint Dispensary',
      values: { colorway: 'sterile_mint', accentColor: '#FF9E2C', bodyHeight: 0.94, hasCupDispenser: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_waiting_chair',
    'clinic_hand_sanitizer_stand',
    'medical_supply_cart',
    'hospital_privacy_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'sterile_mint', 'stainless_ward'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.86, 1.12, 0.98);
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasCupDispenser, openAmount, nightMode, scale: S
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
    clinical_white: {
      shell: '#F2F5F8', trim: '#DCE4EC', bezel: '#4E5A68', steel: '#BCC8D4',
      jug: '#8ED6F5', water: '#4AB8E8', glow: '#00E5FF', hot: '#E04848', cold: '#2F88E6'
    },
    sterile_mint: {
      shell: '#E4F2EE', trim: '#B8DDD3', bezel: '#3E5956', steel: '#B4C4CE',
      jug: '#89DCF2', water: '#3FB4DC', glow: '#38F2D6', hot: '#E04F4F', cold: '#2580D8'
    },
    stainless_ward: {
      shell: '#C4CFD9', trim: '#8F9CA8', bezel: '#323A44', steel: '#D0DBE4',
      jug: '#8FD3F4', water: '#3DAEE0', glow: '#40E0FF', hot: '#DC4444', cold: '#2B7CD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.45;
  const footH = 0.032 * S;
  const plinthH = 0.048 * S;
  const bodyW = 0.36 * S;
  const bodyD = 0.38 * S;
  const towerH = bodyHeight * S;
  const cabH = towerH * 0.46;
  const beltH = 0.018 * S;
  const alcoveH = towerH * 0.34;
  const headerH = towerH * 0.20;
  const cabBotY = footH + plinthH;
  const cabTopY = cabBotY + cabH;
  const alcoveBotY = cabTopY + beltH;
  const alcoveTopY = alcoveBotY + alcoveH;
  const topY = alcoveTopY + headerH;
  const rJug = 0.132 * S;
  const jugH = 0.43 * S;
  const rCupTube = 0.042 * S;
  const cupTubeH = 0.35 * S;

  const L = strictLayout({
    S, smooth, footH, plinthH, bodyW, bodyD, towerH,
    cabH, beltH, alcoveH, headerH, cabBotY, cabTopY,
    alcoveBotY, alcoveTopY, topY, rJug, jugH, rCupTube, cupTubeH
  });

  const matShell = makeMat('mat_cooler_shell', 'primary_surface', {
    color: pal.shell,
    roughness: colorway === 'stainless_ward' ? 0.30 : 0.42,
    metalness: colorway === 'stainless_ward' ? 0.48 : 0.04,
    hdrMetalness: colorway === 'stainless_ward' ? 0.82 : 0.06
  });
  const matTrim = makeMat('mat_cooler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matBezel = makeMat('mat_cooler_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.56, metalness: 0.12
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_cooler_paper', 'cloth_accent', {
    color: '#F7F5EE', roughness: 0.80, metalness: 0.0
  });
  const matHot = makeMat('mat_tap_hot', 'cloth_accent', {
    color: pal.hot, roughness: 0.36, metalness: 0.04
  });
  const matCold = makeMat('mat_tap_cold', 'cloth_accent', {
    color: pal.cold, roughness: 0.36, metalness: 0.04
  });
  const matWater = makeMat('mat_cooler_water', 'primary_surface', {
    color: pal.water, roughness: 0.12, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.22
  });
  const matGlassJug = makeMat('mat_cooler_jug_glass', 'glass_clear', {
    color: pal.jug, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matCupTube = makeMat('mat_cup_tube_glass', 'glass_clear', {
    color: '#D8ECF4', roughness: 0.16, metalness: 0.08,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_cooler_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_power_led', 'emissive_core', {
    color: '#38D96C', roughness: 0.14, metalness: 0.05,
    emissive: '#38D96C', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#38D96C', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38D96C', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_shell) {
      matByName.mat_cooler_shell.color.set(p.shell);
      setBasePbr(matByName.mat_cooler_shell, {
        roughness: applied.colorway === 'stainless_ward' ? 0.30 : 0.42,
        metalness: applied.colorway === 'stainless_ward' ? 0.48 : 0.04,
        hdrMetalness: applied.colorway === 'stainless_ward' ? 0.82 : 0.06
      });
    }
    if (matByName.mat_cooler_trim) matByName.mat_cooler_trim.color.set(p.trim);
    if (matByName.mat_cooler_bezel) matByName.mat_cooler_bezel.color.set(p.bezel);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_cooler_jug_glass) matByName.mat_cooler_jug_glass.color.set(p.jug);
    if (matByName.mat_cooler_water) {
      matByName.mat_cooler_water.color.set(p.water);
      setDayEmissive(matByName.mat_cooler_water, p.water, 0.04);
      setNightEmissive(matByName.mat_cooler_water, p.water, 0.22);
    }
    if (matByName.mat_tap_hot) matByName.mat_tap_hot.color.set(p.hot);
    if (matByName.mat_tap_cold) matByName.mat_tap_cold.color.set(p.cold);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_led, gHex, 0.18);
      setNightEmissive(matByName.mat_cooler_led, gHex, 1.45);
    }
    if (matByName.mat_power_led) {
      setDayEmissive(matByName.mat_power_led, '#38D96C', 0.22);
      setNightEmissive(matByName.mat_power_led, '#38D96C', 1.25);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S],
    [0.020 * S, L.footH], [0.020 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.014 * S, L.plinthH + 0.008 * S, L.bodyD - 0.014 * S, 0.010 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('cooler_plinth', plinthGeo, matBezel));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Storage Cabinet (True Recessed Front Cavity + Interior Shelf & Supplies)
  const cabGeo = makeRecessedPanel(L.bodyW, L.cabH, L.bodyD, 0.026 * S, L.bodyD * 0.78, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cooler_lower_cabinet', cabGeo, matShell));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const shelfGeo = makeRoundedBox(L.bodyW - 0.062 * S, 0.014 * S, L.bodyD * 0.64, 0.004 * S, 1, 2.6);
  const shelfMesh = makeMesh('cooler_cabinet_shelf', shelfGeo, matSteel);
  shelfMesh.position.set(0, L.cabBotY + L.cabH * 0.50, -0.02 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.038 * S, 0.14 * S], [0.036 * S, 0.145 * S], [0, 0.145 * S]
  ], 10);
  for (const [si, sx] of [[-0.075, -0.075], [0.005, 0.005]].entries()) {
    const sleeve = makeMesh(`cooler_spare_cups_${si + 1}`, sleeveGeo, matPaper);
    sleeve.position.set(sx[0] * S, L.cabBotY + L.cabH * 0.50 + 0.007 * S, -0.02 * S);
    animGroup.add(sleeve);
  }
  sleeveGeo.dispose();

  const sanGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.08 * S], [0.012 * S, 0.105 * S],
    [0.012 * S, 0.125 * S], [0, 0.125 * S]
  ], 10);
  const sanBottle = makeMesh('cooler_sanitizer_refill', sanGeo, matTrim);
  sanBottle.position.set(0.085 * S, L.cabBotY + L.cabH * 0.50 + 0.007 * S, -0.01 * S);
  animGroup.add(sanBottle);
  sanGeo.dispose();

  // 3. Hinged Front Cabinet Door (Hinged at +X, swings outward +Z via +Y rotation)
  const doorW = L.bodyW - 0.024 * S;
  const doorH = L.cabH - 0.020 * S;
  const doorThick = 0.022 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5 - 0.014 * S, L.cabBotY + L.cabH * 0.5, L.bodyD * 0.5 + 0.003 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.55, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, L.smooth));
  const doorPanel = markNamedPart(makeMesh('cooler_cabinet_door', doorPanelGeo, matTrim));
  doorPanel.position.set(-doorW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const handleBar = makeMesh('cooler_door_handle', handleBarGeo, matSteel);
  handleBar.position.set(-doorW + 0.036 * S, 0.04 * S, doorThick + 0.020 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const hy of [-0.045, 0.045]) {
    const post = makeMesh(`cooler_handle_post_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.6), matSteel);
    post.position.set(-doorW + 0.036 * S, 0.04 * S + hy * S, doorThick + 0.008 * S);
    doorOffset.add(post);
  }
  const hingeGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 8);
  for (const ky of [-doorH * 0.34, doorH * 0.34]) {
    const knuckle = makeMesh(`cooler_hinge_${ky > 0 ? 't' : 'b'}`, hingeGeo, matSteel);
    knuckle.position.set(0, ky, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  const matDoorDecal = makeCanvasDecal('mat_cooler_clinic_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F88E6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E04848';
    ctx2d.fillRect(28, 34, 32, 10);
    ctx2d.fillRect(39, 23, 10, 32);
    ctx2d.fillStyle = '#223344';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CLINIC HYDRATION', 74, 38, w - 90);
    ctx2d.fillStyle = '#556B80';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('UV-C FILTERED WATER', 74, 58, w - 90);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('cooler_door_badge', doorPanel, matDoorDecal, [0.20 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0.015 * S, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 4. Stainless Divider Belt & Upper Recessed Dispenser Alcove
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.beltH, L.bodyD + 0.012 * S, 0.005 * S, 1, 2.8));
  const beltMesh = makeMesh('cooler_mid_belt', beltGeo, matSteel);
  beltMesh.position.set(0, L.cabTopY + L.beltH * 0.5, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const alcoveGeo = makeRecessedPanel(L.bodyW, L.alcoveH, L.bodyD, 0.032 * S, L.bodyD * 0.44, 0.012 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('cooler_dispenser_alcove', alcoveGeo, matShell));
  alcoveMesh.position.set(0, L.alcoveBotY + L.alcoveH * 0.5, 0);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const alcoveBackWallZ = L.bodyD * 0.5 - L.bodyD * 0.44;
  const dripTrayH = 0.032 * S;
  const dripTrayD = L.bodyD * 0.46;
  const dripTrayGeo = makeRoundedBox(L.bodyW - 0.068 * S, dripTrayH, dripTrayD, 0.008 * S, 2, 2.5);
  const dripTray = markNamedPart(makeMesh('cooler_drip_tray', dripTrayGeo, matBezel));
  dripTray.position.set(0, L.alcoveBotY + 0.028 * S + dripTrayH * 0.5, alcoveBackWallZ + dripTrayD * 0.5 + 0.012 * S);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const grateY = L.alcoveBotY + 0.028 * S + dripTrayH + 0.004 * S;
  const gratePlate = makeMesh('cooler_drip_grate', makeRoundedBox(L.bodyW - 0.088 * S, 0.007 * S, dripTrayD - 0.024 * S, 0.002 * S, 1, 2.8), matSteel);
  gratePlate.position.set(0, grateY, alcoveBackWallZ + dripTrayD * 0.5 + 0.012 * S);
  animGroup.add(gratePlate);

  const slotBarGeo = makeRoundedBox(L.bodyW - 0.115 * S, 0.004 * S, 0.008 * S, 0.001 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const sb = makeMesh(`cooler_grate_slot_${i + 1}`, slotBarGeo, matRubber);
    sb.position.set(0, grateY + 0.004 * S, alcoveBackWallZ + 0.045 * S + i * 0.026 * S);
    animGroup.add(sb);
  }
  slotBarGeo.dispose();

  // Alcove Night-Light LED Strip
  const alcoveLed = makeMesh('cooler_alcove_led', makeRoundedBox(L.bodyW * 0.52, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6), matGlow, false);
  alcoveLed.position.set(0, L.alcoveTopY - 0.036 * S, alcoveBackWallZ + 0.048 * S);
  animGroup.add(alcoveLed);

  // Hot (left +X) & Cold (right -X) Spigots + Interactive Cold Tap Pivot
  const spoutY = L.alcoveTopY - 0.068 * S;
  const spoutZ = alcoveBackWallZ + 0.062 * S;
  const spoutGeo = makeLatheProfile([
    [0, -0.024 * S], [0.009 * S, -0.024 * S], [0.011 * S, 0.0],
    [0.018 * S, 0.016 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.066 * S, 0.014 * S, 0.005 * S, 1, 2.5));

  // Hot tap (+X side, red with child-safety lock button)
  const hotHousing = makeMesh('cooler_hot_tap_body', spoutGeo, matHot);
  hotHousing.position.set(0.068 * S, spoutY, spoutZ);
  const hotPaddle = makeMesh('cooler_hot_paddle', paddleGeo, matHot);
  hotPaddle.position.set(0.068 * S, spoutY - 0.050 * S, alcoveBackWallZ + 0.028 * S);
  hotPaddle.rotation.x = 0.14;
  const hotSafetyBtn = makeMesh('cooler_hot_safety_lock', makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.6), matTrim);
  hotSafetyBtn.position.set(0.068 * S, spoutY + 0.024 * S, spoutZ + 0.016 * S);
  animGroup.add(hotHousing, hotPaddle, hotSafetyBtn);

  // Cold tap (-X side, blue, articulated tap_cold_pivot)
  const coldHousing = makeMesh('cooler_cold_tap_body', spoutGeo, matCold);
  coldHousing.position.set(-0.068 * S, spoutY, spoutZ);
  animGroup.add(coldHousing);

  const tapColdPivot = markNamedPart(mountPivotAtLocal('tap_cold_pivot', animGroup, [-0.068 * S, spoutY - 0.018 * S, alcoveBackWallZ + 0.022 * S], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 0] },
    defaultOpenRatio: 0
  }));
  const tapColdOff = makeOffsetGroup(tapColdPivot, 'tap_cold_offset', { rot: [0.14, 0, 0] });
  const coldPaddle = makeMesh('cooler_cold_paddle', paddleGeo, matCold);
  coldPaddle.position.set(0, -0.032 * S, 0.008 * S);
  tapColdOff.add(coldPaddle);
  spoutGeo.dispose();
  paddleGeo.dispose();

  // 5. Upper Control Header & Digital Temperature Telemetry Display
  const headerGeo = makeRoundedBox(L.bodyW + 0.006 * S, L.headerH, L.bodyD + 0.006 * S, 0.016 * S, 2, L.smooth);
  const headerMesh = markNamedPart(makeMesh('cooler_control_header', headerGeo, matShell));
  headerMesh.position.set(0, L.alcoveTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const screenBezel = makeMesh('cooler_screen_bezel', makeRoundedBox(L.bodyW * 0.68, L.headerH * 0.44, 0.014 * S, 0.005 * S, 1, 2.6), matBezel);
  screenBezel.position.set(0, L.alcoveTopY + L.headerH * 0.52, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);

  const matDisplayDecal = makeCanvasDecal('mat_cooler_display_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14202B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#38E8FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('04C', 22, 54, 90);
    ctx2d.fillStyle = '#9BC2D6';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CHILLED', 24, 78, 90);
    ctx2d.fillStyle = '#FF6B5A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('88C', 142, 54, 90);
    ctx2d.fillStyle = '#E6B2AA';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('HOT LOCK', 140, 78, 100);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#1D4D66', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38B8E0', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('cooler_display_screen', screenBezel, matDisplayDecal, [L.bodyW * 0.62, L.headerH * 0.34], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const pwrLed = makeMesh('cooler_led_power', ledGeo, matPowerLed, false);
  pwrLed.position.set(0, L.alcoveTopY + L.headerH * 0.16, L.bodyD * 0.5 + 0.007 * S);
  const coldLed = makeMesh('cooler_led_cold', ledGeo, matGlow, false);
  coldLed.position.set(-0.042 * S, L.alcoveTopY + L.headerH * 0.16, L.bodyD * 0.5 + 0.007 * S);
  const hotLed = makeMesh('cooler_led_hot', ledGeo, matHot, false);
  hotLed.position.set(0.042 * S, L.alcoveTopY + L.headerH * 0.16, L.bodyD * 0.5 + 0.007 * S);
  animGroup.add(pwrLed, coldLed, hotLed);
  ledGeo.dispose();

  // 6. Top Spill-Guard Collar & 5-Gallon Carboy Water Jug
  const collarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.118 * S, -0.012 * S], [0.122 * S, 0.016 * S],
    [0.104 * S, 0.036 * S], [0.068 * S, 0.040 * S], [0, 0.040 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('cooler_top_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.topY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarRing = makeMesh('cooler_collar_steel_ring', makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.012 * S], [0, 0.012 * S]
  ], 16), matSteel);
  collarRing.position.set(0, L.topY + 0.002 * S, 0);
  animGroup.add(collarRing);

  const jugY0 = L.topY + 0.020 * S;
  const jugGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.038 * S],
    [0.095 * S, 0.072 * S], [L.rJug, 0.115 * S],
    [L.rJug, 0.165 * S], [L.rJug * 0.94, 0.180 * S], [L.rJug, 0.195 * S],
    [L.rJug, 0.260 * S], [L.rJug * 0.94, 0.275 * S], [L.rJug, 0.290 * S],
    [L.rJug, 0.365 * S], [L.rJug * 0.90, 0.408 * S], [L.rJug * 0.56, L.jugH],
    [0.024 * S, L.jugH - 0.010 * S], [0, L.jugH - 0.012 * S]
  ], 20);
  const jugMesh = markNamedPart(makeMesh('cooler_water_jug', jugGeo, matGlassJug, false));
  jugMesh.position.set(0, jugY0, 0);
  jugMesh.renderOrder = 4;
  animGroup.add(jugMesh);
  jugGeo.dispose();

  const waterFillH = L.jugH * 0.72;
  const waterGeo = makeLatheProfile([
    [0, 0.014 * S], [0.028 * S, 0.014 * S], [0.084 * S, 0.072 * S],
    [L.rJug * 0.89, 0.115 * S], [L.rJug * 0.89, waterFillH - 0.012 * S],
    [L.rJug * 0.86, waterFillH], [0, waterFillH - 0.004 * S]
  ], 16);
  const waterMesh = makeMesh('cooler_water_volume', waterGeo, matWater, false);
  waterMesh.position.set(0, jugY0, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 7. Side-Mounted Paper Cup Dispenser (Structure Knob + Hero Asymmetry on -X)
  if (hasCupDispenser) {
    const cupX = -L.bodyW * 0.5 - L.rCupTube - 0.016 * S;
    const cupBotY = L.alcoveBotY + 0.04 * S;
    const bracketGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.042 * S, 0.004 * S, 1, 2.6);
    for (const by of [cupBotY + 0.06 * S, cupBotY + L.cupTubeH - 0.06 * S]) {
      const br = makeMesh(`cooler_cup_bracket_${by > cupBotY + 0.15 * S ? 't' : 'b'}`, bracketGeo, matSteel);
      br.position.set(-L.bodyW * 0.5 - 0.010 * S, by, 0.02 * S);
      animGroup.add(br);
    }
    bracketGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rCupTube, 0], [L.rCupTube, L.cupTubeH], [0, L.cupTubeH]
    ], 14);
    const cupTube = markNamedPart(makeMesh('cooler_cup_dispenser_tube', tubeGeo, matCupTube, false));
    cupTube.position.set(cupX, cupBotY, 0.02 * S);
    cupTube.renderOrder = 3;
    animGroup.add(cupTube);
    tubeGeo.dispose();

    const stackGeo = makeLatheProfile([
      [0, -0.028 * S], [L.rCupTube * 0.62, -0.028 * S], [L.rCupTube * 0.80, 0.02 * S],
      [L.rCupTube * 0.82, L.cupTubeH * 0.78], [0, L.cupTubeH * 0.78]
    ], 12);
    const cupStack = makeMesh('cooler_cup_stack', stackGeo, matPaper);
    cupStack.position.set(cupX, cupBotY, 0.02 * S);
    animGroup.add(cupStack);
    stackGeo.dispose();

    const cupLid = makeMesh('cooler_cup_lid', makeLatheProfile([
      [0, 0], [L.rCupTube * 1.08, 0], [L.rCupTube * 1.04, 0.018 * S], [0, 0.022 * S]
    ], 14), matSteel);
    cupLid.position.set(cupX, cupBotY + L.cupTubeH - 0.004 * S, 0.02 * S);

    const cupCollar = makeMesh('cooler_cup_exit_collar', makeLatheProfile([
      [0, 0], [L.rCupTube * 1.08, 0], [L.rCupTube * 1.08, 0.026 * S], [0, 0.026 * S]
    ], 14), matRubber);
    cupCollar.position.set(cupX, cupBotY - 0.006 * S, 0.02 * S);
    animGroup.add(cupLid, cupCollar);
  }

  // 8. Rear Service Panel, Condenser Louvers, Power Switch & Cord (-Z Back 3/4 Polish)
  const rearZ = -L.bodyD * 0.5;
  const louverPlate = markNamedPart(makeMesh('cooler_rear_condenser_frame', makeRoundedBox(L.bodyW * 0.78, L.towerH * 0.54, 0.018 * S, 0.006 * S, 1, 2.6), matBezel));
  louverPlate.position.set(0, L.cabBotY + L.towerH * 0.44, rearZ - 0.004 * S);
  animGroup.add(louverPlate);

  const slatGeo = makeRoundedBox(L.bodyW * 0.68, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`cooler_rear_louver_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.cabBotY + L.towerH * 0.24 + i * (L.towerH * 0.072), rearZ - 0.014 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const pwrBox = makeMesh('cooler_rear_switch_box', makeRoundedBox(0.068 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.6), matRubber);
  pwrBox.position.set(L.bodyW * 0.24, L.alcoveTopY + L.headerH * 0.42, rearZ - 0.006 * S);
  const pwrSwitch = makeMesh('cooler_rear_hot_switch', makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.002 * S, 1, 2.6), matHot);
  pwrSwitch.position.set(L.bodyW * 0.24, L.alcoveTopY + L.headerH * 0.42, rearZ - 0.016 * S);
  animGroup.add(pwrBox, pwrSwitch);

  makeStrutBetween('cooler_power_cord_upper', [-0.08 * S, L.cabBotY + 0.16 * S, rearZ - 0.004 * S], [-0.08 * S, L.cabBotY + 0.04 * S, rearZ - 0.024 * S], 0.007 * S, matRubber, { parent: animGroup, embed: 0.008 * S });
  const cordPlug = makeMesh('cooler_power_plug', makeRoundedBox(0.028 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.6), matRubber);
  cordPlug.position.set(-0.08 * S, L.cabBotY + 0.03 * S, rearZ - 0.026 * S);
  animGroup.add(cordPlug);

  // 9. Sockets & Analytical Colliders
  addSocket('cup_slot', animGroup, [0, grateY + 0.006 * S, alcoveBackWallZ + dripTrayD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cabBotY + L.cabH * 0.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, jugY0 + L.jugH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, alcoveMesh, headerMesh], {
    name: 'col_cooler_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(jugMesh, {
    name: 'col_cooler_jug',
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