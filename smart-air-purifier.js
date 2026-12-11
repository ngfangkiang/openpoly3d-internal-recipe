// Asset: smart_air_purifier | Pack: interior | OpenPoly3D V1.0 Recipe
// Floor-standing smart HEPA air purifier with sliding filter cartridge, spinning axial fan rotor, hinged top exhaust grille, and circular OLED AQI display.
// Knobs: colorway, accentColor, towerHeight, hasCarryHandle, openAmount, nightMode, scale.

export const meta = {
  id: 'smart_air_purifier',
  name: 'Smart Air Purifier',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'air_filtration', 'customizable_colorway'],
  sceneTags: ['air_purifier', 'appliance', 'smart_home', 'interior', 'hepa', 'modern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding HEPA filter bay for replacement cartridges or scent pods',
    top_stack: 'Top exhaust grille surface for lightweight desk accessories when closed',
    tabletop_center: 'Top center airflow outlet for clean-air status VFX or indicator icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_white',
      options: ['nordic_white', 'matte_obsidian', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.54,
      max: 0.78,
      step: 0.04
    },
    hasCarryHandle: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic White Purifier',
      values: { colorway: 'nordic_white', accentColor: '', towerHeight: 0.66, hasCarryHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Desktop Unit',
      values: { colorway: 'sage_ceramic', accentColor: '', towerHeight: 0.54, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Obsidian Open Service',
      values: { colorway: 'matte_obsidian', accentColor: '', towerHeight: 0.78, hasCarryHandle: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Sleep Mode Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', towerHeight: 0.66, hasCarryHandle: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sage Filter Maintenance',
      values: { colorway: 'sage_ceramic', accentColor: '#3FB950', towerHeight: 0.70, hasCarryHandle: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_humidifier',
    'minimalist_floor_lamp',
    'ceramic_potted_monstera',
    'nordic_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_white', 'matte_obsidian', 'sage_ceramic'], 'nordic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.54, 0.78, 0.66);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasCarryHandle, openAmount, nightMode, scale: S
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
    nordic_white:   { body: '#F2F4F7', trim: '#39404A', metal: '#C6D0DA', leather: '#A46D43', filter: '#DCEAE6', glow: '#00E5FF' },
    matte_obsidian: { body: '#2D323A', trim: '#1B1F25', metal: '#B8C4D0', leather: '#5A3A22', filter: '#C9D6DF', glow: '#3FB950' },
    sage_ceramic:   { body: '#CBD8CE', trim: '#38463F', metal: '#D4A24C', leather: '#8B5A32', filter: '#E8F0EC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.022 * S;
  const plinthH = 0.036 * S;
  const bodyW = 0.30 * S;
  const bodyD = 0.30 * S;
  const totalBodyH = towerHeight * S - footH - plinthH;
  const lowerH = totalBodyH * 0.54;
  const seamH = 0.016 * S;
  const upperH = totalBodyH - lowerH - seamH;
  const lowerCenterY = footH + plinthH + lowerH * 0.5;
  const seamCenterY = footH + plinthH + lowerH + seamH * 0.5;
  const upperCenterY = footH + plinthH + lowerH + seamH + upperH * 0.5;
  const topY = footH + plinthH + totalBodyH;
  const filterW = bodyW - 0.072 * S;
  const filterH = lowerH - 0.064 * S;
  const filterD = bodyD * 0.62;
  const filterStroke = 0.16 * S;
  const rDisplay = 0.068 * S;
  const rGrille = 0.112 * S;
  const rFan = 0.092 * S;
  const rFoot = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyD, totalBodyH, lowerH, seamH, upperH,
    lowerCenterY, seamCenterY, upperCenterY, topY,
    filterW, filterH, filterD, filterStroke,
    rDisplay, rGrille, rFan, rFoot, smooth
  });

  const matBody = makeMat('mat_purifier_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_purifier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06
  });
  const matRubber = makeMat('mat_purifier_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_purifier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_purifier_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matFilter = makeMat('mat_purifier_filter', 'cloth_accent', {
    color: pal.filter, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_purifier_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_purifier_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matAqiDecal = makeCanvasDecal('mat_purifier_aqi_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#11161D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#24303E';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, Math.PI * 0.75, Math.PI * 1.92);
    ctx2d.stroke();

    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PM2.5', cx, cy - 76, w * 0.52);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.fillText('012', cx, cy + 36, w * 0.62);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText('AQI GOOD', cx, cy + 108, w * 0.58);
  }, {
    width: 512, height: 512, clipCircle: true, transparent: true,
    roughness: 0.16, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matRearPlateDecal = makeCanvasDecal('mat_purifier_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8A98';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HEPA-H13 SMART SERIES', 28, 52, w - 56);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('CADR 420 m3/h  |  220-240V ~ 38W', 28, 86, w - 56);
    ctx2d.fillText('LASER PM SENSOR  |  AUTO / SLEEP', 28, 114, w - 56);
  }, { width: 512, height: 144, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_purifier_body) matByName.mat_purifier_body.color.set(p.body);
    if (matByName.mat_purifier_trim) matByName.mat_purifier_trim.color.set(p.trim);
    if (matByName.mat_purifier_metal) matByName.mat_purifier_metal.color.set(p.metal);
    if (matByName.mat_purifier_leather) matByName.mat_purifier_leather.color.set(p.leather);
    if (matByName.mat_purifier_filter) matByName.mat_purifier_filter.color.set(p.filter);
    if (matByName.mat_purifier_glow) {
      matByName.mat_purifier_glow.color.set(g);
      setDayEmissive(matByName.mat_purifier_glow, g, 0.32);
      setNightEmissive(matByName.mat_purifier_glow, g, 1.45);
    }
    if (matByName.mat_purifier_aqi_decal) {
      setDayEmissive(matByName.mat_purifier_aqi_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_purifier_aqi_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Rubber Feet & Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`purifier_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056 * S), 0, sz * (L.bodyD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'purifier_base_plinth',
    makeRoundedBox(L.bodyW - 0.026 * S, L.plinthH + 0.010 * S, L.bodyD - 0.026 * S, 0.036 * S, 2, L.smooth),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const baseAccentRing = makeMesh(
    'purifier_base_trim_ring',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, 0.012 * S, L.bodyD - 0.012 * S, 0.042 * S, 2, L.smooth)),
    matMetal
  );
  baseAccentRing.position.set(0, L.footH + L.plinthH - 0.002 * S, 0);
  animGroup.add(baseAccentRing);

  // 2. Lower Intake Chassis (Hollow Front Filter Bay)
  const lowerChassis = markNamedPart(makeMesh(
    'purifier_lower_chassis',
    makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.032 * S, L.bodyD * 0.68, 0.018 * S, { upAxis: '+z' }),
    matBody
  ));
  lowerChassis.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerChassis);

  // Side 360-style Intake Grille Bays (+X and -X)
  const sideBayGeoL = makeRecessedPanel(0.018 * S, L.lowerH - 0.052 * S, L.bodyD - 0.072 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
  const sideBayGeoR = makeRecessedPanel(0.018 * S, L.lowerH - 0.052 * S, L.bodyD - 0.072 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const sideSlatGeo = makeRoundedBox(0.012 * S, 0.012 * S, L.bodyD - 0.11 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bay = makeMesh(`purifier_intake_bay_${tag}`, sgn > 0 ? sideBayGeoL : sideBayGeoR, matTrim);
    bay.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.lowerCenterY, 0);
    animGroup.add(bay);

    for (let i = 0; i < 5; i++) {
      const sy = L.lowerCenterY - (L.lowerH * 0.30) + i * (L.lowerH * 0.15);
      const slat = makeMesh(`purifier_intake_slat_${tag}_${i + 1}`, sideSlatGeo, matBody);
      slat.position.set(sgn * (L.bodyW * 0.5 + 0.009 * S), sy, 0);
      animGroup.add(slat);
    }
  }
  sideBayGeoL.dispose(); sideBayGeoR.dispose(); sideSlatGeo.dispose();

  // Sliding HEPA Filter Cartridge (prismatic_slide)
  const drawerFilterPivot = markNamedPart(mountPivotAtLocal('drawer_filter_pivot', animGroup, [0, L.lowerCenterY, L.bodyD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.filterStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerFilterPivot, 'drawer_filter_offset', { pos: [0, 0, openAmount * L.filterStroke] });

  const hepaCore = markNamedPart(makeMesh(
    'purifier_hepa_core',
    makeRoundedBox(L.filterW - 0.014 * S, L.filterH - 0.024 * S, L.filterD, 0.014 * S, 2, 2.5),
    matFilter
  ));
  hepaCore.position.set(0, 0, -L.filterD * 0.5);
  drawerOff.add(hepaCore);

  const gasketGeo = makeRoundedBox(L.filterW, 0.018 * S, L.filterD + 0.008 * S, 0.008 * S, 1, 2.5);
  const gasketTop = makeMesh('purifier_hepa_gasket_top', gasketGeo, matRubber);
  gasketTop.position.set(0, L.filterH * 0.5 - 0.009 * S, -L.filterD * 0.5);
  const gasketBot = makeMesh('purifier_hepa_gasket_bot', gasketGeo, matRubber);
  gasketBot.position.set(0, -L.filterH * 0.5 + 0.009 * S, -L.filterD * 0.5);
  drawerOff.add(gasketTop, gasketBot);
  gasketGeo.dispose();

  const pleatGeo = makeRoundedBox(0.009 * S, L.filterH - 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let p = 0; p < 7; p++) {
    const px = -L.filterW * 0.36 + p * (L.filterW * 0.12);
    const pleat = makeMesh(`purifier_hepa_pleat_${p + 1}`, pleatGeo, matFilter);
    pleat.position.set(px, 0, -0.002 * S);
    drawerOff.add(pleat);
  }
  pleatGeo.dispose();

  const frontGrilleDoor = markNamedPart(makeMesh(
    'purifier_filter_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.filterW + 0.016 * S, L.filterH + 0.014 * S, 0.018 * S, 0.008 * S, 2, L.smooth)),
    matBody
  ));
  frontGrilleDoor.position.set(0, 0, 0.014 * S);
  drawerOff.add(frontGrilleDoor);

  const frontVentSlatGeo = makeRoundedBox(L.filterW - 0.036 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let v = 0; v < 5; v++) {
    const vy = -L.filterH * 0.32 + v * (L.filterH * 0.16);
    const vSlat = makeMesh(`purifier_front_vent_${v + 1}`, frontVentSlatGeo, matTrim);
    vSlat.position.set(0, vy, 0.022 * S);
    drawerOff.add(vSlat);
  }
  frontVentSlatGeo.dispose();

  const pullTab = makeMesh(
    'purifier_filter_pull_tab',
    bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
    matMetal
  );
  pullTab.position.set(0, L.filterH * 0.42, 0.026 * S);
  drawerOff.add(pullTab);

  // 3. Midline Waist Groove & Metallic Trim Band
  const midSeam = makeMesh(
    'purifier_mid_seam',
    makeRoundedBox(L.bodyW - 0.018 * S, L.seamH + 0.014 * S, L.bodyD - 0.018 * S, 0.036 * S, 2, L.smooth),
    matTrim
  );
  midSeam.position.set(0, L.seamCenterY, 0);
  const midTrimBand = makeMesh(
    'purifier_mid_trim_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.006 * S, 0.008 * S, L.bodyD + 0.006 * S, 0.044 * S, 2, L.smooth)),
    matMetal
  );
  midTrimBand.position.set(0, L.seamCenterY, 0);
  animGroup.add(midSeam, midTrimBand);

  // 4. Upper Blower Chassis & Circular OLED AQI Display
  const upperBody = markNamedPart(makeMesh(
    'purifier_upper_body',
    makeRoundedBox(L.bodyW, L.upperH, L.bodyD, 0.046 * S, 2, L.smooth, 0.96),
    matBody
  ));
  upperBody.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperBody);

  const displayY = L.upperCenterY + L.upperH * 0.06;
  const displayZ = L.bodyD * 0.5 - 0.004 * S;

  const bezelGeo = makeLatheProfile([
    [L.rDisplay * 0.88, 0], [L.rDisplay * 1.08, 0],
    [L.rDisplay * 1.08, 0.014 * S], [L.rDisplay * 0.96, 0.022 * S],
    [L.rDisplay * 0.88, 0.018 * S], [L.rDisplay * 0.88, 0]
  ], 24);
  const displayBezel = markNamedPart(makeMesh('purifier_display_bezel', bakeConvexEdgeHighlight(bezelGeo), matMetal));
  displayBezel.rotation.x = Math.PI * 0.5;
  displayBezel.position.set(0, displayY, displayZ);
  animGroup.add(displayBezel);
  bezelGeo.dispose();

  const displayBackGeo = new THREE.CylinderGeometry(L.rDisplay * 0.92, L.rDisplay * 0.92, 0.014 * S, 24);
  const displayBack = makeMesh('purifier_display_backing', displayBackGeo, matTrim);
  displayBack.rotation.x = Math.PI * 0.5;
  displayBack.position.set(0, displayY, displayZ + 0.004 * S);
  animGroup.add(displayBack);
  displayBackGeo.dispose();

  mountSurfaceDecal('purifier_aqi_decal', displayBack, matAqiDecal, [L.rDisplay * 1.66, L.rDisplay * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const aqiRing = markNamedPart(makeMesh(
    'purifier_aqi_glow_ring',
    new THREE.TorusGeometry(L.rDisplay * 0.95, 0.0055 * S, 8, 28),
    matGlow,
    false
  ));
  aqiRing.position.set(0, displayY, displayZ + 0.017 * S);
  animGroup.add(aqiRing);

  const displayGlassGeo = new THREE.CylinderGeometry(L.rDisplay * 0.91, L.rDisplay * 0.91, 0.004 * S, 24);
  const displayGlass = makeMesh('purifier_display_glass', displayGlassGeo, matGlass, false);
  displayGlass.rotation.x = Math.PI * 0.5;
  displayGlass.position.set(0, displayY, displayZ + 0.019 * S);
  animGroup.add(displayGlass);
  displayGlassGeo.dispose();

  // 5. Rear Laser Sensor Bay, Spec Plate & Power Inlet (-Z Back 3/4 Polish)
  const rearSensorBay = markNamedPart(makeMesh(
    'purifier_rear_sensor_bay',
    makeRecessedPanel(0.11 * S, 0.068 * S, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearSensorBay.position.set(0, L.upperCenterY + L.upperH * 0.14, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearSensorBay);

  const sensorLens = makeMesh('purifier_sensor_lens', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.010 * S, 12), matGlass, false);
  sensorLens.rotation.x = Math.PI * 0.5;
  sensorLens.position.set(-0.022 * S, L.upperCenterY + L.upperH * 0.14, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(sensorLens);

  const rearLabelHost = makeMesh('purifier_rear_plate', makeRoundedBox(0.15 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
  mountOnBounds(rearLabelHost, upperBody, '-z', 0.002 * S, [0, -L.upperH * 0.24, 0], animGroup);
  mountSurfaceDecal('purifier_rear_spec_decal', rearLabelHost, matRearPlateDecal, [0.138 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const powerInlet = makeMesh('purifier_power_inlet', makeRoundedBox(0.056 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.5), matRubber);
  powerInlet.position.set(0, L.footH + L.plinthH + 0.046 * S, -L.bodyD * 0.5 - 0.002 * S);
  const powerBoot = makeMesh('purifier_power_boot', new THREE.CylinderGeometry(0.010 * S, 0.013 * S, 0.028 * S, 10), matRubber);
  powerBoot.rotation.x = Math.PI * 0.5;
  powerBoot.position.set(0, L.footH + L.plinthH + 0.046 * S, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(powerInlet, powerBoot);

  // 6. Top Exhaust Well, Spinning Fan Rotor & Hinged Exhaust Grille
  const shroudGeo = makeLatheProfile([
    [L.rGrille * 0.88, -0.026 * S], [L.rGrille * 1.06, -0.026 * S],
    [L.rGrille * 1.06, 0.012 * S], [L.rGrille * 0.96, 0.018 * S],
    [L.rGrille * 0.88, 0.008 * S], [L.rGrille * 0.88, -0.026 * S]
  ], 24);
  const exhaustShroud = markNamedPart(makeMesh('purifier_exhaust_shroud', shroudGeo, matTrim));
  exhaustShroud.position.set(0, L.topY - 0.004 * S, -0.008 * S);
  animGroup.add(exhaustShroud);
  shroudGeo.dispose();

  const fanWellFloor = makeMesh('purifier_fan_well', new THREE.CylinderGeometry(L.rGrille * 0.90, L.rGrille * 0.84, 0.014 * S, 20), matTrim);
  fanWellFloor.position.set(0, L.topY - 0.028 * S, -0.008 * S);
  animGroup.add(fanWellFloor);

  const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [0, L.topY - 0.014 * S, -0.008 * S], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 90, spinAxis: 'y' }
  }));

  const fanHub = makeMesh('purifier_fan_hub', makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]
  ], 14), matMetal);
  fanPivot.add(fanHub);

  const bladeGeo = makeRoundedBox(0.026 * S, 0.005 * S, L.rFan * 0.78, 0.002 * S, 1, 2.5);
  for (let b = 0; b < 7; b++) {
    const ang = (b / 7) * Math.PI * 2;
    const bladeHolder = new THREE.Group();
    bladeHolder.rotation.y = ang;
    const blade = makeMesh(`purifier_fan_blade_${b + 1}`, bladeGeo, matTrim);
    blade.position.set(0, 0.008 * S, L.rFan * 0.52);
    blade.rotation.z = 0.34;
    bladeHolder.add(blade);
    fanPivot.add(bladeHolder);
  }
  bladeGeo.dispose();

  // Hinged Top Protective Grille (lid_pivot at rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY + 0.012 * S, -0.008 * S - L.rGrille], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount * 0.55
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const grilleOuter = markNamedPart(makeMesh('purifier_grille_outer', new THREE.TorusGeometry(L.rGrille * 0.98, 0.007 * S, 8, 28), matMetal));
  grilleOuter.rotation.x = Math.PI * 0.5;
  grilleOuter.position.set(0, 0.004 * S, L.rGrille);
  lidOffset.add(grilleOuter);

  for (const [rIdx, frac] of [[1, 0.72], [2, 0.46]]) {
    const ring = makeMesh(`purifier_grille_ring_${rIdx}`, new THREE.TorusGeometry(L.rGrille * frac, 0.004 * S, 6, 24), matTrim);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, 0.005 * S, L.rGrille);
    lidOffset.add(ring);
  }

  const barGeo = makeRoundedBox(L.rGrille * 1.92, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let k = 0; k < 3; k++) {
    const bar = makeMesh(`purifier_grille_bar_${k + 1}`, barGeo, matTrim);
    bar.position.set(0, 0.005 * S, L.rGrille);
    bar.rotation.y = (k / 3) * Math.PI;
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const grilleCap = makeMesh('purifier_grille_center_cap', new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.010 * S, 16), matMetal);
  grilleCap.position.set(0, 0.006 * S, L.rGrille);
  lidOffset.add(grilleCap);

  // Top Front Capacitive Touch Buttons & Status LED
  const touchBtnGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.005 * S, 12);
  for (const [bIdx, bx] of [[1, -0.042 * S], [2, 0], [3, 0.042 * S]]) {
    const btn = makeMesh(`purifier_touch_btn_${bIdx}`, touchBtnGeo, bIdx === 2 ? matMetal : matTrim);
    btn.position.set(bx, L.topY + 0.002 * S, L.bodyD * 0.5 - 0.030 * S);
    animGroup.add(btn);
  }
  touchBtnGeo.dispose();

  const powerLed = makeMesh('purifier_power_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
  powerLed.position.set(0, L.topY + 0.005 * S, L.bodyD * 0.5 - 0.030 * S);
  animGroup.add(powerLed);

  // 7. Optional Structure Knob: Arched Leather/Metal Carry Handle + Magnetic Remote Dock
  if (hasCarryHandle) {
    const mountY = L.topY - 0.045 * S;
    const mountX = L.bodyW * 0.5 - 0.002 * S;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const lug = makeMesh(`purifier_handle_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
      lug.position.set(sgn * mountX, mountY, -0.008 * S);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const handlePts = [
      [-mountX, mountY + 0.006 * S, -0.008 * S],
      [-mountX - 0.022 * S, L.topY + 0.055 * S, -0.008 * S],
      [-mountX * 0.55, L.topY + 0.098 * S, -0.008 * S],
      [0, L.topY + 0.108 * S, -0.008 * S],
      [mountX * 0.55, L.topY + 0.098 * S, -0.008 * S],
      [mountX + 0.022 * S, L.topY + 0.055 * S, -0.008 * S],
      [mountX, mountY + 0.006 * S, -0.008 * S]
    ];
    const handleStrap = markNamedPart(makeMesh(
      'purifier_carry_handle',
      makeTaperedTube(handlePts, 0.012 * S, 24, 10, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
      matLeather
    ));
    animGroup.add(handleStrap);

    // Subtle Hero Asymmetry: Magnetic Remote Dock on +X Upper Shoulder
    const dockCradle = makeMesh('purifier_remote_dock', makeRoundedBox(0.016 * S, 0.088 * S, 0.042 * S, 0.005 * S, 1, 2.5), matTrim);
    dockCradle.position.set(L.bodyW * 0.5 + 0.004 * S, L.upperCenterY - 0.012 * S, 0.036 * S);
    const remoteBody = markNamedPart(makeMesh('purifier_magnetic_remote', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.078 * S, 0.032 * S, 0.004 * S, 1, 2.5)), matMetal));
    remoteBody.position.set(L.bodyW * 0.5 + 0.013 * S, L.upperCenterY - 0.008 * S, 0.036 * S);
    const remoteBtn = makeMesh('purifier_remote_btn', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 10), matGlow, false);
    remoteBtn.rotation.z = Math.PI * 0.5;
    remoteBtn.position.set(L.bodyW * 0.5 + 0.019 * S, L.upperCenterY + 0.014 * S, 0.036 * S);
    animGroup.add(dockCradle, remoteBody, remoteBtn);
    makeStrutBetween('purifier_dock_pin', [L.bodyW * 0.46, L.upperCenterY - 0.012 * S, 0.036 * S], [L.bodyW * 0.5 + 0.008 * S, L.upperCenterY - 0.012 * S, 0.036 * S], 0.006 * S, matTrim, { parent: animGroup });
  }

  // 8. Sockets & Collider
  addSocket('interior_socket', drawerOff, [0, 0, -L.filterD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.014 * S, L.rGrille], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.topY + 0.018 * S, -0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_purifier_body',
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