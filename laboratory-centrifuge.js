// Asset: laboratory_centrifuge | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Benchtop Clinical Centrifuge
// Features: Hollow stainless rotor chamber, spinning multi-well angled rotor, hinged viewport lid, 512px LCD console

export const meta = {
  id: 'laboratory_centrifuge',
  name: 'Laboratory Centrifuge',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_lid', 'rotary_rotor', 'clinical_equipment', 'customizable_colorway'],
  sceneTags: ['laboratory', 'centrifuge', 'hospital', 'clinic', 'medical', 'science', 'equipment', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless rotor chamber for sample cartridges or rotor inserts',
    top_stack: 'Top surface of the closed centrifuge lid for lightweight lab notebooks or trays',
    slot_1: 'Primary rotor sample well on +X axis for microcentrifuge tubes',
    slot_2: 'Opposing rotor sample well on -X axis for balanced microcentrifuge tubes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'biohazard_teal', 'graphite_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    tubeSlots: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 4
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Benchtop Centrifuge',
      values: { colorway: 'clinical_white', accentColor: '', chassisWidth: 0.52, tubeSlots: 8, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Micro-Centrifuge',
      values: { colorway: 'clinical_white', accentColor: '', chassisWidth: 0.44, tubeSlots: 4, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'High-Capacity Pro Centrifuge',
      values: { colorway: 'graphite_pro', accentColor: '', chassisWidth: 0.64, tubeSlots: 12, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Bio-Lab Run',
      values: { colorway: 'biohazard_teal', accentColor: '#00E5FF', chassisWidth: 0.56, tubeSlots: 8, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Teal 12-Well Open Prep',
      values: { colorway: 'biohazard_teal', accentColor: '#FF9E2C', chassisWidth: 0.48, tubeSlots: 12, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'microscope_binocular',
    'lab_sample_rack',
    'medical_utility_cart',
    'biosafety_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'biohazard_teal', 'graphite_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.44, 0.64, 0.52);
  const tubeSlots = clampInt(options.tubeSlots, 4, 12, 8);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, tubeSlots, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { body: '#EDF2F7', trim: '#3D4858', rotor: '#2F6FD6', liquid: '#00C4D6', capA: '#2F6FD6', capB: '#E85D4A', led: '#00E5FF' },
    biohazard_teal: { body: '#D9ECEB', trim: '#27444A', rotor: '#1F8A70', liquid: '#FF9E2C', capA: '#1F8A70', capB: '#FF9E2C', led: '#00F0B5' },
    graphite_pro:   { body: '#454E5B', trim: '#252A32', rotor: '#D4A24C', liquid: '#FF3B6B', capA: '#D4A24C', capB: '#3FB950', led: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyD = 0.54 * S;
  const footH = 0.028 * S;
  const skirtH = 0.056 * S;
  const bodyH = 0.215 * S;
  const bodyBotY = footH + skirtH - 0.008 * S;
  const bodyTopY = bodyBotY + bodyH;
  const wallRim = 0.058 * S;
  const chamberDepth = bodyH * 0.72;
  const chamberFloorY = bodyTopY - chamberDepth;
  const rChamberInner = Math.min(bodyW - wallRim * 2.15, bodyD - wallRim * 2.25) * 0.5;
  const rRotor = rChamberInner * 0.72;
  const rHub = rRotor * 0.34;
  const rTube = 0.011 * S;
  const rotorY = chamberFloorY + 0.048 * S;
  const chamberZ = -0.012 * S;
  const lidThick = 0.056 * S;
  const lidHingeY = bodyTopY + 0.006 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.018 * S;
  const noseW = bodyW * 0.88;
  const noseH = 0.132 * S;
  const noseD = 0.072 * S;
  const lcdW = noseW * 0.48;
  const lcdH = noseH * 0.56;
  const rDial = 0.022 * S;
  const rWindow = rChamberInner * 0.68;

  const L = strictLayout({
    S, bodyW, bodyD, footH, skirtH, bodyH, bodyBotY, bodyTopY,
    wallRim, chamberDepth, chamberFloorY, rChamberInner, rRotor, rHub,
    rTube, rotorY, chamberZ, lidThick, lidHingeY, lidHingeZ,
    noseW, noseH, noseD, lcdW, lcdH, rDial, rWindow, tubeSlots
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;
  const matBody = makeMat('mat_cent_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, clearcoat: 0.22, clearcoatRoughness: 0.28,
    microKind: 'panel_lines', weathering: 'none'
  });
  const matTrim = makeMat('mat_cent_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_cent_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cent_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_cent_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_cent_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matTubeGlass = makeMat('mat_cent_tube_glass', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.14, metalness: 0.05,
    transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_cent_liquid', 'cloth_accent', {
    color: pal.liquid, roughness: 0.16, metalness: 0.05
  });
  const matCapA = makeMat('mat_cent_cap_a', 'cloth_accent', {
    color: pal.capA, roughness: 0.42, metalness: 0.04
  });
  const matCapB = makeMat('mat_cent_cap_b', 'cloth_accent', {
    color: pal.capB, roughness: 0.42, metalness: 0.04
  });
  const matBtnStart = makeMat('mat_cent_btn_start', 'cloth_accent', {
    color: '#2FB36D', roughness: 0.44, metalness: 0.04
  });
  const matBtnStop = makeMat('mat_cent_btn_stop', 'cloth_accent', {
    color: '#D9434E', roughness: 0.44, metalness: 0.04
  });
  const matLed = makeMat('mat_cent_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcd = makeCanvasDecal('mat_cent_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#122634';
    ctx2d.fillRect(22, 22, w - 44, 42);
    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CLINICAL SPIN PRO-15K', 34, 51, w - 180);
    ctx2d.fillStyle = '#34D399';
    ctx2d.fillText('READY', w - 125, 51, 95);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('14,500', 34, 152, 275);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('RPM', 320, 118, 80);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('05:00', 320, 155, 155);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 178);
    ctx2d.lineTo(w - 22, 178);
    ctx2d.stroke();
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('RCF 18,400xg', 34, 218, 200);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.fillText('TEMP 4.0 C', 265, 218, 210);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_cent_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL CF-15K', 20, 38, w - 40);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('230V ~ 50/60Hz 450W', 20, 68, w - 40);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.fillText('CLASS I LAB EQUIP', 20, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cent_body) matByName.mat_cent_body.color.set(p.body);
    if (matByName.mat_cent_trim) matByName.mat_cent_trim.color.set(p.trim);
    if (matByName.mat_cent_rotor) matByName.mat_cent_rotor.color.set(p.rotor);
    if (matByName.mat_cent_liquid) matByName.mat_cent_liquid.color.set(p.liquid);
    if (matByName.mat_cent_cap_a) matByName.mat_cent_cap_a.color.set(p.capA);
    if (matByName.mat_cent_cap_b) matByName.mat_cent_cap_b.color.set(p.capB);
    if (matByName.mat_cent_led) {
      matByName.mat_cent_led.color.set(gHex);
      setDayEmissive(matByName.mat_cent_led, gHex, 0.28);
      setNightEmissive(matByName.mat_cent_led, gHex, 1.45);
    }
    if (matByName.mat_cent_lcd) {
      setDayEmissive(matByName.mat_cent_lcd, gHex, 0.24);
      setNightEmissive(matByName.mat_cent_lcd, gHex, 0.95);
    }
  });

  // 1. Suction-cup rubber feet & weighted base skirt
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S],
    [0.026 * S, L.footH], [0.024 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cent_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.064 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.skirtH, L.bodyD * 0.96, 0.016 * S, 2, smoothVal, 0.98));
  const skirtMesh = markNamedPart(makeMesh('cent_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Main hollow upper housing + stainless rotor chamber liner + gasket
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallRim, L.chamberDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cent_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerOuter = L.rChamberInner + 0.009 * S;
  const linerH = L.chamberDepth - 0.006 * S;
  const linerGeo = makeLatheProfile([
    [0, 0], [linerOuter, 0], [linerOuter, linerH],
    [L.rChamberInner, linerH], [L.rChamberInner, 0.012 * S], [0, 0.012 * S]
  ], 24);
  const linerMesh = markNamedPart(makeMesh('cent_chamber_liner', linerGeo, matSteel));
  linerMesh.position.set(0, L.chamberFloorY + 0.004 * S, L.chamberZ);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const gasketMesh = makeMesh('cent_chamber_gasket', new THREE.TorusGeometry(L.rChamberInner + 0.005 * S, 0.007 * S, 8, 24), matRubber);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.bodyTopY + 0.002 * S, L.chamberZ);
  animGroup.add(gasketMesh);

  // 3. Front control console, 512px LCD screen, encoder dial, tactile buttons & LED bar
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.noseW, L.noseH, L.noseD, 0.014 * S, 2, smoothVal, 0.94));
  const consoleMesh = markNamedPart(makeMesh('cent_control_console', consoleGeo, matTrim));
  const consoleZ = L.bodyD * 0.5 + L.noseD * 0.5 - 0.014 * S;
  const consoleY = L.bodyBotY + L.noseH * 0.5 + 0.022 * S;
  consoleMesh.position.set(0, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const lcdBezelGeo = makeRecessedPanel(L.lcdW + 0.022 * S, L.lcdH + 0.020 * S, 0.016 * S, 0.009 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const lcdBezel = makeMesh('cent_lcd_bezel', lcdBezelGeo, matRubber);
  const lcdX = -L.noseW * 0.17;
  const lcdY = consoleY + 0.008 * S;
  const consoleFrontZ = consoleZ + L.noseD * 0.5;
  lcdBezel.position.set(lcdX, lcdY, consoleFrontZ + 0.004 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdHostGeo = makeRoundedBox(L.lcdW, L.lcdH, 0.008 * S, 0.002 * S, 1, 2.8);
  const lcdHost = markNamedPart(makeMesh('cent_lcd_panel', lcdHostGeo, matRubber, false));
  lcdHost.position.set(lcdX, lcdY, consoleFrontZ + 0.005 * S);
  animGroup.add(lcdHost);
  lcdHostGeo.dispose();

  mountSurfaceDecal('cent_lcd_decal', lcdHost, matLcd, [L.lcdW * 0.96, L.lcdH * 0.94], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.014 * S],
    [L.rDial * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('cent_speed_dial', dialGeo, matSteel));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(L.noseW * 0.28, consoleY + 0.016 * S, consoleFrontZ - 0.002 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialRing = makeMesh('cent_dial_grip', new THREE.TorusGeometry(L.rDial * 0.96, 0.004 * S, 6, 16), matRubber);
  dialRing.position.set(L.noseW * 0.28, consoleY + 0.016 * S, consoleFrontZ + 0.009 * S);
  animGroup.add(dialRing);

  const btnGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const btnDefs = [
    ['cent_btn_start', L.noseW * 0.16, matBtnStart],
    ['cent_btn_stop', L.noseW * 0.28, matBtnStop],
    ['cent_btn_lid', L.noseW * 0.40, matSteel]
  ];
  for (const [bName, bx, bMat] of btnDefs) {
    const btn = makeMesh(bName, btnGeo, bMat);
    btn.position.set(bx, consoleY - 0.032 * S, consoleFrontZ + 0.004 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.lcdW * 0.92, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('cent_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(lcdX, consoleY - 0.044 * S, consoleFrontZ + 0.004 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 4. Side cooling vents + asymmetric side tube prep holster (+X)
  const sideVentGeo = makeRecessedPanel(0.018 * S, 0.072 * S, 0.18 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const sideVentL = makeMesh('cent_side_vent_l', sideVentGeo, matTrim);
  sideVentL.position.set(L.bodyW * 0.5 - 0.002 * S, L.bodyBotY + L.bodyH * 0.44, -0.06 * S);
  animGroup.add(sideVentL);
  sideVentGeo.dispose();

  const sideVentRGeo = makeRecessedPanel(0.018 * S, 0.072 * S, 0.18 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
  const sideVentR = makeMesh('cent_side_vent_r', sideVentRGeo, matTrim);
  sideVentR.position.set(-L.bodyW * 0.5 + 0.002 * S, L.bodyBotY + L.bodyH * 0.44, -0.06 * S);
  animGroup.add(sideVentR);
  sideVentRGeo.dispose();

  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.082 * S, 0.008 * S, 1, 2.6));
  const holsterMesh = markNamedPart(makeMesh('cent_side_holster', holsterGeo, matTrim));
  holsterMesh.position.set(L.bodyW * 0.5 + 0.010 * S, L.bodyBotY + L.bodyH * 0.52, 0.12 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const standbyTubeGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0.004 * S], [0.009 * S, 0.056 * S], [0.011 * S, 0.060 * S], [0, 0.060 * S]
  ], 10);
  for (const [ti, tzOff, cMat] of [[1, -0.018 * S, matCapA], [2, 0.018 * S, matCapB]]) {
    const stTube = makeMesh(`cent_standby_tube_${ti}`, standbyTubeGeo, matTubeGlass, false);
    stTube.position.set(L.bodyW * 0.5 + 0.016 * S, L.bodyBotY + L.bodyH * 0.50, 0.12 * S + tzOff);
    const stCap = makeMesh(`cent_standby_cap_${ti}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5), cMat);
    stCap.position.set(L.bodyW * 0.5 + 0.016 * S, L.bodyBotY + L.bodyH * 0.50 + 0.063 * S, 0.12 * S + tzOff);
    animGroup.add(stTube, stCap);
  }
  standbyTubeGeo.dispose();

  // 5. Rear service panel: exhaust louvers, IEC power inlet, rocker switch & spec nameplate
  const rearExhaustGeo = makeRecessedPanel(L.bodyW * 0.36, 0.105 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearExhaust = markNamedPart(makeMesh('cent_rear_exhaust', rearExhaustGeo, matTrim));
  rearExhaust.position.set(-L.bodyW * 0.22, L.bodyBotY + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(rearExhaust);
  rearExhaustGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.28, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cent_rear_louver_${li + 1}`, louverGeo, matRubber);
    louver.position.set(-L.bodyW * 0.22, L.bodyBotY + L.bodyH * (0.35 + li * 0.085), -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerInletGeo = makeRecessedPanel(0.066 * S, 0.044 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const powerInlet = makeMesh('cent_rear_power_inlet', powerInletGeo, matRubber);
  powerInlet.position.set(L.bodyW * 0.24, L.bodyBotY + 0.056 * S, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(powerInlet);
  powerInletGeo.dispose();

  const powerSwitch = makeMesh('cent_rear_power_switch', makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.6), matBtnStop);
  powerSwitch.position.set(L.bodyW * 0.36, L.bodyBotY + 0.056 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(powerSwitch);

  const rearPlateHostGeo = makeRoundedBox(0.115 * S, 0.058 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  const rearPlateHost = makeMesh('cent_rear_plate_host', rearPlateHostGeo, matTrim);
  rearPlateHost.position.set(L.bodyW * 0.24, L.bodyBotY + L.bodyH * 0.64, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPlateHost);
  rearPlateHostGeo.dispose();

  mountSurfaceDecal('cent_rear_spec_decal', rearPlateHost, matRearPlate, [0.108 * S, 0.052 * S], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear hinge knuckles bridging chassis to lid_pivot
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const kn = makeMesh(`cent_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    kn.position.set(sgn * L.bodyW * 0.30, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 6. Internal spinning angled rotor & sample tubes (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.chamberZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 90, spinAxis: 'y' }
  }));

  const spindleGeo = makeLatheProfile([
    [0, -0.056 * S], [0.022 * S, -0.056 * S], [0.022 * S, 0.010 * S],
    [0.016 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const spindleMesh = makeMesh('cent_rotor_spindle', spindleGeo, matSteel);
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  const rotorHeadGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rRotor * 0.96, -0.018 * S], [L.rRotor, -0.004 * S],
    [L.rRotor * 0.88, 0.034 * S], [L.rHub, 0.046 * S], [0, 0.046 * S]
  ], 24);
  const rotorHead = markNamedPart(makeMesh('cent_rotor_head', rotorHeadGeo, matRotor));
  rotorPivot.add(rotorHead);
  rotorHeadGeo.dispose();

  const lockNutGeo = makeLatheProfile([
    [0, 0.042 * S], [L.rHub * 0.72, 0.042 * S], [L.rHub * 0.64, 0.066 * S],
    [L.rHub * 0.45, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const lockNut = markNamedPart(makeMesh('cent_rotor_lock_nut', lockNutGeo, matSteel));
  rotorPivot.add(lockNut);
  lockNutGeo.dispose();

  const wellCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rTube * 1.45, -0.012 * S], [L.rTube * 1.45, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const tubeBodyGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rTube * 0.62, -0.020 * S], [L.rTube, 0.028 * S],
    [L.rTube * 1.15, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const liquidGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rTube * 0.52, -0.017 * S], [L.rTube * 0.80, 0.008 * S], [0, 0.008 * S]
  ], 10);
  const capGeo = makeLatheProfile([
    [0, 0.030 * S], [L.rTube * 1.24, 0.030 * S], [L.rTube * 1.24, 0.040 * S],
    [L.rTube * 0.95, 0.043 * S], [0, 0.043 * S]
  ], 10);

  const wellRadius = L.rRotor * 0.64;
  for (let i = 0; i < L.tubeSlots; i++) {
    const ang = (i / L.tubeSlots) * Math.PI * 2;
    const tx = Math.cos(ang) * wellRadius;
    const tz = Math.sin(ang) * wellRadius;
    const tubeHolder = makeGroup(`cent_tube_holder_${i + 1}`);
    tubeHolder.position.set(tx, 0.022 * S, tz);
    tubeHolder.rotation.y = -ang;
    tubeHolder.rotation.z = -0.52;

    const wellMesh = makeMesh(`cent_rotor_well_${i + 1}`, wellCollarGeo, matSteel);
    const tubeMesh = makeMesh(`cent_sample_tube_${i + 1}`, tubeBodyGeo, matTubeGlass, false);
    const liqMesh = makeMesh(`cent_sample_liquid_${i + 1}`, liquidGeo, matLiquid, false);
    const capMesh = makeMesh(`cent_sample_cap_${i + 1}`, capGeo, i % 2 === 0 ? matCapA : matCapB);
    tubeHolder.add(wellMesh, tubeMesh, liqMesh, capMesh);
    rotorPivot.add(tubeHolder);
  }
  wellCollarGeo.dispose(); tubeBodyGeo.dispose(); liquidGeo.dispose(); capGeo.dispose();

  // 7. Hinged domed lid with clear polycarbonate inspection window (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Stepped lid frame with central circular viewport aperture via makeBeveledExtrude hole
  const lidHalfW = L.bodyW * 0.495;
  const lidHalfD = L.bodyD * 0.495;
  const lidOuterPts = [
    [-lidHalfW, -lidHalfD], [lidHalfW, -lidHalfD],
    [lidHalfW, lidHalfD], [-lidHalfW, lidHalfD]
  ];
  const holePts = [];
  const holeSegs = 20;
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rWindow, Math.sin(a) * L.rWindow + L.chamberZ]);
  }
  const lidFrameGeo = makeBeveledExtrude(lidOuterPts, L.lidThick, 0.014 * S, {
    axis: 'y', cornerRadius: 0.034 * S, bevelSegments: 2, holes: [holePts]
  });
  const lidFrameMesh = markNamedPart(makeMesh('cent_lid_shell', lidFrameGeo, matBody));
  lidFrameMesh.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrameMesh);
  lidFrameGeo.dispose();

  const winBezelMesh = makeMesh('cent_lid_window_bezel', new THREE.TorusGeometry(L.rWindow + 0.004 * S, 0.011 * S, 8, 24), matTrim);
  winBezelMesh.rotation.x = Math.PI * 0.5;
  winBezelMesh.position.set(0, L.lidThick - 0.002 * S, lidCenterZ + L.chamberZ);
  lidOffset.add(winBezelMesh);

  const winGlassGeo = makeLatheProfile([
    [0, 0], [L.rWindow + 0.004 * S, 0], [L.rWindow + 0.004 * S, 0.008 * S],
    [L.rWindow * 0.65, 0.016 * S], [0, 0.019 * S]
  ], 20);
  const winGlassMesh = markNamedPart(makeMesh('cent_lid_window_glass', winGlassGeo, matGlass, false));
  winGlassMesh.position.set(0, L.lidThick - 0.008 * S, lidCenterZ + L.chamberZ);
  lidOffset.add(winGlassMesh);
  winGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('cent_lid_latch', latchGeo, matSteel));
  latchMesh.position.set(0, L.lidThick * 0.42, lidCenterZ + lidHalfD + 0.008 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const lidAccentGeo = makeRoundedBox(L.bodyW * 0.34, 0.007 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  const lidAccent = makeMesh('cent_lid_front_trim', lidAccentGeo, matRotor);
  lidAccent.position.set(0, L.lidThick + 0.003 * S, lidCenterZ + lidHalfD - 0.036 * S);
  lidOffset.add(lidAccent);
  lidAccentGeo.dispose();

  // 8. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.rotorY + 0.045 * S, L.chamberZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.018 * S, lidCenterZ + L.chamberZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rotorPivot, [wellRadius, 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', rotorPivot, [-wellRadius, 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_centrifuge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_centrifuge_lid',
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