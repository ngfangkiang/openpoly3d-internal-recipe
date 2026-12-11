// Asset: tactical_radio_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Ruggedized tactical field transceiver with hinged top cipher lid, whip antenna, optional sat-dish & PTT handset.

export const meta = {
  id: 'tactical_radio_unit',
  name: 'Tactical Radio Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_comms', 'customizable_colorway'],
  sceneTags: ['tactical', 'radio', 'comms', 'military', 'retro_tech', 'prop', 'transceiver', 'field_gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top recessed cipher bay for tactical encryption modules or field manuals',
    top_stack: 'Armored top lid deck for stacking spare battery packs or field beacons',
    slot_1: 'Left side cradle slot for attaching a tactical PTT handset or secondary walkie-talkie'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'night_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.70,
      step: 0.04
    },
    hasSatDish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandset: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Field Olive Transceiver',
      values: { colorway: 'olive_drab', accentColor: '', chassisWidth: 0.56, hasSatDish: true, hasHandset: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Recon Pack',
      values: { colorway: 'night_ops', accentColor: '', chassisWidth: 0.46, hasSatDish: false, hasHandset: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Desert Command Station',
      values: { colorway: 'desert_tan', accentColor: '', chassisWidth: 0.70, hasSatDish: true, hasHandset: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Ops Active Link',
      values: { colorway: 'night_ops', accentColor: '#00E5FF', chassisWidth: 0.60, hasSatDish: true, hasHandset: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Light Desert Relay',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', chassisWidth: 0.52, hasSatDish: false, hasHandset: true, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'field_battery_pack',
    'tactical_ammo_crate',
    'portable_radar_beacon',
    'military_field_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'night_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.46, 0.70, 0.56);
  const hasSatDish = options.hasSatDish !== undefined ? Boolean(options.hasSatDish) : true;
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasSatDish, hasHandset, openAmount, nightMode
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
    olive_drab: { chassis: '#4E5D46', rubber: '#262B30', metal: '#4C545E', brass: '#D4A24C', panel: '#313934', emissive: '#FF9E2C', lcdBg: '#16281E', lcdFg: '#58F287' },
    desert_tan: { chassis: '#A9926E', rubber: '#332E28', metal: '#58534C', brass: '#D9A84E', panel: '#3D3830', emissive: '#FF9E2C', lcdBg: '#231F16', lcdFg: '#FFC247' },
    night_ops:  { chassis: '#343B46', rubber: '#1B1F26', metal: '#5E6A78', brass: '#9FB1C4', panel: '#222832', emissive: '#00E5FF', lcdBg: '#0E1C28', lcdFg: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const footH = 0.034;
  const battH = 0.115;
  const bodyW = chassisWidth;
  const bodyH = 0.275;
  const bodyD = 0.34;
  const topBayH = 0.072;
  const lidH = 0.044;
  const bodyBotY = footH + battH;
  const topBayY = bodyBotY + bodyH;
  const lidHingeY = topBayY + topBayH;
  const lidHingeZ = -bodyD * 0.5 + 0.016;
  const lidW = bodyW - 0.024;
  const lidD = bodyD - 0.020;
  const recessBorder = 0.026;
  const frontRecessD = 0.026;
  const screenW = bodyW * 0.44;
  const screenH = bodyH * 0.34;
  const speakerDia = Math.min(bodyW * 0.26, bodyH * 0.44);
  const rMast = 0.016;
  const whipLen = 0.58;
  const rDish = 0.125;

  const L = strictLayout({
    footH, battH, bodyW, bodyH, bodyD, topBayH, lidH,
    bodyBotY, topBayY, lidHingeY, lidHingeZ, lidW, lidD,
    recessBorder, frontRecessD, screenW, screenH, speakerDia,
    rMast, whipLen, rDish, hasSatDish, hasHandset
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const matChassis = makeMat('mat_radio_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.62,
    metalness: 0.14,
    hdrMetalness: 0.24,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPanel = makeMat('mat_radio_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.54,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#A8D8EA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_radio_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_radio_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CH-07  AES-256', 24, 52, w - 48);
    ctx2d.font = 'bold 62px monospace';
    ctx2d.fillText('148.850 MHz', 24, 134, w - 48);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TX: READY   PWR: 94%', 24, 184, w - 180);
    for (let bi = 0; bi < 6; bi++) {
      const bh = 16 + bi * 8;
      ctx2d.fillStyle = bi < 5 ? pal.lcdFg : 'rgba(255,255,255,0.22)';
      ctx2d.fillRect(w - 134 + bi * 18, h - 26 - bh, 12, bh);
    }
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: pal.lcdFg,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.lcdFg,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.lcdFg,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpeakerDecal = makeCanvasDecal('mat_radio_speaker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7884';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0D1014';
    const step = 22;
    for (let y = 38; y <= h - 38; y += step) {
      for (let x = 38; x <= w - 38; x += step) {
        const dx = x - w * 0.5;
        const dy = y - h * 0.5;
        if (Math.hypot(dx, dy) < w * 0.36) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 6.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.58,
    metalness: 0.22
  });

  const matLidDecal = makeCanvasDecal('mat_radio_lid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6D6A8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E6D6A8';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('TAC-COM MK.IV', 36, 98, w - 72);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('UHF / SAT-LINK // MIL-810', 36, 152, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(36, 178, w - 72, 16);
  }, {
    width: 512,
    height: 224,
    roughness: 0.52,
    metalness: 0.12
  });

  const matRearDecal = makeCanvasDecal('mat_radio_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232629';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(8, 8, w - 16, 30);
    ctx2d.fillStyle = '#191C1F';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CAUTION // 24V LI-ION', 18, 30, w - 36);
    ctx2d.fillStyle = '#D8DEE6';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('FIELD BATTERY PACK', 18, 74, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SN-0492-RT  IP67 SEALED', 18, 108, w - 36);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.44,
    metalness: 0.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_radio_chassis) matByName.mat_radio_chassis.color.set(p.chassis);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_panel) matByName.mat_radio_panel.color.set(p.panel);
    if (matByName.mat_radio_emissive) {
      matByName.mat_radio_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_radio_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_radio_emissive, gHex, 1.45);
    }
    if (matByName.mat_radio_screen_decal) {
      const lcdGlow = rHex(applied.accentColor, p.lcdFg);
      setDayEmissive(matByName.mat_radio_screen_decal, lcdGlow, 0.22);
      setNightEmissive(matByName.mat_radio_screen_decal, lcdGlow, 1.15);
    }
  });

  // --- 1. Rubber Feet & Lower Battery Pack ---
  const footGeo = makeRoundedBox(0.088, L.footH, 0.088, 0.012, 2, 2.35);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.054));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012, L.battH, L.bodyD - 0.012, 0.016, 2, smoothVal));
  const battMesh = markNamedPart(makeMesh('radio_battery_pack', battGeo, matPanel));
  battMesh.position.set(0, L.footH + L.battH * 0.5, 0);
  animGroup.add(battMesh);
  battGeo.dispose();

  mountSurfaceDecal('radio_rear_warning', battMesh, matRearDecal, [L.bodyW * 0.44, L.battH * 0.58], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const battLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.068, 0.052, 0.006, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`radio_battery_latch_${sx > 0 ? 'l' : 'r'}`, battLatchGeo, matMetal);
    latch.position.set(sx * (L.bodyW * 0.5 - 0.002), L.footH + L.battH * 0.62, 0);
    animGroup.add(latch);
  }
  battLatchGeo.dispose();

  // --- 2. Main Transceiver Chassis & Front Recessed Control Bay ---
  const mainBodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.frontRecessD, 0.014, { upAxis: '+z' });
  const mainBody = markNamedPart(makeMesh('radio_main_chassis', mainBodyGeo, matChassis));
  mainBody.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(mainBody);
  mainBodyGeo.dispose();

  const frontFacePlateW = L.bodyW - L.recessBorder * 2 - 0.012;
  const frontFacePlateH = L.bodyH - L.recessBorder * 2 - 0.012;
  const frontFacePlateD = 0.016;
  const frontPlateZ = L.bodyD * 0.5 - L.frontRecessD + frontFacePlateD * 0.5;
  const frontPlateY = L.bodyBotY + L.bodyH * 0.5;
  const frontPlateGeo = makeRoundedBox(frontFacePlateW, frontFacePlateH, frontFacePlateD, 0.005, 1, 2.6);
  const frontPlate = markNamedPart(makeMesh('radio_front_faceplate', frontPlateGeo, matPanel));
  frontPlate.position.set(0, frontPlateY, frontPlateZ);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const frontSurfaceZ = frontPlateZ + frontFacePlateD * 0.5;

  // LCD Display + Bezel + Protective Glass
  const lcdX = -frontFacePlateW * 0.16;
  const lcdY = frontFacePlateH * 0.18;
  mountSurfaceDecal('radio_lcd_screen', frontPlate, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    offsetUV: [lcdX, lcdY],
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const bezelGeo = makeRecessedPanel(L.screenW + 0.022, L.screenH + 0.022, 0.016, 0.009, 0.010, 0.004, { upAxis: '+z', omitBack: true });
  const lcdBezel = makeMesh('radio_lcd_bezel', bezelGeo, matMetal);
  lcdBezel.position.set(lcdX, frontPlateY + lcdY, frontSurfaceZ + 0.004);
  animGroup.add(lcdBezel);
  bezelGeo.dispose();

  const glassGeo = makeRoundedBox(L.screenW + 0.004, L.screenH + 0.004, 0.004, 0.002, 1, 2.5);
  const lcdGlass = makeMesh('radio_lcd_glass', glassGeo, matGlass, false);
  lcdGlass.position.set(lcdX, frontPlateY + lcdY, frontSurfaceZ + 0.011);
  animGroup.add(lcdGlass);
  glassGeo.dispose();

  // Circular Speaker Grille (Left-Lower Front)
  const spkX = -frontFacePlateW * 0.28;
  const spkY = -frontFacePlateH * 0.24;
  mountSurfaceDecal('radio_speaker_grille', frontPlate, matSpeakerDecal, [L.speakerDia, L.speakerDia], {
    face: '+z',
    shape: 'circle',
    offsetUV: [spkX, spkY],
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const spkRingGeo = new THREE.TorusGeometry(L.speakerDia * 0.51, 0.006, 8, 22);
  const spkRing = makeMesh('radio_speaker_ring', spkRingGeo, matMetal);
  spkRing.position.set(spkX, frontPlateY + spkY, frontSurfaceZ + 0.005);
  animGroup.add(spkRing);
  spkRingGeo.dispose();

  // Rotary Tuning Knobs (Right Front Column)
  const rKnob = 0.024;
  const knobProfile = [
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.12, 0.007],
    [rKnob * 0.96, 0.010], [rKnob * 0.92, 0.026], [rKnob * 0.78, 0.030], [0, 0.030]
  ];
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobProfile, 14));
  const knobCapGeo = makeRoundedBox(0.005, 0.014, 0.006, 0.002, 1, 2.5);
  const knobX = frontFacePlateW * 0.30;
  const knobYs = [frontPlateY + frontFacePlateH * 0.24, frontPlateY - frontFacePlateH * 0.02, frontPlateY - frontFacePlateH * 0.28];

  for (const [ki, ky] of knobYs.entries()) {
    const knob = markNamedPart(makeMesh(`radio_rotary_knob_${ki + 1}`, knobGeo, ki === 0 ? matBrass : matMetal));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(knobX, ky, frontSurfaceZ - 0.002);
    animGroup.add(knob);

    const pip = makeMesh(`radio_knob_pip_${ki + 1}`, knobCapGeo, matEmissive, false);
    pip.position.set(knobX, ky + rKnob * 0.36, frontSurfaceZ + 0.029);
    animGroup.add(pip);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Toggle Switches & Status LEDs (Center-Lower Front)
  const ledGeo = new THREE.SphereGeometry(0.009, 10, 8);
  const ledCollarGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.006], [0.008, 0.008], [0, 0.008]], 10);
  const toggleBaseGeo = makeRoundedBox(0.022, 0.032, 0.012, 0.004, 1, 2.5);
  const toggleStickGeo = makeLatheProfile([[0, 0], [0.0045, 0], [0.006, 0.024], [0, 0.026]], 8);

  for (const [li, lx] of [-0.036, 0.0, 0.036].entries()) {
    const ledX = frontFacePlateW * 0.04 + lx;
    const ledY = frontPlateY - frontFacePlateH * 0.14;
    const collar = makeMesh(`radio_led_collar_${li + 1}`, ledCollarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(ledX, ledY, frontSurfaceZ - 0.001);
    animGroup.add(collar);

    const led = makeMesh(`radio_status_led_${li + 1}`, ledGeo, matEmissive, false);
    led.position.set(ledX, ledY, frontSurfaceZ + 0.008);
    animGroup.add(led);
  }
  for (const [ti, tx] of [-0.024, 0.024].entries()) {
    const swX = frontFacePlateW * 0.04 + tx;
    const swY = frontPlateY - frontFacePlateH * 0.31;
    const swBase = makeMesh(`radio_toggle_base_${ti + 1}`, toggleBaseGeo, matMetal);
    swBase.position.set(swX, swY, frontSurfaceZ + 0.004);
    animGroup.add(swBase);

    const swStick = makeMesh(`radio_toggle_lever_${ti + 1}`, toggleStickGeo, matBrass);
    swStick.rotation.x = Math.PI * 0.5 + (ti === 0 ? -0.35 : 0.32);
    swStick.position.set(swX, swY, frontSurfaceZ + 0.008);
    animGroup.add(swStick);
  }
  ledGeo.dispose(); ledCollarGeo.dispose(); toggleBaseGeo.dispose(); toggleStickGeo.dispose();

  // --- 3. Corner Roll-Cage Bumpers, Side Carry Handles & Rear Heat-Sink ---
  const bumperGeo = makeRoundedBox(0.038, L.bodyH + 0.032, 0.038, 0.012, 2, 2.35);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`radio_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.004), L.bodyBotY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.004));
      animGroup.add(bumper);
    }

    // Twin side roll-bar carry handles (completely clear of top hinged lid arc)
    const hx = sx * (L.bodyW * 0.5 + 0.002);
    const hxOut = sx * (L.bodyW * 0.5 + 0.042);
    const hyTop = L.bodyBotY + L.bodyH * 0.74;
    const hyBot = L.bodyBotY + L.bodyH * 0.26;
    const handlePts = [
      [hx, hyBot, 0.055],
      [hxOut, hyBot, 0.055],
      [hxOut, hyTop, 0.055],
      [hx, hyTop, 0.055]
    ];
    const sideHandleGeo = makeTaperedTube(handlePts, 0.011, 16, 8, { profile: 'round' });
    const sideHandle = markNamedPart(makeMesh(`radio_side_handle_${sx > 0 ? 'l' : 'r'}`, sideHandleGeo, matMetal));
    animGroup.add(sideHandle);
    sideHandleGeo.dispose();
  }
  bumperGeo.dispose();

  // Rear Aluminum Heat-Sink Fin Array & Harness D-Rings (Back-3/4 Polish)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, L.bodyH * 0.64, 0.026, 0.003, 1, 2.6));
  const finCount = 7;
  const finSpan = L.bodyW * 0.56;
  for (let fi = 0; fi < finCount; fi++) {
    const fx = -finSpan * 0.5 + (finSpan / (finCount - 1)) * fi;
    const fin = makeMesh(`radio_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.bodyBotY + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.008);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024, 0.0055, 8, 14);
  for (const sx of [-1, 1]) {
    const dRing = makeMesh(`radio_rear_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
    dRing.position.set(sx * (L.bodyW * 0.36), L.bodyBotY + L.bodyH * 0.76, -L.bodyD * 0.5 - 0.014);
    animGroup.add(dRing);
  }
  dRingGeo.dispose();

  // --- 4. Top Recessed Cipher Bay (+Y Cavity) & Hinged Protective Lid (`lid_pivot`) ---
  const topBayGeo = makeRecessedPanel(L.bodyW - 0.014, L.topBayH, L.bodyD - 0.014, 0.032, L.topBayH * 0.72, 0.010, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('radio_top_cipher_bay', topBayGeo, matChassis));
  topBay.position.set(0, L.topBayY + L.topBayH * 0.5, 0);
  animGroup.add(topBay);
  topBayGeo.dispose();

  // Interior Cipher Module inside Top Bay
  const cipherDeckY = L.topBayY + L.topBayH * 0.36;
  const cipherModuleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.024, L.bodyD * 0.48, 0.006, 1, 2.6));
  const cipherModule = markNamedPart(makeMesh('radio_cipher_module', cipherModuleGeo, matPanel));
  cipherModule.position.set(-L.bodyW * 0.08, cipherDeckY, 0.01);
  animGroup.add(cipherModule);
  cipherModuleGeo.dispose();

  const keyBtnGeo = makeRoundedBox(0.026, 0.012, 0.022, 0.003, 1, 2.5);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const kb = makeMesh(`radio_cipher_key_${row}_${col}`, keyBtnGeo, (row === 0 && col === 3) ? matEmissive : matRubber, false);
      kb.position.set(-L.bodyW * 0.21 + col * 0.042, cipherDeckY + 0.014, -0.025 + row * 0.042);
      animGroup.add(kb);
    }
  }
  keyBtnGeo.dispose();

  const coreBarGeo = makeRoundedBox(0.064, 0.018, 0.095, 0.006, 1, 2.5);
  const cipherCore = makeMesh('radio_cipher_core', coreBarGeo, matEmissive, false);
  cipherCore.position.set(L.bodyW * 0.26, cipherDeckY + 0.004, 0.0);
  animGroup.add(cipherCore);
  coreBarGeo.dispose();

  // Hinged Lid Pivot at Upper-Rear Rim (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.036], [0.015, -0.036], [0.015, 0.036], [0, 0.036]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`radio_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.30), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.012, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('radio_armored_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.008);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded Strengthening Ribs on Lid Top
  const lidRibGeo = makeRoundedBox(0.022, 0.012, L.lidD * 0.82, 0.004, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`radio_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matRubber);
    rib.position.set(sx * (L.lidW * 0.41), L.lidH + 0.002, L.lidD * 0.5 - 0.008);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  mountSurfaceDecal('radio_lid_stencil', lidMesh, matLidDecal, [L.lidW * 0.68, L.lidD * 0.56], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // Twin Front Snap-Latch Clasps on Lid
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.056, 0.020, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`radio_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * (L.lidW * 0.28), 0.004, L.lidD - 0.006);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // --- 5. Left-Rear Articulated Whip Antenna (`antenna_pivot`, Clear of Lid Arc) ---
  const antMountX = -L.bodyW * 0.5 - 0.026;
  const antMountY = L.topBayY + L.topBayH * 0.52;
  const antMountZ = -L.bodyD * 0.5 + 0.052;

  const antBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.068, 0.058, 0.008, 1, 2.6));
  const antBracket = makeMesh('radio_antenna_bracket', antBracketGeo, matMetal);
  antBracket.position.set(antMountX + 0.012, antMountY, antMountZ);
  animGroup.add(antBracket);
  antBracketGeo.dispose();

  const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [antMountX, antMountY + 0.032, antMountZ], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 15] }
  }));

  const whipProfile = [
    [0, 0], [L.rMast * 1.15, 0], [L.rMast * 1.15, 0.038],
    [L.rMast * 0.85, 0.046], [L.rMast * 0.85, 0.092],
    [L.rMast * 0.52, 0.105], [L.rMast * 0.36, L.whipLen * 0.55],
    [L.rMast * 0.22, L.whipLen], [0, L.whipLen]
  ];
  const whipGeo = makeLatheProfile(whipProfile, 12);
  const whipMesh = markNamedPart(makeMesh('radio_whip_antenna', whipGeo, matMetal));
  antPivot.add(whipMesh);
  whipGeo.dispose();

  const tipBeaconGeo = new THREE.SphereGeometry(0.012, 10, 8);
  const tipBeacon = makeMesh('radio_antenna_beacon', tipBeaconGeo, matEmissive, false);
  tipBeacon.position.set(0, L.whipLen + 0.004, 0);
  antPivot.add(tipBeacon);
  tipBeaconGeo.dispose();

  // --- 6. Optional Folding Tactical Satellite Dish (`hasSatDish`, Right-Rear Clear of Lid) ---
  if (hasSatDish) {
    const satMountX = L.bodyW * 0.5 + 0.028;
    const satMountY = L.topBayY + L.topBayH * 0.45;
    const satMountZ = -L.bodyD * 0.5 + 0.056;

    const satBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.072, 0.062, 0.008, 1, 2.6));
    const satBracket = makeMesh('radio_sat_bracket', satBracketGeo, matMetal);
    satBracket.position.set(satMountX - 0.012, satMountY, satMountZ);
    animGroup.add(satBracket);
    satBracketGeo.dispose();

    const mastTopPos = [satMountX + 0.012, satMountY + 0.24, satMountZ - 0.012];
    makeStrutBetween('radio_sat_mast', [satMountX, satMountY + 0.01, satMountZ], mastTopPos, [0.014, 0.012], matMetal, { embed: 0.012, parent: animGroup });

    const dishHost = mountPivotAtLocal('sat_dish_pivot', animGroup, mastTopPos, {
      role: 'radar_dish',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-45, 35], y: [-120, 120] }
    });
    const dishOffset = makeOffsetGroup(dishHost, 'sat_dish_aim_offset', { rot: [0.58, -0.22, 0] });

    const dishProfile = [
      [0, 0.0],
      [L.rDish * 0.28, 0.004],
      [L.rDish * 0.62, 0.016],
      [L.rDish * 0.94, 0.036],
      [L.rDish, 0.046],
      [L.rDish * 0.96, 0.052],
      [L.rDish * 0.58, 0.024],
      [L.rDish * 0.22, 0.012],
      [0, 0.010]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 22);
    const dishMesh = markNamedPart(makeMesh('radio_sat_dish', dishGeo, matChassis));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const lnbGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.016, 0], [0.014, 0.028], [0.008, 0.034], [0, 0.034]], 10));
    const lnb = makeMesh('radio_sat_lnb', lnbGeo, matBrass);
    lnb.position.set(0, 0.088, 0);
    dishOffset.add(lnb);
    lnbGeo.dispose();

    for (let si = 0; si < 3; si++) {
      const ang = (si * Math.PI * 2) / 3 + 0.35;
      const sx = Math.cos(ang) * L.rDish * 0.78;
      const sz = Math.sin(ang) * L.rDish * 0.78;
      makeStrutBetween(`radio_sat_strut_${si + 1}`, [sx, 0.034, sz], [0, 0.096, 0], 0.0045, matMetal, { embed: 0.008, parent: dishOffset });
    }
  }

  // --- 7. Optional Side Tactical PTT Handset & Coiled Cord (`hasHandset`) ---
  const cradleX = -L.bodyW * 0.5 - 0.044;
  const cradleY = L.bodyBotY + L.bodyH * 0.52;
  const cradleZ = -0.028;

  if (hasHandset) {
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.020, 0.038, 0.005, 1, 2.5));
    for (const [hi, hy] of [cradleY + 0.068, cradleY - 0.068].entries()) {
      const hook = makeMesh(`radio_cradle_hook_${hi + 1}`, hookGeo, matMetal);
      hook.position.set(cradleX + 0.020, hy, cradleZ);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    const handsetPts = [
      [cradleX - 0.008, cradleY - 0.095, cradleZ],
      [cradleX - 0.022, cradleY - 0.040, cradleZ],
      [cradleX - 0.022, cradleY + 0.040, cradleZ],
      [cradleX - 0.008, cradleY + 0.095, cradleZ]
    ];
    const handsetGripGeo = makeTaperedTube(handsetPts, [0.022, 0.018, 0.018, 0.022], 14, 10, { profile: 'round' });
    const handsetGrip = markNamedPart(makeMesh('radio_handset_body', handsetGripGeo, matRubber));
    animGroup.add(handsetGrip);
    handsetGripGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.018], [0.022, 0.026], [0, 0.026]], 14));
    for (const [ci, cy] of [cradleY + 0.092, cradleY - 0.092].entries()) {
      const cup = makeMesh(`radio_handset_cup_${ci + 1}`, cupGeo, matPanel);
      cup.rotation.z = -Math.PI * 0.5;
      cup.position.set(cradleX - 0.014, cy, cradleZ);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const pttGeo = makeRoundedBox(0.014, 0.046, 0.018, 0.004, 1, 2.5);
    const pttBtn = makeMesh('radio_handset_ptt', pttGeo, matBrass);
    pttBtn.position.set(cradleX - 0.036, cradleY + 0.010, cradleZ + 0.008);
    animGroup.add(pttBtn);
    pttGeo.dispose();

    // Helical Coiled Cable from Handset Bottom to Front-Left Jack
    const cordPts = [];
    const cordSegs = 28;
    const pStart = [cradleX - 0.006, cradleY - 0.112, cradleZ];
    const pEnd = [-L.bodyW * 0.5 + 0.006, L.bodyBotY + 0.048, L.bodyD * 0.5 - 0.052];
    for (let ci = 0; ci <= cordSegs; ci++) {
      const t = ci / cordSegs;
      const env = Math.sin(t * Math.PI);
      const helix = t * Math.PI * 2 * 5.0;
      const cx = pStart[0] + (pEnd[0] - pStart[0]) * t - env * 0.028 + Math.cos(helix) * 0.008 * env;
      const cy = pStart[1] + (pEnd[1] - pStart[1]) * t - env * 0.046 + Math.sin(helix) * 0.008 * env;
      const cz = pStart[2] + (pEnd[2] - pStart[2]) * t;
      cordPts.push([cx, cy, cz]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0055, 28, 6, { profile: 'round' });
    const cordMesh = makeMesh('radio_handset_cord', cordGeo, matRubber);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.topBayY + L.topBayH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006, L.lidD * 0.5 - 0.008], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [cradleX - 0.015, cradleY, cradleZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([battMesh, mainBody, topBay], {
    name: 'col_radio_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_radio_lid',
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