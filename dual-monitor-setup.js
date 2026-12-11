// Asset: dual_monitor_setup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// Features: Sit-stand desk, dual articulated VESA monitor arms, 512px telemetry screens, sliding tray, rear cable management

export const meta = {
  id: 'dual_monitor_setup',
  name: 'Dual Monitor Setup',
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
  affordances: ['workstation_desk', 'articulated_monitors', 'openable_drawer', 'surface_placement'],
  sceneTags: ['office', 'desk', 'monitor', 'dual_monitor', 'workstation', 'tech', 'creator', 'ergonomic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front-center desk surface for keyboards, notebooks, or small accessories',
    interior_socket: 'Inside sliding under-desk accessory tray for pens, drives, or handheld pickups',
    cup_slot: 'Front-right tabletop anchor for a mug, tumbler, or desk plant'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_walnut',
      options: ['studio_walnut', 'nordic_silver', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deskWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.25,
      max: 1.80,
      step: 0.05
    },
    hasStudioPeripherals: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Rig',
      values: {
        colorway: 'studio_walnut',
        accentColor: '',
        deskWidth: 1.50,
        hasStudioPeripherals: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Compact Desk',
      values: {
        colorway: 'nordic_silver',
        accentColor: '',
        deskWidth: 1.25,
        hasStudioPeripherals: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.88
      }
    },
    grand_max: {
      label: 'Executive Wide Setup',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '',
        deskWidth: 1.80,
        hasStudioPeripherals: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.12
      }
    },
    night_or_state: {
      label: 'Late Night Coding Rig',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '#00E5FF',
        deskWidth: 1.55,
        hasStudioPeripherals: true,
        openAmount: 0.40,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Nordic Dual Rig',
      values: {
        colorway: 'nordic_silver',
        accentColor: '#FF9E2C',
        deskWidth: 1.60,
        hasStudioPeripherals: false,
        openAmount: 0.50,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_chair',
    'studio_boom_microphone',
    'desktop_pc_tower',
    'adjustable_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_walnut', 'nordic_silver', 'obsidian_pro'], 'studio_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deskWidth = clamp(options.deskWidth, 1.25, 1.80, 1.50);
  const hasStudioPeripherals = options.hasStudioPeripherals !== undefined ? Boolean(options.hasStudioPeripherals) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, deskWidth, hasStudioPeripherals, openAmount, nightMode, scale: S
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
    studio_walnut: {
      top: '#8A5A36',
      frame: '#2C313A',
      alu: '#B8C4D0',
      shell: '#343B46',
      matPad: '#37424A',
      keycap: '#E8ECF0',
      mug: '#F0E6D6',
      glow: '#00E5FF'
    },
    nordic_silver: {
      top: '#D8C19C',
      frame: '#606A78',
      alu: '#CBD5E1',
      shell: '#475160',
      matPad: '#4A5D72',
      keycap: '#F5F7FA',
      mug: '#D4A24C',
      glow: '#FF9E2C'
    },
    obsidian_pro: {
      top: '#323741',
      frame: '#1F232B',
      alu: '#9AA6B4',
      shell: '#252A34',
      matPad: '#2A2F38',
      keycap: '#434B58',
      mug: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deskW = deskWidth * S;
  const deskH = 0.75 * S;
  const deskD = 0.74 * S;
  const topThick = 0.040 * S;
  const topBotY = deskH - topThick;
  const footH = 0.032 * S;
  const footLen = 0.62 * S;
  const legInsetX = deskW * 0.5 - 0.13 * S;
  const drawerW = 0.44 * S;
  const drawerH = 0.068 * S;
  const drawerD = 0.30 * S;
  const drawerStroke = 0.22 * S;
  const monW = Math.min(0.56 * S, deskW * 0.37);
  const monH = monW * 0.58;
  const monD = 0.032 * S;
  const monYawRad = 0.16;
  const monCenterX = monW * 0.5 * Math.cos(monYawRad) + 0.015 * S;
  const monCenterY = deskH + 0.34 * S;
  const armPostZ = -deskD * 0.5 + 0.068 * S;
  const armPostH = 0.40 * S;
  const monPivotZ = armPostZ + 0.145 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.55);

  const L = strictLayout({
    S, deskW, deskH, deskD, topThick, topBotY,
    footH, footLen, legInsetX,
    drawerW, drawerH, drawerD, drawerStroke,
    monW, monH, monD, monYawRad, monCenterX, monCenterY,
    armPostZ, armPostH, monPivotZ, smoothVal
  });

  const matTop = makeMat('mat_desk_top', 'wood_natural', {
    color: pal.top, roughness: 0.72, metalness: 0.02
  });
  const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matAlu = makeMat('mat_desk_alu', 'metal_hardware', {
    color: pal.alu, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matShell = makeMat('mat_monitor_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
    color: pal.matPad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
  });
  const matKeycap = makeMat('mat_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.50, metalness: 0.04
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMug = makeMat('mat_desk_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.38, metalness: 0.04
  });
  const matCork = makeMat('mat_coaster_cork', 'wood_natural', {
    color: '#A97C50', roughness: 0.86, metalness: 0.01, microKind: 'cork'
  });
  const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18
  });
  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenLeft = makeCanvasDecal('mat_screen_left_decal', (ctx, w, h) => {
    ctx.fillStyle = '#0E141F';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#162032';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillRect(0, 24, 96, h - 24);
    ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(16, 12, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(30, 12, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(44, 12, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('WORKSPACE // SCENE.TS', 64, 16, 220);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i === 2 ? '#00E5FF' : '#475569';
      ctx.fillRect(14, 38 + i * 20, 52 + (i % 3) * 10, 7);
    }
    const lineCols = ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#94A3B8', '#F472B6'];
    for (let row = 0; row < 11; row++) {
      const y = 38 + row * 18;
      const indent = (row % 4) * 14;
      ctx.fillStyle = lineCols[row % lineCols.length];
      ctx.fillRect(112 + indent, y, 44 + (row % 3) * 24, 6);
      ctx.fillStyle = '#64748B';
      ctx.fillRect(164 + indent + (row % 3) * 24, y, 68 + (row % 2) * 38, 6);
    }
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 2;
    ctx.strokeRect(356, 40, 138, 120);
    ctx.beginPath();
    ctx.moveTo(372, 132); ctx.lineTo(425, 62); ctx.lineTo(478, 132); ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(356, 174, 138, 62);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(368, 190, 96, 8);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillRect(368, 208, 68, 8);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.06,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matScreenRight = makeCanvasDecal('mat_screen_right_decal', (ctx, w, h) => {
    ctx.fillStyle = '#101622';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#182234';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('TELEMETRY & PIPELINE MONITOR', 16, 17, 280);
    const cards = [
      { x: 18, c: '#00E5FF', v: '98.4%' },
      { x: 180, c: '#34D399', v: '12.4ms' },
      { x: 342, c: '#FF9E2C', v: '60 FPS' }
    ];
    for (const card of cards) {
      ctx.fillStyle = '#1B263B';
      ctx.fillRect(card.x, 38, 150, 56);
      ctx.fillStyle = card.c;
      ctx.fillRect(card.x, 38, 5, 56);
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(card.v, card.x + 16, 74, 122);
    }
    ctx.fillStyle = '#1B263B';
    ctx.fillRect(18, 108, 300, 130);
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const pts = [208, 192, 198, 166, 172, 144, 150, 126, 134];
    for (let i = 0; i < pts.length; i++) {
      const px = 32 + i * 33;
      if (i === 0) ctx.moveTo(px, pts[i]);
      else ctx.lineTo(px, pts[i]);
    }
    ctx.stroke();
    ctx.fillStyle = '#1B263B';
    ctx.fillRect(334, 108, 158, 130);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(413, 173, 40, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#FF9E2C';
    ctx.beginPath(); ctx.arc(413, 173, 40, -Math.PI * 0.5, Math.PI * 0.95); ctx.stroke();
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.06,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
    if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
    if (matByName.mat_desk_alu) matByName.mat_desk_alu.color.set(p.alu);
    if (matByName.mat_monitor_shell) matByName.mat_monitor_shell.color.set(p.shell);
    if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.matPad);
    if (matByName.mat_keycap) matByName.mat_keycap.color.set(p.keycap);
    if (matByName.mat_desk_mug) matByName.mat_desk_mug.color.set(p.mug);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(g);
      setDayEmissive(matByName.mat_accent_glow, g, 0.28);
      setNightEmissive(matByName.mat_accent_glow, g, 1.45);
    }
    if (matByName.mat_screen_left_decal) {
      setDayEmissive(matByName.mat_screen_left_decal, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_screen_left_decal, '#FFFFFF', 0.92);
    }
    if (matByName.mat_screen_right_decal) {
      setDayEmissive(matByName.mat_screen_right_decal, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_screen_right_decal, '#FFFFFF', 0.92);
    }
  });

  // 1. Tabletop & Sit-Stand Frame
  const topGeo = makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.013 * S, 2, L.smoothVal);
  const topMesh = markNamedPart(makeMesh('desk_tabletop', topGeo, matTop));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.006 * S], [0.022 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const grom = makeMesh(`desk_grommet_${tag}`, grommetGeo, matFrame);
    grom.position.set(sgn * (L.deskW * 0.32), L.deskH - 0.002 * S, -L.deskD * 0.5 + 0.095 * S);
    animGroup.add(grom);
  }
  grommetGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legInsetX * 2 + 0.08 * S, 0.048 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const crossbar = markNamedPart(makeMesh('desk_under_crossbar', crossbarGeo, matFrame));
  crossbar.position.set(0, L.topBotY - 0.022 * S, -0.04 * S);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.footH, L.footLen, 0.010 * S, 2, 2.5));
  const lowerColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topBotY * 0.56, 0.084 * S, 0.008 * S, 1, 2.6));
  const upperColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.topBotY * 0.52, 0.070 * S, 0.008 * S, 1, 2.6));
  const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.026 * S, L.deskD * 0.72, 0.006 * S, 1, 2.6));
  const glideGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * L.legInsetX;
    const foot = markNamedPart(makeMesh(`desk_foot_${tag}`, footGeo, matFrame));
    foot.position.set(lx, L.footH * 0.5 + 0.006 * S, 0);
    const lCol = markNamedPart(makeMesh(`desk_leg_lower_${tag}`, lowerColGeo, matFrame));
    lCol.position.set(lx, L.footH + L.topBotY * 0.26, -0.04 * S);
    const uCol = makeMesh(`desk_leg_upper_${tag}`, upperColGeo, matAlu);
    uCol.position.set(lx, L.topBotY - L.topBotY * 0.25, -0.04 * S);
    const brk = makeMesh(`desk_top_bracket_${tag}`, topBracketGeo, matFrame);
    brk.position.set(lx, L.topBotY - 0.012 * S, 0);
    animGroup.add(foot, lCol, uCol, brk);

    for (const sz of [-1, 1]) {
      const glide = makeMesh(`desk_glide_${tag}_${sz > 0 ? 'f' : 'b'}`, glideGeo, matRubber);
      glide.position.set(lx, 0, sz * (L.footLen * 0.42));
      animGroup.add(glide);
    }
  }
  footGeo.dispose(); lowerColGeo.dispose(); upperColGeo.dispose(); topBracketGeo.dispose(); glideGeo.dispose();

  // Sit-stand height controller keypad (front-right under edge)
  const ctrlPad = makeMesh('desk_height_controller', makeRoundedBox(0.11 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.6), matFrame);
  ctrlPad.position.set(-L.deskW * 0.34, L.topBotY - 0.012 * S, L.deskD * 0.5 - 0.018 * S);
  const ctrlLed = makeMesh('desk_controller_led', makeRoundedBox(0.036 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.6), matGlow, false);
  ctrlLed.position.set(-L.deskW * 0.34, L.topBotY - 0.012 * S, L.deskD * 0.5 + 0.016 * S);
  animGroup.add(ctrlPad, ctrlLed);

  // Rear cable management tray, power strip & cable spine (BACK 3/4 detail)
  const trayW = L.deskW * 0.58;
  const trayY = L.topBotY - 0.095 * S;
  const trayZ = -L.deskD * 0.5 + 0.12 * S;
  const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(trayW, 0.082 * S, 0.11 * S, 0.012 * S, 0.066 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
  cableTray.position.set(0, trayY, trayZ);
  animGroup.add(cableTray);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(`desk_tray_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * trayW * 0.38, L.topBotY, trayZ], [sgn * trayW * 0.38, trayY + 0.02 * S, trayZ], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
  }
  const powerStrip = makeMesh('desk_power_strip', makeRoundedBox(0.28 * S, 0.030 * S, 0.056 * S, 0.006 * S, 1, 2.6), matShell);
  powerStrip.position.set(0.05 * S, trayY - 0.008 * S, trayZ);
  const powerSwitch = makeMesh('desk_power_switch', makeRoundedBox(0.020 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6), matGlow, false);
  powerSwitch.position.set(0.16 * S, trayY + 0.009 * S, trayZ);
  animGroup.add(powerStrip, powerSwitch);

  const spinePts = [
    [-L.legInsetX + 0.045 * S, trayY, trayZ],
    [-L.legInsetX + 0.055 * S, trayY * 0.65, trayZ - 0.03 * S],
    [-L.legInsetX + 0.048 * S, trayY * 0.30, trayZ - 0.01 * S],
    [-L.legInsetX + 0.045 * S, 0.018 * S, trayZ + 0.02 * S]
  ];
  const cableSpine = makeMesh('desk_cable_spine', makeTaperedTube(spinePts, 0.018 * S, 14, 8, { profile: 'rect', aspect: 0.65 }), matRubber);
  animGroup.add(cableSpine);

  // 2. Under-Desk Sliding Accessory Drawer (prismatic_slide)
  const drawerY = L.topBotY - L.drawerH * 0.5 - 0.010 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0.16 * S, drawerY, L.deskD * 0.5 - 0.03 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('drawer_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('drawer_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matShell);
  drawerFront.position.set(0, 0, 0.004 * S);
  const drawerPull = makeMesh('drawer_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matAlu);
  drawerPull.position.set(0, -0.008 * S, 0.018 * S);
  const notebook = makeMesh('drawer_notebook', makeRoundedBox(0.16 * S, 0.014 * S, 0.21 * S, 0.003 * S, 1, 2.6), matPad);
  notebook.position.set(-0.07 * S, -0.012 * S, -L.drawerD * 0.52);
  notebook.rotation.y = 0.06;
  const stylus = makeMesh('drawer_stylus', makeTaperedTube([[0.08 * S, -0.012 * S, -L.drawerD * 0.78], [0.11 * S, -0.012 * S, -L.drawerD * 0.24]], [0.005 * S, 0.004 * S], 6, 6), matAlu);
  drawerOff.add(drawerBox, drawerFront, drawerPull, notebook, stylus);

  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`drawer_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.022 * S, L.drawerD + 0.04 * S, 0.003 * S, 1, 2.6), matAlu);
    rail.position.set(0.16 * S + sgn * (L.drawerW * 0.5 + 0.012 * S), drawerY + 0.012 * S, L.deskD * 0.5 - 0.03 * S - L.drawerD * 0.5);
    animGroup.add(rail);
  }

  // 3. Dual Articulated VESA Monitor Arm & Monitors
  const clampTop = markNamedPart(makeMesh('arm_desk_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.105 * S, 0.007 * S, 2, 2.5)), matFrame));
  clampTop.position.set(0, L.deskH + 0.010 * S, L.armPostZ);
  const clampBack = makeMesh('arm_clamp_jaw', makeRoundedBox(0.092 * S, L.topThick + 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.6), matFrame);
  clampBack.position.set(0, L.deskH - L.topThick * 0.5 - 0.018 * S, -L.deskD * 0.5 - 0.008 * S);
  const clampBot = makeMesh('arm_clamp_foot', makeRoundedBox(0.092 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.6), matFrame);
  clampBot.position.set(0, L.topBotY - 0.038 * S, L.armPostZ);
  const clampBolt = makeMesh('arm_clamp_bolt', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0.008 * S, 0.048 * S], [0, 0.048 * S]], 10), matAlu);
  clampBolt.position.set(0, L.topBotY - 0.056 * S, L.armPostZ);
  animGroup.add(clampTop, clampBack, clampBot, clampBolt);

  const postGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, L.armPostH], [0.020 * S, L.armPostH + 0.010 * S], [0, L.armPostH + 0.010 * S]
  ], 14);
  const armPost = markNamedPart(makeMesh('arm_center_post', postGeo, matAlu));
  armPost.position.set(0, L.deskH + 0.012 * S, L.armPostZ);
  const armCollar = makeMesh('arm_hub_collar', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.068 * S], [0, 0.068 * S]], 14), matFrame);
  armCollar.position.set(0, L.monCenterY - 0.052 * S, L.armPostZ);
  animGroup.add(armPost, armCollar);
  postGeo.dispose();

  const elbowGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.046 * S], [0, 0.046 * S]], 12);
  const monOffsets = [];

  for (const [idx, sgn] of [1, -1].entries()) {
    const tag = sgn > 0 ? 'l' : 'r';
    const mx = sgn * L.monCenterX;
    const elbowX = sgn * L.monCenterX * 0.56;
    const elbowY = L.monCenterY - 0.018 * S;
    const elbowZ = L.armPostZ + 0.062 * S;

    makeStrutBetween(`arm_upper_${tag}`, [sgn * 0.024 * S, elbowY, L.armPostZ], [elbowX, elbowY, elbowZ], 0.015 * S, matAlu, { parent: animGroup, embed: 0.015 * S });
    const elbow = makeMesh(`arm_elbow_${tag}`, elbowGeo, matFrame);
    elbow.position.set(elbowX, elbowY - 0.023 * S, elbowZ);
    animGroup.add(elbow);
    makeStrutBetween(`arm_fore_${tag}`, [elbowX, elbowY, elbowZ], [mx, L.monCenterY, L.monPivotZ], 0.014 * S, matAlu, { parent: animGroup, embed: 0.015 * S });

    // Braided monitor cable routed from back of monitor to rear cable tray
    const cablePts = [
      [mx, L.monCenterY - 0.04 * S, L.monPivotZ + 0.005 * S],
      [elbowX, elbowY - 0.05 * S, elbowZ - 0.015 * S],
      [sgn * 0.05 * S, L.deskH + 0.04 * S, L.armPostZ - 0.03 * S],
      [sgn * 0.08 * S, trayY + 0.02 * S, trayZ]
    ];
    const monCable = makeMesh(`monitor_cable_${tag}`, makeTaperedTube(cablePts, 0.006 * S, 12, 6), matRubber);
    animGroup.add(monCable);

    const monPivot = markNamedPart(mountPivotAtLocal(`monitor_${tag}_pivot`, animGroup, [mx, L.monCenterY, L.monPivotZ], {
      role: 'monitor_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-15, 20], y: [-35, 35] }
    }));
    const monOff = makeOffsetGroup(monPivot, `monitor_${tag}_offset`, { rot: [-0.04, -sgn * L.monYawRad, 0] });
    monOffsets.push({ tag, node: monOff });

    const vesaPlate = makeMesh(`monitor_vesa_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matFrame);
    vesaPlate.position.set(0, 0, 0.008 * S);
    const monBack = makeMesh(`monitor_rear_${tag}`, makeRoundedBox(L.monW * 0.90, L.monH * 0.84, 0.018 * S, 0.010 * S, 2, 2.5, 0.96), matShell);
    monBack.position.set(0, 0, 0.020 * S);
    const monBezel = markNamedPart(makeMesh(`monitor_bezel_${tag}`, makeRecessedPanel(L.monW, L.monH, L.monD, 0.013 * S, 0.009 * S, 0.005 * S, { face: '+z' }), matShell));
    monBezel.position.set(0, 0, 0.034 * S);
    const monLed = makeMesh(`monitor_power_led_${tag}`, makeRoundedBox(0.016 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.6), matGlow, false);
    monLed.position.set(-L.monW * 0.42, -L.monH * 0.47, 0.050 * S);
    const biasBar = makeMesh(`monitor_bias_led_${tag}`, makeRoundedBox(L.monW * 0.56, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlow, false);
    biasBar.position.set(0, L.monH * 0.24, 0.008 * S);
    monOff.add(vesaPlate, monBack, monBezel, monLed, biasBar);

    mountSurfaceDecal(`monitor_screen_${tag}`, monBezel, idx === 0 ? matScreenLeft : matScreenRight, [L.monW - 0.030 * S, L.monH - 0.030 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.007 * S,
      surfaceOffset: 0.002 * S,
      parent: monOff
    });
  }
  elbowGeo.dispose();

  // 4. Desktop Core Peripherals (Desk Mat, Mechanical Keyboard, Mouse, USB-C Hub)
  const matW = Math.min(0.84 * S, L.deskW * 0.58);
  const matD = 0.34 * S;
  const deskMat = markNamedPart(makeMesh('desk_leather_mat', makeRoundedBox(matW, 0.008 * S, matD, 0.004 * S, 1, 2.6), matPad));
  deskMat.position.set(-0.02 * S, L.deskH + 0.004 * S, 0.13 * S);
  animGroup.add(deskMat);

  const kbW = 0.33 * S;
  const kbD = 0.13 * S;
  const kbY = L.deskH + 0.016 * S;
  const kbZ = 0.14 * S;
  const kbCase = markNamedPart(makeMesh('desk_keyboard_case', bakeConvexEdgeHighlight(makeRoundedBox(kbW, 0.020 * S, kbD, 0.006 * S, 2, 2.5)), matAlu));
  kbCase.position.set(-0.07 * S, kbY, kbZ);
  kbCase.rotation.x = 0.08;
  const kbKeys = makeMesh('desk_keyboard_keys', makeRoundedBox(kbW - 0.024 * S, 0.012 * S, kbD - 0.024 * S, 0.003 * S, 1, 2.6), matKeycap);
  kbKeys.position.set(-0.07 * S, kbY + 0.012 * S, kbZ - 0.001 * S);
  kbKeys.rotation.x = 0.08;
  const kbEsc = makeMesh('desk_keyboard_esc', makeRoundedBox(0.020 * S, 0.013 * S, 0.018 * S, 0.003 * S, 1, 2.6), matGlow, false);
  kbEsc.position.set(-0.07 * S + kbW * 0.41, kbY + 0.016 * S, kbZ - kbD * 0.34);
  kbEsc.rotation.x = 0.08;
  animGroup.add(kbCase, kbKeys, kbEsc);

  const mouseBody = markNamedPart(makeMesh('desk_mouse', makeRoundedBox(0.064 * S, 0.034 * S, 0.112 * S, 0.018 * S, 2, 2.2), matShell));
  mouseBody.position.set(-0.30 * S, L.deskH + 0.022 * S, 0.14 * S);
  mouseBody.rotation.y = -0.06;
  const mouseWheel = makeMesh('desk_mouse_wheel', makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 10), matAlu);
  mouseWheel.rotation.z = Math.PI * 0.5;
  mouseWheel.position.set(-0.298 * S, L.deskH + 0.036 * S, 0.108 * S);
  animGroup.add(mouseBody, mouseWheel);

  const usbDock = makeMesh('desk_usb_dock', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.074 * S, 0.007 * S, 1, 2.6)), matAlu);
  usbDock.position.set(0, L.deskH + 0.013 * S, -0.08 * S);
  const dockLed = makeMesh('desk_dock_led', makeRoundedBox(0.028 * S, 0.005 * S, 0.005 * S, 0.001 * S, 1, 2.6), matGlow, false);
  dockLed.position.set(0, L.deskH + 0.014 * S, -0.041 * S);
  animGroup.add(usbDock, dockLed);

  // 5. Optional Studio Peripherals (Speakers, Lightbar, Webcam, Mug)
  if (hasStudioPeripherals) {
    const spkW = 0.125 * S;
    const spkH = 0.195 * S;
    const spkD = 0.140 * S;
    const spkX = L.deskW * 0.5 - 0.10 * S;
    const spkZ = -0.10 * S;
    const spkGeo = makeRecessedPanel(spkW, spkH, spkD, 0.014 * S, 0.010 * S, 0.008 * S, { face: '+z' });
    const wooferGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.012 * S], [0.014 * S, 0.006 * S], [0, 0.014 * S]], 14);
    const tweeterGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.008 * S], [0, 0.012 * S]], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * spkX;
      const spkPad = makeMesh(`speaker_wedge_${tag}`, makeRoundedBox(spkW * 0.92, 0.024 * S, spkD * 0.90, 0.005 * S, 1, 2.6), matRubber);
      spkPad.position.set(sx, L.deskH + 0.012 * S, spkZ);
      const spkCab = markNamedPart(makeMesh(`studio_speaker_${tag}`, spkGeo, matShell));
      spkCab.position.set(sx, L.deskH + 0.022 * S + spkH * 0.5, spkZ);
      spkCab.rotation.set(-0.08, -sgn * 0.24, 0);
      const woofer = makeMesh(`speaker_woofer_${tag}`, wooferGeo, matAlu);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, -0.034 * S, spkD * 0.5 - 0.008 * S);
      const tweeter = makeMesh(`speaker_tweeter_${tag}`, tweeterGeo, matFrame);
      tweeter.rotation.x = Math.PI * 0.5;
      tweeter.position.set(0, 0.048 * S, spkD * 0.5 - 0.008 * S);
      spkCab.add(woofer, tweeter);
      animGroup.add(spkPad, spkCab);
    }
    spkGeo.dispose(); wooferGeo.dispose(); tweeterGeo.dispose();

    // Monitor Lightbar mounted on Left Monitor offset
    const monLOff = monOffsets[0].node;
    const lightBar = markNamedPart(makeMesh('monitor_lightbar', makeRoundedBox(L.monW * 0.68, 0.020 * S, 0.024 * S, 0.008 * S, 1, 2.6), matFrame));
    lightBar.position.set(0, L.monH * 0.5 + 0.014 * S, 0.046 * S);
    const lightClip = makeMesh('monitor_lightbar_clip', makeRoundedBox(0.056 * S, 0.032 * S, 0.058 * S, 0.006 * S, 1, 2.6), matFrame);
    lightClip.position.set(0, L.monH * 0.5 + 0.008 * S, 0.024 * S);
    const lightStrip = makeMesh('monitor_lightbar_led', makeRoundedBox(L.monW * 0.60, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlow, false);
    lightStrip.position.set(0, L.monH * 0.5 + 0.004 * S, 0.050 * S);
    monLOff.add(lightBar, lightClip, lightStrip);

    // 4K Webcam mounted on Right Monitor offset
    const monROff = monOffsets[1].node;
    const camBody = markNamedPart(makeMesh('monitor_webcam', makeRoundedBox(0.088 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.6), matFrame));
    camBody.position.set(0, L.monH * 0.5 + 0.016 * S, 0.038 * S);
    const camLens = makeMesh('monitor_webcam_lens', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 12), matGlass);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.set(0, L.monH * 0.5 + 0.016 * S, 0.054 * S);
    monROff.add(camBody, camLens);

    // Coffee Mug on Cork Coaster (front-left)
    const mugX = L.deskW * 0.37;
    const mugZ = L.deskD * 0.24;
    const coaster = makeMesh('desk_coaster', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.006 * S], [0, 0.006 * S]], 14), matCork);
    coaster.position.set(mugX, L.deskH, mugZ);
    const mugGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.040 * S, 0.018 * S], [0.041 * S, 0.092 * S],
      [0.035 * S, 0.094 * S], [0.034 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const mug = makeMesh('desk_coffee_mug', mugGeo, matMug);
    mug.position.set(mugX, L.deskH + 0.006 * S, mugZ);
    mug.rotation.y = 0.5 + (rand() - 0.5) * 0.2;
    const mugHandle = makeMesh('desk_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12, Math.PI), matMug);
    mugHandle.rotation.z = -Math.PI * 0.5;
    mugHandle.position.set(0.039 * S, 0.052 * S, 0);
    mug.add(mugHandle);
    animGroup.add(coaster, mug);
    mugGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.005 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [-L.deskW * 0.38, L.deskH, L.deskD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_desk_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monOffsets[0].node, {
    name: 'col_monitor_l',
    type: 'box',
    parentNode: monOffsets[0].node,
    layer: 'prop'
  });
  addAutoCollider(monOffsets[1].node, {
    name: 'col_monitor_r',
    type: 'box',
    parentNode: monOffsets[1].node,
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