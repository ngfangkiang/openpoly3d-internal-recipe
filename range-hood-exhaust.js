// Asset: range_hood_exhaust | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted kitchen range hood exhaust with pyramidal canopy, telescopic duct,
// recessed baffle filters, spinning impeller, pull-out glass visor, and side utensil/spice caddy.

export const meta = {
  id: 'range_hood_exhaust',
  name: 'Range Hood Exhaust',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_appliance', 'sliding_visor', 'exhaust_ventilation', 'task_lighting'],
  sceneTags: ['kitchen', 'appliance', 'range_hood', 'exhaust', 'interior', 'ventilation', 'stainless_steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting plane flush with kitchen backsplash',
    exhaust_duct: 'Top circular duct outlet for ceiling ventilation pipe connection',
    top_stack: 'Upper canopy ledge for small decorative kitchen props',
    interior_socket: 'Under-visor capture zone for steam or cooking vapor VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_obsidian', 'copper_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.60,
      max: 1.20,
      step: 0.15
    },
    hasSpiceRail: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Pro Hood',
      values: { colorway: 'brushed_steel', accentColor: '', hoodWidth: 0.90, hasSpiceRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Hood',
      values: { colorway: 'matte_obsidian', accentColor: '', hoodWidth: 0.60, hasSpiceRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Copper',
      values: { colorway: 'copper_bistro', accentColor: '', hoodWidth: 1.20, hasSpiceRail: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Cooktop Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', hoodWidth: 0.90, hasSpiceRail: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Copper Canopy',
      values: { colorway: 'copper_bistro', accentColor: '#FF9E2C', hoodWidth: 1.05, hasSpiceRail: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gas_stove_range',
    'kitchen_prep_island',
    'wall_spice_cabinet',
    'stainless_sink_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'copper_bistro'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 0.60, 1.20, 0.90);
  const hasSpiceRail = options.hasSpiceRail !== undefined ? Boolean(options.hasSpiceRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoodWidth, hasSpiceRail, openAmount, nightMode, scale: S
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
    brushed_steel: {
      body: '#C0CAD4', trim: '#D8E0E8', dark: '#303640', filter: '#9CA6B2',
      glass: '#8FD3F4', wood: '#8B5E3C', spiceA: '#C93B4B', spiceB: '#D4A24C',
      status: '#00E5FF', lamp: '#FFF0C4'
    },
    matte_obsidian: {
      body: '#2C313A', trim: '#B8C4D0', dark: '#1D2128', filter: '#525964',
      glass: '#72A8C8', wood: '#6E4726', spiceA: '#E07A38', spiceB: '#56A846',
      status: '#00E5FF', lamp: '#FFE8B0'
    },
    copper_bistro: {
      body: '#B86B43', trim: '#D4A24C', dark: '#342A26', filter: '#8E7B6E',
      glass: '#A4D8EC', wood: '#7A4E2D', spiceA: '#C93B4B', spiceB: '#3B8C5A',
      status: '#FF9E2C', lamp: '#FFE4A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const statusHex = resolveHex(accentColor, pal.status);
  const lampHex = pal.lamp;

  const hoodW = hoodWidth * S;
  const hoodD = 0.50 * S;
  const skirtH = 0.095 * S;
  const pyramidH = 0.22 * S;
  const ductW = Math.min(hoodW * 0.42, 0.34 * S);
  const ductD = 0.28 * S;
  const ductLowerH = 0.34 * S;
  const ductUpperH = 0.30 * S;
  const ductZ = -hoodD * 0.5 + ductD * 0.5 + 0.014 * S;
  const canopyTopY = skirtH + pyramidH - 0.008 * S;
  const ductTopY = canopyTopY + ductLowerH + ductUpperH - 0.016 * S;
  const visorStroke = 0.16 * S;
  const filterCount = hoodWidth >= 1.05 ? 3 : 2;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, hoodW, hoodD, skirtH, pyramidH, ductW, ductD,
    ductLowerH, ductUpperH, ductZ, canopyTopY, ductTopY,
    visorStroke, filterCount, smoothVal, hasSpiceRail
  });

  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.46 : 0.28,
    metalness: colorway === 'matte_obsidian' ? 0.32 : 0.56,
    hdrMetalness: colorway === 'matte_obsidian' ? 0.52 : 0.90,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hood_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matDark = makeMat('mat_hood_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.78,
    metalness: 0.14,
    microKind: 'rubber'
  });
  const matFilter = makeMat('mat_hood_filter', 'metal_hardware', {
    color: pal.filter,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matWood = makeMat('mat_hood_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matSpiceA = makeMat('mat_hood_spice_a', 'cloth_accent', {
    color: pal.spiceA,
    roughness: 0.84,
    metalness: 0.02
  });
  const matSpiceB = makeMat('mat_hood_spice_b', 'cloth_accent', {
    color: pal.spiceB,
    roughness: 0.84,
    metalness: 0.02
  });
  const matLamp = makeMat('mat_hood_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: false
  });
  const matStatus = makeMat('mat_hood_status', 'emissive_core', {
    color: statusHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: statusHex,
    emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_hood_body) {
      matByName.mat_hood_body.color.set(p.body);
      setBasePbr(matByName.mat_hood_body, {
        roughness: applied.colorway === 'matte_obsidian' ? 0.46 : 0.28,
        metalness: applied.colorway === 'matte_obsidian' ? 0.32 : 0.56,
        hdrMetalness: applied.colorway === 'matte_obsidian' ? 0.52 : 0.90
      });
    }
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_filter) matByName.mat_hood_filter.color.set(p.filter);
    if (matByName.mat_hood_glass) matByName.mat_hood_glass.color.set(p.glass);
    if (matByName.mat_hood_wood) matByName.mat_hood_wood.color.set(p.wood);
    if (matByName.mat_hood_spice_a) matByName.mat_hood_spice_a.color.set(p.spiceA);
    if (matByName.mat_hood_spice_b) matByName.mat_hood_spice_b.color.set(p.spiceB);
    if (matByName.mat_hood_lamp) {
      matByName.mat_hood_lamp.color.set(p.lamp);
      setDayEmissive(matByName.mat_hood_lamp, p.lamp, 0.20);
      setNightEmissive(matByName.mat_hood_lamp, p.lamp, 1.55);
    }
    if (matByName.mat_hood_status) {
      matByName.mat_hood_status.color.set(sHex);
      setDayEmissive(matByName.mat_hood_status, sHex, 0.25);
      setNightEmissive(matByName.mat_hood_status, sHex, 1.40);
    }
  });

  // 1. Primary Canopy Skirt (hollow downward intake cavity) & Pyramidal Crown
  const skirtGeo = makeRecessedPanel(L.hoodW, L.skirtH, L.hoodD, 0.042 * S, L.skirtH * 0.78, 0.012 * S, { upAxis: '-y' });
  const skirtMesh = markNamedPart(makeMesh('hood_canopy_skirt', skirtGeo, matBody));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012 * S, 0.018 * S, L.hoodD + 0.012 * S, 0.006 * S, 2, 2.5));
  const trimBand = markNamedPart(makeMesh('hood_canopy_trim_band', trimBandGeo, matTrim));
  trimBand.position.set(0, L.skirtH - 0.006 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const pyramidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW - 0.016 * S, L.pyramidH, L.hoodD - 0.016 * S, 0.018 * S, {
    segments: 2,
    smoothness: L.smoothVal,
    taper: 0.44,
    taperAnchor: 'bottom'
  }));
  const pyramidMesh = markNamedPart(makeMesh('hood_canopy_pyramid', pyramidGeo, matBody));
  pyramidMesh.position.set(0, L.skirtH + L.pyramidH * 0.5 - 0.008 * S, 0);
  animGroup.add(pyramidMesh);
  pyramidGeo.dispose();

  // 2. Telescopic Two-Stage Exhaust Chimney + Ceiling Flange + Top Duct Collar
  const lowerDuctGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ductW, L.ductLowerH, L.ductD, 0.016 * S, 2, L.smoothVal));
  const lowerDuct = markNamedPart(makeMesh('hood_chimney_lower', lowerDuctGeo, matBody));
  lowerDuct.position.set(0, L.canopyTopY + L.ductLowerH * 0.5 - 0.012 * S, L.ductZ);
  animGroup.add(lowerDuct);
  lowerDuctGeo.dispose();

  const ductSeamCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ductW + 0.014 * S, 0.020 * S, L.ductD + 0.014 * S, 0.006 * S, 2, 2.5));
  const ductSeamCollar = makeMesh('hood_chimney_seam_collar', ductSeamCollarGeo, matTrim);
  ductSeamCollar.position.set(0, L.canopyTopY + L.ductLowerH - 0.012 * S, L.ductZ);
  animGroup.add(ductSeamCollar);
  ductSeamCollarGeo.dispose();

  const upperDuctW = L.ductW - 0.024 * S;
  const upperDuctD = L.ductD - 0.024 * S;
  const upperDuctGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperDuctW, L.ductUpperH, upperDuctD, 0.014 * S, 2, L.smoothVal));
  const upperDuct = markNamedPart(makeMesh('hood_chimney_upper', upperDuctGeo, matBody));
  upperDuct.position.set(0, L.canopyTopY + L.ductLowerH + L.ductUpperH * 0.5 - 0.020 * S, L.ductZ);
  animGroup.add(upperDuct);
  upperDuctGeo.dispose();

  const ceilingFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ductW + 0.026 * S, 0.022 * S, L.ductD + 0.026 * S, 0.007 * S, 2, 2.5));
  const ceilingFlange = markNamedPart(makeMesh('hood_ceiling_flange', ceilingFlangeGeo, matTrim));
  ceilingFlange.position.set(0, L.ductTopY - 0.008 * S, L.ductZ);
  animGroup.add(ceilingFlange);
  ceilingFlangeGeo.dispose();

  // Top-down exhaust pipe collar & damper ring
  const rDuctOut = Math.min(upperDuctW, upperDuctD) * 0.34;
  const ductStubGeo = makeLatheProfile([
    [0, 0], [rDuctOut + 0.014 * S, 0], [rDuctOut + 0.014 * S, 0.018 * S],
    [rDuctOut, 0.022 * S], [rDuctOut, 0.068 * S], [rDuctOut - 0.010 * S, 0.068 * S],
    [rDuctOut - 0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const ductStub = markNamedPart(makeMesh('hood_top_duct_collar', ductStubGeo, matDark));
  ductStub.position.set(0, L.ductTopY, L.ductZ);
  animGroup.add(ductStub);
  ductStubGeo.dispose();

  // Side recirculation vent louvers on upper chimney
  const louverGeoL = makeRecessedPanel(0.022 * S, 0.12 * S, upperDuctD * 0.62, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
  const louverGeoR = makeRecessedPanel(0.022 * S, 0.12 * S, upperDuctD * 0.62, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' });
  const louverY = L.ductTopY - 0.11 * S;
  const slatGeo = makeRoundedBox(0.016 * S, 0.009 * S, upperDuctD * 0.50, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lFrame = makeMesh(`hood_louver_frame_${tag}`, sgn > 0 ? louverGeoL : louverGeoR, matDark);
    lFrame.position.set(sgn * (upperDuctW * 0.5 + 0.004 * S), louverY, L.ductZ);
    animGroup.add(lFrame);
    for (let si = 0; si < 4; si++) {
      const slat = makeMesh(`hood_louver_slat_${tag}_${si + 1}`, slatGeo, matFilter);
      slat.position.set(sgn * (upperDuctW * 0.5 + 0.006 * S), louverY - 0.036 * S + si * 0.024 * S, L.ductZ);
      slat.rotation.z = sgn * 0.28;
      animGroup.add(slat);
    }
  }
  louverGeoL.dispose(); louverGeoR.dispose(); slatGeo.dispose();

  // 3. Front Capacitive Control Fascia, Tactile Buttons & 512x128 UI Decal
  const fasciaW = Math.min(L.hoodW * 0.56, 0.48 * S);
  const fasciaH = L.skirtH * 0.62;
  const fasciaD = 0.022 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.007 * S, 2, 2.6));
  const fasciaMesh = markNamedPart(makeMesh('hood_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.skirtH * 0.50, L.hoodD * 0.5 + fasciaD * 0.35);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const matControlDecal = makeCanvasDecal('mat_hood_control_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384252';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#0D2633';
    ctx2d.fillRect(w * 0.35, 18, w * 0.30, h - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.35, 18, w * 0.30, h - 36);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('420 CFM', w * 0.50, h * 0.50, w * 0.26);

    const icons = [
      { x: w * 0.11, label: 'PWR' },
      { x: w * 0.23, label: 'LOW' },
      { x: w * 0.77, label: 'HIGH' },
      { x: w * 0.89, label: 'LED' }
    ];
    ctx2d.font = 'bold 20px sans-serif';
    for (const ic of icons) {
      ctx2d.strokeStyle = '#B8C4D0';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(ic.x, h * 0.50, 26, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E8F0F8';
      ctx2d.fillText(ic.label, ic.x, h * 0.50, 44);
    }
  }, {
    width: 512,
    height: 128,
    roughness: 0.18,
    metalness: 0.12,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  mountSurfaceDecal('hood_control_screen', fasciaMesh, matControlDecal, [fasciaW * 0.88, fasciaH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusBarGeo = makeRoundedBox(fasciaW * 0.28, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.5);
  const statusBar = makeMesh('hood_status_led_bar', statusBarGeo, matStatus, false);
  statusBar.position.set(0, L.skirtH * 0.50 + fasciaH * 0.44, L.hoodD * 0.5 + fasciaD * 0.88);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // 4. Under-Hood Baffle Grease Filters, Spinning Exhaust Impeller & Dual LED Spotlights
  const innerW = L.hoodW - 0.11 * S;
  const innerD = L.hoodD - 0.12 * S;
  const filterGap = 0.016 * S;
  const singleFilterW = (innerW - filterGap * (L.filterCount - 1)) / L.filterCount;
  const filterFrameGeo = makeRecessedPanel(singleFilterW, 0.022 * S, innerD * 0.84, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' });
  const baffleFinGeo = makeRoundedBox(singleFilterW - 0.036 * S, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.5);
  const latchGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5);

  for (let fi = 0; fi < L.filterCount; fi++) {
    const fx = -innerW * 0.5 + singleFilterW * 0.5 + fi * (singleFilterW + filterGap);
    const fFrame = markNamedPart(makeMesh(`hood_baffle_filter_${fi + 1}`, filterFrameGeo, matFilter));
    fFrame.position.set(fx, 0.028 * S, -0.012 * S);
    animGroup.add(fFrame);

    for (let bi = 0; bi < 4; bi++) {
      const bz = -innerD * 0.30 + bi * (innerD * 0.20);
      const fin = makeMesh(`hood_baffle_fin_${fi + 1}_${bi + 1}`, baffleFinGeo, matTrim);
      fin.position.set(fx, 0.026 * S, bz - 0.012 * S);
      fin.rotation.x = 0.35;
      animGroup.add(fin);
    }

    const latch = makeMesh(`hood_baffle_latch_${fi + 1}`, latchGeo, matDark);
    latch.position.set(fx, 0.017 * S, innerD * 0.38);
    animGroup.add(latch);
  }
  filterFrameGeo.dispose(); baffleFinGeo.dispose(); latchGeo.dispose();

  // Spinning Exhaust Impeller inside plenum
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.skirtH * 0.68, L.ductZ * 0.35], {
    role: 'exhaust_fan',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'y' }
  }));
  const rHub = 0.036 * S;
  const hubGeo = makeLatheProfile([[0, 0], [rHub, 0], [rHub * 0.92, 0.032 * S], [0, 0.036 * S]], 12);
  const hubMesh = makeMesh('hood_fan_hub', hubGeo, matDark);
  hubMesh.position.set(0, -0.018 * S, 0);
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLen = Math.min(innerW, innerD) * 0.28;
  const bladeGeo = makeBeveledExtrude(
    [[0.012 * S, -0.018 * S], [bladeLen, -0.028 * S], [bladeLen + 0.014 * S, 0.018 * S], [0.012 * S, 0.022 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const blade = makeMesh(`hood_fan_blade_${i + 1}`, bladeGeo, matTrim);
    blade.rotation.set(0.32, ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Dual recessed LED cooktop spotlights
  const rLampBezel = 0.034 * S;
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [rLampBezel, 0], [rLampBezel, 0.014 * S], [rLampBezel * 0.78, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const lampLensGeo = new THREE.CylinderGeometry(rLampBezel * 0.72, rLampBezel * 0.72, 0.008 * S, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.hoodW * 0.36);
    const lz = -L.hoodD * 0.36;
    const bezel = makeMesh(`hood_led_bezel_${tag}`, lampBezelGeo, matTrim);
    bezel.position.set(lx, 0.016 * S, lz);
    const lens = markNamedPart(makeMesh(`hood_led_lens_${tag}`, lampLensGeo, matLamp, false));
    lens.position.set(lx, 0.013 * S, lz);
    animGroup.add(bezel, lens);
  }
  lampBezelGeo.dispose(); lampLensGeo.dispose();

  // 5. Pull-Out Telescopic Glass Fume Visor (Prismatic Slide)
  const visorPivot = markNamedPart(mountPivotAtLocal('drawer_visor_pivot', animGroup, [0, 0.016 * S, L.hoodD * 0.5 - 0.024 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.visorStroke] },
    defaultOpenRatio: openAmount
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'drawer_visor_offset', { pos: [0, 0, openAmount * L.visorStroke] });

  const visorW = L.hoodW - 0.06 * S;
  const visorD = 0.19 * S;
  const visorGlassGeo = makeRoundedBox(visorW, 0.010 * S, visorD, 0.004 * S, 1, 2.5);
  const visorGlass = markNamedPart(makeMesh('hood_visor_glass', visorGlassGeo, matGlass, false));
  visorGlass.position.set(0, 0, -visorD * 0.42);
  visorOffset.add(visorGlass);
  visorGlassGeo.dispose();

  const visorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW + 0.016 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const visorHandle = markNamedPart(makeMesh('hood_visor_handle', visorHandleGeo, matTrim));
  visorHandle.position.set(0, 0, visorD * 0.08 + 0.012 * S);
  visorOffset.add(visorHandle);
  visorHandleGeo.dispose();

  const railGeo = makeRoundedBox(0.016 * S, 0.014 * S, visorD + 0.04 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`hood_visor_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDark);
    rail.position.set(sgn * (visorW * 0.5 - 0.004 * S), 0.002 * S, -visorD * 0.46);
    visorOffset.add(rail);
  }
  railGeo.dispose();

  // 6. Back-3/4 Wall Mounting Cleats, Rear Electrical Junction Box & Power Conduit
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.72, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const cleatBot = markNamedPart(makeMesh('hood_wall_cleat_bot', cleatGeo, matDark));
  cleatBot.position.set(0, L.skirtH * 0.55, -L.hoodD * 0.5 - 0.005 * S);
  animGroup.add(cleatBot);
  cleatGeo.dispose();

  const cleatTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ductW * 0.88, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const cleatTop = makeMesh('hood_wall_cleat_top', cleatTopGeo, matDark);
  cleatTop.position.set(0, L.ductTopY - 0.06 * S, L.ductZ - L.ductD * 0.5 - 0.005 * S);
  animGroup.add(cleatTop);
  cleatTopGeo.dispose();

  const jBoxGeo = makeRecessedPanel(0.12 * S, 0.095 * S, 0.036 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const jBox = markNamedPart(makeMesh('hood_rear_junction_box', jBoxGeo, matDark));
  jBox.position.set(-L.ductW * 0.18, L.canopyTopY + 0.10 * S, L.ductZ - L.ductD * 0.5 - 0.014 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.ductW * 0.18, L.canopyTopY + 0.14 * S, L.ductZ - L.ductD * 0.5 - 0.014 * S],
    [-L.ductW * 0.16, L.canopyTopY + 0.24 * S, L.ductZ - L.ductD * 0.5 - 0.022 * S],
    [-L.ductW * 0.08, L.canopyTopY + 0.34 * S, L.ductZ - L.ductD * 0.5 - 0.014 * S]
  ], 0.009 * S, 10, 8);
  const conduit = makeMesh('hood_rear_conduit', conduitGeo, matFilter);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Chunky 1.5x decorative hex rivets along canopy front corners & rear cleat bolts
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);
  for (const sgn of [-1, 1]) {
    const frontRivet = makeMesh(`hood_front_rivet_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
    frontRivet.rotation.x = Math.PI * 0.5;
    frontRivet.position.set(sgn * (L.hoodW * 0.5 - 0.032 * S), L.skirtH * 0.50, L.hoodD * 0.5 + 0.004 * S);
    animGroup.add(frontRivet);

    const rearBolt = makeMesh(`hood_rear_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
    rearBolt.rotation.x = Math.PI * 0.5;
    rearBolt.position.set(sgn * (L.hoodW * 0.30), L.skirtH * 0.55, -L.hoodD * 0.5 - 0.014 * S);
    animGroup.add(rearBolt);
  }
  boltGeo.dispose();

  // 7. Structure Knob: Asymmetric Side Utensil Rail (+X) & Magnetic Spice Caddy (-X)
  if (L.hasSpiceRail) {
    const railX = L.hoodW * 0.5 + 0.034 * S;
    const railY = L.skirtH * 0.52;
    const railLen = L.hoodD * 0.68;
    makeStrutBetween('hood_utensil_rail_bar', [railX, railY, -railLen * 0.5], [railX, railY, railLen * 0.5], 0.009 * S, matTrim, { parent: animGroup, embed: 0.004 * S });
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `hood_utensil_bracket_${sz > 0 ? 'f' : 'b'}`,
        [L.hoodW * 0.5 - 0.008 * S, railY, sz * (railLen * 0.44)],
        [railX, railY, sz * (railLen * 0.44)],
        0.008 * S, matDark, { parent: animGroup, embed: 0.006 * S }
      );
    }

    // Hanging Copper/Steel Ladle & Wooden-Handle Spatula on +X rail
    const hookGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 10);
    const ladleZ = -0.07 * S;
    const hook1 = makeMesh('hood_utensil_hook_1', hookGeo, matTrim);
    hook1.position.set(railX, railY - 0.014 * S, ladleZ);
    animGroup.add(hook1);

    const ladleHandleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.010 * S, 0.08 * S], [0.007 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const ladleHandle = makeMesh('hood_ladle_handle', ladleHandleGeo, matWood);
    ladleHandle.position.set(railX + 0.004 * S, railY - 0.115 * S, ladleZ);
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    makeStrutBetween('hood_ladle_stem', [railX + 0.004 * S, railY - 0.112 * S, ladleZ], [railX + 0.004 * S, railY - 0.215 * S, ladleZ], 0.0045 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
    const ladleBowlGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.005 * S], [0.034 * S, 0.022 * S], [0.032 * S, 0.030 * S], [0.024 * S, 0.024 * S], [0, 0.010 * S]
    ], 12);
    const ladleBowl = markNamedPart(makeMesh('hood_ladle_bowl', ladleBowlGeo, matTrim));
    ladleBowl.position.set(railX + 0.008 * S, railY - 0.238 * S, ladleZ);
    ladleBowl.rotation.z = 0.22;
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    const spatZ = 0.07 * S;
    const hook2 = makeMesh('hood_utensil_hook_2', hookGeo, matTrim);
    hook2.position.set(railX, railY - 0.014 * S, spatZ);
    animGroup.add(hook2);
    hookGeo.dispose();

    makeStrutBetween('hood_spatula_stem', [railX + 0.004 * S, railY - 0.025 * S, spatZ], [railX + 0.004 * S, railY - 0.175 * S, spatZ], 0.005 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
    const spatBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.078 * S, 0.056 * S, 0.003 * S, 1, 2.5));
    const spatBlade = makeMesh('hood_spatula_blade', spatBladeGeo, matFilter);
    spatBlade.position.set(railX + 0.004 * S, railY - 0.205 * S, spatZ);
    animGroup.add(spatBlade);
    spatBladeGeo.dispose();

    // Compact Magnetic Spice Caddy on -X side (hero asymmetry)
    const caddyW = 0.078 * S;
    const caddyH = 0.044 * S;
    const caddyD = 0.18 * S;
    const caddyX = -L.hoodW * 0.5 - caddyW * 0.5 + 0.006 * S;
    const caddyY = L.skirtH * 0.45;
    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.008 * S, caddyH * 0.72, 0.004 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('hood_spice_caddy', caddyGeo, matDark));
    caddyMesh.position.set(caddyX, caddyY, -0.02 * S);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const rJar = 0.022 * S;
    const jarBodyGeo = makeLatheProfile([[0, 0], [rJar, 0], [rJar, 0.068 * S], [rJar * 0.74, 0.080 * S], [0, 0.080 * S]], 12);
    const jarFillGeo = new THREE.CylinderGeometry(rJar * 0.84, rJar * 0.84, 0.046 * S, 10);
    const jarLidGeo = makeLatheProfile([[0, 0], [rJar * 0.78, 0], [rJar * 0.82, 0.018 * S], [0, 0.018 * S]], 10);

    for (const [ji, jz, sMat] of [[1, -0.060 * S, matSpiceA], [2, 0.020 * S, matSpiceB]]) {
      const jy = caddyY - caddyH * 0.20;
      const fill = makeMesh(`hood_spice_fill_${ji}`, jarFillGeo, sMat);
      fill.position.set(caddyX, jy + 0.026 * S, jz);
      const jar = makeMesh(`hood_spice_jar_${ji}`, jarBodyGeo, matGlass, false);
      jar.position.set(caddyX, jy, jz);
      const lid = makeMesh(`hood_spice_lid_${ji}`, jarLidGeo, matWood);
      lid.position.set(caddyX, jy + 0.076 * S, jz);
      animGroup.add(fill, jar, lid);
    }
    jarBodyGeo.dispose(); jarFillGeo.dispose(); jarLidGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.skirtH + L.pyramidH * 0.5, -L.hoodD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'wall_mount'
  });
  addSocket('exhaust_duct', animGroup, [0, L.ductTopY + 0.068 * S, L.ductZ], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY, L.hoodD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', visorOffset, [0, -0.02 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.skirtH + L.pyramidH) * 0.5, 0],
    halfExtents: [L.hoodW * 0.5, (L.skirtH + L.pyramidH) * 0.5, L.hoodD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_hood_chimney',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.canopyTopY + (L.ductLowerH + L.ductUpperH) * 0.5, L.ductZ],
    halfExtents: [L.ductW * 0.5, (L.ductLowerH + L.ductUpperH) * 0.5, L.ductD * 0.5],
    layer: 'architecture'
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