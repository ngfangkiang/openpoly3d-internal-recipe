// Asset: lab_storage_fridge | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical glass-door lab refrigerator with recessed cavity, shelves, vials, cryo drawer, and telemetry header
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'lab_storage_fridge',
  name: 'Lab Storage Fridge',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_fixture', 'customizable_colorway'],
  sceneTags: ['lab', 'fridge', 'hospital', 'clinic', 'medical', 'storage', 'science', 'cryo'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of middle interior shelf for sample trays or medical pickups',
    shelf_slot_1: 'Upper interior shelf anchor for reagent bottles or small containers',
    shelf_slot_2: 'Lower interior shelf anchor for specimen boxes or vials',
    top_stack: 'Top center of the upper header shroud for clipboards or small instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'stainless_lab', 'cryo_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.78,
      min: 1.45,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Lab Fridge',
      values: { colorway: 'clinical_white', accentColor: '', fridgeHeight: 1.78, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter-Height Unit',
      values: { colorway: 'clinical_white', accentColor: '', fridgeHeight: 1.45, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Stainless Bio-Bank',
      values: { colorway: 'stainless_lab', accentColor: '', fridgeHeight: 2.05, shelfTiers: 4, openAmount: 0.65, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Cryo Unit',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', fridgeHeight: 1.85, shelfTiers: 3, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Density Reagent Vault',
      values: { colorway: 'stainless_lab', accentColor: '#3FB950', fridgeHeight: 1.65, shelfTiers: 4, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'clinical_centrifuge_bench',
    'bio_sample_rack_set',
    'medical_utility_cart',
    'lab_fume_hood_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'stainless_lab', 'cryo_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fridgeHeight = clamp(options.fridgeHeight, 1.45, 2.05, 1.78);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, fridgeHeight, shelfTiers, openAmount, nightMode, scale: S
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
      body: '#EBF0F5', liner: '#DDE7EE', frame: '#363E4A', steel: '#C2CDD8',
      rubber: '#262B33', rack: '#2F7EC4', vialA: '#00C2D1', vialB: '#FF7058', glow: '#00E5FF'
    },
    stainless_lab: {
      body: '#B7C3CE', liner: '#D4DFE8', frame: '#2B313B', steel: '#D3DDE6',
      rubber: '#22272F', rack: '#2C8C68', vialA: '#3FB950', vialB: '#F2B83B', glow: '#3FB950'
    },
    cryo_slate: {
      body: '#475261', liner: '#C5D3DF', frame: '#232832', steel: '#B0BCC8',
      rubber: '#1C2028', rack: '#3969B8', vialA: '#38B6FF', vialB: '#FF5C8A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = fridgeHeight * S;
  const casterH = 0.068 * S;
  const plinthH = 0.145 * S;
  const headerH = 0.215 * S;
  const bodyW = 0.78 * S;
  const bodyD = 0.70 * S;
  const wallThick = 0.052 * S;
  const bodyH = totalH - casterH - plinthH - headerH;
  const cavityW = bodyW - wallThick * 2;
  const cavityH = bodyH - wallThick * 2;
  const cavityDepth = bodyD - 0.078 * S;
  const bodyBotY = casterH + plinthH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const headerCenterY = bodyBotY + bodyH + headerH * 0.5;
  const doorW = bodyW - 0.016 * S;
  const doorH = bodyH - 0.016 * S;
  const doorThick = 0.044 * S;
  const drawerH = 0.175 * S;
  const drawerW = cavityW - 0.036 * S;
  const drawerD = cavityDepth - 0.075 * S;
  const drawerStroke = 0.34 * S;

  const L = strictLayout({
    S, totalH, casterH, plinthH, headerH, bodyW, bodyH, bodyD, wallThick,
    cavityW, cavityH, cavityDepth, bodyBotY, bodyCenterY, headerCenterY,
    doorW, doorH, doorThick, drawerH, drawerW, drawerD, drawerStroke, shelfTiers
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_fridge_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'stainless_lab' ? 0.30 : 0.40,
    metalness: colorway === 'stainless_lab' ? 0.44 : 0.08,
    hdrMetalness: colorway === 'stainless_lab' ? 0.82 : 0.18,
    microKind: 'panel_lines'
  });
  const matLiner = makeMat('mat_fridge_liner', 'primary_surface', {
    color: pal.liner, roughness: 0.44, metalness: 0.04
  });
  const matFrame = makeMat('mat_fridge_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_fridge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fridge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matRack = makeMat('mat_fridge_rack', 'secondary_trim', {
    color: pal.rack, roughness: 0.54, metalness: 0.03
  });
  const matVialA = makeMat('mat_reagent_a', 'cloth_accent', {
    color: pal.vialA, roughness: 0.14, metalness: 0.08
  });
  const matVialB = makeMat('mat_reagent_b', 'cloth_accent', {
    color: pal.vialB, roughness: 0.14, metalness: 0.08
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_fridge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fridge_body) {
      matByName.mat_fridge_body.color.set(p.body);
      setBasePbr(matByName.mat_fridge_body, {
        roughness: applied.colorway === 'stainless_lab' ? 0.30 : 0.40,
        metalness: applied.colorway === 'stainless_lab' ? 0.44 : 0.08,
        hdrMetalness: applied.colorway === 'stainless_lab' ? 0.82 : 0.18
      });
    }
    if (matByName.mat_fridge_liner) matByName.mat_fridge_liner.color.set(p.liner);
    if (matByName.mat_fridge_frame) matByName.mat_fridge_frame.color.set(p.frame);
    if (matByName.mat_fridge_steel) matByName.mat_fridge_steel.color.set(p.steel);
    if (matByName.mat_fridge_rubber) matByName.mat_fridge_rubber.color.set(p.rubber);
    if (matByName.mat_fridge_rack) matByName.mat_fridge_rack.color.set(p.rack);
    if (matByName.mat_reagent_a) matByName.mat_reagent_a.color.set(p.vialA);
    if (matByName.mat_reagent_b) matByName.mat_reagent_b.color.set(p.vialB);
    if (matByName.mat_fridge_glow) {
      matByName.mat_fridge_glow.color.set(g);
      setDayEmissive(matByName.mat_fridge_glow, g, 0.32);
      setNightEmissive(matByName.mat_fridge_glow, g, 1.45);
    }
  });

  // 1. Casters & Ventilated Compressor Plinth
  const rCaster = 0.024 * S;
  const casterWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [rCaster * 0.82, -0.014 * S], [rCaster, -0.008 * S],
    [rCaster, 0.008 * S], [rCaster * 0.82, 0.014 * S], [0, 0.014 * S]
  ], 12);
  casterWheelGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.046 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.085 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.085 * S);
      const wheel = makeMesh(`fridge_caster_wheel_${tag}`, casterWheelGeo, matRubber);
      wheel.position.set(cx, rCaster, cz);
      const fork = makeMesh(`fridge_caster_fork_${tag}`, casterForkGeo, matFrame);
      fork.position.set(cx, L.casterH - 0.018 * S, cz);
      animGroup.add(wheel, fork);
    }
  }
  casterWheelGeo.dispose();
  casterForkGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.plinthH, L.bodyD - 0.012 * S, 0.014 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('fridge_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const grilleW = L.bodyW * 0.78;
  const grilleH = L.plinthH * 0.62;
  const grilleBayGeo = makeRecessedPanel(grilleW, grilleH, 0.028 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
  const grilleBay = makeMesh('fridge_front_grille_bay', grilleBayGeo, matRubber);
  grilleBay.position.set(0, L.casterH + L.plinthH * 0.5, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(grilleBay);
  grilleBayGeo.dispose();

  const louverGeo = makeRoundedBox(grilleW - 0.036 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`fridge_grille_slat_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.casterH + L.plinthH * (0.34 + i * 0.16), L.bodyD * 0.5 + 0.006 * S);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 2. Main Insulated Cabinet Shell (True Hollow +Z Recessed Cavity)
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('fridge_cabinet_shell', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.cavityW - 0.012 * S, L.cavityH - 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const innerBack = makeMesh('fridge_inner_liner_back', innerBackGeo, matLiner);
  innerBack.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.086 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  // Interior LED Cold-Light Bar & Side Shelf Tracks
  const ledHousingGeo = makeRoundedBox(L.cavityW * 0.72, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.6);
  const ledHousing = makeMesh('fridge_interior_led_housing', ledHousingGeo, matFrame);
  ledHousing.position.set(0, L.bodyBotY + L.bodyH - L.wallThick - 0.014 * S, L.bodyD * 0.5 - 0.16 * S);
  const ledStripGeo = makeRoundedBox(L.cavityW * 0.66, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('fridge_interior_led_bar', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.bodyBotY + L.bodyH - L.wallThick - 0.024 * S, L.bodyD * 0.5 - 0.16 * S);
  animGroup.add(ledHousing, ledStrip);
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  const railGeo = makeRoundedBox(0.012 * S, L.cavityH - 0.06 * S, 0.024 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`fridge_shelf_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
      rail.position.set(sx * (L.cavityW * 0.5 - 0.008 * S), L.bodyCenterY, sz * (L.cavityDepth * 0.30));
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  // 3. Upper Telemetry Header Canopy & Digital Display
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.headerH, L.bodyD + 0.008 * S, 0.018 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('fridge_header_canopy', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const bezelW = L.bodyW * 0.66;
  const bezelH = L.headerH * 0.60;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.028 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('fridge_telemetry_bezel', bezelGeo, matFrame));
  bezelMesh.position.set(-0.045 * S, L.headerCenterY, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_fridge_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('4.0°C', 24, h * 0.48, w * 0.48);
    ctx2d.fillStyle = '#9BC2DB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LAB COLD STORAGE', 26, h * 0.82, w * 0.55);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LOCKED · OK', w - 24, h * 0.30, w * 0.38);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.58, h * 0.66);
    ctx2d.lineTo(w * 0.66, h * 0.62);
    ctx2d.lineTo(w * 0.74, h * 0.68);
    ctx2d.lineTo(w * 0.84, h * 0.58);
    ctx2d.lineTo(w - 24, h * 0.60);
    ctx2d.stroke();
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('fridge_temp_display', bezelMesh, matDisplayDecal, [bezelW - 0.044 * S, bezelH - 0.036 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Control buttons, keylock & status LED bar on header right
  const btnGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`fridge_ctrl_btn_${b + 1}`, btnGeo, b === 0 ? matGlow : matSteel, b !== 0);
    btn.position.set(L.bodyW * 0.5 - 0.105 * S + b * 0.032 * S, L.headerCenterY + 0.024 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const lockCylGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 12);
  lockCylGeo.rotateX(Math.PI * 0.5);
  const lockCyl = makeMesh('fridge_header_keylock', lockCylGeo, matSteel);
  lockCyl.position.set(L.bodyW * 0.5 - 0.072 * S, L.headerCenterY - 0.032 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const headerLedGeo = makeRoundedBox(L.bodyW * 0.82, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const headerLed = makeMesh('fridge_status_led_strip', headerLedGeo, matGlow, false);
  headerLed.position.set(0, L.headerCenterY + L.headerH * 0.42, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(headerLed);
  headerLedGeo.dispose();

  // Top-down detail: compressor vent shroud + asymmetric wireless data-logger pod
  const topShroudGeo = makeRoundedBox(L.bodyW * 0.72, 0.028 * S, L.bodyD * 0.58, 0.010 * S, 1, 2.6);
  const topShroud = makeMesh('fridge_top_shroud', topShroudGeo, matFrame);
  topShroud.position.set(-0.04 * S, L.totalH + 0.012 * S, -0.06 * S);
  const loggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.13 * S, 0.010 * S, 2, 2.5));
  const loggerPod = makeMesh('fridge_top_datalogger', loggerGeo, matSteel);
  loggerPod.position.set(L.bodyW * 0.34, L.totalH + 0.020 * S, -0.14 * S);
  const antGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.005 * S, 0.11 * S], [0, 0.11 * S]], 8);
  const antMesh = makeMesh('fridge_datalogger_antenna', antGeo, matFrame);
  antMesh.position.set(L.bodyW * 0.36, L.totalH + 0.038 * S, -0.17 * S);
  animGroup.add(topShroud, loggerPod, antMesh);
  topShroudGeo.dispose();
  loggerGeo.dispose();
  antGeo.dispose();

  // 4. Interior Shelves, Reagent Bottles & Sample Racks (Driven by shelfTiers)
  const drawerTopY = L.bodyBotY + L.wallThick + L.drawerH + 0.036 * S;
  const shelfTopMaxY = L.bodyBotY + L.bodyH - L.wallThick - 0.14 * S;
  const shelfSpanY = shelfTopMaxY - drawerTopY;

  const shelfFrameGeo = makeRoundedBox(L.cavityW - 0.022 * S, 0.016 * S, L.cavityDepth - 0.075 * S, 0.004 * S, 1, 2.6);
  const shelfGlassGeo = makeRoundedBox(L.cavityW - 0.056 * S, 0.008 * S, L.cavityDepth - 0.105 * S, 0.002 * S, 1, 2.6);
  const rackBaseGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.12 * S, 0.006 * S, 1, 2.6);
  const rVial = 0.014 * S;
  const vialGeo = makeLatheProfile([
    [0, 0], [rVial, 0], [rVial, 0.078 * S], [rVial * 0.72, 0.088 * S], [rVial * 0.72, 0.102 * S], [0, 0.102 * S]
  ], 10);
  const rBottle = 0.034 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, 0.095 * S], [rBottle * 0.48, 0.132 * S], [rBottle * 0.48, 0.155 * S], [0, 0.155 * S]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0], [rBottle * 0.56, 0], [rBottle * 0.56, 0.024 * S], [0, 0.024 * S]
  ], 10);

  const shelfYs = [];
  for (let t = 0; t < L.shelfTiers; t++) {
    const frac = L.shelfTiers === 1 ? 0.5 : t / (L.shelfTiers - 1);
    const sy = drawerTopY + frac * shelfSpanY;
    shelfYs.push(sy);
    const sFrame = markNamedPart(makeMesh(`fridge_shelf_frame_${t + 1}`, shelfFrameGeo, matSteel));
    sFrame.position.set(0, sy, 0.015 * S);
    const sGlass = makeMesh(`fridge_shelf_glass_${t + 1}`, shelfGlassGeo, matGlass, false);
    sGlass.position.set(0, sy + 0.003 * S, 0.015 * S);
    animGroup.add(sFrame, sGlass);

    // Sample rack + 3 vials on viewer-left, 2 reagent bottles on viewer-right
    const rackX = -L.cavityW * 0.24;
    const rackZ = 0.02 * S;
    const rack = makeMesh(`fridge_sample_rack_${t + 1}`, rackBaseGeo, matRack);
    rack.position.set(rackX, sy + 0.022 * S, rackZ);
    animGroup.add(rack);
    for (let v = 0; v < 3; v++) {
      const vx = rackX + (v - 1) * 0.044 * S;
      const vial = makeMesh(`fridge_vial_${t + 1}_${v + 1}`, vialGeo, (t + v) % 2 === 0 ? matVialA : matVialB);
      vial.position.set(vx, sy + 0.018 * S, rackZ);
      animGroup.add(vial);
    }

    for (let b = 0; b < 2; b++) {
      const bx = L.cavityW * (0.14 + b * 0.18);
      const bz = (b === 0 ? -0.04 : 0.06) * S;
      const bot = makeMesh(`fridge_reagent_bottle_${t + 1}_${b + 1}`, bottleGeo, b === 0 ? matVialB : matVialA);
      bot.position.set(bx, sy + 0.008 * S, bz);
      const cap = makeMesh(`fridge_reagent_cap_${t + 1}_${b + 1}`, capGeo, matFrame);
      cap.position.set(bx, sy + 0.156 * S, bz);
      animGroup.add(bot, cap);
    }
  }
  shelfFrameGeo.dispose();
  shelfGlassGeo.dispose();
  rackBaseGeo.dispose();
  vialGeo.dispose();
  bottleGeo.dispose();
  capGeo.dispose();

  // 5. Bottom Sliding Cryo Specimen Drawer (Prismatic Slide)
  const drawerY = L.bodyBotY + L.wallThick + L.drawerH * 0.5 + 0.008 * S;
  const drawerPreviewSlide = Math.max(0, (openAmount - 0.30) / 0.70) * 0.52 * L.drawerStroke;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [0, drawerY, L.bodyD * 0.5 - 0.065 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: drawerPreviewSlide / L.drawerStroke
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cryo_offset', { pos: [0, 0, drawerPreviewSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('fridge_cryo_drawer_box', drawerBoxGeo, matLiner));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.006 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const drawerFace = makeMesh('fridge_cryo_drawer_front', drawerFaceGeo, matRack);
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerPullGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6);
  const drawerPull = makeMesh('fridge_cryo_drawer_pull', drawerPullGeo, matSteel);
  drawerPull.position.set(0, 0.024 * S, 0.020 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose();
  drawerFaceGeo.dispose();
  drawerPullGeo.dispose();

  // 6. Articulated Glass-Front Lab Door (Hinged on -X, Swings Outward with -Y)
  const hingeX = -L.bodyW * 0.5 + 0.012 * S;
  const hingeZ = L.bodyD * 0.5 + 0.012 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.bodyCenterY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const stileW = 0.068 * S;
  const topRailH = 0.088 * S;
  const botRailH = 0.215 * S;
  const winW = L.doorW - stileW * 2;
  const winH = L.doorH - topRailH - botRailH;
  const winCenterY = (botRailH - topRailH) * 0.5;
  const doorMidX = L.doorW * 0.5 - 0.004 * S;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.010 * S, 2, smooth));
  const leftStile = markNamedPart(makeMesh('fridge_door_stile_l', stileGeo, matFrame));
  leftStile.position.set(stileW * 0.5 - 0.004 * S, 0, L.doorThick * 0.5);
  const rightStile = makeMesh('fridge_door_stile_r', stileGeo, matFrame);
  rightStile.position.set(L.doorW - stileW * 0.5 - 0.004 * S, 0, L.doorThick * 0.5);

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.012 * S, topRailH, L.doorThick, 0.009 * S, 2, smooth));
  const topRail = makeMesh('fridge_door_rail_top', topRailGeo, matFrame);
  topRail.position.set(doorMidX, L.doorH * 0.5 - topRailH * 0.5, L.doorThick * 0.5);

  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.012 * S, botRailH, L.doorThick, 0.010 * S, 2, smooth));
  const botRail = markNamedPart(makeMesh('fridge_door_kickpanel', botRailGeo, matBody));
  botRail.position.set(doorMidX, -L.doorH * 0.5 + botRailH * 0.5, L.doorThick * 0.5);

  const glassPaneGeo = makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const glassPane = markNamedPart(makeMesh('fridge_door_glass_pane', glassPaneGeo, matGlass, false));
  glassPane.position.set(doorMidX, winCenterY, L.doorThick * 0.5);

  // Magnetic rubber perimeter gasket on inner face of door
  const gasketSideGeo = makeRoundedBox(0.020 * S, L.doorH - 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const gasketL = makeMesh('fridge_gasket_l', gasketSideGeo, matRubber);
  gasketL.position.set(0.024 * S, 0, -0.003 * S);
  const gasketR = makeMesh('fridge_gasket_r', gasketSideGeo, matRubber);
  gasketR.position.set(L.doorW - 0.032 * S, 0, -0.003 * S);
  const gasketHorizGeo = makeRoundedBox(L.doorW - 0.036 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const gasketT = makeMesh('fridge_gasket_top', gasketHorizGeo, matRubber);
  gasketT.position.set(doorMidX, L.doorH * 0.5 - 0.024 * S, -0.003 * S);
  const gasketB = makeMesh('fridge_gasket_bot', gasketHorizGeo, matRubber);
  gasketB.position.set(doorMidX, -L.doorH * 0.5 + 0.024 * S, -0.003 * S);

  // Full-height ergonomic stainless door handle + hinge knuckles
  const handleLen = L.doorH * 0.56;
  const handleX = L.doorW - 0.038 * S;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, handleLen, 0.022 * S, 0.008 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('fridge_door_handle_bar', handleBarGeo, matSteel));
  handleBar.position.set(handleX, 0.04 * S, L.doorThick + 0.044 * S);
  doorOff.add(leftStile, rightStile, topRail, botRail, glassPane, gasketL, gasketR, gasketT, gasketB, handleBar);

  for (const hy of [0.04 * S + handleLen * 0.38, 0.04 * S - handleLen * 0.38]) {
    makeStrutBetween(
      `fridge_handle_standoff_${hy > 0 ? 'top' : 'bot'}`,
      [handleX, hy, L.doorThick - 0.008 * S],
      [handleX, hy, L.doorThick + 0.044 * S],
      0.010 * S, matSteel, { parent: doorOff, embed: 0.008 * S }
    );
  }
  stileGeo.dispose(); topRailGeo.dispose(); botRailGeo.dispose(); glassPaneGeo.dispose();
  gasketSideGeo.dispose(); gasketHorizGeo.dispose(); handleBarGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const hy of [L.bodyBotY + 0.08 * S, L.bodyBotY + L.bodyH - 0.08 * S]) {
    const knuckle = makeMesh(`fridge_hinge_knuckle_${hy > L.bodyCenterY ? 'top' : 'bot'}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hingeX, hy, hingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Clinical Cold-Storage Badge Decal on Door Kick-Panel
  const matBadgeDecal = makeCanvasDecal('mat_fridge_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00B8D4';
    ctx2d.fillRect(0, 0, 18, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIO-LAB 2°C~8°C', 32, h * 0.38, w - 48);
    ctx2d.fillStyle = '#9BC2DB';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('MEDICAL GRADE · DO NOT UNPLUG', 32, h * 0.72, w - 48);
  }, { width: 384, height: 112, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('fridge_door_badge', botRail, matBadgeDecal, [0.32 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: doorOff
  });

  // 7. Rear Service Panel, Condenser Coil & Power Cleat (Back-3/4 Polish)
  const rearZ = -L.bodyD * 0.5;
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.34, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('fridge_rear_service_bay', rearBayGeo, matFrame));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.bodyBotY + L.bodyH * 0.22, rearZ - 0.016 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const coilPts = [];
  const coilW = L.bodyW * 0.34;
  const coilBotY = L.bodyBotY + L.bodyH * 0.44;
  const coilTopY = L.bodyBotY + L.bodyH * 0.90;
  const coilRows = 5;
  for (let r = 0; r < coilRows; r++) {
    const ry = coilBotY + (r / (coilRows - 1)) * (coilTopY - coilBotY);
    const dir = r % 2 === 0 ? 1 : -1;
    coilPts.push([-dir * coilW, ry, rearZ - 0.022 * S], [dir * coilW, ry, rearZ - 0.022 * S]);
  }
  const rCoil = 0.0085 * S;
  const coilGeo = makeTaperedTube(coilPts, rCoil, 44, 6);
  const coilMesh = markNamedPart(makeMesh('fridge_rear_condenser_coil', coilGeo, matFrame));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  for (const cx of [-coilW * 0.72, coilW * 0.72]) {
    makeStrutBetween(
      `fridge_coil_bracket_${cx > 0 ? 'l' : 'r'}`,
      [cx, coilBotY - 0.02 * S, rearZ - 0.004 * S],
      [cx, coilTopY + 0.02 * S, rearZ - 0.004 * S],
      0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
    );
  }

  const powerBoxGeo = makeRoundedBox(0.10 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  const powerBox = makeMesh('fridge_rear_power_box', powerBoxGeo, matRubber);
  powerBox.position.set(L.bodyW * 0.26, L.casterH + L.plinthH * 0.55, rearZ - 0.014 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  const midShelfY = shelfYs[Math.floor(shelfYs.length / 2)] || L.bodyCenterY;
  const topShelfY = shelfYs[shelfYs.length - 1] || (L.bodyCenterY + 0.25 * S);
  const botShelfY = shelfYs[0] || (L.bodyCenterY - 0.20 * S);

  addSocket('interior_socket', animGroup, [0, midShelfY + 0.012 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('shelf_slot_1', animGroup, [0, topShelfY + 0.012 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('shelf_slot_2', animGroup, [0, botShelfY + 0.012 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-0.06 * S, L.totalH + 0.026 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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