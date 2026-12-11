// Asset: clamshell_glasses_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clamshell Eyeglasses Case — hinged hard-shell leather/velvet optical case with sculpted folded spectacles & microfiber cloth
// Archetype: #11 interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'clamshell_glasses_case',
  name: 'Clamshell Glasses Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['glasses', 'case', 'optical', 'clamshell', 'leather', 'retro', 'prop', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined cavity for spectacles, lens cloths, or small pickups',
    top_stack: 'Top center of closed clamshell lid for stacking small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_leather',
      options: ['saddle_leather', 'midnight_slate', 'emerald_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    hasGlassesInside: {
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
      step: 0.05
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
      label: 'Saddle Leather Case',
      values: { colorway: 'saddle_leather', accentColor: '', caseWidth: 0.36, hasGlassesInside: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Slate Case',
      values: { colorway: 'midnight_slate', accentColor: '', caseWidth: 0.30, hasGlassesInside: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Open Emerald Optical Case',
      values: { colorway: 'emerald_velvet', accentColor: '', caseWidth: 0.46, hasGlassesInside: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Slate Showcase',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', caseWidth: 0.38, hasGlassesInside: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Case',
      values: { colorway: 'emerald_velvet', accentColor: '#FF9E2C', caseWidth: 0.42, hasGlassesInside: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_reading_glasses',
    'brass_desk_magnifier',
    'leather_desk_valet_tray',
    'retro_pocket_watch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_leather', 'midnight_slate', 'emerald_velvet'], 'saddle_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.30, 0.46, 0.36);
  const hasGlassesInside = options.hasGlassesInside !== undefined ? Boolean(options.hasGlassesInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasGlassesInside, openAmount, nightMode, scale: scaleVal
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
    saddle_leather: { shell: '#7C4D2B', velvet: '#C8B08A', hardware: '#D4A24C', frame: '#4B2D18', cloth: '#FFF6E5', lens: '#8FD3F4', gem: '#FF9E2C' },
    midnight_slate: { shell: '#2E3542', velvet: '#687387', hardware: '#B8C4D0', frame: '#1F242D', cloth: '#DCE8F5', lens: '#79C7F2', gem: '#00E5FF' },
    emerald_velvet: { shell: '#275946', velvet: '#D9C8A9', hardware: '#E0B252', frame: '#5A3A22', cloth: '#F8EFE0', lens: '#9AE0C8', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_leather;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.058 * S;
  const baseD = 0.175 * S;
  const wallBorder = 0.016 * S;
  const recessDepth = baseH * 0.74;
  const footH = 0.010 * S;
  const lidH = 0.028 * S;
  const archH = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallBorder * 2;
  const innerD = baseD - wallBorder * 2;
  const rLens = Math.min(0.034 * S, innerW * 0.155);
  const rHinge = 0.0085 * S;
  const rRivet = 0.0055 * S;
  const rRing = 0.015 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallBorder, recessDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    rLens, rHinge, rRivet, rRing
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_case_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_glasses_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.04
  });
  const matCloth = makeMat('mat_microfiber_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLens = makeMat('mat_glasses_lens', 'glass_clear', {
    color: pal.lens,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matIndicator = makeMat('mat_clasp_indicator', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_leather;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_hardware) matByName.mat_case_hardware.color.set(p.hardware);
    if (matByName.mat_glasses_frame) matByName.mat_glasses_frame.color.set(p.frame);
    if (matByName.mat_microfiber_cloth) matByName.mat_microfiber_cloth.color.set(p.cloth);
    if (matByName.mat_glasses_lens) matByName.mat_glasses_lens.color.set(p.lens);
    if (matByName.mat_clasp_indicator) {
      matByName.mat_clasp_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_indicator, gHex, 0.18);
      setNightEmissive(matByName.mat_clasp_indicator, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.009 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.3);
  const velvetPad = markNamedPart(makeMesh('case_velvet_floor', velvetPadGeo, matVelvet));
  velvetPad.position.set(0, L.cavityFloorY + 0.0045 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const halfRimW = L.baseW * 0.5 + 0.003 * S;
  const halfRimD = L.baseD * 0.5 + 0.003 * S;
  const rimPts = [
    [-halfRimW * 0.90, L.lidHingeY - 0.003 * S, -halfRimD],
    [halfRimW * 0.90, L.lidHingeY - 0.003 * S, -halfRimD],
    [halfRimW, L.lidHingeY - 0.003 * S, -halfRimD * 0.78],
    [halfRimW, L.lidHingeY - 0.003 * S, halfRimD * 0.78],
    [halfRimW * 0.90, L.lidHingeY - 0.003 * S, halfRimD],
    [-halfRimW * 0.90, L.lidHingeY - 0.003 * S, halfRimD],
    [-halfRimW, L.lidHingeY - 0.003 * S, halfRimD * 0.78],
    [-halfRimW, L.lidHingeY - 0.003 * S, -halfRimD * 0.78]
  ];
  const rimWeltGeo = makeTaperedTube(rimPts, 0.0055 * S, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
  const rimWelt = markNamedPart(makeMesh('case_rim_welt', rimWeltGeo, matHardware));
  animGroup.add(rimWelt);
  rimWeltGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.030 * S, 0.018 * S], [0.030 * S, 0.018 * S], [0.025 * S, -0.016 * S], [0, -0.022 * S], [-0.025 * S, -0.016 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('case_clasp_plate', claspPlateGeo, matHardware));
  claspPlate.position.set(0, L.lidHingeY - 0.020 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const claspBtn = markNamedPart(makeMesh('case_clasp_button', claspBtnGeo, matHardware));
  claspBtn.position.set(0, L.lidHingeY - 0.016 * S, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const claspGem = markNamedPart(makeMesh('case_clasp_gem', claspGemGeo, matIndicator, false));
  claspGem.position.set(0, L.lidHingeY - 0.016 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.044 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.28);
    const knuckle = markNamedPart(makeMesh(`case_hinge_knuckle_${tag}`, hingeKnuckleGeo, matHardware));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);

    const hPlate = makeMesh(`case_hinge_plate_${tag}`, hingePlateGeo, matHardware);
    hPlate.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(hPlate);

    for (const rx of [-0.015 * S, 0.015 * S]) {
      const rv = makeMesh(`case_rear_rivet_${tag}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matHardware);
      rv.position.set(hx + rx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.0075 * S);
      animGroup.add(rv);
    }
  }
  hingeKnuckleGeo.dispose();
  hingePlateGeo.dispose();
  rivetGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(L.rHinge * 0.48, L.rHinge * 0.48, L.baseW * 0.68, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('case_hinge_pin', hingePinGeo, matHardware);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const strapLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const strapLug = makeMesh('case_strap_lug', strapLugGeo, matHardware);
  strapLug.position.set(L.baseW * 0.5 + 0.003 * S, L.footH + L.baseH * 0.55, 0);
  animGroup.add(strapLug);
  strapLugGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.0038 * S, 8, 16);
  dRingGeo.rotateX(Math.PI / 2);
  const dRing = markNamedPart(makeMesh('case_side_dring', dRingGeo, matHardware));
  dRing.position.set(L.baseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.55, 0);
  animGroup.add(dRing);
  dRingGeo.dispose();

  const strapStartX = L.baseW * 0.5 + 0.026 * S;
  const strapY = L.footH + L.baseH * 0.50;
  const strapLoopPts = [
    [strapStartX, strapY, -0.005 * S],
    [strapStartX + 0.036 * S, strapY - 0.012 * S, -0.020 * S],
    [strapStartX + 0.064 * S, L.footH + 0.008 * S, -0.014 * S],
    [strapStartX + 0.072 * S, L.footH + 0.008 * S, 0.016 * S],
    [strapStartX + 0.044 * S, strapY - 0.014 * S, 0.024 * S],
    [strapStartX, strapY, 0.005 * S]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.0055 * S, 24, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
  const wristStrap = markNamedPart(makeMesh('case_wrist_strap', strapGeo, matShell));
  animGroup.add(wristStrap);
  strapGeo.dispose();

  if (hasGlassesInside) {
    const cradleGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.056 * S, 0.006 * S, 1, 2.2, 0.72);
    const cradle = markNamedPart(makeMesh('velvet_nose_cradle', cradleGeo, matVelvet));
    cradle.position.set(0, L.cavityFloorY + 0.015 * S, 0.006 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const clothGeo = makeSubdividedSheet(0.088 * S, 0.072 * S, 0.003 * S, {
      segX: 8, segY: 6, curveZ: 0.006 * S, pleatAmp: 0.003 * S, pleatCount: 2, centered: true
    });
    clothGeo.rotateX(-Math.PI / 2);
    const clothMesh = markNamedPart(makeMesh('microfiber_cloth', clothGeo, matCloth));
    clothMesh.position.set(-L.innerW * 0.24, L.cavityFloorY + 0.011 * S, -L.innerD * 0.16);
    clothMesh.rotation.y = 0.22;
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const glassesY = L.cavityFloorY + 0.028 * S;
    const glassesFrontZ = 0.026 * S;
    const lensOffsetX = L.rLens + 0.015 * S;

    const rimGeo = new THREE.TorusGeometry(L.rLens, 0.0042 * S, 8, 20);
    const lensGeo = new THREE.CylinderGeometry(L.rLens - 0.002 * S, L.rLens - 0.002 * S, 0.0025 * S, 18);
    lensGeo.rotateX(Math.PI / 2);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rim = markNamedPart(makeMesh(`glasses_rim_${tag}`, rimGeo, matFrame));
      rim.position.set(sx * lensOffsetX, glassesY, glassesFrontZ);
      rim.rotation.x = -0.35;
      animGroup.add(rim);

      const lens = makeMesh(`glasses_lens_${tag}`, lensGeo, matLens, false);
      lens.position.set(sx * lensOffsetX, glassesY, glassesFrontZ);
      lens.rotation.x = -0.35;
      animGroup.add(lens);
    }
    rimGeo.dispose();
    lensGeo.dispose();

    const bridgePts = [
      [-lensOffsetX + L.rLens * 0.88, glassesY + 0.003 * S, glassesFrontZ],
      [0, glassesY + 0.011 * S, glassesFrontZ + 0.005 * S],
      [lensOffsetX - L.rLens * 0.88, glassesY + 0.003 * S, glassesFrontZ]
    ];
    const bridgeGeo = makeTaperedTube(bridgePts, 0.0035 * S, 10, 8, { profile: 'round' });
    const bridgeMesh = makeMesh('glasses_bridge', bridgeGeo, matHardware);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armStartX = sx * (lensOffsetX + L.rLens * 0.94);
      const armZ = glassesFrontZ - (sx > 0 ? 0.022 * S : 0.036 * S);
      const templePts = [
        [armStartX, glassesY + 0.004 * S, glassesFrontZ],
        [armStartX - sx * 0.008 * S, glassesY + 0.002 * S, armZ],
        [-sx * (lensOffsetX * 0.72), glassesY - 0.002 * S, armZ - 0.006 * S],
        [-sx * (lensOffsetX * 0.92), glassesY - 0.008 * S, armZ - 0.012 * S]
      ];
      const templeGeo = makeTaperedTube(templePts, [0.0038 * S, 0.0036 * S, 0.0034 * S, 0.0028 * S], 16, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
      const temple = markNamedPart(makeMesh(`glasses_temple_${tag}`, templeGeo, matFrame));
      animGroup.add(temple);
      templeGeo.dispose();
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.014 * S
  });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.022 * S, L.lidH + 0.006 * S, L.baseD + 0.010 * S, L.baseD * 0.97 + 0.010 * S, L.archH + 0.006 * S,
    { hollow: true, wallThickness: 0.010 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`case_lid_band_${bIdx}`, bandGeo, matHardware);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const lidLip = makeMesh('case_lid_lip', lipGeo, matHardware);
  lidLip.position.set(0, 0.003 * S, L.baseD + 0.005 * S);
  lidOffset.add(lidLip);
  lipGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_case_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2D08A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.38, h * 0.42, 16, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.42, 16, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.45, h * 0.42);
    ctx2d.lineTo(w * 0.55, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPTICS · EST. 1978', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('case_lid_crest', lidMesh, matCrestDecal, [0.13 * S, 0.062 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_glasses_case_body',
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