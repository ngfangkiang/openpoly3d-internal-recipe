// Asset: kitchen_dishwasher | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Modern freestanding/under-counter kitchen dishwasher with pull-down door, sliding dish racks, and LED cycle fascia.

export const meta = {
  id: 'kitchen_dishwasher',
  name: 'Modern Kitchen Dishwasher',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'sliding_rack', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'dishwasher', 'interior', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top counter surface of the dishwasher for placing soap bottles, towels, or small kitchen props',
    interior_socket: 'Lower sliding dish rack bay for stacking plates, bowls, or kitchenware',
    slot_1: 'Upper sliding dish rack tray for mugs, cups, and glassware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'cream_retro', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.06
    },
    hasDishLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopCounter: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Freestanding',
      values: { colorway: 'brushed_steel', accentColor: '', cabinetWidth: 0.62, hasDishLoad: true, hasTopCounter: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Under-Counter Built-In',
      values: { colorway: 'cream_retro', accentColor: '', cabinetWidth: 0.48, hasDishLoad: false, hasTopCounter: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Loaded Open Cycle',
      values: { colorway: 'matte_obsidian', accentColor: '', cabinetWidth: 0.78, hasDishLoad: true, hasTopCounter: true, openAmount: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Eco-Wash Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', cabinetWidth: 0.62, hasDishLoad: true, hasTopCounter: false, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Cream Countertop Unit',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', cabinetWidth: 0.72, hasDishLoad: false, hasTopCounter: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_island_sink',
    'retro_fridge_freezer',
    'ceramic_dish_stack',
    'countertop_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'cream_retro', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.48, 0.78, 0.62);
  const hasDishLoad = options.hasDishLoad !== undefined ? Boolean(options.hasDishLoad) : true;
  const hasTopCounter = options.hasTopCounter !== undefined ? Boolean(options.hasTopCounter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasDishLoad, hasTopCounter, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel: {
      body: '#B8C4D0', trim: '#D6DFE8', tub: '#8E9AA8', dark: '#333A44',
      counter: '#9C6B3F', rack: '#687482', dish: '#FFF6E5', cloth: '#3B8C5A',
      soap: '#2F6FD6', glow: '#00E5FF', bodyRough: 0.30, bodyMetal: 0.52
    },
    cream_retro: {
      body: '#F2E7D3', trim: '#D4A24C', tub: '#9AA4B0', dark: '#4A433B',
      counter: '#7E5230', rack: '#7A8592', dish: '#FFF9EE', cloth: '#C93B4B',
      soap: '#56A846', glow: '#FF9E2C', bodyRough: 0.42, bodyMetal: 0.08
    },
    matte_obsidian: {
      body: '#2C313A', trim: '#A8B4C2', tub: '#7C8694', dark: '#1C2026',
      counter: '#6E4726', rack: '#56606E', dish: '#EEF5FB', cloth: '#D4A24C',
      soap: '#FF3B6B', glow: '#00E5FF', bodyRough: 0.46, bodyMetal: 0.24
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const doorOpenRatio = Math.min(1.0, openAmount / 0.60);
  const doorAngleRad = doorOpenRatio * (88 * Math.PI / 180);
  const rackSlideRatio = openAmount > 0.65 ? (openAmount - 0.65) / 0.35 : 0.0;

  const cabW = cabinetWidth * S;
  const cabD = 0.60 * S;
  const toeKickH = 0.105 * S;
  const cabH = 0.72 * S;
  const wallT = 0.042 * S;
  const counterH = hasTopCounter ? 0.044 * S : 0.0;
  const topY = toeKickH + cabH + counterH;
  const doorThick = 0.046 * S;
  const doorW = cabW - 0.008 * S;
  const doorH = cabH - 0.006 * S;
  const fasciaH = 0.135 * S;
  const hingeY = toeKickH;
  const hingeZ = cabD * 0.5 - 0.012 * S;
  const innerW = cabW - wallT * 2 - 0.024 * S;
  const innerD = cabD - wallT * 2 - 0.045 * S;
  const lowerRackY = toeKickH + 0.105 * S;
  const upperRackY = toeKickH + cabH * 0.56;
  const rackStroke = 0.34 * S;

  const L = strictLayout({
    S, cabW, cabD, toeKickH, cabH, wallT, counterH, topY,
    doorThick, doorW, doorH, fasciaH, hingeY, hingeZ,
    innerW, innerD, lowerRackY, upperRackY, rackStroke,
    doorOpenRatio, doorAngleRad, rackSlideRatio,
    hasDishLoad, hasTopCounter,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matBody = makeMat('mat_dw_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyMetal > 0.3 ? 0.88 : 0.25
  });
  const matTrim = makeMat('mat_dw_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTub = makeMat('mat_dw_tub', 'secondary_trim', {
    color: pal.tub, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_dw_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matCounter = makeMat('mat_dw_counter', 'wood_natural', {
    color: pal.counter, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matRack = makeMat('mat_dw_rack', 'metal_hardware', {
    color: pal.rack, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.35
  });
  const matDish = makeMat('mat_dw_ceramic', 'stone_mineral', {
    color: pal.dish, roughness: 0.16, metalness: 0.02
  });
  const matCloth = makeMat('mat_dw_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSoap = makeMat('mat_dw_soap', 'secondary_trim', {
    color: pal.soap, roughness: 0.36, metalness: 0.05
  });
  const matGlass = makeMat('mat_dw_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_dw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dw_body) {
      matByName.mat_dw_body.color.set(p.body);
      setBasePbr(matByName.mat_dw_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyMetal > 0.3 ? 0.88 : 0.25 });
    }
    if (matByName.mat_dw_trim) matByName.mat_dw_trim.color.set(p.trim);
    if (matByName.mat_dw_tub) matByName.mat_dw_tub.color.set(p.tub);
    if (matByName.mat_dw_dark) matByName.mat_dw_dark.color.set(p.dark);
    if (matByName.mat_dw_counter) matByName.mat_dw_counter.color.set(p.counter);
    if (matByName.mat_dw_rack) matByName.mat_dw_rack.color.set(p.rack);
    if (matByName.mat_dw_ceramic) matByName.mat_dw_ceramic.color.set(p.dish);
    if (matByName.mat_dw_cloth) matByName.mat_dw_cloth.color.set(p.cloth);
    if (matByName.mat_dw_soap) matByName.mat_dw_soap.color.set(p.soap);
    if (matByName.mat_dw_glow) {
      matByName.mat_dw_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dw_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_dw_glow, gHex, 1.45);
    }
  });

  // 1. Recessed Toe-Kick Plinth & Leveling Feet
  const footH = 0.022 * S;
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot, footH * 0.5], [rFoot * 0.72, footH], [0, footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const kickGeo = makeRoundedBox(L.cabW - 0.036 * S, L.toeKickH - footH * 0.4, L.cabD - 0.08 * S, 0.010 * S, 2, 2.5);
  const kickMesh = markNamedPart(makeMesh('dishwasher_toekick', kickGeo, matDark));
  kickMesh.position.set(0, footH * 0.4 + (L.toeKickH - footH * 0.4) * 0.5, -0.025 * S);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const kickVentGeo = makeRoundedBox(L.cabW * 0.62, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 2; i++) {
    const slat = makeMesh(`dw_kick_vent_${i + 1}`, kickVentGeo, matTrim);
    slat.position.set(0, footH + 0.022 * S + i * 0.024 * S, L.cabD * 0.5 - 0.062 * S);
    animGroup.add(slat);
  }
  kickVentGeo.dispose();

  // 2. Main Hollow Stainless Wash Tub Cabinet (True +Z Recessed Cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - 0.065 * S, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('dishwasher_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.toeKickH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Inner stainless tub liner backing & floor tray
  const tubFloorGeo = makeRoundedBox(L.innerW + 0.016 * S, 0.016 * S, L.innerD + 0.02 * S, 0.006 * S, 1, 2.4);
  const tubFloor = makeMesh('dw_tub_floor', tubFloorGeo, matTub);
  tubFloor.position.set(0, L.toeKickH + L.wallT + 0.006 * S, -0.008 * S);
  animGroup.add(tubFloor);
  tubFloorGeo.dispose();

  const tubBackGeo = makeRoundedBox(L.innerW + 0.016 * S, L.cabH - L.wallT * 2, 0.016 * S, 0.006 * S, 1, 2.4);
  const tubBack = makeMesh('dw_tub_back_liner', tubBackGeo, matTub);
  tubBack.position.set(0, L.toeKickH + L.cabH * 0.5, -L.cabD * 0.5 + 0.072 * S);
  animGroup.add(tubBack);
  tubBackGeo.dispose();

  // Rubber door gasket perimeter strips
  const gasketSideGeo = makeRoundedBox(0.014 * S, L.cabH - L.wallT * 1.4, 0.014 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`dw_gasket_${sx > 0 ? 'l' : 'r'}`, gasketSideGeo, matDark);
    gSide.position.set(sx * (L.cabW * 0.5 - L.wallT + 0.006 * S), L.toeKickH + L.cabH * 0.5, L.cabD * 0.5 - 0.012 * S);
    animGroup.add(gSide);
  }
  gasketSideGeo.dispose();

  const gasketTopGeo = makeRoundedBox(L.cabW - L.wallT * 1.6, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const gasketTop = makeMesh('dw_gasket_top', gasketTopGeo, matDark);
  gasketTop.position.set(0, L.toeKickH + L.cabH - L.wallT + 0.006 * S, L.cabD * 0.5 - 0.012 * S);
  animGroup.add(gasketTop);
  gasketTopGeo.dispose();

  // Subtle interior wash status LED bar (ceiling of tub)
  const tubLedGeo = makeRoundedBox(L.innerW * 0.48, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const tubLed = makeMesh('dw_tub_interior_led', tubLedGeo, matGlow, false);
  tubLed.position.set(0, L.toeKickH + L.cabH - L.wallT - 0.008 * S, 0.06 * S);
  animGroup.add(tubLed);
  tubLedGeo.dispose();

  // 3. Lower Rotary Spray Arm & Drain Filter Strainer
  const rFilter = 0.068 * S;
  const filterGeo = makeLatheProfile([[0, 0], [rFilter, 0], [rFilter * 0.92, 0.018 * S], [rFilter * 0.42, 0.036 * S], [0, 0.038 * S]], 12);
  const filterMesh = makeMesh('dw_drain_filter', filterGeo, matDark);
  filterMesh.position.set(0, L.toeKickH + L.wallT + 0.012 * S, -0.02 * S);
  animGroup.add(filterMesh);
  filterGeo.dispose();

  const sprayPivot = markNamedPart(mountPivotAtLocal('spray_arm_pivot', animGroup, [0, L.toeKickH + L.wallT + 0.048 * S, -0.02 * S], {
    role: 'spray_arm_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const sprayBarGeo = makeRoundedBox(L.innerW * 0.72, 0.016 * S, 0.032 * S, 0.007 * S, 2, 2.5);
  const sprayBar = makeMesh('dw_spray_arm', sprayBarGeo, matTrim);
  sprayPivot.add(sprayBar);
  sprayBarGeo.dispose();

  // 4. Sliding Lower Dish Rack (Prismatic Slide) + Optional Dish Load
  const lowerRackPivot = markNamedPart(mountPivotAtLocal('drawer_lower_rack_pivot', animGroup, [0, L.lowerRackY, -0.01 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.rackStroke] }, defaultOpenRatio: L.rackSlideRatio
  }));
  const lowerRackOff = makeOffsetGroup(lowerRackPivot, 'lower_rack_slide_offset', { pos: [0, 0, L.rackSlideRatio * L.rackStroke] });

  const rackFrameGeo = makeRecessedPanel(L.innerW - 0.016 * S, 0.072 * S, L.innerD - 0.024 * S, 0.018 * S, 0.056 * S, 0.006 * S, { upAxis: '+y' });
  const lowerRackMesh = markNamedPart(makeMesh('dw_lower_rack_basket', rackFrameGeo, matRack));
  lowerRackOff.add(lowerRackMesh);
  rackFrameGeo.dispose();

  const rWheel = 0.016 * S;
  const wheelGeo = makeLatheProfile([[0, -0.006 * S], [rWheel, -0.006 * S], [rWheel, 0.006 * S], [0, 0.006 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rw = makeMesh(`dw_rack_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, wheelGeo, matDark);
      rw.rotation.z = Math.PI / 2;
      rw.position.set(sx * ((L.innerW - 0.016 * S) * 0.5 + 0.006 * S), -0.028 * S, sz * (L.innerD * 0.34));
      lowerRackOff.add(rw);
    }
  }
  wheelGeo.dispose();

  // Cutlery basket in lower rack
  const cutleryGeo = makeRecessedPanel(0.088 * S, 0.11 * S, 0.16 * S, 0.012 * S, 0.088 * S, 0.005 * S, { upAxis: '+y' });
  const cutleryBox = makeMesh('dw_cutlery_basket', cutleryGeo, matDark);
  cutleryBox.position.set(L.innerW * 0.34, 0.022 * S, L.innerD * 0.18);
  lowerRackOff.add(cutleryBox);
  cutleryGeo.dispose();

  if (L.hasDishLoad) {
    const rPlate = Math.min(0.115 * S, L.innerW * 0.24);
    const plateGeo = makeLatheProfile([
      [0, 0], [rPlate * 0.62, 0], [rPlate, 0.016 * S], [rPlate * 0.96, 0.022 * S],
      [rPlate * 0.58, 0.009 * S], [0, 0.009 * S]
    ], 14);
    for (let i = 0; i < 4; i++) {
      const plate = makeMesh(`dw_dinner_plate_${i + 1}`, plateGeo, matDish);
      plate.rotation.x = Math.PI / 2 - 0.14;
      plate.position.set(-L.innerW * 0.16, 0.085 * S, -L.innerD * 0.28 + i * 0.068 * S);
      lowerRackOff.add(plate);
    }
    plateGeo.dispose();

    const rBowl = 0.062 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.52, 0], [rBowl, 0.052 * S], [rBowl * 0.90, 0.055 * S],
      [rBowl * 0.48, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (let i = 0; i < 2; i++) {
      const bowl = makeMesh(`dw_ceramic_bowl_${i + 1}`, bowlGeo, matDish);
      bowl.rotation.x = 0.42;
      bowl.position.set(L.innerW * 0.22, 0.052 * S, -L.innerD * 0.24 + i * 0.095 * S);
      lowerRackOff.add(bowl);
    }
    bowlGeo.dispose();
  }

  // 5. Sliding Upper Dish Rack (Prismatic Slide) + Optional Mugs
  const upperRackPivot = markNamedPart(mountPivotAtLocal('drawer_upper_rack_pivot', animGroup, [0, L.upperRackY, -0.015 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.rackStroke * 0.72] }, defaultOpenRatio: 0
  }));
  const upperRackOff = makeOffsetGroup(upperRackPivot, 'upper_rack_slide_offset', { pos: [0, 0, 0] });

  const upperRackGeo = makeRecessedPanel(L.innerW - 0.022 * S, 0.058 * S, L.innerD - 0.036 * S, 0.016 * S, 0.044 * S, 0.005 * S, { upAxis: '+y' });
  const upperRackMesh = markNamedPart(makeMesh('dw_upper_rack_basket', upperRackGeo, matRack));
  upperRackOff.add(upperRackMesh);
  upperRackGeo.dispose();

  // Side glide rails inside tub
  const railGeo = makeRoundedBox(0.014 * S, 0.020 * S, L.innerD - 0.02 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`dw_upper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.innerW * 0.5 - 0.004 * S), L.upperRackY - 0.012 * S, -0.015 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  if (L.hasDishLoad) {
    const rMug = 0.036 * S;
    const mugGeo = makeLatheProfile([[0, 0], [rMug, 0], [rMug * 1.04, 0.082 * S], [rMug * 0.88, 0.082 * S], [rMug * 0.86, 0.010 * S], [0, 0.010 * S]], 10);
    for (let i = 0; i < 3; i++) {
      const mug = makeMesh(`dw_upper_mug_${i + 1}`, mugGeo, i === 1 ? matGlass : matDish);
      mug.rotation.x = Math.PI;
      mug.position.set(-L.innerW * 0.28 + i * (L.innerW * 0.28), 0.072 * S, 0.04 * S - (i % 2) * 0.08 * S);
      upperRackOff.add(mug);
    }
    mugGeo.dispose();
  }

  // 6. Articulated Front Pull-Down Door (Bottom-Front Hinge, Opens +X)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_main_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 88] }, defaultOpenRatio: L.doorOpenRatio
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [L.doorAngleRad, 0, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.016 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('dishwasher_door', doorGeo, matBody));
  doorMesh.position.set(0, L.doorH * 0.5, L.doorThick * 0.5 - 0.012 * S);
  doorOff.add(doorMesh);
  doorGeo.dispose();

  // Inner stainless door liner & detergent dispenser (visible when opened)
  const innerLinerGeo = makeRoundedBox(L.doorW - 0.048 * S, L.doorH - 0.056 * S, 0.012 * S, 0.008 * S, 1, 2.5);
  const innerLiner = makeMesh('dw_door_inner_liner', innerLinerGeo, matTub);
  innerLiner.position.set(0, L.doorH * 0.5, -0.014 * S);
  doorOff.add(innerLiner);
  innerLinerGeo.dispose();

  const dispenserGeo = makeRecessedPanel(0.145 * S, 0.095 * S, 0.022 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const dispenser = makeMesh('dw_detergent_dispenser', dispenserGeo, matDark);
  dispenser.rotation.y = Math.PI;
  dispenser.position.set(-L.doorW * 0.14, L.doorH * 0.62, -0.024 * S);
  doorOff.add(dispenser);
  dispenserGeo.dispose();

  const rCap = 0.026 * S;
  const rinseCapGeo = makeLatheProfile([[0, 0], [rCap, 0], [rCap * 0.92, 0.014 * S], [0, 0.014 * S]], 10);
  const rinseCap = makeMesh('dw_rinse_aid_cap', rinseCapGeo, matSoap);
  rinseCap.rotation.x = -Math.PI / 2;
  rinseCap.position.set(L.doorW * 0.16, L.doorH * 0.62, -0.020 * S);
  doorOff.add(rinseCap);
  rinseCapGeo.dispose();

  // Upper Control Fascia Panel
  const fasciaZ = L.doorThick - 0.010 * S;
  const fasciaY = L.doorH - L.fasciaH * 0.5 - 0.010 * S;
  const fasciaGeo = makeRecessedPanel(L.doorW - 0.032 * S, L.fasciaH, 0.024 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('dishwasher_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, fasciaY, fasciaZ);
  doorOff.add(fasciaMesh);
  fasciaGeo.dispose();

  // Chunky 1.5x Tubular Chrome/Brass Pull Handle
  const handleW = L.doorW * 0.72;
  const handleY = L.doorH - L.fasciaH - 0.048 * S;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.024 * S, 0.024 * S, 0.010 * S, 2, 2.5));
  const handleBar = markNamedPart(makeMesh('dishwasher_handle_bar', handleBarGeo, matTrim));
  handleBar.position.set(0, handleY, fasciaZ + 0.042 * S);
  doorOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `dw_handle_standoff_${sx > 0 ? 'l' : 'r'}`,
      [sx * (handleW * 0.42), handleY, fasciaZ - 0.008 * S],
      [sx * (handleW * 0.42), handleY, fasciaZ + 0.042 * S],
      0.011 * S, matTrim, { parent: doorOff, embed: 0.008 * S }
    );
  }

  // Rotary Program Dial + 4 Tactile Cycle Buttons
  const rDial = 0.028 * S;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial * 0.94, 0.022 * S], [rDial * 0.78, 0.026 * S], [0, 0.026 * S]], 14);
  const dialMesh = makeMesh('dw_program_dial', dialGeo, matTrim);
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(-L.doorW * 0.34, fasciaY, fasciaZ + 0.006 * S);
  doorOff.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`dw_cycle_btn_${i + 1}`, btnGeo, i === 0 ? matGlow : matTrim, i !== 0);
    btn.position.set(L.doorW * 0.16 + i * 0.036 * S, fasciaY, fasciaZ + 0.008 * S);
    doorOff.add(btn);
  }
  btnGeo.dispose();

  // Status LED Light Strip along top bezel edge
  const statusLedGeo = makeRoundedBox(L.doorW * 0.24, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const statusLed = makeMesh('dishwasher_status_led', statusLedGeo, matGlow, false);
  statusLed.position.set(0, L.doorH - 0.012 * S, fasciaZ + 0.008 * S);
  doorOff.add(statusLed);
  statusLedGeo.dispose();

  // 512x128 High-Resolution Digital Cycle Display Decal
  const displayScreenGeo = makeRoundedBox(L.doorW * 0.30, L.fasciaH * 0.56, 0.010 * S, 0.004 * S, 1, 2.5);
  const displayScreen = makeMesh('dw_display_bezel', displayScreenGeo, matDark);
  displayScreen.position.set(-L.doorW * 0.06, fasciaY, fasciaZ + 0.006 * S);
  doorOff.add(displayScreen);
  displayScreenGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_dw_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3B4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:42', 26, h * 0.52, w * 0.44);

    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ECO 50°', w - 24, h * 0.36, w * 0.44);

    ctx2d.fillStyle = '#56A846';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('RINSE · DRY', w - 24, h * 0.72, w * 0.44);
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: true, emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  mountSurfaceDecal('dw_led_display', displayScreen, matDisplayDecal, [L.doorW * 0.27, L.fasciaH * 0.48], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: doorOff
  });

  // 7. Top Surface: Butcher-Block Countertop + Asymmetric Props OR Under-Counter Ribs
  if (L.hasTopCounter) {
    const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.counterH, L.cabD + 0.036 * S, 0.012 * S, 2, 2.5));
    const counterMesh = markNamedPart(makeMesh('dishwasher_countertop', counterGeo, matCounter));
    counterMesh.position.set(0, L.toeKickH + L.cabH + L.counterH * 0.5, 0.008 * S);
    animGroup.add(counterMesh);
    counterGeo.dispose();

    const splashGeo = makeRoundedBox(L.cabW + 0.024 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, 2.5);
    const splash = makeMesh('dw_backsplash_lip', splashGeo, matCounter);
    splash.position.set(0, L.topY + 0.016 * S, -L.cabD * 0.5 + 0.006 * S);
    animGroup.add(splash);
    splashGeo.dispose();

    // Asymmetric focal accents on top (folded dish towel + detergent bottle)
    const towelGeo = makeRoundedBox(0.18 * S, 0.018 * S, 0.22 * S, 0.008 * S, 2, 2.2);
    const towel = makeMesh('dw_folded_towel', towelGeo, matCloth);
    towel.position.set(-L.cabW * 0.24, L.topY + 0.009 * S, 0.04 * S);
    towel.rotation.y = 0.08;
    animGroup.add(towel);
    towelGeo.dispose();

    if (L.hasDishLoad) {
      const rBottle = 0.034 * S;
      const bottleGeo = makeLatheProfile([
        [0, 0], [rBottle, 0], [rBottle * 1.05, 0.095 * S], [rBottle * 0.65, 0.135 * S],
        [rBottle * 0.34, 0.145 * S], [rBottle * 0.34, 0.172 * S], [0, 0.172 * S]
      ], 12);
      const bottle = makeMesh('dw_soap_bottle', bottleGeo, matSoap);
      bottle.position.set(L.cabW * 0.30, L.topY - 0.002 * S, -L.cabD * 0.22);
      animGroup.add(bottle);
      bottleGeo.dispose();
    }
  } else {
    const ribGeo = makeRoundedBox(L.cabW * 0.86, 0.014 * S, 0.06 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
      const rib = makeMesh(`dw_top_rib_${i + 1}`, ribGeo, matTub);
      rib.position.set(0, L.toeKickH + L.cabH + 0.005 * S, -L.cabD * 0.28 + i * L.cabD * 0.28);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 8. Rear Service Panel, Drain/Inlet Hoses & Louvers (BACK 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.42, 0.026 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('dw_rear_service_bay', rearBayGeo, matDark));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.toeKickH + L.cabH * 0.28, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearLouverGeo = makeRoundedBox(L.cabW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`dw_rear_louver_${i + 1}`, rearLouverGeo, matTub);
    louver.position.set(0, L.toeKickH + L.cabH * 0.62 + i * 0.038 * S, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  rearLouverGeo.dispose();

  const rValve = 0.020 * S;
  const valveGeo = makeLatheProfile([[0, 0], [rValve, 0], [rValve, 0.028 * S], [rValve * 0.65, 0.036 * S], [0, 0.036 * S]], 10);
  const valve = makeMesh('dw_water_inlet_valve', valveGeo, matTrim);
  valve.rotation.x = -Math.PI / 2;
  valve.position.set(-L.cabW * 0.22, L.toeKickH + 0.14 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(valve);
  valveGeo.dispose();

  const rHose = 0.014 * S;
  const drainHoseGeo = makeTaperedTube([
    [L.cabW * 0.20, L.toeKickH + 0.12 * S, -L.cabD * 0.5],
    [L.cabW * 0.22, L.toeKickH + 0.24 * S, -L.cabD * 0.5 - 0.048 * S],
    [L.cabW * 0.06, L.toeKickH + 0.36 * S, -L.cabD * 0.5 - 0.052 * S],
    [-L.cabW * 0.06, L.toeKickH + 0.18 * S, -L.cabD * 0.5 - 0.045 * S]
  ], rHose, 14, 8, { capEnds: true });
  const drainHose = makeMesh('dw_rear_drain_hose', drainHoseGeo, matDark);
  animGroup.add(drainHose);
  drainHoseGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', lowerRackOff, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', upperRackOff, [0, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(cabMesh, {
    name: 'col_dishwasher_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_dishwasher_door',
    type: 'box',
    parentNode: doorOff,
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