// Asset: window_ac_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'window_ac_unit',
  name: 'Window AC Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'interactive_prop'],
  sceneTags: ['retro_tech', 'appliance', 'ac', 'air_conditioner', 'window', 'hvac', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top galvanized casing surface for stacking small props or potted plants',
    interior_socket: 'Pull-out washable filter bay inside the front return air intake',
    slot_1: 'Front cold air discharge vent for cool mist or airflow VFX',
    slot_2: 'Rear condenser exhaust shroud for warm air or heat shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_beige',
      options: ['retro_beige', 'arctic_white', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.84,
      step: 0.02
    },
    hasSideCurtains: {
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
      label: 'Retro Beige Window AC',
      values: { colorway: 'retro_beige', accentColor: '', unitWidth: 0.64, hasSideCurtains: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sleeper Unit',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.50, hasSideCurtains: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Duty Commercial AC',
      values: { colorway: 'industrial_slate', accentColor: '', unitWidth: 0.82, hasSideCurtains: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Turbo Cool',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', unitWidth: 0.68, hasSideCurtains: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Chassis Retrofit',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', unitWidth: 0.74, hasSideCurtains: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rooftop_hvac_condenser',
    'retro_box_fan',
    'wall_thermostat_panel',
    'apartment_fire_escape_balcony'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_beige', 'arctic_white', 'industrial_slate'], 'retro_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.50, 0.84, 0.64);
  const hasSideCurtains = options.hasSideCurtains !== undefined ? Boolean(options.hasSideCurtains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideCurtains, openAmount, nightMode, scale: scaleVal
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
    retro_beige:      { bezel: '#E4D8C1', chassis: '#B9B09E', trim: '#5E5950', metal: '#8A939E', copper: '#C47B46', curtain: '#D2C7B2', led: '#00E5FF', badge: '#C93B4B' },
    arctic_white:     { bezel: '#EEF3F7', chassis: '#CFD8E1', trim: '#4A5564', metal: '#A5B2C0', copper: '#C9834E', curtain: '#DCE3EA', led: '#3FB950', badge: '#2F6FD6' },
    industrial_slate: { bezel: '#58626E', chassis: '#3D444E', trim: '#282D34', metal: '#9AA5B1', copper: '#D48A4C', curtain: '#474F5A', led: '#FF9E2C', badge: '#E6B84C' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_beige;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.42 * S;
  const bodyD = 0.52 * S;
  const footH = 0.028 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bezelW = bodyW + 0.044 * S;
  const bezelH = bodyH + 0.036 * S;
  const bezelD = 0.072 * S;
  const bodyFrontZ = bodyD * 0.5;
  const bodyRearZ = -bodyD * 0.5;
  const bezelCenterZ = bodyFrontZ + bezelD * 0.5 - 0.012 * S;
  const bezelFrontZ = bezelCenterZ + bezelD * 0.5;
  const sashZ = bodyFrontZ - 0.042 * S;

  const ventAreaW = bezelW * 0.62;
  const ventCenterX = -bezelW * 0.14;
  const ctrlW = bezelW * 0.24;
  const ctrlCenterX = bezelW * 0.34;
  const outletY = bodyCenterY + bezelH * 0.23;
  const outletH = bezelH * 0.26;
  const intakeY = bodyCenterY - bezelH * 0.17;
  const intakeH = bezelH * 0.42;

  const curtainW = 0.17 * S;
  const curtainH = bodyH * 0.90;
  const rFan = Math.min(bodyW * 0.24, bodyH * 0.34);
  const rDial = 0.022 * S;
  const rBolt = 0.008 * S;
  const rPipe = 0.009 * S;
  const rCable = 0.008 * S;
  const filterSlideMax = 0.15 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY,
    bezelW, bezelH, bezelD, bodyFrontZ, bodyRearZ, bezelCenterZ, bezelFrontZ, sashZ,
    ventAreaW, ventCenterX, ctrlW, ctrlCenterX, outletY, outletH, intakeY, intakeH,
    curtainW, curtainH, rFan, rDial, rBolt, rPipe, rCable, filterSlideMax,
    hasSideCurtains
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.42);
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matBezel = makeMat('mat_ac_bezel', 'primary_surface', {
    color: pal.bezel, roughness: 0.44, metalness: 0.04, weathering: weatherVal, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_ac_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.62, metalness: 0.24, hdrMetalness: 0.52, weathering: weatherVal, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.12
  });
  const matRubber = makeMat('mat_ac_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCurtain = makeMat('mat_ac_curtain', 'cloth_accent', {
    color: pal.curtain, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFilterMesh = makeMat('mat_ac_filter_mesh', 'secondary_trim', {
    color: '#343B44', roughness: 0.82, metalness: 0.08, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#A7D8EA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3B4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('72°F', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#6CE5B1';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('COOL · ECO', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_ac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, 30);
    ctx2d.strokeStyle = '#2E3540';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BREEZE-MASTER 8000', w * 0.5, 22, w - 20);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('230V ~ 60Hz · R-32', w * 0.5, 62, w - 24);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SERIAL: OP3D-AC09', w * 0.5, 92, w - 24);
    ctx2d.fillStyle = '#D9822B';
    ctx2d.fillRect(16, 106, w - 32, 10);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_beige;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_bezel) matByName.mat_ac_bezel.color.set(p.bezel);
    if (matByName.mat_ac_chassis) matByName.mat_ac_chassis.color.set(p.chassis);
    if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
    if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
    if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
    if (matByName.mat_ac_curtain) matByName.mat_ac_curtain.color.set(p.curtain);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(gHex);
      setDayEmissive(matByName.mat_ac_led, gHex, 0.22);
      setNightEmissive(matByName.mat_ac_led, gHex, 1.45);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_ac_display_decal, gHex, 1.15);
    }
  });

  // --- Primary Massing: Outer Galvanized Chassis & Front Molded Bezel ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, { segments: 2, smoothness: smoothVal }));
  const chassisMesh = markNamedPart(makeMesh('ac_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bezelW, L.bezelH, L.bezelD, 0.030 * S, 0.022 * S, 0.012 * S, { face: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('ac_front_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(0, L.bodyCenterY + 0.008 * S, L.bezelCenterZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Top & Side Window Sash Mounting Flange
  const topFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const topFlange = markNamedPart(makeMesh('ac_top_sash_flange', topFlangeGeo, matMetal));
  topFlange.position.set(0, L.footH + L.bodyH + 0.012 * S, L.sashZ);
  animGroup.add(topFlange);
  topFlangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  for (const bx of [-L.bodyW * 0.36, 0, L.bodyW * 0.36]) {
    const bolt = makeMesh(`ac_flange_bolt_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, boltGeo, matCopper);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(bx, L.footH + L.bodyH + 0.014 * S, L.sashZ + 0.010 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Top Stiffening Ribs & Rear Top Exhaust Slot (Top-Down Polish)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (const [ri, rz] of [[1, 0.07], [2, -0.04], [3, -0.15]]) {
    const rib = makeMesh(`ac_top_rib_${ri}`, ribGeo, matChassis);
    rib.position.set(0, L.footH + L.bodyH + 0.004 * S, rz * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- Front Upper Cold Air Discharge Vent & Articulated Louver Pivot ---
  const outletFrameGeo = makeRecessedPanel(L.ventAreaW, L.outletH, 0.034 * S, 0.014 * S, 0.024 * S, 0.006 * S, { face: '+z' });
  const outletFrame = markNamedPart(makeMesh('ac_outlet_frame', outletFrameGeo, matTrim));
  outletFrame.position.set(L.ventCenterX, L.outletY, L.bezelFrontZ - 0.018 * S);
  animGroup.add(outletFrame);
  outletFrameGeo.dispose();

  const louverPivot = markNamedPart(mountPivotAtLocal(
    'louver_pivot', animGroup, [L.ventCenterX, L.outletY, L.bezelFrontZ - 0.012 * S], {
      role: 'vent_louver',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 15] },
      defaultOpenRatio: openAmount
    }
  ));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [-0.12 - openAmount * 0.42, 0, 0] });

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ventAreaW - 0.032 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.8));
  for (let vi = 0; vi < 4; vi++) {
    const vy = (vi - 1.5) * (L.outletH * 0.20);
    const vane = makeMesh(`ac_louver_vane_${vi + 1}`, vaneGeo, matBezel);
    vane.position.set(0, vy, 0.004 * S);
    louverOffset.add(vane);
  }
  vaneGeo.dispose();

  const vaneTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.outletH * 0.68, 0.018 * S, 0.004 * S, 1, 2.8));
  const vaneTab = makeMesh('ac_louver_tab', vaneTabGeo, matMetal);
  vaneTab.position.set(0, 0, 0.012 * S);
  louverOffset.add(vaneTab);
  vaneTabGeo.dispose();

  // --- Front Lower Return Intake & Prismatic Slide-Out Filter Drawer ---
  const intakeWellGeo = makeRecessedPanel(L.ventAreaW, L.intakeH, 0.036 * S, 0.016 * S, 0.026 * S, 0.006 * S, { face: '+z' });
  const intakeWell = markNamedPart(makeMesh('ac_intake_bay', intakeWellGeo, matTrim));
  intakeWell.position.set(L.ventCenterX, L.intakeY, L.bezelFrontZ - 0.018 * S);
  animGroup.add(intakeWell);
  intakeWellGeo.dispose();

  const filterPivot = markNamedPart(mountPivotAtLocal(
    'drawer_filter_pivot', animGroup, [L.ventCenterX, L.intakeY, L.bezelFrontZ - 0.010 * S], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.filterSlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const filterOffset = makeOffsetGroup(filterPivot, 'filter_slide_offset', { pos: [0, 0, openAmount * (L.filterSlideMax * 0.88)] });

  const filterFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.ventAreaW - 0.012 * S, L.intakeH - 0.012 * S, 0.020 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '+z' }
  ));
  const filterFrame = markNamedPart(makeMesh('ac_filter_grille_frame', filterFrameGeo, matBezel));
  filterFrame.position.set(0, 0, 0.004 * S);
  filterOffset.add(filterFrame);
  filterFrameGeo.dispose();

  const filterMeshGeo = makeRoundedBox(L.ventAreaW - 0.044 * S, L.intakeH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  const filterScreen = makeMesh('ac_filter_mesh_screen', filterMeshGeo, matFilterMesh);
  filterScreen.position.set(0, 0, -0.004 * S);
  filterOffset.add(filterScreen);
  filterMeshGeo.dispose();

  const slatGeo = makeRoundedBox(L.ventAreaW - 0.042 * S, 0.009 * S, 0.012 * S, 0.002 * S, 1, 2.8);
  for (let si = 0; si < 6; si++) {
    const sy = (si - 2.5) * ((L.intakeH - 0.056 * S) / 5.2);
    const slat = makeMesh(`ac_intake_slat_${si + 1}`, slatGeo, matBezel);
    slat.position.set(0, sy, 0.008 * S);
    slat.rotation.x = 0.22;
    filterOffset.add(slat);
  }
  slatGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const pullHandle = makeMesh('ac_filter_pull_handle', handleGeo, matMetal);
  pullHandle.position.set(0, L.intakeH * 0.36, 0.016 * S);
  filterOffset.add(pullHandle);
  handleGeo.dispose();

  // --- Right-Side Control Console: LED Display, Glass Lens, Rotary Dials & Buttons ---
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.bezelH * 0.78, 0.022 * S, 0.008 * S, 1, 2.6));
  const ctrlPlate = markNamedPart(makeMesh('ac_control_console', ctrlPlateGeo, matTrim));
  ctrlPlate.position.set(L.ctrlCenterX, L.bodyCenterY + 0.008 * S, L.bezelFrontZ - 0.012 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const dispBackGeo = makeRoundedBox(L.ctrlW * 0.80, L.bezelH * 0.21, 0.012 * S, 0.003 * S, 1, 2.8);
  const dispBack = makeMesh('ac_display_screen', dispBackGeo, matRubber);
  dispBack.position.set(L.ctrlCenterX, L.outletY + 0.006 * S, L.bezelFrontZ - 0.002 * S);
  animGroup.add(dispBack);
  dispBackGeo.dispose();

  mountSurfaceDecal('ac_display_decal', dispBack, matDisplayDecal, [L.ctrlW * 0.76, L.bezelH * 0.19], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const lensGeo = makeRoundedBox(L.ctrlW * 0.84, L.bezelH * 0.23, 0.006 * S, 0.003 * S, 1, 2.8);
  const lensMesh = makeMesh('ac_display_lens', lensGeo, matGlass, false);
  lensMesh.position.set(L.ctrlCenterX, L.outletY + 0.006 * S, L.bezelFrontZ + 0.012 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Power LED Indicator
  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('ac_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.ctrlCenterX + L.ctrlW * 0.28, L.outletY - L.bezelH * 0.14, L.bezelFrontZ + 0.004 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 2 Chunky Rotary Dials (Closed Watertight Lathe)
  const dialGeo = makeLatheProfile(
    [[0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.84, 0.022 * S], [0, 0.022 * S]],
    14
  );
  const dialRidgeGeo = makeRoundedBox(0.007 * S, L.rDial * 1.45, 0.008 * S, 0.002 * S, 1, 2.8);
  for (const [di, dy, rotZ] of [[1, L.bodyCenterY - 0.022 * S, 0.35], [2, L.bodyCenterY - 0.098 * S, -0.55]]) {
    const dial = markNamedPart(makeMesh(`ac_dial_${di}`, dialGeo, matMetal));
    dial.rotation.x = Math.PI / 2;
    dial.position.set(L.ctrlCenterX, dy, L.bezelFrontZ - 0.002 * S);
    animGroup.add(dial);

    const ridge = makeMesh(`ac_dial_ridge_${di}`, dialRidgeGeo, matBezel);
    ridge.position.set(L.ctrlCenterX, dy, L.bezelFrontZ + 0.020 * S);
    ridge.rotation.z = rotZ;
    animGroup.add(ridge);
  }
  dialGeo.dispose();
  dialRidgeGeo.dispose();

  // 3 Tactile Push-Buttons
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.20, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (let bi = 0; bi < 3; bi++) {
    const bx = L.ctrlCenterX + (bi - 1) * (L.ctrlW * 0.26);
    const btn = makeMesh(`ac_button_${bi + 1}`, btnGeo, bi === 0 ? matCopper : matBezel);
    btn.position.set(bx, L.intakeY - L.intakeH * 0.32, L.bezelFrontZ + 0.003 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // --- Side Louver Vents & Spec Rating Plate ---
  const sideLouverGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.16 * S, 0.002 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 5; li++) {
      const ly = L.bodyCenterY + (li - 2) * 0.048 * S;
      const sideSlat = makeMesh(`ac_side_vent_${sx > 0 ? 'l' : 'r'}_${li + 1}`, sideLouverGeo, matTrim);
      sideSlat.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), ly, -0.08 * S);
      animGroup.add(sideSlat);
    }
  }
  sideLouverGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.008 * S, 0.082 * S, 0.145 * S, 0.002 * S, 1, 2.8);
  const specPlate = markNamedPart(makeMesh('ac_spec_plate', specPlateGeo, matMetal));
  specPlate.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.11 * S, 0.08 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('ac_spec_plate_decal', specPlate, matSpecDecal, [0.132 * S, 0.072 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Optional Expandable Accordion Side Curtains (`hasSideCurtains`) ---
  if (L.hasSideCurtains) {
    const pleatPts = [];
    const pleatCount = 5;
    const stepX = L.curtainW / pleatCount;
    for (let pi = 0; pi <= pleatCount; pi++) {
      pleatPts.push([pi * stepX, (pi % 2 === 0 ? -0.012 : 0.012) * S]);
    }
    for (let pi = pleatCount; pi >= 0; pi--) {
      pleatPts.push([pi * stepX, ((pi % 2 === 0 ? -0.012 : 0.012) - 0.008) * S]);
    }
    const curtainGeo = makeBeveledExtrude(pleatPts, L.curtainH - 0.036 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 });
    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curtainW + 0.024 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.curtainH + 0.010 * S, 0.032 * S, 0.005 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const innerX = sx * (L.bodyW * 0.5 - 0.006 * S);
      const centerX = innerX + sx * (L.curtainW * 0.5);

      const curtain = markNamedPart(makeMesh(`ac_curtain_${sideTag}`, curtainGeo, matCurtain));
      curtain.position.set(sx > 0 ? innerX : innerX - L.curtainW, L.bodyCenterY, L.sashZ);
      animGroup.add(curtain);

      for (const [ryTag, ry] of [['top', L.bodyCenterY + L.curtainH * 0.5], ['bot', L.bodyCenterY - L.curtainH * 0.5]]) {
        const hRail = makeMesh(`ac_curtain_rail_${sideTag}_${ryTag}`, railHGeo, matMetal);
        hRail.position.set(centerX, ry, L.sashZ);
        animGroup.add(hRail);
      }
      const vRail = makeMesh(`ac_curtain_outer_rail_${sideTag}`, railVGeo, matMetal);
      vRail.position.set(innerX + sx * L.curtainW, L.bodyCenterY, L.sashZ);
      animGroup.add(vRail);
    }
    curtainGeo.dispose();
    railHGeo.dispose();
    railVGeo.dispose();
  }

  // --- Rear Outdoor Condenser Bay, Copper Manifold, Fan & Guard (-Z Polish) ---
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.88, L.bodyH * 0.84, 0.040 * S, 0.022 * S, 0.030 * S, 0.008 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('ac_rear_condenser_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.bodyCenterY, L.bodyRearZ + 0.014 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const coilFinGeo = makeRoundedBox(L.bodyW * 0.78, 0.006 * S, 0.016 * S, 0.001 * S, 1, 2.8);
  for (let fi = 0; fi < 7; fi++) {
    const fy = L.bodyCenterY + (fi - 3) * (L.bodyH * 0.10);
    const fin = makeMesh(`ac_condenser_fin_${fi + 1}`, coilFinGeo, matMetal);
    fin.position.set(0, fy, L.bodyRearZ + 0.004 * S);
    animGroup.add(fin);
  }
  coilFinGeo.dispose();

  // Copper Return U-Bend Manifold on Rear-Left
  const pipeGeo = new THREE.TorusGeometry(0.024 * S, L.rPipe, 8, 12, Math.PI);
  for (let pi = 0; pi < 3; pi++) {
    const py = L.bodyCenterY + (pi - 1) * 0.088 * S;
    const pipe = makeMesh(`ac_copper_ubend_${pi + 1}`, pipeGeo, matCopper);
    pipe.rotation.y = Math.PI / 2;
    pipe.rotation.z = -Math.PI / 2;
    pipe.position.set(-L.bodyW * 0.36, py, L.bodyRearZ + 0.002 * S);
    animGroup.add(pipe);
  }
  pipeGeo.dispose();

  // Spinning Rear Condenser Fan (Rotor Pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal(
    'rotor_pivot', animGroup, [L.bodyW * 0.08, L.bodyCenterY, L.bodyRearZ - 0.004 * S], {
      role: 'fan_rotor',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 240, spinAxis: 'z' }
    }
  ));

  const hubGeo = makeLatheProfile(
    [[0, -0.014 * S], [0.036 * S, -0.014 * S], [0.036 * S, 0.014 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]],
    12
  );
  const fanHub = makeMesh('ac_fan_hub', hubGeo, matTrim);
  fanHub.rotation.x = -Math.PI / 2;
  rotorPivot.add(fanHub);
  hubGeo.dispose();

  const bladeGeo = makeRoundedBox(L.rFan * 0.78, L.rFan * 0.34, 0.008 * S, 0.003 * S, 1, 2.8);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) / 2;
    const blade = makeMesh(`ac_fan_blade_${bi + 1}`, bladeGeo, matMetal);
    blade.position.set(Math.cos(ang) * (L.rFan * 0.46), Math.sin(ang) * (L.rFan * 0.46), 0);
    blade.rotation.z = ang;
    blade.rotation.x = 0.26;
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Rear Wire Fan Safety Grille
  const guardRingGeo = new THREE.TorusGeometry(L.rFan * 0.94, 0.006 * S, 8, 20);
  const guardRing = markNamedPart(makeMesh('ac_rear_guard_ring', guardRingGeo, matTrim));
  guardRing.position.set(L.bodyW * 0.08, L.bodyCenterY, L.bodyRearZ - 0.018 * S);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  const guardInnerGeo = new THREE.TorusGeometry(L.rFan * 0.52, 0.005 * S, 8, 16);
  const guardInner = makeMesh('ac_rear_guard_inner', guardInnerGeo, matTrim);
  guardInner.position.set(L.bodyW * 0.08, L.bodyCenterY, L.bodyRearZ - 0.020 * S);
  animGroup.add(guardInner);
  guardInnerGeo.dispose();

  for (const ang of [0, Math.PI / 2]) {
    const dx = Math.cos(ang) * L.rFan * 0.94;
    const dy = Math.sin(ang) * L.rFan * 0.94;
    makeStrutBetween(
      `ac_rear_guard_bar_${ang === 0 ? 'h' : 'v'}`,
      [L.bodyW * 0.08 - dx, L.bodyCenterY - dy, L.bodyRearZ - 0.018 * S],
      [L.bodyW * 0.08 + dx, L.bodyCenterY + dy, L.bodyRearZ - 0.018 * S],
      0.005 * S, matTrim, { embed: 0.008 * S, parent: animGroup }
    );
  }

  // Rear Brass Condensation Drain Spout
  const drainGeo = makeLatheProfile(
    [[0, 0], [0.013 * S, 0], [0.013 * S, 0.044 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]],
    10
  );
  const drainSpout = markNamedPart(makeMesh('ac_drain_spout', drainGeo, matCopper));
  drainSpout.rotation.x = -Math.PI / 2;
  drainSpout.position.set(L.bodyW * 0.36, L.footH + 0.032 * S, L.bodyRearZ + 0.006 * S);
  animGroup.add(drainSpout);
  drainGeo.dispose();

  // --- Base Rubber Vibration Feet & Under-Sill Support Rails ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ac_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
    makeStrutBetween(
      `ac_under_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.bodyW * 0.5 - 0.068 * S), L.footH * 0.65, L.bodyRearZ + 0.068 * S],
      [sx * (L.bodyW * 0.5 - 0.068 * S), L.footH * 0.65, L.bodyFrontZ - 0.068 * S],
      0.011 * S, matMetal, { embed: 0.014 * S, parent: animGroup }
    );
  }
  footGeo.dispose();

  // --- Asymmetric Hero Accent: Coiled Power Cord & Molded Plug (Right-Front Side) ---
  const cordPts = [
    [L.bodyW * 0.44, L.footH + 0.045 * S, L.bezelCenterZ - 0.024 * S],
    [L.bodyW * 0.5 + 0.032 * S, L.footH + 0.052 * S, L.bezelCenterZ - 0.030 * S],
    [L.bodyW * 0.5 + 0.046 * S, L.footH + 0.018 * S, L.bezelCenterZ - 0.085 * S],
    [L.bodyW * 0.5 + 0.022 * S, L.footH + 0.016 * S, L.bezelCenterZ - 0.145 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCable, 12, 8);
  const cordMesh = markNamedPart(makeMesh('ac_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.8));
  const plugMesh = makeMesh('ac_power_plug', plugGeo, matRubber);
  plugMesh.position.set(L.bodyW * 0.5 + 0.022 * S, L.footH + 0.018 * S, L.bezelCenterZ - 0.162 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.012 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', filterOffset, [0, 0, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.ventCenterX, L.outletY, L.bezelFrontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_2', animGroup, [L.bodyW * 0.08, L.bodyCenterY, L.bodyRearZ - 0.028 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ac_chassis',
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