// Asset: laboratory_server_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (front glass door + prismatic slide KVM console + telemetry core_pivot)
// Proportions: 0.78m W x 1.45-2.15m H x 0.86m D lab server rack with recessed cavity & rear conduits

export const meta = {
  id: 'laboratory_server_rack',
  name: 'Laboratory Server Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.74,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'slide_out_console', 'customizable_colorway'],
  sceneTags: ['laboratory', 'server', 'rack', 'computer', 'cabinet', 'tech', 'data_center', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center for stacking oscilloscopes, routers, or diagnostic props',
    interior_socket: 'Pull-out KVM diagnostic tray surface for tablets or handheld scanners',
    slot_1: 'Upper-rear auxiliary telemetry port for status beacons or sensor pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'datacenter_obsidian', 'quantum_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.45,
      max: 2.15,
      step: 0.05
    },
    serverBladeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasTopCoolingUnit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Rack',
      values: { colorway: 'clinical_white', accentColor: '', rackHeight: 1.88, serverBladeCount: 5, hasTopCoolingUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bench Rack',
      values: { colorway: 'datacenter_obsidian', accentColor: '', rackHeight: 1.45, serverBladeCount: 3, hasTopCoolingUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Height Compute Tower',
      values: { colorway: 'quantum_cobalt', accentColor: '', rackHeight: 2.15, serverBladeCount: 7, hasTopCoolingUnit: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Telemetry Active',
      values: { colorway: 'datacenter_obsidian', accentColor: '#00E5FF', rackHeight: 1.95, serverBladeCount: 6, hasTopCoolingUnit: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Size Open Diagnostic',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', rackHeight: 1.65, serverBladeCount: 4, hasTopCoolingUnit: false, openAmount: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'laboratory_diagnostic_desk',
    'portable_oscilloscope_cart',
    'cryogenic_sample_cabinet',
    'ergonomic_lab_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'datacenter_obsidian', 'quantum_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.45, 2.15, 1.88);
  const serverBladeCount = clampInt(options.serverBladeCount, 3, 7, 5);
  const hasTopCoolingUnit = options.hasTopCoolingUnit !== undefined ? Boolean(options.hasTopCoolingUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, serverBladeCount, hasTopCoolingUnit, openAmount, nightMode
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
    clinical_white:      { chassis: '#E4EAF0', frame: '#363E4A', metal: '#BAC6D2', blade: '#2B313B', cable: '#2F6FD6', glass: '#8FD3F4', glow: '#00E5FF', warn: '#FF9E2C' },
    datacenter_obsidian: { chassis: '#343A44', frame: '#21252C', metal: '#A6B3C0', blade: '#262B34', cable: '#E05A47', glass: '#6EB5D8', glow: '#3FB950', warn: '#FF9E2C' },
    quantum_cobalt:      { chassis: '#2D4A73', frame: '#232B38', metal: '#C4D0DC', blade: '#202733', cable: '#D4A24C', glass: '#8AD8FF', glow: '#00E5FF', warn: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.068;
  const plinthH = 0.072;
  const topCapH = 0.056;
  const coolingH = hasTopCoolingUnit ? 0.145 : 0.0;
  const cabW = 0.78;
  const cabD = 0.86;
  const cabH = Math.max(1.18, rackHeight - footH - plinthH - topCapH - coolingH);
  const wallThick = 0.058;
  const recessDepth = cabD - 0.11;
  const bayW = cabW - wallThick * 2 - 0.024;
  const bayBotY = footH + plinthH + wallThick;
  const bayTopY = footH + plinthH + cabH - wallThick;
  const bayH = bayTopY - bayBotY;
  const cabCenterY = footH + plinthH + cabH * 0.5;
  const topCapY = footH + plinthH + cabH + topCapH * 0.5;
  const topDeckY = footH + plinthH + cabH + topCapH;
  const topSurfaceY = topDeckY + coolingH;
  const doorW = cabW - 0.044;
  const doorH = cabH - 0.044;
  const doorThick = 0.028;
  const doorHingeX = doorW * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.016;
  const kvmW = bayW - 0.036;
  const kvmH = 0.058;
  const kvmD = 0.48;
  const kvmStroke = 0.28;
  const kvmY = bayBotY + bayH * 0.56;
  const trayOpenRatio = clamp((openAmount - 0.35) / 0.65, 0.0, 1.0, 0.0);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    footH, plinthH, topCapH, coolingH, cabW, cabD, cabH, wallThick, recessDepth,
    bayW, bayBotY, bayTopY, bayH, cabCenterY, topCapY, topDeckY, topSurfaceY,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    kvmW, kvmH, kvmD, kvmStroke, kvmY, trayOpenRatio, smooth,
    serverBladeCount, hasTopCoolingUnit: hasTopCoolingUnit ? 1 : 0
  });

  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.54, metalness: 0.16, hdrMetalness: 0.42, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBlade = makeMat('mat_rack_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.64, microKind: 'panel_lines'
  });
  const matCable = makeMat('mat_rack_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.74, metalness: 0.04, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_rack_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_rack_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 3;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 44); ctx2d.lineTo(gx, h - 20); ctx2d.stroke();
    }
    for (let gy = 56; gy < h - 20; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#14293D';
    ctx2d.fillRect(0, 0, w, 40);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LAB-NODE // TELEMETRY 99.8%', 18, 27, w - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 28; i++) {
      const px = 20 + (i / 28) * (w * 0.56);
      const py = h * 0.58 + Math.sin(i * 0.65) * 34 * Math.cos(i * 0.22);
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    const bars = [0.72, 0.88, 0.54, 0.92, 0.66];
    bars.forEach((v, idx) => {
      const bx = w * 0.64 + idx * 32;
      const bh = v * 118;
      ctx2d.fillStyle = idx === 3 ? '#FF9E2C' : '#3FB950';
      ctx2d.fillRect(bx, h - 28 - bh, 20, bh);
    });
    ctx2d.fillStyle = '#DCE8F2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CORE 34.2C  |  FLOW OK', 18, h - 14, w - 36);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#38B8D8', dayEmissiveIntensity: 0.32,
    nightEmissive: '#4CE0FF', nightEmissiveIntensity: 1.05
  });

  const matLabPlaque = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BAC6D2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(16, 18, 12, h - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LAB-SRV // RACK 04', 40, 44, w - 54);
    ctx2d.fillStyle = '#9BB0C4';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('CLASS-A COMPUTE ARRAY', 40, 72, w - 54);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.24, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_blade) matByName.mat_rack_blade.color.set(p.blade);
    if (matByName.mat_rack_cable) matByName.mat_rack_cable.color.set(p.cable);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
    if (matByName.mat_rack_warn) {
      matByName.mat_rack_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_rack_warn, p.warn, 0.22);
      setNightEmissive(matByName.mat_rack_warn, p.warn, 1.25);
    }
    if (matByName.mat_rack_screen_decal) {
      setDayEmissive(matByName.mat_rack_screen_decal, '#38B8D8', 0.32);
      setNightEmissive(matByName.mat_rack_screen_decal, '#4CE0FF', 1.05);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.018], [0.024, 0.028], [0.022, L.footH + 0.012], [0, L.footH + 0.012]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0.018], [0.032, 0.018], [0.032, 0.044], [0, 0.044]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.085);
      const fz = sz * (L.cabD * 0.5 - 0.095);
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matFrame);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`rack_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024, L.plinthH, L.cabD + 0.024, 0.014, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.recessDepth, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_chassis', cabGeo, matChassis));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.cabH - 0.04, 0.036, 0.009, 1, 2.6));
  const railGeo = makeRoundedBox(0.022, L.bayH - 0.016, 0.032, 0.004, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const bump = makeMesh(`rack_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
      bump.position.set(sx * (L.cabW * 0.5 - 0.008), L.cabCenterY, sz * (L.cabD * 0.5 - 0.008));
      animGroup.add(bump);
    }
    const rail = makeMesh(`rack_mount_rail_${tag}`, railGeo, matMetal);
    rail.position.set(sx * (L.bayW * 0.5 + 0.006), L.cabCenterY, L.cabD * 0.5 - 0.075);
    animGroup.add(rail);

    const sideVent = makeMesh(
      `rack_side_intake_${tag}`,
      makeRecessedPanel(0.026, L.cabH * 0.52, L.cabD * 0.54, 0.024, 0.014, 0.006, { upAxis: sx > 0 ? '+x' : '-x' }),
      matFrame
    );
    sideVent.position.set(sx * (L.cabW * 0.5 + 0.006), L.cabCenterY, -0.02);
    animGroup.add(sideVent);
  }
  bumperGeo.dispose();
  railGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028, L.topCapH, L.cabD + 0.028, 0.015, 2, L.smooth));
  const topCapMesh = markNamedPart(makeMesh('rack_top_cap', topCapGeo, matFrame));
  topCapMesh.position.set(0, L.topCapY, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.044, 0.016, 0.004, 1, 2.6));
  const plaqueFrame = makeMesh('rack_header_plaque', plaqueFrameGeo, matMetal);
  plaqueFrame.position.set(0, L.topCapY, (L.cabD + 0.028) * 0.5 + 0.006);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('rack_header_decal', plaqueFrame, matLabPlaque, [0.29, 0.036], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const monitorH = Math.min(0.24, L.bayH * 0.21);
  const monitorY = L.bayTopY - monitorH * 0.5 - 0.025;
  const monitorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.014, monitorH, 0.44, 0.010, 2, L.smooth));
  const monitorBox = markNamedPart(makeMesh('rack_telemetry_unit', monitorBoxGeo, matBlade));
  monitorBox.position.set(0, monitorY, L.cabD * 0.5 - 0.275);
  animGroup.add(monitorBox);
  monitorBoxGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.bayW * 0.72, monitorH - 0.036, 0.026, 0.014, 0.012, 0.005, { upAxis: '+z' });
  const screenBezel = makeMesh('rack_screen_bezel', screenBezelGeo, matFrame);
  screenBezel.position.set(-L.bayW * 0.08, monitorY, L.cabD * 0.5 - 0.052);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('rack_telemetry_screen', screenBezel, matScreenDecal, [L.bayW * 0.65, monitorH - 0.068], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const dialGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.016], [0.012, 0.022], [0, 0.022]], 10);
  for (let dIdx = 0; dIdx < 2; dIdx++) {
    const dial = makeMesh(`rack_telemetry_dial_${dIdx + 1}`, dialGeo, matMetal);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(L.bayW * 0.36, monitorY + (dIdx === 0 ? 0.042 : -0.026), L.cabD * 0.5 - 0.052);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  const kvmPivot = markNamedPart(mountPivotAtLocal('drawer_kvm_pivot', animGroup, [0, L.kvmY, L.cabD * 0.5 - 0.065], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.kvmStroke] },
    defaultOpenRatio: L.trayOpenRatio
  }));
  const kvmOffset = makeOffsetGroup(kvmPivot, 'drawer_kvm_offset', { pos: [0, 0, L.trayOpenRatio * L.kvmStroke] });

  const kvmTrayGeo = makeRecessedPanel(L.kvmW, L.kvmH, L.kvmD, 0.022, L.kvmH * 0.62, 0.006, { upAxis: '+y' });
  const kvmTray = markNamedPart(makeMesh('rack_kvm_tray', kvmTrayGeo, matMetal));
  kvmTray.position.set(0, 0, -L.kvmD * 0.5 + 0.015);
  const kvmKeybed = makeMesh('rack_kvm_keyboard', makeRoundedBox(L.kvmW * 0.72, 0.014, 0.16, 0.004, 1, 2.6), matBlade);
  kvmKeybed.position.set(-L.kvmW * 0.07, 0.006, -0.14);
  const kvmPad = makeMesh('rack_kvm_trackpad', makeRoundedBox(0.085, 0.012, 0.095, 0.003, 1, 2.6), matFrame);
  kvmPad.position.set(L.kvmW * 0.35, 0.006, -0.14);
  const kvmPull = makeMesh('rack_kvm_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.018, 0.022, 0.005, 1, 2.6)), matMetal);
  kvmPull.position.set(0, 0, 0.024);
  kvmOffset.add(kvmTray, kvmKeybed, kvmPad, kvmPull);
  kvmTrayGeo.dispose();

  const lowerSpanBot = L.bayBotY + 0.025;
  const lowerSpanTop = L.kvmY - L.kvmH * 0.5 - 0.028;
  const upperSpanBot = L.kvmY + L.kvmH * 0.5 + 0.028;
  const upperSpanTop = monitorY - monitorH * 0.5 - 0.028;
  const lowerSlots = Math.max(2, Math.ceil(L.serverBladeCount * 0.62));
  const upperSlots = Math.max(1, L.serverBladeCount - lowerSlots);

  const bladeCentersY = [];
  for (let i = 0; i < lowerSlots; i++) {
    const t = (i + 0.5) / lowerSlots;
    bladeCentersY.push(lowerSpanBot + t * (lowerSpanTop - lowerSpanBot));
  }
  for (let i = 0; i < upperSlots; i++) {
    const t = (i + 0.5) / upperSlots;
    bladeCentersY.push(upperSpanBot + t * (upperSpanTop - upperSpanBot));
  }

  const bladeH = Math.min(0.125, Math.min((lowerSpanTop - lowerSpanBot) / lowerSlots, (upperSpanTop - upperSpanBot) / upperSlots) - 0.016);
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.018, bladeH, 0.52, 0.009, 1, 2.6));
  const bladeGrillGeo = makeRoundedBox(L.bayW * 0.52, bladeH * 0.52, 0.014, 0.004, 1, 2.5);
  const bladeHandleGeo = makeRoundedBox(0.018, bladeH * 0.68, 0.024, 0.004, 1, 2.6);
  const bladeLedGeo = makeRoundedBox(0.036, 0.012, 0.010, 0.003, 1, 2.4);

  bladeCentersY.forEach((by, idx) => {
    const blade = makeMesh(`rack_blade_${idx + 1}`, bladeGeo, matBlade);
    blade.position.set(0, by, L.cabD * 0.5 - 0.315);
    const grill = makeMesh(`rack_blade_grill_${idx + 1}`, bladeGrillGeo, matFrame);
    grill.position.set(-L.bayW * 0.06, by, L.cabD * 0.5 - 0.052);
    const ledMat = idx % 3 === 1 ? matWarn : matGlow;
    const led = makeMesh(`rack_blade_led_${idx + 1}`, bladeLedGeo, ledMat, false);
    led.position.set(L.bayW * 0.30, by + bladeH * 0.14, L.cabD * 0.5 - 0.050);
    animGroup.add(blade, grill, led);

    for (const sx of [-1, 1]) {
      const hdl = makeMesh(`rack_blade_hdl_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, bladeHandleGeo, matMetal);
      hdl.position.set(sx * (L.bayW * 0.44), by, L.cabD * 0.5 - 0.048);
      animGroup.add(hdl);
    }
  });
  bladeGeo.dispose();
  bladeGrillGeo.dispose();
  bladeHandleGeo.dispose();
  bladeLedGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabCenterY, L.doorHingeZ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const stileW = 0.056;
  const railH = 0.064;
  const innerGlassW = L.doorW - stileW * 2 + 0.016;
  const innerGlassH = L.doorH - railH * 2 + 0.016;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008, 2, L.smooth));
  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 1.6, railH, L.doorThick, 0.008, 2, L.smooth));

  const stileHinge = markNamedPart(makeMesh('rack_door_stile_hinge', stileGeo, matFrame));
  stileHinge.position.set(-stileW * 0.5, 0, 0);
  const stileLatch = makeMesh('rack_door_stile_latch', stileGeo, matFrame);
  stileLatch.position.set(-L.doorW + stileW * 0.5, 0, 0);
  const railTop = makeMesh('rack_door_rail_top', doorRailGeo, matFrame);
  railTop.position.set(-L.doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
  const railBot = makeMesh('rack_door_rail_bot', doorRailGeo, matFrame);
  railBot.position.set(-L.doorW * 0.5, -L.doorH * 0.5 + railH * 0.5, 0);

  const glassGeo = makeRoundedBox(innerGlassW, innerGlassH, 0.008, 0.003, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(-L.doorW * 0.5, 0, 0);

  const doorHandle = makeMesh('rack_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.24, 0.036, 0.007, 2, 2.6)), matMetal);
  doorHandle.position.set(-L.doorW + stileW * 0.52, 0.04, L.doorThick * 0.5 + 0.018);
  const keyPad = makeMesh('rack_door_lock_pad', makeRoundedBox(0.038, 0.072, 0.016, 0.004, 1, 2.5), matBlade);
  keyPad.position.set(-L.doorW + stileW * 0.52, 0.22, L.doorThick * 0.5 + 0.007);
  const lockLed = makeMesh('rack_door_lock_led', makeRoundedBox(0.018, 0.009, 0.008, 0.002, 1, 2.4), matGlow, false);
  lockLed.position.set(-L.doorW + stileW * 0.52, 0.244, L.doorThick * 0.5 + 0.015);
  doorOffset.add(stileHinge, stileLatch, railTop, railBot, glassMesh, doorHandle, keyPad, lockLed);
  stileGeo.dispose();
  doorRailGeo.dispose();
  glassGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.068], [0, 0.068]], 10);
  for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
    const knuckle = makeMesh(`rack_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(L.doorHingeX + 0.004, L.cabCenterY + hy - 0.034, L.doorHingeZ - 0.006);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const rearPanel = markNamedPart(makeMesh(
    'rack_rear_service_panel',
    makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.78, 0.032, 0.032, 0.016, 0.008, { upAxis: '-z' }),
    matFrame
  ));
  rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.008);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.018, 0.016, 0.004, 1, 2.4);
  for (let lv = 0; lv < 5; lv++) {
    const slat = makeMesh(`rack_rear_louver_${lv + 1}`, louverGeo, matMetal);
    slat.position.set(0, L.cabCenterY + L.cabH * 0.14 + lv * 0.044, -L.cabD * 0.5 - 0.014);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const pduGeo = makeRoundedBox(0.052, L.cabH * 0.74, 0.036, 0.008, 1, 2.6);
  for (const sx of [-1, 1]) {
    const pdu = makeMesh(`rack_rear_pdu_${sx > 0 ? 'l' : 'r'}`, pduGeo, matMetal);
    pdu.position.set(sx * (L.cabW * 0.38), L.cabCenterY, -L.cabD * 0.5 - 0.018);
    animGroup.add(pdu);
  }
  pduGeo.dispose();

  const conduitGeoL = makeTaperedTube([
    [0.14, L.footH + L.plinthH + 0.14, -L.cabD * 0.5 + 0.01],
    [0.17, L.footH + L.plinthH + 0.28, -L.cabD * 0.5 - 0.068],
    [0.11, L.cabCenterY, -L.cabD * 0.5 - 0.075],
    [0.16, L.cabCenterY + L.cabH * 0.34, -L.cabD * 0.5 - 0.056],
    [0.14, L.cabCenterY + L.cabH * 0.42, -L.cabD * 0.5 + 0.01]
  ], 0.018, 18, 8);
  const conduitGeoR = makeTaperedTube([
    [-0.14, L.footH + L.plinthH + 0.12, -L.cabD * 0.5 + 0.01],
    [-0.18, L.footH + L.plinthH + 0.26, -L.cabD * 0.5 - 0.062],
    [-0.12, L.cabCenterY - 0.08, -L.cabD * 0.5 - 0.068],
    [-0.16, L.cabCenterY + L.cabH * 0.28, -L.cabD * 0.5 - 0.048],
    [-0.14, L.cabCenterY + L.cabH * 0.38, -L.cabD * 0.5 + 0.01]
  ], 0.015, 18, 8);
  const conduitL = makeMesh('rack_rear_conduit_l', conduitGeoL, matCable);
  const conduitR = makeMesh('rack_rear_conduit_r', conduitGeoR, matCable);
  animGroup.add(conduitL, conduitR);
  conduitGeoL.dispose();
  conduitGeoR.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.cabW * 0.36, L.topSurfaceY, -L.cabD * 0.34], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  if (hasTopCoolingUnit) {
    const plenumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.88, L.coolingH, L.cabD * 0.84, 0.018, 2, L.smooth));
    const plenumMesh = markNamedPart(makeMesh('rack_cooling_plenum', plenumGeo, matChassis));
    plenumMesh.position.set(0, L.topDeckY + L.coolingH * 0.5 - 0.008, 0);
    animGroup.add(plenumMesh);
    plenumGeo.dispose();

    const fanShroudGeo = makeLatheProfile([
      [0.095, 0], [0.135, 0], [0.138, 0.026], [0.118, 0.032], [0.098, 0.032], [0.095, 0.008]
    ], 16);
    const fanHubGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.028], [0, 0.028]], 10);
    for (const [fIdx, fx] of [[1, -0.17], [2, 0.17]]) {
      const shroud = makeMesh(`rack_fan_shroud_${fIdx}`, fanShroudGeo, matFrame);
      shroud.position.set(fx, L.topSurfaceY - 0.012, 0.03);
      const hub = makeMesh(`rack_fan_hub_${fIdx}`, fanHubGeo, matMetal);
      hub.position.set(fx, L.topSurfaceY - 0.014, 0.03);
      animGroup.add(shroud, hub);
    }
    fanShroudGeo.dispose();
    fanHubGeo.dispose();

    const mastBase = makeMesh('rack_beacon_base', makeRoundedBox(0.068, 0.032, 0.068, 0.008, 1, 2.6), matFrame);
    mastBase.position.set(0, 0.012, 0);
    makeStrutBetween('rack_beacon_mast', [0, 0.02, 0], [0, 0.14, 0], 0.010, matMetal, { parent: corePivot, embed: 0.010 });
    const beaconBulb = makeMesh('rack_beacon_core', new THREE.SphereGeometry(0.028, 12, 8), matGlow, false);
    beaconBulb.position.set(0, 0.155, 0);
    corePivot.add(mastBase, beaconBulb);
  } else {
    const topVent = makeMesh(
      'rack_top_vent_plate',
      makeRecessedPanel(L.cabW * 0.68, 0.024, L.cabD * 0.62, 0.028, 0.012, 0.006, { upAxis: '+y' }),
      matMetal
    );
    topVent.position.set(0, L.topDeckY + 0.006, 0);
    animGroup.add(topVent);

    const compactBeacon = makeMesh('rack_beacon_core', makeRoundedBox(0.044, 0.028, 0.044, 0.008, 1, 2.4), matGlow, false);
    compactBeacon.position.set(0, 0.012, 0);
    corePivot.add(compactBeacon);
  }

  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', kvmOffset, [0, 0.020, -0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.34, L.topSurfaceY, -L.cabD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_rack_door',
    type: 'box',
    parentNode: doorOffset,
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