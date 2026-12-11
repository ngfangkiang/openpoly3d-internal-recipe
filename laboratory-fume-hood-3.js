// Asset: laboratory_fume_hood | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical laboratory fume hood with prismatic sliding glass sash, recessed chemical storage doors,
// rear utility manifolds, overhead exhaust plenum, digital airflow monitor, and toggleable lab glassware.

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
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['laboratory', 'fume_hood', 'clinical', 'chemistry', 'workstation', 'cabinet', 'hospital'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the chemical-resistant epoxy work surface inside the fume chamber',
    interior_socket: 'Inside lower ventilated chemical storage cabinet cavity',
    slot_1: 'Left interior chamber work zone for flasks or instruments',
    slot_2: 'Right interior chamber work zone near utility cupsink',
    top_stack: 'Top exhaust duct flange for modular ventilation piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'steel_biolab', 'hazard_industrial']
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
    hasLabGlassware: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.10,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Fume Hood',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.36, hasLabGlassware: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bio-Hood',
      values: { colorway: 'steel_biolab', accentColor: '', widthSpan: 1.10, hasLabGlassware: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Industrial Chem-Hood',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', widthSpan: 1.66, hasLabGlassware: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Bio-Lab',
      values: { colorway: 'steel_biolab', accentColor: '#00E5FF', widthSpan: 1.40, hasLabGlassware: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cleanroom Station',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', widthSpan: 1.50, hasLabGlassware: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_centrifuge_bench',
    'biohazard_storage_cabinet',
    'laboratory_microscope_desk',
    'chemical_reagent_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'steel_biolab', 'hazard_industrial'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.10, 1.66, 1.36);
  const hasLabGlassware = options.hasLabGlassware !== undefined ? Boolean(options.hasLabGlassware) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.10, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasLabGlassware, openAmount, nightMode, scale: S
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
    clinical_white:    { body: '#E8EEF2', trim: '#4B6584', epoxy: '#2C313A', steel: '#BCC7D4', dark: '#353C46', liquid: '#00D8A4', glow: '#00E5FF' },
    steel_biolab:      { body: '#BAC7D4', trim: '#2E4C73', epoxy: '#252A32', steel: '#D0DAE4', dark: '#2E343E', liquid: '#2F88FF', glow: '#38F2FF' },
    hazard_industrial: { body: '#C8CDD2', trim: '#D68A28', epoxy: '#26292E', steel: '#9AA4B0', dark: '#32363D', liquid: '#FF9E2C', glow: '#FFB830' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const hoodW = widthSpan * S;
  const hoodD = 0.80 * S;
  const plinthH = 0.08 * S;
  const baseH = 0.66 * S;
  const topThick = 0.06 * S;
  const workY = plinthH + baseH + topThick;
  const chamberH = 1.02 * S;
  const chamberD = hoodD - 0.03 * S;
  const headerH = 0.22 * S;
  const headerTopY = workY + chamberH + headerH;
  const ductH = 0.20 * S;
  const ductTopY = headerTopY + ductH;
  const pillarW = 0.11 * S;
  const innerW = hoodW - pillarW * 2;
  const sashW = innerW + 0.02 * S;
  const sashH = chamberH * 0.62;
  const sashStroke = chamberH * 0.30;
  const sashBaseY = workY + 0.035 * S + sashH * 0.5;
  const doorGap = 0.012 * S;
  const cabBorder = 0.05 * S;
  const doorTotalW = hoodW - cabBorder * 2;
  const doorW = (doorTotalW - doorGap) * 0.5;
  const doorH = baseH - cabBorder * 1.4;
  const baseMidY = plinthH + baseH * 0.5;
  const rDuct = 0.13 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);

  const L = strictLayout({
    S, hoodW, hoodD, plinthH, baseH, topThick, workY,
    chamberH, chamberD, headerH, headerTopY, ductH, ductTopY,
    pillarW, innerW, sashW, sashH, sashStroke, sashBaseY,
    doorGap, cabBorder, doorTotalW, doorW, doorH, baseMidY, rDuct, sm
  });

  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_hood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.12
  });
  const matEpoxy = makeMat('mat_hood_epoxy', 'stone_mineral', {
    color: pal.epoxy, roughness: 0.78, metalness: 0.03
  });
  const matSteel = makeMat('mat_hood_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_hood_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hood_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.14, metalness: 0.05,
    emissive: liquidHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.18,
    nightEmissive: liquidHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matValveYellow = makeMat('mat_valve_gas', 'cloth_accent', { color: '#F0B429', roughness: 0.36, metalness: 0.08 });
  const matValveBlue = makeMat('mat_valve_vac', 'cloth_accent', { color: '#2F6FD6', roughness: 0.36, metalness: 0.08 });
  const matValveGreen = makeMat('mat_valve_air', 'cloth_accent', { color: '#3B9E5C', roughness: 0.36, metalness: 0.08 });
  const matAmberGlass = makeMat('mat_amber_bottle', 'wood_natural', { color: '#8A481E', roughness: 0.22, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_hood_body) matByName.mat_hood_body.color.set(p.body);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_epoxy) matByName.mat_hood_epoxy.color.set(p.epoxy);
    if (matByName.mat_hood_steel) matByName.mat_hood_steel.color.set(p.steel);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_glow) {
      matByName.mat_hood_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hood_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_hood_glow, gHex, 1.45);
    }
    if (matByName.mat_lab_liquid) {
      matByName.mat_lab_liquid.color.set(lHex);
      setDayEmissive(matByName.mat_lab_liquid, lHex, 0.18);
      setNightEmissive(matByName.mat_lab_liquid, lHex, 0.95);
    }
  });

  // 1. Recessed Toe-Kick Plinth & Leveling Feet
  const plinthGeo = makeRoundedBox(L.hoodW - 0.05 * S, L.plinthH, L.hoodD - 0.07 * S, 0.010 * S, 2, L.sm);
  const plinthMesh = markNamedPart(makeMesh('hood_toe_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.02 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hood_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.hoodW * 0.5 - 0.075 * S), 0, sz * (L.hoodD * 0.5 - 0.085 * S) - 0.015 * S);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Ventilated Chemical Storage Cabinet (True Recessed Cavity)
  const baseCabGeo = makeRecessedPanel(L.hoodW, L.baseH, L.hoodD, L.cabBorder, L.hoodD * 0.62, 0.014 * S, { upAxis: '+z' });
  const baseCabMesh = markNamedPart(makeMesh('hood_base_cabinet', baseCabGeo, matBody));
  baseCabMesh.position.set(0, L.baseMidY, 0);
  animGroup.add(baseCabMesh);
  baseCabGeo.dispose();

  const innerShelfGeo = makeRoundedBox(L.hoodW - L.cabBorder * 2.2, 0.024 * S, L.hoodD * 0.56, 0.005 * S, 1, 2.6);
  const innerShelf = makeMesh('hood_cabinet_shelf', innerShelfGeo, matSteel);
  innerShelf.position.set(0, L.baseMidY - 0.02 * S, 0.06 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  // Articulated Front Cabinet Doors (Hinged Outward Toward +Z)
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.008 * S, 2, L.sm));
  const doorPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const ventLouverGeo = makeRoundedBox(L.doorW * 0.62, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6);

  const matHazardDecal = makeCanvasDecal('mat_cab_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w - 10, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 10);
    ctx2d.lineTo(10, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEM', w * 0.5, h * 0.48, w * 0.54);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('VENTED', w * 0.5, h * 0.68, w * 0.44);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.08 });

  // Viewer-left door (-X hinge -> rotates -Y to open outward toward +Z)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorTotalW * 0.5, L.baseMidY, L.hoodD * 0.5 + 0.012 * S], {
    role: 'cabinet_door_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount * 0.35
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 0.35, 0] });
  const doorRMesh = markNamedPart(makeMesh('hood_door_r', doorPanelGeo, matBody));
  doorRMesh.position.set(L.doorW * 0.5, 0, 0.012 * S);
  const pullR = makeMesh('hood_door_r_pull', doorPullGeo, matSteel);
  pullR.position.set(L.doorW - 0.042 * S, 0.06 * S, 0.032 * S);
  doorROff.add(doorRMesh, pullR);
  for (let vi = 0; vi < 3; vi++) {
    const lv = makeMesh(`hood_door_r_vent_${vi + 1}`, ventLouverGeo, matTrim);
    lv.position.set(L.doorW * 0.5, -L.doorH * 0.28 + vi * 0.026 * S, 0.025 * S);
    doorROff.add(lv);
  }
  mountSurfaceDecal('hood_door_r_hazard', doorRMesh, matHazardDecal, [0.14 * S, 0.14 * S], {
    face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, parent: doorROff
  });

  // Viewer-right door (+X hinge -> rotates +Y to open outward toward +Z)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorTotalW * 0.5, L.baseMidY, L.hoodD * 0.5 + 0.012 * S], {
    role: 'cabinet_door_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount * 0.18
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 0.18, 0] });
  const doorLMesh = markNamedPart(makeMesh('hood_door_l', doorPanelGeo, matBody));
  doorLMesh.position.set(-L.doorW * 0.5, 0, 0.012 * S);
  const pullL = makeMesh('hood_door_l_pull', doorPullGeo, matSteel);
  pullL.position.set(-L.doorW + 0.042 * S, 0.06 * S, 0.032 * S);
  doorLOff.add(doorLMesh, pullL);
  for (let vi = 0; vi < 3; vi++) {
    const lv = makeMesh(`hood_door_l_vent_${vi + 1}`, ventLouverGeo, matTrim);
    lv.position.set(-L.doorW * 0.5, -L.doorH * 0.28 + vi * 0.026 * S, 0.025 * S);
    doorLOff.add(lv);
  }
  doorPanelGeo.dispose(); doorPullGeo.dispose(); ventLouverGeo.dispose();

  // 3. Chemical-Resistant Epoxy Worktop & Airfoil Spill Lip
  const worktopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.024 * S, L.topThick, L.hoodD + 0.028 * S, 0.016 * S, 2, L.sm));
  const worktopMesh = markNamedPart(makeMesh('hood_epoxy_worktop', worktopGeo, matEpoxy));
  worktopMesh.position.set(0, L.workY - L.topThick * 0.5, 0.008 * S);
  animGroup.add(worktopMesh);
  worktopGeo.dispose();

  const airfoilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.02 * S, 0.024 * S, 0.042 * S, 0.009 * S, 2, 2.4));
  const airfoilMesh = markNamedPart(makeMesh('hood_airfoil_sill', airfoilGeo, matSteel));
  airfoilMesh.position.set(0, L.workY + 0.014 * S, L.hoodD * 0.5 - 0.004 * S);
  animGroup.add(airfoilMesh);
  airfoilGeo.dispose();

  // Stainless Cupsink & Gooseneck Lab Faucet (Right-Rear Work Corner)
  const sinkX = L.innerW * 0.36;
  const sinkZ = -L.chamberD * 0.20;
  const cupsinkGeo = makeRecessedPanel(0.14 * S, 0.022 * S, 0.14 * S, 0.020 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
  const cupsink = makeMesh('hood_cupsink', cupsinkGeo, matSteel);
  cupsink.position.set(sinkX, L.workY + 0.008 * S, sinkZ);
  animGroup.add(cupsink);
  cupsinkGeo.dispose();

  const faucetPts = [
    [sinkX, L.workY - 0.005 * S, sinkZ - 0.08 * S],
    [sinkX, L.workY + 0.18 * S, sinkZ - 0.08 * S],
    [sinkX, L.workY + 0.24 * S, sinkZ - 0.03 * S],
    [sinkX, L.workY + 0.20 * S, sinkZ + 0.01 * S],
    [sinkX, L.workY + 0.14 * S, sinkZ + 0.01 * S]
  ];
  const faucetGeo = makeTaperedTube(faucetPts, 0.010 * S, 14, 8);
  const faucetMesh = markNamedPart(makeMesh('hood_lab_faucet', faucetGeo, matSteel));
  animGroup.add(faucetMesh);
  faucetGeo.dispose();

  // 4. Upper Fume Chamber Hood (True Hollow Interior Cavity)
  const chamberGeo = makeRecessedPanel(L.hoodW, L.chamberH, L.chamberD, L.pillarW, L.chamberD * 0.78, 0.016 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('hood_upper_chamber', chamberGeo, matBody));
  chamberMesh.position.set(0, L.workY + L.chamberH * 0.5 - 0.006 * S, -0.015 * S);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Interior Slotted Rear Exhaust Baffle & Ceiling Worklight
  const baffleGeo = makeRoundedBox(L.innerW - 0.06 * S, L.chamberH * 0.74, 0.018 * S, 0.005 * S, 1, 2.6);
  const baffleMesh = makeMesh('hood_rear_baffle', baffleGeo, matBody);
  baffleMesh.position.set(0, L.workY + L.chamberH * 0.50, -L.chamberD * 0.5 + 0.16 * S);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  const slotBarGeo = makeRoundedBox(L.innerW - 0.10 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (const [bi, by] of [[1, 0.18], [2, 0.84]]) {
    const bar = makeMesh(`hood_baffle_slot_${bi}`, slotBarGeo, matDark);
    bar.position.set(0, L.workY + L.chamberH * by, -L.chamberD * 0.5 + 0.17 * S);
    animGroup.add(bar);
  }
  slotBarGeo.dispose();

  const lightHousingGeo = makeRoundedBox(L.innerW * 0.68, 0.028 * S, 0.11 * S, 0.008 * S, 1, 2.5);
  const lightHousing = makeMesh('hood_ceiling_light_housing', lightHousingGeo, matSteel);
  lightHousing.position.set(0, L.workY + L.chamberH - 0.095 * S, 0.02 * S);
  const lightStripGeo = makeRoundedBox(L.innerW * 0.60, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.4);
  const lightStrip = markNamedPart(makeMesh('hood_ceiling_light_bar', lightStripGeo, matGlow, false));
  lightStrip.position.set(0, L.workY + L.chamberH - 0.112 * S, 0.02 * S);
  animGroup.add(lightHousing, lightStrip);
  lightHousingGeo.dispose(); lightStripGeo.dispose();

  // Vertical Sash Guide Tracks
  const trackGeo = makeRoundedBox(0.018 * S, L.chamberH - 0.06 * S, 0.026 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const track = makeMesh(`hood_sash_track_${sx > 0 ? 'l' : 'r'}`, trackGeo, matSteel);
    track.position.set(sx * (L.innerW * 0.5 - 0.004 * S), L.workY + L.chamberH * 0.5, L.chamberD * 0.5 - 0.024 * S);
    animGroup.add(track);
  }
  trackGeo.dispose();

  // Side Pillar Controls: Digital Airflow Monitor (+X Pillar) & Utility Valves + GFCI (-X Pillar)
  const rightPillarX = L.hoodW * 0.5 - L.pillarW * 0.5;
  const leftPillarX = -rightPillarX;
  const pillarFrontZ = L.chamberD * 0.5 - 0.015 * S;

  const monitorFrameGeo = makeRecessedPanel(0.082 * S, 0.125 * S, 0.020 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const monitorFrame = markNamedPart(makeMesh('hood_airflow_monitor', monitorFrameGeo, matDark));
  monitorFrame.position.set(rightPillarX, L.workY + L.chamberH * 0.74, pillarFrontZ + 0.008 * S);
  animGroup.add(monitorFrame);
  monitorFrameGeo.dispose();

  const matAirflowDecal = makeCanvasDecal('mat_airflow_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7DEEFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AIRFLOW', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('0.52', w * 0.5, 118, w - 28);
    ctx2d.fillStyle = '#A0C4D8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('m/s OK', w * 0.5, 158, w - 32);
    ctx2d.fillStyle = '#1E3446';
    ctx2d.fillRect(24, 186, w - 48, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 186, (w - 48) * 0.78, 22);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SASH SAFE', w * 0.5, 240, w - 32);
  }, {
    width: 192, height: 288, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#00C8FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('hood_airflow_screen', monitorFrame, matAirflowDecal, [0.062 * S, 0.104 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  // 3 Color-Coded Utility Service Valve Knobs (+X Pillar)
  const valveKnobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.016 * S], [0.022 * S, 0.022 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 10);
  const valveDefs = [
    { id: 'gas', yFrac: 0.44, mat: matValveYellow },
    { id: 'vac', yFrac: 0.30, mat: matValveBlue },
    { id: 'air', yFrac: 0.16, mat: matValveGreen }
  ];
  for (const vd of valveDefs) {
    const knob = makeMesh(`hood_valve_${vd.id}`, valveKnobGeo, vd.mat);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(rightPillarX, L.workY + L.chamberH * vd.yFrac, pillarFrontZ + 0.004 * S);
    animGroup.add(knob);
  }
  valveKnobGeo.dispose();

  // Left Pillar (-X): Status LED Beacon & GFCI Power Outlets
  const beaconGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const beacon = makeMesh('hood_status_beacon', beaconGeo, matGlow, false);
  beacon.position.set(leftPillarX, L.workY + L.chamberH * 0.78, pillarFrontZ + 0.008 * S);
  animGroup.add(beacon);
  beaconGeo.dispose();

  const outletPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.115 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const outletPlate = makeMesh('hood_gfci_outlet_plate', outletPlateGeo, matSteel);
  outletPlate.position.set(leftPillarX, L.workY + L.chamberH * 0.30, pillarFrontZ + 0.006 * S);
  animGroup.add(outletPlate);
  outletPlateGeo.dispose();

  // 5. Articulated Counterbalanced Sliding Glass Sash (Prismatic Slide +Y)
  const sashPivot = markNamedPart(mountPivotAtLocal('sash_pivot', animGroup, [0, L.sashBaseY, L.chamberD * 0.5 - 0.022 * S], {
    role: 'sash_slide', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [0, L.sashStroke] }, defaultOpenRatio: openAmount
  }));
  const sashOff = makeOffsetGroup(sashPivot, 'sash_slide_offset', [0, 0, 0], [0, openAmount * L.sashStroke, 0]);

  const railH = 0.032 * S;
  const stileW = 0.028 * S;
  const sashDepth = 0.022 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sashW, railH, sashDepth, 0.006 * S, 1, 2.6));
  const sashBot = markNamedPart(makeMesh('hood_sash_rail_bot', railGeo, matTrim));
  sashBot.position.set(0, -L.sashH * 0.5 + railH * 0.5, 0);
  const sashTop = makeMesh('hood_sash_rail_top', railGeo, matTrim);
  sashTop.position.set(0, L.sashH * 0.5 - railH * 0.5, 0);
  railGeo.dispose();

  const stileH = L.sashH - railH * 2;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, stileH, sashDepth - 0.004 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const stile = makeMesh(`hood_sash_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matTrim);
    stile.position.set(sx * (L.sashW * 0.5 - stileW * 0.5), 0, 0);
    sashOff.add(stile);
  }
  stileGeo.dispose();

  const sashHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sashW * 0.58, 0.018 * S, 0.034 * S, 0.006 * S, 2, 2.4));
  const sashHandle = markNamedPart(makeMesh('hood_sash_handle', sashHandleGeo, matSteel));
  sashHandle.position.set(0, -L.sashH * 0.5 + railH * 0.5, 0.024 * S);
  sashHandleGeo.dispose();

  const glassGeo = makeRoundedBox(L.sashW - stileW * 2.1, stileH - 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  const sashGlass = markNamedPart(makeMesh('hood_sash_glass', glassGeo, matGlass, false));
  sashGlass.position.set(0, 0, 0);
  glassGeo.dispose();
  sashOff.add(sashBot, sashTop, sashHandle, sashGlass);

  // 6. Upper Exhaust Plenum Header, Cylindrical Exhaust Duct & Pressure Gauge
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012 * S, L.headerH, L.chamberD + 0.016 * S, 0.016 * S, 2, L.sm, 0.96));
  const headerMesh = markNamedPart(makeMesh('hood_exhaust_header', headerGeo, matTrim));
  headerMesh.position.set(0, L.workY + L.chamberH + L.headerH * 0.5 - 0.010 * S, -0.012 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerVentGeo = makeRecessedPanel(L.innerW * 0.72, L.headerH * 0.48, 0.022 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const headerVent = makeMesh('hood_header_intake_vent', headerVentGeo, matDark);
  headerVent.position.set(0, L.workY + L.chamberH + L.headerH * 0.50, L.chamberD * 0.5 - 0.002 * S);
  animGroup.add(headerVent);
  headerVentGeo.dispose();

  const ductGeo = makeLatheProfile([
    [0, 0], [L.rDuct * 1.24, 0], [L.rDuct * 1.24, 0.026 * S],
    [L.rDuct, 0.032 * S], [L.rDuct, L.ductH - 0.024 * S],
    [L.rDuct * 1.18, L.ductH - 0.020 * S], [L.rDuct * 1.18, L.ductH], [0, L.ductH]
  ], 16);
  const ductMesh = markNamedPart(makeMesh('hood_exhaust_duct', ductGeo, matSteel));
  ductMesh.position.set(0, L.headerTopY - 0.012 * S, -0.06 * S);
  animGroup.add(ductMesh);
  ductGeo.dispose();

  // Flange Bolts on Exhaust Collar
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  for (let bi = 0; bi < 6; bi++) {
    const ang = (bi / 6) * Math.PI * 2;
    const bolt = makeMesh(`hood_duct_bolt_${bi + 1}`, boltGeo, matDark);
    bolt.position.set(Math.cos(ang) * L.rDuct * 1.12, L.headerTopY + 0.020 * S, -0.06 * S + Math.sin(ang) * L.rDuct * 1.12);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Circular Differential Pressure Gauge on Upper Header
  const rGauge = 0.044 * S;
  const gaugeBodyGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.022 * S], [rGauge * 0.88, 0.026 * S], [0, 0.026 * S]], 14);
  const gaugeBody = markNamedPart(makeMesh('hood_pressure_gauge', gaugeBodyGeo, matSteel));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(-L.hoodW * 0.36, L.workY + L.chamberH + L.headerH * 0.50, L.chamberD * 0.5 + 0.004 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.68, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Pa', w * 0.5, h * 0.78, w * 0.45);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.20, metalness: 0.05 });
  mountSurfaceDecal('hood_pressure_gauge_dial', gaugeBody, matGaugeDecal, [rGauge * 1.68, rGauge * 1.68], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 7. Rear Service Panel, Utility Manifolds & Louvers (Back-3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.hoodW * 0.64, L.baseH * 0.68, 0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('hood_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.baseMidY, -L.hoodD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  for (const [pi, px] of [[1, -L.hoodW * 0.36], [2, -L.hoodW * 0.28]]) {
    makeStrutBetween(`hood_rear_utility_pipe_${pi}`,
      [px, L.plinthH + 0.08 * S, -L.hoodD * 0.5 - 0.022 * S],
      [px, L.workY + L.chamberH * 0.72, -L.hoodD * 0.5 - 0.022 * S],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
  }
  const rearBoxGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.048 * S, 0.010 * S, 1, 2.5);
  const rearBox = makeMesh('hood_rear_junction_box', rearBoxGeo, matDark);
  rearBox.position.set(L.hoodW * 0.32, L.workY + L.chamberH * 0.52, -L.chamberD * 0.5 - 0.026 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  // 8. Interior Lab Glassware & Magnetic Stirrer (Structure Knob)
  if (hasLabGlassware) {
    // Magnetic Stirrer Hotplate (Left-Center)
    const stirX = -L.innerW * 0.22;
    const stirZ = 0.02 * S;
    const stirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.20 * S, 0.010 * S, 2, 2.4));
    const stirBase = markNamedPart(makeMesh('lab_magnetic_stirrer', stirGeo, matBody));
    stirBase.position.set(stirX, L.workY + 0.024 * S, stirZ);
    const plateGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const stirPlate = makeMesh('lab_stirrer_plate', plateGeo, matEpoxy);
    stirPlate.position.set(stirX, L.workY + 0.046 * S, stirZ - 0.01 * S);
    animGroup.add(stirBase, stirPlate);
    stirGeo.dispose(); plateGeo.dispose();

    // Conical Erlenmeyer Flask + Glowing Reagent Liquid
    const rFlask = 0.056 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0], [rFlask, 0], [rFlask * 1.04, 0.016 * S],
      [rFlask * 0.34, 0.125 * S], [rFlask * 0.34, 0.175 * S],
      [rFlask * 0.42, 0.185 * S], [0, 0.185 * S]
    ], 14);
    const flaskMesh = markNamedPart(makeMesh('lab_erlenmeyer_flask', flaskGeo, matGlass, false));
    flaskMesh.position.set(stirX, L.workY + 0.058 * S, stirZ - 0.01 * S);
    const liqGeo = makeLatheProfile([
      [0, 0.006 * S], [rFlask * 0.88, 0.006 * S], [rFlask * 0.62, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const liqMesh = makeMesh('lab_flask_reagent', liqGeo, matLiquid, false);
    liqMesh.position.set(stirX, L.workY + 0.058 * S, stirZ - 0.01 * S);
    animGroup.add(flaskMesh, liqMesh);
    flaskGeo.dispose(); liqGeo.dispose();

    // Test Tube Rack + 4 Reagent Tubes (Center-Rear)
    const rackX = 0.08 * S;
    const rackZ = -0.04 * S;
    const rackSlabGeo = makeRoundedBox(0.22 * S, 0.016 * S, 0.068 * S, 0.004 * S, 1, 2.6);
    const rackBot = markNamedPart(makeMesh('lab_tube_rack_bot', rackSlabGeo, matSteel));
    rackBot.position.set(rackX, L.workY + 0.008 * S, rackZ);
    const rackTop = makeMesh('lab_tube_rack_top', rackSlabGeo, matSteel);
    rackTop.position.set(rackX, L.workY + 0.086 * S, rackZ);
    animGroup.add(rackBot, rackTop);
    rackSlabGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`lab_rack_post_${sx > 0 ? 'l' : 'r'}`,
        [rackX + sx * 0.092 * S, L.workY + 0.008 * S, rackZ],
        [rackX + sx * 0.092 * S, L.workY + 0.086 * S, rackZ],
        0.006 * S, matSteel, { parent: animGroup }
      );
    }

    const rTube = 0.012 * S;
    const tubeGeo = makeLatheProfile([[0, 0], [rTube, 0.010 * S], [rTube, 0.135 * S], [rTube * 1.18, 0.142 * S], [0, 0.142 * S]], 10);
    const tubeFillGeo = makeLatheProfile([[0, 0.008 * S], [rTube * 0.78, 0.014 * S], [rTube * 0.78, 0.072 * S], [0, 0.072 * S]], 8);
    const tubeMats = [matLiquid, matValveBlue, matValveYellow, matValveGreen];
    for (let ti = 0; ti < 4; ti++) {
      const tx = rackX + (-0.060 + ti * 0.040) * S;
      const tube = makeMesh(`lab_test_tube_${ti + 1}`, tubeGeo, matGlass, false);
      tube.position.set(tx, L.workY + 0.016 * S, rackZ);
      const fill = makeMesh(`lab_test_tube_fill_${ti + 1}`, tubeFillGeo, tubeMats[ti], false);
      fill.position.set(tx, L.workY + 0.016 * S, rackZ);
      animGroup.add(tube, fill);
    }
    tubeGeo.dispose(); tubeFillGeo.dispose();

    // Amber Chemical Reagent Bottle (Left-Rear)
    const botX = -L.innerW * 0.36;
    const botZ = -0.14 * S;
    const rBottle = 0.042 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, 0.115 * S],
      [rBottle * 0.42, 0.155 * S], [rBottle * 0.42, 0.185 * S], [0, 0.185 * S]
    ], 12);
    const bottleMesh = markNamedPart(makeMesh('lab_reagent_bottle', bottleGeo, matAmberGlass));
    bottleMesh.position.set(botX, L.workY, botZ);
    const capGeo = makeLatheProfile([[0, 0], [rBottle * 0.48, 0], [rBottle * 0.48, 0.026 * S], [0, 0.026 * S]], 10);
    const capMesh = makeMesh('lab_reagent_cap', capGeo, matValveBlue);
    capMesh.position.set(botX, L.workY + 0.175 * S, botZ);
    animGroup.add(bottleMesh, capMesh);
    bottleGeo.dispose(); capGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.workY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.06 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.workY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.workY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.ductTopY, -0.06 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fume_hood_main',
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