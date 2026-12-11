// Asset: impulse_heat_sealer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop Impulse Heat Sealer with hinged sealing arm, temperature dial, glowing element & optional film-roll cutter.
// Rig: hinge_mechanism (lid_pivot + optional prismatic cutter_pivot) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'impulse_heat_sealer',
  name: 'Impulse Heat Sealer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'hinged_press_arm', 'heat_indicator', 'customizable_colorway'],
  sceneTags: ['heat_sealer', 'packaging', 'workshop', 'retro_tech', 'appliance', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of PTFE sealing bed for poly bags, pouches, or heat-seal VFX',
    top_stack: 'Top center of the hinged sealing arm for small stickers, gauges, or light props',
    slot_1: 'Front bag-guide apron for staging unsealed pouches or small workpieces'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_shop',
      options: ['cobalt_shop', 'safety_amber', 'clinic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sealerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.48,
      max: 0.90,
      step: 0.06
    },
    hasCutterAndRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Workshop Sealer',
      values: { colorway: 'cobalt_shop', accentColor: '', sealerWidth: 0.66, hasCutterAndRoll: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Sealer',
      values: { colorway: 'clinic_white', accentColor: '', sealerWidth: 0.48, hasCutterAndRoll: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Industrial Roll Sealer',
      values: { colorway: 'safety_amber', accentColor: '', sealerWidth: 0.90, hasCutterAndRoll: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Heating Cycle',
      values: { colorway: 'cobalt_shop', accentColor: '#FF5722', sealerWidth: 0.72, hasCutterAndRoll: true, openAmount: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Heavy Sealer',
      values: { colorway: 'safety_amber', accentColor: '#00E5FF', sealerWidth: 0.84, hasCutterAndRoll: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'poly_packaging_pouch_stack',
    'benchtop_label_dispenser',
    'industrial_tape_gun',
    'workshop_shipping_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_shop', 'safety_amber', 'clinic_white'], 'cobalt_shop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sealerWidth = clamp(options.sealerWidth, 0.48, 0.90, 0.66);
  const hasCutterAndRoll = options.hasCutterAndRoll !== undefined ? Boolean(options.hasCutterAndRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sealerWidth, hasCutterAndRoll, openAmount, nightMode, scale: scaleVal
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
    cobalt_shop:  { body: '#2B5B9E', trim: '#2D343E', pad: '#9E382E', ptfe: '#DFC9A4', steel: '#B8C4D0', brass: '#D4A24C', led: '#FF3B30', heater: '#FF7A29', cutter: '#E6532E' },
    safety_amber: { body: '#D98E2B', trim: '#2A2E35', pad: '#3C424C', ptfe: '#E3CFA8', steel: '#C2CCD6', brass: '#C9963B', led: '#FF3B30', heater: '#FF9E2C', cutter: '#C93B4B' },
    clinic_white: { body: '#DDE4EC', trim: '#46505E', pad: '#367588', ptfe: '#E8D9B8', steel: '#C8D2DC', brass: '#D4A24C', led: '#00E5FF', heater: '#FF6B35', cutter: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_shop;
  const ledHex = resolveHex(accentColor, pal.led);
  const heaterHex = resolveHex(accentColor, pal.heater);

  const S = scaleVal;
  const baseW = sealerWidth * S;
  const baseH = 0.145 * S;
  const baseD = 0.28 * S;
  const footH = 0.024 * S;
  const deckY = footH + baseH;
  const stripW = baseW - 0.11 * S;
  const stripZ = 0.052 * S;
  const hingeY = deckY + 0.016 * S;
  const hingeZ = -baseD * 0.36;
  const armW = baseW - 0.06 * S;
  const armH = 0.056 * S;
  const armD = baseD * 0.80;
  const armCenterZ = armD * 0.5 - 0.016 * S;
  const cutterTravel = stripW * 0.42;
  const rollZ = -baseD * 0.5 - 0.135 * S;
  const rollY = footH + baseH * 0.58;
  const rRoll = 0.062 * S;
  const rSpindle = 0.014 * S;
  const rDial = 0.026 * S;
  const rLed = 0.011 * S;
  const rHandle = 0.016 * S;
  const rPin = 0.010 * S;
  const rBolt = 0.008 * S;
  const rCord = 0.009 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckY, stripW, stripZ,
    hingeY, hingeZ, armW, armH, armD, armCenterZ, cutterTravel,
    rollZ, rollY, rRoll, rSpindle, rDial, rLed, rHandle, rPin, rBolt, rCord
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const matBody = makeMat('mat_sealer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.38,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sealer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_sealer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sealer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_sealer_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matPtfe = makeMat('mat_sealer_ptfe', 'secondary_trim', {
    color: pal.ptfe, roughness: 0.52, metalness: 0.04
  });
  const matCutter = makeMat('mat_sealer_cutter', 'cloth_accent', {
    color: pal.cutter, roughness: 0.40, metalness: 0.08
  });
  const matFilm = makeMat('mat_sealer_film', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_sealer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matHeater = makeMat('mat_sealer_heater', 'emissive_core', {
    color: heaterHex, roughness: 0.28, metalness: 0.35,
    emissive: heaterHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: heaterHex, dayEmissiveIntensity: 0.12,
    nightEmissive: heaterHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_shop;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextHeater = rHex(applied.accentColor, p.heater);
    if (matByName.mat_sealer_body) matByName.mat_sealer_body.color.set(p.body);
    if (matByName.mat_sealer_trim) matByName.mat_sealer_trim.color.set(p.trim);
    if (matByName.mat_sealer_pad) matByName.mat_sealer_pad.color.set(p.pad);
    if (matByName.mat_sealer_ptfe) matByName.mat_sealer_ptfe.color.set(p.ptfe);
    if (matByName.mat_sealer_cutter) matByName.mat_sealer_cutter.color.set(p.cutter);
    if (matByName.mat_sealer_led) {
      matByName.mat_sealer_led.color.set(nextLed);
      setDayEmissive(matByName.mat_sealer_led, nextLed, 0.35);
      setNightEmissive(matByName.mat_sealer_led, nextLed, 1.65);
    }
    if (matByName.mat_sealer_heater) {
      matByName.mat_sealer_heater.color.set(nextHeater);
      setDayEmissive(matByName.mat_sealer_heater, nextHeater, 0.12);
      setNightEmissive(matByName.mat_sealer_heater, nextHeater, 1.45);
    }
  });

  // 1. Primary Base Chassis & Anti-Slip Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.94, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('sealer_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.35],
    [0.020 * S, L.footH], [0.018 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sealer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front bag-guide beveled apron
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stripW + 0.03 * S, 0.018 * S, 0.048 * S, 0.005 * S, 2, 2.4));
  const apronMesh = markNamedPart(makeMesh('front_bag_guide_lip', apronGeo, matSteel));
  apronMesh.position.set(0, L.deckY - 0.014 * S, L.baseD * 0.5 + 0.010 * S);
  apronMesh.rotation.x = 0.24;
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // 2. Front Recessed Control Panel (Dial + Status LED + Rocker Switch + Nameplate)
  const ctrlW = Math.min(L.baseW * 0.44, 0.26 * S);
  const ctrlH = L.baseH * 0.62;
  const ctrlD = 0.024 * S;
  const ctrlX = -L.baseW * 0.21;
  const ctrlY = L.footH + L.baseH * 0.48;
  const ctrlZ = L.baseD * 0.5 + 0.004 * S;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.012 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('front_control_panel', ctrlGeo, matTrim));
  ctrlPanel.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  // Heat Timer Rotary Dial
  const dialX = ctrlX - ctrlW * 0.20;
  const dialBaseGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.12, 0.010 * S], [0, 0.010 * S]
  ], 20);
  const dialBase = makeMesh('timer_dial_bezel', dialBaseGeo, matSteel);
  dialBase.rotation.x = Math.PI * 0.5;
  dialBase.position.set(dialX, ctrlY, ctrlZ + 0.002 * S);
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.86, 0], [L.rDial * 0.82, 0.022 * S],
    [L.rDial * 0.68, 0.028 * S], [0, 0.028 * S]
  ], 18);
  const dialKnob = markNamedPart(makeMesh('timer_dial_knob', dialKnobGeo, matTrim));
  dialKnob.rotation.x = Math.PI * 0.5;
  dialKnob.position.set(dialX, ctrlY, ctrlZ + 0.008 * S);
  animGroup.add(dialKnob);
  dialKnobGeo.dispose();

  const dialPtrGeo = makeRoundedBox(0.006 * S, L.rDial * 0.95, 0.009 * S, 0.002 * S, 1, 2.4);
  const dialPtr = makeMesh('timer_dial_pointer', dialPtrGeo, matBrass);
  dialPtr.position.set(dialX, ctrlY + L.rDial * 0.14, ctrlZ + 0.036 * S);
  dialPtr.rotation.z = -0.45;
  animGroup.add(dialPtr);
  dialPtrGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_timer_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EDF3';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1  3  5  8', w * 0.5, h * 0.24, w * 0.72);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('timer_dial_scale', dialKnob, matDialDecal, [L.rDial * 1.24, L.rDial * 1.24], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Status Indicator LED
  const ledX = ctrlX + ctrlW * 0.10;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.32, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(ledX, ctrlY + 0.004 * S, ctrlZ + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 14, 10);
  const ledLens = markNamedPart(makeMesh('status_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 1, 0.75);
  ledLens.position.set(ledX, ctrlY + 0.004 * S, ctrlZ + 0.013 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Power Rocker Switch
  const swX = ctrlX + ctrlW * 0.32;
  const swHousingGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const swHousing = makeMesh('power_switch_housing', swHousingGeo, matSteel);
  swHousing.position.set(swX, ctrlY, ctrlZ + 0.004 * S);
  animGroup.add(swHousing);
  swHousingGeo.dispose();

  const swRockerGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const swRocker = markNamedPart(makeMesh('power_switch_rocker', swRockerGeo, matCutter));
  swRocker.position.set(swX, ctrlY, ctrlZ + 0.012 * S);
  swRocker.rotation.x = -0.26;
  animGroup.add(swRocker);
  swRockerGeo.dispose();

  // Front Nameplate & Hot Caution Decal
  const matFrontDecal = makeCanvasDecal('mat_sealer_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5C43D';
    ctx2d.beginPath();
    ctx2d.moveTo(64, 24);
    ctx2d.lineTo(106, 98);
    ctx2d.lineTo(22, 98);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E252E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 64, 72, 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('IMPULSE SEALER', 124, 48, w - 144);
    ctx2d.fillStyle = '#F5C43D';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CAUTION: HOT SURFACE · 300W', 124, 88, w - 144);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('sealer_front_nameplate', baseMesh, matFrontDecal, [Math.min(L.baseW * 0.42, 0.28 * S), 0.068 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.22, -0.004 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Sealing Deck, PTFE Strip, Heating Wire & Spring Clamps
  const ptfeGeo = makeRoundedBox(L.stripW, 0.012 * S, 0.056 * S, 0.003 * S, 1, 2.6);
  const ptfeStrip = markNamedPart(makeMesh('ptfe_sealing_strip', ptfeGeo, matPtfe));
  ptfeStrip.position.set(0, L.deckY + 0.002 * S, L.stripZ);
  animGroup.add(ptfeStrip);
  ptfeGeo.dispose();

  const wireGeo = makeRoundedBox(L.stripW - 0.024 * S, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
  const heaterWire = markNamedPart(makeMesh('heating_element_wire', wireGeo, matHeater, false));
  heaterWire.position.set(0, L.deckY + 0.009 * S, L.stripZ);
  animGroup.add(heaterWire);
  wireGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.072 * S, 0.004 * S, 1, 2.8));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.010 * S], [L.rBolt * 0.9, 0.014 * S], [0, 0.014 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clampMesh = makeMesh(`strip_clamp_${tag}`, clampGeo, matSteel);
    clampMesh.position.set(sx * (L.stripW * 0.5 + 0.012 * S), L.deckY + 0.006 * S, L.stripZ);
    animGroup.add(clampMesh);

    const boltMesh = makeMesh(`strip_clamp_bolt_${tag}`, boltGeo, matBrass);
    boltMesh.position.set(sx * (L.stripW * 0.5 + 0.012 * S), L.deckY + 0.015 * S, L.stripZ);
    animGroup.add(boltMesh);
  }
  clampGeo.dispose();
  boltGeo.dispose();

  // 4. Rear Cooling Vents, Power Inlet & Coiled Cord Stub (Back-3/4 Polish + Asymmetry)
  const ventW = L.baseW * 0.42;
  const ventH = L.baseH * 0.54;
  const ventGeo = makeRecessedPanel(ventW, ventH, 0.020 * S, 0.010 * S, 0.010 * S, 0.003 * S, { face: '-z' });
  const ventPanel = markNamedPart(makeMesh('rear_vent_panel', ventGeo, matTrim));
  ventPanel.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(ventPanel);
  ventGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.026 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (const [si, sy] of [[1, -0.020 * S], [2, 0], [3, 0.020 * S]]) {
    const slat = makeMesh(`rear_vent_slat_${si}`, slatGeo, matSteel);
    slat.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.48 + sy, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear IEC power inlet & rubber cord boot on +X rear corner
  const inletX = L.baseW * 0.30;
  const inletY = L.footH + L.baseH * 0.42;
  const inletGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const inletMesh = markNamedPart(makeMesh('rear_power_inlet', inletGeo, matTrim));
  inletMesh.position.set(inletX, inletY, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(inletMesh);
  inletGeo.dispose();

  const bootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const cordBoot = makeMesh('power_cord_strain', bootGeo, matTrim);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(inletX, inletY, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(cordBoot);
  bootGeo.dispose();

  const cordGeo = makeTaperedTube([
    [inletX, inletY, -L.baseD * 0.5 - 0.038 * S],
    [inletX + 0.028 * S, inletY - 0.018 * S, -L.baseD * 0.5 - 0.085 * S],
    [inletX + 0.072 * S, L.footH * 0.65, -L.baseD * 0.5 - 0.068 * S],
    [inletX + 0.095 * S, L.footH * 0.65, -L.baseD * 0.5 - 0.015 * S]
  ], L.rCord, { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const cordMesh = makeMesh('power_cord_stub', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Base Hinge Clevises & Axle Pin
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  const clevisOffX = L.armW * 0.36;
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`base_hinge_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matSteel);
    clevis.position.set(sx * clevisOffX, L.hingeY - 0.008 * S, L.hingeZ);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -clevisOffX - 0.032 * S], [L.rPin, -clevisOffX - 0.032 * S],
    [L.rPin, clevisOffX + 0.032 * S], [0, clevisOffX + 0.032 * S]
  ], 12);
  const hingePin = markNamedPart(makeMesh('hinge_axle_pin', pinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 5. Hinged Sealing Arm Assembly (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-58, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.90, taperAnchor: 'bottom'
  }));
  const armMesh = markNamedPart(makeMesh('sealer_arm_body', armGeo, matBody));
  armMesh.position.set(0, L.armH * 0.5 - 0.004 * S, L.armCenterZ);
  lidOffset.add(armMesh);
  armGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`arm_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * (clevisOffX - 0.038 * S), 0.002 * S, 0.004 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Underside Silicone Pressure Pad aligned over the PTFE strip
  const padLocalZ = L.stripZ - L.hingeZ;
  const padGeo = makeRoundedBox(L.stripW - 0.010 * S, 0.022 * S, 0.044 * S, 0.004 * S, 1, 2.5);
  const padMesh = markNamedPart(makeMesh('silicone_press_pad', padGeo, matPad));
  padMesh.position.set(0, -0.008 * S, padLocalZ);
  lidOffset.add(padMesh);
  padGeo.dispose();

  // Ergonomic Front Press Handle + Twin Support Struts
  const handleHalfW = Math.min(L.armW * 0.28, 0.14 * S);
  const handleZ = L.armD + 0.042 * S;
  const handleY = L.armH * 0.48;
  const handleGeo = makeLatheProfile([
    [0, -handleHalfW], [L.rHandle * 0.90, -handleHalfW],
    [L.rHandle, -handleHalfW * 0.72], [L.rHandle * 1.12, 0],
    [L.rHandle, handleHalfW * 0.72], [L.rHandle * 0.90, handleHalfW], [0, handleHalfW]
  ], 16);
  const handleMesh = markNamedPart(makeMesh('arm_press_handle', handleGeo, matTrim));
  handleMesh.rotation.z = Math.PI * 0.5;
  handleMesh.position.set(0, handleY, handleZ);
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `handle_arm_strut_${tag}`,
      [sx * handleHalfW * 0.82, L.armH * 0.42, L.armD - 0.022 * S],
      [sx * handleHalfW * 0.82, handleY, handleZ],
      [0.010 * S, 0.009 * S],
      matSteel,
      { embed: 0.014 * S, radialSeg: 10, parent: lidOffset }
    );
  }

  // Top Operating Instruction Decal on Press Arm
  const matTopDecal = makeCanvasDecal('mat_sealer_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS & HOLD UNTIL LED OFF', w * 0.5, h * 0.5, w - 36);
  }, { width: 512, height: 80, roughness: 0.36, metalness: 0.14 });
  mountSurfaceDecal('sealer_arm_top_label', armMesh, matTopDecal, [L.armW * 0.58, 0.044 * S], {
    face: '+y',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Optional Sliding Safety Cutter & Rear Film-Roll Dispenser (hasCutterAndRoll structure knob)
  if (hasCutterAndRoll) {
    const railZ = padLocalZ - 0.024 * S;
    const railY = L.armH + 0.004 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stripW, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.5));
    const railMesh = markNamedPart(makeMesh('safety_cutter_rail', railGeo, matSteel));
    railMesh.position.set(0, railY, railZ);
    lidOffset.add(railMesh);
    railGeo.dispose();

    const cutterPivot = markNamedPart(mountPivotAtLocal('cutter_pivot', lidOffset, [0, railY + 0.014 * S, railZ], {
      role: 'cutter_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-L.cutterTravel, L.cutterTravel] },
      defaultOpenRatio: 0.25
    }));
    const cutterOffset = makeOffsetGroup(cutterPivot, 'cutter_slide_offset', {
      rot: [0, 0, 0],
      pos: [L.cutterTravel * 0.35, 0, 0]
    });

    const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.038 * S, 0.007 * S, 2, 2.4));
    const knobMesh = makeMesh('cutter_slider_knob', knobGeo, matCutter);
    knobMesh.position.set(0, 0.010 * S, 0);
    cutterOffset.add(knobMesh);
    knobGeo.dispose();

    const guardGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.5);
    const guardMesh = makeMesh('cutter_blade_guard', guardGeo, matSteel);
    guardMesh.position.set(0, -0.006 * S, 0);
    cutterOffset.add(guardMesh);
    guardGeo.dispose();

    // Rear Film-Roll Dispenser Cradle (strictly behind hinge & below open-arm sweep)
    const cradleHalfW = L.baseW * 0.5 - 0.038 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.rollY + 0.014 * S, 0.165 * S, 0.006 * S, 1, 2.6));
    const rearFootGeo = makeRoundedBox(0.036 * S, L.footH, 0.056 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const brk = makeMesh(`roll_cradle_bracket_${tag}`, bracketGeo, matSteel);
      brk.position.set(sx * cradleHalfW, L.footH + (L.rollY + 0.014 * S) * 0.5 - 0.012 * S, -L.baseD * 0.5 - 0.068 * S);
      animGroup.add(brk);

      const rFoot = makeMesh(`roll_cradle_foot_${tag}`, rearFootGeo, matTrim);
      rFoot.position.set(sx * cradleHalfW, L.footH * 0.5, L.rollZ);
      animGroup.add(rFoot);
    }
    bracketGeo.dispose();
    rearFootGeo.dispose();

    const spindleLen = cradleHalfW * 2 + 0.044 * S;
    const spindleGeo = makeLatheProfile([
      [0, -spindleLen * 0.5], [L.rSpindle, -spindleLen * 0.5],
      [L.rSpindle, spindleLen * 0.5], [0, spindleLen * 0.5]
    ], 14);
    const spindleMesh = markNamedPart(makeMesh('film_roll_spindle', spindleGeo, matBrass));
    spindleMesh.rotation.z = Math.PI * 0.5;
    spindleMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const rollW = L.stripW - 0.02 * S;
    const coreGeo = makeLatheProfile([
      [0, -rollW * 0.5], [L.rRoll * 0.52, -rollW * 0.5],
      [L.rRoll * 0.52, rollW * 0.5], [0, rollW * 0.5]
    ], 18);
    const coreMesh = makeMesh('film_roll_core', coreGeo, matPtfe);
    coreMesh.rotation.z = Math.PI * 0.5;
    coreMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const wrapGeo = makeLatheProfile([
      [0, -rollW * 0.48], [L.rRoll, -rollW * 0.48],
      [L.rRoll, rollW * 0.48], [0, rollW * 0.48]
    ], 22);
    const wrapMesh = markNamedPart(makeMesh('film_roll_wrap', wrapGeo, matFilm, false));
    wrapMesh.rotation.z = Math.PI * 0.5;
    wrapMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.015 * S, L.stripZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.armH + 0.012 * S, L.armCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_sealer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armMesh, {
    name: 'col_sealer_arm',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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