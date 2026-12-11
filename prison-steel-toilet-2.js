// Asset: prison_steel_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional stainless-steel prison cell combi toilet with optional integrated sink, recessed TP holder, hinged security seat, and rear plumbing service hatch.
export const meta = {
  id: 'prison_steel_toilet',
  name: 'Prison Steel Toilet',
  pack: 'interior',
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
  affordances: [
    'seating_fixture',
    'interactive_flush',
    'openable_service_hatch',
    'plumbing_prop',
    'customizable_colorway'
  ],
  sceneTags: ['prison', 'toilet', 'steel', 'stainless', 'cell', 'institutional', 'bathroom', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Ergonomic seat center on the stainless toilet bowl rim',
    tabletop_center: 'Upper deck center on the rear sink basin or tank cap for small toiletries',
    interior_socket: 'Inside the bowl or rear plumbing chase for hidden contraband pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_stainless',
      options: ['brushed_stainless', 'weathered_cellblock', 'institutional_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.62,
      step: 0.02
    },
    hasIntegratedSink: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Combi Unit',
      values: {
        colorway: 'brushed_stainless',
        accentColor: '',
        cabinetWidth: 0.48,
        hasIntegratedSink: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Standalone Toilet',
      values: {
        colorway: 'weathered_cellblock',
        accentColor: '',
        cabinetWidth: 0.40,
        hasIntegratedSink: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.90
      }
    },
    grand_max: {
      label: 'Wide Security Combi',
      values: {
        colorway: 'brushed_stainless',
        accentColor: '',
        cabinetWidth: 0.62,
        hasIntegratedSink: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.10
      }
    },
    night_or_state: {
      label: 'Cellblock Night Inspection',
      values: {
        colorway: 'weathered_cellblock',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.50,
        hasIntegratedSink: true,
        openAmount: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Enamel Tank Toilet',
      values: {
        colorway: 'institutional_enamel',
        accentColor: '#00E5FF',
        cabinetWidth: 0.56,
        hasIntegratedSink: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'prison_metal_bunk',
    'prison_cell_bars',
    'industrial_wall_sink',
    'stainless_locker_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['brushed_stainless', 'weathered_cellblock', 'institutional_enamel'],
    'brushed_stainless'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.40, 0.62, 0.48);
  const hasIntegratedSink = options.hasIntegratedSink !== undefined ? Boolean(options.hasIntegratedSink) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    cabinetWidth,
    hasIntegratedSink,
    openAmount,
    nightMode,
    scale: scaleVal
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
    brushed_stainless: {
      steel: '#B6C2CE',
      steelDark: '#6A7582',
      chrome: '#D7E1EB',
      rubber: '#2C3138',
      pipe: '#8C6248',
      glow: '#00E5FF'
    },
    weathered_cellblock: {
      steel: '#9AA4AE',
      steelDark: '#555E68',
      chrome: '#BCC6D0',
      rubber: '#262A30',
      pipe: '#7A543E',
      glow: '#FF9E2C'
    },
    institutional_enamel: {
      steel: '#CBD6D4',
      steelDark: '#6E8082',
      chrome: '#DCE4EC',
      rubber: '#2D343B',
      pipe: '#88684E',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_stainless;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.028 * S;
  const cabW = cabinetWidth * S;
  const cabD = 0.34 * S;
  const cabZ = -0.18 * S;
  const cabFrontZ = cabZ + cabD * 0.5;
  const cabRearZ = cabZ - cabD * 0.5;
  const cabH = (hasIntegratedSink ? 0.82 : 0.68) * S;
  const cabTopY = plinthH + cabH;
  const seatY = 0.43 * S;
  const bowlZ = cabFrontZ + 0.24 * S;
  const bowlRx = 0.165 * S;
  const bowlRz = 0.215 * S;
  const lidHingeZ = cabFrontZ + 0.048 * S;
  const lidHingeY = seatY + 0.014 * S;
  const flushStroke = 0.014 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const L = strictLayout({
    S,
    plinthH,
    cabW,
    cabD,
    cabZ,
    cabFrontZ,
    cabRearZ,
    cabH,
    cabTopY,
    seatY,
    bowlZ,
    bowlRx,
    bowlRz,
    lidHingeZ,
    lidHingeY,
    flushStroke,
    smooth,
    hasIntegratedSink
  });

  const matSteel = makeMat('mat_toilet_steel', 'primary_surface', {
    color: pal.steel,
    roughness: colorway === 'weathered_cellblock' ? 0.34 : 0.28,
    metalness: 0.55,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: colorway === 'weathered_cellblock' ? 'subtle' : 'none'
  });
  const matSteelDark = makeMat('mat_toilet_steel_dark', 'secondary_trim', {
    color: pal.steelDark,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_toilet_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_toilet_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPipe = makeMat('mat_toilet_pipe', 'metal_hardware', {
    color: pal.pipe,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matPaper = makeMat('mat_toilet_paper', 'cloth_accent', {
    color: '#ECE7DC',
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matWater = makeMat('mat_toilet_water', 'glass_clear', {
    color: '#6BB8D6',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matGlow = makeMat('mat_toilet_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_stainless;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toilet_steel) matByName.mat_toilet_steel.color.set(p.steel);
    if (matByName.mat_toilet_steel_dark) matByName.mat_toilet_steel_dark.color.set(p.steelDark);
    if (matByName.mat_toilet_chrome) matByName.mat_toilet_chrome.color.set(p.chrome);
    if (matByName.mat_toilet_rubber) matByName.mat_toilet_rubber.color.set(p.rubber);
    if (matByName.mat_toilet_pipe) matByName.mat_toilet_pipe.color.set(p.pipe);
    if (matByName.mat_toilet_glow) {
      matByName.mat_toilet_glow.color.set(gHex);
      setDayEmissive(matByName.mat_toilet_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_toilet_glow, gHex, 1.45);
    }
  });

  // 1. Floor Anchor Plinth, Gasket & Security Anchor Bolts
  const gasketGeo = makeRoundedBox(L.cabW + 0.028 * S, L.plinthH, L.cabD + 0.028 * S, 0.008 * S, 2, L.smooth);
  const gasketMesh = markNamedPart(makeMesh('toilet_floor_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.plinthH * 0.5, L.cabZ);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW + 0.046 * S, 0.016 * S, L.cabD + 0.046 * S, 0.006 * S, 1, 2.6)
  );
  const flangeMesh = makeMesh('toilet_floor_flange', flangeGeo, matSteelDark);
  flangeMesh.position.set(0, L.plinthH + 0.006 * S, L.cabZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = makeLatheProfile(
    [[0, 0], [rBolt, 0], [rBolt, 0.010 * S], [rBolt * 0.72, 0.015 * S], [0, 0.015 * S]],
    6
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(
        `toilet_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        boltGeo,
        matChrome
      );
      bolt.position.set(
        sx * (L.cabW * 0.5 + 0.010 * S),
        L.plinthH + 0.012 * S,
        L.cabZ + sz * (L.cabD * 0.5 + 0.010 * S)
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Rear Steel Cabinet Housing
  const cabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.020 * S, 2, L.smooth)
  );
  const cabMesh = markNamedPart(makeMesh('toilet_cabinet_body', cabGeo, matSteel));
  cabMesh.position.set(0, L.plinthH + L.cabH * 0.5, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Front recessed flush-valve escutcheon & prismatic push button
  const escutcheonW = Math.min(L.cabW * 0.42, 0.19 * S);
  const escutcheonH = 0.095 * S;
  const escutcheonY = L.cabTopY - (L.hasIntegratedSink ? 0.14 : 0.12) * S;
  const escutcheonGeo = makeRecessedPanel(
    escutcheonW, escutcheonH, 0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  );
  const escutcheonMesh = markNamedPart(makeMesh('toilet_flush_escutcheon', escutcheonGeo, matSteelDark));
  escutcheonMesh.position.set(0, escutcheonY, L.cabFrontZ + 0.008 * S);
  animGroup.add(escutcheonMesh);
  escutcheonGeo.dispose();

  const flushPivot = markNamedPart(mountPivotAtLocal(
    'flush_button_pivot',
    animGroup,
    [0, escutcheonY, L.cabFrontZ + 0.020 * S],
    {
      role: 'flush_actuator',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [-L.flushStroke, 0] },
      defaultOpenRatio: 0
    }
  ));
  const flushOff = makeOffsetGroup(flushPivot, 'flush_button_offset', {
    pos: [0, 0, -openAmount * L.flushStroke * 0.5]
  });
  const rBtn = 0.024 * S;
  const btnGeo = makeLatheProfile(
    [[0, 0], [rBtn, 0], [rBtn, 0.016 * S], [rBtn * 0.82, 0.022 * S], [0, 0.022 * S]],
    14
  );
  const btnMesh = makeMesh('toilet_flush_button', btnGeo, matChrome);
  btnMesh.rotation.x = Math.PI * 0.5;
  flushOff.add(btnMesh);
  btnGeo.dispose();

  // Localized status LED beside flush button
  const ledGeo = makeLatheProfile(
    [[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]],
    10
  );
  const ledMesh = markNamedPart(makeMesh('toilet_status_led', ledGeo, matGlow, false));
  ledMesh.rotation.x = Math.PI * 0.5;
  ledMesh.position.set(escutcheonW * 0.34, escutcheonY, L.cabFrontZ + 0.014 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Industrial serial stencil decal on upper front cabinet panel
  const matUnitDecal = makeCanvasDecal('mat_toilet_unit_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#38414C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CELL-04B // STEEL', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PUSH TO FLUSH', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('toilet_unit_stencil', cabMesh, matUnitDecal, [Math.min(L.cabW * 0.58, 0.24 * S), 0.068 * S], {
    face: '+z',
    offsetUV: [0, L.cabH * 0.5 - (L.hasIntegratedSink ? 0.25 : 0.22) * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Asymmetric Side Recessed Toilet Paper Dispenser (+X side)
  const tpY = L.seatY + 0.09 * S;
  const tpRecessGeo = makeRecessedPanel(0.055 * S, 0.145 * S, 0.145 * S, 0.016 * S, 0.042 * S, 0.005 * S, {
    upAxis: '+x'
  });
  const tpRecessMesh = markNamedPart(makeMesh('toilet_tp_holder', tpRecessGeo, matSteelDark));
  tpRecessMesh.position.set(L.cabW * 0.5 + 0.012 * S, tpY, L.cabZ + 0.03 * S);
  animGroup.add(tpRecessMesh);
  tpRecessGeo.dispose();

  const rPaper = 0.044 * S;
  const tpRollGeo = makeLatheProfile(
    [
      [0, -0.048 * S],
      [rPaper, -0.048 * S],
      [rPaper, 0.048 * S],
      [0, 0.048 * S]
    ],
    14
  );
  const tpRollMesh = markNamedPart(makeMesh('toilet_tp_roll', tpRollGeo, matPaper));
  tpRollMesh.rotation.x = Math.PI * 0.5;
  tpRollMesh.position.set(L.cabW * 0.5 + 0.016 * S, tpY, L.cabZ + 0.03 * S);
  animGroup.add(tpRollMesh);
  tpRollGeo.dispose();

  makeStrutBetween(
    'toilet_tp_spindle',
    [L.cabW * 0.5 + 0.016 * S, tpY, L.cabZ + 0.03 * S - 0.062 * S],
    [L.cabW * 0.5 + 0.016 * S, tpY, L.cabZ + 0.03 * S + 0.062 * S],
    0.007 * S,
    matChrome,
    { parent: animGroup, embed: 0.008 * S }
  );

  // 4. Rear (-Z) Plumbing Service Alcove & Outward-Swinging Maintenance Door
  const rearBayW = L.cabW * 0.72;
  const rearBayH = L.cabH * 0.62;
  const rearBayY = L.plinthH + L.cabH * 0.44;
  const rearBayGeo = makeRecessedPanel(
    rearBayW, rearBayH, 0.052 * S, 0.022 * S, 0.040 * S, 0.006 * S, { upAxis: '-z' }
  );
  const rearBayMesh = markNamedPart(makeMesh('toilet_rear_service_bay', rearBayGeo, matSteelDark));
  rearBayMesh.position.set(0, rearBayY, L.cabRearZ - 0.012 * S);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  // Internal supply & drain pipes inside rear service bay
  const pipeSupplyGeo = makeTaperedTube(
    [
      [-rearBayW * 0.22, rearBayY - rearBayH * 0.36, L.cabRearZ - 0.008 * S],
      [-rearBayW * 0.22, rearBayY + rearBayH * 0.12, L.cabRearZ - 0.016 * S],
      [0, rearBayY + rearBayH * 0.24, L.cabRearZ - 0.016 * S]
    ],
    [0.014 * S, 0.014 * S, 0.012 * S],
    12,
    8
  );
  const pipeSupplyMesh = makeMesh('toilet_rear_supply_pipe', pipeSupplyGeo, matPipe);
  animGroup.add(pipeSupplyMesh);
  pipeSupplyGeo.dispose();

  makeStrutBetween(
    'toilet_rear_drain_pipe',
    [rearBayW * 0.16, rearBayY - rearBayH * 0.36, L.cabRearZ - 0.012 * S],
    [rearBayW * 0.16, rearBayY + rearBayH * 0.04, L.cabRearZ - 0.012 * S],
    0.028 * S,
    matRubber,
    { parent: animGroup, embed: 0.008 * S }
  );

  // Rear door hinged at +X edge on -Z face, swinging OUTWARD (+Y) toward -Z
  const serviceDoorPivot = markNamedPart(mountPivotAtLocal(
    'service_door_pivot',
    animGroup,
    [rearBayW * 0.5 - 0.010 * S, rearBayY, L.cabRearZ - 0.036 * S],
    {
      role: 'rear_service_hatch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 105] },
      defaultOpenRatio: openAmount
    }
  ));
  const serviceDoorOff = makeOffsetGroup(serviceDoorPivot, 'service_door_offset', {
    rot: [0, openAmount * 1.15, 0]
  });
  const doorW = rearBayW - 0.016 * S;
  const doorH = rearBayH - 0.016 * S;
  const doorPanelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(doorW, doorH, 0.014 * S, 0.005 * S, 1, 2.5)
  );
  const doorPanelMesh = markNamedPart(makeMesh('toilet_service_door', doorPanelGeo, matSteel));
  doorPanelMesh.position.set(-doorW * 0.5, 0, -0.006 * S);
  serviceDoorOff.add(doorPanelMesh);
  doorPanelGeo.dispose();

  const louverGeo = makeRoundedBox(doorW * 0.62, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`toilet_rear_louver_${i + 1}`, louverGeo, matSteelDark);
    louver.position.set(-doorW * 0.5, doorH * 0.24 - i * 0.026 * S, -0.014 * S);
    louver.rotation.x = 0.28;
    serviceDoorOff.add(louver);
  }
  louverGeo.dispose();

  const camLockGeo = makeLatheProfile(
    [[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.013 * S], [0, 0.013 * S]],
    10
  );
  const camLock = makeMesh('toilet_rear_cam_lock', camLockGeo, matChrome);
  camLock.rotation.x = -Math.PI * 0.5;
  camLock.position.set(-doorW + 0.036 * S, 0, -0.012 * S);
  serviceDoorOff.add(camLock);
  camLockGeo.dispose();

  // 5. Integrated Upper Sink Deck OR Standalone Sloped Tank Cap
  if (L.hasIntegratedSink) {
    const deckH = 0.095 * S;
    const sinkDeckGeo = makeRecessedPanel(
      L.cabW + 0.018 * S, deckH, L.cabD + 0.018 * S, 0.056 * S, 0.072 * S, 0.012 * S, { upAxis: '+y' }
    );
    const sinkDeckMesh = markNamedPart(makeMesh('toilet_sink_basin', sinkDeckGeo, matSteel));
    sinkDeckMesh.position.set(0, L.cabTopY + deckH * 0.5 - 0.012 * S, L.cabZ);
    animGroup.add(sinkDeckMesh);
    sinkDeckGeo.dispose();

    const splashH = 0.12 * S;
    const splashGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.cabW + 0.016 * S, splashH, 0.032 * S, 0.008 * S, 2, L.smooth)
    );
    const splashMesh = markNamedPart(makeMesh('toilet_sink_backsplash', splashGeo, matSteel));
    splashMesh.position.set(0, L.cabTopY + deckH - 0.012 * S + splashH * 0.5 - 0.008 * S, L.cabRearZ + 0.014 * S);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    // Anti-ligature angled stainless bubbler spout
    const spoutGeo = makeTaperedTube(
      [
        [0, L.cabTopY + deckH + 0.042 * S, L.cabRearZ + 0.022 * S],
        [0, L.cabTopY + deckH + 0.058 * S, L.cabRearZ + 0.068 * S],
        [0, L.cabTopY + deckH + 0.044 * S, L.cabRearZ + 0.105 * S]
      ],
      [0.022 * S, 0.017 * S, 0.012 * S],
      10,
      10
    );
    const spoutMesh = markNamedPart(makeMesh('toilet_sink_spout', spoutGeo, matChrome));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Hot / cold recessed valve buttons on backsplash
    const tapBtnGeo = makeLatheProfile(
      [[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]],
      12
    );
    for (const [tag, bx] of [['hot', -0.085 * S], ['cold', 0.085 * S]]) {
      const tapBtn = makeMesh(`toilet_sink_btn_${tag}`, tapBtnGeo, matChrome);
      tapBtn.rotation.x = Math.PI * 0.5;
      tapBtn.position.set(bx, L.cabTopY + deckH + 0.036 * S, L.cabRearZ + 0.028 * S);
      animGroup.add(tapBtn);
    }
    tapBtnGeo.dispose();

    // Drain strainer in sink floor
    const drainGeo = makeLatheProfile(
      [[0, 0], [0.026 * S, 0], [0.026 * S, 0.006 * S], [0, 0.006 * S]],
      12
    );
    const drainMesh = makeMesh('toilet_sink_drain', drainGeo, matSteelDark);
    drainMesh.position.set(0, L.cabTopY + 0.012 * S, L.cabZ + 0.01 * S);
    animGroup.add(drainMesh);
    drainGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.cabW + 0.022 * S, 0.042 * S, L.cabD + 0.022 * S, 0.012 * S, 2, L.smooth, 0.94)
    );
    const capMesh = markNamedPart(makeMesh('toilet_tank_cap', capGeo, matSteel));
    capMesh.position.set(0, L.cabTopY + 0.016 * S, L.cabZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const valveCapGeo = makeLatheProfile(
      [[0, 0], [0.042 * S, 0], [0.038 * S, 0.022 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]],
      14
    );
    const valveCap = makeMesh('toilet_top_valve_cap', valveCapGeo, matChrome);
    valveCap.position.set(0, L.cabTopY + 0.032 * S, L.cabZ);
    animGroup.add(valveCap);
    valveCapGeo.dispose();
  }

  // 6. Sculpted Cantilevered Steel Toilet Bowl, Pedestal & Water Surface
  const shroudGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bowlRx * 1.56, L.seatY - L.plinthH - 0.018 * S, 0.16 * S, 0.018 * S, 2, L.smooth)
  );
  const shroudMesh = markNamedPart(makeMesh('toilet_bowl_shroud', shroudGeo, matSteel));
  shroudMesh.position.set(0, L.plinthH + (L.seatY - L.plinthH - 0.018 * S) * 0.5, L.cabFrontZ + 0.06 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const pedGeo = makeLatheProfile(
    [
      [0, 0],
      [0.125 * S, 0],
      [0.120 * S, 0.03 * S],
      [0.105 * S, 0.11 * S],
      [0.122 * S, 0.21 * S],
      [0, 0.21 * S]
    ],
    20,
    [0.92, 1.0, 1.12]
  );
  const pedMesh = markNamedPart(makeMesh('toilet_bowl_pedestal', pedGeo, matSteel));
  pedMesh.position.set(0, L.plinthH * 0.5, L.bowlZ - 0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Watertight hollow rolled-rim bowl profile
  const rBowl = 0.172 * S;
  const bowlH = 0.24 * S;
  const bowlProfile = [
    [0, 0],
    [rBowl * 0.58, 0],
    [rBowl * 0.78, bowlH * 0.25],
    [rBowl * 0.96, bowlH * 0.65],
    [rBowl * 1.02, bowlH * 0.90],
    [rBowl * 1.00, bowlH],
    [rBowl * 0.84, bowlH],
    [rBowl * 0.78, bowlH * 0.92],
    [rBowl * 0.68, bowlH * 0.52],
    [rBowl * 0.36, bowlH * 0.18],
    [0, bowlH * 0.16]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 24, [L.bowlRx / rBowl, 1.0, L.bowlRz / rBowl]);
  const bowlMesh = markNamedPart(makeMesh('toilet_steel_bowl', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.seatY - bowlH, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const waterGeo = makeLatheProfile(
    [[0, 0], [rBowl * 0.52, 0], [rBowl * 0.52, 0.008 * S], [0, 0.008 * S]],
    18,
    [L.bowlRx / rBowl, 1.0, L.bowlRz / rBowl]
  );
  const waterMesh = makeMesh('toilet_bowl_water', waterGeo, matWater, false);
  waterMesh.position.set(0, L.seatY - bowlH * 0.62, L.bowlZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Structural side gusset brackets bracing the bowl to the cabinet base
  const gussetGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [[0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.03 * S, 0.15 * S], [0, 0.15 * S]],
      0.016 * S,
      0.004 * S,
      { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    )
  );
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`toilet_bowl_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matSteelDark);
    gusset.position.set(sgn * (L.bowlRx * 0.72), L.plinthH + 0.01 * S, L.cabFrontZ - 0.008 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 7. Hinged Tamper-Resistant Contoured Security Seat (`lid_pivot`, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [0, L.lidHingeY, L.lidHingeZ],
    {
      role: 'seat_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-78, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.25, 0, 0]
  });

  const seatOuter = [];
  const seatHole = [];
  const ringSegs = 20;
  const seatCenterZ = L.bowlZ - L.lidHingeZ;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    seatOuter.push([Math.cos(a) * L.bowlRx * 0.98, Math.sin(a) * L.bowlRz * 0.98]);
    seatHole.push([Math.cos(a) * L.bowlRx * 0.64, Math.sin(a) * L.bowlRz * 0.64]);
  }
  const seatGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(seatOuter, 0.020 * S, 0.006 * S, {
      axis: 'y',
      bevelSegments: 2,
      holes: [seatHole]
    })
  );
  const seatMesh = markNamedPart(makeMesh('toilet_security_seat', seatGeo, matRubber));
  seatMesh.position.set(0, 0.004 * S, seatCenterZ);
  lidOffset.add(seatMesh);
  seatGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`toilet_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(sgn * 0.068 * S, 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatY, L.bowlZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket(
    'tabletop_center',
    animGroup,
    [0, L.hasIntegratedSink ? L.cabTopY + 0.085 * S : L.cabTopY + 0.036 * S, L.cabZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('interior_socket', animGroup, [0, L.seatY - 0.12 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cabMesh, gasketMesh], {
    name: 'col_toilet_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, pedMesh, shroudMesh], {
    name: 'col_toilet_bowl',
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