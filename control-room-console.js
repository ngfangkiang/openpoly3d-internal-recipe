// Asset: control_room_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'control_room_console',
  name: 'Control Room Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'lever_control', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'control_room', 'console', 'terminal', 'industrial', 'telemetry', 'lever'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top shelf of console hood or parapet for status beacons, binders, or diagnostic tools',
    slot_1: 'Left desk tray for handheld radio, clipboard, or coffee mug',
    slot_2: 'Right desk bay for keycard reader, diagnostic probe, or small tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'reactor_slate',
      options: ['reactor_slate', 'nasapunk_cream', 'hazard_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    hasOverheadMonitorHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPosition: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Reactor Slate Telemetry Console',
      values: {
        colorway: 'reactor_slate',
        accentColor: '',
        consoleWidth: 1.65,
        hasOverheadMonitorHood: true,
        leverPosition: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cream Desk Terminal',
      values: {
        colorway: 'nasapunk_cream',
        accentColor: '',
        consoleWidth: 1.25,
        hasOverheadMonitorHood: false,
        leverPosition: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Wide Industrial Command Desk',
      values: {
        colorway: 'hazard_olive',
        accentColor: '',
        consoleWidth: 2.15,
        hasOverheadMonitorHood: true,
        leverPosition: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Shift Alert Console',
      values: {
        colorway: 'reactor_slate',
        accentColor: '#00E5FF',
        consoleWidth: 1.75,
        hasOverheadMonitorHood: true,
        leverPosition: 0.90,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Mission Deck',
      values: {
        colorway: 'nasapunk_cream',
        accentColor: '#FF9E2C',
        consoleWidth: 1.50,
        hasOverheadMonitorHood: false,
        leverPosition: 0.55,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'analog_oscilloscope',
    'industrial_swivel_chair',
    'server_rack_cabinet',
    'warning_beacon_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['reactor_slate', 'nasapunk_cream', 'hazard_olive'], 'reactor_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 1.25, 2.15, 1.65);
  const hasOverheadMonitorHood = options.hasOverheadMonitorHood !== undefined ? Boolean(options.hasOverheadMonitorHood) : true;
  const leverPosition = clamp(options.leverPosition, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    consoleWidth,
    hasOverheadMonitorHood,
    leverPosition,
    nightMode,
    scale: scaleVal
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
    reactor_slate: {
      body: '#586370',
      desk: '#444C57',
      trim: '#303740',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#262B33',
      alert: '#E63B3B',
      accent: '#00E5FF',
      amber: '#FF9E2C'
    },
    nasapunk_cream: {
      body: '#D8D2C5',
      desk: '#B9B2A3',
      trim: '#464E58',
      metal: '#C2CCD6',
      brass: '#D69A3A',
      rubber: '#2E333B',
      alert: '#E84A2F',
      accent: '#2CE6A6',
      amber: '#FF9E2C'
    },
    hazard_olive: {
      body: '#56634E',
      desk: '#424D3C',
      trim: '#2E342C',
      metal: '#ABB5BD',
      brass: '#E2A63B',
      rubber: '#252924',
      alert: '#E03A3E',
      accent: '#FF9E2C',
      amber: '#FFD147'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.reactor_slate;
  const accHex = resolveHex(accentColor, pal.accent);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const S = scaleVal;
  const W = consoleWidth * S;
  const D = 0.86 * S;
  const footH = 0.042 * S;
  const plinthH = 0.075 * S;
  const pedW = W * 0.275;
  const pedH = 0.64 * S;
  const pedD = 0.64 * S;
  const pedZ = -0.06 * S;
  const deskY = footH + plinthH + pedH;
  const deskThick = 0.075 * S;
  const slopeAngle = 0.30;
  const slopeD = 0.56 * S;
  const slopeH = 0.14 * S;
  const slopeCenterY = deskY + deskThick * 0.5 + 0.085 * S;
  const slopeCenterZ = -0.02 * S;
  const rearTopY = deskY + deskThick * 0.5 + 0.175 * S;
  const hoodBaseY = rearTopY + 0.14 * S;
  const hoodH = 0.42 * S;
  const hoodD = 0.36 * S;
  const hoodZ = -D * 0.28;
  const hoodTopY = hoodBaseY + hoodH;
  const rDial = 0.052 * S;
  const rKnob = 0.022 * S;
  const rButton = 0.028 * S;
  const rBeacon = 0.046 * S;
  const rCable = 0.020 * S;

  const L = strictLayout({
    S, W, D, footH, plinthH, pedW, pedH, pedD, pedZ,
    deskY, deskThick, slopeAngle, slopeD, slopeH, slopeCenterY, slopeCenterZ,
    rearTopY, hoodBaseY, hoodH, hoodD, hoodZ, hoodTopY,
    rDial, rKnob, rButton, rBeacon, rCable
  });

  const matBody = makeMat('mat_console_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matDesk = makeMat('mat_console_desk', 'primary_surface', {
    color: pal.desk,
    roughness: 0.48,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.68,
    metalness: 0.10,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_console_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_console_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAlert = makeMat('mat_console_alert', 'secondary_trim', {
    color: pal.alert,
    roughness: 0.34,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: accHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: accHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matAmber = makeMat('mat_console_amber', 'emissive_core', {
    color: pal.amber,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.amber,
    emissiveIntensity: nightMode ? 1.30 : 0.20,
    dayEmissive: pal.amber,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.amber,
    nightEmissiveIntensity: 1.30
  });

  const matMainScreenDecal = makeCanvasDecal('mat_console_main_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let x = 24; x <= w - 24; x += 6) {
      const t = (x - 24) / (w - 48);
      const y = h * 0.54 + Math.sin(t * Math.PI * 6) * 46 * Math.sin(t * Math.PI) + Math.cos(t * Math.PI * 14) * 10;
      if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 22, 130, 14);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SYS CORE 04 // NOMINAL', 28, h - 22, w - 56);
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    dayEmissive: accHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: accHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRadarDecal = makeCanvasDecal('mat_console_radar_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B181E';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.34;
    const cy = h * 0.52;
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.38)';
    ctx2d.lineWidth = 3;
    for (const rr of [34, 66, 98]) {
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rr, 0, Math.PI * 2); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#36E5A0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + 72, cy - 64); ctx2d.stroke();
    const bars = [0.76, 0.52, 0.88, 0.64, 0.41];
    bars.forEach((v, idx) => {
      const bx = w * 0.64 + idx * 32;
      const bh = v * 130;
      ctx2d.fillStyle = idx === 2 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, h - 42 - bh, 20, bh);
    });
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TELEMETRY GRID', 24, 32, w - 48);
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    dayEmissive: accHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: accHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_console_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F2EDE0';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 8 ? '#E63B3B' : '#2B313A';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * (rad * 0.68), cy + Math.sin(ang) * (rad * 0.68));
      ctx2d.lineTo(cx + Math.cos(ang) * (rad * 0.88), cy + Math.sin(ang) * (rad * 0.88));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.42); ctx2d.stroke();
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.05,
    clipCircle: true
  });

  const matHazardDecal = makeCanvasDecal('mat_console_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#242930';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 22, 0);
      ctx2d.lineTo(sx + 22 - h * 0.35, h);
      ctx2d.lineTo(sx - h * 0.35, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(28, h * 0.24, w - 56, h * 0.52);
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE // 480V', w * 0.5, h * 0.58, w - 76);
  }, {
    width: 512,
    height: 128,
    roughness: 0.52,
    metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.reactor_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_desk) matByName.mat_console_desk.color.set(p.desk);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
    if (matByName.mat_console_rubber) matByName.mat_console_rubber.color.set(p.rubber);
    if (matByName.mat_console_alert) matByName.mat_console_alert.color.set(p.alert);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(aHex);
      setDayEmissive(matByName.mat_console_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_console_glow, aHex, 1.40);
    }
    if (matByName.mat_console_amber) {
      matByName.mat_console_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_console_amber, p.amber, 0.20);
      setNightEmissive(matByName.mat_console_amber, p.amber, 1.30);
    }
    if (matByName.mat_console_main_screen) {
      setDayEmissive(matByName.mat_console_main_screen, aHex, 0.32);
      setNightEmissive(matByName.mat_console_main_screen, aHex, 1.25);
    }
    if (matByName.mat_console_radar_screen) {
      setDayEmissive(matByName.mat_console_radar_screen, aHex, 0.35);
      setNightEmissive(matByName.mat_console_radar_screen, aHex, 1.30);
    }
  });

  const lowerGroup = makeGroup('console_lower_assembly');
  animGroup.add(lowerGroup);

  const footGeo = makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.012 * S, 2, smoothVal);
  const pedXOff = L.W * 0.5 - L.pedW * 0.5 - 0.02 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.W * 0.5 - 0.11 * S),
        L.footH * 0.5,
        L.pedZ + sz * (L.pedD * 0.5 - 0.09 * S)
      );
      lowerGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.08 * S, L.plinthH, L.pedD - 0.04 * S, 0.014 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('console_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, L.pedZ);
  lowerGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.014 * S, L.pedD, 0.022 * S, 2, smoothVal));
  const pedBayGeo = makeRecessedPanel(L.pedW * 0.78, L.pedH * 0.68, 0.042 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const sideVentGeo = makeRecessedPanel(0.036 * S, L.pedH * 0.54, L.pedD * 0.62, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '+x' });
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.44, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ped = markNamedPart(makeMesh(`console_pedestal_${tag}`, pedGeo, matBody));
    ped.position.set(sx * pedXOff, L.footH + L.plinthH + L.pedH * 0.5 - 0.006 * S, L.pedZ);
    lowerGroup.add(ped);

    const frontBay = makeMesh(`console_pedestal_bay_${tag}`, pedBayGeo, matTrim);
    frontBay.position.set(sx * pedXOff, L.footH + L.plinthH + L.pedH * 0.5, L.pedZ + L.pedD * 0.5 + 0.008 * S);
    lowerGroup.add(frontBay);

    const handle = makeMesh(`console_drawer_handle_${tag}`, handleBarGeo, matMetal);
    handle.position.set(sx * pedXOff, L.footH + L.plinthH + L.pedH * 0.78, L.pedZ + L.pedD * 0.5 + 0.028 * S);
    lowerGroup.add(handle);

    const sideVent = makeMesh(`console_side_vent_${tag}`, sideVentGeo, matTrim);
    sideVent.position.set(sx * (pedXOff + L.pedW * 0.5 + 0.006 * S), L.footH + L.plinthH + L.pedH * 0.48, L.pedZ);
    if (sx < 0) sideVent.rotation.y = Math.PI;
    lowerGroup.add(sideVent);
  }
  pedGeo.dispose(); pedBayGeo.dispose(); sideVentGeo.dispose(); handleBarGeo.dispose();

  const spineW = L.W - L.pedW * 1.82;
  const spineD = 0.22 * S;
  const spineZ = L.pedZ - L.pedD * 0.5 + spineD * 0.5;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, L.pedH + 0.014 * S, spineD, 0.018 * S, 2, smoothVal));
  const spineMesh = markNamedPart(makeMesh('console_rear_spine', spineGeo, matBody));
  spineMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.5 - 0.006 * S, spineZ);
  lowerGroup.add(spineMesh);
  spineGeo.dispose();

  const rearHatchW = Math.min(spineW * 0.84, 0.72 * S);
  const rearHatchH = L.pedH * 0.72;
  const rearHatchGeo = makeRecessedPanel(rearHatchW, rearHatchH, 0.042 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('console_rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.footH + L.plinthH + L.pedH * 0.5, spineZ - spineD * 0.5 - 0.008 * S);
  lowerGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('console_rear_hazard_decal', rearHatch, matHazardDecal, [rearHatchW * 0.76, rearHatchH * 0.24], {
    face: '-z',
    offsetUV: [0, rearHatchH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: lowerGroup
  });

  const finGeo = makeRoundedBox(0.016 * S, L.pedH * 0.56, 0.048 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`console_rear_heatsink_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matMetal);
      fin.position.set(
        sx * (pedXOff + (fi - 1.5) * 0.048 * S),
        L.footH + L.plinthH + L.pedH * 0.52,
        L.pedZ - L.pedD * 0.5 - 0.016 * S
      );
      lowerGroup.add(fin);
    }
  }
  finGeo.dispose();

  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.04 * S, L.deskThick, L.D, 0.024 * S, 2, smoothVal));
  const deskMesh = markNamedPart(makeMesh('console_desk_apron', deskGeo, matDesk));
  deskMesh.position.set(0, L.deskY + L.deskThick * 0.5 - 0.010 * S, 0.02 * S);
  lowerGroup.add(deskMesh);
  deskGeo.dispose();

  const bumperGeo = makeRoundedBox(L.W + 0.056 * S, 0.036 * S, 0.044 * S, 0.012 * S, 2, 2.3);
  const frontBumper = makeMesh('console_wrist_bumper', bumperGeo, matRubber);
  frontBumper.position.set(0, L.deskY + L.deskThick * 0.44, 0.02 * S + L.D * 0.5 + 0.008 * S);
  lowerGroup.add(frontBumper);
  bumperGeo.dispose();

  const slopeDeckGroup = makeGroup('console_sloped_deck_group');
  slopeDeckGroup.position.set(0, L.slopeCenterY, L.slopeCenterZ);
  slopeDeckGroup.rotation.x = L.slopeAngle;
  lowerGroup.add(slopeDeckGroup);

  const deckBodyW = L.W - 0.06 * S;
  const deckBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckBodyW, L.slopeH, L.slopeD, 0.022 * S, 2, smoothVal));
  const deckBody = markNamedPart(makeMesh('console_sloped_deck', deckBodyGeo, matBody));
  slopeDeckGroup.add(deckBody);
  deckBodyGeo.dispose();

  const deckSurfaceY = L.slopeH * 0.5;
  const mainScreenW = Math.min(deckBodyW * 0.34, 0.58 * S);
  const mainScreenD = L.slopeD * 0.58;
  const mainScreenFrameGeo = makeRecessedPanel(mainScreenW, 0.036 * S, mainScreenD, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const mainScreenFrame = markNamedPart(makeMesh('console_deck_screen_frame', mainScreenFrameGeo, matTrim));
  mainScreenFrame.position.set(0, deckSurfaceY + 0.008 * S, -0.02 * S);
  slopeDeckGroup.add(mainScreenFrame);
  mainScreenFrameGeo.dispose();

  const mainScreenBackingGeo = makeRoundedBox(mainScreenW - 0.064 * S, 0.012 * S, mainScreenD - 0.064 * S, 0.003 * S, 1, 2.5);
  const mainScreenBacking = makeMesh('console_deck_screen_backing', mainScreenBackingGeo, matRubber, false);
  mainScreenBacking.position.set(0, deckSurfaceY + 0.006 * S, -0.02 * S);
  slopeDeckGroup.add(mainScreenBacking);
  mainScreenBackingGeo.dispose();

  mountSurfaceDecal('console_deck_screen_decal', mainScreenBacking, matMainScreenDecal, [mainScreenW - 0.072 * S, mainScreenD - 0.072 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: slopeDeckGroup
  });

  const mainGlassGeo = makeRoundedBox(mainScreenW - 0.062 * S, 0.006 * S, mainScreenD - 0.062 * S, 0.002 * S, 1, 2.5);
  const mainGlass = makeMesh('console_deck_screen_glass', mainGlassGeo, matGlass, false);
  mainGlass.position.set(0, deckSurfaceY + 0.020 * S, -0.02 * S);
  slopeDeckGroup.add(mainGlass);
  mainGlassGeo.dispose();

  const leftZoneX = -deckBodyW * 0.31;
  const keyBedW = deckBodyW * 0.28;
  const keyBedD = L.slopeD * 0.42;
  const keyBedGeo = makeRecessedPanel(keyBedW, 0.026 * S, keyBedD, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const keyBed = makeMesh('console_keypad_tray', keyBedGeo, matTrim);
  keyBed.position.set(leftZoneX, deckSurfaceY + 0.005 * S, 0.075 * S);
  slopeDeckGroup.add(keyBed);
  keyBedGeo.dispose();

  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.044 * S, 0.007 * S, 1, 2.6));
  const cols = 4;
  const rows = 2;
  const keyStepX = (keyBedW - 0.07 * S) / cols;
  const keyStepZ = (keyBedD - 0.06 * S) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const kMat = (r === 0 && c === 0) ? matAlert : ((r + c) % 3 === 0 ? matGlow : ((r + c) % 2 === 0 ? matAmber : matMetal));
      const key = makeMesh(`console_key_${r}_${c}`, keyCapGeo, kMat);
      key.position.set(
        leftZoneX + (c - (cols - 1) * 0.5) * keyStepX,
        deckSurfaceY + 0.014 * S,
        0.075 * S + (r - (rows - 1) * 0.5) * keyStepZ
      );
      slopeDeckGroup.add(key);
    }
  }
  keyCapGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.15, 0],
    [L.rKnob * 1.15, 0.010 * S],
    [L.rKnob * 0.92, 0.012 * S],
    [L.rKnob * 0.86, 0.034 * S],
    [L.rKnob * 0.72, 0.038 * S],
    [0, 0.038 * S]
  ], 14);
  for (let ki = 0; ki < 3; ki++) {
    const knob = makeMesh(`console_rotary_knob_${ki + 1}`, knobGeo, ki === 1 ? matBrass : matMetal);
    knob.position.set(leftZoneX + (ki - 1) * (keyBedW * 0.30), deckSurfaceY - 0.004 * S, -0.145 * S);
    slopeDeckGroup.add(knob);
  }
  knobGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.10, 0],
    [L.rDial * 1.10, 0.022 * S],
    [L.rDial * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const rightZoneX = deckBodyW * 0.30;
  for (let di = 0; di < 2; di++) {
    const dx = rightZoneX + (di === 0 ? -0.075 * S : 0.075 * S);
    const dialHousing = makeMesh(`console_dial_gauge_${di + 1}`, dialBezelGeo, matBrass);
    dialHousing.position.set(dx, deckSurfaceY - 0.004 * S, -0.145 * S);
    slopeDeckGroup.add(dialHousing);

    mountSurfaceDecal(`console_dial_face_${di + 1}`, dialHousing, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: slopeDeckGroup
    });
  }
  dialBezelGeo.dispose();

  const leverGateX = rightZoneX - 0.075 * S;
  const leverGateZ = 0.075 * S;
  const leverGateGeo = makeRecessedPanel(0.115 * S, 0.036 * S, 0.195 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const leverGate = markNamedPart(makeMesh('console_lever_gate', leverGateGeo, matTrim));
  leverGate.position.set(leverGateX, deckSurfaceY + 0.008 * S, leverGateZ);
  slopeDeckGroup.add(leverGate);
  leverGateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', slopeDeckGroup, [leverGateX, deckSurfaceY + 0.006 * S, leverGateZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: leverPosition
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', {
    rot: [(leverPosition - 0.5) * 1.15, 0, 0]
  });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.165 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const lx of [-0.020 * S, 0.020 * S]) {
    const arm = makeMesh(`console_lever_arm_${lx > 0 ? 'l' : 'r'}`, leverArmGeo, matMetal);
    arm.position.set(lx, 0.078 * S, 0);
    leverOffset.add(arm);
  }
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.020 * S, -0.068 * S],
    [0.026 * S, -0.048 * S],
    [0.026 * S, 0.048 * S],
    [0.020 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('console_lever_grip', gripGeo, matAlert));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0, 0.158 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const guardX = rightZoneX + 0.095 * S;
  const guardZ = 0.085 * S;
  const guardW = 0.115 * S;
  const guardD = 0.115 * S;
  const guardBaseGeo = makeRecessedPanel(guardW, 0.026 * S, guardD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const guardBase = makeMesh('console_estop_housing', guardBaseGeo, matBrass);
  guardBase.position.set(guardX, deckSurfaceY + 0.005 * S, guardZ);
  slopeDeckGroup.add(guardBase);
  guardBaseGeo.dispose();

  const estopBtnGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.72, 0],
    [L.rButton * 0.72, 0.018 * S],
    [L.rButton * 1.18, 0.022 * S],
    [L.rButton * 1.18, 0.038 * S],
    [L.rButton * 0.85, 0.046 * S],
    [0, 0.046 * S]
  ], 16);
  const estopBtn = markNamedPart(makeMesh('console_estop_button', estopBtnGeo, matAlert));
  estopBtn.position.set(guardX, deckSurfaceY + 0.004 * S, guardZ);
  slopeDeckGroup.add(estopBtn);
  estopBtnGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', slopeDeckGroup, [guardX, deckSurfaceY + 0.018 * S, guardZ - guardD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: leverPosition
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-leverPosition * 1.55, 0, 0]
  });

  const guardHoodGeo = makeRecessedPanel(guardW - 0.008 * S, 0.052 * S, guardD - 0.008 * S, 0.014 * S, 0.036 * S, 0.006 * S, { upAxis: '-y' });
  const guardHood = markNamedPart(makeMesh('console_safety_guard_lid', guardHoodGeo, matGlass, false));
  guardHood.position.set(0, 0.026 * S, guardD * 0.5);
  lidOffset.add(guardHood);
  guardHoodGeo.dispose();

  const guardRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(guardW, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const guardRim = makeMesh('console_safety_guard_lip', guardRimGeo, matBrass);
  guardRim.position.set(0, 0.008 * S, guardD - 0.008 * S);
  lidOffset.add(guardRim);
  guardRimGeo.dispose();

  const rearParapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.02 * S, 0.14 * S, 0.18 * S, 0.020 * S, 2, smoothVal));
  const rearParapet = markNamedPart(makeMesh('console_rear_parapet', rearParapetGeo, matTrim));
  rearParapet.position.set(0, L.rearTopY - 0.04 * S, L.hoodZ);
  lowerGroup.add(rearParapet);
  rearParapetGeo.dispose();

  let topStackY = L.rearTopY + 0.03 * S;
  let hoodGroup = null;

  if (hasOverheadMonitorHood) {
    hoodGroup = makeGroup('console_overhead_hood_group');
    animGroup.add(hoodGroup);

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.24 * S, 0.14 * S, 0.014 * S, 2, smoothVal));
    const stanchionX = L.W * 0.5 - 0.12 * S;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const post = makeMesh(`console_hood_stanchion_${tag}`, stanchionGeo, matMetal);
      post.position.set(sx * stanchionX, L.rearTopY + 0.07 * S, L.hoodZ);
      hoodGroup.add(post);

      const brace = makeStrutBetween(
        `console_hood_brace_${tag}`,
        [sx * (stanchionX - 0.06 * S), L.rearTopY, L.hoodZ + 0.05 * S],
        [sx * (stanchionX - 0.14 * S), L.hoodBaseY + 0.04 * S, L.hoodZ + 0.02 * S],
        [0.018 * S, 0.016 * S],
        matTrim,
        { embed: 0.020 * S, parent: hoodGroup }
      );
      brace.name = `console_hood_brace_${tag}`;
    }
    stanchionGeo.dispose();

    const hoodBodyW = L.W - 0.04 * S;
    const hoodShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodBodyW, L.hoodH, L.hoodD, 0.026 * S, 2, smoothVal, 0.96));
    const hoodShell = markNamedPart(makeMesh('console_monitor_hood', hoodShellGeo, matBody));
    hoodShell.position.set(0, L.hoodBaseY + L.hoodH * 0.5, L.hoodZ);
    hoodGroup.add(hoodShell);
    hoodShellGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodBodyW + 0.024 * S, 0.038 * S, L.hoodD + 0.095 * S, 0.014 * S, 2, smoothVal));
    const visor = makeMesh('console_hood_glare_visor', visorGeo, matTrim);
    visor.position.set(0, L.hoodTopY - 0.012 * S, L.hoodZ + 0.036 * S);
    hoodGroup.add(visor);
    visorGeo.dispose();

    const centerCrtW = Math.min(hoodBodyW * 0.40, 0.68 * S);
    const sideCrtW = (hoodBodyW - centerCrtW - 0.16 * S) * 0.5;
    const crtH = L.hoodH * 0.68;
    const crtFrontZ = L.hoodZ + L.hoodD * 0.5;

    const centerCrtFrameGeo = makeRecessedPanel(centerCrtW, crtH, 0.046 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
    const centerCrtFrame = markNamedPart(makeMesh('console_crt_center_frame', centerCrtFrameGeo, matTrim));
    centerCrtFrame.position.set(0, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.008 * S);
    hoodGroup.add(centerCrtFrame);
    centerCrtFrameGeo.dispose();

    const centerBackingGeo = makeRoundedBox(centerCrtW - 0.064 * S, crtH - 0.064 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const centerBacking = makeMesh('console_crt_center_backing', centerBackingGeo, matRubber, false);
    centerBacking.position.set(0, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.004 * S);
    hoodGroup.add(centerBacking);
    centerBackingGeo.dispose();

    mountSurfaceDecal('console_crt_center_decal', centerBacking, matRadarDecal, [centerCrtW - 0.072 * S, crtH - 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: hoodGroup
    });

    const centerGlassGeo = makeRoundedBox(centerCrtW - 0.062 * S, crtH - 0.062 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const centerGlass = makeMesh('console_crt_center_glass', centerGlassGeo, matGlass, false);
    centerGlass.position.set(0, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.019 * S);
    hoodGroup.add(centerGlass);
    centerGlassGeo.dispose();

    const sideCrtFrameGeo = makeRecessedPanel(sideCrtW, crtH * 0.90, 0.042 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const sideBackingGeo = makeRoundedBox(sideCrtW - 0.056 * S, crtH * 0.90 - 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const sideGlassGeo = makeRoundedBox(sideCrtW - 0.054 * S, crtH * 0.90 - 0.054 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const sideOffsetX = centerCrtW * 0.5 + sideCrtW * 0.5 + 0.045 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sFrame = makeMesh(`console_crt_side_frame_${tag}`, sideCrtFrameGeo, matTrim);
      sFrame.position.set(sx * sideOffsetX, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.006 * S);
      hoodGroup.add(sFrame);

      const sBack = makeMesh(`console_crt_side_backing_${tag}`, sideBackingGeo, matRubber, false);
      sBack.position.set(sx * sideOffsetX, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.003 * S);
      hoodGroup.add(sBack);

      mountSurfaceDecal(`console_crt_side_decal_${tag}`, sBack, matMainScreenDecal, [sideCrtW - 0.064 * S, crtH * 0.90 - 0.064 * S], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: hoodGroup
      });

      const sGlass = makeMesh(`console_crt_side_glass_${tag}`, sideGlassGeo, matGlass, false);
      sGlass.position.set(sx * sideOffsetX, L.hoodBaseY + L.hoodH * 0.5, crtFrontZ + 0.017 * S);
      hoodGroup.add(sGlass);
    }
    sideCrtFrameGeo.dispose(); sideBackingGeo.dispose(); sideGlassGeo.dispose();

    const beaconX = -hoodBodyW * 0.38;
    const beaconBaseY = L.hoodTopY + 0.004 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.24, 0],
      [L.rBeacon * 1.16, 0.028 * S],
      [L.rBeacon * 0.96, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('console_warning_beacon_base', beaconBaseGeo, matTrim));
    beaconBase.position.set(beaconX, beaconBaseY, L.hoodZ);
    hoodGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.88, 0],
      [L.rBeacon * 0.86, 0.056 * S],
      [L.rBeacon * 0.62, 0.088 * S],
      [0, 0.096 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('console_warning_beacon_dome', beaconDomeGeo, matAmber, false));
    beaconDome.position.set(beaconX, beaconBaseY + 0.026 * S, L.hoodZ);
    hoodGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const antX = hoodBodyW * 0.40;
    const antBaseGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.026 * S, 0.042 * S],
      [0.012 * S, 0.068 * S],
      [0.007 * S, 0.24 * S],
      [0.013 * S, 0.255 * S],
      [0, 0.265 * S]
    ], 12);
    const antenna = markNamedPart(makeMesh('console_telemetry_antenna', antBaseGeo, matMetal));
    antenna.position.set(antX, beaconBaseY, L.hoodZ - 0.04 * S);
    hoodGroup.add(antenna);
    antBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      const cableGeo = makeTaperedTube([
        [sx * (hoodBodyW * 0.26), L.hoodBaseY + 0.14 * S, L.hoodZ - L.hoodD * 0.46],
        [sx * (hoodBodyW * 0.29), L.rearTopY + 0.04 * S, L.hoodZ - L.hoodD * 0.68],
        [sx * (hoodBodyW * 0.24), L.deskY - 0.08 * S, spineZ - spineD * 0.48],
        [sx * (hoodBodyW * 0.18), L.footH + L.plinthH + L.pedH * 0.56, spineZ - spineD * 0.36]
      ], L.rCable, 14, 10, { capEnds: true });
      const cable = makeMesh(`console_rear_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
      hoodGroup.add(cable);
      cableGeo.dispose();
    }

    topStackY = L.hoodTopY + 0.008 * S;
  } else {
    const capPodW = Math.min(L.W * 0.44, 0.64 * S);
    const capPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(capPodW, 0.11 * S, 0.15 * S, 0.016 * S, 2, smoothVal));
    const capPod = markNamedPart(makeMesh('console_compact_status_pod', capPodGeo, matBody));
    capPod.position.set(0, L.rearTopY + 0.055 * S, L.hoodZ);
    lowerGroup.add(capPod);
    capPodGeo.dispose();

    const stripGeo = makeRoundedBox(capPodW * 0.78, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const statusStrip = makeMesh('console_compact_status_strip', stripGeo, matGlow, false);
    statusStrip.position.set(0, L.rearTopY + 0.062 * S, L.hoodZ + 0.074 * S);
    lowerGroup.add(statusStrip);
    stripGeo.dispose();

    topStackY = L.rearTopY + 0.11 * S;
  }

  addSocket('top_stack', animGroup, [0, topStackY, L.hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.W * 0.38, L.deskY + L.deskThick - 0.010 * S, 0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.W * 0.38, L.deskY + L.deskThick - 0.010 * S, 0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(lowerGroup, {
    name: 'col_console_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hoodGroup) {
    addAutoCollider(hoodGroup, {
      name: 'col_console_hood',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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