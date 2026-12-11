// Asset: first_aid_wall_kit | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Wall-mounted clinical first aid cabinet with hollow recessed interior, hinged door, supplies & status LED.

export const meta = {
  id: 'first_aid_wall_kit',
  name: 'First Aid Wall Kit',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_container', 'medical_supply', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'first_aid', 'medical', 'wall_kit', 'cabinet', 'emergency'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper recessed cabinet shelf for medkits, bandage boxes, or medical pickups',
    slot_1: 'Lower-left interior compartment for antiseptic bottles or trauma pouches',
    slot_2: 'Lower-right interior compartment for medicine vials or triage tools',
    top_stack: 'Top ledge of wall cabinet for small beacons or clipboards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'rescue_red', 'field_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Wall Kit',
      values: { colorway: 'clinical_white', accentColor: '', cabinetWidth: 0.48, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Clinic Box',
      values: { colorway: 'field_mint', accentColor: '', cabinetWidth: 0.38, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Rescue Station',
      values: { colorway: 'rescue_red', accentColor: '', cabinetWidth: 0.62, hasMedicalSupplies: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Emergency Night Beacon',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', cabinetWidth: 0.52, hasMedicalSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Restock Rescue Cabinet',
      values: { colorway: 'rescue_red', accentColor: '#3FB950', cabinetWidth: 0.54, hasMedicalSupplies: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'clinic_rolling_cart',
    'wall_aed_defibrillator',
    'hospital_exam_bed',
    'medical_sharps_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'rescue_red', 'field_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.38, 0.62, 0.48);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F7', interior: '#DCE6EE', cross: '#D93848', trim: '#3A414A', metal: '#B8C4D0', bottle: '#2F6FD6', pouch: '#C93B4B', glow: '#3FB950' },
    rescue_red:     { shell: '#C93B4B', interior: '#ECEFF3', cross: '#F6F8FA', trim: '#2E333B', metal: '#C6D0DA', bottle: '#2F6FD6', pouch: '#3A414A', glow: '#FF9E2C' },
    field_mint:     { shell: '#D6ECE3', interior: '#E8F2EE', cross: '#2E8B57', trim: '#3B4844', metal: '#B4C2CE', bottle: '#3B8C5A', pouch: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.56 * S;
  const cabD = 0.165 * S;
  const mountThick = 0.018 * S;
  const wallT = 0.026 * S;
  const recessD = cabD - 0.024 * S;
  const doorT = 0.032 * S;
  const cabCenterZ = mountThick + cabD * 0.5 - 0.004 * S;
  const cabFrontZ = mountThick + cabD - 0.004 * S;
  const cavBackZ = cabFrontZ - recessD;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const midShelfY = -0.02 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, cabW, cabH, cabD, mountThick, wallT, recessD, doorT,
    cabCenterZ, cabFrontZ, cavBackZ, innerW, innerH, midShelfY, smooth
  });

  const matShell = makeMat('mat_kit_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.06, weathering: 'subtle'
  });
  const matInterior = makeMat('mat_kit_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.58, metalness: 0.02
  });
  const matCross = makeMat('mat_kit_cross', 'cloth_accent', {
    color: pal.cross, roughness: 0.44, metalness: 0.04
  });
  const matTrim = makeMat('mat_kit_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_kit_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_kit_glass', 'glass_clear', {
    color: '#A6DCF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBandage = makeMat('mat_kit_bandage', 'cloth_accent', {
    color: '#FFF8EE', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_kit_bottle', 'secondary_trim', {
    color: pal.bottle, roughness: 0.32, metalness: 0.05
  });
  const matPouch = makeMat('mat_kit_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_kit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
    if (matByName.mat_kit_interior) matByName.mat_kit_interior.color.set(p.interior);
    if (matByName.mat_kit_cross) matByName.mat_kit_cross.color.set(p.cross);
    if (matByName.mat_kit_trim) matByName.mat_kit_trim.color.set(p.trim);
    if (matByName.mat_kit_metal) matByName.mat_kit_metal.color.set(p.metal);
    if (matByName.mat_kit_bottle) matByName.mat_kit_bottle.color.set(p.bottle);
    if (matByName.mat_kit_pouch) matByName.mat_kit_pouch.color.set(p.pouch);
    if (matByName.mat_kit_glow) {
      matByName.mat_kit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kit_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_kit_glow, gHex, 1.45);
    }
  });

  // 1. Wall mounting backplate & rear hardware (z = 0 flush to wall)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.90, L.cabH * 0.88, L.mountThick, 0.008 * S, 2, L.smooth));
  const wallPlate = markNamedPart(makeMesh('kit_wall_plate', plateGeo, matMetal));
  wallPlate.position.set(0, 0, L.mountThick * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const tab = makeMesh(`kit_mount_tab_${tag}`, tabGeo, matMetal);
      tab.position.set(sx * (L.cabW * 0.45 + 0.012 * S), sy * (L.cabH * 0.36), 0.007 * S);
      const bolt = makeMesh(`kit_mount_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.cabW * 0.45 + 0.018 * S), sy * (L.cabH * 0.36), 0.012 * S);
      animGroup.add(tab, bolt);
    }
  }
  tabGeo.dispose(); boltGeo.dispose();

  // Rear service stiffening ribs on backplate (-Z detail for back_34)
  const ribGeo = makeRoundedBox(L.cabW * 0.68, 0.016 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  for (const [rIdx, ry] of [[-0.14 * S], [0], [0.14 * S]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`kit_rear_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(0, ry, 0.003 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Main hollow cabinet body (true +Z cavity)
  const bodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('kit_cabinet_body', bodyGeo, matShell));
  bodyMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4 chunky rubber corner bumpers
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.cabD - 0.018 * S, 0.010 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`kit_corner_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.014 * S), sy * (L.cabH * 0.5 - 0.014 * S), L.cabCenterZ);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Front perimeter rubber seal gasket (stepped proud of cabinet rim)
  const gasketHGeo = makeRoundedBox(L.cabW - 0.044 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const gasketVGeo = makeRoundedBox(0.012 * S, L.cabH - 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const sy of [-1, 1]) {
    const gH = makeMesh(`kit_gasket_h_${sy > 0 ? 't' : 'b'}`, gasketHGeo, matTrim);
    gH.position.set(0, sy * (L.cabH * 0.5 - 0.016 * S), L.cabFrontZ + 0.003 * S);
    animGroup.add(gH);
  }
  for (const sx of [-1, 1]) {
    const gV = makeMesh(`kit_gasket_v_${sx > 0 ? 'l' : 'r'}`, gasketVGeo, matTrim);
    gV.position.set(sx * (L.cabW * 0.5 - 0.016 * S), 0, L.cabFrontZ + 0.003 * S);
    animGroup.add(gV);
  }
  gasketHGeo.dispose(); gasketVGeo.dispose();

  // Top carry handle & emergency status LED pod (hero top_down + night_or_state detail)
  const handleSpan = Math.min(L.cabW * 0.34, 0.16 * S);
  const handlePts = [
    [-handleSpan * 0.5, L.cabH * 0.5 - 0.006 * S, L.cabCenterZ - 0.012 * S],
    [-handleSpan * 0.48, L.cabH * 0.5 + 0.036 * S, L.cabCenterZ - 0.012 * S],
    [0, L.cabH * 0.5 + 0.042 * S, L.cabCenterZ - 0.012 * S],
    [handleSpan * 0.48, L.cabH * 0.5 + 0.036 * S, L.cabCenterZ - 0.012 * S],
    [handleSpan * 0.5, L.cabH * 0.5 - 0.006 * S, L.cabCenterZ - 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 18, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('kit_top_handle', handleGeo, matMetal));
  animGroup.add(topHandle);
  handleGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const saddle = makeMesh(`kit_handle_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matTrim);
    saddle.position.set(sx * handleSpan * 0.5, L.cabH * 0.5 + 0.005 * S, L.cabCenterZ - 0.012 * S);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const ledPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.5));
  const ledPod = markNamedPart(makeMesh('kit_status_pod', ledPodGeo, matTrim));
  ledPod.position.set(L.cabW * 0.24, L.cabH * 0.5 + 0.009 * S, L.cabFrontZ - 0.032 * S);
  const ledLensGeo = makeRoundedBox(0.078 * S, 0.011 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('kit_status_led', ledLensGeo, matGlow, false));
  ledLens.position.set(L.cabW * 0.24, L.cabH * 0.5 + 0.014 * S, L.cabFrontZ - 0.022 * S);
  animGroup.add(ledPod, ledLens);
  ledPodGeo.dispose(); ledLensGeo.dispose();

  // Cabinet right-side strike catch for door latch
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.068 * S, 0.030 * S, 0.005 * S, 1, 2.6));
  const strikeCatch = makeMesh('kit_strike_catch', catchGeo, matMetal);
  strikeCatch.position.set(L.cabW * 0.5 + 0.006 * S, 0, L.cabFrontZ - 0.016 * S);
  animGroup.add(strikeCatch);
  catchGeo.dispose();

  // 3. Interior shelving & dividers
  const shelfD = L.recessD - 0.014 * S;
  const shelfZ = L.cavBackZ + shelfD * 0.5 + 0.002 * S;
  const midShelf = markNamedPart(makeMesh('kit_shelf_mid', makeRoundedBox(L.innerW - 0.004 * S, 0.016 * S, shelfD, 0.004 * S, 1, 2.5), matInterior));
  midShelf.position.set(0, L.midShelfY, shelfZ);
  animGroup.add(midShelf);

  const lipGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const midLip = makeMesh('kit_shelf_lip_mid', lipGeo, matMetal);
  midLip.position.set(0, L.midShelfY + 0.015 * S, L.cavBackZ + shelfD - 0.002 * S);
  const botLip = makeMesh('kit_shelf_lip_bot', lipGeo, matMetal);
  botLip.position.set(0, -L.innerH * 0.5 + 0.014 * S, L.cavBackZ + shelfD - 0.002 * S);
  animGroup.add(midLip, botLip);
  lipGeo.dispose();

  const lowerBayH = (L.midShelfY - 0.008 * S) - (-L.innerH * 0.5);
  const lowerDiv = makeMesh('kit_lower_divider', makeRoundedBox(0.014 * S, lowerBayH - 0.004 * S, shelfD - 0.006 * S, 0.003 * S, 1, 2.5), matInterior);
  lowerDiv.position.set(0, -L.innerH * 0.5 + lowerBayH * 0.5, shelfZ - 0.002 * S);
  animGroup.add(lowerDiv);

  // 4. Interior medical supplies (structure knob: hasMedicalSupplies)
  if (hasMedicalSupplies) {
    const upperFloorY = L.midShelfY + 0.008 * S;
    const lowerFloorY = -L.innerH * 0.5;
    const itemZ = L.cavBackZ + shelfD * 0.48;

    // Upper-left: Bandage box with red stripe
    const boxW = Math.min(L.innerW * 0.30, 0.13 * S);
    const boxH = 0.145 * S;
    const boxD = Math.min(shelfD * 0.68, 0.072 * S);
    const bandageBox = markNamedPart(makeMesh('kit_supply_bandage_box', makeRoundedBox(boxW, boxH, boxD, 0.008 * S, 2, 2.4), matBandage));
    bandageBox.position.set(-L.innerW * 0.30, upperFloorY + boxH * 0.5, itemZ);
    bandageBox.rotation.y = 0.04;
    const boxStripe = makeMesh('kit_supply_box_stripe', makeRoundedBox(boxW + 0.004 * S, 0.026 * S, boxD + 0.004 * S, 0.003 * S, 1, 2.4), matCross);
    boxStripe.position.set(-L.innerW * 0.30, upperFloorY + boxH * 0.52, itemZ);
    boxStripe.rotation.y = 0.04;
    animGroup.add(bandageBox, boxStripe);

    // Upper-center: Stacked sterile gauze rolls (watertight lathe)
    const rGauze = Math.min(L.innerW * 0.095, 0.036 * S);
    const gauzeH = 0.068 * S;
    const gauzeGeo = makeLatheProfile([
      [0, 0], [rGauze, 0], [rGauze, gauzeH], [rGauze * 0.38, gauzeH], [0, gauzeH]
    ], 12);
    const gauze1 = markNamedPart(makeMesh('kit_supply_gauze_1', gauzeGeo, matBandage));
    gauze1.position.set(0.005 * S, upperFloorY, itemZ);
    const gauze2 = makeMesh('kit_supply_gauze_2', gauzeGeo, matBandage);
    gauze2.position.set(0.012 * S, upperFloorY + gauzeH, itemZ - 0.004 * S);
    gauze2.rotation.y = 0.4;
    animGroup.add(gauze1, gauze2);
    gauzeGeo.dispose();

    // Upper-right: Antiseptic bottle + cap
    const rBottle = Math.min(L.innerW * 0.095, 0.036 * S);
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, 0.115 * S], [rBottle * 0.45, 0.145 * S],
      [rBottle * 0.45, 0.168 * S], [0, 0.168 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('kit_supply_antiseptic', bottleGeo, matBottle));
    bottle.position.set(L.innerW * 0.30, upperFloorY, itemZ);
    const capGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.52, 0], [rBottle * 0.52, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const bottleCap = makeMesh('kit_supply_antiseptic_cap', capGeo, matBandage);
    bottleCap.position.set(L.innerW * 0.30, upperFloorY + 0.164 * S, itemZ);
    animGroup.add(bottle, bottleCap);
    bottleGeo.dispose(); capGeo.dispose();

    // Lower-left bay: Soft trauma pouch
    const pouchW = Math.min(L.innerW * 0.38, 0.16 * S);
    const pouchH = 0.13 * S;
    const pouchD = Math.min(shelfD * 0.64, 0.068 * S);
    const pouch = markNamedPart(makeMesh('kit_supply_trauma_pouch', makeRoundedBox(pouchW, pouchH, pouchD, 0.016 * S, 2, 2.2), matPouch));
    pouch.position.set(-L.innerW * 0.25, lowerFloorY + pouchH * 0.5, itemZ);
    pouch.rotation.z = -0.04;
    animGroup.add(pouch);

    // Lower-right bay: Twin medicine vials
    const rVial = Math.min(L.innerW * 0.068, 0.025 * S);
    const vialGeo = makeLatheProfile([
      [0, 0], [rVial, 0], [rVial, 0.095 * S], [rVial * 0.62, 0.110 * S],
      [rVial * 0.62, 0.125 * S], [0, 0.125 * S]
    ], 10);
    const vialCapGeo = makeLatheProfile([
      [0, 0], [rVial * 0.68, 0], [rVial * 0.68, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (const [vIdx, vx] of [[1, L.innerW * 0.17], [2, L.innerW * 0.33]]) {
      const vial = makeMesh(`kit_supply_vial_${vIdx}`, vialGeo, matBottle);
      vial.position.set(vx, lowerFloorY, itemZ);
      const vCap = makeMesh(`kit_supply_vial_cap_${vIdx}`, vialCapGeo, matMetal);
      vCap.position.set(vx, lowerFloorY + 0.122 * S, itemZ);
      animGroup.add(vial, vCap);
    }
    vialGeo.dispose(); vialCapGeo.dispose();
  }

  // 5. Hinged front door (zeroed rest pose; hinge on -X viewer-left; swings outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, 0, L.cabFrontZ + 0.006 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  // Twin stainless knuckle hinges on -X edge
  const rHinge = 0.011 * S;
  const hingePinGeo = makeLatheProfile([
    [0, -0.032 * S], [rHinge, -0.032 * S], [rHinge, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const [hTag, hy] of [['top', L.cabH * 0.30], ['bot', -L.cabH * 0.30]]) {
    const pin = makeMesh(`kit_hinge_pin_${hTag}`, hingePinGeo, matMetal);
    pin.position.set(-L.cabW * 0.5 - 0.004 * S, hy, L.cabFrontZ + 0.006 * S);
    animGroup.add(pin);
    const leaf = makeMesh(`kit_hinge_leaf_${hTag}`, hingeLeafGeo, matMetal);
    leaf.position.set(0.012 * S, hy, L.doorT * 0.5);
    doorOffset.add(leaf);
  }
  hingePinGeo.dispose(); hingeLeafGeo.dispose();

  // Sculpted front door leaf
  const doorGeo = makeRoundedBox(L.cabW, L.cabH, L.doorT, 0.016 * S, 2, L.smooth);
  const doorLeaf = markNamedPart(makeMesh('kit_door_leaf', doorGeo, matShell));
  doorLeaf.position.set(L.cabW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorLeaf);
  doorGeo.dispose();

  // Unified 3D sculpted medical cross emblem (single extruded polygon -> zero coplanar overlap)
  const cArm = Math.min(L.cabW * 0.22, 0.105 * S);
  const cHalf = cArm * 0.34;
  const crossPts = [
    [-cHalf, cArm], [cHalf, cArm], [cHalf, cHalf], [cArm, cHalf],
    [cArm, -cHalf], [cHalf, -cHalf], [cHalf, -cArm], [-cHalf, -cArm],
    [-cHalf, -cHalf], [-cArm, -cHalf], [-cArm, cHalf], [-cHalf, cHalf]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const crossEmblem = markNamedPart(makeMesh('kit_medical_cross', crossGeo, matCross));
  crossEmblem.position.set(L.cabW * 0.5, L.cabH * 0.14, L.doorT + 0.005 * S);
  doorOffset.add(crossEmblem);
  crossGeo.dispose();

  // Recessed front placard / inspection window bay below cross
  const bayW = L.cabW * 0.72;
  const bayH = 0.118 * S;
  const bayFrame = markNamedPart(makeMesh('kit_front_plaque_frame', makeRecessedPanel(bayW, bayH, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matTrim));
  bayFrame.position.set(L.cabW * 0.5, -L.cabH * 0.25, L.doorT + 0.005 * S);
  doorOffset.add(bayFrame);

  const matFrontDecal = makeCanvasDecal('mat_kit_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D93848';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID', w * 0.5, 33, w - 32);
    ctx2d.fillStyle = '#CFE4F5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('EMERGENCY KIT · 999', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.08, transparent: false });

  mountSurfaceDecal('kit_front_signage', bayFrame, matFrontDecal, [bayW - 0.028 * S, bayH - 0.028 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.002 * S,
    parent: doorOffset
  });

  const windowPane = makeMesh('kit_front_glass', makeRoundedBox(bayW - 0.026 * S, bayH - 0.026 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  windowPane.position.set(L.cabW * 0.5, -L.cabH * 0.25, L.doorT + 0.012 * S);
  doorOffset.add(windowPane);

  // Side quick-release stainless clasp + thumb latch on +X door edge
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.095 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const latchBase = markNamedPart(makeMesh('kit_door_latch', latchBaseGeo, matMetal));
  latchBase.position.set(L.cabW - 0.026 * S, 0, L.doorT + 0.008 * S);
  const latchGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const latchGrip = makeMesh('kit_door_latch_grip', latchGripGeo, matTrim);
  latchGrip.position.set(L.cabW - 0.024 * S, 0, L.doorT + 0.022 * S);
  const latchLed = makeMesh('kit_latch_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  latchLed.position.set(L.cabW - 0.026 * S, 0.034 * S, L.doorT + 0.018 * S);
  doorOffset.add(latchBase, latchGrip, latchLed);
  latchBaseGeo.dispose(); latchGripGeo.dispose();

  // Inner door checklist card & retainer strap (-Z face of door, visible when openAmount > 0)
  const matInnerChecklist = makeCanvasDecal('mat_kit_inner_checklist', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2630';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRIAGE CHECKLIST', w * 0.5, 42, w - 36);
    ctx2d.textAlign = 'left';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('1. Sterile Gauze', 24, 82, w - 48);
    ctx2d.fillText('2. Antiseptic Wash', 24, 114, w - 48);
    ctx2d.fillText('3. Trauma Bandage', 24, 146, w - 48);
    ctx2d.fillText('4. Emergency Vials', 24, 178, w - 48);
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.02 });

  mountSurfaceDecal('kit_inner_checklist', doorLeaf, matInnerChecklist, [L.cabW * 0.62, L.cabH * 0.50], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const strapBar = makeMesh('kit_inner_strap_bar', makeRoundedBox(L.cabW * 0.68, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim);
  strapBar.position.set(L.cabW * 0.5, -L.cabH * 0.28, -0.006 * S);
  doorOffset.add(strapBar);

  // 6. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cabH * 0.14, L.cavBackZ + L.recessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, -L.cabH * 0.24, L.cavBackZ + L.recessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, -L.cabH * 0.24, L.cavBackZ + L.recessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabH * 0.5, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_first_aid_kit',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}