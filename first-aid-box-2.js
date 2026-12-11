// Asset: first_aid_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Openable portable field first-aid box with hollow lid, 3D beveled cross emblems, rear hinges, and interior medical supplies.

export const meta = {
  id: 'first_aid_box',
  name: 'First-Aid Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'healing_kit', 'customizable_colorway'],
  sceneTags: ['medical', 'first_aid', 'aid_box', 'camping', 'emergency', 'kit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cavity inside the aid box for medical pickups or status VFX',
    slot_1: 'Front-left interior compartment slot for small bottles or bandages',
    top_stack: 'Top center of the closed aid box lid for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_white',
      options: ['clinic_white', 'rescue_red', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinic White Aid Box',
      values: { colorway: 'clinic_white', accentColor: '', boxWidth: 0.56, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Empty Case',
      values: { colorway: 'field_olive', accentColor: '', boxWidth: 0.44, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Rescue Trauma Kit',
      values: { colorway: 'rescue_red', accentColor: '', boxWidth: 0.72, hasMedicalSupplies: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Medkit',
      values: { colorway: 'clinic_white', accentColor: '#00E5FF', boxWidth: 0.60, hasMedicalSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Olive Utility Box',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', boxWidth: 0.68, hasMedicalSupplies: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'field_water_canteen',
    'trauma_bandage_roll',
    'emergency_flare_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_white', 'rescue_red', 'field_olive'], 'clinic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.72, 0.56);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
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
    clinic_white: { body: '#EEF3F7', cross: '#D6323E', rubber: '#333A45', metal: '#B8C4D0', tray: '#D6DEE6', cloth: '#FFF6E5', strap: '#C93B4B', led: '#3FB950' },
    rescue_red:   { body: '#C93B4B', cross: '#FFF6E5', rubber: '#2E333B', metal: '#C4CDD8', tray: '#E2E7EE', cloth: '#FFF6E5', strap: '#FF9E2C', led: '#00E5FF' },
    field_olive:  { body: '#4D6147', cross: '#E8C547', rubber: '#2B302C', metal: '#8F99A3', tray: '#7B8778', cloth: '#EDE4D1', strap: '#D4A24C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.36 * S;
  const footH = 0.022 * S;
  const wallT = 0.026 * S;
  const recessDepth = baseH * 0.74;
  const lidH = 0.086 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH - recessDepth;
  const rRivet = 0.008 * S;
  const rPin = 0.009 * S;
  const rGauze = 0.036 * S;
  const rBottle = 0.034 * S;
  const rJar = 0.032 * S;
  const rTube = 0.018 * S;
  const rTourniquet = 0.026 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessDepth, lidH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    rRivet, rPin, rGauze, rBottle, rJar, rTube, rTourniquet
  });

  const matCase = makeMat('mat_aid_case', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matCross = makeMat('mat_aid_cross', 'secondary_trim', {
    color: pal.cross, roughness: 0.44, metalness: 0.04
  });
  const matRubber = makeMat('mat_aid_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_aid_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matTray = makeMat('mat_aid_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.58, metalness: 0.04
  });
  const matCloth = makeMat('mat_aid_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_aid_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_aid_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_aid_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_white;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_aid_case) matByName.mat_aid_case.color.set(p.body);
    if (matByName.mat_aid_cross) matByName.mat_aid_cross.color.set(p.cross);
    if (matByName.mat_aid_rubber) matByName.mat_aid_rubber.color.set(p.rubber);
    if (matByName.mat_aid_metal) matByName.mat_aid_metal.color.set(p.metal);
    if (matByName.mat_aid_tray) matByName.mat_aid_tray.color.set(p.tray);
    if (matByName.mat_aid_cloth) matByName.mat_aid_cloth.color.set(p.cloth);
    if (matByName.mat_aid_strap) matByName.mat_aid_strap.color.set(p.strap);
    if (matByName.mat_aid_led) {
      matByName.mat_aid_led.color.set(eHex);
      setDayEmissive(matByName.mat_aid_led, eHex, 0.22);
      setNightEmissive(matByName.mat_aid_led, eHex, 1.45);
    }
  });

  const makeCrossPts = (armHalf, armThickHalf) => [
    [-armThickHalf, armHalf], [armThickHalf, armHalf],
    [armThickHalf, armThickHalf], [armHalf, armThickHalf],
    [armHalf, -armThickHalf], [armThickHalf, -armThickHalf],
    [armThickHalf, -armHalf], [-armThickHalf, -armHalf],
    [-armThickHalf, -armThickHalf], [-armHalf, -armThickHalf],
    [-armHalf, armThickHalf], [-armThickHalf, armThickHalf]
  ];

  // Primary Base Shell (hollow upward cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('aid_box_base', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber Corner Feet & Protective Vertical Bumpers
  const footHFull = L.footH + 0.010 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, footHFull, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.86, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`aid_foot_${sideTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), footHFull * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`aid_bumper_${sideTag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`aid_rivet_${sideTag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Perimeter Weather-Seal Rim Gasket
  const rx = L.baseW * 0.5 + 0.002 * S;
  const rz = L.baseD * 0.5 + 0.002 * S;
  const gy = L.lidHingeY - 0.007 * S;
  const gasketGeo = makeTaperedTube(
    [[-rx, gy, rz], [rx, gy, rz], [rx, gy, -rz], [-rx, gy, -rz]],
    0.007 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.7, normalHint: [0, 1, 0] }
  );
  const gasketMesh = makeMesh('aid_rim_gasket', gasketGeo, matRubber);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Front Hardware: Latch Strikers, Status Beacon LED, 3D Medical Cross & Placard Decal
  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const striker = markNamedPart(makeMesh(`aid_latch_striker_${sx > 0 ? 'l' : 'r'}`, strikerGeo, matMetal));
    striker.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(striker);
  }
  strikerGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const ledBezel = markNamedPart(makeMesh('aid_status_bezel', ledBezelGeo, matRubber));
  ledBezel.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGemGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledGem = markNamedPart(makeMesh('aid_status_led', ledGemGeo, matLed, false));
  ledGem.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(ledGem);
  ledGemGeo.dispose();

  const frontCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCrossPts(0.056 * S, 0.019 * S), 0.014 * S, 0.004 * S,
    { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  const frontCross = markNamedPart(makeMesh('aid_front_cross', frontCrossGeo, matCross));
  frontCross.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(frontCross);
  frontCrossGeo.dispose();

  const matPlacardDecal = makeCanvasDecal('mat_aid_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6323E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EMERGENCY KIT · TYPE III', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('aid_front_placard', baseMesh, matPlacardDecal, [0.17 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.28, -0.058 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Hardware (back_34 detail): Twin Barrel Hinges & Wall-Mount Bracket
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hPlate = markNamedPart(makeMesh(`aid_rear_hinge_plate_${tag}`, hingePlateGeo, matMetal));
    hPlate.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(hPlate);

    const hPin = makeMesh(`aid_rear_hinge_pin_${tag}`, hingePinGeo, matMetal);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hPin);
  }
  hingePlateGeo.dispose();
  hingePinGeo.dispose();

  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.078 * S, 0.014 * S, 0.006 * S, 1, 2.4));
  const wallPlate = markNamedPart(makeMesh('aid_rear_wall_bracket', wallPlateGeo, matMetal));
  wallPlate.position.set(0, L.footH + L.baseH * 0.46, L.lidHingeZ - 0.005 * S);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  // Side Hardware & Asymmetric Right-Side Tourniquet Roll
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.064 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sBrk = makeMesh(`aid_side_bracket_${sx > 0 ? 'l' : 'r'}`, sideBracketGeo, matMetal);
    sBrk.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(sBrk);
  }
  sideBracketGeo.dispose();

  const tourniquetGeo = makeLatheProfile(
    [[0, -0.075 * S], [L.rTourniquet * 0.85, -0.075 * S], [L.rTourniquet, -0.062 * S], [L.rTourniquet, 0.062 * S], [L.rTourniquet * 0.85, 0.075 * S], [0, 0.075 * S]],
    14
  );
  const tourniquetMesh = markNamedPart(makeMesh('aid_side_tourniquet_roll', tourniquetGeo, matStrap));
  tourniquetMesh.rotation.x = Math.PI * 0.5;
  tourniquetMesh.position.set(-(L.baseW * 0.5 + L.rTourniquet * 0.72), L.footH + L.baseH * 0.44, 0.015 * S);
  animGroup.add(tourniquetMesh);
  tourniquetGeo.dispose();

  const strapLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTourniquet * 1.9, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  for (const [si, sz] of [[1, -0.036 * S], [2, 0.066 * S]]) {
    const loop = makeMesh(`aid_side_tourniquet_strap_${si}`, strapLoopGeo, matRubber);
    loop.position.set(-(L.baseW * 0.5 + L.rTourniquet * 0.68), L.footH + L.baseH * 0.44, sz);
    animGroup.add(loop);
  }
  strapLoopGeo.dispose();

  // Interior Organizer & Medical Supplies (structure knob)
  if (hasMedicalSupplies) {
    const divH = L.recessDepth * 0.54;
    const divXGeo = makeRoundedBox(L.innerW - 0.008 * S, divH, 0.010 * S, 0.003 * S, 1, 2.4);
    const divX = markNamedPart(makeMesh('aid_inner_divider_x', divXGeo, matTray));
    divX.position.set(0, L.cavityFloorY + divH * 0.5 - 0.003 * S, 0);
    animGroup.add(divX);
    divXGeo.dispose();

    const divZGeo = makeRoundedBox(0.010 * S, divH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
    const divZ = markNamedPart(makeMesh('aid_inner_divider_z', divZGeo, matTray));
    divZ.position.set(0, L.cavityFloorY + divH * 0.5 - 0.003 * S, 0);
    animGroup.add(divZ);
    divZGeo.dispose();

    // 1. Twin Gauze Bandage Rolls (front-left quadrant)
    const gauzeH = 0.082 * S;
    const gauzeGeo = makeLatheProfile(
      [[0, 0], [L.rGauze * 0.96, 0], [L.rGauze, 0.008 * S], [L.rGauze, gauzeH - 0.008 * S], [L.rGauze * 0.96, gauzeH], [0, gauzeH]],
      16
    );
    const gauzeCoreGeo = new THREE.CylinderGeometry(L.rGauze * 0.36, L.rGauze * 0.36, gauzeH + 0.004 * S, 10);
    for (const [gi, gx, gz] of [[1, -L.innerW * 0.29, L.innerD * 0.24], [2, -L.innerW * 0.13, L.innerD * 0.22]]) {
      const roll = markNamedPart(makeMesh(`aid_gauze_roll_${gi}`, gauzeGeo, matCloth));
      roll.position.set(gx, L.cavityFloorY - 0.003 * S, gz);
      animGroup.add(roll);
      const core = makeMesh(`aid_gauze_core_${gi}`, gauzeCoreGeo, matTray);
      core.position.set(gx, L.cavityFloorY + gauzeH * 0.5, gz);
      animGroup.add(core);
    }
    gauzeGeo.dispose();
    gauzeCoreGeo.dispose();

    // 2. Antiseptic Glass Bottle + Inner Liquid + Screw Cap (rear-left quadrant)
    const bottleH = 0.132 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.94, 0], [L.rBottle, 0.010 * S],
      [L.rBottle, bottleH * 0.62], [L.rBottle * 0.48, bottleH * 0.78],
      [L.rBottle * 0.48, bottleH], [0, bottleH]
    ], 16);
    const bX = -L.innerW * 0.26;
    const bZ = -L.innerD * 0.24;
    const bottleMesh = markNamedPart(makeMesh('aid_antiseptic_bottle', bottleGeo, matGlass, false));
    bottleMesh.position.set(bX, L.cavityFloorY - 0.003 * S, bZ);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.006 * S], [L.rBottle * 0.80, 0.006 * S], [L.rBottle * 0.82, bottleH * 0.52], [0, bottleH * 0.52]
    ], 14);
    const liqMesh = makeMesh('aid_antiseptic_liquid', liqGeo, matLed, false);
    liqMesh.position.set(bX, L.cavityFloorY - 0.002 * S, bZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.56, 0], [L.rBottle * 0.56, 0.026 * S], [L.rBottle * 0.50, 0.030 * S], [0, 0.030 * S]
    ], 14);
    const capMesh = makeMesh('aid_antiseptic_cap', capGeo, matCross);
    capMesh.position.set(bX, L.cavityFloorY + bottleH - 0.008 * S, bZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 3. Medical Pill Jar (rear-right quadrant)
    const jarH = 0.104 * S;
    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.95, 0], [L.rJar, 0.008 * S], [L.rJar, jarH], [0, jarH]
    ], 16);
    const jX = L.innerW * 0.24;
    const jZ = -L.innerD * 0.24;
    const jarMesh = markNamedPart(makeMesh('aid_pill_jar', jarGeo, matCloth));
    jarMesh.position.set(jX, L.cavityFloorY - 0.003 * S, jZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const jarLidGeo = makeLatheProfile([
      [0, 0], [L.rJar * 1.06, 0], [L.rJar * 1.06, 0.024 * S], [L.rJar * 0.96, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const jarLid = makeMesh('aid_pill_jar_lid', jarLidGeo, matCross);
    jarLid.position.set(jX, L.cavityFloorY + jarH - 0.006 * S, jZ);
    animGroup.add(jarLid);
    jarLidGeo.dispose();

    // 4. Ointment Tube & Sterile Plaster Pack (front-right quadrant)
    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.35, 0], [L.rTube * 0.35, 0.018 * S],
      [L.rTube, 0.032 * S], [L.rTube * 0.92, 0.115 * S], [0, 0.118 * S]
    ], 12);
    const tubeMesh = markNamedPart(makeMesh('aid_ointment_tube', tubeGeo, matMetal));
    tubeMesh.rotation.z = -Math.PI * 0.5;
    tubeMesh.position.set(L.innerW * 0.12, L.cavityFloorY + L.rTube - 0.002 * S, L.innerD * 0.28);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const plasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.34, 0.032 * S, 0.064 * S, 0.006 * S, 1, 2.4));
    const plasterMesh = markNamedPart(makeMesh('aid_plaster_pack', plasterGeo, matCross));
    plasterMesh.position.set(L.innerW * 0.25, L.cavityFloorY + 0.014 * S, L.innerD * 0.13);
    animGroup.add(plasterMesh);
    plasterGeo.dispose();
  }

  // Hinged Lid Pivot (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow Downward-Opening Lid Shell
  const lidGeo = makeRecessedPanel(L.baseW + 0.008 * S, L.lidH, L.baseD + 0.008 * S, L.wallT, L.lidH * 0.66, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('aid_box_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Detail: Recessed Emblem Pad, 3D Beveled Cross, Structural Ribs & Circular Seal Decal
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.012 * S, 0.185 * S, 0.014 * S, 2, 2.3));
  const padMesh = makeMesh('aid_lid_emblem_pad', padGeo, matTray);
  padMesh.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.5);
  lidOffset.add(padMesh);
  padGeo.dispose();

  const topCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCrossPts(0.068 * S, 0.023 * S), 0.012 * S, 0.004 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const topCross = markNamedPart(makeMesh('aid_lid_top_cross', topCrossGeo, matCross));
  topCross.position.set(0, L.lidH + 0.013 * S, L.baseD * 0.5);
  lidOffset.add(topCross);
  topCrossGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, L.baseD * 0.72, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`aid_lid_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCase);
    rib.position.set(sx * (L.baseW * 0.34), L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_aid_lid_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D6323E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMS', cx, cy - 16, w * 0.62);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('KIT 01', cx, cy + 32, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('aid_lid_badge_decal', lidMesh, matBadgeDecal, [0.072 * S, 0.072 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-L.baseW * 0.22, -L.baseD * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid Front Latch Clasps
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const clasp = markNamedPart(makeMesh(`aid_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal));
    clasp.position.set(sx * (L.baseW * 0.30), 0.012 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Front-Mounted Suitcase Carry Handle (bridges cleanly onto front lid face)
  const hSpan = 0.095 * S;
  const hY = L.lidH * 0.56;
  const hBaseZ = L.baseD + 0.002 * S;
  const hGripZ = L.baseD + 0.048 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `aid_handle_arm_${tag}`,
      [sx * hSpan, hY, hBaseZ],
      [sx * hSpan, hY, hGripZ],
      0.011 * S, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: lidOffset }
    );
  }
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(hSpan * 2.15, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.3));
  const gripMesh = markNamedPart(makeMesh('aid_carry_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(0, hY, hGripZ);
  lidOffset.add(gripMesh);
  gripGeo.dispose();

  // Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.018 * S, L.innerD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_aid_box_body',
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