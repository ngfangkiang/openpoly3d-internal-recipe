// Asset: minion_smelting_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi minion smelting forge with recessed firebox, hinged iron grate door, articulated side bellows, offset chimney, and optional ingot/anvil station.

export const meta = {
  id: 'minion_smelting_forge',
  name: 'Minion Smelting Forge',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['forge', 'smelting', 'minion', 'crafting', 'blacksmith', 'furnace', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed firebox cavity for ore crucibles or ember VFX',
    top_stack: 'Flat hood ledge for stacking lanterns, tools, or small props',
    slot_1: 'Front hearth apron shelf for freshly smelted ingots or tongs',
    vfx_exhaust: 'Chimney flue mouth for smoke plume and spark VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'minion_iron',
      options: ['minion_iron', 'goblin_brass', 'volcanic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasIngotStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Minion Iron Forge',
      values: { colorway: 'minion_iron', accentColor: '', forgeWidth: 1.05, hasIngotStation: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Furnace',
      values: { colorway: 'minion_iron', accentColor: '', forgeWidth: 0.85, hasIngotStation: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Goblin Foundry',
      values: { colorway: 'goblin_brass', accentColor: '', forgeWidth: 1.30, hasIngotStation: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Runefire Smelter',
      values: { colorway: 'volcanic_obsidian', accentColor: '#00E5FF', forgeWidth: 1.10, hasIngotStation: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Kiln',
      values: { colorway: 'goblin_brass', accentColor: '#FF3B6B', forgeWidth: 1.20, hasIngotStation: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'minion_ore_cart',
    'dwarven_quenching_barrel',
    'blacksmith_tool_rack',
    'glowing_ingot_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['minion_iron', 'goblin_brass', 'volcanic_obsidian'], 'minion_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 0.85, 1.30, 1.05);
  const hasIngotStation = options.hasIngotStation !== undefined ? Boolean(options.hasIngotStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasIngotStation, openAmount, nightMode, scale: scaleVal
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
    minion_iron: {
      stone: '#6E7682', iron: '#3A414A', brass: '#D4A24C',
      wood: '#8C5E36', leather: '#5A3A22', coal: '#25282E',
      glow: '#FF9E2C', ingot: '#E6B84C', water: '#5AC8E8'
    },
    goblin_brass: {
      stone: '#7B7468', iron: '#433D38', brass: '#E2AC3E',
      wood: '#7A4D2A', leather: '#6A3B28', coal: '#2A2524',
      glow: '#FF7B24', ingot: '#F2C14E', water: '#4EC2B4'
    },
    volcanic_obsidian: {
      stone: '#484D58', iron: '#2B303A', brass: '#B68A48',
      wood: '#5E4230', leather: '#472E24', coal: '#1E2026',
      glow: '#FF4B2B', ingot: '#D49A42', water: '#48A8D8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.minion_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = forgeWidth * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.80 * S;
  const bodyW = plinthW * 0.80;
  const bodyH = 0.68 * S;
  const bodyD = plinthD * 0.82;
  const wallBorder = 0.105 * S;
  const recessD = bodyD * 0.62;
  const openW = bodyW - wallBorder * 2;
  const openH = bodyH - wallBorder * 2;
  const bodyTopY = plinthH + bodyH;
  const hoodH = 0.34 * S;
  const hoodTopY = bodyTopY + hoodH;
  const chimneyH = 0.72 * S;
  const chimneyX = -bodyW * 0.13;
  const chimneyZ = -bodyD * 0.10;
  const rFlue = 0.115 * S;
  const doorW = openW + 0.044 * S;
  const doorH = openH + 0.036 * S;
  const doorHingeX = -openW * 0.5 - 0.022 * S;
  const doorHingeY = plinthH + bodyH * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.016 * S;
  const bellowsBaseX = bodyW * 0.5 + 0.10 * S;
  const bellowsY = plinthH + 0.24 * S;
  const stationW = 0.44 * S;
  const stationH = 0.46 * S;
  const stationD = 0.54 * S;
  const stationX = -bodyW * 0.5 - stationW * 0.5 - 0.01 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, bodyW, bodyH, bodyD, wallBorder, recessD,
    openW, openH, bodyTopY, hoodH, hoodTopY, chimneyH, chimneyX, chimneyZ, rFlue,
    doorW, doorH, doorHingeX, doorHingeY, doorHingeZ,
    bellowsBaseX, bellowsY, stationW, stationH, stationD, stationX,
    hasIngotStation
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_forge_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matLeather = makeMat('mat_forge_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matCoal = makeMat('mat_forge_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.90, metalness: 0.04
  });
  const matIngot = makeMat('mat_forge_ingot', 'metal_hardware', {
    color: pal.ingot, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: glowHex, roughness: 0.28, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.82, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.minion_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_coal) matByName.mat_forge_coal.color.set(p.coal);
    if (matByName.mat_forge_ingot) matByName.mat_forge_ingot.color.set(p.ingot);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(gHex);
      setDayEmissive(matByName.mat_forge_ember, gHex, 0.42);
      setNightEmissive(matByName.mat_forge_ember, gHex, 1.45);
    }
  });

  const forgeBodyGroup = makeGroup('forge_main_group');
  animGroup.add(forgeBodyGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('forge_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  forgeBodyGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH + 0.012 * S, 0.11 * S, 0.014 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      forgeBodyGroup.add(foot);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.72, sz * (L.plinthD * 0.5 + 0.010 * S));
      forgeBodyGroup.add(rv);
    }
  }
  footGeo.dispose();

  const kilnGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.recessD, 0.018 * S, { upAxis: '+z' });
  const kilnMesh = markNamedPart(makeMesh('forge_kiln_body', kilnGeo, matStone));
  kilnMesh.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.008 * S, 0);
  forgeBodyGroup.add(kilnMesh);
  kilnGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.095 * S, 0.16 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const apronMesh = markNamedPart(makeMesh('forge_hearth_apron', apronGeo, matStone));
  apronMesh.position.set(0, L.plinthH + 0.046 * S, L.bodyD * 0.5 + 0.068 * S);
  forgeBodyGroup.add(apronMesh);
  apronGeo.dispose();

  const cornerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH - 0.02 * S, 0.052 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const band = makeMesh(`kiln_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBandGeo, matIron);
      band.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.plinthH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      forgeBodyGroup.add(band);
    }
  }
  cornerBandGeo.dispose();

  const coalMoundGeo = makeSmoothBlob(Math.min(L.openW, L.recessD) * 0.36, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.28, scaleY: 0.44, scaleZ: 0.92, seed: 19
  });
  const coalBed = markNamedPart(makeMesh('firebox_coal_bed', coalMoundGeo, matCoal));
  coalBed.position.set(0, L.plinthH + L.wallBorder + 0.036 * S, L.bodyD * 0.5 - L.recessD * 0.50);
  forgeBodyGroup.add(coalBed);
  coalMoundGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.048 * S, 0)));
  const emberSpots = [
    [-0.11, 0.065, 0.03], [0.09, 0.072, -0.02], [0.0, 0.088, 0.01],
    [-0.05, 0.058, -0.05], [0.06, 0.062, 0.05]
  ];
  for (const [ei, [ex, ey, ez]] of emberSpots.entries()) {
    const em = makeMesh(`firebox_ember_${ei + 1}`, emberGeo, matEmber, false);
    em.position.set(ex * S, L.plinthH + L.wallBorder + ey * S, L.bodyD * 0.5 - L.recessD * 0.48 + ez * S);
    em.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    em.scale.setScalar(0.82 + (ei % 3) * 0.16);
    forgeBodyGroup.add(em);
  }
  emberGeo.dispose();

  const grateBarGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.openW * 0.92, 6);
  grateBarGeo.rotateZ(Math.PI * 0.5);
  for (const [bi, by] of [0.03, 0.085].entries()) {
    const bar = makeMesh(`firebox_retainer_bar_${bi + 1}`, grateBarGeo, matIron);
    bar.position.set(0, L.plinthH + L.wallBorder + by * S, L.bodyD * 0.5 - 0.035 * S);
    forgeBodyGroup.add(bar);
  }
  grateBarGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, 0.034 * S, 0.052 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('furnace_grate_door', doorFrameGeo, matIron));
  doorFrame.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorBarGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.doorH - 0.095 * S, 6);
  for (const [gi, gxFrac] of [0.28, 0.50, 0.72].entries()) {
    const dBar = makeMesh(`door_grate_bar_${gi + 1}`, doorBarGeo, matIron);
    dBar.position.set(L.doorW * gxFrac, 0, 0.004 * S);
    doorOffset.add(dBar);
  }
  doorBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.056 * S, 8);
  for (const [hi, hy] of [-L.doorH * 0.28, L.doorH * 0.28].entries()) {
    const hk = makeMesh(`door_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matBrass);
    hk.position.set(0, hy, -0.006 * S);
    doorOffset.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const latchPlate = makeMesh('door_latch_plate', latchPlateGeo, matBrass);
  latchPlate.position.set(L.doorW - 0.028 * S, 0, 0.020 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handleLoopGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12, Math.PI);
  const doorHandle = makeMesh('door_latch_handle', handleLoopGeo, matBrass);
  doorHandle.rotation.y = Math.PI * 0.5;
  doorHandle.position.set(L.doorW - 0.028 * S, 0, 0.028 * S);
  doorOffset.add(doorHandle);
  handleLoopGeo.dispose();

  const doorGem = makeMesh('door_heat_indicator', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0))), matEmber, false);
  doorGem.position.set(L.doorW * 0.5, L.doorH * 0.5 - 0.026 * S, 0.022 * S);
  doorOffset.add(doorGem);

  const hoodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.07, 0.058 * S, L.bodyD * 1.07, 0.016 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const hoodCollar = markNamedPart(makeMesh('forge_hood_collar', hoodCollarGeo, matIron));
  hoodCollar.position.set(0, L.bodyTopY + 0.018 * S, 0);
  forgeBodyGroup.add(hoodCollar);
  hoodCollarGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.02, L.hoodH, L.bodyD * 1.02, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.58, taperAnchor: 'bottom'
  }));
  const hoodMesh = markNamedPart(makeMesh('forge_iron_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.bodyTopY + L.hoodH * 0.5 + 0.02 * S, 0);
  forgeBodyGroup.add(hoodMesh);
  hoodGeo.dispose();

  for (const [ri, rx] of [-0.34, -0.17, 0, 0.17, 0.34].entries()) {
    const rv = makeMesh(`hood_collar_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(rx * L.bodyW, L.bodyTopY + 0.020 * S, L.bodyD * 0.535 + 0.006 * S);
    forgeBodyGroup.add(rv);
  }

  const matSignDecal = makeCanvasDecal('mat_forge_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(42, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', w * 0.58, h * 0.52, w - 92);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('forge_hood_nameplate', hoodMesh, matSignDecal, [0.24 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: forgeBodyGroup
  });

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.064 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('forge_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(L.bodyW * 0.28, L.bodyTopY + L.hoodH * 0.44, L.bodyD * 0.42);
  gaugeBezel.rotation.set(-0.32, 0.14, 0);
  forgeBodyGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_forge_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.22, metalness: 0.12 });
  mountSurfaceDecal('forge_gauge_face', gaugeBezel, matGaugeDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  const chimneyGroup = makeGroup('forge_chimney_group');
  chimneyGroup.position.set(L.chimneyX, L.hoodTopY - 0.02 * S, L.chimneyZ);
  animGroup.add(chimneyGroup);

  const flueGeo = makeLatheProfile([
    [0, 0],
    [L.rFlue * 1.48, 0],
    [L.rFlue * 1.48, 0.055 * S],
    [L.rFlue * 1.15, 0.075 * S],
    [L.rFlue * 1.04, L.chimneyH * 0.34],
    [L.rFlue * 1.24, L.chimneyH * 0.36],
    [L.rFlue * 1.24, L.chimneyH * 0.42],
    [L.rFlue * 0.98, L.chimneyH * 0.44],
    [L.rFlue * 0.96, L.chimneyH * 0.84],
    [L.rFlue * 1.32, L.chimneyH * 0.94],
    [L.rFlue * 1.32, L.chimneyH],
    [0, L.chimneyH]
  ], 16);
  const flueMesh = markNamedPart(makeMesh('forge_chimney_stack', flueGeo, matIron));
  chimneyGroup.add(flueMesh);
  flueGeo.dispose();

  const flueGlowGeo = new THREE.CylinderGeometry(L.rFlue * 0.86, L.rFlue * 0.86, 0.024 * S, 12);
  const flueGlow = makeMesh('chimney_ember_core', flueGlowGeo, matEmber, false);
  flueGlow.position.set(0, L.chimneyH + 0.006 * S, 0);
  chimneyGroup.add(flueGlow);
  flueGlowGeo.dispose();

  const capY = L.chimneyH + 0.125 * S;
  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI) / 2 + Math.PI * 0.25;
    const rx = Math.cos(ang) * L.rFlue * 1.05;
    const rz = Math.sin(ang) * L.rFlue * 1.05;
    makeStrutBetween(`chimney_cap_strut_${si + 1}`, [rx, L.chimneyH - 0.02 * S, rz], [rx * 0.88, capY + 0.015 * S, rz * 0.88], 0.011 * S, matBrass, {
      embed: 0.01 * S, radialSeg: 6, parent: chimneyGroup
    });
  }

  const rainCapGeo = makeLatheProfile([
    [0, 0], [L.rFlue * 1.65, 0], [L.rFlue * 1.58, 0.024 * S], [0.026 * S, 0.115 * S], [0, 0.125 * S]
  ], 16);
  const rainCap = markNamedPart(makeMesh('forge_chimney_cap', rainCapGeo, matIron));
  rainCap.position.set(0, capY, 0);
  chimneyGroup.add(rainCap);
  rainCapGeo.dispose();

  const bellowsGroup = makeGroup('forge_bellows_group');
  animGroup.add(bellowsGroup);

  makeStrutBetween(
    'bellows_tuyere_pipe',
    [L.bodyW * 0.44, L.bellowsY, 0],
    [L.bellowsBaseX + 0.04 * S, L.bellowsY, 0],
    [0.042 * S, 0.036 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 10, parent: bellowsGroup }
  );

  const standLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bellowsY + 0.01 * S, 0.048 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  for (const [li, lz] of [-0.11 * S, 0.11 * S].entries()) {
    const leg = makeMesh(`bellows_stand_leg_${li + 1}`, standLegGeo, matIron);
    leg.position.set(L.bellowsBaseX + 0.22 * S, L.bellowsY * 0.5, lz);
    bellowsGroup.add(leg);
  }
  standLegGeo.dispose();

  const paddleShape = [
    [0, -0.055 * S], [0.16 * S, -0.145 * S], [0.34 * S, -0.135 * S],
    [0.39 * S, -0.045 * S], [0.39 * S, 0.045 * S], [0.34 * S, 0.135 * S],
    [0.16 * S, 0.145 * S], [0, 0.055 * S]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddleShape, 0.028 * S, 0.007 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', paddleGeo, matWood));
  lowerPaddle.position.set(L.bellowsBaseX, L.bellowsY - 0.014 * S, 0);
  bellowsGroup.add(lowerPaddle);

  const pleatGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.135 * S, 0.022 * S], [0.105 * S, 0.044 * S],
    [0.135 * S, 0.068 * S], [0.105 * S, 0.092 * S], [0.125 * S, 0.112 * S], [0, 0.118 * S]
  ], 14, [1.22, 1.0, 0.92]);
  const leatherChamber = markNamedPart(makeMesh('bellows_leather_chamber', pleatGeo, matLeather));
  leatherChamber.position.set(L.bellowsBaseX + 0.21 * S, L.bellowsY - 0.004 * S, 0);
  bellowsGroup.add(leatherChamber);
  pleatGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsBaseX, L.bellowsY + 0.105 * S, 0], {
    role: 'bellows_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 22] },
    defaultOpenRatio: openAmount
  }));
  const bellowsOffset = makeOffsetGroup(leverPivot, 'bellows_pump_offset', { rot: [0, 0, -0.04 + openAmount * 0.28] });

  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', paddleGeo, matWood));
  upperPaddle.position.set(0, 0.014 * S, 0);
  bellowsOffset.add(upperPaddle);
  paddleGeo.dispose();

  const pumpHandleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.06 * S], [0.028 * S, 0.13 * S], [0.020 * S, 0.16 * S], [0, 0.165 * S]
  ], 10);
  pumpHandleGeo.rotateZ(-Math.PI * 0.5);
  const pumpHandle = makeMesh('bellows_pump_handle', pumpHandleGeo, matBrass);
  pumpHandle.position.set(0.37 * S, 0.018 * S, 0);
  bellowsOffset.add(pumpHandle);
  pumpHandleGeo.dispose();

  for (const [pi, pz] of [-0.08 * S, 0.08 * S].entries()) {
    const rv = makeMesh(`bellows_paddle_rivet_${pi + 1}`, rivetGeo, matBrass);
    rv.position.set(0.28 * S, 0.032 * S, pz);
    bellowsOffset.add(rv);
  }

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH * 0.78, 0.045 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  for (const [ri, rx] of [-L.bodyW * 0.26, 0, L.bodyW * 0.26].entries()) {
    const rib = makeMesh(`rear_heatsink_rib_${ri + 1}`, rearRibGeo, matIron);
    rib.position.set(rx, L.plinthH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.014 * S);
    forgeBodyGroup.add(rib);
  }
  rearRibGeo.dispose();

  const hopperGeo = makeRecessedPanel(L.bodyW * 0.56, 0.24 * S, 0.22 * S, 0.032 * S, 0.14 * S, 0.010 * S, { upAxis: '+y' });
  const rearHopper = markNamedPart(makeMesh('rear_coal_hopper', hopperGeo, matWood));
  rearHopper.position.set(0, 0.12 * S, -L.plinthD * 0.5 - 0.095 * S);
  forgeBodyGroup.add(rearHopper);
  hopperGeo.dispose();

  const hopperCoalGeo = makeSmoothBlob(0.12 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.45, scaleY: 0.45, scaleZ: 0.65, seed: 31
  });
  const hopperCoal = makeMesh('rear_hopper_coal_pile', hopperCoalGeo, matCoal);
  hopperCoal.position.set(0, 0.21 * S, -L.plinthD * 0.5 - 0.095 * S);
  forgeBodyGroup.add(hopperCoal);
  hopperCoalGeo.dispose();

  let stationGroup = null;
  if (L.hasIngotStation) {
    stationGroup = makeGroup('ingot_station_group');
    animGroup.add(stationGroup);

    const benchTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stationW, 0.056 * S, L.stationD, 0.012 * S, {
      segments: 2, smoothness: smoothVal
    }));
    const benchTop = markNamedPart(makeMesh('ingot_bench_top', benchTopGeo, matWood));
    benchTop.position.set(L.stationX, L.stationH - 0.028 * S, 0);
    stationGroup.add(benchTop);
    benchTopGeo.dispose();

    const benchLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.stationH - 0.04 * S, 0.056 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bLeg = makeMesh(`station_leg_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`, benchLegGeo, matIron);
        bLeg.position.set(L.stationX + sx * (L.stationW * 0.5 - 0.048 * S), (L.stationH - 0.04 * S) * 0.5, sz * (L.stationD * 0.5 - 0.048 * S));
        stationGroup.add(bLeg);
      }
    }
    benchLegGeo.dispose();

    const moldGeo = makeRecessedPanel(0.24 * S, 0.068 * S, 0.18 * S, 0.026 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' });
    const ingotMold = markNamedPart(makeMesh('ingot_casting_mold', moldGeo, matIron));
    ingotMold.position.set(L.stationX - 0.02 * S, L.stationH + 0.028 * S, -0.10 * S);
    stationGroup.add(ingotMold);
    moldGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.042 * S, 0.052 * S, 0.008 * S, {
      segments: 1, smoothness: 2.5, taper: 0.78, taperAnchor: 'bottom'
    }));
    for (const [ii, iz] of [-0.032 * S, 0.032 * S].entries()) {
      const ing = makeMesh(`cast_ingot_${ii + 1}`, ingotGeo, ii === 0 ? matEmber : matIngot, ii !== 0);
      ing.position.set(L.stationX - 0.02 * S, L.stationH + 0.048 * S, -0.10 * S + iz);
      ing.rotation.y = (rand() - 0.5) * 0.06;
      stationGroup.add(ing);
    }
    ingotGeo.dispose();

    const anvilPts = [
      [-0.085 * S, 0], [0.085 * S, 0], [0.052 * S, 0.048 * S],
      [0.056 * S, 0.095 * S], [0.135 * S, 0.118 * S], [0.135 * S, 0.148 * S],
      [-0.068 * S, 0.148 * S], [-0.118 * S, 0.125 * S], [-0.052 * S, 0.095 * S], [-0.052 * S, 0.048 * S]
    ];
    const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, 0.096 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const miniAnvil = markNamedPart(makeMesh('minion_horn_anvil', anvilGeo, matIron));
    miniAnvil.position.set(L.stationX - 0.02 * S, L.stationH - 0.004 * S, 0.12 * S);
    miniAnvil.rotation.y = 0.22;
    stationGroup.add(miniAnvil);
    anvilGeo.dispose();

    const troughGeo = makeRecessedPanel(0.32 * S, 0.19 * S, 0.34 * S, 0.032 * S, 0.13 * S, 0.010 * S, { upAxis: '+y' });
    const quenchTrough = markNamedPart(makeMesh('quench_water_trough', troughGeo, matStone));
    quenchTrough.position.set(L.stationX, 0.095 * S, 0);
    stationGroup.add(quenchTrough);
    troughGeo.dispose();

    const waterGeo = makeRoundedBox(0.248 * S, 0.022 * S, 0.268 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });
    const waterMesh = makeMesh('quench_water_surface', waterGeo, matWater, false);
    waterMesh.position.set(L.stationX, 0.155 * S, 0);
    stationGroup.add(waterMesh);
    waterGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.plinthH + L.wallBorder + 0.14 * S, L.bodyD * 0.5 - L.recessD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.bodyW * 0.16, L.hoodTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.095 * S, L.bodyD * 0.5 + 0.068 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_exhaust', animGroup, [L.chimneyX, L.hoodTopY + L.chimneyH + 0.02 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(forgeBodyGroup, {
    name: 'col_forge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chimneyGroup, {
    name: 'col_forge_chimney',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellowsGroup, {
    name: 'col_forge_bellows',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (stationGroup) {
    addAutoCollider(stationGroup, {
      name: 'col_ingot_station',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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