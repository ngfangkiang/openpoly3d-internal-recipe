// Asset: analog_mixing_desk | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stylized studio analog mixing console with sloped fader bed, backlit VU meter bridge,
// pull-out patchbay drawer, hinged rear cable hatch, and optional nearfield studio monitors.

export const meta = {
  id: 'analog_mixing_desk',
  name: 'Analog Mixing Desk',
  pack: 'music_stage',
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
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'interactive_console'],
  sceneTags: ['music', 'studio', 'mixer', 'console', 'audio', 'desk', 'analog', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front console deck work zone for headphones, notepad, or small studio accessories',
    interior_socket: 'Inside pull-out patchbay drawer for patch cables, tape reels, or adapters',
    top_stack: 'Center top shelf of the VU meter bridge for small studio clocks or acoustic meters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_neve',
      options: ['vintage_neve', 'abbey_walnut', 'cyber_mastering']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.20,
      max: 1.80,
      step: 0.15
    },
    hasStudioMonitors: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Neve Studio Console',
      values: { colorway: 'vintage_neve', accentColor: '', widthSpan: 1.50, hasStudioMonitors: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Broadcast Desk',
      values: { colorway: 'abbey_walnut', accentColor: '', widthSpan: 1.20, hasStudioMonitors: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Mastering Console',
      values: { colorway: 'cyber_mastering', accentColor: '', widthSpan: 1.80, hasStudioMonitors: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Late Night Mix Session',
      values: { colorway: 'vintage_neve', accentColor: '#FF9E2C', widthSpan: 1.65, hasStudioMonitors: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Analog Strip Desk',
      values: { colorway: 'abbey_walnut', accentColor: '#00E5FF', widthSpan: 1.35, hasStudioMonitors: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'reel_to_reel_recorder',
    'studio_acoustic_chair',
    'outboard_rack_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_neve', 'abbey_walnut', 'cyber_mastering'], 'vintage_neve');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
  const hasStudioMonitors = options.hasStudioMonitors !== undefined ? Boolean(options.hasStudioMonitors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasStudioMonitors, openAmount, nightMode, scale: S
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
    vintage_neve: {
      chassis: '#52616E', wood: '#8B5A32', leather: '#332C2A', metal: '#B8C4D0',
      dark: '#2D323A', accent: '#C93B4B', eqKnob: '#2F6FD6', woofer: '#D4A24C', glow: '#FF9E2C'
    },
    abbey_walnut: {
      chassis: '#484D52', wood: '#6E4224', leather: '#473022', metal: '#D4A24C',
      dark: '#282B30', accent: '#3B8C5A', eqKnob: '#D4A24C', woofer: '#C8A86B', glow: '#FFAE42'
    },
    cyber_mastering: {
      chassis: '#353B46', wood: '#3D424D', leather: '#22262E', metal: '#C6D1DC',
      dark: '#1D2026', accent: '#00B8D4', eqKnob: '#FF3B6B', woofer: '#7E8C9E', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_neve;
  const glowHex = resolveHex(accentColor, pal.glow);

  const channelCount = widthSpan >= 1.70 ? 10 : (widthSpan >= 1.45 ? 8 : 6);
  const deskW = widthSpan * S;
  const deskD = 0.82 * S;
  const deskH = 0.76 * S;
  const chassisBotY = 0.63 * S;
  const deckRearY = deskH + 0.085 * S;
  const cheekW = 0.056 * S;
  const innerW = deskW - cheekW * 2;
  const bridgeD = 0.24 * S;
  const bridgeH = 0.20 * S;
  const bridgeCenterZ = -deskD * 0.5 + bridgeD * 0.5 + 0.015 * S;
  const bridgeTopY = deckRearY + bridgeH;
  const bolsterD = 0.095 * S;
  const bolsterH = 0.052 * S;
  const drawerW = Math.min(0.56 * S, innerW * 0.44);
  const drawerH = 0.092 * S;
  const drawerD = 0.46 * S;
  const drawerStroke = 0.28 * S;
  const hatchW = innerW * 0.42;
  const hatchD = 0.14 * S;
  const hatchHingeY = chassisBotY + 0.11 * S;
  const hatchHingeZ = -deskD * 0.5 + 0.018 * S;

  const L = strictLayout({
    S, channelCount, deskW, deskD, deskH, chassisBotY, deckRearY,
    cheekW, innerW, bridgeD, bridgeH, bridgeCenterZ, bridgeTopY,
    bolsterD, bolsterH, drawerW, drawerH, drawerD, drawerStroke,
    hatchW, hatchD, hatchHingeY, hatchHingeZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_console_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_console_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matLeather = makeMat('mat_console_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_console_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.48, metalness: 0.34, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_console_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matEqKnob = makeMat('mat_console_eq_knob', 'secondary_trim', {
    color: pal.eqKnob, roughness: 0.40, metalness: 0.10
  });
  const matWoofer = makeMat('mat_console_woofer', 'secondary_trim', {
    color: pal.woofer, roughness: 0.52, metalness: 0.18
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    const dialCount = 4;
    const padX = 18;
    const gapX = 14;
    const dialW = (w - padX * 2 - gapX * (dialCount - 1)) / dialCount;
    const dialH = h - 36;
    const needleAngles = [-0.42, 0.18, 0.32, -0.12];
    for (let i = 0; i < dialCount; i++) {
      const dx = padX + i * (dialW + gapX);
      const dy = 18;
      const grad = ctx2d.createLinearGradient(dx, dy, dx, dy + dialH);
      grad.addColorStop(0, '#FFF2C2');
      grad.addColorStop(1, '#E8B858');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(dx, dy, dialW, dialH);
      ctx2d.strokeStyle = '#2B2218';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(dx, dy, dialW, dialH);

      const cx = dx + dialW * 0.5;
      const cy = dy + dialH * 0.88;
      const rad = dialH * 0.64;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 1.18, Math.PI * 1.62);
      ctx2d.strokeStyle = '#24201C';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 1.62, Math.PI * 1.82);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();

      ctx2d.fillStyle = '#24201C';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VU', cx, dy + dialH * 0.54, dialW - 20);
      ctx2d.font = 'bold 11px sans-serif';
      ctx2d.fillText(`BUS ${i + 1}`, cx, dy + dialH * 0.72, dialW - 16);

      const ang = -Math.PI * 0.5 + needleAngles[i];
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * (rad + 8), cy + Math.sin(ang) * (rad + 8));
      ctx2d.strokeStyle = '#1B1917';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: '#FFB85C', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFAA3B', nightEmissiveIntensity: 1.15
  });

  const matRearIoDecal = makeCanvasDecal('mat_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7888';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4DCE6';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ANALOG I/O · BALANCED XLR / TRS MATRIX', 20, 26, w - 40);
    for (let col = 0; col < 10; col++) {
      const cx = 36 + col * 48;
      for (let row = 0; row < 2; row++) {
        const cy = 58 + row * 40;
        ctx2d.fillStyle = '#12151A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = row === 0 ? '#D4A24C' : '#9AA6B6';
        ctx2d.lineWidth = 2.5;
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_neve;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_chassis) matByName.mat_console_chassis.color.set(p.chassis);
    if (matByName.mat_console_wood) matByName.mat_console_wood.color.set(p.wood);
    if (matByName.mat_console_leather) matByName.mat_console_leather.color.set(p.leather);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.dark);
    if (matByName.mat_console_accent) matByName.mat_console_accent.color.set(p.accent);
    if (matByName.mat_console_eq_knob) matByName.mat_console_eq_knob.color.set(p.eqKnob);
    if (matByName.mat_console_woofer) matByName.mat_console_woofer.color.set(p.woofer);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(g);
      setDayEmissive(matByName.mat_console_glow, g, 0.22);
      setNightEmissive(matByName.mat_console_glow, g, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, '#FFB85C', 0.28);
      setNightEmissive(matByName.mat_vu_meter_decal, '#FFAA3B', 1.15);
    }
  });

  // 1. Sculpted Side Stand Frames & Leveling Feet (Zero Orphaned Knee-Space Legs)
  const legFramePts = [
    [-L.deskD * 0.42, 0.036 * S],
    [L.deskD * 0.36, 0.036 * S],
    [L.deskD * 0.36, 0.095 * S],
    [L.deskD * 0.24, 0.095 * S],
    [L.deskD * 0.16, L.chassisBotY + 0.025 * S],
    [-L.deskD * 0.38, L.chassisBotY + 0.025 * S]
  ];
  const standGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legFramePts, 0.056 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.016 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.deskW * 0.5 - 0.11 * S);
    const stand = markNamedPart(makeMesh(`console_stand_${tag}`, standGeo, matDark));
    stand.position.set(sx, 0, 0);
    animGroup.add(stand);

    for (const [ftTag, fz] of [['f', L.deskD * 0.30], ['b', -L.deskD * 0.36]]) {
      const foot = makeMesh(`console_foot_${tag}_${ftTag}`, footGeo, matMetal);
      foot.position.set(sx, 0, fz);
      animGroup.add(foot);
    }
  }
  standGeo.dispose();
  footGeo.dispose();

  // Rear Structural Crossbars & Under-Desk Cable Tray
  const standSpanX = L.deskW * 0.5 - 0.11 * S;
  makeStrutBetween('console_rear_crossbar_low', [-standSpanX, 0.18 * S, -L.deskD * 0.34], [standSpanX, 0.18 * S, -L.deskD * 0.34], 0.024 * S, matDark, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('console_rear_crossbar_hi', [-standSpanX, 0.48 * S, -L.deskD * 0.34], [standSpanX, 0.48 * S, -L.deskD * 0.34], 0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
  const rearTray = markNamedPart(makeMesh('console_rear_cable_tray', makeRecessedPanel(L.innerW * 0.72, 0.075 * S, 0.11 * S, 0.012 * S, 0.058 * S, 0.006 * S, { upAxis: '+y' }), matDark));
  rearTray.position.set(0, 0.45 * S, -L.deskD * 0.27);
  animGroup.add(rearTray);

  // 2. Sculpted Wood Side Cheeks & Main Sloped Console Chassis
  const cheekPts = [
    [-L.deskD * 0.5, L.chassisBotY],
    [L.deskD * 0.5, L.chassisBotY],
    [L.deskD * 0.5, L.deskH + 0.012 * S],
    [-L.deskD * 0.5 + L.bridgeD + 0.025 * S, L.deckRearY + 0.016 * S],
    [-L.deskD * 0.5 + L.bridgeD - 0.015 * S, L.bridgeTopY],
    [-L.deskD * 0.5, L.bridgeTopY]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`console_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sgn * (L.deskW * 0.5 - L.cheekW * 0.5), 0, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const chassisBody = markNamedPart(makeMesh('console_main_chassis', makeRoundedBox(L.innerW + 0.02 * S, L.deskH - L.chassisBotY, L.deskD - 0.02 * S, 0.014 * S, 2, smoothVal), matChassis));
  chassisBody.position.set(0, (L.chassisBotY + L.deskH) * 0.5, 0);
  animGroup.add(chassisBody);

  // Sloped Console Control Deck
  const deckZStart = L.deskD * 0.5 - L.bolsterD - 0.01 * S;
  const deckZEnd = -L.deskD * 0.5 + L.bridgeD + 0.02 * S;
  const deckLenZ = deckZStart - deckZEnd;
  const deckRiseY = L.deckRearY - L.deskH;
  const deckSlopeRad = Math.atan2(deckRiseY, deckLenZ);
  const deckSlantLen = Math.hypot(deckLenZ, deckRiseY);
  const deckMidZ = (deckZStart + deckZEnd) * 0.5;
  const deckMidY = (L.deskH + L.deckRearY) * 0.5;

  const deckPanel = markNamedPart(makeMesh('console_sloped_deck', makeRecessedPanel(L.innerW - 0.016 * S, 0.044 * S, deckSlantLen, 0.020 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }), matChassis));
  deckPanel.position.set(0, deckMidY - 0.006 * S, deckMidZ);
  deckPanel.rotation.x = deckSlopeRad;
  animGroup.add(deckPanel);

  // Padded Front Leather Armrest Bolster
  const bolster = markNamedPart(makeMesh('console_armrest_bolster', makeRoundedBox(L.innerW + 0.01 * S, L.bolsterH, L.bolsterD, 0.022 * S, 2, 2.2), matLeather));
  bolster.position.set(0, L.deskH + L.bolsterH * 0.34, L.deskD * 0.5 - L.bolsterD * 0.46);
  animGroup.add(bolster);

  // 3. Raised VU Meter Bridge & Backlit Analog Meters
  const bridgeBody = markNamedPart(makeMesh('console_meter_bridge', makeRoundedBox(L.innerW + 0.01 * S, L.bridgeH, L.bridgeD, 0.018 * S, 2, smoothVal), matChassis));
  bridgeBody.position.set(0, L.deckRearY + L.bridgeH * 0.5 - 0.01 * S, L.bridgeCenterZ);
  animGroup.add(bridgeBody);

  const vuBayW = L.innerW * 0.72;
  const vuBayH = L.bridgeH * 0.64;
  const vuBay = markNamedPart(makeMesh('console_vu_bay', makeRecessedPanel(vuBayW, vuBayH, 0.042 * S, 0.016 * S, 0.026 * S, 0.007 * S, { upAxis: '+z' }), matDark));
  vuBay.position.set(-L.innerW * 0.08, L.deckRearY + L.bridgeH * 0.52, L.bridgeCenterZ + L.bridgeD * 0.5 - 0.010 * S);
  vuBay.rotation.x = -0.14;
  animGroup.add(vuBay);

  const vuBackplate = makeMesh('console_vu_backplate', makeRoundedBox(vuBayW - 0.036 * S, vuBayH - 0.034 * S, 0.010 * S, 0.002 * S, 1, 2.8), matDark);
  vuBackplate.position.set(-L.innerW * 0.08, L.deckRearY + L.bridgeH * 0.52, L.bridgeCenterZ + L.bridgeD * 0.5 - 0.016 * S);
  vuBackplate.rotation.x = -0.14;
  animGroup.add(vuBackplate);

  mountSurfaceDecal('console_vu_meters_face', vuBackplate, matVuDecal, [vuBayW - 0.044 * S, vuBayH - 0.040 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const vuGlass = makeMesh('console_vu_glass', makeRoundedBox(vuBayW - 0.032 * S, vuBayH - 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.8), matGlass, false);
  vuGlass.position.set(-L.innerW * 0.08, L.deckRearY + L.bridgeH * 0.52, L.bridgeCenterZ + L.bridgeD * 0.5 + 0.004 * S);
  vuGlass.rotation.x = -0.14;
  animGroup.add(vuGlass);

  // Master Peak LED Strip (Right side of Meter Bridge — Asymmetric Focal Accent)
  const peakFrame = makeMesh('console_peak_frame', makeRoundedBox(L.innerW * 0.14, vuBayH * 0.88, 0.022 * S, 0.006 * S, 1, 2.6), matDark);
  peakFrame.position.set(L.innerW * 0.38, L.deckRearY + L.bridgeH * 0.52, L.bridgeCenterZ + L.bridgeD * 0.5 - 0.002 * S);
  peakFrame.rotation.x = -0.14;
  animGroup.add(peakFrame);

  const ledGeo = makeRoundedBox(L.innerW * 0.045, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const led = makeMesh(`console_peak_led_${li + 1}`, ledGeo, matGlow, false);
    led.position.set(
      L.innerW * 0.38,
      L.deckRearY + L.bridgeH * (0.34 + li * 0.12),
      L.bridgeCenterZ + L.bridgeD * 0.5 + 0.008 * S - li * 0.003 * S
    );
    led.rotation.x = -0.14;
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 4. Channel Strip Faders, Knurled Rotary EQ Knobs & Illuminated Solo/Mute Buttons
  const masterSectionW = 0.28 * S;
  const channelsAreaW = L.innerW - masterSectionW - 0.06 * S;
  const chStartX = -L.innerW * 0.5 + 0.04 * S;
  const chStepX = channelsAreaW / L.channelCount;

  const evalDeckPoint = (xLocal, uFrontToRear, liftNormal) => {
    const zPos = deckZStart - uFrontToRear * deckLenZ;
    const yPos = L.deskH + uFrontToRear * deckRiseY + 0.014 * S;
    return [xLocal, yPos + liftNormal * Math.cos(deckSlopeRad), zPos + liftNormal * Math.sin(deckSlopeRad)];
  };

  const slotGeo = makeRoundedBox(0.012 * S, 0.008 * S, deckSlantLen * 0.36, 0.002 * S, 1, 2.6);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  const rKnob = 0.015 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.06, 0.014 * S], [rKnob * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 8);
  const btnGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);

  for (let c = 0; c < L.channelCount; c++) {
    const cx = chStartX + (c + 0.5) * chStepX;
    const slot = makeMesh(`ch_slot_${c + 1}`, slotGeo, matDark);
    const slotPos = evalDeckPoint(cx, 0.25, 0.002 * S);
    slot.position.set(slotPos[0], slotPos[1], slotPos[2]);
    slot.rotation.x = deckSlopeRad;
    animGroup.add(slot);

    const faderU = 0.14 + (0.18 + 0.14 * Math.sin(c * 1.15 + 0.4) + (rand() - 0.5) * 0.04);
    const faderPos = evalDeckPoint(cx, faderU, 0.014 * S);
    const fader = makeMesh(`ch_fader_${c + 1}`, faderCapGeo, c % 4 === 0 ? matMetal : matDark);
    fader.position.set(faderPos[0], faderPos[1], faderPos[2]);
    fader.rotation.x = deckSlopeRad;
    animGroup.add(fader);

    const btnPos = evalDeckPoint(cx, 0.48, 0.008 * S);
    const btnMat = c % 3 === 0 ? matGlow : matAccent;
    const btn = makeMesh(`ch_mute_btn_${c + 1}`, btnGeo, btnMat, c % 3 !== 0);
    btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
    btn.rotation.x = deckSlopeRad;
    animGroup.add(btn);

    const knobRows = [
      [0.62, matEqKnob],
      [0.75, matEqKnob],
      [0.88, matDark]
    ];
    for (let r = 0; r < knobRows.length; r++) {
      const kPos = evalDeckPoint(cx, knobRows[r][0], 0.002 * S);
      const knob = makeMesh(`ch_knob_${c + 1}_${r + 1}`, knobGeo, knobRows[r][1]);
      knob.position.set(kPos[0], kPos[1], kPos[2]);
      knob.rotation.x = deckSlopeRad;
      animGroup.add(knob);
    }
  }
  slotGeo.dispose();
  faderCapGeo.dispose();
  knobGeo.dispose();
  btnGeo.dispose();

  // 5. Master Bus Section (Right Bank: Dual Red Faders, Large Monitor Dial & Gooseneck Talkback Mic)
  const masterCenterX = L.innerW * 0.5 - masterSectionW * 0.5 - 0.018 * S;
  const masterDivider = makeMesh('console_master_divider', makeRoundedBox(0.014 * S, 0.016 * S, deckSlantLen * 0.90, 0.004 * S, 1, 2.6), matMetal);
  const divPos = evalDeckPoint(masterCenterX - masterSectionW * 0.5, 0.50, 0.006 * S);
  masterDivider.position.set(divPos[0], divPos[1], divPos[2]);
  masterDivider.rotation.x = deckSlopeRad;
  animGroup.add(masterDivider);

  const mFaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.044 * S, 0.007 * S, 1, 2.4));
  for (const [mIdx, dx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const mfPos = evalDeckPoint(masterCenterX + dx, 0.28, 0.016 * S);
    const mf = markNamedPart(makeMesh(`master_fader_${mIdx}`, mFaderGeo, matAccent));
    mf.position.set(mfPos[0], mfPos[1], mfPos[2]);
    mf.rotation.x = deckSlopeRad;
    animGroup.add(mf);
  }
  mFaderGeo.dispose();

  const rDial = 0.034 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial * 1.15, 0], [rDial * 1.10, 0.018 * S], [rDial * 0.96, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const dialPos = evalDeckPoint(masterCenterX, 0.66, 0.004 * S);
  const masterDial = markNamedPart(makeMesh('master_monitor_dial', dialGeo, matMetal));
  masterDial.position.set(dialPos[0], dialPos[1], dialPos[2]);
  masterDial.rotation.x = deckSlopeRad;
  animGroup.add(masterDial);
  dialGeo.dispose();

  const micBasePos = evalDeckPoint(masterCenterX + 0.065 * S, 0.88, 0.004 * S);
  const micStemGeo = makeTaperedTube([
    [micBasePos[0], micBasePos[1] - 0.01 * S, micBasePos[2]],
    [micBasePos[0] + 0.01 * S, micBasePos[1] + 0.10 * S, micBasePos[2] + 0.02 * S],
    [micBasePos[0] - 0.015 * S, micBasePos[1] + 0.18 * S, micBasePos[2] + 0.09 * S]
  ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 6);
  const micStem = markNamedPart(makeMesh('talkback_mic_stem', micStemGeo, matDark));
  const micHead = makeMesh('talkback_mic_capsule', makeRoundedBox(0.024 * S, 0.024 * S, 0.036 * S, 0.011 * S, 2, 2.2), matLeather);
  micHead.position.set(micBasePos[0] - 0.015 * S, micBasePos[1] + 0.185 * S, micBasePos[2] + 0.102 * S);
  micHead.rotation.x = 0.35;
  animGroup.add(micStem, micHead);
  micStemGeo.dispose();

  // 6. Optional Nearfield Studio Monitor Speakers (Structure Knob)
  if (hasStudioMonitors) {
    const monW = 0.21 * S;
    const monH = 0.29 * S;
    const monD = 0.21 * S;
    const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, monD, 0.018 * S, 2, 2.4));
    const padGeo = makeRoundedBox(monW * 0.94, 0.026 * S, monD * 0.94, 0.006 * S, 1, 2.6);
    const rWoofer = 0.064 * S;
    const wooferGeo = makeLatheProfile([
      [0, 0], [rWoofer, 0.004 * S], [rWoofer * 0.86, 0.016 * S], [rWoofer * 0.32, 0.004 * S], [0, 0.012 * S]
    ], 12);
    const rTweeter = 0.026 * S;
    const tweeterGeo = makeLatheProfile([
      [0, 0], [rTweeter, 0.002 * S], [rTweeter * 0.62, 0.012 * S], [0, 0.015 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mx = sgn * (L.innerW * 0.5 - monW * 0.54);
      const mz = L.bridgeCenterZ;
      const monGroup = K.makeGroup(`studio_monitor_${tag}_grp`);
      monGroup.position.set(mx, L.bridgeTopY - 0.008 * S, mz);
      monGroup.rotation.y = -sgn * 0.22;
      animGroup.add(monGroup);

      const pad = makeMesh(`monitor_pad_${tag}`, padGeo, matLeather);
      pad.position.set(0, 0.013 * S, 0);
      const cab = markNamedPart(makeMesh(`monitor_cabinet_${tag}`, cabGeo, matDark));
      cab.position.set(0, 0.022 * S + monH * 0.5, 0);
      const woofer = makeMesh(`monitor_woofer_${tag}`, wooferGeo, matWoofer);
      woofer.rotation.x = Math.PI * 0.5;
      woofer.position.set(0, 0.022 * S + monH * 0.34, monD * 0.5 - 0.002 * S);
      const tweeter = makeMesh(`monitor_tweeter_${tag}`, tweeterGeo, matMetal);
      tweeter.rotation.x = Math.PI * 0.5;
      tweeter.position.set(0, 0.022 * S + monH * 0.74, monD * 0.5 - 0.002 * S);
      const monLed = makeMesh(`monitor_led_${tag}`, makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
      monLed.position.set(0, 0.022 * S + monH * 0.90, monD * 0.5 + 0.002 * S);
      monGroup.add(pad, cab, woofer, tweeter, monLed);
    }
    cabGeo.dispose();
    padGeo.dispose();
    wooferGeo.dispose();
    tweeterGeo.dispose();
  }

  // 7. Pull-Out Under-Console Patchbay Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_patchbay_pivot', animGroup, [0, L.chassisBotY - L.drawerH * 0.44, L.deskD * 0.44], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_patchbay_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });
  const drawerBox = markNamedPart(makeMesh('patchbay_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('patchbay_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('patchbay_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
  drawerPull.position.set(0, 0, 0.024 * S);
  const tapeReel = makeMesh('drawer_tape_reel', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0, 0.022 * S]], 12), matMetal);
  tapeReel.position.set(-L.drawerW * 0.22, -L.drawerH * 0.28, -L.drawerD * 0.46);
  drawerOff.add(drawerBox, drawerFront, drawerPull, tapeReel);

  // 8. Back 3/4 Polish: Rear XLR I/O Panel, Heatsink Fins & Hinged Rear Cable Hatch
  const rearIoBay = markNamedPart(makeMesh('console_rear_io_bay', makeRecessedPanel(L.innerW * 0.62, 0.14 * S, 0.032 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matDark));
  rearIoBay.position.set(-L.innerW * 0.10, L.deckRearY + L.bridgeH * 0.48, -L.deskD * 0.5 + 0.012 * S);
  animGroup.add(rearIoBay);
  mountSurfaceDecal('console_rear_io_label', rearIoBay, matRearIoDecal, [L.innerW * 0.56, 0.105 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const psuBox = markNamedPart(makeMesh('console_rear_psu', makeRoundedBox(L.innerW * 0.20, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.6), matDark));
  psuBox.position.set(L.innerW * 0.34, L.deckRearY + L.bridgeH * 0.48, -L.deskD * 0.5 - 0.006 * S);
  animGroup.add(psuBox);

  const finGeo = makeRoundedBox(0.010 * S, 0.11 * S, 0.020 * S, 0.002 * S, 1, 2.6);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`console_psu_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(L.innerW * 0.34 + (fi - 2) * 0.032 * S, L.deckRearY + L.bridgeH * 0.48, -L.deskD * 0.5 - 0.028 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.10, 0, 0]
  });
  const hatchPanel = markNamedPart(makeMesh('rear_cable_hatch', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchD, 0.022 * S, 0.006 * S, 1, 2.6)), matMetal));
  hatchPanel.position.set(0, -L.hatchD * 0.5, -0.012 * S);
  const hatchHandle = makeMesh('rear_cable_hatch_handle', makeRoundedBox(0.11 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matDark);
  hatchHandle.position.set(0, -L.hatchD * 0.78, -0.024 * S);
  lidOff.add(hatchPanel, hatchHandle);

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.018 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bridgeTopY, L.bridgeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mixing_desk_main',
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