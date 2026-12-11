// Asset: alien_glyph_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism (lid_pivot + core_pivot)
// Zero-dependency modular recipe compiled via scripts/pack.mjs

export const meta = {
  id: 'alien_glyph_console',
  name: 'Alien Glyph Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_container', 'emissive_glyphs', 'customizable_colorway'],
  sceneTags: ['alien', 'glyph', 'console', 'trigger', 'terminal', 'sci_fi', 'monolith', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed glyph chamber slot for alien data cores or activation relics',
    top_stack: 'Top crest of the hinged glyph shroud for status beacons or small props',
    slot_1: 'Left auxiliary port for alien energy cells or ritual keys',
    slot_2: 'Right auxiliary port for alien energy cells or ritual keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_jade',
      options: ['obsidian_jade', 'alabaster_gold', 'crimson_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.22,
      step: 0.06
    },
    hasSidePylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Jade Console',
      values: { colorway: 'obsidian_jade', accentColor: '', consoleWidth: 0.94, hasSidePylons: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Alabaster Terminal',
      values: { colorway: 'alabaster_gold', accentColor: '', consoleWidth: 0.74, hasSidePylons: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Monolith',
      values: { colorway: 'crimson_void', accentColor: '', consoleWidth: 1.22, hasSidePylons: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Glyph',
      values: { colorway: 'obsidian_jade', accentColor: '#00E5FF', consoleWidth: 0.96, hasSidePylons: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solo Pedestal',
      values: { colorway: 'alabaster_gold', accentColor: '#FF9E2C', consoleWidth: 1.10, hasSidePylons: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_data_crystal',
    'xeno_warp_archway',
    'alien_floor_pressure_plate',
    'bioluminescent_obelisk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_jade', 'alabaster_gold', 'crimson_void'], 'obsidian_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.74, 1.22, 0.94);
  const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasSidePylons, openAmount, nightMode, scale: scaleVal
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
    obsidian_jade: {
      basalt: '#2B303A',
      shell: '#424B59',
      alloy: '#B89B5E',
      darkTrim: '#232830',
      glow: '#00E5B8',
      screenBg: '#091B1E'
    },
    alabaster_gold: {
      basalt: '#C9C2B4',
      shell: '#E4DFD3',
      alloy: '#D4A24C',
      darkTrim: '#4A463F',
      glow: '#00E5FF',
      screenBg: '#0C1E2B'
    },
    crimson_void: {
      basalt: '#2C222A',
      shell: '#473340',
      alloy: '#C98A5B',
      darkTrim: '#1F171D',
      glow: '#FF3B6B',
      screenBg: '#210A15'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = consoleWidth * S;
  const deckD = 0.62 * S;
  const deckH = 0.24 * S;
  const plinthH = 0.14 * S;
  const pedH = 0.68 * S;
  const pedW = deckW * 0.64;
  const pedD = deckD * 0.66;
  const deckY = plinthH + pedH;
  const deckTopY = deckY + deckH;
  const lidH = 0.11 * S;
  const archH = 0.10 * S;
  const lidHingeY = deckTopY;
  const lidHingeZ = -deckD * 0.5;
  const pylonX = deckW * 0.5 + 0.14 * S;
  const pylonH = deckY + 0.14 * S;
  const recessDepth = deckH * 0.68;
  const recessFloorY = deckTopY - recessDepth;
  const L = strictLayout({
    S, deckW, deckD, deckH, plinthH, pedH, pedW, pedD,
    deckY, deckTopY, lidH, archH, lidHingeY, lidHingeZ,
    pylonX, pylonH, recessDepth, recessFloorY, hasSidePylons
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

  const matBasalt = makeMat('mat_console_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matShell = makeMat('mat_console_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.48, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matAlloy = makeMat('mat_console_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkTrim = makeMat('mat_console_dark', 'secondary_trim', {
    color: pal.darkTrim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matCrystal = makeMat('mat_console_crystal', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });

  const matGlyphScreen = makeCanvasDecal('mat_glyph_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2;
    ctx2d.globalAlpha = 0.45;
    for (let gx = 48; gx < w - 32; gx += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 16);
      ctx2d.lineTo(gx, h - 16);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;
    const cx = w * 0.5;
    const cy = h * 0.48;
    for (const r of [76, 54, 30]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
      ctx2d.lineTo(cx + Math.cos(a) * 72, cy + Math.sin(a) * 72);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    for (let side = -1; side <= 1; side += 2) {
      const bx = cx + side * 155;
      for (let row = 0; row < 4; row++) {
        ctx2d.fillRect(bx - 32, 46 + row * 34, 48 + (row % 2) * 18, 12);
      }
    }
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('XENO-GLYPH // LINK READY', cx, h - 24, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.10, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matFrontSigil = makeCanvasDecal('mat_front_sigil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.alloy;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.30, metalness: 0.25,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_basalt) matByName.mat_console_basalt.color.set(p.basalt);
    if (matByName.mat_console_shell) matByName.mat_console_shell.color.set(p.shell);
    if (matByName.mat_console_alloy) matByName.mat_console_alloy.color.set(p.alloy);
    if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.darkTrim);
    if (matByName.mat_console_crystal) {
      matByName.mat_console_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_console_crystal, gHex, 0.28);
      setNightEmissive(matByName.mat_console_crystal, gHex, 1.45);
    }
    if (matByName.mat_glyph_screen) {
      setDayEmissive(matByName.mat_glyph_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_glyph_screen, gHex, 1.15);
    }
    if (matByName.mat_front_sigil) {
      setDayEmissive(matByName.mat_front_sigil, gHex, 0.16);
      setNightEmissive(matByName.mat_front_sigil, gHex, 0.95);
    }
  });

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.96, L.plinthH * 0.58, L.deckD * 1.04, 0.022 * S, 2, smoothVal, 0.93));
  const plinthLow = markNamedPart(makeMesh('console_plinth_base', plinthLowGeo, matBasalt));
  plinthLow.position.set(0, L.plinthH * 0.29, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.80, L.plinthH * 0.48, L.deckD * 0.86, 0.018 * S, 2, smoothVal, 0.92));
  const plinthTop = makeMesh('console_plinth_tier', plinthTopGeo, matDarkTrim);
  plinthTop.position.set(0, L.plinthH * 0.78, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.72, 0.12 * S, 0.014 * S, 2, 2.5, 0.85));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`console_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawFootGeo, matAlloy);
      claw.position.set(sx * (L.deckW * 0.44), L.plinthH * 0.36, sz * (L.deckD * 0.48));
      animGroup.add(claw);
    }
  }
  clawFootGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.02 * S, L.pedD, 0.028 * S, 2, smoothVal, 0.88));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matBasalt));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 1.04, 0.055 * S, L.pedD * 1.04, 0.012 * S, 2, 2.5));
  const collarMesh = makeMesh('console_pedestal_collar', collarGeo, matAlloy);
  collarMesh.position.set(0, L.deckY - 0.028 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const frontBayGeo = makeRecessedPanel(L.pedW * 0.42, L.pedH * 0.62, 0.052 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('console_front_core_bay', frontBayGeo, matDarkTrim));
  frontBay.position.set(0, L.plinthH + L.pedH * 0.50, L.pedD * 0.5 + 0.014 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const conduitCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.052 * S, L.pedH * 0.42, 0.026 * S, 0.008 * S, 1, 2.2)));
  const conduitCrystal = makeMesh('console_front_conduit_crystal', conduitCrystalGeo, matCrystal, false);
  conduitCrystal.position.set(0, L.plinthH + L.pedH * 0.50, L.pedD * 0.5 + 0.024 * S);
  animGroup.add(conduitCrystal);
  conduitCrystalGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.68, 0.036 * S, 0.058 * S, 0.008 * S, 1, 2.6));
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`console_rear_fin_${fi + 1}`, finGeo, matDarkTrim);
    fin.position.set(0, L.plinthH + L.pedH * (0.28 + fi * 0.20), -L.pedD * 0.5 - 0.016 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.018 * S], [0.044 * S, 0.045 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const rearPort = makeMesh('console_rear_power_port', portGeo, matAlloy);
  rearPort.rotation.x = -Math.PI / 2;
  rearPort.position.set(0, L.plinthH + L.pedH * 0.14, -L.pedD * 0.5 + 0.008 * S);
  animGroup.add(rearPort);
  portGeo.dispose();

  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube([
      [sx * (L.pedW * 0.36), L.plinthH + 0.06 * S, -L.pedD * 0.42],
      [sx * (L.pedW * 0.46), L.plinthH + L.pedH * 0.48, -L.pedD * 0.58],
      [sx * (L.deckW * 0.34), L.deckY + 0.05 * S, -L.deckD * 0.38]
    ], 0.019 * S, 12, 8);
    const cable = makeMesh(`console_rear_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matDarkTrim);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.058 * S, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('console_deck_basin', deckGeo, matShell));
  deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const screenSlabGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.022 * S, L.deckD - 0.20 * S, 0.006 * S, 1, 2.8);
  const screenSlab = makeMesh('console_screen_slab', screenSlabGeo, matDarkTrim);
  screenSlab.position.set(0, L.recessFloorY + 0.010 * S, -0.02 * S);
  animGroup.add(screenSlab);
  screenSlabGeo.dispose();

  mountSurfaceDecal('console_glyph_display', screenSlab, matGlyphScreen, [L.deckW - 0.16 * S, L.deckD - 0.22 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(L.deckW - 0.15 * S, 0.008 * S, L.deckD - 0.21 * S, 0.003 * S, 1, 2.8);
  const lensMesh = makeMesh('console_screen_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.recessFloorY + 0.032 * S, -0.02 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.024 * S], [0.036 * S, -0.024 * S], [0.026 * S, 0.024 * S], [-0.026 * S, 0.024 * S]],
    0.022 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const keySpan = L.deckW - 0.24 * S;
  for (let ki = 0; ki < 5; ki++) {
    const kx = -keySpan * 0.5 + (ki / 4) * keySpan;
    const kz = L.deckD * 0.5 - 0.105 * S;
    const keyMesh = makeMesh(`console_glyph_key_${ki + 1}`, keyGeo, matDarkTrim);
    keyMesh.position.set(kx, L.recessFloorY + 0.012 * S, kz);
    animGroup.add(keyMesh);

    const pipMesh = makeMesh(`console_key_pip_${ki + 1}`, pipGeo, matCrystal, false);
    pipMesh.position.set(kx, L.recessFloorY + 0.026 * S, kz);
    animGroup.add(pipMesh);
  }
  keyGeo.dispose();
  pipGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deckH + 0.016 * S, 0.068 * S, 0.012 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`console_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matAlloy);
      bumper.position.set(sx * (L.deckW * 0.5 - 0.020 * S), L.deckY + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`console_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matAlloy);
      rivet.position.set(sx * (L.deckW * 0.5 - 0.018 * S), L.deckTopY - 0.036 * S, sz * (L.deckD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  mountSurfaceDecal('console_front_sigil', deckMesh, matFrontSigil, [0.22 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recessFloorY + 0.11 * S, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('console_holo_crystal', coreCrystalGeo, matCrystal, false));
  coreCrystal.scale.set(0.85, 1.32, 0.85);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.088 * S, 0.009 * S, 8, 20);
  const coreRing = makeMesh('console_holo_ring', coreRingGeo, matAlloy, false);
  coreRing.rotation.x = Math.PI * 0.42;
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.deckW, L.deckW * 0.94, L.lidH, L.deckD, L.deckD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('console_shroud_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.deckD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.064 * S, 0.060 * S, L.lidH + 0.016 * S, L.deckD + 0.022 * S, L.deckD * 0.96 + 0.022 * S, L.archH + 0.014 * S, {
    hollow: true, wallThickness: 0.024 * S
  }));
  for (const [bIdx, bx] of [[1, -L.deckW * 0.28], [2, L.deckW * 0.28]]) {
    const band = makeMesh(`console_lid_rib_${bIdx}`, ribBandGeo, matAlloy);
    band.position.set(bx, L.lidH * 0.5, L.deckD * 0.5);
    lidOffset.add(band);
  }
  ribBandGeo.dispose();

  const crestBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.36, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.5));
  const crestBar = makeMesh('console_lid_crest_frame', crestBarGeo, matDarkTrim);
  crestBar.position.set(0, L.lidH + L.archH - 0.006 * S, L.deckD * 0.5);
  lidOffset.add(crestBar);
  crestBarGeo.dispose();

  const crestStripGeo = makeRoundedBox(L.deckW * 0.26, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.2);
  const crestStrip = makeMesh('console_lid_crest_glow', crestStripGeo, matCrystal, false);
  crestStrip.position.set(0, L.lidH + L.archH + 0.009 * S, L.deckD * 0.5);
  lidOffset.add(crestStrip);
  crestStripGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`console_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matAlloy);
    knuckle.position.set(sx * (L.deckW * 0.30), 0, -0.008 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.042 * S], [0.058 * S, 0.042 * S], [0.042 * S, -0.052 * S], [0, -0.078 * S], [-0.042 * S, -0.052 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('console_lid_clasp', latchGeo, matAlloy));
  latchMesh.position.set(0, 0.018 * S, L.deckD + 0.010 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const latchGem = makeMesh('console_clasp_gem', latchGemGeo, matCrystal, false);
  latchGem.position.set(0, 0.008 * S, L.deckD + 0.028 * S);
  lidOffset.add(latchGem);
  latchGemGeo.dispose();

  if (L.hasSidePylons) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH * 0.82, 0.22 * S, 0.016 * S, 2, 2.4, 0.88));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.pylonH - L.plinthH * 0.65, 0.16 * S, 0.018 * S, 2, smoothVal, 0.72));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.046 * S, 0.14 * S, 0.010 * S, 2, 2.5));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pBase = makeMesh(`console_pylon_base_${tag}`, pylonBaseGeo, matDarkTrim);
      pBase.position.set(sx * L.pylonX, L.plinthH * 0.41, 0);
      animGroup.add(pBase);

      const pShaft = markNamedPart(makeMesh(`console_pylon_shaft_${tag}`, pylonShaftGeo, matBasalt));
      pShaft.position.set(sx * L.pylonX, L.plinthH * 0.65 + (L.pylonH - L.plinthH * 0.65) * 0.5, 0);
      animGroup.add(pShaft);

      const pCap = makeMesh(`console_pylon_cap_${tag}`, pylonCapGeo, matAlloy);
      pCap.position.set(sx * L.pylonX, L.pylonH + 0.012 * S, 0);
      animGroup.add(pCap);

      const pGem = makeMesh(`console_pylon_crystal_${tag}`, pylonGemGeo, matCrystal, false);
      pGem.scale.set(0.82, 1.48, 0.82);
      pGem.position.set(sx * L.pylonX, L.pylonH + 0.072 * S, 0);
      animGroup.add(pGem);

      makeStrutBetween(
        `console_pylon_strut_low_${tag}`,
        [sx * (L.pedW * 0.44), L.plinthH + L.pedH * 0.26, 0],
        [sx * (L.pylonX - 0.04 * S), L.plinthH + L.pedH * 0.22, 0],
        0.022 * S, matAlloy, { embed: 0.025 * S, parent: animGroup }
      );
      makeStrutBetween(
        `console_pylon_strut_high_${tag}`,
        [sx * (L.deckW * 0.44), L.deckY + L.deckH * 0.42, 0],
        [sx * (L.pylonX - 0.03 * S), L.pylonH - 0.10 * S, 0],
        0.020 * S, matDarkTrim, { embed: 0.025 * S, parent: animGroup }
      );
    }

    pylonBaseGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCapGeo.dispose();
    pylonGemGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.06 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018 * S, L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const sideSlotX = L.hasSidePylons ? L.pylonX : (L.deckW * 0.5 + 0.02 * S);
  const sideSlotY = L.hasSidePylons ? (L.pylonH + 0.14 * S) : (L.deckY + L.deckH * 0.55);
  addSocket('slot_1', animGroup, [sideSlotX, sideSlotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-sideSlotX, sideSlotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_alien_glyph_console',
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