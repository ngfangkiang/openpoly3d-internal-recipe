// Asset: scifi_computer_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized sci-fi command computer console with recessed telemetry CRT/holo display,
// hinged keyboard service deck revealing an internal quantum core bay, and modular comms gear.

export const meta = {
  id: 'scifi_computer_console',
  name: 'Sci-Fi Computer Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.80,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_maintenance_bay', 'customizable_colorway'],
  sceneTags: ['scifi', 'computer', 'console', 'terminal', 'tech', 'prop', 'command'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged maintenance bay for quantum data cores, power cells, or diagnostic modules',
    top_stack: 'Flat top canopy of the monitor housing for stacking holo-beacons, status drones, or small props',
    slot_1: 'Right-side desk deck pad for datapads, access keycards, or small handheld props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'tactical_slate', 'cyber_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasSideModules: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Command Console',
      values: { colorway: 'orbital_white', accentColor: '', consoleWidth: 1.18, hasSideModules: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Terminal',
      values: { colorway: 'tactical_slate', accentColor: '', consoleWidth: 0.90, hasSideModules: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bridge Workstation',
      values: { colorway: 'cyber_amber', accentColor: '', consoleWidth: 1.50, hasSideModules: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Diagnostic',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', consoleWidth: 1.22, hasSideModules: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Amber Deck',
      values: { colorway: 'cyber_amber', accentColor: '#FF3B6B', consoleWidth: 1.35, hasSideModules: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_server_rack',
    'holo_data_terminal',
    'industrial_power_cell',
    'ergonomic_command_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'cyber_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.90, 1.50, 1.18);
  const hasSideModules = options.hasSideModules !== undefined ? Boolean(options.hasSideModules) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasSideModules, openAmount, nightMode, scale: scaleVal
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
    orbital_white:  { hull: '#DCE3EC', trim: '#39424E', metal: '#A8B6C6', brass: '#D4A24C', keycap: '#5B6778', glow: '#00E5FF', screenBg: '#091A26' },
    tactical_slate: { hull: '#4A5564', trim: '#252B33', metal: '#8E9BAA', brass: '#C79642', keycap: '#3B4552', glow: '#39FF88', screenBg: '#0A1E16' },
    cyber_amber:    { hull: '#C9B89D', trim: '#3B342E', metal: '#9AA3AE', brass: '#E2A43B', keycap: '#6A4E3B', glow: '#FF9E2C', screenBg: '#23160A' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.045 * S;
  const plinthH = 0.075 * S;
  const pedW = consoleWidth * 0.86 * S;
  const pedH = 0.68 * S;
  const pedD = 0.54 * S;
  const pedCenterZ = -0.09 * S;
  const pedTopY = footH + plinthH + pedH;

  const deskW = consoleWidth * S;
  const deskH = 0.16 * S;
  const deskD = 0.46 * S;
  const deskCenterZ = 0.04 * S;
  const deskRearZ = deskCenterZ - deskD * 0.5;
  const deskTopY = pedTopY + deskH;
  const lidThick = 0.036 * S;

  const monW = consoleWidth * 0.90 * S;
  const monH = 0.50 * S;
  const monD = 0.24 * S;
  const monCenterZ = -0.37 * S;
  const monBotY = deskTopY + 0.08 * S;
  const monTopY = monBotY + monH;

  const rBall = 0.028 * S;
  const rMast = 0.016 * S;
  const rCable = 0.017 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);

  const L = strictLayout({
    S, footH, plinthH, pedW, pedH, pedD, pedCenterZ, pedTopY,
    deskW, deskH, deskD, deskCenterZ, deskRearZ, deskTopY, lidThick,
    monW, monH, monD, monCenterZ, monBotY, monTopY,
    rBall, rMast, rCable, smooth, hasSideModules
  });

  const matHull = makeMat('mat_console_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.10,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_console_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeycap = makeMat('mat_console_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.54, metalness: 0.04
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#A7E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.globalAlpha = 0.28;
    ctx2d.lineWidth = 1.5;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(24, 24, w - 48, 28);
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SYS://ORBITAL-CMD v4.2  [ONLINE]', 34, 44, w - 68);

    const cx = w * 0.27;
    const cy = h * 0.58;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2.5;
    for (const rr of [24, 46, 68]) {
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rr, 0, Math.PI * 2); ctx2d.stroke();
    }
    ctx2d.beginPath(); ctx2d.moveTo(cx - 74, cy); ctx2d.lineTo(cx + 74, cy); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy - 74); ctx2d.lineTo(cx, cy + 74); ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(cx + 28, cy - 22, 6, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.beginPath(); ctx2d.arc(cx - 32, cy + 18, 5, 0, Math.PI * 2); ctx2d.fill();

    const barX = w * 0.52;
    const barW = w * 0.41;
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('CORE TELEMETRY', barX, 82, barW);
    const bars = [0.84, 0.62, 0.93, 0.48, 0.76];
    bars.forEach((ratio, idx) => {
      const by = 96 + idx * 24;
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 1.5;
      ctx2d.strokeRect(barX, by, barW, 14);
      ctx2d.fillStyle = idx === 3 ? '#FF9E2C' : glowHex;
      ctx2d.fillRect(barX + 3, by + 3, (barW - 6) * ratio, 8);
    });
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '13px monospace';
    ctx2d.fillText('PWR 98.4%  |  LINK SECURE', barX, h - 24, barW);
  }, {
    width: 512, height: 256,
    transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_console_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E2A43B';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('CAUTION // HIGH VOLTAGE', 14, 17, w - 28);
    ctx2d.strokeStyle = '#9AA3AE';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 30, w - 12, h - 36);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('UNIT: OP3D-MK7', 16, 62, w - 32);
    ctx2d.font = '13px monospace';
    ctx2d.fillText('BUS 480V · CLASS-A NODE', 16, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_hull) matByName.mat_console_hull.color.set(p.hull);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
    if (matByName.mat_console_keycap) matByName.mat_console_keycap.color.set(p.keycap);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(gHex);
      setDayEmissive(matByName.mat_console_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_console_glow, gHex, 1.40);
    }
    if (matByName.mat_console_screen_decal) {
      setDayEmissive(matByName.mat_console_screen_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_console_screen_decal, gHex, 1.15);
    }
  });

  // 1. Primary Base: Stabilizer Feet, Plinth & Mainframe Pedestal
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.pedW * 0.46), L.footH * 0.5, L.pedCenterZ + sz * (L.pedD * 0.42));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 1.06, L.plinthH, L.pedD * 1.06, 0.022 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.pedCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.02 * S, L.pedD, 0.028 * S, 2, L.smooth, 0.94));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.5 - 0.01 * S, L.pedCenterZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Front recessed cooling louver bay on pedestal (proud of tapered pedestal front face)
  const frontVentGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.54, 0.036 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const frontVent = markNamedPart(makeMesh('pedestal_vent_bay', frontVentGeo, matTrim));
  frontVent.position.set(0, L.footH + L.plinthH + L.pedH * 0.46, L.pedCenterZ + L.pedD * 0.5 + 0.012 * S);
  animGroup.add(frontVent);
  frontVentGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.56, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`pedestal_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(0, L.footH + L.plinthH + L.pedH * (0.31 + i * 0.10), L.pedCenterZ + L.pedD * 0.5 + 0.014 * S);
    lv.rotation.x = 0.24;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Side armored rib trim & brass corner rivets on pedestal
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.pedH * 0.78, L.pedD * 0.68, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`pedestal_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.pedW * 0.49), L.footH + L.plinthH + L.pedH * 0.5, L.pedCenterZ);
    animGroup.add(rib);
    for (const sy of [0.22, 0.78]) {
      const rv = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.pedW * 0.42), L.footH + L.plinthH + L.pedH * sy, L.pedCenterZ + L.pedD * 0.5 + 0.006 * S);
      animGroup.add(rv);
    }
  }
  sideRibGeo.dispose();
  rivetGeo.dispose();

  // 2. Hollow Control Desk Tub & Internal Quantum Core Bay (core_pivot)
  const deskTubGeo = makeRecessedPanel(L.deskW, L.deskH, L.deskD, 0.052 * S, L.deskH * 0.68, 0.016 * S, { upAxis: '+y' });
  const deskTub = markNamedPart(makeMesh('console_desk_tub', deskTubGeo, matHull));
  deskTub.position.set(0, L.pedTopY + L.deskH * 0.5 - 0.010 * S, L.deskCenterZ);
  animGroup.add(deskTub);
  deskTubGeo.dispose();

  // Cantilevered knee-brace brackets bridging front desk overhang to pedestal
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `desk_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.pedW * 0.36), L.pedTopY - 0.16 * S, L.pedCenterZ + L.pedD * 0.44],
      [sx * (L.deskW * 0.36), L.pedTopY + 0.02 * S, L.deskCenterZ + L.deskD * 0.38],
      [0.022 * S, 0.018 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Front accent status light bar on desk lip
  const frontLipBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.36, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4));
  const frontLipBar = makeMesh('desk_front_status_bar', frontLipBarGeo, matGlow, false);
  frontLipBar.position.set(0, L.pedTopY + L.deskH * 0.42, L.deskCenterZ + L.deskD * 0.5 + 0.006 * S);
  animGroup.add(frontLipBar);
  frontLipBarGeo.dispose();

  // Standard core_pivot inside the hollow desk service bay
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pedTopY + L.deskH * 0.46, L.deskCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('quantum_core_crystal', coreCrystalGeo, matGlow, false));
  coreCrystal.scale.set(1.2, 0.65, 1.2);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.078 * S, 0.010 * S, 8, 18);
  const coreRing = makeMesh('quantum_core_ring', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI / 2;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.058 * S, 0.24 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const blade = makeMesh(`service_blade_${sx > 0 ? 'l' : 'r'}`, bladeGeo, matMetal);
    blade.position.set(sx * (L.deskW * 0.28), L.pedTopY + L.deskH * 0.44, L.deskCenterZ);
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  // 3. Hinged Control Keyboard Deck (lid_pivot at upper-rear rim, clears monitor tower)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskTopY - 0.010 * S, L.deskRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.045 * S], [0.018 * S, -0.045 * S], [0.020 * S, -0.036 * S],
    [0.020 * S, 0.036 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`deck_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.deskW * 0.34), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.98, L.lidThick, L.deskD * 0.98, 0.012 * S, 2, L.smooth));
  const lidSlab = markNamedPart(makeMesh('console_keyboard_deck', lidSlabGeo, matTrim));
  lidSlab.position.set(0, L.lidThick * 0.5, L.deskD * 0.49);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  // Sculpted keyboard banks, command buttons & recessed trackball on lidOffset
  const keyMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.44, 0.022 * S, L.deskD * 0.46, 0.008 * S, 1, 2.4));
  const keyMain = markNamedPart(makeMesh('keyboard_main_bank', keyMainGeo, matKeycap));
  keyMain.position.set(-L.deskW * 0.16, L.lidThick + 0.008 * S, L.deskD * 0.56);
  keyMain.rotation.x = 0.07;
  lidOffset.add(keyMain);
  keyMainGeo.dispose();

  const keyRowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.39, 0.014 * S, 0.030 * S, 0.004 * S, 1, 2.3));
  for (let r = 0; r < 3; r++) {
    const row = makeMesh(`keyboard_row_${r + 1}`, keyRowGeo, matHull);
    row.position.set(-L.deskW * 0.16, L.lidThick + 0.018 * S + (1 - r) * 0.003 * S, L.deskD * (0.43 + r * 0.12));
    row.rotation.x = 0.07;
    lidOffset.add(row);
  }
  keyRowGeo.dispose();

  const cmdKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  for (let k = 0; k < 3; k++) {
    const ck = makeMesh(`command_key_${k + 1}`, cmdKeyGeo, k === 0 ? matGlow : matBrass, k !== 0);
    ck.position.set(-L.deskW * 0.30 + k * 0.072 * S, L.lidThick + 0.014 * S, L.deskD * 0.24);
    lidOffset.add(ck);
  }
  cmdKeyGeo.dispose();

  // Trackball dome + brass collar on right-center of deck
  const ballCollarGeo = new THREE.TorusGeometry(L.rBall * 1.18, 0.009 * S, 8, 16);
  const ballCollar = makeMesh('trackball_collar', ballCollarGeo, matBrass);
  ballCollar.rotation.x = Math.PI / 2;
  ballCollar.position.set(L.deskW * 0.18, L.lidThick + 0.006 * S, L.deskD * 0.62);
  lidOffset.add(ballCollar);
  ballCollarGeo.dispose();

  const trackballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const trackball = markNamedPart(makeMesh('console_trackball', trackballGeo, matGlow, false));
  trackball.position.set(L.deskW * 0.18, L.lidThick + 0.008 * S, L.deskD * 0.62);
  lidOffset.add(trackball);
  trackballGeo.dispose();

  // Datapad docking pad on far right of deck
  const dockPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.20, 0.012 * S, L.deskD * 0.42, 0.005 * S, 1, 2.4));
  const dockPad = makeMesh('desk_docking_pad', dockPadGeo, matMetal);
  dockPad.position.set(L.deskW * 0.35, L.lidThick + 0.004 * S, L.deskD * 0.48);
  lidOffset.add(dockPad);
  dockPadGeo.dispose();

  // 4. Secondary Articulated Joint: Side Diagnostic Override Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.deskW * 0.5 + 0.010 * S, L.pedTopY + L.deskH * 0.48, L.deskCenterZ], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.65 - 0.20, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.020 * S], [0.036 * S, -0.020 * S], [0.038 * S, 0.016 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const leverHub = makeMesh('override_lever_hub', leverHubGeo, matMetal);
  leverHub.rotation.z = -Math.PI / 2;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('override_lever_arm', [0.012 * S, 0, 0], [0.056 * S, 0.135 * S, 0], 0.012 * S, matMetal, { embed: 0.012 * S, radialSeg: 8, parent: leverOffset });
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.032 * S, 0.010 * S, 2, L.smooth));
  const leverGrip = markNamedPart(makeMesh('override_lever_grip', leverGripGeo, matBrass));
  leverGrip.position.set(0.062 * S, 0.142 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 5. Rear Support Neck & Recessed Telemetry Monitor Housing
  const riserBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.72, 0.16 * S, 0.18 * S, 0.020 * S, 2, L.smooth));
  const riserBlock = makeMesh('monitor_riser_base', riserBlockGeo, matTrim);
  riserBlock.position.set(0, L.pedTopY + 0.05 * S, L.monCenterZ + 0.03 * S);
  animGroup.add(riserBlock);
  riserBlockGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `monitor_neck_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.monW * 0.24), L.pedTopY + 0.02 * S, L.monCenterZ + 0.04 * S],
      [sx * (L.monW * 0.26), L.monBotY + 0.06 * S, L.monCenterZ + 0.02 * S],
      [0.036 * S, 0.030 * S],
      matMetal,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const monBezelGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.068 * S, 0.052 * S, 0.024 * S, { upAxis: '+z' });
  const monBezel = markNamedPart(makeMesh('monitor_housing', monBezelGeo, matHull));
  monBezel.position.set(0, L.monBotY + L.monH * 0.5, L.monCenterZ);
  animGroup.add(monBezel);
  monBezelGeo.dispose();

  // Backing slab inside recessed bezel + full-bleed 512x256 screen decal + protective glass pane
  const screenW = L.monW - 0.156 * S;
  const screenH = L.monH - 0.156 * S;
  const screenBackingGeo = makeRoundedBox(screenW, screenH, 0.018 * S, 0.004 * S, 1, 2.2);
  const screenBacking = markNamedPart(makeMesh('monitor_screen_panel', screenBackingGeo, matTrim));
  screenBacking.position.set(0, L.monBotY + L.monH * 0.5, L.monCenterZ + L.monD * 0.5 - 0.048 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('monitor_screen_ui', screenBacking, matScreenDecal, [screenW * 0.96, screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.99, screenH * 0.97, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassPane = makeMesh('monitor_glass_visor', glassGeo, matGlass, false);
  glassPane.position.set(0, L.monBotY + L.monH * 0.5, L.monCenterZ + L.monD * 0.5 - 0.024 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // Monitor crown canopy & top grab handle (top-down polish)
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.92, 0.042 * S, L.monD * 0.88, 0.014 * S, 2, L.smooth));
  const canopy = markNamedPart(makeMesh('monitor_top_canopy', canopyGeo, matTrim));
  canopy.position.set(0, L.monTopY + 0.012 * S, L.monCenterZ - 0.008 * S);
  animGroup.add(canopy);
  canopyGeo.dispose();

  const handleBarPts = [
    [-L.monW * 0.26, L.monTopY + 0.018 * S, L.monCenterZ - L.monD * 0.18],
    [-L.monW * 0.24, L.monTopY + 0.072 * S, L.monCenterZ - L.monD * 0.18],
    [L.monW * 0.24, L.monTopY + 0.072 * S, L.monCenterZ - L.monD * 0.18],
    [L.monW * 0.26, L.monTopY + 0.018 * S, L.monCenterZ - L.monD * 0.18]
  ];
  const grabGeo = makeTaperedTube(handleBarPts, 0.012 * S, 14, 8);
  const grabHandle = makeMesh('monitor_top_grab_handle', grabGeo, matMetal);
  animGroup.add(grabHandle);
  grabGeo.dispose();

  // Bezel status LEDs along bottom chin of monitor
  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`monitor_status_led_${i + 1}`, ledGeo, i === 0 ? matGlow : matBrass, false);
    led.position.set(L.monW * 0.26 + i * 0.036 * S, L.monBotY + 0.036 * S, L.monCenterZ + L.monD * 0.5 + 0.006 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 6. Back-3/4 Polish: Rear Heatsink Fins, Power Junction Box, Conduit Cables & Hazard Plate
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.58, L.pedH * 0.42, 0.068 * S, 0.014 * S, 2, L.smooth));
  const rearBox = markNamedPart(makeMesh('rear_power_junction', rearBoxGeo, matTrim));
  rearBox.position.set(0, L.footH + L.plinthH + L.pedH * 0.36, L.pedCenterZ - L.pedD * 0.5 - 0.020 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', rearBox, matRearPlate, [L.pedW * 0.44, L.pedH * 0.24], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.62, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.3));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`monitor_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, L.monBotY + L.monH * (0.28 + f * 0.14), L.monCenterZ - L.monD * 0.5 - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * (L.pedW * 0.22), L.footH + L.plinthH + L.pedH * 0.56, L.pedCenterZ - L.pedD * 0.46],
      [sx * (L.pedW * 0.28), L.pedTopY + 0.06 * S, L.monCenterZ - L.monD * 0.56],
      [sx * (L.monW * 0.20), L.monBotY + L.monH * 0.24, L.monCenterZ - L.monD * 0.44]
    ];
    const cGeo = makeTaperedTube(cablePts, L.rCable, 12, 8);
    const cable = makeMesh(`rear_power_cable_${sx > 0 ? 'l' : 'r'}`, cGeo, matTrim);
    animGroup.add(cable);
    cGeo.dispose();
  }

  // 7. Structure Knob Toggle: Asymmetric Side Comms Mast & Data Cartridge Bay
  if (L.hasSideModules) {
    // Left side (-X): Comms transceiver housing + antenna mast + glowing beacon tip
    const commBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.24 * S, 0.14 * S, 0.016 * S, 2, L.smooth));
    const commBox = markNamedPart(makeMesh('side_comms_module', commBoxGeo, matTrim));
    commBox.position.set(-L.monW * 0.5 - 0.032 * S, L.monBotY + L.monH * 0.54, L.monCenterZ);
    animGroup.add(commBox);
    commBoxGeo.dispose();

    const mastBotY = L.monBotY + L.monH * 0.68;
    const mastTopY = L.monTopY + 0.34 * S;
    makeStrutBetween(
      'comms_antenna_mast',
      [-L.monW * 0.5 - 0.042 * S, mastBotY, L.monCenterZ - 0.01 * S],
      [-L.monW * 0.5 - 0.048 * S, mastTopY, L.monCenterZ - 0.01 * S],
      [L.rMast, L.rMast * 0.45],
      matMetal,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const dishCollarGeo = makeLatheProfile([
      [0, -0.012 * S], [0.048 * S, -0.008 * S], [0.056 * S, 0.008 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const dishCollar = makeMesh('comms_antenna_collar', dishCollarGeo, matBrass);
    dishCollar.position.set(-L.monW * 0.5 - 0.046 * S, L.monTopY + 0.14 * S, L.monCenterZ - 0.01 * S);
    animGroup.add(dishCollar);
    dishCollarGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const beacon = markNamedPart(makeMesh('comms_antenna_beacon', beaconGeo, matGlow, false));
    beacon.position.set(-L.monW * 0.5 - 0.048 * S, mastTopY + 0.008 * S, L.monCenterZ - 0.01 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // Right side (+X): Data-cartridge reader bay + slotted glowing cartridge
    const readerGeo = makeRecessedPanel(0.11 * S, 0.22 * S, 0.15 * S, 0.022 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
    const reader = markNamedPart(makeMesh('side_data_cartridge_bay', readerGeo, matHull));
    reader.position.set(L.monW * 0.5 + 0.042 * S, L.monBotY + L.monH * 0.44, L.monCenterZ + 0.02 * S);
    animGroup.add(reader);
    readerGeo.dispose();

    const cartGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, -0.055 * S], [0.032 * S, -0.055 * S], [0.032 * S, 0.045 * S], [0.018 * S, 0.058 * S], [-0.032 * S, 0.058 * S]],
      0.064 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const cart = makeMesh('data_cartridge_pack', cartGeo, matBrass);
    cart.position.set(L.monW * 0.5 + 0.042 * S, L.monBotY + L.monH * 0.44, L.monCenterZ + 0.095 * S);
    animGroup.add(cart);
    cartGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pedTopY + L.deskH * 0.52, L.deskCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.monTopY + 0.034 * S, L.monCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [L.deskW * 0.35, L.lidThick + 0.012 * S, L.deskD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, deskTub], {
    name: 'col_console_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monBezel, canopy], {
    name: 'col_console_monitor',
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