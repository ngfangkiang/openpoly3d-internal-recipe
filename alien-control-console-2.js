// Asset: alien_control_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alien_control_console',
  name: 'Alien Control Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_lever', 'holo_display', 'customizable_colorway'],
  sceneTags: ['alien', 'scifi', 'console', 'terminal', 'control', 'trigger', 'hologram', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center holographic emitter basin for alien data cores or energy orbs',
    top_stack: 'Upper display hood crown for mounting compact beacons or status relays',
    slot_1: 'Left auxiliary data-crystal dock on the side shoulder',
    slot_2: 'Right auxiliary data-crystal dock on the side shoulder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenotech_violet',
      options: ['xenotech_violet', 'biolum_jade', 'obsidian_crimson']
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
    hasHoloArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverActivated: {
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
      label: 'Xenotech Command Console',
      values: { colorway: 'xenotech_violet', accentColor: '', consoleWidth: 0.96, hasHoloArch: true, leverActivated: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Outpost Terminal',
      values: { colorway: 'biolum_jade', accentColor: '', consoleWidth: 0.78, hasHoloArch: false, leverActivated: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mothership Nexus',
      values: { colorway: 'obsidian_crimson', accentColor: '', consoleWidth: 1.22, hasHoloArch: true, leverActivated: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Overcharged Night Relay',
      values: { colorway: 'xenotech_violet', accentColor: '#00E5FF', consoleWidth: 1.00, hasHoloArch: true, leverActivated: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low-Profile Recon Deck',
      values: { colorway: 'biolum_jade', accentColor: '#FF9E2C', consoleWidth: 1.12, hasHoloArch: false, leverActivated: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alien_data_crystal',
    'xenotech_energy_pylon',
    'alien_security_gate',
    'bio_plasma_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenotech_violet', 'biolum_jade', 'obsidian_crimson'], 'xenotech_violet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.78, 1.22, 0.96);
  const hasHoloArch = options.hasHoloArch !== undefined ? Boolean(options.hasHoloArch) : true;
  const leverActivated = clamp(options.leverActivated, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasHoloArch, leverActivated, nightMode, scale: scaleVal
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
    xenotech_violet:  { hull: '#463C66', frame: '#262336', alloy: '#9CA6C2', glass: '#8FD3F4', core: '#00E5FF', screenBg: '#101828' },
    biolum_jade:      { hull: '#2E544E', frame: '#1C2E2B', alloy: '#B0C4B8', glass: '#A8F0D8', core: '#38F5A0', screenBg: '#0E201C' },
    obsidian_crimson: { hull: '#3B3642', frame: '#1E1B24', alloy: '#B8A89A', glass: '#F4A6B8', core: '#FF3B6B', screenBg: '#221018' }
  };
  const pal = PALETTES[colorway] || PALETTES.xenotech_violet;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const deckW = consoleWidth * S;
  const deckD = 0.62 * S;
  const deckH = 0.18 * S;
  const plinthW = deckW * 0.90;
  const plinthH = 0.11 * S;
  const plinthD = 0.64 * S;
  const pedW = deckW * 0.62;
  const pedH = 0.76 * S;
  const pedD = 0.44 * S;
  const deckY = plinthH + pedH;
  const lidW = deckW * 0.66;
  const lidD = deckD * 0.56;
  const lidH = 0.055 * S;
  const lidHingeY = deckY + deckH * 0.5 + 0.015 * S;
  const lidHingeZ = -deckD * 0.34;
  const archSpanX = Math.max(deckW * 0.5 - 0.04 * S, lidW * 0.5 + 0.08 * S);
  const archTopY = deckY + deckH * 0.5 + 0.56 * S;
  const rCore = 0.075 * S;
  const rDial = 0.078 * S;
  const rOrb = 0.036 * S;
  const rStud = 0.012 * S;
  const rConduit = 0.024 * S;

  const L = strictLayout({
    S, deckW, deckD, deckH, plinthW, plinthH, plinthD, pedW, pedH, pedD,
    deckY, lidW, lidD, lidH, lidHingeY, lidHingeZ, archSpanX, archTopY,
    rCore, rDial, rOrb, rStud, rConduit, hasHoloArch: hasHoloArch ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matHull = makeMat('mat_console_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_console_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.78, metalness: 0.08,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matAlloy = makeMat('mat_console_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_console_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w - 32; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 48; gy < h - 24; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.52, 54, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.52, 30, 0.4, Math.PI * 1.65);
    ctx2d.stroke();

    ctx2d.fillStyle = coreHex;
    for (let bi = 0; bi < 5; bi++) {
      const barH = 28 + ((bi * 37) % 72);
      ctx2d.fillRect(w * 0.54 + bi * 34, h * 0.78 - barH, 22, barH);
    }

    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('XENO-OS // LINK', 28, 50, w - 56);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = coreHex;
    ctx2d.fillText('SECTOR 09-A', w * 0.54, 92, w * 0.40);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_console_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#121824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.40, cy + Math.sin(ang) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.lineTo(cx + w * 0.06, cy + h * 0.08);
    ctx2d.lineTo(cx - w * 0.06, cy + h * 0.08);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenotech_violet;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_console_hull) matByName.mat_console_hull.color.set(p.hull);
    if (matByName.mat_console_frame) matByName.mat_console_frame.color.set(p.frame);
    if (matByName.mat_console_alloy) matByName.mat_console_alloy.color.set(p.alloy);
    if (matByName.mat_console_glass) matByName.mat_console_glass.color.set(p.glass);
    if (matByName.mat_console_core) {
      matByName.mat_console_core.color.set(cHex);
      setDayEmissive(matByName.mat_console_core, cHex, 0.35);
      setNightEmissive(matByName.mat_console_core, cHex, 1.45);
    }
    if (matByName.mat_console_screen_decal) {
      setDayEmissive(matByName.mat_console_screen_decal, cHex, 0.32);
      setNightEmissive(matByName.mat_console_screen_decal, cHex, 1.15);
    }
    if (matByName.mat_console_dial_decal) {
      setDayEmissive(matByName.mat_console_dial_decal, cHex, 0.24);
      setNightEmissive(matByName.mat_console_dial_decal, cHex, 0.95);
    }
  });

  // 1. Primary Plinth & Stabilizer Claws (Floor Contact y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.88 }));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const clawPts = [
    [-0.045 * S, 0], [0.045 * S, 0], [0.032 * S, 0.085 * S], [-0.032 * S, 0.085 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.14 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`console_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matAlloy);
      claw.position.set(sx * (L.plinthW * 0.44), 0.042 * S, sz * (L.plinthD * 0.44));
      claw.rotation.y = Math.atan2(sx, sz);
      animGroup.add(claw);
    }
  }
  clawGeo.dispose();

  // 2. Sculpted Tapered Pedestal Column & Side Carapace Ribs
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.036 * S, { segments: 2, smoothness: smooth, taper: 0.86 }));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.015 * S, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontVentGeo = makeRecessedPanel(L.pedW * 0.56, L.pedH * 0.48, 0.055 * S, 0.028 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const frontVent = markNamedPart(makeMesh('console_front_bay', frontVentGeo, matFrame));
  frontVent.position.set(0, L.plinthH + L.pedH * 0.48, L.pedD * 0.47 - 0.015 * S);
  animGroup.add(frontVent);
  frontVentGeo.dispose();

  const coreBarGeo = makeRoundedBox(L.pedW * 0.34, 0.024 * S, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.3 });
  for (let i = 0; i < 3; i++) {
    const bar = makeMesh(`console_front_glyph_${i + 1}`, coreBarGeo, matCore, false);
    bar.position.set(0, L.plinthH + L.pedH * (0.34 + i * 0.14), L.pedD * 0.48);
    animGroup.add(bar);
  }
  coreBarGeo.dispose();

  const ribPts = [
    [0, -L.pedH * 0.40], [0.085 * S, -L.pedH * 0.28], [0.105 * S, L.pedH * 0.18], [0.055 * S, L.pedH * 0.42], [0, L.pedH * 0.42]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.048 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`console_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matAlloy);
    rib.position.set(sx * (L.pedW * 0.46), L.plinthH + L.pedH * 0.50, -0.02 * S);
    if (sx < 0) rib.rotation.y = Math.PI;
    animGroup.add(rib);

    const dockGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.025 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const dock = makeMesh(`console_crystal_dock_${sx > 0 ? 'l' : 'r'}`, dockGeo, matFrame);
    dock.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    dock.position.set(sx * (L.pedW * 0.48 + 0.042 * S), L.plinthH + L.pedH * 0.62, 0.04 * S);
    animGroup.add(dock);
    dockGeo.dispose();
  }
  ribGeo.dispose();

  // 3. Back-3/4 Polish: Rear Reactor Hatch, Power Canister & Curved Plasma Conduits
  const rearHatchGeo = makeRecessedPanel(L.pedW * 0.64, L.pedH * 0.58, 0.065 * S, 0.030 * S, 0.038 * S, 0.010 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('console_rear_hatch', rearHatchGeo, matFrame));
  rearHatch.position.set(0, L.plinthH + L.pedH * 0.50, -L.pedD * 0.5 - 0.012 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, -0.14 * S], [0.055 * S, -0.14 * S], [0.068 * S, -0.11 * S], [0.068 * S, 0.11 * S], [0.052 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  const canister = markNamedPart(makeMesh('console_rear_cell', canisterGeo, matAlloy));
  canister.position.set(0, L.plinthH + L.pedH * 0.50, -L.pedD * 0.5 - 0.038 * S);
  animGroup.add(canister);
  canisterGeo.dispose();

  const cellBandGeo = new THREE.TorusGeometry(0.070 * S, 0.011 * S, 8, 16);
  const cellBand = makeMesh('console_rear_cell_glow', cellBandGeo, matCore, false);
  cellBand.rotation.x = Math.PI * 0.5;
  cellBand.position.set(0, L.plinthH + L.pedH * 0.50, -L.pedD * 0.5 - 0.038 * S);
  animGroup.add(cellBand);
  cellBandGeo.dispose();

  for (const sx of [-1, 1]) {
    const tubePts = [
      [sx * (L.pedW * 0.34), L.plinthH + 0.06 * S, -L.pedD * 0.42],
      [sx * (L.pedW * 0.46), L.plinthH + L.pedH * 0.38, -L.pedD * 0.62],
      [sx * (L.deckW * 0.34), L.deckY - 0.03 * S, -L.deckD * 0.36]
    ];
    const conduitGeo = makeTaperedTube(tubePts, [L.rConduit, L.rConduit * 0.92, L.rConduit], 14, 10, { profile: 'round' });
    const conduit = makeMesh(`console_rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matFrame);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 4. Upper Control Deck, Recessed Screen Bay & Tactile Controls
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, { segments: 2, smoothness: smooth, taper: 1.06 }));
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matHull));
  deckMesh.position.set(0, L.deckY, 0.02 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const trimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.028 * S, 0.036 * S, L.deckD + 0.028 * S, 0.016 * S, { segments: 2, smoothness: 2.3 }));
  const trimCollar = makeMesh('console_deck_collar', trimCollarGeo, matAlloy);
  trimCollar.position.set(0, L.deckY - L.deckH * 0.24, 0.02 * S);
  animGroup.add(trimCollar);
  trimCollarGeo.dispose();

  const screenBezelW = L.deckW * 0.50;
  const screenBezelD = L.deckD * 0.46;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, 0.048 * S, screenBezelD, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' });
  const screenBezel = markNamedPart(makeMesh('console_screen_bezel', screenBezelGeo, matFrame));
  screenBezel.position.set(-L.deckW * 0.05, L.deckY + L.deckH * 0.5 + 0.016 * S, -0.02 * S);
  screenBezel.rotation.x = 0.24;
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenSlabGeo = makeRoundedBox(screenBezelW - 0.056 * S, 0.012 * S, screenBezelD - 0.056 * S, 0.004 * S, { segments: 1, smoothness: 2.0 });
  const screenSlab = makeMesh('console_screen_slab', screenSlabGeo, matFrame);
  screenSlab.position.set(0, 0.002 * S, 0);
  screenBezel.add(screenSlab);
  screenSlabGeo.dispose();

  mountSurfaceDecal('console_screen_decal', screenSlab, matScreenDecal, [screenBezelW - 0.068 * S, screenBezelD - 0.068 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: screenBezel
  });

  const screenGlassGeo = makeRoundedBox(screenBezelW - 0.052 * S, 0.008 * S, screenBezelD - 0.052 * S, 0.003 * S, { segments: 1, smoothness: 2.0 });
  const screenGlass = makeMesh('console_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, 0.020 * S, 0);
  screenBezel.add(screenGlass);
  screenGlassGeo.dispose();

  // Left circular alien radar dial (clipCircle + shape: 'circle')
  const dialBaseGeo = makeLatheProfile([[0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.06, 0.028 * S], [0, 0.028 * S]], 16);
  const dialBase = markNamedPart(makeMesh('console_dial_housing', dialBaseGeo, matAlloy));
  dialBase.position.set(-L.deckW * 0.37, L.deckY + L.deckH * 0.5 - 0.004 * S, 0.08 * S);
  dialBase.rotation.x = 0.16;
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  mountSurfaceDecal('console_dial_face', dialBase, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dialBase
  });

  // Front membrane touch-crystals
  const keyGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let ki = 0; ki < 4; ki++) {
    const kx = (-0.20 + ki * 0.10) * L.deckW;
    const keyMesh = makeMesh(`console_touch_key_${ki + 1}`, keyGeo, ki === 0 ? matCore : matAlloy, false);
    keyMesh.scale.set(1.3, 0.55, 0.9);
    keyMesh.position.set(kx, L.deckY + L.deckH * 0.5 + 0.006 * S, L.deckD * 0.34);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Chunky 1.5x alien hex rivets on deck corners
  const studGeo = new THREE.CylinderGeometry(L.rStud, L.rStud * 1.15, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`console_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matAlloy);
      stud.position.set(sx * (L.deckW * 0.44), L.deckY + L.deckH * 0.5 + 0.004 * S, 0.02 * S + sz * (L.deckD * 0.42));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // 5. Hinged Control Lever (Right Deck Affordance)
  const leverSlotGeo = makeRecessedPanel(0.095 * S, 0.036 * S, 0.22 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
  const leverSlot = markNamedPart(makeMesh('console_lever_slot', leverSlotGeo, matFrame));
  leverSlot.position.set(L.deckW * 0.33, L.deckY + L.deckH * 0.5 + 0.004 * S, 0.06 * S);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.deckW * 0.33, L.deckY + L.deckH * 0.5 + 0.005 * S, 0.06 * S], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: leverActivated
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.42 + leverActivated * 0.84, 0, 0] });

  const stalkPts = [[0, -0.01 * S, 0], [0, 0.10 * S, -0.015 * S], [0, 0.20 * S, 0.015 * S]];
  const stalkGeo = makeTaperedTube(stalkPts, [0.016 * S, 0.013 * S, 0.015 * S], 10, 8);
  const leverStalk = markNamedPart(makeMesh('console_lever_stalk', stalkGeo, matAlloy));
  leverOffset.add(leverStalk);
  stalkGeo.dispose();

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
  const leverOrb = markNamedPart(makeMesh('console_lever_orb', orbGeo, matCore, false));
  leverOrb.position.set(0, 0.215 * S, 0.015 * S);
  leverOffset.add(leverOrb);
  orbGeo.dispose();

  // 6. Hinged Protective Display Hood (lid_pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: leverActivated
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-leverActivated * 1.15, 0, 0] });

  const hoodFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const hoodFrame = markNamedPart(makeMesh('console_hood_frame', hoodFrameGeo, matAlloy));
  hoodFrame.position.set(0, L.lidH * 0.5 + 0.015 * S, L.lidD * 0.48);
  lidOffset.add(hoodFrame);
  hoodFrameGeo.dispose();

  const hoodVisorGeo = makeRoundedBox(L.lidW * 0.78, 0.018 * S, L.lidD * 0.72, 0.008 * S, { segments: 2, smoothness: 2.2 });
  const hoodVisor = makeMesh('console_hood_visor', hoodVisorGeo, matGlass, false);
  hoodVisor.position.set(0, L.lidH + 0.016 * S, L.lidD * 0.48);
  lidOffset.add(hoodVisor);
  hoodVisorGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.08 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`console_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matFrame);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.34), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 7. Conditional Holo-Projector Arch & Levitating Energy Core (Structure Knob)
  let archGroup = null;
  if (hasHoloArch) {
    archGroup = animGroup;
    for (const sx of [-1, 1]) {
      const pylonPts = [
        [sx * L.archSpanX, L.deckY, -0.06 * S],
        [sx * (L.archSpanX + 0.06 * S), L.deckY + 0.26 * S, -0.10 * S],
        [sx * (L.archSpanX * 0.68), L.archTopY - 0.05 * S, -0.06 * S],
        [sx * (L.archSpanX * 0.28), L.archTopY, -0.04 * S]
      ];
      const pylonGeo = makeTaperedTube(pylonPts, [0.042 * S, 0.036 * S, 0.028 * S, 0.022 * S], 16, 10, { profile: 'd_trim', aspect: 1.25 });
      const pylon = markNamedPart(makeMesh(`console_arch_pylon_${sx > 0 ? 'l' : 'r'}`, pylonGeo, matHull));
      animGroup.add(pylon);
      pylonGeo.dispose();

      makeStrutBetween(
        `console_arch_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.archSpanX * 0.92), L.deckY + 0.06 * S, -0.04 * S],
        [sx * (L.archSpanX + 0.04 * S), L.deckY + 0.22 * S, -0.09 * S],
        [0.016 * S, 0.014 * S],
        matAlloy,
        { embed: 0.018 * S, parent: animGroup }
      );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archTopY - 0.14 * S, -0.04 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const crystal = markNamedPart(makeMesh('console_holo_crystal', crystalGeo, matCore, false));
    crystal.scale.set(0.75, 1.45, 0.75);
    crystal.userData.allowFloat = true;
    corePivot.add(crystal);
    crystalGeo.dispose();

    const holoRingGeo = new THREE.TorusGeometry(L.rCore * 1.75, 0.010 * S, 8, 24);
    const holoRing = markNamedPart(makeMesh('console_holo_ring', holoRingGeo, matCore, false));
    holoRing.rotation.set(Math.PI * 0.36, 0.22, 0.18);
    holoRing.userData.allowFloat = true;
    corePivot.add(holoRing);
    holoRingGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckY + L.deckH * 0.5 + 0.12 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.025 * S, L.lidD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pedW * 0.48 + 0.085 * S, L.plinthH + L.pedH * 0.62, 0.04 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-(L.pedW * 0.48 + 0.085 * S), L.plinthH + L.pedH * 0.62, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh], {
    name: 'col_console_body',
    type: 'box',
    parentNode: animGroup,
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