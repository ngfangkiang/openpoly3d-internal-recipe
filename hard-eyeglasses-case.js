// Asset: hard_eyeglasses_case | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Clamshell hardshell eyewear case with articulated spring barrel hinge, velvet cradle, and optional folded eyeglasses.
// Rig: handheld_showcase + autonomous lid_pivot (zeroed rest pose, hollow vaulted lid, day/night LED accent).

export const meta = {
  id: 'hard_eyeglasses_case',
  name: 'Hard Eyeglasses Case',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'customizable_colorway'],
  sceneTags: ['eyeglasses', 'case', 'product', 'accessory', 'clamshell', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout anchor centered above the eyewear case',
    interior_socket: 'Velvet-lined interior cavity for eyeglasses, sunglasses, or small accessories',
    top_stack: 'Top crown of the hinged clamshell lid for stacking small items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_leather',
      options: ['obsidian_leather', 'cognac_saddle', 'cobalt_carbon']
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
      step: 0.04
    },
    hasEyeglasses: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Leather Open',
      values: { colorway: 'obsidian_leather', accentColor: '', caseWidth: 1.04, hasEyeglasses: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Case',
      values: { colorway: 'cobalt_carbon', accentColor: '', caseWidth: 0.86, hasEyeglasses: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cognac Showcase',
      values: { colorway: 'cognac_saddle', accentColor: '', caseWidth: 1.24, hasEyeglasses: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night UV-Sanitizer Mode',
      values: { colorway: 'obsidian_leather', accentColor: '#00E5FF', caseWidth: 1.08, hasEyeglasses: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Travel Shell',
      values: { colorway: 'cognac_saddle', accentColor: '#FF9E2C', caseWidth: 1.16, hasEyeglasses: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_reading_glasses',
    'lens_cleaning_spray_bottle',
    'acrylic_eyewear_display_stand',
    'microfiber_optical_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_leather', 'cognac_saddle', 'cobalt_carbon'], 'obsidian_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.86, 1.24, 1.04);
  const hasEyeglasses = options.hasEyeglasses !== undefined ? Boolean(options.hasEyeglasses) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasEyeglasses, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    obsidian_leather: {
      shell: '#2B3038', trim: '#B8C4D0', velvet: '#6E2C3E', rubber: '#1F2329',
      cloth: '#DCE4EE', frame: '#323842', lens: '#8FD3F4', glow: '#00E5FF',
      shellMicro: 'leather', shellRough: 0.72, shellClearcoat: 0.0
    },
    cognac_saddle: {
      shell: '#8C5230', trim: '#D4A24C', velvet: '#E6DAC4', rubber: '#3A281E',
      cloth: '#FFF6E5', frame: '#4A301F', lens: '#A8D8EA', glow: '#FF9E2C',
      shellMicro: 'leather', shellRough: 0.70, shellClearcoat: 0.0
    },
    cobalt_carbon: {
      shell: '#29528A', trim: '#525C6A', velvet: '#4A5462', rubber: '#1D222A',
      cloth: '#CFE2F3', frame: '#232830', lens: '#8FD3F4', glow: '#00E5FF',
      shellMicro: 'carbon_weave', shellRough: 0.44, shellClearcoat: 0.55
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_leather;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const caseW = caseWidth * S;
  const caseD = 0.46 * S;
  const footH = 0.022 * S;
  const baseH = 0.19 * S;
  const lidH = 0.095 * S;
  const archH = 0.085 * S;
  const wallT = 0.036 * S;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const cavityFloorY = footH + baseH * 0.22;
  const hingeY = footH + baseH;
  const hingeZ = -caseD * 0.5;
  const rBarrel = 0.020 * S;
  const rPin = 0.008 * S;
  const glassesW = Math.min(innerW * 0.80, 0.74 * S);

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, archH, wallT,
    innerW, innerD, cavityFloorY, hingeY, hingeZ,
    rBarrel, rPin, glassesW
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: pal.shellRough, metalness: 0.04,
    microKind: pal.shellMicro, hdrClearcoat: pal.shellClearcoat
  });
  const matTrim = makeMat('mat_case_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_cleaning_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_glasses_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.60
  });
  const matLens = makeMat('mat_glasses_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_case_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_leather;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_cleaning_cloth) matByName.mat_cleaning_cloth.color.set(p.cloth);
    if (matByName.mat_glasses_frame) matByName.mat_glasses_frame.color.set(p.frame);
    if (matByName.mat_glasses_lens) matByName.mat_glasses_lens.color.set(p.lens);
    if (matByName.mat_case_glow) {
      matByName.mat_case_glow.color.set(gHex);
      setDayEmissive(matByName.mat_case_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_case_glow, gHex, 1.45);
    }
  });

  // --- Primary Lower Clamshell & Anti-Slip Feet ---
  const lowerShellGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.78, 0.020 * S, { upAxis: '+y' });
  const lowerShell = markNamedPart(makeMesh('case_lower_shell', lowerShellGeo, matShell));
  lowerShell.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(lowerShell);
  lowerShellGeo.dispose();

  const lowerRimGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.caseW + 0.014 * S, 0.022 * S, L.caseD + 0.014 * S, L.wallT + 0.004 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' })
  );
  const lowerRim = markNamedPart(makeMesh('case_lower_rim', lowerRimGeo, matTrim));
  lowerRim.position.set(0, L.hingeY - 0.011 * S, 0);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.075 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.36), (L.footH + 0.012 * S) * 0.5, sz * (L.caseD * 0.32));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Lower Corner Bumpers & Side Accent Piping ---
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.76, 0.056 * S, 0.014 * S, 2, 2.5));
  const stitchGeo = makeRoundedBox(0.016 * S, 0.014 * S, L.caseD * 0.62, 0.005 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`case_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.caseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.44, L.caseD * 0.5 - 0.018 * S);
    animGroup.add(bumper);

    const stitch = makeMesh(`case_side_trim_${sx > 0 ? 'l' : 'r'}`, stitchGeo, matTrim);
    stitch.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(stitch);
  }
  bumperGeo.dispose();
  stitchGeo.dispose();

  // --- Interior Velvet Floor Pad & Sculpted Nose-Bridge Cradle ---
  const velvetFloorH = 0.022 * S;
  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.012 * S, velvetFloorH, L.innerD - 0.012 * S, 0.008 * S, 2, 2.4);
  const velvetFloor = markNamedPart(makeMesh('case_velvet_floor', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + velvetFloorH * 0.5, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const cradleH = 0.044 * S;
  const cradleGeo = makeRoundedBox(0.11 * S, cradleH, 0.095 * S, 0.018 * S, 2, 2.3, 0.72);
  const noseCradle = markNamedPart(makeMesh('case_nose_cradle', cradleGeo, matVelvet));
  noseCradle.position.set(0, L.cavityFloorY + velvetFloorH + cradleH * 0.42, 0.035 * S);
  animGroup.add(noseCradle);
  cradleGeo.dispose();

  // --- Front Magnetic Clasp Housing, Push-Button & Localized LED Indicator ---
  const claspPts = [
    [-0.088 * S, 0.042 * S], [0.088 * S, 0.042 * S],
    [0.074 * S, -0.042 * S], [-0.074 * S, -0.042 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const claspHousing = markNamedPart(makeMesh('case_clasp_housing', claspGeo, matTrim));
  claspHousing.position.set(0, L.hingeY - 0.048 * S, L.caseD * 0.5 + 0.008 * S);
  animGroup.add(claspHousing);
  claspGeo.dispose();

  const claspBtnGeo = makeRoundedBox(0.092 * S, 0.030 * S, 0.018 * S, 0.007 * S, 2, 2.5);
  const claspBtn = makeMesh('case_clasp_button', claspBtnGeo, matRubber);
  claspBtn.position.set(0, L.hingeY - 0.044 * S, L.caseD * 0.5 + 0.022 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  const ledGeo = makeRoundedBox(0.064 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const statusLed = markNamedPart(makeMesh('case_status_led', ledGeo, matGlow, false));
  statusLed.position.set(0, L.hingeY - 0.070 * S, L.caseD * 0.5 + 0.021 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // --- Rear Spring-Loaded Barrel Hinge Assembly (Back-3/4 Polish) ---
  const barrelLen = L.caseW * 0.56;
  const barrelProfile = [
    [0, -barrelLen * 0.5],
    [L.rBarrel * 0.85, -barrelLen * 0.5],
    [L.rBarrel, -barrelLen * 0.46],
    [L.rBarrel, barrelLen * 0.46],
    [L.rBarrel * 0.85, barrelLen * 0.5],
    [0, barrelLen * 0.5]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 16));
  const hingeBarrel = markNamedPart(makeMesh('case_hinge_barrel', barrelGeo, matTrim));
  hingeBarrel.rotation.z = -Math.PI * 0.5;
  hingeBarrel.position.set(0, L.hingeY, L.hingeZ - 0.006 * S);
  animGroup.add(hingeBarrel);
  barrelGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.044 * S, 0.010 * S, 2, 2.5));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`case_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.position.set(sx * (barrelLen * 0.42), L.hingeY - 0.016 * S, L.hingeZ + 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`case_hinge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matRubber);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (barrelLen * 0.5 + 0.006 * S), L.hingeY, L.hingeZ - 0.006 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // --- Optional Interior Folded Eyeglasses & Microfiber Cleaning Cloth ---
  if (hasEyeglasses) {
    const clothGeo = makeSubdividedSheet(L.innerW * 0.34, L.innerD * 0.72, 0.008 * S, {
      segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.04,
      pleatAmp: 0.007 * S, pleatCount: 3, centered: true
    });
    const cleaningCloth = markNamedPart(makeMesh('case_cleaning_cloth', clothGeo, matCloth));
    cleaningCloth.rotation.x = -Math.PI * 0.5;
    cleaningCloth.rotation.z = 0.12;
    cleaningCloth.position.set(-L.innerW * 0.24, L.cavityFloorY + velvetFloorH + 0.012 * S, -0.01 * S);
    animGroup.add(cleaningCloth);
    clothGeo.dispose();

    const glassesY = L.cavityFloorY + velvetFloorH + 0.046 * S;
    const glassesZ = 0.045 * S;
    const lensHalfW = L.glassesW * 0.205;
    const lensHalfH = 0.052 * S;
    const rimT = 0.016 * S;
    const lensCenterOffsetX = lensHalfW + 0.036 * S;

    const outerRimPts = [
      [-(lensHalfW + rimT), (lensHalfH + rimT)],
      [(lensHalfW + rimT), (lensHalfH + rimT)],
      [(lensHalfW + rimT) * 0.92, -(lensHalfH + rimT)],
      [-(lensHalfW + rimT) * 0.92, -(lensHalfH + rimT)]
    ];
    const innerHolePts = [
      [-lensHalfW, lensHalfH],
      [lensHalfW, lensHalfH],
      [lensHalfW * 0.92, -lensHalfH],
      [-lensHalfW * 0.92, -lensHalfH]
    ];
    const rimGeo = makeBeveledExtrude(outerRimPts, 0.018 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2, holes: [innerHolePts]
    });
    const lensGeo = makeBeveledExtrude(innerHolePts, 0.007 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    });
    const endPieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rim = markNamedPart(makeMesh(`eyeglasses_rim_${sideTag}`, rimGeo, matFrame));
      rim.position.set(sx * lensCenterOffsetX, glassesY, glassesZ);
      animGroup.add(rim);

      const lens = makeMesh(`eyeglasses_lens_${sideTag}`, lensGeo, matLens, false);
      lens.position.set(sx * lensCenterOffsetX, glassesY, glassesZ);
      animGroup.add(lens);

      const endPiece = makeMesh(`eyeglasses_endpiece_${sideTag}`, endPieceGeo, matTrim);
      endPiece.position.set(sx * (lensCenterOffsetX + lensHalfW + rimT + 0.008 * S), glassesY + lensHalfH * 0.42, glassesZ - 0.004 * S);
      animGroup.add(endPiece);

      const templeStartX = sx * (lensCenterOffsetX + lensHalfW + rimT + 0.012 * S);
      const templeEndX = -sx * (lensCenterOffsetX * 0.72);
      const templeZ = glassesZ - (sx > 0 ? 0.056 * S : 0.088 * S);
      const templePts = [
        [templeStartX, glassesY + lensHalfH * 0.42, glassesZ - 0.008 * S],
        [templeStartX - sx * 0.02 * S, glassesY + lensHalfH * 0.36, templeZ],
        [templeEndX * 0.25, glassesY + lensHalfH * 0.26, templeZ - 0.008 * S],
        [templeEndX, glassesY - 0.006 * S, templeZ - 0.018 * S]
      ];
      const templeGeo = makeTaperedTube(templePts, [0.008 * S, 0.007 * S, 0.007 * S, 0.009 * S], 14, 8, {
        profile: 'strap', aspect: 0.55, capEnds: true
      });
      const temple = makeMesh(`eyeglasses_temple_${sideTag}`, templeGeo, matFrame);
      animGroup.add(temple);
      templeGeo.dispose();
    }
    rimGeo.dispose();
    lensGeo.dispose();
    endPieceGeo.dispose();

    const bridgePts = [
      [-0.042 * S, glassesY + 0.014 * S, glassesZ],
      [0, glassesY + 0.026 * S, glassesZ + 0.006 * S],
      [0.042 * S, glassesY + 0.014 * S, glassesZ]
    ];
    const bridgeGeo = makeTaperedTube(bridgePts, 0.008 * S, 10, 8, { capEnds: true });
    const bridge = markNamedPart(makeMesh('eyeglasses_bridge', bridgeGeo, matTrim));
    animGroup.add(bridge);
    bridgeGeo.dispose();
  }

  // --- Articulated Upper Clamshell Lid (Zeroed Rest Pose + Hollow Vaulted Cavity) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.caseW, L.caseW * 0.96, L.lidH, L.caseD, L.caseD * 0.94, L.archH, {
    hollow: true, wallThickness: L.wallT
  });
  const lidShell = markNamedPart(makeMesh('case_lid_shell', lidGeo, matShell));
  lidShell.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidShell);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(0.044 * S, 0.046 * S, L.lidH + 0.012 * S, L.caseD + 0.016 * S, L.caseD * 0.94 + 0.016 * S, L.archH + 0.010 * S, {
      hollow: true, wallThickness: 0.020 * S
    })
  );
  for (const [bIdx, bx] of [[1, -L.caseW * 0.34], [2, L.caseW * 0.34]]) {
    const band = makeMesh(`case_lid_band_${bIdx}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.5));
  const lidLip = markNamedPart(makeMesh('case_lid_lip', lidLipGeo, matTrim));
  lidLip.position.set(0, 0.010 * S, L.caseD + 0.008 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // --- Interior Lid Velvet Headboard + Gold Foil Optical Brand Decal ---
  const linerPlateGeo = makeRoundedBox(L.innerW * 0.72, 0.016 * S, L.innerD * 0.56, 0.006 * S, 2, 2.4);
  const linerPlate = makeMesh('case_lid_liner_plate', linerPlateGeo, matVelvet);
  linerPlate.position.set(0, L.lidH + L.archH - L.wallT - 0.012 * S, L.caseD * 0.5);
  lidOffset.add(linerPlate);
  linerPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_case_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTICA STUDIO', w * 0.5, h * 0.42, w - 64);
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('PRECISION EYEWEAR · EST. 1984', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 160, roughness: 0.30, metalness: 0.45 });

  mountSurfaceDecal('case_lid_brand_decal', linerPlate, matBrandDecal, [L.innerW * 0.58, L.innerD * 0.36], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Exterior Top Crown Metallic Emblem Plate + Top-Down Crest Decal ---
  const topBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.095 * S, 0.006 * S, 2, 2.5));
  const topBadge = markNamedPart(makeMesh('case_top_emblem_plate', topBadgeGeo, matTrim));
  topBadge.position.set(0, L.lidH + L.archH + 0.002 * S, L.caseD * 0.5);
  lidOffset.add(topBadge);
  topBadgeGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_case_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F5E6C8';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.5, 26, 0, Math.PI * 2);
    ctx2d.arc(w * 0.64, h * 0.5, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46, h * 0.48);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.36, w * 0.54, h * 0.48);
    ctx2d.stroke();
  }, { width: 256, height: 104, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('case_top_emblem_decal', topBadge, matTopEmblem, [0.20 * S, 0.072 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Sockets & Analytical Physics Collider ---
  addSocket('label_anchor', animGroup, [0, L.footH + L.baseH + L.lidH + L.archH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + velvetFloorH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_case_body',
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