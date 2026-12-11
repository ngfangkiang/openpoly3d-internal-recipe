// Asset: snake_bite_kit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged hinged wilderness snake bite kit with recessed EVA tray, venom suction pump, antivenom vial & field guide.
// Rig: hinge_mechanism (lid_pivot, Zeroed Rest Pose via lid_open_offset).

export const meta = {
  id: 'snake_bite_kit',
  name: 'Snake Bite Kit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'medical_supply', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'medical', 'snake_bite', 'first_aid', 'kit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed foam tray for antivenom vials or field medical pickups',
    top_stack: 'Top center of closed kit lid for stacking compasses, maps, or small gear',
    slot_1: 'Right-side utility D-ring anchor for clipping field tags or small survival tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'ranger_olive', 'expedition_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasMedicalContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      label: 'Rescue Orange Field Kit',
      values: { colorway: 'rescue_orange', accentColor: '', caseWidth: 0.42, hasMedicalContents: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Olive Case',
      values: { colorway: 'ranger_olive', accentColor: '', caseWidth: 0.34, hasMedicalContents: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Trauma Kit',
      values: { colorway: 'expedition_yellow', accentColor: '', caseWidth: 0.52, hasMedicalContents: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Locator Emergency Kit',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', caseWidth: 0.44, hasMedicalContents: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ranger Box',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', caseWidth: 0.48, hasMedicalContents: false, openAmount: 0.35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'trail_compass_case',
    'insulated_camp_canteen',
    'folding_camp_shovel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'ranger_olive', 'expedition_yellow'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.34, 0.52, 0.42);
  const hasMedicalContents = options.hasMedicalContents !== undefined ? Boolean(options.hasMedicalContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasMedicalContents, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:     { shell: '#D9532F', rubber: '#2D323A', foam: '#383E47', hardware: '#B8C4D0', strap: '#2F6FD6', beacon: '#FF9E2C', serum: '#36C96E' },
    ranger_olive:      { shell: '#4E6B47', rubber: '#2A2D28', foam: '#353A36', hardware: '#C4B38A', strap: '#C93B4B', beacon: '#FF9E2C', serum: '#3AD684' },
    expedition_yellow: { shell: '#E2A829', rubber: '#2B3038', foam: '#363C45', hardware: '#AEB8C4', strap: '#C93B4B', beacon: '#00E5FF', serum: '#2BD999' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const serumHex = resolveHex(accentColor, pal.serum);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.30 * S;
  const footH = 0.014 * S;
  const baseH = 0.095 * S;
  const wallBorder = 0.022 * S;
  const recessDepth = 0.068 * S;
  const innerW = baseW - wallBorder * 2;
  const innerD = baseD - wallBorder * 2;
  const foamThick = 0.010 * S;
  const trayFloorY = footH + baseH - recessDepth;
  const trayTopY = trayFloorY + foamThick;
  const lidH = 0.044 * S;
  const lidRecessDepth = lidH * 0.58;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rBarrel = 0.014 * S;
  const rCup = 0.023 * S;
  const rVial = 0.017 * S;
  const rGauze = 0.024 * S;
  const rPin = 0.0055 * S;
  const rRing = 0.018 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, wallBorder, recessDepth,
    innerW, innerD, foamThick, trayFloorY, trayTopY,
    lidH, lidRecessDepth, lidHingeY, lidHingeZ,
    rBarrel, rCup, rVial, rGauze, rPin, rRing
  });

  const matShell = makeMat('mat_kit_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_kit_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_kit_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_kit_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMedWhite = makeMat('mat_kit_med_white', 'secondary_trim', {
    color: '#F2F4F7', roughness: 0.48, metalness: 0.02
  });
  const matStrap = makeMat('mat_kit_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_kit_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matSerum = makeMat('mat_kit_serum', 'emissive_core', {
    color: serumHex, roughness: 0.14, metalness: 0.10,
    transparent: false, depthWrite: true,
    emissive: serumHex, emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: serumHex, dayEmissiveIntensity: 0.14,
    nightEmissive: serumHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_kit_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.14,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.serum);
    if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
    if (matByName.mat_kit_rubber) matByName.mat_kit_rubber.color.set(p.rubber);
    if (matByName.mat_kit_foam) matByName.mat_kit_foam.color.set(p.foam);
    if (matByName.mat_kit_hardware) matByName.mat_kit_hardware.color.set(p.hardware);
    if (matByName.mat_kit_strap) matByName.mat_kit_strap.color.set(p.strap);
    if (matByName.mat_kit_beacon) {
      matByName.mat_kit_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_kit_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_kit_beacon, bHex, 1.45);
    }
    if (matByName.mat_kit_serum) {
      matByName.mat_kit_serum.color.set(sHex);
      setDayEmissive(matByName.mat_kit_serum, sHex, 0.14);
      setNightEmissive(matByName.mat_kit_serum, sHex, 0.85);
    }
  });

  // --- Primary Base Case & Molded EVA Foam Cavity ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('kit_case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const foamGeo = makeRoundedBox(L.innerW - 0.006 * S, L.foamThick, L.innerD - 0.006 * S, 0.003 * S, 1, 2.6);
  const foamMesh = markNamedPart(makeMesh('kit_eva_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, L.trayFloorY + L.foamThick * 0.5 + 0.001 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Molded foam partition divider ridge between front & rear tool zones
  const divGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const divMesh = makeMesh('kit_foam_divider', divGeo, matFoam);
  divMesh.position.set(0, L.trayTopY + 0.006 * S, -0.002 * S);
  animGroup.add(divMesh);
  divGeo.dispose();

  // 4 Rubber corner feet & protective bumper guards
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.007 * S, 1, 2.8));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.84, 0.036 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`kit_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const guard = makeMesh(`kit_corner_guard_${tag}`, cornerGuardGeo, matRubber);
      guard.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      const riv = makeMesh(`kit_corner_rivet_${tag}`, rivetGeo, matHardware);
      riv.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.76, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(riv);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Front molded carry handle + clevis lugs
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const handleSpanX = Math.min(L.baseW * 0.28, 0.12 * S);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`kit_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matRubber);
    lug.position.set(sx * handleSpanX, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePts = [
    [-handleSpanX, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.012 * S],
    [-handleSpanX * 0.92, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.044 * S],
    [0, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.050 * S],
    [handleSpanX * 0.92, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.044 * S],
    [handleSpanX, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.008 * S, 0.009 * S, 0.0115 * S, 0.009 * S, 0.008 * S], 18, 10, {
    profile: 'round', capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('kit_carry_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Front central emergency locator LED beacon bezel (high-contrast focal affordance)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const bezelMesh = markNamedPart(makeMesh('kit_beacon_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(0, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.024 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('kit_beacon_led', ledGeo, matBeacon, false));
  ledMesh.position.set(0, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front lower latch catch bases
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const latchX = L.baseW * 0.30;
  for (const sx of [-1, 1]) {
    const catchMesh = makeMesh(`kit_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matHardware);
    catchMesh.position.set(sx * latchX, L.footH + L.baseH * 0.80, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(catchMesh);
  }
  catchGeo.dispose();

  // Back-3/4 Polish: Twin barrel hinges + pins + rear stiffening ribs
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const pinGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rPin, -0.028 * S], [L.rPin, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const backRibGeo = makeRoundedBox(0.020 * S, L.baseH * 0.72, 0.010 * S, 0.003 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.28;
    const hBody = makeMesh(`kit_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matRubber);
    hBody.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hBody);

    const hPin = makeMesh(`kit_hinge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matHardware);
    hPin.rotation.z = -Math.PI * 0.5;
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hPin);

    const bRib = makeMesh(`kit_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matShell);
    bRib.position.set(sx * L.baseW * 0.14, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(bRib);
  }
  hingeGeo.dispose();
  pinGeo.dispose();
  backRibGeo.dispose();

  // Left-flank pressure-equalization valve cap
  const valveGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.008 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const valveMesh = makeMesh('kit_pressure_valve', valveGeo, matRubber);
  valveMesh.rotation.z = -Math.PI * 0.5;
  valveMesh.position.set(L.baseW * 0.5 - 0.002 * S, L.footH + L.baseH * 0.50, 0);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Asymmetric Right-Flank Steel D-Ring & Survival Carabiner
  const dMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const dMount = makeMesh('kit_carabiner_mount', dMountGeo, matRubber);
  dMount.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.52, 0);
  animGroup.add(dMount);
  dMountGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 16);
  const dRing = markNamedPart(makeMesh('kit_side_carabiner', dRingGeo, matHardware));
  dRing.rotation.y = Math.PI * 0.5;
  dRing.rotation.x = 0.22;
  dRing.position.set(-L.baseW * 0.5 - 0.018 * S, L.footH + L.baseH * 0.44, 0);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // --- Interior Medical Loadout (Non-Overlapping Molded Foam Zones) ---
  if (hasMedicalContents) {
    // Zone 1 (Left-Front): Venom Suction Extractor Pump (horizontal along +X)
    const pumpY = L.trayTopY + L.rCup * 0.88;
    const pumpZ = L.innerD * 0.22;
    const pumpLen = L.innerW * 0.48;
    const pumpCenterX = -L.innerW * 0.16;

    const barrelGeo = makeLatheProfile([
      [0, -pumpLen * 0.30], [L.rBarrel, -pumpLen * 0.30], [L.rBarrel, pumpLen * 0.26],
      [L.rBarrel * 0.65, pumpLen * 0.32], [L.rBarrel * 0.65, pumpLen * 0.38], [0, pumpLen * 0.38]
    ], 14);
    const barrelMesh = markNamedPart(makeMesh('kit_venom_extractor_barrel', barrelGeo, matMedWhite));
    barrelMesh.rotation.z = -Math.PI * 0.5;
    barrelMesh.position.set(pumpCenterX, pumpY, pumpZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Flanged finger-grip collar
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rBarrel * 2.1, L.rBarrel * 3.1, 0.003 * S, 1, 2.5));
    const flangeMesh = makeMesh('kit_extractor_flange', flangeGeo, matShell);
    flangeMesh.position.set(pumpCenterX - pumpLen * 0.26, pumpY, pumpZ);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    // Plunger rod & T-handle
    const rodGeo = makeLatheProfile([
      [0, 0], [0.0045 * S, 0], [0.0045 * S, pumpLen * 0.22], [0, pumpLen * 0.22]
    ], 10);
    const rodMesh = makeMesh('kit_extractor_plunger_rod', rodGeo, matHardware);
    rodMesh.rotation.z = Math.PI * 0.5;
    rodMesh.position.set(pumpCenterX - pumpLen * 0.28, pumpY, pumpZ);
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const tHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4));
    const tHandle = makeMesh('kit_extractor_handle', tHandleGeo, matShell);
    tHandle.position.set(pumpCenterX - pumpLen * 0.50, pumpY, pumpZ);
    animGroup.add(tHandle);
    tHandleGeo.dispose();

    // Flared rubber suction cup nozzle
    const cupGeo = makeLatheProfile([
      [0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.85, 0.012 * S],
      [L.rCup, 0.028 * S], [L.rCup * 0.84, 0.028 * S], [L.rBarrel * 0.55, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('kit_extractor_suction_cup', cupGeo, matRubber));
    cupMesh.rotation.z = -Math.PI * 0.5;
    cupMesh.position.set(pumpCenterX + pumpLen * 0.34, pumpY, pumpZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Zone 2 (Right-Front): Glass Antivenom Serum Vial (outer FrontSide glass + opaque glossy/emissive inner liquid)
    const vialX = L.innerW * 0.29;
    const vialY = L.trayTopY + L.rVial * 0.94;
    const vialZ = L.innerD * 0.20;
    const vialH = 0.068 * S;

    const glassVialGeo = makeLatheProfile([
      [0, -vialH * 0.5], [L.rVial * 0.92, -vialH * 0.5], [L.rVial, -vialH * 0.42],
      [L.rVial, vialH * 0.24], [L.rVial * 0.58, vialH * 0.36],
      [L.rVial * 0.58, vialH * 0.5], [0, vialH * 0.5]
    ], 16);
    const glassVial = markNamedPart(makeMesh('kit_antivenom_vial_glass', glassVialGeo, matGlass, false));
    glassVial.rotation.x = Math.PI * 0.5;
    glassVial.position.set(vialX, vialY, vialZ);
    animGroup.add(glassVial);
    glassVialGeo.dispose();

    const serumGeo = makeLatheProfile([
      [0, -vialH * 0.40], [L.rVial * 0.78, -vialH * 0.40],
      [L.rVial * 0.78, vialH * 0.14], [0, vialH * 0.14]
    ], 14);
    const serumMesh = markNamedPart(makeMesh('kit_antivenom_serum', serumGeo, matSerum, false));
    serumMesh.rotation.x = Math.PI * 0.5;
    serumMesh.position.set(vialX, vialY, vialZ);
    animGroup.add(serumMesh);
    serumGeo.dispose();

    const crimpGeo = makeLatheProfile([
      [0, vialH * 0.46], [L.rVial * 0.68, vialH * 0.46],
      [L.rVial * 0.68, vialH * 0.62], [0, vialH * 0.62]
    ], 12);
    const crimpMesh = makeMesh('kit_vial_crimp_cap', crimpGeo, matHardware);
    crimpMesh.rotation.x = Math.PI * 0.5;
    crimpMesh.position.set(vialX, vialY, vialZ);
    animGroup.add(crimpMesh);
    crimpGeo.dispose();

    // Zone 3 (Left-Rear): Sterile Gauze Bandage Roll
    const gauzeX = -L.innerW * 0.29;
    const gauzeZ = -L.innerD * 0.22;
    const gauzeW = 0.056 * S;
    const gauzeGeo = makeLatheProfile([
      [0, -gauzeW * 0.5], [L.rGauze, -gauzeW * 0.5], [L.rGauze, gauzeW * 0.5], [0, gauzeW * 0.5]
    ], 16);
    const gauzeMesh = markNamedPart(makeMesh('kit_gauze_roll', gauzeGeo, matMedWhite));
    gauzeMesh.rotation.z = -Math.PI * 0.5;
    gauzeMesh.position.set(gauzeX, L.trayTopY + L.rGauze * 0.90, gauzeZ);
    animGroup.add(gauzeMesh);
    gauzeGeo.dispose();

    const gauzeBandGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rGauze + 0.002 * S, -0.008 * S],
      [L.rGauze + 0.002 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const gauzeBand = makeMesh('kit_gauze_band', gauzeBandGeo, matShell);
    gauzeBand.rotation.z = -Math.PI * 0.5;
    gauzeBand.position.set(gauzeX, L.trayTopY + L.rGauze * 0.90, gauzeZ);
    animGroup.add(gauzeBand);
    gauzeBandGeo.dispose();

    // Zone 4 (Center-Rear): Rolled Elastic Tourniquet & Quick-Release Buckle
    const tournX = 0.01 * L.innerW;
    const tournZ = -L.innerD * 0.22;
    const tournGeo = makeRoundedBox(0.072 * S, 0.026 * S, 0.044 * S, 0.009 * S, 2, 2.4);
    const tournMesh = markNamedPart(makeMesh('kit_tourniquet_strap', tournGeo, matStrap));
    tournMesh.position.set(tournX, L.trayTopY + 0.012 * S, tournZ);
    animGroup.add(tournMesh);
    tournGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.014 * S, -0.025 * S], [0.014 * S, -0.025 * S], [0.014 * S, 0.025 * S], [-0.014 * S, 0.025 * S]],
      0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const buckleMesh = makeMesh('kit_tourniquet_buckle', buckleGeo, matHardware);
    buckleMesh.position.set(tournX, L.trayTopY + 0.028 * S, tournZ);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // Zone 5 (Right-Rear): Stacked Antiseptic Alcohol Swab Packets
    const swabX = L.innerW * 0.30;
    const swabZ = -L.innerD * 0.22;
    const swabGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.056 * S, 0.0025 * S, 1, 2.6);
    let topSwabMesh = null;
    for (let si = 0; si < 2; si++) {
      const swab = makeMesh(`kit_swab_packet_${si + 1}`, swabGeo, si === 0 ? matHardware : matMedWhite);
      swab.position.set(swabX, L.trayTopY + 0.004 * S + si * 0.009 * S, swabZ);
      swab.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(swab);
      topSwabMesh = swab;
    }
    swabGeo.dispose();

    const matSwabDecal = makeCanvasDecal('mat_kit_swab_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2F4F7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.44, h * 0.20, w * 0.12, h * 0.36);
      ctx2d.fillRect(w * 0.32, h * 0.32, w * 0.36, h * 0.12);
      ctx2d.fillStyle = '#232830';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SWAB', w * 0.5, h * 0.80, w - 24);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.05 });

    if (topSwabMesh) {
      mountSurfaceDecal('kit_swab_label', topSwabMesh, matSwabDecal, [0.044 * S, 0.044 * S], {
        face: '+y',
        surfaceOffset: 0.002 * S,
        parent: animGroup
      });
    }
  }

  // --- Hinged Lid Assembly (Zeroed Rest Pose + Hollow Interior Cavity) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallBorder, L.lidRecessDepth, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('kit_case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down structural lid ribs & upper rubber corner caps
  const lidRibGeo = makeRoundedBox(L.baseW * 0.72, 0.007 * S, 0.016 * S, 0.0025 * S, 1, 2.5);
  for (const [ri, rz] of [[1, L.baseD * 0.14], [2, L.baseD * 0.86]]) {
    const lRib = makeMesh(`kit_lid_rib_${ri}`, lidRibGeo, matShell);
    lRib.position.set(0, L.lidH + 0.002 * S, rz);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lidH * 0.86, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lCorner = makeMesh(`kit_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matRubber);
      lCorner.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.lidH * 0.52, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.010 * S));
      lidOffset.add(lCorner);
    }
  }
  lidCornerGeo.dispose();

  // Twin snap-lock front latches on lid
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latch = markNamedPart(makeMesh(`kit_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matRubber));
    latch.position.set(sx * latchX, L.lidH * 0.25, L.baseD + 0.008 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Top Outer Emblem Decal (Medical Cross + Coiled Snake + Title)
  const matTopDecal = makeCanvasDecal('mat_kit_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F4F7';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    // High-contrast medical cross on left
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(68, 42, 34, 112);
    ctx2d.fillRect(29, 81, 112, 34);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(74, 48, 22, 100);
    ctx2d.fillRect(35, 87, 100, 22);
    // Stylized S-curve snake icon on right
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(410, 56);
    ctx2d.bezierCurveTo(465, 56, 375, 104, 430, 124);
    ctx2d.bezierCurveTo(475, 140, 395, 162, 448, 162);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SNAKE BITE', w * 0.52, 112, 220);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('EMERGENCY KIT', w * 0.52, 154, 220);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('VENOM EXTRACTOR & ANTIVENOM', w * 0.5, 218, w - 48);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('kit_top_emblem_decal', lidMesh, matTopDecal, [L.baseW * 0.66, L.baseD * 0.56], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Inside Lid Laminated Field Instructions Card (visible when lid opens)
  const cardW = L.innerW * 0.86;
  const cardD = L.innerD * 0.78;
  const cardGeo = makeRoundedBox(cardW, 0.004 * S, cardD, 0.0015 * S, 1, 2.4);
  const cardMesh = markNamedPart(makeMesh('kit_lid_guide_card', cardGeo, matMedWhite));
  cardMesh.position.set(0, L.lidRecessDepth - 0.003 * S, L.baseD * 0.5);
  lidOffset.add(cardMesh);
  cardGeo.dispose();

  const matGuideDecal = makeCanvasDecal('mat_kit_guide_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIELD PROTOCOL - STAY CALM', w * 0.5, 40, w - 32);
    const steps = [
      ['1. EXTRACT', 'Apply suction cup'],
      ['2. CLEANSE', 'Wipe with swab'],
      ['3. WRAP', 'Firm gauze wrap']
    ];
    for (let i = 0; i < 3; i++) {
      const bx = 22 + i * 160;
      ctx2d.fillStyle = '#2B3038';
      ctx2d.fillRect(bx, 78, 146, 152);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(steps[i][0], bx + 73, 122, 132);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = '18px sans-serif';
      ctx2d.fillText(steps[i][1], bx + 73, 178, 132);
    }
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04 });

  mountSurfaceDecal('kit_lid_guide_decal', cardMesh, matGuideDecal, [cardW * 0.94, cardD * 0.92], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  // --- Strongly-Bound Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.005 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.024 * S, L.footH + L.baseH * 0.44, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_kit_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_kit_lid',
    type: 'box',
    parentNode: lidOffset,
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