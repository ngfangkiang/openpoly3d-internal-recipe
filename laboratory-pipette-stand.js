// Asset: laboratory_pipette_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Persona: clinical_lab_pro
// Multi-bay precision micropipette stand with A-frame uprights, UV-C LED bar, calibration dial & optional sterile tip cassette.

export const meta = {
  id: 'laboratory_pipette_stand',
  name: 'Laboratory Pipette Stand',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'science_equipment', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'pipette', 'stand', 'chemistry', 'clinical', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating overhead telemetry label anchor above the pipette stand crown',
    slot_1: 'Front-left bench deck slot for a micro-tube or calibration weight',
    slot_2: 'Front-right bench deck slot for a reagent vial or accessory cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'biotech_cobalt', 'obsidian_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 0.98,
      step: 0.06
    },
    pipetteCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTipRack: {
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
      label: 'Clinical 4-Bay Pipette Rack',
      values: { colorway: 'clinical_white', accentColor: '', standWidth: 0.78, pipetteCount: 4, hasTipRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Bay Bench Stand',
      values: { colorway: 'clinical_white', accentColor: '', standWidth: 0.56, pipetteCount: 3, hasTipRack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 6-Bay Research Array',
      values: { colorway: 'biotech_cobalt', accentColor: '', standWidth: 0.98, pipetteCount: 6, hasTipRack: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV-C Sterilization Mode',
      values: { colorway: 'obsidian_lab', accentColor: '#00E5FF', standWidth: 0.84, pipetteCount: 5, hasTipRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open 5-Bay Calibration Stand',
      values: { colorway: 'biotech_cobalt', accentColor: '#FF9E2C', standWidth: 0.92, pipetteCount: 5, hasTipRack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_glass_beaker_set',
    'optical_compound_microscope',
    'benchtop_centrifuge_unit',
    'digital_analytical_balance'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'biotech_cobalt', 'obsidian_lab'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.56, 0.98, 0.78);
  const pipetteCount = clampInt(options.pipetteCount, 3, 6, 4);
  const hasTipRack = options.hasTipRack !== undefined ? Boolean(options.hasTipRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, pipetteCount, hasTipRack, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_white: {
      body: '#E8EEF4',
      trim: '#4A5A6E',
      steel: '#B8C4D0',
      rubber: '#2A303A',
      accentA: '#2F6FD6',
      accentB: '#3B8C5A',
      glow: '#00E5FF'
    },
    biotech_cobalt: {
      body: '#DCE6F2',
      trim: '#244A80',
      steel: '#C0CCD8',
      rubber: '#232933',
      accentA: '#D4A24C',
      accentB: '#2F6FD6',
      glow: '#00E5FF'
    },
    obsidian_lab: {
      body: '#3C4452',
      trim: '#252B35',
      steel: '#A6B4C2',
      rubber: '#1C2028',
      accentA: '#00B8D4',
      accentB: '#FF9E2C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.028 * S;
  const baseW = standWidth * S;
  const baseH = 0.115 * S;
  const baseD = 0.48 * S;
  const baseTopY = footH + baseH;
  const uprightH = 0.78 * S;
  const barY = baseTopY + uprightH;
  const barZ = -0.02 * S;
  const barW = baseW * 0.90;
  const barH = 0.056 * S;
  const barD = 0.084 * S;
  const uprightX = baseW * 0.41;
  const pipetteZ = barZ + barD * 0.5 + 0.022 * S;
  const plaqueW = Math.min(0.32 * S, baseW * 0.46);
  const plaqueH = 0.072 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, uprightH,
    barY, barZ, barW, barH, barD, uprightX, pipetteZ,
    plaqueW, plaqueH, pipetteCount, hasTipRack
  });

  const matBody = makeMat('mat_lab_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.60, metalness: 0.12, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccentA = makeMat('mat_lab_accent_a', 'secondary_trim', {
    color: pal.accentA, roughness: 0.28, metalness: 0.36, hdrMetalness: 0.72
  });
  const matAccentB = makeMat('mat_lab_accent_b', 'secondary_trim', {
    color: pal.accentB, roughness: 0.30, metalness: 0.32, hdrMetalness: 0.68
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lab_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_lab_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 30, 18, h - 60);
    ctx2d.fillStyle = '#F2F7FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ISO 8655 · MICRO-RACK', 64, h * 0.36, w - 100);
    ctx2d.fillStyle = '#9BB4CC';
    ctx2d.font = '600 24px monospace';
    ctx2d.fillText(`BAYS: ${L.pipetteCount}  |  10-1000 uL`, 64, h * 0.68, w - 100);
  }, {
    width: 512, height: 160, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRearSpec = makeCanvasDecal('mat_lab_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8E9E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAL-CERT · UV-C 254nm', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText('DC 12V · LAB-CLASS A', w * 0.5, h * 0.68, w - 44);
  }, { width: 384, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lab_body) matByName.mat_lab_body.color.set(p.body);
    if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
    if (matByName.mat_lab_accent_a) matByName.mat_lab_accent_a.color.set(p.accentA);
    if (matByName.mat_lab_accent_b) matByName.mat_lab_accent_b.color.set(p.accentB);
    if (matByName.mat_lab_uv_glow) {
      matByName.mat_lab_uv_glow.color.set(g);
      setDayEmissive(matByName.mat_lab_uv_glow, g, 0.24);
      setNightEmissive(matByName.mat_lab_uv_glow, g, 1.45);
    }
    if (matByName.mat_lab_plaque_decal) {
      setDayEmissive(matByName.mat_lab_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_lab_plaque_decal, g, 1.25);
    }
  });

  // 1. Weighted Base Plinth & Anti-Slip Rubber Feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.95
  });
  const basePlinth = markNamedPart(makeMesh('stand_base_plinth', baseGeo, matBody));
  basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.010 * S, 0.095 * S, 0.012 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Recessed drip tray centered beneath hanging pipette tips
  const dripTrayGeo = makeRecessedPanel(L.baseW * 0.72, 0.032 * S, 0.145 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('stand_drip_tray', dripTrayGeo, matTrim));
  dripTray.position.set(0, L.baseTopY + 0.004 * S, L.pipetteZ);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  // Front calibration telemetry plaque mounted flush on plinth front face
  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.032 * S, 0.009 * S, 2, 2.55));
  const plaqueBezel = markNamedPart(makeMesh('stand_plaque_bezel', plaqueBezelGeo, matTrim));
  mountOnBounds(plaqueBezel, basePlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();
  mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [L.plaqueW * 0.86, L.plaqueH * 0.74], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear counterweight bumper & service bay (back-3/4 detail)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.42, L.baseH * 0.62, 0.036 * S, 0.014 * S, 0.016 * S, 0.006 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('stand_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 10);
  const dcPort = makeMesh('stand_dc_port', portGeo, matSteel);
  dcPort.rotation.x = Math.PI * 0.5;
  dcPort.position.set(L.baseW * 0.10, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(dcPort);
  portGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const rearStatusLed = makeMesh('stand_rear_status_led', statusLedGeo, matGlow, false);
  rearStatusLed.position.set(-L.baseW * 0.10, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearStatusLed);
  statusLedGeo.dispose();

  // 2. Sculpted Cantilever A-Frame Side Uprights (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), u = +Z)
  const uprightPts = [
    [-0.175 * S, -0.020 * S],
    [-0.065 * S, -0.020 * S],
    [-0.085 * S, 0.360 * S],
    [0.025 * S, L.uprightH - 0.055 * S],
    [0.025 * S, L.uprightH + 0.024 * S],
    [-0.125 * S, L.uprightH + 0.024 * S],
    [-0.175 * S, 0.380 * S]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uprightPts, 0.044 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const collarBaseGeo = makeRoundedBox(0.072 * S, 0.030 * S, 0.155 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matBody));
    upright.position.set(sx * L.uprightX, L.baseTopY, 0);
    animGroup.add(upright);

    const baseCollar = makeMesh(`stand_upright_collar_${tag}`, collarBaseGeo, matSteel);
    baseCollar.position.set(sx * L.uprightX, L.baseTopY + 0.008 * S, -0.120 * S);
    animGroup.add(baseCollar);
  }
  uprightGeo.dispose();
  collarBaseGeo.dispose();

  // Mid-height structural spine crossbar & rear certification decal
  const midCrossY = L.baseTopY + L.uprightH * 0.52;
  const midCrossZ = -0.125 * S;
  const midCrossGeo = makeRoundedBox(L.uprightX * 2 + 0.010 * S, 0.074 * S, 0.042 * S, 0.011 * S, 2, 2.5);
  const midCross = markNamedPart(makeMesh('stand_mid_crossbar', midCrossGeo, matTrim));
  midCross.position.set(0, midCrossY, midCrossZ);
  animGroup.add(midCross);
  midCrossGeo.dispose();
  mountSurfaceDecal('stand_rear_spec_decal', midCross, matRearSpec, [Math.min(0.24 * S, L.baseW * 0.38), 0.052 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower anti-scratch stainless tip-guide rail
  const guideRailY = L.baseTopY + L.uprightH * 0.36;
  const guideRailZ = -0.025 * S;
  const guideRail = markNamedPart(makeStrutBetween(
    'stand_guide_rail',
    [-L.uprightX, guideRailY, guideRailZ],
    [L.uprightX, guideRailY, guideRailZ],
    0.012 * S, matSteel, { embed: 0.018 * S, radialSeg: 12, parent: animGroup }
  ));
  const railBracketGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.115 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const rb = makeMesh(`stand_rail_arm_${sx > 0 ? 'l' : 'r'}`, railBracketGeo, matTrim);
    rb.position.set(sx * (L.uprightX - 0.016 * S), guideRailY, -0.068 * S);
    animGroup.add(rb);
  }
  railBracketGeo.dispose();
  void guideRail;

  // 3. Upper Cradle Bar, Top Steel Cap, Hex Bolts & Localized UV-C LED Strip
  const barGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.014 * S, 2, 2.55);
  const cradleBar = markNamedPart(makeMesh('stand_cradle_bar', barGeo, matBody));
  cradleBar.position.set(0, L.barY, L.barZ);
  animGroup.add(cradleBar);
  barGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.024 * S, 0.016 * S, L.barD - 0.020 * S, 0.006 * S, 2, 2.5));
  const cradleCap = markNamedPart(makeMesh('stand_cradle_cap', capGeo, matSteel));
  cradleCap.position.set(0, L.barY + L.barH * 0.5 + 0.004 * S, L.barZ);
  animGroup.add(cradleCap);
  capGeo.dispose();

  const uvStripGeo = makeRoundedBox(L.barW * 0.68, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const uvStrip = markNamedPart(makeMesh('stand_uv_led_strip', uvStripGeo, matGlow, false));
  uvStrip.position.set(0, L.barY - L.barH * 0.5 - 0.002 * S, L.barZ + 0.012 * S);
  animGroup.add(uvStrip);
  uvStripGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    const sideBolt = makeMesh(`stand_bar_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    sideBolt.rotation.z = Math.PI * 0.5;
    sideBolt.position.set(sx * (L.uprightX + 0.022 * S), L.barY, L.barZ);
    animGroup.add(sideBolt);
  }
  boltGeo.dispose();

  // Top-center calibration indicator dial (core_pivot with idleMotion)
  const dialHousingY = L.barY + L.barH * 0.5 + 0.022 * S;
  const dialBaseGeo = makeLatheProfile([
    [0, -0.010 * S], [0.056 * S, -0.010 * S], [0.058 * S, 0.012 * S],
    [0.048 * S, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const dialBase = markNamedPart(makeMesh('stand_dial_housing', dialBaseGeo, matTrim));
  dialBase.position.set(0, dialHousingY, L.barZ);
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, dialHousingY + 0.032 * S, L.barZ], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.7 }
  }));
  const rotorRingGeo = new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 20);
  const rotorRing = makeMesh('stand_calibration_ring', rotorRingGeo, matSteel);
  rotorRing.rotation.x = Math.PI * 0.5;
  corePivot.add(rotorRing);
  rotorRingGeo.dispose();

  const coreBeaconGeo = makeLatheProfile([
    [0, -0.014 * S], [0.018 * S, -0.006 * S], [0.022 * S, 0.008 * S],
    [0.012 * S, 0.022 * S], [0, 0.026 * S]
  ], 12);
  const coreBeacon = makeMesh('stand_calibration_beacon', coreBeaconGeo, matGlow, false);
  corePivot.add(coreBeacon);
  coreBeaconGeo.dispose();

  // 4. Sculpted Micropipettes Hanging Along Cradle Bar (count = L.pipetteCount)
  const handleGeo = makeLatheProfile([
    [0, -0.220 * S], [0.014 * S, -0.220 * S], [0.018 * S, -0.145 * S],
    [0.024 * S, -0.045 * S], [0.026 * S, 0.035 * S], [0.022 * S, 0.095 * S],
    [0.018 * S, 0.115 * S], [0, 0.115 * S]
  ], 16);
  const plungerGeo = makeLatheProfile([
    [0, 0.105 * S], [0.013 * S, 0.105 * S], [0.013 * S, 0.148 * S],
    [0.021 * S, 0.156 * S], [0.021 * S, 0.172 * S], [0.016 * S, 0.180 * S], [0, 0.180 * S]
  ], 14);
  const collarRingGeo = makeLatheProfile([
    [0, 0.058 * S], [0.0275 * S, 0.058 * S], [0.0285 * S, 0.074 * S],
    [0.0265 * S, 0.090 * S], [0, 0.090 * S]
  ], 14);
  const ejectorGeo = makeLatheProfile([
    [0, -0.420 * S], [0.011 * S, -0.420 * S], [0.013 * S, -0.320 * S],
    [0.015 * S, -0.210 * S], [0, -0.210 * S]
  ], 12);
  const tipGeo = makeLatheProfile([
    [0, -0.585 * S], [0.0028 * S, -0.585 * S], [0.0068 * S, -0.495 * S],
    [0.0108 * S, -0.405 * S], [0, -0.405 * S]
  ], 12);
  const reagentDropGeo = makeLatheProfile([
    [0, -0.562 * S], [0.0020 * S, -0.562 * S], [0.0046 * S, -0.520 * S],
    [0.0052 * S, -0.495 * S], [0, -0.495 * S]
  ], 10);
  const hookGeo = makeTaperedTube([
    [0, 0.032 * S, -0.016 * S],
    [0, 0.044 * S, -0.056 * S],
    [0, 0.018 * S, -0.088 * S],
    [0, -0.014 * S, -0.092 * S]
  ], [0.010 * S, 0.011 * S, 0.009 * S, 0.007 * S], 12, 8, {
    profile: 'strap', aspect: 1.4, widthHint: [1, 0, 0]
  });
  const saddleGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.028 * S, 0.007 * S, 2, 2.4);

  const usableSpan = L.barW - 0.16 * S;
  const pipHangY = L.barY - 0.026 * S;

  for (let i = 0; i < L.pipetteCount; i++) {
    const t = L.pipetteCount > 1 ? i / (L.pipetteCount - 1) : 0.5;
    const px = -usableSpan * 0.5 + t * usableSpan;
    const idx = i + 1;
    const accentMat = i % 2 === 0 ? matAccentA : matAccentB;

    const saddle = makeMesh(`stand_cradle_saddle_${idx}`, saddleGeo, matTrim);
    saddle.position.set(px, L.barY + 0.004 * S, L.barZ + L.barD * 0.5 + 0.004 * S);
    animGroup.add(saddle);

    const pipBody = markNamedPart(makeMesh(`pipette_body_${idx}`, handleGeo, matBody));
    pipBody.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipBody);

    const pipPlunger = makeMesh(`pipette_plunger_${idx}`, plungerGeo, accentMat);
    pipPlunger.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipPlunger);

    const pipCollar = makeMesh(`pipette_collar_${idx}`, collarRingGeo, accentMat);
    pipCollar.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipCollar);

    const pipHook = makeMesh(`pipette_hook_${idx}`, hookGeo, matTrim);
    pipHook.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipHook);

    const pipEjector = makeMesh(`pipette_ejector_${idx}`, ejectorGeo, matSteel);
    pipEjector.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipEjector);

    const pipTip = makeMesh(`pipette_tip_${idx}`, tipGeo, matGlass, false);
    pipTip.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipTip);

    const pipDrop = makeMesh(`pipette_reagent_${idx}`, reagentDropGeo, matGlow, false);
    pipDrop.position.set(px, pipHangY, L.pipetteZ);
    animGroup.add(pipDrop);
  }
  handleGeo.dispose();
  plungerGeo.dispose();
  collarRingGeo.dispose();
  ejectorGeo.dispose();
  tipGeo.dispose();
  reagentDropGeo.dispose();
  hookGeo.dispose();
  saddleGeo.dispose();

  // 5. Optional Integrated Sterile Pipette Tip Cassette (hasTipRack structural knob)
  if (L.hasTipRack) {
    const rackW = Math.min(0.30 * S, L.baseW * 0.44);
    const rackH = 0.048 * S;
    const rackD = 0.098 * S;
    const rackZ = 0.168 * S;

    const rackBoxGeo = makeRoundedBox(rackW, rackH, rackD, 0.010 * S, 2, 2.5);
    const rackBox = markNamedPart(makeMesh('tip_cassette_box', rackBoxGeo, matTrim));
    rackBox.position.set(0, L.baseTopY + rackH * 0.5 - 0.006 * S, rackZ);
    animGroup.add(rackBox);
    rackBoxGeo.dispose();

    const waferGeo = makeRoundedBox(rackW - 0.018 * S, 0.012 * S, rackD - 0.018 * S, 0.004 * S, 1, 2.4);
    const rackWafer = makeMesh('tip_cassette_wafer', waferGeo, matAccentA);
    rackWafer.position.set(0, L.baseTopY + rackH - 0.004 * S, rackZ);
    animGroup.add(rackWafer);
    waferGeo.dispose();

    const microTipGeo = new THREE.CylinderGeometry(0.005 * S, 0.007 * S, 0.014 * S, 8);
    const cols = 4;
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = ((c / (cols - 1)) - 0.5) * (rackW - 0.065 * S);
        const tz = rackZ + ((r / (rows - 1)) - 0.5) * (rackD - 0.048 * S);
        const mt = makeMesh(`tip_cassette_node_${r + 1}_${c + 1}`, microTipGeo, matBody);
        mt.position.set(tx, L.baseTopY + rackH + 0.005 * S, tz);
        animGroup.add(mt);
      }
    }
    microTipGeo.dispose();

    const lidGeo = makeRoundedBox(rackW + 0.008 * S, 0.022 * S, rackD + 0.008 * S, 0.008 * S, 2, 2.5);
    const rackLid = markNamedPart(makeMesh('tip_cassette_lid', lidGeo, matGlass, false));
    rackLid.position.set(0, L.baseTopY + rackH + 0.014 * S, rackZ);
    animGroup.add(rackLid);
    lidGeo.dispose();

    const latchGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const rackLatch = makeMesh('tip_cassette_latch', latchGeo, matSteel);
    rackLatch.position.set(0, L.baseTopY + rackH + 0.006 * S, rackZ + rackD * 0.5 + 0.004 * S);
    animGroup.add(rackLatch);
    latchGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, dialHousingY + 0.14 * S, L.barZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.34, L.baseTopY, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.34, L.baseTopY, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pipette_stand_main',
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