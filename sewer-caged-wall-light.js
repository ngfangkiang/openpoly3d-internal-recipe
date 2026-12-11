// Asset: sewer_caged_wall_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'sewer_caged_wall_light',
  name: 'Sewer Caged Wall Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['sewer', 'industrial', 'wall_light', 'caged', 'bulkhead', 'lamp', 'tunnel', 'underground'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Bulb core center for volumetric light cones, flicker sparks, or moth VFX',
    conduit_port: 'Upper junction conduit entry for modular sewer pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_sewer',
      options: ['cast_iron_sewer', 'oxidized_bronze', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageBarCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasDripHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConduitPipe: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Sewer Bulkhead',
      values: { colorway: 'cast_iron_sewer', accentColor: '', cageBarCount: 6, hasDripHood: true, hasConduitPipe: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cage Lamp',
      values: { colorway: 'cast_iron_sewer', accentColor: '', cageBarCount: 4, hasDripHood: false, hasConduitPipe: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Tunnel Lamp',
      values: { colorway: 'hazard_yellow', accentColor: '', cageBarCount: 8, hasDripHood: true, hasConduitPipe: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Amber Bronze Lamp',
      values: { colorway: 'oxidized_bronze', accentColor: '#FF9E2C', cageBarCount: 6, hasDripHood: true, hasConduitPipe: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Toxic Green Conduit Lamp',
      values: { colorway: 'hazard_yellow', accentColor: '#3FB950', cageBarCount: 8, hasDripHood: false, hasConduitPipe: true, nightMode: true, scale: 1.15 }
    }
  },
  relatedAssets: [
    'sewer_valve_wheel_pipe',
    'tunnel_junction_fuse_box',
    'sewer_grate_drain_cover',
    'hanging_tunnel_cage_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_sewer', 'oxidized_bronze', 'hazard_yellow'], 'cast_iron_sewer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawBars = clampInt(options.cageBarCount, 4, 8, 6);
  const cageBarCount = rawBars % 2 === 0 ? rawBars : Math.min(8, rawBars + 1);
  const hasDripHood = options.hasDripHood !== undefined ? Boolean(options.hasDripHood) : true;
  const hasConduitPipe = options.hasConduitPipe !== undefined ? Boolean(options.hasConduitPipe) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageBarCount, hasDripHood, hasConduitPipe, nightMode, scale: scaleVal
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
    cast_iron_sewer: { body: '#3B424B', cage: '#8A96A4', brass: '#C89B4B', enamel: '#EDE4D0', gasket: '#252930', switchCap: '#C93B4B', glow: '#FF9E2C', glass: '#DCEEF8' },
    oxidized_bronze: { body: '#4A5750', cage: '#7E8F85', brass: '#D4A24C', enamel: '#EFE7D4', gasket: '#292D2B', switchCap: '#B84A39', glow: '#FFB84D', glass: '#D8F2EC' },
    hazard_yellow:   { body: '#D99B26', cage: '#3A414A', brass: '#B8C4D0', enamel: '#F4EFE4', gasket: '#23272E', switchCap: '#D63838', glow: '#FFE066', glass: '#E6F4FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_sewer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const gasketD = 0.014 * S;
  const plateW = 0.24 * S;
  const plateH = 0.34 * S;
  const plateD = 0.030 * S;
  const plateZ0 = gasketD;
  const plateFrontZ = plateZ0 + plateD;
  const housingZ0 = plateFrontZ - 0.008 * S;
  const housingDepth = 0.062 * S;
  const rHousingBase = 0.112 * S;
  const rHousingRim = 0.098 * S;
  const rGlass = 0.072 * S;
  const glassLen = 0.162 * S;
  const rCage = rGlass + 0.022 * S;
  const cageMidZ = housingZ0 + 0.156 * S;
  const cageFrontZ = housingZ0 + 0.246 * S;
  const rFrontRing = 0.036 * S;
  const rHood = rCage + 0.020 * S;
  const L = strictLayout({
    S, gasketD, plateW, plateH, plateD, plateZ0, plateFrontZ,
    housingZ0, housingDepth, rHousingBase, rHousingRim,
    rGlass, glassLen, rCage, cageMidZ, cageFrontZ, rFrontRing, rHood,
    cageBarCount, hasDripHood, hasConduitPipe
  });

  const matCastIron = makeMat('mat_cast_iron', 'primary_surface', {
    color: pal.body,
    roughness: 0.76,
    metalness: 0.34,
    hdrMetalness: 0.72,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCageSteel = makeMat('mat_cage_steel', 'secondary_trim', {
    color: pal.cage,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGasket = makeMat('mat_rubber_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matEnamel = makeMat('mat_enamel_reflector', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.06
  });
  const matSwitchCap = makeMat('mat_switch_cap', 'cloth_accent', {
    color: pal.switchCap,
    roughness: 0.46,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_glass_dome', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulbCore = makeMat('mat_bulb_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_bulb_filament', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.10 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_sewer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.body);
    if (matByName.mat_cage_steel) matByName.mat_cage_steel.color.set(p.cage);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_rubber_gasket) matByName.mat_rubber_gasket.color.set(p.gasket);
    if (matByName.mat_enamel_reflector) matByName.mat_enamel_reflector.color.set(p.enamel);
    if (matByName.mat_switch_cap) matByName.mat_switch_cap.color.set(p.switchCap);
    if (matByName.mat_glass_dome) matByName.mat_glass_dome.color.set(p.glass);
    if (matByName.mat_bulb_core) {
      matByName.mat_bulb_core.color.set(gHex);
      setDayEmissive(matByName.mat_bulb_core, gHex, 0.24);
      setNightEmissive(matByName.mat_bulb_core, gHex, 1.85);
    }
    if (matByName.mat_bulb_filament) {
      setDayEmissive(matByName.mat_bulb_filament, gHex, 0.35);
      setNightEmissive(matByName.mat_bulb_filament, gHex, 2.10);
    }
  });

  // 1. Wall Gasket, Cast-Iron Backplate, Rear Stiffening Ribs & Corner Anchor Bolts
  const gasketGeo = makeRoundedBox(L.plateW + 0.018 * S, L.plateH + 0.018 * S, L.gasketD, 0.018 * S, 2, 2.5);
  const gasketMesh = markNamedPart(makeMesh('wall_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.022 * S, 2, 2.45)
  );
  const plateMesh = markNamedPart(makeMesh('wall_backplate', plateGeo, matCastIron));
  plateMesh.position.set(0, 0, L.plateZ0 + L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plateH * 0.62, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rib = makeMesh(`back_rib_${idx + 1}`, ribGeo, matCastIron);
    rib.position.set(sx * (L.plateW * 0.34), 0, L.gasketD * 0.65);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [0.015 * S, 0],
        [0.0075 * S, 0.013 * S],
        [-0.0075 * S, 0.013 * S],
        [-0.015 * S, 0],
        [-0.0075 * S, -0.013 * S],
        [0.0075 * S, -0.013 * S]
      ],
      0.018 * S,
      0.003 * S,
      { axis: 'z', bevelSegments: 1 }
    )
  );
  const washerGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.006 * S, 10);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plateW * 0.35);
      const by = sy * (L.plateH * 0.38);
      const washer = makeMesh(`mount_washer_${boltIdx}`, washerGeo, matCageSteel);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(bx, by, L.plateFrontZ + 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`mount_bolt_${boltIdx}`, boltGeo, matBrass);
      bolt.position.set(bx, by, L.plateFrontZ + 0.008 * S);
      animGroup.add(bolt);
      boltIdx += 1;
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Stepped Cast-Iron Lamp Housing & Porcelain Enamel Reflector Dish
  const housingGeo = bakeConvexEdgeHighlight(
    makeLatheProfile([
      [0, 0],
      [L.rHousingBase, 0],
      [L.rHousingBase, 0.018 * S],
      [L.rHousingRim * 1.04, 0.030 * S],
      [L.rHousingRim, 0.048 * S],
      [L.rHousingRim * 1.07, 0.054 * S],
      [L.rHousingRim * 1.07, L.housingDepth],
      [0, L.housingDepth]
    ], 24)
  );
  const housingMesh = markNamedPart(makeMesh('lamp_housing', housingGeo, matCastIron));
  housingMesh.rotation.x = Math.PI * 0.5;
  housingMesh.position.set(0, 0, L.housingZ0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const reflectorGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.64, 0],
    [L.rGlass * 0.96, 0.016 * S],
    [L.rGlass * 1.02, 0.022 * S],
    [0, 0.022 * S]
  ], 22);
  const reflectorMesh = markNamedPart(makeMesh('reflector_dish', reflectorGeo, matEnamel));
  reflectorMesh.rotation.x = Math.PI * 0.5;
  reflectorMesh.position.set(0, 0, L.housingZ0 + L.housingDepth - 0.008 * S);
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  // 3. Energy Core Pivot (Brass Socket + Glowing Bulb + Filament Coil)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.housingZ0 + L.housingDepth + 0.006 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const socketGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.028 * S, -0.010 * S],
    [0.028 * S, 0.012 * S],
    [0.023 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const socketMesh = markNamedPart(makeMesh('bulb_socket', socketGeo, matBrass));
  socketMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(socketMesh);
  socketGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0.016 * S],
    [0.020 * S, 0.016 * S],
    [0.025 * S, 0.044 * S],
    [0.042 * S, 0.078 * S],
    [0.044 * S, 0.104 * S],
    [0.032 * S, 0.124 * S],
    [0.014 * S, 0.132 * S],
    [0, 0.134 * S]
  ], 20);
  const bulbMesh = markNamedPart(makeMesh('bulb_core', bulbGeo, matBulbCore, false));
  bulbMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentGeo = makeTaperedTube([
    [-0.010 * S, 0, 0.028 * S],
    [-0.014 * S, 0.008 * S, 0.076 * S],
    [0, 0, 0.108 * S],
    [0.014 * S, -0.008 * S, 0.076 * S],
    [0.010 * S, 0, 0.028 * S]
  ], 0.0045 * S, 14, 6);
  const filamentMesh = makeMesh('bulb_filament', filamentGeo, matFilament, false);
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  // 4. Heavy Ribbed Glass Bulkhead Dome
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 1.03, 0],
    [L.rGlass, 0.018 * S],
    [L.rGlass, L.glassLen * 0.56],
    [L.rGlass * 0.92, L.glassLen * 0.74],
    [L.rGlass * 0.72, L.glassLen * 0.89],
    [L.rGlass * 0.38, L.glassLen * 0.97],
    [0, L.glassLen]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('glass_dome', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, 0, L.housingZ0 + L.housingDepth - 0.004 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Protective Industrial Wire Cage & Side Wing-Nut Latches
  const baseRingGeo = new THREE.TorusGeometry(L.rCage, 0.011 * S, 8, 24);
  const baseRing = markNamedPart(makeMesh('cage_base_ring', baseRingGeo, matCageSteel));
  baseRing.position.set(0, 0, L.housingZ0 + L.housingDepth + 0.004 * S);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const midBandGeo = new THREE.TorusGeometry(L.rCage * 0.99, 0.0085 * S, 8, 24);
  const midBand = markNamedPart(makeMesh('cage_mid_band', midBandGeo, matCageSteel));
  midBand.position.set(0, 0, L.cageMidZ);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const frontRingGeo = new THREE.TorusGeometry(L.rFrontRing, 0.009 * S, 8, 18);
  const frontRing = markNamedPart(makeMesh('cage_front_ring', frontRingGeo, matCageSteel));
  frontRing.position.set(0, 0, L.cageFrontZ);
  animGroup.add(frontRing);
  frontRingGeo.dispose();

  const apexCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rFrontRing * 0.86, -0.006 * S],
    [L.rFrontRing * 0.82, 0.006 * S],
    [L.rFrontRing * 0.42, 0.014 * S],
    [0, 0.016 * S]
  ], 16));
  const apexCap = markNamedPart(makeMesh('cage_apex_cap', apexCapGeo, matBrass));
  apexCap.rotation.x = Math.PI * 0.5;
  apexCap.position.set(0, 0, L.cageFrontZ);
  animGroup.add(apexCap);
  apexCapGeo.dispose();

  for (let i = 0; i < L.cageBarCount; i += 1) {
    const ang = (i / L.cageBarCount) * Math.PI * 2 + Math.PI / L.cageBarCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rCage, sa * L.rCage, L.housingZ0 + L.housingDepth - 0.010 * S],
      [ca * L.rCage, sa * L.rCage, L.cageMidZ],
      [ca * L.rCage * 0.86, sa * L.rCage * 0.86, L.cageFrontZ - 0.036 * S],
      [ca * L.rFrontRing * 0.92, sa * L.rFrontRing * 0.92, L.cageFrontZ]
    ];
    const cageRibGeo = makeTaperedTube(ribPts, 0.0075 * S, 14, 8);
    const cageRib = makeMesh(`cage_rib_${i + 1}`, cageRibGeo, matCageSteel);
    animGroup.add(cageRib);
    cageRibGeo.dispose();
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = makeMesh(`cage_latch_${tag}`, latchGeo, matCastIron);
    latch.position.set(sx * (L.rHousingRim + 0.006 * S), 0, L.housingZ0 + L.housingDepth - 0.002 * S);
    animGroup.add(latch);

    const wing = makeMesh(`wing_screw_${tag}`, wingGeo, matBrass);
    wing.position.set(sx * (L.rHousingRim + 0.018 * S), 0, L.housingZ0 + L.housingDepth + 0.010 * S);
    animGroup.add(wing);
  }
  latchGeo.dispose();
  wingGeo.dispose();

  // 6. Optional Top Sewer Drip Hood Visor (Structure Knob)
  if (L.hasDripHood) {
    const hoodPts = [];
    const hoodSteps = 10;
    const halfArc = Math.PI * 0.44;
    for (let i = 0; i <= hoodSteps; i += 1) {
      const a = -halfArc + (i / hoodSteps) * (halfArc * 2);
      hoodPts.push([Math.sin(a) * L.rHood, Math.cos(a) * L.rHood, L.housingZ0 + 0.132 * S]);
    }
    const hoodGeo = bakeConvexEdgeHighlight(
      makeLoftSurface(hoodPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.072 * S, scaleY: 0.010 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.098 * S, scaleY: 0.012 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.072 * S, scaleY: 0.010 * S }
      ], { tubularSeg: 18, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] })
    );
    const hoodMesh = markNamedPart(makeMesh('drip_hood', hoodGeo, matCastIron));
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.068 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const brk = makeMesh(`hood_bracket_${tag}`, hBrkGeo, matCageSteel);
      brk.position.set(sx * (L.rHood * 0.92), 0.022 * S, L.housingZ0 + 0.066 * S);
      animGroup.add(brk);
    }
    hBrkGeo.dispose();
  }

  // 7. Optional Upper Conduit Junction Box, Brass Union & Curved Wall Pipe (Structure Knob)
  if (L.hasConduitPipe) {
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.066 * S, 0.056 * S, 0.010 * S, 2, 2.4));
    const jBox = markNamedPart(makeMesh('conduit_box_top', jBoxGeo, matCastIron));
    jBox.position.set(0, L.plateH * 0.5 + 0.020 * S, L.plateZ0 + 0.024 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const unionGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.024 * S, 0.020 * S],
      [0.018 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 8);
    const unionMesh = markNamedPart(makeMesh('conduit_union_top', unionGeo, matBrass));
    unionMesh.position.set(0, L.plateH * 0.5 + 0.046 * S, L.plateZ0 + 0.024 * S);
    animGroup.add(unionMesh);
    unionGeo.dispose();

    const pipePts = [
      [0, L.plateH * 0.5 + 0.064 * S, L.plateZ0 + 0.024 * S],
      [0, L.plateH * 0.5 + 0.118 * S, L.plateZ0 + 0.024 * S],
      [-0.048 * S, L.plateH * 0.5 + 0.148 * S, L.plateZ0 + 0.022 * S],
      [-0.142 * S, L.plateH * 0.5 + 0.148 * S, L.plateZ0 + 0.022 * S],
      [-0.168 * S, L.plateH * 0.5 + 0.122 * S, L.plateZ0 + 0.022 * S],
      [-0.168 * S, -L.plateH * 0.42, L.plateZ0 + 0.022 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.015 * S, 22, 10);
    const pipeMesh = markNamedPart(makeMesh('conduit_pipe', pipeGeo, matCageSteel));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.046 * S, 0.006 * S, 1, 2.4));
    for (const [ci, cy] of [L.plateH * 0.24, -L.plateH * 0.26].entries()) {
      const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matBrass);
      clampMesh.position.set(-0.168 * S, cy, L.plateZ0 + 0.012 * S);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();
  }

  // 8. Asymmetric Side Rotary Switch Box (+X Flank)
  const nippleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.030 * S, 10);
  const nipple = makeMesh('switch_nipple', nippleGeo, matBrass);
  nipple.rotation.z = Math.PI * 0.5;
  nipple.position.set(L.plateW * 0.5 + 0.006 * S, -0.024 * S, L.plateZ0 + 0.018 * S);
  animGroup.add(nipple);
  nippleGeo.dispose();

  const swBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.078 * S, 0.046 * S, 0.008 * S, 2, 2.4));
  const swBox = markNamedPart(makeMesh('side_switch_box', swBoxGeo, matCastIron));
  swBox.position.set(L.plateW * 0.5 + 0.036 * S, -0.024 * S, L.plateZ0 + 0.020 * S);
  animGroup.add(swBox);
  swBoxGeo.dispose();

  const swKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.040 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const swKnob = markNamedPart(makeMesh('switch_knob', swKnobGeo, matSwitchCap));
  swKnob.position.set(L.plateW * 0.5 + 0.036 * S, -0.024 * S, L.plateZ0 + 0.048 * S);
  swKnob.rotation.z = 0.35;
  animGroup.add(swKnob);
  swKnobGeo.dispose();

  // 9. Lower Industrial Hazard & Spec Stencil Plate Decal
  const matSpecDecal = makeCanvasDecal('mat_spec_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -24; x < w + 24; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18);
      ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x + 14, h - 18);
      ctx2d.lineTo(x + 4, h);
      ctx2d.lineTo(x - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEWER SEC-04', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('240V · IP67', w * 0.5, h * 0.69, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.28 });

  mountSurfaceDecal('spec_plate_decal', plateMesh, matSpecDecal, [L.plateW * 0.56, 0.048 * S], {
    face: '+z',
    offsetUV: [0, -L.plateH * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Physics Collider
  addSocket('vfx_emitter', corePivot, [0, 0, 0.088 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('conduit_port', animGroup, [0, L.plateH * 0.5 + 0.064 * S, L.plateZ0 + 0.024 * S], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_wall_light_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}