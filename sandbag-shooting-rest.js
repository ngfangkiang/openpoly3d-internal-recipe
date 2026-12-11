// Asset: sandbag_shooting_rest | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Benchrest front V-cradle + rear rabbit-ear squeeze sandbag rest with non-slip mat & side range kit.

export const meta = {
  id: 'sandbag_shooting_rest',
  name: 'Sandbag Shooting Rest',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_rest', 'customizable_colorway', 'tactical_prop'],
  sceneTags: ['outdoor', 'range', 'sandbag', 'benchrest', 'tactical', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front V-cradle suede channel for resting a rifle forend or optical spotting prop',
    slot_1: 'Rear rabbit-ear squeeze cradle or aft bench zone for buttstock support or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'coyote_tan', 'charcoal_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasRearBag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRangeKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Benchrest Set',
      values: { colorway: 'olive_drab', accentColor: '', bagHeight: 0.24, hasRearBag: true, hasRangeKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Front Bag',
      values: { colorway: 'coyote_tan', accentColor: '', bagHeight: 0.18, hasRearBag: false, hasRangeKit: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Pro Benchrest Kit',
      values: { colorway: 'coyote_tan', accentColor: '', bagHeight: 0.32, hasRearBag: true, hasRangeKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Range Tritium Kit',
      values: { colorway: 'charcoal_tactical', accentColor: '#00E5FF', bagHeight: 0.26, hasRearBag: true, hasRangeKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Dual-Bag Pair',
      values: { colorway: 'charcoal_tactical', accentColor: '#FF9E2C', bagHeight: 0.22, hasRearBag: true, hasRangeKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_shooting_bench',
    'spotting_scope_tripod',
    'metal_ammo_canister',
    'range_target_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'charcoal_tactical'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.18, 0.32, 0.24);
  const hasRearBag = options.hasRearBag !== undefined ? Boolean(options.hasRearBag) : true;
  const hasRangeKit = options.hasRangeKit !== undefined ? Boolean(options.hasRangeKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasRearBag, hasRangeKit, nightMode, scale: scaleVal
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
    olive_drab: {
      canvas: '#4D5B42',
      leather: '#6B482D',
      webbing: '#353E30',
      rubber: '#2A2E33',
      steel: '#444C56',
      brass: '#D4A24C',
      tritium: '#3FB950',
      patchBg: '#394531',
      patchInk: '#E8DFC8'
    },
    coyote_tan: {
      canvas: '#A6875E',
      leather: '#6E4726',
      webbing: '#6E583D',
      rubber: '#2E2C29',
      steel: '#494E56',
      brass: '#D8A84E',
      tritium: '#FF9E2C',
      patchBg: '#7A6141',
      patchInk: '#FFF6E5'
    },
    charcoal_tactical: {
      canvas: '#3D444E',
      leather: '#52443A',
      webbing: '#282D34',
      rubber: '#22262B',
      steel: '#8A96A6',
      brass: '#C99A44',
      tritium: '#00E5FF',
      patchBg: '#2A3038',
      patchInk: '#D6E2EE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const tritiumHex = resolveHex(accentColor, pal.tritium);

  const S = scaleVal;
  const matW = 0.44 * S;
  const matH = 0.015 * S;
  const matD = hasRearBag ? 0.68 * S : 0.38 * S;
  const matZ = hasRearBag ? -0.05 * S : 0;
  const baseY = hasRangeKit ? (matH - 0.003 * S) : 0;

  const frontZ = hasRearBag ? 0.13 * S : 0;
  const fW = 0.28 * S;
  const fD = 0.22 * S;
  const fSkidH = 0.016 * S;
  const fBodyH = bagHeight * 0.66 * S;
  const fBodyCenterY = baseY + fSkidH * 0.72 + fBodyH * 0.5;
  const fTopY = baseY + fSkidH * 0.72 + fBodyH;
  const fEarW = 0.086 * S;
  const fEarH = bagHeight * 0.42 * S;
  const fEarD = fD * 0.84;
  const fCradleY = fTopY + fEarH * 0.18;

  const rearZ = -0.22 * S;
  const rW = 0.175 * S;
  const rD = 0.165 * S;
  const rSkidH = 0.014 * S;
  const rBodyH = bagHeight * 0.54 * S;
  const rBodyCenterY = baseY + rSkidH * 0.72 + rBodyH * 0.5;
  const rTopY = baseY + rSkidH * 0.72 + rBodyH;
  const rEarW = 0.056 * S;
  const rEarH = bagHeight * 0.34 * S;
  const rEarD = rD * 0.78;
  const rCradleY = rTopY + rEarH * 0.16;

  const L = strictLayout({
    S, matW, matH, matD, matZ, baseY,
    frontZ, fW, fD, fSkidH, fBodyH, fBodyCenterY, fTopY, fEarW, fEarH, fEarD, fCradleY,
    rearZ, rW, rD, rSkidH, rBodyH, rBodyCenterY, rTopY, rEarW, rEarH, rEarD, rCradleY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.30);

  const matCanvas = makeMat('mat_bag_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_bag_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.5,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matWebbing = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.45
  });
  const matRubber = makeMat('mat_base_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.42
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matTritium = makeMat('mat_tritium_glow', 'emissive_core', {
    color: tritiumHex, roughness: 0.14, metalness: 0.12,
    emissive: tritiumHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: tritiumHex, dayEmissiveIntensity: 0.18,
    nightEmissive: tritiumHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const tHex = rHex(applied.accentColor, p.tritium);
    if (matByName.mat_bag_canvas) matByName.mat_bag_canvas.color.set(p.canvas);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.webbing);
    if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.rubber);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_tritium_glow) {
      matByName.mat_tritium_glow.color.set(tHex);
      setDayEmissive(matByName.mat_tritium_glow, tHex, 0.18);
      setNightEmissive(matByName.mat_tritium_glow, tHex, 1.35);
    }
  });

  const matSpecPatch = makeCanvasDecal('mat_rest_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.patchBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.patchInk;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([10, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = pal.patchInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BENCH REST', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CAL-01 // LEVEL', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02 });

  const matAlignTick = makeCanvasDecal('mat_cradle_tick_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.stroke();
    for (let i = 1; i <= 3; i++) {
      const y = (h / 4) * i;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.25, y);
      ctx2d.lineTo(w * 0.75, y);
      ctx2d.stroke();
    }
  }, { width: 128, height: 256, roughness: 0.70, metalness: 0.02 });

  const rStud = 0.0085 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  const rRing = 0.017 * S;
  const dRingGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 8, 14);

  // ---- 1. Non-Slip Bench Mat (Range Kit) ----
  const matGroup = makeGroup('bench_mat_group');
  if (hasRangeKit) {
    const benchMatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW, L.matH, L.matD, 0.012 * S, {
      segments: 2, smoothness: 2.45
    }));
    const benchMatMesh = markNamedPart(makeMesh('bench_mat_body', benchMatGeo, matRubber));
    benchMatMesh.position.set(0, L.matH * 0.5, L.matZ);
    matGroup.add(benchMatMesh);
    benchMatGeo.dispose();

    const grommetGeo = makeLatheProfile([
      [0.005 * S, 0], [0.013 * S, 0], [0.013 * S, 0.005 * S], [0.006 * S, 0.005 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const grom = makeMesh(`mat_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
        grom.position.set(sx * (L.matW * 0.5 - 0.032 * S), L.matH - 0.001 * S, L.matZ + sz * (L.matD * 0.5 - 0.032 * S));
        matGroup.add(grom);
      }
    }
    grommetGeo.dispose();
    animGroup.add(matGroup);
  }

  // ---- 2. Front V-Cradle Sandbag Assembly ----
  const frontGroup = makeGroup('front_sandbag_group');
  animGroup.add(frontGroup);

  const fSkidGeo = makeRoundedBox(L.fW * 0.96, L.fSkidH, L.fD * 0.96, 0.012 * S, {
    segments: 2, smoothness: 2.35
  });
  const fSkidMesh = markNamedPart(makeMesh('front_bag_skid', fSkidGeo, matLeather));
  fSkidMesh.position.set(0, L.baseY + L.fSkidH * 0.5, L.frontZ);
  frontGroup.add(fSkidMesh);
  fSkidGeo.dispose();

  const fBellyGeo = makeRoundedBox(L.fW, L.fBodyH, L.fD, 0.042 * S, {
    segments: 3, smoothness: smoothVal, taper: 0.88
  });
  const fBellyMesh = markNamedPart(makeMesh('front_bag_belly', fBellyGeo, matCanvas));
  fBellyMesh.position.set(0, L.fBodyCenterY, L.frontZ);
  frontGroup.add(fBellyMesh);
  fBellyGeo.dispose();

  const fEarGeo = makeRoundedBox(L.fEarW, L.fEarH, L.fEarD, 0.026 * S, {
    segments: 3, smoothness: 2.25, taper: 0.80
  });
  const fCheekGeo = makeRoundedBox(0.016 * S, L.fEarH * 0.76, L.fEarD * 0.88, 0.006 * S, {
    segments: 2, smoothness: 2.35
  });
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`front_cradle_ear_${sx > 0 ? 'l' : 'r'}`, fEarGeo, matCanvas));
    ear.position.set(sx * (L.fW * 0.275), L.fTopY + L.fEarH * 0.34, L.frontZ);
    ear.rotation.z = -sx * 0.14;
    frontGroup.add(ear);

    const cheek = makeMesh(`front_cradle_suede_${sx > 0 ? 'l' : 'r'}`, fCheekGeo, matLeather);
    cheek.position.set(sx * (L.fW * 0.135), L.fTopY + L.fEarH * 0.34, L.frontZ);
    cheek.rotation.z = -sx * 0.14;
    frontGroup.add(cheek);
  }
  fEarGeo.dispose();
  fCheekGeo.dispose();

  const saddlePts = [
    [-L.fW * 0.16, 0.036 * S],
    [-L.fW * 0.11, 0.006 * S],
    [-L.fW * 0.055, -0.008 * S],
    [L.fW * 0.055, -0.008 * S],
    [L.fW * 0.11, 0.006 * S],
    [L.fW * 0.16, 0.036 * S],
    [L.fW * 0.13, 0.044 * S],
    [L.fW * 0.05, 0.006 * S],
    [-L.fW * 0.05, 0.006 * S],
    [-L.fW * 0.13, 0.044 * S]
  ];
  const fSaddleGeo = makeBeveledExtrude(saddlePts, L.fEarD * 0.96, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const fSaddleMesh = markNamedPart(makeMesh('front_cradle_liner', fSaddleGeo, matLeather));
  fSaddleMesh.position.set(0, L.fTopY + 0.002 * S, L.frontZ);
  frontGroup.add(fSaddleMesh);
  fSaddleGeo.dispose();

  mountSurfaceDecal('front_cradle_ticks', fSaddleMesh, matAlignTick, [0.055 * S, L.fEarD * 0.72], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: frontGroup
  });

  // Waist compression webbing belt + front buckle + corner gussets
  const cinchGeo = makeRoundedBox(L.fW + 0.012 * S, 0.032 * S, L.fD + 0.012 * S, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const cinchMesh = markNamedPart(makeMesh('front_cinch_strap', cinchGeo, matWebbing));
  cinchMesh.position.set(0, L.fBodyCenterY - L.fBodyH * 0.12, L.frontZ);
  frontGroup.add(cinchMesh);
  cinchGeo.dispose();

  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.014 * S, 0.005 * S, {
    segments: 1, smoothness: 2.8
  }));
  const frontBuckle = markNamedPart(makeMesh('front_cinch_buckle', buckleFrameGeo, matSteel));
  frontBuckle.position.set(0, L.fBodyCenterY - L.fBodyH * 0.12, L.frontZ + L.fD * 0.5 + 0.010 * S);
  frontGroup.add(frontBuckle);
  buckleFrameGeo.dispose();

  const bucklePinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.034 * S, 8);
  const bucklePin = makeMesh('front_buckle_pin', bucklePinGeo, matBrass);
  bucklePin.position.set(0, L.fBodyCenterY - L.fBodyH * 0.12, L.frontZ + L.fD * 0.5 + 0.016 * S);
  frontGroup.add(bucklePin);
  bucklePinGeo.dispose();

  // Front spec patch decal on unobstructed upper front face
  mountSurfaceDecal('front_spec_patch', fBellyMesh, matSpecPatch, [L.fW * 0.48, L.fBodyH * 0.34], {
    face: '+z',
    offsetUV: [0, L.fBodyH * 0.18],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: frontGroup
  });

  // Front lip tritium alignment sight pip
  const pipBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.016 * S, 0.004 * S, {
    segments: 1, smoothness: 2.6
  }));
  const pipBezel = makeMesh('front_align_bezel', pipBezelGeo, matSteel);
  pipBezel.position.set(0, L.fTopY + 0.006 * S, L.frontZ + L.fEarD * 0.48);
  frontGroup.add(pipBezel);
  pipBezelGeo.dispose();

  const pipCoreGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.014 * S, 8);
  const pipCore = makeMesh('front_align_tritium', pipCoreGeo, matTritium, false);
  pipCore.rotation.z = Math.PI * 0.5;
  pipCore.position.set(0, L.fTopY + 0.010 * S, L.frontZ + L.fEarD * 0.50);
  frontGroup.add(pipCore);
  pipCoreGeo.dispose();

  // Left & Right webbing carry handles + stitched anchor pads + brass studs
  const anchorPadGeo = makeRoundedBox(0.014 * S, 0.030 * S, 0.032 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
  for (const sx of [-1, 1]) {
    const xSide = sx * (L.fW * 0.47);
    const handlePts = [
      [xSide - sx * 0.006 * S, L.fBodyCenterY + 0.018 * S, L.frontZ - 0.048 * S],
      [xSide + sx * 0.026 * S, L.fBodyCenterY + 0.024 * S, L.frontZ - 0.022 * S],
      [xSide + sx * 0.026 * S, L.fBodyCenterY + 0.024 * S, L.frontZ + 0.022 * S],
      [xSide - sx * 0.006 * S, L.fBodyCenterY + 0.018 * S, L.frontZ + 0.048 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, {
      profile: 'strap', aspect: 0.38, normalHint: [sx, 0, 0]
    });
    const handleMesh = markNamedPart(makeMesh(`front_carry_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWebbing));
    frontGroup.add(handleMesh);
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`handle_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matLeather);
      pad.position.set(xSide, L.fBodyCenterY + 0.018 * S, L.frontZ + sz * 0.048 * S);
      frontGroup.add(pad);

      const stud = makeMesh(`handle_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(xSide + sx * 0.008 * S, L.fBodyCenterY + 0.018 * S, L.frontZ + sz * 0.048 * S);
      frontGroup.add(stud);
    }
  }
  anchorPadGeo.dispose();

  // Rear fill-spout folded flap + snap stud + D-ring on front bag back (-Z)
  const fillFlapGeo = makeRoundedBox(0.088 * S, 0.052 * S, 0.020 * S, 0.007 * S, {
    segments: 2, smoothness: 2.35
  });
  const fillFlap = markNamedPart(makeMesh('front_fill_spout_flap', fillFlapGeo, matLeather));
  fillFlap.position.set(0, L.fBodyCenterY + L.fBodyH * 0.14, L.frontZ - L.fD * 0.48);
  fillFlap.rotation.x = 0.16;
  frontGroup.add(fillFlap);
  fillFlapGeo.dispose();

  const fillStud = makeMesh('front_fill_snap_stud', studGeo, matBrass);
  fillStud.position.set(0, L.fBodyCenterY + L.fBodyH * 0.11, L.frontZ - L.fD * 0.50 - 0.008 * S);
  frontGroup.add(fillStud);

  const frontBackRing = makeMesh('front_tether_dring', dRingGeo, matSteel);
  frontBackRing.position.set(0, L.fBodyCenterY - L.fBodyH * 0.14, L.frontZ - L.fD * 0.50 - 0.012 * S);
  frontBackRing.rotation.x = Math.PI * 0.5;
  frontGroup.add(frontBackRing);

  // ---- 3. Side Range Kit (Asymmetric MOLLE Pouch + Brass Bubble Spirit Level) ----
  if (hasRangeKit) {
    const pouchX = L.fW * 0.49 + 0.024 * S;
    const pouchY = L.fBodyCenterY - 0.006 * S;
    const pouchZ = L.frontZ - 0.015 * S;

    const pouchBodyGeo = makeRoundedBox(0.052 * S, 0.082 * S, 0.095 * S, 0.010 * S, {
      segments: 2, smoothness: 2.35
    });
    const pouchBody = markNamedPart(makeMesh('side_range_pouch', pouchBodyGeo, matCanvas));
    pouchBody.position.set(pouchX, pouchY, pouchZ);
    frontGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.058 * S, 0.028 * S, 0.098 * S, 0.008 * S, {
      segments: 2, smoothness: 2.4
    });
    const pouchFlap = makeMesh('side_pouch_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(pouchX + 0.003 * S, pouchY + 0.032 * S, pouchZ);
    frontGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchStud = makeMesh('side_pouch_snap', studGeo, matBrass);
    pouchStud.position.set(pouchX + 0.032 * S, pouchY + 0.028 * S, pouchZ);
    frontGroup.add(pouchStud);

    // Brass spirit-level bar mounted on top of the side pouch
    const levelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.072 * S, 0.004 * S, {
      segments: 1, smoothness: 2.7
    }));
    const levelBase = markNamedPart(makeMesh('spirit_level_housing', levelBaseGeo, matBrass));
    levelBase.position.set(pouchX + 0.002 * S, pouchY + 0.053 * S, pouchZ);
    frontGroup.add(levelBase);
    levelBaseGeo.dispose();

    const rVial = 0.0068 * S;
    const vialCoreGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, 0.044 * S, 10);
    const vialCore = makeMesh('spirit_level_tritium', vialCoreGeo, matTritium, false);
    vialCore.rotation.x = Math.PI * 0.5;
    vialCore.position.set(pouchX + 0.002 * S, pouchY + 0.060 * S, pouchZ);
    frontGroup.add(vialCore);
    vialCoreGeo.dispose();

    const vialGlassGeo = new THREE.CylinderGeometry(rVial, rVial, 0.050 * S, 10);
    const vialGlass = makeMesh('spirit_level_glass', vialGlassGeo, matGlass, false);
    vialGlass.rotation.x = Math.PI * 0.5;
    vialGlass.position.set(pouchX + 0.002 * S, pouchY + 0.060 * S, pouchZ);
    frontGroup.add(vialGlass);
    vialGlassGeo.dispose();
  }

  // ---- 4. Rear Rabbit-Ear Squeeze Sandbag + Tether Assembly ----
  const rearGroup = makeGroup('rear_sandbag_group');
  if (hasRearBag) {
    animGroup.add(rearGroup);

    const rSkidGeo = makeRoundedBox(L.rW * 0.95, L.rSkidH, L.rD * 0.95, 0.010 * S, {
      segments: 2, smoothness: 2.35
    });
    const rSkidMesh = markNamedPart(makeMesh('rear_bag_skid', rSkidGeo, matLeather));
    rSkidMesh.position.set(0, L.baseY + L.rSkidH * 0.5, L.rearZ);
    rearGroup.add(rSkidMesh);
    rSkidGeo.dispose();

    const rBellyGeo = makeRoundedBox(L.rW, L.rBodyH, L.rD, 0.032 * S, {
      segments: 3, smoothness: smoothVal, taper: 0.86
    });
    const rBellyMesh = markNamedPart(makeMesh('rear_bag_belly', rBellyGeo, matCanvas));
    rBellyMesh.position.set(0, L.rBodyCenterY, L.rearZ);
    rearGroup.add(rBellyMesh);
    rBellyGeo.dispose();

    const rCinchGeo = makeRoundedBox(L.rW + 0.010 * S, 0.024 * S, L.rD + 0.010 * S, 0.014 * S, {
      segments: 2, smoothness: 2.35, taper: 0.96
    });
    const rCinchMesh = makeMesh('rear_cinch_strap', rCinchGeo, matWebbing);
    rCinchMesh.position.set(0, L.rBodyCenterY - L.rBodyH * 0.14, L.rearZ);
    rearGroup.add(rCinchMesh);
    rCinchGeo.dispose();

    const rEarGeo = makeRoundedBox(L.rEarW, L.rEarH, L.rEarD, 0.018 * S, {
      segments: 3, smoothness: 2.25, taper: 0.72
    });
    for (const sx of [-1, 1]) {
      const rEar = markNamedPart(makeMesh(`rear_rabbit_ear_${sx > 0 ? 'l' : 'r'}`, rEarGeo, matLeather));
      rEar.position.set(sx * (L.rW * 0.24), L.rTopY + L.rEarH * 0.34, L.rearZ);
      rEar.rotation.z = -sx * 0.12;
      rearGroup.add(rEar);
    }
    rEarGeo.dispose();

    const rBridgeGeo = makeRoundedBox(L.rW * 0.42, 0.016 * S, L.rEarD * 0.92, 0.006 * S, {
      segments: 2, smoothness: 2.3
    });
    const rBridge = makeMesh('rear_ear_bridge', rBridgeGeo, matLeather);
    rBridge.position.set(0, L.rTopY + 0.004 * S, L.rearZ);
    rearGroup.add(rBridge);
    rBridgeGeo.dispose();

    const rearFrontRing = makeMesh('rear_tether_dring', dRingGeo, matSteel);
    rearFrontRing.position.set(0, L.rBodyCenterY - L.rBodyH * 0.14, L.rearZ + L.rD * 0.50 + 0.010 * S);
    rearFrontRing.rotation.x = Math.PI * 0.5;
    rearGroup.add(rearFrontRing);

    // Rear squeeze carry loop (-Z)
    const rearLoopPts = [
      [-0.036 * S, L.rBodyCenterY + 0.006 * S, L.rearZ - L.rD * 0.46],
      [-0.022 * S, L.rBodyCenterY + 0.012 * S, L.rearZ - L.rD * 0.50 - 0.028 * S],
      [0.022 * S, L.rBodyCenterY + 0.012 * S, L.rearZ - L.rD * 0.50 - 0.028 * S],
      [0.036 * S, L.rBodyCenterY + 0.006 * S, L.rearZ - L.rD * 0.46]
    ];
    const rearLoopGeo = makeTaperedTube(rearLoopPts, 0.009 * S, 10, 8, {
      profile: 'strap', aspect: 0.40, normalHint: [0, 1, 0]
    });
    const rearLoop = markNamedPart(makeMesh('rear_carry_loop', rearLoopGeo, matWebbing));
    rearGroup.add(rearLoop);
    rearLoopGeo.dispose();

    // Quick-release connecting tether strap between front and rear bags
    const zFrontHook = L.frontZ - L.fD * 0.50 - 0.012 * S;
    const zRearHook = L.rearZ + L.rD * 0.50 + 0.010 * S;
    const zMidHook = (zFrontHook + zRearHook) * 0.5;
    const yFrontHook = L.fBodyCenterY - L.fBodyH * 0.14;
    const yRearHook = L.rBodyCenterY - L.rBodyH * 0.14;
    const yDip = Math.max(L.baseY + 0.014 * S, Math.min(yFrontHook, yRearHook) - 0.022 * S);

    const tetherPts = [
      [0, yFrontHook, zFrontHook],
      [0, (yFrontHook + yDip) * 0.5, zFrontHook + (zMidHook - zFrontHook) * 0.45],
      [0, yDip, zMidHook],
      [0, (yRearHook + yDip) * 0.5, zRearHook + (zMidHook - zRearHook) * 0.45],
      [0, yRearHook, zRearHook]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.010 * S, 12, 8, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    });
    const tetherMesh = markNamedPart(makeMesh('bag_tether_strap', tetherGeo, matWebbing));
    animGroup.add(tetherMesh);
    tetherGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.042 * S, 0.004 * S, {
      segments: 1, smoothness: 2.7
    }));
    const tetherClip = markNamedPart(makeMesh('tether_quick_clip', clipGeo, matSteel));
    tetherClip.position.set(0, yDip + 0.003 * S, zMidHook);
    animGroup.add(tetherClip);
    clipGeo.dispose();
  }

  studGeo.dispose();
  dRingGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.fCradleY, L.frontZ], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasRearBag ? L.rCradleY : (L.baseY + 0.02 * S), hasRearBag ? L.rearZ : (L.frontZ - L.fD * 0.65)], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup']
  });

  addAutoCollider(frontGroup, {
    name: 'col_front_sandbag',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasRearBag) {
    addAutoCollider(rearGroup, {
      name: 'col_rear_sandbag',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (hasRangeKit) {
    addAutoCollider(matGroup, {
      name: 'col_bench_mat',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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