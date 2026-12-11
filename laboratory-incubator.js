// Asset: laboratory_incubator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Standing CO2 laboratory incubator with recessed stainless chamber, hinged glass door, shelves, cultures & OLED telemetry.

export const meta = {
  id: 'laboratory_incubator',
  name: 'Laboratory Incubator',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'laboratory_equipment', 'customizable_colorway'],
  sceneTags: ['laboratory', 'incubator', 'medical', 'hospital', 'clinic', 'science', 'cabinet', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the incubator for stacking clipboards, timers, or reagent bottles',
    interior_socket: 'Center incubation chamber shelf for petri dishes or culture flasks',
    slot_1: 'Upper stainless shelf slot for sample trays',
    slot_2: 'Lower stainless shelf slot for Erlenmeyer flasks or humidified cultures'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'bio_teal', 'sterile_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.92,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical CO2 Incubator',
      values: { colorway: 'clinical_white', accentColor: '', cabinetWidth: 0.72, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Bio-Unit',
      values: { colorway: 'bio_teal', accentColor: '', cabinetWidth: 0.58, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 4-Tier Graphite Lab',
      values: { colorway: 'sterile_graphite', accentColor: '', cabinetWidth: 0.92, shelfTiers: 4, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Sterile Monitoring',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', cabinetWidth: 0.76, shelfTiers: 3, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bio-Teal Unit',
      values: { colorway: 'bio_teal', accentColor: '#3FB950', cabinetWidth: 0.84, shelfTiers: 2, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge',
    'medical_supply_cart',
    'biosafety_cabinet',
    'laboratory_microscope_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'bio_teal', 'sterile_graphite'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.92, 0.72);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, shelfTiers, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white:   { shell: '#E9EEF2', trim: '#2B5B84', console: '#262E38', steel: '#B8C4D0', rubber: '#2A3038', brass: '#D4A24C', led: '#00E5FF', brothA: '#FF9E2C', brothB: '#3FB950' },
    bio_teal:         { shell: '#D8ECEB', trim: '#1F7A7A', console: '#1E2D32', steel: '#B5C4CA', rubber: '#263033', brass: '#D4A24C', led: '#3FB950', brothA: '#FF6B6B', brothB: '#00C2D1' },
    sterile_graphite: { shell: '#525B66', trim: '#323A44', console: '#1D2229', steel: '#C2CDD8', rubber: '#22262C', brass: '#D8AA54', led: '#FF9E2C', brothA: '#00E5FF', brothB: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.45;

  const cabW = cabinetWidth * S;
  const cabD = 0.64 * S;
  const footH = 0.064 * S;
  const plinthH = 0.082 * S;
  const chamberH = 0.84 * S;
  const headerH = 0.24 * S;
  const wallThick = 0.056 * S;
  const innerW = cabW - wallThick * 2;
  const innerH = chamberH - wallThick * 2;
  const chamberRecessD = cabD - 0.075 * S;
  const chamberBotY = footH + plinthH;
  const chamberMidY = chamberBotY + chamberH * 0.5;
  const headerBotY = chamberBotY + chamberH;
  const totalH = headerBotY + headerH;
  const doorThick = 0.044 * S;
  const doorRailW = 0.068 * S;
  const rFoot = 0.032 * S;
  const rGauge = 0.044 * S;
  const rHinge = 0.015 * S;
  const rKnob = 0.020 * S;
  const rBeacon = 0.024 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, chamberH, headerH, wallThick,
    innerW, innerH, chamberRecessD, chamberBotY, chamberMidY, headerBotY, totalH,
    doorThick, doorRailW, rFoot, rGauge, rHinge, rKnob, rBeacon, shelfTiers
  });

  const matShell = makeMat('mat_inc_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_inc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.08
  });
  const matConsole = makeMat('mat_inc_console', 'secondary_trim', {
    color: pal.console, roughness: 0.58, metalness: 0.10
  });
  const matSteel = makeMat('mat_inc_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_inc_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_inc_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_inc_glass', 'glass_clear', {
    color: '#9EDAF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_inc_water', 'secondary_trim', {
    color: '#4AA8C8', roughness: 0.10, metalness: 0.10
  });
  const matBrothA = makeMat('mat_inc_broth_a', 'secondary_trim', {
    color: pal.brothA, roughness: 0.16, metalness: 0.04
  });
  const matBrothB = makeMat('mat_inc_broth_b', 'secondary_trim', {
    color: pal.brothB, roughness: 0.16, metalness: 0.04
  });
  const matLed = makeMat('mat_inc_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_inc_oled_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A66';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('37.0°C', 28, 96, 265);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText('CO2 5.0%', 28, 160, 220);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('RH 95%', 28, 212, 180);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(310, 175);
    ctx2d.lineTo(350, 165);
    ctx2d.lineTo(385, 170);
    ctx2d.lineTo(425, 160);
    ctx2d.lineTo(478, 162);
    ctx2d.stroke();
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STERILE OK', 308, 72, 176);
    ctx2d.fillStyle = '#1C3648';
    ctx2d.fillRect(308, 92, 174, 34);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(312, 96, 138, 26);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#58C8E8', emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#58C8E8', dayEmissiveIntensity: 0.45,
    nightEmissive: '#58C8E8', nightEmissiveIntensity: 1.15
  });

  const matGaugeDecal = makeCanvasDecal('mat_inc_co2_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#263038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#263038';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#263038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CO2 BAR', cx, cy + rad * 0.52, rad * 1.2);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.45, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#263038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_inc_shell) matByName.mat_inc_shell.color.set(p.shell);
    if (matByName.mat_inc_trim) matByName.mat_inc_trim.color.set(p.trim);
    if (matByName.mat_inc_console) matByName.mat_inc_console.color.set(p.console);
    if (matByName.mat_inc_steel) matByName.mat_inc_steel.color.set(p.steel);
    if (matByName.mat_inc_rubber) matByName.mat_inc_rubber.color.set(p.rubber);
    if (matByName.mat_inc_broth_a) matByName.mat_inc_broth_a.color.set(p.brothA);
    if (matByName.mat_inc_broth_b) matByName.mat_inc_broth_b.color.set(p.brothB);
    if (matByName.mat_inc_led) {
      matByName.mat_inc_led.color.set(gHex);
      setDayEmissive(matByName.mat_inc_led, gHex, 0.30);
      setNightEmissive(matByName.mat_inc_led, gHex, 1.45);
    }
    if (matByName.mat_inc_oled_screen) {
      setDayEmissive(matByName.mat_inc_oled_screen, '#58C8E8', 0.45);
      setNightEmissive(matByName.mat_inc_oled_screen, '#58C8E8', 1.15);
    }
  });

  // 1. Leveling feet & recessed base plinth
  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, 0.022 * S], [L.rFoot * 0.52, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const footStemGeo = makeLatheProfile([
    [0, 0.020 * S], [L.rFoot * 0.36, 0.020 * S], [L.rFoot * 0.42, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.075 * S);
      const fz = sz * (L.cabD * 0.5 - 0.075 * S);
      const pad = makeMesh(`incubator_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      const stem = makeMesh(`incubator_foot_stem_${tag}`, footStemGeo, matSteel);
      stem.position.set(fx, 0, fz);
      animGroup.add(pad, stem);
    }
  }
  footPadGeo.dispose(); footStemGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'incubator_base_plinth',
    makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.024 * S, 0.012 * S, 2, smooth),
    matConsole
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const plinthVent = makeMesh(
    'incubator_plinth_intake',
    makeRecessedPanel(L.cabW * 0.62, L.plinthH * 0.56, 0.022 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
    matSteel
  );
  plinthVent.position.set(0, L.footH + L.plinthH * 0.5, (L.cabD - 0.024 * S) * 0.5 + 0.004 * S);
  animGroup.add(plinthVent);

  // 2. Main hollow incubation chamber body
  const chamberGeo = makeRecessedPanel(
    L.cabW, L.chamberH, L.cabD,
    L.wallThick, L.chamberRecessD, 0.014 * S,
    { upAxis: '+z' }
  );
  const chamberMesh = markNamedPart(makeMesh('incubator_chamber_body', chamberGeo, matShell));
  chamberMesh.position.set(0, L.chamberMidY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const innerBackZ = -L.cabD * 0.5 + (L.cabD - L.chamberRecessD);
  const innerLinerBack = makeMesh(
    'incubator_inner_back_liner',
    makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.012 * S, 0.004 * S, 1, 2.6),
    matSteel
  );
  innerLinerBack.position.set(0, L.chamberMidY, innerBackZ + 0.008 * S);
  animGroup.add(innerLinerBack);

  const chamberLightBar = makeMesh(
    'incubator_chamber_light',
    makeRoundedBox(L.innerW * 0.64, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.4),
    matLed,
    false
  );
  chamberLightBar.position.set(0, L.chamberBotY + L.chamberH - L.wallThick - 0.009 * S, 0.06 * S);
  animGroup.add(chamberLightBar);

  // Humidification water pan at bottom of chamber
  const panW = L.innerW * 0.66;
  const panD = L.chamberRecessD * 0.56;
  const panH = 0.038 * S;
  const panBotY = L.chamberBotY + L.wallThick;
  const waterPan = markNamedPart(makeMesh(
    'incubator_water_pan',
    makeRecessedPanel(panW, panH, panD, 0.012 * S, panH * 0.72, 0.004 * S, { upAxis: '+y' }),
    matSteel
  ));
  waterPan.position.set(0, panBotY + panH * 0.5 + 0.002 * S, -0.02 * S);
  const waterSurf = makeMesh(
    'incubator_water_surface',
    makeRoundedBox(panW - 0.028 * S, 0.014 * S, panD - 0.028 * S, 0.003 * S, 1, 2.5),
    matWater
  );
  waterSurf.position.set(0, panBotY + panH * 0.52, -0.02 * S);
  animGroup.add(waterPan, waterSurf);

  // 3. Shelves & culture samples (driven by shelfTiers structure knob)
  const shelfStartY = panBotY + panH + 0.075 * S;
  const shelfTopY = L.chamberBotY + L.chamberH - L.wallThick - 0.105 * S;
  const shelfSpanY = Math.max(0.18 * S, shelfTopY - shelfStartY);
  const shelfD = L.chamberRecessD - 0.08 * S;
  const shelfZ = innerBackZ + 0.03 * S + shelfD * 0.5;

  const railGeo = makeRoundedBox(0.016 * S, 0.014 * S, shelfD, 0.003 * S, 1, 2.5);
  const flaskBodyGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.018 * S, 0.088 * S],
    [0.018 * S, 0.126 * S], [0.022 * S, 0.132 * S], [0, 0.132 * S]
  ], 12);
  const flaskLiquidGeo = makeLatheProfile([
    [0, 0.004 * S], [0.039 * S, 0.004 * S], [0.040 * S, 0.014 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const flaskPlugGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.017 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const petriBaseGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const petriLidGeo = makeLatheProfile([
    [0, 0.012 * S], [0.049 * S, 0.012 * S], [0.049 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);

  const shelfHeights = [];
  for (let i = 0; i < L.shelfTiers; i++) {
    const frac = L.shelfTiers === 1 ? 0.5 : i / (L.shelfTiers - 1);
    const sy = shelfStartY + frac * shelfSpanY;
    shelfHeights.push(sy);

    for (const sx of [-1, 1]) {
      const rail = makeMesh(`incubator_shelf_rail_${i + 1}_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
      rail.position.set(sx * (L.innerW * 0.5 - 0.010 * S), sy - 0.010 * S, shelfZ);
      animGroup.add(rail);
    }

    const shelf = markNamedPart(makeMesh(
      `incubator_shelf_${i + 1}`,
      makeRoundedBox(L.innerW - 0.024 * S, 0.012 * S, shelfD, 0.004 * S, 1, 2.6),
      matSteel
    ));
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);

    const sampleY = sy + 0.006 * S;
    if (i === 0) {
      // Lower tier: pair of Erlenmeyer culture flasks
      for (const [fIdx, fx, fz, fMat] of [
        [1, -L.innerW * 0.22, shelfZ + 0.02 * S, matBrothA],
        [2, L.innerW * 0.16, shelfZ - 0.03 * S, matBrothB]
      ]) {
        const liq = makeMesh(`incubator_flask_broth_${fIdx}`, flaskLiquidGeo, fMat);
        liq.position.set(fx, sampleY, fz);
        const glass = makeMesh(`incubator_flask_glass_${fIdx}`, flaskBodyGeo, matGlass, false);
        glass.position.set(fx, sampleY, fz);
        const plug = makeMesh(`incubator_flask_plug_${fIdx}`, flaskPlugGeo, matRubber);
        plug.position.set(fx, sampleY + 0.122 * S, fz);
        animGroup.add(liq, glass, plug);
      }
    } else if (i === 1) {
      // Middle tier: petri dish stacks
      for (const [pIdx, px, pz, stackH, pMat] of [
        [1, -L.innerW * 0.24, shelfZ + 0.04 * S, 0, matBrothB],
        [2, -L.innerW * 0.24, shelfZ + 0.04 * S, 0.021 * S, matBrothA],
        [3, 0.02 * S, shelfZ - 0.02 * S, 0, matBrothA],
        [4, L.innerW * 0.25, shelfZ + 0.03 * S, 0, matBrothB]
      ]) {
        const dish = makeMesh(`incubator_petri_agar_${pIdx}`, petriBaseGeo, pMat);
        dish.position.set(px, sampleY + stackH, pz);
        const lid = makeMesh(`incubator_petri_lid_${pIdx}`, petriLidGeo, matGlass, false);
        lid.position.set(px, sampleY + stackH, pz);
        animGroup.add(dish, lid);
      }
    } else {
      // Upper tiers: 96-well microplate tray & petri dish
      const tray = makeMesh(
        `incubator_microplate_${i + 1}`,
        makeRecessedPanel(0.14 * S, 0.022 * S, 0.10 * S, 0.010 * S, 0.014 * S, 0.003 * S, { upAxis: '+y' }),
        matTrim
      );
      tray.position.set(-L.innerW * 0.16, sampleY + 0.011 * S, shelfZ + 0.02 * S);
      const dish = makeMesh(`incubator_upper_petri_${i + 1}`, petriBaseGeo, matBrothA);
      dish.position.set(L.innerW * 0.20, sampleY, shelfZ - 0.01 * S);
      const lid = makeMesh(`incubator_upper_petri_lid_${i + 1}`, petriLidGeo, matGlass, false);
      lid.position.set(L.innerW * 0.20, sampleY, shelfZ - 0.01 * S);
      animGroup.add(tray, dish, lid);
    }
  }
  railGeo.dispose(); flaskBodyGeo.dispose(); flaskLiquidGeo.dispose(); flaskPlugGeo.dispose();
  petriBaseGeo.dispose(); petriLidGeo.dispose();

  // 4. Upper control header console, OLED telemetry & controls
  const headerMesh = markNamedPart(makeMesh(
    'incubator_control_header',
    makeRoundedBox(L.cabW + 0.008 * S, L.headerH, L.cabD + 0.008 * S, 0.018 * S, 2, smooth),
    matShell
  ));
  headerMesh.position.set(0, L.headerBotY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const headerStripe = makeMesh(
    'incubator_header_accent_band',
    makeRoundedBox(L.cabW + 0.016 * S, 0.024 * S, L.cabD + 0.016 * S, 0.006 * S, 1, 2.6),
    matTrim
  );
  headerStripe.position.set(0, L.headerBotY + 0.016 * S, 0);
  animGroup.add(headerStripe);

  const consoleW = L.cabW * 0.84;
  const consoleH = L.headerH * 0.68;
  const consolePod = markNamedPart(makeMesh(
    'incubator_console_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, 0.032 * S, 0.010 * S, 2, 2.5)),
    matConsole
  ));
  consolePod.position.set(0, L.headerBotY + L.headerH * 0.54, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(consolePod);

  const screenCarrier = makeMesh(
    'incubator_screen_carrier',
    makeRoundedBox(consoleW * 0.56, consoleH * 0.74, 0.010 * S, 0.004 * S, 1, 2.6),
    matConsole
  );
  screenCarrier.position.set(-consoleW * 0.16, L.headerBotY + L.headerH * 0.54, L.cabD * 0.5 + 0.025 * S);
  animGroup.add(screenCarrier);

  mountSurfaceDecal('incubator_oled_display', screenCarrier, matScreenDecal, [consoleW * 0.52, consoleH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tactile buttons, rotary encoder knob & LED status strip on right side of console
  const ctrlX = consoleW * 0.28;
  const ctrlY = L.headerBotY + L.headerH * 0.54;
  const ctrlZ = L.cabD * 0.5 + 0.026 * S;
  const btnGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let bi = 0; bi < 3; bi++) {
    const btn = makeMesh(`incubator_ctrl_btn_${bi + 1}`, btnGeo, matTrim);
    btn.position.set(ctrlX - 0.042 * S + bi * 0.038 * S, ctrlY - 0.034 * S, ctrlZ);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.92, 0.018 * S], [L.rKnob * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const dialMesh = makeMesh('incubator_temp_dial', dialGeo, matSteel);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(ctrlX + 0.038 * S, ctrlY + 0.022 * S, ctrlZ - 0.004 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let li = 0; li < 3; li++) {
    const led = makeMesh(`incubator_status_led_${li + 1}`, ledGeo, matLed, false);
    led.position.set(ctrlX - 0.048 * S + li * 0.024 * S, ctrlY + 0.026 * S, ctrlZ + 0.002 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Asymmetric top status alarm beacon & rear HEPA top access hatch
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const beaconBase = makeMesh('incubator_alarm_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(L.cabW * 0.34, L.totalH - 0.004 * S, L.cabD * 0.28);
  const beaconDome = makeMesh('incubator_alarm_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), matLed, false);
  beaconDome.position.set(L.cabW * 0.34, L.totalH + 0.010 * S, L.cabD * 0.28);
  const topHatch = makeMesh(
    'incubator_top_hepa_hatch',
    makeRoundedBox(L.cabW * 0.44, 0.018 * S, L.cabD * 0.34, 0.006 * S, 1, 2.5),
    matTrim
  );
  topHatch.position.set(-L.cabW * 0.14, L.totalH + 0.004 * S, -L.cabD * 0.18);
  animGroup.add(beaconBase, beaconDome, topHatch);
  beaconBaseGeo.dispose();

  // 5. Hinged glass viewing door (hinged on -X viewer-left, swings outward via -Y)
  const doorH = L.chamberH - 0.012 * S;
  const doorW = L.cabW - 0.012 * S;
  const doorInnerW = doorW - L.doorRailW * 2;
  const doorInnerH = doorH - L.doorRailW * 2;
  const hingeX = -L.cabW * 0.5;
  const hingeZ = L.cabD * 0.5;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeX, L.chamberMidY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [hIdx, hy] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const knuckle = makeMesh(`incubator_door_hinge_${hIdx}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const doorCenterX = doorW * 0.5 + 0.006 * S;
  const doorCenterZ = L.doorThick * 0.5 + 0.004 * S;

  const railTop = markNamedPart(makeMesh(
    'incubator_door_rail_top',
    bakeConvexEdgeHighlight(makeRoundedBox(doorW, L.doorRailW, L.doorThick, 0.010 * S, 2, smooth)),
    matShell
  ));
  railTop.position.set(doorCenterX, doorH * 0.5 - L.doorRailW * 0.5, doorCenterZ);
  const railBot = makeMesh(
    'incubator_door_rail_bot',
    bakeConvexEdgeHighlight(makeRoundedBox(doorW, L.doorRailW, L.doorThick, 0.010 * S, 2, smooth)),
    matShell
  );
  railBot.position.set(doorCenterX, -doorH * 0.5 + L.doorRailW * 0.5, doorCenterZ);
  const railHinge = makeMesh(
    'incubator_door_rail_hinge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorRailW, doorInnerH, L.doorThick, 0.008 * S, 2, smooth)),
    matShell
  );
  railHinge.position.set(L.doorRailW * 0.5 + 0.006 * S, 0, doorCenterZ);
  const railLatch = makeMesh(
    'incubator_door_rail_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorRailW, doorInnerH, L.doorThick, 0.008 * S, 2, smooth)),
    matShell
  );
  railLatch.position.set(doorW - L.doorRailW * 0.5 + 0.006 * S, 0, doorCenterZ);

  const gasketTop = makeMesh('incubator_gasket_top', makeRoundedBox(doorInnerW + 0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5), matRubber);
  gasketTop.position.set(doorCenterX, doorInnerH * 0.5 + 0.004 * S, 0.006 * S);
  const gasketBot = makeMesh('incubator_gasket_bot', makeRoundedBox(doorInnerW + 0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5), matRubber);
  gasketBot.position.set(doorCenterX, -doorInnerH * 0.5 - 0.004 * S, 0.006 * S);

  const doorGlass = markNamedPart(makeMesh(
    'incubator_door_glass',
    makeRoundedBox(doorInnerW + 0.008 * S, doorInnerH + 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5),
    matGlass,
    false
  ));
  doorGlass.position.set(doorCenterX, 0, doorCenterZ);

  // Ergonomic vertical stainless door handle
  const handleX = doorW - L.doorRailW * 0.45 + 0.006 * S;
  const handleZ = L.doorThick + 0.036 * S;
  const handleBar = markNamedPart(makeMesh(
    'incubator_door_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.007 * S, 2, 2.6)),
    matSteel
  ));
  handleBar.position.set(handleX, 0.02 * S, handleZ);
  makeStrutBetween('incubator_handle_post_top', [handleX, 0.11 * S, doorCenterZ + L.doorThick * 0.4], [handleX, 0.11 * S, handleZ], 0.010 * S, matSteel, { parent: doorOffset, embed: 0.008 * S });
  makeStrutBetween('incubator_handle_post_bot', [handleX, -0.07 * S, doorCenterZ + L.doorThick * 0.4], [handleX, -0.07 * S, handleZ], 0.010 * S, matSteel, { parent: doorOffset, embed: 0.008 * S });

  doorOffset.add(railTop, railBot, railHinge, railLatch, gasketTop, gasketBot, doorGlass, handleBar);

  // 6. Side ventilation louvers & asymmetric CO2 pressure regulator pod (+X side)
  for (const sx of [-1, 1]) {
    const sideLouver = makeMesh(
      `incubator_side_vent_${sx > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.022 * S, 0.22 * S, 0.34 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matTrim
    );
    sideLouver.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.chamberBotY + 0.22 * S, -0.04 * S);
    animGroup.add(sideLouver);
  }

  const gaugePodX = L.cabW * 0.5 + 0.020 * S;
  const gaugePodY = L.chamberBotY + 0.58 * S;
  const gaugePodZ = -0.10 * S;
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rGauge, -0.024 * S], [L.rGauge, 0.016 * S], [L.rGauge * 0.88, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const gaugeBody = markNamedPart(makeMesh('incubator_co2_gauge_housing', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.z = -Math.PI * 0.5;
  gaugeBody.position.set(gaugePodX, gaugePodY, gaugePodZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('incubator_co2_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hosePts = [
    [gaugePodX - 0.006 * S, gaugePodY - L.rGauge * 0.75, gaugePodZ],
    [gaugePodX + 0.022 * S, gaugePodY - 0.14 * S, gaugePodZ - 0.08 * S],
    [L.cabW * 0.5 + 0.014 * S, L.chamberBotY + 0.14 * S, -L.cabD * 0.5 - 0.015 * S],
    [L.cabW * 0.28, L.chamberBotY + 0.14 * S, -L.cabD * 0.5 - 0.018 * S]
  ];
  const co2Hose = makeMesh('incubator_co2_gas_hose', makeTaperedTube(hosePts, 0.010 * S, 14, 8), matRubber);
  animGroup.add(co2Hose);

  // 7. Rear service panel, HEPA exhaust fan & power/gas manifold (-Z back polish)
  const rearService = markNamedPart(makeMesh(
    'incubator_rear_service_panel',
    makeRecessedPanel(L.cabW * 0.76, L.chamberH * 0.58, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
    matConsole
  ));
  rearService.position.set(0, L.chamberMidY - 0.04 * S, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearService);

  const fanHousingGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.082 * S, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const rearFan = makeMesh('incubator_rear_hepa_fan', fanHousingGeo, matSteel);
  rearFan.rotation.x = -Math.PI * 0.5;
  rearFan.position.set(0, L.headerBotY + L.headerH * 0.5, -L.cabD * 0.5 + 0.004 * S);
  animGroup.add(rearFan);
  fanHousingGeo.dispose();

  const powerBox = makeMesh(
    'incubator_rear_power_inlet',
    makeRoundedBox(0.11 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, 2.5),
    matRubber
  );
  powerBox.position.set(-L.cabW * 0.24, L.chamberBotY + 0.14 * S, -L.cabD * 0.5 - 0.010 * S);
  const gasPortGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.028 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const gasPort = makeMesh('incubator_rear_gas_inlet', gasPortGeo, matBrass);
  gasPort.rotation.x = -Math.PI * 0.5;
  gasPort.position.set(L.cabW * 0.26, L.chamberBotY + 0.14 * S, -L.cabD * 0.5 + 0.004 * S);
  animGroup.add(powerBox, gasPort);
  gasPortGeo.dispose();

  // 8. Sockets & analytical collider
  const midShelfY = shelfHeights[Math.floor(shelfHeights.length * 0.5)] + 0.008 * S;
  const topShelfY = shelfHeights[shelfHeights.length - 1] + 0.008 * S;
  const botShelfY = shelfHeights[0] + 0.008 * S;

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, midShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, topShelfY, shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, botShelfY, shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_incubator_body',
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