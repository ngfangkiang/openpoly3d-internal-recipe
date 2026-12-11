// Asset: spray_mop_microfiber | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade microfiber spray mop with swivel head, translucent refillable bottle, and articulated trigger.

export const meta = {
  id: 'spray_mop_microfiber',
  name: 'Microfiber Spray Mop',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'cleaning_tool', 'customizable_colorway'],
  sceneTags: ['home', 'cleaning', 'mop', 'microfiber', 'spray', 'ecommerce', 'product', 'appliance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the handle for e-commerce product tags or pricing badges',
    spray_nozzle_fx: 'Front atomizing nozzle tip for water mist spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_teal',
      options: ['nordic_teal', 'coral_studio', 'slate_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.04
    },
    hasExtraPadAndScraper: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Nordic Teal Pro Mop',
      values: { colorway: 'nordic_teal', accentColor: '', padWidth: 0.42, hasExtraPadAndScraper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coral Lite',
      values: { colorway: 'coral_studio', accentColor: '', padWidth: 0.34, hasExtraPadAndScraper: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Slate Commercial',
      values: { colorway: 'slate_pro', accentColor: '', padWidth: 0.50, hasExtraPadAndScraper: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Smart-LED Mode',
      values: { colorway: 'slate_pro', accentColor: '#00E5FF', padWidth: 0.42, hasExtraPadAndScraper: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Coral',
      values: { colorway: 'coral_studio', accentColor: '#FF9E2C', padWidth: 0.46, hasExtraPadAndScraper: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cordless_stick_vacuum',
    'collapsible_mop_bucket',
    'refill_cleaning_bottle',
    'wall_mount_broom_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_teal', 'coral_studio', 'slate_pro'], 'nordic_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.34, 0.50, 0.42);
  const hasExtraPadAndScraper = options.hasExtraPadAndScraper !== undefined ? Boolean(options.hasExtraPadAndScraper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasExtraPadAndScraper, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nordic_teal: {
      body: '#EEF2F5',
      accent: '#2AA89B',
      pad: '#39B8AA',
      padTrim: '#1F7A72',
      pole: '#C6D0DA',
      grip: '#2E343D',
      liquid: '#4DD9E8',
      led: '#00E5FF'
    },
    coral_studio: {
      body: '#F5EFE6',
      accent: '#E05A52',
      pad: '#E8746C',
      padTrim: '#A93C36',
      pole: '#D2C9BC',
      grip: '#3A322E',
      liquid: '#FFB347',
      led: '#FF9E2C'
    },
    slate_pro: {
      body: '#464E59',
      accent: '#2F6FD6',
      pad: '#3B7DE8',
      padTrim: '#1E4C99',
      pole: '#8E99A8',
      grip: '#23272F',
      liquid: '#38B6FF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_teal;
  const ledHex = resolveHex(accentColor, pal.led);
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const padW = padWidth * S;
  const padH = 0.022 * S;
  const padD = 0.148 * S;
  const plateW = padW - 0.032 * S;
  const plateH = 0.022 * S;
  const plateD = padD - 0.026 * S;
  const headPivotY = padH + plateH + 0.020 * S;
  const rPole = 0.013 * S;
  const poleBotY = headPivotY + 0.022 * S;
  const poleMidY = 0.68 * S;
  const poleTopY = 1.07 * S;
  const nozzleY = 0.145 * S;
  const nozzleZ = 0.038 * S;
  const bottleBotY = 0.235 * S;
  const bottleH = 0.245 * S;
  const bottleZ = 0.056 * S;
  const rBottle = 0.036 * S;
  const totalH = 1.28 * S;
  const triggerPivotY = 1.155 * S;
  const triggerPivotZ = 0.022 * S;

  const L = strictLayout({
    S, padW, padH, padD, plateW, plateH, plateD, headPivotY,
    rPole, poleBotY, poleMidY, poleTopY, nozzleY, nozzleZ,
    bottleBotY, bottleH, bottleZ, rBottle, totalH, triggerPivotY, triggerPivotZ,
    smooth: roleProfile.smoothness || 2.55
  });

  const matBody = makeMat('mat_mop_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matAccent = makeMat('mat_mop_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matPole = makeMat('mat_mop_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_mop_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_mop_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMicrofiber = makeMat('mat_mop_microfiber', 'cloth_accent', {
    color: pal.pad, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPadTrim = makeMat('mat_mop_pad_trim', 'cloth_accent', {
    color: pal.padTrim, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottleGlass = makeMat('mat_mop_bottle_glass', 'glass_clear', {
    color: '#E6F5FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_mop_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.14, metalness: 0.05,
    emissive: liquidHex, emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.06,
    nightEmissive: liquidHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_mop_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_teal;
    const lHex = rHex(applied.accentColor, p.led);
    const liqHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_mop_body) matByName.mat_mop_body.color.set(p.body);
    if (matByName.mat_mop_accent) matByName.mat_mop_accent.color.set(p.accent);
    if (matByName.mat_mop_pole) matByName.mat_mop_pole.color.set(p.pole);
    if (matByName.mat_mop_grip) matByName.mat_mop_grip.color.set(p.grip);
    if (matByName.mat_mop_microfiber) matByName.mat_mop_microfiber.color.set(p.pad);
    if (matByName.mat_mop_pad_trim) matByName.mat_mop_pad_trim.color.set(p.padTrim);
    if (matByName.mat_mop_liquid) {
      matByName.mat_mop_liquid.color.set(liqHex);
      setDayEmissive(matByName.mat_mop_liquid, liqHex, 0.06);
      setNightEmissive(matByName.mat_mop_liquid, liqHex, 0.45);
    }
    if (matByName.mat_mop_led) {
      matByName.mat_mop_led.color.set(lHex);
      setDayEmissive(matByName.mat_mop_led, lHex, 0.22);
      setNightEmissive(matByName.mat_mop_led, lHex, 1.55);
    }
  });

  // 1. Articulated Swivel Mop Head & Plush Microfiber Pad
  const headPivot = markNamedPart(mountPivotAtLocal('mop_head_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'swivel_head',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-65, 65], z: [-45, 45] }
  }));

  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.011 * S, 2, 2.3);
  const padMesh = markNamedPart(makeMesh('mop_microfiber_pad', padGeo, matMicrofiber));
  padMesh.position.set(0, L.padH * 0.5 - L.headPivotY, 0);
  headPivot.add(padMesh);
  padGeo.dispose();

  const scrubStripGeo = makeRoundedBox(L.padW * 0.88, 0.008 * S, 0.015 * S, 0.003 * S, 1, 2.2);
  for (const [idx, rz] of [-0.044, -0.022, 0.0, 0.022, 0.044].entries()) {
    const strip = makeMesh(`mop_pad_scrub_strip_${idx + 1}`, scrubStripGeo, matPadTrim);
    strip.position.set(0, L.padH - 0.002 * S - L.headPivotY, rz * S);
    headPivot.add(strip);
  }
  scrubStripGeo.dispose();

  const tabGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tab = makeMesh(`mop_pad_velcro_tab_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tabGeo, matPadTrim);
      tab.position.set(sx * (L.plateW * 0.44), L.padH + 0.005 * S - L.headPivotY, sz * (L.plateD * 0.46));
      headPivot.add(tab);
    }
  }
  tabGeo.dispose();

  const plateGeo = makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.009 * S, 2, L.smooth);
  const plateMesh = markNamedPart(makeMesh('mop_head_plate', plateGeo, matBody));
  plateMesh.position.set(0, L.padH + L.plateH * 0.5 - 0.004 * S - L.headPivotY, 0);
  headPivot.add(plateMesh);
  plateGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.82, 0.012 * S, L.plateD * 0.64, 0.005 * S, 2, L.smooth));
  const deckMesh = makeMesh('mop_head_deck', deckGeo, matAccent);
  deckMesh.position.set(0, L.padH + L.plateH - 0.001 * S - L.headPivotY, 0);
  headPivot.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = makeRoundedBox(L.plateW * 0.94, 0.014 * S, 0.016 * S, 0.006 * S, 2, 2.4);
  for (const [bTag, bz] of [['front', L.plateD * 0.5 + 0.002 * S], ['rear', -L.plateD * 0.5 - 0.002 * S]]) {
    const bumper = makeMesh(`mop_head_bumper_${bTag}`, bumperGeo, matGrip);
    bumper.position.set(0, L.padH + L.plateH * 0.52 - 0.004 * S - L.headPivotY, bz);
    headPivot.add(bumper);
  }
  bumperGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.plateD * 0.54, 0.003 * S, 1, 2.4);
  for (const [rIdx, rx] of [-0.34, -0.18, 0.18, 0.34].entries()) {
    const rib = makeMesh(`mop_head_top_rib_${rIdx + 1}`, ribGeo, matBody);
    rib.position.set(rx * L.plateW, L.padH + L.plateH + 0.004 * S - L.headPivotY, 0);
    headPivot.add(rib);
  }
  ribGeo.dispose();

  if (hasExtraPadAndScraper) {
    const sqHolderGeo = makeRoundedBox(L.plateW * 0.86, 0.014 * S, 0.020 * S, 0.005 * S, 2, L.smooth);
    const sqHolder = markNamedPart(makeMesh('mop_rear_squeegee_holder', sqHolderGeo, matAccent));
    sqHolder.position.set(0, L.padH + L.plateH * 0.72 - L.headPivotY, -L.plateD * 0.5 - 0.012 * S);
    headPivot.add(sqHolder);
    sqHolderGeo.dispose();

    const sqBladeGeo = makeBeveledExtrude(
      [[-0.008 * S, 0.012 * S], [0.008 * S, 0.012 * S], [0.003 * S, -0.022 * S], [-0.003 * S, -0.022 * S]],
      L.plateW * 0.82, 0.002 * S, { axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1 }
    );
    const sqBlade = makeMesh('mop_rear_squeegee_blade', sqBladeGeo, matGrip);
    sqBlade.position.set(0, L.padH + L.plateH * 0.36 - L.headPivotY, -L.plateD * 0.5 - 0.020 * S);
    sqBlade.rotation.x = 0.24;
    headPivot.add(sqBlade);
    sqBladeGeo.dispose();
  }

  const yokeBaseGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, L.smooth);
  const yokeBase = makeMesh('mop_swivel_base', yokeBaseGeo, matBody);
  yokeBase.position.set(0, -0.014 * S, 0);
  headPivot.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.036 * S, 0.005 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`mop_swivel_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matAccent);
    cheek.position.set(sx * 0.026 * S, 0.004 * S, 0);
    headPivot.add(cheek);
  }
  cheekGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.066 * S, 10);
  const swivelPin = makeMesh('mop_swivel_pin', pinGeo, matSteel);
  swivelPin.rotation.z = Math.PI * 0.5;
  swivelPin.position.set(0, 0.004 * S, 0);
  headPivot.add(swivelPin);
  pinGeo.dispose();

  // 2. Lower Spray Nozzle Module & Telescopic Aluminum Shaft
  const knuckleBall = makeMesh('mop_swivel_knuckle', new THREE.SphereGeometry(0.020 * S, 12, 10), matGrip);
  knuckleBall.position.set(0, L.headPivotY + 0.004 * S, 0);
  animGroup.add(knuckleBall);

  const nozzleHousingGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, L.smooth);
  const nozzleHousing = markNamedPart(makeMesh('mop_nozzle_housing', nozzleHousingGeo, matBody));
  nozzleHousing.position.set(0, L.nozzleY, 0.012 * S);
  animGroup.add(nozzleHousing);
  nozzleHousingGeo.dispose();

  const nozzleRecessGeo = makeRecessedPanel(0.034 * S, 0.034 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
  const nozzleRecess = makeMesh('mop_nozzle_bezel', nozzleRecessGeo, matGrip);
  nozzleRecess.position.set(0, L.nozzleY - 0.012 * S, L.nozzleZ + 0.004 * S);
  animGroup.add(nozzleRecess);
  nozzleRecessGeo.dispose();

  const nozzleTipGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.009 * S, 0.014 * S], [0.005 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const nozzleTip = markNamedPart(makeMesh('mop_spray_nozzle', nozzleTipGeo, matSteel));
  nozzleTip.rotation.x = Math.PI * 0.5;
  nozzleTip.position.set(0, L.nozzleY - 0.012 * S, L.nozzleZ + 0.006 * S);
  animGroup.add(nozzleTip);
  nozzleTipGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.028 * S, 0.007 * S, 0.010 * S, 0.0025 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('mop_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.nozzleY + 0.028 * S, L.nozzleZ + 0.008 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, L.poleBotY], [L.rPole, L.poleBotY], [L.rPole, L.poleMidY], [0, L.poleMidY]
  ], 16);
  const lowerPole = markNamedPart(makeMesh('mop_pole_lower', lowerPoleGeo, matPole));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const upperPoleGeo = makeLatheProfile([
    [0, L.poleMidY - 0.010 * S], [L.rPole * 0.94, L.poleMidY - 0.010 * S], [L.rPole * 0.94, L.poleTopY], [0, L.poleTopY]
  ], 16);
  const upperPole = markNamedPart(makeMesh('mop_pole_upper', upperPoleGeo, matPole));
  animGroup.add(upperPole);
  upperPoleGeo.dispose();

  const couplerGeo = makeLatheProfile([
    [0, L.poleMidY - 0.036 * S], [L.rPole * 1.45, L.poleMidY - 0.036 * S],
    [L.rPole * 1.62, L.poleMidY - 0.024 * S], [L.rPole * 1.62, L.poleMidY + 0.024 * S],
    [L.rPole * 1.40, L.poleMidY + 0.036 * S], [0, L.poleMidY + 0.036 * S]
  ], 16);
  const coupler = markNamedPart(makeMesh('mop_pole_coupler', couplerGeo, matAccent));
  animGroup.add(coupler);
  couplerGeo.dispose();

  const lockBtnGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const lockBtn = makeMesh('mop_coupler_release_btn', lockBtnGeo, matGrip);
  lockBtn.position.set(0, L.poleMidY, -L.rPole * 1.52);
  animGroup.add(lockBtn);
  lockBtnGeo.dispose();

  if (hasExtraPadAndScraper) {
    const combClipGeo = makeRoundedBox(0.038 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, L.smooth);
    const combClip = markNamedPart(makeMesh('mop_comb_clip', combClipGeo, matBody));
    combClip.position.set(0, L.poleMidY - 0.14 * S, -0.018 * S);
    animGroup.add(combClip);
    combClipGeo.dispose();

    const combBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.014 * S, 0.005 * S, 2, L.smooth));
    const combBody = makeMesh('mop_comb_scraper_body', combBodyGeo, matAccent);
    combBody.position.set(0, L.poleMidY - 0.14 * S, -0.038 * S);
    animGroup.add(combBody);
    combBodyGeo.dispose();

    const toothGeo = makeRoundedBox(0.008 * S, 0.024 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (const [tIdx, tx] of [-0.020, 0.0, 0.020].entries()) {
      const tooth = makeMesh(`mop_comb_tooth_${tIdx + 1}`, toothGeo, matGrip);
      tooth.position.set(tx * S, L.poleMidY - 0.200 * S, -0.038 * S);
      animGroup.add(tooth);
    }
    toothGeo.dispose();
  }

  // 3. Refillable Translucent Water Bottle & Docking Cradle
  const cradleGeo = makeRoundedBox(0.068 * S, 0.046 * S, 0.088 * S, 0.012 * S, 2, L.smooth);
  const cradle = markNamedPart(makeMesh('mop_bottle_cradle', cradleGeo, matAccent));
  cradle.position.set(0, L.bottleBotY - 0.012 * S, L.bottleZ * 0.62);
  animGroup.add(cradle);
  cradleGeo.dispose();

  makeStrutBetween('mop_cradle_gusset', [0, L.nozzleY + 0.036 * S, 0.008 * S], [0, L.bottleBotY - 0.016 * S, L.bottleZ * 0.85], [0.012 * S, 0.010 * S], matBody, {
    embed: 0.012 * S, radialSeg: 10, parent: animGroup
  });

  const strapPts = [];
  for (let i = 0; i <= 12; i++) {
    const ang = -Math.PI * 0.68 + (i / 12) * Math.PI * 1.36;
    strapPts.push([Math.sin(ang) * (L.rBottle + 0.004 * S), L.bottleBotY + L.bottleH * 0.56, L.bottleZ + Math.cos(ang) * (L.rBottle + 0.004 * S)]);
  }
  const bottleStrapGeo = makeTaperedTube(strapPts, 0.0075 * S, 16, 8, { profile: 'strap', aspect: 2.2, widthHint: [0, 1, 0] });
  const bottleStrap = makeMesh('mop_bottle_retainer_clip', bottleStrapGeo, matGrip);
  animGroup.add(bottleStrap);
  bottleStrapGeo.dispose();

  const clipBridgeGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.042 * S, 0.007 * S, 2, L.smooth);
  const clipBridge = makeMesh('mop_bottle_clip_bridge', clipBridgeGeo, matBody);
  clipBridge.position.set(0, L.bottleBotY + L.bottleH * 0.56, L.bottleZ * 0.42);
  animGroup.add(clipBridge);
  clipBridgeGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.62, 0],
    [L.rBottle * 0.96, 0.018 * S],
    [L.rBottle, L.bottleH * 0.25],
    [L.rBottle * 0.92, L.bottleH * 0.55],
    [L.rBottle * 0.98, L.bottleH * 0.78],
    [L.rBottle * 0.72, L.bottleH * 0.92],
    [L.rBottle * 0.46, L.bottleH],
    [0, L.bottleH]
  ], 20);
  const bottleMesh = markNamedPart(makeMesh('mop_water_bottle', bottleGeo, matBottleGlass, false));
  bottleMesh.position.set(0, L.bottleBotY, L.bottleZ);
  bottleMesh.renderOrder = 3;
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const liquidH = L.bottleH * 0.70;
  const liquidGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBottle * 0.56, 0.008 * S],
    [L.rBottle * 0.84, 0.024 * S],
    [L.rBottle * 0.86, L.bottleH * 0.26],
    [L.rBottle * 0.79, L.bottleH * 0.55],
    [L.rBottle * 0.82, liquidH],
    [0, liquidH]
  ], 18);
  const liquidMesh = markNamedPart(makeMesh('mop_cleaning_liquid', liquidGeo, matLiquid, false));
  liquidMesh.position.set(0, L.bottleBotY, L.bottleZ);
  liquidMesh.renderOrder = 1;
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.54, 0], [L.rBottle * 0.56, 0.012 * S],
    [L.rBottle * 0.52, 0.028 * S], [L.rBottle * 0.44, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const bottleCap = markNamedPart(makeMesh('mop_bottle_cap', capGeo, matAccent));
  bottleCap.position.set(0, L.bottleBotY + L.bottleH - 0.004 * S, L.bottleZ);
  animGroup.add(bottleCap);
  capGeo.dispose();

  const matBottleLabel = makeCanvasDecal('mat_mop_bottle_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MICRO-MIST', w * 0.5, h * 0.16, w - 32);

    ctx2d.strokeStyle = '#3A4654';
    ctx2d.lineWidth = 4;
    ctx2d.fillStyle = '#2E3742';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = [['400 mL', 0.36], ['250 mL', 0.58], ['100 mL', 0.80]];
    for (const [txt, yFrac] of marks) {
      const yy = h * yFrac;
      ctx2d.beginPath();
      ctx2d.moveTo(28, yy);
      ctx2d.lineTo(96, yy);
      ctx2d.stroke();
      ctx2d.fillText(txt, 112, yy + 8, w - 140);
    }
  }, { width: 256, height: 320, roughness: 0.32, metalness: 0.05 });

  mountSurfaceDecal('mop_bottle_label', bottleMesh, matBottleLabel, [0.048 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0035 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Ergonomic Curved Top Handle & Articulated Squeeze Trigger
  const handleCollarGeo = makeLatheProfile([
    [0, L.poleTopY - 0.015 * S], [L.rPole * 1.38, L.poleTopY - 0.015 * S],
    [L.rPole * 1.55, L.poleTopY + 0.018 * S], [L.rPole * 1.48, L.poleTopY + 0.036 * S],
    [0, L.poleTopY + 0.036 * S]
  ], 16);
  const handleCollar = markNamedPart(makeMesh('mop_handle_collar', handleCollarGeo, matAccent));
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const gripPts = [
    [0, L.poleTopY + 0.022 * S, 0],
    [0, L.poleTopY + 0.085 * S, 0.008 * S],
    [0, L.poleTopY + 0.145 * S, 0.026 * S],
    [0, L.poleTopY + 0.188 * S, 0.044 * S],
    [0, L.totalH - 0.010 * S, 0.052 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.018 * S, 0.021 * S, 0.022 * S, 0.019 * S, 0.015 * S], 18, 12, {
    capEnds: true
  });
  const handleGrip = markNamedPart(makeMesh('mop_handle_grip', gripGeo, matGrip));
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const spinePts = [
    [0, L.poleTopY + 0.045 * S, -0.010 * S],
    [0, L.poleTopY + 0.110 * S, -0.002 * S],
    [0, L.poleTopY + 0.172 * S, 0.022 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.009 * S, 0.011 * S, 0.008 * S], 12, 8, { capEnds: true });
  const handleSpine = makeMesh('mop_handle_back_spine', spineGeo, matBody);
  animGroup.add(handleSpine);
  spineGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
  const hangLoop = markNamedPart(makeMesh('mop_hang_loop', hangLoopGeo, matSteel));
  hangLoop.position.set(0, L.totalH + 0.006 * S, 0.054 * S);
  hangLoop.rotation.y = Math.PI * 0.5;
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
    role: 'spray_trigger',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 0] }
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_rest_offset', { rot: [0.06, 0, 0] });

  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0.0, 0.012 * S],
      [0.036 * S, -0.004 * S],
      [0.032 * S, -0.072 * S],
      [0.018 * S, -0.088 * S],
      [0.008 * S, -0.078 * S],
      [0.014 * S, -0.018 * S],
      [-0.004 * S, -0.006 * S]
    ],
    0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  const triggerMesh = markNamedPart(makeMesh('mop_spray_trigger', triggerGeo, matAccent));
  triggerMesh.position.set(0, 0, 0.004 * S);
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  const trigPinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.036 * S, 8);
  const trigPin = makeMesh('mop_trigger_pin', trigPinGeo, matSteel);
  trigPin.rotation.z = Math.PI * 0.5;
  triggerPivot.add(trigPin);
  trigPinGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.totalH + 0.12 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('spray_nozzle_fx', animGroup, [0, L.nozzleY - 0.012 * S, L.nozzleZ + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });

  addAutoCollider([padMesh, plateMesh], {
    name: 'col_mop_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerPole, upperPole, bottleMesh, handleGrip], {
    name: 'col_mop_shaft',
    type: 'capsule',
    axis: 'y',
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