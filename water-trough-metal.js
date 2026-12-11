// Asset: water_trough_metal | Pack: farm | OpenPoly3D V1.0 Recipe
// Galvanized steel livestock water trough with rolled corrugation ribs, timber skids, brass drain plug, and optional standpipe float-valve assembly.

export const meta = {
  id: 'water_trough_metal',
  name: 'Galvanized Metal Water Trough',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'farm_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'ranch', 'trough', 'metal', 'galvanized', 'water', 'livestock', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground-level livestock drinking approach point',
    interior_socket: 'Center of trough water surface for splash VFX or floating props',
    pipe_inlet: 'Right-end base inlet port for connecting farm water supply lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_zinc',
      options: ['galvanized_zinc', 'weathered_ranch', 'painted_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.10,
      max: 1.90,
      step: 0.08
    },
    hasFillPipe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waterLevel: {
      type: 'number',
      group: 'state',
      default: 0.78,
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
      label: 'Galvanized Ranch Trough',
      values: { colorway: 'galvanized_zinc', accentColor: '', troughLength: 1.56, hasFillPipe: true, waterLevel: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Trough',
      values: { colorway: 'weathered_ranch', accentColor: '', troughLength: 1.10, hasFillPipe: false, waterLevel: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Enamel Stock Tank',
      values: { colorway: 'painted_enamel', accentColor: '', troughLength: 1.90, hasFillPipe: true, waterLevel: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Lantern Ranch Trough',
      values: { colorway: 'weathered_ranch', accentColor: '#FF9E2C', troughLength: 1.64, hasFillPipe: true, waterLevel: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Enamel Watering Tub',
      values: { colorway: 'painted_enamel', accentColor: '#3B8C5A', troughLength: 1.48, hasFillPipe: false, waterLevel: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_hay_bale_stack',
    'farm_windmill_water_pump',
    'ranch_split_rail_fence',
    'galvanized_feed_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_zinc', 'weathered_ranch', 'painted_enamel'], 'galvanized_zinc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.10, 1.90, 1.56);
  const hasFillPipe = options.hasFillPipe !== undefined ? Boolean(options.hasFillPipe) : true;
  const waterLevel = clamp(options.waterLevel, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, hasFillPipe, waterLevel, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    galvanized_zinc: { steel: '#AEB9C4', trim: '#464F59', brass: '#D4A24C', valve: '#C93B4B', wood: '#8B5D36', water: '#4FAFD8', deep: '#246687', lamp: '#FF9E2C' },
    weathered_ranch: { steel: '#8E969D', trim: '#3D3B38', brass: '#BD8A3E', valve: '#B84B32', wood: '#6E4726', water: '#589EA8', deep: '#2C5C66', lamp: '#FF9E2C' },
    painted_enamel:  { steel: '#3B6E5C', trim: '#2E3A38', brass: '#E0B04E', valve: '#D9533B', wood: '#9C6B3F', water: '#55BBE0', deep: '#267294', lamp: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_zinc;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const valveHex = resolveHex(accentColor, pal.valve);

  const S = scaleVal;
  const tubW = troughLength * S;
  const tubH = 0.50 * S;
  const tubD = 0.68 * S;
  const wallThick = 0.048 * S;
  const recessDepth = tubH * 0.80;
  const skidH = 0.072 * S;
  const tubBotY = skidH - 0.010 * S;
  const tubTopY = tubBotY + tubH;
  const cavityFloorY = tubTopY - recessDepth;
  const waterSurfaceY = waterLevel > 0.05
    ? cavityFloorY + (recessDepth - 0.055 * S) * waterLevel
    : cavityFloorY + 0.02 * S;
  const pipeX = tubW * 0.5 + 0.068 * S;
  const pipeZ = -tubD * 0.14;

  const L = strictLayout({
    S, tubW, tubH, tubD, wallThick, recessDepth, skidH, tubBotY, tubTopY,
    cavityFloorY, waterSurfaceY, pipeX, pipeZ, hasFillPipe, waterLevel
  });

  const matSteel = makeMat('mat_trough_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_trough_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matValve = makeMat('mat_trough_valve', 'secondary_trim', {
    color: valveHex, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.32
  });
  const matWood = makeMat('mat_trough_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matWaterDeep = makeMat('mat_trough_water_deep', 'primary_surface', {
    color: pal.deep, roughness: 0.20, metalness: 0.08
  });
  const matWaterTop = makeMat('mat_trough_water_top', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_trough_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_zinc;
    const lHex = rHex(applied.accentColor, p.lamp);
    const vHex = rHex(applied.accentColor, p.valve);
    if (matByName.mat_trough_steel) matByName.mat_trough_steel.color.set(p.steel);
    if (matByName.mat_trough_trim) matByName.mat_trough_trim.color.set(p.trim);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_valve) matByName.mat_trough_valve.color.set(vHex);
    if (matByName.mat_trough_wood) matByName.mat_trough_wood.color.set(p.wood);
    if (matByName.mat_trough_water_deep) matByName.mat_trough_water_deep.color.set(p.deep);
    if (matByName.mat_trough_water_top) matByName.mat_trough_water_top.color.set(p.water);
    if (matByName.mat_trough_lamp_glow) {
      matByName.mat_trough_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_trough_lamp_glow, lHex, 0.18);
      setNightEmissive(matByName.mat_trough_lamp_glow, lHex, 1.45);
    }
  });

  function buildRoundedRectLoop(yVal, halfW, halfD, rCorner) {
    const pts = [];
    const cr = Math.min(rCorner, halfW * 0.45, halfD * 0.45);
    const corners = [
      [halfW - cr, halfD - cr, 0, Math.PI * 0.5],
      [-(halfW - cr), halfD - cr, Math.PI * 0.5, Math.PI],
      [-(halfW - cr), -(halfD - cr), Math.PI, Math.PI * 1.5],
      [halfW - cr, -(halfD - cr), Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [cx, cz, a0, a1] of corners) {
      for (let k = 0; k <= 3; k++) {
        const a = a0 + (a1 - a0) * (k / 3);
        pts.push([cx + Math.cos(a) * cr, yVal, cz + Math.sin(a) * cr]);
      }
    }
    return pts;
  }

  // Primary hollow galvanized basin
  const basinGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matSteel));
  basinMesh.position.set(0, L.tubBotY + L.tubH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Chunky rolled top rim + 3 perimeter corrugation ribs
  const rRim = 0.022 * S;
  const rimPts = buildRoundedRectLoop(L.tubTopY - 0.004 * S, L.tubW * 0.5 + 0.004 * S, L.tubD * 0.5 + 0.004 * S, 0.045 * S);
  const rimGeo = makeTaperedTube(rimPts, rRim, 44, 10, { closed: true });
  const rimMesh = markNamedPart(makeMesh('trough_rolled_rim', rimGeo, matTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rRib = 0.013 * S;
  for (const [idx, frac] of [[1, 0.28], [2, 0.52], [3, 0.76]]) {
    const ribPts = buildRoundedRectLoop(L.tubBotY + L.tubH * frac, L.tubW * 0.5 + 0.005 * S, L.tubD * 0.5 + 0.005 * S, 0.042 * S);
    const ribGeo = makeTaperedTube(ribPts, rRib, 40, 8, { closed: true });
    const ribMesh = makeMesh(`trough_corrugation_rib_${idx}`, ribGeo, matSteel);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Grounded timber bolster skids + forged-iron corner tie-down brackets
  const skidPositions = troughLength >= 1.50 ? [-L.tubW * 0.34, 0, L.tubW * 0.34] : [-L.tubW * 0.30, L.tubW * 0.30];
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH, L.tubD + 0.08 * S, 0.014 * S, 2, 2.5));
  for (const [si, sx] of skidPositions.entries()) {
    const skid = markNamedPart(makeMesh(`trough_timber_skid_${si + 1}`, skidGeo, matWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`trough_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matTrim);
      br.position.set(sx * (L.tubW * 0.34), L.skidH + 0.025 * S, sz * (L.tubD * 0.5 - 0.004 * S));
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  // Vertical riveted lap-seam reinforcement straps (front & back)
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.tubH - 0.055 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const strapX = sx * (L.tubW * 0.28);
      const strapZ = sz * (L.tubD * 0.5 + 0.013 * S);
      const strap = makeMesh(`trough_seam_strap_${tag}`, strapGeo, matTrim);
      strap.position.set(strapX, L.tubBotY + L.tubH * 0.5, strapZ);
      animGroup.add(strap);

      for (const [ri, rf] of [[1, 0.20], [2, 0.52], [3, 0.84]]) {
        const riv = makeMesh(`trough_seam_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        riv.position.set(strapX, L.tubBotY + L.tubH * rf, strapZ + sz * 0.012 * S);
        animGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();

  // Embossed front nameplate + 512px ranch stencil decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.145 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const brandPlate = markNamedPart(makeMesh('trough_brand_plate', plateGeo, matTrim));
  brandPlate.position.set(0, L.tubBotY + L.tubH * 0.52, L.tubD * 0.5 + 0.016 * S);
  animGroup.add(brandPlate);
  plateGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`trough_plate_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pRiv.position.set(sx * 0.165 * S, L.tubBotY + L.tubH * 0.52, L.tubD * 0.5 + 0.027 * S);
    animGroup.add(pRiv);
  }
  rivetGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_trough_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANCH TANK', w * 0.5, h * 0.38, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('HEAVY GALV · 120 GAL', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 224, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('trough_brand_decal', brandPlate, matBrandDecal, [0.32 * S, 0.12 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Heavy side carry handles on -X and +X ends
  const rHandle = 0.054 * S;
  const handleGeo = new THREE.TorusGeometry(rHandle, 0.011 * S, 8, 16);
  const hMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const hZ = sx > 0 ? L.tubD * 0.16 : 0;
    const hY = L.tubBotY + L.tubH * 0.64;
    const hMount = makeMesh(`trough_handle_mount_${tag}`, hMountGeo, matTrim);
    hMount.position.set(sx * (L.tubW * 0.5 + 0.010 * S), hY + 0.032 * S, hZ);
    animGroup.add(hMount);

    const handle = makeMesh(`trough_handle_${tag}`, handleGeo, matTrim);
    handle.rotation.y = Math.PI * 0.5;
    handle.rotation.z = sx * 0.24;
    handle.position.set(sx * (L.tubW * 0.5 + 0.030 * S), hY - 0.010 * S, hZ);
    animGroup.add(handle);
  }
  handleGeo.dispose();
  hMountGeo.dispose();

  // Opposite-end (-X) brass drain plug + overflow spout
  const drainCollarGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const drainCollar = markNamedPart(makeMesh('trough_drain_collar', drainCollarGeo, matBrass));
  drainCollar.rotation.z = Math.PI * 0.5;
  drainCollar.position.set(-L.tubW * 0.5 + 0.008 * S, L.tubBotY + 0.095 * S, 0);
  animGroup.add(drainCollar);
  drainCollarGeo.dispose();

  const hexPts = [];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.026 * S, Math.sin(a) * 0.026 * S]);
  }
  const drainPlugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const drainPlug = makeMesh('trough_drain_plug', drainPlugGeo, matBrass);
  drainPlug.position.set(-L.tubW * 0.5 - 0.030 * S, L.tubBotY + 0.095 * S, 0);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  const overflowPts = [
    [-L.tubW * 0.5 + 0.015 * S, L.tubTopY - 0.085 * S, -L.tubD * 0.24],
    [-L.tubW * 0.5 - 0.045 * S, L.tubTopY - 0.088 * S, -L.tubD * 0.24],
    [-L.tubW * 0.5 - 0.072 * S, L.tubTopY - 0.118 * S, -L.tubD * 0.24]
  ];
  const overflowGeo = makeTaperedTube(overflowPts, 0.018 * S, 12, 8, { capEnds: true });
  const overflowMesh = makeMesh('trough_overflow_spout', overflowGeo, matTrim);
  animGroup.add(overflowMesh);
  overflowGeo.dispose();

  // Interior water volume + translucent glossy surface
  if (L.waterLevel > 0.05) {
    const innerW = L.tubW - L.wallThick * 2 - 0.018 * S;
    const innerD = L.tubD - L.wallThick * 2 - 0.018 * S;
    const fillH = Math.max(0.03 * S, L.waterSurfaceY - L.cavityFloorY);

    const deepGeo = makeRoundedBox(innerW, fillH - 0.012 * S, innerD, 0.016 * S, 1, 2.6);
    const deepMesh = markNamedPart(makeMesh('trough_water_body', deepGeo, matWaterDeep, false));
    deepMesh.position.set(0, L.cavityFloorY + (fillH - 0.012 * S) * 0.5 + 0.004 * S, 0);
    animGroup.add(deepMesh);
    deepGeo.dispose();

    const topGeo = makeRoundedBox(innerW - 0.006 * S, 0.018 * S, innerD - 0.006 * S, 0.008 * S, 1, 2.6);
    const topMesh = markNamedPart(makeMesh('trough_water_surface', topGeo, matWaterTop, false));
    topMesh.position.set(0, L.waterSurfaceY, 0);
    animGroup.add(topMesh);
    topGeo.dispose();

    const rippleCenterX = L.hasFillPipe ? L.tubW * 0.5 - 0.125 * S : 0;
    const rippleCenterZ = L.hasFillPipe ? L.pipeZ : 0;
    for (const [ri, rRipple] of [[1, 0.055 * S], [2, 0.105 * S]]) {
      const rPts = [];
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        rPts.push([rippleCenterX + Math.cos(a) * rRipple, L.waterSurfaceY + 0.008 * S, rippleCenterZ + Math.sin(a) * rRipple]);
      }
      const rGeo = makeTaperedTube(rPts, 0.0045 * S, 20, 6, { closed: true });
      const rMesh = makeMesh(`trough_water_ripple_${ri}`, rGeo, matWaterTop, false);
      animGroup.add(rMesh);
      rGeo.dispose();
    }
  }

  // Optional Hero Asymmetric Standpipe, Shutoff Handwheel & Brass Float-Valve Assembly
  if (L.hasFillPipe) {
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const flange = markNamedPart(makeMesh('fill_pipe_flange', flangeGeo, matTrim));
    flange.position.set(L.pipeX, 0, L.pipeZ);
    animGroup.add(flange);
    flangeGeo.dispose();

    const rPipe = 0.022 * S;
    const pipePts = [
      [L.pipeX, 0.018 * S, L.pipeZ],
      [L.pipeX, L.tubTopY + 0.14 * S, L.pipeZ],
      [L.pipeX - 0.015 * S, L.tubTopY + 0.215 * S, L.pipeZ],
      [L.tubW * 0.5 - 0.065 * S, L.tubTopY + 0.225 * S, L.pipeZ],
      [L.tubW * 0.5 - 0.125 * S, L.tubTopY + 0.165 * S, L.pipeZ],
      [L.tubW * 0.5 - 0.125 * S, L.tubTopY + 0.095 * S, L.pipeZ]
    ];
    const pipeGeo = makeTaperedTube(pipePts, rPipe, 24, 10, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('fill_pipe_standpipe', pipeGeo, matTrim));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.030 * S, 0.028 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const nozzle = makeMesh('fill_pipe_nozzle', nozzleGeo, matBrass);
    nozzle.position.set(L.tubW * 0.5 - 0.125 * S, L.tubTopY + 0.068 * S, L.pipeZ);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    makeStrutBetween(
      'fill_pipe_wall_brace',
      [L.tubW * 0.5 - 0.008 * S, L.tubBotY + L.tubH * 0.62, L.pipeZ],
      [L.pipeX, L.tubBotY + L.tubH * 0.62, L.pipeZ],
      0.018 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
    );

    // Cast-iron shutoff valve handwheel
    const valveY = L.tubTopY + 0.035 * S;
    const valveX = L.pipeX + 0.068 * S;
    makeStrutBetween(
      'valve_stem',
      [L.pipeX, valveY, L.pipeZ],
      [valveX, valveY, L.pipeZ],
      0.015 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
    );
    const rWheel = 0.062 * S;
    const wheelRim = markNamedPart(makeMesh('valve_handwheel', new THREE.TorusGeometry(rWheel, 0.011 * S, 8, 18), matValve));
    wheelRim.rotation.y = Math.PI * 0.5;
    wheelRim.position.set(valveX, valveY, L.pipeZ);
    animGroup.add(wheelRim);

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      makeStrutBetween(
        `valve_spoke_${k + 1}`,
        [valveX, valveY, L.pipeZ],
        [valveX, valveY + Math.cos(a) * rWheel, L.pipeZ + Math.sin(a) * rWheel],
        0.007 * S, matValve, { parent: animGroup, embed: 0.006 * S }
      );
    }
    const valveNut = makeMesh('valve_center_nut', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    valveNut.position.set(valveX + 0.008 * S, valveY, L.pipeZ);
    animGroup.add(valveNut);

    // Brass float-valve guard + bobbing copper float ball
    const guardBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.12 * S, 0.012 * S, 1, 2.8));
    const guardBox = markNamedPart(makeMesh('float_valve_guard', guardBoxGeo, matBrass));
    guardBox.position.set(L.tubW * 0.5 - 0.052 * S, L.tubTopY - 0.022 * S, L.tubD * 0.16);
    animGroup.add(guardBox);
    guardBoxGeo.dispose();

    const rFloat = 0.042 * S;
    const floatY = Math.max(L.cavityFloorY + rFloat + 0.015 * S, Math.min(L.tubTopY - 0.065 * S, L.waterSurfaceY + 0.012 * S));
    const floatX = L.tubW * 0.5 - 0.24 * S;
    makeStrutBetween(
      'float_valve_arm',
      [L.tubW * 0.5 - 0.075 * S, L.tubTopY - 0.045 * S, L.tubD * 0.16],
      [floatX, floatY, L.tubD * 0.16],
      0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
    );
    const floatBall = markNamedPart(makeMesh('float_valve_ball', new THREE.SphereGeometry(rFloat, 14, 10), matBrass));
    floatBall.position.set(floatX, floatY, L.tubD * 0.16);
    animGroup.add(floatBall);

    // Pouring water stream when filled
    if (L.waterLevel > 0.15) {
      const streamPts = [
        [L.tubW * 0.5 - 0.125 * S, L.tubTopY + 0.072 * S, L.pipeZ],
        [L.tubW * 0.5 - 0.126 * S, (L.tubTopY + L.waterSurfaceY) * 0.5, L.pipeZ],
        [L.tubW * 0.5 - 0.125 * S, L.waterSurfaceY - 0.008 * S, L.pipeZ]
      ];
      const streamGeo = makeTaperedTube(streamPts, [0.014 * S, 0.011 * S, 0.016 * S], 10, 8, { capEnds: true });
      const streamMesh = makeMesh('fill_water_stream', streamGeo, matWaterTop, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
  }

  // Localized solar / freeze-guard indicator lamp (<= 10% emissive accent for nightMode)
  const lampX = L.hasFillPipe ? L.pipeX : L.tubW * 0.5 + 0.028 * S;
  const lampY = L.hasFillPipe ? L.tubTopY + 0.255 * S : L.tubTopY + 0.048 * S;
  const lampZ = L.hasFillPipe ? L.pipeZ : -L.tubD * 0.28;

  if (!L.hasFillPipe) {
    makeStrutBetween(
      'lamp_rim_clip',
      [L.tubW * 0.5 - 0.006 * S, L.tubTopY - 0.010 * S, lampZ],
      [lampX, lampY - 0.025 * S, lampZ],
      0.014 * S, matTrim, { parent: animGroup, embed: 0.010 * S }
    );
  }
  const lampBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const lampBase = makeMesh('trough_lamp_base', lampBaseGeo, matBrass);
  lampBase.position.set(lampX, lampY - 0.028 * S, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const rLamp = 0.024 * S;
  const lampLens = markNamedPart(makeMesh('trough_indicator_lamp', new THREE.SphereGeometry(rLamp, 12, 8), matLamp, false));
  lampLens.position.set(lampX, lampY + 0.012 * S, lampZ);
  animGroup.add(lampLens);

  const lampCapGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.028 * S, 0.016 * S], [0, 0.022 * S]
  ], 12);
  const lampCap = makeMesh('trough_lamp_cap', lampCapGeo, matTrim);
  lampCap.position.set(lampX, lampY + 0.030 * S, lampZ);
  animGroup.add(lampCap);
  lampCapGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.tubD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.waterSurfaceY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('pipe_inlet', animGroup, [L.pipeX, 0.04 * S, L.pipeZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_trough_main',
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