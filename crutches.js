// Asset: crutches | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Pair of ergonomic height-adjustable hospital crutches with optional clinic stand & recovery pouch
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide height extension)

export const meta = {
  id: 'crutches',
  name: 'Hospital Crutches Pair',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'height_adjustable', 'medical_mobility_aid', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'crutches', 'rehab', 'mobility', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crutch handgrip and accessory mounting point',
    slot_2: 'Right crutch handgrip mounting point',
    top_stack: 'Clinic stand rear dock utility tray for small medical pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_aluminum',
      options: ['clinic_aluminum', 'rehab_wood', 'tactical_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crutchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.04,
      max: 1.44,
      step: 0.05
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_clinic',
      options: ['full_clinic', 'pouch_only', 'crutches_only']
    },
    extensionAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Clinical Aluminum Pair',
      values: { colorway: 'clinic_aluminum', accentColor: '', crutchHeight: 1.24, accessoryKit: 'full_clinic', extensionAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pediatric Bare Pair',
      values: { colorway: 'clinic_aluminum', accentColor: '', crutchHeight: 1.04, accessoryKit: 'crutches_only', extensionAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Carbon Extended',
      values: { colorway: 'tactical_carbon', accentColor: '', crutchHeight: 1.44, accessoryKit: 'full_clinic', extensionAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward High-Vis',
      values: { colorway: 'clinic_aluminum', accentColor: '#00E5FF', crutchHeight: 1.30, accessoryKit: 'full_clinic', extensionAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Warm Oak Rehab Pair',
      values: { colorway: 'rehab_wood', accentColor: '#FF9E2C', crutchHeight: 1.18, accessoryKit: 'pouch_only', extensionAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_wheelchair',
    'clinic_iv_drip_stand',
    'medical_first_aid_kit',
    'hospital_examination_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_aluminum', 'rehab_wood', 'tactical_carbon'], 'clinic_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crutchHeight = clamp(options.crutchHeight, 1.04, 1.44, 1.24);
  const accessoryKit = pick(options.accessoryKit, ['full_clinic', 'pouch_only', 'crutches_only'], 'full_clinic');
  const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, crutchHeight, accessoryKit, extensionAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinic_aluminum: {
      frame: '#C2CDD8', hardware: '#6C7886', rubber: '#323842',
      pad: '#5C6B7A', shell: '#EDF2F7', cloth: '#2F6FD6', glow: '#00E5FF',
      frameRough: 0.26, frameMetal: 0.54, frameHdr: 0.88
    },
    rehab_wood: {
      frame: '#9C6B3F', hardware: '#D4A24C', rubber: '#3A3530',
      pad: '#6E4726', shell: '#E8DFD1', cloth: '#3B8C5A', glow: '#FF9E2C',
      frameRough: 0.70, frameMetal: 0.04, frameHdr: 0.08
    },
    tactical_carbon: {
      frame: '#343B46', hardware: '#B8C4D0', rubber: '#22262C',
      pad: '#444C59', shell: '#3E4652', cloth: '#C93B4B', glow: '#3FB950',
      frameRough: 0.34, frameMetal: 0.48, frameHdr: 0.78
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);
  const hasStand = accessoryKit === 'full_clinic';
  const hasPouch = accessoryKit === 'full_clinic' || accessoryKit === 'pouch_only';

  const baseH = crutchHeight * S;
  const standDeckY = hasStand ? 0.022 * S : 0;
  const tipH = 0.068 * S;
  const collarY = standDeckY + 0.36 * S;
  const extStroke = 0.14 * S;
  const upperSpan = baseH - (collarY - standDeckY);
  const L = strictLayout({
    S, baseH, standDeckY, tipH, collarY, extStroke, upperSpan,
    pairHalfX: 0.158 * S,
    rTipBase: 0.036 * S,
    rLowerTube: 0.014 * S,
    rStave: 0.0125 * S,
    rPad: 0.027 * S,
    rGrip: 0.019 * S,
    saddleHalfX: 0.102 * S,
    gripLocalY: upperSpan * 0.56,
    braceLocalY: upperSpan * 0.28,
    standW: 0.56 * S,
    standH: 0.044 * S,
    standD: 0.28 * S,
    spineH: 0.54 * S
  });

  const matFrame = makeMat('mat_crutch_frame', 'metal_hardware', {
    color: pal.frame, roughness: pal.frameRough, metalness: pal.frameMetal, hdrMetalness: pal.frameHdr,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_crutch_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_crutch_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matShell = makeMat('mat_clinic_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04
  });
  const matCloth = makeMat('mat_pouch_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bottle_clear', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlow = makeMat('mat_safety_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_aluminum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_frame) {
      matByName.mat_crutch_frame.color.set(p.frame);
      setBasePbr(matByName.mat_crutch_frame, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameHdr });
    }
    if (matByName.mat_crutch_hardware) matByName.mat_crutch_hardware.color.set(p.hardware);
    if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
    if (matByName.mat_crutch_pad) matByName.mat_crutch_pad.color.set(p.pad);
    if (matByName.mat_clinic_shell) matByName.mat_clinic_shell.color.set(p.shell);
    if (matByName.mat_pouch_cloth) matByName.mat_pouch_cloth.color.set(p.cloth);
    if (matByName.mat_safety_glow) {
      matByName.mat_safety_glow.color.set(gHex);
      setDayEmissive(matByName.mat_safety_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_safety_glow, gHex, 1.38);
    }
  });

  const tipGeo = makeLatheProfile([
    [0, 0], [L.rTipBase, 0], [L.rTipBase * 1.03, 0.012 * S],
    [L.rTipBase * 0.88, 0.022 * S], [L.rTipBase * 0.72, 0.036 * S],
    [0.022 * S, 0.052 * S], [0.020 * S, L.tipH], [0, L.tipH]
  ], 12);
  const lowerTubeLen = (L.collarY - L.standDeckY) + L.extStroke + 0.05 * S;
  const lowerTubeGeo = makeLatheProfile([
    [0, 0], [L.rLowerTube, 0], [L.rLowerTube, lowerTubeLen], [0, lowerTubeLen]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.024 * S, 0.010 * S],
    [0.024 * S, 0.044 * S], [0.020 * S, 0.054 * S], [0, 0.054 * S]
  ], 12);
  const detentGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const yHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.038 * S, 0.010 * S, 2, 2.5, 1.28));
  const gripGeo = makeLatheProfile([
    [0, -0.058 * S], [L.rGrip * 1.18, -0.058 * S], [L.rGrip * 1.18, -0.048 * S],
    [L.rGrip * 0.88, -0.042 * S], [L.rGrip * 1.12, 0],
    [L.rGrip * 0.88, 0.042 * S], [L.rGrip * 1.18, 0.048 * S],
    [L.rGrip * 1.18, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const wingNutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.034 * S, 0.026 * S, 0.007 * S, 1, 2.5));
  const saddleCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleHalfX * 2.04, 0.030 * S, 0.036 * S, 0.009 * S, 2, 2.4));
  const padCapGeo = makeLatheProfile([
    [0, 0], [L.rPad * 1.06, 0], [L.rPad * 1.06, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const glowBandGeo = makeLatheProfile([
    [0, 0], [L.rStave * 1.24, 0], [L.rStave * 1.24, 0.026 * S], [0, 0.026 * S]
  ], 10);

  const extOffsets = {};
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.pairHalfX;

    const tipMesh = markNamedPart(makeMesh(`crutch_tip_${tag}`, tipGeo, matRubber));
    tipMesh.position.set(cx, L.standDeckY, 0);
    animGroup.add(tipMesh);

    const lowTube = markNamedPart(makeMesh(`crutch_lower_tube_${tag}`, lowerTubeGeo, matFrame));
    lowTube.position.set(cx, L.standDeckY + L.tipH * 0.55, 0);
    animGroup.add(lowTube);

    for (let di = 0; di < 3; di++) {
      const dy = L.standDeckY + 0.15 * S + di * 0.052 * S;
      const pinF = makeMesh(`crutch_detent_${tag}_${di}`, detentGeo, matHardware);
      pinF.position.set(cx, dy, L.rLowerTube + 0.002 * S);
      animGroup.add(pinF);
    }

    const lockCollar = markNamedPart(makeMesh(`crutch_lock_collar_${tag}`, collarGeo, matHardware));
    lockCollar.position.set(cx, L.collarY - 0.028 * S, 0);
    animGroup.add(lockCollar);

    const latch = makeMesh(`crutch_lock_latch_${tag}`, latchGeo, matRubber);
    latch.position.set(cx, L.collarY, 0.024 * S);
    animGroup.add(latch);

    const extPivot = markNamedPart(mountPivotAtLocal(`extension_${tag}_pivot`, animGroup, [cx, L.collarY, 0], {
      role: 'crutch_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.extStroke] },
      defaultOpenRatio: extensionAmount
    }));
    const extOff = makeOffsetGroup(extPivot, `extension_${tag}_offset`, { pos: [0, extensionAmount * L.extStroke, 0] });
    extOffsets[tag] = extOff;

    const yHub = markNamedPart(makeMesh(`crutch_y_hub_${tag}`, yHubGeo, matHardware));
    yHub.position.set(0, 0.032 * S, 0);
    extOff.add(yHub);

    for (const side of [-1, 1]) {
      const sTag = side > 0 ? 'out' : 'in';
      const stavePts = [
        [side * 0.015 * S, 0.025 * S, 0],
        [side * 0.048 * S, L.braceLocalY, 0],
        [side * 0.072 * S, L.gripLocalY, 0],
        [side * (L.saddleHalfX - 0.012 * S), L.upperSpan - 0.026 * S, 0]
      ];
      const staveGeo = makeTaperedTube(stavePts, L.rStave, 12, 8, { capEnds: true });
      const stave = markNamedPart(makeMesh(`crutch_stave_${tag}_${sTag}`, staveGeo, matFrame));
      extOff.add(stave);
      staveGeo.dispose();

      const band = makeMesh(`crutch_glow_band_${tag}_${sTag}`, glowBandGeo, matGlow, false);
      band.position.set(side * 0.058 * S, (L.braceLocalY + L.gripLocalY) * 0.5, 0);
      band.rotation.z = -side * 0.095;
      extOff.add(band);

      const nut = makeMesh(`crutch_wingnut_${tag}_${sTag}`, wingNutGeo, matHardware);
      nut.position.set(side * 0.088 * S, L.gripLocalY, 0);
      extOff.add(nut);
    }

    const brace = makeMesh(`crutch_mid_brace_${tag}`, braceGeo, matHardware);
    brace.position.set(0, L.braceLocalY, 0);
    extOff.add(brace);

    const grip = markNamedPart(makeMesh(`crutch_handgrip_${tag}`, gripGeo, matPad));
    grip.rotation.z = -Math.PI * 0.5;
    grip.position.set(0, L.gripLocalY, 0);
    extOff.add(grip);

    const saddleCore = makeMesh(`crutch_saddle_core_${tag}`, saddleCoreGeo, matHardware);
    saddleCore.position.set(0, L.upperSpan - 0.022 * S, 0);
    extOff.add(saddleCore);

    const padPts = [
      [-L.saddleHalfX * 1.12, L.upperSpan + 0.008 * S, 0],
      [-L.saddleHalfX * 0.52, L.upperSpan - 0.006 * S, 0],
      [0, L.upperSpan - 0.010 * S, 0],
      [L.saddleHalfX * 0.52, L.upperSpan - 0.006 * S, 0],
      [L.saddleHalfX * 1.12, L.upperSpan + 0.008 * S, 0]
    ];
    const padGeo = makeTaperedTube(padPts, [L.rPad * 0.92, L.rPad, L.rPad * 1.06, L.rPad, L.rPad * 0.92], 14, 10, { capEnds: true });
    const armpad = markNamedPart(makeMesh(`crutch_armpad_${tag}`, padGeo, matPad));
    extOff.add(armpad);
    padGeo.dispose();

    for (const endSgn of [-1, 1]) {
      const cap = makeMesh(`crutch_armpad_cap_${tag}_${endSgn > 0 ? 'a' : 'b'}`, padCapGeo, matRubber);
      cap.rotation.z = endSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(endSgn * L.saddleHalfX * 0.96, L.upperSpan + 0.004 * S, 0);
      extOff.add(cap);
    }
  }

  tipGeo.dispose(); lowerTubeGeo.dispose(); collarGeo.dispose(); detentGeo.dispose();
  latchGeo.dispose(); yHubGeo.dispose(); gripGeo.dispose(); wingNutGeo.dispose();
  braceGeo.dispose(); saddleCoreGeo.dispose(); padCapGeo.dispose(); glowBandGeo.dispose();

  if (hasPouch) {
    const pouchHost = extOffsets.l;
    const pouchY = L.gripLocalY - 0.145 * S;
    const pouchBodyGeo = makeRoundedBox(0.118 * S, 0.145 * S, 0.056 * S, 0.014 * S, 2, 2.3);
    const pouchBody = markNamedPart(makeMesh('crutch_recovery_pouch', pouchBodyGeo, matCloth));
    pouchBody.position.set(0, pouchY, 0.036 * S);
    pouchHost.add(pouchBody);
    pouchBodyGeo.dispose();

    const flapGeo = makeRoundedBox(0.122 * S, 0.048 * S, 0.062 * S, 0.011 * S, 2, 2.3);
    const flap = makeMesh('crutch_pouch_flap', flapGeo, matCloth);
    flap.position.set(0, pouchY + 0.058 * S, 0.036 * S);
    pouchHost.add(flap);
    flapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const clasp = makeMesh('crutch_pouch_clasp', claspGeo, matHardware);
    clasp.position.set(0, pouchY + 0.034 * S, 0.068 * S);
    pouchHost.add(clasp);
    claspGeo.dispose();

    for (const [si, sy] of [[1, pouchY + 0.042 * S], [2, pouchY - 0.042 * S]]) {
      const strapPts = [
        [-0.070 * S, sy, 0.016 * S],
        [-0.074 * S, sy, -0.018 * S],
        [0.074 * S, sy, -0.018 * S],
        [0.070 * S, sy, 0.016 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 10, 6, { profile: 'strap', capEnds: true });
      const strap = makeMesh(`crutch_pouch_strap_${si}`, strapGeo, matRubber);
      pouchHost.add(strap);
      strapGeo.dispose();
    }

    const bottleGeo = makeLatheProfile([
      [0, 0], [0.021 * S, 0], [0.023 * S, 0.088 * S],
      [0.012 * S, 0.104 * S], [0.013 * S, 0.118 * S], [0, 0.118 * S]
    ], 10);
    const bottle = makeMesh('crutch_pouch_bottle', bottleGeo, matGlass, false);
    bottle.position.set(0.066 * S, pouchY - 0.015 * S, 0.034 * S);
    bottle.rotation.z = -0.10;
    pouchHost.add(bottle);
    bottleGeo.dispose();

    const matCrossDecal = makeCanvasDecal('mat_pouch_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
      ctx2d.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
    }, { width: 128, height: 128, roughness: 0.48, metalness: 0.04 });
    mountSurfaceDecal('crutch_pouch_cross', pouchBody, matCrossDecal, [0.056 * S, 0.056 * S], {
      face: '+z', offsetUV: [0, -0.022 * S], surfaceOffset: 0.0045 * S, parent: pouchHost
    });
  }

  if (hasStand) {
    const baseGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.014 * S, 2, 2.4, 0.94);
    const standBase = markNamedPart(makeMesh('clinic_stand_base', baseGeo, matShell));
    standBase.position.set(0, L.standH * 0.5, -0.02 * S);
    animGroup.add(standBase);
    baseGeo.dispose();

    const wellGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.052 * S, 0.026 * S],
      [0.040 * S, 0.026 * S], [0.038 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    for (const sgn of [1, -1]) {
      const well = makeMesh(`clinic_stand_well_${sgn > 0 ? 'l' : 'r'}`, wellGeo, matRubber);
      well.position.set(sgn * L.pairHalfX, L.standDeckY - 0.002 * S, 0);
      animGroup.add(well);
    }
    wellGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.spineH, 0.058 * S, 0.012 * S, 2, 2.4, 0.88));
    const spine = markNamedPart(makeMesh('clinic_stand_spine', spineGeo, matShell));
    spine.position.set(0, L.standH * 0.7 + L.spineH * 0.5, -0.105 * S);
    animGroup.add(spine);
    spineGeo.dispose();

    const rearPanelGeo = makeRecessedPanel(0.076 * S, L.spineH * 0.68, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S);
    const rearPanel = makeMesh('clinic_stand_rear_panel', rearPanelGeo, matHardware);
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.standH * 0.7 + L.spineH * 0.48, -0.138 * S);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const ledGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const ledStrip = makeMesh('clinic_stand_led', ledGeo, matGlow, false);
    ledStrip.position.set(0, L.standH * 0.7 + L.spineH - 0.036 * S, -0.074 * S);
    animGroup.add(ledStrip);
    ledGeo.dispose();

    const cradleY = L.standH * 0.7 + L.spineH * 0.84;
    for (const sgn of [1, -1]) {
      const cx = sgn * L.pairHalfX;
      const armPts = [
        [sgn * 0.035 * S, cradleY, -0.095 * S],
        [cx - sgn * 0.035 * S, cradleY, -0.055 * S],
        [cx - sgn * 0.022 * S, cradleY, 0.008 * S],
        [cx + sgn * 0.026 * S, cradleY, 0.020 * S]
      ];
      const armGeo = makeTaperedTube(armPts, 0.011 * S, 12, 8, { capEnds: true });
      const arm = makeMesh(`clinic_stand_cradle_${sgn > 0 ? 'l' : 'r'}`, armGeo, matRubber);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.6));
    const plaqueFrame = makeMesh('clinic_stand_plaque', plaqueFrameGeo, matHardware);
    mountOnBounds(plaqueFrame, standBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
    plaqueFrameGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_clinic_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E293B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#38BDF8';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MOBILITY AID · WARD 04', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.12 });
    mountSurfaceDecal('clinic_stand_plaque_face', plaqueFrame, matPlaqueDecal, [0.165 * S, 0.022 * S], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });
  }

  addSocket('slot_1', extOffsets.l, [0, L.gripLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', extOffsets.r, [0, L.gripLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasStand ? L.standH * 0.7 + L.spineH : L.baseH, hasStand ? -0.105 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crutches_main',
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