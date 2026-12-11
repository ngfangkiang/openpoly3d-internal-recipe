// Asset: caged_bunker_wall_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'caged_bunker_wall_light',
  name: 'Caged Bunker Wall Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['bunker', 'industrial', 'wall_light', 'lamp', 'caged', 'military', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear cast-iron flange anchor flush against bunker walls',
    vfx_emitter: 'Front optical center of caged bulb for point light or volumetric glow FX',
    slot_1: 'Top armored cable gland port for modular conduit pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bunker_olive',
      options: ['bunker_olive', 'rust_iron', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fixtureHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'ribbed_cage',
      options: ['ribbed_cage', 'heavy_visor', 'dual_guard']
    },
    hasConduitBox: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bunker Olive Caged Light',
      values: { colorway: 'bunker_olive', accentColor: '', fixtureHeight: 0.48, cageStyle: 'ribbed_cage', hasConduitBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Bulkhead',
      values: { colorway: 'rust_iron', accentColor: '', fixtureHeight: 0.36, cageStyle: 'ribbed_cage', hasConduitBox: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Blast-Guard Beacon',
      values: { colorway: 'hazard_yellow', accentColor: '', fixtureHeight: 0.64, cageStyle: 'dual_guard', hasConduitBox: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Watch Visor Lamp',
      values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', fixtureHeight: 0.52, cageStyle: 'heavy_visor', hasConduitBox: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hooded Tunnel Lamp',
      values: { colorway: 'rust_iron', accentColor: '#00E5FF', fixtureHeight: 0.44, cageStyle: 'heavy_visor', hasConduitBox: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bunker_blast_door',
    'industrial_wall_switch',
    'hanging_factory_lamp',
    'armored_conduit_junction'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bunker_olive', 'rust_iron', 'hazard_yellow'], 'bunker_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fixtureHeight = clamp(options.fixtureHeight, 0.36, 0.64, 0.48);
  const cageStyle = pick(options.cageStyle, ['ribbed_cage', 'heavy_visor', 'dual_guard'], 'ribbed_cage');
  const hasConduitBox = options.hasConduitBox !== undefined ? Boolean(options.hasConduitBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, fixtureHeight, cageStyle, hasConduitBox, nightMode, scale: scaleVal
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
    bunker_olive:  { housing: '#4F5A46', iron: '#353C44', brass: '#C99848', glass: '#DCEEF6', glow: '#FF9E2C', rubber: '#262B30', switchCap: '#C93B4B' },
    rust_iron:     { housing: '#6C4A3B', iron: '#3A3432', brass: '#B88446', glass: '#E6DFCE', glow: '#FF7B29', rubber: '#2B2523', switchCap: '#D4A24C' },
    hazard_yellow: { housing: '#D4A12A', iron: '#30363F', brass: '#B8C4D0', glass: '#E8F4FA', glow: '#FFE066', rubber: '#22262C', switchCap: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.bunker_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = fixtureHeight * S;
  const bodyW = 0.27 * S;
  const ovalRatio = bodyH / bodyW;
  const flangeD = 0.032 * S;
  const gasketD = 0.018 * S;
  const collarD = 0.068 * S;
  const rGlass = bodyW * 0.36;
  const domeDepth = 0.145 * S;
  const domeBaseZ = flangeD + gasketD + collarD * 0.78;
  const bulbBaseZ = flangeD + gasketD + collarD * 0.26;
  const rBulb = rGlass * 0.56;
  const bulbLen = domeDepth * 0.68;
  const rCageX = rGlass + 0.018 * S;
  const rCageY = rGlass * ovalRatio * 0.86 + 0.018 * S;
  const cageApexZ = domeBaseZ + domeDepth + 0.022 * S;
  const rRib = 0.0075 * S;
  const rBolt = 0.011 * S;
  const plateW = bodyW * 0.54;
  const plateH = 0.056 * S;
  const plateD = 0.014 * S;
  const conduitTopY = bodyH * 0.5 + 0.145 * S;

  const L = strictLayout({
    S, bodyH, bodyW, ovalRatio, flangeD, gasketD, collarD,
    rGlass, domeDepth, domeBaseZ, bulbBaseZ, rBulb, bulbLen,
    rCageX, rCageY, cageApexZ, rRib, rBolt, plateW, plateH, plateD, conduitTopY
  });

  const matHousing = makeMat('mat_bunker_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.72, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bunker_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bunker_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSwitch = makeMat('mat_bunker_switch', 'cloth_accent', {
    color: pal.switchCap, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_bunker_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bunker_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bunker_housing) matByName.mat_bunker_housing.color.set(p.housing);
    if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
    if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
    if (matByName.mat_bunker_rubber) matByName.mat_bunker_rubber.color.set(p.rubber);
    if (matByName.mat_bunker_switch) matByName.mat_bunker_switch.color.set(p.switchCap);
    if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
    if (matByName.mat_bunker_bulb) {
      matByName.mat_bunker_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_bunker_bulb, gHex, 0.28);
      setNightEmissive(matByName.mat_bunker_bulb, gHex, 1.85);
    }
  });

  const makeOvalPts = (rx, ry, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
    }
    return pts;
  };

  // 1. Cast-Iron Wall Mounting Backplate (flush at z = 0)
  const flangeW = L.bodyW * 0.56;
  const flangeH = L.bodyH * 0.54;
  const chamferX = flangeW * 0.68;
  const chamferY = flangeH * 0.72;
  const flangePts = [
    [-chamferX, -flangeH], [chamferX, -flangeH],
    [flangeW, -chamferY], [flangeW, chamferY],
    [chamferX, flangeH], [-chamferX, flangeH],
    [-flangeW, chamferY], [-flangeW, -chamferY]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('bunker_wall_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, 0, L.flangeD * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Corner mounting lugs + hex bolts
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.flangeD * 0.85, 0.009 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.020 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.007 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const lx = sx * (flangeW - 0.012 * S);
      const ly = sy * (flangeH * 0.62);
      const lug = makeMesh(`wall_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matHousing);
      lug.position.set(lx, ly, L.flangeD * 0.44);
      animGroup.add(lug);

      const washer = makeMesh(`wall_washer_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, washerGeo, matBrass);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(lx, ly, L.flangeD * 0.88);
      animGroup.add(washer);

      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matIron);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(lx, ly, L.flangeD * 0.96);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose(); boltGeo.dispose(); washerGeo.dispose();

  // 2. Rubber Weather-Seal Gasket & Oval Bulkhead Collar
  const ovalSegs = lodSeg(24, 16);
  const gasketGeo = makeBeveledExtrude(makeOvalPts(L.bodyW * 0.48, L.bodyH * 0.45, ovalSegs), L.gasketD, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  });
  const gasketMesh = markNamedPart(makeMesh('weather_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.flangeD + L.gasketD * 0.5 - 0.003 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const collarOuterPts = makeOvalPts(L.bodyW * 0.445, L.bodyH * 0.415, ovalSegs);
  const collarHolePts = makeOvalPts(L.rGlass * 0.94, L.rGlass * L.ovalRatio * 0.80, ovalSegs).reverse();
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarOuterPts, L.collarD, 0.011 * S, {
    axis: 'z', bevelSegments: 2, holes: [collarHolePts]
  }));
  const collarMesh = markNamedPart(makeMesh('bulkhead_collar', collarGeo, matHousing));
  collarMesh.position.set(0, 0, L.flangeD + L.gasketD + L.collarD * 0.5 - 0.006 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Inner brushed-brass parabolic reflector dish (closed watertight lathe, +Y -> +Z via rotX = +PI/2)
  const reflLatheSegs = lodSeg(20, 12);
  const reflScaleZ = L.ovalRatio * 0.84;
  const reflGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.90, 0],
    [L.rGlass * 0.95, L.collarD * 0.72],
    [L.rGlass * 0.86, L.collarD * 0.74],
    [L.rGlass * 0.62, L.collarD * 0.24],
    [0, L.collarD * 0.14]
  ], reflLatheSegs, [1.0, 1.0, reflScaleZ], 38);
  const reflMesh = markNamedPart(makeMesh('inner_reflector', reflGeo, matBrass));
  reflMesh.rotation.x = Math.PI * 0.5;
  reflMesh.position.set(0, 0, L.flangeD + L.gasketD - 0.004 * S);
  animGroup.add(reflMesh);
  reflGeo.dispose();

  // 3. Glowing Bulb Core (core_pivot) & Ribbed Glass Dome
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bulbBaseZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const socketGeo = makeLatheProfile([
    [0, 0],
    [L.rBulb * 0.54, 0],
    [L.rBulb * 0.58, 0.016 * S],
    [L.rBulb * 0.50, 0.024 * S],
    [L.rBulb * 0.56, 0.036 * S],
    [0, 0.040 * S]
  ], lodSeg(14, 10), null, 35);
  const socketMesh = makeMesh('bulb_brass_socket', socketGeo, matBrass);
  socketMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(socketMesh);
  socketGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0.028 * S],
    [L.rBulb * 0.44, 0.034 * S],
    [L.rBulb * 0.62, 0.056 * S],
    [L.rBulb * 0.98, 0.056 * S + L.bulbLen * 0.48],
    [L.rBulb * 0.86, 0.056 * S + L.bulbLen * 0.80],
    [L.rBulb * 0.46, 0.056 * S + L.bulbLen * 0.96],
    [0, 0.056 * S + L.bulbLen]
  ], lodSeg(16, 12), [1.0, 1.0, 1.12], 55);
  const bulbMesh = markNamedPart(makeMesh('tungsten_bulb_core', bulbGeo, matBulb, false));
  bulbMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filamentPts = [
    [-L.rBulb * 0.24, 0, 0.042 * S],
    [-L.rBulb * 0.34, L.rBulb * 0.22, 0.056 * S + L.bulbLen * 0.46],
    [0, L.rBulb * 0.36, 0.056 * S + L.bulbLen * 0.68],
    [L.rBulb * 0.34, L.rBulb * 0.22, 0.056 * S + L.bulbLen * 0.46],
    [L.rBulb * 0.24, 0, 0.042 * S]
  ];
  const filGeo = makeTaperedTube(filamentPts, 0.004 * S, lodSeg(14, 10), 6, { capEnds: true });
  const filMesh = makeMesh('bulb_filament_arc', filGeo, matBrass, false);
  corePivot.add(filMesh);
  filGeo.dispose();

  // Outer closed Fresnel glass dome
  const glassGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rGlass * 0.96, -0.012 * S],
    [L.rGlass * 1.00, 0.012 * S],
    [L.rGlass * 0.96, L.domeDepth * 0.38],
    [L.rGlass * 0.82, L.domeDepth * 0.72],
    [L.rGlass * 0.52, L.domeDepth * 0.93],
    [0, L.domeDepth]
  ], lodSeg(22, 14), [1.0, 1.0, reflScaleZ], 50);
  const glassMesh = markNamedPart(makeMesh('ribbed_glass_dome', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, 0, L.domeBaseZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Outer bezel clamping ring + 4 brass thumb-screw clamps
  const bezelPts = [];
  const bezelSegs = lodSeg(26, 18);
  for (let i = 0; i < bezelSegs; i++) {
    const a = (i / bezelSegs) * Math.PI * 2;
    bezelPts.push([Math.cos(a) * (L.rGlass * 1.08), Math.sin(a) * (L.rGlass * reflScaleZ * 1.07), L.domeBaseZ + 0.006 * S]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeTaperedTube(bezelPts, 0.012 * S, bezelSegs, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }));
  const bezelMesh = markNamedPart(makeMesh('cage_clamp_bezel', bezelGeo, matIron));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  for (const [idx, ang] of [[1, 0.65], [2, Math.PI - 0.65], [3, Math.PI + 0.65], [4, -0.65]]) {
    const tx = Math.cos(ang) * (L.rGlass * 1.15);
    const ty = Math.sin(ang) * (L.rGlass * reflScaleZ * 1.14);
    const clampNut = makeMesh(`bezel_thumb_clamp_${idx}`, thumbGeo, matBrass);
    clampNut.position.set(tx, ty, L.domeBaseZ + 0.006 * S);
    clampNut.rotation.z = ang;
    animGroup.add(clampNut);
  }
  thumbGeo.dispose();

  // 4. Protective Wire Cage / Heavy Visor / Dual Guard (structure knob)
  const makeCageArch = (name, startAng, endAng, zApex, rOutX, rOutY, ribRadius) => {
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = startAng + (endAng - startAng) * t;
      const arch = Math.sin(t * Math.PI);
      const radScale = Math.cos((t - 0.5) * Math.PI);
      const x = Math.cos(a) * rOutX * (1 - 0.96 * Math.pow(arch, 1.75));
      const y = Math.sin(a) * rOutY * (1 - 0.96 * Math.pow(arch, 1.75));
      const z = L.domeBaseZ - 0.004 * S + (zApex - L.domeBaseZ + 0.004 * S) * Math.pow(Math.max(0, radScale), 0.72);
      pts.push([x, y, z]);
    }
    const geo = bakeConvexEdgeHighlight(makeTaperedTube(pts, ribRadius, lodSeg(16, 12), 7, { capEnds: true }));
    const m = makeMesh(name, geo, matIron);
    animGroup.add(m);
    geo.dispose();
    return m;
  };

  if (cageStyle === 'ribbed_cage') {
    makeCageArch('cage_rib_vertical', -Math.PI * 0.5, Math.PI * 0.5, L.cageApexZ, L.rCageX, L.rCageY, L.rRib);
    makeCageArch('cage_rib_horizontal', 0, Math.PI, L.cageApexZ, L.rCageX, L.rCageY, L.rRib);
    makeCageArch('cage_rib_diag_a', -Math.PI * 0.25, Math.PI * 0.75, L.cageApexZ, L.rCageX, L.rCageY, L.rRib * 0.92);
    makeCageArch('cage_rib_diag_b', Math.PI * 0.25, Math.PI * 1.25, L.cageApexZ, L.rCageX, L.rCageY, L.rRib * 0.92);

    const midRingPts = [];
    const rSegs = lodSeg(24, 16);
    for (let i = 0; i < rSegs; i++) {
      const a = (i / rSegs) * Math.PI * 2;
      midRingPts.push([Math.cos(a) * (L.rCageX * 0.84), Math.sin(a) * (L.rCageY * 0.84), L.domeBaseZ + L.domeDepth * 0.54]);
    }
    const midRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(midRingPts, L.rRib * 0.92, rSegs, 7, { closed: true }));
    const midRing = markNamedPart(makeMesh('cage_mid_guard_ring', midRingGeo, matIron));
    animGroup.add(midRing);
    midRingGeo.dispose();

    const bossGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.014 * S, 10);
    const boss = makeMesh('cage_apex_boss', bossGeo, matBrass);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(0, 0, L.cageApexZ);
    animGroup.add(boss);
    bossGeo.dispose();
  } else if (cageStyle === 'heavy_visor') {
    // Angled upper glare-shield bunker visor + lower 3-bar cage
    const visorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
      L.rCageX * 2.38, L.domeDepth * 1.18, 0.014 * S, 0.42 / S, 0.10 / S, { segX: 14, segY: 8, oval: 0.45 }
    ));
    const visorMesh = markNamedPart(makeMesh('bunker_glare_visor', visorGeo, matHousing));
    visorMesh.rotation.x = -Math.PI * 0.38;
    visorMesh.position.set(0, L.rCageY * 0.62, L.domeBaseZ + L.domeDepth * 0.52);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.092 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`visor_mount_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
      ear.position.set(sx * (L.rCageX * 1.04), L.rCageY * 0.28, L.domeBaseZ + 0.032 * S);
      animGroup.add(ear);
    }
    earGeo.dispose();

    // Lower protective bars under the visor
    for (const [bIdx, yFrac, zFrac] of [[1, -0.22, 0.72], [2, -0.54, 0.56], [3, -0.80, 0.34]]) {
      const spanX = L.rCageX * Math.sqrt(Math.max(0.18, 1 - yFrac * yFrac * 0.82));
      const yBar = yFrac * L.rCageY;
      const zBar = L.domeBaseZ + L.domeDepth * zFrac + 0.022 * S;
      const barPts = [
        [-spanX * 1.02, yBar, L.domeBaseZ],
        [-spanX * 0.76, yBar, zBar * 0.92],
        [0, yBar, zBar],
        [spanX * 0.76, yBar, zBar * 0.92],
        [spanX * 1.02, yBar, L.domeBaseZ]
      ];
      const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, L.rRib * 1.05, 12, 7, { capEnds: true }));
      const bar = makeMesh(`visor_lower_bar_${bIdx}`, barGeo, matIron);
      animGroup.add(bar);
      barGeo.dispose();
    }
  } else {
    // dual_guard: 6 heavy radial ribs + twin concentric rings + side blast bumpers
    for (let k = 0; k < 3; k++) {
      const a0 = (k / 3) * Math.PI;
      makeCageArch(`cage_heavy_rib_${k + 1}`, a0, a0 + Math.PI, L.cageApexZ + 0.008 * S, L.rCageX * 1.04, L.rCageY * 1.04, L.rRib * 1.15);
    }
    for (const [rIdx, scaleXY, zOff] of [[1, 0.88, 0.44], [2, 0.54, 0.84]]) {
      const ringPts = [];
      const rSegs = lodSeg(24, 16);
      for (let i = 0; i < rSegs; i++) {
        const a = (i / rSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * (L.rCageX * 1.04 * scaleXY), Math.sin(a) * (L.rCageY * 1.04 * scaleXY), L.domeBaseZ + L.domeDepth * zOff + 0.012 * S]);
      }
      const rGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRib * 1.08, rSegs, 7, { closed: true }));
      const ring = markNamedPart(makeMesh(`cage_dual_ring_${rIdx}`, rGeo, matIron));
      animGroup.add(ring);
      rGeo.dispose();
    }
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH * 0.42, 0.088 * S, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`blast_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matHousing);
      bumper.position.set(sx * (L.bodyW * 0.51), 0, L.flangeD + L.gasketD + 0.044 * S);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const bossGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.018 * S, 8);
    const boss = makeMesh('cage_heavy_apex_cap', bossGeo, matBrass);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(0, 0, L.cageApexZ + 0.008 * S);
    animGroup.add(boss);
    bossGeo.dispose();
  }

  // 5. Conduit Junction Box, Armored Pipe & Side Toggle Switch (structure knob)
  const glandGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.020 * S, 0.022 * S],
    [0.022 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 10, null, 35);
  const topGland = markNamedPart(makeMesh('top_cable_gland', glandGeo, matBrass));
  topGland.position.set(0, L.bodyH * 0.43, L.flangeD + L.gasketD + L.collarD * 0.36);
  animGroup.add(topGland);

  const botPlug = makeMesh('bottom_drain_plug', glandGeo, matBrass);
  botPlug.rotation.x = Math.PI;
  botPlug.position.set(0, -L.bodyH * 0.43, L.flangeD + L.gasketD + L.collarD * 0.36);
  animGroup.add(botPlug);
  glandGeo.dispose();

  if (hasConduitBox) {
    const pipeZ = L.flangeD + L.gasketD + L.collarD * 0.36;
    const conduitPts = [
      [0, L.bodyH * 0.44, pipeZ],
      [0, L.bodyH * 0.52, pipeZ],
      [0, L.bodyH * 0.56, pipeZ * 0.72],
      [0, L.conduitTopY, 0.036 * S]
    ];
    const pipeGeo = bakeConvexEdgeHighlight(makeTaperedTube(conduitPts, 0.014 * S, 12, 8, { capEnds: true }));
    const pipeMesh = markNamedPart(makeMesh('armored_conduit_pipe', pipeGeo, matIron));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.088 * S, 0.068 * S, 0.010 * S, 2, 2.4));
    const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matHousing));
    jBox.position.set(0, L.conduitTopY + 0.028 * S, 0.034 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const jLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.074 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const jLid = makeMesh('junction_box_lid', jLidGeo, matIron);
    jLid.position.set(0, L.conduitTopY + 0.028 * S, 0.070 * S);
    animGroup.add(jLid);
    jLidGeo.dispose();

    // Asymmetric side power toggle switch (+X flank)
    const swBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.086 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const swBox = markNamedPart(makeMesh('side_switch_box', swBoxGeo, matIron));
    swBox.position.set(flangeW + 0.022 * S, -0.025 * S, 0.028 * S);
    animGroup.add(swBox);
    swBoxGeo.dispose();

    const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [flangeW + 0.022 * S, -0.025 * S, 0.056 * S], {
      role: 'toggle_switch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] }
    }));
    const switchOffset = makeOffsetGroup(switchPivot, 'switch_state_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
    const leverGeo = new THREE.CylinderGeometry(0.006 * S, 0.008 * S, 0.032 * S, 8);
    const leverMesh = makeMesh('switch_toggle_lever', leverGeo, matBrass);
    leverMesh.rotation.x = Math.PI * 0.5;
    leverMesh.position.set(0, 0, 0.014 * S);
    switchOffset.add(leverMesh);
    leverGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const knobMesh = makeMesh('switch_toggle_knob', knobGeo, matSwitch);
    knobMesh.position.set(0, 0, 0.030 * S);
    switchOffset.add(knobMesh);
    knobGeo.dispose();

    const ledGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
    const ledMesh = makeMesh('switch_status_led', ledGeo, matBulb, false);
    ledMesh.rotation.x = Math.PI * 0.5;
    ledMesh.position.set(flangeW + 0.022 * S, 0.005 * S, 0.058 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();
  }

  // 6. Industrial Spec Nameplate + 256px Surface Decal (unobstructed lower flange tab)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.003 * S, 1, 2.8));
  const plateMesh = markNamedPart(makeMesh('bunker_spec_plate', plateGeo, matIron));
  plateMesh.position.set(0, -flangeH + L.plateH * 0.42, L.flangeD + L.plateD * 0.5 - 0.002 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_bunker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A12A';
    for (let x = -h; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 16);
      ctx2d.lineTo(x - 12, 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 20, w - 12, h - 26);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // 240V', w * 0.5, h * 0.54, w - 28);
    ctx2d.fillStyle = '#D4A12A';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('BLAST PROOF IP67', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('bunker_spec_decal', plateMesh, matSpecDecal, [L.plateW * 0.88, L.plateH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, L.domeDepth * 0.55], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasConduitBox ? L.conduitTopY + 0.072 * S : L.bodyH * 0.47, hasConduitBox ? 0.034 * S : L.flangeD + L.gasketD + L.collarD * 0.36], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bunker_wall_light',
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