// Asset: hard_aluminum_attache_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hard-shell ribbed aluminum attache case with articulated lid, twin combo locks, and optional interior gear.

export const meta = {
  id: 'hard_aluminum_attache_case',
  name: 'Hard Aluminum Attache Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'carryable_handle', 'customizable_colorway'],
  sceneTags: ['attache', 'briefcase', 'aluminum', 'case', 'retro_tech', 'spy', 'luggage', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower foam cavity for classified documents, hardware modules, or pickups',
    slot_1: 'Left interior compartment bay for dossiers or small equipment',
    slot_2: 'Right interior compartment bay for encrypted drives or tools',
    top_stack: 'Top center of closed aluminum lid for stacking folders, radios, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'stealth_graphite', 'champagne_exec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasInteriorGear: {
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
      step: 0.1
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Silver Executive',
      values: { colorway: 'brushed_silver', accentColor: '', caseWidth: 0.54, hasInteriorGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Courier',
      values: { colorway: 'stealth_graphite', accentColor: '', caseWidth: 0.42, hasInteriorGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champagne Vault',
      values: { colorway: 'champagne_exec', accentColor: '#FF9E2C', caseWidth: 0.68, hasInteriorGear: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Covert Ops Armed',
      values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', caseWidth: 0.56, hasInteriorGear: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Flight Case',
      values: { colorway: 'brushed_silver', accentColor: '#FF3B6B', caseWidth: 0.64, hasInteriorGear: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_field_cassette_deck',
    'encrypted_usb_cipher_key',
    'portable_oscilloscope_unit',
    'tactical_radio_transceiver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'stealth_graphite', 'champagne_exec'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.42, 0.68, 0.54);
  const hasInteriorGear = options.hasInteriorGear !== undefined ? Boolean(options.hasInteriorGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasInteriorGear, openAmount, nightMode, scale: scaleVal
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
    brushed_silver:   { alu: '#C4CDD6', trim: '#7E8894', chrome: '#DCE4EC', rubber: '#2C3138', foam: '#262A30', leather: '#4B3626', paper: '#E8D9B8', drive: '#3B4452', led: '#00E5FF' },
    stealth_graphite: { alu: '#48505C', trim: '#2E343D', chrome: '#9AA6B4', rubber: '#1F2329', foam: '#1D2026', leather: '#332924', paper: '#DFD2B2', drive: '#2B313B', led: '#FF3B6B' },
    champagne_exec:   { alu: '#CBBCA0', trim: '#8F7D62', chrome: '#DFC58C', rubber: '#332E29', foam: '#2C2623', leather: '#5A3A22', paper: '#EFE3C8', drive: '#4A4036', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.39 * S;
  const footH = 0.016 * S;
  const baseH = 0.094 * S;
  const valanceH = 0.014 * S;
  const lidH = 0.068 * S;
  const wallThick = 0.018 * S;
  const lidHingeY = footH + baseH + valanceH * 0.5;
  const lidHingeZ = -baseD * 0.5;
  const lockX = baseW * 0.30;
  const cornerSize = 0.056 * S;
  const ribH = 0.008 * S;
  const handleW = Math.min(0.16 * S, baseW * 0.31);
  const handleD = 0.050 * S;
  const rRivet = 0.0055 * S;
  const rPin = 0.005 * S;
  const rDial = 0.0095 * S;
  const rKnuckle = 0.011 * S;
  const rCanister = 0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, valanceH, lidH, wallThick,
    lidHingeY, lidHingeZ, lockX, cornerSize, ribH, handleW, handleD,
    rRivet, rPin, rDial, rKnuckle, rCanister, smooth
  });

  const matAlu = makeMat('mat_case_alu', 'primary_surface', {
    color: pal.alu, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_case_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matLeather = makeMat('mat_case_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matPaper = makeMat('mat_case_paper', 'decal_ui', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matDrive = makeMat('mat_case_drive', 'metal_hardware', {
    color: pal.drive, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_alu) matByName.mat_case_alu.color.set(p.alu);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_chrome) matByName.mat_case_chrome.color.set(p.chrome);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_leather) matByName.mat_case_leather.color.set(p.leather);
    if (matByName.mat_case_paper) matByName.mat_case_paper.color.set(p.paper);
    if (matByName.mat_case_drive) matByName.mat_case_drive.color.set(p.drive);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.22);
      setNightEmissive(matByName.mat_case_led, lHex, 1.45);
    }
  });

  // 1. Lower Hollow Aluminum Shell
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('attache_base_shell', baseGeo, matAlu));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Extruded aluminum tongue-and-groove lower valance rails
  const valanceThick = 0.010 * S;
  const valanceFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, L.valanceH, valanceThick, 0.003 * S, 1, L.smooth));
  const valanceLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(valanceThick, L.valanceH, L.baseD - valanceThick * 1.4, 0.003 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`base_valance_${sz > 0 ? 'f' : 'b'}`, valanceFBGeo, matTrim);
    rail.position.set(0, L.footH + L.baseH + L.valanceH * 0.15, sz * (L.baseD * 0.5 + 0.001 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`base_valance_${sx > 0 ? 'l' : 'r'}`, valanceLRGeo, matTrim);
    rail.position.set(sx * (L.baseW * 0.5 + 0.001 * S), L.footH + L.baseH + L.valanceH * 0.15, 0);
    animGroup.add(rail);
  }
  valanceFBGeo.dispose();
  valanceLRGeo.dispose();

  // 4 rubber bumper feet & 4 lower aluminum corner armor guards + rivets
  const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.006 * S, 0.052 * S, 0.007 * S, 2, 2.3);
  const botCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, 0.044 * S, L.cornerSize, 0.009 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5 + 0.003 * S, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`base_corner_${tag}`, botCornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - L.cornerSize * 0.38), L.footH + 0.022 * S, sz * (L.baseD * 0.5 - L.cornerSize * 0.38));
      animGroup.add(corner);

      const r1 = makeMesh(`base_rivet_z_${tag}`, rivetGeo, matChrome);
      r1.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + 0.024 * S, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(r1);

      const r2 = makeMesh(`base_rivet_x_${tag}`, rivetGeo, matChrome);
      r2.position.set(sx * (L.baseW * 0.5 + 0.007 * S), L.footH + 0.024 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(r2);
    }
  }
  footGeo.dispose();
  botCornerGeo.dispose();

  // Lower side horizontal stiffening ribs on +/-X faces
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.baseD * 0.66, 0.004 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [[1, 0.42], [2, 0.68]]) {
      const sRib = makeMesh(`base_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, sideRibGeo, matAlu);
      sRib.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * ry, 0);
      animGroup.add(sRib);
    }
  }
  sideRibGeo.dispose();

  // Front carrying handle (+Z face)
  const handleY = L.footH + L.baseH * 0.56;
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, L.smooth));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.032 * S, 8);
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matChrome);
    brk.position.set(sx * (L.handleW * 0.5), handleY, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(brk);

    const pin = makeMesh(`handle_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matTrim);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.handleW * 0.5), handleY, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(pin);
  }
  handleBracketGeo.dispose();
  pinGeo.dispose();

  const bailPts = [
    [-L.handleW * 0.5, handleY, L.baseD * 0.5 + 0.014 * S],
    [-L.handleW * 0.5, handleY, L.baseD * 0.5 + L.handleD * 0.85],
    [-L.handleW * 0.34, handleY, L.baseD * 0.5 + L.handleD],
    [L.handleW * 0.34, handleY, L.baseD * 0.5 + L.handleD],
    [L.handleW * 0.5, handleY, L.baseD * 0.5 + L.handleD * 0.85],
    [L.handleW * 0.5, handleY, L.baseD * 0.5 + 0.014 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.008 * S, 20, 10, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('attache_handle_bail', bailGeo, matChrome));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeRoundedBox(L.handleW * 0.64, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.25);
  const gripMesh = markNamedPart(makeMesh('attache_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(0, handleY, L.baseD * 0.5 + L.handleD);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Twin front combination lock bases (+Z face)
  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, L.smooth));
  const dialGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.008 * S, 10);
  const ledGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * L.lockX;
    const lockBase = markNamedPart(makeMesh(`combo_lock_base_${tag}`, lockBodyGeo, matChrome));
    lockBase.position.set(lx, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(lockBase);

    for (const [di, dx] of [[1, -0.016], [2, 0.0], [3, 0.016]]) {
      const dial = makeMesh(`combo_dial_${tag}_${di}`, dialGeo, matRubber);
      dial.rotation.z = Math.PI * 0.5;
      dial.position.set(lx + dx * S, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.020 * S);
      animGroup.add(dial);
    }

    const led = makeMesh(`combo_lock_led_${tag}`, ledGeo, matLed, false);
    led.position.set(lx + sx * 0.024 * S, L.footH + L.baseH * 0.85, L.baseD * 0.5 + 0.020 * S);
    animGroup.add(led);
  }
  lockBodyGeo.dispose();
  dialGeo.dispose();
  ledGeo.dispose();

  // Rear twin barrel hinges (-Z face)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, L.smooth));
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.060 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.lockX;
    const leaf = makeMesh(`rear_hinge_base_${tag}`, hingeLeafGeo, matChrome);
    leaf.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(leaf);

    const knuckle = makeMesh(`rear_hinge_knuckle_${tag}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeLeafGeo.dispose();
  knuckleGeo.dispose();

  // Rear serial spec plate decal (-Z face for back_34 polish)
  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERIES-80 ALU', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SN-0492-A7 // SEALED', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('attache_rear_spec', baseMesh, matRearPlateDecal, [0.14 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Foam Lining & Optional Tactical/Executive Gear
  const innerW = L.baseW - L.wallThick * 2.4;
  const innerD = L.baseD - L.wallThick * 2.4;
  const foamFloorY = L.footH + L.baseH * 0.24;
  const foamBaseGeo = makeRoundedBox(innerW, 0.018 * S, innerD, 0.004 * S, 1, 2.4);
  const foamBase = markNamedPart(makeMesh('interior_foam_liner', foamBaseGeo, matFoam));
  foamBase.position.set(0, foamFloorY, 0);
  animGroup.add(foamBase);
  foamBaseGeo.dispose();

  if (hasInteriorGear) {
    const divH = 0.044 * S;
    const divCenterGeo = makeRoundedBox(0.016 * S, divH, innerD - 0.012 * S, 0.003 * S, 1, 2.4);
    const divCenter = makeMesh('interior_divider_center', divCenterGeo, matFoam);
    divCenter.position.set(0, foamFloorY + divH * 0.5, 0);
    animGroup.add(divCenter);
    divCenterGeo.dispose();

    const trayWallW = innerW * 0.44;
    const dossierGeo = makeRoundedBox(trayWallW * 0.84, 0.022 * S, innerD * 0.76, 0.003 * S, 1, 2.4);
    const dossier = markNamedPart(makeMesh('interior_dossier', dossierGeo, matPaper));
    dossier.position.set(-innerW * 0.25, foamFloorY + 0.019 * S, 0.004 * S);
    dossier.rotation.y = 0.04;
    animGroup.add(dossier);
    dossierGeo.dispose();

    const matStampDecal = makeCanvasDecal('mat_dossier_stamp', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 14, w - 20, h - 28);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CLASSIFIED', w * 0.5, h * 0.62, w - 34);
    }, { width: 256, height: 96, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('dossier_stamp_decal', dossier, matStampDecal, [trayWallW * 0.62, 0.046 * S], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const driveGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayWallW * 0.72, 0.030 * S, innerD * 0.42, 0.005 * S, 1, L.smooth));
    const drive = markNamedPart(makeMesh('interior_data_drive', driveGeo, matDrive));
    drive.position.set(innerW * 0.25, foamFloorY + 0.023 * S, -innerD * 0.16);
    animGroup.add(drive);
    driveGeo.dispose();

    const driveLedGeo = makeRoundedBox(trayWallW * 0.48, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
    const driveLed = makeMesh('interior_drive_led', driveLedGeo, matLed, false);
    driveLed.position.set(innerW * 0.25, foamFloorY + 0.039 * S, -innerD * 0.16 + innerD * 0.12);
    animGroup.add(driveLed);
    driveLedGeo.dispose();

    const canGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rCanister * 0.85, -0.055 * S], [L.rCanister, -0.044 * S],
      [L.rCanister, 0.044 * S], [L.rCanister * 0.85, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const canister = markNamedPart(makeMesh('interior_cipher_canister', canGeo, matChrome));
    canister.rotation.z = Math.PI * 0.5;
    canister.position.set(innerW * 0.25, foamFloorY + 0.009 * S + L.rCanister, innerD * 0.24);
    animGroup.add(canister);
    canGeo.dispose();
  }

  // 3. Articulated Upper Lid (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidCenterY = L.lidH * 0.5 + L.valanceH * 0.35;
  const lidCenterZ = L.baseD * 0.5;
  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidH * 0.72, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('attache_lid_shell', lidGeo, matAlu));
  lidMesh.position.set(0, lidCenterY, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Upper lid perimeter valance rails
  const lidValFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, L.valanceH * 0.85, valanceThick, 0.003 * S, 1, L.smooth));
  const lidValLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(valanceThick, L.valanceH * 0.85, L.baseD - valanceThick * 1.4, 0.003 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`lid_valance_${sz > 0 ? 'f' : 'b'}`, lidValFBGeo, matTrim);
    rail.position.set(0, L.valanceH * 0.42, lidCenterZ + sz * (L.baseD * 0.5 + 0.001 * S));
    lidOffset.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`lid_valance_${sx > 0 ? 'l' : 'r'}`, lidValLRGeo, matTrim);
    rail.position.set(sx * (L.baseW * 0.5 + 0.001 * S), L.valanceH * 0.42, lidCenterZ);
    lidOffset.add(rail);
  }
  lidValFBGeo.dispose();
  lidValLRGeo.dispose();

  // Iconic stamped aluminum parallel stiffening ribs on lid top (+Y)
  const lidTopY = lidCenterY + L.lidH * 0.5;
  const ribLen = L.baseW * 0.78;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, L.ribH, 0.018 * S, 0.004 * S, 2, L.smooth));
  for (const [ri, zFrac] of [[1, -0.32], [2, -0.16], [3, 0.0], [4, 0.16], [5, 0.32]]) {
    const rib = makeMesh(`lid_top_rib_${ri}`, ribGeo, matAlu);
    rib.position.set(0, lidTopY + L.ribH * 0.35, lidCenterZ + zFrac * L.baseD);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Sculpted aluminum top nameplate badge + crisp 256px decal
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, L.smooth));
  const badgeMesh = markNamedPart(makeMesh('lid_nameplate_badge', badgeGeo, matChrome));
  badgeMesh.position.set(0, lidTopY + L.ribH * 0.65, lidCenterZ + L.baseD * 0.32);
  lidOffset.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lid_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AERO-CASE', w * 0.5, h * 0.64, w - 24);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('lid_badge_decal', badgeMesh, matBadgeDecal, [0.102 * S, 0.028 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 4 upper corner armor guards + rivets on lid
  const topCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, 0.038 * S, L.cornerSize, 0.009 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`lid_corner_${tag}`, topCornerGeo, matTrim);
      corner.position.set(
        sx * (L.baseW * 0.5 - L.cornerSize * 0.38),
        lidTopY - 0.016 * S,
        lidCenterZ + sz * (L.baseD * 0.5 - L.cornerSize * 0.38)
      );
      lidOffset.add(corner);

      const rTop = makeMesh(`lid_rivet_top_${tag}`, rivetGeo, matChrome);
      rTop.position.set(
        sx * (L.baseW * 0.5 - 0.024 * S),
        lidTopY + 0.004 * S,
        lidCenterZ + sz * (L.baseD * 0.5 - 0.024 * S)
      );
      lidOffset.add(rTop);
    }
  }
  topCornerGeo.dispose();
  rivetGeo.dispose();

  // Twin upper front latch clasps + rear upper hinge leaves
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, L.smooth));
  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clasp = makeMesh(`lid_clasp_${tag}`, claspGeo, matChrome);
    clasp.position.set(sx * L.lockX, 0.012 * S, L.baseD + 0.009 * S);
    lidOffset.add(clasp);

    const hLeaf = makeMesh(`lid_hinge_leaf_${tag}`, lidHingeLeafGeo, matChrome);
    hLeaf.position.set(sx * L.lockX, 0.020 * S, -0.005 * S);
    lidOffset.add(hLeaf);
  }
  claspGeo.dispose();
  lidHingeLeafGeo.dispose();

  // Inside lid padded lining & leather organizer strap
  const lidFoamGeo = makeRoundedBox(innerW, 0.012 * S, innerD, 0.003 * S, 1, 2.4);
  const lidFoam = makeMesh('lid_interior_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, lidTopY - L.wallThick * 0.9, lidCenterZ);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  if (hasInteriorGear) {
    const pocketGeo = makeRoundedBox(innerW * 0.86, 0.010 * S, innerD * 0.58, 0.003 * S, 1, 2.4);
    const pocket = makeMesh('lid_doc_pocket', pocketGeo, matLeather);
    pocket.position.set(0, lidTopY - L.wallThick * 1.45, lidCenterZ - innerD * 0.12);
    lidOffset.add(pocket);
    pocketGeo.dispose();

    const strapGeo = makeRoundedBox(innerW * 0.88, 0.008 * S, 0.026 * S, 0.002 * S, 1, 2.4);
    const strap = makeMesh('lid_retention_strap', strapGeo, matTrim);
    strap.position.set(0, lidTopY - L.wallThick * 1.85, lidCenterZ + innerD * 0.16);
    lidOffset.add(strap);
    strapGeo.dispose();
  }

  // 4. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.25, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.25, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + L.ribH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_attache_body',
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