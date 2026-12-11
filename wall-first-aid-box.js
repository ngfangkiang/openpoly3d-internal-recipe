// Asset: wall_first_aid_box | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Wall-mounted clinical first aid cabinet with hinged front door, recessed shelves, and stocked medical supplies.
// Rig: hinge_mechanism (door_l_pivot outward -Y swing) | Align: wall-back (+Z front)

export const meta = {
  id: 'wall_first_aid_box',
  name: 'Wall First Aid Box',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_container', 'medical_supply', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'first_aid', 'cabinet', 'wall', 'emergency', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cabinet interior cavity for medical kits or status pickups',
    slot_1: 'Upper stainless shelf slot for bandages or bottles',
    slot_2: 'Lower stainless shelf slot for pill bottles or instruments',
    top_stack: 'Top housing surface for emergency signifiers or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'rescue_red', 'safety_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasMedicalSupplies: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Cabinet',
      values: { colorway: 'clinical_white', accentColor: '', boxWidth: 0.42, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Safety Box',
      values: { colorway: 'safety_green', accentColor: '', boxWidth: 0.34, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rescue Station',
      values: { colorway: 'rescue_red', accentColor: '', boxWidth: 0.56, hasMedicalSupplies: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', boxWidth: 0.44, hasMedicalSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Red Empty Case',
      values: { colorway: 'rescue_red', accentColor: '#FF9E2C', boxWidth: 0.50, hasMedicalSupplies: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'clinic_medicine_cart',
    'wall_defibrillator_unit',
    'portable_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeLoftSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'rescue_red', 'safety_green'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.56, 0.42);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { body: '#F2F5F8', inner: '#E2E8F0', cross: '#D62839', badge: '#FFFFFF', rubber: '#333A45', steel: '#B8C4D0', led: '#22C55E', textBg: '#1E293B', textFg: '#F8FAFC' },
    rescue_red:     { body: '#C93B4B', inner: '#F4F6F8', cross: '#FFFFFF', badge: '#9E1F2E', rubber: '#2B303A', steel: '#C2CDD8', led: '#FF9E2C', textBg: '#FFFFFF', textFg: '#9E1F2E' },
    safety_green:   { body: '#2E7D52', inner: '#ECF5F0', cross: '#FFFFFF', badge: '#1F5C3B', rubber: '#2D343D', steel: '#BCC7D3', led: '#00E5FF', textBg: '#FFFFFF', textFg: '#1F5C3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const crossHex = resolveHex(accentColor, pal.cross);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = boxWidth * S;
  const bodyH = 0.48 * S;
  const bodyD = 0.16 * S;
  const backPlateD = 0.014 * S;
  const wallThick = 0.022 * S;
  const recessDepth = bodyD - 0.026 * S;
  const bodyCenterZ = backPlateD + bodyD * 0.5;
  const bodyFrontZ = backPlateD + bodyD;
  const doorW = bodyW - 0.008 * S;
  const doorH = bodyH - 0.008 * S;
  const doorD = 0.032 * S;
  const innerW = bodyW - wallThick * 2 - 0.010 * S;
  const innerD = recessDepth - 0.016 * S;
  const innerBackZ = bodyFrontZ - recessDepth;
  const shelfThick = 0.012 * S;
  const shelfTopY = 0.018 * S;
  const shelfBotY = -bodyH * 0.5 + wallThick + 0.008 * S;
  const beaconH = 0.034 * S;
  const rHinge = 0.011 * S;
  const rGauze = 0.026 * S;
  const rBottle = 0.025 * S;
  const rPill = 0.021 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, backPlateD, wallThick, recessDepth,
    bodyCenterZ, bodyFrontZ, doorW, doorH, doorD,
    innerW, innerD, innerBackZ, shelfThick, shelfTopY, shelfBotY,
    beaconH, rHinge, rGauze, rBottle, rPill
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_cabinet_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, microKind: 'panel_lines'
  });
  const matInner = makeMat('mat_cabinet_inner', 'primary_surface', {
    color: pal.inner, roughness: 0.46, metalness: 0.04
  });
  const matRubber = makeMat('mat_cabinet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cabinet_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCross = makeMat('mat_cabinet_cross', 'cloth_accent', {
    color: crossHex, roughness: 0.28, metalness: 0.06
  });
  const matBadge = makeMat('mat_cabinet_badge', 'secondary_trim', {
    color: pal.badge, roughness: 0.40, metalness: 0.04
  });
  const matGauze = makeMat('mat_supply_gauze', 'cloth_accent', {
    color: '#F7F4EC', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAmber = makeMat('mat_supply_amber', 'glass_clear', {
    color: '#A64B17', roughness: 0.12, metalness: 0.12
  });
  const matSupplyBlue = makeMat('mat_supply_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.42, metalness: 0.04
  });
  const matSupplyMint = makeMat('mat_supply_mint', 'cloth_accent', {
    color: '#3B9C78', roughness: 0.44, metalness: 0.04
  });
  const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: '#DCEEFF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const cHex = rHex(applied.accentColor, p.cross);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.body);
    if (matByName.mat_cabinet_inner) matByName.mat_cabinet_inner.color.set(p.inner);
    if (matByName.mat_cabinet_rubber) matByName.mat_cabinet_rubber.color.set(p.rubber);
    if (matByName.mat_cabinet_steel) matByName.mat_cabinet_steel.color.set(p.steel);
    if (matByName.mat_cabinet_cross) matByName.mat_cabinet_cross.color.set(cHex);
    if (matByName.mat_cabinet_badge) matByName.mat_cabinet_badge.color.set(p.badge);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.30);
      setNightEmissive(matByName.mat_status_led, lHex, 1.55);
    }
  });

  // 1. Rear wall-mount backplate, anchor ears, hex bolts & rear ventilation louvers (BACK 3/4 polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.bodyH - 0.024 * S, L.backPlateD, 0.006 * S, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matSteel));
  backPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.8));
  const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.006 * S, 0.011 * S], [0, 0.011 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const ex = sx * (L.bodyW * 0.5 + 0.010 * S);
      const ey = sy * (L.bodyH * 0.5 - 0.065 * S);
      const ear = makeMesh(`wall_mount_ear_${tag}`, earGeo, matSteel);
      ear.position.set(ex, ey, L.backPlateD * 0.5);
      const bolt = makeMesh(`wall_mount_bolt_${tag}`, boltGeo, matRubber);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(ex + sx * 0.004 * S, ey, L.backPlateD);
      animGroup.add(ear, bolt);
    }
  }
  earGeo.dispose();
  boltGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.52, L.bodyH * 0.28, 0.012 * S, 0.014 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearVent = makeMesh('cabinet_rear_vent', rearVentGeo, matRubber);
  rearVent.position.set(0, -L.bodyH * 0.14, 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.42, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`cabinet_rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, -L.bodyH * 0.14 + (i - 1) * 0.026 * S, 0.004 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 2. Primary hollow cabinet carcass (+Z recessed bay)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const backLinerGeo = makeRoundedBox(L.innerW + 0.004 * S, L.bodyH - L.wallThick * 2 - 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const backLiner = makeMesh('cabinet_inner_liner', backLinerGeo, matInner);
  backLiner.position.set(0, 0, L.innerBackZ + 0.004 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const gasketTopGeo = makeRoundedBox(L.bodyW - 0.018 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const gasketSideGeo = makeRoundedBox(0.008 * S, L.bodyH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  for (const sy of [-1, 1]) {
    const gBar = makeMesh(`cabinet_gasket_${sy > 0 ? 'top' : 'bot'}`, gasketTopGeo, matRubber);
    gBar.position.set(0, sy * (L.bodyH * 0.5 - 0.011 * S), L.bodyFrontZ + 0.002 * S);
    animGroup.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`cabinet_gasket_${sx > 0 ? 'l' : 'r'}`, gasketSideGeo, matRubber);
    gSide.position.set(sx * (L.bodyW * 0.5 - 0.011 * S), 0, L.bodyFrontZ + 0.002 * S);
    animGroup.add(gSide);
  }
  gasketTopGeo.dispose();
  gasketSideGeo.dispose();

  // Interior shelves, cleats & retention rail
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.shelfThick, L.innerD, 0.004 * S, 1, 2.8));
  const shelfTop = markNamedPart(makeMesh('interior_shelf_top', shelfGeo, matSteel));
  shelfTop.position.set(0, L.shelfTopY, L.innerBackZ + L.innerD * 0.5 + 0.006 * S);
  const shelfBot = markNamedPart(makeMesh('interior_shelf_bot', shelfGeo, matSteel));
  shelfBot.position.set(0, L.shelfBotY, L.innerBackZ + L.innerD * 0.5 + 0.006 * S);
  animGroup.add(shelfTop, shelfBot);
  shelfGeo.dispose();

  const cleatGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.innerD * 0.78, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`shelf_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matRubber);
    cleat.position.set(sx * (L.innerW * 0.5 - 0.003 * S), L.shelfTopY - L.shelfThick * 0.5 - 0.006 * S, L.innerBackZ + L.innerD * 0.5 + 0.006 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const barZ = L.innerBackZ + L.innerD - 0.010 * S;
  makeStrutBetween('shelf_retention_bar', [-L.innerW * 0.5, L.shelfTopY + 0.036 * S, barZ], [L.innerW * 0.5, L.shelfTopY + 0.036 * S, barZ], 0.005 * S, matSteel, { parent: animGroup, embed: 0.008 * S });

  // 3. Top status beacon housing, LED strip & emergency grab handle (TOP_DOWN polish)
  const beaconW = L.bodyW * 0.44;
  const beaconD = 0.068 * S;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(beaconW, L.beaconH * 0.55, beaconD, 0.008 * S, 2, smoothVal));
  const beaconBase = markNamedPart(makeMesh('top_beacon_housing', beaconBaseGeo, matRubber));
  beaconBase.position.set(0, L.bodyH * 0.5 + L.beaconH * 0.25, L.bodyCenterZ + 0.010 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const ledGeo = makeRoundedBox(beaconW * 0.72, L.beaconH * 0.34, beaconD * 0.46, 0.005 * S, 1, 2.6);
  const ledMesh = markNamedPart(makeMesh('top_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.bodyH * 0.5 + L.beaconH * 0.62, L.bodyCenterZ + 0.010 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(beaconW * 0.86, L.beaconH * 0.50, beaconD * 0.72, 0.008 * S, 2, 2.4);
  const lensMesh = makeMesh('top_beacon_lens', lensGeo, matLens, false);
  lensMesh.position.set(0, L.bodyH * 0.5 + L.beaconH * 0.68, L.bodyCenterZ + 0.010 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const handleHalfW = L.bodyW * 0.34;
  const handleZ = L.bodyCenterZ - 0.028 * S;
  const handleBaseY = L.bodyH * 0.5 - 0.006 * S;
  const handleTubeGeo = makeTaperedTube([
    [-handleHalfW, handleBaseY, handleZ],
    [-handleHalfW, handleBaseY + 0.036 * S, handleZ],
    [0, handleBaseY + 0.042 * S, handleZ],
    [handleHalfW, handleBaseY + 0.036 * S, handleZ],
    [handleHalfW, handleBaseY, handleZ]
  ], 0.009 * S, 16, 8, { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('top_carry_handle', handleTubeGeo, matSteel));
  animGroup.add(handleMesh);
  handleTubeGeo.dispose();

  // Asymmetric right-side tamper-seal inspection tag clip (+X side)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.062 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const sideClip = makeMesh('side_inspection_clip', clipGeo, matSteel);
  sideClip.position.set(L.bodyW * 0.5 + 0.006 * S, -0.05 * S, L.bodyCenterZ + 0.01 * S);
  const tagGeo = makeRoundedBox(0.006 * S, 0.056 * S, 0.032 * S, 0.002 * S, 1, 2.6);
  const sideTag = makeMesh('side_inspection_tag', tagGeo, matCross);
  sideTag.position.set(L.bodyW * 0.5 + 0.014 * S, -0.088 * S, L.bodyCenterZ + 0.01 * S);
  sideTag.rotation.z = -0.08;
  animGroup.add(sideClip, sideTag);
  clipGeo.dispose();
  tagGeo.dispose();

  // 4. Interior medical supplies (structure knob: hasMedicalSupplies)
  if (hasMedicalSupplies) {
    const topSurfY = L.shelfTopY + L.shelfThick * 0.5;
    const botSurfY = L.shelfBotY + L.shelfThick * 0.5;
    const shelfMidZ = L.innerBackZ + L.innerD * 0.52 + 0.006 * S;

    // Top shelf: 2 gauze rolls, bandage box, amber antiseptic bottle
    const gauzeGeo = makeLatheProfile([
      [0, 0], [L.rGauze, 0], [L.rGauze, 0.068 * S],
      [L.rGauze * 0.42, 0.068 * S], [L.rGauze * 0.36, 0.056 * S], [0, 0.056 * S]
    ], 12);
    for (const [idx, gx, gz] of [[1, -L.innerW * 0.30, -0.006 * S], [2, -L.innerW * 0.11, 0.008 * S]]) {
      const roll = makeMesh(`supply_gauze_roll_${idx}`, gauzeGeo, matGauze);
      roll.position.set(gx, topSurfY - 0.002 * S, shelfMidZ + gz);
      roll.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
      animGroup.add(roll);
    }
    gauzeGeo.dispose();

    const bandageBoxW = Math.min(0.095 * S, L.innerW * 0.28);
    const bandageBoxH = 0.115 * S;
    const bandageBoxD = Math.min(0.052 * S, L.innerD * 0.58);
    const bandageBoxGeo = makeRoundedBox(bandageBoxW, bandageBoxH, bandageBoxD, 0.006 * S, 1, 2.8);
    const bandageBox = markNamedPart(makeMesh('supply_bandage_box', bandageBoxGeo, matSupplyBlue));
    bandageBox.position.set(L.innerW * 0.10, topSurfY + bandageBoxH * 0.5 - 0.002 * S, shelfMidZ - 0.004 * S);
    bandageBox.rotation.y = -0.06;
    animGroup.add(bandageBox);
    bandageBoxGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle, 0.072 * S],
      [L.rBottle * 0.52, 0.092 * S], [L.rBottle * 0.46, 0.110 * S], [0, 0.110 * S]
    ], 12);
    const capGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.54, 0], [L.rBottle * 0.54, 0.022 * S], [0, 0.022 * S]
    ], 10);
    const bottleX = L.innerW * 0.33;
    const bottle = markNamedPart(makeMesh('supply_antiseptic_bottle', bottleGeo, matAmber));
    bottle.position.set(bottleX, topSurfY - 0.002 * S, shelfMidZ + 0.004 * S);
    const bottleCap = makeMesh('supply_antiseptic_cap', capGeo, matGauze);
    bottleCap.position.set(bottleX, topSurfY + 0.106 * S, shelfMidZ + 0.004 * S);
    animGroup.add(bottle, bottleCap);
    bottleGeo.dispose();
    capGeo.dispose();

    // Bottom shelf: pill bottle, ointment tube, medical bandage shears
    const pillGeo = makeLatheProfile([
      [0, 0], [L.rPill, 0], [L.rPill, 0.076 * S],
      [L.rPill * 0.92, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const pillCapGeo = makeLatheProfile([
      [0, 0], [L.rPill * 1.06, 0], [L.rPill * 1.06, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const pillX = -L.innerW * 0.28;
    const pillBottle = makeMesh('supply_pill_bottle', pillGeo, matGauze);
    pillBottle.position.set(pillX, botSurfY - 0.002 * S, shelfMidZ + 0.004 * S);
    const pillCap = makeMesh('supply_pill_cap', pillCapGeo, matCross);
    pillCap.position.set(pillX, botSurfY + 0.078 * S, shelfMidZ + 0.004 * S);
    animGroup.add(pillBottle, pillCap);
    pillGeo.dispose();
    pillCapGeo.dispose();

    const tubeGeo = makeLoftSurface(
      [[0, 0, 0], [0, 0.048 * S, 0], [0, 0.095 * S, 0], [0, 0.118 * S, 0]],
      [
        { t: 0.0, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.005 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.015 * S },
        { t: 0.80, profile: 'circle', scaleX: 0.015 * S, scaleY: 0.015 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
      ],
      { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const ointment = markNamedPart(makeMesh('supply_ointment_tube', tubeGeo, matSupplyMint));
    ointment.position.set(0, botSurfY + 0.016 * S, shelfMidZ);
    ointment.rotation.set(0, 0.15, -Math.PI * 0.44);
    animGroup.add(ointment);
    tubeGeo.dispose();

    const shearsX = L.innerW * 0.28;
    const bladeGeo = makeRoundedBox(0.010 * S, 0.085 * S, 0.005 * S, 0.002 * S, 1, 2.8);
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
    const bladeA = makeMesh('supply_shears_blade_a', bladeGeo, matSteel);
    bladeA.position.set(shearsX - 0.004 * S, botSurfY + 0.092 * S, shelfMidZ - 0.006 * S);
    bladeA.rotation.z = 0.08;
    const bladeB = makeMesh('supply_shears_blade_b', bladeGeo, matSteel);
    bladeB.position.set(shearsX + 0.004 * S, botSurfY + 0.092 * S, shelfMidZ - 0.002 * S);
    bladeB.rotation.z = -0.08;
    const ringL = makeMesh('supply_shears_ring_l', ringGeo, matRubber);
    ringL.position.set(shearsX - 0.016 * S, botSurfY + 0.032 * S, shelfMidZ - 0.004 * S);
    const ringR = makeMesh('supply_shears_ring_r', ringGeo, matRubber);
    ringR.position.set(shearsX + 0.016 * S, botSurfY + 0.032 * S, shelfMidZ - 0.004 * S);
    animGroup.add(bladeA, bladeB, ringL, ringR);
    bladeGeo.dispose();
    ringGeo.dispose();
  }

  // 5. Articulated front door (Zeroed Rest Pose, hinged on -X edge, swings outward -Y toward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bodyW * 0.5, 0, L.bodyFrontZ + 0.004 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hingePinGeo = makeLatheProfile([[0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (const [hTag, hy] of [['top', L.bodyH * 0.30], ['bot', -L.bodyH * 0.30]]) {
    const pin = makeMesh(`door_hinge_pin_${hTag}`, hingePinGeo, matSteel);
    pin.position.set(0, hy, 0);
    const leaf = makeMesh(`door_hinge_leaf_${hTag}`, hingeLeafGeo, matSteel);
    leaf.position.set(0.010 * S, hy, 0.008 * S);
    doorOffset.add(pin, leaf);
  }
  hingePinGeo.dispose();
  hingeLeafGeo.dispose();

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.012 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('cabinet_door_panel', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5 + 0.004 * S, 0, L.doorD * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Raised circular medallion + beveled First Aid Cross emblem on outer door face (+Z)
  const emblemX = L.doorW * 0.5 + 0.004 * S;
  const emblemY = L.doorH * 0.14;
  const doorFrontZ = L.doorD;
  const rBadge = Math.min(L.doorW * 0.28, 0.115 * S);
  const badgeGeo = makeLatheProfile([[0, 0], [rBadge, 0], [rBadge, 0.008 * S], [rBadge * 0.92, 0.012 * S], [0, 0.012 * S]], 20);
  const badgeMesh = markNamedPart(makeMesh('door_emblem_badge', badgeGeo, matBadge));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(emblemX, emblemY, doorFrontZ - 0.002 * S);
  doorOffset.add(badgeMesh);
  badgeGeo.dispose();

  const crossArm = rBadge * 0.66;
  const crossBarW = rBadge * 0.24;
  const crossPts = [
    [-crossBarW, crossArm], [crossBarW, crossArm], [crossBarW, crossBarW],
    [crossArm, crossBarW], [crossArm, -crossBarW], [crossBarW, -crossBarW],
    [crossBarW, -crossArm], [-crossBarW, -crossArm], [-crossBarW, -crossBarW],
    [-crossArm, -crossBarW], [-crossArm, crossBarW], [-crossBarW, crossBarW]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('door_first_aid_cross', crossGeo, matCross));
  crossMesh.position.set(emblemX, emblemY, doorFrontZ + 0.013 * S);
  doorOffset.add(crossMesh);
  crossGeo.dispose();

  // Front typography signage decal ("FIRST AID") mounted below cross emblem
  const matFrontDecal = makeCanvasDecal('mat_first_aid_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.textBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = crossHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.textFg;
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = crossHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EMERGENCY MEDICAL KIT', w * 0.5, h * 0.76, w - 48);
  }, { width: 512, height: 160, roughness: 0.34, metalness: 0.06, transparent: false });

  mountSurfaceDecal('door_front_label', doorMesh, matFrontDecal, [L.doorW * 0.68, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // High-contrast stainless cam-lock & lever latch on free (+X) door edge
  const latchX = L.doorW - 0.030 * S;
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.105 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const latchBase = markNamedPart(makeMesh('door_latch_housing', latchBaseGeo, matSteel));
  latchBase.position.set(latchX, 0, doorFrontZ + 0.005 * S);
  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const latchHandle = makeMesh('door_latch_handle', latchHandleGeo, matRubber);
  latchHandle.position.set(latchX, -0.004 * S, doorFrontZ + 0.020 * S);
  const latchTabGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const latchTab = makeMesh('door_latch_indicator', latchTabGeo, matCross);
  latchTab.position.set(latchX, 0.036 * S, doorFrontZ + 0.013 * S);
  doorOffset.add(latchBase, latchHandle, latchTab);
  latchBaseGeo.dispose();
  latchHandleGeo.dispose();
  latchTabGeo.dispose();

  // Interior door checklist decal & slim pocket rail (visible when openAmount > 0)
  const matChecklistDecal = makeCanvasDecal('mat_inner_checklist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D62839';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONTENTS CHECKLIST', w * 0.5, 24, w - 24);
    ctx2d.fillStyle = '#334155';
    ctx2d.font = '20px sans-serif';
    ctx2d.textAlign = 'left';
    const items = ['[x] Sterile Gauze Rolls', '[x] Adhesive Bandages', '[x] Antiseptic Solution', '[x] Medical Shears'];
    items.forEach((line, idx) => {
      ctx2d.fillText(line, 20, 82 + idx * 42, w - 40);
    });
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02, transparent: false });

  mountSurfaceDecal('door_inner_checklist', doorMesh, matChecklistDecal, [L.doorW * 0.58, L.doorH * 0.42], {
    face: '-z',
    offsetUV: [0, L.doorH * 0.14],
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const pocketGeo = makeRoundedBox(L.doorW * 0.64, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  const pocketRail = makeMesh('door_inner_pocket_rail', pocketGeo, matSteel);
  pocketRail.position.set(emblemX, -L.doorH * 0.26, -0.008 * S);
  doorOffset.add(pocketRail);
  pocketGeo.dispose();

  // 6. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, 0, L.backPlateD + L.bodyD * 0.55], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfTopY + L.shelfThick * 0.5, L.innerBackZ + L.innerD * 0.52 + 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.shelfBotY + L.shelfThick * 0.5, L.innerBackZ + L.innerD * 0.52 + 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + L.beaconH, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_cabinet_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}