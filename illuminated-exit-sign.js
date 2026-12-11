// Asset: illuminated_exit_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Wall-back mounted (+Z)

export const meta = {
  id: 'illuminated_exit_sign',
  name: 'Illuminated Exit Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_emitter', 'emergency_indicator', 'customizable_colorway'],
  sceneTags: ['signage', 'exit', 'emergency', 'lamp', 'safety', 'architectural', 'corridor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting anchor flush against wall or corridor bulkhead',
    top_stack: 'Top center conduit or ceiling mount interface',
    slot_1: 'Front center emergency light beam or status VFX anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iso_emerald',
      options: ['iso_emerald', 'classic_crimson', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasEmergencyLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'wall_flush',
      options: ['wall_flush', 'ceiling_pendant', 'side_flag']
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'ISO Emerald Dual-Lamp Exit',
      values: {
        colorway: 'iso_emerald',
        accentColor: '',
        signWidth: 0.48,
        hasEmergencyLamps: true,
        mountStyle: 'wall_flush',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Flush Crimson Exit',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        signWidth: 0.36,
        hasEmergencyLamps: false,
        mountStyle: 'wall_flush',
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Pendant Industrial Exit',
      values: {
        colorway: 'industrial_amber',
        accentColor: '',
        signWidth: 0.64,
        hasEmergencyLamps: true,
        mountStyle: 'ceiling_pendant',
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Power-Outage Emergency Glow',
      values: {
        colorway: 'iso_emerald',
        accentColor: '#00E5FF',
        signWidth: 0.52,
        hasEmergencyLamps: true,
        mountStyle: 'wall_flush',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Corridor Side-Flag Exit Sign',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        signWidth: 0.44,
        hasEmergencyLamps: false,
        mountStyle: 'side_flag',
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull',
    'corridor_emergency_light',
    'fire_extinguisher_cabinet',
    'ceiling_smoke_detector'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iso_emerald', 'classic_crimson', 'industrial_amber'], 'iso_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.36, 0.64, 0.48);
  const hasEmergencyLamps = options.hasEmergencyLamps !== undefined ? Boolean(options.hasEmergencyLamps) : true;
  const mountStyle = pick(options.mountStyle, ['wall_flush', 'ceiling_pendant', 'side_flag'], 'wall_flush');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasEmergencyLamps, mountStyle, nightMode, scale: scaleVal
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
    iso_emerald: {
      housing: '#E6ECF2',
      bezel: '#343C46',
      hardware: '#B8C4D0',
      legendBg: '#0E4F2F',
      glow: '#22D674',
      led: '#29F07E',
      beam: '#FFF4D6',
      button: '#D93B3B'
    },
    classic_crimson: {
      housing: '#EFECE6',
      bezel: '#2E333C',
      hardware: '#9AA6B4',
      legendBg: '#5C141A',
      glow: '#FF3B4E',
      led: '#FF4D5E',
      beam: '#FFF2CC',
      button: '#D93B3B'
    },
    industrial_amber: {
      housing: '#4A525E',
      bezel: '#262B33',
      hardware: '#D4A24C',
      legendBg: '#4A2B0A',
      glow: '#FF9E2C',
      led: '#FFB340',
      beam: '#FFE4A8',
      button: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iso_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = signWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.088 * S;
  const bezelBorder = 0.026 * S;
  const recessD = 0.024 * S;
  const backBoxW = bodyW * 0.62;
  const backBoxH = bodyH * 0.56;
  const backBoxD = 0.024 * S;
  const flangeD = 0.014 * S;
  const botBarH = 0.024 * S;
  const pendantDrop = 0.16 * S;
  const flagArmW = 0.068 * S;
  const rLamp = 0.044 * S;
  const lampLen = 0.068 * S;
  const rBolt = 0.0085 * S;
  const rLed = 0.008 * S;
  const rGland = 0.012 * S;
  const centerY = 0;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bezelBorder, recessD,
    backBoxW, backBoxH, backBoxD, flangeD, botBarH,
    pendantDrop, flagArmW, rLamp, lampLen, rBolt, rLed, rGland, centerY
  });

  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.14,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBezel = makeMat('mat_sign_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matButton = makeMat('mat_sign_button', 'cloth_accent', {
    color: pal.button,
    roughness: 0.54,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matLed = makeMat('mat_sign_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeam = makeMat('mat_sign_beam', 'emissive_core', {
    color: pal.beam,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.beam,
    emissiveIntensity: nightMode ? 1.50 : 0.12,
    dayEmissive: pal.beam,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.beam,
    nightEmissiveIntensity: 1.50
  });

  const matLegendDecal = makeCanvasDecal('mat_exit_legend_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.legendBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    // Subtle internal safety diffuser scanlines
    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 26; y < h - 26; y += 14) {
      ctx2d.fillRect(20, y, w - 40, 3);
    }

    // Left ISO running figure emblem
    const figX = w * 0.21;
    const figY = h * 0.50;
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    // Door frame glyph
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(figX - 52, figY - 64, 72, 128);

    // Head
    ctx2d.beginPath();
    ctx2d.arc(figX + 4, figY - 36, 13, 0, Math.PI * 2);
    ctx2d.fill();

    // Torso & limbs
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(figX - 4, figY - 18);
    ctx2d.lineTo(figX - 14, figY + 14);
    ctx2d.moveTo(figX - 30, figY - 6);
    ctx2d.lineTo(figX - 4, figY - 14);
    ctx2d.lineTo(figX + 22, figY - 4);
    ctx2d.moveTo(figX - 14, figY + 14);
    ctx2d.lineTo(figX + 12, figY + 34);
    ctx2d.lineTo(figX + 20, figY + 54);
    ctx2d.moveTo(figX - 14, figY + 14);
    ctx2d.lineTo(figX - 34, figY + 46);
    ctx2d.stroke();

    // Crisp bold EXIT wordmark with explicit maxWidth
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '900 104px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXIT', w * 0.62, h * 0.51, w * 0.44);

    // Right directional chevron arrow
    const ax = w * 0.89;
    const ay = h * 0.50;
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(ax - 24, ay - 36);
    ctx2d.lineTo(ax + 16, ay);
    ctx2d.lineTo(ax - 24, ay + 36);
    ctx2d.lineTo(ax - 8, ay + 36);
    ctx2d.lineTo(ax + 32, ay);
    ctx2d.lineTo(ax - 8, ay - 36);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.24,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_exit_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAE6DC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(16, 16, w - 32, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '700 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UL 924 · EMERGENCY EXIT', w * 0.5, 30, w - 40);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = '600 15px monospace';
    ctx2d.fillText('120/277V AC · 90 MIN NiCd', w * 0.5, 66, w - 36);
    ctx2d.fillText('ISO 7010 · IP42 CERTIFIED', w * 0.5, 92, w - 36);
    // Barcode bars
    for (let x = 28; x < w - 28; x += 7) {
      const bw = ((x * 13) % 3) + 2;
      ctx2d.fillRect(x, 108, bw, 22);
    }
  }, {
    width: 256,
    height: 144,
    transparent: false,
    roughness: 0.62,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iso_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_bezel) matByName.mat_sign_bezel.color.set(p.bezel);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_button) matByName.mat_sign_button.color.set(p.button);
    if (matByName.mat_sign_led) {
      matByName.mat_sign_led.color.set(lHex);
      setDayEmissive(matByName.mat_sign_led, lHex, 0.30);
      setNightEmissive(matByName.mat_sign_led, lHex, 1.65);
    }
    if (matByName.mat_sign_beam) {
      matByName.mat_sign_beam.color.set(p.beam);
      setDayEmissive(matByName.mat_sign_beam, p.beam, 0.12);
      setNightEmissive(matByName.mat_sign_beam, p.beam, 1.50);
    }
    if (matByName.mat_exit_legend_decal) {
      setDayEmissive(matByName.mat_exit_legend_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_exit_legend_decal, gHex, 1.15);
    }
  });

  // ---- Primary Housing (Recessed Front Bay) ----
  const housingGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bezelBorder, L.recessD, 0.012 * S, { upAxis: '+z' })
  );
  const housingMesh = markNamedPart(makeMesh('exit_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.centerY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Inner backing plate recessed cleanly inside housing bay
  const innerW = L.bodyW - L.bezelBorder * 2 - 0.008 * S;
  const innerH = L.bodyH - L.bezelBorder * 2 - 0.008 * S;
  const backingD = 0.012 * S;
  const backingZ = L.bodyD * 0.5 - L.recessD + backingD * 0.5 + 0.002 * S;
  const backingGeo = makeRoundedBox(innerW, innerH, backingD, 0.004 * S, 1, 2.4);
  const backingMesh = markNamedPart(makeMesh('exit_face_backing', backingGeo, matBezel));
  backingMesh.position.set(0, L.centerY, backingZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  // Front illuminated EXIT legend decal
  mountSurfaceDecal('exit_legend_decal', backingMesh, matLegendDecal, [innerW * 0.96, innerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Protective clear polycarbonate front lens proud of decal
  const glassD = 0.005 * S;
  const glassGeo = makeRoundedBox(innerW * 0.99, innerH * 0.98, glassD, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('exit_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.centerY, backingZ + backingD * 0.5 + 0.011 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 chunky 1.5x front corner hex fasteners
  const screwGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  screwGeo.rotateX(Math.PI * 0.5);
  const screwX = L.bodyW * 0.5 - L.bezelBorder * 0.50;
  const screwY = L.bodyH * 0.5 - L.bezelBorder * 0.50;
  for (const [si, sx, sy] of [
    [1, -screwX, screwY],
    [2, screwX, screwY],
    [3, -screwX, -screwY],
    [4, screwX, -screwY]
  ]) {
    const screw = makeMesh(`exit_bezel_screw_${si}`, screwGeo, matHardware);
    screw.position.set(sx, L.centerY + sy, L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Top cooling louver fins (4 stepped ribs for top-down & 3/4 silhouette polish)
  const louverW = L.bodyW * 0.54;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  for (let li = 0; li < 4; li++) {
    const lz = (-0.021 + li * 0.014) * S;
    const louver = makeMesh(`exit_top_louver_${li + 1}`, louverGeo, matBezel);
    louver.position.set(0, L.centerY + L.bodyH * 0.5 + 0.002 * S, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // ---- Bottom Maintenance Strip, Test Switch, Status LED & Emergency Downlight ----
  const botBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.botBarH, L.bodyD * 0.72, 0.006 * S, 1, 2.5));
  const botBar = markNamedPart(makeMesh('exit_bottom_bar', botBarGeo, matBezel));
  botBar.position.set(0, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.36, 0.004 * S);
  animGroup.add(botBar);
  botBarGeo.dispose();

  // Emergency doorway floor downlight diffuser strip
  const downlightGeo = makeRoundedBox(L.bodyW * 0.44, 0.010 * S, L.bodyD * 0.36, 0.003 * S, 1, 2.2);
  const downlight = markNamedPart(makeMesh('exit_downlight_lens', downlightGeo, matBeam, false));
  downlight.position.set(0, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.76, 0.006 * S);
  animGroup.add(downlight);
  downlightGeo.dispose();

  // Push-to-test switch + collar (right bottom)
  const testCollarGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.012 * S, 8);
  const testCollar = makeMesh('exit_test_button_collar', testCollarGeo, matHardware);
  testCollar.position.set(L.bodyW * 0.32, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.78, 0.008 * S);
  animGroup.add(testCollar);
  testCollarGeo.dispose();

  const testBtnGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0095 * S, 0.014 * S, 8);
  const testBtn = markNamedPart(makeMesh('exit_test_button', testBtnGeo, matButton));
  testBtn.position.set(L.bodyW * 0.32, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.96, 0.008 * S);
  animGroup.add(testBtn);
  testBtnGeo.dispose();

  // Charge status LED bezel + glowing jewel (left bottom)
  const ledBezelGeo = new THREE.CylinderGeometry(L.rLed * 1.45, L.rLed * 1.60, 0.010 * S, 8);
  const ledBezel = makeMesh('exit_status_led_bezel', ledBezelGeo, matHardware);
  ledBezel.position.set(-L.bodyW * 0.32, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.78, 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledMesh = markNamedPart(makeMesh('exit_status_led', ledGeo, matLed, false));
  ledMesh.position.set(-L.bodyW * 0.32, L.centerY - L.bodyH * 0.5 - L.botBarH * 0.94, 0.008 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // ---- Rear Electrical Junction Box & Safety Label (back_34 Polish) ----
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backBoxW, L.backBoxH, L.backBoxD, 0.008 * S, 1, 2.6));
  const rearBox = markNamedPart(makeMesh('exit_rear_junction_box', rearBoxGeo, matBezel));
  rearBox.position.set(0, L.centerY, -L.bodyD * 0.5 - L.backBoxD * 0.38);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  mountSurfaceDecal('exit_rear_spec_decal', rearBox, matRearSpecDecal, [L.backBoxW * 0.72, L.backBoxH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Waterproof top conduit entry gland (watertight makeLatheProfile)
  const glandGeo = makeLatheProfile([
    [0, 0],
    [L.rGland * 1.35, 0],
    [L.rGland * 1.35, 0.008 * S],
    [L.rGland * 1.08, 0.012 * S],
    [L.rGland * 1.08, 0.024 * S],
    [L.rGland * 0.78, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const gland = markNamedPart(makeMesh('exit_conduit_gland', glandGeo, matHardware));
  gland.position.set(-L.bodyW * 0.34, L.centerY + L.bodyH * 0.5 - 0.004 * S, -0.012 * S);
  animGroup.add(gland);
  glandGeo.dispose();

  // ---- Mounting Hardware Variants (Structure Knob: mountStyle) ----
  const wallBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.95, L.rBolt * 0.95, 0.012 * S, 6);
  wallBoltGeo.rotateX(Math.PI * 0.5);

  if (mountStyle === 'wall_flush') {
    const flangeW = L.bodyW * 0.88;
    const flangeH = L.bodyH * 0.82;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(flangeW, flangeH, L.flangeD, 0.006 * S, 1, 2.5));
    const flange = markNamedPart(makeMesh('exit_wall_flange', flangeGeo, matHardware));
    flange.position.set(0, L.centerY, -L.bodyD * 0.5 - L.backBoxD * 0.78 - L.flangeD * 0.35);
    animGroup.add(flange);
    flangeGeo.dispose();

    const bx = flangeW * 0.43;
    const by = flangeH * 0.40;
    for (const [bi, sx, sy] of [[1, -bx, by], [2, bx, by], [3, -bx, -by], [4, bx, -by]]) {
      const bolt = makeMesh(`exit_wall_bolt_${bi}`, wallBoltGeo, matBezel);
      bolt.position.set(sx, L.centerY + sy, flange.position.z + L.flangeD * 0.5);
      animGroup.add(bolt);
    }
  } else if (mountStyle === 'ceiling_pendant') {
    const canopyW = L.bodyW * 0.72;
    const canopyH = 0.030 * S;
    const canopyD = L.bodyD * 1.08;
    const canopyY = L.centerY + L.bodyH * 0.5 + L.pendantDrop;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, canopyH, canopyD, 0.008 * S, 1, 2.6));
    const canopy = markNamedPart(makeMesh('exit_ceiling_canopy', canopyGeo, matHousing));
    canopy.position.set(0, canopyY, 0);
    animGroup.add(canopy);
    canopyGeo.dispose();

    const collarGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.016 * S, 10);
    const rodX = L.bodyW * 0.24;
    for (const [ri, sx] of [[1, -rodX], [2, rodX]]) {
      makeStrutBetween(
        `exit_pendant_rod_${ri}`,
        [sx, L.centerY + L.bodyH * 0.5, 0],
        [sx, canopyY, 0],
        0.0085 * S,
        matHardware,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );
      const botCollar = makeMesh(`exit_pendant_collar_bot_${ri}`, collarGeo, matBezel);
      botCollar.position.set(sx, L.centerY + L.bodyH * 0.5 + 0.006 * S, 0);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`exit_pendant_collar_top_${ri}`, collarGeo, matBezel);
      topCollar.position.set(sx, canopyY - canopyH * 0.5 - 0.004 * S, 0);
      animGroup.add(topCollar);
    }
    collarGeo.dispose();
  } else {
    // side_flag: left-side cantilevered corridor wall bracket with twin gusset ribs
    const bracketX = -L.bodyW * 0.5 - L.flagArmW;
    const plateH = L.bodyH * 1.12;
    const plateD = L.bodyD * 1.38;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, plateH, plateD, 0.005 * S, 1, 2.5));
    const sidePlate = markNamedPart(makeMesh('exit_flag_wall_plate', plateGeo, matHardware));
    sidePlate.position.set(bracketX, L.centerY, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flagArmW + 0.022 * S, L.bodyH * 0.52, L.bodyD * 0.72, 0.006 * S, 1, 2.5));
    const sideArm = markNamedPart(makeMesh('exit_flag_arm', armGeo, matBezel));
    sideArm.position.set(-L.bodyW * 0.5 - L.flagArmW * 0.48, L.centerY, 0);
    animGroup.add(sideArm);
    armGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [L.flagArmW * 0.92, 0], [0, 0.048 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const topGusset = makeMesh('exit_flag_gusset_top', gussetGeo, matHardware);
    topGusset.position.set(bracketX + 0.006 * S, L.centerY + L.bodyH * 0.24, 0);
    animGroup.add(topGusset);

    const botGusset = makeMesh('exit_flag_gusset_bot', gussetGeo, matHardware);
    botGusset.scale.y = -1;
    botGusset.position.set(bracketX + 0.006 * S, L.centerY - L.bodyH * 0.24, 0);
    animGroup.add(botGusset);
    gussetGeo.dispose();

    const sideBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.95, L.rBolt * 0.95, 0.012 * S, 6);
    sideBoltGeo.rotateZ(Math.PI * 0.5);
    for (const [bi, sy, sz] of [
      [1, plateH * 0.38, plateD * 0.36],
      [2, plateH * 0.38, -plateD * 0.36],
      [3, -plateH * 0.38, plateD * 0.36],
      [4, -plateH * 0.38, -plateD * 0.36]
    ]) {
      const sBolt = makeMesh(`exit_flag_bolt_${bi}`, sideBoltGeo, matBezel);
      sBolt.position.set(bracketX + 0.010 * S, L.centerY + sy, sz);
      animGroup.add(sBolt);
    }
    sideBoltGeo.dispose();
  }
  wallBoltGeo.dispose();

  // ---- Articulated Twin Emergency Floodlight Pods (Structure Knob: hasEmergencyLamps) ----
  if (hasEmergencyLamps) {
    // Watertight lathe lamp housing oriented along +Z
    const lampBodyGeo = makeLatheProfile([
      [0, -L.lampLen * 0.45],
      [L.rLamp * 0.52, -L.lampLen * 0.45],
      [L.rLamp * 0.88, -L.lampLen * 0.18],
      [L.rLamp * 1.00, L.lampLen * 0.28],
      [L.rLamp * 0.94, L.lampLen * 0.45],
      [0, L.lampLen * 0.45]
    ], 14);
    lampBodyGeo.rotateX(Math.PI * 0.5);

    const lampBezelGeo = new THREE.TorusGeometry(L.rLamp * 0.92, 0.0065 * S, 8, 16);
    const lampEmitterGeo = new THREE.CylinderGeometry(L.rLamp * 0.72, L.rLamp * 0.72, 0.008 * S, 12);
    lampEmitterGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.84, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.4));

    const sideSignList = mountStyle === 'side_flag' ? [1] : [-1, 1];
    for (const sgn of sideSignList) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mountX = sgn * (L.bodyW * 0.5);
      const podX = sgn * (L.bodyW * 0.5 + 0.056 * S);
      const podY = L.centerY + L.bodyH * 0.16;

      // Rigid mechanical bridge embedded into side housing
      makeStrutBetween(
        `exit_lamp_arm_${tag}`,
        [mountX, podY, 0.004 * S],
        [podX, podY, 0.004 * S],
        0.011 * S,
        matHardware,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );

      const yoke = makeMesh(`exit_lamp_yoke_${tag}`, yokeGeo, matBezel);
      yoke.position.set(mountX + sgn * 0.008 * S, podY, 0.004 * S);
      animGroup.add(yoke);

      // Zeroed rest pose swivel pivot with preview aim sunk into offset group
      const lampPivot = markNamedPart(mountPivotAtLocal(`lamp_${tag}_pivot`, animGroup, [podX, podY, 0.004 * S], {
        role: 'lamp_aim',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 45], y: [-60, 60] }
      }));
      const lampOffset = makeOffsetGroup(lampPivot, `lamp_${tag}_offset`, {
        rot: [0.18, sgn * 0.26, 0]
      });

      const podBody = markNamedPart(makeMesh(`exit_lamp_head_${tag}`, lampBodyGeo, matHousing));
      podBody.position.set(0, 0, 0.008 * S);
      lampOffset.add(podBody);

      const podBezel = makeMesh(`exit_lamp_bezel_${tag}`, lampBezelGeo, matBezel);
      podBezel.position.set(0, 0, L.lampLen * 0.44 + 0.008 * S);
      lampOffset.add(podBezel);

      const podEmitter = makeMesh(`exit_lamp_emitter_${tag}`, lampEmitterGeo, matBeam, false);
      podEmitter.position.set(0, 0, L.lampLen * 0.40 + 0.008 * S);
      lampOffset.add(podEmitter);

      const podLens = makeMesh(`exit_lamp_lens_${tag}`, lampLensGeo, matGlass, false);
      podLens.position.set(0, 0, L.lampLen * 0.42 + 0.008 * S);
      lampOffset.add(podLens);
    }

    lampBodyGeo.dispose();
    lampBezelGeo.dispose();
    lampEmitterGeo.dispose();
    lampLensGeo.dispose();
    yokeGeo.dispose();
  }

  // ---- Standard Hardware Sockets & Analytical Collider ----
  const wallAnchorZ = mountStyle === 'wall_flush'
    ? -L.bodyD * 0.5 - L.backBoxD * 0.78 - L.flangeD * 0.85
    : -L.bodyD * 0.5 - L.backBoxD * 0.88;
  addSocket('wall_mount', animGroup, [0, L.centerY, wallAnchorZ], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });

  const topAnchorY = mountStyle === 'ceiling_pendant'
    ? L.centerY + L.bodyH * 0.5 + L.pendantDrop + 0.015 * S
    : L.centerY + L.bodyH * 0.5 + 0.008 * S;
  addSocket('top_stack', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addSocket('slot_1', animGroup, [0, L.centerY, L.bodyD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_exit_sign_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}