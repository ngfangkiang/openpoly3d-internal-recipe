// Asset: helm_navigation_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Role: Interactive bridge helm navigation console with articulated steering wheel, telegraph throttle lever, recessed radar display, and optional binnacle gyro-dome.
// Rig: hinge_mechanism (lever_pivot, helm_wheel_pivot, core_pivot) | Sockets: slot_1, slot_2, top_stack

export const meta = {
  id: 'helm_navigation_console',
  name: 'Helm Navigation Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'steering_helm', 'customizable_colorway'],
  sceneTags: ['helm', 'navigation', 'console', 'bridge', 'retro_tech', 'prop', 'radar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left wing deck pad for nav-datapad, logbook, or small prop',
    slot_2: 'Right wing deck pad for mug, compass module, or small prop',
    top_stack: 'Upper binnacle crown mount for status beacon or holographic topper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_nautical',
      options: ['brass_nautical', 'orbital_slate', 'cobalt_bridge']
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
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasNavDome: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    throttlePosition: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Brass Nautical Helm',
      values: { colorway: 'brass_nautical', accentColor: '', consoleWidth: 1.18, hasNavDome: true, throttlePosition: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Deck',
      values: { colorway: 'orbital_slate', accentColor: '', consoleWidth: 0.95, hasNavDome: false, throttlePosition: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bridge Command',
      values: { colorway: 'cobalt_bridge', accentColor: '', consoleWidth: 1.45, hasNavDome: true, throttlePosition: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Orbital',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', consoleWidth: 1.22, hasNavDome: true, throttlePosition: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low-Profile Wide Helm',
      values: { colorway: 'brass_nautical', accentColor: '#FF9E2C', consoleWidth: 1.30, hasNavDome: false, throttlePosition: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bridge_captain_chair',
    'holographic_star_map_table',
    'retro_radar_repeater',
    'ship_engine_telegraph'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_nautical', 'orbital_slate', 'cobalt_bridge'], 'brass_nautical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.95, 1.45, 1.18);
  const hasNavDome = options.hasNavDome !== undefined ? Boolean(options.hasNavDome) : true;
  const throttlePosition = clamp(options.throttlePosition, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasNavDome, throttlePosition, nightMode, scale: scaleVal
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
    brass_nautical: {
      body: '#2C4251',
      trim: '#353C45',
      wood: '#7C4B28',
      brass: '#D4A24C',
      steel: '#9AA8B8',
      warn: '#C93B4B',
      glow: '#00E5FF',
      glass: '#8FD3F4'
    },
    orbital_slate: {
      body: '#4A525E',
      trim: '#2A2F38',
      wood: '#5E4432',
      brass: '#C49A48',
      steel: '#B8C4D0',
      warn: '#E66A2C',
      glow: '#38F2C0',
      glass: '#9EE0FF'
    },
    cobalt_bridge: {
      body: '#2A4D7C',
      trim: '#2B3340',
      wood: '#6B4124',
      brass: '#E2B454',
      steel: '#BCC8D6',
      warn: '#D9434E',
      glow: '#FF9E2C',
      glass: '#A4DEFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_nautical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const consoleW = consoleWidth * S;
  const plinthW = consoleW * 0.86;
  const plinthH = 0.08 * S;
  const plinthD = 0.66 * S;
  const pedW = consoleW * 0.56;
  const pedH = 0.66 * S;
  const pedD = 0.46 * S;
  const deckY = plinthH + pedH;
  const deckH = 0.14 * S;
  const deckD = 0.60 * S;
  const hoodW = consoleW * 0.72;
  const hoodH = 0.34 * S;
  const hoodD = 0.34 * S;
  const hoodY = deckY + deckH + hoodH * 0.5 - 0.015 * S;
  const hoodZ = -0.10 * S;
  const screenRecess = 0.045 * S;
  const rWheel = 0.24 * S;
  const rHub = 0.056 * S;
  const wheelY = deckY + 0.02 * S;
  const wheelZ = deckD * 0.5 + 0.155 * S;
  const leverX = consoleW * 0.34;
  const leverY = deckY + deckH + 0.012 * S;
  const leverZ = 0.12 * S;
  const wingW = consoleW * 0.22;
  const wingX = consoleW * 0.5 - wingW * 0.42;
  const rDome = 0.135 * S;
  const crownY = hoodY + hoodH * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, consoleW, plinthW, plinthH, plinthD,
    pedW, pedH, pedD, deckY, deckH, deckD,
    hoodW, hoodH, hoodD, hoodY, hoodZ, screenRecess,
    rWheel, rHub, wheelY, wheelZ,
    leverX, leverY, leverZ, wingW, wingX,
    rDome, crownY, smoothness, hasNavDome
  });

  const matBody = makeMat('mat_console_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_console_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_console_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_console_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWarn = makeMat('mat_console_warn', 'cloth_accent', {
    color: pal.warn, roughness: 0.40, metalness: 0.08
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matNavScreen = makeCanvasDecal('mat_nav_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#19495E';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
    }
    for (let gy = 28; gy < h; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
    }
    const cx = w * 0.36;
    const cy = h * 0.52;
    for (const r of [34, 62, 88]) {
      ctx2d.strokeStyle = '#00C8E6';
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#6AF5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + 66, cy - 52); ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(cx + 42, cy - 32, 6, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.beginPath(); ctx2d.arc(cx - 28, cy + 24, 5, 0, Math.PI * 2); ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#8CF6FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HDG 042', w * 0.62, 54, w * 0.32);
    ctx2d.fillStyle = '#FFCA58';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SPD 18.4 KT', w * 0.62, 92, w * 0.32);
    ctx2d.fillStyle = '#4CE0A8';
    ctx2d.fillText('NAV LOCK', w * 0.62, 128, w * 0.32);

    ctx2d.fillStyle = '#123344';
    ctx2d.fillRect(w * 0.62, 152, w * 0.30, 22);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.62 + 4, 156, w * 0.21, 14);
    ctx2d.fillStyle = '#123344';
    ctx2d.fillRect(w * 0.62, 186, w * 0.30, 22);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.62 + 4, 190, w * 0.16, 14);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.18, metalness: 0.05,
    emissive: '#35C8E8', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#35C8E8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#4CE8FF', nightEmissiveIntensity: 0.95
  });

  const matCompassDial = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#132430',
      primaryColor: '#E5B85C',
      accentColor: '#00E5FF',
      transparentBg: false
    });
  }, {
    width: 256, height: 256,
    clipCircle: true,
    roughness: 0.22, metalness: 0.15,
    emissive: '#2288A8', emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#2288A8', dayEmissiveIntensity: 0.20,
    nightEmissive: '#48E0FF', nightEmissiveIntensity: 0.85
  });

  const matPlateDecal = makeCanvasDecal('mat_console_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HELM MK-IV', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_nautical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_wood) matByName.mat_console_wood.color.set(p.wood);
    if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
    if (matByName.mat_console_steel) matByName.mat_console_steel.color.set(p.steel);
    if (matByName.mat_console_warn) matByName.mat_console_warn.color.set(p.warn);
    if (matByName.mat_console_glass) matByName.mat_console_glass.color.set(p.glass);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(gHex);
      setDayEmissive(matByName.mat_console_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_console_glow, gHex, 1.35);
    }
    if (matByName.mat_nav_screen_decal) {
      setDayEmissive(matByName.mat_nav_screen_decal, '#35C8E8', 0.35);
      setNightEmissive(matByName.mat_nav_screen_decal, gHex, 0.95);
    }
    if (matByName.mat_compass_dial_decal) {
      setDayEmissive(matByName.mat_compass_dial_decal, '#2288A8', 0.20);
      setNightEmissive(matByName.mat_compass_dial_decal, gHex, 0.85);
    }
  });

  // 1. Plinth & Deck Anchor Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.95
  }));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.12 * S, 0.010 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.02 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.04 * S);
      const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(fx, 0.0225 * S, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(fx + sx * 0.02 * S, 0.052 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Central Tapered Pedestal & Side Buttresses
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.026 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.90
  }));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.01 * S, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const buttressPts = [
    [-0.18 * S, 0],
    [0.16 * S, 0],
    [0.11 * S, L.pedH * 0.96],
    [-0.14 * S, L.pedH * 0.96]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.055 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`pedestal_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
    buttress.position.set(sx * (L.pedW * 0.5 + 0.012 * S), L.plinthH - 0.008 * S, -0.02 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Rear Service Panel, Louvers & Twin Power Conduits (Back-3/4 Polish)
  const rearHatchGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.64, 0.048 * S, 0.036 * S, 0.026 * S, 0.008 * S, {
    upAxis: '-z'
  });
  const rearHatch = markNamedPart(makeMesh('rear_service_bay', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.plinthH + L.pedH * 0.48, -L.pedD * 0.5 - 0.022 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.50, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.plinthH + L.pedH * (0.30 + li * 0.11), -L.pedD * 0.5 - 0.032 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rPipe = 0.024 * S;
  const collarGeo = new THREE.CylinderGeometry(rPipe * 1.45, rPipe * 1.55, 0.036 * S, lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const cx = sx * (L.pedW * 0.36);
    const conduitPts = [
      [cx, L.plinthH - 0.01 * S, -L.plinthD * 0.38],
      [cx, L.plinthH + 0.16 * S, -L.pedD * 0.5 - 0.085 * S],
      [cx, L.deckY - 0.08 * S, -L.pedD * 0.5 - 0.075 * S],
      [cx, L.deckY + 0.04 * S, -L.pedD * 0.42]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, rPipe, lodSeg(14, 10), lodSeg(8, 6));
    const conduit = makeMesh(`rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matBrass);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const collar = makeMesh(`rear_conduit_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matSteel);
    collar.position.set(cx, L.plinthH + 0.016 * S, -L.plinthD * 0.38);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Main Control Deck & Wing Utility Pods
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.deckH, L.deckD, 0.024 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckY + L.deckH * 0.5 - 0.01 * S, 0.02 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const apronTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW + 0.016 * S, 0.034 * S, L.deckD + 0.016 * S, 0.010 * S, 2, 2.4));
  const apronTrim = makeMesh('deck_brass_bumper', apronTrimGeo, matBrass);
  apronTrim.position.set(0, L.deckY + 0.016 * S, 0.02 * S);
  animGroup.add(apronTrim);
  apronTrimGeo.dispose();

  const wingPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, 0.026 * S, L.deckD * 0.72, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`wing_pad_${sx > 0 ? 'l' : 'r'}`, wingPadGeo, matTrim);
    pad.position.set(sx * L.wingX, L.deckY + L.deckH + 0.004 * S, 0.02 * S);
    animGroup.add(pad);

    const railPts = [
      [sx * (L.consoleW * 0.5 - 0.018 * S), L.deckY + L.deckH - 0.005 * S, -L.deckD * 0.34],
      [sx * (L.consoleW * 0.5 - 0.018 * S), L.deckY + L.deckH + 0.052 * S, -L.deckD * 0.30],
      [sx * (L.consoleW * 0.5 - 0.018 * S), L.deckY + L.deckH + 0.052 * S, L.deckD * 0.30],
      [sx * (L.consoleW * 0.5 - 0.018 * S), L.deckY + L.deckH - 0.005 * S, L.deckD * 0.34]
    ];
    const railGeo = makeTaperedTube(railPts, 0.011 * S, 10, 6);
    const rail = makeMesh(`wing_grab_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    animGroup.add(rail);
    railGeo.dispose();
  }
  wingPadGeo.dispose();

  // Tactile Front Control Bank (Switches & Illuminated Indicators)
  const btnBankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.44, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4));
  const btnBank = makeMesh('control_button_bank', btnBankGeo, matTrim);
  btnBank.position.set(-L.consoleW * 0.16, L.deckY + L.deckH + 0.006 * S, 0.17 * S);
  btnBank.rotation.x = 0.16;
  animGroup.add(btnBank);
  btnBankGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.2));
  for (let bi = 0; bi < 6; bi++) {
    const bx = -L.consoleW * 0.32 + bi * (L.consoleW * 0.064);
    const bMat = bi === 0 ? matWarn : (bi % 2 === 1 ? matGlow : matSteel);
    const key = makeMesh(`console_key_${bi + 1}`, keyGeo, bMat, bi !== 1 && bi !== 3 && bi !== 5);
    key.position.set(bx, L.deckY + L.deckH + 0.024 * S, 0.17 * S);
    key.rotation.x = 0.16;
    animGroup.add(key);
  }
  keyGeo.dispose();

  // 4. Upper Instrument Hood, Recessed Nav Screen & Front Nameplate
  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.044 * S, L.screenRecess, 0.018 * S, {
    upAxis: '+z'
  });
  const hoodMesh = markNamedPart(makeMesh('instrument_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodY, L.hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.hoodW - 0.092 * S, L.hoodH - 0.092 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const visorGlass = makeMesh('nav_screen_glass', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, L.hoodY, L.hoodZ + L.hoodD * 0.5 - L.screenRecess * 0.35);
  animGroup.add(visorGlass);
  visorGlassGeo.dispose();

  mountSurfaceDecal('nav_radar_display', hoodMesh, matNavScreen, [L.hoodW - 0.105 * S, L.hoodH - 0.105 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.screenRecess,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  mountSurfaceDecal('console_front_nameplate', pedMesh, matPlateDecal, [L.pedW * 0.54, 0.075 * S], {
    face: '+z',
    offsetUV: [0, -L.pedH * 0.24],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Optional Binnacle Compass Dome & Holographic Gyro Core (Structure Knob)
  if (L.hasNavDome) {
    const binnacleBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rDome * 1.18, 0],
      [L.rDome * 1.14, 0.032 * S],
      [L.rDome * 1.02, 0.068 * S],
      [L.rDome * 1.06, 0.092 * S],
      [0, 0.092 * S]
    ], lodSeg(20, 14));
    const binnacleBase = markNamedPart(makeMesh('binnacle_collar', binnacleBaseGeo, matBrass));
    binnacleBase.position.set(0, L.crownY - 0.010 * S, L.hoodZ);
    animGroup.add(binnacleBase);
    binnacleBaseGeo.dispose();

    const dialPlateGeo = new THREE.CylinderGeometry(L.rDome * 0.90, L.rDome * 0.90, 0.014 * S, lodSeg(18, 12));
    const dialPlate = makeMesh('compass_dial_plate', dialPlateGeo, matTrim);
    dialPlate.position.set(0, L.crownY + 0.084 * S, L.hoodZ);
    animGroup.add(dialPlate);
    dialPlateGeo.dispose();

    mountSurfaceDecal('compass_rose_decal', dialPlate, matCompassDial, [L.rDome * 1.62, L.rDome * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const domeGeo = new THREE.SphereGeometry(L.rDome, lodSeg(20, 14), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.52);
    const domeMesh = markNamedPart(makeMesh('binnacle_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.crownY + 0.080 * S, L.hoodZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.145 * S, L.hoodZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));

    const gyroRingGeo = new THREE.TorusGeometry(L.rDome * 0.56, 0.010 * S, 8, lodSeg(20, 14));
    const gyroRing = makeMesh('nav_gyro_ring', gyroRingGeo, matGlow, false);
    gyroRing.rotation.x = Math.PI * 0.35;
    corePivot.add(gyroRing);
    gyroRingGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const coreCrystal = makeMesh('nav_gyro_crystal', coreCrystalGeo, matGlow, false);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Asymmetric Port-Side Brass Sensor Mast
    const mastX = L.hoodW * 0.42;
    const mastStrut = makeStrutBetween('sensor_mast_post', [mastX, L.crownY - 0.012 * S, L.hoodZ - 0.04 * S], [mastX + 0.025 * S, L.crownY + 0.24 * S, L.hoodZ - 0.06 * S], [0.016 * S, 0.011 * S], matBrass, {
      embedA: 0.018 * S, embedB: 0.012 * S, parent: animGroup
    });
    markNamedPart(mastStrut);

    const beaconGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const beacon = makeMesh('sensor_mast_beacon', beaconGeo, matGlow, false);
    beacon.position.set(mastX + 0.025 * S, L.crownY + 0.255 * S, L.hoodZ - 0.06 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.76, 0.038 * S, L.hoodD * 0.78, 0.010 * S, 2, 2.4));
    const capMesh = markNamedPart(makeMesh('hood_low_profile_cap', capGeo, matTrim));
    capMesh.position.set(0, L.crownY + 0.012 * S, L.hoodZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const capStripGeo = makeRoundedBox(L.hoodW * 0.48, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
    const capStrip = makeMesh('hood_status_bar', capStripGeo, matGlow, false);
    capStrip.position.set(0, L.crownY + 0.032 * S, L.hoodZ + L.hoodD * 0.24);
    animGroup.add(capStrip);
    capStripGeo.dispose();
  }

  // 6. Articulated Center Steering Helm Wheel (Zeroed Rest Pose)
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.056 * S, 0.045 * S],
    [0.036 * S, 0.065 * S],
    [0.034 * S, 0.165 * S],
    [0, 0.165 * S]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('helm_shaft_housing', shaftGeo, matBrass));
  shaftMesh.rotation.x = Math.PI * 0.5;
  shaftMesh.position.set(0, L.wheelY, L.deckD * 0.5 - 0.015 * S);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const helmWheelPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'steering_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const helmWheelOffset = makeOffsetGroup(helmWheelPivot, 'helm_wheel_preview_offset', {
    rot: [0, 0, (throttlePosition - 0.3) * 0.55]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.042 * S],
    [L.rHub, -0.036 * S],
    [L.rHub * 1.06, 0],
    [L.rHub * 0.92, 0.038 * S],
    [L.rHub * 0.52, 0.056 * S],
    [0, 0.062 * S]
  ], lodSeg(16, 12));
  const hubMesh = makeMesh('helm_wheel_hub', hubGeo, matBrass);
  hubMesh.rotation.x = Math.PI * 0.5;
  helmWheelOffset.add(hubMesh);
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.026 * S, lodSeg(10, 8), lodSeg(26, 18));
  const rimMesh = makeMesh('helm_wheel_rim', rimGeo, matWood);
  helmWheelOffset.add(rimMesh);
  rimGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rWheel * 0.78, 0.011 * S, 8, lodSeg(22, 16));
  const innerRing = makeMesh('helm_wheel_brass_ring', innerRingGeo, matBrass);
  helmWheelOffset.add(innerRing);
  innerRingGeo.dispose();

  const spokeCount = 8;
  const spokeGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.012 * S, L.rWheel * 0.65],
    [0.016 * S, L.rWheel * 0.95],
    [0.019 * S, L.rWheel + 0.045 * S],
    [0.012 * S, L.rWheel + 0.088 * S],
    [0, L.rWheel + 0.095 * S]
  ], lodSeg(10, 8));
  for (let si = 0; si < spokeCount; si++) {
    const ang = (si / spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`helm_spoke_${si + 1}`, spokeGeo, si % 2 === 0 ? matWood : matBrass);
    spoke.rotation.z = ang;
    helmWheelOffset.add(spoke);
  }
  spokeGeo.dispose();

  // 7. Articulated Engine Telegraph Throttle Lever (lever_pivot -> hinge_mechanism)
  const quadPts = [
    [-0.11 * S, 0],
    [0.11 * S, 0],
    [0.095 * S, 0.085 * S],
    [0.045 * S, 0.125 * S],
    [-0.045 * S, 0.125 * S],
    [-0.095 * S, 0.085 * S]
  ];
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadPts, 0.056 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const quadMesh = markNamedPart(makeMesh('telegraph_quadrant', quadGeo, matBrass));
  quadMesh.position.set(L.leverX, L.leverY - 0.016 * S, L.leverZ);
  animGroup.add(quadMesh);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY + 0.022 * S, L.leverZ], {
    role: 'throttle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: throttlePosition
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_angle_offset', {
    rot: [(throttlePosition - 0.5) * 1.15, 0, 0]
  });

  const armLen = 0.21 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(`throttle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.036 * S, 0, 0], [sx * 0.042 * S, armLen, 0], 0.011 * S, matSteel, {
      embedA: 0.015 * S, embedB: 0.012 * S, parent: leverOffset
    });
  }
  const handleGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.022 * S, -0.068 * S],
    [0.026 * S, -0.032 * S],
    [0.022 * S, 0],
    [0.026 * S, 0.032 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.072 * S]
  ], lodSeg(12, 8));
  const handleMesh = markNamedPart(makeMesh('throttle_t_handle', handleGeo, matWarn));
  handleMesh.rotation.z = Math.PI * 0.5;
  handleMesh.position.set(0, armLen, 0);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [-L.wingX, L.deckY + L.deckH + 0.018 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.wingX, L.deckY + L.deckH + 0.018 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hasNavDome ? L.crownY + 0.080 * S + L.rDome : L.crownY + 0.034 * S, L.hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh], {
    name: 'col_console_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodMesh, {
    name: 'col_console_hood',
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