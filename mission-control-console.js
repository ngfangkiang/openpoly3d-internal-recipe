// Asset: mission_control_console | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Role: Workstation Pro Rig (Mission Control Telemetry Console with Sliding Keyboard Tray & Launch Lever)
// Rig: hinge_mechanism (drawer_console_pivot prismatic_slide + lever_pivot rigid_pivot)

export const meta = {
  id: 'mission_control_console',
  name: 'Mission Control Console',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'telemetry_display', 'customizable_colorway'],
  sceneTags: ['console', 'mission_control', 'space', 'workstation', 'telemetry', 'desk', 'office_tech', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of main console desk surface for headsets, clipboards, or small equipment',
    interior_socket: 'Inside sliding keyboard and diagnostic tray for small tools or data cartridges',
    monitor_slot: 'Upper telemetry deck mount for auxiliary radar or communications displays',
    cup_slot: 'Recessed right-hand desk coaster for operator mug or flask'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apollo_slate',
      options: ['apollo_slate', 'orbital_white', 'command_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.28,
      max: 1.84,
      step: 0.08
    },
    hasOverheadRack: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apollo Slate Command',
      values: { colorway: 'apollo_slate', accentColor: '', consoleWidth: 1.56, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Orbital Terminal',
      values: { colorway: 'orbital_white', accentColor: '', consoleWidth: 1.28, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Mission Director Rig',
      values: { colorway: 'command_olive', accentColor: '', consoleWidth: 1.84, hasOverheadRack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Launch Telemetry',
      values: { colorway: 'apollo_slate', accentColor: '#00E5FF', consoleWidth: 1.56, hasOverheadRack: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low-Profile Flight Desk',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', consoleWidth: 1.44, hasOverheadRack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_flight_chair',
    'telemetry_server_rack',
    'orbital_status_wall_screen',
    'mission_comms_headset'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apollo_slate', 'orbital_white', 'command_olive'], 'apollo_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 1.28, 1.84, 1.56);
  const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasOverheadRack, openAmount, nightMode, scale: S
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
    apollo_slate:  { body: '#495464', trim: '#252B33', metal: '#B8C4D0', bolster: '#303844', accent: '#D9822B', glow: '#00E5FF', screenBg: '#091A24' },
    orbital_white: { body: '#DCE3EC', trim: '#323A46', metal: '#A6B5C5', bolster: '#465264', accent: '#E04F3E', glow: '#2FD4FF', screenBg: '#0B1E2E' },
    command_olive: { body: '#526152', trim: '#272D28', metal: '#C4B998', bolster: '#3A3E36', accent: '#E6A23C', glow: '#52FF9A', screenBg: '#0B2018' }
  };
  const pal = PALETTES[colorway] || PALETTES.apollo_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deskW = consoleWidth * S;
  const deskH = 0.76 * S;
  const deskD = 0.82 * S;
  const topThick = 0.056 * S;
  const footH = 0.032 * S;
  const pedW = 0.34 * S;
  const pedH = deskH - topThick - footH;
  const pedD = 0.70 * S;
  const pedOffsetX = deskW * 0.5 - pedW * 0.5 - 0.04 * S;
  const kneeSpanW = Math.max(0.46 * S, deskW - pedW * 2 - 0.10 * S);
  const drawerW = Math.min(0.66 * S, kneeSpanW - 0.06 * S);
  const drawerH = 0.072 * S;
  const drawerD = 0.38 * S;
  const drawerStroke = 0.26 * S;
  const turretW = deskW * 0.88;
  const turretH = 0.44 * S;
  const turretD = 0.34 * S;
  const turretZ = -deskD * 0.5 + turretD * 0.5 + 0.04 * S;
  const overheadY = deskH + turretH + 0.28 * S;
  const rFoot = 0.032 * S;
  const rKnob = 0.015 * S;
  const rTrackball = 0.024 * S;

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, footH, pedW, pedH, pedD, pedOffsetX,
    kneeSpanW, drawerW, drawerH, drawerD, drawerStroke,
    turretW, turretH, turretD, turretZ, overheadY, rFoot, rKnob, rTrackball,
    hasOverheadRack
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_console_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBolster = makeMat('mat_console_bolster', 'cloth_accent', {
    color: pal.bolster, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matAccent = makeMat('mat_console_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matAmberLed = makeMat('mat_console_amber_led', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.16, metalness: 0.06,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });

  const matMainScreen = makeCanvasDecal('mat_console_main_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0,229,255,0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 42); ctx2d.lineTo(gx, h - 28); ctx2d.stroke();
    }
    for (let gy = 56; gy < h - 24; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(0,229,255,0.16)';
    ctx2d.fillRect(16, 12, w - 32, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('ORBITAL TRAJECTORY · T+04:12:08', 24, 30, w - 150);
    ctx2d.fillStyle = '#52FF9A';
    ctx2d.fillText('NOMINAL', w - 108, 30, 88);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.56, w * 0.30, h * 0.24, -0.14, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E5F8A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.44, h * 0.56, 32, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#7CE8FF';
    ctx2d.lineWidth = 2;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.42, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#D8F6FF';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('ALT 418.2 KM', w - 134, 72, 112);
    ctx2d.fillText('VEL 7.66 KM/S', w - 134, 96, 112);
    ctx2d.fillText('INC 51.6 DEG', w - 134, 120, 112);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i === 3 ? '#FF9E2C' : '#52FF9A';
      ctx2d.fillRect(w - 134, 138 + i * 20, 68 + (i % 3) * 14, 10);
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.10 : 0.24,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10
  });

  const matSideScreenL = makeCanvasDecal('mat_console_screen_l', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PROPULSION SYS', 18, 30, w - 36);
    const bars = [0.84, 0.72, 0.91, 0.64, 0.78];
    for (let i = 0; i < bars.length; i++) {
      const bx = 26 + i * 44;
      const bh = Math.round(bars[i] * 135);
      ctx2d.fillStyle = '#183446';
      ctx2d.fillRect(bx, 56, 26, 140);
      ctx2d.fillStyle = i === 2 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 196 - bh, 26, bh);
    }
    ctx2d.fillStyle = '#52FF9A';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('LOX 94%  CH4 91%', 18, 232, w - 36);
    ctx2d.strokeStyle = '#2FD4FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
  });

  const matSideScreenR = makeCanvasDecal('mat_console_screen_r', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#52FF9A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('COMMS RADAR', 18, 30, w - 36);
    const cx = w * 0.5, cy = h * 0.54;
    ctx2d.strokeStyle = 'rgba(82,255,154,0.45)';
    ctx2d.lineWidth = 2;
    for (const r of [24, 48, 72]) {
      ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.stroke();
    }
    ctx2d.beginPath(); ctx2d.moveTo(cx - 76, cy); ctx2d.lineTo(cx + 76, cy); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy - 76); ctx2d.lineTo(cx, cy + 76); ctx2d.stroke();
    ctx2d.strokeStyle = '#52FF9A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + 52, cy - 42); ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(cx + 32, cy - 26, 6, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('LOCK: DSN-GOLDSTONE', 18, 232, w - 36);
    ctx2d.strokeStyle = '#52FF9A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#52FF9A', emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: '#52FF9A', dayEmissiveIntensity: 0.22,
    nightEmissive: '#52FF9A', nightEmissiveIntensity: 1.05
  });

  const matOverheadScreen = makeCanvasDecal('mat_console_overhead_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FLIGHT DIRECTOR · GO', 18, 34, w - 36);
    const labels = ['FIDO', 'GUIDO', 'EECOM', 'GNC'];
    for (let i = 0; i < 4; i++) {
      const bx = 18 + i * 56;
      ctx2d.fillStyle = i === 2 ? '#FF9E2C' : '#3FB950';
      ctx2d.fillRect(bx, 54, 48, 32);
      ctx2d.fillStyle = '#09141C';
      ctx2d.font = 'bold 13px monospace';
      ctx2d.fillText(labels[i], bx + 4, 75, 40);
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, {
    width: 256, height: 112, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.0 : 0.20,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apollo_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_bolster) matByName.mat_console_bolster.color.set(p.bolster);
    if (matByName.mat_console_accent) matByName.mat_console_accent.color.set(p.accent);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(gHex);
      setDayEmissive(matByName.mat_console_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_console_glow, gHex, 1.40);
    }
    if (matByName.mat_console_amber_led) {
      setDayEmissive(matByName.mat_console_amber_led, '#FF9E2C', 0.22);
      setNightEmissive(matByName.mat_console_amber_led, '#FF9E2C', 1.25);
    }
    for (const [mName, eHex, dayI, nightI] of [
      ['mat_console_main_screen', gHex, 0.24, 1.10],
      ['mat_console_screen_l', gHex, 0.22, 1.05],
      ['mat_console_screen_r', '#52FF9A', 0.22, 1.05],
      ['mat_console_overhead_screen', gHex, 0.20, 1.00]
    ]) {
      if (matByName[mName]) {
        setDayEmissive(matByName[mName], eHex, dayI);
        setNightEmissive(matByName[mName], eHex, nightI);
      }
    }
  });

  // 1. Primary Structural Massing: Desktop Slab, Wrist Bolster & Twin Server Pedestals
  const deskTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smooth));
  const deskTop = markNamedPart(makeMesh('console_desktop', deskTopGeo, matBody));
  deskTop.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(deskTop);
  deskTopGeo.dispose();

  const deskEdgeTrimGeo = makeRoundedBox(L.deskW + 0.014 * S, 0.020 * S, L.deskD + 0.014 * S, 0.008 * S, 1, smooth);
  const deskEdgeTrim = makeMesh('console_desk_bumper', deskEdgeTrimGeo, matTrim);
  deskEdgeTrim.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(deskEdgeTrim);
  deskEdgeTrimGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.deskW * 0.62, 0.024 * S, 0.088 * S, 0.011 * S, 2, 2.3);
  const bolster = markNamedPart(makeMesh('console_wrist_bolster', bolsterGeo, matBolster));
  bolster.position.set(0, L.deskH + 0.008 * S, L.deskD * 0.5 - 0.068 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 10);
  const pedBayGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.036 * S, 0.055 * S, 0.012 * S, { upAxis: '+z' });
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.088 * S, 0.095 * S, 0.038 * S, 0.006 * S, 1, 2.6));
  const pedHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.24 * S, 0.028 * S, 0.006 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pedOffsetX;
    const ped = markNamedPart(makeMesh(`console_pedestal_${tag}`, pedBayGeo, matBody));
    ped.position.set(px, L.footH + L.pedH * 0.5, -0.02 * S);
    animGroup.add(ped);

    for (const fz of [-L.pedD * 0.36, L.pedD * 0.36]) {
      for (const fx of [-L.pedW * 0.32, L.pedW * 0.32]) {
        const foot = makeMesh(`console_foot_${tag}_${fx > 0 ? 'a' : 'b'}_${fz > 0 ? 'f' : 'r'}`, footGeo, matTrim);
        foot.position.set(px + fx, 0, -0.02 * S + fz);
        animGroup.add(foot);
      }
    }

    for (let bi = 0; bi < 3; bi++) {
      const by = L.footH + 0.16 * S + bi * 0.145 * S;
      const blade = makeMesh(`console_blade_${tag}_${bi + 1}`, bladeGeo, matTrim);
      blade.position.set(px, by, -0.02 * S + L.pedD * 0.5 - 0.024 * S);
      animGroup.add(blade);

      const led = makeMesh(`console_blade_led_${tag}_${bi + 1}`, makeRoundedBox(0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), bi === 1 ? matAmberLed : matGlow, false);
      led.position.set(px + (L.pedW * 0.26), by, -0.02 * S + L.pedD * 0.5 - 0.002 * S);
      animGroup.add(led);
    }

    const handle = makeMesh(`console_ped_handle_${tag}`, pedHandleGeo, matMetal);
    handle.position.set(px + sgn * (L.pedW * 0.5 + 0.010 * S), L.footH + L.pedH * 0.62, 0.08 * S);
    animGroup.add(handle);
  }
  footGeo.dispose(); pedBayGeo.dispose(); bladeGeo.dispose(); pedHandleGeo.dispose();

  // 2. Rear Modesty Service Panel, Louvered Vents & Cable Routing Tray (BACK 3/4 Polish)
  const backPanelW = L.deskW - L.pedW * 2 + 0.04 * S;
  const backPanelH = L.pedH * 0.78;
  const backPanelZ = -L.deskD * 0.5 + 0.09 * S;
  const backPanel = markNamedPart(makeMesh(
    'console_back_service_panel',
    makeRecessedPanel(backPanelW, backPanelH, 0.055 * S, 0.04 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
    matBody
  ));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, L.footH + L.pedH - backPanelH * 0.5, backPanelZ);
  animGroup.add(backPanel);

  const ventSlatGeo = makeRoundedBox(backPanelW * 0.62, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`console_rear_vent_${vi + 1}`, ventSlatGeo, matTrim);
    slat.position.set(0, L.footH + L.pedH * 0.42 + vi * 0.044 * S, backPanelZ - 0.024 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const cableTray = markNamedPart(makeMesh(
    'console_rear_cable_tray',
    makeRecessedPanel(backPanelW * 0.86, 0.085 * S, 0.11 * S, 0.014 * S, 0.068 * S, 0.006 * S, { upAxis: '+y' }),
    matTrim
  ));
  cableTray.position.set(0, L.footH + L.pedH * 0.24, backPanelZ - 0.072 * S);
  animGroup.add(cableTray);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (backPanelW * 0.34);
    const conduitGeo = makeTaperedTube([
      [cx, L.deskH + 0.16 * S, L.turretZ - L.turretD * 0.42],
      [cx, L.deskH + 0.08 * S, backPanelZ - 0.10 * S],
      [cx, L.footH + L.pedH * 0.24, backPanelZ - 0.08 * S],
      [sgn * (L.pedOffsetX - L.pedW * 0.35), L.footH + L.pedH * 0.24, backPanelZ - 0.03 * S]
    ], 0.018 * S, 16, 8);
    const conduit = makeMesh(`console_rear_conduit_${tag}`, conduitGeo, matTrim);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 3. Sliding Keyboard & Diagnostic Drawer (prismatic_slide)
  const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.012 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_console_pivot', animGroup, [0, drawerY, L.deskD * 0.5 - 0.05 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerTray = markNamedPart(makeMesh(
    'console_drawer_tray',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('console_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 1, smooth)), matBody);
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('console_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.6)), matMetal);
  drawerPull.position.set(0, 0, 0.024 * S);
  const kbBase = makeMesh('console_keyboard_deck', makeRoundedBox(L.drawerW * 0.78, 0.018 * S, L.drawerD * 0.56, 0.005 * S, 1, 2.6), matBody);
  kbBase.position.set(0, -0.014 * S, -L.drawerD * 0.44);
  const keyCluster = makeMesh('console_keyboard_keys', makeRoundedBox(L.drawerW * 0.70, 0.012 * S, L.drawerD * 0.42, 0.003 * S, 1, 2.8), matMetal);
  keyCluster.position.set(0, -0.001 * S, -L.drawerD * 0.44);
  drawerOff.add(drawerTray, drawerFace, drawerPull, kbBase, keyCluster);

  // 4. Upper Telemetry Console Turret & Angled Multi-Display Array
  const turretBaseY = L.deskH - 0.008 * S;
  const centerBayW = L.turretW * 0.48;
  const sideBayW = L.turretW * 0.255;

  const centerHousing = markNamedPart(makeMesh(
    'console_center_monitor_housing',
    makeRecessedPanel(centerBayW, L.turretH, L.turretD, 0.034 * S, 0.044 * S, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  centerHousing.position.set(0, turretBaseY + L.turretH * 0.5 + 0.06 * S, L.turretZ);
  centerHousing.rotation.x = -0.14;
  animGroup.add(centerHousing);

  const mainBackGeo = makeRoundedBox(centerBayW - 0.072 * S, L.turretH - 0.072 * S, 0.018 * S, 0.004 * S, 1, 2.8);
  const mainScreenHost = markNamedPart(makeMesh('console_main_screen_backing', mainBackGeo, matTrim));
  mainScreenHost.position.set(0, 0, L.turretD * 0.5 - 0.032 * S);
  centerHousing.add(mainScreenHost);
  mainBackGeo.dispose();

  mountSurfaceDecal('console_main_screen_decal', mainScreenHost, matMainScreen, [centerBayW - 0.088 * S, L.turretH - 0.088 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: centerHousing
  });

  const centerPlinth = makeMesh('console_turret_plinth', makeRoundedBox(L.turretW * 0.96, 0.085 * S, L.turretD * 0.92, 0.014 * S, 2, smooth), matTrim);
  centerPlinth.position.set(0, turretBaseY + 0.042 * S, L.turretZ);
  animGroup.add(centerPlinth);

  const sideBackGeo = makeRoundedBox(sideBayW - 0.064 * S, L.turretH * 0.88 - 0.064 * S, 0.018 * S, 0.004 * S, 1, 2.8);
  const sideHousingGeo = makeRecessedPanel(sideBayW, L.turretH * 0.88, L.turretD * 0.92, 0.030 * S, 0.038 * S, 0.012 * S, { upAxis: '+z' });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`console_wing_monitor_${tag}`, sideHousingGeo, matBody));
    wing.position.set(sgn * (centerBayW * 0.5 + sideBayW * 0.46), turretBaseY + L.turretH * 0.46 + 0.06 * S, L.turretZ + 0.035 * S);
    wing.rotation.set(-0.14, -sgn * 0.24, 0);
    animGroup.add(wing);

    const sHost = makeMesh(`console_wing_backing_${tag}`, sideBackGeo, matTrim);
    sHost.position.set(0, 0, L.turretD * 0.46 - 0.028 * S);
    wing.add(sHost);

    mountSurfaceDecal(
      `console_wing_screen_${tag}`,
      sHost,
      sgn > 0 ? matSideScreenL : matSideScreenR,
      [sideBayW - 0.078 * S, L.turretH * 0.88 - 0.078 * S],
      { face: '+z', surfaceOffset: 0.0045 * S, parent: wing }
    );
  }
  sideBackGeo.dispose(); sideHousingGeo.dispose();

  // 5. Sloped Tactile Control Deck, Illuminated Buttons, Dials & Hinged Launch Lever
  const slopeProfile = [
    [-0.10 * S, 0], [0.10 * S, 0], [0.10 * S, 0.034 * S], [-0.085 * S, 0.088 * S], [-0.10 * S, 0.088 * S]
  ];
  const slopeDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slopeProfile, L.turretW * 0.92, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const slopeDeck = markNamedPart(makeMesh('console_control_deck', slopeDeckGeo, matTrim));
  slopeDeck.position.set(0, turretBaseY + 0.002 * S, L.turretZ + L.turretD * 0.5 + 0.085 * S);
  animGroup.add(slopeDeck);
  slopeDeckGeo.dispose();

  const btnGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  const deckMidZ = L.turretZ + L.turretD * 0.5 + 0.095 * S;
  const deckMidY = turretBaseY + 0.058 * S;
  for (let i = 0; i < 6; i++) {
    const bx = -0.18 * S + i * 0.068 * S;
    const bMat = i === 0 ? matAccent : (i % 2 === 0 ? matGlow : matAmberLed);
    const btn = makeMesh(`console_tactile_btn_${i + 1}`, btnGeo, bMat, false);
    btn.position.set(bx, deckMidY, deckMidZ);
    btn.rotation.x = 0.27;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.78, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (let ki = 0; ki < 3; ki++) {
    const knob = makeMesh(`console_rotary_knob_${ki + 1}`, knobGeo, matMetal);
    knob.position.set(0.24 * S + ki * 0.052 * S, deckMidY - 0.004 * S, deckMidZ + 0.006 * S);
    knob.rotation.x = 0.27;
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Articulated Mission Throttle / Launch Lever (hinge_mechanism)
  const leverX = -L.turretW * 0.34;
  const leverBase = makeMesh('console_lever_housing', makeRoundedBox(0.072 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.6), matMetal);
  leverBase.position.set(leverX, deckMidY - 0.004 * S, deckMidZ);
  leverBase.rotation.x = 0.27;
  animGroup.add(leverBase);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, deckMidY + 0.006 * S, deckMidZ], {
    role: 'throttle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(-0.35 + openAmount * 0.85), 0, 0] });
  makeStrutBetween('console_lever_stem', [0, 0, 0], [0, 0.105 * S, 0], 0.009 * S, matMetal, { parent: leverOff, embed: 0.008 * S });
  const leverGrip = markNamedPart(makeMesh('console_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.032 * S, 0.010 * S, 2, 2.4)), matAccent));
  leverGrip.position.set(0, 0.112 * S, 0);
  leverOff.add(leverGrip);

  // 6. Hero Asymmetry Props: Trackball (Left), Comms Handset + Coaster (Right)
  const tbPad = makeMesh('console_trackball_base', makeRoundedBox(0.11 * S, 0.024 * S, 0.12 * S, 0.010 * S, 2, 2.4), matTrim);
  tbPad.position.set(-L.deskW * 0.36, L.deskH + 0.010 * S, 0.19 * S);
  const tbBall = makeMesh('console_trackball_sphere', new THREE.SphereGeometry(L.rTrackball, 12, 10), matAccent);
  tbBall.position.set(-L.deskW * 0.36, L.deskH + 0.028 * S, 0.19 * S);
  animGroup.add(tbPad, tbBall);

  const commsX = L.deskW * 0.37;
  const commsZ = 0.14 * S;
  const cradle = markNamedPart(makeMesh('console_comms_cradle', makeRoundedBox(0.072 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5), matTrim));
  cradle.position.set(commsX, L.deskH + 0.014 * S, commsZ);
  const handset = makeMesh('console_comms_handset', makeRoundedBox(0.044 * S, 0.034 * S, 0.185 * S, 0.014 * S, 2, 2.3), matBody);
  handset.position.set(commsX, L.deskH + 0.042 * S, commsZ);
  handset.rotation.y = -0.08;
  const commsCordGeo = makeTaperedTube([
    [commsX - 0.01 * S, L.deskH + 0.032 * S, commsZ - 0.08 * S],
    [commsX - 0.04 * S, L.deskH + 0.012 * S, commsZ - 0.13 * S],
    [commsX - 0.02 * S, L.deskH + 0.020 * S, L.turretZ + L.turretD * 0.45]
  ], 0.006 * S, 12, 6);
  const commsCord = makeMesh('console_comms_cord', commsCordGeo, matTrim);
  animGroup.add(cradle, handset, commsCord);
  commsCordGeo.dispose();

  const coasterX = L.deskW * 0.25;
  const coasterZ = 0.23 * S;
  const coasterGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.010 * S], [0.044 * S, 0.010 * S], [0.044 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const coaster = makeMesh('console_cup_coaster', coasterGeo, matMetal);
  coaster.position.set(coasterX, L.deskH - 0.001 * S, coasterZ);
  animGroup.add(coaster);
  coasterGeo.dispose();

  // 7. Optional Overhead Auxiliary Telemetry Rack (Structure Knob)
  if (L.hasOverheadRack) {
    const rackGroup = makeGroup('console_overhead_rack');
    const postX = L.turretW * 0.38;
    const postBaseY = turretBaseY + L.turretH * 0.85;
    const postZ = L.turretZ - L.turretD * 0.22;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `console_gantry_post_${tag}`,
        [sgn * postX, postBaseY, postZ],
        [sgn * postX, L.overheadY, postZ + 0.05 * S],
        0.020 * S, matMetal, { parent: rackGroup, embed: 0.020 * S }
      );
    }

    const crossbar = makeMesh('console_gantry_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.08 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.6)), matTrim);
    crossbar.position.set(0, L.overheadY, postZ + 0.05 * S);
    rackGroup.add(crossbar);

    const auxW = Math.min(0.42 * S, postX * 0.88);
    const auxH = 0.19 * S;
    const auxD = 0.072 * S;
    const auxGeo = makeRecessedPanel(auxW, auxH, auxD, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
    const auxBackGeo = makeRoundedBox(auxW - 0.048 * S, auxH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const auxMon = markNamedPart(makeMesh(`console_overhead_monitor_${tag}`, auxGeo, matBody));
      auxMon.position.set(sgn * (auxW * 0.54), L.overheadY - 0.02 * S, postZ + 0.095 * S);
      auxMon.rotation.set(0.28, 0, 0);
      rackGroup.add(auxMon);

      const auxHost = makeMesh(`console_overhead_backing_${tag}`, auxBackGeo, matTrim);
      auxHost.position.set(0, 0, auxD * 0.5 - 0.014 * S);
      auxMon.add(auxHost);

      mountSurfaceDecal(`console_overhead_decal_${tag}`, auxHost, matOverheadScreen, [auxW - 0.058 * S, auxH - 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: auxMon
      });
    }
    auxGeo.dispose(); auxBackGeo.dispose();

    const beaconBar = makeMesh('console_status_beacon', makeRoundedBox(0.22 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matGlow, false);
    beaconBar.position.set(0, L.overheadY + 0.030 * S, postZ + 0.055 * S);
    const beaconLens = makeMesh('console_status_lens', makeRoundedBox(0.24 * S, 0.030 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGlass, false);
    beaconLens.position.set(0, L.overheadY + 0.030 * S, postZ + 0.055 * S);
    rackGroup.add(beaconBar, beaconLens);

    animGroup.add(rackGroup);
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.005 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [0, turretBaseY + L.turretH + 0.06 * S, L.turretZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('cup_slot', animGroup, [coasterX, L.deskH + 0.005 * S, coasterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([deskTop, backPanel], {
    name: 'col_console_desk',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(centerHousing, {
    name: 'col_console_turret',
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