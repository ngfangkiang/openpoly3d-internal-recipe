// Asset: sterile_hood_cabinet | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (Prismatic Sliding Sash + Supply Drawer)
// Role: clinical_lab_pro Class II Biosafety Laminar-Flow Sterile Hood Cabinet

export const meta = {
  id: 'sterile_hood_cabinet',
  name: 'Sterile Hood Cabinet',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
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
  affordances: ['workstation_desk', 'openable_sash', 'sterile_enclosure', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'lab', 'biosafety', 'sterile', 'hood', 'cabinet', 'medical', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of stainless-steel sterile work deck inside the laminar flow hood',
    interior_socket: 'Sterile work chamber anchor for culture flasks, racks, or sample pickups',
    top_stack: 'Top HEPA exhaust roof for sensor pods, ducting, or small lab props',
    slot_1: 'Left sterile deck instrument slot',
    slot_2: 'Right sterile deck instrument slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_teal', 'biohazard_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.06,
      max: 1.62,
      step: 0.06
    },
    hasLowerStorage: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Biosafety Hood',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.32, hasLowerStorage: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Stand Hood',
      values: { colorway: 'surgical_teal', accentColor: '', widthSpan: 1.06, hasLowerStorage: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Biohazard Workstation',
      values: { colorway: 'biohazard_slate', accentColor: '', widthSpan: 1.62, hasLowerStorage: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'UV-C Sterilization Cycle',
      values: { colorway: 'clinical_white', accentColor: '#8B5CF6', widthSpan: 1.32, hasLowerStorage: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Surgical Open-Knee Hood',
      values: { colorway: 'surgical_teal', accentColor: '#00E5FF', widthSpan: 1.44, hasLowerStorage: false, openAmount: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_centrifuge_station',
    'medical_utility_cart',
    'clinic_exam_stool',
    'biohazard_waste_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'biohazard_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.06, 1.62, 1.32);
  const hasLowerStorage = options.hasLowerStorage !== undefined ? Boolean(options.hasLowerStorage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerStorage, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white:  { shell: '#EEF3F7', trim: '#2E7D9B', steel: '#C2CDD6', dark: '#363E4A', rubber: '#262B33', glow: '#00E5FF', uv: '#8B5CF6', liquid: '#34D399' },
    surgical_teal:   { shell: '#DDECEB', trim: '#1F7A72', steel: '#BCC8D0', dark: '#2D3A3E', rubber: '#22282B', glow: '#38BDF8', uv: '#7C3AED', liquid: '#F59E0B' },
    biohazard_slate: { shell: '#5A6472', trim: '#D98A2B', steel: '#B4C0CC', dark: '#272C34', rubber: '#1E2228', glow: '#FFB020', uv: '#A855F7', liquid: '#10B981' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, nightMode ? pal.uv : pal.glow);

  const cabW = widthSpan * S;
  const cabD = 0.78 * S;
  const deckY = 0.78 * S;
  const deckThick = 0.055 * S;
  const apronH = 0.095 * S;
  const chamberH = 0.76 * S;
  const wallThick = 0.068 * S;
  const headerH = 0.34 * S;
  const ductH = 0.12 * S;
  const sashW = cabW - wallThick * 2 - 0.016 * S;
  const sashH = chamberH * 0.62;
  const sashStroke = chamberH * 0.34;
  const sashRestY = deckY + deckThick * 0.5 + 0.028 * S + sashH * 0.5;
  const sashZ = cabD * 0.5 - 0.036 * S;
  const pedW = Math.min(0.46 * S, cabW * 0.38);
  const pedH = 0.52 * S;
  const pedD = cabD - 0.16 * S;
  const drawerW = pedW - 0.075 * S;
  const drawerH = 0.155 * S;
  const drawerD = pedD - 0.08 * S;
  const drawerStroke = 0.26 * S;

  const L = strictLayout({
    S, cabW, cabD, deckY, deckThick, apronH, chamberH, wallThick,
    headerH, ductH, sashW, sashH, sashStroke, sashRestY, sashZ,
    pedW, pedH, pedD, drawerW, drawerH, drawerD, drawerStroke,
    deckTopY: deckY + deckThick * 0.5,
    chamberMidY: deckY + deckThick * 0.5 + chamberH * 0.5,
    chamberTopY: deckY + deckThick * 0.5 + chamberH,
    headerMidY: deckY + deckThick * 0.5 + chamberH + headerH * 0.5,
    headerTopY: deckY + deckThick * 0.5 + chamberH + headerH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_hood_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08
  });
  const matSteel = makeMat('mat_hood_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_hood_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_hood_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#A7E3F5', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matUvGlow = makeMat('mat_hood_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
    nightEmissive: resolveHex(accentColor, pal.uv), nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_hood_status', 'emissive_core', {
    color: '#22C55E', roughness: 0.14, metalness: 0.05,
    emissive: nightMode ? glowHex : '#22C55E', emissiveIntensity: nightMode ? 1.35 : 0.40,
    dayEmissive: '#22C55E', dayEmissiveIntensity: 0.40,
    nightEmissive: resolveHex(accentColor, pal.uv), nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLiquid = makeMat('mat_hood_liquid', 'cloth_accent', {
    color: pal.liquid, roughness: 0.14, metalness: 0.06,
    emissive: pal.liquid, emissiveIntensity: nightMode ? 0.35 : 0.08,
    dayEmissive: pal.liquid, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.liquid, nightEmissiveIntensity: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const dayG = rHex(applied.accentColor, p.glow);
    const nightG = rHex(applied.accentColor, p.uv);
    if (matByName.mat_hood_shell) matByName.mat_hood_shell.color.set(p.shell);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_steel) matByName.mat_hood_steel.color.set(p.steel);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_rubber) matByName.mat_hood_rubber.color.set(p.rubber);
    if (matByName.mat_hood_liquid) {
      matByName.mat_hood_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_hood_liquid, p.liquid, 0.08);
      setNightEmissive(matByName.mat_hood_liquid, p.liquid, 0.35);
    }
    if (matByName.mat_hood_uv_glow) {
      matByName.mat_hood_uv_glow.color.set(applied.nightMode ? nightG : dayG);
      setDayEmissive(matByName.mat_hood_uv_glow, dayG, 0.25);
      setNightEmissive(matByName.mat_hood_uv_glow, nightG, 1.45);
    }
    if (matByName.mat_hood_status) {
      matByName.mat_hood_status.color.set(applied.nightMode ? nightG : '#22C55E');
      setDayEmissive(matByName.mat_hood_status, '#22C55E', 0.40);
      setNightEmissive(matByName.mat_hood_status, nightG, 1.35);
    }
  });

  // ---- 1. Lower Structural Frame & Leveling Legs ----
  const legInsetX = L.cabW * 0.5 - 0.075 * S;
  const legInsetZ = L.cabD * 0.5 - 0.075 * S;
  const legTopY = L.deckY - L.deckThick * 0.4;
  const rFoot = 0.036 * S;
  const rLeg = 0.025 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot, 0.022 * S], [rLeg * 0.9, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const legGeo = makeLatheProfile([
    [0, 0.036 * S], [rLeg, 0.036 * S], [rLeg * 1.06, legTopY - 0.03 * S], [rLeg * 1.4, legTopY], [0, legTopY]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legInsetX;
      const lz = sz * legInsetZ;
      const foot = makeMesh(`hood_foot_${tag}`, footGeo, matRubber);
      foot.position.set(lx, 0, lz);
      const leg = markNamedPart(makeMesh(`hood_leg_${tag}`, legGeo, matSteel));
      leg.position.set(lx, 0, lz);
      animGroup.add(foot, leg);
    }
    makeStrutBetween(
      `hood_side_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * legInsetX, 0.16 * S, -legInsetZ],
      [sx * legInsetX, 0.16 * S, legInsetZ],
      0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S }
    );
  }
  footGeo.dispose();
  legGeo.dispose();

  makeStrutBetween(
    'hood_rear_crossbar',
    [-legInsetX, 0.16 * S, -legInsetZ],
    [legInsetX, 0.16 * S, -legInsetZ],
    0.019 * S, matDark, { parent: animGroup, embed: 0.015 * S }
  );

  const apronY = L.deckY - L.deckThick * 0.5 - L.apronH * 0.5 + 0.012 * S;
  const apronFrame = markNamedPart(makeMesh(
    'hood_apron_beam',
    makeRoundedBox(L.cabW - 0.04 * S, L.apronH, L.cabD - 0.05 * S, 0.014 * S, 2, L.smoothness),
    matDark
  ));
  apronFrame.position.set(0, apronY, 0);
  animGroup.add(apronFrame);

  // ---- 2. Optional Under-Bench Storage Pedestal + Sliding Supply Drawer ----
  let drawerPivot = null;
  if (hasLowerStorage) {
    const pedX = -L.cabW * 0.5 + L.pedW * 0.5 + 0.095 * S;
    const pedY = 0.16 * S + L.pedH * 0.5;
    const pedBox = markNamedPart(makeMesh(
      'hood_lower_pedestal',
      makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.72, 0.012 * S, { upAxis: '+z' }),
      matShell
    ));
    pedBox.position.set(pedX, pedY, 0);
    animGroup.add(pedBox);

    const pedDoorLower = makeMesh(
      'hood_pedestal_lower_panel',
      bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.pedH * 0.52, 0.022 * S, 0.008 * S, 2, L.smoothness)),
      matTrim
    );
    pedDoorLower.position.set(pedX, pedY - L.pedH * 0.20, L.pedD * 0.5 + 0.006 * S);
    const pedHandleLower = makeMesh(
      'hood_pedestal_lower_handle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
      matSteel
    );
    pedHandleLower.position.set(pedX, pedY - L.pedH * 0.04, L.pedD * 0.5 + 0.024 * S);
    animGroup.add(pedDoorLower, pedHandleLower);

    const drawerY = pedY + L.pedH * 0.26;
    const drawerSlideRatio = openAmount * 0.75;
    drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [pedX, drawerY, L.pedD * 0.5], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: drawerSlideRatio
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, drawerSlideRatio * L.drawerStroke] });
    const drawerBox = makeMesh(
      'hood_supply_drawer_box',
      makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
      matSteel
    );
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFace = makeMesh(
      'hood_supply_drawer_face',
      bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, L.smoothness)),
      matShell
    );
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
      'hood_supply_drawer_pull',
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
      matSteel
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);
  } else {
    makeStrutBetween(
      'hood_footrest_bar',
      [-legInsetX, 0.16 * S, legInsetZ * 0.45],
      [legInsetX, 0.16 * S, legInsetZ * 0.45],
      0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
  }

  // ---- 3. Stainless Work Deck, Intake Grille & Ergonomic Armrest ----
  const deckBase = markNamedPart(makeMesh(
    'hood_work_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.deckThick, L.cabD, 0.014 * S, 2, L.smoothness)),
    matSteel
  ));
  deckBase.position.set(0, L.deckY, 0);
  animGroup.add(deckBase);

  const grilleSlot = makeMesh(
    'hood_intake_grille_recess',
    makeRoundedBox(L.cabW - L.wallThick * 2.1, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.6),
    matDark
  );
  grilleSlot.position.set(0, L.deckTopY + 0.002 * S, L.cabD * 0.5 - 0.105 * S);
  animGroup.add(grilleSlot);

  const slatCount = Math.max(6, Math.round(L.cabW / (0.14 * S)));
  const slatGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.062 * S, 0.003 * S, 1, 2.6);
  const slatSpan = L.cabW - L.wallThick * 2.4;
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`hood_intake_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(t * slatSpan, L.deckTopY + 0.005 * S, L.cabD * 0.5 - 0.105 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const armrest = markNamedPart(makeMesh(
    'hood_front_armrest',
    makeRoundedBox(L.cabW - 0.06 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.3),
    matRubber
  ));
  armrest.position.set(0, L.deckTopY + 0.010 * S, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(armrest);

  // ---- 4. Hollow Sterile Work Chamber & Interior Baffle ----
  const chamberShell = markNamedPart(makeMesh(
    'hood_chamber_shell',
    makeRecessedPanel(L.cabW, L.chamberH, L.cabD, L.wallThick, L.cabD - 0.085 * S, 0.018 * S, { upAxis: '+z' }),
    matShell
  ));
  chamberShell.position.set(0, L.chamberMidY, 0);
  animGroup.add(chamberShell);

  const innerW = L.cabW - L.wallThick * 2 - 0.018 * S;
  const innerH = L.chamberH - L.wallThick * 2 - 0.018 * S;
  const backBaffle = markNamedPart(makeMesh(
    'hood_rear_laminar_baffle',
    makeRecessedPanel(innerW, innerH, 0.036 * S, 0.038 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
    matSteel
  ));
  backBaffle.position.set(0, L.chamberMidY, -L.cabD * 0.5 + 0.108 * S);
  animGroup.add(backBaffle);

  const uvHousing = makeMesh(
    'hood_uv_bar_housing',
    makeRoundedBox(innerW * 0.78, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.6),
    matDark
  );
  uvHousing.position.set(0, L.chamberTopY - L.wallThick - 0.016 * S, -0.06 * S);
  const uvTube = markNamedPart(makeMesh(
    'hood_uv_light_tube',
    makeTaperedTube(
      [[-innerW * 0.36, 0, 0], [innerW * 0.36, 0, 0]],
      0.013 * S, 8, 10, { capEnds: true }
    ),
    matUvGlow, false
  ));
  uvTube.position.set(0, L.chamberTopY - L.wallThick - 0.030 * S, -0.06 * S);
  animGroup.add(uvHousing, uvTube);

  const rValve = 0.016 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.024 * S], [rValve * 0.55, 0.028 * S], [rValve * 0.55, 0.056 * S], [0, 0.056 * S]
  ], 10);
  for (const [idx, vz, vMat] of [[1, -0.14 * S, matTrim], [2, -0.03 * S, matDark]]) {
    const valve = makeMesh(`hood_service_valve_${idx}`, valveGeo, vMat);
    valve.rotation.z = Math.PI * 0.5;
    valve.position.set(L.cabW * 0.5 - L.wallThick - 0.006 * S, L.deckTopY + 0.18 * S, vz);
    animGroup.add(valve);
  }
  valveGeo.dispose();

  // ---- 5. Interior Sterile Lab Equipment (Flask, Petri Dishes, Pipette Rack) ----
  const flaskX = -innerW * 0.26;
  const flaskZ = -0.08 * S;
  const rFlask = 0.052 * S;
  const flaskBodyGeo = makeLatheProfile([
    [0, 0], [rFlask, 0.008 * S], [rFlask * 0.96, 0.034 * S],
    [rFlask * 0.34, 0.115 * S], [rFlask * 0.34, 0.165 * S], [rFlask * 0.42, 0.172 * S], [0, 0.172 * S]
  ], 14);
  const flaskMesh = markNamedPart(makeMesh('hood_culture_flask', flaskBodyGeo, matGlass, false));
  flaskMesh.position.set(flaskX, L.deckTopY + 0.002 * S, flaskZ);
  const flaskLiquidGeo = makeLatheProfile([
    [0, 0.006 * S], [rFlask * 0.86, 0.012 * S], [rFlask * 0.72, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const flaskLiquid = makeMesh('hood_flask_media', flaskLiquidGeo, matLiquid, false);
  flaskLiquid.position.set(flaskX, L.deckTopY + 0.002 * S, flaskZ);
  animGroup.add(flaskMesh, flaskLiquid);
  flaskBodyGeo.dispose();
  flaskLiquidGeo.dispose();

  const rPetri = 0.048 * S;
  const petriGeo = makeLatheProfile([
    [0, 0], [rPetri, 0], [rPetri, 0.018 * S], [rPetri * 0.92, 0.018 * S], [0, 0.018 * S]
  ], 14);
  for (let pIdx = 0; pIdx < 2; pIdx++) {
    const px = innerW * 0.24 + (pIdx === 1 ? 0.018 * S : 0);
    const pz = -0.06 * S + (pIdx === 1 ? 0.014 * S : 0);
    const petri = makeMesh(`hood_petri_dish_${pIdx + 1}`, petriGeo, pIdx === 0 ? matLiquid : matGlass, false);
    petri.position.set(px, L.deckTopY + 0.002 * S + pIdx * 0.018 * S, pz);
    petri.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(petri);
  }
  petriGeo.dispose();

  const rackX = -innerW * 0.05;
  const rackZ = -0.17 * S;
  const pipetteBase = makeMesh('hood_pipette_rack_base', makeRoundedBox(0.15 * S, 0.018 * S, 0.085 * S, 0.005 * S, 1, 2.5), matTrim);
  pipetteBase.position.set(rackX, L.deckTopY + 0.009 * S, rackZ);
  const pipetteStem = makeMesh('hood_pipette_rack_stem', makeRoundedBox(0.022 * S, 0.19 * S, 0.022 * S, 0.005 * S, 1, 2.5), matSteel);
  pipetteStem.position.set(rackX, L.deckTopY + 0.105 * S, rackZ - 0.018 * S);
  const pipetteBar = makeMesh('hood_pipette_rack_bar', makeRoundedBox(0.14 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
  pipetteBar.position.set(rackX, L.deckTopY + 0.195 * S, rackZ + 0.006 * S);
  animGroup.add(pipetteBase, pipetteStem, pipetteBar);

  // ---- 6. Sliding Tempered Glass Sash (Zeroed Prismatic Pivot) ----
  const trackGeo = makeRoundedBox(0.028 * S, L.chamberH - 0.03 * S, 0.032 * S, 0.006 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const track = makeMesh(`hood_sash_track_${sgn > 0 ? 'l' : 'r'}`, trackGeo, matDark);
    track.position.set(sgn * (L.cabW * 0.5 - L.wallThick * 0.58), L.chamberMidY, L.sashZ);
    animGroup.add(track);
  }
  trackGeo.dispose();

  const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', animGroup, [0, L.sashRestY, L.sashZ], {
    role: 'sash_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.sashStroke] },
    defaultOpenRatio: openAmount
  }));
  const sashOff = makeOffsetGroup(sashPivot, 'sash_slide_offset', { pos: [0, openAmount * L.sashStroke, 0] });

  const frameT = 0.026 * S;
  const sashTopBar = makeMesh('hood_sash_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, frameT, 0.024 * S, 0.006 * S, 1, 2.6)), matSteel);
  sashTopBar.position.set(0, L.sashH * 0.5 - frameT * 0.5, 0);
  const sashBotBar = makeMesh('hood_sash_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, frameT * 1.15, 0.026 * S, 0.007 * S, 1, 2.6)), matSteel);
  sashBotBar.position.set(0, -L.sashH * 0.5 + frameT * 0.55, 0);
  const sideBarGeo = makeRoundedBox(frameT, L.sashH - frameT * 1.6, 0.022 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const sideBar = makeMesh(`hood_sash_frame_${sgn > 0 ? 'l' : 'r'}`, sideBarGeo, matSteel);
    sideBar.position.set(sgn * (L.sashW * 0.5 - frameT * 0.5), 0, 0);
    sashOff.add(sideBar);
  }
  sideBarGeo.dispose();

  const sashGlass = markNamedPart(makeMesh(
    'hood_sash_glass',
    makeRoundedBox(L.sashW - frameT * 1.8, L.sashH - frameT * 1.9, 0.010 * S, 0.002 * S, 1, 2.8),
    matGlass, false
  ));
  const sashHandle = markNamedPart(makeMesh(
    'hood_sash_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(L.sashW * 0.42, 0.020 * S, 0.028 * S, 0.007 * S, 1, 2.6)),
    matTrim
  ));
  sashHandle.position.set(0, -L.sashH * 0.5 + frameT * 0.55, 0.024 * S);
  sashOff.add(sashTopBar, sashBotBar, sashGlass, sashHandle);

  // ---- 7. Upper HEPA Plenum Header, OLED Telemetry & Exhaust Collar ----
  const headerMesh = markNamedPart(makeMesh(
    'hood_hepa_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02 * S, L.headerH, L.cabD + 0.02 * S, 0.022 * S, 2, L.smoothness)),
    matShell
  ));
  headerMesh.position.set(0, L.headerMidY, 0);
  animGroup.add(headerMesh);

  const fasciaBand = makeMesh(
    'hood_header_fascia',
    makeRecessedPanel(L.cabW - 0.10 * S, L.headerH * 0.62, 0.036 * S, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matTrim
  );
  fasciaBand.position.set(0, L.headerMidY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(fasciaBand);

  const screenHousing = markNamedPart(makeMesh(
    'hood_oled_housing',
    makeRoundedBox(0.34 * S, 0.145 * S, 0.022 * S, 0.008 * S, 1, 2.6),
    matDark
  ));
  screenHousing.position.set(-L.cabW * 0.18, L.headerMidY, L.cabD * 0.5 + 0.020 * S);
  animGroup.add(screenHousing);

  const matTelemetryDecal = makeCanvasDecal('mat_hood_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('LAMINAR FLOW 0.45 m/s', 28, 62, w - 56);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HEPA H14  99.995% OK', 28, 114, w - 56);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(28, 140, w - 56, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 140, (w - 56) * 0.82, 26);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CLASS II  BIOSAFETY CABINET', 28, 214, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('hood_oled_screen', screenHousing, matTelemetryDecal, [0.30 * S, 0.12 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  for (let b = 0; b < 4; b++) {
    const btn = makeMesh(`hood_ctrl_btn_${b + 1}`, btnGeo, b === 3 ? matUvGlow : matSteel, b !== 3);
    btn.position.set(L.cabW * 0.14 + b * 0.052 * S, L.headerMidY - 0.018 * S, L.cabD * 0.5 + 0.024 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('hood_status_led', makeRoundedBox(0.18 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5), matStatus, false);
  statusLed.position.set(L.cabW * 0.215, L.headerMidY + 0.042 * S, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(statusLed);

  const rDuct = 0.145 * S;
  const ductCollarGeo = makeLatheProfile([
    [0, 0], [rDuct * 1.24, 0], [rDuct * 1.24, 0.024 * S],
    [rDuct, 0.028 * S], [rDuct, L.ductH], [rDuct * 1.12, L.ductH + 0.018 * S], [0, L.ductH + 0.018 * S]
  ], 18);
  const ductCollar = markNamedPart(makeMesh('hood_hepa_exhaust_duct', ductCollarGeo, matDark));
  ductCollar.position.set(L.cabW * 0.18, L.headerTopY - 0.008 * S, -0.05 * S);
  const roofServiceBox = makeMesh('hood_roof_blower_housing', makeRoundedBox(L.cabW * 0.42, 0.068 * S, L.cabD * 0.52, 0.014 * S, 2, L.smoothness), matSteel);
  roofServiceBox.position.set(-L.cabW * 0.18, L.headerTopY + 0.026 * S, -0.04 * S);
  animGroup.add(ductCollar, roofServiceBox);
  ductCollarGeo.dispose();

  // ---- 8. Back 3/4 Service Panel, Louvers & Utility Conduits ----
  const rearServicePanel = markNamedPart(makeMesh(
    'hood_rear_service_panel',
    makeRecessedPanel(L.cabW * 0.72, L.chamberH * 0.68, 0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }),
    matSteel
  ));
  rearServicePanel.position.set(0, L.chamberMidY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearServicePanel);

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  for (let lv = 0; lv < 5; lv++) {
    const louver = makeMesh(`hood_rear_louver_${lv + 1}`, louverGeo, matDark);
    louver.position.set(0, L.chamberMidY - 0.14 * S + lv * 0.068 * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.cabW * 0.34, L.headerMidY, -L.cabD * 0.5 + 0.01 * S],
    [L.cabW * 0.34, L.headerMidY, -L.cabD * 0.5 - 0.045 * S],
    [L.cabW * 0.34, L.deckY - 0.06 * S, -L.cabD * 0.5 - 0.045 * S],
    [L.cabW * 0.34, L.deckY - 0.06 * S, -L.cabD * 0.5 + 0.01 * S]
  ], 0.015 * S, 12, 8, { capEnds: true });
  const rearConduit = makeMesh('hood_rear_utility_conduit', conduitGeo, matDark);
  const rearJunctionBox = makeMesh('hood_rear_power_box', makeRoundedBox(0.16 * S, 0.12 * S, 0.055 * S, 0.008 * S, 1, 2.6), matDark);
  rearJunctionBox.position.set(-L.cabW * 0.28, L.headerMidY, -L.cabD * 0.5 - 0.022 * S);
  animGroup.add(rearConduit, rearJunctionBox);
  conduitGeo.dispose();

  // ---- 9. Standard Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.02 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.cabW * 0.18, L.headerTopY + 0.060 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, L.deckTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [innerW * 0.24, L.deckTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chamberShell, headerMesh, deckBase], {
    name: 'col_hood_upper_enclosure',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([apronFrame], {
    name: 'col_hood_lower_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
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