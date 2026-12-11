// Asset: office_water_dispenser | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi
// Features: Hollow recessed alcove & lower cabinet, sliding drip tray, 5-gal jug + liquid, rear condenser, optional cup holder

export const meta = {
  id: 'office_water_dispenser',
  name: 'Office Water Dispenser',
  pack: 'office_tech',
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
  affordances: ['placeable_floor', 'openable_cabinet', 'water_station', 'customizable_colorway'],
  sceneTags: ['office', 'water', 'dispenser', 'cooler', 'appliance', 'breakroom', 'office_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray grate center under spigots for placing a mug or paper cup',
    interior_socket: 'Inside lower storage cabinet cavity for spare cups or supply packs',
    top_stack: 'Top collar seat for swapping the 5-gallon water jug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'studio_charcoal', 'mint_retro']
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
    hasCupHolder: {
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
      label: 'Arctic Office Cooler',
      values: { colorway: 'arctic_white', accentColor: '', bodyHeight: 0.98, hasCupHolder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Cooler',
      values: { colorway: 'mint_retro', accentColor: '', bodyHeight: 0.86, hasCupHolder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Charcoal Open',
      values: { colorway: 'studio_charcoal', accentColor: '', bodyHeight: 1.12, hasCupHolder: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Shift Glow',
      values: { colorway: 'studio_charcoal', accentColor: '#00E5FF', bodyHeight: 1.02, hasCupHolder: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Breakroom Unit',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', bodyHeight: 0.94, hasCupHolder: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_espresso_machine',
    'breakroom_round_table',
    'modern_office_fridge',
    'recycling_bin_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'studio_charcoal', 'mint_retro'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.86, 1.12, 0.98);
  const hasCupHolder = options.hasCupHolder !== undefined ? Boolean(options.hasCupHolder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyHeight, hasCupHolder, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    arctic_white:    { body: '#EEF2F6', trim: '#B8C4D0', dark: '#2E343E', rubber: '#262A31', water: '#4FC3F7', jug: '#8FD3F4', coldGlow: '#00E5FF', hotGlow: '#FF5252' },
    studio_charcoal: { body: '#3B424D', trim: '#C6D0DA', dark: '#1E2229', rubber: '#181B20', water: '#38BDF8', jug: '#7DD3FC', coldGlow: '#00E5FF', hotGlow: '#FF6B4A' },
    mint_retro:      { body: '#A8DCD1', trim: '#E5DEC9', dark: '#35454A', rubber: '#2C3538', water: '#58C4E8', jug: '#9BE0F7', coldGlow: '#29E3C2', hotGlow: '#FF7043' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const coldHex = resolveHex(accentColor, pal.coldGlow);
  const hotHex = pal.hotGlow;

  const footH = 0.028 * S;
  const bodyW = 0.36 * S;
  const bodyD = 0.36 * S;
  const bodyH = bodyHeight * S;
  const lowerH = bodyH * 0.48;
  const upperH = bodyH - lowerH;
  const alcoveH = upperH * 0.58;
  const headerH = upperH - alcoveH;
  const seamY1 = footH + lowerH;
  const seamY2 = seamY1 + alcoveH;
  const bodyTopY = footH + bodyH;
  const doorW = bodyW - 0.044 * S;
  const doorH = lowerH - 0.036 * S;
  const doorThick = 0.022 * S;
  const trayW = bodyW - 0.088 * S;
  const trayH = 0.042 * S;
  const trayD = 0.132 * S;
  const trayStroke = 0.055 * S;
  const rJug = 0.134 * S;
  const jugH = 0.44 * S;
  const rNeck = 0.042 * S;
  const rCup = 0.034 * S;
  const rFoot = 0.026 * S;
  const rLed = 0.0085 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyD, bodyH, lowerH, upperH, alcoveH, headerH,
    seamY1, seamY2, bodyTopY, doorW, doorH, doorThick,
    trayW, trayH, trayD, trayStroke, rJug, jugH, rNeck, rCup, rFoot, rLed
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_dispenser_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_dispenser_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dispenser_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.14
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHotTap = makeMat('mat_dispenser_hot_tap', 'cloth_accent', {
    color: '#D9383A', roughness: 0.36, metalness: 0.06
  });
  const matColdTap = makeMat('mat_dispenser_cold_tap', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.36, metalness: 0.06
  });
  const matCupPaper = makeMat('mat_dispenser_cup_paper', 'primary_surface', {
    color: '#FAF6EE', roughness: 0.78, metalness: 0.0
  });
  const matWater = makeMat('mat_dispenser_water', 'secondary_trim', {
    color: pal.water, roughness: 0.12, metalness: 0.08, clearcoat: 0.4, clearcoatRoughness: 0.1
  });
  const matJugGlass = makeMat('mat_dispenser_jug_glass', 'glass_clear', {
    color: pal.jug, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matCupTubeGlass = makeMat('mat_dispenser_cup_tube', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matColdLed = makeMat('mat_dispenser_cold_led', 'emissive_core', {
    color: coldHex, roughness: 0.14, metalness: 0.08,
    emissive: coldHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: coldHex, dayEmissiveIntensity: 0.30,
    nightEmissive: coldHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
  });
  const matHotLed = makeMat('mat_dispenser_hot_led', 'emissive_core', {
    color: hotHex, roughness: 0.14, metalness: 0.08,
    emissive: hotHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: hotHex, dayEmissiveIntensity: 0.25,
    nightEmissive: hotHex, nightEmissiveIntensity: 1.45
  });
  const matPowerLed = makeMat('mat_dispenser_power_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.30
  });
  const matAlcoveLight = makeMat('mat_dispenser_alcove_light', 'emissive_core', {
    color: '#E6F9FF', roughness: 0.16, metalness: 0.05,
    emissive: coldHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: '#E6F9FF', dayEmissiveIntensity: 0.10,
    nightEmissive: coldHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const cHex = rHex(applied.accentColor, p.coldGlow);
    if (matByName.mat_dispenser_body) matByName.mat_dispenser_body.color.set(p.body);
    if (matByName.mat_dispenser_trim) matByName.mat_dispenser_trim.color.set(p.trim);
    if (matByName.mat_dispenser_dark) matByName.mat_dispenser_dark.color.set(p.dark);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_dispenser_water) matByName.mat_dispenser_water.color.set(p.water);
    if (matByName.mat_dispenser_jug_glass) matByName.mat_dispenser_jug_glass.color.set(p.jug);
    if (matByName.mat_dispenser_cold_led) {
      matByName.mat_dispenser_cold_led.color.set(cHex);
      setDayEmissive(matByName.mat_dispenser_cold_led, cHex, 0.30);
      setNightEmissive(matByName.mat_dispenser_cold_led, cHex, 1.55);
    }
    if (matByName.mat_dispenser_hot_led) {
      matByName.mat_dispenser_hot_led.color.set(p.hotGlow);
      setDayEmissive(matByName.mat_dispenser_hot_led, p.hotGlow, 0.25);
      setNightEmissive(matByName.mat_dispenser_hot_led, p.hotGlow, 1.45);
    }
    if (matByName.mat_dispenser_power_led) {
      setDayEmissive(matByName.mat_dispenser_power_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_dispenser_power_led, '#3FB950', 1.30);
    }
    if (matByName.mat_dispenser_alcove_light) {
      setDayEmissive(matByName.mat_dispenser_alcove_light, '#E6F9FF', 0.10);
      setNightEmissive(matByName.mat_dispenser_alcove_light, cHex, 1.35);
    }
  });

  // 1. Leveling Feet & Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.72, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`dispenser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  // 2. Lower Storage Cabinet (True Recessed Hollow Cavity)
  const lowerCabGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.030 * S, L.bodyD * 0.72, 0.012 * S, { upAxis: '+z' });
  const lowerCab = markNamedPart(makeMesh('dispenser_lower_cabinet', lowerCabGeo, matBody));
  lowerCab.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerCab);
  lowerCabGeo.dispose();

  // Interior Shelf & Spare Supply Packs inside Lower Cabinet
  const shelfW = L.bodyW - 0.072 * S;
  const shelfD = L.bodyD * 0.62;
  const innerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(shelfW, 0.014 * S, shelfD, 0.004 * S, 1, 2.6), matTrim);
  innerShelf.position.set(0, L.footH + L.lowerH * 0.46, 0.01 * S);
  animGroup.add(innerShelf);

  const packGeo = makeRoundedBox(0.088 * S, 0.11 * S, 0.088 * S, 0.008 * S, 1, 2.4);
  for (const [idx, px, pz] of [[1, -0.056 * S, 0.015 * S], [2, 0.056 * S, -0.005 * S]]) {
    const pack = makeMesh(`cabinet_cup_pack_${idx}`, packGeo, matCupPaper);
    pack.position.set(px, L.footH + L.lowerH * 0.46 + 0.062 * S, pz);
    animGroup.add(pack);
  }
  packGeo.dispose();

  // Hinged Front Cabinet Door (Hinge on -X viewer-left, swings outward toward +Z with -Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.bodyW * 0.5 + 0.022 * S, L.footH + L.lowerH * 0.5, L.bodyD * 0.5 + 0.004 * S
  ], {
    role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPanel = markNamedPart(makeMesh(
    'cabinet_door_panel',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, smooth)),
    matBody
  ));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOff.add(doorPanel);

  const doorTrim = makeMesh('cabinet_door_inlay', makeRoundedBox(L.doorW - 0.044 * S, L.doorH - 0.048 * S, 0.008 * S, 0.004 * S, 1, 2.5), matTrim);
  doorTrim.position.set(L.doorW * 0.5, 0, L.doorThick + 0.002 * S);
  const doorHandle = markNamedPart(makeMesh('cabinet_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matDark));
  doorHandle.position.set(L.doorW - 0.036 * S, L.doorH * 0.14, L.doorThick + 0.015 * S);
  doorOff.add(doorTrim, doorHandle);

  // Horizontal Seam Trim Band 1 (Between Lower Cabinet & Dispensing Alcove)
  const trimBand1 = makeMesh('dispenser_seam_band_1', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.016 * S, L.bodyD + 0.010 * S, 0.005 * S, 1, 2.6)), matTrim);
  trimBand1.position.set(0, L.seamY1, 0);
  animGroup.add(trimBand1);

  // 3. Dispensing Alcove Bay (Deep Concave +Z Recess)
  const alcoveGeo = makeRecessedPanel(L.bodyW - 0.004 * S, L.alcoveH - 0.008 * S, L.bodyD - 0.004 * S, 0.038 * S, 0.145 * S, 0.012 * S, { upAxis: '+z' });
  const alcoveBay = markNamedPart(makeMesh('dispenser_alcove_bay', alcoveGeo, matDark));
  alcoveBay.position.set(0, L.seamY1 + L.alcoveH * 0.5, 0);
  animGroup.add(alcoveBay);
  alcoveGeo.dispose();

  // Alcove Downlight Strip under Alcove Ceiling
  const alcoveLight = makeMesh('dispenser_alcove_light', makeRoundedBox(L.trayW * 0.65, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.4), matAlcoveLight, false);
  alcoveLight.position.set(0, L.seamY2 - 0.040 * S, L.bodyD * 0.5 - 0.072 * S);
  animGroup.add(alcoveLight);

  // Removable Sliding Drip Tray (Prismatic Slide)
  const trayPivot = markNamedPart(mountPivotAtLocal('drip_tray_pivot', animGroup, [
    0, L.seamY1 + 0.040 * S + L.trayH * 0.5, L.bodyD * 0.5 - L.trayD * 0.5 - 0.004 * S
  ], {
    role: 'tray_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: 0
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'drip_tray_offset', { pos: [0, 0, openAmount * L.trayStroke * 0.35] });

  const trayBasin = markNamedPart(makeMesh('drip_tray_basin', makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.009 * S, 2, 2.5), matRubber));
  trayOff.add(trayBasin);

  const grateFrame = makeMesh('drip_tray_grate', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.018 * S, 0.008 * S, L.trayD - 0.018 * S, 0.003 * S, 1, 2.6)), matTrim);
  grateFrame.position.set(0, L.trayH * 0.5 + 0.003 * S, 0);
  trayOff.add(grateFrame);

  const slotGeo = makeRoundedBox(L.trayW - 0.044 * S, 0.004 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (let si = 0; si < 4; si++) {
    const sz = -0.036 * S + si * 0.024 * S;
    const slot = makeMesh(`drip_tray_slot_${si + 1}`, slotGeo, matDark);
    slot.position.set(0, L.trayH * 0.5 + 0.007 * S, sz);
    trayOff.add(slot);
  }
  slotGeo.dispose();

  // Hot & Cold Spigots + Push Paddles
  const spigotGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.014 * S, 0.028 * S], [0.019 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const tapConfigs = [
    { tag: 'hot', x: -0.062 * S, mat: matHotTap, safety: true },
    { tag: 'cold', x: 0.062 * S, mat: matColdTap, safety: false }
  ];
  for (const tc of tapConfigs) {
    const nozzle = markNamedPart(makeMesh(`spigot_${tc.tag}_nozzle`, spigotGeo, matTrim));
    nozzle.position.set(tc.x, L.seamY2 - 0.078 * S, L.bodyD * 0.5 - 0.056 * S);
    const housing = makeMesh(`spigot_${tc.tag}_housing`, makeRoundedBox(0.044 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.5), tc.mat);
    housing.position.set(tc.x, L.seamY2 - 0.052 * S, L.bodyD * 0.5 - 0.062 * S);
    const paddle = markNamedPart(makeMesh(`spigot_${tc.tag}_paddle`, paddleGeo, tc.mat));
    paddle.position.set(tc.x, L.seamY2 - 0.108 * S, L.bodyD * 0.5 - 0.088 * S);
    paddle.rotation.x = 0.18;
    animGroup.add(nozzle, housing, paddle);
    if (tc.safety) {
      const lockBtn = makeMesh('spigot_hot_child_lock', makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4), matDark);
      lockBtn.position.set(tc.x, L.seamY2 - 0.046 * S, L.bodyD * 0.5 - 0.036 * S);
      animGroup.add(lockBtn);
    }
  }
  spigotGeo.dispose();
  paddleGeo.dispose();

  // Horizontal Seam Trim Band 2 (Between Alcove & Upper Header)
  const trimBand2 = makeMesh('dispenser_seam_band_2', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.016 * S, L.bodyD + 0.010 * S, 0.005 * S, 1, 2.6)), matTrim);
  trimBand2.position.set(0, L.seamY2, 0);
  animGroup.add(trimBand2);

  // 4. Upper Control Header & Digital Status Fascia
  const headerMesh = markNamedPart(makeMesh(
    'dispenser_upper_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.headerH - 0.006 * S, L.bodyD, 0.018 * S, 2, smooth)),
    matBody
  ));
  headerMesh.position.set(0, L.seamY2 + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const fasciaW = L.bodyW - 0.064 * S;
  const fasciaH = L.headerH * 0.52;
  const fasciaMesh = markNamedPart(makeMesh('dispenser_control_fascia', makeRoundedBox(fasciaW, fasciaH, 0.016 * S, 0.006 * S, 1, 2.5), matDark));
  fasciaMesh.position.set(0, L.seamY2 + L.headerH * 0.52, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(fasciaMesh);

  const matFasciaDecal = makeCanvasDecal('mat_dispenser_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B485A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6F4FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA PURE', w * 0.5, h * 0.34, w - 48);
    ctx2d.fillStyle = '#FF6B4A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HOT 88C', w * 0.27, h * 0.72, w * 0.40);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('COLD 6C', w * 0.73, h * 0.72, w * 0.40);
  }, {
    width: 512, height: 160, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#102030', dayEmissiveIntensity: 0.15,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('dispenser_status_screen', fasciaMesh, matFasciaDecal, [fasciaW * 0.88, fasciaH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3 Physical Domed Status LEDs below Fascia
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledSpecs = [
    ['led_hot', -0.056 * S, matHotLed],
    ['led_power', 0, matPowerLed],
    ['led_cold', 0.056 * S, matColdLed]
  ];
  for (const [lName, lx, lMat] of ledSpecs) {
    const led = makeMesh(lName, ledGeo, lMat, false);
    led.position.set(lx, L.seamY2 + L.headerH * 0.16, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 5. Top Bottle Support Collar & 5-Gallon Water Jug
  const collarGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rJug * 0.84, -0.008 * S], [L.rJug * 0.88, 0.018 * S],
    [L.rJug * 0.76, 0.044 * S], [L.rNeck * 1.18, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('bottle_support_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bodyTopY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const jugBaseY = L.bodyTopY + 0.022 * S;
  const jugGeo = makeLatheProfile([
    [0, 0], [L.rNeck, 0], [L.rNeck * 1.06, 0.045 * S], [L.rJug * 0.76, 0.095 * S],
    [L.rJug, 0.145 * S], [L.rJug * 0.94, 0.165 * S], [L.rJug, 0.185 * S],
    [L.rJug, 0.255 * S], [L.rJug * 0.94, 0.275 * S], [L.rJug, 0.295 * S],
    [L.rJug, 0.365 * S], [L.rJug * 0.96, 0.405 * S], [L.rJug * 0.74, L.jugH], [0, L.jugH]
  ], 20);
  const jugMesh = markNamedPart(makeMesh('water_jug_shell', jugGeo, matJugGlass, false));
  jugMesh.position.set(0, jugBaseY, 0);
  animGroup.add(jugMesh);
  jugGeo.dispose();

  // Internal Opaque Glossy Water Volume + Air Bubbles
  const waterFillH = L.jugH * 0.74;
  const rWater = L.rJug * 0.89;
  const waterGeo = makeLatheProfile([
    [0, 0.02 * S], [L.rNeck * 0.84, 0.02 * S], [rWater * 0.78, 0.095 * S],
    [rWater, 0.145 * S], [rWater, waterFillH - 0.015 * S], [rWater * 0.92, waterFillH], [0, waterFillH - 0.006 * S]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('water_jug_liquid', waterGeo, matWater, false));
  waterMesh.position.set(0, jugBaseY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, bx, by, bz, sc] of [
    [1, -0.028 * S, 0.16 * S, 0.032 * S, 1.0],
    [2, 0.022 * S, 0.22 * S, 0.018 * S, 0.78],
    [3, -0.008 * S, 0.27 * S, -0.020 * S, 0.65]
  ]) {
    const bub = makeMesh(`water_bubble_${bi}`, bubbleGeo, matCupPaper, false);
    bub.position.set(bx, jugBaseY + by, bz);
    bub.scale.setScalar(sc);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // Jug Mid-Barrel Spring Water Band
  const labelGeo = makeLatheProfile([
    [0, 0], [L.rJug + 0.003 * S, 0], [L.rJug + 0.003 * S, 0.056 * S], [0, 0.056 * S]
  ], 20);
  const jugLabel = makeMesh('water_jug_band', labelGeo, matColdTap, false);
  jugLabel.position.set(0, jugBaseY + 0.192 * S, 0);
  animGroup.add(jugLabel);
  labelGeo.dispose();

  // 6. Back 3/4 Polish (-Z Condenser Coils, Ventilation Louvers, Power Switch & Cord)
  const rearBayH = L.bodyH * 0.44;
  const rearBay = markNamedPart(makeMesh(
    'rear_condenser_bay',
    makeRecessedPanel(L.bodyW - 0.072 * S, rearBayH, 0.032 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
    matDark
  ));
  rearBay.position.set(0, L.seamY1 + L.alcoveH * 0.42, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);

  const coilCount = 5;
  for (let ci = 0; ci < coilCount; ci++) {
    const cx = -0.096 * S + ci * 0.048 * S;
    makeStrutBetween(
      `rear_condenser_coil_${ci + 1}`,
      [cx, L.seamY1 + L.alcoveH * 0.42 - rearBayH * 0.40, -L.bodyD * 0.5 - 0.018 * S],
      [cx, L.seamY1 + L.alcoveH * 0.42 + rearBayH * 0.40, -L.bodyD * 0.5 - 0.018 * S],
      0.0055 * S, matRubber, { parent: animGroup, embed: 0.004 * S }
    );
  }
  for (const ry of [-rearBayH * 0.24, rearBayH * 0.24]) {
    const bar = makeMesh(`rear_condenser_bar_${ry > 0 ? 'top' : 'bot'}`, makeRoundedBox(L.bodyW - 0.096 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matTrim);
    bar.position.set(0, L.seamY1 + L.alcoveH * 0.42 + ry, -L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(bar);
  }

  // Lower Rear Ventilation Louvers
  const louverGeo = makeRoundedBox(L.bodyW - 0.11 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matDark);
    lv.position.set(0, L.footH + 0.11 * S + li * 0.032 * S, -L.bodyD * 0.5 - 0.006 * S);
    lv.rotation.x = 0.35;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Rear Power Switch Box & Coiled Cord Wrap
  const switchBox = makeMesh('rear_power_box', makeRoundedBox(0.068 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, 2.5), matRubber);
  switchBox.position.set(0.09 * S, L.bodyTopY - 0.072 * S, -L.bodyD * 0.5 - 0.009 * S);
  const redSwitch = makeMesh('rear_hot_switch', makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4), matHotTap);
  redSwitch.position.set(0.076 * S, L.bodyTopY - 0.072 * S, -L.bodyD * 0.5 - 0.020 * S);
  const greenSwitch = makeMesh('rear_cold_switch', makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4), matPowerLed, false);
  greenSwitch.position.set(0.104 * S, L.bodyTopY - 0.072 * S, -L.bodyD * 0.5 - 0.020 * S);
  const cordCoil = makeMesh('rear_power_cord', new THREE.TorusGeometry(0.036 * S, 0.0065 * S, 8, 16), matRubber);
  cordCoil.position.set(-0.088 * S, L.footH + 0.095 * S, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(switchBox, redSwitch, greenSwitch, cordCoil);

  // 7. Structure Knob: Side-Mounted Cup Dispenser Tube + Paper Cup on Drip Tray
  if (hasCupHolder) {
    const holderX = L.bodyW * 0.5 + 0.056 * S;
    const holderBotY = L.seamY1 + 0.05 * S;
    const holderH = 0.34 * S;

    const bracketGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    for (const [bi, by] of [[1, holderBotY + 0.06 * S], [2, holderBotY + holderH - 0.06 * S]]) {
      const br = makeMesh(`cup_holder_bracket_${bi}`, bracketGeo, matTrim);
      br.position.set(L.bodyW * 0.5 + 0.016 * S, by, 0.02 * S);
      animGroup.add(br);
    }
    bracketGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rCup * 1.24, 0], [L.rCup * 1.24, holderH], [0, holderH]
    ], 16);
    const cupTube = markNamedPart(makeMesh('cup_dispenser_tube', tubeGeo, matCupTubeGlass, false));
    cupTube.position.set(holderX, holderBotY, 0.02 * S);
    animGroup.add(cupTube);
    tubeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rCup * 1.32, 0], [L.rCup * 1.28, 0.024 * S], [L.rCup * 0.95, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const tubeCap = makeMesh('cup_dispenser_lid', capGeo, matDark);
    tubeCap.position.set(holderX, holderBotY + holderH - 0.004 * S, 0.02 * S);
    const tubeBase = makeMesh('cup_dispenser_collar', capGeo, matDark);
    tubeBase.position.set(holderX, holderBotY - 0.024 * S, 0.02 * S);
    animGroup.add(tubeCap, tubeBase);
    capGeo.dispose();

    // Stacked Paper Cups Visible Inside Tube
    const stackGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.78, 0], [L.rCup * 1.04, 0.065 * S], [L.rCup * 1.06, holderH * 0.74], [0, holderH * 0.74]
    ], 14);
    const cupStack = makeMesh('cup_dispenser_stack', stackGeo, matCupPaper, false);
    cupStack.position.set(holderX, holderBotY + 0.018 * S, 0.02 * S);
    animGroup.add(cupStack);
    stackGeo.dispose();

    // Ready Paper Cup Resting on the Drip Tray under Cold Tap
    const singleCupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.76, 0], [L.rCup * 1.02, 0.088 * S], [L.rCup * 1.08, 0.094 * S],
      [L.rCup * 0.96, 0.094 * S], [0, 0.090 * S]
    ], 14);
    const trayCup = markNamedPart(makeMesh('dispenser_ready_cup', singleCupGeo, matCupPaper));
    trayCup.position.set(0.062 * S, L.trayH * 0.5 + 0.008 * S, 0.004 * S);
    trayOff.add(trayCup);
    singleCupGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('cup_slot', trayOff, [0, L.trayH * 0.5 + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.lowerH * 0.25, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerCab, alcoveBay, headerMesh], {
    name: 'col_dispenser_body', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(jugMesh, {
    name: 'col_water_jug', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop'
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