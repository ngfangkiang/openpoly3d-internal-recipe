// Asset: alien_command_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alien command console with hollow hinged canopy shroud, tactile activation lever,
// recessed xenoglyph display deck, rotating energy core, and optional twin-pylon holographic emitter array.

export const meta = {
  id: 'alien_command_console',
  name: 'Alien Command Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.74,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_trigger',
    'hinged_control_cover',
    'holographic_emitter',
    'customizable_colorway'
  ],
  sceneTags: ['alien', 'scifi', 'console', 'terminal', 'trigger', 'hologram', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed energy core socket inside the alien console deck',
    top_stack: 'Top center of the hinged armored console shroud',
    slot_1: 'Left auxiliary alien power cell dock',
    slot_2: 'Right auxiliary coolant or data canister mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenon_obsidian',
      options: ['xenon_obsidian', 'biolum_jade', 'solar_monolith']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.82,
      max: 1.30,
      step: 0.06
    },
    hasHoloArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Xenon Command Console',
      values: { colorway: 'xenon_obsidian', accentColor: '', consoleWidth: 1.04, hasHoloArray: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Terminal',
      values: { colorway: 'biolum_jade', accentColor: '', consoleWidth: 0.82, hasHoloArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Solar Monolith',
      values: { colorway: 'solar_monolith', accentColor: '', consoleWidth: 1.30, hasHoloArray: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overclocked Night Relay',
      values: { colorway: 'xenon_obsidian', accentColor: '#00E5FF', consoleWidth: 1.08, hasHoloArray: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bio-Lock Deck',
      values: { colorway: 'biolum_jade', accentColor: '#FF3B6B', consoleWidth: 1.18, hasHoloArray: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alien_power_crystal',
    'alien_beacon_pylon',
    'alien_airlock_gate',
    'alien_specimen_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenon_obsidian', 'biolum_jade', 'solar_monolith'], 'xenon_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.82, 1.30, 1.04);
  const hasHoloArray = options.hasHoloArray !== undefined ? Boolean(options.hasHoloArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasHoloArray, openAmount, nightMode, scale: scaleVal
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
    xenon_obsidian: { shell: '#3E4658', chassis: '#252A36', alloy: '#9FB0C4', screenBg: '#091E2A', glow: '#00E5FF', glass: '#7CE4F7' },
    biolum_jade:    { shell: '#2E544C', chassis: '#1E2E2B', alloy: '#B8C4A8', screenBg: '#0A241E', glow: '#39FF9C', glass: '#8EF5C4' },
    solar_monolith: { shell: '#5A4A68', chassis: '#2D2638', alloy: '#D4A24C', screenBg: '#24142E', glow: '#FF9E2C', glass: '#FFD08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.xenon_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = consoleWidth * S;
  const deckD = 0.64 * S;
  const deckH = 0.22 * S;
  const plinthW = deckW * 0.88;
  const plinthD = 0.70 * S;
  const plinthH = 0.11 * S;
  const pedW = deckW * 0.64;
  const pedD = 0.44 * S;
  const pedH = 0.66 * S;
  const deskY = plinthH + pedH;
  const deskTopY = deskY + deckH;
  const lidW = deckW * 0.84;
  const lidD = deckD * 0.88;
  const lidH = 0.10 * S;
  const lidArchH = 0.11 * S;
  const lidHingeY = deskTopY - 0.012 * S;
  const lidHingeZ = -lidD * 0.5 + 0.01 * S;
  const coreY = deskTopY - 0.015 * S;
  const coreZ = 0.10 * S;
  const holoY = deskTopY + 0.44 * S;
  const holoZ = -0.04 * S;
  const rCore = 0.056 * S;
  const rCable = 0.019 * S;
  const rHolo = 0.155 * S;

  const L = strictLayout({
    S, deckW, deckD, deckH, plinthW, plinthD, plinthH,
    pedW, pedD, pedH, deskY, deskTopY,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ,
    coreY, coreZ, holoY, holoZ, rCore, rCable, rHolo,
    hasHoloArray
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matShell = makeMat('mat_console_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28,
    weathering: 'subtle'
  });
  const matChassis = makeMat('mat_console_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.82, metalness: 0.05,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.22
  });
  const matAlloy = makeMat('mat_console_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    renderOrder: 6
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cx = w * 0.28;
    const cy = h * 0.52;
    for (const rad of [68, 46, 24]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = rad === 68 ? 3 : 2;
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 78, cy); ctx2d.lineTo(cx + 78, cy);
    ctx2d.moveTo(cx, cy - 78); ctx2d.lineTo(cx, cy + 78);
    ctx2d.strokeStyle = '#5CE1FF';
    ctx2d.lineWidth = 1.5;
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    for (let i = 0; i < 6; i++) {
      const bw = 24 + ((i * 37) % 92);
      ctx2d.fillRect(w * 0.54, 48 + i * 26, bw, 12);
    }

    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.fillText('XENO-OS // RELAY 07', w * 0.52, 34, w * 0.44);
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('SYNC: NOMINAL', w * 0.54, h - 22, w * 0.40);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.22, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.72 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_console_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2230';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.74, h * 0.68);
    ctx2d.lineTo(w * 0.26, h * 0.68);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128,
    clipCircle: true,
    roughness: 0.30, metalness: 0.24,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenon_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_shell) matByName.mat_console_shell.color.set(p.shell);
    if (matByName.mat_console_chassis) matByName.mat_console_chassis.color.set(p.chassis);
    if (matByName.mat_console_alloy) matByName.mat_console_alloy.color.set(p.alloy);
    if (matByName.mat_console_glass) matByName.mat_console_glass.color.set(p.glass);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(gHex);
      setDayEmissive(matByName.mat_console_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_console_glow, gHex, 1.45);
    }
    if (matByName.mat_console_screen_decal) {
      setDayEmissive(matByName.mat_console_screen_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_console_screen_decal, gHex, 0.72);
    }
    if (matByName.mat_console_badge_decal) {
      setDayEmissive(matByName.mat_console_badge_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_console_badge_decal, gHex, 0.85);
    }
  });

  // 1. Hexagonal beveled floor plinth + 4 stabilizer talons
  const pw = L.plinthW * 0.5;
  const pd = L.plinthD * 0.5;
  const plinthPts = [
    [-pw * 0.78, -pd], [pw * 0.78, -pd],
    [pw, -pd * 0.32], [pw, pd * 0.32],
    [pw * 0.78, pd], [-pw * 0.78, pd],
    [-pw, pd * 0.32], [-pw, -pd * 0.32]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const talonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.16 * S, 0.018 * S, 2, smooth, 0.80));
  const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const talon = makeMesh(`console_talon_${tag}`, talonGeo, matAlloy);
      talon.position.set(sx * (pw * 0.80), 0.048 * S, sz * (pd * 0.72));
      talon.rotation.y = sx * sz * -0.45;
      animGroup.add(talon);

      const bolt = makeMesh(`console_talon_bolt_${tag}`, boltGeo, matShell);
      bolt.position.set(sx * (pw * 0.80), 0.088 * S, sz * (pd * 0.72));
      animGroup.add(bolt);
    }
  }
  talonGeo.dispose();
  boltGeo.dispose();

  // 2. Tapered monolith pedestal + front core bay + rear manifold
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.02 * S, L.pedD, 0.036 * S, 2, smooth, 1.12));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matShell));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontBayW = L.pedW * 0.62;
  const frontBayH = L.pedH * 0.58;
  const frontBayD = 0.065 * S;
  const frontBayGeo = makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.032 * S, 0.040 * S, 0.010 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('console_front_bay', frontBayGeo, matChassis));
  frontBay.position.set(0, L.plinthH + L.pedH * 0.44, L.pedD * 0.5 + 0.012 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const cellGeo = makeRoundedBox(frontBayW * 0.68, 0.036 * S, 0.024 * S, 0.010 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const cell = makeMesh(`console_plasma_cell_${i + 1}`, cellGeo, matGlow, false);
    cell.position.set(0, L.plinthH + L.pedH * (0.31 + i * 0.13), L.pedD * 0.5 + 0.018 * S);
    animGroup.add(cell);
  }
  cellGeo.dispose();

  const barGeo = makeRoundedBox(0.022 * S, frontBayH * 0.84, 0.024 * S, 0.006 * S, 1, 2.5);
  for (const [bIdx, bx] of [[-frontBayW * 0.22, 'l'], [frontBayW * 0.22, 'r']]) {
    const bar = makeMesh(`console_bay_bar_${bx}`, barGeo, matAlloy);
    bar.position.set(bIdx, L.plinthH + L.pedH * 0.44, L.pedD * 0.5 + 0.032 * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const badgeBaseGeo = makeLatheProfile([[0, 0], [0.066 * S, 0], [0.062 * S, 0.018 * S], [0, 0.018 * S]], 16);
  const badgeBase = makeMesh('console_badge_bezel', badgeBaseGeo, matAlloy);
  badgeBase.rotation.x = Math.PI * 0.5;
  badgeBase.position.set(0, L.plinthH + L.pedH * 0.83, L.pedD * 0.5 + 0.008 * S);
  animGroup.add(badgeBase);
  badgeBaseGeo.dispose();

  mountSurfaceDecal('console_front_badge', badgeBase, matBadgeDecal, [0.105 * S, 0.105 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear diagnostic manifold + twin curved alien bio-cables (back_34 polish)
  const rearBayGeo = makeRecessedPanel(L.pedW * 0.58, L.pedH * 0.52, 0.055 * S, 0.028 * S, 0.032 * S, 0.009 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('console_rear_manifold', rearBayGeo, matChassis));
  rearBay.position.set(0, L.plinthH + L.pedH * 0.48, -L.pedD * 0.5 - 0.032 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearVentGeo = makeRoundedBox(L.pedW * 0.36, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const vent = makeMesh(`console_rear_vent_${i + 1}`, rearVentGeo, matAlloy);
    vent.position.set(0, L.plinthH + L.pedH * (0.37 + i * 0.11), -L.pedD * 0.5 - 0.036 * S);
    animGroup.add(vent);
  }
  rearVentGeo.dispose();

  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const cablePts = [
      [sx * (L.pedW * 0.34), L.deskY + 0.04 * S, -L.pedD * 0.46],
      [sx * (L.pedW * 0.42), L.plinthH + L.pedH * 0.62, -L.pedD * 0.68],
      [sx * (L.pedW * 0.36), L.plinthH + L.pedH * 0.24, -L.pedD * 0.66],
      [sx * (L.pedW * 0.28), L.plinthH * 0.82, -L.pedD * 0.48]
    ];
    const cableGeo = makeTaperedTube(cablePts, [L.rCable, L.rCable * 1.15, L.rCable * 1.05, L.rCable], 14, 8);
    const cable = makeMesh(`console_rear_cable_${tag}`, cableGeo, matChassis);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // Asymmetric side attachments: Left (+X) alien power cell dock | Right (-X) coolant canister
  const dockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.16 * S, 0.020 * S, 2, smooth));
  const dockHousing = markNamedPart(makeMesh('console_side_dock_l', dockHousingGeo, matAlloy));
  dockHousing.position.set(L.pedW * 0.5 + 0.038 * S, L.plinthH + L.pedH * 0.54, 0.01 * S);
  animGroup.add(dockHousing);
  dockHousingGeo.dispose();

  const powerCellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const powerCell = makeMesh('console_side_crystal_l', powerCellGeo, matGlow, false);
  powerCell.scale.set(0.75, 1.45, 0.75);
  powerCell.position.set(L.pedW * 0.5 + 0.058 * S, L.plinthH + L.pedH * 0.68, 0.01 * S);
  animGroup.add(powerCell);
  powerCellGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.056 * S, 0.025 * S], [0.056 * S, 0.20 * S],
    [0.044 * S, 0.23 * S], [0.026 * S, 0.25 * S], [0, 0.25 * S]
  ], 12);
  const canister = markNamedPart(makeMesh('console_coolant_pod_r', canisterGeo, matAlloy));
  canister.position.set(-(L.pedW * 0.5 + 0.052 * S), L.plinthH + L.pedH * 0.36, -0.02 * S);
  animGroup.add(canister);
  canisterGeo.dispose();

  const podCollar = makeStrutBetween(
    'console_coolant_bracket_r',
    [-(L.pedW * 0.45), L.plinthH + L.pedH * 0.50, -0.02 * S],
    [-(L.pedW * 0.5 + 0.052 * S), L.plinthH + L.pedH * 0.50, -0.02 * S],
    0.024 * S, matChassis, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(podCollar);

  // 3. Broad hollowed command deck + recessed xenoglyph touchscreen + tactile keys
  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.068 * S, L.deckH * 0.48, 0.024 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matShell));
  deckMesh.position.set(0, L.deskY + L.deckH * 0.5, 0.02 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.94, 0.048 * S, 0.062 * S, 0.016 * S, 2, smooth));
  const frontBumper = makeMesh('console_front_bumper', bumperGeo, matAlloy);
  frontBumper.position.set(0, L.deskY + L.deckH * 0.38, L.deckD * 0.5 + 0.025 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  const screenPlateGeo = makeRoundedBox(L.deckW * 0.62, 0.028 * S, L.deckD * 0.44, 0.008 * S, 1, 2.4);
  const screenPlate = markNamedPart(makeMesh('console_display_plate', screenPlateGeo, matChassis));
  screenPlate.position.set(0, L.deskTopY - 0.058 * S, -0.06 * S);
  screenPlate.rotation.x = 0.20;
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('console_display_ui', screenPlate, matScreenDecal, [L.deckW * 0.56, L.deckD * 0.37], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const keyGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const kx = (-0.25 + i * 0.10) * L.deckW;
    const kz = 0.19 * S + Math.abs(i - 2.5) * 0.012 * S;
    const keyMesh = makeMesh(`console_glyph_key_${i + 1}`, keyGeo, i === 2 || i === 3 ? matGlow : matAlloy, i !== 2 && i !== 3);
    keyMesh.position.set(kx, L.deskTopY - 0.072 * S, kz);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // 4. Standard energy core pivot (`core_pivot`) inside recessed deck cradle
  const cradleGeo = new THREE.TorusGeometry(L.rCore * 1.25, 0.014 * S, 8, 16);
  const coreCradle = makeMesh('console_core_cradle', cradleGeo, matAlloy);
  coreCradle.rotation.x = Math.PI * 0.5;
  coreCradle.position.set(0, L.coreY - 0.036 * S, L.coreZ);
  animGroup.add(coreCradle);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('console_energy_core', coreGeo, matGlow, false));
  coreCrystal.scale.set(1.0, 1.18, 1.0);
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  // 5. Articulated right-side activation lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.deckW * 0.39), L.deskTopY - 0.055 * S, 0.12 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 10);
  const leverHub = makeMesh('console_lever_hub', leverHubGeo, matChassis);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.016 * S, 0, 0);
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  const leverStalkGeo = makeRoundedBox(0.022 * S, 0.145 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const leverStalk = makeMesh('console_lever_stalk', leverStalkGeo, matAlloy);
  leverStalk.position.set(0, 0.072 * S, 0);
  leverOffset.add(leverStalk);
  leverStalkGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, smooth));
  const leverGrip = markNamedPart(makeMesh('console_lever_grip', leverGripGeo, matShell));
  leverGrip.position.set(0, 0.145 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverTipGeo = makeRoundedBox(0.054 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const leverTip = makeMesh('console_lever_glow', leverTipGeo, matGlow, false);
  leverTip.position.set(0, 0.162 * S, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 6. Mandatory hinged armored canopy shroud (`lid_pivot`, hollow vaulted lid + bands, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.075 * S], [0, 0.075 * S]], 10);
  for (const [hx, tag] of [[-L.lidW * 0.30, 'r'], [L.lidW * 0.30, 'l']]) {
    const knuckle = makeMesh(`console_hinge_${tag}`, hingeKnuckleGeo, matAlloy);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx + 0.037 * S, 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidH, L.lidD, L.lidD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('console_lid_shroud', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.lidH + 0.014 * S, L.lidD + 0.020 * S, L.lidD + 0.022 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.lidW * 0.28], [2, L.lidW * 0.28]]) {
    const band = makeMesh(`console_lid_rib_${bIdx}`, lidBandGeo, matAlloy);
    band.position.set(bx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const visorGeo = makeRoundedBox(L.lidW * 0.42, 0.052 * S, 0.024 * S, 0.010 * S, 1, 2.4);
  const lidVisor = makeMesh('console_lid_visor', visorGeo, matGlass, false);
  lidVisor.position.set(0, L.lidH * 0.62, L.lidD + 0.004 * S);
  lidOffset.add(lidVisor);
  visorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.030 * S, 0.008 * S, 1, 2.4));
  const lidLatch = makeMesh('console_lid_latch', latchGeo, matAlloy);
  lidLatch.position.set(0, 0.008 * S, L.lidD + 0.012 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const latchGem = makeMesh('console_latch_glow', makeRoundedBox(0.038 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2), matGlow, false);
  latchGem.position.set(0, 0.008 * S, L.lidD + 0.024 * S);
  lidOffset.add(latchGem);

  // 7. Optional twin-pylon holographic emitter array (placed outside lid sweep arc for zero clip)
  if (L.hasHoloArray) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.13 * S, 0.14 * S, 0.020 * S, 2, smooth));
    const emitterTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const podX = sx * (L.deckW * 0.5 + 0.036 * S);
      const pod = makeMesh(`console_pylon_pod_${tag}`, podGeo, matChassis);
      pod.position.set(podX, L.deskY + L.deckH * 0.58, -0.05 * S);
      animGroup.add(pod);

      const pylonPts = [
        [podX, L.deskY + L.deckH * 0.85, -0.05 * S],
        [sx * (L.deckW * 0.5 + 0.11 * S), L.deskTopY + 0.24 * S, -0.10 * S],
        [sx * (L.deckW * 0.44), L.holoY + 0.06 * S, L.holoZ - 0.02 * S],
        [sx * (L.rHolo + 0.075 * S), L.holoY + 0.02 * S, L.holoZ]
      ];
      const pylonGeo = makeTaperedTube(pylonPts, [0.034 * S, 0.028 * S, 0.022 * S, 0.018 * S], 14, 8);
      const pylon = markNamedPart(makeMesh(`console_holo_pylon_${tag}`, pylonGeo, matAlloy));
      animGroup.add(pylon);
      pylonGeo.dispose();

      const tip = makeMesh(`console_emitter_tip_${tag}`, emitterTipGeo, matGlow, false);
      tip.position.set(sx * (L.rHolo + 0.068 * S), L.holoY + 0.02 * S, L.holoZ);
      animGroup.add(tip);
    }
    podGeo.dispose();
    emitterTipGeo.dispose();

    const ringPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * L.rHolo, L.holoY + Math.sin(a) * L.rHolo * 0.42, L.holoZ + Math.sin(a) * L.rHolo * 0.65]);
    }
    const holoRingGeo = makeTaperedTube(ringPts, 0.012 * S, 24, 8, { closed: true });
    const holoRing = markNamedPart(makeMesh('console_holo_ring', holoRingGeo, matGlow, false));
    holoRing.userData.allowFloat = true;
    animGroup.add(holoRing);
    holoRingGeo.dispose();

    const holoPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    const holoPrism = markNamedPart(makeMesh('console_holo_prism', holoPrismGeo, matGlass, false));
    holoPrism.position.set(0, L.holoY, L.holoZ);
    holoPrism.scale.set(0.85, 1.35, 0.85);
    holoPrism.userData.allowFloat = true;
    animGroup.add(holoPrism);
    holoPrismGeo.dispose();
  }

  // 8. Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.coreY, L.coreZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pedW * 0.5 + 0.058 * S, L.plinthH + L.pedH * 0.72, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-(L.pedW * 0.5 + 0.052 * S), L.plinthH + L.pedH * 0.64, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh], {
    name: 'col_console_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_console_lid',
    type: 'box',
    parentNode: lidOffset,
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