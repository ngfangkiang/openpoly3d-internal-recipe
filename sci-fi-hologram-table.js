// Asset: sci_fi_hologram_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tactical sci-fi hologram command table with recessed optical emitter well,
// articulated front console drawer, rear cooling bay, and spinning holographic globe.

export const meta = {
  id: 'sci_fi_hologram_table',
  name: 'Sci-Fi Hologram Table',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.10,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'workstation_desk',
    'openable_drawer',
    'hologram_projector',
    'surface_placement',
    'customizable_colorway'
  ],
  sceneTags: ['scifi', 'hologram', 'table', 'tactical', 'console', 'workstation', 'office_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center optical emitter deck for placing tactical models or holographic relics',
    interior_socket: 'Inside sliding front console drawer for data drives or small pickups',
    top_stack: 'Outer tabletop command rim for small pads, tools, or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'tactical_slate', 'aegis_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.24,
      max: 1.88,
      step: 0.08
    },
    hasHologramProjector: {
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
      label: 'Orbital Command Table',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        tableWidth: 1.56,
        hasHologramProjector: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Standby Console',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        tableWidth: 1.24,
        hasHologramProjector: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Aegis War Table',
      values: {
        colorway: 'aegis_brass',
        accentColor: '',
        tableWidth: 1.88,
        hasHologramProjector: true,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Ops Holo-Deck',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#00E5FF',
        tableWidth: 1.64,
        hasHologramProjector: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Amber Briefing Table',
      values: {
        colorway: 'aegis_brass',
        accentColor: '#FF9E2C',
        tableWidth: 1.48,
        hasHologramProjector: false,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'sci_fi_command_chair',
    'tactical_data_pad',
    'holographic_wall_display',
    'modular_server_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'aegis_brass'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 1.24, 1.88, 1.56);
  const hasHologramProjector = options.hasHologramProjector !== undefined ? Boolean(options.hasHologramProjector) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasHologramProjector, openAmount, nightMode, scale: scaleVal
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
    orbital_white:  { shell: '#DCE3EC', trim: '#343C48', metal: '#B8C4D0', darkMetal: '#262C36', glow: '#00E5FF' },
    tactical_slate: { shell: '#434C5A', trim: '#252A33', metal: '#9AA8B8', darkMetal: '#1B1F27', glow: '#00E5FF' },
    aegis_brass:    { shell: '#3C4652', trim: '#282E38', metal: '#D4A24C', darkMetal: '#22262E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tableW = tableWidth * S;
  const tableH = 0.80 * S;
  const tableD = 0.96 * S;
  const deckH = 0.135 * S;
  const deckY = tableH - deckH * 0.5;
  const subApronH = 0.115 * S;
  const subApronY = tableH - deckH - subApronH * 0.5 + 0.008 * S;
  const footH = 0.065 * S;
  const legSpanX = tableW * 0.34;
  const wellW = tableW * 0.62;
  const wellD = tableD * 0.60;
  const drawerW = Math.min(0.62 * S, tableW * 0.44);
  const drawerH = 0.088 * S;
  const drawerD = 0.42 * S;
  const drawerStroke = 0.28 * S;
  const rEmitter = 0.16 * S;
  const rGlobe = 0.165 * S;
  const rRingOuter = 0.265 * S;
  const holoCenterY = tableH + 0.27 * S;

  const L = strictLayout({
    S, tableW, tableH, tableD, deckH, deckY, subApronH, subApronY, footH, legSpanX,
    wellW, wellD, drawerW, drawerH, drawerD, drawerStroke, rEmitter, rGlobe, rRingOuter, holoCenterY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.55);

  const matShell = makeMat('mat_holo_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_holo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_holo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_holo_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.84,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matLedAccent = makeMat('mat_holo_led', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matHoloCore, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.15] });

  const matScreenDecal = makeCanvasDecal('mat_holo_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.fillRect(24, 24, w * 0.44, h - 48);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.26, h * 0.50, h * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.50);
    ctx2d.lineTo(w * 0.40, h * 0.50);
    ctx2d.moveTo(w * 0.26, h * 0.22);
    ctx2d.lineTo(w * 0.26, h * 0.78);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SECTOR 07', w * 0.52, h * 0.36, w * 0.40);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SYNC: 99.4%', w * 0.52, h * 0.56, w * 0.40);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? glowHex : '#34404E';
      ctx2d.fillRect(w * 0.52 + i * 38, h * 0.68, 28, 18);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_holo_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384658';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 10; c++) {
        ctx2d.fillStyle = (r === 2 && c >= 3 && c <= 6) ? glowHex : '#263242';
        ctx2d.fillRect(24 + c * 44, 28 + r * 54, 34, 38);
      }
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TACTICAL INPUT DECK', 24, h - 22, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.28, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holo_shell) matByName.mat_holo_shell.color.set(p.shell);
    if (matByName.mat_holo_trim) matByName.mat_holo_trim.color.set(p.trim);
    if (matByName.mat_holo_metal) matByName.mat_holo_metal.color.set(p.metal);
    if (matByName.mat_holo_dark_metal) matByName.mat_holo_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_holo_core) {
      matByName.mat_holo_core.color.set(g);
      setDayEmissive(matByName.mat_holo_core, g, 0.65);
      setNightEmissive(matByName.mat_holo_core, g, 1.55);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(g);
      setDayEmissive(matByName.mat_holo_beam, g, 0.45);
      setNightEmissive(matByName.mat_holo_beam, g, 1.25);
    }
    if (matByName.mat_holo_led) {
      matByName.mat_holo_led.color.set(g);
      setDayEmissive(matByName.mat_holo_led, g, 0.35);
      setNightEmissive(matByName.mat_holo_led, g, 1.65);
    }
    if (matByName.mat_holo_screen_decal) {
      setDayEmissive(matByName.mat_holo_screen_decal, g, 0.24);
      setNightEmissive(matByName.mat_holo_screen_decal, g, 0.95);
    }
    if (matByName.mat_holo_keypad_decal) {
      setDayEmissive(matByName.mat_holo_keypad_decal, g, 0.16);
      setNightEmissive(matByName.mat_holo_keypad_decal, g, 0.72);
    }
  });

  // 1. Primary Structural Pedestal & Twin Sculpted Support Legs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footH, 0.76 * S, 0.018 * S, 2, smoothVal, 0.92));
  const legColGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.24 * S, 0],
      [0.24 * S, 0],
      [0.16 * S, L.tableH - L.deckH - L.footH + 0.025 * S],
      [-0.16 * S, L.tableH - L.deckH - L.footH + 0.025 * S]
    ],
    0.15 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const legAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.042 * S, 0.42 * S, 0.008 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.legSpanX;
    const foot = markNamedPart(makeMesh(`holo_pedestal_foot_${tag}`, footGeo, matTrim));
    foot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(foot);

    const legCol = markNamedPart(makeMesh(`holo_pedestal_leg_${tag}`, legColGeo, matShell));
    legCol.position.set(px, L.footH - 0.012 * S, 0);
    animGroup.add(legCol);

    const collar = makeMesh(`holo_leg_collar_${tag}`, legAccentGeo, matMetal);
    collar.position.set(px, L.footH + 0.14 * S, 0);
    animGroup.add(collar);

    makeStrutBetween(
      `holo_brace_front_${tag}`,
      [px, L.footH + 0.08 * S, 0.24 * S],
      [px * 0.62, L.subApronY, 0.26 * S],
      0.018 * S, matDarkMetal, { parent: animGroup, embed: 0.020 * S }
    );
    makeStrutBetween(
      `holo_brace_rear_${tag}`,
      [px, L.footH + 0.08 * S, -0.24 * S],
      [px * 0.62, L.subApronY, -0.26 * S],
      0.018 * S, matDarkMetal, { parent: animGroup, embed: 0.020 * S }
    );
  }
  footGeo.dispose();
  legColGeo.dispose();
  legAccentGeo.dispose();

  const spineBeam = markNamedPart(makeMesh(
    'holo_pedestal_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanX * 2.02, 0.12 * S, 0.24 * S, 0.018 * S, 2, smoothVal)),
    matTrim
  ));
  spineBeam.position.set(0, 0.22 * S, 0);
  animGroup.add(spineBeam);

  const coreColGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.05 * S],
    [0.105 * S, 0.09 * S],
    [0.105 * S, L.subApronY - 0.20 * S],
    [0.145 * S, L.subApronY - 0.16 * S],
    [0, L.subApronY - 0.16 * S]
  ], 14);
  const coreColumn = markNamedPart(makeMesh('holo_power_column', coreColGeo, matDarkMetal));
  coreColumn.position.set(0, 0.19 * S, 0);
  animGroup.add(coreColumn);
  coreColGeo.dispose();

  const coreRing = makeMesh('holo_power_ring', new THREE.TorusGeometry(0.116 * S, 0.012 * S, 8, 18), matLedAccent, false);
  coreRing.rotation.x = Math.PI * 0.5;
  coreRing.position.set(0, 0.39 * S, 0);
  animGroup.add(coreRing);

  // 2. Main Tabletop Deck with Recessed Hologram Emitter Well
  const deckRimGeo = makeRecessedPanel(
    L.tableW, L.deckH, L.tableD,
    Math.max(0.14 * S, (L.tableW - L.wellW) * 0.42),
    L.deckH * 0.64,
    0.018 * S,
    { upAxis: '+y' }
  );
  const deckMesh = markNamedPart(makeMesh('holo_tabletop_deck', deckRimGeo, matShell));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckRimGeo.dispose();

  const underChassis = markNamedPart(makeMesh(
    'holo_under_chassis',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.86, L.subApronH, L.tableD * 0.78, 0.016 * S, 2, smoothVal, 0.94)),
    matTrim
  ));
  underChassis.position.set(0, L.subApronY, 0);
  animGroup.add(underChassis);

  // Corner Armor Bumpers around Tabletop
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.deckH + 0.012 * S, 0.15 * S, 0.018 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`holo_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matMetal);
      bumper.position.set(
        sx * (L.tableW * 0.5 - 0.068 * S),
        L.deckY,
        sz * (L.tableD * 0.5 - 0.068 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Recessed Emitter Lens, Optical Ring & Flush Glass Plate
  const wellFloorY = L.tableH - L.deckH * 0.62;
  const emitterHubGeo = makeLatheProfile([
    [0, 0],
    [L.rEmitter * 1.08, 0],
    [L.rEmitter, 0.022 * S],
    [L.rEmitter * 0.72, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const emitterHub = markNamedPart(makeMesh('holo_emitter_hub', emitterHubGeo, matDarkMetal));
  emitterHub.position.set(0, wellFloorY - 0.008 * S, 0);
  animGroup.add(emitterHub);
  emitterHubGeo.dispose();

  const emitterLens = makeMesh(
    'holo_emitter_lens',
    new THREE.CylinderGeometry(L.rEmitter * 0.62, L.rEmitter * 0.66, 0.014 * S, 18),
    matLedAccent, false
  );
  emitterLens.position.set(0, wellFloorY + 0.026 * S, 0);
  animGroup.add(emitterLens);

  const glassPane = markNamedPart(makeMesh(
    'holo_optical_glass',
    makeRoundedBox(L.wellW * 0.96, 0.014 * S, L.wellD * 0.96, 0.005 * S, 1, 2.6),
    matGlass, false
  ));
  glassPane.position.set(0, L.tableH - 0.016 * S, 0);
  animGroup.add(glassPane);

  // 4 Corner Emitter Nozzles Aimed Toward Center
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.032 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const tipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const nx = sx * (L.wellW * 0.44);
      const nz = sz * (L.wellD * 0.42);
      const nozzle = makeMesh(`holo_emitter_nozzle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, nozzleGeo, matMetal);
      nozzle.position.set(nx, L.tableH - 0.008 * S, nz);
      nozzle.rotation.set(sz * 0.42, 0, -sx * 0.42);
      const tip = makeMesh(`holo_emitter_tip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tipGeo, matLedAccent, false);
      tip.position.set(nx - sx * 0.022 * S, L.tableH + 0.036 * S, nz - sz * 0.022 * S);
      animGroup.add(nozzle, tip);
    }
  }
  nozzleGeo.dispose();
  tipGeo.dispose();

  // 3. Side Angled Telemetry Command Pods (+X and -X)
  const sidePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, 0.36 * S, 0.012 * S, 2, 2.5));
  const faderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pod = markNamedPart(makeMesh(`holo_side_console_${tag}`, sidePodGeo, matTrim));
    pod.position.set(sgn * (L.tableW * 0.5 + 0.055 * S), L.deckY + 0.012 * S, 0);
    pod.rotation.z = -sgn * 0.34;
    animGroup.add(pod);

    mountSurfaceDecal(`holo_side_screen_${tag}`, pod, matScreenDecal, [0.13 * S, 0.24 * S], {
      face: '+y',
      offsetUV: [0, 0.03 * S],
      surfaceOffset: 0.0045 * S,
      parent: pod
    });

    for (let k = 0; k < 2; k++) {
      const fader = makeMesh(`holo_side_fader_${tag}_${k + 1}`, faderGeo, matMetal);
      fader.position.set(sgn * 0.02 * S, 0.030 * S, -0.11 * S - k * 0.034 * S);
      pod.add(fader);
    }
  }
  sidePodGeo.dispose();
  faderGeo.dispose();

  // Asymmetric Tactical Holo-Slate Dock on Front-Right Deck Corner
  const slateBase = makeMesh(
    'holo_tactical_slate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.014 * S, 0.12 * S, 0.006 * S, 1, 2.6)),
    matDarkMetal
  );
  slateBase.position.set(-L.tableW * 0.39, L.tableH + 0.005 * S, L.tableD * 0.37);
  slateBase.rotation.y = 0.24;
  animGroup.add(slateBase);

  const slatePip = makeMesh('holo_slate_pip', new THREE.BoxGeometry(0.042 * S, 0.008 * S, 0.014 * S), matLedAccent, false);
  slatePip.position.set(0.042 * S, 0.008 * S, -0.036 * S);
  slateBase.add(slatePip);

  // 4. Sliding Front Tactical Console Drawer (prismatic_slide + makeOffsetGroup)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_console_pivot',
    animGroup,
    [0, L.subApronY, L.tableD * 0.39],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_console_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'holo_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }),
    matDarkMetal
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'holo_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
    matShell
  );
  drawerFront.position.set(0, 0, 0.010 * S);

  const drawerHandle = makeMesh(
    'holo_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
    matMetal
  );
  drawerHandle.position.set(0, 0, 0.030 * S);

  const keypadTray = makeMesh(
    'holo_drawer_keypad_tray',
    makeRoundedBox(L.drawerW - 0.06 * S, 0.012 * S, L.drawerD - 0.07 * S, 0.004 * S, 1, 2.6),
    matTrim
  );
  keypadTray.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.5);
  drawerOff.add(drawerBox, drawerFront, drawerHandle, keypadTray);

  mountSurfaceDecal('holo_drawer_keypad_decal', keypadTray, matKeypadDecal, [L.drawerW - 0.09 * S, L.drawerD - 0.10 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // 5. Rear Service Bay, Cooling Louvers & Power Conduit (-Z Back 3/4 Polish)
  const rearPanel = markNamedPart(makeMesh(
    'holo_rear_service_bay',
    makeRecessedPanel(L.tableW * 0.48, L.subApronH * 0.92, 0.044 * S, 0.024 * S, 0.020 * S, 0.006 * S),
    matDarkMetal
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.subApronY, -L.tableD * 0.39 - 0.012 * S);
  animGroup.add(rearPanel);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.34, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`holo_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.subApronY - 0.024 * S + i * 0.024 * S, -L.tableD * 0.39 - 0.024 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const portGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const port = makeMesh(`holo_rear_port_${tag}`, portGeo, matMetal);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(sgn * 0.24 * S, L.subApronY, -L.tableD * 0.39 - 0.016 * S);
    animGroup.add(port);

    const cableGeo = makeTaperedTube([
      [sgn * 0.24 * S, L.subApronY, -L.tableD * 0.39 - 0.030 * S],
      [sgn * 0.20 * S, L.subApronY - 0.14 * S, -L.tableD * 0.36],
      [sgn * 0.12 * S, 0.32 * S, -0.18 * S],
      [sgn * 0.08 * S, 0.22 * S, -0.06 * S]
    ], 0.014 * S, 12, 8);
    const cable = makeMesh(`holo_rear_conduit_${tag}`, cableGeo, matTrim);
    animGroup.add(cable);
    cableGeo.dispose();
  }
  portGeo.dispose();

  // 6. Floating Holographic Projection Assembly (core_pivot + ring_outer_pivot)
  if (hasHologramProjector) {
    const beamConeGeo = new THREE.CylinderGeometry(L.rRingOuter * 0.92, L.rEmitter * 0.58, 0.26 * S, 20, 1, true);
    const beamCone = makeMesh('holo_projection_beam', beamConeGeo, matHoloBeam, false);
    beamCone.position.set(0, L.tableH + 0.13 * S, 0);
    beamCone.userData.allowFloat = true;
    animGroup.add(beamCone);
    beamConeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.65 }
    }));

    const globeMesh = markNamedPart(makeMesh(
      'holo_planet_globe',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rGlobe, 1))),
      matHoloCore, false
    ));
    globeMesh.userData.allowFloat = true;
    corePivot.add(globeMesh);

    const innerAxisRing = makeMesh('holo_meridian_ring', new THREE.TorusGeometry(L.rGlobe * 1.24, 0.008 * S, 8, 24), matLedAccent, false);
    innerAxisRing.rotation.set(0.45, 0.2, 0.25);
    innerAxisRing.userData.allowFloat = true;
    corePivot.add(innerAxisRing);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', corePivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -18, spinAxis: 'y' }
    }));

    const outerRing = makeMesh('holo_orbital_ring', new THREE.TorusGeometry(L.rRingOuter, 0.011 * S, 8, 28), matHoloCore, false);
    outerRing.rotation.x = Math.PI * 0.5 - 0.18;
    outerRing.userData.allowFloat = true;
    ringOuterPivot.add(outerRing);

    const markerGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI) / 2;
      const marker = makeMesh(`holo_waypoint_${m + 1}`, markerGeo, matLedAccent, false);
      marker.position.set(
        Math.cos(ang) * L.rRingOuter,
        Math.sin(ang) * L.rRingOuter * Math.sin(0.18),
        Math.sin(ang) * L.rRingOuter * Math.cos(0.18)
      );
      marker.userData.allowFloat = true;
      ringOuterPivot.add(marker);
    }
    markerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.tableW * 0.36, L.tableH, L.tableD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_holo_table_main',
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