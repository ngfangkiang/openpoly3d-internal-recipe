// Asset: cyberpunk_hologram_projector | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_hologram_projector',
  name: 'Cyberpunk Hologram Projector',
  pack: 'cyberpunk_district',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hologram_display', 'rotary_emitter', 'night_neon', 'equippable_sockets'],
  sceneTags: ['cyberpunk', 'hologram', 'projector', 'neon', 'scifi', 'kiosk', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Optical emitter focal point above the central lens for holographic or status VFX',
    port_a: 'Left lower chassis power conduit port for cyberpunk cables or energy pipes',
    port_b: 'Right lower chassis power conduit port for cyberpunk cables or energy pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyan',
      options: ['neon_cyan', 'arasaka_crimson', 'toxic_acid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasSideRelayAndCanopy: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Cyan Street Projector',
      values: { colorway: 'neon_cyan', accentColor: '', pedestalHeight: 1.05, hasSideRelayAndCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Plaza Emitter',
      values: { colorway: 'neon_cyan', accentColor: '', pedestalHeight: 0.80, hasSideRelayAndCanopy: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Crimson Corporate Pylon',
      values: { colorway: 'arasaka_crimson', accentColor: '', pedestalHeight: 1.35, hasSideRelayAndCanopy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Magenta Overdrive',
      values: { colorway: 'neon_cyan', accentColor: '#FF3B6B', pedestalHeight: 1.10, hasSideRelayAndCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Acid Bare Beacon',
      values: { colorway: 'toxic_acid', accentColor: '#FF9E2C', pedestalHeight: 1.20, hasSideRelayAndCanopy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyberpunk_neon_billboard',
    'cyberpunk_street_terminal',
    'cyberpunk_vending_kiosk',
    'cyberpunk_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeShockwaveRingGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyan', 'arasaka_crimson', 'toxic_acid'], 'neon_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.80, 1.35, 1.05);
  const hasSideRelayAndCanopy = options.hasSideRelayAndCanopy !== undefined ? Boolean(options.hasSideRelayAndCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasSideRelayAndCanopy, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    neon_cyan:       { chassis: '#343C4A', plinth: '#2A2F38', armor: '#4B5566', metal: '#8F9EAD', brass: '#D4A24C', glow: '#00E5FF', secondaryGlow: '#FF3B6B' },
    arasaka_crimson: { chassis: '#2D313A', plinth: '#23262E', armor: '#7D2936', metal: '#98A2AE', brass: '#D69F4C', glow: '#FF3B6B', secondaryGlow: '#FF9E2C' },
    toxic_acid:      { chassis: '#313936', plinth: '#262C2A', armor: '#48594E', metal: '#8E9B94', brass: '#C9A84C', glow: '#39FF88', secondaryGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const pedH = pedestalHeight * S;
  const deckH = 0.14 * S;
  const pedBaseY = plinthH - 0.02 * S;
  const deckBaseY = pedBaseY + pedH - 0.02 * S;
  const deckTopY = deckBaseY + deckH;

  const L = strictLayout({
    S,
    plinthW: 1.26 * S, plinthH, plinthD: 1.26 * S,
    pedW: 0.78 * S, pedH, pedD: 0.78 * S, pedTaper: 0.90, pedBaseY,
    deckW: 0.88 * S, deckH, deckD: 0.88 * S, deckBaseY, deckTopY,
    rLens: 0.22 * S,
    rOuterRing: 0.37 * S,
    rInnerRing: 0.27 * S,
    ringOuterY: deckTopY + 0.075 * S,
    ringInnerY: deckTopY + 0.135 * S,
    coreY: deckTopY + 0.04 * S,
    holoCenterY: deckTopY + 0.66 * S,
    rHoloCore: 0.21 * S,
    rPort: 0.078 * S,
    rBolt: 0.015 * S,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.60, 2.42)
  });

  const matPlinth = makeMat('mat_proj_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matChassis = makeMat('mat_proj_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.80, metalness: 0.06, microKind: 'panel_lines'
  });
  const matArmor = makeMat('mat_proj_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.46, metalness: 0.22, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_proj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_proj_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_proj_glass', 'glass_clear', {
    color: '#A5E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_proj_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_proj_beacon', 'emissive_core', {
    color: pal.secondaryGlow, roughness: 0.14, metalness: 0.10,
    emissive: pal.secondaryGlow, emissiveIntensity: nightMode ? 1.40 : 0.35,
    dayEmissive: pal.secondaryGlow, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.secondaryGlow, nightEmissiveIntensity: 1.40
  });
  const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.72,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matHoloHalo = makeMat('mat_holo_halo', 'glass_clear', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const scanTex = makeVfxAlphaGradient('rune_ring', {
    size: 256, wrap: 'repeat', steps: 6, colorRamp: ['#FFFFFF', glowHex, glowHex, '#003B5C']
  });
  const matHoloScan = makeMat('mat_holo_scan', 'emissive_core', {
    color: glowHex, map: scanTex, alphaTest: 0.35, transparent: false,
    side: THREE.DoubleSide, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.62,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloScan, { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.82, 1.18] });

  const matScreenDecal = makeCanvasDecal('mat_proj_screen_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: '#0E1724', primaryColor: glowHex, accentColor: pal.secondaryGlow
    });
    ctx2d.fillStyle = 'rgba(10, 18, 28, 0.78)';
    ctx2d.fillRect(36, 44, w - 72, 110);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(36, 44, w - 72, 110);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOLO-MK4', w * 0.5, 108, w - 96);
    ctx2d.fillStyle = pal.secondaryGlow;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SYNC 99.4% // ACTIVE', w * 0.5, 142, w - 96);
    for (let i = 0; i < 6; i++) {
      const barH = 38 + ((i * 29) % 84);
      ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.secondaryGlow;
      ctx2d.fillRect(62 + i * 66, h - 56 - barH, 42, barH);
    }
  }, {
    width: 512, height: 512, roughness: 0.20, metalness: 0.12, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_proj_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.45, h); ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#151922';
    ctx2d.fillRect(22, h * 0.24, w - 44, h * 0.52);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPTICAL CLASS 4', w * 0.5, h * 0.58, w - 60);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_proj_plinth) matByName.mat_proj_plinth.color.set(p.plinth);
    if (matByName.mat_proj_chassis) matByName.mat_proj_chassis.color.set(p.chassis);
    if (matByName.mat_proj_armor) matByName.mat_proj_armor.color.set(p.armor);
    if (matByName.mat_proj_metal) matByName.mat_proj_metal.color.set(p.metal);
    if (matByName.mat_proj_brass) matByName.mat_proj_brass.color.set(p.brass);
    if (matByName.mat_proj_emissive) {
      matByName.mat_proj_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_proj_emissive, gHex, 0.48);
      setNightEmissive(matByName.mat_proj_emissive, gHex, 1.55);
    }
    if (matByName.mat_proj_beacon) {
      matByName.mat_proj_beacon.color.set(p.secondaryGlow);
      setDayEmissive(matByName.mat_proj_beacon, p.secondaryGlow, 0.35);
      setNightEmissive(matByName.mat_proj_beacon, p.secondaryGlow, 1.40);
    }
    if (matByName.mat_holo_core) {
      matByName.mat_holo_core.color.set(gHex);
      setDayEmissive(matByName.mat_holo_core, gHex, 0.72);
      setNightEmissive(matByName.mat_holo_core, gHex, 1.65);
    }
    if (matByName.mat_holo_halo) {
      matByName.mat_holo_halo.color.set(gHex);
      setDayEmissive(matByName.mat_holo_halo, gHex, 0.45);
      setNightEmissive(matByName.mat_holo_halo, gHex, 1.15);
    }
    if (matByName.mat_holo_scan) {
      matByName.mat_holo_scan.color.set(gHex);
      setDayEmissive(matByName.mat_holo_scan, gHex, 0.62);
      setNightEmissive(matByName.mat_holo_scan, gHex, 1.50);
    }
    if (matByName.mat_proj_screen_decal) {
      setDayEmissive(matByName.mat_proj_screen_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_proj_screen_decal, gHex, 1.05);
    }
  });

  // 1. Primary Plinth & Armored Pedestal
  const plinthMesh = markNamedPart(makeMesh(
    'proj_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, L.smoothness, 0.94),
    matPlinth
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const subPlinth = makeMesh(
    'proj_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.16 * S, 0.09 * S, L.pedD + 0.16 * S, 0.03 * S, 2, L.smoothness, 0.92)),
    matArmor
  );
  subPlinth.position.set(0, L.plinthH + 0.025 * S, 0);
  animGroup.add(subPlinth);

  const pedMesh = markNamedPart(makeMesh(
    'proj_pedestal_body',
    makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, L.smoothness, L.pedTaper),
    matChassis
  ));
  pedMesh.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.plinthH + 0.025 * S, 0.22 * S, 0.025 * S, 2, 2.5));
  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.pedH * 0.86, 0.095 * S, 0.018 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`proj_bumper_${tag}`, bumperGeo, matArmor);
      bumper.position.set(sx * (L.plinthW * 0.45), (L.plinthH + 0.025 * S) * 0.5, sz * (L.plinthD * 0.45));
      animGroup.add(bumper);

      const rib = makeMesh(`proj_corner_rib_${tag}`, cornerRibGeo, matMetal);
      rib.position.set(sx * (L.pedW * 0.455), L.pedBaseY + L.pedH * 0.5, sz * (L.pedD * 0.455));
      animGroup.add(rib);

      const bolt = makeMesh(`proj_corner_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.pedW * 0.49), L.pedBaseY + L.pedH * 0.86, sz * (L.pedD * 0.49));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose(); cornerRibGeo.dispose(); boltGeo.dispose();

  // 2. Upper Emitter Deck & Optical Housing (Top-Down Focal Detail)
  const deckMesh = markNamedPart(makeMesh(
    'proj_emitter_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, L.smoothness, 1.04)),
    matArmor
  ));
  deckMesh.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);

  const deckNeonStripGeo = makeRoundedBox(L.deckW * 0.52, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`proj_deck_strip_${sz > 0 ? 'f' : 'b'}`, deckNeonStripGeo, matEmissive, false);
    strip.position.set(0, L.deckBaseY + L.deckH * 0.5, sz * (L.deckD * 0.5 + 0.008 * S));
    animGroup.add(strip);
  }
  deckNeonStripGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.48, 0], [L.rLens * 1.42, 0.055 * S],
    [L.rLens * 1.12, 0.072 * S], [L.rLens * 1.02, 0.025 * S], [0, 0.025 * S]
  ], 24);
  const bezelMesh = markNamedPart(makeMesh('proj_lens_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, L.deckTopY - 0.012 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 3. Front Recessed Control Console & 512px Cyber Decal
  const consoleY = L.pedBaseY + L.pedH * 0.54;
  const taperAtConsole = 1 - (1 - L.pedTaper) * ((consoleY - L.pedBaseY) / L.pedH);
  const consoleZ = L.pedD * 0.5 * taperAtConsole + 0.045 * S;
  const consolePanel = markNamedPart(makeMesh(
    'proj_front_console',
    makeRecessedPanel(0.46 * S, 0.44 * S, 0.11 * S, 0.042 * S, 0.045 * S, 0.014 * S, { face: '+z' }),
    matArmor
  ));
  consolePanel.position.set(0, consoleY, consoleZ);
  animGroup.add(consolePanel);

  mountSurfaceDecal('proj_front_screen', consolePanel, matScreenDecal, [0.34 * S, 0.32 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.006 * S, parent: animGroup
  });

  const hazardPlate = makeMesh(
    'proj_front_hazard_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.12 * S, 0.036 * S, 0.008 * S, 1, 2.5)),
    matMetal
  );
  hazardPlate.position.set(0, L.pedBaseY + L.pedH * 0.18, L.pedD * 0.5 + 0.012 * S);
  animGroup.add(hazardPlate);
  mountSurfaceDecal('proj_front_hazard_decal', hazardPlate, matHazardDecal, [0.33 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Rear Cooling Bay, Louver Slats & Twin Conduits (Back-3/4 Polish)
  const backBayY = L.pedBaseY + L.pedH * 0.52;
  const taperAtBack = 1 - (1 - L.pedTaper) * ((backBayY - L.pedBaseY) / L.pedH);
  const backBayZ = -(L.pedD * 0.5 * taperAtBack + 0.045 * S);
  const backVentBay = markNamedPart(makeMesh(
    'proj_back_vent_bay',
    makeRecessedPanel(0.46 * S, 0.48 * S, 0.10 * S, 0.045 * S, 0.048 * S, 0.012 * S, { face: '-z' }),
    matArmor
  ));
  backVentBay.position.set(0, backBayY, backBayZ);
  animGroup.add(backVentBay);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`proj_back_louver_${i + 1}`, louverGeo, matMetal);
    slat.position.set(0, backBayY + (i - 1) * 0.11 * S, backBayZ - 0.022 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * 0.16 * S, backBayY - 0.22 * S, backBayZ + 0.01 * S],
      [sx * 0.21 * S, backBayY - 0.34 * S, backBayZ - 0.07 * S],
      [sx * 0.24 * S, L.plinthH + 0.02 * S, -(L.pedD * 0.5 + 0.06 * S)]
    ];
    const cable = makeMesh(
      `proj_back_cable_${sx > 0 ? 'l' : 'r'}`,
      makeTaperedTube(cablePts, [0.022 * S, 0.024 * S, 0.022 * S], 10, 8),
      matBrass
    );
    animGroup.add(cable);
  }

  // 5. Side Conduit Ports (Hosting port_a & port_b)
  const portGeo = makeLatheProfile([
    [0, 0], [L.rPort, 0], [L.rPort, 0.04 * S], [L.rPort * 0.78, 0.055 * S],
    [L.rPort * 0.78, 0.095 * S], [L.rPort * 0.52, 0.095 * S], [0, 0.08 * S]
  ], 16);
  const portY = L.pedBaseY + L.pedH * 0.28;
  const taperAtPort = 1 - (1 - L.pedTaper) * ((portY - L.pedBaseY) / L.pedH);
  const portX = L.pedW * 0.5 * taperAtPort - 0.015 * S;
  for (const sx of [-1, 1]) {
    const port = markNamedPart(makeMesh(`proj_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matBrass));
    port.position.set(sx * portX, portY, 0);
    port.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(port);
  }
  portGeo.dispose();

  // 6. Hero Asymmetry: Side Comms Relay & Rear Overhead Deflector Pylon
  const pylonNodes = [];
  if (hasSideRelayAndCanopy) {
    const relayX = L.pedW * 0.5 + 0.13 * S;
    const relayY = L.pedBaseY + L.pedH * 0.62;
    const relayPack = markNamedPart(makeMesh(
      'proj_side_relay_pack',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.26 * S, 0.025 * S, 2, 2.5)),
      matArmor
    ));
    relayPack.position.set(relayX, relayY, -0.04 * S);
    animGroup.add(relayPack);
    pylonNodes.push(relayPack);

    makeStrutBetween('proj_relay_mount_top', [L.pedW * 0.44, relayY + 0.09 * S, -0.04 * S], [relayX, relayY + 0.09 * S, -0.04 * S], 0.024 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('proj_relay_mount_bot', [L.pedW * 0.44, relayY - 0.09 * S, -0.04 * S], [relayX, relayY - 0.09 * S, -0.04 * S], 0.024 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

    const antMastGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.022 * S, 0.14 * S], [0.012 * S, 0.44 * S], [0, 0.45 * S]
    ], 10);
    const antMast = markNamedPart(makeMesh('proj_relay_antenna', antMastGeo, matMetal));
    antMast.position.set(relayX + 0.02 * S, relayY + 0.15 * S, -0.09 * S);
    animGroup.add(antMast);
    antMastGeo.dispose();

    const antBeacon = makeMesh('proj_relay_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matBeacon, false);
    antBeacon.position.set(relayX + 0.02 * S, relayY + 0.60 * S, -0.09 * S);
    animGroup.add(antBeacon);

    const pylonPts = [
      [0, L.deckBaseY + 0.04 * S, -(L.deckD * 0.46)],
      [0, L.deckTopY + 0.34 * S, -(L.rOuterRing + 0.20 * S)],
      [0, L.holoCenterY + 0.38 * S, -(L.rOuterRing + 0.14 * S)],
      [0, L.holoCenterY + 0.56 * S, -0.08 * S]
    ];
    const rearPylon = markNamedPart(makeMesh(
      'proj_rear_gantry_arm',
      makeTaperedTube(pylonPts, [0.068 * S, 0.056 * S, 0.048 * S, 0.042 * S], 14, 8, { profile: 'rect', aspect: 1.35 }),
      matChassis
    ));
    animGroup.add(rearPylon);
    pylonNodes.push(rearPylon);

    const canopyCap = markNamedPart(makeMesh(
      'proj_overhead_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.28 * S, 0.022 * S, 2, 2.5, 0.88)),
      matArmor
    ));
    canopyCap.position.set(0, L.holoCenterY + 0.56 * S, 0);
    animGroup.add(canopyCap);
    pylonNodes.push(canopyCap);

    const capLens = makeMesh('proj_overhead_lens', new THREE.CylinderGeometry(0.075 * S, 0.055 * S, 0.028 * S, 12), matEmissive, false);
    capLens.position.set(0, L.holoCenterY + 0.515 * S, 0);
    animGroup.add(capLens);
  }

  // 7. Rotary Emitter Rig Hierarchy (Zeroed Rest Pose)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringOuterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const octPts = (rad) => Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    return [Math.cos(a) * rad, Math.sin(a) * rad];
  });
  const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.rOuterRing), 0.046 * S, 0.008 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [octPts(L.rOuterRing * 0.80)] }
  ));
  const outerRingMesh = makeMesh('proj_outer_gimbal_ring', outerRingGeo, matMetal);
  ringOuterPivot.add(outerRingMesh);
  outerRingGeo.dispose();

  const emitterPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.095 * S, 0.012 * S, 1, 2.5));
  const podTipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const px = Math.cos(ang) * (L.rOuterRing * 0.90);
    const pz = Math.sin(ang) * (L.rOuterRing * 0.90);
    const pod = makeMesh(`proj_outer_pod_${i + 1}`, emitterPodGeo, matArmor);
    pod.position.set(px, 0.025 * S, pz);
    pod.rotation.y = -ang + Math.PI * 0.5;
    ringOuterPivot.add(pod);

    const tip = makeMesh(`proj_outer_pod_tip_${i + 1}`, podTipGeo, matEmissive, false);
    tip.position.set(Math.cos(ang) * (L.rOuterRing * 0.78), 0.042 * S, Math.sin(ang) * (L.rOuterRing * 0.78));
    ringOuterPivot.add(tip);
  }
  emitterPodGeo.dispose(); podTipGeo.dispose();

  // Bridge outer ring to emitter deck with 4 low struts on animGroup
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    makeStrutBetween(
      `proj_gimbal_collar_strut_${i + 1}`,
      [Math.cos(ang) * (L.rLens * 1.38), L.deckTopY - 0.01 * S, Math.sin(ang) * (L.rLens * 1.38)],
      [Math.cos(ang) * (L.rOuterRing * 0.88), L.ringOuterY - 0.012 * S, Math.sin(ang) * (L.rOuterRing * 0.88)],
      0.018 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
    );
  }

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringInnerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -24, spinAxis: 'y' }
  }));

  const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octPts(L.rInnerRing), 0.032 * S, 0.006 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [octPts(L.rInnerRing * 0.78)] }
  ));
  const innerRingMesh = makeMesh('proj_inner_focus_ring', innerRingGeo, matBrass);
  ringInnerPivot.add(innerRingMesh);
  innerRingGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const prism = makeMesh(`proj_focus_prism_${i + 1}`, prismGeo, matEmissive, false);
    prism.position.set(Math.cos(ang) * (L.rInnerRing * 0.88), 0.022 * S, Math.sin(ang) * (L.rInnerRing * 0.88));
    ringInnerPivot.add(prism);
  }
  prismGeo.dispose();

  // 8. Central Energy Core Pivot & Optical Lens
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));

  const emitterDisc = makeMesh('proj_emitter_aperture', new THREE.CylinderGeometry(L.rLens * 0.88, L.rLens * 0.88, 0.024 * S, 16), matEmissive, false);
  emitterDisc.position.set(0, 0.004 * S, 0);
  corePivot.add(emitterDisc);

  const lensDomeGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.96, 0], [L.rLens * 0.86, 0.048 * S], [L.rLens * 0.45, 0.088 * S], [0, 0.10 * S]
  ], 20);
  const lensDome = makeMesh('proj_optical_dome', lensDomeGeo, matGlass, false);
  lensDome.position.set(0, 0.012 * S, 0);
  corePivot.add(lensDome);
  lensDomeGeo.dispose();

  // 9. Levitating Hologram Projection Assembly (float_pivot + allowFloat = true)
  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.holoCenterY, 0], {
    role: 'vfx_floater',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.06 * S, 0.06 * S] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.75 }
  }));

  const holoGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHoloCore, 0)));
  const holoPair = makeVolumetricShellPair('proj_holo_core', holoGeo, matHoloCore, matHoloHalo, {
    coreScale: 0.76, gltfSafeOpaqueCore: true
  });
  holoPair.coreMesh.userData.allowFloat = true;
  holoPair.haloMesh.userData.allowFloat = true;
  floatPivot.add(holoPair.group);
  holoGeo.dispose();

  const scanRingGeo1 = makeShockwaveRingGeo(L.rHoloCore * 1.18, L.rHoloCore * 1.56, 0.03 * S, {
    radialSeg: 28, ringSeg: 2, waveCount: 6, waveAmp: 0.012 * S
  });
  const scanRing1 = makeMesh('proj_holo_ring_outer', scanRingGeo1, matHoloScan, false);
  scanRing1.rotation.set(0.32, 0, 0.18);
  scanRing1.userData.allowFloat = true;
  floatPivot.add(scanRing1);
  scanRingGeo1.dispose();

  const scanRingGeo2 = makeShockwaveRingGeo(L.rHoloCore * 1.02, L.rHoloCore * 1.32, 0.024 * S, {
    radialSeg: 24, ringSeg: 2, waveCount: 4, waveAmp: 0.010 * S
  });
  const scanRing2 = makeMesh('proj_holo_ring_inner', scanRingGeo2, matHoloScan, false);
  scanRing2.rotation.set(-0.48, 0.4, -0.26);
  scanRing2.userData.allowFloat = true;
  floatPivot.add(scanRing2);
  scanRingGeo2.dispose();

  const beamBandGeo = makeShockwaveRingGeo(L.rLens * 0.72, L.rHoloCore * 1.28, 0.24 * S, {
    radialSeg: 24, ringSeg: 2, waveCount: 8, waveAmp: 0.006 * S
  });
  const beamBand = makeMesh('proj_holo_beam_collar', beamBandGeo, matHoloScan, false);
  beamBand.position.set(0, -0.34 * S, 0);
  beamBand.userData.allowFloat = true;
  floatPivot.add(beamBand);
  beamBandGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('vfx_origin', corePivot, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('port_a', animGroup, [portX + 0.095 * S, portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-(portX + 0.095 * S), portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, pedMesh, deckMesh], {
    name: 'col_projector_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (pylonNodes.length > 0) {
    addAutoCollider(pylonNodes, {
      name: 'col_projector_pylon',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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