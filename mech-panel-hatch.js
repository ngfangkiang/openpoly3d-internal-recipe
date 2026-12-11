// Asset: mech_panel_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored hinged mech hull service hatch with recessed diagnostics bay, coupled hydraulic struts, and lock wheel.
// Rig: hinge_mechanism (lid_pivot + core_pivot + hydraulic look_at_pair) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'mech_panel_hatch',
  name: 'Mech Panel Hatch',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['mech', 'scifi', 'hatch', 'panel', 'industrial', 'trigger', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed mech service bay for power cells, repair cores, or loot pickups',
    top_stack: 'Top center of closed hatch door for stacking crates, beacons, or small props',
    slot_1: 'Front-right diagnostic port inside bay for telemetry modules or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_hazard',
      options: ['industrial_hazard', 'heavy_olive', 'titanium_ace']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasInternalCore: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Service Hatch',
      values: { colorway: 'industrial_hazard', accentColor: '', hatchWidth: 1.04, hasInternalCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Access',
      values: { colorway: 'heavy_olive', accentColor: '', hatchWidth: 0.80, hasInternalCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Titan Bulkhead',
      values: { colorway: 'titanium_ace', accentColor: '', hatchWidth: 1.32, hasInternalCore: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Core Diagnostics',
      values: { colorway: 'heavy_olive', accentColor: '#00E5FF', hatchWidth: 1.08, hasInternalCore: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Service Bay',
      values: { colorway: 'titanium_ace', accentColor: '#FF9E2C', hatchWidth: 1.20, hasInternalCore: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mech_power_cell_crate',
    'hydraulic_docking_clamp',
    'industrial_hazard_beacon',
    'wall_mounted_breaker_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_hazard', 'heavy_olive', 'titanium_ace'], 'industrial_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.80, 1.32, 1.04);
  const hasInternalCore = options.hasInternalCore !== undefined ? Boolean(options.hasInternalCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasInternalCore, openAmount, nightMode, scale: scaleVal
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
    industrial_hazard: { armor: '#5C6672', frame: '#383E47', hardware: '#B8C4D0', rubber: '#262A30', hazard: '#E5A924', glow: '#00E5FF' },
    heavy_olive:       { armor: '#56644C', frame: '#363C34', hardware: '#C4A662', rubber: '#282B26', hazard: '#D96B27', glow: '#FF9E2C' },
    titanium_ace:      { armor: '#C8D1DC', frame: '#444E5C', hardware: '#D4A24C', rubber: '#2A2F38', hazard: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = hatchWidth * S;
  const baseD = 0.88 * S;
  const plinthH = 0.048 * S;
  const baseH = 0.24 * S;
  const wallBorder = 0.088 * S;
  const recessDepth = baseH * 0.76;
  const coamingTopY = plinthH + baseH;
  const bayFloorY = coamingTopY - recessDepth;
  const lidW = baseW - 0.04 * S;
  const lidD = baseD - 0.04 * S;
  const lidThick = 0.088 * S;
  const lidHingeY = coamingTopY + 0.012 * S;
  const lidHingeZ = -baseD * 0.5 + 0.022 * S;
  const innerW = baseW - wallBorder * 2;
  const innerD = baseD - wallBorder * 2;
  const rWheel = 0.105 * S;
  const rCore = Math.min(innerW * 0.19, 0.135 * S);
  const rBolt = 0.016 * S;
  const rPipe = 0.018 * S;

  const L = strictLayout({
    S, baseW, baseD, plinthH, baseH, wallBorder, recessDepth,
    coamingTopY, bayFloorY, lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    innerW, innerD, rWheel, rCore, rBolt, rPipe, hasInternalCore
  });

  const smoothVal = Math.min(Math.max(roleProfile.smoothness || 2.45, 2.2), 2.65);

  const matArmor = makeMat('mat_hatch_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.46,
    metalness: 0.16,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hatch_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHazard = makeMat('mat_hatch_hazard', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.52,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_hatch_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_armor) matByName.mat_hatch_armor.color.set(p.armor);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_hardware) matByName.mat_hatch_hardware.color.set(p.hardware);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_hazard) matByName.mat_hatch_hazard.color.set(p.hazard);
    if (matByName.mat_hatch_emissive) {
      matByName.mat_hatch_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_hatch_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Base Plinth & Hollow Armored Coaming
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.09 * S, L.plinthH, L.baseD + 0.09 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('hatch_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coamingGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const coamingMesh = markNamedPart(makeMesh('hatch_base_coaming', coamingGeo, matFrame));
  coamingMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  // Corner anchor clamps + chunky hex bolts around all 4 corners
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.baseH * 0.62, 0.11 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`hatch_corner_clamp_${tag}`, clampGeo, matArmor);
      clampMesh.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.plinthH + L.baseH * 0.34, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(clampMesh);

      const bolt = makeMesh(`hatch_corner_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.plinthH + L.baseH * 0.66, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bolt);
    }
  }
  clampGeo.dispose();
  boltGeo.dispose();

  // Rubber seal strips along coaming upper rim (stepped cleanly in X/Z)
  const gasketFBGeo = makeRoundedBox(L.innerW + 0.04 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const gasketLRGeo = makeRoundedBox(0.022 * S, 0.012 * S, L.innerD - 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const g = makeMesh(`hatch_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    g.position.set(0, L.coamingTopY + 0.003 * S, sz * (L.innerD * 0.5 + 0.016 * S));
    animGroup.add(g);
  }
  for (const sx of [-1, 1]) {
    const g = makeMesh(`hatch_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matRubber);
    g.position.set(sx * (L.innerW * 0.5 + 0.016 * S), L.coamingTopY + 0.003 * S, 0);
    animGroup.add(g);
  }
  gasketFBGeo.dispose();
  gasketLRGeo.dispose();

  // Front (+Z) lock catch housing + protective arch + status beacon bar
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.068 * S, 0.012 * S, 2, smoothVal));
  const catchMesh = markNamedPart(makeMesh('hatch_front_catch', catchGeo, matArmor));
  catchMesh.position.set(0, L.plinthH + L.baseH * 0.58, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('hatch_status_led', statusBarGeo, matEmissive, false));
  statusBar.position.set(0, L.plinthH + L.baseH * 0.62, L.baseD * 0.5 + 0.056 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Rear (-Z) external junction box & armored cable conduits for back_34 richness (strictly below hinge line)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.11 * S, 0.064 * S, 0.012 * S, 2, smoothVal));
  const rearBox = markNamedPart(makeMesh('hatch_rear_junction', rearBoxGeo, matArmor));
  rearBox.position.set(0, L.plinthH + 0.068 * S, -L.baseD * 0.5 - 0.022 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const conduitGeo = makeTaperedTube(
      [
        [sx * 0.11 * S, L.plinthH + 0.068 * S, -L.baseD * 0.5 - 0.032 * S],
        [sx * 0.24 * S, L.plinthH + 0.062 * S, -L.baseD * 0.5 - 0.048 * S],
        [sx * (L.baseW * 0.34), L.plinthH + 0.072 * S, -L.baseD * 0.5 + 0.014 * S]
      ],
      L.rPipe, 10, 8
    );
    const conduit = makeMesh(`hatch_rear_conduit_${tag}`, conduitGeo, matRubber);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // Side grab handles on ±X flanks
    const handleGeo = makeTaperedTube(
      [
        [sx * (L.baseW * 0.5 - 0.018 * S), L.plinthH + L.baseH * 0.52, -0.11 * S],
        [sx * (L.baseW * 0.5 + 0.042 * S), L.plinthH + L.baseH * 0.52, -0.095 * S],
        [sx * (L.baseW * 0.5 + 0.042 * S), L.plinthH + L.baseH * 0.52, 0.095 * S],
        [sx * (L.baseW * 0.5 - 0.018 * S), L.plinthH + L.baseH * 0.52, 0.11 * S]
      ],
      0.014 * S, 12, 8
    );
    const handle = makeMesh(`hatch_side_handle_${tag}`, handleGeo, matHazard);
    animGroup.add(handle);
    handleGeo.dispose();
  }

  // 2. Recessed Interior Service Bay (Deck Grating + Optional Core Assembly)
  const deckGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.016 * S, L.innerD - 0.016 * S, 0.004 * S, 1, 2.4);
  const deckMesh = markNamedPart(makeMesh('bay_deck_plate', deckGeo, matRubber));
  deckMesh.position.set(0, L.bayFloorY + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ribGeo = makeRoundedBox(L.innerW - 0.06 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (const [ri, rz] of [[1, -L.innerD * 0.28], [2, 0], [3, L.innerD * 0.28]]) {
    const rib = makeMesh(`bay_floor_rib_${ri}`, ribGeo, matFrame);
    rib.position.set(0, L.bayFloorY + 0.018 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  if (L.hasInternalCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.022 * S, -0.02 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const coreBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rCore * 1.08, 0],
      [L.rCore * 1.08, 0.028 * S],
      [L.rCore * 0.86, 0.042 * S],
      [L.rCore * 0.86, 0.105 * S],
      [L.rCore * 1.02, 0.118 * S],
      [L.rCore * 0.92, 0.138 * S],
      [0, 0.138 * S]
    ], 14);
    const coreBody = markNamedPart(makeMesh('bay_power_core_housing', coreBodyGeo, matHardware));
    corePivot.add(coreBody);
    coreBodyGeo.dispose();

    const coreGlowGeo = makeLatheProfile([
      [0, 0.046 * S],
      [L.rCore * 0.94, 0.046 * S],
      [L.rCore * 0.98, 0.074 * S],
      [L.rCore * 0.94, 0.102 * S],
      [0, 0.102 * S]
    ], 14);
    const coreGlow = markNamedPart(makeMesh('bay_power_core_cell', coreGlowGeo, matEmissive, false));
    corePivot.add(coreGlow);
    coreGlowGeo.dispose();

    // Coolant pipes linking core cradle to left/right bay bulkheads
    for (const sx of [-1, 1]) {
      const pipeGeo = makeTaperedTube([
        [sx * (L.rCore * 0.95), L.bayFloorY + 0.056 * S, -0.02 * S],
        [sx * (L.innerW * 0.34), L.bayFloorY + 0.056 * S, -0.08 * S],
        [sx * (L.innerW * 0.5 + 0.012 * S), L.bayFloorY + 0.068 * S, -0.08 * S]
      ], 0.015 * S, 10, 8);
      const pipe = makeMesh(`bay_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matHazard);
      animGroup.add(pipe);
      pipeGeo.dispose();
    }

    // Slanted diagnostic display module at front-left of bay
    const diagHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.34, 0.072 * S, 0.11 * S, 0.010 * S, 1, 2.4));
    const diagHousing = markNamedPart(makeMesh('bay_diag_console', diagHousingGeo, matFrame));
    diagHousing.position.set(-L.innerW * 0.24, L.bayFloorY + 0.046 * S, L.innerD * 0.28);
    animGroup.add(diagHousing);
    diagHousingGeo.dispose();

    const matDiagScreen = makeCanvasDecal('mat_bay_diag_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1B2A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CORE OK 98%', w * 0.5, h * 0.48, w - 28);
      ctx2d.fillStyle = '#E5A924';
      ctx2d.fillRect(24, h * 0.65, w * 0.68, 16);
    }, {
      width: 256, height: 128, roughness: 0.18, metalness: 0.05, transparent: false,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('bay_diag_screen', diagHousing, matDiagScreen, [L.innerW * 0.28, 0.076 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Articulated Hinged Hatch Door (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));

  const openRad = openAmount * (90 * Math.PI / 180);
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRad, 0, 0] });

  // Stationary rear hinge knuckles on animGroup + rotating hinge straps on lidOffset
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.072 * S, 0.010 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.115 * S, 10);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.lidW * 0.30);
    const knuckle = makeMesh(`hatch_hinge_knuckle_${tag}`, knuckleGeo, matFrame);
    knuckle.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.016 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hatch_hinge_pin_${tag}`, pinGeo, matHardware);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0, 0);
    lidOffset.add(pin);

    const strap = makeMesh(`hatch_hinge_strap_${tag}`, strapGeo, matHardware);
    strap.position.set(hx, L.lidThick * 0.62, 0.058 * S);
    lidOffset.add(strap);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();
  strapGeo.dispose();

  // Main beveled armored hatch door slab
  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.93
  }));
  const lidMainMesh = markNamedPart(makeMesh('hatch_lid_main', lidMainGeo, matArmor));
  lidMainMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMainMesh);
  lidMainGeo.dispose();

  // Stepped side armor cheek plates on top of the hatch lid (stepped inward cleanly)
  const cheekW = L.lidW * 0.18;
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, 0.024 * S, L.lidD * 0.78, 0.009 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hatch_lid_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.lidW * 0.5 - cheekW * 0.5 - 0.036 * S), L.lidThick + 0.008 * S, L.lidD * 0.5);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Underside reinforcement ribs (visible when hatch is open)
  const underRibGeo = makeRoundedBox(L.innerW * 0.82, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  for (const [ui, uz] of [[1, L.lidD * 0.28], [2, L.lidD * 0.72]]) {
    const uRib = makeMesh(`hatch_lid_under_rib_${ui}`, underRibGeo, matFrame);
    uRib.position.set(0, 0.002 * S, uz);
    lidOffset.add(uRib);
  }
  underRibGeo.dispose();

  // Chunky armored locking wheel + 4 spokes + center indicator gem
  const wheelZ = L.lidD * 0.54;
  const wheelBaseY = L.lidThick + 0.018 * S;
  const wheelHubGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.034 * S],
    [0.036 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const wheelHub = markNamedPart(makeMesh('hatch_lock_hub', wheelHubGeo, matFrame));
  wheelHub.position.set(0, L.lidThick - 0.004 * S, wheelZ);
  lidOffset.add(wheelHub);
  wheelHubGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.017 * S, 8, 18);
  const wheelRim = markNamedPart(makeMesh('hatch_lock_wheel', wheelRimGeo, matHazard));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelRim.position.set(0, wheelBaseY + 0.022 * S, wheelZ);
  lidOffset.add(wheelRim);
  wheelRimGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI) / 2 + Math.PI / 4;
    const pA = [0, wheelBaseY + 0.022 * S, wheelZ];
    const pB = [Math.cos(ang) * L.rWheel, wheelBaseY + 0.022 * S, wheelZ + Math.sin(ang) * L.rWheel];
    makeStrutBetween(`hatch_wheel_spoke_${si + 1}`, pA, pB, 0.011 * S, matHardware, {
      embed: 0.010 * S, radialSeg: 8, parent: lidOffset
    });
  }

  const wheelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const wheelGem = makeMesh('hatch_wheel_gem', wheelGemGeo, matEmissive, false);
  wheelGem.position.set(0, wheelBaseY + 0.034 * S, wheelZ);
  lidOffset.add(wheelGem);
  wheelGemGeo.dispose();

  // Asymmetric hero focal accents: recessed viewport on +X front + yellow manual pull latch on -X front
  const viewFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.16 * S, 0.026 * S, 0.13 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }));
  const viewFrame = markNamedPart(makeMesh('hatch_viewport_frame', viewFrameGeo, matFrame));
  viewFrame.position.set(L.lidW * 0.24, L.lidThick + 0.008 * S, L.lidD * 0.24);
  lidOffset.add(viewFrame);
  viewFrameGeo.dispose();

  const viewGlassGeo = makeRoundedBox(0.11 * S, 0.008 * S, 0.082 * S, 0.002 * S, 1, 2.2);
  const viewGlass = makeMesh('hatch_viewport_glass', viewGlassGeo, matGlass, false);
  viewGlass.position.set(L.lidW * 0.24, L.lidThick + 0.014 * S, L.lidD * 0.24);
  lidOffset.add(viewGlass);
  viewGlassGeo.dispose();

  const pullLatchGeo = makeTaperedTube([
    [-L.lidW * 0.30, L.lidThick - 0.008 * S, L.lidD * 0.80],
    [-L.lidW * 0.30, L.lidThick + 0.036 * S, L.lidD * 0.82],
    [-L.lidW * 0.14, L.lidThick + 0.036 * S, L.lidD * 0.82],
    [-L.lidW * 0.14, L.lidThick - 0.008 * S, L.lidD * 0.80]
  ], 0.012 * S, 12, 8);
  const pullLatch = markNamedPart(makeMesh('hatch_manual_pull_bar', pullLatchGeo, matHazard));
  lidOffset.add(pullLatch);
  pullLatchGeo.dispose();

  // Front lip latch tongue engaging the front catch
  const tongueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.038 * S, -0.044 * S], [-0.038 * S, -0.044 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const tongue = markNamedPart(makeMesh('hatch_lid_latch_tongue', tongueGeo, matHardware));
  tongue.position.set(0, L.lidThick * 0.24, L.lidD + 0.010 * S);
  lidOffset.add(tongue);
  tongueGeo.dispose();

  // Top surface industrial hazard stencil decal (unobstructed front-right zone of hatch lid)
  const matStencilDecal = makeCanvasDecal('mat_hatch_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 22, 34);
      ctx2d.lineTo(x - 22, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MECH-04 // HATCH', w * 0.5, h * 0.62, w - 36);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CAUTION HIGH PRESSURE', w * 0.5, h * 0.84, w - 36);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('hatch_top_stencil', lidMainMesh, matStencilDecal, [L.lidW * 0.42, 0.14 * S], {
    face: '+y',
    offsetUV: [-L.lidW * 0.10, L.lidD * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Twin Coupled Hydraulic Telescoping Struts inside bay flanks
  const pistonX = L.innerW * 0.5 - 0.032 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `hatch_piston_${tag}`,
      animGroup,
      [sx * pistonX, L.bayFloorY + 0.044 * S, L.innerD * 0.22],
      lidOffset,
      [sx * pistonX, 0.012 * S, L.lidD * 0.44],
      [0.017 * S, 0.010 * S],
      { cylinder: matFrame, rod: matHardware },
      { embed: 0.012 * S, maxStrokeRatio: 3.6 }
    );
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.26, L.bayFloorY + 0.06 * S, L.innerD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.062 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hatch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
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