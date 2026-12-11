// Asset: black_box_flight_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'black_box_flight_recorder',
  name: 'Black Box Flight Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['aviation', 'flight_recorder', 'black_box', 'industrial', 'retro_tech', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside armored chassis cavity above the crash-survivable memory core',
    top_stack: 'Top center of closed armored lid for stacking manuals, beacons, or diagnostic tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'intl_orange',
      options: ['intl_orange', 'marine_yellow', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasLocatorBeacon: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'International Orange FDR',
      values: { colorway: 'intl_orange', accentColor: '', boxWidth: 0.68, hasLocatorBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Recorder',
      values: { colorway: 'tactical_slate', accentColor: '', boxWidth: 0.54, hasLocatorBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Open Wide-Body FDR',
      values: { colorway: 'intl_orange', accentColor: '', boxWidth: 0.86, hasLocatorBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Diagnostic',
      values: { colorway: 'marine_yellow', accentColor: '#00E5FF', boxWidth: 0.72, hasLocatorBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bench Inspection Unit',
      values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', boxWidth: 0.78, hasLocatorBeacon: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'emergency_beacon_transponder',
    'avionics_test_oscilloscope',
    'cockpit_voice_cassette',
    'rugged_flight_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['intl_orange', 'marine_yellow', 'tactical_slate'], 'intl_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.54, 0.86, 0.68);
  const hasLocatorBeacon = options.hasLocatorBeacon !== undefined ? Boolean(options.hasLocatorBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLocatorBeacon, openAmount, nightMode, scale: scaleVal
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
    intl_orange:    { body: '#E85418', rubber: '#262B33', steel: '#B8C4D0', iron: '#3A414C', brass: '#D4A24C', stripe: '#F2F6FA', led: '#00E5FF' },
    marine_yellow:  { body: '#E5A91E', rubber: '#222830', steel: '#BCC8D4', iron: '#363E48', brass: '#C89844', stripe: '#F4F7FA', led: '#3FB950' },
    tactical_slate: { body: '#4B5563', rubber: '#1F242B', steel: '#AEB9C5', iron: '#2F353F', brass: '#D4A24C', stripe: '#E85418', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.intl_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = boxWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.42 * S;
  const wallT = 0.044 * S;
  const cavityD = bodyH * 0.70;
  const footH = 0.032 * S;
  const gasketH = 0.008 * S;
  const lidH = 0.095 * S;
  const lidW = bodyW + 0.018 * S;
  const lidD = bodyD + 0.018 * S;
  const lidHingeY = footH + bodyH + gasketH;
  const lidHingeZ = -bodyD * 0.5;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const cavityFloorY = footH + bodyH - cavityD;
  const rCsmu = 0.064 * S;
  const rUlb = 0.028 * S;
  const rPort = 0.042 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, wallT, cavityD, footH, gasketH,
    lidH, lidW, lidD, lidHingeY, lidHingeZ, innerW, innerD,
    cavityFloorY, rCsmu, rUlb, rPort, hasLocatorBeacon
  });

  const smoothVal = Math.max(2.35, roleProfile.smoothness || 2.5);
  const matBody = makeMat('mat_fdr_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_fdr_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_fdr_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_fdr_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_fdr_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStripe = makeMat('mat_fdr_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.30, metalness: 0.08
  });
  const matPcb = makeMat('mat_fdr_pcb', 'secondary_trim', {
    color: '#1E5C3A', roughness: 0.54, metalness: 0.12
  });
  const matLed = makeMat('mat_fdr_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_fdr_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  const matDiagDecal = makeCanvasDecal('mat_fdr_diag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h * 0.58);
    ctx2d.lineTo(54, h * 0.58);
    ctx2d.lineTo(72, h * 0.28);
    ctx2d.lineTo(94, h * 0.78);
    ctx2d.lineTo(116, h * 0.42);
    ctx2d.lineTo(148, h * 0.58);
    ctx2d.lineTo(w - 16, h * 0.58);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CSMU LOCKED · OK', w * 0.5, 32, w - 24);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.05,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.intl_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fdr_body) matByName.mat_fdr_body.color.set(p.body);
    if (matByName.mat_fdr_rubber) matByName.mat_fdr_rubber.color.set(p.rubber);
    if (matByName.mat_fdr_steel) matByName.mat_fdr_steel.color.set(p.steel);
    if (matByName.mat_fdr_iron) matByName.mat_fdr_iron.color.set(p.iron);
    if (matByName.mat_fdr_brass) matByName.mat_fdr_brass.color.set(p.brass);
    if (matByName.mat_fdr_stripe) matByName.mat_fdr_stripe.color.set(p.stripe);
    if (matByName.mat_fdr_led) {
      matByName.mat_fdr_led.color.set(lHex);
      setDayEmissive(matByName.mat_fdr_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fdr_led, lHex, 1.45);
    }
    if (matByName.mat_fdr_diag_decal) {
      setDayEmissive(matByName.mat_fdr_diag_decal, lHex, 0.15);
      setNightEmissive(matByName.mat_fdr_diag_decal, lHex, 0.95);
    }
  });

  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('recorder_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.bodyW - 0.012 * S, L.gasketH + 0.004 * S, L.bodyD - 0.012 * S, 0.026 * S, L.gasketH + 0.002 * S, 0.002 * S, { upAxis: '+y' });
  const gasketMesh = makeMesh('recorder_seal_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.footH + L.bodyH + L.gasketH * 0.5, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH - 0.020 * S, 0.048 * S, 0.010 * S, 1, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.footH + L.bodyH * 0.80, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }

    const stripeGeo = makeRoundedBox(0.012 * S, 0.048 * S, L.bodyD * 0.62, 0.003 * S, 1, 2.6);
    const stripe = makeMesh(`side_reflective_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matStripe);
    stripe.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.72, 0);
    animGroup.add(stripe);
    stripeGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.088 * S, 0.115 * S, 0.004 * S, 1, smoothVal));
    const sidePlate = makeMesh(`side_ring_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
    sidePlate.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.36, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const ringMesh = makeMesh(`side_tiedown_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14), matSteel);
    ringMesh.rotation.y = Math.PI * 0.5;
    ringMesh.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.footH + L.bodyH * 0.36, 0);
    animGroup.add(ringMesh);
  }
  footGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  const pcbGeo = makeRoundedBox(L.innerW * 0.88, 0.018 * S, L.innerD * 0.84, 0.004 * S, 1, 2.8);
  const pcbMesh = markNamedPart(makeMesh('interior_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const csmuHalfL = L.innerW * 0.24;
  const csmuGeo = makeLatheProfile([
    [0, -csmuHalfL],
    [L.rCsmu * 0.86, -csmuHalfL],
    [L.rCsmu, -csmuHalfL + 0.014 * S],
    [L.rCsmu, csmuHalfL - 0.014 * S],
    [L.rCsmu * 0.86, csmuHalfL],
    [0, csmuHalfL]
  ], 18);
  const csmuMesh = markNamedPart(makeMesh('csmu_memory_core', csmuGeo, matSteel));
  csmuMesh.rotation.z = Math.PI * 0.5;
  csmuMesh.position.set(-L.innerW * 0.16, L.cavityFloorY + 0.022 * S + L.rCsmu, 0);
  animGroup.add(csmuMesh);
  csmuGeo.dispose();

  const csmuStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rCsmu * 2.08, L.rCsmu * 2.16, 0.006 * S, 1, 2.8));
  for (const [si, sxOff] of [[1, -csmuHalfL * 0.55], [2, csmuHalfL * 0.55]]) {
    const strap = makeMesh(`csmu_clamp_${si}`, csmuStrapGeo, matIron);
    strap.position.set(-L.innerW * 0.16 + sxOff, L.cavityFloorY + 0.022 * S + L.rCsmu, 0);
    animGroup.add(strap);
  }
  csmuStrapGeo.dispose();

  const diagBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.34, 0.095 * S, L.innerD * 0.64, 0.008 * S, 1, smoothVal));
  const diagBlock = markNamedPart(makeMesh('interior_telemetry_module', diagBlockGeo, matIron));
  diagBlock.position.set(L.innerW * 0.24, L.cavityFloorY + 0.068 * S, 0);
  animGroup.add(diagBlock);
  diagBlockGeo.dispose();

  mountSurfaceDecal('interior_diag_screen', diagBlock, matDiagDecal, [L.innerW * 0.28, L.innerD * 0.44], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.005 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const latchCatch = makeMesh(`front_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matIron);
    latchCatch.position.set(sx * (L.bodyW * 0.28), L.footH + L.bodyH - 0.036 * S, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(latchCatch);
  }
  catchGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rPort, 0],
    [L.rPort, 0.014 * S],
    [L.rPort * 0.78, 0.018 * S],
    [L.rPort * 0.78, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const portFlange = markNamedPart(makeMesh('avionics_data_port', portFlangeGeo, matSteel));
  portFlange.rotation.x = Math.PI * 0.5;
  const portX = L.hasLocatorBeacon ? L.bodyW * 0.24 : 0;
  const portY = L.footH + L.bodyH * 0.34;
  portFlange.position.set(portX, portY, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(portFlange);
  portFlangeGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.016 * S, 6);
  for (const [pi, px, py] of [[1, 0, 0], [2, -0.014, 0.012], [3, 0.014, 0.012], [4, -0.014, -0.012], [5, 0.014, -0.012]]) {
    const pin = makeMesh(`avionics_pin_${pi}`, pinGeo, matBrass);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(portX + px * S, portY + py * S, L.bodyD * 0.5 + 0.024 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.014 * S, 10);
  const ledDomeGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const ledLensGeo = new THREE.SphereGeometry(0.0125 * S, 10, 8);
  for (const [li, lxOff] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const bezel = makeMesh(`status_led_bezel_${li}`, ledBezelGeo, matIron);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(portX + lxOff, portY + 0.068 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(bezel);

    const ledMesh = makeMesh(`status_led_${li}`, ledDomeGeo, matLed, false);
    ledMesh.position.set(portX + lxOff, portY + 0.068 * S, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(ledMesh);

    const lens = makeMesh(`status_led_lens_${li}`, ledLensGeo, matGlass, false);
    lens.position.set(portX + lxOff, portY + 0.068 * S, L.bodyD * 0.5 + 0.011 * S);
    animGroup.add(lens);
  }
  ledBezelGeo.dispose(); ledDomeGeo.dispose(); ledLensGeo.dispose();

  if (L.hasLocatorBeacon) {
    const ulbHalfL = Math.min(0.115 * S, L.bodyW * 0.19);
    const ulbX = -L.bodyW * 0.14;
    const ulbY = L.footH + L.bodyH * 0.36;
    const ulbZ = L.bodyD * 0.5 + L.rUlb + 0.014 * S;

    const ulbGeo = makeLatheProfile([
      [0, -ulbHalfL],
      [L.rUlb * 0.85, -ulbHalfL],
      [L.rUlb, -ulbHalfL + 0.010 * S],
      [L.rUlb, ulbHalfL - 0.018 * S],
      [L.rUlb * 0.72, ulbHalfL - 0.008 * S],
      [L.rUlb * 0.72, ulbHalfL],
      [0, ulbHalfL]
    ], 16);
    const ulbMesh = markNamedPart(makeMesh('underwater_locator_beacon', ulbGeo, matSteel));
    ulbMesh.rotation.z = -Math.PI * 0.5;
    ulbMesh.position.set(ulbX, ulbY, ulbZ);
    animGroup.add(ulbMesh);
    ulbGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.rUlb * 2.35, L.rUlb * 2.25 + 0.022 * S, 0.005 * S, 1, smoothVal));
    for (const [ci, cxOff] of [[1, -ulbHalfL * 0.56], [2, ulbHalfL * 0.56]]) {
      const clampBracket = makeMesh(`ulb_mount_clamp_${ci}`, clampGeo, matIron);
      clampBracket.position.set(ulbX + cxOff, ulbY, L.bodyD * 0.5 + L.rUlb * 0.72);
      animGroup.add(clampBracket);
    }
    clampGeo.dispose();

    const pingerRing = makeMesh('ulb_beacon_ring', new THREE.TorusGeometry(L.rUlb * 0.84, 0.0055 * S, 8, 16), matLed, false);
    pingerRing.rotation.y = Math.PI * 0.5;
    pingerRing.position.set(ulbX + ulbHalfL - 0.014 * S, ulbY, ulbZ);
    animGroup.add(pingerRing);
  }

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH * 0.44, 0.026 * S, 0.004 * S, 1, smoothVal));
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 3}`, rearFinGeo, matIron);
    fin.position.set(fi * 0.048 * S, L.footH + L.bodyH * 0.34, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  for (const sx of [-1, 1]) {
    const hingeKnuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(sx * (L.bodyW * 0.28), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hingeKnuckle);
  }
  hingeKnuckleGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_fdr_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(10, 8, w - 20, 10);
    ctx2d.fillRect(10, h - 18, w - 20, 10);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLIGHT RECORDER', w * 0.5, h * 0.56, w - 36);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DO NOT OPEN · CRASH SURVIVABLE', w * 0.5, h * 0.80, w - 36);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('front_stencil_decal', baseMesh, matFrontStencil, [L.bodyW * 0.66, 0.078 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_fdr_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TSO-C124B · FDR-9000', w * 0.5, 44, w - 28);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('1100C / 60 MIN · 6000M', w * 0.5, 84, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('SN: OP3D-0428-AV', w * 0.5, 112, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearPlate, [L.bodyW * 0.42, 0.082 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.036 * S, L.lidH * 0.52, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('recorder_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.lidH + 0.014 * S, L.lidD + 0.014 * S, 0.007 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_armor_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
    rib.position.set(sx * (L.lidW * 0.36), L.lidH * 0.5 + 0.004 * S, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.032 * S, 0.006 * S, 1, smoothVal));
  const handleZ = L.bodyD * 0.24;
  for (const sx of [-1, 1]) {
    const post = makeMesh(`lid_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matIron);
    post.position.set(sx * (L.bodyW * 0.18), L.lidH + 0.022 * S, handleZ);
    lidOffset.add(post);
  }
  handlePostGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.40, 0.026 * S, 0.030 * S, 0.010 * S, 2, smoothVal));
  const handleBar = markNamedPart(makeMesh('lid_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, L.lidH + 0.048 * S, handleZ);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`lid_front_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
    latch.position.set(sx * (L.bodyW * 0.28), -0.014 * S, L.bodyD + 0.014 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_fdr_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(14, 14, w - 28, 16);
    ctx2d.fillRect(14, h - 30, w - 28, 16);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLIGHT RECORDER', w * 0.5, h * 0.48, w - 44);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('DO NOT OPEN', w * 0.5, h * 0.74, w - 44);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('lid_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.56, L.lidD * 0.42], {
    face: '+y',
    offsetUV: [0, -L.lidD * 0.20],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.bodyD * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_flight_recorder_body',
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