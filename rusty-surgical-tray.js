// Asset: rusty_surgical_tray | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'rusty_surgical_tray',
  name: 'Rusty Surgical Tray',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'evidence_prop', 'customizable_colorway'],
  sceneTags: ['surgical', 'tray', 'rusty', 'medical', 'forensic', 'horror', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the surgical tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_enamel',
      options: ['rusted_enamel', 'asylum_steel', 'copper_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.40,
      max: 0.62,
      step: 0.02
    },
    hasVialAndSyringe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGauzeAndTag: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Enamel Surgical Tray',
      values: { colorway: 'rusted_enamel', accentColor: '', trayWidth: 0.50, hasVialAndSyringe: true, hasGauzeAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Asylum Instrument Tray',
      values: { colorway: 'asylum_steel', accentColor: '', trayWidth: 0.40, hasVialAndSyringe: false, hasGauzeAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Verdigris Autopsy Kit',
      values: { colorway: 'copper_verdigris', accentColor: '', trayWidth: 0.62, hasVialAndSyringe: true, hasGauzeAndTag: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Luminous Serum Evidence Tray',
      values: { colorway: 'asylum_steel', accentColor: '#00E5FF', trayWidth: 0.52, hasVialAndSyringe: true, hasGauzeAndTag: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bandage & Clinic Chart Tray',
      values: { colorway: 'copper_verdigris', accentColor: '#FF9E2C', trayWidth: 0.46, hasVialAndSyringe: false, hasGauzeAndTag: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_ether_bottle',
    'rusted_bone_saw',
    'asylum_patient_chart',
    'brass_magnifying_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_enamel', 'asylum_steel', 'copper_verdigris'], 'rusted_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.40, 0.62, 0.50);
  const hasVialAndSyringe = options.hasVialAndSyringe !== undefined ? Boolean(options.hasVialAndSyringe) : true;
  const hasGauzeAndTag = options.hasGauzeAndTag !== undefined ? Boolean(options.hasGauzeAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasVialAndSyringe, hasGauzeAndTag, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    rusted_enamel:    { tray: '#8D9596', rust: '#7A3E24', steel: '#B4BEC4', rubber: '#33383F', gauze: '#DDD4C0', serum: '#C93B4B', tag: '#E5D8B8' },
    asylum_steel:     { tray: '#737D87', rust: '#633B28', steel: '#C2CCD6', rubber: '#2B3038', gauze: '#D5D2C8', serum: '#3B9E78', tag: '#DCD7C5' },
    copper_verdigris: { tray: '#7C8C82', rust: '#6E462B', steel: '#C8B08A', rubber: '#3A322C', gauze: '#E2D4BA', serum: '#D9822B', tag: '#EADCC2' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_enamel;
  const serumHex = resolveHex(accentColor, pal.serum);

  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.044 * S;
  const footH = 0.008 * S;
  const wallThick = 0.022 * S;
  const recessDepth = 0.030 * S;
  const cavityY = footH + trayH - recessDepth;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const rRim = 0.0065 * S;
  const rVial = 0.029 * S;
  const vialH = 0.082 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth, cavityY,
    innerW, innerD, rRim, rVial, vialH, hasVialAndSyringe, hasGauzeAndTag
  });

  const matTray = makeMat('mat_tray_enamel', 'primary_surface', {
    color: pal.tray, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.72,
    weathering: roleProfile.weatheringPreset === 'none' ? 'subtle' : roleProfile.weatheringPreset,
    microKind: 'panel_lines'
  });
  const matRust = makeMat('mat_tray_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.88, metalness: 0.14,
    weathering: 'subtle', microKind: 'stone'
  });
  const matSteel = makeMat('mat_surgical_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matGauze = makeMat('mat_gauze_cloth', 'cloth_accent', {
    color: pal.gauze, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_vial_stopper', 'wood_natural', {
    color: '#7A5438', roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D8EFEA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matSerum = makeMat('mat_tray_serum', 'emissive_core', {
    color: serumHex, roughness: 0.14, metalness: 0.06,
    emissive: serumHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: serumHex, dayEmissiveIntensity: 0.22,
    nightEmissive: serumHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matPaper = makeMat('mat_clinic_tag', 'cloth_accent', {
    color: pal.tag, roughness: 0.80, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_enamel;
    const sHex = rHex(applied.accentColor, p.serum);
    if (matByName.mat_tray_enamel) matByName.mat_tray_enamel.color.set(p.tray);
    if (matByName.mat_tray_rust) matByName.mat_tray_rust.color.set(p.rust);
    if (matByName.mat_surgical_steel) matByName.mat_surgical_steel.color.set(p.steel);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_gauze_cloth) matByName.mat_gauze_cloth.color.set(p.gauze);
    if (matByName.mat_clinic_tag) matByName.mat_clinic_tag.color.set(p.tag);
    if (matByName.mat_tray_serum) {
      matByName.mat_tray_serum.color.set(sHex);
      setDayEmissive(matByName.mat_tray_serum, sHex, 0.22);
      setNightEmissive(matByName.mat_tray_serum, sHex, 1.35);
    }
  });

  // 1. Primary Recessed Surgical Tray Body + Rubber Feet + Rolled Rim + Handles
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('surgical_tray_body', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, L.footH * 0.65], [0.014 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
  ], 10);
  for (const [fx, fz, tag] of [
    [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
  ]) {
    const foot = makeMesh(`tray_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx * (L.trayW * 0.5 - 0.036 * S), 0, fz * (L.trayD * 0.5 - 0.034 * S));
    animGroup.add(foot);
  }
  footGeo.dispose();

  const rimY = L.footH + L.trayH + 0.002 * S;
  const rimHalfW = L.trayW * 0.5 - 0.006 * S;
  const rimHalfD = L.trayD * 0.5 - 0.006 * S;
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.008 * S, L.rRim * 1.4, L.rRim * 1.8, 0.003 * S, 1, 2.5));
  for (const [sz, tag] of [[1, 'front'], [-1, 'back']]) {
    const rim = makeMesh(`tray_rim_${tag}`, rimLongGeo, matRust);
    rim.position.set(0, rimY, sz * rimHalfD);
    animGroup.add(rim);
  }
  rimLongGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRim * 1.8, L.rRim * 1.4, L.trayD - 0.016 * S, 0.003 * S, 1, 2.5));
  for (const [sx, tag] of [[-1, 'left'], [1, 'right']]) {
    const rim = makeMesh(`tray_rim_${tag}`, rimSideGeo, matRust);
    rim.position.set(sx * rimHalfW, rimY, 0);
    animGroup.add(rim);
  }
  rimSideGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [sx, sideTag] of [[-1, 'l'], [1, 'r']]) {
    const wallX = sx * (L.trayW * 0.5 - 0.004 * S);
    const outX = sx * (L.trayW * 0.5 + 0.026 * S);
    const hY = L.footH + L.trayH * 0.62;
    const handlePts = [
      [wallX, hY, -0.052 * S],
      [outX, hY + 0.006 * S, -0.044 * S],
      [outX + sx * 0.004 * S, hY + 0.008 * S, 0],
      [outX, hY + 0.006 * S, 0.044 * S],
      [wallX, hY, 0.052 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matRust)));
    handleGeo.dispose();

    for (const [rz, rTag] of [[-0.052 * S, 'b'], [0.052 * S, 'f']]) {
      const riv = makeMesh(`tray_handle_rivet_${sideTag}_${rTag}`, rivetGeo, matSteel);
      riv.position.set(sx * (L.trayW * 0.5 + 0.001 * S), hY, rz);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Localized corrosion patina blisters (front corner, inner floor stain, rear wall detail)
  for (const [idx, px, py, pz, sx, sy, sz] of [
    [1, -L.trayW * 0.36, L.footH + L.trayH * 0.46, -L.trayD * 0.5 - 0.001 * S, 0.045, 0.016, 0.006],
    [2, L.trayW * 0.32, L.footH + L.trayH * 0.54, -L.trayD * 0.5 - 0.001 * S, 0.036, 0.014, 0.006],
    [3, -L.innerW * 0.36, L.cavityY + 0.0015 * S, -L.innerD * 0.34, 0.042, 0.003, 0.032]
  ]) {
    const rustGeo = makeSmoothBlob(0.5 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: sx * 2, scaleY: sy * 2, scaleZ: sz * 2, seed: 10 + idx });
    const rustPatch = makeMesh(`tray_rust_patch_${idx}`, rustGeo, matRust, false);
    rustPatch.position.set(px, py, pz);
    animGroup.add(rustPatch);
    rustGeo.dispose();
  }

  // Front stamped hospital nameplate decal
  const matPlateDecal = makeCanvasDecal('mat_tray_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383C3E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6240';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D9CBB0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD 4B // SURGICAL', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.30 });
  mountSurfaceDecal('tray_front_nameplate', trayMesh, matPlateDecal, [0.14 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Surgical Scalpel (Left-Outer Zone: x = -0.34 * innerW)
  const scalpelGrp = markNamedPart(makeGroup('surgical_scalpel'));
  scalpelGrp.position.set(-L.innerW * 0.34, L.cavityY + 0.0055 * S, 0.012 * S);
  scalpelGrp.rotation.y = 0.08;
  animGroup.add(scalpelGrp);

  const scalpelHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.006 * S, 0.115 * S, 0.0025 * S, 1, 2.4));
  const scalpelHandle = makeMesh('scalpel_handle', scalpelHandleGeo, matSteel);
  scalpelHandle.position.set(0, 0, -0.025 * S);
  scalpelGrp.add(scalpelHandle);
  scalpelHandleGeo.dispose();

  const scalpelGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.0075 * S, 0.032 * S, 0.002 * S, 1, 2.4));
  const scalpelGrip = makeMesh('scalpel_grip_bolster', scalpelGripGeo, matRust);
  scalpelGrip.position.set(0, 0, 0.018 * S);
  scalpelGrp.add(scalpelGrip);
  scalpelGripGeo.dispose();

  const bladePts = [
    [-0.0045 * S, 0], [0.0045 * S, 0], [0.0055 * S, 0.034 * S], [0.001 * S, 0.056 * S], [-0.004 * S, 0.042 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0022 * S, 0.0006 * S, { axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1 }));
  const scalpelBlade = makeMesh('scalpel_blade', bladeGeo, matSteel);
  scalpelBlade.position.set(0, 0, 0.030 * S);
  scalpelGrp.add(scalpelBlade);
  bladeGeo.dispose();

  // 3. Hemostat Forceps (Left-Inner Zone: x = -0.15 * innerW)
  const forcepsGrp = markNamedPart(makeGroup('surgical_forceps'));
  forcepsGrp.position.set(-L.innerW * 0.15, L.cavityY + 0.0055 * S, -0.008 * S);
  forcepsGrp.rotation.y = -0.07;
  animGroup.add(forcepsGrp);

  const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
  for (const [sx, tag] of [[-1, 'l'], [1, 'r']]) {
    const ring = makeMesh(`forceps_ring_${tag}`, ringGeo, matSteel);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(sx * 0.015 * S, 0, -0.078 * S);
    forcepsGrp.add(ring);

    const shankGeo = makeTaperedTube([
      [sx * 0.012 * S, 0, -0.066 * S],
      [sx * 0.006 * S, 0.001 * S, -0.020 * S],
      [0, sx > 0 ? 0.002 * S : -0.001 * S, 0.022 * S],
      [-sx * 0.003 * S, 0, 0.078 * S]
    ], [0.0035 * S, 0.0032 * S, 0.0030 * S, 0.0018 * S], 10, 6);
    forcepsGrp.add(makeMesh(`forceps_shank_${tag}`, shankGeo, matSteel));
    shankGeo.dispose();
  }
  ringGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.0075 * S, 8);
  const forcepsPin = makeMesh('forceps_pivot_pin', pinGeo, matRust);
  forcepsPin.position.set(0, 0.0005 * S, 0.022 * S);
  forcepsGrp.add(forcepsPin);
  pinGeo.dispose();

  // 4. Optional Glass Medicine Vial + Vintage Syringe (Right-Back & Center-Right Zones)
  if (hasVialAndSyringe) {
    // 4a. Medicine Vial at (+0.28 * innerW, -0.22 * innerD)
    const vialGrp = markNamedPart(makeGroup('medicine_vial'));
    vialGrp.position.set(L.innerW * 0.28, L.cavityY, -L.innerD * 0.22);
    animGroup.add(vialGrp);

    const rV = L.rVial;
    const hV = L.vialH;
    const vialGlassGeo = makeLatheProfile([
      [0, 0], [rV * 0.88, 0], [rV, 0.006 * S], [rV, hV * 0.68],
      [rV * 0.56, hV * 0.82], [rV * 0.56, hV * 0.96], [rV * 0.68, hV],
      [rV * 0.44, hV], [rV * 0.44, hV * 0.82]
    ], 16);
    const vialGlass = makeMesh('vial_outer_glass', vialGlassGeo, matGlass, false);
    vialGrp.add(vialGlass);
    vialGlassGeo.dispose();

    const vialLiqGeo = makeLatheProfile([
      [0, 0.012 * S], [rV * 0.80, 0.012 * S], [rV * 0.84, hV * 0.54], [0, hV * 0.54]
    ], 14);
    vialGrp.add(makeMesh('vial_inner_serum', vialLiqGeo, matSerum, false));
    vialLiqGeo.dispose();

    const stopperGeo = makeLatheProfile([
      [0, hV * 0.86], [rV * 0.42, hV * 0.86], [rV * 0.52, hV + 0.012 * S], [0, hV + 0.014 * S]
    ], 12);
    vialGrp.add(makeMesh('vial_cork_stopper', stopperGeo, matCork));
    stopperGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rV * 0.54, hV * 0.86], [rV * 0.72, hV * 0.88], [rV * 0.72, hV * 0.98], [rV * 0.54, hV * 0.99]
    ], 12));
    vialGrp.add(makeMesh('vial_metal_collar', collarGeo, matRust));
    collarGeo.dispose();

    // 4b. Vintage Glass & Steel Syringe at (+0.04 * innerW, 0.00)
    const syringeGrp = markNamedPart(makeGroup('vintage_syringe'));
    syringeGrp.position.set(L.innerW * 0.04, L.cavityY + 0.013 * S, 0.004 * S);
    syringeGrp.rotation.y = 0.05;
    animGroup.add(syringeGrp);

    const barrelGeo = makeLatheProfile([
      [0, -0.042 * S], [0.011 * S, -0.042 * S], [0.011 * S, 0.032 * S], [0.005 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    syringeGrp.add(makeMesh('syringe_glass_barrel', barrelGeo, matGlass, false));
    barrelGeo.dispose();

    const syrFluidGeo = makeLatheProfile([
      [0, -0.022 * S], [0.0085 * S, -0.022 * S], [0.0085 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    syrFluidGeo.rotateX(Math.PI * 0.5);
    syringeGrp.add(makeMesh('syringe_inner_serum', syrFluidGeo, matSerum, false));
    syrFluidGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.4));
    const flange = makeMesh('syringe_finger_flange', flangeGeo, matSteel);
    flange.position.set(0, 0, -0.042 * S);
    syringeGrp.add(flange);
    flangeGeo.dispose();

    const rodGeo = new THREE.CylinderGeometry(0.003 * S, 0.003 * S, 0.048 * S, 8);
    rodGeo.rotateX(Math.PI * 0.5);
    const plungerRod = makeMesh('syringe_plunger_rod', rodGeo, matSteel);
    plungerRod.position.set(0, 0, -0.054 * S);
    syringeGrp.add(plungerRod);
    rodGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, -0.003 * S], [0.010 * S, -0.003 * S], [0.010 * S, 0.003 * S], [0, 0.003 * S]
    ], 10);
    thumbGeo.rotateX(Math.PI * 0.5);
    const thumbPad = makeMesh('syringe_thumb_pad', thumbGeo, matRust);
    thumbPad.position.set(0, 0, -0.078 * S);
    syringeGrp.add(thumbPad);
    thumbGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, 0.034 * S], [0.006 * S, 0.034 * S], [0.004 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    hubGeo.rotateX(Math.PI * 0.5);
    syringeGrp.add(makeMesh('syringe_needle_hub', hubGeo, matRust));
    hubGeo.dispose();

    const needleGeo = new THREE.CylinderGeometry(0.0008 * S, 0.0014 * S, 0.044 * S, 6);
    needleGeo.rotateX(Math.PI * 0.5);
    const needle = makeMesh('syringe_needle', needleGeo, matSteel);
    needle.position.set(0, 0, 0.068 * S);
    syringeGrp.add(needle);
    needleGeo.dispose();
  }

  // 5. Optional Folded Linen Gauze Pad + Bandage Roll + Specimen Chart Tag (Right-Front Zone)
  if (hasGauzeAndTag) {
    const gauzeGrp = markNamedPart(makeGroup('gauze_and_chart_bundle'));
    gauzeGrp.position.set(L.innerW * 0.26, L.cavityY, L.innerD * 0.20);
    gauzeGrp.rotation.y = -0.09;
    animGroup.add(gauzeGrp);

    const gauzeBaseGeo = makeRoundedBox(0.090 * S, 0.012 * S, 0.072 * S, 0.0045 * S, 2, 2.2);
    const gauzeBase = makeMesh('gauze_pad_base', gauzeBaseGeo, matGauze);
    gauzeBase.position.set(0, 0.006 * S, 0);
    gauzeGrp.add(gauzeBase);
    gauzeBaseGeo.dispose();

    const gauzeFoldGeo = makeRoundedBox(0.078 * S, 0.008 * S, 0.060 * S, 0.0035 * S, 2, 2.2);
    const gauzeFold = makeMesh('gauze_pad_top_fold', gauzeFoldGeo, matGauze);
    gauzeFold.position.set(-0.003 * S, 0.014 * S, -0.002 * S);
    gauzeFold.rotation.y = 0.06;
    gauzeGrp.add(gauzeFold);
    gauzeFoldGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, -0.022 * S], [0.015 * S, -0.022 * S], [0.016 * S, 0], [0.015 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    rollGeo.rotateZ(Math.PI * 0.5);
    const bandageRoll = makeMesh('bandage_roll', rollGeo, matGauze);
    bandageRoll.position.set(-0.018 * S, 0.030 * S, -0.010 * S);
    bandageRoll.rotation.y = 0.22;
    gauzeGrp.add(bandageRoll);
    rollGeo.dispose();

    const cardGeo = makeRoundedBox(0.052 * S, 0.0035 * S, 0.036 * S, 0.001 * S, 1, 2.5);
    const cardMesh = makeMesh('clinic_specimen_card', cardGeo, matPaper);
    cardMesh.position.set(0.014 * S, 0.020 * S, 0.014 * S);
    cardMesh.rotation.y = -0.14;
    gauzeGrp.add(cardMesh);
    cardGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_clinic_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8DCC2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A3E24';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#B83232';
      ctx2d.fillRect(14, 14, w - 28, 18);
      ctx2d.fillStyle = '#2B2B2B';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CASE #04', 16, 56, w - 32);
      ctx2d.fillRect(16, 72, w - 42, 4);
      ctx2d.fillRect(16, 86, w - 58, 4);
    }, { width: 128, height: 108, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('clinic_card_decal', cardMesh, matCardDecal, [0.048 * S, 0.032 * S], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: cardMesh
    });
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_surgical_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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