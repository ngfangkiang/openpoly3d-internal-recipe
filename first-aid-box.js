// Asset: first_aid_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'first_aid_box',
  name: 'First Aid Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'healing_supply', 'customizable_colorway'],
  sceneTags: ['medical', 'first_aid', 'medkit', 'emergency', 'rescue', 'camping', 'prop', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed medical tray for bandages, vials, or pickup refills',
    top_stack: 'Top center of closed lid for stacking small emergency tools or pouches'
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
      default: 0.58,
      min: 0.44,
      max: 0.78,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Medkit',
      values: { colorway: 'clinic_white', accentColor: '', boxWidth: 0.58, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rescue Case',
      values: { colorway: 'rescue_red', accentColor: '', boxWidth: 0.44, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Large Open Trauma Box',
      values: { colorway: 'rescue_red', accentColor: '', boxWidth: 0.78, hasMedicalSupplies: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon Kit',
      values: { colorway: 'clinic_white', accentColor: '#00E5FF', boxWidth: 0.60, hasMedicalSupplies: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Olive Case',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', boxWidth: 0.68, hasMedicalSupplies: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'emergency_flare_case',
    'field_water_canteen',
    'portable_defibrillator_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_white', 'rescue_red', 'field_olive'], 'clinic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.78, 0.58);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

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
    clinic_white: {
      shell: '#EEF3F7',
      cross: '#D9383A',
      plaque: '#FFFFFF',
      rubber: '#343B44',
      metal: '#B8C4D0',
      tray: '#DCE4EC',
      beacon: '#2CE8A2'
    },
    rescue_red: {
      shell: '#C93B4B',
      cross: '#FFF6E5',
      plaque: '#A82A38',
      rubber: '#2E333B',
      metal: '#C2CDD8',
      tray: '#E6ECEF',
      beacon: '#FF9E2C'
    },
    field_olive: {
      shell: '#4F6648',
      cross: '#FFF6E5',
      plaque: '#C93B4B',
      rubber: '#2D312C',
      metal: '#8F9AA6',
      tray: '#CFD6C8',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.23 * S;
  const baseD = 0.37 * S;
  const footH = 0.022 * S;
  const rimWall = 0.028 * S;
  const lidH = 0.078 * S;
  const lidOverhang = 0.006 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - rimWall * 2;
  const innerD = baseD - rimWall * 2;
  const cavityFloorY = footH + baseH * 0.24;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, rimWall, lidH, lidOverhang,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    hasMedicalSupplies
  });

  const matCase = makeMat('mat_medkit_case', 'primary_surface', {
    color: pal.shell,
    roughness: 0.42,
    metalness: 0.08,
    microKind: 'panel_lines'
  });
  const matCross = makeMat('mat_medkit_cross', 'cloth_accent', {
    color: pal.cross,
    roughness: 0.34,
    metalness: 0.06
  });
  const matPlaque = makeMat('mat_medkit_plaque', 'secondary_trim', {
    color: pal.plaque,
    roughness: 0.46,
    metalness: 0.04
  });
  const matRubber = makeMat('mat_medkit_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_medkit_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_medkit_tray', 'secondary_trim', {
    color: pal.tray,
    roughness: 0.64,
    metalness: 0.02
  });
  const matGauze = makeMat('mat_medkit_gauze', 'cloth_accent', {
    color: '#F8F6F0',
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBottleGlass = makeMat('mat_medkit_bottle_glass', 'glass_clear', {
    color: '#D88B3A',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_medkit_antiseptic', 'primary_surface', {
    color: '#9C4218',
    roughness: 0.14,
    metalness: 0.08
  });
  const matVialBody = makeMat('mat_medkit_vial', 'primary_surface', {
    color: '#F2F5F8',
    roughness: 0.44,
    metalness: 0.04
  });
  const matBeacon = makeMat('mat_medkit_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontStrip = makeCanvasDecal('mat_medkit_front_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID KIT', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.12 });

  const matBackPlate = makeCanvasDecal('mat_medkit_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD8E0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343B44';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY UNIT // MK-IV', w * 0.5, h * 0.36, w - 28);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#B82E32';
    ctx2d.fillText('KEEP DRY - INSPECT SEAL', w * 0.5, h * 0.68, w - 28);
  }, { width: 384, height: 128, roughness: 0.38, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_medkit_case) matByName.mat_medkit_case.color.set(p.shell);
    if (matByName.mat_medkit_cross) matByName.mat_medkit_cross.color.set(p.cross);
    if (matByName.mat_medkit_plaque) matByName.mat_medkit_plaque.color.set(p.plaque);
    if (matByName.mat_medkit_rubber) matByName.mat_medkit_rubber.color.set(p.rubber);
    if (matByName.mat_medkit_metal) matByName.mat_medkit_metal.color.set(p.metal);
    if (matByName.mat_medkit_tray) matByName.mat_medkit_tray.color.set(p.tray);
    if (matByName.mat_medkit_beacon) {
      matByName.mat_medkit_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_medkit_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_medkit_beacon, bHex, 1.45);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.rimWall, L.baseH * 0.76, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('medkit_base', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.92, 0.044 * S, 0.012 * S, 2, smoothVal));
  const rRivet = 0.008 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`medkit_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`medkit_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`medkit_corner_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }

    const sideGrip = makeMesh(
      `medkit_side_anchor_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, 0.11 * S, 0.006 * S, 2, smoothVal)),
      matMetal
    );
    sideGrip.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sideGrip);
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const sealWGeo = makeRoundedBox(L.baseW - 0.044 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const sealDGeo = makeRoundedBox(0.016 * S, 0.012 * S, L.baseD - 0.044 * S, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const seal = makeMesh(`medkit_seal_${sz > 0 ? 'f' : 'b'}`, sealWGeo, matRubber);
    seal.position.set(0, L.lidHingeY - 0.004 * S, sz * (L.baseD * 0.5 - L.rimWall * 0.45));
    animGroup.add(seal);
  }
  for (const sx of [-1, 1]) {
    const seal = makeMesh(`medkit_seal_${sx > 0 ? 'l' : 'r'}`, sealDGeo, matRubber);
    seal.position.set(sx * (L.baseW * 0.5 - L.rimWall * 0.45), L.lidHingeY - 0.004 * S, 0);
    animGroup.add(seal);
  }
  sealWGeo.dispose();
  sealDGeo.dispose();

  const crossArm = 0.048 * S;
  const crossHalf = 0.016 * S;
  const crossPts = [
    [-crossHalf, crossArm], [crossHalf, crossArm], [crossHalf, crossHalf],
    [crossArm, crossHalf], [crossArm, -crossHalf], [crossHalf, -crossHalf],
    [crossHalf, -crossArm], [-crossHalf, -crossArm], [-crossHalf, -crossHalf],
    [-crossArm, -crossHalf], [-crossArm, crossHalf], [-crossHalf, crossHalf]
  ];
  const crossFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.128 * S, 0.014 * S, 0.014 * S, 2, smoothVal));
  const frontPlaque = markNamedPart(makeMesh('medkit_front_plaque', plaqueGeo, matPlaque));
  frontPlaque.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);

  const frontCross = markNamedPart(makeMesh('medkit_front_cross', crossFrontGeo, matCross));
  frontCross.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(frontCross);
  plaqueGeo.dispose();

  mountSurfaceDecal('medkit_front_label', baseMesh, matFrontStrip, [Math.min(L.baseW * 0.58, 0.28 * S), 0.044 * S], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const catchMesh = markNamedPart(makeMesh(`medkit_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matMetal));
    catchMesh.position.set(sx * (L.baseW * 0.29), L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(catchMesh);
  }
  catchGeo.dispose();

  const beaconHousing = makeMesh(
    'medkit_beacon_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, smoothVal)),
    matRubber
  );
  beaconHousing.position.set(0, L.lidHingeY - 0.020 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(beaconHousing);

  const beaconLens = markNamedPart(makeMesh(
    'medkit_status_beacon',
    makeRoundedBox(0.062 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matBeacon,
    false
  ));
  beaconLens.position.set(0, L.lidHingeY - 0.020 * S, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(beaconLens);

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.026 * S, 0.006 * S, 2, smoothVal));
  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.078 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const tabPts = [[-0.024 * S, 0.026 * S], [0.024 * S, 0.026 * S], [0.032 * S, -0.024 * S], [-0.032 * S, -0.024 * S]];
  const wallTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`medkit_hinge_knuckle_${tag}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`medkit_hinge_pin_${tag}`, hingePinGeo, matRubber);
    pin.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);

    const wallTab = makeMesh(`medkit_wall_tab_${tag}`, wallTabGeo, matMetal);
    wallTab.position.set(sx * (L.baseW * 0.28), L.footH + L.baseH * 0.34, L.lidHingeZ - 0.006 * S);
    animGroup.add(wallTab);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();
  wallTabGeo.dispose();

  mountSurfaceDecal('medkit_back_spec_plate', baseMesh, matBackPlate, [Math.min(L.baseW * 0.44, 0.22 * S), 0.068 * S], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasMedicalSupplies) {
    const divH = L.baseH * 0.62;
    const divGeo = makeRoundedBox(0.014 * S, divH, L.innerD - 0.012 * S, 0.003 * S, 1, 2.4);
    for (const [dIdx, dx] of [[1, -L.innerW * 0.16], [2, L.innerW * 0.18]]) {
      const divider = markNamedPart(makeMesh(`medkit_tray_divider_${dIdx}`, divGeo, matTray));
      divider.position.set(dx, L.cavityFloorY + divH * 0.5 - 0.006 * S, 0);
      animGroup.add(divider);
    }
    divGeo.dispose();

    const rBandage = Math.min(0.036 * S, L.innerW * 0.095);
    const bandageH = Math.min(0.082 * S, L.innerD * 0.28);
    const bandageGeo = makeLatheProfile([
      [0, 0], [rBandage * 0.94, 0], [rBandage, 0.008 * S],
      [rBandage, bandageH - 0.008 * S], [rBandage * 0.94, bandageH], [0, bandageH]
    ], 16);
    const leftBayX = -L.innerW * 0.34;
    for (const [bIdx, bz] of [[1, -L.innerD * 0.24], [2, L.innerD * 0.06]]) {
      const roll = markNamedPart(makeMesh(`medkit_bandage_roll_${bIdx}`, bandageGeo, matGauze));
      roll.position.set(leftBayX, L.cavityFloorY + rBandage - 0.004 * S, bz);
      roll.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.08, Math.PI * 0.5 + (rand() - 0.5) * 0.06);
      animGroup.add(roll);
    }
    bandageGeo.dispose();

    const gauzePad = makeMesh(
      'medkit_gauze_pack',
      makeRoundedBox(Math.min(0.11 * S, L.innerW * 0.28), 0.036 * S, Math.min(0.095 * S, L.innerD * 0.28), 0.008 * S, 2, 2.2),
      matGauze
    );
    gauzePad.position.set(leftBayX, L.cavityFloorY + 0.016 * S, L.innerD * 0.30);
    gauzePad.rotation.y = (rand() - 0.5) * 0.07;
    animGroup.add(gauzePad);

    const rBottle = Math.min(0.036 * S, L.innerW * 0.085);
    const bottleH = 0.135 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.88, 0], [rBottle, 0.012 * S],
      [rBottle, bottleH * 0.62], [rBottle * 0.44, bottleH * 0.78],
      [rBottle * 0.44, bottleH], [0, bottleH]
    ], 16);
    const bottleMesh = markNamedPart(makeMesh('medkit_antiseptic_bottle', bottleGeo, matBottleGlass));
    bottleMesh.position.set(-0.028 * S, L.cavityFloorY - 0.003 * S, -L.innerD * 0.18);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.014 * S], [rBottle * 0.78, 0.014 * S], [rBottle * 0.86, 0.022 * S],
      [rBottle * 0.86, bottleH * 0.52], [0, bottleH * 0.52]
    ], 14);
    const liquidMesh = makeMesh('medkit_antiseptic_liquid', liquidGeo, matLiquid);
    liquidMesh.position.set(-0.028 * S, L.cavityFloorY - 0.003 * S, -L.innerD * 0.18);
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.52, 0], [rBottle * 0.52, 0.026 * S], [rBottle * 0.46, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const bottleCap = makeMesh('medkit_antiseptic_cap', capGeo, matCross);
    bottleCap.position.set(-0.028 * S, L.cavityFloorY + bottleH - 0.006 * S, -L.innerD * 0.18);
    animGroup.add(bottleCap);
    capGeo.dispose();

    const rVial = Math.min(0.028 * S, L.innerW * 0.07);
    const vialH = 0.105 * S;
    const vialGeo = makeLatheProfile([
      [0, 0], [rVial * 0.90, 0], [rVial, 0.008 * S],
      [rVial, vialH * 0.82], [rVial * 0.82, vialH * 0.86],
      [rVial * 0.82, vialH], [0, vialH]
    ], 14);
    const vialMesh = markNamedPart(makeMesh('medkit_pill_vial', vialGeo, matVialBody));
    vialMesh.position.set(0.038 * S, L.cavityFloorY - 0.003 * S, L.innerD * 0.18);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const vialCapGeo = makeLatheProfile([
      [0, 0], [rVial * 1.04, 0], [rVial * 1.04, 0.024 * S], [rVial * 0.95, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const vialCap = makeMesh('medkit_pill_vial_cap', vialCapGeo, matCross);
    vialCap.position.set(0.038 * S, L.cavityFloorY + vialH - 0.006 * S, L.innerD * 0.18);
    animGroup.add(vialCap);
    vialCapGeo.dispose();

    const rightBayX = L.innerW * 0.34;
    const plasterBox = markNamedPart(makeMesh(
      'medkit_plaster_box',
      makeRoundedBox(Math.min(0.105 * S, L.innerW * 0.27), 0.052 * S, Math.min(0.145 * S, L.innerD * 0.42), 0.007 * S, 2, 2.3),
      matCross
    ));
    plasterBox.position.set(rightBayX, L.cavityFloorY + 0.024 * S, -L.innerD * 0.16);
    plasterBox.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(plasterBox);

    const tapeRoll = makeMesh(
      'medkit_adhesive_tape',
      new THREE.TorusGeometry(Math.min(0.034 * S, L.innerW * 0.085), 0.013 * S, 10, 18),
      matGauze
    );
    tapeRoll.rotation.x = Math.PI * 0.5;
    tapeRoll.position.set(rightBayX, L.cavityFloorY + 0.014 * S, L.innerD * 0.25);
    animGroup.add(tapeRoll);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, L.rimWall, L.lidH * 0.56, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('medkit_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, lidD * 0.72, 0.006 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`medkit_lid_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCase);
    rib.position.set(sx * (L.baseW * 0.34), L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const topPlaque = makeMesh(
    'medkit_top_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.014 * S, 0.148 * S, 0.016 * S, 2, smoothVal)),
    matPlaque
  );
  topPlaque.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(topPlaque);

  const topCross = markNamedPart(makeMesh('medkit_top_cross', crossFrontGeo, matCross));
  topCross.rotation.x = -Math.PI * 0.5;
  topCross.position.set(0, L.lidH + 0.010 * S, L.baseD * 0.5);
  lidOffset.add(topCross);
  crossFrontGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clasp = markNamedPart(makeMesh(`medkit_lid_clasp_${tag}`, claspGeo, matMetal));
    clasp.position.set(sx * (L.baseW * 0.29), 0.010 * S, L.baseD + 0.010 * S);
    lidOffset.add(clasp);

    const tab = makeMesh(`medkit_lid_clasp_tab_${tag}`, claspTabGeo, matRubber);
    tab.position.set(sx * (L.baseW * 0.29), -0.026 * S, L.baseD + 0.016 * S);
    lidOffset.add(tab);

    const lidRivet = makeMesh(`medkit_lid_rivet_${tag}`, rivetGeo, matMetal);
    lidRivet.position.set(sx * (L.baseW * 0.29), 0.034 * S, L.baseD + 0.020 * S);
    lidOffset.add(lidRivet);
  }
  claspGeo.dispose();
  claspTabGeo.dispose();
  rivetGeo.dispose();

  const handleHalfW = Math.min(0.11 * S, L.baseW * 0.22);
  const handleMountZ = L.baseD * 0.5 + lidD * 0.36;
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.005 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`medkit_handle_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matMetal);
    clevis.position.set(sx * handleHalfW, L.lidH + 0.008 * S, handleMountZ);
    lidOffset.add(clevis);
  }
  clevisGeo.dispose();

  const rHandle = 0.012 * S;
  const handlePts = [
    [-handleHalfW, L.lidH + 0.012 * S, handleMountZ],
    [-handleHalfW * 0.96, L.lidH + 0.022 * S, handleMountZ + 0.042 * S],
    [-handleHalfW * 0.62, L.lidH + 0.024 * S, handleMountZ + 0.064 * S],
    [0, L.lidH + 0.024 * S, handleMountZ + 0.068 * S],
    [handleHalfW * 0.62, L.lidH + 0.024 * S, handleMountZ + 0.064 * S],
    [handleHalfW * 0.96, L.lidH + 0.022 * S, handleMountZ + 0.042 * S],
    [handleHalfW, L.lidH + 0.012 * S, handleMountZ]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, rHandle, 22, 10, { profile: 'round' });
  const handleBar = markNamedPart(makeMesh('medkit_carry_handle', handleBarGeo, matMetal));
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleGrip = makeMesh(
    'medkit_handle_grip',
    bakeConvexEdgeHighlight(makeRoundedBox(handleHalfW * 1.12, 0.030 * S, 0.032 * S, 0.011 * S, 2, smoothVal)),
    matRubber
  );
  handleGrip.position.set(0, L.lidH + 0.024 * S, handleMountZ + 0.068 * S);
  lidOffset.add(handleGrip);

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_first_aid_box',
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