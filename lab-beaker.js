// Asset: lab_beaker | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical laboratory graduated borosilicate beaker with optional magnetic stirrer hotplate & stirring rod
export const meta = {
  id: 'lab_beaker',
  name: 'Laboratory Graduated Beaker',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_apparatus', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'beaker', 'lab', 'education', 'glassware', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above beaker rim for floating chemical formula callouts or telemetry status tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_cyan',
      options: ['clinical_cyan', 'emerald_acid', 'amber_reagent']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.25,
      max: 0.85,
      step: 0.05
    },
    hasStirrerBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStirRod: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Cyan Stirrer Beaker',
      values: { colorway: 'clinical_cyan', accentColor: '', fillLevel: 0.62, hasStirrerBase: true, hasStirRod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Beaker',
      values: { colorway: 'emerald_acid', accentColor: '', fillLevel: 0.30, hasStirrerBase: false, hasStirRod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Reagent Hotplate Rig',
      values: { colorway: 'amber_reagent', accentColor: '', fillLevel: 0.82, hasStirrerBase: true, hasStirRod: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Lab',
      values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', fillLevel: 0.70, hasStirrerBase: true, hasStirRod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coaster Stirring Beaker',
      values: { colorway: 'emerald_acid', accentColor: '#FF9E2C', fillLevel: 0.55, hasStirrerBase: false, hasStirRod: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'erlenmeyer_flask',
    'compound_lab_microscope',
    'test_tube_rack',
    'digital_lab_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_cyan', 'emerald_acid', 'amber_reagent'], 'clinical_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillLevel = clamp(options.fillLevel, 0.25, 0.85, 0.62);
  const hasStirrerBase = options.hasStirrerBase !== undefined ? Boolean(options.hasStirrerBase) : true;
  const hasStirRod = options.hasStirRod !== undefined ? Boolean(options.hasStirRod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillLevel, hasStirrerBase, hasStirRod, nightMode, scale: S
  });

  const PALETTES = {
    clinical_cyan: { chassis: '#EEF3F7', trim: '#2E3642', steel: '#B8C4D0', ceramic: '#DCE3EA', liquid: '#1FA8DC', glow: '#00E5FF', label: 'H2O2 30%' },
    emerald_acid:  { chassis: '#EBF2EE', trim: '#28332E', steel: '#B2C0BA', ceramic: '#D6E0DB', liquid: '#2EB872', glow: '#39FF88', label: 'CuSO4 1M' },
    amber_reagent: { chassis: '#F4EFE8', trim: '#38302A', steel: '#C2B8AA', ceramic: '#E3DCD2', liquid: '#E88B28', glow: '#FF9E2C', label: 'FeCl3 2M' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const baseW = (hasStirrerBase ? 0.74 : 0.62) * S;
  const baseH = (hasStirrerBase ? 0.22 : 0.044) * S;
  const baseD = (hasStirrerBase ? 0.68 : 0.62) * S;
  const footH = 0.024 * S;
  const plateH = (hasStirrerBase ? 0.042 : 0.016) * S;
  const rPlate = (hasStirrerBase ? 0.28 : 0.27) * S;
  const plateY = footH + baseH + plateH * 0.5;
  const beakerY = footH + baseH + plateH - 0.008 * S;
  const rBeaker = 0.23 * S;
  const beakerH = 0.72 * S;
  const rLiquid = rBeaker * 0.84;
  const liquidBotY = beakerY + 0.052 * S;
  const liquidH = (beakerH - 0.14 * S) * fillLevel;
  const liquidTopY = liquidBotY + liquidH;
  const topY = beakerY + beakerH;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plateH, rPlate, plateY,
    beakerY, rBeaker, beakerH, rLiquid, liquidBotY, liquidH, liquidTopY, topY
  });

  const matChassis = makeMat('mat_beaker_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_beaker_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_beaker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_beaker_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.58, metalness: 0.04
  });
  const matGlass = makeMat('mat_beaker_glass', 'glass_clear', {
    color: '#D8F2FC', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.06
  });
  const matLiquid = makeMat('mat_beaker_liquid', 'cloth_accent', {
    color: pal.liquid, roughness: 0.14, metalness: 0.06,
    emissive: pal.liquid, emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: pal.liquid, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.liquid, nightEmissiveIntensity: 0.55
  });
  const matGlow = makeMat('mat_beaker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beaker_chassis) matByName.mat_beaker_chassis.color.set(p.chassis);
    if (matByName.mat_beaker_rubber) matByName.mat_beaker_rubber.color.set(p.trim);
    if (matByName.mat_beaker_steel) matByName.mat_beaker_steel.color.set(p.steel);
    if (matByName.mat_beaker_ceramic) matByName.mat_beaker_ceramic.color.set(p.ceramic);
    if (matByName.mat_beaker_liquid) {
      matByName.mat_beaker_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_beaker_liquid, p.liquid, 0.12);
      setNightEmissive(matByName.mat_beaker_liquid, p.liquid, 0.55);
    }
    if (matByName.mat_beaker_glow) {
      matByName.mat_beaker_glow.color.set(g);
      setDayEmissive(matByName.mat_beaker_glow, g, 0.28);
      setNightEmissive(matByName.mat_beaker_glow, g, 1.40);
    }
  });

  // Base support: magnetic stirrer hotplate OR compact silicone lab coaster
  const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`beaker_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.37), L.footH * 0.5, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  if (hasStirrerBase) {
    const chassisGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 3, roleProfile.smoothness);
    const chassis = markNamedPart(makeMesh('stirrer_chassis', chassisGeo, matChassis));
    chassis.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(chassis);
    chassisGeo.dispose();

    const plateGeo = makeLatheProfile([
      [0, -L.plateH * 0.5], [L.rPlate, -L.plateH * 0.5],
      [L.rPlate, L.plateH * 0.35], [L.rPlate * 0.96, L.plateH * 0.5], [0, L.plateH * 0.5]
    ], 28);
    const plateMesh = markNamedPart(makeMesh('stirrer_ceramic_plate', plateGeo, matCeramic));
    plateMesh.position.set(0, L.plateY, -0.02 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rPlate + 0.008 * S, 0.013 * S, 8, 28);
    const bezelRing = makeMesh('stirrer_plate_bezel', bezelRingGeo, matSteel);
    bezelRing.rotation.x = Math.PI * 0.5;
    bezelRing.position.set(0, L.footH + L.baseH + 0.008 * S, -0.02 * S);
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rPlate * 0.90, 0.007 * S, 8, 28);
    const ledRing = makeMesh('stirrer_heat_led_ring', ledRingGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.footH + L.baseH + L.plateH + 0.002 * S, -0.02 * S);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.115 * S, 0.044 * S, 0.012 * S, 2, 2.55));
    const consoleBezel = markNamedPart(makeMesh('stirrer_console_bezel', consoleGeo, matRubber));
    mountOnBounds(consoleBezel, chassis, '+z', 0.010 * S, [0, 0.006 * S, 0], animGroup);
    consoleGeo.dispose();

    const matTelemetry = makeCanvasDecal('mat_stirrer_telemetry_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D141C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 42px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('68.5 C', 32, h * 0.48, w * 0.44);
      ctx2d.fillStyle = '#E6F4FA';
      ctx2d.fillText('420 RPM', w * 0.52, h * 0.48, w * 0.42);
      ctx2d.fillStyle = '#6A8396';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(`HEAT ON  |  ${pal.label}`, 32, h * 0.80, w - 64);
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('stirrer_console_screen', consoleBezel, matTelemetry, [0.275 * S, 0.082 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rDial = 0.038 * S;
    const dialGeo = makeLatheProfile([
      [0, 0], [rDial, 0], [rDial, 0.028 * S], [rDial * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const dialIndGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const dial = makeMesh(`stirrer_dial_${side}`, dialGeo, matSteel);
      dial.rotation.x = Math.PI * 0.5;
      dial.position.set(sx * 0.255 * S, L.footH + L.baseH * 0.52, L.baseD * 0.5 - 0.006 * S);
      animGroup.add(dial);

      const ind = makeMesh(`stirrer_dial_indicator_${side}`, dialIndGeo, matGlow, false);
      ind.position.set(sx * 0.255 * S, L.footH + L.baseH * 0.52 + 0.012 * S, L.baseD * 0.5 + 0.031 * S);
      animGroup.add(ind);
    }
    dialGeo.dispose();
    dialIndGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.baseW * 0.62, L.baseH * 0.54, 0.040 * S, 0.026 * S, 0.022 * S, 0.006 * S);
    const rearVent = makeMesh('stirrer_rear_vent', rearVentGeo, matRubber);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 + 0.010 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();
  } else {
    const coasterGeo = makeLatheProfile([
      [0, 0], [L.rPlate * 1.12, 0], [L.rPlate * 1.12, L.baseH * 0.72],
      [L.rPlate * 1.06, L.baseH], [0, L.baseH]
    ], 28);
    const coaster = markNamedPart(makeMesh('beaker_coaster_mat', coasterGeo, matRubber));
    coaster.position.set(0, L.footH, 0);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const coasterRimGeo = new THREE.TorusGeometry(L.rPlate * 1.04, 0.011 * S, 8, 28);
    const coasterRim = makeMesh('beaker_coaster_rim', coasterRimGeo, matSteel);
    coasterRim.rotation.x = Math.PI * 0.5;
    coasterRim.position.set(0, L.footH + L.baseH + 0.002 * S, 0);
    animGroup.add(coasterRim);
    coasterRimGeo.dispose();
  }

  const vesselZ = hasStirrerBase ? -0.02 * S : 0;

  // Watertight double-walled borosilicate glass beaker shell
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBeaker * 0.88, 0],
    [L.rBeaker * 0.99, 0.022 * S],
    [L.rBeaker, 0.055 * S],
    [L.rBeaker * 1.03, L.beakerH - 0.032 * S],
    [L.rBeaker * 1.09, L.beakerH],
    [L.rBeaker * 1.06, L.beakerH + 0.018 * S],
    [L.rBeaker * 0.96, L.beakerH + 0.014 * S],
    [L.rBeaker * 0.92, L.beakerH - 0.028 * S],
    [L.rBeaker * 0.90, 0.048 * S],
    [L.rBeaker * 0.82, 0.042 * S],
    [0, 0.042 * S]
  ], 32);
  const beakerMesh = markNamedPart(makeMesh('beaker_glass_shell', glassGeo, matGlass));
  beakerMesh.position.set(0, L.beakerY, vesselZ);
  animGroup.add(beakerMesh);
  glassGeo.dispose();

  // Rolled rim reinforcement bead & pouring spout on +X
  const rimBeadGeo = new THREE.TorusGeometry(L.rBeaker * 1.04, 0.012 * S, 8, 32);
  const rimBead = makeMesh('beaker_rim_bead', rimBeadGeo, matGlass, false);
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, L.topY + 0.010 * S, vesselZ);
  animGroup.add(rimBead);
  rimBeadGeo.dispose();

  const spoutGeo = makeBeveledExtrude(
    [[0, -0.028 * S], [0.068 * S, -0.012 * S], [0.068 * S, 0.016 * S], [0, 0.028 * S]],
    0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  );
  const spoutMesh = markNamedPart(makeMesh('beaker_pour_spout', spoutGeo, matGlass, false));
  spoutMesh.position.set(L.rBeaker * 1.02, L.topY - 0.004 * S, vesselZ);
  spoutMesh.rotation.z = 0.22;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Protective lower heat-grip collar + clasp rivets
  const collarGeo = new THREE.TorusGeometry(L.rBeaker * 1.02, 0.014 * S, 8, 28);
  const collarMesh = markNamedPart(makeMesh('beaker_grip_collar', collarGeo, matSteel));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.beakerY + L.beakerH * 0.16, vesselZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [side, sz] of [['f', 1], ['b', -1]]) {
    const rv = makeMesh(`beaker_collar_rivet_${side}`, rivetGeo, matSteel);
    rv.position.set(-L.rBeaker * 0.96, L.beakerY + L.beakerH * 0.16, vesselZ + sz * 0.048 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Arched lab handle on -X (opposite spout) with widthHint along Z
  const handlePts = [
    [-L.rBeaker * 0.95, L.beakerY + L.beakerH * 0.78, vesselZ],
    [-L.rBeaker * 1.40, L.beakerY + L.beakerH * 0.72, vesselZ],
    [-L.rBeaker * 1.45, L.beakerY + L.beakerH * 0.48, vesselZ],
    [-L.rBeaker * 1.36, L.beakerY + L.beakerH * 0.24, vesselZ],
    [-L.rBeaker * 0.95, L.beakerY + L.beakerH * 0.18, vesselZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.022 * S, 18, 10, {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('beaker_side_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.068 * S, 0.008 * S, 2, 2.4));
  for (const [tag, yFrac] of [['top', 0.78], ['bot', 0.18]]) {
    const clampMesh = makeMesh(`beaker_handle_clamp_${tag}`, clampGeo, matSteel);
    clampMesh.position.set(-L.rBeaker * 1.01, L.beakerY + L.beakerH * yFrac, vesselZ);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Opaque glossy inner reagent liquid + concave meniscus ring
  const liquidGeo = makeLatheProfile([
    [0, 0],
    [L.rLiquid * 0.96, 0],
    [L.rLiquid, 0.018 * S],
    [L.rLiquid * 1.015, L.liquidH],
    [L.rLiquid * 0.72, L.liquidH - 0.010 * S],
    [0, L.liquidH - 0.012 * S]
  ], 28);
  const liquidMesh = markNamedPart(makeMesh('beaker_liquid_core', liquidGeo, matLiquid));
  liquidMesh.position.set(0, L.liquidBotY, vesselZ);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(L.rLiquid * 0.97, 0.008 * S, 8, 28);
  const meniscusMesh = makeMesh('beaker_liquid_meniscus', meniscusGeo, matGlow, false);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(0, L.liquidTopY - 0.003 * S, vesselZ);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  // Core pivot: spinning magnetic stir bar pill + rising reagent bubble vortex
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.liquidBotY + 0.018 * S, vesselZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
  }));

  if (hasStirRod) {
    const stirBarGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.024 * S, 0.011 * S, 2, 2.2);
    const stirBar = markNamedPart(makeMesh('beaker_magnetic_stir_bar', stirBarGeo, matChassis));
    corePivot.add(stirBar);
    stirBarGeo.dispose();

    const rodPts = [
      [-L.rLiquid * 0.46, L.liquidBotY + 0.014 * S, vesselZ - 0.015 * S],
      [L.rBeaker * 1.15, L.topY + 0.17 * S, vesselZ + 0.015 * S]
    ];
    const rodGeo = makeTaperedTube(rodPts, 0.014 * S, 12, 10, { capEnds: true });
    const rodMesh = markNamedPart(makeMesh('beaker_stir_rod', rodGeo, matGlass, false));
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const rodCapGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const rodCap = makeMesh('beaker_stir_rod_tip', rodCapGeo, matRubber);
    rodCap.position.set(L.rBeaker * 1.15, L.topY + 0.17 * S, vesselZ + 0.015 * S);
    animGroup.add(rodCap);
    rodCapGeo.dispose();
  }

  const bubbleSpecs = [
    [1, -0.065, 0.28, 0.045, 0.022],
    [2,  0.072, 0.52, -0.038, 0.018],
    [3, -0.028, 0.74, -0.062, 0.024],
    [4,  0.048, 0.88, 0.052, 0.016],
    [5, -0.052, 0.96, 0.018, 0.020]
  ];
  for (const [bi, bx, yFrac, bz, rBubble] of bubbleSpecs) {
    const bGeo = new THREE.SphereGeometry(rBubble * S, 10, 8);
    const bMesh = makeMesh(`beaker_reagent_bubble_${bi}`, bGeo, matGlow, false);
    bMesh.position.set(bx * S, Math.max(0.02 * S, L.liquidH * yFrac - 0.018 * S), bz * S);
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  // Front graduated mL scale decal & rear borosilicate spec stamp
  const matGradScale = makeCanvasDecal('mat_beaker_grad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx2d.fillStyle = 'rgba(255,255,255,0.94)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.10);
    ctx2d.lineTo(w * 0.34, h * 0.90);
    ctx2d.stroke();
    const marks = [
      ['500', 0.14], ['400', 0.32], ['300', 0.50], ['200', 0.68], ['100', 0.86]
    ];
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    for (const [txt, fy] of marks) {
      const yy = h * fy;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.20, yy);
      ctx2d.lineTo(w * 0.52, yy);
      ctx2d.stroke();
      ctx2d.fillText(txt, w * 0.56, yy + 11, w * 0.38);
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('mL', w * 0.56, h * 0.07, w * 0.36);
  }, { width: 256, height: 512, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('beaker_grad_scale', beakerMesh, matGradScale, [0.18 * S, L.beakerH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_beaker_rear_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = 'rgba(255,255,255,0.92)';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('500 mL', w * 0.5, h * 0.42, w - 48);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('BORO 3.3', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 192, roughness: 0.28, metalness: 0.05 });

  mountSurfaceDecal('beaker_rear_spec_stamp', beakerMesh, matRearStamp, [0.16 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('label_anchor', animGroup, [0, L.topY + 0.16 * S, vesselZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_beaker_main',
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