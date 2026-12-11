// Asset: emergency_radio_crank | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged hand-crank emergency weather radio with flip-up solar/lamp lid, dynamo crank, NOAA tuner, and LED flashlight.

export const meta = {
  id: 'emergency_radio_crank',
  name: 'Emergency Hand-Crank Radio',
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
  affordances: ['placeable_floor', 'openable_container', 'rotary_crank', 'light_source', 'customizable_colorway'],
  sceneTags: ['emergency', 'radio', 'crank', 'survival', 'camping', 'outdoor', 'solar', 'flashlight'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of solar lid for stacking small survival gear or compass',
    interior_socket: 'Recessed top USB power-bank and battery bay beneath flip-up lid',
    flashlight_fx: 'Side LED flashlight beam emitter on -X flank'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'hazard_amber', 'ranger_olive']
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
      max: 0.52,
      step: 0.02
    },
    hasSolarRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Rescue Red Dynamo',
      values: { colorway: 'rescue_red', accentColor: '', bodyWidth: 0.42, hasSolarRig: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: { colorway: 'ranger_olive', accentColor: '', bodyWidth: 0.34, hasSolarRig: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Solar Base',
      values: { colorway: 'hazard_amber', accentColor: '', bodyWidth: 0.52, hasSolarRig: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night SOS Beacon',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', bodyWidth: 0.44, hasSolarRig: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ranger Tactical Radio',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bodyWidth: 0.48, hasSolarRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_solar_lantern',
    'emergency_first_aid_kit',
    'portable_power_station',
    'rugged_walkie_talkie'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'hazard_amber', 'ranger_olive'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.52, 0.42);
  const hasSolarRig = options.hasSolarRig !== undefined ? Boolean(options.hasSolarRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasSolarRig, openAmount, nightMode, scale: scaleVal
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
    rescue_red:   { body: '#D43A3A', rubber: '#2B313A', metal: '#B8C4D0', darkMetal: '#3A414A', accent: '#F2C12E', glow: '#FF9E2C' },
    hazard_amber: { body: '#E09222', rubber: '#292F36', metal: '#C2CCD6', darkMetal: '#373E47', accent: '#E03C31', glow: '#FFB833' },
    ranger_olive: { body: '#4B6B47', rubber: '#2A2F2A', metal: '#AEB8C2', darkMetal: '#39403A', accent: '#F28C28', glow: '#5CE68A' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.175 * S;
  const footH = 0.022 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topDeckY = footH + bodyH;
  const bayW = bodyW * 0.64;
  const bayH = 0.022 * S;
  const bayD = bodyD * 0.66;
  const lidW = bodyW * 0.66;
  const lidD = bodyD * 0.68;
  const lidThick = 0.018 * S;
  const lidHingeY = topDeckY + bayH;
  const lidHingeZ = -lidD * 0.5;
  const crankPivotX = bodyW * 0.5 + 0.024 * S;
  const crankPivotY = bodyCenterY + 0.006 * S;
  const crankPivotZ = -0.008 * S;
  const crankArmLen = 0.105 * S;
  const flashLen = 0.036 * S;
  const rSpeaker = 0.066 * S;
  const rDial = 0.026 * S;
  const rKnob = 0.017 * S;
  const rFlash = 0.044 * S;
  const rHub = 0.036 * S;
  const rGrip = 0.015 * S;
  const rAnt = 0.0055 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, topDeckY,
    bayW, bayH, bayD, lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    crankPivotX, crankPivotY, crankPivotZ, crankArmLen, flashLen,
    rSpeaker, rDial, rKnob, rFlash, rHub, rGrip, rAnt, smoothVal
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matDarkMetal = makeMat('mat_radio_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matAccent = makeMat('mat_radio_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.3
  });
  const matSolar = makeMat('mat_radio_solar', 'glass_clear', {
    color: '#193768', roughness: 0.14, metalness: 0.38, hdrMetalness: 0.72
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#AEE2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_radio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4B5E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FM 88   96  102  108', 24, 48, w - 48);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('AM 530  800  1200 1700', 24, 102, w - 48);
    ctx2d.fillStyle = '#FF6B6B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('WB NOAA 162.40 - 162.55', 24, 154, w - 48);
    ctx2d.strokeStyle = '#C9D6E2';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 19; i++) {
      const tx = 28 + i * ((w - 56) / 18);
      const tickH = i % 3 === 0 ? 18 : 10;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 62);
      ctx2d.lineTo(tx, 62 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF4D3D';
    ctx2d.fillRect(w * 0.56, 16, 8, h - 32);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.28, metalness: 0.08,
    dayEmissive: '#102230', dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });

  const matSolarDecal = makeCanvasDecal('mat_radio_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#142B54';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6EA6E8';
    ctx2d.lineWidth = 3;
    const cols = 6;
    const rows = 3;
    for (let c = 1; c < cols; c++) {
      const cx = (w / cols) * c;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 6);
      ctx2d.lineTo(cx, h - 6);
      ctx2d.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const ry = (h / rows) * r;
      ctx2d.beginPath();
      ctx2d.moveTo(6, ry);
      ctx2d.lineTo(w - 6, ry);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4E4F7';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.35 });

  const matBackDecal = makeCanvasDecal('mat_radio_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DYNAMO 120 RPM', 20, 46, w - 40);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('5V USB-C  4000mAh', 20, 86, w - 40);
    ctx2d.fillStyle = '#FF6B6B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('IPX5  SOS BEACON', 20, 126, w - 40);
  }, { width: 256, height: 160, transparent: false, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_dark_metal) matByName.mat_radio_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_radio_accent) matByName.mat_radio_accent.color.set(p.accent);
    if (matByName.mat_radio_glow) {
      matByName.mat_radio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radio_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_radio_glow, gHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, '#102230', 0.12);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 0.55);
    }
  });

  // --- Primary Chassis & Rubber Bumpers ---
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.030 * S, 2, L.smoothVal, 0.96);
  const chassisMesh = markNamedPart(makeMesh('radio_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.052 * S, 0.009 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.90, L.bodyD + 0.014 * S, 0.014 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`radio_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // --- Top Recessed Power-Bank Bay ---
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayH * 0.68, 0.005 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('radio_top_bay', bayGeo, matRubber));
  bayMesh.position.set(0, L.topDeckY + L.bayH * 0.5 - 0.006 * S, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const usbGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.8);
  const usbA = makeMesh('radio_usb_a_port', usbGeo, matMetal);
  usbA.position.set(-0.042 * S, L.topDeckY + 0.002 * S, 0.016 * S);
  animGroup.add(usbA);
  const usbC = makeMesh('radio_usb_c_port', usbGeo, matDarkMetal);
  usbC.position.set(0.008 * S, L.topDeckY + 0.002 * S, 0.016 * S);
  animGroup.add(usbC);
  usbGeo.dispose();

  const chargeBarGeo = makeRoundedBox(0.042 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.8);
  const chargeBar = makeMesh('radio_charge_led_bar', chargeBarGeo, matGlow, false);
  chargeBar.position.set(0.056 * S, L.topDeckY + 0.003 * S, 0.016 * S);
  animGroup.add(chargeBar);
  chargeBarGeo.dispose();

  // --- Front Face (+Z): Speaker Grille, Recessed NOAA Tuner, Knobs & SOS ---
  const frontZ = L.bodyD * 0.5;
  const spkX = -L.bodyW * 0.21;
  const spkY = L.bodyCenterY - 0.004 * S;

  const spkBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSpeaker + 0.010 * S, 0], [L.rSpeaker + 0.010 * S, 0.014 * S],
    [L.rSpeaker + 0.002 * S, 0.020 * S], [L.rSpeaker - 0.006 * S, 0.020 * S],
    [L.rSpeaker - 0.008 * S, 0.008 * S], [0, 0.008 * S]
  ], 24));
  const spkBezel = markNamedPart(makeMesh('radio_speaker_bezel', spkBezelGeo, matRubber));
  spkBezel.rotation.x = Math.PI * 0.5;
  spkBezel.position.set(spkX, spkY, frontZ - 0.006 * S);
  animGroup.add(spkBezel);
  spkBezelGeo.dispose();

  const spkCoreGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker - 0.009 * S, 0], [L.rSpeaker - 0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 20);
  const spkCore = makeMesh('radio_speaker_core', spkCoreGeo, matDarkMetal);
  spkCore.rotation.x = Math.PI * 0.5;
  spkCore.position.set(spkX, spkY, frontZ - 0.004 * S);
  animGroup.add(spkCore);
  spkCoreGeo.dispose();

  for (let i = -2; i <= 2; i++) {
    const frac = Math.abs(i) / 3.0;
    const barW = Math.sqrt(Math.max(0.18, 1 - frac * frac)) * (L.rSpeaker * 1.72);
    const barGeo = makeRoundedBox(barW, 0.0075 * S, 0.008 * S, 0.0025 * S, 1, 2.8);
    const bar = makeMesh(`radio_speaker_bar_${i + 3}`, barGeo, matMetal);
    bar.position.set(spkX, spkY + i * 0.021 * S, frontZ + 0.010 * S);
    animGroup.add(bar);
    barGeo.dispose();
  }

  const tunerW = L.bodyW * 0.42;
  const tunerH = 0.068 * S;
  const tunerX = L.bodyW * 0.19;
  const tunerY = L.bodyCenterY + 0.042 * S;
  const tunerFrameGeo = makeRecessedPanel(tunerW, tunerH, 0.024 * S, 0.009 * S, 0.013 * S, 0.004 * S, { upAxis: '+z' });
  const tunerFrame = markNamedPart(makeMesh('radio_tuner_frame', tunerFrameGeo, matRubber));
  tunerFrame.position.set(tunerX, tunerY, frontZ + 0.002 * S);
  animGroup.add(tunerFrame);
  tunerFrameGeo.dispose();

  mountSurfaceDecal('radio_tuner_dial_face', tunerFrame, matDialDecal, [tunerW - 0.022 * S, tunerH - 0.020 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const tunerGlassGeo = makeRoundedBox(tunerW - 0.018 * S, tunerH - 0.016 * S, 0.004 * S, 0.0015 * S, 1, 2.8);
  const tunerGlass = makeMesh('radio_tuner_glass', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(tunerX, tunerY, frontZ + 0.011 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  // Rotary Tuning Dial Pivot (Zeroed Rest Pose)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [tunerX + tunerW * 0.28, L.bodyCenterY - 0.036 * S, frontZ + 0.002 * S], {
    role: 'tuning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [0, 0, -openAmount * 1.2] });
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 18));
  const dialMesh = makeMesh('radio_tuning_knob', dialGeo, matMetal);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(dialMesh);
  dialGeo.dispose();

  const dialPipGeo = makeRoundedBox(0.005 * S, 0.014 * S, 0.006 * S, 0.0015 * S, 1, 2.6);
  const dialPip = makeMesh('radio_tuning_pip', dialPipGeo, matAccent);
  dialPip.position.set(0, L.rDial * 0.45, 0.024 * S);
  dialOffset.add(dialPip);
  dialPipGeo.dispose();

  const volGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.85, 0.020 * S], [0, 0.020 * S]
  ], 16));
  const volKnob = makeMesh('radio_volume_knob', volGeo, matDarkMetal);
  volKnob.rotation.x = Math.PI * 0.5;
  volKnob.position.set(tunerX - tunerW * 0.28, L.bodyCenterY - 0.036 * S, frontZ + 0.002 * S);
  animGroup.add(volKnob);
  volGeo.dispose();

  const sosCollarGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const sosCollar = makeMesh('radio_sos_collar', sosCollarGeo, matRubber);
  sosCollar.position.set(tunerX, L.bodyCenterY - 0.036 * S, frontZ + 0.004 * S);
  animGroup.add(sosCollar);
  sosCollarGeo.dispose();

  const sosCapGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const sosCap = markNamedPart(makeMesh('radio_sos_beacon', sosCapGeo, matGlow, false));
  sosCap.position.set(tunerX, L.bodyCenterY - 0.036 * S, frontZ + 0.012 * S);
  animGroup.add(sosCap);
  sosCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`radio_status_led_${i + 1}`, ledGeo, i === 0 ? matGlow : matAccent, false);
    led.position.set(tunerX + (-1 + i) * 0.018 * S, L.bodyCenterY - 0.072 * S, frontZ + 0.006 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // --- Right Side (+X): Recessed Dynamo Hub & Articulated Hand-Crank ---
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.018 * S], [L.rHub * 0.82, 0.028 * S],
    [L.rHub * 0.45, 0.028 * S], [L.rHub * 0.45, 0.034 * S], [0, 0.034 * S]
  ], 20));
  const hubMesh = markNamedPart(makeMesh('radio_dynamo_hub', hubGeo, matDarkMetal));
  hubMesh.rotation.z = -Math.PI * 0.5;
  hubMesh.position.set(L.bodyW * 0.5 - 0.008 * S, L.crankPivotY, L.crankPivotZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_arm_pivot', animGroup, [L.crankPivotX, L.crankPivotY, L.crankPivotZ], {
    role: 'dynamo_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'x' }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [openAmount * Math.PI * 1.15, 0, 0] });

  const crankArmPts = [
    [-0.018 * S, 0.020 * S], [0.018 * S, 0.020 * S],
    [0.013 * S, -L.crankArmLen - 0.014 * S], [-0.013 * S, -L.crankArmLen - 0.014 * S]
  ];
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankArmPts, 0.014 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const crankArm = markNamedPart(makeMesh('radio_crank_arm', crankArmGeo, matMetal));
  crankArm.position.set(0.008 * S, 0, 0);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankAxleCapGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const crankAxleCap = makeMesh('radio_crank_axle_cap', crankAxleCapGeo, matAccent);
  crankAxleCap.rotation.z = -Math.PI * 0.5;
  crankAxleCap.position.set(0.004 * S, 0, 0);
  crankOffset.add(crankAxleCap);
  crankAxleCapGeo.dispose();

  const crankGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S],
    [L.rGrip, 0.016 * S], [L.rGrip * 1.12, 0.044 * S],
    [L.rGrip * 0.96, 0.070 * S], [0.011 * S, 0.076 * S], [0, 0.076 * S]
  ], 18));
  const crankGrip = markNamedPart(makeMesh('radio_crank_grip', crankGripGeo, matAccent));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.008 * S, -L.crankArmLen, 0);
  crankOffset.add(crankGrip);
  crankGripGeo.dispose();

  const gripBandGeo = new THREE.TorusGeometry(L.rGrip * 1.08, 0.0038 * S, 8, 16);
  for (const bx of [0.036 * S, 0.056 * S]) {
    const band = makeMesh(`radio_crank_grip_band_${bx > 0.045 * S ? 2 : 1}`, gripBandGeo, matRubber);
    band.rotation.y = Math.PI * 0.5;
    band.position.set(0.008 * S + bx, -L.crankArmLen, 0);
    crankOffset.add(band);
  }
  gripBandGeo.dispose();

  // --- Left Side (-X): Emergency LED Flashlight & Lanyard Loop ---
  const flashGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFlash, 0], [L.rFlash, 0.016 * S],
    [L.rFlash * 1.08, 0.022 * S], [L.rFlash * 1.08, L.flashLen],
    [L.rFlash * 0.86, L.flashLen], [L.rFlash * 0.72, 0.012 * S], [0, 0.012 * S]
  ], 22));
  const flashMesh = markNamedPart(makeMesh('radio_flashlight_bezel', flashGeo, matRubber));
  flashMesh.rotation.z = Math.PI * 0.5;
  flashMesh.position.set(-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + 0.008 * S, 0);
  animGroup.add(flashMesh);
  flashGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, 0], [L.rFlash * 0.74, 0], [L.rFlash * 0.74, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const reflector = makeMesh('radio_flashlight_reflector', reflectorGeo, matMetal);
  reflector.rotation.z = Math.PI * 0.5;
  reflector.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + 0.008 * S, 0);
  animGroup.add(reflector);
  reflectorGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const bulb = makeMesh(`radio_flashlight_led_${i + 1}`, bulbGeo, matGlow, false);
    bulb.position.set(
      -L.bodyW * 0.5 - 0.016 * S,
      L.bodyCenterY + 0.008 * S + Math.cos(ang) * 0.016 * S,
      Math.sin(ang) * 0.016 * S
    );
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  const flashLensGeo = makeLatheProfile([
    [0, 0], [L.rFlash * 0.84, 0], [L.rFlash * 0.84, 0.005 * S], [0, 0.008 * S]
  ], 20);
  const flashLens = makeMesh('radio_flashlight_lens', flashLensGeo, matGlass, false);
  flashLens.rotation.z = Math.PI * 0.5;
  flashLens.position.set(-L.bodyW * 0.5 - L.flashLen + 0.006 * S, L.bodyCenterY + 0.008 * S, 0);
  animGroup.add(flashLens);
  flashLensGeo.dispose();

  const lanyardLoopGeo = makeTaperedTube([
    [-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY - 0.056 * S, 0.024 * S],
    [-L.bodyW * 0.5 - 0.042 * S, L.bodyCenterY - 0.072 * S, 0.036 * S],
    [-L.bodyW * 0.5 - 0.052 * S, L.bodyCenterY - 0.092 * S, 0.0],
    [-L.bodyW * 0.5 - 0.042 * S, L.bodyCenterY - 0.072 * S, -0.036 * S],
    [-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY - 0.056 * S, -0.024 * S]
  ], 0.0065 * S, 20, 8, { closed: false, profile: 'strap', aspect: 0.45 });
  const lanyardLoop = makeMesh('radio_wrist_lanyard', lanyardLoopGeo, matAccent);
  animGroup.add(lanyardLoop);
  lanyardLoopGeo.dispose();

  // --- Rear Face (-Z): Battery Hatch, Cooling Ribs & Spec Plate ---
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.58, L.bodyH * 0.64, 0.016 * S, 0.010 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('radio_rear_hatch', rearPanelGeo, matRubber));
  rearPanel.position.set(0, L.bodyCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.001 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('radio_rear_spec_plate', rearPanel, matBackDecal, [L.bodyW * 0.46, L.bodyH * 0.46], {
    face: '-z', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  // --- Mandatory Hinge Mechanism: Flip-Up Top Solar Panel & Reading Lamp Lid ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.036 * S, 10);
  for (const hx of [-L.lidW * 0.30, L.lidW * 0.30]) {
    const knuckle = makeMesh(`radio_lid_hinge_${hx < 0 ? 'r' : 'l'}`, hingeKnuckleGeo, matDarkMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.006 * S, 2, 2.5));
  const lidBase = markNamedPart(makeMesh('radio_top_lid', lidBaseGeo, hasSolarRig ? matRubber : matBody));
  lidBase.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidBase);
  lidBaseGeo.dispose();

  const lidLatchGeo = makeRoundedBox(0.048 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  const lidLatch = makeMesh('radio_lid_latch', lidLatchGeo, matAccent);
  lidLatch.position.set(0, L.lidThick * 0.5, L.lidD + 0.004 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  if (hasSolarRig) {
    const solarPlateGeo = makeRoundedBox(L.lidW - 0.024 * S, 0.008 * S, L.lidD - 0.024 * S, 0.002 * S, 1, 2.8);
    const solarPlate = markNamedPart(makeMesh('radio_solar_panel', solarPlateGeo, matSolar));
    solarPlate.position.set(0, L.lidThick + 0.002 * S, L.lidD * 0.5);
    lidOffset.add(solarPlate);
    solarPlateGeo.dispose();

    mountSurfaceDecal('radio_solar_cells_decal', solarPlate, matSolarDecal, [L.lidW - 0.032 * S, L.lidD - 0.032 * S], {
      face: '+y', surfaceOffset: 0.003 * S, parent: lidOffset
    });

    const lampStripGeo = makeRoundedBox(L.lidW * 0.68, 0.006 * S, 0.026 * S, 0.002 * S, 1, 2.8);
    const lampStrip = markNamedPart(makeMesh('radio_reading_lamp_bar', lampStripGeo, matGlow, false));
    lampStrip.position.set(0, -0.002 * S, L.lidD * 0.52);
    lidOffset.add(lampStrip);
    lampStripGeo.dispose();

    // Twin Outer Roll-Cage Grab Rails (placed outside lidW so lid_pivot sweeps 0..-105 deg freely)
    const railX = L.bodyW * 0.5 - 0.034 * S;
    for (const sx of [-1, 1]) {
      const rx = sx * railX;
      const railGeo = makeTaperedTube([
        [rx, L.topDeckY - 0.010 * S, -L.bodyD * 0.34],
        [rx, L.topDeckY + 0.036 * S, -L.bodyD * 0.28],
        [rx, L.topDeckY + 0.036 * S, L.bodyD * 0.28],
        [rx, L.topDeckY - 0.010 * S, L.bodyD * 0.34]
      ], 0.0085 * S, 16, 10, { closed: false });
      const rail = markNamedPart(makeMesh(`radio_roll_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal));
      animGroup.add(rail);
      railGeo.dispose();
    }
  } else {
    const lidRibGeo = makeRoundedBox(L.lidW * 0.72, 0.007 * S, 0.014 * S, 0.0025 * S, 1, 2.8);
    for (const rz of [L.lidD * 0.30, L.lidD * 0.70]) {
      const rib = makeMesh(`radio_lid_rib_${rz > L.lidD * 0.5 ? 2 : 1}`, lidRibGeo, matRubber);
      rib.position.set(0, L.lidThick + 0.002 * S, rz);
      lidOffset.add(rib);
    }
    lidRibGeo.dispose();
  }

  // --- Articulated Telescoping Whip Antenna (Behind Lid Hinge, Zero Sweep Collision) ---
  const antX = -L.bodyW * 0.36;
  const antZ = -L.bodyD * 0.42;
  const antBaseGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const antBase = makeMesh('radio_antenna_base', antBaseGeo, matDarkMetal);
  antBase.position.set(antX, L.topDeckY - 0.006 * S, antZ);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [antX, L.topDeckY + 0.014 * S, antZ], {
    role: 'whip_antenna',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-90, 25], z: [-35, 35] }
  }));
  const antOffset = makeOffsetGroup(antPivot, 'antenna_deploy_offset', {
    rot: [-0.08 - openAmount * 0.14, 0, 0.12 + openAmount * 0.10]
  });

  if (hasSolarRig) {
    const segCount = 3;
    const segLen = (0.072 + openAmount * 0.048) * S;
    let curY = 0;
    for (let i = 0; i < segCount; i++) {
      const rSeg = L.rAnt * (1 - i * 0.22);
      const rod = makeStrutBetween(
        `radio_antenna_seg_${i + 1}`,
        [0, curY, 0],
        [0, curY + segLen, 0],
        [rSeg, rSeg * 0.92],
        matMetal,
        { embedA: 0.006 * S, embedB: 0.004 * S, radialSeg: 10, parent: antOffset }
      );
      if (i === 0) markNamedPart(rod);
      curY += segLen;
    }
    const tipBall = makeMesh('radio_antenna_tip', new THREE.SphereGeometry(0.0085 * S, 10, 8), matAccent);
    tipBall.position.set(0, curY + 0.003 * S, 0);
    antOffset.add(tipBall);
  } else {
    const stubGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.0075 * S, 0.075 * S], [0.0055 * S, 0.088 * S], [0, 0.092 * S]
    ], 12);
    const stub = markNamedPart(makeMesh('radio_antenna_stub', stubGeo, matRubber));
    antOffset.add(stub);
    stubGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', lidOffset, [0, L.lidThick + (hasSolarRig ? 0.008 * S : 0.005 * S), L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY + 0.006 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('flashlight_fx', animGroup, [-L.bodyW * 0.5 - L.flashLen, L.bodyCenterY + 0.008 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider([chassisMesh, bayMesh], {
    name: 'col_radio_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crankArm, crankGrip], {
    name: 'col_radio_crank',
    type: 'box',
    parentNode: crankOffset,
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