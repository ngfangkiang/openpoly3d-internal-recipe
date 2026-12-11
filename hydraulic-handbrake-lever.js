// Asset: hydraulic_handbrake_lever | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// CNC billet rally/drift hydraulic handbrake with zeroed lever_pivot, telescoping master-cylinder pushrod, optional reservoir & pressure gauge.

export const meta = {
  id: 'hydraulic_handbrake_lever',
  name: 'Hydraulic Handbrake Lever',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'hydraulic_trigger', 'customizable_colorway'],
  sceneTags: ['racing', 'drift', 'rally', 'hydraulic', 'handbrake', 'lever', 'mechanism', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hydraulic master cylinder outlet bulkhead port for braided brake line routing',
    slot_2: 'Secondary pressure manifold port on side of master cylinder',
    top_stack: 'Top crown of handbrake grip handle for status indicators or custom shift/lock caps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'motorsport_red',
      options: ['motorsport_red', 'titanium_stealth', 'rally_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasFluidReservoir: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Motorsport Red Pro',
      values: { colorway: 'motorsport_red', accentColor: '', leverHeight: 0.44, hasFluidReservoir: true, hasPressureGauge: true, pullAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Inline Drift',
      values: { colorway: 'titanium_stealth', accentColor: '', leverHeight: 0.34, hasFluidReservoir: false, hasPressureGauge: false, pullAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall WRC Rally Spec',
      values: { colorway: 'rally_cobalt', accentColor: '', leverHeight: 0.56, hasFluidReservoir: true, hasPressureGauge: true, pullAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Stage Engaged',
      values: { colorway: 'titanium_stealth', accentColor: '#00E5FF', leverHeight: 0.46, hasFluidReservoir: true, hasPressureGauge: true, pullAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Remote-Feed Telemetry',
      values: { colorway: 'rally_cobalt', accentColor: '#FF9E2C', leverHeight: 0.48, hasFluidReservoir: false, hasPressureGauge: true, pullAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'sequential_shifter_unit',
    'racing_pedal_box',
    'cockpit_toggle_switch_panel',
    'hydraulic_brake_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['motorsport_red', 'titanium_stealth', 'rally_cobalt'], 'motorsport_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.34, 0.56, 0.44);
  const hasFluidReservoir = options.hasFluidReservoir !== undefined ? Boolean(options.hasFluidReservoir) : true;
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasFluidReservoir, hasPressureGauge, pullAmount, nightMode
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
    motorsport_red:   { base: '#343A44', billet: '#C93B4B', steel: '#4A525E', chrome: '#CFD8E3', brass: '#D4A24C', rubber: '#22262C', fluid: '#D98218', led: '#FF3B4E' },
    titanium_stealth: { base: '#2D323A', billet: '#667180', steel: '#3B424D', chrome: '#D4DCE6', brass: '#C79B4B', rubber: '#1D2026', fluid: '#C8781A', led: '#00E5FF' },
    rally_cobalt:     { base: '#303744', billet: '#2F6FD6', steel: '#465060', chrome: '#D1DAE5', brass: '#DEB052', rubber: '#20242B', fluid: '#D98218', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.motorsport_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.010;
  const baseW = 0.148;
  const baseH = 0.024;
  const baseD = 0.380;
  const deckY = footH + baseH - 0.002;
  const gussetX = 0.044;
  const gussetThick = 0.014;
  const pivotY = deckY + 0.088;
  const pivotZ = 0.088;
  const clevisYLocal = 0.046;
  const clevisZLocal = -0.020;
  const cylY = pivotY + clevisYLocal;
  const bulkheadZ = -0.054;
  const cylFrontZ = -0.042;
  const cylRearZ = -0.168;
  const rCylBody = 0.022;
  const gripLen = 0.145;
  const gripTopY = leverHeight;
  const gripBotY = Math.max(0.14, leverHeight - gripLen);
  const pullRad = pullAmount * (38 * Math.PI / 180);

  const L = strictLayout({
    footH, baseW, baseH, baseD, deckY, gussetX, gussetThick,
    pivotY, pivotZ, clevisYLocal, clevisZLocal, cylY,
    bulkheadZ, cylFrontZ, cylRearZ, rCylBody, gripLen, gripTopY, gripBotY, pullRad,
    hasFluidReservoir, hasPressureGauge
  });

  const matBase = makeMat('mat_hb_base', 'primary_surface', {
    color: pal.base, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBillet = makeMat('mat_hb_billet', 'secondary_trim', {
    color: pal.billet, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'none'
  });
  const matSteel = makeMat('mat_hb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_hb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_hb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_hb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_hb_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFluid = makeMat('mat_hb_fluid', 'primary_surface', {
    color: pal.fluid, roughness: 0.14, metalness: 0.08
  });
  const matLed = makeMat('mat_hb_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.motorsport_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hb_base) matByName.mat_hb_base.color.set(p.base);
    if (matByName.mat_hb_billet) matByName.mat_hb_billet.color.set(p.billet);
    if (matByName.mat_hb_steel) matByName.mat_hb_steel.color.set(p.steel);
    if (matByName.mat_hb_chrome) matByName.mat_hb_chrome.color.set(p.chrome);
    if (matByName.mat_hb_brass) matByName.mat_hb_brass.color.set(p.brass);
    if (matByName.mat_hb_rubber) matByName.mat_hb_rubber.color.set(p.rubber);
    if (matByName.mat_hb_fluid) matByName.mat_hb_fluid.color.set(p.fluid);
    if (matByName.mat_hb_led) {
      matByName.mat_hb_led.color.set(lHex);
      setDayEmissive(matByName.mat_hb_led, lHex, 0.22);
      setNightEmissive(matByName.mat_hb_led, lHex, 1.45);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.018, 0.008, 0.005, { upAxis: '+y' }));
  const basePlate = markNamedPart(makeMesh('hb_base_plate', baseGeo, matBase));
  basePlate.position.set(0, L.footH - 0.002 + L.baseH * 0.5, 0);
  animGroup.add(basePlate);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.018, 0.003], [0.015, L.footH], [0, L.footH]
  ], 10);
  const boltGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.009, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.022);
      const fz = sz * (L.baseD * 0.5 - 0.024);
      const foot = makeMesh(`hb_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`hb_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(fx, L.deckY + 0.003, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();

  const gussetPts = [
    [-0.088, 0], [0.132, 0], [0.122, 0.056],
    [L.pivotZ + 0.022, L.pivotY - L.deckY + 0.024],
    [L.pivotZ - 0.022, L.pivotY - L.deckY + 0.024],
    [-0.028, L.cylY - L.deckY + 0.028],
    [-0.076, L.cylY - L.deckY + 0.028]
  ];
  const holeA = [
    [0.016, 0.028], [0.064, 0.028], [0.056, 0.062], [0.016, 0.068]
  ];
  const holeB = [
    [-0.044, 0.032], [-0.008, 0.032], [-0.008, 0.088], [-0.044, 0.082]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.gussetThick, 0.003, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 2, holes: [holeA, holeB]
  }));
  for (const sx of [-1, 1]) {
    const gusset = markNamedPart(makeMesh(`hb_side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matBase));
    gusset.position.set(sx * L.gussetX, L.deckY - 0.004, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const bulkheadH = L.cylY - L.deckY + 0.042;
  const bulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gussetX * 2 + 0.018, bulkheadH, 0.020, 0.004, 2, 2.4));
  const bulkhead = markNamedPart(makeMesh('hb_rear_bulkhead', bulkheadGeo, matSteel));
  bulkhead.position.set(0, L.deckY - 0.004 + bulkheadH * 0.5, L.bulkheadZ);
  animGroup.add(bulkhead);
  bulkheadGeo.dispose();

  const frontBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gussetX * 2 - 0.006, 0.028, 0.022, 0.004, 2, 2.4));
  const frontBrace = makeMesh('hb_front_crossbrace', frontBraceGeo, matBillet);
  frontBrace.position.set(0, L.deckY + 0.024, L.pivotZ + 0.030);
  animGroup.add(frontBrace);
  frontBraceGeo.dispose();

  const ratchetPts = [
    [0.012, -0.006], [0.046, -0.004], [0.056, 0.012], [0.044, 0.018],
    [0.050, 0.028], [0.038, 0.034], [0.042, 0.046], [0.026, 0.050],
    [0.006, 0.042], [0.004, 0.010]
  ];
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.012, 0.002, {
    axis: 'x', cornerRadius: 0.002, bevelSegments: 1
  }));
  const ratchetSector = markNamedPart(makeMesh('hb_ratchet_sector', ratchetGeo, matSteel));
  ratchetSector.position.set(0, L.pivotY - 0.024, L.pivotZ + 0.008);
  animGroup.add(ratchetSector);
  ratchetGeo.dispose();

  const cylLen = L.cylFrontZ - L.cylRearZ;
  const cylGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.016, 0.008], [L.rCylBody, 0.014],
    [L.rCylBody, 0.038], [L.rCylBody + 0.004, 0.042], [L.rCylBody + 0.004, 0.052],
    [L.rCylBody, 0.056], [L.rCylBody, 0.082], [L.rCylBody + 0.004, 0.086],
    [L.rCylBody + 0.004, 0.096], [L.rCylBody, 0.100], [L.rCylBody + 0.007, 0.108],
    [L.rCylBody + 0.007, cylLen], [0, cylLen]
  ], 18);
  const masterCyl = markNamedPart(makeMesh('hb_master_cylinder', cylGeo, matSteel));
  masterCyl.rotation.x = Math.PI / 2;
  masterCyl.position.set(0, L.cylY, L.cylRearZ);
  animGroup.add(masterCyl);
  cylGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.064, 0.012, 0.004, 2, 2.4));
  const cylFlange = makeMesh('hb_cylinder_flange', flangeGeo, matBillet);
  cylFlange.position.set(0, L.cylY, L.bulkheadZ - 0.012);
  animGroup.add(cylFlange);
  flangeGeo.dispose();

  const rearHexGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.018, 6);
  const rearBanjo = makeMesh('hb_rear_banjo_fitting', rearHexGeo, matBrass);
  rearBanjo.rotation.x = Math.PI / 2;
  rearBanjo.position.set(0, L.cylY, L.cylRearZ - 0.008);
  animGroup.add(rearBanjo);

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.026, 0.044, 0.004, 2, 2.4));
  const manifoldBlock = markNamedPart(makeMesh('hb_line_manifold', manifoldGeo, matBillet));
  manifoldBlock.position.set(-0.042, L.deckY + 0.011, -0.142);
  animGroup.add(manifoldBlock);
  manifoldGeo.dispose();

  const linePts = [
    [0, L.cylY, L.cylRearZ - 0.010],
    [-0.024, L.cylY - 0.008, L.cylRearZ - 0.024],
    [-0.048, L.cylY - 0.056, -0.172],
    [-0.046, L.deckY + 0.042, -0.156],
    [-0.042, L.deckY + 0.016, -0.142]
  ];
  const lineGeo = makeTaperedTube(linePts, 0.0055, 16, 8, { capEnds: true });
  const braidedLine = markNamedPart(makeMesh('hb_braided_line', lineGeo, matChrome));
  animGroup.add(braidedLine);
  lineGeo.dispose();

  const manifoldNut = makeMesh('hb_manifold_nut', rearHexGeo, matBrass);
  manifoldNut.position.set(-0.042, L.deckY + 0.026, -0.142);
  animGroup.add(manifoldNut);
  rearHexGeo.dispose();

  if (L.hasFluidReservoir) {
    const resX = 0;
    const resZ = -0.104;
    const neckGeo = makeLatheProfile([
      [0, 0], [0.014, 0], [0.014, 0.014], [0.019, 0.018], [0.019, 0.026], [0, 0.026]
    ], 12);
    const resNeck = makeMesh('hb_reservoir_neck', neckGeo, matBillet);
    resNeck.position.set(resX, L.cylY + L.rCylBody - 0.004, resZ);
    animGroup.add(resNeck);
    neckGeo.dispose();

    const cupBotY = L.cylY + L.rCylBody + 0.018;
    const cupH = 0.062;
    const rCup = 0.025;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup - 0.003, 0], [rCup, 0.005], [rCup, cupH - 0.004], [rCup - 0.002, cupH], [0, cupH]
    ], 18);
    const resCup = markNamedPart(makeMesh('hb_fluid_reservoir', cupGeo, matGlass, false));
    resCup.position.set(resX, cupBotY, resZ);
    animGroup.add(resCup);
    cupGeo.dispose();

    const fluidGeo = makeLatheProfile([
      [0, 0], [rCup - 0.004, 0], [rCup - 0.004, cupH * 0.68], [0, cupH * 0.68]
    ], 14);
    const resFluid = makeMesh('hb_brake_fluid', fluidGeo, matFluid, false);
    resFluid.position.set(resX, cupBotY + 0.003, resZ);
    animGroup.add(resFluid);
    fluidGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rCup + 0.003, 0], [rCup + 0.003, 0.014], [rCup - 0.002, 0.018],
      [0.008, 0.018], [0.008, 0.024], [0, 0.024]
    ], 16);
    const resCap = markNamedPart(makeMesh('hb_reservoir_cap', capGeo, matBillet));
    resCap.position.set(resX, cupBotY + cupH - 0.002, resZ);
    animGroup.add(resCap);
    capGeo.dispose();
  }

  if (L.hasPressureGauge) {
    const gX = 0.064;
    const gY = L.cylY + 0.016;
    const gZ = -0.098;
    makeStrutBetween('hb_gauge_stem', [L.rCylBody - 0.006, L.cylY, -0.104], [gX, gY, gZ - 0.010], [0.007, 0.006], matBrass, {
      embed: 0.008, radialSeg: 8, parent: animGroup
    });

    const rGauge = 0.027;
    const gaugeGeo = makeLatheProfile([
      [0, 0], [rGauge - 0.004, 0], [rGauge, 0.005], [rGauge, 0.020],
      [rGauge + 0.003, 0.022], [rGauge + 0.003, 0.026], [rGauge - 0.002, 0.026], [0, 0.026]
    ], 20);
    const gaugeBody = markNamedPart(makeMesh('hb_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.rotation.x = Math.PI / 2;
    gaugeBody.position.set(gX, gY, gZ - 0.014);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matDial = makeCanvasDecal('mat_hb_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D92B3A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, -0.4, 0.65);
      ctx2d.stroke();
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = i >= 6 ? '#D92B3A' : '#252B33';
        ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + 44, w * 0.55);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(-0.65) * r * 0.68, cy + Math.sin(-0.65) * r * 0.68);
      ctx2d.stroke();
      ctx2d.fillStyle = '#252B33';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });

    mountSurfaceDecal('hb_gauge_dial_decal', gaugeBody, matDial, [rGauge * 1.72, rGauge * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0025, parent: animGroup
    });

    const lensGeo = makeLatheProfile([
      [0, 0], [rGauge - 0.003, 0], [rGauge - 0.003, 0.003], [0, 0.005]
    ], 16);
    const gaugeLens = makeMesh('hb_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.rotation.x = Math.PI / 2;
    gaugeLens.position.set(gX, gY, gZ + 0.013);
    animGroup.add(gaugeLens);
    lensGeo.dispose();
  }

  const matBadge = makeCanvasDecal('mat_hb_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, 18, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HYD-PRO 0.70', 44, h * 0.50, w - 60);
    ctx2d.fillStyle = '#A8B3C2';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BILLET MASTER SPEC', 44, h * 0.78, w - 60);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('hb_base_spec_plate', basePlate, matBadge, [0.104, 0.042], {
    face: '+y', offsetUV: [0, -0.142], surfaceOffset: 0.003, parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 0] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-L.pullRad, 0, 0] });

  const pivotPinGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.015, 0.008], [0.011, 0.010],
    [0.011, L.gussetX * 2 + 0.022], [0.015, L.gussetX * 2 + 0.024],
    [0.015, L.gussetX * 2 + 0.032], [0, L.gussetX * 2 + 0.032]
  ], 14);
  const pivotPin = markNamedPart(makeMesh('hb_main_pivot_bolt', pivotPinGeo, matBrass));
  pivotPin.rotation.z = -Math.PI / 2;
  pivotPin.position.set(-(L.gussetX + 0.016), L.pivotY, L.pivotZ);
  animGroup.add(pivotPin);
  pivotPinGeo.dispose();

  const armTopY = L.gripBotY + 0.016;
  const armPts = [
    [-0.024, -0.018], [0.022, -0.018], [0.020, 0.048],
    [0.014, armTopY], [-0.014, armTopY], [-0.026, 0.068], [-0.028, 0.024]
  ];
  const armHoles = [];
  const holeCount = Math.max(2, Math.floor((armTopY - 0.075) / 0.052));
  for (let i = 0; i < holeCount; i++) {
    const hy = 0.088 + i * 0.048;
    if (hy + 0.016 < armTopY - 0.014) {
      armHoles.push([
        [-0.007, hy - 0.012], [0.007, hy - 0.012], [0.007, hy + 0.012], [-0.007, hy + 0.012]
      ]);
    }
  }
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.022, 0.003, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 2, holes: armHoles
  }));
  const leverArm = markNamedPart(makeMesh('hb_lever_arm', armGeo, matBillet));
  leverOffset.add(leverArm);
  armGeo.dispose();

  const clevisYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.024, 0.028, 0.004, 2, 2.4));
  const clevisYoke = makeMesh('hb_clevis_yoke', clevisYokeGeo, matSteel);
  clevisYoke.position.set(0, L.clevisYLocal, L.clevisZLocal);
  leverOffset.add(clevisYoke);
  clevisYokeGeo.dispose();

  const clevisPin = makeMesh('hb_clevis_pin', boltGeo, matBrass);
  clevisPin.rotation.z = Math.PI / 2;
  clevisPin.scale.set(0.85, 4.4, 0.85);
  clevisPin.position.set(0, L.clevisYLocal, L.clevisZLocal);
  leverOffset.add(clevisPin);
  boltGeo.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.020, 0.034, 0.003, 1, 2.5));
  const lockPawl = makeMesh('hb_lock_pawl', pawlGeo, matChrome);
  lockPawl.position.set(0, 0.018, 0.022);
  leverOffset.add(lockPawl);
  pawlGeo.dispose();

  const rGrip = 0.019;
  const gripProfile = [
    [0, 0], [rGrip * 0.82, 0], [rGrip * 1.08, 0.012], [rGrip * 0.94, 0.024],
    [rGrip * 1.06, 0.044], [rGrip * 0.95, 0.062], [rGrip * 1.06, 0.082],
    [rGrip * 0.95, 0.100], [rGrip * 1.08, 0.122], [rGrip * 0.92, L.gripLen], [0, L.gripLen]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 20);
  const gripHandle = markNamedPart(makeMesh('hb_grip_handle', gripGeo, matRubber));
  gripHandle.position.set(0, L.gripBotY, 0);
  leverOffset.add(gripHandle);
  gripGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [rGrip * 1.14, 0], [rGrip * 1.18, 0.005], [rGrip * 1.18, 0.014], [rGrip * 1.10, 0.018], [0, 0.018]
  ], 18);
  const lowerCollar = makeMesh('hb_grip_collar_lower', collarGeo, matBillet);
  lowerCollar.position.set(0, L.gripBotY - 0.006, 0);
  leverOffset.add(lowerCollar);

  const upperCollar = makeMesh('hb_grip_collar_upper', collarGeo, matBillet);
  upperCollar.position.set(0, L.gripTopY - 0.010, 0);
  leverOffset.add(upperCollar);
  collarGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(rGrip * 1.06, 0.0036, 8, 20);
  const statusLedRing = markNamedPart(makeMesh('hb_status_led_ring', ledRingGeo, matLed, false));
  statusLedRing.rotation.x = Math.PI / 2;
  statusLedRing.position.set(0, L.gripTopY + 0.009, 0);
  leverOffset.add(statusLedRing);
  ledRingGeo.dispose();

  const lockCapGeo = makeLatheProfile([
    [0, 0], [rGrip * 0.72, 0], [rGrip * 0.76, 0.008], [rGrip * 0.68, 0.018], [0, 0.020]
  ], 16);
  const thumbButton = markNamedPart(makeMesh('hb_thumb_lock_button', lockCapGeo, matChrome));
  thumbButton.position.set(0, L.gripTopY + 0.010, 0);
  leverOffset.add(thumbButton);
  lockCapGeo.dispose();

  buildTelescopingPiston(
    'hyd_pushrod',
    animGroup,
    [0, L.cylY, L.cylFrontZ],
    leverOffset,
    [0, L.clevisYLocal, L.clevisZLocal],
    [0.012, 0.0075],
    { cylinder: matSteel, rod: matChrome },
    { embed: 0.012, maxStrokeRatio: 1.5 }
  );

  addSocket('slot_1', animGroup, [-0.042, L.deckY + 0.028, -0.142], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.cylY, L.cylRearZ - 0.018], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('top_stack', leverOffset, [0, L.gripTopY + 0.030, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(basePlate, {
    name: 'col_hb_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_hb_lever',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'y',
    layer: 'mechanism'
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