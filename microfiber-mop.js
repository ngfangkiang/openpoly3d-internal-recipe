// Asset: microfiber_mop | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade ergonomic microfiber spray mop with swivel gimbal, plush chenille pad,
// optional translucent spray reservoir & trigger, and optional recessed floor storage dock.

export const meta = {
  id: 'microfiber_mop',
  name: 'Microfiber Mop',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['mop', 'microfiber', 'cleaning', 'household', 'product', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating product callout and UI specification label anchor',
    grip: 'Ergonomic upper handle grip for handheld tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_mint',
      options: ['nordic_mint', 'graphite_pro', 'coral_home']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasSprayTank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStorageDock: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Nordic Mint Spray Mop',
      values: { colorway: 'nordic_mint', accentColor: '', headWidth: 0.42, hasSprayTank: true, hasStorageDock: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Mop',
      values: { colorway: 'coral_home', accentColor: '', headWidth: 0.34, hasSprayTank: false, hasStorageDock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Graphite Pro Dock Kit',
      values: { colorway: 'graphite_pro', accentColor: '', headWidth: 0.54, hasSprayTank: true, hasStorageDock: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Pro Mist LED Showcase',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', headWidth: 0.44, hasSprayTank: true, hasStorageDock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Wide Dock Mop',
      values: { colorway: 'coral_home', accentColor: '#FF9E2C', headWidth: 0.48, hasSprayTank: false, hasStorageDock: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spin_mop_bucket',
    'handheld_spray_bottle',
    'cleaning_caddy_basket',
    'robot_floor_vacuum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_mint', 'graphite_pro', 'coral_home'], 'nordic_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.34, 0.54, 0.42);
  const hasSprayTank = options.hasSprayTank !== undefined ? Boolean(options.hasSprayTank) : true;
  const hasStorageDock = options.hasStorageDock !== undefined ? Boolean(options.hasStorageDock) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, headWidth, hasSprayTank, hasStorageDock, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nordic_mint:  { body: '#EFF3F6', metal: '#B8C4D0', rubber: '#363E48', pad: '#5BB5A2', accent: '#2D9C8A', liquid: '#7EDCE8', led: '#00E5FF', dock: '#DCE4EC' },
    graphite_pro: { body: '#454C56', metal: '#A8B4C2', rubber: '#232830', pad: '#3B6EA8', accent: '#E07A3A', liquid: '#58C4E8', led: '#00E5FF', dock: '#2E343E' },
    coral_home:   { body: '#F7F1EB', metal: '#C6B9AC', rubber: '#443B38', pad: '#E07A68', accent: '#D65A48', liquid: '#A6E3D0', led: '#FF9E2C', dock: '#E6DCD2' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_mint;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const padW = (headWidth + 0.036) * S;
  const padH = 0.032 * S;
  const padD = 0.155 * S;
  const plateW = headWidth * S;
  const plateH = 0.026 * S;
  const plateD = 0.128 * S;
  const dockFootH = 0.012 * S;
  const dockH = 0.044 * S;
  const dockW = padW + 0.095 * S;
  const dockD = padD + 0.095 * S;
  const padBaseY = hasStorageDock ? (dockFootH + dockH * 0.34) : 0.0;
  const plateBaseY = padBaseY + padH - 0.008 * S;
  const gimbalY = plateBaseY + plateH + 0.034 * S;
  const lowerPoleLen = 0.56 * S;
  const upperPoleLen = 0.46 * S;
  const handleLen = 0.19 * S;
  const rPoleLower = 0.0145 * S;
  const rPoleUpper = 0.0125 * S;
  const rGrip = 0.0195 * S;
  const totalH = gimbalY + lowerPoleLen + upperPoleLen + handleLen + 0.045 * S;
  const gripCenterY = gimbalY + lowerPoleLen + upperPoleLen + handleLen * 0.5;

  const L = strictLayout({
    S, padW, padH, padD, plateW, plateH, plateD,
    dockFootH, dockH, dockW, dockD, padBaseY, plateBaseY, gimbalY,
    lowerPoleLen, upperPoleLen, handleLen,
    rPoleLower, rPoleUpper, rGrip, totalH, gripCenterY
  });

  const matBody = makeMat('mat_mop_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matMetal = makeMat('mat_mop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_mop_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_mop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_mop_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.32, metalness: 0.08
  });
  const matDock = makeMat('mat_mop_dock', 'primary_surface', {
    color: pal.dock, roughness: 0.46, metalness: 0.04
  });
  const matTankGlass = makeMat('mat_mop_tank_glass', 'glass_clear', {
    color: '#DDF4FA', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLiquid = makeMat('mat_mop_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.14, metalness: 0.05
  });
  const matLed = makeMat('mat_mop_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_mint;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_mop_body) matByName.mat_mop_body.color.set(p.body);
    if (matByName.mat_mop_metal) matByName.mat_mop_metal.color.set(p.metal);
    if (matByName.mat_mop_rubber) matByName.mat_mop_rubber.color.set(p.rubber);
    if (matByName.mat_mop_pad) matByName.mat_mop_pad.color.set(p.pad);
    if (matByName.mat_mop_accent) matByName.mat_mop_accent.color.set(aHex);
    if (matByName.mat_mop_dock) matByName.mat_mop_dock.color.set(p.dock);
    if (matByName.mat_mop_liquid) matByName.mat_mop_liquid.color.set(p.liquid);
    if (matByName.mat_mop_led) {
      matByName.mat_mop_led.color.set(lHex);
      setDayEmissive(matByName.mat_mop_led, lHex, 0.22);
      setNightEmissive(matByName.mat_mop_led, lHex, 1.45);
    }
  });

  const headGroup = animGroup;
  const headColliderTargets = [];

  if (hasStorageDock) {
    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.036 * S, L.dockH * 0.66, 0.010 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('mop_storage_dock', dockGeo, matDock));
    dockMesh.position.set(0, L.dockFootH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    headColliderTargets.push(dockMesh);
    dockGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.dockFootH + 0.004 * S, 0.056 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.dockW * 0.42), L.dockFootH * 0.5, sz * (L.dockD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'dock_brand_plaque',
      makeRoundedBox(0.16 * S, 0.030 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness),
      matRubber
    ));
    mountOnBounds(plaqueBezel, dockMesh, '+z', 0.006 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MICROFIBER PRO', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.15,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.15,
      nightEmissive: ledHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('dock_brand_decal', plaqueBezel, matPlaqueDecal, [0.142 * S, 0.022 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ventGeo = makeRoundedBox(0.08 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const vent = makeMesh(`dock_rear_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matRubber);
      vent.position.set(sx * (L.dockW * 0.24), L.dockFootH + L.dockH * 0.5, -L.dockD * 0.5 - 0.002 * S);
      animGroup.add(vent);
    }
    ventGeo.dispose();
  }

  // ---- 1. Plush Microfiber Mop Pad ----
  const padCoreGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.013 * S, 3, 2.25);
  const padCore = markNamedPart(makeMesh('mop_microfiber_pad', padCoreGeo, matPad));
  padCore.position.set(0, L.padBaseY + L.padH * 0.5, 0);
  headGroup.add(padCore);
  headColliderTargets.push(padCore);
  padCoreGeo.dispose();

  const tuftCount = 6;
  const tuftW = (L.padW - 0.036 * S) / tuftCount;
  const tuftGeo = makeRoundedBox(tuftW * 0.84, 0.012 * S, L.padD + 0.010 * S, 0.005 * S, 2, 2.15);
  for (let i = 0; i < tuftCount; i++) {
    const tx = -L.padW * 0.5 + 0.018 * S + tuftW * (i + 0.5);
    const tuft = makeMesh(`mop_pad_tuft_${i + 1}`, tuftGeo, matPad);
    tuft.position.set(tx, L.padBaseY + 0.007 * S, 0);
    headGroup.add(tuft);
  }
  tuftGeo.dispose();

  const scrubGeo = makeRoundedBox(L.padW * 0.88, 0.008 * S, 0.018 * S, 0.003 * S, 2, 2.3);
  for (const sz of [-1, 1]) {
    const scrub = makeMesh(`mop_pad_scrub_${sz > 0 ? 'f' : 'b'}`, scrubGeo, matAccent);
    scrub.position.set(0, L.padBaseY + L.padH * 0.55, sz * (L.padD * 0.44));
    headGroup.add(scrub);
  }
  scrubGeo.dispose();

  const flapGeo = makeRoundedBox(0.022 * S, 0.016 * S, L.plateD * 0.62, 0.005 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const flap = makeMesh(`mop_pad_velcro_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matPad);
    flap.position.set(sx * (L.plateW * 0.5 - 0.004 * S), L.plateBaseY + L.plateH * 0.65, 0);
    headGroup.add(flap);
  }
  flapGeo.dispose();

  // ---- 2. Sculpted Mop Head Plate & Swivel Gimbal ----
  const plateGeo = makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.011 * S, 3, roleProfile.smoothness, 0.90);
  const plateMesh = markNamedPart(makeMesh('mop_head_plate', plateGeo, matBody));
  plateMesh.position.set(0, L.plateBaseY + L.plateH * 0.5, 0);
  headGroup.add(plateMesh);
  headColliderTargets.push(plateMesh);
  plateGeo.dispose();

  const bumperGeo = makeRoundedBox(L.plateW + 0.010 * S, 0.012 * S, L.plateD + 0.010 * S, 0.005 * S, 2, 2.4);
  const bumper = makeMesh('mop_head_bumper', bumperGeo, matRubber);
  bumper.position.set(0, L.plateBaseY + 0.008 * S, 0);
  headGroup.add(bumper);
  bumperGeo.dispose();

  const ribGeo = makeRoundedBox(L.plateW * 0.30, 0.010 * S, 0.024 * S, 0.004 * S, 2, 2.4);
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.028 * S, 0.004 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`mop_plate_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matAccent);
    rib.position.set(sx * (L.plateW * 0.27), L.plateBaseY + L.plateH + 0.002 * S, 0);
    headGroup.add(rib);

    const pedal = makeMesh(`mop_release_pedal_${sx > 0 ? 'l' : 'r'}`, pedalGeo, matRubber);
    pedal.position.set(sx * (L.plateW * 0.30), L.plateBaseY + L.plateH * 0.65, -L.plateD * 0.46);
    headGroup.add(pedal);
  }
  ribGeo.dispose();
  pedalGeo.dispose();

  if (hasSprayTank) {
    const nozzleHousingGeo = makeBeveledExtrude(
      [[-0.032 * S, 0], [0.032 * S, 0], [0.024 * S, 0.024 * S], [-0.024 * S, 0.024 * S]],
      0.038 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    );
    const nozzleHousing = markNamedPart(makeMesh('mop_spray_nozzle_housing', nozzleHousingGeo, matRubber));
    nozzleHousing.position.set(0, L.plateBaseY + L.plateH * 0.42, L.plateD * 0.46);
    headGroup.add(nozzleHousing);
    nozzleHousingGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const nozzleTip = makeMesh('mop_spray_atomizer', nozzleTipGeo, matMetal);
    nozzleTip.rotation.x = Math.PI * 0.5;
    nozzleTip.position.set(0, L.plateBaseY + L.plateH * 0.72, L.plateD * 0.46 + 0.016 * S);
    headGroup.add(nozzleTip);
    nozzleTipGeo.dispose();
  }

  const domeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.030 * S, 0.026 * S], [0, 0.028 * S]
  ], 18);
  const gimbalDome = markNamedPart(makeMesh('mop_gimbal_base', domeGeo, matRubber));
  gimbalDome.position.set(0, L.plateBaseY + L.plateH - 0.006 * S, 0);
  headGroup.add(gimbalDome);
  domeGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.028 * S, 0.003 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`mop_gimbal_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matRubber);
    cheek.position.set(sx * 0.022 * S, L.gimbalY - 0.004 * S, 0);
    headGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.030 * S], [0.007 * S, -0.030 * S], [0.007 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const hingePin = makeMesh('mop_gimbal_pin', pinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.gimbalY, 0);
  headGroup.add(hingePin);
  pinGeo.dispose();

  // ---- 3. Articulated Swivel Pivot, Telescoping Pole & Optional Spray Tank ----
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'mop_swivel_gimbal',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-75, 75], z: [-65, 65] }
  }));

  const poleColliderTargets = [];

  const knuckleGeo = makeRoundedBox(0.030 * S, 0.044 * S, 0.030 * S, 0.008 * S, 2, 2.4);
  const knuckle = makeMesh('mop_pole_knuckle', knuckleGeo, matAccent);
  knuckle.position.set(0, 0.014 * S, 0);
  swivelPivot.add(knuckle);
  knuckleGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, 0.020 * S], [L.rPoleLower, 0.020 * S], [L.rPoleLower, L.lowerPoleLen], [0, L.lowerPoleLen]
  ], 16);
  const lowerPole = markNamedPart(makeMesh('mop_pole_lower', lowerPoleGeo, matMetal));
  swivelPivot.add(lowerPole);
  poleColliderTargets.push(lowerPole);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, -0.032 * S], [L.rPoleLower + 0.005 * S, -0.032 * S],
    [L.rPoleLower + 0.008 * S, -0.016 * S], [L.rPoleLower + 0.008 * S, 0.018 * S],
    [L.rPoleUpper + 0.004 * S, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const lockCollar = markNamedPart(makeMesh('mop_telescoping_collar', lockCollarGeo, matRubber));
  lockCollar.position.set(0, L.lowerPoleLen, 0);
  swivelPivot.add(lockCollar);
  lockCollarGeo.dispose();

  const lockRingGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rPoleLower + 0.010 * S, -0.008 * S],
    [L.rPoleLower + 0.010 * S, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const lockRing = makeMesh('mop_telescoping_lock_ring', lockRingGeo, matAccent);
  lockRing.position.set(0, L.lowerPoleLen + 0.002 * S, 0);
  swivelPivot.add(lockRing);
  lockRingGeo.dispose();

  const upperPoleGeo = makeLatheProfile([
    [0, L.lowerPoleLen - 0.010 * S],
    [L.rPoleUpper, L.lowerPoleLen - 0.010 * S],
    [L.rPoleUpper, L.lowerPoleLen + L.upperPoleLen + 0.020 * S],
    [0, L.lowerPoleLen + L.upperPoleLen + 0.020 * S]
  ], 16);
  const upperPole = markNamedPart(makeMesh('mop_pole_upper', upperPoleGeo, matMetal));
  swivelPivot.add(upperPole);
  poleColliderTargets.push(upperPole);
  upperPoleGeo.dispose();

  if (hasSprayTank) {
    const cradleY = 0.22 * S;
    const tankZ = 0.052 * S;

    const cradleGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.088 * S, 0.014 * S, 3, roleProfile.smoothness);
    const cradle = markNamedPart(makeMesh('mop_tank_cradle', cradleGeo, matBody));
    cradle.position.set(0, cradleY, tankZ * 0.48);
    swivelPivot.add(cradle);
    cradleGeo.dispose();

    const clampBandGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.046 * S, 0.008 * S, 2, 2.4);
    const clampBand = makeMesh('mop_tank_upper_clamp', clampBandGeo, matRubber);
    clampBand.position.set(0, cradleY + 0.165 * S, tankZ * 0.28);
    swivelPivot.add(clampBand);
    clampBandGeo.dispose();

    makeStrutBetween('mop_spray_feed_tube', [0, cradleY - 0.020 * S, tankZ * 0.55], [0, 0.014 * S, 0.012 * S], [0.006 * S, 0.006 * S], matRubber, {
      embed: 0.010 * S, radialSeg: 8, parent: swivelPivot
    });

    const ledStripGeo = makeRoundedBox(0.040 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const ledStrip = markNamedPart(makeMesh('mop_spray_led_bar', ledStripGeo, matLed, false));
    ledStrip.position.set(0, cradleY + 0.018 * S, tankZ * 0.48 + 0.042 * S);
    swivelPivot.add(ledStrip);
    ledStripGeo.dispose();

    const tankCapGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const tankCap = makeMesh('mop_tank_cap', tankCapGeo, matAccent);
    tankCap.position.set(0, cradleY + 0.020 * S, tankZ);
    swivelPivot.add(tankCap);
    tankCapGeo.dispose();

    const tankBottleGeo = makeLatheProfile([
      [0, 0],
      [0.021 * S, 0.002 * S],
      [0.036 * S, 0.022 * S],
      [0.040 * S, 0.065 * S],
      [0.037 * S, 0.145 * S],
      [0.040 * S, 0.205 * S],
      [0.032 * S, 0.232 * S],
      [0.016 * S, 0.242 * S],
      [0, 0.244 * S]
    ], 20);
    const tankBottle = markNamedPart(makeMesh('mop_spray_tank_bottle', tankBottleGeo, matTankGlass, false));
    tankBottle.position.set(0, cradleY + 0.036 * S, tankZ);
    swivelPivot.add(tankBottle);
    tankBottleGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.030 * S, 0.024 * S],
      [0.033 * S, 0.065 * S],
      [0.031 * S, 0.145 * S],
      [0.032 * S, 0.168 * S],
      [0, 0.168 * S]
    ], 18);
    const liquidMesh = makeMesh('mop_tank_solution', liquidGeo, matLiquid, false);
    liquidMesh.position.set(0, cradleY + 0.036 * S, tankZ);
    swivelPivot.add(liquidMesh);
    liquidGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2530';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('350 ML', w * 0.5, h * 0.36, w - 20);
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(24, h * 0.68, w - 48, 12);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.12 });
    mountSurfaceDecal('mop_cradle_gauge_decal', cradle, matGaugeDecal, [0.048 * S, 0.022 * S], {
      face: '+z', offsetUV: [0, -0.012 * S], surfaceOffset: 0.0045 * S, parent: swivelPivot
    });
  }

  // ---- 4. Ergonomic Handle, Trigger & Hanging Loop ----
  const handleBaseY = L.lowerPoleLen + L.upperPoleLen;

  const gripCollarGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rGrip + 0.003 * S, -0.010 * S],
    [L.rGrip + 0.003 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const gripCollar = makeMesh('mop_handle_collar', gripCollarGeo, matAccent);
  gripCollar.position.set(0, handleBaseY, 0);
  swivelPivot.add(gripCollar);
  gripCollarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip, 0.006 * S],
    [L.rGrip * 1.12, L.handleLen * 0.32],
    [L.rGrip * 1.08, L.handleLen * 0.68],
    [L.rGrip * 0.96, L.handleLen * 0.92],
    [L.rGrip * 0.72, L.handleLen],
    [0, L.handleLen + 0.006 * S]
  ], 20);
  const handleGrip = markNamedPart(makeMesh('mop_ergonomic_handle', gripGeo, matBody));
  handleGrip.position.set(0, handleBaseY + 0.008 * S, 0);
  swivelPivot.add(handleGrip);
  poleColliderTargets.push(handleGrip);
  gripGeo.dispose();

  const rubberSleeveGeo = makeLatheProfile([
    [0, L.handleLen * 0.14],
    [L.rGrip * 1.15, L.handleLen * 0.16],
    [L.rGrip * 1.17, L.handleLen * 0.45],
    [L.rGrip * 1.13, L.handleLen * 0.74],
    [0, L.handleLen * 0.76]
  ], 20);
  const rubberSleeve = makeMesh('mop_handle_rubber_sleeve', rubberSleeveGeo, matRubber);
  rubberSleeve.position.set(0, handleBaseY + 0.008 * S, 0);
  swivelPivot.add(rubberSleeve);
  rubberSleeveGeo.dispose();

  const backRibGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.3);
  for (let i = 0; i < 3; i++) {
    const backRib = makeMesh(`mop_handle_rear_rib_${i + 1}`, backRibGeo, matAccent);
    backRib.position.set(0, handleBaseY + L.handleLen * (0.30 + i * 0.16), -L.rGrip * 1.12);
    swivelPivot.add(backRib);
  }
  backRibGeo.dispose();

  const loopBaseY = handleBaseY + L.handleLen + 0.002 * S;
  const loopPoints = [
    [-0.012 * S, loopBaseY - 0.008 * S, 0],
    [-0.018 * S, loopBaseY + 0.018 * S, 0],
    [-0.011 * S, loopBaseY + 0.042 * S, 0],
    [0, loopBaseY + 0.048 * S, 0],
    [0.011 * S, loopBaseY + 0.042 * S, 0],
    [0.018 * S, loopBaseY + 0.018 * S, 0],
    [0.012 * S, loopBaseY - 0.008 * S, 0]
  ];
  const hangLoopGeo = makeTaperedTube(loopPoints, 0.0055 * S, 18, 10, {
    profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1], capEnds: true
  });
  const hangLoop = markNamedPart(makeMesh('mop_hanging_loop', hangLoopGeo, matRubber));
  swivelPivot.add(hangLoop);
  hangLoopGeo.dispose();

  if (hasSprayTank) {
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', swivelPivot, [0, handleBaseY + L.handleLen * 0.72, L.rGrip * 0.95], {
      role: 'spray_trigger',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 26] }
    }));

    const triggerLeverGeo = makeBeveledExtrude(
      [[0, 0], [0.022 * S, -0.010 * S], [0.028 * S, -0.072 * S], [0.014 * S, -0.088 * S], [0.004 * S, -0.066 * S], [0, -0.012 * S]],
      0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
    );
    const triggerLever = markNamedPart(makeMesh('mop_spray_trigger', triggerLeverGeo, matAccent));
    triggerPivot.add(triggerLever);
    triggerLeverGeo.dispose();

    const guardPoints = [
      [0, handleBaseY + L.handleLen * 0.80, L.rGrip * 0.75],
      [0, handleBaseY + L.handleLen * 0.78, L.rGrip + 0.036 * S],
      [0, handleBaseY + L.handleLen * 0.45, L.rGrip + 0.042 * S],
      [0, handleBaseY + L.handleLen * 0.16, L.rGrip + 0.030 * S],
      [0, handleBaseY + L.handleLen * 0.14, L.rGrip * 0.75]
    ];
    const guardGeo = makeTaperedTube(guardPoints, 0.005 * S, 16, 8, {
      profile: 'strap', aspect: 0.7, widthHint: [1, 0, 0], capEnds: true
    });
    const triggerGuard = makeMesh('mop_trigger_guard', guardGeo, matBody);
    swivelPivot.add(triggerGuard);
    guardGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('label_anchor', animGroup, [0, L.totalH + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', swivelPivot, [0, L.gripCenterY - L.gimbalY, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(headColliderTargets, {
    name: 'col_mop_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(poleColliderTargets, {
    name: 'col_mop_pole',
    type: 'capsule',
    parentNode: swivelPivot,
    axis: 'y',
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