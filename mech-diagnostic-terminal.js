// Asset: mech_diagnostic_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mech_diagnostic_terminal',
  name: 'Mech Diagnostic Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_container', 'diagnostic_station', 'customizable_colorway'],
  sceneTags: ['mech', 'diagnostic', 'terminal', 'console', 'hangar', 'retro_tech', 'industrial', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top diagnostic core bay for sync cartridges or glowing calibration modules',
    top_stack: 'Top center of the armored service lid for beacons, toolboxes, or datapads',
    slot_1: 'Side utility shelf mount for handheld scanners or diagnostic wrenches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hangar_slate',
      options: ['hangar_slate', 'hazard_ochre', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    hasTelemetryMast: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hangar Slate Terminal',
      values: { colorway: 'hangar_slate', accentColor: '', consoleWidth: 0.96, hasTelemetryMast: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: { colorway: 'tactical_olive', accentColor: '', consoleWidth: 0.78, hasTelemetryMast: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Bay Console',
      values: { colorway: 'hazard_ochre', accentColor: '', consoleWidth: 1.22, hasTelemetryMast: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Diagnostic Active',
      values: { colorway: 'hangar_slate', accentColor: '#00E5FF', consoleWidth: 1.00, hasTelemetryMast: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Station',
      values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', consoleWidth: 1.12, hasTelemetryMast: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mech_power_conduit_reel',
    'hangar_diagnostic_cart',
    'hydraulic_calibration_rack',
    'armored_mech_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hangar_slate', 'hazard_ochre', 'tactical_olive'], 'hangar_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.78, 1.22, 0.96);
  const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasTelemetryMast, openAmount, nightMode, scale: scaleVal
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
    hangar_slate:   { body: '#4D5866', trim: '#2E3540', panel: '#6A7787', steel: '#B4C0CC', brass: '#D4A24C', rubber: '#262B32', accent: '#00E5FF', beacon: '#FF9E2C' },
    hazard_ochre:   { body: '#C98A2E', trim: '#343A42', panel: '#8F6325', steel: '#BCC6D1', brass: '#E0B24F', rubber: '#25282E', accent: '#FF9E2C', beacon: '#FF3B6B' },
    tactical_olive: { body: '#4C5E49', trim: '#2B332B', panel: '#677B63', steel: '#A8B5BC', brass: '#C99B49', rubber: '#232824', accent: '#3FB950', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hangar_slate;
  const accentHex = resolveHex(accentColor, pal.accent);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = consoleWidth * S;
  const baseD = 0.64 * S;
  const footH = 0.036 * S;
  const plinthH = 0.13 * S;
  const pedH = 0.70 * S;
  const pedD = 0.54 * S;
  const deckY = footH + plinthH + pedH;
  const deckH = 0.16 * S;
  const deckFrontZ = pedD * 0.5 + 0.16 * S;
  const headW = bodyW * 0.94;
  const headH = 0.60 * S;
  const headD = 0.44 * S;
  const headY = deckY + deckH * 0.55;
  const headZ = -0.05 * S;
  const topBayW = headW * 0.72;
  const topBayD = headD * 0.76;
  const topBayH = 0.10 * S;
  const topBayY = headY + headH;
  const lidH = 0.065 * S;
  const lidArchH = 0.055 * S;
  const lidHingeY = topBayY + topBayH;
  const lidHingeZ = headZ - topBayD * 0.5;
  const drawerW = bodyW * 0.72;
  const drawerH = 0.15 * S;
  const drawerD = 0.34 * S;
  const drawerY = footH + plinthH + pedH * 0.68;
  const drawerSlideMax = 0.22 * S;
  const rDial = 0.055 * S;
  const rBeacon = 0.038 * S;
  const rMast = 0.022 * S;
  const rFan = 0.075 * S;
  const rCore = 0.044 * S;
  const rCable = 0.014 * S;
  const smooth = roleProfile.smoothness || 2.5;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, bodyW, baseD, footH, plinthH, pedH, pedD, deckY, deckH, deckFrontZ,
    headW, headH, headD, headY, headZ, topBayW, topBayD, topBayH, topBayY,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerY, drawerSlideMax,
    rDial, rBeacon, rMast, rFan, rCore, rCable, smooth
  });

  const matBody = makeMat('mat_diag_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.18, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matTrim = makeMat('mat_diag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matPanel = makeMat('mat_diag_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.50,
    microTexture: true, microKind: 'panel_lines', weathering: 'none'
  });
  const matSteel = makeMat('mat_diag_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_diag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_diag_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_diag_glass', 'glass_clear', {
    color: '#A6E3F7', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_diag_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.16,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.4 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_diag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: false
  });
  const matBtnRed = makeMat('mat_diag_btn_red', 'cloth_accent', { color: '#D63B48', roughness: 0.30, metalness: 0.08 });
  const matBtnGreen = makeMat('mat_diag_btn_green', 'cloth_accent', { color: '#38A85A', roughness: 0.30, metalness: 0.08 });

  const matScreenDecal = makeCanvasDecal('mat_diag_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.14)';
    ctx2d.lineWidth = 2;
    for (let y = 16; y < h; y += 18) {
      ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(18, 18, w - 36, 34);
    ctx2d.fillStyle = '#07111A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MECH-DIAG v4.2 // UNIT-07', 28, 42, w - 56);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 3;
    const cx = w * 0.27;
    ctx2d.strokeRect(cx - 28, 86, 56, 42);
    ctx2d.strokeRect(cx - 48, 134, 96, 72);
    ctx2d.strokeRect(cx - 78, 138, 24, 78);
    ctx2d.strokeRect(cx + 54, 138, 24, 78);
    ctx2d.strokeRect(cx - 38, 212, 28, 96);
    ctx2d.strokeRect(cx + 10, 212, 28, 96);
    const nodes = [[cx, 106, '#3FB950'], [cx, 168, accentHex], [cx - 66, 174, '#FF9E2C'], [cx + 66, 174, '#3FB950'], [cx - 24, 260, '#3FB950'], [cx + 24, 260, '#3FB950']];
    for (const [nx, ny, col] of nodes) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath(); ctx2d.arc(nx, ny, 7, 0, Math.PI * 2); ctx2d.fill();
    }

    const bars = [['REACTOR', 0.92, '#3FB950'], ['GYRO SYNC', 0.84, accentHex], ['HYDR BAR', 0.68, '#FF9E2C'], ['ARMOR', 0.96, '#3FB950']];
    ctx2d.font = 'bold 16px monospace';
    bars.forEach(([label, ratio, col], i) => {
      const by = 92 + i * 56;
      const bx = w * 0.54;
      const bw = w * 0.39;
      ctx2d.fillStyle = '#D8F6FF';
      ctx2d.fillText(label, bx, by, bw);
      ctx2d.fillStyle = '#142B3E';
      ctx2d.fillRect(bx, by + 10, bw, 18);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(bx + 2, by + 12, (bw - 4) * ratio, 14);
    });
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('STATUS: CORE LINK READY', 26, h - 24, w - 52);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matHazardDecal = makeCanvasDecal('mat_diag_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h); ctx2d.lineTo(x + 18, h); ctx2d.lineTo(x + 18 + h, 0); ctx2d.lineTo(x + h, 0);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#F7E7C0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAY-07 // CAUTION', w * 0.5, h * 0.62, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.12 });

  const matGaugeDecal = makeCanvasDecal('mat_diag_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F3EFE4';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 8 ? '#D63B48' : '#2B313A';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D63B48';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.42); ctx2d.stroke();
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 10, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', cx, cy + rad * 0.52, rad * 0.9);
  }, { width: 128, height: 128, roughness: 0.24, metalness: 0.10, clipCircle: true });

  const matRearStencil = makeCanvasDecal('mat_diag_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HV-440V // MECH BAY', 16, 36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SERVICE ACCESS REAR', 16, 66, w - 32);
  }, { width: 256, height: 96, roughness: 0.46, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hangar_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_diag_body) matByName.mat_diag_body.color.set(p.body);
    if (matByName.mat_diag_trim) matByName.mat_diag_trim.color.set(p.trim);
    if (matByName.mat_diag_panel) matByName.mat_diag_panel.color.set(p.panel);
    if (matByName.mat_diag_steel) matByName.mat_diag_steel.color.set(p.steel);
    if (matByName.mat_diag_brass) matByName.mat_diag_brass.color.set(p.brass);
    if (matByName.mat_diag_rubber) matByName.mat_diag_rubber.color.set(p.rubber);
    if (matByName.mat_diag_core) {
      matByName.mat_diag_core.color.set(aHex);
      setDayEmissive(matByName.mat_diag_core, aHex, 0.24);
      setNightEmissive(matByName.mat_diag_core, aHex, 1.40);
    }
    if (matByName.mat_diag_beacon) {
      matByName.mat_diag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_diag_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_diag_beacon, bHex, 1.35);
    }
    if (matByName.mat_diag_screen_decal) {
      setDayEmissive(matByName.mat_diag_screen_decal, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_diag_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Base Plinth & Grounded Stabilizer Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`term_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.44), L.footH * 0.5, sz * (L.baseD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.04, L.plinthH, L.baseD, 0.018 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('term_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('term_hazard_stripe', plinthMesh, matHazardDecal, [L.bodyW * 0.72, L.plinthH * 0.62], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Pedestal Chassis, Recessed Drawer Alcove & Lower Cooling Grill
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.pedH, L.pedD, 0.022 * S, 2, L.smooth, 0.96));
  const pedMesh = markNamedPart(makeMesh('term_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.5, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const grillBayGeo = makeRecessedPanel(L.bodyW * 0.66, 0.24 * S, 0.06 * S, 0.028 * S, 0.036 * S, 0.008 * S, { face: '+z' });
  const grillBay = markNamedPart(makeMesh('term_lower_grill_bay', grillBayGeo, matTrim));
  grillBay.position.set(0, L.footH + L.plinthH + 0.20 * S, -0.02 * S + L.pedD * 0.5 - 0.012 * S);
  animGroup.add(grillBay);
  grillBayGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`term_vent_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.footH + L.plinthH + 0.13 * S + i * 0.044 * S, -0.02 * S + L.pedD * 0.5 + 0.004 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const drawerRecessGeo = makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.035 * S, 0.12 * S, 0.022 * S, 0.095 * S, 0.008 * S, { face: '+z' });
  const drawerRecess = markNamedPart(makeMesh('term_drawer_alcove', drawerRecessGeo, matTrim));
  drawerRecess.position.set(0, L.drawerY, -0.02 * S + L.pedD * 0.5 - 0.042 * S);
  animGroup.add(drawerRecess);
  drawerRecessGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_diag_pivot', animGroup, [0, L.drawerY, -0.02 * S + L.pedD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_diag_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.65, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('term_diag_drawer', drawerBoxGeo, matPanel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.42);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.024 * S, 0.007 * S, 2, L.smooth));
  const drawerFace = makeMesh('term_drawer_faceplate', drawerFaceGeo, matSteel);
  drawerFace.position.set(0, 0, 0.038 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.10 * S, 0, 0.046 * S], [-0.10 * S, 0, 0.082 * S], [0.10 * S, 0, 0.082 * S], [0.10 * S, 0, 0.046 * S]],
    0.011 * S, 16, 8, { profile: 'round' }
  );
  const drawerPull = makeMesh('term_drawer_pull', pullGeo, matBrass);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const keyRowGeo = makeRoundedBox(L.drawerW * 0.78, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  for (let k = 0; k < 3; k++) {
    const keyRow = makeMesh(`term_drawer_keys_${k + 1}`, keyRowGeo, matRubber);
    keyRow.position.set(0, -0.018 * S, -0.04 * S - k * 0.056 * S);
    drawerOffset.add(keyRow);
  }
  keyRowGeo.dispose();

  // Side Armor Cheeks, Side Utility Shelf (+X) & Circular Pressure Gauge (+X)
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.18 * S, -0.26 * S], [0.16 * S, -0.26 * S], [0.20 * S, 0.24 * S], [-0.16 * S, 0.26 * S]],
    0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`term_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matPanel);
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.footH + L.plinthH + L.pedH * 0.52, -0.02 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.28 * S, 0.007 * S, 2, L.smooth));
  const sideShelf = markNamedPart(makeMesh('term_side_tool_shelf', shelfGeo, matTrim));
  sideShelf.position.set(L.bodyW * 0.5 + 0.095 * S, L.footH + L.plinthH + L.pedH * 0.62, -0.02 * S);
  animGroup.add(sideShelf);
  shelfGeo.dispose();
  animGroup.add(makeStrutBetween('term_shelf_brace_f', [L.bodyW * 0.5 + 0.01 * S, L.footH + L.plinthH + L.pedH * 0.44, 0.06 * S], [L.bodyW * 0.5 + 0.14 * S, L.footH + L.plinthH + L.pedH * 0.62, 0.06 * S], 0.012 * S, matSteel, { embed: 0.015 * S }));
  animGroup.add(makeStrutBetween('term_shelf_brace_b', [L.bodyW * 0.5 + 0.01 * S, L.footH + L.plinthH + L.pedH * 0.44, -0.10 * S], [L.bodyW * 0.5 + 0.14 * S, L.footH + L.plinthH + L.pedH * 0.62, -0.10 * S], 0.012 * S, matSteel, { embed: 0.015 * S }));

  const gaugeBezelGeo = makeLatheProfile(
    [[0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.18, 0.036 * S], [L.rDial * 1.04, 0.044 * S], [0, 0.044 * S]],
    18
  );
  const gaugeBezel = markNamedPart(makeMesh('term_side_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = -Math.PI * 0.5;
  gaugeBezel.position.set(L.bodyW * 0.5 + 0.018 * S, L.footH + L.plinthH + L.pedH * 0.84, 0.05 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('term_side_gauge_face', gaugeBezel, matGaugeDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Ergonomic Sloped Control Deck & Tactile Controls + Override Lever
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.pedD * 0.48, 0], [L.deckFrontZ, 0], [L.deckFrontZ, L.deckH * 0.46], [L.pedD * 0.18, L.deckH], [-L.pedD * 0.48, L.deckH]],
    L.bodyW * 1.02, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const deckMesh = markNamedPart(makeMesh('term_control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckY - 0.015 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const btnGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.028 * S]], 12);
  const deckSlopeAngle = 0.24;
  const btnSpecs = [
    ['green', -L.bodyW * 0.30, matBtnGreen],
    ['amber', -L.bodyW * 0.21, matBeacon],
    ['red', -L.bodyW * 0.12, matBtnRed]
  ];
  for (const [tag, bx, bMat] of btnSpecs) {
    const btn = makeMesh(`term_deck_btn_${tag}`, btnGeo, bMat);
    btn.position.set(bx, L.deckY + L.deckH * 0.62, L.pedD * 0.5 + 0.03 * S);
    btn.rotation.x = deckSlopeAngle;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const knobGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.028 * S], [0.019 * S, 0.034 * S], [0, 0.034 * S]], 12);
  for (const [idx, kx] of [[1, 0.02 * S], [2, 0.11 * S]]) {
    const knob = makeMesh(`term_deck_knob_${idx}`, knobGeo, matBrass);
    knob.position.set(kx, L.deckY + L.deckH * 0.62, L.pedD * 0.5 + 0.03 * S);
    knob.rotation.x = deckSlopeAngle;
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const gateGeo = makeRecessedPanel(0.08 * S, 0.036 * S, 0.16 * S, 0.018 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
  const leverGate = makeMesh('term_lever_gate', gateGeo, matSteel);
  leverGate.position.set(L.bodyW * 0.32, L.deckY + L.deckH * 0.62, L.pedD * 0.5 + 0.02 * S);
  leverGate.rotation.x = deckSlopeAngle;
  animGroup.add(leverGate);
  gateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.32, L.deckY + L.deckH * 0.62, L.pedD * 0.5 + 0.02 * S], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0.35 - openAmount * 0.65, 0, 0] });
  leverOffset.add(makeStrutBetween('term_lever_shaft', [0, 0, 0], [0, 0.14 * S, 0], 0.011 * S, matSteel, { embed: 0.01 * S }));
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.032 * S, 0.032 * S, 0.010 * S, 2, L.smooth));
  const leverGrip = makeMesh('term_lever_grip', gripGeo, matBtnRed);
  leverGrip.position.set(0, 0.145 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 4. Upper Monitor Housing, Recessed 512px Diagnostic HUD & Protective Glass
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.068 * S, 0.085 * S, 0.018 * S, { face: '+z' });
  const headMesh = markNamedPart(makeMesh('term_monitor_housing', headGeo, matBody));
  headMesh.position.set(0, L.headY + L.headH * 0.5, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.headW - 0.15 * S, L.headH - 0.15 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  const screenBacking = markNamedPart(makeMesh('term_screen_backing', screenBackingGeo, matTrim));
  screenBacking.position.set(0, L.headY + L.headH * 0.5, L.headZ + L.headD * 0.5 - 0.074 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('term_hud_display', screenBacking, matScreenDecal, [L.headW - 0.17 * S, L.headH - 0.17 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.headW - 0.155 * S, L.headH - 0.155 * S, 0.010 * S, 0.003 * S, 1, 2.0);
  const screenGlass = markNamedPart(makeMesh('term_screen_glass', glassGeo, matGlass, false));
  screenGlass.position.set(0, L.headY + L.headH * 0.5, L.headZ + L.headD * 0.5 - 0.040 * S);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.headH * 0.84, L.headD * 0.88, 0.014 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`term_head_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.headW * 0.5 + 0.016 * S), L.headY + L.headH * 0.5, L.headZ);
    animGroup.add(bumper);
    for (const sy of [-1, 1]) {
      const riv = makeMesh(`term_head_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.headW * 0.5 + 0.044 * S), L.headY + L.headH * (0.5 + sy * 0.30), L.headZ + L.headD * 0.24);
      animGroup.add(riv);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Rear 3/4 Detail: Exhaust Fans, Heatsink Bay, Rear Stencil & Umbilical Power Conduits
  const rearBayGeo = makeRecessedPanel(L.headW * 0.72, L.headH * 0.56, 0.06 * S, 0.026 * S, 0.035 * S, 0.008 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('term_rear_cooling_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.headY + L.headH * 0.54, L.headZ - L.headD * 0.5 + 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const fanShroudGeo = makeLatheProfile(
    [[0, 0], [L.rFan * 1.12, 0], [L.rFan * 1.12, 0.026 * S], [L.rFan * 0.90, 0.026 * S], [L.rFan * 0.90, 0.008 * S], [0, 0.008 * S]],
    16
  );
  const fanHubGeo = new THREE.CylinderGeometry(L.rFan * 0.34, L.rFan * 0.34, 0.022 * S, 10);
  for (const [fIdx, fx] of [[1, -L.headW * 0.18], [2, L.headW * 0.18]]) {
    const shroud = makeMesh(`term_rear_fan_${fIdx}`, fanShroudGeo, matSteel);
    shroud.rotation.x = -Math.PI * 0.5;
    shroud.position.set(fx, L.headY + L.headH * 0.54, L.headZ - L.headD * 0.5 - 0.008 * S);
    animGroup.add(shroud);

    const hub = makeMesh(`term_rear_fan_hub_${fIdx}`, fanHubGeo, matBrass);
    hub.rotation.x = Math.PI * 0.5;
    hub.position.set(fx, L.headY + L.headH * 0.54, L.headZ - L.headD * 0.5 - 0.018 * S);
    animGroup.add(hub);
  }
  fanShroudGeo.dispose();
  fanHubGeo.dispose();

  mountSurfaceDecal('term_rear_id_stencil', pedMesh, matRearStencil, [L.bodyW * 0.56, 0.18 * S], {
    face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.18 * S, 0.09 * S, 0.012 * S, 2, L.smooth));
  const rearJunction = makeMesh('term_rear_junction_box', rearJunctionGeo, matTrim);
  rearJunction.position.set(0, L.footH + L.plinthH + 0.16 * S, -0.02 * S - L.pedD * 0.5 - 0.032 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  for (const [cIdx, cx] of [[1, -0.11 * S], [2, 0.11 * S]]) {
    const cableGeo = makeTaperedTube(
      [
        [cx, L.headY + 0.08 * S, L.headZ - L.headD * 0.5 + 0.02 * S],
        [cx, L.deckY - 0.06 * S, L.headZ - L.headD * 0.5 - 0.08 * S],
        [cx, L.footH + L.plinthH + 0.32 * S, -0.02 * S - L.pedD * 0.5 - 0.09 * S],
        [cx, L.footH + L.plinthH + 0.18 * S, -0.02 * S - L.pedD * 0.5 - 0.04 * S]
      ],
      L.rCable, 18, 8, { profile: 'round' }
    );
    const cable = makeMesh(`term_rear_conduit_${cIdx}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 5. Top Diagnostic Core Bay, Spinning Energy Core & Hinged Armored Lid (lid_pivot)
  const topBayGeo = makeRecessedPanel(L.topBayW, L.topBayH, L.topBayD, 0.036 * S, L.topBayH * 0.72, 0.010 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('term_top_core_bay', topBayGeo, matTrim));
  topBay.position.set(0, L.topBayY + L.topBayH * 0.5, L.headZ);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topBayY + L.topBayH * 0.65, L.headZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('term_sync_core_crystal', coreCrystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  for (const [ci, cx] of [[1, -L.topBayW * 0.28], [2, L.topBayW * 0.28]]) {
    const cart = makeMesh(`term_diag_cartridge_${ci}`, cartGeo, matBrass);
    cart.position.set(cx, L.topBayY + L.topBayH * 0.62, L.headZ);
    animGroup.add(cart);
  }
  cartGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.topBayW, L.topBayW * 0.96, L.lidH, L.topBayD, L.topBayD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('term_top_armored_lid', lidGeo, matPanel));
  lidMesh.position.set(0, L.lidH * 0.5, L.topBayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.044 * S, 0.044 * S, L.lidH + 0.012 * S, L.topBayD + 0.016 * S, L.topBayD + 0.016 * S, L.lidArchH + 0.010 * S, {
    hollow: true, wallThickness: 0.020 * S
  }));
  for (const [rIdx, rx] of [[1, -L.topBayW * 0.28], [2, L.topBayW * 0.28]]) {
    const rib = makeMesh(`term_lid_rib_${rIdx}`, lidRibGeo, matSteel);
    rib.position.set(rx, L.lidH * 0.5, L.topBayD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidClasp = makeMesh('term_lid_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, 0.006 * S, L.topBayD + 0.012 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // 6. Toggleable Asymmetric Telemetry Mast (-X Side, Clear of Lid Sweep)
  if (hasTelemetryMast) {
    const mastX = -(L.headW * 0.5 + 0.095 * S);
    const mastZ = L.headZ - 0.04 * S;
    const mastBotY = L.headY + 0.14 * S;
    const mastTopY = L.lidHingeY + 0.44 * S;

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.012 * S, 2, L.smooth));
    const bracket = markNamedPart(makeMesh('term_mast_bracket', bracketGeo, matTrim));
    bracket.position.set(-(L.headW * 0.5 + 0.052 * S), mastBotY + 0.08 * S, mastZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const mastPoleGeo = makeLatheProfile(
      [
        [0, 0], [L.rMast * 1.45, 0], [L.rMast * 1.45, 0.24 * S],
        [L.rMast * 1.15, 0.28 * S], [L.rMast * 1.15, 0.62 * S],
        [L.rMast * 0.82, 0.66 * S], [L.rMast * 0.82, mastTopY - mastBotY], [0, mastTopY - mastBotY]
      ],
      14
    );
    const mastPole = markNamedPart(makeMesh('term_telemetry_mast', mastPoleGeo, matSteel));
    mastPole.position.set(mastX, mastBotY, mastZ);
    animGroup.add(mastPole);
    mastPoleGeo.dispose();

    const dishGeo = makeLatheProfile(
      [[0, 0], [0.04 * S, 0.004 * S], [0.11 * S, 0.028 * S], [0.14 * S, 0.056 * S], [0.132 * S, 0.060 * S], [0.095 * S, 0.036 * S], [0, 0.018 * S]],
      16
    );
    const dish = markNamedPart(makeMesh('term_telemetry_dish', dishGeo, matPanel));
    dish.position.set(mastX, mastTopY - 0.18 * S, mastZ + 0.02 * S);
    dish.rotation.set(Math.PI * 0.36, 0, -0.22);
    animGroup.add(dish);
    dishGeo.dispose();

    const feedHorn = makeStrutBetween('term_dish_feed', [mastX, mastTopY - 0.18 * S, mastZ + 0.02 * S], [mastX - 0.02 * S, mastTopY - 0.13 * S, mastZ + 0.10 * S], [0.009 * S, 0.005 * S], matBrass, { embed: 0.01 * S });
    animGroup.add(feedHorn);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.05, 0.024 * S], [0, 0.024 * S]], 12);
    const beaconBase = makeMesh('term_beacon_collar', beaconBaseGeo, matTrim);
    beaconBase.position.set(mastX, mastTopY - 0.005 * S, mastZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65);
    const beaconDome = markNamedPart(makeMesh('term_status_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(mastX, mastTopY + 0.018 * S, mastZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const mastCableGeo = makeTaperedTube(
      [
        [mastX, mastBotY + 0.02 * S, mastZ],
        [mastX - 0.04 * S, L.deckY + 0.04 * S, mastZ - 0.03 * S],
        [-(L.bodyW * 0.5 - 0.01 * S), L.deckY - 0.10 * S, mastZ - 0.02 * S]
      ],
      L.rCable * 0.85, 14, 8, { profile: 'round' }
    );
    const mastCable = makeMesh('term_mast_cable', mastCableGeo, matRubber);
    animGroup.add(mastCable);
    mastCableGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.topBayY + L.topBayH * 0.60, L.headZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.topBayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.095 * S, L.footH + L.plinthH + L.pedH * 0.62 + 0.014 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh], {
    name: 'col_terminal_lower_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, topBay], {
    name: 'col_terminal_upper_head',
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