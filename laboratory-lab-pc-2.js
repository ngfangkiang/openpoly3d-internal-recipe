// Asset: laboratory_lab_pc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clinical laboratory desktop PC workstation with articulated sliding data tray, toggle lever, tilted CRT monitor, mechanical keyboard, mouse, and optional bio-sensor analyzer.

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
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_terminal', 'openable_tray', 'customizable_colorway'],
  sceneTags: ['laboratory', 'science', 'computer', 'terminal', 'retro_tech', 'clinical', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of monitor housing for lab notes, beacons, or small props',
    interior_socket: 'Inside sliding optical/sample drive tray for data cartridges or sample discs',
    slot_1: 'Front-left ESD desk mat area for a lab notebook, pipette, or mug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'biohazard_slate', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.04
    },
    hasLabAnalyzer: {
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
      label: 'Clinical Lab Workstation',
      values: { colorway: 'clinical_white', accentColor: '', deskWidth: 0.78, hasLabAnalyzer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Terminal',
      values: { colorway: 'retro_beige', accentColor: '', deskWidth: 0.62, hasLabAnalyzer: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Bio-Lab Rig',
      values: { colorway: 'biohazard_slate', accentColor: '', deskWidth: 1.04, hasLabAnalyzer: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Active',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', deskWidth: 0.82, hasLabAnalyzer: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Amber Bench PC',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', deskWidth: 0.72, hasLabAnalyzer: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_microscope_unit',
    'laboratory_centrifuge',
    'chemical_beaker_rack',
    'oscilloscope_bench_meter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'biohazard_slate', 'retro_beige'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deskWidth = clamp(options.deskWidth, 0.62, 1.04, 0.78);
  const hasLabAnalyzer = options.hasLabAnalyzer !== undefined ? Boolean(options.hasLabAnalyzer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deskWidth, hasLabAnalyzer, openAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      chassis: '#E6EBF0',
      trim: '#3D4754',
      matPad: '#252C36',
      steel: '#B8C4D0',
      keycap: '#CBD4DE',
      hotkey: '#D94B4B',
      accent: '#00E5FF',
      amber: '#FF9E2C'
    },
    biohazard_slate: {
      chassis: '#3E4754',
      trim: '#232932',
      matPad: '#1C2129',
      steel: '#9AA8B8',
      keycap: '#4D5868',
      hotkey: '#E69F24',
      accent: '#39FF88',
      amber: '#FFB020'
    },
    retro_beige: {
      chassis: '#D8CFC0',
      trim: '#6D6458',
      matPad: '#33363C',
      steel: '#B2B9C0',
      keycap: '#C5BAAA',
      hotkey: '#C94A38',
      accent: '#FF9E2C',
      amber: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.accent);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const S = scaleVal;
  const matW = deskWidth * S;
  const matH = 0.012 * S;
  const matD = 0.56 * S;
  const matZ = 0.03 * S;

  const analyzerW = hasLabAnalyzer ? 0.165 * S : 0;
  const analyzerH = 0.255 * S;
  const analyzerD = 0.24 * S;
  const analyzerGap = hasLabAnalyzer ? 0.034 * S : 0;

  const chassisW = clamp((matW - analyzerW - analyzerGap - 0.08 * S), 0.36 * S, 0.54 * S, 0.44 * S);
  const chassisH = 0.125 * S;
  const chassisD = 0.34 * S;
  const footH = 0.014 * S;
  const chassisBotY = matH + footH;
  const chassisZ = -0.075 * S;
  const chassisFrontZ = chassisZ + chassisD * 0.5;
  const chassisRearZ = chassisZ - chassisD * 0.5;
  const chassisTopY = chassisBotY + chassisH;

  const pcX = hasLabAnalyzer ? -(analyzerW + analyzerGap) * 0.42 : 0;
  const analyzerX = pcX + chassisW * 0.5 + analyzerGap + analyzerW * 0.5;
  const analyzerZ = chassisZ + 0.02 * S;

  const monW = Math.min(chassisW * 0.92, 0.40 * S);
  const monH = 0.295 * S;
  const monD = 0.24 * S;
  const monNeckH = 0.055 * S;
  const monPivotY = chassisTopY + monNeckH;
  const monPivotZ = chassisZ + 0.01 * S;

  const trayW = chassisW * 0.42;
  const trayH = 0.024 * S;
  const trayD = 0.145 * S;
  const traySlideMax = 0.115 * S;

  const kbW = Math.min(chassisW * 0.94, 0.38 * S);
  const kbH = 0.024 * S;
  const kbD = 0.135 * S;
  const kbZ = chassisFrontZ + kbD * 0.5 + 0.055 * S;
  const kbTilt = 0.08;

  const mouseW = 0.062 * S;
  const mouseH = 0.028 * S;
  const mouseD = 0.098 * S;
  const mouseX = pcX + kbW * 0.5 + mouseW * 0.5 + 0.042 * S;
  const mouseZ = kbZ + 0.008 * S;

  const L = strictLayout({
    S, matW, matH, matD, matZ,
    analyzerW, analyzerH, analyzerD, analyzerGap, analyzerX, analyzerZ,
    chassisW, chassisH, chassisD, footH, chassisBotY, chassisZ, chassisFrontZ, chassisRearZ, chassisTopY,
    pcX, monW, monH, monD, monNeckH, monPivotY, monPivotZ,
    trayW, trayH, trayD, traySlideMax,
    kbW, kbH, kbD, kbZ, kbTilt,
    mouseW, mouseH, mouseD, mouseX, mouseZ
  });

  const matPad = makeMat('mat_lab_esd_pad', 'secondary_trim', {
    color: pal.matPad, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matChassis = makeMat('mat_lab_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matKeycap = makeMat('mat_lab_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.62, metalness: 0.03
  });
  const matHotkey = makeMat('mat_lab_hotkey', 'cloth_accent', {
    color: pal.hotkey, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAmberLed = makeMat('mat_lab_amber_led', 'emissive_core', {
    color: pal.amber, roughness: 0.16, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_lab_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071A24';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 48); ctx2d.lineTo(gx, h - 48); ctx2d.stroke();
    }
    for (let gy = 48; gy < h - 40; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#0E3142';
    ctx2d.fillRect(16, 14, w - 32, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LAB-OS v4.2 // TELEMETRY', 28, 38, w - 160);
    ctx2d.fillStyle = '#39FF88';
    ctx2d.fillText('ONLINE', w - 115, 38, 95);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 28; px <= w - 170; px += 6) {
      const t = (px - 28) / (w - 198);
      const wave = Math.sin(t * Math.PI * 6) * 34 + Math.sin(t * Math.PI * 14) * 12;
      const py = 148 + wave;
      if (px === 28) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let px = 28; px <= w - 170; px += 8) {
      const t = (px - 28) / (w - 198);
      const py = 236 + Math.cos(t * Math.PI * 4) * 20;
      if (px === 28) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const bars = [0.68, 0.85, 0.52, 0.94, 0.42];
    for (let bi = 0; bi < bars.length; bi++) {
      const bx = w - 144 + bi * 24;
      const bh = Math.round(bars[bi] * 145);
      ctx2d.fillStyle = bi === 3 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 265 - bh, 16, bh);
    }

    ctx2d.fillStyle = '#0E3142';
    ctx2d.fillRect(16, h - 48, w - 32, 32);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('TEMP 21.4C  |  SAMPLE: READY  |  SYNC 99.8%', 28, h - 26, w - 56);
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.05,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_lab_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#101B24';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let ti = -5; ti <= 5; ti++) {
      const ang = -Math.PI * 0.5 + ti * 0.24;
      ctx2d.strokeStyle = ti >= 3 ? '#FF5252' : '#00E5FF';
      ctx2d.lineWidth = ti % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r * 0.66, cy + Math.sin(ang) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.85) * r * 0.68, cy + Math.sin(-0.85) * r * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6EBF0';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa / BIO', cx, cy + r * 0.52, w * 0.64);
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.08,
    clipCircle: true,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.amber, nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_lab_esd_pad) matByName.mat_lab_esd_pad.color.set(p.matPad);
    if (matByName.mat_lab_chassis) matByName.mat_lab_chassis.color.set(p.chassis);
    if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_keycap) matByName.mat_lab_keycap.color.set(p.keycap);
    if (matByName.mat_lab_hotkey) matByName.mat_lab_hotkey.color.set(p.hotkey);
    if (matByName.mat_lab_glow) {
      matByName.mat_lab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lab_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lab_glow, gHex, 1.45);
    }
    if (matByName.mat_lab_amber_led) {
      matByName.mat_lab_amber_led.color.set(p.amber);
      setDayEmissive(matByName.mat_lab_amber_led, p.amber, 0.18);
      setNightEmissive(matByName.mat_lab_amber_led, p.amber, 1.25);
    }
    if (matByName.mat_lab_screen_decal) {
      setDayEmissive(matByName.mat_lab_screen_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_lab_screen_decal, gHex, 1.05);
    }
    if (matByName.mat_lab_dial_decal) {
      setDayEmissive(matByName.mat_lab_dial_decal, p.amber, 0.14);
      setNightEmissive(matByName.mat_lab_dial_decal, p.amber, 0.85);
    }
  });

  // 1. ESD Lab Desk Mat (Grounded Base at y = 0)
  const padGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.005 * S, 2, smoothVal);
  const padMesh = markNamedPart(makeMesh('esd_desk_mat', padGeo, matPad));
  padMesh.position.set(0, L.matH * 0.5, L.matZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Desktop PC Chassis + Rubber Feet + Recessed Front Fascia
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.014 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('pc_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(L.pcX, L.chassisBotY + L.chassisH * 0.5, L.chassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const rFoot = 0.018 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(L.pcX + sx * (L.chassisW * 0.5 - 0.036 * S), L.matH - 0.002 * S, L.chassisZ + sz * (L.chassisD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const fasciaD = 0.026 * S;
  const fasciaGeo = makeRecessedPanel(L.chassisW * 0.92, L.chassisH * 0.78, fasciaD, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('pc_front_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(L.pcX, L.chassisBotY + L.chassisH * 0.5, L.chassisFrontZ + fasciaD * 0.5 - 0.006 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Side ventilation louvers (3 per side, proud of chassis wall)
  const louverGeo = makeRoundedBox(0.008 * S, 0.012 * S, L.chassisD * 0.56, 0.002 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 3; li++) {
      const louver = makeMesh(`pc_vent_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matTrim);
      louver.position.set(
        L.pcX + sx * (L.chassisW * 0.5 + 0.002 * S),
        L.chassisBotY + L.chassisH * (0.30 + li * 0.20),
        L.chassisZ - 0.01 * S
      );
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // Rear I/O Backplane & Cooling Fan Shroud (Back-3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.chassisW * 0.84, L.chassisH * 0.68, 0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('pc_rear_io_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(L.pcX, L.chassisBotY + L.chassisH * 0.5, L.chassisRearZ - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rFan = 0.036 * S;
  const fanRingGeo = new THREE.TorusGeometry(rFan, 0.006 * S, 8, 16);
  const fanRing = makeMesh('pc_rear_fan_ring', fanRingGeo, matSteel);
  fanRing.position.set(L.pcX - L.chassisW * 0.24, L.chassisBotY + L.chassisH * 0.5, L.chassisRearZ - 0.010 * S);
  animGroup.add(fanRing);
  fanRingGeo.dispose();

  const ioBlockGeo = makeRoundedBox(0.075 * S, 0.028 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const ioBlock = makeMesh('pc_rear_ports', ioBlockGeo, matSteel);
  ioBlock.position.set(L.pcX + L.chassisW * 0.16, L.chassisBotY + L.chassisH * 0.5, L.chassisRearZ - 0.008 * S);
  animGroup.add(ioBlock);
  ioBlockGeo.dispose();

  // Front Status LEDs
  const rLed = 0.0065 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  for (const [idx, ox, isAmber] of [[1, 0.18, false], [2, 0.23, false], [3, 0.28, true]]) {
    const led = makeMesh(`pc_status_led_${idx}`, ledGeo, isAmber ? matAmberLed : matGlow, false);
    led.position.set(L.pcX + L.chassisW * ox, L.chassisBotY + L.chassisH * 0.70, L.chassisFrontZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 3. Articulated Sliding Sample / Optical Drive Tray (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drive_pivot', animGroup, [
    L.pcX - L.chassisW * 0.16,
    L.chassisBotY + L.chassisH * 0.54,
    L.chassisFrontZ + 0.010 * S
  ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.traySlideMax]
  });

  const trayBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, 0.016 * S, 0.004 * S, 1, smoothVal));
  const trayBezel = markNamedPart(makeMesh('drive_tray_bezel', trayBezelGeo, matChassis));
  trayBezel.position.set(0, 0, 0.004 * S);
  drawerOffset.add(trayBezel);
  trayBezelGeo.dispose();

  const trayBedGeo = makeRecessedPanel(L.trayW * 0.90, 0.014 * S, L.trayD, 0.012 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
  const trayBed = makeMesh('drive_tray_bed', trayBedGeo, matTrim);
  trayBed.position.set(0, -0.002 * S, -L.trayD * 0.5 + 0.004 * S);
  drawerOffset.add(trayBed);
  trayBedGeo.dispose();

  const rDisc = Math.min(L.trayW, L.trayD) * 0.34;
  const discGeo = makeLatheProfile([[0, 0], [rDisc, 0], [rDisc, 0.004 * S], [0, 0.004 * S]], 18);
  const discMesh = makeMesh('lab_data_disc', discGeo, matSteel);
  discMesh.position.set(0, 0.003 * S, -L.trayD * 0.45);
  drawerOffset.add(discMesh);
  discGeo.dispose();

  const discRingGeo = new THREE.TorusGeometry(rDisc * 0.42, 0.003 * S, 6, 14);
  const discRing = makeMesh('lab_disc_glow_ring', discRingGeo, matGlow, false);
  discRing.rotation.x = Math.PI * 0.5;
  discRing.position.set(0, 0.0075 * S, -L.trayD * 0.45);
  drawerOffset.add(discRing);
  discRingGeo.dispose();

  // 4. Articulated Lab Power Toggle Lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.pcX + L.chassisW * 0.34,
    L.chassisBotY + L.chassisH * 0.40,
    L.chassisFrontZ + 0.012 * S
  ], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', {
    rot: [-0.42 + openAmount * 0.84, 0, 0]
  });

  const leverBaseGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const leverBase = makeMesh('power_lever_collar', leverBaseGeo, matSteel);
  leverBase.rotation.x = Math.PI * 0.5;
  leverBase.position.set(0, 0, -0.006 * S);
  leverPivot.add(leverBase);
  leverBaseGeo.dispose();

  makeStrutBetween('power_lever_shaft', [0, 0, -0.002 * S], [0, 0, 0.026 * S], 0.0045 * S, matSteel, { parent: leverOffset });
  const leverCapGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, smoothVal);
  const leverCap = makeMesh('power_lever_cap', leverCapGeo, matHotkey);
  leverCap.position.set(0, 0, 0.028 * S);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  // 5. Monitor Stand, Tilt Pivot & CRT/Workstation Display
  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.016 * S], [0.056 * S, 0.028 * S], [0, 0.028 * S]
  ], 18);
  const standBase = markNamedPart(makeMesh('monitor_stand_base', standBaseGeo, matTrim));
  standBase.position.set(L.pcX, L.chassisTopY - 0.006 * S, L.monPivotZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  makeStrutBetween(
    'monitor_stand_neck',
    [L.pcX, L.chassisTopY + 0.012 * S, L.monPivotZ],
    [L.pcX, L.monPivotY + 0.018 * S, L.monPivotZ],
    [0.032 * S, 0.028 * S],
    matSteel,
    { parent: animGroup }
  );

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [L.pcX, L.monPivotY, L.monPivotZ], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 15] }
  }));
  const monitorOffset = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.07, 0, 0] });

  const monFrontD = L.monD * 0.56;
  const monBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, monFrontD, 0.020 * S, 2, smoothVal));
  const monBody = markNamedPart(makeMesh('monitor_housing', monBodyGeo, matChassis));
  monBody.position.set(0, L.monH * 0.5, 0.015 * S);
  monitorOffset.add(monBody);
  monBodyGeo.dispose();

  // Tapered rear CRT bustle for authentic silhouette & back_34 polish
  const crtBackGeo = makeRoundedBox(L.monW * 0.72, L.monH * 0.72, L.monD * 0.58, 0.022 * S, 2, { smoothness: smoothVal, taper: 0.88 });
  const crtBack = markNamedPart(makeMesh('monitor_crt_bustle', crtBackGeo, matChassis));
  crtBack.position.set(0, L.monH * 0.52, -L.monD * 0.34);
  monitorOffset.add(crtBack);
  crtBackGeo.dispose();

  // Top cooling vent strip on CRT housing (top_down polish)
  const topVentGeo = makeRoundedBox(L.monW * 0.48, 0.008 * S, 0.055 * S, 0.002 * S, 1, 2.5);
  const topVent = makeMesh('monitor_top_vent', topVentGeo, matTrim);
  topVent.position.set(0, L.monH * 0.88 + 0.002 * S, -L.monD * 0.34);
  monitorOffset.add(topVent);
  topVentGeo.dispose();

  // Front recessed bezel + Telemetry Screen Decal + Protective Glass
  const bezelD = 0.028 * S;
  const bezelGeo = makeRecessedPanel(L.monW * 0.88, L.monH * 0.78, bezelD, 0.020 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('monitor_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.monH * 0.54, 0.015 * S + monFrontD * 0.5 + bezelD * 0.5 - 0.008 * S);
  monitorOffset.add(bezelMesh);
  bezelGeo.dispose();

  const screenW = L.monW * 0.76;
  const screenH = L.monH * 0.64;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.008 * S, 0.002 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('monitor_screen_plate', screenBackGeo, matTrim));
  screenBack.position.set(0, L.monH * 0.54, 0.015 * S + monFrontD * 0.5 + 0.002 * S);
  monitorOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('monitor_telemetry_screen', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: monitorOffset
  });

  const glassGeo = makeRoundedBox(screenW * 0.98, screenH * 0.98, 0.004 * S, 0.002 * S, 1, 2.4);
  const glassPane = makeMesh('monitor_glass_pane', glassGeo, matGlass, false);
  glassPane.position.set(0, L.monH * 0.54, 0.015 * S + monFrontD * 0.5 + 0.014 * S);
  monitorOffset.add(glassPane);
  glassGeo.dispose();

  // Monitor chin buttons + power indicator
  const btnGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let bi = 0; bi < 3; bi++) {
    const btn = makeMesh(`monitor_chin_btn_${bi + 1}`, btnGeo, bi === 2 ? matHotkey : matSteel);
    btn.position.set(L.monW * (0.14 + bi * 0.08), L.monH * 0.09, 0.015 * S + monFrontD * 0.5 + 0.004 * S);
    monitorOffset.add(btn);
  }
  btnGeo.dispose();

  const monLed = makeMesh('monitor_power_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  monLed.position.set(L.monW * 0.37, L.monH * 0.09, 0.015 * S + monFrontD * 0.5 + 0.005 * S);
  monitorOffset.add(monLed);

  // 6. Mechanical Lab Keyboard & Sculpted Mouse
  const kbLiftY = L.kbD * 0.5 * Math.sin(L.kbTilt);
  const kbGroup = makeOffsetGroup(animGroup, 'keyboard_assembly', {
    rot: [L.kbTilt, 0, 0],
    pos: [L.pcX - 0.015 * S, L.matH + L.kbH * 0.5 + kbLiftY - 0.002 * S, L.kbZ]
  });

  const kbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kbW, L.kbH, L.kbD, 0.008 * S, 2, smoothVal));
  const kbBase = markNamedPart(makeMesh('lab_keyboard_base', kbBaseGeo, matChassis));
  kbGroup.add(kbBase);
  kbBaseGeo.dispose();

  // Sculpted keycap banks (3 stepped rows + spacebar + Esc hotkey)
  const mainBankGeo = makeRoundedBox(L.kbW * 0.66, 0.012 * S, L.kbD * 0.52, 0.003 * S, 1, 2.5);
  const mainBank = makeMesh('kb_keybank_alpha', mainBankGeo, matKeycap);
  mainBank.position.set(-L.kbW * 0.11, L.kbH * 0.5 + 0.004 * S, -L.kbD * 0.06);
  kbGroup.add(mainBank);
  mainBankGeo.dispose();

  const numpadGeo = makeRoundedBox(L.kbW * 0.20, 0.012 * S, L.kbD * 0.68, 0.003 * S, 1, 2.5);
  const numpad = makeMesh('kb_keybank_numpad', numpadGeo, matKeycap);
  numpad.position.set(L.kbW * 0.35, L.kbH * 0.5 + 0.004 * S, 0.004 * S);
  kbGroup.add(numpad);
  numpadGeo.dispose();

  const spaceGeo = makeRoundedBox(L.kbW * 0.36, 0.012 * S, L.kbD * 0.15, 0.003 * S, 1, 2.5);
  const spaceBar = makeMesh('kb_spacebar', spaceGeo, matTrim);
  spaceBar.position.set(-L.kbW * 0.12, L.kbH * 0.5 + 0.004 * S, L.kbD * 0.30);
  kbGroup.add(spaceBar);
  spaceGeo.dispose();

  const escGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const escKey = makeMesh('kb_hotkey_esc', escGeo, matHotkey);
  escKey.position.set(-L.kbW * 0.41, L.kbH * 0.5 + 0.005 * S, -L.kbD * 0.34);
  kbGroup.add(escKey);
  escGeo.dispose();

  // Keyboard flex cable bridging to chassis
  const rCable = 0.005 * S;
  const kbCableGeo = makeTaperedTube([
    [L.pcX - 0.02 * S, L.matH + 0.014 * S, L.kbZ - L.kbD * 0.48],
    [L.pcX - 0.02 * S, L.matH + 0.012 * S, (L.kbZ - L.kbD * 0.48 + L.chassisFrontZ) * 0.5],
    [L.pcX - 0.02 * S, L.chassisBotY + 0.024 * S, L.chassisFrontZ + 0.002 * S]
  ], rCable, 10, 8);
  animGroup.add(makeMesh('keyboard_cable', kbCableGeo, matTrim));
  kbCableGeo.dispose();

  // Lab Mouse
  const mouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouseW, L.mouseH, L.mouseD, 0.014 * S, 2, { smoothness: 2.25, taper: 0.90 }));
  const mouseMesh = markNamedPart(makeMesh('lab_mouse', mouseGeo, matChassis));
  mouseMesh.position.set(L.mouseX, L.matH + L.mouseH * 0.5 - 0.002 * S, L.mouseZ);
  animGroup.add(mouseMesh);
  mouseGeo.dispose();

  const rWheel = 0.007 * S;
  const wheelGeo = makeLatheProfile([[0, -0.004 * S], [rWheel, -0.004 * S], [rWheel, 0.004 * S], [0, 0.004 * S]], 10);
  const mouseWheel = makeMesh('lab_mouse_wheel', wheelGeo, matTrim);
  mouseWheel.rotation.z = Math.PI * 0.5;
  mouseWheel.position.set(L.mouseX, L.matH + L.mouseH * 0.88, L.mouseZ - L.mouseD * 0.22);
  animGroup.add(mouseWheel);
  wheelGeo.dispose();

  const mouseCableGeo = makeTaperedTube([
    [L.mouseX, L.matH + 0.012 * S, L.mouseZ - L.mouseD * 0.46],
    [L.mouseX + 0.015 * S, L.matH + 0.010 * S, L.chassisFrontZ + 0.03 * S],
    [L.pcX + L.chassisW * 0.36, L.chassisBotY + 0.022 * S, L.chassisFrontZ + 0.002 * S]
  ], rCable * 0.85, 12, 8);
  animGroup.add(makeMesh('mouse_cable', mouseCableGeo, matTrim));
  mouseCableGeo.dispose();

  // 7. Optional Asymmetric Side Laboratory Bio-Sensor Analyzer (hasLabAnalyzer)
  if (hasLabAnalyzer) {
    const anGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.analyzerW, L.analyzerH, L.analyzerD, 0.014 * S, 2, smoothVal));
    const anMesh = markNamedPart(makeMesh('lab_analyzer_unit', anGeo, matChassis));
    anMesh.position.set(L.analyzerX, L.matH + L.footH + L.analyzerH * 0.5, L.analyzerZ);
    animGroup.add(anMesh);
    anGeo.dispose();

    const anFootGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const af = makeMesh(`analyzer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anFootGeo, matTrim);
        af.position.set(L.analyzerX + sx * (L.analyzerW * 0.5 - 0.026 * S), L.matH - 0.002 * S, L.analyzerZ + sz * (L.analyzerD * 0.5 - 0.028 * S));
        animGroup.add(af);
      }
    }
    anFootGeo.dispose();

    // Circular Analog/Bio-Pressure Gauge Bezel + Circular Decal
    const rDial = L.analyzerW * 0.34;
    const dialHostGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.014 * S], [0, 0.014 * S]], 20);
    const dialHost = markNamedPart(makeMesh('analyzer_gauge_housing', dialHostGeo, matSteel));
    dialHost.rotation.x = Math.PI * 0.5;
    dialHost.position.set(L.analyzerX, L.matH + L.footH + L.analyzerH * 0.68, L.analyzerZ + L.analyzerD * 0.5 - 0.002 * S);
    animGroup.add(dialHost);
    dialHostGeo.dispose();

    mountSurfaceDecal('analyzer_dial_face', dialHost, matDialDecal, [rDial * 1.80, rDial * 1.80], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Dual Rotary Knobs
    const rKnob = 0.016 * S;
    const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.86, 0.018 * S], [0, 0.018 * S]], 12);
    for (const [ki, kx] of [[1, -0.036 * S], [2, 0.036 * S]]) {
      const knob = makeMesh(`analyzer_knob_${ki}`, knobGeo, matTrim);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(L.analyzerX + kx, L.matH + L.footH + L.analyzerH * 0.26, L.analyzerZ + L.analyzerD * 0.5 - 0.002 * S);
      animGroup.add(knob);
    }
    knobGeo.dispose();

    // Top Carrying Handle
    const handleTopY = L.matH + L.footH + L.analyzerH;
    const handleGeo = makeTaperedTube([
      [L.analyzerX - L.analyzerW * 0.28, handleTopY - 0.008 * S, L.analyzerZ],
      [L.analyzerX - L.analyzerW * 0.26, handleTopY + 0.026 * S, L.analyzerZ],
      [L.analyzerX + L.analyzerW * 0.26, handleTopY + 0.026 * S, L.analyzerZ],
      [L.analyzerX + L.analyzerW * 0.28, handleTopY - 0.008 * S, L.analyzerZ]
    ], 0.007 * S, 12, 8);
    animGroup.add(makeMesh('analyzer_carry_handle', handleGeo, matSteel));
    handleGeo.dispose();

    // Armored Sensor Data Cable bridging Analyzer -> PC Chassis
    const linkGeo = makeTaperedTube([
      [L.analyzerX - L.analyzerW * 0.48, L.matH + L.footH + 0.065 * S, L.analyzerZ - 0.04 * S],
      [(L.analyzerX - L.analyzerW * 0.5 + L.pcX + L.chassisW * 0.5) * 0.5, L.matH + L.footH + 0.045 * S, L.analyzerZ - 0.07 * S],
      [L.pcX + L.chassisW * 0.48, L.chassisBotY + 0.065 * S, L.chassisZ - 0.04 * S]
    ], 0.0075 * S, 10, 8);
    animGroup.add(makeMesh('analyzer_data_cable', linkGeo, matHotkey));
    linkGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', monitorOffset, [0, L.monH + 0.004 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, -L.trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pcX - L.kbW * 0.5 - 0.055 * S, L.matH + 0.002 * S, L.kbZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lab_pc_workstation',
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