// Asset: ratchet_socket_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'ratchet_socket_case',
  name: 'Ratchet Socket Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['garage', 'tool', 'mechanic', 'case', 'crafting', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside open socket case for nested tools',
    top_stack: 'On top of closed lid for stacked tools or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heavy_duty_orange',
      options: ['heavy_duty_orange', 'tactical_black', 'industrial_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.40,
      max: 0.70,
      step: 0.05
    },
    hasTopHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    socketDensity: {
      type: 'select',
      group: 'structure',
      default: 'standard_6',
      options: ['standard_6', 'dense_12']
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Mechanic Case',
      values: { colorway: 'heavy_duty_orange', accentColor: '', caseWidth: 0.54, hasTopHandle: true, socketDensity: 'standard_6', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 6-Socket Kit',
      values: { colorway: 'tactical_black', accentColor: '', caseWidth: 0.40, hasTopHandle: false, socketDensity: 'standard_6', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Professional 12-Socket Set',
      values: { colorway: 'industrial_teal', accentColor: '', caseWidth: 0.70, hasTopHandle: true, socketDensity: 'dense_12', openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Glow-in-the-Dark Workshop Edition',
      values: { colorway: 'tactical_black', accentColor: '#00E5FF', caseWidth: 0.54, hasTopHandle: true, socketDensity: 'dense_12', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Handle-less Industrial Slab',
      values: { colorway: 'industrial_teal', accentColor: '#FF9E2C', caseWidth: 0.60, hasTopHandle: false, socketDensity: 'standard_6', openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_mechanic_wrench',
    'heavy_duty_toolbox',
    'mechanic_work_lamp',
    'industrial_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heavy_duty_orange', 'tactical_black', 'industrial_teal'], 'heavy_duty_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.40, 0.70, 0.54);
  const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
  const socketDensity = pick(options.socketDensity, ['standard_6', 'dense_12'], 'standard_6');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasTopHandle, socketDensity, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    heavy_duty_orange: { shell: '#D35400', grip: '#2C3E50', steel: '#BDC3C7', dark: '#1A252F', glow: '#FF9E2C' },
    tactical_black:    { shell: '#1F2421', grip: '#3E4642', steel: '#95A5A6', dark: '#0E1110', glow: '#00E5FF' },
    industrial_teal:   { shell: '#16A085', grip: '#2C3E50', steel: '#ECF0F1', dark: '#11221F', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.heavy_duty_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.08 * S;
  const baseD = 0.36 * S;
  const hingeY = baseH;
  const hingeZ = -baseD * 0.5;
  const L = strictLayout({ S, baseW, baseH, baseD, hingeY, hingeZ });

  // Materials Config
  const matShell = makeMat('mat_case_shell', 'primary_surface', { color: pal.shell, roughness: 0.48, metalness: 0.04 });
  const matGrip = makeMat('mat_case_grip', 'secondary_trim', { color: pal.grip, roughness: 0.65, metalness: 0.08, microKind: 'rubber' });
  const matSteel = makeMat('mat_case_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
  const matDarkIn = makeMat('mat_case_dark_in', 'stone_mineral', { color: pal.dark, roughness: 0.84, metalness: 0.02 });
  const matGlow = makeMat('mat_case_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heavy_duty_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_grip) matByName.mat_case_grip.color.set(p.grip);
    if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
    if (matByName.mat_case_dark_in) matByName.mat_case_dark_in.color.set(p.dark);
    if (matByName.mat_case_glow) {
      matByName.mat_case_glow.color.set(gHex);
      setDayEmissive(matByName.mat_case_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_case_glow, gHex, 1.45);
    }
  });

  // Base Hull Creation
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.025 * S, L.baseH * 0.72, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner protective bumpers
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH + 0.008 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`case_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matGrip);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Foam Interior Tray
  const foamGeo = makeRoundedBox(L.baseW - 0.036 * S, 0.015 * S, L.baseD - 0.036 * S, 0.006 * S, 1, 2.5);
  const foamMesh = makeMesh('case_foam_tray', foamGeo, matGrip);
  foamMesh.position.set(0, L.baseH * 0.28, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Nested Sockets inside foam tray
  const socketLobeGeo = makeLatheProfile([[0.015 * S, 0], [0.018 * S, 0.015 * S], [0.018 * S, 0.05 * S], [0.012 * S, 0.052 * S], [0, 0.052 * S]], 10);
  const numSockets = socketDensity === 'dense_12' ? 12 : 6;
  const cols = Math.ceil(numSockets / 2);
  const spacingX = (L.baseW - 0.12 * S) / (cols > 1 ? cols - 1 : 1);
  const spacingZ = 0.08 * S;

  for (let i = 0; i < numSockets; i++) {
    const colIdx = i % cols;
    const rowIdx = Math.floor(i / cols);
    const sx = - (L.baseW - 0.12 * S) * 0.5 + colIdx * spacingX;
    const sz = - spacingZ * 0.5 + rowIdx * spacingZ;

    const socketScale = 0.72 + (i / numSockets) * 0.48; // Graduating Sizes
    const socketInstance = makeMesh(`case_socket_hex_${i + 1}`, socketLobeGeo, matSteel);
    socketInstance.scale.set(socketScale, socketScale, socketScale);
    socketInstance.position.set(sx, L.baseH * 0.32 + 0.01 * S, sz);
    animGroup.add(socketInstance);
  }
  socketLobeGeo.dispose();

  // Decal Brand Graphic on Inner Base Lip
  const matBrandDecal = makeCanvasDecal('mat_case_brand_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1A252F';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FF9E2C';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('POLY-3D DRIVER', 16, h * 0.5 + 8, w - 32);
  }, { width: 256, height: 64, roughness: 0.50, metalness: 0.10 });
  mountSurfaceDecal('case_front_brand', baseMesh, matBrandDecal, [0.18 * S, 0.045 * S], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // HINGED LID REGION
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Vaulted/recessed hollow Lid
  const lidW = L.baseW;
  const lidH = 0.06 * S;
  const lidD = L.baseD;
  const lidBoxGeo = makeRecessedPanel(lidW, lidH, lidD, 0.024 * S, lidH * 0.72, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid_hull', lidBoxGeo, matShell));
  lidMesh.position.set(0, lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidBoxGeo.dispose();

  // Heavy Duty Latches (Toggle locks)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.028 * S, 0.015 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`case_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel);
    latch.position.set(sx * (L.baseW * 0.32), lidH * 0.45, L.baseD + 0.006 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Top Handle (If checked)
  if (hasTopHandle) {
    const handleBarGeo = makeRoundedBox(0.16 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.5);
    const handleBar = makeMesh('case_top_handle', handleBarGeo, matGrip);
    handleBar.position.set(0, lidH + 0.022 * S, L.baseD * 0.5);
    lidOffset.add(handleBar);
    handleBarGeo.dispose();

    makeStrutBetween('case_handle_strut_l', [-0.07 * S, lidH, L.baseD * 0.5], [-0.07 * S, lidH + 0.02 * S, L.baseD * 0.5], 0.009 * S, matSteel, { parent: lidOffset });
    makeStrutBetween('case_handle_strut_r', [0.07 * S, lidH, L.baseD * 0.5], [0.07 * S, lidH + 0.02 * S, L.baseD * 0.5], 0.009 * S, matSteel, { parent: lidOffset });
  }

  // Neon Ambient Light Tube for Night/State Mode
  const neonTubeGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.006 * S, 0.006 * S, 0.003 * S, 1, 2.5);
  const neonTube = makeMesh('case_ambient_neon', neonTubeGeo, matGlow, false);
  neonTube.position.set(0, L.baseH * 0.36 + 0.008 * S, -L.baseD * 0.42);
  animGroup.add(neonTube);
  neonTubeGeo.dispose();

  // Interactive Sockets
  addSocket('interior_socket', animGroup, [0, L.baseH * 0.5, 0], [0, 0, 0], { accepts: ['tool', 'pickup'] });
  addSocket('top_stack', lidOffset, [0, lidH + (hasTopHandle ? 0.045 * S : 0.005 * S), L.baseD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  // Analytical Collider
  addAutoCollider(animGroup, { name: 'col_socket_case', type: 'box', parentNode: animGroup, layer: 'prop' });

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