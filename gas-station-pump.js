// Asset: gas_station_pump | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi retro fuel dispenser with concrete island plinth, dual-sided recessed meter bays,
// articulated holster nozzle & dynamic rubber hose, optional illuminated crown globe, and side oil-can rack.

export const meta = {
  id: 'gas_station_pump',
  name: 'Retro Gas Station Pump',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['gas_station', 'fuel_pump', 'retro', 'roadside', 'dispenser', 'prop', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center crown or cap surface for mounting signage or small props',
    slot_1: 'Side service shelf or ledge for placing oil cans, tools, or pickups',
    custom_fuel_spout: 'Tip of the articulated fuel nozzle spout for hose/refuel VFX or pipe port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'mint_diner', 'cobalt_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasGlobeTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverLift: {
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
      label: 'Classic Red Hero Pump',
      values: { colorway: 'classic_red', accentColor: '', pumpHeight: 1.62, hasGlobeTopper: true, hasSideRack: true, leverLift: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Roadside Dispenser',
      values: { colorway: 'mint_diner', accentColor: '', pumpHeight: 1.35, hasGlobeTopper: false, hasSideRack: false, leverLift: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Highway Station Pump',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', pumpHeight: 1.95, hasGlobeTopper: true, hasSideRack: true, leverLift: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Neon Refuel',
      values: { colorway: 'cobalt_cyber', accentColor: '#00E5FF', pumpHeight: 1.65, hasGlobeTopper: true, hasSideRack: false, leverLift: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Modern Service Island Pump',
      values: { colorway: 'mint_diner', accentColor: '#FFCA3A', pumpHeight: 1.50, hasGlobeTopper: false, hasSideRack: true, leverLift: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_oil_can_set',
    'gas_station_price_pylon',
    'roadside_air_water_tower',
    'retro_diner_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'mint_diner', 'cobalt_cyber'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpHeight = clamp(options.pumpHeight, 1.35, 1.95, 1.62);
  const hasGlobeTopper = options.hasGlobeTopper !== undefined ? Boolean(options.hasGlobeTopper) : true;
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const leverLift = clamp(options.leverLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pumpHeight, hasGlobeTopper, hasSideRack, leverLift, nightMode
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
    classic_red:  { body: '#C93B4B', trim: '#FFF6E5', chrome: '#C8D4E0', brass: '#D4A24C', concrete: '#7A828E', rubber: '#262B33', glow: '#FF9E2C', hazard: '#F2B83B', badge: 'SUPER 95' },
    mint_diner:   { body: '#45A894', trim: '#FFF8EC', chrome: '#D0DCE6', brass: '#D6A856', concrete: '#848C96', rubber: '#2A3038', glow: '#FFCA3A', hazard: '#F2A541', badge: 'TURBO 98' },
    cobalt_cyber: { body: '#2F6FD6', trim: '#E6EEF8', chrome: '#B8C6D6', brass: '#CFA04C', concrete: '#5E6672', rubber: '#1F242C', glow: '#00E5FF', hazard: '#FF9E2C', badge: 'E-FUEL' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const plinthH = 0.13;
  const lowerW = 0.68;
  const lowerD = 0.44;
  const lowerH = pumpHeight * 0.50;
  const beltH = 0.055;
  const upperW = 0.62;
  const upperD = 0.40;
  const upperH = pumpHeight * 0.42;
  const capH = 0.065;
  const lowerMidY = plinthH + lowerH * 0.5;
  const beltY = plinthH + lowerH + beltH * 0.5;
  const upperBotY = plinthH + lowerH + beltH;
  const upperMidY = upperBotY + upperH * 0.5;
  const topCapY = upperBotY + upperH;
  const plinthW = hasSideRack ? lowerW + 0.62 : lowerW + 0.28;
  const plinthD = lowerD + 0.30;
  const plinthOffsetX = hasSideRack ? -0.15 : 0.0;
  const bezelW = upperW * 0.78;
  const bezelH = upperH * 0.52;
  const bezelD = 0.052;
  const bezelRecess = 0.036;
  const bezelY = upperBotY + upperH * 0.60;
  const holsterH = upperH * 0.62;
  const holsterD = 0.19;
  const holsterXDepth = 0.064;
  const holsterRecess = 0.044;
  const holsterY = upperBotY + upperH * 0.46;
  const holsterFaceX = upperW * 0.5 + holsterXDepth - 0.010;
  const hoseOutletY = upperBotY + upperH * 0.74;
  const rGlobe = 0.20;
  const globeCenterY = topCapY + capH + 0.08 + rGlobe;
  const rHose = 0.018;
  const rBollard = 0.046;
  const rCan = 0.042;
  const rRivet = 0.010;

  const L = strictLayout({
    smoothVal, plinthH, lowerW, lowerD, lowerH, beltH, upperW, upperD, upperH, capH,
    lowerMidY, beltY, upperBotY, upperMidY, topCapY, plinthW, plinthD, plinthOffsetX,
    bezelW, bezelH, bezelD, bezelRecess, bezelY,
    holsterH, holsterD, holsterXDepth, holsterRecess, holsterY, holsterFaceX, hoseOutletY,
    rGlobe, globeCenterY, rHose, rBollard, rCan, rRivet,
    hasGlobeTopper, hasSideRack
  });

  const matPlinth = makeMat('mat_pump_plinth', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBody = makeMat('mat_pump_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pump_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pump_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_pump_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.48, metalness: 0.08
  });
  const matGlass = makeMat('mat_pump_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_pump_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMeterDecal = makeCanvasDecal('mat_pump_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#253140';
    ctx2d.fillRect(26, 28, w - 52, 74);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('042.80', w * 0.5, 66, w - 76);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TOTAL SALE', w * 0.5, 122, w - 76);
    ctx2d.fillStyle = '#253140';
    ctx2d.fillRect(26, 144, w - 52, 62);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillText('21.40 L', w * 0.5, 176, w - 76);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(pal.badge + ' · UNLEADED', w * 0.5, 228, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.05, transparent: false,
    dayEmissive: '#3A4A5C', dayEmissiveIntensity: 0.14,
    nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.85
  });

  const matGlobeDecal = makeCanvasDecal('mat_pump_globe_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(w * 0.14, h * 0.38, w * 0.72, h * 0.24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.badge, cx, cy, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HI-OCTANE', cx, h * 0.26, w * 0.56);
    ctx2d.fillText('FUEL CO.', cx, h * 0.74, w * 0.56);
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.04, clipCircle: true,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBrandBadge = makeCanvasDecal('mat_pump_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SELF SERVICE', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pump_body) matByName.mat_pump_body.color.set(p.body);
    if (matByName.mat_pump_trim) matByName.mat_pump_trim.color.set(p.trim);
    if (matByName.mat_pump_chrome) matByName.mat_pump_chrome.color.set(p.chrome);
    if (matByName.mat_pump_brass) matByName.mat_pump_brass.color.set(p.brass);
    if (matByName.mat_pump_plinth) matByName.mat_pump_plinth.color.set(p.concrete);
    if (matByName.mat_pump_rubber) matByName.mat_pump_rubber.color.set(p.rubber);
    if (matByName.mat_pump_hazard) matByName.mat_pump_hazard.color.set(p.hazard);
    if (matByName.mat_pump_glow) {
      matByName.mat_pump_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pump_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_pump_glow, gHex, 1.45);
    }
    if (matByName.mat_pump_meter_decal) {
      setDayEmissive(matByName.mat_pump_meter_decal, '#3A4A5C', 0.14);
      setNightEmissive(matByName.mat_pump_meter_decal, '#8FD3F4', 0.85);
    }
    if (matByName.mat_pump_globe_decal) {
      setDayEmissive(matByName.mat_pump_globe_decal, '#FFF6E5', 0.16);
      setNightEmissive(matByName.mat_pump_globe_decal, gHex, 1.15);
    }
  });

  // 1. Concrete Island Plinth & Base Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('pump_island_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbBandGeo = makeRoundedBox(L.plinthW + 0.014, 0.026, L.plinthD + 0.014, 0.034, 2, L.smoothVal);
  const curbBand = makeMesh('pump_curb_hazard_band', curbBandGeo, matHazard);
  curbBand.position.set(L.plinthOffsetX, 0.038, 0);
  animGroup.add(curbBand);
  curbBandGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW + 0.045, 0.048, L.lowerD + 0.045, 0.018, 2, 2.5));
  const kickPlate = markNamedPart(makeMesh('pump_kick_collar', kickGeo, matChrome));
  kickPlate.position.set(0, L.plinthH + 0.020, 0);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  // 2. Lower Cabinet Pedestal + Front/Rear Service Panels
  const lowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.038, {
    segments: 2, smoothness: L.smoothVal, taper: 0.96
  });
  const lowerMesh = markNamedPart(makeMesh('pump_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerMidY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const doorW = L.lowerW * 0.72;
  const doorH = L.lowerH * 0.66;
  const doorD = 0.032;
  const doorRecess = 0.016;
  for (const [tag, sgnZ, face] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
    const doorGeo = makeRecessedPanel(doorW, doorH, doorD, 0.032, doorRecess, 0.008, { upAxis: face });
    const doorMesh = markNamedPart(makeMesh(`pump_service_door_${tag}`, doorGeo, matTrim));
    doorMesh.position.set(0, L.lowerMidY + 0.01, sgnZ * (L.lowerD * 0.5 + doorD * 0.5 - 0.008));
    animGroup.add(doorMesh);
    doorGeo.dispose();

    const ventGeo = makeRoundedBox(doorW * 0.62, 0.012, 0.014, 0.004, 1, 2.4);
    for (let vi = 0; vi < 3; vi++) {
      const louver = makeMesh(`pump_vent_${tag}_${vi + 1}`, ventGeo, matChrome);
      louver.position.set(0, L.lowerMidY - doorH * 0.22 + vi * 0.032, sgnZ * (L.lowerD * 0.5 + 0.015));
      animGroup.add(louver);
    }
    ventGeo.dispose();
  }

  mountSurfaceDecal('pump_front_brand_badge', lowerMesh, matBrandBadge, [0.34, 0.12], {
    face: '+z',
    offsetUV: [0, L.lowerH * 0.14],
    surfaceOffset: 0.022,
    parent: animGroup
  });

  // Mid-belt Chrome Molding & Rivets
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW + 0.024, L.beltH, L.lowerD + 0.024, 0.018, 2, 2.4));
  const beltMesh = markNamedPart(makeMesh('pump_mid_chrome_belt', beltGeo, matChrome));
  beltMesh.position.set(0, L.beltY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pump_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.lowerW * 0.5 + 0.032), L.plinthH + 0.006, sz * (L.lowerD * 0.5 + 0.032));
      animGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  // 3. Upper Dispenser Head, Dual Meter Bays, Grade Buttons & Card Reader
  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.036, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  });
  const upperMesh = markNamedPart(makeMesh('pump_upper_head', upperGeo, matBody));
  upperMesh.position.set(0, L.upperMidY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const screenW = L.bezelW - 0.056;
  const screenH = L.bezelH - 0.056;
  const screenGeo = makeRoundedBox(screenW, screenH, 0.012, 0.004, 1, 2.4);
  const glassGeo = makeRoundedBox(screenW + 0.006, screenH + 0.006, 0.008, 0.003, 1, 2.4);

  for (const [tag, sgnZ, face] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
    const bayGeo = makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, 0.028, L.bezelRecess, 0.010, { upAxis: face });
    const bayMesh = markNamedPart(makeMesh(`pump_meter_bezel_${tag}`, bayGeo, matChrome));
    bayMesh.position.set(0, L.bezelY, sgnZ * (L.upperD * 0.5 + L.bezelD * 0.5 - 0.010));
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const screenMesh = makeMesh(`pump_meter_screen_${tag}`, screenGeo, matRubber, false);
    screenMesh.position.set(0, L.bezelY, sgnZ * (L.upperD * 0.5 + 0.014));
    animGroup.add(screenMesh);

    mountSurfaceDecal(`pump_meter_display_${tag}`, screenMesh, matMeterDecal, [screenW * 0.94, screenH * 0.94], {
      face,
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const glassMesh = makeMesh(`pump_meter_glass_${tag}`, glassGeo, matGlass, false);
    glassMesh.position.set(0, L.bezelY, sgnZ * (L.upperD * 0.5 + 0.034));
    animGroup.add(glassMesh);
  }
  screenGeo.dispose();
  glassGeo.dispose();

  // Front Fuel Grade Buttons & Asymmetric Card Reader
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW, 0.068, 0.064, 0.012, 1, 2.5));
  const ledgeMesh = markNamedPart(makeMesh('pump_control_ledge', ledgeGeo, matTrim));
  ledgeMesh.position.set(0, L.upperBotY + L.upperH * 0.20, L.upperD * 0.5 + 0.020);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.042, 0.024, 0.008, 1, 2.4));
  const btnMats = [matHazard, matBody, matGlow];
  for (let bi = 0; bi < 3; bi++) {
    const btn = makeMesh(`pump_grade_btn_${bi + 1}`, btnGeo, btnMats[bi]);
    btn.position.set(-0.12 + bi * 0.082, L.upperBotY + L.upperH * 0.20, L.upperD * 0.5 + 0.052);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.064, 0.036, 0.008, 1, 2.5));
  const readerMesh = markNamedPart(makeMesh('pump_card_reader', readerGeo, matRubber));
  readerMesh.position.set(0.155, L.upperBotY + L.upperH * 0.20, L.upperD * 0.5 + 0.048);
  animGroup.add(readerMesh);
  readerGeo.dispose();

  const readerLed = makeMesh('pump_reader_led', makeRoundedBox(0.052, 0.012, 0.010, 0.003, 1, 2.4), matGlow, false);
  readerLed.position.set(0.155, L.upperBotY + L.upperH * 0.20 + 0.018, L.upperD * 0.5 + 0.066);
  animGroup.add(readerLed);

  // 4. Top Cap & Optional Retro Illuminated Crown Globe
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.036, L.capH, L.upperD + 0.036, 0.022, 2, L.smoothVal));
  const capMesh = markNamedPart(makeMesh('pump_top_cap', capGeo, matChrome));
  capMesh.position.set(0, L.topCapY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  if (L.hasGlobeTopper) {
    const neckLathe = makeLatheProfile([
      [0, 0], [0.11, 0], [0.105, 0.028], [0.068, 0.065], [0.088, 0.095], [0, 0.095]
    ], lodSeg(18, 12));
    const neckMesh = markNamedPart(makeMesh('pump_globe_collar', neckLathe, matChrome));
    neckMesh.position.set(0, L.topCapY + L.capH - 0.010, 0);
    animGroup.add(neckMesh);
    neckLathe.dispose();

    const globeShellGeo = new THREE.CylinderGeometry(L.rGlobe, L.rGlobe, 0.11, lodSeg(24, 16));
    globeShellGeo.rotateX(Math.PI * 0.5);
    const globeRim = markNamedPart(makeMesh('pump_globe_housing', globeShellGeo, matBody));
    globeRim.position.set(0, L.globeCenterY, 0);
    animGroup.add(globeRim);
    globeShellGeo.dispose();

    const globeLensGeo = new THREE.CylinderGeometry(L.rGlobe * 0.86, L.rGlobe * 0.86, 0.132, lodSeg(22, 14));
    globeLensGeo.rotateX(Math.PI * 0.5);
    const globeLens = markNamedPart(makeMesh('pump_globe_lens', globeLensGeo, matGlow, false));
    globeLens.position.set(0, L.globeCenterY, 0);
    animGroup.add(globeLens);
    globeLensGeo.dispose();

    const globeRingGeo = new THREE.TorusGeometry(L.rGlobe * 0.90, 0.014, 8, lodSeg(24, 16));
    for (const [tag, sgnZ, face] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
      const rimRing = makeMesh(`pump_globe_rim_${tag}`, globeRingGeo, matChrome);
      rimRing.position.set(0, L.globeCenterY, sgnZ * 0.056);
      animGroup.add(rimRing);

      mountSurfaceDecal(`pump_globe_sign_${tag}`, globeLens, matGlobeDecal, [L.rGlobe * 1.56, L.rGlobe * 1.56], {
        face,
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
      });
    }
    globeRingGeo.dispose();
  } else {
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.72, 0.036, L.upperD * 0.64, 0.014, 1, 2.4));
    const finMesh = markNamedPart(makeMesh('pump_modern_crown_cap', finGeo, matBody));
    finMesh.position.set(0, L.topCapY + L.capH + 0.012, 0);
    animGroup.add(finMesh);
    finGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(0.028, 12, 8);
    for (const sx of [-1, 1]) {
      const ledDome = makeMesh(`pump_top_beacon_${sx > 0 ? 'l' : 'r'}`, domeGeo, matGlow, false);
      ledDome.position.set(sx * (L.upperW * 0.24), L.topCapY + L.capH + 0.034, 0);
      animGroup.add(ledDome);
    }
    domeGeo.dispose();
  }

  // 5. Recessed Side Nozzle Holster (+X), Articulated Nozzle Pivot & Dynamic Rubber Hose
  const holsterGeo = makeRecessedPanel(L.holsterXDepth, L.holsterH, L.holsterD, 0.022, L.holsterRecess, 0.008, { upAxis: '+x' });
  const holsterMesh = markNamedPart(makeMesh('pump_nozzle_holster', holsterGeo, matChrome));
  holsterMesh.position.set(L.upperW * 0.5 + L.holsterXDepth * 0.5 - 0.010, L.holsterY, 0);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const leverPos = [L.holsterFaceX + 0.016, L.holsterY, 0];
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverPos, {
    role: 'nozzle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-55, 0] },
    defaultOpenRatio: leverLift
  }));
  const liftAngleRad = -leverLift * 0.78;
  const nozzleOffset = makeOffsetGroup(leverPivot, 'nozzle_lift_offset', { rot: [0, 0, liftAngleRad] });

  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.145, 0.044, 0.014, 1, 2.4));
  const nozzleBody = markNamedPart(makeMesh('pump_nozzle_body', nozzleBodyGeo, matChrome));
  nozzleBody.position.set(0.034, -0.025, 0);
  nozzleOffset.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const nozzleGripGeo = makeRoundedBox(0.064, 0.088, 0.048, 0.012, 1, 2.4);
  const nozzleGrip = makeMesh('pump_nozzle_boot', nozzleGripGeo, matBody);
  nozzleGrip.position.set(0.038, -0.052, 0);
  nozzleOffset.add(nozzleGrip);
  nozzleGripGeo.dispose();

  const guardPts = [
    [0.054, 0.012, 0], [0.095, -0.005, 0], [0.098, -0.065, 0], [0.062, -0.098, 0]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.007, 10, 8);
  const triggerGuard = makeMesh('pump_nozzle_guard', guardGeo, matChrome);
  nozzleOffset.add(triggerGuard);
  guardGeo.dispose();

  const spoutPts = [
    [0.028, 0.035, 0], [0.024, 0.115, 0], [0.006, 0.185, 0], [-0.018, 0.232, 0]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.016, 0.014, 0.012, 0.011], 12, 10);
  const nozzleSpout = markNamedPart(makeMesh('pump_nozzle_spout', spoutGeo, matChrome));
  nozzleOffset.add(nozzleSpout);
  spoutGeo.dispose();

  const splashCollarGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.026, 0.014], [0.015, 0.026], [0, 0.026]
  ], 12);
  const splashCollar = makeMesh('pump_nozzle_collar', splashCollarGeo, matRubber);
  splashCollar.position.set(0.026, 0.056, 0);
  nozzleOffset.add(splashCollar);
  splashCollarGeo.dispose();

  // Brass Hose Swivel Fitting & Dynamic Curved Rubber Hose
  const swivelGeo = makeLatheProfile([
    [0, 0], [0.030, 0], [0.030, 0.032], [0.022, 0.054], [0, 0.054]
  ], 12);
  const swivelMesh = markNamedPart(makeMesh('pump_hose_swivel', swivelGeo, matBrass));
  swivelMesh.rotation.z = -Math.PI * 0.5;
  swivelMesh.position.set(L.upperW * 0.5 - 0.006, L.hoseOutletY, -0.095);
  animGroup.add(swivelMesh);
  swivelGeo.dispose();

  const localHoseEndX = 0.042;
  const localHoseEndY = -0.105;
  const cosR = Math.cos(liftAngleRad);
  const sinR = Math.sin(liftAngleRad);
  const hoseEndX = leverPos[0] + localHoseEndX * cosR - localHoseEndY * sinR;
  const hoseEndY = leverPos[1] + localHoseEndX * sinR + localHoseEndY * cosR;
  const hoseDipY = L.plinthH + 0.22;
  const hoseOutX = L.upperW * 0.5 + 0.042;

  const hosePts = [
    [hoseOutX, L.hoseOutletY, -0.095],
    [hoseOutX + 0.11, L.hoseOutletY - 0.08, -0.11],
    [hoseOutX + 0.17, L.lowerMidY + 0.18, -0.10],
    [hoseOutX + 0.18, hoseDipY, -0.05],
    [hoseOutX + 0.14, hoseDipY + 0.14, 0.01],
    [hoseEndX + 0.05, hoseEndY - 0.14, 0.01],
    [hoseEndX, hoseEndY, 0.0]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, lodSeg(26, 18), lodSeg(10, 8));
  const hoseMesh = markNamedPart(makeMesh('pump_fuel_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const retractorClamp = makeMesh('pump_hose_retractor', makeRoundedBox(0.044, 0.044, 0.044, 0.010, 1, 2.4), matBrass);
  retractorClamp.position.set(hoseOutX + 0.14, L.lowerMidY + 0.18, -0.10);
  animGroup.add(retractorClamp);

  const retractorStrut = makeStrutBetween(
    'pump_retractor_cable',
    [L.upperW * 0.5 - 0.008, L.upperBotY + L.upperH * 0.88, -0.095],
    [hoseOutX + 0.14, L.lowerMidY + 0.18, -0.10],
    0.006, matChrome, { embed: 0.012, parent: animGroup }
  );
  retractorStrut.name = 'pump_retractor_cable';

  // 6. Optional Side Service Rack & Safety Bollard (-X)
  if (L.hasSideRack) {
    const rackX = -L.lowerW * 0.5 - 0.16;
    const rackZ = -0.06;
    const rackH = 0.52;
    const rackW = 0.20;
    const rackD = 0.22;

    const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.016, 1, 2.4));
    const standMesh = markNamedPart(makeMesh('pump_side_oil_rack', standGeo, matTrim));
    standMesh.position.set(rackX, L.plinthH + rackH * 0.5 - 0.008, rackZ);
    animGroup.add(standMesh);
    standGeo.dispose();

    makeStrutBetween(
      'pump_rack_bridge_top',
      [-L.lowerW * 0.5 + 0.015, L.plinthH + rackH * 0.78, rackZ],
      [rackX + rackW * 0.5 - 0.012, L.plinthH + rackH * 0.78, rackZ],
      0.014, matChrome, { embed: 0.012, parent: animGroup }
    );

    const canGeo = makeLatheProfile([
      [0, 0], [L.rCan, 0], [L.rCan, 0.115], [L.rCan * 0.45, 0.138], [L.rCan * 0.36, 0.162], [0, 0.162]
    ], 14);
    const canMats = [matHazard, matBody];
    for (let ci = 0; ci < 2; ci++) {
      const can = makeMesh(`pump_oil_can_${ci + 1}`, canGeo, canMats[ci]);
      can.position.set(rackX, L.plinthH + rackH - 0.010, rackZ - 0.052 + ci * 0.104);
      animGroup.add(can);
    }
    canGeo.dispose();

    const bollardX = -L.lowerW * 0.5 - 0.20;
    const bollardZ = 0.20;
    const bollardGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.028],
      [L.rBollard, 0.036], [L.rBollard, 0.56], [L.rBollard * 0.85, 0.60],
      [L.rBollard * 0.45, 0.62], [0, 0.625]
    ], 16);
    const bollardMesh = markNamedPart(makeMesh('pump_safety_bollard', bollardGeo, matHazard));
    bollardMesh.position.set(bollardX, L.plinthH - 0.010, bollardZ);
    animGroup.add(bollardMesh);
    bollardGeo.dispose();

    const bollardStripeGeo = new THREE.CylinderGeometry(L.rBollard + 0.004, L.rBollard + 0.004, 0.065, 16);
    const bollardStripe = makeMesh('pump_bollard_stripe', bollardStripeGeo, matRubber);
    bollardStripe.position.set(bollardX, L.plinthH + 0.44, bollardZ);
    animGroup.add(bollardStripe);
    bollardStripeGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  const topStackY = L.hasGlobeTopper ? L.globeCenterY + L.rGlobe + 0.01 : L.topCapY + L.capH + 0.032;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup,
    L.hasSideRack ? [-L.lowerW * 0.5 - 0.16, L.plinthH + 0.52, -0.06] : [-L.lowerW * 0.5 - 0.06, L.plinthH + 0.01, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small', 'vfx_status'] }
  );
  addSocket('custom_fuel_spout', nozzleOffset, [-0.018, 0.232, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerMesh, upperMesh, capMesh], {
    name: 'col_pump_body',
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