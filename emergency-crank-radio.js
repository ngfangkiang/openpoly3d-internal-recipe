// Asset: emergency_crank_radio | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged hand-crank emergency survival radio with flip-up solar lid, dynamo crank lever,
// backlit AM/FM/NOAA tuning dial, tactical LED flashlight, and optional carry rail/antenna kit.

export const meta = {
  id: 'emergency_crank_radio',
  name: 'Emergency Crank Radio',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'emissive_light', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'radio', 'crank', 'solar', 'emergency', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the flip-up solar panel lid for stacking small camp items',
    interior_socket: 'Recessed reading lamp bay beneath the flip-up solar lid',
    vfx_flashlight: 'Flashlight lens emitter anchor on the -X end for beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'ranger_olive', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasCarryKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Red Crank Radio',
      values: { colorway: 'rescue_red', accentColor: '', bodyWidth: 0.42, hasCarryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Receiver',
      values: { colorway: 'ranger_olive', accentColor: '', bodyWidth: 0.34, hasCarryKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Base Radio',
      values: { colorway: 'hazard_amber', accentColor: '', bodyWidth: 0.54, hasCarryKit: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Active',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', bodyWidth: 0.44, hasCarryKit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Ranger Unit',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bodyWidth: 0.48, hasCarryKit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_lantern_solar',
    'survival_first_aid_kit',
    'insulated_camp_thermos',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'ranger_olive', 'hazard_amber'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.54, 0.42);
  const hasCarryKit = options.hasCarryKit !== undefined ? Boolean(options.hasCarryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarryKit, openAmount, nightMode, scale: scaleVal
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
    rescue_red:   { body: '#C93B4B', rubber: '#282D35', panel: '#3C434E', metal: '#B8C4D0', brass: '#D4A24C', strap: '#4D4236', glow: '#FF9E2C' },
    ranger_olive: { body: '#3B6E4C', rubber: '#272B29', panel: '#39403C', metal: '#AEB9C2', brass: '#CFA052', strap: '#5A4A38', glow: '#FFAE38' },
    hazard_amber: { body: '#DF8B24', rubber: '#262A30', panel: '#3A4049', metal: '#BDC8D4', brass: '#E2B456', strap: '#3F3A36', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.165 * S;
  const footH = 0.020 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topDeckY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const lidW = bodyW * 0.66;
  const lidD = bodyD * 0.66;
  const lidThick = 0.020 * S;
  const lidHingeY = topDeckY + 0.008 * S;
  const lidHingeZ = -lidD * 0.5;
  const crankHubX = bodyW * 0.5 + 0.012 * S;
  const crankHubY = bodyCenterY;
  const crankHubZ = -0.006 * S;
  const crankArmLen = 0.105 * S;
  const rFlash = 0.044 * S;
  const rSpeaker = 0.048 * S;
  const rKnobTune = 0.023 * S;
  const rKnobVol = 0.017 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, topDeckY, frontZ, rearZ,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    crankHubX, crankHubY, crankHubZ, crankArmLen,
    rFlash, rSpeaker, rKnobTune, rKnobVol,
    hasCarryKit
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matPanel = makeMat('mat_radio_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.52, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStrap = makeMat('mat_radio_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_radio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5B6B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FM', 22, 46, 56);
    ctx2d.fillStyle = '#F5C156';
    ctx2d.fillText('AM', 22, 92, 56);
    ctx2d.fillStyle = '#56D4FF';
    ctx2d.fillText('WB', 22, 136, 56);

    for (let i = 0; i <= 24; i++) {
      const tx = 86 + (i / 24) * (w - 116);
      const tall = i % 4 === 0;
      ctx2d.fillStyle = tall ? '#F0F6FC' : '#7D8E9E';
      ctx2d.fillRect(tx - 1, 28, 2, tall ? 22 : 12);
      ctx2d.fillStyle = tall ? '#F5C156' : '#8A7848';
      ctx2d.fillRect(tx - 1, 74, 2, tall ? 20 : 11);
      ctx2d.fillStyle = tall ? '#56D4FF' : '#427A8E';
      ctx2d.fillRect(tx - 1, 118, 2, tall ? 18 : 10);
    }

    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(w * 0.56, 16, 6, h - 32);
    ctx2d.fillStyle = '#FFD25A';
    ctx2d.fillRect(w * 0.56 + 1, 16, 2, h - 32);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  const matSolarDecal = makeCanvasDecal('mat_radio_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#132642';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 6;
    const rows = 3;
    const pad = 8;
    const cw = (w - pad * 2) / cols;
    const ch = (h - pad * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#19355C' : '#162E50';
        ctx2d.fillRect(pad + c * cw + 2, pad + r * ch + 2, cw - 4, ch - 4);
      }
    }
    ctx2d.strokeStyle = '#9BB8D4';
    ctx2d.lineWidth = 2;
    for (let c = 1; c < cols; c++) {
      ctx2d.beginPath();
      ctx2d.moveTo(pad + c * cw, pad);
      ctx2d.lineTo(pad + c * cw, h - pad);
      ctx2d.stroke();
    }
    for (let r = 1; r < rows; r++) {
      ctx2d.beginPath();
      ctx2d.moveTo(pad, pad + r * ch);
      ctx2d.lineTo(w - pad, pad + r * ch);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4E4F2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 128, roughness: 0.16, metalness: 0.34, transparent: false });

  const matRearDecal = makeCanvasDecal('mat_radio_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NOAA DYNAMO 5V', 18, 42, w - 36);
    ctx2d.fillStyle = '#F5C156';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SOS  ... --- ...', 18, 78, w - 36);
    ctx2d.fillStyle = '#9AA8B6';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('CRANK 120 RPM', 18, 108, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_panel) matByName.mat_radio_panel.color.set(p.panel);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_strap) matByName.mat_radio_strap.color.set(p.strap);
    if (matByName.mat_radio_glow) {
      matByName.mat_radio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radio_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_radio_glow, gHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 0.90);
    }
  });

  // Primary Chassis
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 3, smoothness: smoothVal, taper: 0.96
  });
  const chassisMesh = markNamedPart(makeMesh('radio_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rubber Corner Bumpers & Anti-Slip Feet
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.012 * S, 0.044 * S, 0.012 * S, 2, 2.5));
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`radio_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  bumperGeo.dispose();
  footGeo.dispose();

  // Front Recessed Control Panel (+Z)
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW * 0.84, L.bodyH * 0.78, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const frontBezel = markNamedPart(makeMesh('radio_front_panel', frontBezelGeo, matPanel));
  frontBezel.position.set(0, L.bodyCenterY, L.frontZ + 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  // Backlit Tuning Dial Window (Upper Front)
  const dialW = L.bodyW * 0.72;
  const dialH = L.bodyH * 0.28;
  const dialY = L.bodyCenterY + L.bodyH * 0.19;
  const dialBackGeo = makeRoundedBox(dialW, dialH, 0.008 * S, 0.003 * S, 1, 2.5);
  const dialBack = markNamedPart(makeMesh('radio_dial_backdrop', dialBackGeo, matRubber));
  dialBack.position.set(0, dialY, L.frontZ + 0.007 * S);
  animGroup.add(dialBack);
  dialBackGeo.dispose();

  mountSurfaceDecal('radio_dial_scale', dialBack, matDialDecal, [dialW * 0.94, dialH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(dialW * 0.96, dialH * 0.92, 0.004 * S, 0.002 * S, 1, 2.5);
  const dialGlass = makeMesh('radio_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.position.set(0, dialY, L.frontZ + 0.016 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // Speaker Grille (Lower +X Front)
  const spkX = L.bodyW * 0.16;
  const spkY = L.bodyCenterY - L.bodyH * 0.14;
  const spkBackGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker * 0.96, 0], [L.rSpeaker * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const spkBack = makeMesh('radio_speaker_cloth', spkBackGeo, matRubber);
  spkBack.rotation.x = Math.PI * 0.5;
  spkBack.position.set(spkX, spkY, L.frontZ + 0.004 * S);
  animGroup.add(spkBack);
  spkBackGeo.dispose();

  const spkRingGeo = new THREE.TorusGeometry(L.rSpeaker, 0.0065 * S, 8, 22);
  const spkRing = markNamedPart(makeMesh('radio_speaker_ring', spkRingGeo, matBrass));
  spkRing.position.set(spkX, spkY, L.frontZ + 0.014 * S);
  animGroup.add(spkRing);
  spkRingGeo.dispose();

  for (let i = -2; i <= 2; i++) {
    const frac = Math.abs(i) / 3.0;
    const slatW = L.rSpeaker * 1.82 * Math.sqrt(Math.max(0.2, 1.0 - frac * frac));
    const slatGeo = makeRoundedBox(slatW, 0.0055 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const slat = makeMesh(`radio_speaker_slat_${i + 3}`, slatGeo, matPanel);
    slat.position.set(spkX, spkY + i * 0.015 * S, L.frontZ + 0.016 * S);
    animGroup.add(slat);
    slatGeo.dispose();
  }

  // Tactile Rotary Tuning & Volume Knobs + SOS Button (Lower -X Front)
  const tuneKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnobTune * 1.12, 0], [L.rKnobTune * 1.12, 0.008 * S],
    [L.rKnobTune, 0.012 * S], [L.rKnobTune * 0.92, 0.028 * S], [0, 0.030 * S]
  ], 16));
  const tuneKnob = markNamedPart(makeMesh('radio_knob_tuning', tuneKnobGeo, matRubber));
  tuneKnob.rotation.x = Math.PI * 0.5;
  tuneKnob.position.set(-L.bodyW * 0.14, spkY + 0.004 * S, L.frontZ + 0.006 * S);
  animGroup.add(tuneKnob);
  tuneKnobGeo.dispose();

  const tuneCapGeo = makeLatheProfile([
    [0, 0], [L.rKnobTune * 0.72, 0], [L.rKnobTune * 0.68, 0.005 * S], [0, 0.006 * S]
  ], 14);
  const tuneCap = makeMesh('radio_knob_tuning_cap', tuneCapGeo, matBrass);
  tuneCap.rotation.x = Math.PI * 0.5;
  tuneCap.position.set(-L.bodyW * 0.14, spkY + 0.004 * S, L.frontZ + 0.034 * S);
  animGroup.add(tuneCap);
  tuneCapGeo.dispose();

  const volKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnobVol * 1.10, 0], [L.rKnobVol * 1.04, 0.010 * S],
    [L.rKnobVol * 0.90, 0.024 * S], [0, 0.025 * S]
  ], 14));
  const volKnob = markNamedPart(makeMesh('radio_knob_volume', volKnobGeo, matMetal));
  volKnob.rotation.x = Math.PI * 0.5;
  volKnob.position.set(-L.bodyW * 0.29, spkY - 0.008 * S, L.frontZ + 0.006 * S);
  animGroup.add(volKnob);
  volKnobGeo.dispose();

  const sosBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const sosBtn = markNamedPart(makeMesh('radio_sos_button', sosBtnGeo, matBrass));
  sosBtn.position.set(-L.bodyW * 0.29, spkY + 0.030 * S, L.frontZ + 0.012 * S);
  animGroup.add(sosBtn);
  sosBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const powerLed = makeMesh('radio_power_led', ledGeo, matGlow, false);
  powerLed.position.set(-L.bodyW * 0.14, spkY + 0.036 * S, L.frontZ + 0.015 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // Top Deck Recessed Reading Lamp Bay
  const lampBayGeo = makeRecessedPanel(
    L.lidW * 0.86, 0.024 * S, L.lidD * 0.82, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }
  );
  const lampBay = markNamedPart(makeMesh('radio_lamp_bay', lampBayGeo, matPanel));
  lampBay.position.set(0, L.topDeckY - 0.005 * S, 0);
  animGroup.add(lampBay);
  lampBayGeo.dispose();

  const lampStripGeo = makeRoundedBox(L.lidW * 0.54, 0.008 * S, L.lidD * 0.30, 0.003 * S, 1, 2.5);
  const lampStrip = makeMesh('radio_reading_lamp', lampStripGeo, matGlow, false);
  lampStrip.position.set(0, L.topDeckY - 0.006 * S, 0);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  // Flip-Up Solar Panel Lid (lid_pivot — Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -0.016 * S], [0.009 * S, -0.016 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`solar_hinge_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.lidW * 0.30, -0.002 * S, 0);
    animGroup.add(knuckle);
  }
  hingePinGeo.dispose();

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.006 * S, 2, 2.5));
  const lidShell = markNamedPart(makeMesh('solar_lid_frame', lidShellGeo, matRubber));
  lidShell.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const solarPlateGeo = makeRoundedBox(L.lidW * 0.88, 0.006 * S, L.lidD * 0.80, 0.002 * S, 1, 2.5);
  const solarPlate = markNamedPart(makeMesh('solar_panel_plate', solarPlateGeo, matPanel));
  solarPlate.position.set(0, L.lidThick + 0.002 * S, L.lidD * 0.5);
  lidOffset.add(solarPlate);
  solarPlateGeo.dispose();

  mountSurfaceDecal('solar_panel_cells', solarPlate, matSolarDecal, [L.lidW * 0.84, L.lidD * 0.76], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // +X Side: Dynamo Hand Crank Assembly (lever_pivot — Zeroed Rest Pose, spins around X)
  const crankBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.010 * S], [0.026 * S, 0.020 * S], [0, 0.020 * S]
  ], 16));
  const crankBase = markNamedPart(makeMesh('crank_dynamo_boss', crankBaseGeo, matPanel));
  crankBase.rotation.z = -Math.PI * 0.5;
  crankBase.position.set(L.bodyW * 0.5 - 0.006 * S, L.crankHubY, L.crankHubZ);
  animGroup.add(crankBase);
  crankBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankHubX, L.crankHubY, L.crankHubZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 1.20, 0, 0] });

  const crankShaftGeo = makeLatheProfile([
    [0, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.022 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const crankShaft = makeMesh('crank_shaft', crankShaftGeo, matMetal);
  crankShaft.rotation.z = -Math.PI * 0.5;
  leverOffset.add(crankShaft);
  crankShaftGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, 0.016 * S], [0.014 * S, 0.016 * S],
    [0.011 * S, -L.crankArmLen], [-0.011 * S, -L.crankArmLen]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matMetal));
  crankArm.position.set(0.018 * S, 0, 0);
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.009 * S, -0.006 * S], [0.009 * S, 0.010 * S],
    [0.015 * S, 0.014 * S], [0.016 * S, 0.048 * S], [0.012 * S, 0.056 * S], [0, 0.056 * S]
  ], 14));
  const crankGrip = markNamedPart(makeMesh('crank_grip_handle', crankGripGeo, matRubber));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.020 * S, -L.crankArmLen + 0.012 * S, 0);
  leverOffset.add(crankGrip);
  crankGripGeo.dispose();

  const crankGripCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const crankGripCap = makeMesh('crank_grip_cap', crankGripCapGeo, matBrass);
  crankGripCap.rotation.z = -Math.PI * 0.5;
  crankGripCap.position.set(0.074 * S, -L.crankArmLen + 0.012 * S, 0);
  leverOffset.add(crankGripCap);
  crankGripCapGeo.dispose();

  // -X Side: Tactical LED Flashlight Head
  const flashY = L.bodyCenterY + 0.010 * S;
  const flashBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFlash * 0.92, 0], [L.rFlash * 1.04, 0.024 * S], [L.rFlash * 1.04, 0.036 * S], [0, 0.036 * S]
  ], 18));
  const flashBody = markNamedPart(makeMesh('radio_flashlight_head', flashBodyGeo, matRubber));
  flashBody.rotation.z = Math.PI * 0.5;
  flashBody.position.set(-L.bodyW * 0.5 + 0.008 * S, flashY, 0);
  animGroup.add(flashBody);
  flashBodyGeo.dispose();

  const flashRingGeo = new THREE.TorusGeometry(L.rFlash * 0.94, 0.007 * S, 8, 20);
  const flashRing = makeMesh('radio_flashlight_bezel', flashRingGeo, matBrass);
  flashRing.rotation.y = Math.PI * 0.5;
  flashRing.position.set(-L.bodyW * 0.5 - 0.026 * S, flashY, 0);
  animGroup.add(flashRing);
  flashRingGeo.dispose();

  const flashCoreGeo = makeLatheProfile([
    [0, 0], [L.rFlash * 0.62, 0], [L.rFlash * 0.45, 0.010 * S], [0, 0.012 * S]
  ], 14);
  const flashCore = makeMesh('radio_flashlight_emitter', flashCoreGeo, matGlow, false);
  flashCore.rotation.z = Math.PI * 0.5;
  flashCore.position.set(-L.bodyW * 0.5 - 0.022 * S, flashY, 0);
  animGroup.add(flashCore);
  flashCoreGeo.dispose();

  const flashLensGeo = makeLatheProfile([
    [0, 0], [L.rFlash * 0.84, 0], [L.rFlash * 0.82, 0.005 * S], [0, 0.006 * S]
  ], 16);
  const flashLens = makeMesh('radio_flashlight_lens', flashLensGeo, matGlass, false);
  flashLens.rotation.z = Math.PI * 0.5;
  flashLens.position.set(-L.bodyW * 0.5 - 0.029 * S, flashY, 0);
  animGroup.add(flashLens);
  flashLensGeo.dispose();

  // Rear Face (-Z): USB Power-Bank Port Bay, Ribs & Spec Plate
  const usbBayGeo = makeRecessedPanel(
    L.bodyW * 0.28, L.bodyH * 0.34, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
  );
  const usbBay = markNamedPart(makeMesh('radio_usb_port_bay', usbBayGeo, matRubber));
  usbBay.position.set(L.bodyW * 0.22, L.bodyCenterY - 0.016 * S, L.rearZ - 0.004 * S);
  animGroup.add(usbBay);
  usbBayGeo.dispose();

  const usbPortGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const usbPort = makeMesh('radio_usb_socket', usbPortGeo, matMetal);
  usbPort.position.set(L.bodyW * 0.22, L.bodyCenterY - 0.016 * S, L.rearZ - 0.006 * S);
  animGroup.add(usbPort);
  usbPortGeo.dispose();

  const ribGeo = makeRoundedBox(L.bodyW * 0.34, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`radio_rear_rib_${i + 1}`, ribGeo, matPanel);
    rib.position.set(-L.bodyW * 0.16, L.bodyCenterY - 0.064 * S + i * 0.020 * S, L.rearZ - 0.003 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  mountSurfaceDecal('radio_rear_spec_plate', chassisMesh, matRearDecal, [L.bodyW * 0.40, L.bodyH * 0.34], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Structure Knob: Optional Carry Roll-Bars, Telescoping Whip Antenna & Paracord Lanyard
  if (L.hasCarryKit) {
    const railX = L.bodyW * 0.425;
    for (const sx of [-1, 1]) {
      const railPts = [
        [sx * railX, L.topDeckY - 0.010 * S, -L.bodyD * 0.32],
        [sx * railX, L.topDeckY + 0.032 * S, -L.bodyD * 0.24],
        [sx * railX, L.topDeckY + 0.034 * S, L.bodyD * 0.24],
        [sx * railX, L.topDeckY - 0.010 * S, L.bodyD * 0.32]
      ];
      const railGeo = makeTaperedTube(railPts, 0.0085 * S, 18, 8);
      const railMesh = markNamedPart(makeMesh(`radio_carry_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal));
      animGroup.add(railMesh);
      railGeo.dispose();
    }

    // Telescoping Chrome Whip Antenna (strictly outside solar lid width)
    const antX = -L.bodyW * 0.39;
    const antZ = L.rearZ + 0.026 * S;
    const antBaseGeo = makeLatheProfile([
      [0, -0.012 * S], [0.014 * S, -0.012 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const antBase = markNamedPart(makeMesh('radio_antenna_base', antBaseGeo, matBrass));
    antBase.position.set(antX, L.topDeckY, antZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antMastGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0], [0.0070 * S, 0.11 * S],
      [0.0052 * S, 0.112 * S], [0.0048 * S, 0.23 * S],
      [0.0032 * S, 0.232 * S], [0.0028 * S, 0.34 * S],
      [0.0070 * S, 0.345 * S], [0.0065 * S, 0.354 * S], [0, 0.356 * S]
    ], 10);
    const antMast = markNamedPart(makeMesh('radio_antenna_whip', antMastGeo, matMetal));
    antMast.position.set(antX, L.topDeckY + 0.010 * S, antZ);
    antMast.rotation.set(-0.10, 0, 0.16);
    animGroup.add(antMast);
    antMastGeo.dispose();

    // Side Paracord Wrist Lanyard on -X Lower Rear Corner
    const lugGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 12);
    const lug = makeMesh('radio_lanyard_lug', lugGeo, matMetal);
    lug.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY - 0.056 * S, L.rearZ + 0.030 * S);
    animGroup.add(lug);
    lugGeo.dispose();

    const strapPts = [
      [-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY - 0.056 * S, L.rearZ + 0.030 * S],
      [-L.bodyW * 0.5 - 0.052 * S, L.bodyCenterY - 0.072 * S, L.rearZ + 0.014 * S],
      [-L.bodyW * 0.5 - 0.088 * S, L.bodyCenterY - 0.086 * S, L.rearZ - 0.018 * S],
      [-L.bodyW * 0.5 - 0.068 * S, L.bodyCenterY - 0.074 * S, L.rearZ - 0.044 * S],
      [-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY - 0.058 * S, L.rearZ + 0.016 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.45 });
    const strapMesh = markNamedPart(makeMesh('radio_wrist_lanyard', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY - 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('vfx_flashlight', animGroup, [-L.bodyW * 0.5 - 0.034 * S, flashY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_radio_body',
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