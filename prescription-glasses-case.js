// Asset: prescription_glasses_case | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hard-shell hinged prescription glasses case with hollow velvet interior, sculpted eyewear, microfiber cloth, and brass hardware.
// Archetype: web3d_showcase | Rig: handheld_showcase (+ articulated lid_pivot & core_pivot)

export const meta = {
  id: 'prescription_glasses_case',
  name: 'Prescription Glasses Case',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'placeable_tabletop', 'customizable_colorway'],
  sceneTags: ['glasses', 'eyewear', 'case', 'optical', 'prescription', 'product', 'ecommerce', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout anchor above the glasses case',
    interior_socket: 'Inside velvet-lined cavity for eyewear or small optical accessories',
    top_stack: 'Top center of the clamshell lid for stacking lightweight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tortoise_leather',
      options: ['tortoise_leather', 'midnight_slate', 'sage_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.24,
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
      default: 0.55,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tortoise Leather Open Showcase',
      values: { colorway: 'tortoise_leather', accentColor: '', caseWidth: 1.04, hasGlassesInside: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Slate Case',
      values: { colorway: 'midnight_slate', accentColor: '', caseWidth: 0.86, hasGlassesInside: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Sage Linen Optical Box',
      values: { colorway: 'sage_linen', accentColor: '', caseWidth: 1.24, hasGlassesInside: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night UV-C Smart Case',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', caseWidth: 1.08, hasGlassesInside: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Linen Display Shell',
      values: { colorway: 'sage_linen', accentColor: '#FF9E2C', caseWidth: 1.14, hasGlassesInside: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'microfiber_lens_spray_kit',
    'optical_prescription_eyeglasses',
    'minimalist_desk_organizer_tray',
    'smart_desk_reading_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tortoise_leather', 'midnight_slate', 'sage_linen'], 'tortoise_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.86, 1.24, 1.04);
  const hasGlassesInside = options.hasGlassesInside !== undefined ? Boolean(options.hasGlassesInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasGlassesInside, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    tortoise_leather: {
      shell: '#7C4B2D',
      velvet: '#EFE6D5',
      metal: '#D4A24C',
      rubber: '#2B2420',
      frame: '#5A341C',
      cloth: '#DCE8E2',
      glow: '#FF9E2C',
      shellMicro: 'leather'
    },
    midnight_slate: {
      shell: '#2F3946',
      velvet: '#3E4552',
      metal: '#B8C4D0',
      rubber: '#1E222A',
      frame: '#262B34',
      cloth: '#C8D8EA',
      glow: '#00E5FF',
      shellMicro: 'leather'
    },
    sage_linen: {
      shell: '#567D66',
      velvet: '#F4EFE6',
      metal: '#DFBC72',
      rubber: '#47423B',
      frame: '#CBB898',
      cloth: '#F7E7CE',
      glow: '#3FB950',
      shellMicro: 'woven_basket'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tortoise_leather;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.44 * S;
  const footH = 0.022 * S;
  const baseH = 0.175 * S;
  const lidH = 0.088 * S;
  const lidArchH = 0.072 * S;
  const wallT = 0.036 * S;
  const hingeY = footH + baseH;
  const hingeZ = -caseD * 0.5;
  const cavityFloorY = footH + baseH * 0.24;
  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, lidArchH, wallT, hingeY, hingeZ, cavityFloorY,
    smooth: Math.min(2.65, Math.max(2.25, roleProfile.smoothness))
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.72, metalness: 0.03, microKind: pal.shellMicro
  });
  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_glasses_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.70
  });
  const matCloth = makeMat('mat_lens_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLens = makeMat('mat_glasses_lens', 'glass_clear', {
    color: '#9EE0FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_case_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tortoise_leather;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_glasses_frame) matByName.mat_glasses_frame.color.set(p.frame);
    if (matByName.mat_lens_cloth) matByName.mat_lens_cloth.color.set(p.cloth);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(gHex);
      setDayEmissive(matByName.mat_case_led, gHex, 0.22);
      setNightEmissive(matByName.mat_case_led, gHex, 1.40);
    }
  });

  // --- Lower Clamshell Base ---
  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.085 * S, 0.008 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.37), L.footH * 0.5, sz * (L.caseD * 0.31));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.78, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base_shell', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetFloorGeo = makeRoundedBox(L.caseW - L.wallT * 2.15, 0.022 * S, L.caseD - L.wallT * 2.15, 0.008 * S, 2, L.smooth);
  const velvetFloor = markNamedPart(makeMesh('case_velvet_liner', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const noseMoundGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.45, seed: 11
  });
  const noseMound = makeMesh('case_bridge_cushion', noseMoundGeo, matVelvet);
  noseMound.position.set(0, L.cavityFloorY + 0.032 * S, 0.025 * S);
  animGroup.add(noseMound);
  noseMoundGeo.dispose();

  // Base metallic lip trim (stepped proud to avoid coplanar overlap)
  const trimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.014 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const lip = makeMesh(`case_rim_trim_${tag}`, trimFrontBackGeo, matMetal);
    lip.position.set(0, L.hingeY - 0.010 * S, sz * (L.caseD * 0.5 + 0.004 * S));
    animGroup.add(lip);
  }
  trimFrontBackGeo.dispose();

  const trimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.caseD - 0.014 * S, 0.005 * S, 1, 2.8));
  const bumperSideGeo = makeRoundedBox(0.018 * S, L.baseH * 0.44, L.caseD * 0.62, 0.006 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sideLip = makeMesh(`case_rim_trim_${sTag}`, trimSideGeo, matMetal);
    sideLip.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.hingeY - 0.010 * S, 0);
    animGroup.add(sideLip);

    const bumper = makeMesh(`case_side_bumper_${sTag}`, bumperSideGeo, matRubber);
    bumper.position.set(sx * (L.caseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(bumper);
  }
  trimSideGeo.dispose();
  bumperSideGeo.dispose();

  // Front magnetic thumb clasp & core_pivot LED indicator
  const claspPts = [
    [-0.088 * S, 0.036 * S], [0.088 * S, 0.036 * S],
    [0.072 * S, -0.042 * S], [0, -0.056 * S], [-0.072 * S, -0.042 * S]
  ];
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const claspPlate = markNamedPart(makeMesh('case_front_clasp_plate', claspPlateGeo, matMetal));
  claspPlate.position.set(0, L.hingeY - 0.046 * S, L.caseD * 0.5 + 0.008 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.026 * S, 0.020 * S, 0.008 * S, 2, 2.6));
  const claspBtn = makeMesh('case_clasp_button', claspBtnGeo, matRubber);
  claspBtn.position.set(0, L.hingeY - 0.042 * S, L.caseD * 0.5 + 0.020 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY - 0.042 * S, L.caseD * 0.5 + 0.031 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));
  const ledGeo = makeRoundedBox(0.038 * S, 0.010 * S, 0.008 * S, 0.004 * S, 2, 2.4);
  corePivot.add(makeMesh('case_status_led', ledGeo, matGlow, false));
  ledGeo.dispose();

  // Rear barrel hinges & debossed spec plate (back_34 detail)
  const rHinge = 0.018 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.14 * S, 12);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`case_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matMetal);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(sx * (L.caseW * 0.28), L.hingeY, L.hingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.6));
  const rearPlate = markNamedPart(makeMesh('case_rear_spec_plate', rearPlateGeo, matMetal));
  rearPlate.position.set(0, L.footH + L.baseH * 0.48, L.hingeZ - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_case_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RX OPTICAL CASE · 52-18-145', w * 0.5, h * 0.5, w - 48);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('case_rear_spec_decal', rearPlate, matRearDecal, [0.24 * S, 0.052 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Optional Interior: Prescription Glasses + Folded Microfiber Cloth ---
  if (hasGlassesInside) {
    const glassesGroup = makeGroup('interior_eyewear_group');
    const gY = L.cavityFloorY + 0.062 * S;
    glassesGroup.position.set(0, gY, 0.036 * S);
    glassesGroup.rotation.set(-0.18, (rand() - 0.5) * 0.05, 0);
    animGroup.add(glassesGroup);

    // Folded microfiber lens cleaning cloth tucked neatly on the left side
    const clothGeo = makeSubdividedSheet(0.22 * S, 0.21 * S, 0.012 * S, {
      segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.0,
      curveZ: 0.014 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: true
    });
    const clothMesh = markNamedPart(makeMesh('interior_lens_cloth', clothGeo, matCloth));
    clothMesh.rotation.set(-Math.PI / 2, 0.16, 0);
    clothMesh.position.set(-L.caseW * 0.26, L.cavityFloorY + 0.028 * S, -0.02 * S);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    // Sculpted prescription eyewear frame (rounded rectangular rims with clean beveled holes)
    const rimW = Math.min(0.24 * S, L.caseW * 0.235);
    const rimH = 0.135 * S;
    const rimThick = 0.022 * S;
    const outerRimPts = [
      [-rimW * 0.5, rimH * 0.48], [rimW * 0.5, rimH * 0.48],
      [rimW * 0.46, -rimH * 0.48], [-rimW * 0.46, -rimH * 0.48]
    ];
    const holeRimPts = [
      [-(rimW * 0.5 - rimThick), rimH * 0.48 - rimThick],
      [-(rimW * 0.46 - rimThick), -(rimH * 0.48 - rimThick)],
      [(rimW * 0.46 - rimThick), -(rimH * 0.48 - rimThick)],
      [(rimW * 0.5 - rimThick), rimH * 0.48 - rimThick]
    ];
    const rimGeo = makeBeveledExtrude(outerRimPts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [holeRimPts]
    });
    const lensPts = [
      [-(rimW * 0.5 - rimThick * 0.78), rimH * 0.48 - rimThick * 0.78],
      [(rimW * 0.5 - rimThick * 0.78), rimH * 0.48 - rimThick * 0.78],
      [(rimW * 0.46 - rimThick * 0.78), -(rimH * 0.48 - rimThick * 0.78)],
      [-(rimW * 0.46 - rimThick * 0.78), -(rimH * 0.48 - rimThick * 0.78)]
    ];
    const lensGeo = makeBeveledExtrude(lensPts, 0.007 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    });

    const eyeOffsetX = rimW * 0.62;
    const hingePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.024 * S, 8);
    const padGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.010 * S, 0.004 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const rimMesh = markNamedPart(makeMesh(`glasses_rim_${sTag}`, rimGeo, matFrame));
      rimMesh.position.set(sx * eyeOffsetX, 0, 0);
      glassesGroup.add(rimMesh);

      const lensMesh = makeMesh(`glasses_lens_${sTag}`, lensGeo, matLens, false);
      lensMesh.position.set(sx * eyeOffsetX, 0, 0);
      glassesGroup.add(lensMesh);

      const hingePin = makeMesh(`glasses_hinge_${sTag}`, hingePinGeo, matMetal);
      hingePin.position.set(sx * (eyeOffsetX + rimW * 0.5 + 0.006 * S), rimH * 0.24, -0.010 * S);
      glassesGroup.add(hingePin);

      const nosePad = makeMesh(`glasses_nose_pad_${sTag}`, padGeo, matMetal);
      nosePad.position.set(sx * (eyeOffsetX - rimW * 0.42), -rimH * 0.08, -0.018 * S);
      nosePad.rotation.y = sx * 0.42;
      glassesGroup.add(nosePad);
    }
    rimGeo.dispose();
    lensGeo.dispose();
    hingePinGeo.dispose();
    padGeo.dispose();

    const bridgePts = [
      [-(eyeOffsetX - rimW * 0.44), rimH * 0.14, 0],
      [0, rimH * 0.24, 0.008 * S],
      [(eyeOffsetX - rimW * 0.44), rimH * 0.14, 0]
    ];
    const bridgeGeo = makeTaperedTube(bridgePts, [0.011 * S, 0.012 * S, 0.011 * S], 10, 8, {
      profile: 'strap', widthHint: [0, 0, 1]
    });
    glassesGroup.add(makeMesh('glasses_nose_bridge', bridgeGeo, matMetal));
    bridgeGeo.dispose();

    // Folded temple arms staggered cleanly in Y so they never intersect
    const templeSpanX = eyeOffsetX + rimW * 0.5;
    for (const [sx, yShift, zShift] of [[1, 0.018 * S, -0.056 * S], [-1, -0.014 * S, -0.088 * S]]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const templePts = [
        [sx * templeSpanX, rimH * 0.24, -0.012 * S],
        [sx * (templeSpanX - 0.02 * S), rimH * 0.22 + yShift * 0.5, zShift * 0.55],
        [sx * (templeSpanX * 0.25), rimH * 0.20 + yShift, zShift],
        [-sx * (templeSpanX * 0.58), rimH * 0.16 + yShift, zShift - 0.014 * S],
        [-sx * (templeSpanX * 0.74), rimH * 0.06 + yShift, zShift - 0.032 * S]
      ];
      const templeGeo = makeTaperedTube(templePts, [0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S, 0.009 * S], 14, 8, {
        profile: 'strap', widthHint: [0, 1, 0]
      });
      glassesGroup.add(makeMesh(`glasses_temple_${sTag}`, templeGeo, matFrame));
      templeGeo.dispose();
    }
  }

  // --- Articulated Upper Clamshell Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.caseW, L.caseW * 0.96, L.lidH, L.caseD, L.caseD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('case_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLinerGeo = makeRoundedBox(L.caseW * 0.84, 0.014 * S, L.caseD * 0.72, 0.005 * S, 2, L.smooth);
  const lidLiner = makeMesh('case_lid_velvet_liner', lidLinerGeo, matVelvet);
  lidLiner.position.set(0, L.lidH + L.lidArchH * 0.52, L.caseD * 0.5);
  lidOffset.add(lidLiner);
  lidLinerGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S, L.caseD + 0.016 * S, L.caseD * 0.94 + 0.016 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`case_lid_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
    rib.position.set(sx * (L.caseW * 0.30), L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const emblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.018 * S, 0.11 * S, 0.006 * S, 2, 2.6));
  const emblemMesh = markNamedPart(makeMesh('case_lid_emblem', emblemGeo, matMetal));
  emblemMesh.position.set(0, L.lidH + L.lidArchH + 0.004 * S, L.caseD * 0.5);
  lidOffset.add(emblemMesh);
  emblemGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_lid_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTICAL STUDIO · RX', w * 0.5, h * 0.5, w - 44);
  }, { width: 512, height: 180, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('case_lid_emblem_decal', emblemMesh, matEmblemDecal, [0.26 * S, 0.088 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.030 * S, 0.020 * S, 0.006 * S, 2, 2.6));
  const striker = makeMesh('case_lid_clasp_striker', strikerGeo, matMetal);
  striker.position.set(0, 0.016 * S, L.caseD + 0.008 * S);
  lidOffset.add(striker);
  strikerGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const leaf = makeMesh(`case_lid_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matMetal);
    leaf.position.set(sx * (L.caseW * 0.28), 0.014 * S, 0.012 * S);
    lidOffset.add(leaf);
  }
  hingeLeafGeo.dispose();

  // --- Sockets & Analytical Collider ---
  addSocket('label_anchor', animGroup, [0, L.hingeY + L.lidH + L.lidArchH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.012 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_glasses_case_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}