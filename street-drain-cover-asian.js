// Asset: street_drain_cover_asian | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Asian cast-iron street storm drain cover with hinged grate, recessed catch-basin,
// traditional East/Southeast Asian medallion motif, and optional granite curb hood.

export const meta = {
  id: 'street_drain_cover_asian',
  name: 'Asian Street Drain Cover',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'secret_passage_trigger', 'customizable_colorway'],
  sceneTags: ['asian', 'street', 'drain', 'grate', 'manhole', 'urban', 'japan', 'sewer', 'curb', 'prop'],
  region: ['east_asia', 'southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed storm drain catch-basin for dropped keys, loot, or steam/water VFX',
    top_stack: 'Top center of cast-iron drain cover for placing cones, lanterns, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_cast_iron',
      options: ['tokyo_cast_iron', 'kyoto_moss_bronze', 'taipei_enamel_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    grateBarCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasCurbHood: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Tokyo Cast-Iron Curb Drain',
      values: { colorway: 'tokyo_cast_iron', accentColor: '', coverWidth: 0.86, grateBarCount: 5, hasCurbHood: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Kyoto Alley Grate',
      values: { colorway: 'kyoto_moss_bronze', accentColor: '', coverWidth: 0.68, grateBarCount: 3, hasCurbHood: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Taipei Enamel Storm Drain',
      values: { colorway: 'taipei_enamel_teal', accentColor: '', coverWidth: 1.10, grateBarCount: 7, hasCurbHood: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Street Reflector Drain',
      values: { colorway: 'tokyo_cast_iron', accentColor: '#FF9E2C', coverWidth: 0.92, grateBarCount: 5, hasCurbHood: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Kyoto Bronze Maintenance Hatch',
      values: { colorway: 'kyoto_moss_bronze', accentColor: '#00E5FF', coverWidth: 0.98, grateBarCount: 6, hasCurbHood: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'asian_street_bollards',
    'alley_vending_machine',
    'bamboo_rain_gutter',
    'urban_fire_hydrant_jp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_cast_iron', 'kyoto_moss_bronze', 'taipei_enamel_teal'], 'tokyo_cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverWidth = clamp(options.coverWidth, 0.68, 1.10, 0.86);
  const grateBarCount = clampInt(options.grateBarCount, 3, 7, 5);
  const hasCurbHood = options.hasCurbHood !== undefined ? Boolean(options.hasCurbHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coverWidth, grateBarCount, hasCurbHood, openAmount, nightMode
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
    tokyo_cast_iron:   { iron: '#3A414A', concrete: '#8D939B', asphalt: '#393E46', brass: '#D4A24C', enamel: '#C93B4B', water: '#1E3C48', leaf: '#D96B2B', glow: '#FF9E2C' },
    kyoto_moss_bronze: { iron: '#4A463B', concrete: '#7D8278', asphalt: '#3B3F3A', brass: '#BFA054', enamel: '#4A7C59', water: '#1D3A34', leaf: '#C84B31', glow: '#00E5FF' },
    taipei_enamel_teal:{ iron: '#35434E', concrete: '#969CA3', asphalt: '#363C44', brass: '#DFB15B', enamel: '#2E8B8B', water: '#1B4352', leaf: '#E0A82E', glow: '#38E8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = coverWidth + 0.18;
  const baseH = 0.16;
  const baseD = 0.72;
  const rimThick = 0.085;
  const recessDepth = 0.125;
  const coverW = coverWidth;
  const coverD = 0.52;
  const coverThick = 0.036;
  const frameRailW = 0.056;
  const lidHingeY = baseH + 0.008;
  const lidHingeZ = -coverD * 0.5;
  const curbD = 0.19;
  const curbH = 0.24;
  const curbFrontZ = lidHingeZ - coverThick - 0.036;
  const curbCenterZ = curbFrontZ - curbD * 0.5;
  const rMedallion = Math.min(coverW * 0.17, coverD * 0.25);
  const rHinge = 0.017;
  const rBolt = 0.013;
  const rPipe = 0.052;
  const rRing = 0.028;

  const L = strictLayout({
    baseW, baseH, baseD, rimThick, recessDepth,
    coverW, coverD, coverThick, frameRailW,
    lidHingeY, lidHingeZ,
    curbD, curbH, curbFrontZ, curbCenterZ,
    rMedallion, rHinge, rBolt, rPipe, rRing,
    grateBarCount, hasCurbHood
  });

  const matConcrete = makeMat('mat_drain_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsphalt = makeMat('mat_drain_asphalt', 'stone_mineral', {
    color: pal.asphalt, roughness: 0.90, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_drain_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_drain_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08
  });
  const matWater = makeMat('mat_drain_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.18
  });
  const matLeaf = makeMat('mat_drain_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.64, metalness: 0.02
  });
  const matGlow = makeMat('mat_drain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_drain_concrete) matByName.mat_drain_concrete.color.set(p.concrete);
    if (matByName.mat_drain_asphalt) matByName.mat_drain_asphalt.color.set(p.asphalt);
    if (matByName.mat_drain_brass) matByName.mat_drain_brass.color.set(p.brass);
    if (matByName.mat_drain_enamel) matByName.mat_drain_enamel.color.set(p.enamel);
    if (matByName.mat_drain_water) matByName.mat_drain_water.color.set(p.water);
    if (matByName.mat_drain_leaf) matByName.mat_drain_leaf.color.set(p.leaf);
    if (matByName.mat_drain_glow) {
      matByName.mat_drain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drain_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_drain_glow, gHex, 1.45);
    }
  });

  const basinGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.rimThick, L.recessDepth, 0.016, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('drain_basin_base', basinGeo, matConcrete));
  basinMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const apronH = L.baseH - 0.022;
  const apronThick = 0.056;
  const apronFBGeo = makeRoundedBox(L.baseW + apronThick * 2 + 0.016, apronH, apronThick, 0.014, 2, 2.45, 0.96);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const apron = makeMesh(`street_apron_${tag}`, apronFBGeo, matAsphalt);
    apron.position.set(0, apronH * 0.5, sz * (L.baseD * 0.5 + apronThick * 0.5 - 0.008));
    animGroup.add(apron);
  }
  apronFBGeo.dispose();

  const apronLRGeo = makeRoundedBox(apronThick, apronH, L.baseD - 0.016, 0.014, 2, 2.45, 0.96);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const apron = makeMesh(`street_apron_${tag}`, apronLRGeo, matAsphalt);
    apron.position.set(sx * (L.baseW * 0.5 + apronThick * 0.5 - 0.008), apronH * 0.5, 0);
    animGroup.add(apron);
  }
  apronLRGeo.dispose();

  const innerW = L.baseW - L.rimThick * 2 - 0.016;
  const innerD = L.baseD - L.rimThick * 2 - 0.016;
  const sumpFloorY = L.baseH - L.recessDepth;
  const waterGeo = makeRoundedBox(innerW, 0.024, innerD, 0.006, 1, 2.4);
  const waterMesh = markNamedPart(makeMesh('drain_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, sumpFloorY + 0.018, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pipeGeo = makeLatheProfile([
    [0, -0.028], [L.rPipe * 1.18, -0.028], [L.rPipe * 1.18, 0.014],
    [L.rPipe * 0.82, 0.022], [L.rPipe * 0.82, -0.012], [0, -0.012]
  ], 14);
  const pipeMesh = markNamedPart(makeMesh('drain_outflow_pipe', pipeGeo, matIron));
  pipeMesh.rotation.x = Math.PI * 0.5;
  pipeMesh.position.set(0, sumpFloorY + 0.062, -innerD * 0.5 + 0.012);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const siltGeo = makeRecessedPanel(innerW - 0.04, 0.022, innerD - 0.04, 0.026, 0.016, 0.005, { upAxis: '+y' });
  const siltMesh = makeMesh('drain_silt_rim', siltGeo, matIron);
  siltMesh.position.set(0, L.baseH - 0.036, 0);
  animGroup.add(siltMesh);
  siltGeo.dispose();

  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.036, 0.048, 0.008, 1, 2.6));
  const hingeSpanX = L.coverW * 0.34;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`base_hinge_lug_${tag}`, hingeLugGeo, matIron);
    lug.position.set(sx * hingeSpanX, L.baseH - 0.002, L.lidHingeZ - 0.018);
    animGroup.add(lug);
  }
  hingeLugGeo.dispose();

  const leafGeo = makeBeveledExtrude(
    [[0, -0.032], [0.028, -0.006], [0.034, 0.022], [0.008, 0.032], [0, 0.020], [-0.008, 0.032], [-0.034, 0.022], [-0.028, -0.006]],
    0.006, 0.002, { axis: 'y', cornerRadius: 0.004, bevelSegments: 1 }
  );
  const leafOnRim = makeMesh('fallen_ginkgo_leaf_rim', leafGeo, matLeaf);
  leafOnRim.position.set(L.baseW * 0.36, L.baseH + 0.003, L.baseD * 0.36);
  leafOnRim.rotation.set((rand() - 0.5) * 0.06, 0.65, (rand() - 0.5) * 0.06);
  animGroup.add(leafOnRim);

  const leafInWater = makeMesh('fallen_ginkgo_leaf_water', leafGeo, matLeaf);
  leafInWater.position.set(-innerW * 0.24, sumpFloorY + 0.031, innerD * 0.16);
  leafInWater.rotation.set(0, -1.15, 0);
  animGroup.add(leafInWater);
  leafGeo.dispose();

  if (L.hasCurbHood) {
    const curbW = L.baseW + 0.04;
    const curbGeo = makeRoundedBox(curbW, L.curbH, L.curbD, 0.018, 2, 2.45, 0.95);
    const curbMesh = markNamedPart(makeMesh('asian_curb_hood', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, L.curbCenterZ);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const throatW = L.coverW * 0.72;
    const throatH = 0.088;
    const throatD = 0.044;
    const throatGeo = makeRecessedPanel(throatW, throatH, throatD, 0.018, 0.032, 0.006, { upAxis: '+z' });
    const throatMesh = markNamedPart(makeMesh('curb_intake_throat', throatGeo, matIron));
    throatMesh.position.set(0, 0.068, L.curbFrontZ + throatD * 0.32);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    for (const [idx, gx] of [[1, -throatW * 0.22], [2, throatW * 0.22]]) {
      makeStrutBetween(`curb_throat_bar_${idx}`, [gx, 0.034, L.curbFrontZ + 0.016], [gx, 0.104, L.curbFrontZ + 0.016], 0.007, matIron, {
        embed: 0.008, radialSeg: 8, parent: animGroup
      });
    }

    const tactileGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW * 0.22, 0.014, L.curbD * 0.58, 0.004, 1, 2.5));
    for (const [ti, tx] of [[1, -curbW * 0.28], [2, 0], [3, curbW * 0.28]]) {
      const strip = makeMesh(`curb_tactile_tile_${ti}`, tactileGeo, matBrass);
      strip.position.set(tx, L.curbH + 0.004, L.curbCenterZ);
      animGroup.add(strip);
    }
    tactileGeo.dispose();

    const buttressGeo = makeRoundedBox(0.064, L.curbH * 0.72, 0.046, 0.010, 1, 2.5, 0.90);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const buttress = makeMesh(`curb_back_buttress_${tag}`, buttressGeo, matAsphalt);
      buttress.position.set(sx * (curbW * 0.34), L.curbH * 0.36, L.curbCenterZ - L.curbD * 0.5 - 0.014);
      animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const matSerialDecal = makeCanvasDecal('mat_curb_serial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3138';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2EFE9';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DRAIN-08A', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('curb_back_serial_plate', curbMesh, matSerialDecal, [0.22, 0.08], {
      face: '-z',
      offsetUV: [0, 0.012],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const studBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.022, 0.064, 0.008, 1, 2.6, 0.86));
    const studBase = markNamedPart(makeMesh('curb_reflector_housing', studBaseGeo, matIron));
    studBase.position.set(-curbW * 0.38, L.curbH + 0.008, L.curbFrontZ - 0.042);
    animGroup.add(studBase);
    studBaseGeo.dispose();

    const studGemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.014, 0.024, 0.004, 1, 2.8));
    const studGem = markNamedPart(makeMesh('curb_reflector_gem', studGemGeo, matGlow, false));
    studGem.position.set(-curbW * 0.38, L.curbH + 0.014, L.curbFrontZ - 0.014);
    animGroup.add(studGem);
    studGemGeo.dispose();

    addAutoCollider(curbMesh, {
      name: 'col_curb_hood',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW, L.coverThick, L.frameRailW, 0.009, 2, 2.5));
  const frontRail = markNamedPart(makeMesh('grate_frame_front', railFBGeo, matIron));
  frontRail.position.set(0, L.coverThick * 0.5, L.coverD - L.frameRailW * 0.5);
  lidOffset.add(frontRail);

  const rearRail = makeMesh('grate_frame_rear', railFBGeo, matIron);
  rearRail.position.set(0, L.coverThick * 0.5, L.frameRailW * 0.5);
  lidOffset.add(rearRail);
  railFBGeo.dispose();

  const sideSpanD = L.coverD - L.frameRailW * 2 + 0.012;
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, L.coverThick - 0.004, sideSpanD, 0.008, 2, 2.5));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sideRail = makeMesh(`grate_frame_${tag}`, railLRGeo, matIron);
    sideRail.position.set(sx * (L.coverW * 0.5 - L.frameRailW * 0.5), L.coverThick * 0.5, L.coverD * 0.5);
    lidOffset.add(sideRail);
  }
  railLRGeo.dispose();

  const barSpanD = L.coverD - L.frameRailW * 1.65;
  const barW = Math.max(0.022, Math.min(0.034, (L.coverW - L.frameRailW * 2) / (L.grateBarCount * 2.2)));
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, L.coverThick - 0.008, barSpanD, 0.006, 1, 2.6));
  const usableW = L.coverW - L.frameRailW * 2.6;
  for (let i = 0; i < L.grateBarCount; i += 1) {
    const t = L.grateBarCount === 1 ? 0.5 : i / (L.grateBarCount - 1);
    const bx = (t - 0.5) * usableW;
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, L.coverThick * 0.5 + 0.001, L.coverD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const tieSpanW = L.coverW - L.frameRailW * 1.65;
  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(tieSpanW, L.coverThick * 0.54, 0.022, 0.005, 1, 2.6));
  for (const [ti, tz] of [[1, L.coverD * 0.28], [2, L.coverD * 0.72]]) {
    const tie = makeMesh(`grate_cross_rib_${ti}`, tieGeo, matIron);
    tie.position.set(0, L.coverThick * 0.34, tz);
    lidOffset.add(tie);
  }
  tieGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.06, L.coverThick * 0.65],
    [L.rMedallion * 0.98, L.coverThick + 0.007], [L.rMedallion * 0.90, L.coverThick + 0.007], [0, L.coverThick + 0.007]
  ], 24);
  const medMesh = markNamedPart(makeMesh('grate_asian_medallion', medGeo, matEnamel));
  medMesh.position.set(0, 0.002, L.coverD * 0.5);
  lidOffset.add(medMesh);
  medGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_asian_drain_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.enamel,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
    ctx2d.strokeStyle = pal.iron;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.32, clipCircle: true });
  mountSurfaceDecal('grate_medallion_motif_decal', medMesh, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  const barrelGeo = makeLatheProfile([
    [0, -0.028], [L.rHinge, -0.028], [L.rHinge * 1.08, -0.022],
    [L.rHinge * 1.08, 0.022], [L.rHinge, 0.028], [0, 0.028]
  ], 12);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const barrel = makeMesh(`lid_hinge_barrel_${tag}`, barrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * hingeSpanX, L.coverThick * 0.32, 0.004);
    lidOffset.add(barrel);
  }
  barrelGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.006],
    [L.rBolt * 0.72, 0.013], [0, 0.014]
  ], 8);
  for (const [sx, tx] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, tz] of [[0, 'b'], [1, 'f']]) {
      const bolt = makeMesh(`grate_bolt_${tx}_${tz}`, boltGeo, matBrass);
      bolt.position.set(
        sx * (L.coverW * 0.5 - L.frameRailW * 0.5),
        L.coverThick - 0.002,
        sz === 0 ? L.frameRailW * 0.5 : L.coverD - L.frameRailW * 0.5
      );
      lidOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.018, 0.044, 0.006, 1, 2.8));
  const latch = markNamedPart(makeMesh('grate_lift_latch', latchGeo, matBrass));
  latch.position.set(0, L.coverThick + 0.004, L.coverD - L.frameRailW * 0.5);
  lidOffset.add(latch);
  latchGeo.dispose();

  const ringMesh = markNamedPart(makeMesh('grate_pry_ring', new THREE.TorusGeometry(L.rRing, 0.0065, 8, 16), matBrass));
  ringMesh.rotation.x = Math.PI * 0.5;
  ringMesh.position.set(0, L.coverThick + 0.008, L.coverD - L.frameRailW * 0.5 + 0.018);
  lidOffset.add(ringMesh);

  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.010, 0.018, 0.004, 1, 2.8));
  const pipMesh = makeMesh('grate_status_pip', pipGeo, matGlow, false);
  pipMesh.position.set(0, L.coverThick + 0.011, L.coverD - L.frameRailW * 0.5 - 0.006);
  lidOffset.add(pipMesh);
  pipGeo.dispose();

  addSocket('interior_socket', animGroup, [0, sumpFloorY + 0.045, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.014, L.coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(basinMesh, {
    name: 'col_drain_basin',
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