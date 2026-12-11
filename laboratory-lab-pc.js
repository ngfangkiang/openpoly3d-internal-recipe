// Asset: laboratory_lab_pc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clinical-lab-pro desktop workstation with tilting CRT/LCD telemetry monitor,
// sliding motorized data drive tray, mechanical keyboard, mouse, and optional bio-analyzer pod.

export const meta = {
  id: 'laboratory_lab_pc',
  name: 'Laboratory Lab PC',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_tabletop',
    'interactive_terminal',
    'openable_drive_tray',
    'customizable_colorway'
  ],
  sceneTags: [
    'laboratory',
    'lab',
    'pc',
    'computer',
    'workstation',
    'science',
    'terminal',
    'retro_tech',
    'clinical_lab_pro'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the motorized lab drive tray for data cartridges or sample chips',
    top_stack: 'Top deck of the monitor housing for lab notes, sensor pods, or small props',
    slot_1: 'Right-side desk pad anchor next to the keyboard for mouse, scanner, or sample vial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_ivory',
      options: ['clinical_ivory', 'bioscience_teal', 'obsidian_telemetry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monitorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    hasSideAnalyzer: {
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
      step: 0.2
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
      label: 'Clinical Ivory Lab PC',
      values: {
        colorway: 'clinical_ivory',
        accentColor: '',
        monitorWidth: 0.44,
        hasSideAnalyzer: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bench Terminal',
      values: {
        colorway: 'bioscience_teal',
        accentColor: '',
        monitorWidth: 0.36,
        hasSideAnalyzer: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Wide Telemetry Rig',
      values: {
        colorway: 'obsidian_telemetry',
        accentColor: '',
        monitorWidth: 0.56,
        hasSideAnalyzer: true,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Shift Bio-Lab',
      values: {
        colorway: 'obsidian_telemetry',
        accentColor: '#00E5FF',
        monitorWidth: 0.48,
        hasSideAnalyzer: true,
        openAmount: 0.6,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Amber Cleanroom Console',
      values: {
        colorway: 'clinical_ivory',
        accentColor: '#FF9E2C',
        monitorWidth: 0.52,
        hasSideAnalyzer: false,
        openAmount: 0.4,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'lab_microscope_rig',
    'specimen_cryo_rack',
    'laboratory_work_bench',
    'oscilloscope_sensor_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_ivory', 'bioscience_teal', 'obsidian_telemetry'], 'clinical_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monitorWidth = clamp(options.monitorWidth, 0.36, 0.56, 0.44);
  const hasSideAnalyzer = options.hasSideAnalyzer !== undefined ? Boolean(options.hasSideAnalyzer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, monitorWidth, hasSideAnalyzer, openAmount, nightMode, scale: scaleVal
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
    clinical_ivory: {
      body: '#E6E9EE',
      trim: '#4A5563',
      rubber: '#2B3038',
      metal: '#B8C4D0',
      keyAccent: '#2F6FD6',
      glow: '#00E5FF',
      screenBg: '#0B1A24'
    },
    bioscience_teal: {
      body: '#D8E7E6',
      trim: '#2D4B52',
      rubber: '#222D32',
      metal: '#A9BAC6',
      keyAccent: '#3B8C5A',
      glow: '#38F2A8',
      screenBg: '#091E1C'
    },
    obsidian_telemetry: {
      body: '#3C434F',
      trim: '#252A33',
      rubber: '#1B1F26',
      metal: '#9AA8B8',
      keyAccent: '#C93B4B',
      glow: '#FF9E2C',
      screenBg: '#11161F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const monW = monitorWidth * S;
  const monH = monW * 0.74;
  const monBezelD = 0.085 * S;
  const monRearD = 0.165 * S;
  const baseW = Math.max(monW + 0.08 * S, 0.50 * S);
  const baseH = 0.132 * S;
  const baseD = 0.36 * S;
  const baseZ = -0.08 * S;
  const footH = 0.020 * S;
  const rFoot = 0.024 * S;
  const baseTopY = footH + baseH;
  const standPlinthH = 0.024 * S;
  const standNeckH = 0.082 * S;
  const monPivotY = baseTopY + standPlinthH + standNeckH;
  const monPivotZ = baseZ - 0.015 * S;
  const screenW = monW - 0.082 * S;
  const screenH = monH - 0.088 * S;
  const trayW = 0.175 * S;
  const trayH = 0.036 * S;
  const trayD = 0.16 * S;
  const trayStroke = 0.125 * S;
  const trayX = -baseW * 0.24;
  const trayY = footH + baseH * 0.62;
  const kbW = 0.38 * S;
  const kbH = 0.028 * S;
  const kbD = 0.145 * S;
  const kbX = -0.03 * S;
  const kbZ = baseZ + baseD * 0.5 + 0.115 * S;
  const padW = 0.155 * S;
  const padD = 0.165 * S;
  const padX = kbX + kbW * 0.5 + padW * 0.5 + 0.025 * S;
  const padZ = kbZ + 0.005 * S;
  const podW = 0.155 * S;
  const podH = 0.195 * S;
  const podD = 0.23 * S;
  const podX = -baseW * 0.5 - podW * 0.5 - 0.022 * S;
  const podZ = baseZ + 0.02 * S;

  const L = strictLayout({
    S, monW, monH, monBezelD, monRearD,
    baseW, baseH, baseD, baseZ, footH, rFoot, baseTopY,
    standPlinthH, standNeckH, monPivotY, monPivotZ,
    screenW, screenH, trayW, trayH, trayD, trayStroke, trayX, trayY,
    kbW, kbH, kbD, kbX, kbZ, padW, padD, padX, padZ,
    podW, podH, podD, podX, podZ, hasSideAnalyzer
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const matBody = makeMat('mat_pc_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.06
  });
  const matRubber = makeMat('mat_pc_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pc_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matKeyAccent = makeMat('mat_pc_key_accent', 'cloth_accent', {
    color: pal.keyAccent, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
    color: '#9ED8F5', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matGlow = makeMat('mat_pc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.14)';
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 48);
      ctx2d.lineTo(gx, h - 42);
      ctx2d.stroke();
    }
    for (let gy = 56; gy < h - 42; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(20, gy);
      ctx2d.lineTo(w - 20, gy);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.fillRect(16, 14, w - 32, 28);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LAB-OS v4.2 // BIO-TELEMETRY', 26, 34, w - 160);
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('SYNC OK', w - 108, 34, 86);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    for (let i = 0; i <= 84; i++) {
      const t = i / 84;
      const px = 26 + t * (w * 0.58);
      const wave = Math.sin(t * Math.PI * 6) * 34 * Math.exp(-Math.pow((t - 0.45) * 2.2, 2))
        + Math.sin(t * Math.PI * 14) * 10;
      const py = h * 0.40 - wave;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const px = 26 + t * (w * 0.58);
      const py = h * 0.68 + Math.cos(t * Math.PI * 8) * 18;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const bx0 = w * 0.67;
    const bars = [0.72, 0.48, 0.90, 0.62, 0.80, 0.36];
    for (let i = 0; i < bars.length; i++) {
      const bh = bars[i] * 148;
      ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#56A846';
      ctx2d.fillRect(bx0 + i * 22, h * 0.74 - bh, 14, bh);
    }

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx2d.fillRect(16, h - 36, w - 32, 24);
    ctx2d.fillStyle = '#B8E8FF';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('TEMP 21.4C   |   pH 7.02   |   CH-A 48.2kHz', 26, h - 19, w - 52);
  }, {
    width: 512,
    height: 384,
    transparent: false,
    roughness: 0.18,
    metalness: 0.05,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pc_body) matByName.mat_pc_body.color.set(p.body);
    if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
    if (matByName.mat_pc_rubber) matByName.mat_pc_rubber.color.set(p.rubber);
    if (matByName.mat_pc_metal) matByName.mat_pc_metal.color.set(p.metal);
    if (matByName.mat_pc_key_accent) matByName.mat_pc_key_accent.color.set(p.keyAccent);
    if (matByName.mat_pc_glow) {
      matByName.mat_pc_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pc_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_pc_glow, gHex, 1.45);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, gHex, 0.42);
      setNightEmissive(matByName.mat_screen_decal, gHex, 1.15);
    }
  });

  // ---- 1. Desktop Chassis Base & Rubber Feet ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, L.baseZ + sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const chassisGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smooth);
  const chassisMesh = markNamedPart(makeMesh('pc_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, L.baseZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const frontBayGeo = makeRecessedPanel(L.baseW * 0.44, L.baseH * 0.68, 0.026 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('pc_front_io_bay', frontBayGeo, matTrim));
  frontBay.position.set(L.baseW * 0.22, L.footH + L.baseH * 0.52, L.baseZ + L.baseD * 0.5 - 0.006 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const driveBayFrameGeo = makeRecessedPanel(L.trayW + 0.024 * S, L.trayH + 0.022 * S, 0.024 * S, 0.010 * S, 0.015 * S, 0.004 * S, { upAxis: '+z' });
  const driveBayFrame = makeMesh('pc_drive_bay_frame', driveBayFrameGeo, matTrim);
  driveBayFrame.position.set(L.trayX, L.trayY, L.baseZ + L.baseD * 0.5 - 0.006 * S);
  animGroup.add(driveBayFrame);
  driveBayFrameGeo.dispose();

  const powerBtn = makeMesh('pc_power_button', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matKeyAccent);
  powerBtn.position.set(L.baseW * 0.36, L.footH + L.baseH * 0.56, L.baseZ + L.baseD * 0.5 + 0.006 * S);
  const ledStrip = makeMesh('pc_status_led_strip', makeRoundedBox(0.095 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlow, false);
  ledStrip.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.68, L.baseZ + L.baseD * 0.5 + 0.005 * S);
  animGroup.add(powerBtn, ledStrip);

  const portGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const port = makeMesh(`pc_usb_port_${i + 1}`, portGeo, matMetal);
    port.position.set(L.baseW * 0.10 + i * 0.028 * S, L.footH + L.baseH * 0.42, L.baseZ + L.baseD * 0.5 + 0.003 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const ventSlatsGeo = makeRoundedBox(L.trayW * 0.88, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`pc_front_vent_${i + 1}`, ventSlatsGeo, matTrim);
    slat.position.set(L.trayX, L.footH + 0.022 * S + i * 0.014 * S, L.baseZ + L.baseD * 0.5 + 0.002 * S);
    animGroup.add(slat);
  }
  ventSlatsGeo.dispose();

  // ---- 2. Rear I/O, Exhaust Fan Grilles & Top Louvers (Back-3/4 & Top-Down Polish) ----
  const rearPanelGeo = makeRecessedPanel(L.baseW * 0.86, L.baseH * 0.72, 0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('pc_rear_io_panel', rearPanelGeo, matTrim));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.baseH * 0.50, L.baseZ - L.baseD * 0.5 + 0.005 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rFan = 0.032 * S;
  const fanRingGeo = new THREE.TorusGeometry(rFan, 0.0055 * S, 8, 16);
  const fanHubGeo = makeLatheProfile([[0, 0], [rFan * 0.36, 0], [rFan * 0.32, 0.014 * S], [0, 0.014 * S]], 10);
  for (const [fIdx, fx] of [[1, -L.baseW * 0.26], [2, -L.baseW * 0.09]]) {
    const fRing = makeMesh(`pc_rear_fan_ring_${fIdx}`, fanRingGeo, matMetal);
    fRing.position.set(fx, L.footH + L.baseH * 0.52, L.baseZ - L.baseD * 0.5 - 0.006 * S);
    const fHub = makeMesh(`pc_rear_fan_hub_${fIdx}`, fanHubGeo, matRubber);
    fHub.rotation.x = -Math.PI / 2;
    fHub.position.set(fx, L.footH + L.baseH * 0.52, L.baseZ - L.baseD * 0.5 + 0.002 * S);
    animGroup.add(fRing, fHub);
  }
  fanRingGeo.dispose();
  fanHubGeo.dispose();

  const psuSocket = makeMesh('pc_rear_psu_block', makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.5), matRubber);
  psuSocket.position.set(L.baseW * 0.28, L.footH + L.baseH * 0.48, L.baseZ - L.baseD * 0.5 - 0.004 * S);
  animGroup.add(psuSocket);

  const topRibGeo = makeRoundedBox(0.012 * S, 0.008 * S, L.baseD * 0.52, 0.003 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const rib = makeMesh(`pc_top_vent_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, topRibGeo, matTrim);
      rib.position.set(sgn * (L.baseW * 0.30 + i * 0.024 * S), L.baseTopY + 0.002 * S, L.baseZ - 0.02 * S);
      animGroup.add(rib);
    }
  }
  topRibGeo.dispose();

  // ---- 3. Prismatic Sliding Lab Data Drive Tray (`drawer_drive_pivot`) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drive_pivot', animGroup, [L.trayX, L.trayY, L.baseZ + L.baseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_drive_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('pc_drive_tray_box', trayBoxGeo, matTrim));
  trayBox.position.set(0, 0, -L.trayD * 0.5 + 0.004 * S);
  drawerOffset.add(trayBox);
  trayBoxGeo.dispose();

  const trayFace = makeMesh('pc_drive_tray_face', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matBody);
  trayFace.position.set(0, 0, 0.006 * S);
  const trayLip = makeMesh('pc_drive_tray_handle', makeRoundedBox(0.068 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.5), matMetal);
  trayLip.position.set(0, -0.004 * S, 0.015 * S);
  drawerOffset.add(trayFace, trayLip);

  const discGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.010 * S], [0, 0.010 * S]], 16);
  const labCartridge = markNamedPart(makeMesh('pc_lab_data_disc', discGeo, matMetal));
  labCartridge.position.set(0, -L.trayH * 0.14, -L.trayD * 0.45);
  const discCore = makeMesh('pc_lab_data_disc_core', makeRoundedBox(0.028 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.4), matGlow, false);
  discCore.position.set(0, -L.trayH * 0.10, -L.trayD * 0.45);
  drawerOffset.add(labCartridge, discCore);
  discGeo.dispose();

  // ---- 4. Monitor Stand & Articulated Tilting Monitor (`monitor_tilt_pivot`) ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.54, L.standPlinthH, 0.18 * S, 0.009 * S, 2, 2.5));
  const standPlinth = markNamedPart(makeMesh('pc_stand_plinth', plinthGeo, matTrim));
  standPlinth.position.set(0, L.baseTopY + L.standPlinthH * 0.5 - 0.004 * S, L.monPivotZ);
  animGroup.add(standPlinth);
  plinthGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.044 * S, L.standNeckH * 0.55],
    [0.048 * S, L.standNeckH + 0.016 * S],
    [0, L.standNeckH + 0.016 * S]
  ], 14);
  const standNeck = markNamedPart(makeMesh('pc_stand_neck', neckGeo, matMetal));
  standNeck.position.set(0, L.baseTopY + L.standPlinthH - 0.008 * S, L.monPivotZ);
  animGroup.add(standNeck);
  neckGeo.dispose();

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monPivotY, L.monPivotZ], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 15] }
  }));
  const monitorOffset = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.05, 0, 0] });

  const monCenterY = L.monH * 0.5 + 0.012 * S;
  const monBezelGeo = makeRecessedPanel(L.monW, L.monH, L.monBezelD, 0.032 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' });
  const monBezel = markNamedPart(makeMesh('pc_monitor_bezel', monBezelGeo, matBody));
  monBezel.position.set(0, monCenterY, 0.032 * S);
  monitorOffset.add(monBezel);
  monBezelGeo.dispose();

  const monRearGeo = makeRoundedBox(L.monW * 0.84, L.monH * 0.82, L.monRearD, 0.024 * S, 2, smooth, 0.86);
  const monRear = markNamedPart(makeMesh('pc_monitor_rear_shell', monRearGeo, matBody));
  monRear.position.set(0, monCenterY + 0.004 * S, -L.monRearD * 0.42);
  monitorOffset.add(monRear);
  monRearGeo.dispose();

  const rearVesa = makeMesh('pc_monitor_rear_vent_pack', makeRecessedPanel(L.monW * 0.48, L.monH * 0.42, 0.028 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
  rearVesa.rotation.y = Math.PI;
  rearVesa.position.set(0, monCenterY + 0.006 * S, -L.monRearD * 0.90);
  monitorOffset.add(rearVesa);

  const hoodAccent = makeMesh('pc_monitor_top_beacon', makeRoundedBox(L.monW * 0.24, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.5), matTrim);
  hoodAccent.position.set(0, monCenterY + L.monH * 0.5 + 0.004 * S, 0.024 * S);
  const beaconLed = makeMesh('pc_monitor_beacon_led', makeRoundedBox(L.monW * 0.14, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5), matGlow, false);
  beaconLed.position.set(0, monCenterY + L.monH * 0.5 + 0.006 * S, 0.038 * S);
  monitorOffset.add(hoodAccent, beaconLed);

  mountSurfaceDecal('pc_monitor_screen', monBezel, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    parent: monitorOffset
  });

  const screenGlass = makeMesh('pc_monitor_glass', makeRoundedBox(L.screenW + 0.008 * S, L.screenH + 0.008 * S, 0.005 * S, 0.002 * S, 1, 2.5), matGlass, false);
  screenGlass.position.set(0, monCenterY, 0.032 * S + L.monBezelD * 0.5 - 0.012 * S);
  monitorOffset.add(screenGlass);

  const rKnob = 0.009 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.88, 0.012 * S], [0, 0.012 * S]], 10);
  for (let i = 0; i < 3; i++) {
    const knob = makeMesh(`pc_monitor_knob_${i + 1}`, knobGeo, matMetal);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(L.monW * 0.22 + i * 0.028 * S, monCenterY - L.monH * 0.5 + 0.016 * S, 0.032 * S + L.monBezelD * 0.5);
    monitorOffset.add(knob);
  }
  knobGeo.dispose();

  const monPowerLed = makeMesh('pc_monitor_power_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matGlow, false);
  monPowerLed.position.set(L.monW * 0.39, monCenterY - L.monH * 0.5 + 0.016 * S, 0.032 * S + L.monBezelD * 0.5 + 0.003 * S);
  monitorOffset.add(monPowerLed);

  const displayCableGeo = makeTaperedTube([
    [0.05 * S, L.baseTopY - 0.02 * S, L.baseZ - L.baseD * 0.5 + 0.02 * S],
    [0.06 * S, L.baseTopY + 0.02 * S, L.baseZ - L.baseD * 0.5 - 0.035 * S],
    [0.05 * S, L.monPivotY + 0.04 * S, L.monPivotZ - L.monRearD * 0.65],
    [0.04 * S, L.monPivotY + L.monH * 0.32, L.monPivotZ - L.monRearD * 0.45]
  ], 0.008 * S, 12, 8);
  const displayCable = makeMesh('pc_rear_display_cable', displayCableGeo, matRubber);
  animGroup.add(displayCable);
  displayCableGeo.dispose();

  // ---- 5. Mechanical Lab Keyboard & Ergonomic Mouse ----
  const kbDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kbW, L.kbH, L.kbD, 0.009 * S, 2, 2.5));
  const kbDeck = markNamedPart(makeMesh('pc_keyboard_deck', kbDeckGeo, matBody));
  kbDeck.position.set(L.kbX, L.kbH * 0.5, L.kbZ);
  animGroup.add(kbDeck);
  kbDeckGeo.dispose();

  const keyMain = makeMesh('pc_keyboard_keys_main', makeRoundedBox(L.kbW * 0.66, 0.012 * S, L.kbD * 0.68, 0.004 * S, 1, 2.5), matTrim);
  keyMain.position.set(L.kbX - L.kbW * 0.12, L.kbH + 0.004 * S, L.kbZ + 0.006 * S);
  const keyNumpad = makeMesh('pc_keyboard_keys_numpad', makeRoundedBox(L.kbW * 0.20, 0.012 * S, L.kbD * 0.68, 0.004 * S, 1, 2.5), matTrim);
  keyNumpad.position.set(L.kbX + L.kbW * 0.34, L.kbH + 0.004 * S, L.kbZ + 0.006 * S);
  const keyEsc = makeMesh('pc_keyboard_key_esc', makeRoundedBox(0.022 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.5), matKeyAccent);
  keyEsc.position.set(L.kbX - L.kbW * 0.41, L.kbH + 0.005 * S, L.kbZ - L.kbD * 0.28);
  const keyEnter = makeMesh('pc_keyboard_key_enter', makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5), matKeyAccent);
  keyEnter.position.set(L.kbX + L.kbW * 0.16, L.kbH + 0.005 * S, L.kbZ + 0.004 * S);
  animGroup.add(keyMain, keyNumpad, keyEsc, keyEnter);

  const kbCableGeo = makeTaperedTube([
    [L.kbX, L.kbH * 0.55, L.kbZ - L.kbD * 0.5 + 0.01 * S],
    [L.kbX + 0.01 * S, 0.014 * S, L.kbZ - L.kbD * 0.5 - 0.025 * S],
    [L.kbX + 0.03 * S, L.footH + 0.024 * S, L.baseZ + L.baseD * 0.5 - 0.01 * S]
  ], 0.0055 * S, 10, 6);
  const kbCable = makeMesh('pc_keyboard_cable', kbCableGeo, matRubber);
  animGroup.add(kbCable);
  kbCableGeo.dispose();

  const mousePad = makeMesh('pc_mouse_pad', makeRoundedBox(L.padW, 0.006 * S, L.padD, 0.003 * S, 1, 2.6), matRubber);
  mousePad.position.set(L.padX, 0.003 * S, L.padZ);
  const mouseBody = markNamedPart(makeMesh('pc_lab_mouse', makeRoundedBox(0.058 * S, 0.028 * S, 0.095 * S, 0.014 * S, 2, 2.2), matBody));
  mouseBody.position.set(L.padX, 0.006 * S + 0.014 * S, L.padZ + 0.008 * S);
  const mouseWheel = makeMesh('pc_mouse_wheel', makeRoundedBox(0.009 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matKeyAccent);
  mouseWheel.position.set(L.padX, 0.006 * S + 0.025 * S, L.padZ - 0.016 * S);
  animGroup.add(mousePad, mouseBody, mouseWheel);

  const mouseCableGeo = makeTaperedTube([
    [L.padX, 0.018 * S, L.padZ - 0.032 * S],
    [L.padX - 0.02 * S, 0.014 * S, L.baseZ + L.baseD * 0.5 + 0.03 * S],
    [L.baseW * 0.34, L.footH + 0.025 * S, L.baseZ + L.baseD * 0.5 - 0.01 * S]
  ], 0.0045 * S, 10, 6);
  const mouseCable = makeMesh('pc_mouse_cable', mouseCableGeo, matRubber);
  animGroup.add(mouseCable);
  mouseCableGeo.dispose();

  // ---- 6. Optional Side Bio-Analyzer & Reagent Sensor Pod (`hasSideAnalyzer`) ----
  if (L.hasSideAnalyzer) {
    const podMesh = markNamedPart(makeMesh('pc_side_analyzer_pod', makeRoundedBox(L.podW, L.podH, L.podD, 0.016 * S, 2, smooth), matBody));
    podMesh.position.set(L.podX, L.footH + L.podH * 0.5, L.podZ);
    animGroup.add(podMesh);

    const podBase = makeMesh('pc_side_analyzer_base', makeRoundedBox(L.podW - 0.016 * S, L.footH + 0.006 * S, L.podD - 0.016 * S, 0.006 * S, 1, 2.5), matRubber);
    podBase.position.set(L.podX, L.footH * 0.5, L.podZ);
    animGroup.add(podBase);

    const rDial = 0.042 * S;
    const dialBezelGeo = makeLatheProfile([
      [0, 0],
      [rDial + 0.008 * S, 0],
      [rDial + 0.008 * S, 0.016 * S],
      [rDial, 0.020 * S],
      [0, 0.020 * S]
    ], 16);
    const dialBezel = makeMesh('pc_analyzer_dial_bezel', dialBezelGeo, matMetal);
    dialBezel.rotation.x = Math.PI / 2;
    dialBezel.position.set(L.podX, L.footH + L.podH * 0.64, L.podZ + L.podD * 0.5 - 0.004 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#121C24';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.8, Math.PI * 2.2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.28, cy - h * 0.18);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6F7FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('kPa', cx, cy + h * 0.28, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
    mountSurfaceDecal('pc_analyzer_gauge_face', dialBezel, matGaugeDecal, [rDial * 1.80, rDial * 1.80], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const toggleA = makeMesh('pc_analyzer_toggle_1', makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matKeyAccent);
    toggleA.position.set(L.podX - 0.028 * S, L.footH + L.podH * 0.24, L.podZ + L.podD * 0.5 + 0.005 * S);
    const toggleB = makeMesh('pc_analyzer_toggle_2', makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
    toggleB.position.set(L.podX + 0.028 * S, L.footH + L.podH * 0.24, L.podZ + L.podD * 0.5 + 0.005 * S);
    animGroup.add(toggleA, toggleB);

    const rVial = 0.018 * S;
    const vialH = 0.088 * S;
    const vialCap = makeMesh('pc_analyzer_vial_socket', makeLatheProfile([[0, 0], [rVial + 0.010 * S, 0], [rVial + 0.008 * S, 0.022 * S], [0, 0.022 * S]], 12), matMetal);
    vialCap.position.set(L.podX, L.footH + L.podH - 0.006 * S, L.podZ - 0.02 * S);
    const vialLiquid = makeMesh('pc_analyzer_vial_fluid', makeLatheProfile([[0, 0], [rVial * 0.78, 0], [rVial * 0.78, vialH * 0.66], [0, vialH * 0.66]], 12), matGlow, false);
    vialLiquid.position.set(L.podX, L.footH + L.podH + 0.010 * S, L.podZ - 0.02 * S);
    const vialGlass = makeMesh('pc_analyzer_vial_tube', makeLatheProfile([[0, 0], [rVial, 0], [rVial, vialH], [0, vialH]], 14), matGlass, false);
    vialGlass.position.set(L.podX, L.footH + L.podH + 0.008 * S, L.podZ - 0.02 * S);
    const vialTopCap = makeMesh('pc_analyzer_vial_cap', makeLatheProfile([[0, 0], [rVial * 1.08, 0], [rVial * 1.04, 0.018 * S], [0, 0.018 * S]], 12), matTrim);
    vialTopCap.position.set(L.podX, L.footH + L.podH + vialH + 0.002 * S, L.podZ - 0.02 * S);
    animGroup.add(vialCap, vialLiquid, vialGlass, vialTopCap);

    makeStrutBetween(
      'pc_analyzer_bridge_upper',
      [L.podX + L.podW * 0.45, L.footH + L.baseH * 0.70, L.podZ - 0.02 * S],
      [-L.baseW * 0.46, L.footH + L.baseH * 0.70, L.podZ - 0.02 * S],
      0.012 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      'pc_analyzer_bridge_lower',
      [L.podX + L.podW * 0.45, L.footH + L.baseH * 0.34, L.podZ + 0.03 * S],
      [-L.baseW * 0.46, L.footH + L.baseH * 0.34, L.podZ + 0.03 * S],
      0.010 * S, matRubber, { parent: animGroup, embed: 0.015 * S }
    );
  }

  // ---- 7. Sockets & Colliders ----
  addSocket('interior_socket', drawerOffset, [0, 0.006 * S, -L.trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', monitorOffset, [0, monCenterY + L.monH * 0.5, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.padX, 0.006 * S, L.padZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([chassisMesh, kbDeck, mousePad], {
    name: 'col_lab_pc_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monBezel, monRear], {
    name: 'col_lab_pc_monitor',
    type: 'box',
    parentNode: monitorOffset,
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