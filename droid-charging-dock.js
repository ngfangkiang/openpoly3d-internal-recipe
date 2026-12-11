// Asset: droid_charging_dock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated overhead charging yoke (lid_pivot), prismatic clamp latch, & modular side power cells.

export const meta = {
  id: 'droid_charging_dock',
  name: 'Droid Charging Dock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'recharge_station', 'customizable_colorway'],
  sceneTags: ['scifi', 'retro_tech', 'droid', 'charging', 'dock', 'station', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of inductive charging pad for standing droids or power pickups',
    top_stack: 'Top crown of articulated charging yoke for beacons or small props',
    slot_1: 'Right flank utility rail for diagnostic tools or battery canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'industrial_amber', 'cyber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasSidePowerCells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Orbital White Dock',
      values: { colorway: 'orbital_white', accentColor: '', dockHeight: 1.55, hasSidePowerCells: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Service Bay',
      values: { colorway: 'cyber_slate', accentColor: '', dockHeight: 1.25, hasSidePowerCells: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Rig',
      values: { colorway: 'industrial_amber', accentColor: '', dockHeight: 1.90, hasSidePowerCells: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharge Night Bay',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', dockHeight: 1.55, hasSidePowerCells: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Slim Telemetry Dock',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', dockHeight: 1.70, hasSidePowerCells: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'utility_service_droid',
    'portable_fusion_cell',
    'wall_diagnostics_terminal',
    'heavy_power_conduit_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'cyber_slate'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dockHeight = clamp(options.dockHeight, 1.20, 1.95, 1.55);
  const hasSidePowerCells = options.hasSidePowerCells !== undefined ? Boolean(options.hasSidePowerCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dockHeight, hasSidePowerCells, openAmount, nightMode, scale: scaleVal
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
    orbital_white:    { body: '#E6ECEF', trim: '#3E4754', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038', hazard: '#FF9E2C', glow: '#00E5FF' },
    industrial_amber: { body: '#D98A2B', trim: '#383E46', metal: '#9EAAB8', brass: '#E2B454', rubber: '#262A30', hazard: '#C93B4B', glow: '#FF9E2C' },
    cyber_slate:      { body: '#4A5568', trim: '#28303B', metal: '#A8B6C6', brass: '#C99746', rubber: '#1F242B', hazard: '#FF3B6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.20, 2.60, 2.40);
  const footH = 0.044 * S;
  const baseW = 1.06 * S;
  const baseH = 0.135 * S;
  const baseD = 1.02 * S;
  const baseCenterZ = 0.04 * S;
  const padTopY = footH + baseH;
  const padCenterZ = baseCenterZ + 0.14 * S;
  const rPad = 0.34 * S;

  const towerW = 0.64 * S;
  const towerD = 0.28 * S;
  const towerZ = baseCenterZ - baseD * 0.5 + towerD * 0.5 + 0.045 * S;
  const towerFrontZ = towerZ + towerD * 0.5;
  const towerBackZ = towerZ - towerD * 0.5;
  const towerH = Math.max(0.95 * S, dockHeight * S - padTopY);
  const towerTopY = padTopY + towerH;

  const hingeY = towerTopY - 0.13 * S;
  const hingeZ = towerFrontZ + 0.018 * S;
  const yokeReachZ = 0.52 * S;
  const yokeTopLocalY = 0.095 * S;
  const yokeCenterLocalZ = yokeReachZ * 0.78;
  const clampRestZ = padCenterZ + rPad + 0.035 * S;
  const clampSlideMax = 0.13 * S;

  const rCell = 0.092 * S;
  const cellH = 0.52 * S;
  const cellOffsetX = baseW * 0.5 - 0.085 * S;
  const cellCenterZ = towerZ + 0.06 * S;

  const L = strictLayout({
    S, sm, footH, baseW, baseH, baseD, baseCenterZ, padTopY, padCenterZ, rPad,
    towerW, towerD, towerZ, towerFrontZ, towerBackZ, towerH, towerTopY,
    hingeY, hingeZ, yokeReachZ, yokeTopLocalY, yokeCenterLocalZ,
    clampRestZ, clampSlideMax, rCell, cellH, cellOffsetX, cellCenterZ,
    hasSidePowerCells
  });

  const matBody = makeMat('mat_dock_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dock_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.24,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_dock_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_dock_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
    color: '#9EE2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_dock_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A6B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('DOCK-07 READY', 28, 58, w - 56);

    ctx2d.fillStyle = '#90B8D4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('INDUCTIVE BUS  48.2V', 28, 96, w - 56);

    const barX = 28;
    const barY = 122;
    const barW = w - 56;
    const barH = 44;
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(barX, barY, barW, barH);
    const segCount = 8;
    const segGap = 8;
    const segW = (barW - 16 - segGap * (segCount - 1)) / segCount;
    for (let i = 0; i < segCount; i++) {
      ctx2d.fillStyle = i < 6 ? '#00E5FF' : '#1A3448';
      ctx2d.fillRect(barX + 8 + i * (segW + segGap), barY + 8, segW, barH - 16);
    }

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CHARGE 78%  TEMP 34C', 28, 212, w - 56);
  }, {
    width: 512, height: 256,
    roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matRearStencil = makeCanvasDecal('mat_dock_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.fillStyle = '#181C22';
    for (let i = -1; i < 9; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, 0);
      ctx2d.lineTo(i * 42 + 20, 0);
      ctx2d.lineTo(i * 42 + 6, 26);
      ctx2d.lineTo(i * 42 - 14, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6ECEF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HV-48V SERVICE', 20, 74, w - 40);
    ctx2d.fillStyle = '#9EAAB8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LOCKOUT BEFORE OPEN', 20, 104, w - 40);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dock_body) matByName.mat_dock_body.color.set(p.body);
    if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
    if (matByName.mat_dock_metal) matByName.mat_dock_metal.color.set(p.metal);
    if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
    if (matByName.mat_dock_rubber) matByName.mat_dock_rubber.color.set(p.rubber);
    if (matByName.mat_dock_hazard) matByName.mat_dock_hazard.color.set(p.hazard);
    if (matByName.mat_dock_glow) {
      matByName.mat_dock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dock_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_dock_glow, gHex, 1.45);
    }
    if (matByName.mat_dock_screen_decal) {
      setDayEmissive(matByName.mat_dock_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_dock_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // ---- Primary Massing: Leveling Feet, Platform Deck & Front Drive-Up Ramp ----
  const baseParts = [];
  const footGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S],
    [0.056 * S, L.footH], [0.048 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.11 * S), 0, L.baseCenterZ + sz * (L.baseD * 0.5 - 0.11 * S));
      animGroup.add(foot);
      baseParts.push(foot);
    }
  }
  footGeo.dispose();

  const platformGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, {
    segments: 2, smoothness: L.sm, taper: 0.96, taperAnchor: 'bottom'
  }));
  const platformMesh = markNamedPart(makeMesh('dock_platform', platformGeo, matTrim));
  platformMesh.position.set(0, L.footH + L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(platformMesh);
  baseParts.push(platformMesh);
  platformGeo.dispose();

  const deckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.90, 0.026 * S, L.baseD * 0.88, 0.012 * S, {
    segments: 2, smoothness: L.sm
  }));
  const deckCap = makeMesh('dock_deck_plate', deckCapGeo, matBody);
  deckCap.position.set(0, L.padTopY + 0.008 * S, L.baseCenterZ + 0.01 * S);
  animGroup.add(deckCap);
  baseParts.push(deckCap);
  deckCapGeo.dispose();

  const rampLen = 0.24 * S;
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [rampLen, 0], [rampLen, 0.018 * S], [0, L.padTopY - 0.010 * S]],
    L.baseW * 0.66, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rampMesh = markNamedPart(makeMesh('dock_front_ramp', rampGeo, matMetal));
  rampMesh.position.set(0, 0, L.baseCenterZ + L.baseD * 0.5 - 0.024 * S);
  animGroup.add(rampMesh);
  baseParts.push(rampMesh);
  rampGeo.dispose();

  // ---- Inductive Charging Pad & Wheel Chocks ----
  const padBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPad + 0.032 * S, 0], [L.rPad + 0.024 * S, 0.028 * S],
    [L.rPad - 0.018 * S, 0.034 * S], [L.rPad - 0.028 * S, 0.018 * S], [0, 0.018 * S]
  ], 24));
  const padBezel = markNamedPart(makeMesh('dock_charge_bezel', padBezelGeo, matMetal));
  padBezel.position.set(0, L.padTopY + 0.014 * S, L.padCenterZ);
  animGroup.add(padBezel);
  padBezelGeo.dispose();

  const padCenterGeo = makeLatheProfile([
    [0, 0], [L.rPad - 0.068 * S, 0], [L.rPad - 0.074 * S, 0.020 * S], [0, 0.020 * S]
  ], 20);
  const padCenter = makeMesh('dock_charge_core_plate', padCenterGeo, matRubber);
  padCenter.position.set(0, L.padTopY + 0.024 * S, L.padCenterZ);
  animGroup.add(padCenter);
  padCenterGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rPad - 0.042 * S, 0.012 * S, 10, 28);
  const glowRing = markNamedPart(makeMesh('dock_charge_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.padTopY + 0.036 * S, L.padCenterZ);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.34 * S, 0.014 * S, {
    segments: 2, smoothness: L.sm, taper: 0.88, taperAnchor: 'bottom'
  }));
  const chockCapGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, L.sm);
  for (const sx of [-1, 1]) {
    const chock = makeMesh(`dock_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matTrim);
    chock.position.set(sx * (L.rPad + 0.095 * S), L.padTopY + 0.038 * S, L.padCenterZ);
    animGroup.add(chock);
    const chockCap = makeMesh(`dock_chock_stripe_${sx > 0 ? 'l' : 'r'}`, chockCapGeo, matHazard);
    chockCap.position.set(sx * (L.rPad + 0.095 * S), L.padTopY + 0.072 * S, L.padCenterZ);
    animGroup.add(chockCap);
  }
  chockGeo.dispose(); chockCapGeo.dispose();

  // ---- Prismatic Front Magnetic Clamp Latch ----
  const clampPivot = markNamedPart(mountPivotAtLocal('clamp_slide_pivot', animGroup, [0, L.padTopY + 0.036 * S, L.clampRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.clampSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const clampOffset = makeOffsetGroup(clampPivot, 'clamp_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * (L.clampSlideMax * 0.92)]
  });
  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.044 * S, 0.062 * S, 0.012 * S, 2, L.sm));
  const clampBar = markNamedPart(makeMesh('dock_front_clamp', clampBarGeo, matMetal));
  clampBar.position.set(0, 0.012 * S, 0);
  clampOffset.add(clampBar);
  clampBarGeo.dispose();

  const clampPadGeo = makeRoundedBox(0.16 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, L.sm);
  const clampPad = makeMesh('dock_clamp_indicator', clampPadGeo, matHazard);
  clampPad.position.set(0, 0.026 * S, 0.028 * S);
  clampOffset.add(clampPad);
  clampPadGeo.dispose();

  // ---- Vertical Charging Spine Tower, Telemetry Console & Rear Heatsink ----
  const towerParts = [];
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH + 0.024 * S, L.towerD, 0.032 * S, {
    segments: 2, smoothness: L.sm, taper: 0.92, taperAnchor: 'bottom'
  }));
  const towerMesh = markNamedPart(makeMesh('dock_tower_spine', towerGeo, matBody));
  towerMesh.position.set(0, L.padTopY + L.towerH * 0.5 - 0.012 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerParts.push(towerMesh);
  towerGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.towerH * 0.84, L.towerD * 0.72, 0.012 * S, 1, L.sm));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`dock_tower_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.towerW * 0.5 - 0.014 * S), L.padTopY + L.towerH * 0.46, L.towerZ);
    animGroup.add(rib);
    towerParts.push(rib);
  }
  sideRibGeo.dispose();

  // Front Recessed Telemetry Bay (proud of tapered front wall for zero Z-fighting)
  const bayW = L.towerW * 0.78;
  const bayH = Math.min(0.42 * S, L.towerH * 0.34);
  const bayD = 0.072 * S;
  const bayRecess = 0.042 * S;
  const bayCenterY = L.padTopY + L.towerH * 0.62;
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.034 * S, bayRecess, 0.010 * S, { upAxis: '+z' }));
  const bayMesh = markNamedPart(makeMesh('dock_console_bay', bayGeo, matTrim));
  bayMesh.position.set(0, bayCenterY, L.towerFrontZ + bayD * 0.5 - 0.018 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const screenW = bayW - 0.076 * S;
  const screenH = bayH - 0.076 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.014 * S, 0.004 * S, 1, L.sm);
  const screenBack = makeMesh('dock_screen_backing', screenBackGeo, matRubber);
  screenBack.position.set(0, bayCenterY, L.towerFrontZ + bayD - bayRecess - 0.012 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('dock_hud_screen', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW + 0.006 * S, screenH + 0.006 * S, 0.008 * S, 0.003 * S, 1, L.sm);
  const screenGlass = makeMesh('dock_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, bayCenterY, L.towerFrontZ + bayD - 0.022 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile Control Strip & Asymmetric Emergency Stop
  const ctrlY = bayCenterY - bayH * 0.5 - 0.068 * S;
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW * 0.94, 0.088 * S, 0.044 * S, 0.010 * S, 1, L.sm));
  const ctrlPlate = makeMesh('dock_control_strip', ctrlPlateGeo, matTrim);
  ctrlPlate.position.set(0, ctrlY, L.towerFrontZ + 0.008 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const btnGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, L.sm);
  for (let i = 0; i < 3; i++) {
    const bx = -bayW * 0.30 + i * 0.072 * S;
    const btn = makeMesh(`dock_status_btn_${i + 1}`, btnGeo, i === 0 ? matGlow : matMetal, i !== 0);
    btn.position.set(bx, ctrlY, L.towerFrontZ + 0.028 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const estopCollarGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.032 * S, 0.016 * S], [0, 0.016 * S]], 14);
  const estopCollar = makeMesh('dock_estop_collar', estopCollarGeo, matBrass);
  estopCollar.rotation.x = Math.PI / 2;
  estopCollar.position.set(bayW * 0.30, ctrlY, L.towerFrontZ + 0.022 * S);
  animGroup.add(estopCollar);
  estopCollarGeo.dispose();

  const estopCapGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.026 * S, 0.016 * S], [0.024 * S, 0.028 * S], [0, 0.030 * S]], 14);
  const estopCap = makeMesh('dock_estop_button', estopCapGeo, matHazard);
  estopCap.rotation.x = Math.PI / 2;
  estopCap.position.set(bayW * 0.30, ctrlY, L.towerFrontZ + 0.030 * S);
  animGroup.add(estopCap);
  estopCapGeo.dispose();

  // Lower Front Spine Magnetic Coupler & Brass Contact Pins
  const couplerY = L.padTopY + L.towerH * 0.24;
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.064 * S, 0.016 * S, 2, L.sm));
  const coupler = markNamedPart(makeMesh('dock_spine_coupler', couplerGeo, matMetal));
  coupler.position.set(0, couplerY, L.towerFrontZ + 0.012 * S);
  animGroup.add(coupler);
  couplerGeo.dispose();

  const pinGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.038 * S], [0.010 * S, 0.048 * S], [0, 0.048 * S]], 12);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`dock_contact_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(sx * 0.072 * S, couplerY, L.towerFrontZ + 0.032 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Back-3/4 Polish: Recessed Rear Heatsink Louvers, Power Junction Box, Cables & Stencil
  const ventW = L.towerW * 0.72;
  const ventH = L.towerH * 0.36;
  const ventY = L.padTopY + L.towerH * 0.64;
  const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ventW, ventH, 0.056 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }));
  const ventMesh = markNamedPart(makeMesh('dock_rear_vent_bay', ventGeo, matTrim));
  ventMesh.position.set(0, ventY, L.towerBackZ - 0.010 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const finGeo = makeRoundedBox(ventW - 0.076 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, L.sm);
  for (let fi = 0; fi < 4; fi++) {
    const fy = ventY - ventH * 0.28 + fi * (ventH * 0.19);
    const fin = makeMesh(`dock_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, fy, L.towerBackZ - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const jboxY = L.padTopY + 0.22 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.088 * S, 0.014 * S, 2, L.sm));
  const jbox = markNamedPart(makeMesh('dock_rear_junction', jboxGeo, matTrim));
  jbox.position.set(-0.08 * S, jboxY, L.towerBackZ - 0.026 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  for (const [ci, cx] of [[1, -0.14 * S], [2, -0.02 * S]]) {
    const rearCableGeo = makeTaperedTube([
      [cx, jboxY - 0.05 * S, L.towerBackZ - 0.035 * S],
      [cx, jboxY - 0.14 * S, L.towerBackZ - 0.085 * S],
      [cx, L.padTopY + 0.04 * S, L.towerBackZ - 0.065 * S],
      [cx, L.padTopY - 0.02 * S, L.towerBackZ + 0.010 * S]
    ], 0.016 * S, 12, 8);
    const rearCable = makeMesh(`dock_rear_cable_${ci}`, rearCableGeo, matRubber);
    animGroup.add(rearCable);
    rearCableGeo.dispose();
  }

  mountSurfaceDecal('dock_rear_warning_stencil', towerMesh, matRearStencil, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0.14 * S, -L.towerH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-Down Polish: Crown Cap, Asymmetric Comms Antenna & Lifting Lug
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.84, 0.054 * S, L.towerD * 0.84, 0.014 * S, 2, L.sm));
  const crown = markNamedPart(makeMesh('dock_tower_crown', crownGeo, matTrim));
  crown.position.set(0, L.towerTopY + 0.018 * S, L.towerZ);
  animGroup.add(crown);
  towerParts.push(crown);
  crownGeo.dispose();

  const antX = L.towerW * 0.28;
  const antBaseGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.024 * S, 0.038 * S], [0, 0.038 * S]], 12);
  const antBase = makeMesh('dock_antenna_base', antBaseGeo, matMetal);
  antBase.position.set(antX, L.towerTopY + 0.036 * S, L.towerZ - 0.02 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antMast = makeStrutBetween(
    'dock_antenna_mast',
    [antX, L.towerTopY + 0.05 * S, L.towerZ - 0.02 * S],
    [antX + 0.02 * S, L.towerTopY + 0.28 * S, L.towerZ - 0.03 * S],
    [0.010 * S, 0.006 * S], matMetal, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  towerParts.push(antMast);

  const antTipGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const antTip = makeMesh('dock_antenna_beacon', antTipGeo, matGlow, false);
  antTip.position.set(antX + 0.02 * S, L.towerTopY + 0.29 * S, L.towerZ - 0.03 * S);
  animGroup.add(antTip);
  antTipGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, 14, Math.PI);
  const lug = makeMesh('dock_lifting_lug', lugGeo, matBrass);
  lug.position.set(-L.towerW * 0.26, L.towerTopY + 0.040 * S, L.towerZ);
  animGroup.add(lug);
  lugGeo.dispose();

  // ---- Articulated Overhead Charging Yoke (lid_pivot — Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.15, 0, 0],
    pos: [0, 0, 0]
  });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.034 * S, -0.055 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`yoke_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.towerW * 0.36), L.hingeY, L.hingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.028 * S], [L.yokeReachZ, 0.010 * S], [L.yokeReachZ, 0.072 * S], [0, 0.044 * S]],
    0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matMetal);
    arm.position.set(sx * (L.towerW * 0.36), 0, -0.010 * S);
    lidOffset.add(arm);
  }
  yokeArmGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.88, 0.088 * S, 0.28 * S, 0.022 * S, {
    segments: 2, smoothness: L.sm, taper: 0.92, taperAnchor: 'bottom'
  }));
  const hoodMesh = markNamedPart(makeMesh('yoke_overhead_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, 0.052 * S, L.yokeCenterLocalZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const statusBarGeo = makeRoundedBox(L.towerW * 0.56, 0.018 * S, 0.020 * S, 0.005 * S, 1, L.sm);
  const statusBar = makeMesh('yoke_status_bar', statusBarGeo, matGlow, false);
  statusBar.position.set(0, 0.052 * S, L.yokeCenterLocalZ + 0.136 * S);
  lidOffset.add(statusBar);
  statusBarGeo.dispose();

  const yokeEmitterGeo = new THREE.TorusGeometry(0.105 * S, 0.012 * S, 10, 22);
  const yokeEmitter = makeMesh('yoke_emitter_ring', yokeEmitterGeo, matGlow, false);
  yokeEmitter.rotation.x = Math.PI / 2;
  yokeEmitter.position.set(0, 0.008 * S, L.yokeCenterLocalZ);
  lidOffset.add(yokeEmitter);
  yokeEmitterGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.towerW * 0.36), 0.094 * S, L.yokeCenterLocalZ + sz * 0.095 * S);
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Standard Energy Core Node inside overhead yoke
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, 0.002 * S, L.yokeCenterLocalZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreMesh = makeMesh('dock_energy_core', coreGeo, matGlow, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // ---- Structure Knob: Modular Side Power Cells & Diagnostic Scanner Holster ----
  if (L.hasSidePowerCells) {
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.052 * S, 0.22 * S, 0.012 * S, 1, L.sm));
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCell, 0], [L.rCell, L.cellH * 0.86],
      [L.rCell * 0.84, L.cellH * 0.94], [L.rCell * 0.62, L.cellH], [0, L.cellH]
    ], 16));
    const bandGeo = new THREE.TorusGeometry(L.rCell + 0.006 * S, 0.011 * S, 8, 16);
    const gaugeGeo = makeRoundedBox(0.022 * S, L.cellH * 0.56, 0.018 * S, 0.005 * S, 1, L.sm);
    const gaugeGlassGeo = makeRoundedBox(0.034 * S, L.cellH * 0.60, 0.020 * S, 0.006 * S, 1, L.sm);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.cellOffsetX;

      const cradle = makeMesh(`power_cell_cradle_${sideTag}`, cradleGeo, matTrim);
      cradle.position.set(cx, L.padTopY + 0.026 * S, L.cellCenterZ);
      animGroup.add(cradle);
      towerParts.push(cradle);

      const cell = markNamedPart(makeMesh(`power_cell_${sideTag}`, cellGeo, matMetal));
      cell.position.set(cx, L.padTopY + 0.044 * S, L.cellCenterZ);
      animGroup.add(cell);
      towerParts.push(cell);

      for (const [bi, byFrac] of [[1, 0.22], [2, 0.72]]) {
        const band = makeMesh(`power_cell_band_${sideTag}_${bi}`, bandGeo, matBrass);
        band.rotation.x = Math.PI / 2;
        band.position.set(cx, L.padTopY + 0.044 * S + L.cellH * byFrac, L.cellCenterZ);
        animGroup.add(band);
      }

      const gauge = makeMesh(`power_cell_gauge_${sideTag}`, gaugeGeo, matGlow, false);
      gauge.position.set(cx, L.padTopY + 0.044 * S + L.cellH * 0.48, L.cellCenterZ + L.rCell - 0.004 * S);
      animGroup.add(gauge);

      const gaugeGlass = makeMesh(`power_cell_glass_${sideTag}`, gaugeGlassGeo, matGlass, false);
      gaugeGlass.position.set(cx, L.padTopY + 0.044 * S + L.cellH * 0.48, L.cellCenterZ + L.rCell + 0.006 * S);
      animGroup.add(gaugeGlass);

      const conduitGeo = makeTaperedTube([
        [cx, L.padTopY + L.cellH + 0.028 * S, L.cellCenterZ],
        [cx, L.padTopY + L.cellH + 0.14 * S, L.cellCenterZ - 0.02 * S],
        [sx * (L.towerW * 0.5 + 0.04 * S), L.padTopY + L.cellH + 0.13 * S, L.towerZ + 0.01 * S],
        [sx * (L.towerW * 0.5 - 0.03 * S), L.padTopY + L.cellH + 0.06 * S, L.towerZ]
      ], 0.018 * S, 12, 8);
      const conduit = makeMesh(`power_conduit_${sideTag}`, conduitGeo, matRubber);
      animGroup.add(conduit);
      conduitGeo.dispose();
    }
    cradleGeo.dispose(); cellGeo.dispose(); bandGeo.dispose(); gaugeGeo.dispose(); gaugeGlassGeo.dispose();

    // Asymmetric Right-Side Diagnostic Scanner Holster & Docked Probe
    const holsterX = -L.towerW * 0.5 - 0.046 * S;
    const holsterY = L.padTopY + L.towerH * 0.56;
    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.095 * S, 0.012 * S, 1, L.sm));
    const holster = markNamedPart(makeMesh('dock_diag_holster', holsterGeo, matTrim));
    holster.position.set(holsterX, holsterY, L.towerZ + 0.02 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const probeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.17 * S, 0.056 * S, 0.010 * S, 1, L.sm));
    const probe = makeMesh('dock_diag_probe', probeGeo, matHazard);
    probe.position.set(holsterX - 0.006 * S, holsterY + 0.055 * S, L.towerZ + 0.02 * S);
    animGroup.add(probe);
    probeGeo.dispose();
  }

  // ---- Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.padTopY + 0.032 * S, L.padCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.yokeTopLocalY, L.yokeCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.towerW * 0.5 + 0.05 * S, L.padTopY + L.towerH * 0.56, L.towerZ + 0.02 * S], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(baseParts, { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(towerParts, { name: 'col_dock_tower', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lidOffset, { name: 'col_dock_yoke', type: 'box', parentNode: lidOffset, layer: 'mechanism' });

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