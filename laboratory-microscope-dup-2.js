// Asset: laboratory_microscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical Lab Pro compound microscope with revolving objective turret, binocular/trinocular head, and recessed LCD console.
// Zeroed rest pose on ring_1_pivot (nosepiece) and core_pivot (specimen illuminator) with full day/night emissive roundtrip.

export const meta = {
  id: 'laboratory_microscope',
  name: 'Laboratory Microscope',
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
  affordances: ['web3d_showcase', 'science_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'microscope', 'optics', 'clinical', 'education', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above optical head for floating telemetry or UI callout labels',
    stage_specimen: 'Center of specimen stage for glass slides or petri culture dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cobalt_lab', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.05
    },
    headStyle: {
      type: 'select',
      group: 'structure',
      default: 'binocular',
      options: ['monocular', 'binocular', 'trinocular']
    },
    objectiveCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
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
      label: 'Clinical Binocular Lab',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 1.0, headStyle: 'binocular', objectiveCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Student Monocular',
      values: { colorway: 'cobalt_lab', accentColor: '', armHeight: 0.85, headStyle: 'monocular', objectiveCount: 3, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Research Trinocular Pro',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 1.15, headStyle: 'trinocular', objectiveCount: 4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescence Darkroom Mode',
      values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', armHeight: 1.05, headStyle: 'binocular', objectiveCount: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Brass Trinocular',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.95, headStyle: 'trinocular', objectiveCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dna_double_helix',
    'lab_beaker_rack',
    'atom_orbital_model',
    'petri_dish_culture'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cobalt_lab', 'vintage_brass'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.85, 1.18, 1.0);
  const headStyle = pick(options.headStyle, ['monocular', 'binocular', 'trinocular'], 'binocular');
  const objectiveCount = clampInt(options.objectiveCount, 3, 4, 3);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, headStyle, objectiveCount, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#EEF3F7', dark: '#2A313C', metal: '#BCC6D1', rubber: '#22262E', glow: '#00E5FF', bodyRough: 0.36, bodyMetal: 0.08, bodyHdrMetal: 0.14 },
    cobalt_lab:     { body: '#2F6FD6', dark: '#1F2633', metal: '#C4CED8', rubber: '#1C2028', glow: '#38BDF8', bodyRough: 0.34, bodyMetal: 0.14, bodyHdrMetal: 0.28 },
    vintage_brass:  { body: '#D4A24C', dark: '#2D2520', metal: '#E0B96B', rubber: '#26201C', glow: '#FF9E2C', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88 }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const baseW = 0.54 * S;
  const baseH = 0.14 * S;
  const baseD = 0.72 * S;
  const opticZ = 0.10 * S;
  const armZ = -0.22 * S;
  const armH = 0.74 * armHeight * S;
  const stageY = footH + baseH + 0.28 * armHeight * S;
  const stageW = 0.42 * S;
  const stageH = 0.032 * S;
  const stageD = 0.38 * S;
  const turretY = footH + baseH + 0.62 * armHeight * S;
  const headY = turretY + 0.15 * S;
  const rTurret = 0.095 * S;
  const rKnobCoarse = 0.072 * S;
  const rKnobFine = 0.044 * S;
  const segRadial = lodSeg(18, 12);

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, opticZ, armZ, armH,
    stageY, stageW, stageH, stageD, turretY, headY,
    rTurret, rKnobCoarse, rKnobFine, objectiveCount
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal, hdrClearcoat: 0.55
  });
  const matDark = makeMat('mat_scope_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const objBandColors = ['#E04343', '#E8B730', '#2E7CE6', '#38B86A'];
  const objBandMats = objBandColors.map((hex, i) =>
    makeMat(`mat_scope_obj_band_${i + 1}`, 'secondary_trim', { color: hex, roughness: 0.30, metalness: 0.18 })
  );

  const matScreen = makeCanvasDecal('mat_scope_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPTICS 400X', 32, 66, w - 160);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LED 520nm', 32, 114, w - 160);
    for (let bi = 0; bi < 6; bi++) {
      ctx2d.fillStyle = bi < 4 ? glowHex : '#28384A';
      ctx2d.fillRect(w - 136 + bi * 18, 42 + (5 - bi) * 9, 12, 74 - (5 - bi) * 9);
    }
  }, {
    width: 512, height: 156, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) {
      matByName.mat_scope_body.color.set(p.body);
      setBasePbr(matByName.mat_scope_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_scope_dark) matByName.mat_scope_dark.color.set(p.dark);
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(g);
      setDayEmissive(matByName.mat_scope_glow, g, 0.32);
      setNightEmissive(matByName.mat_scope_glow, g, 1.45);
    }
    if (matByName.mat_scope_lcd) {
      setDayEmissive(matByName.mat_scope_lcd, g, 0.28);
      setNightEmissive(matByName.mat_scope_lcd, g, 1.20);
    }
  });

  // 1. Primary Base & Rubber Feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.034 * S, 3, roleProfile.smoothness, 0.94);
  const baseMesh = markNamedPart(makeMesh('microscope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.65], [0.040 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.37), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseTrimGeo = makeRoundedBox(L.baseW * 0.92, 0.022 * S, L.baseD * 0.90, 0.010 * S, 2, roleProfile.smoothness);
  const baseTrim = makeMesh('base_upper_collar', baseTrimGeo, matDark);
  baseTrim.position.set(0, L.footH + L.baseH + 0.004 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // Front Telemetry LCD Console (mounted cleanly on +Z bounds)
  const consoleBezelGeo = makeRoundedBox(0.28 * S, 0.088 * S, 0.036 * S, 0.012 * S, 2, roleProfile.smoothness);
  const consoleBezel = markNamedPart(makeMesh('base_console_bezel', consoleBezelGeo, matDark));
  mountOnBounds(consoleBezel, baseMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  consoleBezelGeo.dispose();

  mountSurfaceDecal('microscope_lcd_face', consoleBezel, matScreen, [0.23 * S, 0.066 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Base Power Port & Toggle Switch (Back-3/4 Polish)
  const rearVentGeo = makeRecessedPanel(0.26 * S, 0.072 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S);
  const rearVent = makeMesh('base_rear_vent', rearVentGeo, matDark);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(-0.06 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerJackGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const powerJack = makeMesh('base_power_jack', powerJackGeo, matMetal);
  powerJack.rotation.x = -Math.PI * 0.5;
  powerJack.position.set(0.14 * S, L.footH + L.baseH * 0.48, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(powerJack);
  powerJackGeo.dispose();

  const switchGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const powerSwitch = makeMesh('base_power_switch', switchGeo, matGlow, false);
  powerSwitch.position.set(0.19 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(powerSwitch);
  switchGeo.dispose();

  // 2. Substage Illuminator & Optical Condenser
  const illumBaseY = L.footH + L.baseH;
  const illumGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.110 * S, 0.035 * S], [0.088 * S, 0.075 * S], [0.074 * S, 0.095 * S], [0, 0.095 * S]
  ], segRadial);
  const illumHousing = markNamedPart(makeMesh('substage_illuminator', illumGeo, matDark));
  illumHousing.position.set(0, illumBaseY, L.opticZ);
  animGroup.add(illumHousing);
  illumGeo.dispose();

  const irisCollarGeo = makeLatheProfile([
    [0, 0], [0.096 * S, 0], [0.096 * S, 0.026 * S], [0.086 * S, 0.030 * S], [0, 0.030 * S]
  ], segRadial);
  const irisCollar = makeMesh('condenser_iris_collar', irisCollarGeo, matMetal);
  irisCollar.position.set(0, illumBaseY + 0.056 * S, L.opticZ);
  animGroup.add(irisCollar);
  irisCollarGeo.dispose();

  const illumLensGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.062 * S, 0.016 * S], [0.038 * S, 0.026 * S], [0, 0.028 * S]
  ], segRadial);
  const illumLens = markNamedPart(makeMesh('illuminator_led_lens', illumLensGeo, matGlow, false));
  illumLens.position.set(0, illumBaseY + 0.088 * S, L.opticZ);
  animGroup.add(illumLens);
  illumLensGeo.dispose();

  // 3. Sculpted C-Arm Spine (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u -> +Z)
  const armBaseY = L.footH + L.baseH - 0.02 * S;
  const armTopY = L.headY + 0.02 * S;
  const armProfile = [
    [-0.29 * S, armBaseY],
    [-0.12 * S, armBaseY],
    [-0.12 * S, L.stageY - 0.06 * S],
    [-0.16 * S, L.stageY + 0.12 * S],
    [-0.08 * S, L.turretY - 0.02 * S],
    [L.opticZ + 0.05 * S, L.turretY + 0.01 * S],
    [L.opticZ + 0.06 * S, armTopY],
    [-0.16 * S, armTopY + 0.02 * S],
    [-0.27 * S, L.turretY + 0.04 * S],
    [-0.31 * S, L.stageY + 0.06 * S]
  ];
  const armGeo = makeBeveledExtrude(armProfile, 0.16 * S, 0.022 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  });
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  // Side accent inlays & rear grip spine on C-arm
  const spineRibGeo = makeRoundedBox(0.082 * S, L.armH * 0.62, 0.048 * S, 0.014 * S, 2, roleProfile.smoothness);
  const spineRib = makeMesh('arm_rear_grip_rib', spineRibGeo, matRubber);
  spineRib.position.set(0, L.stageY + 0.08 * S, -0.305 * S);
  spineRib.rotation.x = 0.06;
  animGroup.add(spineRib);
  spineRibGeo.dispose();

  const armSideGeo = makeRoundedBox(0.018 * S, L.armH * 0.42, 0.088 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    const inlay = makeMesh(`arm_side_inlay_${sx > 0 ? 'l' : 'r'}`, armSideGeo, matDark);
    inlay.position.set(sx * 0.086 * S, L.stageY + 0.10 * S, -0.21 * S);
    animGroup.add(inlay);
  }
  armSideGeo.dispose();

  // 4. Coaxial Coarse & Fine Focus Knobs (Left & Right Flanks)
  const knobY = L.footH + L.baseH + 0.15 * armHeight * S;
  const knobZ = -0.21 * S;
  const coarseGeo = makeLatheProfile([
    [0, 0], [L.rKnobCoarse * 0.85, 0], [L.rKnobCoarse, 0.012 * S],
    [L.rKnobCoarse, 0.048 * S], [L.rKnobCoarse * 0.86, 0.058 * S], [0, 0.058 * S]
  ], segRadial);
  const fineGeo = makeLatheProfile([
    [0, 0], [L.rKnobFine, 0], [L.rKnobFine, 0.036 * S],
    [L.rKnobFine * 0.82, 0.044 * S], [0, 0.044 * S]
  ], segRadial);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const coarseKnob = markNamedPart(makeMesh(`focus_coarse_${tag}`, coarseGeo, matRubber));
    coarseKnob.rotation.z = rotZ;
    coarseKnob.position.set(sx * 0.075 * S, knobY, knobZ);
    animGroup.add(coarseKnob);

    const fineKnob = makeMesh(`focus_fine_${tag}`, fineGeo, matMetal);
    fineKnob.rotation.z = rotZ;
    fineKnob.position.set(sx * 0.128 * S, knobY, knobZ);
    animGroup.add(fineKnob);
  }
  coarseGeo.dispose();
  fineGeo.dispose();

  // 5. Mechanical Specimen Stage, Clips, Asymmetric Micrometer & Glass Slide
  const stageBracketGeo = makeRoundedBox(0.16 * S, 0.072 * S, 0.24 * S, 0.012 * S, 2, roleProfile.smoothness);
  const stageBracket = makeMesh('stage_arm_bracket', stageBracketGeo, matDark);
  stageBracket.position.set(0, L.stageY - 0.034 * S, -0.09 * S);
  animGroup.add(stageBracket);
  stageBracketGeo.dispose();

  const stageGeo = makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.012 * S, 2, roleProfile.smoothness);
  const stagePlate = markNamedPart(makeMesh('specimen_stage', stageGeo, matDark));
  stagePlate.position.set(0, L.stageY, L.opticZ);
  animGroup.add(stagePlate);
  stageGeo.dispose();

  const apertureRingGeo = new THREE.TorusGeometry(0.058 * S, 0.008 * S, 8, segRadial);
  const apertureRing = makeMesh('stage_aperture_ring', apertureRingGeo, matMetal);
  apertureRing.rotation.x = Math.PI * 0.5;
  apertureRing.position.set(0, L.stageY + L.stageH * 0.5 + 0.003 * S, L.opticZ);
  animGroup.add(apertureRing);
  apertureRingGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.14 * S, 0.004 * S, 1, 2.4));
  const clipPinGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clip = makeMesh(`stage_clip_${tag}`, clipGeo, matMetal);
    clip.position.set(sx * 0.115 * S, L.stageY + L.stageH * 0.5 + 0.012 * S, L.opticZ - 0.035 * S);
    clip.rotation.y = -sx * 0.18;
    animGroup.add(clip);

    const pin = makeMesh(`stage_clip_pin_${tag}`, clipPinGeo, matMetal);
    pin.position.set(sx * 0.125 * S, L.stageY + L.stageH * 0.5 + 0.008 * S, L.opticZ - 0.105 * S);
    animGroup.add(pin);
  }
  clipGeo.dispose();
  clipPinGeo.dispose();

  // Asymmetric Hero Detail: Coaxial X/Y Stage Micrometer Control on -X Side
  const microShaft = makeStrutBetween(
    'stage_micrometer_shaft',
    [-L.stageW * 0.42, L.stageY - 0.008 * S, L.opticZ - 0.08 * S],
    [-L.stageW * 0.46, L.stageY - 0.145 * S, L.opticZ - 0.08 * S],
    [0.012 * S, 0.010 * S],
    matMetal,
    { embed: 0.012 * S, parent: animGroup }
  );
  if (microShaft) microShaft.castShadow = true;

  const microDrumGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.038 * S], [0.018 * S, 0.044 * S],
    [0.018 * S, 0.072 * S], [0.014 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const microDrum = markNamedPart(makeMesh('stage_micrometer_knob', microDrumGeo, matRubber));
  microDrum.position.set(-L.stageW * 0.46, L.stageY - 0.185 * S, L.opticZ - 0.08 * S);
  animGroup.add(microDrum);
  microDrumGeo.dispose();

  // Glass Specimen Slide & Animated Core Pivot (Illuminated Bio-Sample)
  const slideGeo = makeRoundedBox(0.22 * S, 0.008 * S, 0.082 * S, 0.002 * S, 1, 2.2);
  const slideMesh = markNamedPart(makeMesh('specimen_glass_slide', slideGeo, matGlass, false));
  slideMesh.position.set(0, L.stageY + L.stageH * 0.5 + 0.006 * S, L.opticZ);
  animGroup.add(slideMesh);
  slideGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stageY + L.stageH * 0.5 + 0.014 * S, L.opticZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.9 }
  }));
  const sampleRingGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 6, 16);
  const sampleRing = makeMesh('specimen_bio_ring', sampleRingGeo, matGlow, false);
  sampleRing.rotation.x = Math.PI * 0.5;
  corePivot.add(sampleRing);
  sampleRingGeo.dispose();

  const sampleCellGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  sampleCellGeo.scale(1.2, 0.45, 1.2);
  corePivot.add(makeMesh('specimen_bio_cell', sampleCellGeo, matGlow, false));
  sampleCellGeo.dispose();

  // 6. Revolving Nosepiece Turret (ring_1_pivot) & Color-Coded Objective Lenses
  const turretPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.opticZ], {
    role: 'turret_revolver',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turretHubGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rTurret * 0.88, -0.024 * S], [L.rTurret, 0.004 * S],
    [L.rTurret * 0.94, 0.036 * S], [L.rTurret * 0.72, 0.052 * S], [0, 0.052 * S]
  ], segRadial);
  turretPivot.add(makeMesh('nosepiece_turret_hub', turretHubGeo, matDark));
  turretHubGeo.dispose();

  const objLengths = [0.115 * S, 0.132 * S, 0.148 * S, 0.160 * S];
  for (let i = 0; i < L.objectiveCount; i++) {
    const ang = (i / L.objectiveCount) * Math.PI * 2;
    const objLen = objLengths[i % objLengths.length];
    const objMount = new THREE.Group();
    objMount.name = `objective_mount_${i + 1}`;
    objMount.position.set(Math.sin(ang) * (L.rTurret * 0.56), -0.014 * S, Math.cos(ang) * (L.rTurret * 0.56));
    objMount.rotation.order = 'YXZ';
    objMount.rotation.y = ang;
    objMount.rotation.x = -0.22;

    const objBarrelGeo = makeLatheProfile([
      [0, -objLen], [0.014 * S, -objLen], [0.020 * S, -objLen + 0.024 * S],
      [0.023 * S, -0.016 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    objMount.add(makeMesh(`objective_barrel_${i + 1}`, objBarrelGeo, matMetal));
    objBarrelGeo.dispose();

    const bandGeo = new THREE.CylinderGeometry(0.0245 * S, 0.0245 * S, 0.018 * S, 12);
    const bandMesh = makeMesh(`objective_band_${i + 1}`, bandGeo, objBandMats[i % objBandMats.length]);
    bandMesh.position.y = -objLen * 0.36;
    objMount.add(bandMesh);
    bandGeo.dispose();

    const tipLensGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    tipLensGeo.scale(1, 0.5, 1);
    const tipLens = makeMesh(`objective_lens_${i + 1}`, tipLensGeo, matGlass, false);
    tipLens.position.y = -objLen - 0.002 * S;
    objMount.add(tipLens);
    tipLensGeo.dispose();

    turretPivot.add(objMount);
  }

  // 7. Optical Prism Head & Monocular / Binocular / Trinocular Eyepieces
  const headCollarGeo = makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.082 * S, 0.044 * S], [0.074 * S, 0.056 * S], [0, 0.056 * S]
  ], segRadial);
  const headCollar = makeMesh('head_neck_collar', headCollarGeo, matMetal);
  headCollar.position.set(0, L.turretY + 0.042 * S, L.opticZ);
  animGroup.add(headCollar);
  headCollarGeo.dispose();

  const headBodyGeo = makeRoundedBox(0.22 * S, 0.145 * S, 0.25 * S, 0.032 * S, 3, roleProfile.smoothness);
  const headBody = markNamedPart(makeMesh('optical_prism_head', headBodyGeo, matBody));
  headBody.position.set(0, L.headY, L.opticZ - 0.01 * S);
  headBody.rotation.x = 0.24;
  animGroup.add(headBody);
  headBodyGeo.dispose();

  const buildEyepiece = (suffix, offsetX) => {
    const ocGroup = new THREE.Group();
    ocGroup.name = `ocular_assembly_${suffix}`;
    ocGroup.position.set(offsetX, L.headY + 0.042 * S, L.opticZ + 0.085 * S);
    ocGroup.rotation.x = 0.72;

    const drumGeo = makeLatheProfile([
      [0, -0.025 * S], [0.038 * S, -0.025 * S], [0.040 * S, 0.028 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    ocGroup.add(makeMesh(`ocular_drum_${suffix}`, drumGeo, matDark));
    drumGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0.030 * S], [0.028 * S, 0.030 * S], [0.028 * S, 0.155 * S], [0.032 * S, 0.168 * S], [0, 0.168 * S]
    ], 14);
    ocGroup.add(makeMesh(`ocular_tube_${suffix}`, tubeGeo, matMetal));
    tubeGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0.156 * S], [0.035 * S, 0.156 * S], [0.040 * S, 0.195 * S], [0.036 * S, 0.206 * S], [0, 0.206 * S]
    ], 14);
    ocGroup.add(makeMesh(`ocular_eyecup_${suffix}`, cupGeo, matRubber));
    cupGeo.dispose();

    const ocLensGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    ocLensGeo.scale(1, 0.35, 1);
    const ocLens = makeMesh(`ocular_lens_${suffix}`, ocLensGeo, matGlass, false);
    ocLens.position.y = 0.202 * S;
    ocGroup.add(ocLens);
    ocLensGeo.dispose();

    animGroup.add(ocGroup);
  };

  if (headStyle === 'monocular') {
    buildEyepiece('center', 0);
  } else {
    buildEyepiece('l', 0.062 * S);
    buildEyepiece('r', -0.062 * S);
  }

  if (headStyle === 'trinocular') {
    const triTubeGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.036 * S, 0.035 * S], [0.034 * S, 0.135 * S], [0.042 * S, 0.150 * S], [0, 0.150 * S]
    ], 14);
    const triTube = markNamedPart(makeMesh('trinocular_phototube', triTubeGeo, matMetal));
    triTube.position.set(0, L.headY + 0.055 * S, L.opticZ - 0.025 * S);
    animGroup.add(triTube);
    triTubeGeo.dispose();

    const camBoxGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.095 * S, 0.016 * S, 2, roleProfile.smoothness);
    const camBox = markNamedPart(makeMesh('trinocular_camera_module', camBoxGeo, matDark));
    camBox.position.set(0, L.headY + 0.232 * S, L.opticZ - 0.025 * S);
    animGroup.add(camBox);
    camBoxGeo.dispose();

    const camLedGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 16);
    const camLed = makeMesh('trinocular_status_led', camLedGeo, matGlow, false);
    camLed.position.set(0, L.headY + 0.232 * S, L.opticZ + 0.024 * S);
    animGroup.add(camLed);
    camLedGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  const topAnchorY = headStyle === 'trinocular' ? L.headY + 0.36 * S : L.headY + 0.28 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY, L.opticZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('stage_specimen', animGroup, [0, L.stageY + L.stageH * 0.5 + 0.012 * S, L.opticZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_laboratory_microscope',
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