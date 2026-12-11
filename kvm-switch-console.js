// Asset: kvm_switch_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// 1U Rackmount Flip-Up LCD KVM Switch Console with articulated hinge, keyboard/touchpad deck, port selector bank, and rear I/O bay.

export const meta = {
  id: 'kvm_switch_console',
  name: 'KVM Switch Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_console', 'interactive_switch', 'rackmount_hardware'],
  sceneTags: ['kvm', 'switch', 'console', 'server', 'rackmount', 'terminal', 'retro_tech', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front palm-rest deck for placing a USB dongle, diagnostic key, or small prop',
    top_stack: 'Top outer surface of the LCD lid for stacking diagnostic tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'retro_beige', 'industrial_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.06
    },
    portChannels: {
      type: 'select',
      group: 'structure',
      default: '8_port',
      options: ['4_port', '8_port', '16_port']
    },
    hasRackRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: '8-Port Datacenter Console',
      values: { colorway: 'datacenter_slate', accentColor: '', consoleWidth: 0.62, portChannels: '8_port', hasRackRails: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: '4-Port Closed Desktop KVM',
      values: { colorway: 'retro_beige', accentColor: '', consoleWidth: 0.48, portChannels: '4_port', hasRackRails: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: '16-Port Rackmount Master',
      values: { colorway: 'industrial_olive', accentColor: '', consoleWidth: 0.78, portChannels: '16_port', hasRackRails: true, openAmount: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Terminal',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', consoleWidth: 0.66, portChannels: '8_port', hasRackRails: true, openAmount: 0.80, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retro 16-Port Benchtop',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', consoleWidth: 0.54, portChannels: '16_port', hasRackRails: false, openAmount: 0.55, nightMode: false }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'network_patch_panel',
    'crt_diagnostic_monitor',
    'usb_hardware_dongle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'retro_beige', 'industrial_olive'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.48, 0.78, 0.62);
  const portChannels = pick(options.portChannels, ['4_port', '8_port', '16_port'], '8_port');
  const hasRackRails = options.hasRackRails !== undefined ? Boolean(options.hasRackRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, portChannels, hasRackRails, openAmount, nightMode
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
    datacenter_slate: {
      chassis: '#3A414A',
      bezel: '#252A31',
      keycap: '#525964',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      ledActive: '#00E5FF',
      ledStandby: '#56A846',
      screenBg: '#0C1622',
      screenFg: '#4BF2FF'
    },
    retro_beige: {
      chassis: '#D8CEB8',
      bezel: '#524C42',
      keycap: '#EAE2D2',
      metal: '#A6B0BA',
      brass: '#C9963B',
      ledActive: '#FF9E2C',
      ledStandby: '#56A846',
      screenBg: '#102216',
      screenFg: '#6BFF8E'
    },
    industrial_olive: {
      chassis: '#4C5848',
      bezel: '#2B302A',
      keycap: '#626B5E',
      metal: '#AEB6BE',
      brass: '#D4A24C',
      ledActive: '#FF9E2C',
      ledStandby: '#00E5FF',
      screenBg: '#161B12',
      screenFg: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const activeHex = resolveHex(accentColor, pal.ledActive);
  const portCount = portChannels === '4_port' ? 4 : portChannels === '16_port' ? 16 : 8;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

  const baseW = consoleWidth;
  const baseD = 0.44;
  const footH = 0.014;
  const baseH = 0.058;
  const deckRecessD = 0.016;
  const deckFloorY = footH + baseH - deckRecessD;
  const lidThick = 0.032;
  const lidW = baseW - 0.022;
  const lidD = baseD - 0.056;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.056;
  const maxOpenRad = (105 * Math.PI) / 180;

  const L = strictLayout({
    baseW, baseD, footH, baseH, deckRecessD, deckFloorY,
    lidThick, lidW, lidD, lidHingeY, lidHingeZ, maxOpenRad,
    portCount, smooth
  });

  const matChassis = makeMat('mat_kvm_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.56,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBezel = makeMat('mat_kvm_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.78, metalness: 0.04,
    microKind: 'rubber', weathering: 'none'
  });
  const matKeycap = makeMat('mat_kvm_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.54, metalness: 0.02
  });
  const matMetal = makeMat('mat_kvm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_kvm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_kvm_screen_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLedActive = makeMat('mat_kvm_led_active', 'emissive_core', {
    color: activeHex, roughness: 0.12, metalness: 0.10,
    emissive: activeHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: activeHex, dayEmissiveIntensity: 0.35,
    nightEmissive: activeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedStandby = makeMat('mat_kvm_led_standby', 'emissive_core', {
    color: pal.ledStandby, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledStandby, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.ledStandby, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ledStandby, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_kvm_osd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.screenFg;
    ctx2d.globalAlpha = 0.14;
    for (let y = 0; y < h; y += 6) ctx2d.fillRect(0, y, w, 2);
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = pal.screenFg;
    ctx2d.fillRect(12, 12, w - 24, 42);
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(`KVM-OSD // ${portCount}-CH MATRIX`, 24, 40, w - 48);

    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 16px monospace';
    const rows = Math.min(portCount, 8);
    for (let i = 0; i < rows; i++) {
      const ry = 76 + i * 26;
      const isActive = i === 2;
      if (isActive) {
        ctx2d.fillStyle = activeHex;
        ctx2d.fillRect(24, ry - 17, w - 48, 22);
        ctx2d.fillStyle = pal.screenBg;
      } else {
        ctx2d.fillStyle = pal.screenFg;
      }
      const chNum = String(i + 1).padStart(2, '0');
      const status = isActive ? 'ACTIVE [LINK]' : (i % 2 === 0 ? 'ONLINE' : 'STANDBY');
      ctx2d.fillText(`CH-${chNum}  NODE-SRV-${chNum}  ${status}`, 32, ry, w - 64);
    }

    ctx2d.fillStyle = activeHex;
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('F1:SCAN  F2:OSD  ESC:LOCK  60Hz 1280x1024', 24, h - 24, w - 48);
  }, {
    width: 512, height: 320, roughness: 0.18, metalness: 0.06,
    transparent: false,
    emissive: pal.screenFg, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: pal.screenFg, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.screenFg, nightEmissiveIntensity: 0.95
  });

  const matFrontBadge = makeCanvasDecal('mat_kvm_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText(`KVM-1U PRO // ${portCount}P`, 14, 40, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  const matRearLegend = makeCanvasDecal('mat_kvm_rear_legend', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(`KVM IN 1-${portCount} | CONSOLE | AC 100-240V`, 18, 42, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('CAUTION: GROUND CHASSIS BEFORE RACK SERVICE', 18, 74, w - 36);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const aHex = rHex(applied.accentColor, p.ledActive);
    if (matByName.mat_kvm_chassis) matByName.mat_kvm_chassis.color.set(p.chassis);
    if (matByName.mat_kvm_bezel) matByName.mat_kvm_bezel.color.set(p.bezel);
    if (matByName.mat_kvm_keycap) matByName.mat_kvm_keycap.color.set(p.keycap);
    if (matByName.mat_kvm_metal) matByName.mat_kvm_metal.color.set(p.metal);
    if (matByName.mat_kvm_brass) matByName.mat_kvm_brass.color.set(p.brass);
    if (matByName.mat_kvm_led_active) {
      matByName.mat_kvm_led_active.color.set(aHex);
      setDayEmissive(matByName.mat_kvm_led_active, aHex, 0.35);
      setNightEmissive(matByName.mat_kvm_led_active, aHex, 1.45);
    }
    if (matByName.mat_kvm_led_standby) {
      matByName.mat_kvm_led_standby.color.set(p.ledStandby);
      setDayEmissive(matByName.mat_kvm_led_standby, p.ledStandby, 0.22);
      setNightEmissive(matByName.mat_kvm_led_standby, p.ledStandby, 1.15);
    }
    if (matByName.mat_kvm_osd_screen) {
      setDayEmissive(matByName.mat_kvm_osd_screen, p.screenFg, 0.22);
      setNightEmissive(matByName.mat_kvm_osd_screen, p.screenFg, 0.95);
    }
  });

  // 1. Primary Base Chassis with upward-opening deck recess
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.026, L.deckRecessD, 0.008, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('kvm_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Rubber Isolator Feet (watertight lathe)
  const footGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.024, 0.004], [0.020, L.footH + 0.006], [0, L.footH + 0.006]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kvm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBezel);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048), 0, sz * (L.baseD * 0.5 - 0.048));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Pull Handle & Release Latch (+Z)
  const handleSpan = Math.min(L.baseW * 0.42, 0.26);
  const handleY = L.footH + L.baseH * 0.50;
  const handleZ = L.baseD * 0.5 + 0.026;
  makeStrutBetween('kvm_front_handle_bar', [-handleSpan * 0.5, handleY, handleZ], [handleSpan * 0.5, handleY, handleZ], 0.0085, matMetal, { parent: animGroup, embed: 0.004 });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`kvm_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleSpan * 0.5, handleY, L.baseD * 0.5 - 0.008],
      [sx * handleSpan * 0.5, handleY, handleZ],
      0.008, matMetal, { parent: animGroup, embed: 0.004 });
  }
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.016, 0.018, 0.004, 1, L.smooth));
  const latchMesh = markNamedPart(makeMesh('kvm_front_latch', latchGeo, matBrass));
  latchMesh.position.set(0, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.006);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  mountSurfaceDecal('kvm_front_badge_decal', baseMesh, matFrontBadge, [0.13, 0.028], {
    face: '+z',
    offsetUV: [L.baseW * 0.30, 0],
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 2. Keyboard & Touchpad Deck (inside recessed top bay, strictly below lidHingeY)
  const deckW = L.baseW - 0.072;
  const kbW = deckW * 0.94;
  const kbD = 0.165;
  const kbZ = 0.022;
  const kbTrayGeo = makeRoundedBox(kbW + 0.016, 0.008, kbD + 0.014, 0.003, 1, L.smooth);
  const kbTray = markNamedPart(makeMesh('kvm_keyboard_tray', kbTrayGeo, matBezel));
  kbTray.position.set(0, L.deckFloorY + 0.003, kbZ);
  animGroup.add(kbTray);
  kbTrayGeo.dispose();

  const mainKbW = kbW * 0.74;
  const numpadW = kbW * 0.21;
  const mainKbX = -kbW * 0.125;
  const numpadX = kbW * 0.385;
  const keyH = 0.0085;
  const keyY = L.deckFloorY + 0.009;

  for (let r = 0; r < 5; r++) {
    const rowZ = kbZ - kbD * 0.38 + r * (kbD * 0.19);
    const rowW = r === 4 ? mainKbW * 0.52 : mainKbW * 0.96;
    const rowGeo = bakeConvexEdgeHighlight(makeRoundedBox(rowW, keyH, 0.022, 0.0035, 1, 2.6));
    const rowMesh = makeMesh(`kvm_key_row_${r + 1}`, rowGeo, matKeycap);
    rowMesh.position.set(mainKbX, keyY, rowZ);
    animGroup.add(rowMesh);
    rowGeo.dispose();

    const npGeo = bakeConvexEdgeHighlight(makeRoundedBox(numpadW * 0.92, keyH, 0.022, 0.0035, 1, 2.6));
    const npMesh = makeMesh(`kvm_numpad_row_${r + 1}`, npGeo, matKeycap);
    npMesh.position.set(numpadX, keyY, rowZ);
    animGroup.add(npMesh);
    npGeo.dispose();
  }

  // Touchpad + L/R Mouse Buttons in front of keyboard
  const tpZ = kbZ + kbD * 0.5 + 0.056;
  const tpGeo = makeRecessedPanel(0.115, 0.010, 0.078, 0.008, 0.004, 0.002, { upAxis: '+y' });
  const tpMesh = markNamedPart(makeMesh('kvm_touchpad', tpGeo, matBezel));
  tpMesh.position.set(-0.025, L.deckFloorY + 0.004, tpZ);
  animGroup.add(tpMesh);
  tpGeo.dispose();

  const mouseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.007, 0.018, 0.0025, 1, 2.6));
  for (const sx of [-1, 1]) {
    const mBtn = makeMesh(`kvm_mouse_btn_${sx > 0 ? 'l' : 'r'}`, mouseBtnGeo, matKeycap);
    mBtn.position.set(-0.025 + sx * 0.029, L.deckFloorY + 0.006, tpZ + 0.052);
    animGroup.add(mBtn);
  }
  mouseBtnGeo.dispose();

  // Tactile Trackball Accent beside Touchpad
  const tbWellGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.022, 0.008], [0, 0.008]], 12);
  const tbWell = makeMesh('kvm_trackball_well', tbWellGeo, matBezel);
  tbWell.position.set(0.075, L.deckFloorY + 0.001, tpZ);
  const tbBall = makeMesh('kvm_trackball', new THREE.SphereGeometry(0.014, 10, 8), matBrass);
  tbBall.position.set(0.075, L.deckFloorY + 0.006, tpZ);
  animGroup.add(tbWell, tbBall);
  tbWellGeo.dispose();

  // 3. KVM Port Switch Control Strip (rear-top of keyboard deck, clear of closed lid)
  const swZ = kbZ - kbD * 0.5 - 0.044;
  const swStripW = deckW * 0.96;
  const swStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(swStripW, 0.009, 0.056, 0.003, 1, L.smooth));
  const swStrip = markNamedPart(makeMesh('kvm_switch_bank', swStripGeo, matBezel));
  swStrip.position.set(0, L.deckFloorY + 0.004, swZ);
  animGroup.add(swStrip);
  swStripGeo.dispose();

  const colsPerRow = L.portCount === 4 ? 4 : 8;
  const swRows = L.portCount === 16 ? 2 : 1;
  const swSpanW = swStripW * 0.72;
  const swStepX = swSpanW / Math.max(colsPerRow, 1);
  const btnW = Math.min(0.024, swStepX * 0.64);
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, 0.007, 0.015, 0.002, 1, 2.6));
  const ledGeo = new THREE.SphereGeometry(0.0038, 6, 5);

  for (let row = 0; row < swRows; row++) {
    const rz = swRows === 2 ? swZ + (row === 0 ? -0.013 : 0.013) : swZ + 0.004;
    for (let c = 0; c < colsPerRow; c++) {
      const idx = row * colsPerRow + c + 1;
      const bx = -swSpanW * 0.5 - 0.025 + (c + 0.5) * swStepX;
      const btn = makeMesh(`kvm_port_btn_${idx}`, btnGeo, idx === 3 ? matBrass : matKeycap);
      btn.position.set(bx, L.deckFloorY + 0.010, rz);
      animGroup.add(btn);

      const ledMat = idx === 3 ? matLedActive : (idx % 2 === 1 ? matLedStandby : matBezel);
      const led = makeMesh(`kvm_port_led_${idx}`, ledGeo, ledMat, false);
      led.position.set(bx, L.deckFloorY + 0.010, rz - 0.011);
      animGroup.add(led);
    }
  }
  btnGeo.dispose();
  ledGeo.dispose();

  // Rotary OSD Encoder Dial + Power Switch on right side of switch strip
  const dialGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.013, 0.009], [0, 0.009]], 12);
  const dialMesh = markNamedPart(makeMesh('kvm_osd_dial', dialGeo, matMetal));
  dialMesh.position.set(swStripW * 0.39, L.deckFloorY + 0.006, swZ);
  const pwrLed = makeMesh('kvm_power_led', new THREE.SphereGeometry(0.0048, 8, 6), matLedActive, false);
  pwrLed.position.set(swStripW * 0.455, L.deckFloorY + 0.010, swZ);
  animGroup.add(dialMesh, pwrLed);
  dialGeo.dispose();

  // 4. Optional 1U Rackmount Ears & Telescopic Slide Rails (hasRackRails)
  if (hasRackRails) {
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.024], [0.038, -0.024], [0.038, 0.024], [0, 0.024]],
      0.012, 0.003, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
    ));
    const screwGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.014], [0, 0.014]], 8);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.baseH * 0.64, L.baseD + 0.045, 0.0035, 1, L.smooth));
    const railInnerGeo = makeRoundedBox(0.008, L.baseH * 0.30, L.baseD + 0.025, 0.002, 1, 2.5);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ear = markNamedPart(makeMesh(`kvm_rack_ear_${tag}`, earGeo, matMetal));
      ear.position.set(sx * (L.baseW * 0.5 - 0.004), L.footH + L.baseH * 0.5, L.baseD * 0.5 - 0.018);
      if (sx < 0) ear.rotation.y = Math.PI;
      animGroup.add(ear);

      for (const sy of [-1, 1]) {
        const screw = makeMesh(`kvm_thumbscrew_${tag}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx * (L.baseW * 0.5 + 0.020), L.footH + L.baseH * 0.5 + sy * 0.013, L.baseD * 0.5 - 0.012);
        animGroup.add(screw);
      }

      const rail = markNamedPart(makeMesh(`kvm_slide_rail_${tag}`, railGeo, matMetal));
      rail.position.set(sx * (L.baseW * 0.5 + 0.007), L.footH + L.baseH * 0.5, -0.018);
      const railInner = makeMesh(`kvm_slide_guide_${tag}`, railInnerGeo, matBezel);
      railInner.position.set(sx * (L.baseW * 0.5 + 0.014), L.footH + L.baseH * 0.5, -0.018);
      animGroup.add(rail, railInner);
    }
    earGeo.dispose(); screwGeo.dispose(); railGeo.dispose(); railInnerGeo.dispose();
  }

  // 5. Rear -Z KVM I/O Bay (Back 3/4 Detail: Port Array, AC Inlet, Exhaust Louvers)
  const rearBayW = L.baseW - 0.06;
  const rearBayH = L.baseH * 0.76;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.018, 0.008, 0.009, 0.003, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('kvm_rear_io_bay', rearBayGeo, matBezel));
  rearBay.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.003);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearCols = L.portCount === 4 ? 4 : 8;
  const rearRows = L.portCount === 16 ? 2 : 1;
  const rearPortSpan = rearBayW * 0.56;
  const rearStep = rearPortSpan / Math.max(rearCols, 1);
  const dsubGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.026, rearStep * 0.72), 0.012, 0.012, 0.0025, 1, 2.5));

  for (let r = 0; r < rearRows; r++) {
    const py = rearRows === 2
      ? L.footH + L.baseH * 0.5 + (r === 0 ? 0.009 : -0.009)
      : L.footH + L.baseH * 0.5;
    for (let c = 0; c < rearCols; c++) {
      const px = -rearBayW * 0.44 + (c + 0.5) * rearStep;
      const portMesh = makeMesh(`kvm_rear_port_${r * rearCols + c + 1}`, dsubGeo, matMetal);
      portMesh.position.set(px, py, -L.baseD * 0.5 - 0.008);
      animGroup.add(portMesh);
    }
  }
  dsubGeo.dispose();

  // Rear AC Power Inlet & Exhaust Fan Grille
  const acInletGeo = makeRecessedPanel(0.044, 0.028, 0.014, 0.005, 0.008, 0.002, { upAxis: '-z' });
  const acInlet = markNamedPart(makeMesh('kvm_rear_ac_inlet', acInletGeo, matChassis));
  acInlet.position.set(rearBayW * 0.39, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  const louverGeo = makeRoundedBox(0.072, 0.004, 0.008, 0.001, 1, 2.4);
  for (let lv = 0; lv < 4; lv++) {
    const slat = makeMesh(`kvm_rear_louver_${lv + 1}`, louverGeo, matMetal);
    slat.position.set(rearBayW * 0.22, L.footH + L.baseH * 0.34 + lv * 0.007, -L.baseD * 0.5 - 0.006);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const groundLug = makeMesh('kvm_rear_ground_lug', makeLatheProfile([[0, 0], [0.006, 0], [0.006, 0.012], [0, 0.012]], 8), matBrass);
  groundLug.rotation.x = -Math.PI * 0.5;
  groundLug.position.set(rearBayW * 0.46, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.005);
  animGroup.add(groundLug);

  // Rear top silkscreen legend on -Z rear lip
  mountSurfaceDecal('kvm_rear_legend_decal', baseMesh, matRearLegend, [Math.min(L.baseW * 0.72, 0.42), 0.028], {
    face: '+y',
    offsetUV: [0, L.baseD * 0.5 - 0.026],
    surfaceOffset: 0.003,
    parent: animGroup
  });

  // 6. Twin Torque Hinge Knuckles & Articulated Flip-Up LCD Lid (lid_pivot -> lid_open_offset)
  const hingeGeo = makeLatheProfile([[0, -0.026], [0.014, -0.026], [0.016, -0.020], [0.016, 0.020], [0.014, 0.026], [0, 0.026]], 12);
  for (const sx of [-1, 1]) {
    const kn = markNamedPart(makeMesh(`kvm_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal));
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (L.lidW * 0.32), L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * L.maxOpenRad, 0, 0]
  });

  // LCD Lid Shell (recessed -Y inner display face)
  const lidGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.032, 0.012, 0.008, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('kvm_lcd_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner LCD Display Panel + Protective Glass (recessed cleanly inside -Y cavity)
  const screenW = L.lidW - 0.080;
  const screenH = L.lidD - 0.088;
  const screenBackGeo = makeRoundedBox(screenW, 0.004, screenH, 0.001, 1, 2.5);
  const screenBack = markNamedPart(makeMesh('kvm_lcd_panel', screenBackGeo, matBezel));
  screenBack.position.set(0, 0.011, L.lidD * 0.5 + 0.006);
  lidOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kvm_lcd_osd_decal', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.96], {
    face: '-y',
    surfaceOffset: 0.0025,
    parent: lidOffset
  });

  const glassGeo = makeRoundedBox(screenW * 0.98, 0.0025, screenH * 0.98, 0.001, 1, 2.4);
  const glassPane = makeMesh('kvm_lcd_glass', glassGeo, matGlass, false);
  glassPane.position.set(0, 0.0055, L.lidD * 0.5 + 0.006);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  // Miniature OSD Adjustment Buttons along lower LCD bezel
  const osdBtnGeo = makeRoundedBox(0.016, 0.004, 0.009, 0.0015, 1, 2.5);
  for (let ob = 0; ob < 4; ob++) {
    const obMesh = makeMesh(`kvm_osd_btn_${ob + 1}`, osdBtnGeo, matMetal);
    obMesh.position.set(-0.045 + ob * 0.030, 0.001, 0.022);
    lidOffset.add(obMesh);
  }
  osdBtnGeo.dispose();

  // Outer Lid Top Structural Spine, Corner Bumpers & Vent Ribs (Top-Down & Back-3/4 Polish)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.62, 0.008, L.lidD * 0.72, 0.004, 1, L.smooth));
  const spineMesh = markNamedPart(makeMesh('kvm_lid_outer_spine', spineGeo, matMetal));
  spineMesh.position.set(0, L.lidThick + 0.002, L.lidD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = makeRoundedBox(L.lidW * 0.48, 0.005, 0.010, 0.002, 1, 2.5);
  for (let rb = 0; rb < 3; rb++) {
    const rib = makeMesh(`kvm_lid_vent_rib_${rb + 1}`, ribGeo, matBezel);
    rib.position.set(0, L.lidThick + 0.006, L.lidD * 0.28 + rb * 0.026);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.012, 0.044, 0.006, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const bmp = makeMesh(`kvm_lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, bumperGeo, matBezel);
      bmp.position.set(sx * (L.lidW * 0.5 - 0.026), L.lidThick - 0.001, sz === 1 ? L.lidD - 0.026 : 0.028);
      lidOffset.add(bmp);
    }
  }
  bumperGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckFloorY + 0.006, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_kvm_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_kvm_lid',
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