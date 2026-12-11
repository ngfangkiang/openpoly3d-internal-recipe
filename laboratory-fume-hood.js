// Asset: laboratory_fume_hood | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_fume_hood',
  name: 'Laboratory Fume Hood',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'workstation_desk',
    'openable_sash',
    'openable_cabinet',
    'lab_containment',
    'customizable_colorway'
  ],
  sceneTags: ['laboratory', 'fume_hood', 'chemistry', 'science', 'clinical', 'workstation', 'furniture', 'medical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the chemical-resistant epoxy work surface inside the fume hood chamber',
    interior_socket: 'Inside the vented lower chemical storage cabinet for reagent bottles or acid trays',
    slot_1: 'Left interior chamber zone for glassware, stirrers, or analytical instruments',
    slot_2: 'Right interior chamber zone for beakers, racks, or sample trays',
    top_stack: 'Top exhaust plenum flange for overhead ducting or HEPA filter modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'research_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.66,
      step: 0.08
    },
    hasLabApparatus: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Fume Hood',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.36, hasLabApparatus: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Hood',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.10, hasLabApparatus: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Open Research Hood',
      values: { colorway: 'research_slate', accentColor: '', widthSpan: 1.66, hasLabApparatus: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Bio-Lab',
      values: { colorway: 'research_slate', accentColor: '#00E5FF', widthSpan: 1.44, hasLabApparatus: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Containment Unit',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', widthSpan: 1.50, hasLabApparatus: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge',
    'chemical_reagent_cabinet',
    'laboratory_work_bench',
    'biosafety_eyewash_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'research_slate', 'hazard_amber'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.10, 1.66, 1.36);
  const hasLabApparatus = options.hasLabApparatus !== undefined ? Boolean(options.hasLabApparatus) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasLabApparatus, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white: { body: '#E8EEF2', panel: '#D0DCE5', counter: '#2C323B', steel: '#B8C4D0', trim: '#3D4652', glow: '#00E5FF', liquid: '#2FE6A6' },
    research_slate: { body: '#4A5564', panel: '#38424F', counter: '#22262E', steel: '#C2CDD8', trim: '#282E38', glow: '#38BDF8', liquid: '#A855F7' },
    hazard_amber:   { body: '#D9A438', panel: '#C28D27', counter: '#292E36', steel: '#AEB9C4', trim: '#333840', glow: '#FF9E2C', liquid: '#FF5A5F' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const hoodW = widthSpan * S;
  const hoodD = 0.82 * S;
  const kickH = 0.09 * S;
  const baseH = 0.70 * S;
  const counterThick = 0.05 * S;
  const workSurfaceY = kickH + baseH + counterThick;
  const chamberH = 0.80 * S;
  const chamberTopY = workSurfaceY + chamberH;
  const headerH = 0.26 * S;
  const hoodTopY = chamberTopY + headerH;
  const sideWallT = 0.09 * S;
  const backWallT = 0.09 * S;
  const chamberInnerW = hoodW - sideWallT * 2;
  const chamberInnerD = hoodD - backWallT;
  const sashH = 0.54 * S;
  const sashStroke = 0.40 * S;
  const doorGap = 0.012 * S;
  const doorW = (hoodW - 0.072 * S - doorGap) * 0.5;
  const doorH = baseH - 0.056 * S;

  const L = strictLayout({
    S, hoodW, hoodD, kickH, baseH, counterThick, workSurfaceY,
    chamberH, chamberTopY, headerH, hoodTopY, sideWallT, backWallT,
    chamberInnerW, chamberInnerD, sashH, sashStroke, doorGap, doorW, doorH,
    hasLabApparatus
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matPanel = makeMat('mat_hood_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
  });
  const matCounter = makeMat('mat_hood_counter', 'stone_mineral', {
    color: pal.counter, roughness: 0.82, metalness: 0.04, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hood_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_hood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#A8E1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hood_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.12, metalness: 0.08,
    emissive: liquidHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.20,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matValveBlue = makeMat('mat_valve_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.36, metalness: 0.06 });
  const matValveYellow = makeMat('mat_valve_yellow', 'cloth_accent', { color: '#EAB308', roughness: 0.36, metalness: 0.06 });
  const matValveRed = makeMat('mat_valve_red', 'cloth_accent', { color: '#DC2626', roughness: 0.36, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_hood_body) matByName.mat_hood_body.color.set(p.body);
    if (matByName.mat_hood_panel) matByName.mat_hood_panel.color.set(p.panel);
    if (matByName.mat_hood_counter) matByName.mat_hood_counter.color.set(p.counter);
    if (matByName.mat_hood_steel) matByName.mat_hood_steel.color.set(p.steel);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_glow) {
      matByName.mat_hood_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hood_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_hood_glow, gHex, 1.55);
    }
    if (matByName.mat_lab_liquid) {
      matByName.mat_lab_liquid.color.set(lHex);
      setDayEmissive(matByName.mat_lab_liquid, lHex, 0.20);
      setNightEmissive(matByName.mat_lab_liquid, lHex, 1.25);
    }
  });

  // 1. Base Toe-Kick Plinth & Recessed Chemical Storage Cabinet
  const plinthMesh = markNamedPart(makeMesh(
    'hood_toe_plinth',
    makeRoundedBox(L.hoodW - 0.04 * S, L.kickH, L.hoodD - 0.06 * S, 0.010 * S, 2, smoothVal),
    matTrim
  ));
  plinthMesh.position.set(0, L.kickH * 0.5, -0.015 * S);
  animGroup.add(plinthMesh);

  const baseCabinet = markNamedPart(makeMesh(
    'hood_base_cabinet',
    makeRecessedPanel(L.hoodW, L.baseH, L.hoodD, 0.046 * S, L.hoodD * 0.68, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  baseCabinet.position.set(0, L.kickH + L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);

  const innerShelf = makeMesh(
    'hood_cabinet_shelf',
    makeRoundedBox(L.hoodW - 0.11 * S, 0.022 * S, L.hoodD * 0.58, 0.005 * S, 1, 2.6),
    matSteel
  );
  innerShelf.position.set(0, L.kickH + L.baseH * 0.48, -0.02 * S);
  animGroup.add(innerShelf);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.050 * S, 0.13 * S], [0.024 * S, 0.175 * S],
    [0.024 * S, 0.205 * S], [0.028 * S, 0.208 * S], [0.028 * S, 0.228 * S], [0, 0.228 * S]
  ], 12);
  for (const [bi, bx, by, bz, bMat] of [
    [1, -L.hoodW * 0.22, L.kickH + 0.048 * S, 0.04 * S, matValveBlue],
    [2, -L.hoodW * 0.08, L.kickH + 0.048 * S, 0.02 * S, matValveYellow],
    [3, -L.hoodW * 0.18, L.kickH + L.baseH * 0.48 + 0.011 * S, 0.02 * S, matSteel]
  ]) {
    const jug = makeMesh(`hood_storage_bottle_${bi}`, bottleGeo, bMat);
    jug.position.set(bx, by, bz);
    animGroup.add(jug);
  }
  bottleGeo.dispose();

  // Articulated Lower Cabinet Doors (Hinged Outward on +Z)
  const doorOpenRad = Math.max(0, openAmount - 0.35) * 1.15;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hoodW * 0.5 - 0.032 * S, L.kickH + L.baseH * 0.5, L.hoodD * 0.5 + 0.008 * S], {
    role: 'cabinet_door_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 105] }, defaultOpenRatio: 0
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hoodW * 0.5 + 0.032 * S, L.kickH + L.baseH * 0.5, L.hoodD * 0.5 + 0.008 * S], {
    role: 'cabinet_door_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-105, 0] }, defaultOpenRatio: doorOpenRad / 1.83
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -doorOpenRad, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.008 * S, 2, smoothVal));
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.16 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const doorLouverGeo = makeRoundedBox(L.doorW * 0.56, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);

  const doorLPanel = markNamedPart(makeMesh('hood_door_l_panel', doorPanelGeo, matPanel));
  doorLPanel.position.set(-L.doorW * 0.5, 0, 0.012 * S);
  const doorLHandle = makeMesh('hood_door_l_handle', doorHandleGeo, matSteel);
  doorLHandle.position.set(-L.doorW + 0.048 * S, 0.08 * S, 0.032 * S);
  doorLOffset.add(doorLPanel, doorLHandle);

  const doorRPanel = markNamedPart(makeMesh('hood_door_r_panel', doorPanelGeo, matPanel));
  doorRPanel.position.set(L.doorW * 0.5, 0, 0.012 * S);
  const doorRHandle = makeMesh('hood_door_r_handle', doorHandleGeo, matSteel);
  doorRHandle.position.set(L.doorW - 0.048 * S, 0.08 * S, 0.032 * S);
  doorROffset.add(doorRPanel, doorRHandle);

  for (let li = 0; li < 3; li++) {
    const ly = -L.doorH * 0.28 + li * 0.026 * S;
    const lvL = makeMesh(`hood_door_l_louver_${li + 1}`, doorLouverGeo, matTrim);
    lvL.position.set(-L.doorW * 0.5, ly, 0.026 * S);
    doorLOffset.add(lvL);
    const lvR = makeMesh(`hood_door_r_louver_${li + 1}`, doorLouverGeo, matTrim);
    lvR.position.set(L.doorW * 0.5, ly, 0.026 * S);
    doorROffset.add(lvR);
  }
  doorPanelGeo.dispose(); doorHandleGeo.dispose(); doorLouverGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hood_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FACC15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CORROSIVES', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('VENTED STORAGE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('hood_hazard_placard', doorLPanel, matHazardDecal, [L.doorW * 0.52, 0.095 * S], {
    face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // 2. Chemical-Resistant Epoxy Countertop & Marine Spill Lip
  const counterSlab = markNamedPart(makeMesh(
    'hood_epoxy_counter',
    makeRoundedBox(L.hoodW + 0.024 * S, L.counterThick, L.hoodD + 0.036 * S, 0.010 * S, 2, smoothVal),
    matCounter
  ));
  counterSlab.position.set(0, L.kickH + L.baseH + L.counterThick * 0.5, 0.010 * S);
  animGroup.add(counterSlab);

  const frontAirfoil = makeMesh(
    'hood_front_airfoil',
    bakeConvexEdgeHighlight(makeRoundedBox(L.chamberInnerW - 0.012 * S, 0.026 * S, 0.052 * S, 0.008 * S, 2, 2.4)),
    matSteel
  );
  frontAirfoil.position.set(0, L.workSurfaceY + 0.013 * S, L.hoodD * 0.5 - 0.016 * S);
  animGroup.add(frontAirfoil);

  const cupSink = makeMesh(
    'hood_cup_sink',
    makeRecessedPanel(0.14 * S, 0.032 * S, 0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
    matSteel
  );
  cupSink.position.set(L.chamberInnerW * 0.36, L.workSurfaceY + 0.008 * S, -L.hoodD * 0.24);
  animGroup.add(cupSink);

  const faucetPts = [
    [L.chamberInnerW * 0.38, L.workSurfaceY, -L.hoodD * 0.32],
    [L.chamberInnerW * 0.38, L.workSurfaceY + 0.16 * S, -L.hoodD * 0.32],
    [L.chamberInnerW * 0.38, L.workSurfaceY + 0.23 * S, -L.hoodD * 0.27],
    [L.chamberInnerW * 0.36, L.workSurfaceY + 0.18 * S, -L.hoodD * 0.22]
  ];
  const faucet = markNamedPart(makeMesh('hood_gooseneck_faucet', makeTaperedTube(faucetPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 16, 10), matSteel));
  animGroup.add(faucet);

  // 3. Upper Containment Chamber (Hollow 3-Wall Shell + Perforated Baffle + Ceiling Light)
  const backWall = markNamedPart(makeMesh(
    'hood_chamber_back_wall',
    makeRoundedBox(L.hoodW, L.chamberH, L.backWallT, 0.010 * S, 2, smoothVal),
    matBody
  ));
  backWall.position.set(0, L.workSurfaceY + L.chamberH * 0.5, -L.hoodD * 0.5 + L.backWallT * 0.5);
  animGroup.add(backWall);

  const sideWallGeo = makeRoundedBox(L.sideWallT, L.chamberH, L.chamberInnerD, 0.010 * S, 2, smoothVal);
  const trackGeo = makeRoundedBox(0.018 * S, L.chamberH - 0.02 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.hoodW * 0.5 - L.sideWallT * 0.5);
    const sideWall = markNamedPart(makeMesh(`hood_side_pillar_${tag}`, sideWallGeo, matBody));
    sideWall.position.set(sx, L.workSurfaceY + L.chamberH * 0.5, L.backWallT * 0.5);
    animGroup.add(sideWall);

    const sashTrack = makeMesh(`hood_sash_track_${tag}`, trackGeo, matSteel);
    sashTrack.position.set(sgn * (L.chamberInnerW * 0.5 - 0.009 * S), L.workSurfaceY + L.chamberH * 0.5, L.hoodD * 0.5 - 0.036 * S);
    animGroup.add(sashTrack);
  }
  sideWallGeo.dispose(); trackGeo.dispose();

  // Interior Rear Airflow Baffle (Stepped Forward from Back Wall)
  const baffleZ = -L.hoodD * 0.5 + L.backWallT + 0.052 * S;
  const baffleMain = markNamedPart(makeMesh(
    'hood_rear_baffle',
    makeRoundedBox(L.chamberInnerW - 0.03 * S, L.chamberH * 0.68, 0.016 * S, 0.004 * S, 1, 2.6),
    matPanel
  ));
  baffleMain.position.set(0, L.workSurfaceY + L.chamberH * 0.48, baffleZ);
  animGroup.add(baffleMain);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `hood_baffle_standoff_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.chamberInnerW * 0.36), L.workSurfaceY + L.chamberH * 0.48, -L.hoodD * 0.5 + L.backWallT - 0.008 * S],
      [sgn * (L.chamberInnerW * 0.36), L.workSurfaceY + L.chamberH * 0.48, baffleZ],
      0.008 * S, matSteel, { parent: animGroup }
    );
  }

  // Front Column Utility Valve Knobs & Duplex Outlet
  const rKnob = 0.019 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.55, 0], [rKnob * 0.60, 0.016 * S],
    [rKnob, 0.022 * S], [rKnob * 0.92, 0.038 * S], [0, 0.038 * S]
  ], 10);
  const valveSpecs = [
    ['cw', 1, 0.58, matValveBlue],
    ['gas', 1, 0.44, matValveYellow],
    ['vac', -1, 0.58, matValveRed],
    ['air', -1, 0.44, matValveBlue]
  ];
  for (const [vName, sgn, yFrac, vMat] of valveSpecs) {
    const vx = sgn * (L.hoodW * 0.5 - L.sideWallT * 0.5);
    const vy = L.workSurfaceY + L.chamberH * yFrac;
    const knob = makeMesh(`hood_valve_${vName}`, knobGeo, vMat);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(vx, vy, L.hoodD * 0.5 - 0.006 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const outletPlate = makeMesh(
    'hood_gfci_outlet',
    makeRecessedPanel(0.052 * S, 0.088 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
    matSteel
  );
  outletPlate.position.set(-L.hoodW * 0.5 + L.sideWallT * 0.5, L.workSurfaceY + 0.16 * S, L.hoodD * 0.5 + 0.004 * S);
  animGroup.add(outletPlate);

  // Fixed Upper Transom Glass (Stepped Behind Sliding Sash Plane)
  const transomH = L.chamberH - L.sashH + 0.04 * S;
  const transomGlass = makeMesh(
    'hood_upper_transom_glass',
    makeRoundedBox(L.chamberInnerW - 0.024 * S, transomH, 0.008 * S, 0.002 * S, 1, 2.5),
    matGlass,
    false
  );
  transomGlass.position.set(0, L.chamberTopY - transomH * 0.5, L.hoodD * 0.5 - 0.058 * S);
  animGroup.add(transomGlass);

  // 4. Articulated Vertical Sliding Glass Sash (Prismatic Slide +Y)
  const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', animGroup, [0, L.workSurfaceY + 0.032 * S, L.hoodD * 0.5 - 0.036 * S], {
    role: 'sash_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.sashStroke] },
    defaultOpenRatio: openAmount
  }));
  const sashOffset = makeOffsetGroup(sashPivot, 'sash_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.sashStroke, 0] });

  const sashFrameW = L.chamberInnerW - 0.022 * S;
  const sashBarBot = markNamedPart(makeMesh(
    'hood_sash_handle_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(sashFrameW, 0.034 * S, 0.036 * S, 0.008 * S, 2, 2.4)),
    matSteel
  ));
  sashBarBot.position.set(0, 0.017 * S, 0.012 * S);

  const sashBarTop = makeMesh(
    'hood_sash_top_rail',
    makeRoundedBox(sashFrameW, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5),
    matSteel
  );
  sashBarTop.position.set(0, L.sashH - 0.013 * S, 0);

  const sashStileGeo = makeRoundedBox(0.024 * S, L.sashH - 0.054 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const stile = makeMesh(`hood_sash_stile_${sgn > 0 ? 'l' : 'r'}`, sashStileGeo, matSteel);
    stile.position.set(sgn * (sashFrameW * 0.5 - 0.012 * S), L.sashH * 0.5 + 0.004 * S, 0);
    sashOffset.add(stile);
  }
  sashStileGeo.dispose();

  const sashGlass = markNamedPart(makeMesh(
    'hood_sash_glass',
    makeRoundedBox(sashFrameW - 0.044 * S, L.sashH - 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.5),
    matGlass,
    false
  ));
  sashGlass.position.set(0, L.sashH * 0.5 + 0.004 * S, 0);
  sashOffset.add(sashBarBot, sashBarTop, sashGlass);

  // 5. Upper Header Fascia, Digital Airflow Telemetry Monitor & Interior Work LED
  const headerBox = markNamedPart(makeMesh(
    'hood_upper_header',
    makeRoundedBox(L.hoodW + 0.012 * S, L.headerH, L.hoodD + 0.012 * S, 0.012 * S, 2, smoothVal),
    matBody
  ));
  headerBox.position.set(0, L.chamberTopY + L.headerH * 0.5, 0);
  animGroup.add(headerBox);

  const workLightHousing = makeMesh(
    'hood_work_light_bar',
    makeRoundedBox(L.chamberInnerW * 0.68, 0.024 * S, 0.075 * S, 0.006 * S, 1, 2.5),
    matGlow,
    false
  );
  workLightHousing.position.set(0, L.chamberTopY - 0.012 * S, 0.06 * S);
  animGroup.add(workLightHousing);

  const monitorFrame = markNamedPart(makeMesh(
    'hood_airflow_monitor',
    makeRecessedPanel(0.32 * S, 0.14 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
    matTrim
  ));
  monitorFrame.position.set(L.hoodW * 0.22, L.chamberTopY + L.headerH * 0.5, L.hoodD * 0.5 + 0.016 * S);
  animGroup.add(monitorFrame);

  const matMonitorScreen = makeCanvasDecal('mat_airflow_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillRect(28, 32, 110, 26);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFE FLOW', 83, 45, 98);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('0.52 m/s', 28, 128, w - 56);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EXHAUST ACTIVE  ·  SASH OK', 28, 200, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#1E3A5F', dayEmissiveIntensity: 0.30,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('hood_monitor_screen', monitorFrame, matMonitorScreen, [0.27 * S, 0.10 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const statusLed = makeMesh(
    'hood_status_led_strip',
    makeRoundedBox(0.24 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  statusLed.position.set(-L.hoodW * 0.24, L.chamberTopY + L.headerH * 0.66, L.hoodD * 0.5 + 0.010 * S);
  animGroup.add(statusLed);

  const switchGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (const [si, sx, sMat] of [
    [1, -L.hoodW * 0.30, matValveBlue],
    [2, -L.hoodW * 0.24, matValveYellow],
    [3, -L.hoodW * 0.18, matValveRed]
  ]) {
    const sw = makeMesh(`hood_rocker_switch_${si}`, switchGeo, sMat);
    sw.position.set(sx, L.chamberTopY + L.headerH * 0.38, L.hoodD * 0.5 + 0.012 * S);
    animGroup.add(sw);
  }
  switchGeo.dispose();

  // 6. Top Exhaust Plenum, Flanged Duct Collar & Damper Valve (Top-Down Polish)
  const plenumBox = markNamedPart(makeMesh(
    'hood_exhaust_plenum',
    makeRoundedBox(L.hoodW * 0.42, 0.085 * S, L.hoodD * 0.44, 0.012 * S, 2, 2.5, 0.78),
    matSteel
  ));
  plenumBox.position.set(0, L.hoodTopY + 0.042 * S, -0.06 * S);
  animGroup.add(plenumBox);

  const rCollar = 0.125 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [rCollar * 1.18, 0], [rCollar * 1.18, 0.018 * S],
    [rCollar, 0.020 * S], [rCollar, 0.11 * S], [rCollar * 1.12, 0.112 * S],
    [rCollar * 1.12, 0.128 * S], [rCollar * 0.88, 0.128 * S], [rCollar * 0.88, 0.04 * S], [0, 0.04 * S]
  ], 18);
  const exhaustCollar = markNamedPart(makeMesh('hood_exhaust_collar', collarGeo, matSteel));
  exhaustCollar.position.set(0, L.hoodTopY + 0.075 * S, -0.06 * S);
  animGroup.add(exhaustCollar);
  collarGeo.dispose();

  const damperLever = makeMesh('hood_damper_lever', makeRoundedBox(0.085 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matValveRed);
  damperLever.position.set(rCollar + 0.032 * S, L.hoodTopY + 0.135 * S, -0.06 * S);
  animGroup.add(damperLever);

  const filterHatch = makeMesh(
    'hood_top_filter_hatch',
    makeRoundedBox(0.24 * S, 0.022 * S, 0.28 * S, 0.006 * S, 1, 2.5),
    matPanel
  );
  filterHatch.position.set(L.hoodW * 0.34, L.hoodTopY + 0.011 * S, 0.06 * S);
  animGroup.add(filterHatch);

  // 7. Rear Service Panel, Louvers & Utility Manifold Pipes (Back-3/4 Polish)
  const rearServicePanel = markNamedPart(makeMesh(
    'hood_rear_service_panel',
    makeRecessedPanel(L.hoodW * 0.56, L.baseH * 0.68, 0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
    matPanel
  ));
  rearServicePanel.position.set(-L.hoodW * 0.08, L.kickH + L.baseH * 0.5, -L.hoodD * 0.5 - 0.008 * S);
  animGroup.add(rearServicePanel);

  const rearLouverGeo = makeRoundedBox(L.hoodW * 0.44, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let ri = 0; ri < 4; ri++) {
    const rLouver = makeMesh(`hood_rear_vent_slat_${ri + 1}`, rearLouverGeo, matTrim);
    rLouver.position.set(-L.hoodW * 0.08, L.workSurfaceY + 0.24 * S + ri * 0.048 * S, -L.hoodD * 0.5 - 0.006 * S);
    animGroup.add(rLouver);
  }
  rearLouverGeo.dispose();

  const rPipe = 0.014 * S;
  for (const [pi, px, pMat] of [
    [1, L.hoodW * 0.32, matSteel],
    [2, L.hoodW * 0.37, matValveBlue],
    [3, L.hoodW * 0.42, matValveYellow]
  ]) {
    makeStrutBetween(
      `hood_rear_utility_pipe_${pi}`,
      [px, L.kickH + 0.06 * S, -L.hoodD * 0.5 - 0.024 * S],
      [px, L.chamberTopY + 0.08 * S, -L.hoodD * 0.5 - 0.024 * S],
      rPipe, pMat, { parent: animGroup }
    );
    const clampBar = makeMesh(`hood_rear_pipe_clamp_${pi}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.5), matTrim);
    clampBar.position.set(px, L.workSurfaceY + 0.18 * S, -L.hoodD * 0.5 - 0.014 * S);
    animGroup.add(clampBar);
  }

  // 8. Optional Interior Laboratory Glassware & Hotplate Apparatus (Structure Knob)
  if (hasLabApparatus) {
    const stirrerX = -L.chamberInnerW * 0.16;
    const stirrerZ = 0.04 * S;
    const stirrerBase = markNamedPart(makeMesh(
      'lab_hotplate_stirrer',
      makeRoundedBox(0.20 * S, 0.055 * S, 0.22 * S, 0.010 * S, 2, 2.5),
      matPanel
    ));
    stirrerBase.position.set(stirrerX, L.workSurfaceY + 0.0275 * S, stirrerZ);
    const ceramicTop = makeMesh(
      'lab_hotplate_ceramic',
      makeRoundedBox(0.16 * S, 0.012 * S, 0.16 * S, 0.004 * S, 1, 2.6),
      matBody
    );
    ceramicTop.position.set(stirrerX, L.workSurfaceY + 0.060 * S, stirrerZ - 0.015 * S);
    animGroup.add(stirrerBase, ceramicTop);

    const rFlask = 0.058 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0], [rFlask, 0], [rFlask * 0.96, 0.022 * S],
      [rFlask * 0.34, 0.125 * S], [rFlask * 0.34, 0.175 * S],
      [rFlask * 0.42, 0.182 * S], [0, 0.182 * S]
    ], 14);
    const liquidGeo = makeLatheProfile([
      [0, 0.004 * S], [rFlask * 0.88, 0.004 * S], [rFlask * 0.72, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const flaskMesh = markNamedPart(makeMesh('lab_erlenmeyer_flask', flaskGeo, matGlass, false));
    flaskMesh.position.set(stirrerX, L.workSurfaceY + 0.066 * S, stirrerZ - 0.015 * S);
    const liquidMesh = makeMesh('lab_flask_solution', liquidGeo, matLiquid, false);
    liquidMesh.position.set(stirrerX, L.workSurfaceY + 0.066 * S, stirrerZ - 0.015 * S);
    animGroup.add(liquidMesh, flaskMesh);
    flaskGeo.dispose(); liquidGeo.dispose();

    // Test Tube Rack + 4 Colored Sample Tubes
    const rackX = L.chamberInnerW * 0.14;
    const rackZ = 0.06 * S;
    const rackBase = makeMesh('lab_tube_rack_base', makeRoundedBox(0.22 * S, 0.016 * S, 0.075 * S, 0.004 * S, 1, 2.5), matSteel);
    rackBase.position.set(rackX, L.workSurfaceY + 0.008 * S, rackZ);
    const rackTop = makeMesh('lab_tube_rack_top', makeRoundedBox(0.22 * S, 0.012 * S, 0.075 * S, 0.004 * S, 1, 2.5), matSteel);
    rackTop.position.set(rackX, L.workSurfaceY + 0.092 * S, rackZ);
    animGroup.add(rackBase, rackTop);
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `lab_rack_post_${sgn > 0 ? 'l' : 'r'}`,
        [rackX + sgn * 0.095 * S, L.workSurfaceY + 0.010 * S, rackZ],
        [rackX + sgn * 0.095 * S, L.workSurfaceY + 0.092 * S, rackZ],
        0.006 * S, matSteel, { parent: animGroup }
      );
    }

    const rTube = 0.012 * S;
    const tubeGeo = makeLatheProfile([
      [0, 0], [rTube * 0.72, 0.005 * S], [rTube, 0.016 * S], [rTube, 0.145 * S], [0, 0.145 * S]
    ], 10);
    const tubeFillGeo = makeLatheProfile([
      [0, 0.005 * S], [rTube * 0.80, 0.015 * S], [rTube * 0.80, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const fillMats = [matLiquid, matValveBlue, matValveYellow, matLiquid];
    for (let ti = 0; ti < 4; ti++) {
      const tx = rackX - 0.066 * S + ti * 0.044 * S;
      const tilt = (rand() - 0.5) * 0.05;
      const tFill = makeMesh(`lab_test_tube_fill_${ti + 1}`, tubeFillGeo, fillMats[ti], false);
      tFill.position.set(tx, L.workSurfaceY + 0.016 * S, rackZ);
      tFill.rotation.z = tilt;
      const tGlass = makeMesh(`lab_test_tube_${ti + 1}`, tubeGeo, matGlass, false);
      tGlass.position.set(tx, L.workSurfaceY + 0.016 * S, rackZ);
      tGlass.rotation.z = tilt;
      animGroup.add(tFill, tGlass);
    }
    tubeGeo.dispose(); tubeFillGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.workSurfaceY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.kickH + 0.05 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.chamberInnerW * 0.24, L.workSurfaceY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.chamberInnerW * 0.24, L.workSurfaceY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY + 0.203 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addCollider({
    name: 'col_hood_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.workSurfaceY * 0.5, 0],
    halfExtents: [L.hoodW * 0.5 + 0.015 * S, L.workSurfaceY * 0.5, L.hoodD * 0.5 + 0.02 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hood_upper',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.workSurfaceY + (L.hoodTopY - L.workSurfaceY) * 0.5, 0],
    halfExtents: [L.hoodW * 0.5 + 0.01 * S, (L.hoodTopY - L.workSurfaceY) * 0.5, L.hoodD * 0.5 + 0.015 * S],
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