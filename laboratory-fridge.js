// Asset: laboratory_fridge | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_fridge',
  name: 'Laboratory Fridge',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cold_storage', 'customizable_colorway'],
  sceneTags: ['laboratory', 'fridge', 'medical', 'hospital', 'clinic', 'science', 'cabinet', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown surface for lab timers, clipboards, or sample boxes',
    interior_socket: 'Center refrigerated shelf bay for reagent bottles or bio-sample pickups',
    slot_1: 'Slide-out bottom cryo-tray cavity for cold-chain sample containers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'bio_slate', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.35,
      max: 2.05,
      step: 0.10
    },
    shelfTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpecimens: {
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
      label: 'Clinical White Bio-Fridge',
      values: { colorway: 'clinical_white', accentColor: '', fridgeHeight: 1.75, shelfTiers: 3, hasSpecimens: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Lab Unit',
      values: { colorway: 'bio_slate', accentColor: '', fridgeHeight: 1.35, shelfTiers: 2, hasSpecimens: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Cryo-Cobalt Storage',
      values: { colorway: 'cryo_cobalt', accentColor: '', fridgeHeight: 2.05, shelfTiers: 4, hasSpecimens: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Bio-Monitor',
      values: { colorway: 'bio_slate', accentColor: '#00E5FF', fridgeHeight: 1.85, shelfTiers: 3, hasSpecimens: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Height Clean 4-Tier',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', fridgeHeight: 1.55, shelfTiers: 4, hasSpecimens: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'clinical_centrifuge',
    'laboratory_workbench',
    'biohazard_waste_bin',
    'medical_supply_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'bio_slate', 'cryo_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fridgeHeight = clamp(options.fridgeHeight, 1.35, 2.05, 1.75);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasSpecimens = options.hasSpecimens !== undefined ? Boolean(options.hasSpecimens) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, fridgeHeight, shelfTiers, hasSpecimens, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F7', trim: '#3A434F', interior: '#DCE6EE', steel: '#C2CDD8', led: '#00E5FF', sampleA: '#00C8E6', sampleB: '#FF9E2C', sampleC: '#3FB950' },
    bio_slate:      { shell: '#4B5563', trim: '#232830', interior: '#CFD9E2', steel: '#B4C0CC', led: '#3FB950', sampleA: '#3FB950', sampleB: '#FF3B6B', sampleC: '#2F6FD6' },
    cryo_cobalt:    { shell: '#2D5DA8', trim: '#243044', interior: '#D6E4F0', steel: '#C8D3DE', led: '#38BDF8', sampleA: '#38BDF8', sampleB: '#F59E0B', sampleC: '#A855F7' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.55;

  const cabW = 0.78;
  const cabD = 0.70;
  const cabH = fridgeHeight;
  const footH = 0.065;
  const plinthH = 0.165;
  const headerH = 0.185;
  const wallT = 0.064;
  const chamberBotY = footH + plinthH;
  const chamberH = cabH - footH - plinthH - headerH;
  const cavityW = cabW - wallT * 2;
  const cavityH = chamberH - wallT * 2;
  const cavityD = cabD - 0.088;
  const drawerW = cavityW - 0.036;
  const drawerH = 0.135;
  const drawerD = cavityD - 0.065;
  const drawerStroke = 0.28;
  const doorThick = 0.046;
  const doorStileW = 0.068;
  const shelfZoneBotY = chamberBotY + wallT + drawerH + 0.055;
  const shelfZoneTopY = chamberBotY + chamberH - wallT - 0.075;

  const L = strictLayout({
    cabW, cabD, cabH, footH, plinthH, headerH, wallT,
    chamberBotY, chamberH, cavityW, cavityH, cavityD,
    drawerW, drawerH, drawerD, drawerStroke,
    doorThick, doorStileW, shelfZoneBotY, shelfZoneTopY,
    shelfTiers, hasSpecimens
  });

  const matShell = makeMat('mat_fridge_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.05, microKind: 'panel_lines'
  });
  const matInterior = makeMat('mat_fridge_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.44, metalness: 0.04
  });
  const matTrim = makeMat('mat_fridge_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.10
  });
  const matRubber = makeMat('mat_fridge_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_fridge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_fridge_coil', 'metal_hardware', {
    color: '#343B44', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_fridge_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: '#A8DEF8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_fridge_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSampleA = makeMat('mat_sample_a', 'cloth_accent', {
    color: pal.sampleA, roughness: 0.16, metalness: 0.08,
    emissive: pal.sampleA, emissiveIntensity: nightMode ? 0.35 : 0.04,
    dayEmissive: pal.sampleA, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.sampleA, nightEmissiveIntensity: 0.35
  });
  const matSampleB = makeMat('mat_sample_b', 'cloth_accent', {
    color: pal.sampleB, roughness: 0.16, metalness: 0.08
  });
  const matSampleC = makeMat('mat_sample_c', 'cloth_accent', {
    color: pal.sampleC, roughness: 0.16, metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fridge_shell) matByName.mat_fridge_shell.color.set(p.shell);
    if (matByName.mat_fridge_interior) matByName.mat_fridge_interior.color.set(p.interior);
    if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
    if (matByName.mat_fridge_steel) matByName.mat_fridge_steel.color.set(p.steel);
    if (matByName.mat_sample_a) {
      matByName.mat_sample_a.color.set(p.sampleA);
      setDayEmissive(matByName.mat_sample_a, p.sampleA, 0.04);
      setNightEmissive(matByName.mat_sample_a, p.sampleA, 0.35);
    }
    if (matByName.mat_sample_b) matByName.mat_sample_b.color.set(p.sampleB);
    if (matByName.mat_sample_c) matByName.mat_sample_c.color.set(p.sampleC);
    if (matByName.mat_fridge_led) {
      matByName.mat_fridge_led.color.set(gHex);
      setDayEmissive(matByName.mat_fridge_led, gHex, 0.28);
      setNightEmissive(matByName.mat_fridge_led, gHex, 1.45);
    }
  });

  // 1. Leveling Caster Feet (4 corners, embedded into plinth)
  const rFootPad = 0.036;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootPad, 0], [rFootPad, 0.022], [0.024, 0.036], [0.024, L.footH + 0.015], [0, L.footH + 0.015]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0.036], [0.030, 0.036], [0.030, L.footH + 0.010], [0, L.footH + 0.010]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.085);
      const fz = sz * (L.cabD * 0.5 - 0.085);
      const foot = makeMesh(`fridge_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`fridge_foot_collar_${tag}`, footCollarGeo, matSteel);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Lower Compressor Plinth & Front Intake Louver Grille
  const plinthGeo = makeRecessedPanel(L.cabW - 0.012, L.plinthH, L.cabD - 0.012, 0.042, 0.036, 0.012, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('fridge_compressor_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.115, 0.012, 0.024, 0.004, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`fridge_plinth_louver_${i + 1}`, louverGeo, matDarkMetal);
    slat.position.set(0, L.footH + 0.044 + i * 0.026, (L.cabD - 0.012) * 0.5 - 0.014);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 3. Main Insulated Refrigerated Chamber (True Hollow Cavity via makeRecessedPanel)
  const chamberGeo = makeRecessedPanel(L.cabW, L.chamberH, L.cabD, L.wallT, L.cavityD, 0.020, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('fridge_chamber_body', chamberGeo, matShell));
  chamberMesh.position.set(0, L.chamberBotY + L.chamberH * 0.5, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Interior Cold-Plate Back Liner & Twin Vertical LED Cold-Light Strips
  const backPlateGeo = makeRoundedBox(L.cavityW - 0.016, L.cavityH - 0.020, 0.018, 0.006, 1, 2.6);
  const backPlate = makeMesh('fridge_evaporator_plate', backPlateGeo, matInterior);
  backPlate.position.set(0, L.chamberBotY + L.chamberH * 0.5, L.cabD * 0.5 - L.cavityD + 0.012);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.014, L.cavityH - 0.08, 0.012, 0.004, 1, 2.6);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`fridge_interior_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false);
    strip.position.set(sx * (L.cavityW * 0.5 - 0.014), L.chamberBotY + L.chamberH * 0.5, L.cabD * 0.5 - 0.055);
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  // 4. Upper Digital Control Header, Display Decal & Asymmetric Status Beacon
  const headerGeo = makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.020, 2, smooth);
  const headerMesh = markNamedPart(makeMesh('fridge_header_unit', headerGeo, matShell));
  headerMesh.position.set(0, L.chamberBotY + L.chamberH + L.headerH * 0.5 - 0.004, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const bezelGeo = makeRecessedPanel(L.cabW - 0.095, L.headerH - 0.055, 0.032, 0.014, 0.014, 0.006, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('fridge_control_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.chamberBotY + L.chamberH + L.headerH * 0.5 - 0.004, L.cabD * 0.5 + 0.004);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_fridge_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-20.0 C', 26, 86, 260);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BIO-SAFE LOCK', 26, 134, 240);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(320, 28, 162, 34);
    ctx2d.fillStyle = '#0D1720';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRYO LAB 4', 401, 53, 150);
    ctx2d.fillStyle = '#8FB8CC';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('RH 38%  OK', 401, 118, 154);
  }, {
    width: 512, height: 160, roughness: 0.16, metalness: 0.12, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('fridge_temp_display', bezelMesh, matDisplayDecal, [L.cabW - 0.145, L.headerH - 0.088], {
    face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.004, parent: animGroup
  });

  // Top-Down Detail: Top Vent Plate, Probe Port & Asymmetric Status Beacon
  const topCapGeo = makeRoundedBox(L.cabW - 0.09, 0.018, L.cabD - 0.09, 0.008, 1, 2.8);
  const topCap = makeMesh('fridge_top_service_plate', topCapGeo, matTrim);
  topCap.position.set(0, L.cabH + 0.004, -0.015);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const rBeacon = 0.028;
  const beaconBaseGeo = makeLatheProfile([[0, 0], [rBeacon + 0.008, 0], [rBeacon + 0.008, 0.020], [rBeacon, 0.024], [0, 0.024]], 12);
  const beaconDomeGeo = makeLatheProfile([[0, 0.022], [rBeacon, 0.022], [rBeacon * 0.92, 0.048], [rBeacon * 0.55, 0.064], [0, 0.068]], 12);
  const beaconBase = makeMesh('fridge_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(-L.cabW * 0.34, L.cabH - 0.002, L.cabD * 0.30);
  const beaconDome = markNamedPart(makeMesh('fridge_status_beacon', beaconDomeGeo, matLed, false));
  beaconDome.position.set(-L.cabW * 0.34, L.cabH - 0.002, L.cabD * 0.30);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();
  beaconDomeGeo.dispose();

  const probePortGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.022], [0.016, 0.028], [0, 0.028]], 10);
  const probePort = makeMesh('fridge_probe_port', probePortGeo, matBrass);
  probePort.position.set(L.cabW * 0.32, L.cabH - 0.002, -L.cabD * 0.24);
  animGroup.add(probePort);
  probePortGeo.dispose();

  // 5. Rear (-Z) Engineered Detail: Recessed Service Panel, Condenser Coils & Wall Bumpers
  const rearPanelGeo = makeRecessedPanel(L.cabW - 0.14, L.chamberH * 0.72, 0.028, 0.028, 0.014, 0.008, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('fridge_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.chamberBotY + L.chamberH * 0.52, -L.cabD * 0.5 - 0.006);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const coilPts = [];
  const coilRows = 5;
  const coilBotY = L.chamberBotY + L.chamberH * 0.24;
  const coilTopY = L.chamberBotY + L.chamberH * 0.80;
  const coilW = L.cabW * 0.30;
  for (let i = 0; i < coilRows; i++) {
    const yA = coilBotY + (i / coilRows) * (coilTopY - coilBotY);
    const yB = coilBotY + ((i + 0.5) / coilRows) * (coilTopY - coilBotY);
    const sgn = i % 2 === 0 ? -1 : 1;
    coilPts.push([sgn * coilW, yA, -L.cabD * 0.5 - 0.024]);
    coilPts.push([-sgn * coilW, yA, -L.cabD * 0.5 - 0.024]);
    coilPts.push([-sgn * coilW, yB, -L.cabD * 0.5 - 0.024]);
  }
  const rPipe = 0.009;
  const coilGeo = makeTaperedTube(coilPts, rPipe, 42, 8);
  const coilMesh = markNamedPart(makeMesh('fridge_condenser_coil', coilGeo, matDarkMetal));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const bumperGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.032], [0.018, 0.036], [0, 0.036]], 10);
  for (const sx of [-1, 1]) {
    for (const yPos of [L.chamberBotY + 0.14, L.cabH - 0.14]) {
      const bumper = makeMesh(`fridge_rear_bumper_${sx > 0 ? 'l' : 'r'}_${yPos > 1.0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.rotation.x = -Math.PI * 0.5;
      bumper.position.set(sx * (L.cabW * 0.5 - 0.075), yPos, -L.cabD * 0.5 + 0.006);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 6. Slide-Out Bottom Cryo-Drawer (prismatic_slide, slides safely only when door is open)
  const drawerSlideRatio = Math.max(0, (openAmount - 0.35) / 0.65);
  const drawerY = L.chamberBotY + L.wallT + L.drawerH * 0.5 + 0.012;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [0, drawerY, L.cabD * 0.5 - 0.036], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: drawerSlideRatio
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, drawerSlideRatio * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.006, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('fridge_cryo_drawer', drawerBoxGeo, matInterior));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.020, 0.022, 0.006, 1, 2.8));
  const drawerHandle = makeMesh('fridge_cryo_drawer_pull', drawerHandleGeo, matSteel);
  drawerHandle.position.set(0, 0.022, 0.008);
  drawerOff.add(drawerBox, drawerHandle);
  drawerBoxGeo.dispose();
  drawerHandleGeo.dispose();

  if (L.hasSpecimens) {
    const cryoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.078, 0.20, 0.010, 2, 2.6));
    const cryoBox = makeMesh('fridge_cryo_sample_box', cryoBoxGeo, matSampleA);
    cryoBox.position.set(-0.12, -0.012, -L.drawerD * 0.48);
    const cryoBox2 = makeMesh('fridge_cryo_sample_box_2', cryoBoxGeo, matSampleB);
    cryoBox2.position.set(0.14, -0.012, -L.drawerD * 0.52);
    cryoBox2.rotation.y = 0.08;
    drawerOff.add(cryoBox, cryoBox2);
    cryoBoxGeo.dispose();
  }

  // 7. Adjustable Interior Shelves & Laboratory Specimens
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cavityW - 0.024, 0.016, L.cavityD - 0.065, 0.005, 1, 2.8));
  const railGeo = makeRoundedBox(0.016, 0.016, L.cavityD - 0.08, 0.004, 1, 2.6);
  const rBottle = 0.036;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, 0.095], [rBottle * 0.45, 0.125], [rBottle * 0.45, 0.150], [0, 0.150]
  ], 12);
  const capGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.022], [0, 0.022]], 10);
  const rVial = 0.011;
  const vialGeo = makeLatheProfile([[0, 0], [rVial, 0], [rVial, 0.078], [0, 0.078]], 8);
  const rackGeo = makeRoundedBox(0.18, 0.042, 0.085, 0.006, 1, 2.8);

  const sampleMats = [matSampleA, matSampleB, matSampleC];
  let midShelfY = L.shelfZoneBotY;

  for (let t = 0; t < L.shelfTiers; t++) {
    const frac = L.shelfTiers === 1 ? 0.5 : t / (L.shelfTiers - 1);
    const sy = L.shelfZoneBotY + frac * (L.shelfZoneTopY - L.shelfZoneBotY);
    if (t === Math.floor(L.shelfTiers / 2)) midShelfY = sy;

    const shelf = markNamedPart(makeMesh(`fridge_shelf_${t + 1}`, shelfGeo, matSteel));
    shelf.position.set(0, sy, L.cabD * 0.5 - L.cavityD * 0.5 - 0.012);
    animGroup.add(shelf);

    for (const sx of [-1, 1]) {
      const rail = makeMesh(`fridge_shelf_rail_${t + 1}_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
      rail.position.set(sx * (L.cavityW * 0.5 - 0.010), sy - 0.010, L.cabD * 0.5 - L.cavityD * 0.5 - 0.012);
      animGroup.add(rail);
    }

    if (L.hasSpecimens) {
      const shelfTopY = sy + 0.008;
      const zMid = L.cabD * 0.5 - L.cavityD * 0.48;
      const rack = makeMesh(`fridge_vial_rack_${t + 1}`, rackGeo, matSteel);
      rack.position.set(-0.14 + (t % 2) * 0.05, shelfTopY + 0.021, zMid + 0.04);
      animGroup.add(rack);

      for (let v = 0; v < 4; v++) {
        const vx = rack.position.x - 0.06 + v * 0.04;
        const vial = makeMesh(`fridge_vial_${t + 1}_${v + 1}`, vialGeo, sampleMats[(t + v) % 3]);
        vial.position.set(vx, shelfTopY + 0.012, rack.position.z);
        animGroup.add(vial);
      }

      for (let b = 0; b < 2; b++) {
        const bx = 0.08 + b * 0.115 - (t % 2) * 0.03;
        const bz = zMid - 0.03 + b * 0.07;
        const bottle = makeMesh(`fridge_reagent_bottle_${t + 1}_${b + 1}`, bottleGeo, sampleMats[(t + b + 1) % 3]);
        bottle.position.set(bx, shelfTopY, bz);
        const cap = makeMesh(`fridge_reagent_cap_${t + 1}_${b + 1}`, capGeo, matTrim);
        cap.position.set(bx, shelfTopY + 0.146, bz);
        animGroup.add(bottle, cap);
      }
    }
  }
  shelfGeo.dispose();
  railGeo.dispose();
  bottleGeo.dispose();
  capGeo.dispose();
  vialGeo.dispose();
  rackGeo.dispose();

  // 8. Hinged Glass Observation Door (door_l_pivot at -X edge, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5 + 0.014, L.chamberBotY + L.chamberH * 0.5, L.cabD * 0.5 + 0.008], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.cabW - 0.024;
  const doorH = L.chamberH - 0.016;
  const doorCx = doorW * 0.5 - 0.002;
  const doorCz = L.doorThick * 0.5 + 0.004;
  const innerWinW = doorW - L.doorStileW * 2;
  const innerWinH = doorH - L.doorStileW * 2 - 0.04;

  // 4-Rail Open-Aperture Door Frame (zero Z-fighting, true transparent center)
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorStileW, doorH, L.doorThick, 0.010, 2, smooth));
  const stileL = markNamedPart(makeMesh('fridge_door_stile_hinge', stileGeo, matShell));
  stileL.position.set(L.doorStileW * 0.5 - 0.002, 0, doorCz);
  const stileR = markNamedPart(makeMesh('fridge_door_stile_latch', stileGeo, matShell));
  stileR.position.set(doorW - L.doorStileW * 0.5 - 0.002, 0, doorCz);
  doorOff.add(stileL, stileR);
  stileGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerWinW + 0.012, L.doorStileW, L.doorThick, 0.009, 2, smooth));
  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerWinW + 0.012, L.doorStileW + 0.04, L.doorThick, 0.009, 2, smooth));
  const topRail = makeMesh('fridge_door_rail_top', topRailGeo, matShell);
  topRail.position.set(doorCx, doorH * 0.5 - L.doorStileW * 0.5, doorCz);
  const botRail = makeMesh('fridge_door_rail_bot', botRailGeo, matShell);
  botRail.position.set(doorCx, -doorH * 0.5 + (L.doorStileW + 0.04) * 0.5, doorCz);
  doorOff.add(topRail, botRail);
  topRailGeo.dispose();
  botRailGeo.dispose();

  // Magnetic Rubber Gasket Seal on Inner Door Perimeter
  const gasketSideGeo = makeRoundedBox(0.018, doorH - 0.024, 0.012, 0.004, 1, 2.6);
  const gasketTopGeo = makeRoundedBox(doorW - 0.048, 0.018, 0.012, 0.004, 1, 2.6);
  const gL = makeMesh('fridge_gasket_hinge', gasketSideGeo, matRubber);
  gL.position.set(0.018, 0, 0.004);
  const gR = makeMesh('fridge_gasket_latch', gasketSideGeo, matRubber);
  gR.position.set(doorW - 0.022, 0, 0.004);
  const gT = makeMesh('fridge_gasket_top', gasketTopGeo, matRubber);
  gT.position.set(doorCx, doorH * 0.5 - 0.020, 0.004);
  const gB = makeMesh('fridge_gasket_bot', gasketTopGeo, matRubber);
  gB.position.set(doorCx, -doorH * 0.5 + 0.020, 0.004);
  doorOff.add(gL, gR, gT, gB);
  gasketSideGeo.dispose();
  gasketTopGeo.dispose();

  // Tempered Glass Observation Pane
  const glassGeo = makeRoundedBox(innerWinW + 0.010, innerWinH + 0.010, 0.012, 0.003, 1, 2.8);
  const glassPane = markNamedPart(makeMesh('fridge_door_glass', glassGeo, matGlass, false));
  glassPane.position.set(doorCx, 0.020, doorCz);
  doorOff.add(glassPane);
  glassGeo.dispose();

  // Chunky Brushed-Stainless Vertical Grab Handle & Key Lock Cylinder
  const handleX = doorW - L.doorStileW * 0.5 - 0.002;
  const handleZ = doorCz + L.doorThick * 0.5 + 0.042;
  const handleHalfH = Math.min(0.24, doorH * 0.22);
  makeStrutBetween('fridge_door_handle_bar', [handleX, -handleHalfH, handleZ], [handleX, handleHalfH, handleZ], 0.015, matSteel, { parent: doorOff, embed: 0.006 });
  makeStrutBetween('fridge_door_handle_top', [handleX, handleHalfH - 0.012, doorCz + L.doorThick * 0.3], [handleX, handleHalfH - 0.012, handleZ], 0.012, matSteel, { parent: doorOff, embed: 0.010 });
  makeStrutBetween('fridge_door_handle_bot', [handleX, -handleHalfH + 0.012, doorCz + L.doorThick * 0.3], [handleX, -handleHalfH + 0.012, handleZ], 0.012, matSteel, { parent: doorOff, embed: 0.010 });

  const lockGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.014], [0.012, 0.018], [0, 0.018]], 10);
  const lockMesh = makeMesh('fridge_door_keylock', lockGeo, matBrass);
  lockMesh.rotation.x = Math.PI * 0.5;
  lockMesh.position.set(handleX, handleHalfH + 0.085, doorCz + L.doorThick * 0.5 - 0.004);
  doorOff.add(lockMesh);
  lockGeo.dispose();

  // Lower Door Bio-Safety Spec Badge Decal
  const matBadgeDecal = makeCanvasDecal('mat_fridge_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COLD LAB +2/-20C', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('fridge_door_warning_badge', botRail, matBadgeDecal, [0.24, 0.056], {
    face: '+z', surfaceOffset: 0.0045, parent: doorOff
  });

  // Upper & Lower Heavy-Duty Barrel Hinges Bridging Cabinet to Door
  const hingeGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.068], [0, 0.068]], 10);
  for (const hy of [L.chamberBotY + 0.08, L.chamberBotY + L.chamberH - 0.15]) {
    const hinge = makeMesh(`fridge_hinge_${hy > 1.0 ? 'top' : 'bot'}`, hingeGeo, matSteel);
    hinge.position.set(-L.cabW * 0.5 + 0.014, hy, L.cabD * 0.5 + 0.008);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.cabH + 0.012, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, midShelfY + 0.010, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, 0.015, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_fridge_body',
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