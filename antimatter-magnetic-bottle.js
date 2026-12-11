// Asset: antimatter_magnetic_bottle | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Sci-Fi Magnetic Containment Vessel

export const meta = {
  id: 'antimatter_magnetic_bottle',
  name: 'Antimatter Magnetic Bottle',
  pack: 'powerup_pickup_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'energy_source', 'customizable_colorway'],
  sceneTags: ['scifi', 'antimatter', 'magnetic', 'bottle', 'containment', 'powerup', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for player collection, hand-carry, or world-drop placement',
    core_vfx: 'Suspended antimatter core center inside the vacuum chamber for plasma or discharge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cern_titanium',
      options: ['cern_titanium', 'hazard_amber', 'obsidian_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasFieldRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryBail: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'CERN Titanium Containment',
      values: { colorway: 'cern_titanium', accentColor: '', bottleHeight: 0.50, hasFieldRings: true, hasCarryBail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Vial',
      values: { colorway: 'hazard_amber', accentColor: '', bottleHeight: 0.38, hasFieldRings: false, hasCarryBail: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Void Canister',
      values: { colorway: 'obsidian_void', accentColor: '', bottleHeight: 0.62, hasFieldRings: true, hasCarryBail: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Critical Plasma Glow',
      values: { colorway: 'obsidian_void', accentColor: '#FF3B6B', bottleHeight: 0.54, hasFieldRings: true, hasCarryBail: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Portable Hazard Cell',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', bottleHeight: 0.46, hasFieldRings: false, hasCarryBail: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'plasma_power_cell',
    'cryo_containment_canister',
    'quantum_stabilizer_module',
    'portable_fusion_battery'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cern_titanium', 'hazard_amber', 'obsidian_void'], 'cern_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.38, 0.62, 0.50);
  const hasFieldRings = options.hasFieldRings !== undefined ? Boolean(options.hasFieldRings) : true;
  const hasCarryBail = options.hasCarryBail !== undefined ? Boolean(options.hasCarryBail) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, hasFieldRings, hasCarryBail, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'scifi_trooper',
    rarity: 'epic'
  });

  const PALETTES = {
    cern_titanium: { body: '#DCE3EC', frame: '#343B46', coil: '#D49446', steel: '#B8C4D0', core: '#00E5FF', led: '#38F2FF' },
    hazard_amber:  { body: '#E8A838', frame: '#2E333B', coil: '#C97B36', steel: '#A8B5C2', core: '#FF3B6B', led: '#FF9E2C' },
    obsidian_void: { body: '#3B4252', frame: '#232832', coil: '#D4A24C', steel: '#9AA7B8', core: '#B64DFF', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cern_titanium;
  const coreHex = resolveHex(accentColor, pal.core);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = bottleHeight * S;
  const rBase = 0.130 * S;
  const baseH = totalH * 0.21;
  const rGlass = 0.098 * S;
  const chamberBotY = baseH;
  const chamberH = totalH * 0.54;
  const chamberTopY = chamberBotY + chamberH;
  const capH = totalH * 0.18;
  const rCap = 0.120 * S;
  const topY = chamberTopY + capH;
  const coreY = chamberBotY + chamberH * 0.50;
  const rCore = 0.040 * S;
  const rRing1 = 0.170 * S;
  const rRing2 = 0.192 * S;

  const L = strictLayout({
    S, totalH, rBase, baseH, rGlass, chamberBotY, chamberH, chamberTopY,
    capH, rCap, topY, coreY, rCore, rRing1, rRing2
  });

  const matBody = makeMat('mat_bottle_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_bottle_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.78, metalness: 0.08,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matCoil = makeMat('mat_bottle_coil', 'metal_hardware', {
    color: pal.coil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_bottle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matCore = makeMat('mat_bottle_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.62,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.62,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_bottle_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 1.35,
    pulseAmpRange: [0.85, 1.25]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cern_titanium;
    const cHex = rHex(applied.accentColor, p.core);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bottle_body) matByName.mat_bottle_body.color.set(p.body);
    if (matByName.mat_bottle_frame) matByName.mat_bottle_frame.color.set(p.frame);
    if (matByName.mat_bottle_coil) matByName.mat_bottle_coil.color.set(p.coil);
    if (matByName.mat_bottle_steel) matByName.mat_bottle_steel.color.set(p.steel);
    if (matByName.mat_bottle_core) {
      matByName.mat_bottle_core.color.set(cHex);
      setDayEmissive(matByName.mat_bottle_core, cHex, 0.62);
      setNightEmissive(matByName.mat_bottle_core, cHex, 1.85);
    }
    if (matByName.mat_bottle_led) {
      matByName.mat_bottle_led.color.set(lHex);
      setDayEmissive(matByName.mat_bottle_led, lHex, 0.32);
      setNightEmissive(matByName.mat_bottle_led, lHex, 1.45);
    }
  });

  const evalGlassR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.chamberBotY) / L.chamberH));
    return L.rGlass * (0.90 + 0.14 * Math.sin(u * Math.PI));
  };

  // --- 1. Lower Docking Base Plinth & Feet ---
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase * 0.90, 0], [L.rBase, L.baseH * 0.18],
    [L.rBase, L.baseH * 0.68], [L.rBase * 0.92, L.baseH * 0.88],
    [L.rGlass * 0.96, L.baseH], [0, L.baseH]
  ], 18));
  const baseMesh = markNamedPart(makeMesh('bottle_base_plinth', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [L.rBase * 0.86, 0.002 * S], [L.rBase * 1.03, 0.004 * S],
    [L.rBase * 1.04, L.baseH * 0.24], [L.rBase * 0.94, L.baseH * 0.28],
    [L.rBase * 0.86, L.baseH * 0.22]
  ], 18);
  animGroup.add(makeMesh('bottle_base_bumper', bumperGeo, matFrame));
  bumperGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.38, 0.048 * S, 0.008 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`bottle_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.88), L.baseH * 0.19, Math.sin(ang) * (L.rBase * 0.88));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // --- 2. Front Recessed Telemetry Panel (+Z) & Rear Hazard Placard (-Z) ---
  const frontPanelGeo = makeRecessedPanel(0.096 * S, L.baseH * 0.54, 0.026 * S, 0.010 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const frontPanel = markNamedPart(makeMesh('bottle_front_console', frontPanelGeo, matFrame));
  frontPanel.position.set(0, L.baseH * 0.54, L.rBase * 0.96);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_bottle_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AM-09  14.8T', 18, 38, w - 36);
    ctx2d.strokeStyle = '#38F2FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let x = 18; x <= w - 18; x += 6) {
      const t = (x - 18) / (w - 36);
      const y = h * 0.62 + Math.sin(t * Math.PI * 6) * 14 * Math.sin(t * Math.PI);
      if (x === 18) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, h - 24, (w - 36) * 0.72, 10);
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LOCK', w - 18, h - 14, 70);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.10,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('bottle_telemetry_screen', frontPanel, matTelemetryDecal, [0.074 * S, L.baseH * 0.36], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (const [bi, bx] of [[1, -0.022], [2, 0.022]]) {
    const btn = makeMesh(`bottle_status_led_${bi}`, btnGeo, matLed, false);
    btn.position.set(bx * S, L.baseH * 0.24, L.rBase * 1.03);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH * 0.48, 0.018 * S, 0.005 * S, 1, 2.4));
  const rearPlate = markNamedPart(makeMesh('bottle_rear_placard_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, L.baseH * 0.54, -L.rBase * 0.96);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_bottle_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.fillStyle = '#1D222A';
    for (let x = -20; x < w + 20; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 12, 0); ctx2d.lineTo(x + 2, 16); ctx2d.lineTo(x - 10, 16);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 16); ctx2d.lineTo(x + 12, h - 16); ctx2d.lineTo(x + 2, h); ctx2d.lineTo(x - 10, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANTIMATTER', w * 0.5, h * 0.52, w - 24);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('MAG-TRAP CLASS IV', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 112, transparent: false, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('bottle_hazard_placard', rearPlate, matHazardDecal, [0.076 * S, L.baseH * 0.36], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ventGeo = makeRoundedBox(0.010 * S, L.baseH * 0.36, 0.018 * S, 0.003 * S, 1, 2.2);
  for (const [vi, vx] of [[1, -0.058], [2, 0.058]]) {
    const vent = makeMesh(`bottle_rear_vent_${vi}`, ventGeo, matSteel);
    vent.position.set(vx * S, L.baseH * 0.54, -L.rBase * 0.88);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // --- 3. Vacuum Quartz Glass Chamber & Electromagnetic Pinch Collars ---
  const glassPts = [[0, L.chamberBotY + 0.004 * S], [L.rGlass * 0.86, L.chamberBotY + 0.004 * S]];
  for (let k = 0; k <= 8; k++) {
    const y = L.chamberBotY + (k / 8) * L.chamberH;
    glassPts.push([evalGlassR(y), y]);
  }
  glassPts.push([L.rGlass * 0.86, L.chamberTopY - 0.004 * S], [0, L.chamberTopY - 0.004 * S]);
  const glassGeo = makeLatheProfile(glassPts, 22);
  animGroup.add(markNamedPart(makeMesh('bottle_vacuum_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  const collarProfile = (y0, y1) => makeLatheProfile([
    [L.rGlass * 0.86, y0], [L.rBase * 0.94, y0 + 0.004 * S],
    [L.rBase * 0.96, (y0 + y1) * 0.5], [L.rBase * 0.92, y1 - 0.004 * S],
    [L.rGlass * 0.86, y1]
  ], 18);
  const botCollarGeo = bakeConvexEdgeHighlight(collarProfile(L.chamberBotY - 0.006 * S, L.chamberBotY + 0.024 * S));
  animGroup.add(markNamedPart(makeMesh('bottle_coil_collar_bot', botCollarGeo, matCoil)));
  botCollarGeo.dispose();

  const topCollarGeo = bakeConvexEdgeHighlight(collarProfile(L.chamberTopY - 0.024 * S, L.chamberTopY + 0.006 * S));
  animGroup.add(markNamedPart(makeMesh('bottle_coil_collar_top', topCollarGeo, matCoil)));
  topCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rx = Math.cos(a) * L.rBase * 0.95;
    const rz = Math.sin(a) * L.rBase * 0.95;
    const rBot = makeMesh(`bottle_collar_rivet_bot_${i + 1}`, rivetGeo, matSteel);
    rBot.position.set(rx, L.chamberBotY + 0.009 * S, rz);
    animGroup.add(rBot);
    const rTop = makeMesh(`bottle_collar_rivet_top_${i + 1}`, rivetGeo, matSteel);
    rTop.position.set(rx, L.chamberTopY - 0.009 * S, rz);
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  // Internal Upper & Lower Magnetic Emitter Nozzles
  const emitterH = L.chamberH * 0.17;
  const botEmitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberBotY], [L.rGlass * 0.56, L.chamberBotY],
    [L.rGlass * 0.42, L.chamberBotY + emitterH * 0.55],
    [L.rGlass * 0.18, L.chamberBotY + emitterH], [0, L.chamberBotY + emitterH]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('bottle_lower_emitter', botEmitterGeo, matSteel)));
  botEmitterGeo.dispose();

  const topEmitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberTopY - emitterH], [L.rGlass * 0.18, L.chamberTopY - emitterH],
    [L.rGlass * 0.42, L.chamberTopY - emitterH * 0.55],
    [L.rGlass * 0.56, L.chamberTopY], [0, L.chamberTopY]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('bottle_upper_emitter', topEmitterGeo, matSteel)));
  topEmitterGeo.dispose();

  const pinchCoilGeo = new THREE.TorusGeometry(L.rGlass * 0.48, 0.009 * S, 8, 18);
  const botCoil = makeMesh('bottle_inner_coil_bot', pinchCoilGeo, matCoil);
  botCoil.rotation.x = Math.PI * 0.5;
  botCoil.position.set(0, L.chamberBotY + emitterH * 0.52, 0);
  animGroup.add(botCoil);
  const topCoil = makeMesh('bottle_inner_coil_top', pinchCoilGeo, matCoil);
  topCoil.rotation.x = Math.PI * 0.5;
  topCoil.position.set(0, L.chamberTopY - emitterH * 0.52, 0);
  animGroup.add(topCoil);
  pinchCoilGeo.dispose();

  // --- 4. Suspended Antimatter Core (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.15 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
  const coreOrb = markNamedPart(makeMesh('antimatter_core_orb', coreGeo, matCore, false));
  coreOrb.userData.allowFloat = true;
  corePivot.add(coreOrb);
  coreGeo.dispose();

  const arcPts1 = [];
  const arcPts2 = [];
  const rArc = L.rCore * 1.48;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    arcPts1.push([Math.cos(a) * rArc, Math.sin(a) * rArc * 0.42, Math.sin(a) * rArc * 0.90]);
    arcPts2.push([Math.cos(a) * rArc * 0.90, -Math.sin(a) * rArc * 0.48, Math.sin(a) * rArc]);
  }
  const arcGeo1 = makeTaperedTube(arcPts1, 0.0055 * S, 16, 6, { closed: true, profile: 'ribbon' });
  const arcMesh1 = makeMesh('antimatter_plasma_arc_1', arcGeo1, matLed, false);
  arcMesh1.userData.allowFloat = true;
  corePivot.add(arcMesh1);
  arcGeo1.dispose();

  const arcGeo2 = makeTaperedTube(arcPts2, 0.0050 * S, 16, 6, { closed: true, profile: 'ribbon' });
  const arcMesh2 = makeMesh('antimatter_plasma_arc_2', arcGeo2, matLed, false);
  arcMesh2.userData.allowFloat = true;
  corePivot.add(arcMesh2);
  arcGeo2.dispose();

  const beamLen = (L.chamberH * 0.50) - emitterH - L.rCore * 1.15;
  if (beamLen > 0.008 * S) {
    const beamGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.003 * S, beamLen], [0, beamLen]
    ], 10);
    const botBeam = makeMesh('antimatter_pinch_beam_bot', beamGeo, matLed, false);
    botBeam.position.set(0, L.chamberBotY + emitterH - 0.004 * S, 0);
    botBeam.userData.allowFloat = true;
    animGroup.add(botBeam);

    const topBeam = makeMesh('antimatter_pinch_beam_top', beamGeo, matLed, false);
    topBeam.position.set(0, L.chamberTopY - emitterH + 0.004 * S, 0);
    topBeam.rotation.x = Math.PI;
    topBeam.userData.allowFloat = true;
    animGroup.add(topBeam);
    beamGeo.dispose();
  }

  // --- 5. Upper Electromagnetic Cap & Locking Crown ---
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberTopY], [L.rGlass * 0.96, L.chamberTopY],
    [L.rCap, L.chamberTopY + L.capH * 0.22],
    [L.rCap * 0.98, L.chamberTopY + L.capH * 0.64],
    [L.rCap * 0.72, L.topY], [0, L.topY]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('bottle_upper_cap', capGeo, matBody)));
  capGeo.dispose();

  const capBandGeo = makeLatheProfile([
    [L.rCap * 0.94, L.chamberTopY + L.capH * 0.28],
    [L.rCap * 1.04, L.chamberTopY + L.capH * 0.34],
    [L.rCap * 1.04, L.chamberTopY + L.capH * 0.56],
    [L.rCap * 0.94, L.chamberTopY + L.capH * 0.62]
  ], 18);
  animGroup.add(makeMesh('bottle_cap_bumper', capBandGeo, matFrame));
  capBandGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.topY - 0.004 * S], [L.rCap * 0.52, L.topY - 0.004 * S],
    [L.rCap * 0.48, L.topY + 0.024 * S], [L.rCap * 0.34, L.topY + 0.036 * S],
    [0, L.topY + 0.036 * S]
  ], 8));
  animGroup.add(markNamedPart(makeMesh('bottle_pressure_crown', crownGeo, matCoil)));
  crownGeo.dispose();

  const topLedGeo = new THREE.TorusGeometry(L.rCap * 0.58, 0.0065 * S, 8, 18);
  const topLed = makeMesh('bottle_top_led_ring', topLedGeo, matLed, false);
  topLed.rotation.x = Math.PI * 0.5;
  topLed.position.set(0, L.topY + 0.003 * S, 0);
  animGroup.add(topLed);
  topLedGeo.dispose();

  // --- 6. 4 External Superconducting Cage Struts ---
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const c = Math.cos(ang), s = Math.sin(ang);
    const strutPts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const y = (L.baseH * 0.65) + u * (L.chamberTopY + L.capH * 0.42 - L.baseH * 0.65);
      const rMid = evalGlassR(Math.max(L.chamberBotY, Math.min(L.chamberTopY, y))) + 0.024 * S;
      const rEnd = L.rBase * 0.90;
      const r = rEnd + (rMid - rEnd) * Math.sin(u * Math.PI);
      strutPts.push([c * r, y, s * r]);
    }
    const strutGeo = makeTaperedTube(strutPts, 0.0095 * S, 12, 8, { profile: 'strap' });
    animGroup.add(makeMesh(`bottle_cage_strut_${i + 1}`, strutGeo, matSteel));
    strutGeo.dispose();

    const botClamp = makeMesh(`bottle_strut_clamp_bot_${i + 1}`, clampGeo, matFrame);
    botClamp.position.set(c * L.rBase * 0.90, L.baseH * 0.72, s * L.rBase * 0.90);
    botClamp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(botClamp);

    const topClamp = makeMesh(`bottle_strut_clamp_top_${i + 1}`, clampGeo, matFrame);
    topClamp.position.set(c * L.rCap * 0.92, L.chamberTopY + L.capH * 0.36, s * L.rCap * 0.92);
    topClamp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(topClamp);
  }
  clampGeo.dispose();

  // --- 7. Structure Knob: Orbiting Magnetic Flux Rings (hasFieldRings) ---
  if (hasFieldRings) {
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
      role: 'magnetic_ring',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, 0.22] });

    const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0085 * S, 10, 28);
    const ring1Mesh = markNamedPart(makeMesh('magnetic_field_ring_1', ring1Geo, matCoil));
    ring1Mesh.rotation.x = Math.PI * 0.5;
    ring1Mesh.userData.allowFloat = true;
    ring1Offset.add(ring1Mesh);
    ring1Geo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const node = makeMesh(`field_ring1_node_${i + 1}`, nodeGeo, matLed, false);
      node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
      node.userData.allowFloat = true;
      ring1Offset.add(node);
    }
    nodeGeo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
      role: 'magnetic_ring',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: -14, spinAxis: 'y' }
    }));
    const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0.5, -0.24] });

    const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0062 * S, 8, 28);
    const ring2Mesh = markNamedPart(makeMesh('magnetic_field_ring_2', ring2Geo, matSteel));
    ring2Mesh.rotation.x = Math.PI * 0.5;
    ring2Mesh.userData.allowFloat = true;
    ring2Offset.add(ring2Mesh);
    ring2Geo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.3));
    for (const [pi, sx] of [[1, 1], [2, -1]]) {
      const pod = makeMesh(`field_ring2_pod_${pi}`, podGeo, matFrame);
      pod.position.set(sx * L.rRing2, 0, 0);
      pod.userData.allowFloat = true;
      ring2Offset.add(pod);
    }
    podGeo.dispose();
  }

  // --- 8. Structure Knob: Ergonomic Carrying Bail & Asymmetric Side Capacitor (hasCarryBail) ---
  if (hasCarryBail) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.030 * S, 0.006 * S, 1, 2.4));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const lug = makeMesh(`bottle_bail_lug_${tag}`, lugGeo, matFrame);
      lug.position.set(sx * (L.rCap * 0.94), L.chamberTopY + L.capH * 0.70, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPeakY = L.topY + 0.095 * S;
    const bailPts = [
      [-L.rCap * 0.96, L.chamberTopY + L.capH * 0.72, 0],
      [-L.rCap * 0.92, L.topY + 0.055 * S, 0],
      [-L.rCap * 0.52, bailPeakY, 0],
      [0, bailPeakY + 0.004 * S, 0],
      [L.rCap * 0.52, bailPeakY, 0],
      [L.rCap * 0.92, L.topY + 0.055 * S, 0],
      [L.rCap * 0.96, L.chamberTopY + L.capH * 0.72, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 16, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bottle_carry_bail', bailGeo, matSteel)));
    bailGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.3));
    const gripMesh = markNamedPart(makeMesh('bottle_bail_grip', gripGeo, matFrame));
    gripMesh.position.set(0, bailPeakY + 0.003 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Asymmetric side diagnostic capacitor on +X lower base flank
    const capX = L.rBase + 0.026 * S;
    const auxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.012 * S], [0.022 * S, 0.012 * S], [0.025 * S, 0.020 * S],
      [0.025 * S, L.baseH * 0.84], [0.020 * S, L.baseH * 0.94], [0, L.baseH * 0.94]
    ], 12));
    const auxMesh = markNamedPart(makeMesh('bottle_aux_capacitor', auxGeo, matBody));
    auxMesh.position.set(capX, 0, 0);
    animGroup.add(auxMesh);
    auxGeo.dispose();

    const auxCapGeo = makeLatheProfile([
      [0, L.baseH * 0.90], [0.022 * S, L.baseH * 0.90], [0.018 * S, L.baseH * 1.02], [0, L.baseH * 1.02]
    ], 10);
    const auxCap = makeMesh('bottle_aux_cap', auxCapGeo, matCoil);
    auxCap.position.set(capX, 0, 0);
    animGroup.add(auxCap);
    auxCapGeo.dispose();

    makeStrutBetween('bottle_aux_mount_bot', [L.rBase * 0.84, L.baseH * 0.30, 0], [capX, L.baseH * 0.30, 0], 0.008 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween('bottle_aux_mount_top', [L.rBase * 0.84, L.baseH * 0.72, 0], [capX, L.baseH * 0.72, 0], 0.008 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
  }

  // --- 9. Sockets & Analytical Physics Collider ---
  addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('core_vfx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
  addAutoCollider(animGroup, {
    name: 'col_antimatter_bottle',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}