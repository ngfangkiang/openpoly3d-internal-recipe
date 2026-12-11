// Asset: hospital_crutch_pair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical ergonomic pair of axillary hospital crutches with optional floor caddy stand & rail pouch.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'hospital_crutch_pair',
  name: 'Hospital Crutch Pair',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'medical_mobility_aid', 'hospital_equipment', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'crutch', 'medical', 'rehab', 'mobility', 'ergonomic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left crutch ergonomic handgrip attachment anchor',
    grip_r: 'Right crutch ergonomic handgrip attachment anchor',
    top_stack: 'Upper clearance anchor above crutch underarm pads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'hospital_white', 'rehab_slate']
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
      min: 1.05,
      max: 1.42,
      step: 0.05
    },
    hasFloorStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccessoryPouch: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Ward Pair',
      values: { colorway: 'clinical_teal', accentColor: '', crutchHeight: 1.24, hasFloorStand: true, hasAccessoryPouch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Crutch Pair',
      values: { colorway: 'hospital_white', accentColor: '', crutchHeight: 1.05, hasFloorStand: false, hasAccessoryPouch: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Rehab Station',
      values: { colorway: 'rehab_slate', accentColor: '', crutchHeight: 1.42, hasFloorStand: true, hasAccessoryPouch: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Reflector',
      values: { colorway: 'rehab_slate', accentColor: '#00E5FF', crutchHeight: 1.28, hasFloorStand: true, hasAccessoryPouch: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Utility Pair',
      values: { colorway: 'hospital_white', accentColor: '#FF9E2C', crutchHeight: 1.18, hasFloorStand: false, hasAccessoryPouch: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_wheelchair',
    'clinical_iv_drip_stand',
    'medical_supply_cart',
    'patient_bedside_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'hospital_white', 'rehab_slate'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crutchHeight = clamp(options.crutchHeight, 1.05, 1.42, 1.24);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const hasAccessoryPouch = options.hasAccessoryPouch !== undefined ? Boolean(options.hasAccessoryPouch) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, crutchHeight, hasFloorStand, hasAccessoryPouch, nightMode, scale: S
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
    clinical_teal:  { metal: '#C6D2DC', trim: '#2E8B99', shell: '#EEF4F7', rubber: '#424B54', pouch: '#2A7A86', glow: '#00E5FF' },
    hospital_white: { metal: '#CFD8E0', trim: '#3B78C4', shell: '#F5F7FA', rubber: '#4E5762', pouch: '#3C6EA8', glow: '#40E0D0' },
    rehab_slate:    { metal: '#9AA6B4', trim: '#D49A3A', shell: '#56606C', rubber: '#2F353D', pouch: '#49525E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const crutchH = crutchHeight * S;
  const standFootH = 0.012 * S;
  const standPlinthH = 0.034 * S;
  const standTopY = standFootH + standPlinthH - 0.002 * S;
  const crutchBaseY = hasFloorStand ? standTopY : 0;
  const L = strictLayout({
    S,
    crutchH,
    crutchBaseY,
    pairHalfX: 0.138 * S,
    pairStaggerZ: 0.016 * S,
    ferruleH: 0.068 * S,
    rFerruleBase: 0.032 * S,
    rLeg: 0.0135 * S,
    rRail: 0.0108 * S,
    rGrip: 0.019 * S,
    rPad: 0.025 * S,
    yClampY: crutchH * 0.37,
    gripY: crutchH * 0.61,
    padBaseY: crutchH - 0.056 * S,
    standW: 0.42 * S,
    standD: 0.22 * S,
    standFootH,
    standPlinthH,
    standTopY,
    standPostZ: -0.058 * S,
    standClampY: standTopY + crutchH * 0.25,
    standPostTopY: standTopY + crutchH * 0.40,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matMetal = makeMat('mat_crutch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_crutch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82
  });
  const matShell = makeMat('mat_crutch_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06
  });
  const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPouch = makeMat('mat_crutch_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matReflector = makeMat('mat_crutch_reflector', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_metal) matByName.mat_crutch_metal.color.set(p.metal);
    if (matByName.mat_crutch_trim) matByName.mat_crutch_trim.color.set(p.trim);
    if (matByName.mat_crutch_shell) matByName.mat_crutch_shell.color.set(p.shell);
    if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
    if (matByName.mat_crutch_pouch) matByName.mat_crutch_pouch.color.set(p.pouch);
    if (matByName.mat_crutch_reflector) {
      matByName.mat_crutch_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_crutch_reflector, gHex, 0.18);
      setNightEmissive(matByName.mat_crutch_reflector, gHex, 1.35);
    }
  });

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerruleBase, 0],
    [L.rFerruleBase * 0.96, 0.014 * S],
    [L.rFerruleBase * 0.78, 0.026 * S],
    [L.rFerruleBase * 0.82, 0.036 * S],
    [L.rFerruleBase * 0.68, L.ferruleH],
    [0, L.ferruleH]
  ], 12);

  const ferruleCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rFerruleBase * 0.72, 0],
    [L.rFerruleBase * 0.72, 0.022 * S],
    [L.rLeg * 1.15, 0.028 * S],
    [0, 0.028 * S]
  ], 10);

  const lowerLegGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg, 0],
    [L.rLeg, L.yClampY - 0.025 * S],
    [0, L.yClampY - 0.025 * S]
  ], 10);

  const reflectorCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 1.24, 0],
    [L.rLeg * 1.24, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  const detentPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.038 * S, 0.004 * S, 1, 2.5));
  const yClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.038 * S, 0.010 * S, 2, L.smoothness));

  const wingnutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0.010 * S],
    [-0.008 * S, 0.006 * S],
    [0.008 * S, 0.006 * S],
    [0.022 * S, 0.010 * S],
    [0.024 * S, -0.006 * S],
    [0.008 * S, -0.008 * S],
    [-0.008 * S, -0.008 * S],
    [-0.024 * S, -0.006 * S]
  ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));

  const gripGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.015 * S, -0.056 * S],
    [0.018 * S, -0.038 * S],
    [L.rGrip * 1.12, 0],
    [0.018 * S, 0.038 * S],
    [0.015 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);

  const gripCollarGeo = makeLatheProfile([
    [0, 0],
    [0.0175 * S, 0],
    [0.0175 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);

  const saddleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.208 * S, 0.024 * S, 0.042 * S, 0.008 * S, 2, L.smoothness));
  const saddlePadGeo = makeTaperedTube([
    [-0.106 * S, L.padBaseY + 0.032 * S, 0],
    [-0.055 * S, L.padBaseY + 0.021 * S, 0],
    [0, L.padBaseY + 0.018 * S, 0],
    [0.055 * S, L.padBaseY + 0.021 * S, 0],
    [0.106 * S, L.padBaseY + 0.032 * S, 0]
  ], [L.rPad * 0.88, L.rPad * 1.05, L.rPad * 1.08, L.rPad * 1.05, L.rPad * 0.88], 14, 10, {
    profile: 'd_trim', aspect: 1.18, normalHint: [0, 1, 0], capEnds: true
  });

  const makeRailGeo = (rxSign) => makeTaperedTube([
    [rxSign * 0.020 * S, L.yClampY - 0.010 * S, 0],
    [rxSign * 0.038 * S, L.yClampY + (L.gripY - L.yClampY) * 0.48, 0],
    [rxSign * 0.054 * S, L.gripY, 0],
    [rxSign * 0.072 * S, L.gripY + (L.padBaseY - L.gripY) * 0.52, 0],
    [rxSign * 0.088 * S, L.padBaseY + 0.004 * S, 0]
  ], L.rRail, 14, 8, { capEnds: true });

  const railLeftGeo = makeRailGeo(1);
  const railRightGeo = makeRailGeo(-1);

  const crutchGroups = {};
  const crutchConfigs = [
    { tag: 'l', sgn: 1, x: L.pairHalfX, z: L.pairStaggerZ, yaw: -0.15 },
    { tag: 'r', sgn: -1, x: -L.pairHalfX, z: -L.pairStaggerZ, yaw: 0.19 }
  ];

  for (const cfg of crutchConfigs) {
    const cg = markNamedPart(makeGroup(`crutch_${cfg.tag}_assembly`));
    cg.position.set(cfg.x, L.crutchBaseY, cfg.z);
    cg.rotation.y = cfg.yaw;
    animGroup.add(cg);
    crutchGroups[cfg.tag] = cg;

    const ferrule = markNamedPart(makeMesh(`crutch_${cfg.tag}_ferrule`, ferruleGeo, matRubber));
    const fCollar = makeMesh(`crutch_${cfg.tag}_ferrule_collar`, ferruleCollarGeo, matMetal);
    fCollar.position.set(0, L.ferruleH - 0.008 * S, 0);

    const lowerLeg = markNamedPart(makeMesh(`crutch_${cfg.tag}_lower_leg`, lowerLegGeo, matMetal));
    lowerLeg.position.set(0, L.ferruleH - 0.012 * S, 0);

    const detentPin = makeMesh(`crutch_${cfg.tag}_detent_pin`, detentPinGeo, matTrim);
    detentPin.position.set(0, L.yClampY * 0.54, 0);

    const reflector = makeMesh(`crutch_${cfg.tag}_reflector`, reflectorCollarGeo, matReflector, false);
    reflector.position.set(0, L.yClampY - 0.060 * S, 0);

    const yClamp = markNamedPart(makeMesh(`crutch_${cfg.tag}_y_clamp`, yClampGeo, matShell));
    yClamp.position.set(0, L.yClampY, 0);

    const wingF = makeMesh(`crutch_${cfg.tag}_clamp_wing_f`, wingnutGeo, matTrim);
    wingF.position.set(0, L.yClampY, 0.022 * S);
    const wingB = makeMesh(`crutch_${cfg.tag}_clamp_wing_b`, wingnutGeo, matTrim);
    wingB.position.set(0, L.yClampY, -0.022 * S);

    const railA = markNamedPart(makeMesh(`crutch_${cfg.tag}_rail_outer`, railLeftGeo, matMetal));
    const railB = markNamedPart(makeMesh(`crutch_${cfg.tag}_rail_inner`, railRightGeo, matMetal));

    const handgrip = markNamedPart(makeMesh(`crutch_${cfg.tag}_handgrip`, gripGeo, matRubber));
    handgrip.rotation.z = -Math.PI * 0.5;
    handgrip.position.set(0, L.gripY, 0);

    const gCollarA = makeMesh(`crutch_${cfg.tag}_grip_collar_a`, gripCollarGeo, matTrim);
    gCollarA.rotation.z = -Math.PI * 0.5;
    gCollarA.position.set(0.044 * S, L.gripY, 0);

    const gCollarB = makeMesh(`crutch_${cfg.tag}_grip_collar_b`, gripCollarGeo, matTrim);
    gCollarB.rotation.z = Math.PI * 0.5;
    gCollarB.position.set(-0.044 * S, L.gripY, 0);

    const gripWing = makeMesh(`crutch_${cfg.tag}_grip_wingnut`, wingnutGeo, matTrim);
    gripWing.rotation.y = Math.PI * 0.5;
    gripWing.position.set(cfg.sgn * 0.068 * S, L.gripY, 0);

    const saddleBase = makeMesh(`crutch_${cfg.tag}_saddle_base`, saddleBaseGeo, matShell);
    saddleBase.position.set(0, L.padBaseY, 0);

    const saddlePad = markNamedPart(makeMesh(`crutch_${cfg.tag}_underarm_pad`, saddlePadGeo, matRubber));

    cg.add(
      ferrule, fCollar, lowerLeg, detentPin, reflector, yClamp,
      wingF, wingB, railA, railB, handgrip, gCollarA, gCollarB,
      gripWing, saddleBase, saddlePad
    );
  }

  ferruleGeo.dispose(); ferruleCollarGeo.dispose(); lowerLegGeo.dispose();
  reflectorCollarGeo.dispose(); detentPinGeo.dispose(); yClampGeo.dispose();
  wingnutGeo.dispose(); gripGeo.dispose(); gripCollarGeo.dispose();
  saddleBaseGeo.dispose(); saddlePadGeo.dispose(); railLeftGeo.dispose(); railRightGeo.dispose();

  const tagBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const idTag = markNamedPart(makeMesh('crutch_l_id_tag', tagBodyGeo, matShell));
  idTag.position.set(0.066 * S, L.gripY + (L.padBaseY - L.gripY) * 0.44, 0.014 * S);
  idTag.rotation.z = -0.06;
  crutchGroups.l.add(idTag);
  tagBodyGeo.dispose();

  makeStrutBetween('crutch_l_id_clip', [0.066 * S, L.gripY + (L.padBaseY - L.gripY) * 0.44, 0], [0.066 * S, L.gripY + (L.padBaseY - L.gripY) * 0.44, 0.014 * S], 0.0055 * S, matTrim, {
    parent: crutchGroups.l, embed: 0.005 * S
  });

  const matIdDecal = makeCanvasDecal('mat_crutch_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F8FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E8B99';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARD-04', w * 0.5, h * 0.20, w - 16);
    ctx2d.fillStyle = '#D9434E';
    ctx2d.fillRect(w * 0.43, h * 0.36, w * 0.14, h * 0.34);
    ctx2d.fillRect(w * 0.33, h * 0.46, w * 0.34, h * 0.14);
    ctx2d.fillStyle = '#33404D';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('REHAB', w * 0.5, h * 0.88, w - 16);
  }, { width: 128, height: 160, roughness: 0.38, metalness: 0.04 });
  mountSurfaceDecal('crutch_l_id_label', idTag, matIdDecal, [0.048 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: crutchGroups.l
  });

  if (hasAccessoryPouch) {
    const pouchY = L.gripY - 0.135 * S;
    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.128 * S, 0.056 * S, 0.014 * S, 2, 2.3));
    const pouchBody = markNamedPart(makeMesh('crutch_r_accessory_pouch', pouchGeo, matPouch));
    pouchBody.position.set(0, pouchY, 0.040 * S);
    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.042 * S, 0.062 * S, 0.010 * S, 2, 2.3));
    const pouchFlap = makeMesh('crutch_r_pouch_flap', flapGeo, matTrim);
    pouchFlap.position.set(0, pouchY + 0.048 * S, 0.042 * S);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const pouchClasp = makeMesh('crutch_r_pouch_clasp', claspGeo, matShell);
    pouchClasp.position.set(0, pouchY + 0.032 * S, 0.072 * S);

    const strapGeo = makeTaperedTube([
      [-0.048 * S, 0, 0],
      [-0.048 * S, 0, 0.028 * S],
      [0.048 * S, 0, 0.028 * S],
      [0.048 * S, 0, 0]
    ], 0.0065 * S, 10, 6, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true });
    const strapTop = makeMesh('crutch_r_pouch_strap_top', strapGeo, matRubber);
    strapTop.position.set(0, pouchY + 0.042 * S, 0);
    const strapBot = makeMesh('crutch_r_pouch_strap_bot', strapGeo, matRubber);
    strapBot.position.set(0, pouchY - 0.036 * S, 0);

    crutchGroups.r.add(pouchBody, pouchFlap, pouchClasp, strapTop, strapBot);
    pouchGeo.dispose(); flapGeo.dispose(); claspGeo.dispose(); strapGeo.dispose();
  }

  if (hasFloorStand) {
    const standPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standPlinthH, L.standD, 0.014 * S, 2, L.smoothness));
    const standPlinth = markNamedPart(makeMesh('stand_base_plinth', standPlinthGeo, matShell));
    standPlinth.position.set(0, L.standFootH + L.standPlinthH * 0.5 - 0.002 * S, 0);
    animGroup.add(standPlinth);
    standPlinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.019 * S, L.standFootH + 0.004 * S], [0, L.standFootH + 0.004 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.standW * 0.5 - 0.045 * S), 0, sz * (L.standD * 0.5 - 0.038 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rFerruleBase + 0.012 * S, 0], [L.rFerruleBase + 0.010 * S, 0.018 * S],
      [L.rFerruleBase + 0.002 * S, 0.018 * S], [L.rFerruleBase + 0.002 * S, 0.004 * S], [0, 0.004 * S]
    ], 14);
    for (const cfg of crutchConfigs) {
      const cup = makeMesh(`stand_ferrule_cup_${cfg.tag}`, cupGeo, matTrim);
      cup.position.set(cfg.x, L.standTopY - 0.002 * S, cfg.z);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const postH = L.standPostTopY - L.standTopY + 0.012 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.019 * S, 0.032 * S], [0.016 * S, postH], [0, postH]
    ], 12);
    const standPost = markNamedPart(makeMesh('stand_center_post', postGeo, matMetal));
    standPost.position.set(0, L.standTopY - 0.010 * S, L.standPostZ);
    animGroup.add(standPost);
    postGeo.dispose();

    const loopGeo = makeTaperedTube([
      [-0.042 * S, L.standPostTopY - 0.006 * S, L.standPostZ],
      [-0.048 * S, L.standPostTopY + 0.048 * S, L.standPostZ],
      [0, L.standPostTopY + 0.068 * S, L.standPostZ],
      [0.048 * S, L.standPostTopY + 0.048 * S, L.standPostZ],
      [0.042 * S, L.standPostTopY - 0.006 * S, L.standPostZ]
    ], 0.010 * S, 12, 8, { capEnds: true });
    const handleLoop = markNamedPart(makeMesh('stand_carry_loop', loopGeo, matRubber));
    animGroup.add(handleLoop);
    loopGeo.dispose();

    const clampHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const clampHub = makeMesh('stand_clamp_hub', clampHubGeo, matShell);
    clampHub.position.set(0, L.standClampY, L.standPostZ);
    animGroup.add(clampHub);
    clampHubGeo.dispose();

    const cClipGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rLeg + 0.010 * S, -0.014 * S],
      [L.rLeg + 0.010 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const cfg of crutchConfigs) {
      makeStrutBetween(
        `stand_clamp_arm_${cfg.tag}`,
        [0, L.standClampY, L.standPostZ],
        [cfg.x, L.standClampY, cfg.z],
        0.009 * S,
        matTrim,
        { parent: animGroup, embed: 0.010 * S }
      );
      const cClip = makeMesh(`stand_shaft_collar_${cfg.tag}`, cClipGeo, matShell);
      cClip.position.set(cfg.x, L.standClampY, cfg.z);
      animGroup.add(cClip);
    }
    cClipGeo.dispose();

    const rearHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.028 * S, 0.006 * S, 1, 2.5));
    const rearHook = makeMesh('stand_rear_hook', rearHookGeo, matTrim);
    rearHook.position.set(0, L.standClampY, L.standPostZ - 0.028 * S);
    animGroup.add(rearHook);
    rearHookGeo.dispose();

    const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const badgeFrame = makeMesh('stand_front_badge', badgeFrameGeo, matTrim);
    mountOnBounds(badgeFrame, standPlinth, '+z', 0.002 * S, [0, 0, 0], animGroup);
    badgeFrameGeo.dispose();

    const matStandDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EEF4F7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D9434E';
      ctx2d.fillRect(16, 10, 12, h - 20);
      ctx2d.fillRect(6, h * 0.5 - 6, 32, 12);
      ctx2d.fillStyle = '#24313D';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CLINIC REHAB', 48, h * 0.67, w - 58);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.05 });
    mountSurfaceDecal('stand_badge_label', badgeFrame, matStandDecal, [0.132 * S, 0.020 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  addSocket('grip_l', crutchGroups.l, [0, L.gripY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('grip_r', crutchGroups.r, [0, L.gripY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crutchBaseY + L.crutchH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crutch_pair_main',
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