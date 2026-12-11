// Asset: hydroponic_lettuce_tray | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Interactive hydroponic lettuce tray with hollow nutrient basin, lush multi-tier lettuce rosettes,
// hinged full-spectrum LED grow-light canopy (lid_pivot), telemetry screen, and asymmetric nutrient pump.

export const meta = {
  id: 'hydroponic_lettuce_tray',
  name: 'Hydroponic Lettuce Tray',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'harvestable_crop', 'customizable_colorway'],
  sceneTags: ['hydroponic', 'lettuce', 'tray', 'indoor_farm', 'greenhouse', 'lab', 'crop', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hydroponic grow deck for seedling pods, misting nozzles, or status VFX',
    top_stack: 'Top center of the hinged LED grow-light canopy hood for stacking sensors or small props',
    slot_1: 'Right-side nutrient manifold port for hose or fertilizer bottle attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'greenhouse_sage', 'cyber_hydro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasNutrientPump: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Hydro-Tray',
      values: { colorway: 'clinical_white', accentColor: '', trayWidth: 1.04, hasNutrientPump: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Seedling Tray',
      values: { colorway: 'greenhouse_sage', accentColor: '', trayWidth: 0.80, hasNutrientPump: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Commercial Grow Rig',
      values: { colorway: 'greenhouse_sage', accentColor: '', trayWidth: 1.32, hasNutrientPump: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Full-Spectrum Bloom',
      values: { colorway: 'cyber_hydro', accentColor: '#FF3B9A', trayWidth: 1.08, hasNutrientPump: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Passive DWC Tray',
      values: { colorway: 'cyber_hydro', accentColor: '#00E5FF', trayWidth: 1.20, hasNutrientPump: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'nutrient_dosing_bottle',
    'vertical_hydroponic_rack',
    'greenhouse_misting_sprayer',
    'harvest_produce_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'greenhouse_sage', 'cyber_hydro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.80, 1.32, 1.04);
  const hasNutrientPump = options.hasNutrientPump !== undefined ? Boolean(options.hasNutrientPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasNutrientPump, openAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      basin: '#E8EEF2', deck: '#CFD9E0', trim: '#3D4652', metal: '#BAC5D0',
      brass: '#D4A24C', water: '#38B6C8', leafOuter: '#49A344', leafInner: '#8ED156',
      pebble: '#9C5C3B', led: '#FF6EC7', status: '#2EE6A6'
    },
    greenhouse_sage: {
      basin: '#6E8F78', deck: '#DCE3D5', trim: '#3B4A42', metal: '#B5C0C6',
      brass: '#D8A64E', water: '#2FA6B2', leafOuter: '#3F9640', leafInner: '#84CC52',
      pebble: '#8E5336', led: '#FFB85C', status: '#52E87A'
    },
    cyber_hydro: {
      basin: '#363F4D', deck: '#2A313D', trim: '#1E242E', metal: '#98A8B8',
      brass: '#C99A49', water: '#1FB8D4', leafOuter: '#3DA854', leafInner: '#7EE068',
      pebble: '#7E4A32', led: '#FF3B9A', status: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const cols = trayWidth < 0.92 ? 2 : (trayWidth > 1.16 ? 4 : 3);
  const rows = 2;
  const trayW = trayWidth * S;
  const trayD = 0.62 * S;
  const footH = 0.046 * S;
  const basinH = 0.24 * S;
  const wallT = 0.044 * S;
  const basinTopY = footH + basinH;
  const deckW = trayW - wallT * 2.15;
  const deckD = trayD - wallT * 2.15;
  const deckH = 0.028 * S;
  const deckY = basinTopY - 0.024 * S;
  const deckTopY = deckY + deckH * 0.5;
  const hingeY = basinTopY + 0.024 * S;
  const hingeZ = -trayD * 0.5 + 0.014 * S;
  const canopyLift = 0.275 * S;
  const hoodW = trayW * 0.94;
  const hoodH = 0.056 * S;
  const hoodD = trayD * 0.72;
  const rPotTop = 0.054 * S;
  const rPotBot = 0.040 * S;
  const rPump = 0.058 * S;
  const rBottle = 0.038 * S;
  const rGauge = 0.032 * S;
  const pumpX = trayW * 0.5 + 0.088 * S;

  const L = strictLayout({
    S, cols, rows, trayW, trayD, footH, basinH, wallT, basinTopY,
    deckW, deckD, deckH, deckY, deckTopY,
    hingeY, hingeZ, canopyLift, hoodW, hoodH, hoodD,
    rPotTop, rPotBot, rPump, rBottle, rGauge, pumpX
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.40);

  const matBasin = makeMat('mat_hydro_basin', 'primary_surface', {
    color: pal.basin, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines', aoMode: 'warm'
  });
  const matDeck = makeMat('mat_hydro_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_hydro_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_hydro_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_hydro_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeafOuter = makeMat('mat_lettuce_outer', 'organic_skin', {
    color: pal.leafOuter, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matLeafInner = makeMat('mat_lettuce_inner', 'organic_skin', {
    color: pal.leafInner, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matPebble = makeMat('mat_hydro_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.90, metalness: 0.02, microKind: 'cork'
  });
  const matWater = makeMat('mat_nutrient_water', 'primary_surface', {
    color: pal.water, roughness: 0.12, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.28
  });
  const matGlass = makeMat('mat_hydro_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGrowLed = makeMat('mat_grow_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_hydro_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2EE6A6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#8AF7D0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HYDRO-OS  v2.4', 28, 56, w - 56);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('EC 1.6   pH 6.0', 28, 128, w - 56);

    ctx2d.fillStyle = '#6BD4FF';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.fillText('21.4 C   FLOW OK', 28, 182, w - 56);

    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#2EE6A6' : '#264454';
      ctx2d.fillRect(28 + i * 74, 204, 60, 26);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: '#3BE8B8', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#3BE8B8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#3BE8B8', nightEmissiveIntensity: 0.95
  });

  const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F7F9FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#38B66B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E04F5F';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E252E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3440';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.08, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_hydro_basin) matByName.mat_hydro_basin.color.set(p.basin);
    if (matByName.mat_hydro_deck) matByName.mat_hydro_deck.color.set(p.deck);
    if (matByName.mat_hydro_trim) matByName.mat_hydro_trim.color.set(p.trim);
    if (matByName.mat_hydro_metal) matByName.mat_hydro_metal.color.set(p.metal);
    if (matByName.mat_hydro_brass) matByName.mat_hydro_brass.color.set(p.brass);
    if (matByName.mat_lettuce_outer) matByName.mat_lettuce_outer.color.set(p.leafOuter);
    if (matByName.mat_lettuce_inner) matByName.mat_lettuce_inner.color.set(p.leafInner);
    if (matByName.mat_hydro_pebble) matByName.mat_hydro_pebble.color.set(p.pebble);
    if (matByName.mat_nutrient_water) {
      matByName.mat_nutrient_water.color.set(p.water);
      setDayEmissive(matByName.mat_nutrient_water, p.water, 0.04);
      setNightEmissive(matByName.mat_nutrient_water, p.water, 0.28);
    }
    if (matByName.mat_grow_led) {
      matByName.mat_grow_led.color.set(lHex);
      setDayEmissive(matByName.mat_grow_led, lHex, 0.42);
      setNightEmissive(matByName.mat_grow_led, lHex, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.35);
      setNightEmissive(matByName.mat_status_led, sHex, 1.45);
    }
    if (matByName.mat_hydro_screen_decal) {
      setDayEmissive(matByName.mat_hydro_screen_decal, '#3BE8B8', 0.25);
      setNightEmissive(matByName.mat_hydro_screen_decal, '#3BE8B8', 0.95);
    }
  });

  // 1. Hollow Nutrient Reservoir Basin + Feet + Rim Rails
  const basinGeo = makeRecessedPanel(L.trayW, L.basinH, L.trayD, L.wallT, L.basinH * 0.72, 0.016 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('hydro_reservoir_basin', basinGeo, matBasin));
  basinMesh.position.set(0, L.footH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.012 * S], [0.040 * S, 0.032 * S], [0.046 * S, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.basinH * 0.86, 0.050 * S, 0.010 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.trayW * 0.5 - 0.068 * S), 0, sz * (L.trayD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`tray_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matTrim);
      bumper.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.footH + L.basinH * 0.5, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
    }
    const grabHandle = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.022 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, smooth), matMetal);
    grabHandle.position.set(sx * (L.trayW * 0.5 + 0.010 * S), L.footH + L.basinH * 0.72, 0);
    animGroup.add(grabHandle);
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  // Stepped rim trim rails (inset/proud by >= 0.008*S to prevent coplanar Z-fighting)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.016 * S, 0.024 * S, 0.030 * S, 0.008 * S, 1, smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`basin_rim_${tag}`, rimFBGeo, matTrim);
    rail.position.set(0, L.basinTopY + 0.004 * S, sz * (L.trayD * 0.5 - 0.010 * S));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, L.trayD - 0.056 * S, 0.008 * S, 1, smooth));
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const rail = makeMesh(`basin_rim_${tag}`, rimLRGeo, matTrim);
    rail.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.basinTopY + 0.004 * S, 0);
    animGroup.add(rail);
  }
  rimLRGeo.dispose();

  // 2. Nutrient Solution Water & Floating Grow Deck
  const waterGeo = makeRoundedBox(L.deckW - 0.012 * S, 0.022 * S, L.deckD - 0.012 * S, 0.006 * S, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('nutrient_solution_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.footH + L.basinH * 0.54, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.008 * S, 1, smooth);
  const deckMesh = markNamedPart(makeMesh('hydro_grow_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 3. Front Telemetry Control Bezel & Water-Level Sight Gauge (+Z Face)
  const bezelGeo = makeRecessedPanel(0.28 * S, 0.125 * S, 0.034 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('front_control_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0.05 * S, L.footH + L.basinH * 0.50, L.trayD * 0.5 + 0.009 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('telemetry_screen_decal', bezelMesh, matScreenDecal, [0.225 * S, 0.082 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const dialKnob = makeMesh('control_dial_knob', knobGeo, matMetal);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialKnob.position.set(0.23 * S, L.footH + L.basinH * 0.54, L.trayD * 0.5 + 0.006 * S);
  animGroup.add(dialKnob);
  knobGeo.dispose();

  const statusDot = makeMesh('control_status_led', new THREE.SphereGeometry(0.012 * S, 8, 8), matStatusLed, false);
  statusDot.position.set(0.23 * S, L.footH + L.basinH * 0.36, L.trayD * 0.5 + 0.012 * S);
  animGroup.add(statusDot);

  // Water-level sight gauge on front-right (-X)
  const sightX = -L.trayW * 0.33;
  const sightBack = makeMesh('water_sight_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.022 * S, 0.006 * S, 1, smooth)), matTrim);
  sightBack.position.set(sightX, L.footH + L.basinH * 0.50, L.trayD * 0.5 + 0.006 * S);
  animGroup.add(sightBack);

  const sightLiquid = makeMesh('water_sight_column',
    new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.092 * S, 8), matWater, false);
  sightLiquid.position.set(sightX, L.footH + L.basinH * 0.43, L.trayD * 0.5 + 0.016 * S);
  animGroup.add(sightLiquid);

  const sightTube = makeMesh('water_sight_glass',
    new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.120 * S, 10), matGlass, false);
  sightTube.position.set(sightX, L.footH + L.basinH * 0.50, L.trayD * 0.5 + 0.016 * S);
  animGroup.add(sightTube);

  // 4. Rear Power Junction Box & Brass Drain Spigot (-Z Back-3/4 Detail)
  const rearBox = markNamedPart(makeMesh('rear_power_junction',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.10 * S, 0.036 * S, 0.008 * S, 1, smooth)), matTrim));
  rearBox.position.set(-L.trayW * 0.24, L.footH + L.basinH * 0.50, -L.trayD * 0.5 - 0.010 * S);
  animGroup.add(rearBox);

  const cordGeo = makeTaperedTube([
    [-L.trayW * 0.24, L.footH + L.basinH * 0.34, -L.trayD * 0.5 - 0.018 * S],
    [-L.trayW * 0.24, L.footH + 0.045 * S, -L.trayD * 0.5 - 0.046 * S],
    [-L.trayW * 0.18, L.footH + 0.022 * S, -L.trayD * 0.5 - 0.052 * S]
  ], 0.009 * S, 10, 6);
  animGroup.add(makeMesh('rear_power_cord', cordGeo, matTrim));
  cordGeo.dispose();

  const drainGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.015 * S, 0.018 * S],
    [0.015 * S, 0.044 * S], [0.019 * S, 0.048 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const drainValve = markNamedPart(makeMesh('rear_drain_valve', drainGeo, matBrass));
  drainValve.rotation.x = -Math.PI * 0.5;
  drainValve.position.set(L.trayW * 0.26, L.footH + 0.055 * S, -L.trayD * 0.5 + 0.004 * S);
  animGroup.add(drainValve);
  drainGeo.dispose();

  // 5. Net Pots & Sculpted Vinyl-Chibi Lettuce Rosettes (cols x 2 grid)
  const potGeo = makeLatheProfile([
    [0, 0], [L.rPotBot, 0], [L.rPotTop, 0.028 * S], [L.rPotTop + 0.008 * S, 0.032 * S],
    [L.rPotTop + 0.008 * S, 0.040 * S], [0, 0.040 * S]
  ], lodSeg(14, 10));
  const pebbleGeo = makeSmoothBlob(L.rPotTop * 0.86, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(6, 5), amp: 0.11, freq: 4.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const heartGeo = makeSmoothBlob(0.040 * S, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(7, 5), amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 23
  });
  const innerLeafGeo = makeSmoothBlob(0.044 * S, {
    wSeg: lodSeg(9, 7), hSeg: lodSeg(6, 5), amp: 0.18, freq: 3.8, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.36, seed: 37
  });
  const outerLeafGeo = makeSmoothBlob(0.056 * S, {
    wSeg: lodSeg(9, 7), hSeg: lodSeg(6, 5), amp: 0.22, freq: 4.1, scaleX: 1.04, scaleY: 1.08, scaleZ: 0.30, seed: 53
  });

  const cropGroup = markNamedPart(makeGroup('lettuce_crop_cluster'));
  animGroup.add(cropGroup);

  const spanX = L.deckW * 0.72;
  const rowZList = [-L.deckD * 0.23, L.deckD * 0.23];
  let headIdx = 0;

  for (let r = 0; r < L.rows; r++) {
    for (let c = 0; c < L.cols; c++) {
      headIdx++;
      const hx = L.cols === 1 ? 0 : -spanX * 0.5 + (c / (L.cols - 1)) * spanX;
      const hz = rowZList[r];
      const yawJitter = (rand() - 0.5) * Math.PI * 2;
      const headScale = 0.94 + rand() * 0.12;

      const pot = makeMesh(`net_pot_${headIdx}`, potGeo, matTrim);
      pot.position.set(hx, L.deckTopY - 0.016 * S, hz);
      cropGroup.add(pot);

      const pebbles = makeMesh(`clay_pebbles_${headIdx}`, pebbleGeo, matPebble);
      pebbles.position.set(hx, L.deckTopY + 0.022 * S, hz);
      cropGroup.add(pebbles);

      const headNode = makeGroup(`lettuce_head_${headIdx}`);
      headNode.position.set(hx, L.deckTopY + 0.036 * S, hz);
      headNode.rotation.set((rand() - 0.5) * 0.06, yawJitter, (rand() - 0.5) * 0.06);
      headNode.scale.setScalar(headScale);
      cropGroup.add(headNode);

      const heart = makeMesh(`lettuce_heart_${headIdx}`, heartGeo, matLeafInner);
      heart.position.set(0, 0.032 * S, 0);
      headNode.add(heart);

      const innerCount = 5;
      for (let i = 0; i < innerCount; i++) {
        const ang = (i / innerCount) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const leaf = makeMesh(`lettuce_inner_${headIdx}_${i}`, innerLeafGeo, matLeafInner);
        const rad = 0.036 * S;
        leaf.position.set(Math.sin(ang) * rad, 0.044 * S, Math.cos(ang) * rad);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.set(0.46 + (rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.14);
        headNode.add(leaf);
      }

      const outerCount = 6;
      for (let j = 0; j < outerCount; j++) {
        const ang = ((j + 0.5) / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const leaf = makeMesh(`lettuce_outer_${headIdx}_${j}`, outerLeafGeo, matLeafOuter);
        const rad = 0.058 * S;
        leaf.position.set(Math.sin(ang) * rad, 0.030 * S, Math.cos(ang) * rad);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.set(0.86 + (rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.16);
        headNode.add(leaf);
      }
    }
  }
  potGeo.dispose();
  pebbleGeo.dispose();
  heartGeo.dispose();
  innerLeafGeo.dispose();
  outerLeafGeo.dispose();

  // 6. Asymmetric Side Nutrient Pump & Dosing Module (+X Left Side)
  if (hasNutrientPump) {
    const pumpGroup = markNamedPart(makeGroup('nutrient_pump_module'));
    animGroup.add(pumpGroup);

    const pumpBase = makeMesh('pump_base_plinth',
      bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, smooth)), matTrim);
    pumpBase.position.set(L.pumpX, 0.016 * S, -0.02 * S);
    pumpGroup.add(pumpBase);

    const pumpBodyGeo = makeLatheProfile([
      [0, 0], [L.rPump, 0], [L.rPump * 1.04, 0.02 * S], [L.rPump * 1.04, 0.13 * S],
      [L.rPump * 0.88, 0.155 * S], [L.rPump * 0.62, 0.168 * S], [0, 0.168 * S]
    ], lodSeg(16, 12));
    const pumpBody = makeMesh('pump_motor_housing', pumpBodyGeo, matMetal);
    pumpBody.position.set(L.pumpX, 0.028 * S, -0.065 * S);
    pumpGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    const gaugeGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.92, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const gaugeBody = makeMesh('pump_pressure_gauge', gaugeGeo, matBrass);
    gaugeBody.position.set(L.pumpX, 0.190 * S, -0.065 * S);
    pumpGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('pump_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: pumpGroup
    });

    // Dosing bottle beside pump
    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle, 0.095 * S], [L.rBottle * 0.55, 0.125 * S],
      [L.rBottle * 0.55, 0.145 * S], [0, 0.145 * S]
    ], lodSeg(14, 10));
    const bottleGlass = makeMesh('dosing_bottle_glass', bottleGeo, matGlass, false);
    bottleGlass.position.set(L.pumpX, 0.028 * S, 0.048 * S);
    pumpGroup.add(bottleGlass);
    bottleGeo.dispose();

    const bottleFluid = makeMesh('dosing_bottle_fluid',
      new THREE.CylinderGeometry(L.rBottle * 0.84, L.rBottle * 0.84, 0.072 * S, 10), matWater, false);
    bottleFluid.position.set(L.pumpX, 0.068 * S, 0.048 * S);
    pumpGroup.add(bottleFluid);

    const bottleCap = makeMesh('dosing_bottle_cap',
      new THREE.CylinderGeometry(L.rBottle * 0.62, L.rBottle * 0.62, 0.024 * S, 10), matTrim);
    bottleCap.position.set(L.pumpX, 0.178 * S, 0.048 * S);
    pumpGroup.add(bottleCap);

    // Mechanical bridges + curved circulation hose into basin
    makeStrutBetween('pump_intake_pipe',
      [L.trayW * 0.5 - 0.015 * S, L.footH + 0.06 * S, -0.065 * S],
      [L.pumpX - L.rPump * 0.7, 0.085 * S, -0.065 * S],
      0.013 * S, matBrass, { embed: 0.012 * S, parent: pumpGroup });

    makeStrutBetween('pump_support_brace',
      [L.trayW * 0.5 - 0.015 * S, L.footH + 0.02 * S, 0.048 * S],
      [L.pumpX - 0.03 * S, 0.022 * S, 0.048 * S],
      0.012 * S, matTrim, { embed: 0.012 * S, parent: pumpGroup });

    const hoseGeo = makeTaperedTube([
      [L.pumpX, 0.165 * S, -0.025 * S],
      [L.pumpX, L.basinTopY + 0.055 * S, -0.025 * S],
      [L.trayW * 0.5 - 0.010 * S, L.basinTopY + 0.052 * S, -0.025 * S],
      [L.trayW * 0.5 - 0.075 * S, L.deckTopY - 0.008 * S, -0.025 * S]
    ], 0.011 * S, 14, 8);
    pumpGroup.add(makeMesh('nutrient_return_hose', hoseGeo, matTrim));
    hoseGeo.dispose();
  }

  // 7. Rear Hinge Stanchions & Articulated LED Grow-Light Canopy (lid_pivot)
  const armSpanX = L.trayW * 0.37;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, smooth));
  const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.064 * S, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const stanchion = makeMesh(`hinge_stanchion_${side}`, stanchionGeo, matTrim);
    stanchion.position.set(sx * armSpanX, L.basinTopY + 0.014 * S, L.hingeZ);
    animGroup.add(stanchion);

    const pin = makeMesh(`hinge_pin_${side}`, pinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * armSpanX, L.hingeY, L.hingeZ);
    animGroup.add(pin);
  }
  stanchionGeo.dispose();
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hoodCenterZ = L.trayD * 0.5 - 0.014 * S;

  // Twin arched aluminum C-frame canopy arms
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const armGeo = makeTaperedTube([
      [sx * armSpanX, -0.004 * S, 0],
      [sx * armSpanX, L.canopyLift * 0.55, -0.012 * S],
      [sx * armSpanX, L.canopyLift, 0.025 * S],
      [sx * armSpanX, L.canopyLift, hoodCenterZ * 0.72]
    ], 0.016 * S, 14, 8, { profile: 'rect', aspect: 1.15 });
    const armMesh = makeMesh(`canopy_arm_${side}`, armGeo, matMetal);
    lidOffset.add(armMesh);
    armGeo.dispose();
  }

  // Overhead LED Grow-Light Hood
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.018 * S, 2, smooth));
  const hoodMesh = markNamedPart(makeMesh('grow_light_hood', hoodGeo, matBasin));
  hoodMesh.position.set(0, L.canopyLift, hoodCenterZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Top cooling fins (top-down visual detail)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.78, 0.012 * S, 0.020 * S, 0.004 * S, 1, smooth));
  for (const [fi, fz] of [[1, -0.068 * S], [2, 0], [3, 0.068 * S]]) {
    const fin = makeMesh(`hood_heatsink_fin_${fi}`, finGeo, matMetal);
    fin.position.set(0, L.canopyLift + L.hoodH * 0.5 + 0.004 * S, hoodCenterZ + fz);
    lidOffset.add(fin);
  }
  finGeo.dispose();

  // Twin full-spectrum LED diffuser bars underneath hood (localized emissive)
  const ledBarGeo = makeRoundedBox(L.hoodW * 0.84, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  for (const [li, lz] of [[1, -0.088 * S], [2, 0.088 * S]]) {
    const ledBar = markNamedPart(makeMesh(`grow_led_bar_${li}`, ledBarGeo, matGrowLed, false));
    ledBar.position.set(0, L.canopyLift - L.hoodH * 0.5 - 0.002 * S, hoodCenterZ + lz);
    lidOffset.add(ledBar);
  }
  ledBarGeo.dispose();

  // Clear acrylic front splash/humidity visor on canopy front edge
  const visorGeo = makeRoundedBox(L.hoodW * 0.90, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const visorMesh = makeMesh('canopy_front_visor', visorGeo, matGlass, false);
  visorMesh.position.set(0, L.canopyLift - 0.052 * S, hoodCenterZ + L.hoodD * 0.5 + 0.004 * S);
  visorMesh.rotation.x = -0.18;
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.canopyLift + L.hoodH * 0.5 + 0.012 * S, hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayW * 0.5 + 0.016 * S, L.footH + L.basinH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(basinMesh, {
    name: 'col_hydro_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodMesh, {
    name: 'col_grow_canopy',
    type: 'box',
    parentNode: lidOffset,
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