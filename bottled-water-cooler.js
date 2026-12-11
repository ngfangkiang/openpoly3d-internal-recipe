// Asset: bottled_water_cooler | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Top-loading office bottled water cooler with 5-gallon jug, recessed alcove, hinged storage cabinet & side cup dispenser

export const meta = {
  id: 'bottled_water_cooler',
  name: 'Bottled Water Cooler',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['office', 'appliance', 'water_cooler', 'breakroom', 'hydration', 'ergonomic_furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Center of the stainless drip tray grate for placing a mug or paper cup under the spigots',
    interior_socket: 'Inside the lower cabinet storage shelf for spare filter cartridges or cup sleeves',
    top_stack: 'Top center of the inverted 5-gallon water jug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'brushed_steel', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.88,
      max: 1.08,
      step: 0.05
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
      label: 'Arctic White Cooler',
      values: { colorway: 'arctic_white', accentColor: '', cabinetHeight: 0.98, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Dispenser',
      values: { colorway: 'arctic_white', accentColor: '', cabinetHeight: 0.88, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Steel Open',
      values: { colorway: 'brushed_steel', accentColor: '', cabinetHeight: 1.08, hasCupDispenser: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Breakroom',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', cabinetHeight: 1.00, hasCupDispenser: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Steel No-Cup-Tube',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', cabinetHeight: 0.93, hasCupDispenser: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_espresso_machine',
    'breakroom_pantry_cabinet',
    'stackable_breakroom_chair',
    'office_recycling_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'brushed_steel', 'matte_charcoal'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.88, 1.08, 0.98);
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasCupDispenser, openAmount, nightMode, scale: S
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
    arctic_white:   { body: '#EEF3F7', trim: '#CBD5E1', dark: '#333B46', metal: '#C2CDD8', glow: '#00E5FF', bodyRough: 0.42, bodyMetal: 0.04, bodyHdrMetal: 0.08 },
    brushed_steel:  { body: '#AEB9C6', trim: '#6B7785', dark: '#2A303A', metal: '#CFD8E3', glow: '#38BDF8', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88 },
    matte_charcoal: { body: '#3B424D', trim: '#565F6D', dark: '#232830', metal: '#B8C4D0', glow: '#00E5FF', bodyRough: 0.50, bodyMetal: 0.14, bodyHdrMetal: 0.30 }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.028 * S;
  const plinthH = 0.042 * S;
  const cabTotalH = cabinetHeight * S;
  const bodyW = 0.36 * S;
  const bodyD = 0.38 * S;
  const lowerH = (cabTotalH - footH - plinthH) * 0.47;
  const waistH = 0.022 * S;
  const upperH = (cabTotalH - footH - plinthH) * 0.40;
  const crownH = cabTotalH - footH - plinthH - lowerH - waistH - upperH;

  const lowerCenterY = footH + plinthH + lowerH * 0.5;
  const waistCenterY = footH + plinthH + lowerH + waistH * 0.5;
  const upperCenterY = footH + plinthH + lowerH + waistH + upperH * 0.5;
  const crownCenterY = footH + plinthH + lowerH + waistH + upperH + crownH * 0.5;
  const cabTopY = footH + plinthH + lowerH + waistH + upperH + crownH;

  const alcoveD = 0.155 * S;
  const trayY = footH + plinthH + lowerH + waistH + 0.036 * S;
  const grateTopY = trayY + 0.022 * S;
  const shelfTopY = footH + plinthH + lowerH * 0.46;
  const doorW = bodyW - 0.036 * S;
  const doorH = lowerH - 0.024 * S;
  const doorThick = 0.022 * S;

  const rJug = 0.134 * S;
  const rNeck = 0.036 * S;
  const jugBaseY = cabTopY + 0.028 * S;
  const jugH = 0.43 * S;
  const jugTopY = jugBaseY + jugH;
  const rTube = 0.042 * S;
  const tubeH = 0.34 * S;

  const L = strictLayout({
    S, footH, plinthH, cabTotalH, bodyW, bodyD,
    lowerH, waistH, upperH, crownH,
    lowerCenterY, waistCenterY, upperCenterY, crownCenterY, cabTopY,
    alcoveD, trayY, grateTopY, shelfTopY,
    doorW, doorH, doorThick,
    rJug, rNeck, jugBaseY, jugH, jugTopY,
    rTube, tubeH,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal
  });
  const matTrim = makeMat('mat_cooler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.12, hdrMetalness: 0.24
  });
  const matDark = makeMat('mat_cooler_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.08
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoil = makeMat('mat_cooler_coil', 'metal_hardware', {
    color: '#2E343D', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHot = makeMat('mat_cooler_hot', 'cloth_accent', {
    color: '#D93B48', roughness: 0.38, metalness: 0.04
  });
  const matCold = makeMat('mat_cooler_cold', 'cloth_accent', {
    color: '#2B7AE0', roughness: 0.38, metalness: 0.04
  });
  const matPaper = makeMat('mat_cooler_paper', 'primary_surface', {
    color: '#FFF6E8', roughness: 0.78, metalness: 0.01
  });
  const matJugGlass = makeMat('mat_cooler_jug_glass', 'glass_clear', {
    color: '#B8EAFF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matWater = makeMat('mat_cooler_water', 'primary_surface', {
    color: '#46B8E8', roughness: 0.12, metalness: 0.10,
    emissive: '#1D74A8', emissiveIntensity: nightMode ? 0.22 : 0.06,
    dayEmissive: '#1D74A8', dayEmissiveIntensity: 0.06,
    nightEmissive: '#1D74A8', nightEmissiveIntensity: 0.22
  });
  const matGlowCold = makeMat('mat_cooler_led_cold', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowHot = makeMat('mat_cooler_led_hot', 'emissive_core', {
    color: '#FF5A36', roughness: 0.14, metalness: 0.06,
    emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.30
  });
  const matGlowPower = makeMat('mat_cooler_led_power', 'emissive_core', {
    color: '#34D399', roughness: 0.14, metalness: 0.06,
    emissive: '#34D399', emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: '#34D399', dayEmissiveIntensity: 0.30,
    nightEmissive: '#34D399', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) {
      matByName.mat_cooler_body.color.set(p.body);
      setBasePbr(matByName.mat_cooler_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_cooler_trim) matByName.mat_cooler_trim.color.set(p.trim);
    if (matByName.mat_cooler_dark) matByName.mat_cooler_dark.color.set(p.dark);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.metal);
    if (matByName.mat_cooler_led_cold) {
      matByName.mat_cooler_led_cold.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_led_cold, gHex, 0.32);
      setNightEmissive(matByName.mat_cooler_led_cold, gHex, 1.45);
    }
    if (matByName.mat_cooler_led_hot) {
      setDayEmissive(matByName.mat_cooler_led_hot, '#FF5A36', 0.28);
      setNightEmissive(matByName.mat_cooler_led_hot, '#FF5A36', 1.30);
    }
    if (matByName.mat_cooler_led_power) {
      setDayEmissive(matByName.mat_cooler_led_power, '#34D399', 0.30);
      setNightEmissive(matByName.mat_cooler_led_power, '#34D399', 1.25);
    }
    if (matByName.mat_cooler_water) {
      setDayEmissive(matByName.mat_cooler_water, '#1D74A8', 0.06);
      setNightEmissive(matByName.mat_cooler_water, '#1D74A8', 0.22);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.022 * S, L.plinthH + 0.010 * S, L.bodyD - 0.022 * S, 0.010 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('cooler_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Storage Cabinet (Hollow Recessed Cavity + Shelf + Spare Filters)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.026 * S, L.bodyD * 0.78, 0.012 * S, { upAxis: '+z' });
  const lowerCabinet = markNamedPart(makeMesh('cooler_lower_cabinet', lowerGeo, matBody));
  lowerCabinet.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerCabinet);
  lowerGeo.dispose();

  const shelfGeo = makeRoundedBox(L.bodyW - 0.064 * S, 0.014 * S, L.bodyD * 0.68, 0.004 * S, 1, 2.6);
  const shelfMesh = makeMesh('cooler_interior_shelf', shelfGeo, matTrim);
  shelfMesh.position.set(0, L.shelfTopY - 0.007 * S, -0.024 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const filterGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.030 * S, 0.135 * S], [0.022 * S, 0.152 * S], [0.016 * S, 0.165 * S], [0, 0.165 * S]
  ], 10);
  for (const [fIdx, fx] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const flt = makeMesh(`cooler_spare_filter_${fIdx}`, filterGeo, fIdx === 1 ? matPaper : matTrim);
    flt.position.set(fx, L.shelfTopY - 0.004 * S, -0.045 * S);
    animGroup.add(flt);
  }
  filterGeo.dispose();

  // Hinged Lower Cabinet Door (hinge on +X front edge; +Y rotation opens outward toward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorW * 0.5, L.lowerCenterY, L.bodyD * 0.5 + 0.002 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, L.smooth));
  const doorPanel = markNamedPart(makeMesh('cooler_cabinet_door', doorPanelGeo, matBody));
  doorPanel.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const doorHandle = makeMesh('cooler_door_handle', doorHandleGeo, matSteel);
  doorHandle.position.set(-L.doorW + 0.028 * S, L.doorH * 0.22, L.doorThick + 0.010 * S);
  doorOff.add(doorHandle);
  doorHandleGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.032 * S], [0, 0.032 * S]], 8);
  for (const [hIdx, hy] of [[1, -L.doorH * 0.34], [2, L.doorH * 0.34]]) {
    const pin = makeMesh(`cooler_door_hinge_${hIdx}`, hingePinGeo, matSteel);
    pin.position.set(0.004 * S, hy - 0.016 * S, 0.004 * S);
    doorOff.add(pin);
  }
  hingePinGeo.dispose();

  // 3. Waist Seam, Upper Recessed Dispensing Alcove & Drip Tray
  const waistGeo = makeRoundedBox(L.bodyW - 0.014 * S, L.waistH + 0.008 * S, L.bodyD - 0.014 * S, 0.008 * S, 2, L.smooth);
  const waistMesh = makeMesh('cooler_waist_trim', waistGeo, matTrim);
  waistMesh.position.set(0, L.waistCenterY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, 0.030 * S, L.alcoveD, 0.014 * S, { upAxis: '+z' });
  const upperBody = markNamedPart(makeMesh('cooler_upper_body', upperGeo, matBody));
  upperBody.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperBody);
  upperGeo.dispose();

  const dripBasinGeo = makeRoundedBox(L.bodyW - 0.068 * S, 0.034 * S, L.alcoveD + 0.028 * S, 0.010 * S, 2, L.smooth);
  const dripBasin = markNamedPart(makeMesh('cooler_drip_tray', dripBasinGeo, matDark));
  dripBasin.position.set(0, L.trayY, L.bodyD * 0.5 - L.alcoveD * 0.5 + 0.018 * S);
  animGroup.add(dripBasin);
  dripBasinGeo.dispose();

  const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.088 * S, 0.010 * S, L.alcoveD + 0.008 * S, 0.004 * S, 1, 2.6));
  const grateMesh = markNamedPart(makeMesh('cooler_drip_grate', grateGeo, matSteel));
  grateMesh.position.set(0, L.grateTopY - 0.005 * S, L.bodyD * 0.5 - L.alcoveD * 0.5 + 0.016 * S);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const ribGeo = makeRoundedBox(L.bodyW - 0.106 * S, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.6);
  for (let i = -2; i <= 2; i++) {
    const rib = makeMesh(`cooler_grate_rib_${i + 3}`, ribGeo, matDark);
    rib.position.set(0, L.grateTopY + 0.002 * S, L.bodyD * 0.5 - L.alcoveD * 0.5 + 0.016 * S + i * 0.026 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Alcove Ceiling Light Bar & Hot / Cold Spigot Levers
  const alcoveTopY = L.upperCenterY + L.upperH * 0.5 - 0.030 * S;
  const alcoveLight = makeMesh('cooler_alcove_light', makeRoundedBox(0.14 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.6), matGlowCold, false);
  alcoveLight.position.set(0, alcoveTopY - 0.004 * S, L.bodyD * 0.5 - L.alcoveD * 0.55);
  animGroup.add(alcoveLight);

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.011 * S, 0.026 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.020 * S, 0.012 * S], [0.020 * S, 0.012 * S], [0.016 * S, -0.056 * S], [-0.016 * S, -0.056 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  for (const [sideTag, sx, matTap] of [['hot', 0.068 * S, matHot], ['cold', -0.068 * S, matCold]]) {
    const spout = markNamedPart(makeMesh(`cooler_spout_${sideTag}`, spoutGeo, matSteel));
    spout.position.set(sx, alcoveTopY - 0.040 * S, L.bodyD * 0.5 - L.alcoveD * 0.42);
    animGroup.add(spout);

    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${sideTag}_pivot`, animGroup, [sx, alcoveTopY - 0.022 * S, L.bodyD * 0.5 - L.alcoveD * 0.68], {
      role: 'spigot_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 0] }
    }));
    const paddle = makeMesh(`cooler_paddle_${sideTag}`, paddleGeo, matTap);
    paddle.position.set(0, -0.012 * S, 0.008 * S);
    leverPivot.add(paddle);
  }
  spoutGeo.dispose();
  paddleGeo.dispose();

  // 4. Top Crown Bezel, UI Decal, Status LEDs & Bottle Collar
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.crownH + 0.008 * S, L.bodyD + 0.008 * S, 0.018 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('cooler_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const matUiDecal = makeCanvasDecal('mat_cooler_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA PURE', w * 0.5, h * 0.34, w - 24);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('COLD 4C   |   HOT 92C', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 64, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('cooler_front_ui_panel', crownMesh, matUiDecal, [0.19 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ledName, lx, ledMat] of [
    ['hot', 0.118 * S, matGlowHot],
    ['power', 0.142 * S, matGlowPower],
    ['cold', -0.118 * S, matGlowCold]
  ]) {
    const led = makeMesh(`cooler_led_${ledName}`, ledGeo, ledMat, false);
    led.position.set(lx, L.crownCenterY + 0.006 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.128 * S, 0], [0.132 * S, 0.018 * S], [0.114 * S, 0.036 * S],
    [0.088 * S, 0.042 * S], [0.044 * S, 0.042 * S], [0, 0.034 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('cooler_bottle_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.cabTopY - 0.008 * S, -0.012 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 5. Inverted 5-Gallon Translucent Water Jug, Inner Water & Brand Band
  const capGeo = makeLatheProfile([
    [0, 0], [L.rNeck + 0.005 * S, 0], [L.rNeck + 0.005 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const capMesh = makeMesh('cooler_jug_cap', capGeo, matCold);
  capMesh.position.set(0, L.cabTopY + 0.002 * S, -0.012 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const jugGeo = makeLatheProfile([
    [0, 0], [L.rNeck, 0], [L.rNeck, 0.032 * S], [0.095 * S, 0.072 * S],
    [L.rJug, 0.125 * S], [L.rJug, 0.185 * S], [L.rJug - 0.009 * S, 0.205 * S],
    [L.rJug, 0.225 * S], [L.rJug, 0.285 * S], [L.rJug - 0.009 * S, 0.305 * S],
    [L.rJug, 0.325 * S], [L.rJug, 0.388 * S], [L.rJug - 0.018 * S, L.jugH - 0.016 * S],
    [0.068 * S, L.jugH], [0.056 * S, L.jugH - 0.010 * S], [0, L.jugH - 0.010 * S]
  ], 22);
  const jugMesh = markNamedPart(makeMesh('cooler_water_jug', jugGeo, matJugGlass, false));
  jugMesh.position.set(0, L.jugBaseY, -0.012 * S);
  animGroup.add(jugMesh);
  jugGeo.dispose();

  const waterFillH = L.jugH * 0.72;
  const waterGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rNeck - 0.006 * S, 0.012 * S], [0.084 * S, 0.068 * S],
    [L.rJug - 0.012 * S, 0.126 * S], [L.rJug - 0.012 * S, waterFillH - 0.010 * S],
    [L.rJug - 0.022 * S, waterFillH], [0, waterFillH - 0.006 * S]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('cooler_water_volume', waterGeo, matWater, false));
  waterMesh.position.set(0, L.jugBaseY, -0.012 * S);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const labelBandGeo = makeLatheProfile([
    [0, 0.232 * S], [L.rJug + 0.0025 * S, 0.232 * S], [L.rJug + 0.0025 * S, 0.280 * S], [0, 0.280 * S]
  ], 20);
  const labelBand = makeMesh('cooler_jug_label_band', labelBandGeo, matCold, false);
  labelBand.position.set(0, L.jugBaseY, -0.012 * S);
  animGroup.add(labelBand);
  labelBandGeo.dispose();

  // 6. Optional Side Cup Dispenser & Drip-Tray Cup (Structure Knob)
  if (hasCupDispenser) {
    const dispX = L.bodyW * 0.5 + L.rTube + 0.018 * S;
    const dispZ = 0.015 * S;
    const dispBotY = L.upperCenterY - L.upperH * 0.24;

    const brkGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6);
    for (const [bIdx, by] of [[1, dispBotY + 0.055 * S], [2, dispBotY + L.tubeH - 0.055 * S]]) {
      const brk = makeMesh(`cooler_cup_bracket_${bIdx}`, brkGeo, matDark);
      brk.position.set(L.bodyW * 0.5 + 0.008 * S, by, dispZ);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rTube, 0], [L.rTube, L.tubeH], [0, L.tubeH]
    ], 14);
    const tubeMesh = markNamedPart(makeMesh('cooler_cup_dispenser_tube', tubeGeo, matJugGlass, false));
    tubeMesh.position.set(dispX, dispBotY, dispZ);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const tubeCapGeo = makeLatheProfile([
      [0, 0], [L.rTube + 0.006 * S, 0], [L.rTube + 0.006 * S, 0.020 * S], [L.rTube - 0.006 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const tubeLid = makeMesh('cooler_cup_dispenser_lid', tubeCapGeo, matDark);
    tubeLid.position.set(dispX, dispBotY + L.tubeH - 0.004 * S, dispZ);
    const tubeNozzle = makeMesh('cooler_cup_dispenser_nozzle', tubeCapGeo, matRubber);
    tubeNozzle.position.set(dispX, dispBotY - 0.022 * S, dispZ);
    animGroup.add(tubeLid, tubeNozzle);
    tubeCapGeo.dispose();

    const stackCupGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.033 * S, 0.072 * S], [0.035 * S, 0.076 * S], [0, 0.076 * S]
    ], 12);
    for (let c = 0; c < 5; c++) {
      const sCup = makeMesh(`cooler_cup_stack_${c + 1}`, stackCupGeo, matPaper);
      sCup.position.set(dispX, dispBotY + 0.012 * S + c * 0.028 * S, dispZ);
      animGroup.add(sCup);
    }

    const activeCup = markNamedPart(makeMesh('cooler_active_cup', stackCupGeo, matPaper));
    activeCup.position.set(-0.068 * S, L.grateTopY + 0.004 * S, L.bodyD * 0.5 - L.alcoveD * 0.42);
    animGroup.add(activeCup);
    stackCupGeo.dispose();
  }

  // 7. Rear Condenser Coils, Power Switches & Power Cord (Back 3/4 Detail)
  const rearBayGeo = makeRecessedPanel(L.bodyW - 0.056 * S, L.cabTotalH * 0.58, 0.024 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('cooler_rear_condenser_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.footH + L.plinthH + L.cabTotalH * 0.38, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const coilBarGeo = makeRoundedBox(L.bodyW - 0.11 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const coilBotY = L.footH + L.plinthH + L.cabTotalH * 0.14;
  const coilStepY = (L.cabTotalH * 0.46) / 6;
  for (let i = 0; i < 6; i++) {
    const bar = makeMesh(`cooler_condenser_coil_${i + 1}`, coilBarGeo, matCoil);
    bar.position.set(0, coilBotY + i * coilStepY, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(bar);
  }
  coilBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cooler_condenser_manifold_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.bodyW * 0.5 - 0.062 * S), coilBotY - 0.01 * S, -L.bodyD * 0.5 - 0.012 * S],
      [sx * (L.bodyW * 0.5 - 0.062 * S), coilBotY + 5 * coilStepY + 0.01 * S, -L.bodyD * 0.5 - 0.012 * S],
      0.006 * S, matCoil, { parent: animGroup, embed: 0.006 * S }
    );
  }

  const switchGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const swHot = makeMesh('cooler_rear_switch_hot', switchGeo, matHot);
  swHot.position.set(-0.088 * S, L.upperCenterY + L.upperH * 0.28, -L.bodyD * 0.5 - 0.006 * S);
  const swCold = makeMesh('cooler_rear_switch_cold', switchGeo, matCold);
  swCold.position.set(-0.056 * S, L.upperCenterY + L.upperH * 0.28, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(swHot, swCold);
  switchGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.095 * S, L.footH + L.plinthH + 0.06 * S, -L.bodyD * 0.5 + 0.008 * S],
    [0.095 * S, L.footH + L.plinthH + 0.04 * S, -L.bodyD * 0.5 - 0.038 * S],
    [0.055 * S, L.footH + 0.012 * S, -L.bodyD * 0.5 - 0.052 * S],
    [-0.015 * S, 0.009 * S, -L.bodyD * 0.5 - 0.036 * S]
  ], 0.0065 * S, 12, 8);
  const cordMesh = makeMesh('cooler_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('cup_slot', animGroup, [0, L.grateTopY + 0.004 * S, L.bodyD * 0.5 - L.alcoveD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shelfTopY, -0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.jugTopY, -0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_cooler_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabTotalH * 0.5, 0],
    halfExtents: [L.bodyW * 0.5 + (hasCupDispenser ? L.rTube : 0.01 * S), L.cabTotalH * 0.5, L.bodyD * 0.5 + 0.02 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cooler_water_jug',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.jugBaseY + L.jugH * 0.5, -0.012 * S],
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