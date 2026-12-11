// Asset: yellow_hazmat_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow 55-gallon ribbed hazmat drum with hinged clamp lid, glowing toxic sludge,
// pressure relief valve/gauge, optional bolted containment cage, and 256px hazard stencils.

export const meta = {
  id: 'yellow_hazmat_barrel',
  name: 'Yellow Hazmat Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'destructible', 'customizable_colorway'],
  sceneTags: ['industrial', 'hazmat', 'barrel', 'drum', 'chemical', 'toxic', 'destructible', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow barrel cavity above chemical sludge for hazard VFX or pickup drops',
    top_stack: 'Top center of closed drum lid for stacking crates, clipboards, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bio_lime', 'nuclear_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.04
    },
    hasContainmentCage: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Caged Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', barrelHeight: 0.92, hasContainmentCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bio-Lime Drum',
      values: { colorway: 'bio_lime', accentColor: '', barrelHeight: 0.76, hasContainmentCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Nuclear Containment Drum',
      values: { colorway: 'nuclear_orange', accentColor: '', barrelHeight: 1.12, hasContainmentCage: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Open Radioactive Leak (Night)',
      values: { colorway: 'hazard_yellow', accentColor: '#39FF14', barrelHeight: 0.96, hasContainmentCage: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Open Chemical Barrel',
      values: { colorway: 'bio_lime', accentColor: '#FF9E2C', barrelHeight: 0.88, hasContainmentCage: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hazard_warning_barricade',
    'industrial_chemical_crate',
    'biohazard_spill_kit',
    'pressurized_gas_cylinder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bio_lime', 'nuclear_orange'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.76, 1.12, 0.92);
  const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasContainmentCage, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:  { drum: '#F2B705', band: '#2B3038', steel: '#9AA5B1', latch: '#D93829', sludge: '#52FF2A', inner: '#23282E' },
    bio_lime:       { drum: '#A8D61E', band: '#262E28', steel: '#92A09B', latch: '#E85D04', sludge: '#00E5FF', inner: '#1F2822' },
    nuclear_orange: { drum: '#E86A17', band: '#2D2A29', steel: '#A4ABB5', latch: '#F2B705', sludge: '#FFB703', inner: '#292320' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const sludgeHex = resolveHex(accentColor, pal.sludge);

  const S = scaleVal;
  const skidH = hasContainmentCage ? 0.042 * S : 0;
  const drumBaseY = skidH;
  const barrelH = barrelHeight * S;
  const rDrum = 0.295 * S;
  const rRib = rDrum + 0.018 * S;
  const rRim = rDrum + 0.014 * S;
  const rInner = rDrum - 0.022 * S;
  const rLid = rRim + 0.010 * S;
  const lidH = 0.044 * S;
  const lidDeckY = 0.032 * S;
  const lidHingeY = drumBaseY + barrelH;
  const lidHingeZ = -rRim;
  const sludgeY = drumBaseY + barrelH * 0.74;
  const rGauge = 0.056 * S;

  const L = strictLayout({
    S, skidH, drumBaseY, barrelH, rDrum, rRib, rRim, rInner, rLid,
    lidH, lidDeckY, lidHingeY, lidHingeZ, sludgeY, rGauge, hasContainmentCage
  });

  const matDrum = makeMat('mat_barrel_drum', 'primary_surface', {
    color: pal.drum,
    roughness: 0.44,
    metalness: 0.22,
    hdrMetalness: 0.46,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_barrel_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrel_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matLatch = makeMat('mat_barrel_latch', 'cloth_accent', {
    color: pal.latch,
    roughness: 0.36,
    metalness: 0.18,
    hdrMetalness: 0.35
  });
  const matInner = makeMat('mat_barrel_inner', 'stone_mineral', {
    color: pal.inner,
    roughness: 0.86,
    metalness: 0.05
  });
  const matSludge = makeMat('mat_barrel_sludge', 'emissive_core', {
    color: sludgeHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: sludgeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: sludgeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: sludgeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const sHex = rHex(applied.accentColor, p.sludge);
    if (matByName.mat_barrel_drum) matByName.mat_barrel_drum.color.set(p.drum);
    if (matByName.mat_barrel_band) matByName.mat_barrel_band.color.set(p.band);
    if (matByName.mat_barrel_steel) matByName.mat_barrel_steel.color.set(p.steel);
    if (matByName.mat_barrel_latch) matByName.mat_barrel_latch.color.set(p.latch);
    if (matByName.mat_barrel_inner) matByName.mat_barrel_inner.color.set(p.inner);
    if (matByName.mat_barrel_sludge) {
      matByName.mat_barrel_sludge.color.set(sHex);
      setDayEmissive(matByName.mat_barrel_sludge, sHex, 0.28);
      setNightEmissive(matByName.mat_barrel_sludge, sHex, 1.45);
    }
  });

  const drumPts = [
    [0, 0],
    [L.rDrum * 0.94, 0],
    [L.rRim, 0.012 * S],
    [L.rRim, 0.040 * S],
    [L.rDrum, 0.056 * S],
    [L.rDrum, L.barrelH * 0.30],
    [L.rRib, L.barrelH * 0.325],
    [L.rRib, L.barrelH * 0.355],
    [L.rDrum, L.barrelH * 0.38],
    [L.rDrum, L.barrelH * 0.62],
    [L.rRib, L.barrelH * 0.645],
    [L.rRib, L.barrelH * 0.675],
    [L.rDrum, L.barrelH * 0.70],
    [L.rDrum, L.barrelH - 0.052 * S],
    [L.rRim, L.barrelH - 0.036 * S],
    [L.rRim, L.barrelH - 0.008 * S],
    [L.rRim - 0.010 * S, L.barrelH],
    [L.rInner, L.barrelH],
    [L.rInner, L.barrelH * 0.56],
    [0, L.barrelH * 0.56]
  ];
  const drumGeo = makeLatheProfile(drumPts, 28, null, 28);
  const drumMesh = markNamedPart(makeMesh('barrel_body', drumGeo, matDrum));
  drumMesh.position.set(0, L.drumBaseY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const innerWallGeo = makeLatheProfile([
    [0, L.barrelH * 0.565],
    [L.rInner - 0.006 * S, L.barrelH * 0.565],
    [L.rInner - 0.006 * S, L.barrelH - 0.012 * S],
    [L.rInner - 0.012 * S, L.barrelH - 0.012 * S],
    [L.rInner - 0.012 * S, L.barrelH * 0.575],
    [0, L.barrelH * 0.575]
  ], 22, null, 35);
  const innerWall = makeMesh('barrel_cavity_liner', innerWallGeo, matInner);
  innerWall.position.set(0, L.drumBaseY, 0);
  animGroup.add(innerWall);
  innerWallGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rRim + 0.006 * S, 0.018 * S, 8, 28);
  for (const [bName, by] of [
    ['barrel_bumper_bot', L.drumBaseY + 0.032 * S],
    ['barrel_bumper_top', L.lidHingeY - 0.026 * S]
  ]) {
    const bumper = markNamedPart(makeMesh(bName, bumperGeo, matBand));
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(0, by, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const sludgeGeo = makeSmoothBlob(L.rInner - 0.016 * S, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const sludgeMesh = markNamedPart(makeMesh('barrel_toxic_sludge', sludgeGeo, matSludge, false));
  sludgeMesh.position.set(0, L.sludgeY, 0);
  animGroup.add(sludgeMesh);
  sludgeGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(1.0, 10, 8);
  for (const [bi, bx, bz, br] of [
    [1, -0.09, 0.06, 0.034],
    [2, 0.08, -0.05, 0.028],
    [3, 0.02, 0.11, 0.022],
    [4, -0.06, -0.10, 0.025],
    [5, 0.12, 0.05, 0.019]
  ]) {
    const bub = makeMesh(`barrel_sludge_bubble_${bi}`, bubbleGeo, matSludge, false);
    bub.scale.set(br * S, br * 0.78 * S, br * S);
    bub.position.set(bx * S, L.sludgeY + br * 0.35 * S, bz * S);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.078 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const latchHousing = markNamedPart(makeMesh('barrel_clamp_housing', latchHousingGeo, matSteel));
  latchHousing.position.set(0, L.lidHingeY - 0.042 * S, L.rRim + 0.016 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.048 * S], [0.024 * S, 0.048 * S], [0.018 * S, -0.055 * S], [-0.018 * S, -0.055 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchLever = markNamedPart(makeMesh('barrel_clamp_lever', latchLeverGeo, matLatch));
  latchLever.position.set(0, L.lidHingeY - 0.056 * S, L.rRim + 0.042 * S);
  latchLever.rotation.x = openAmount > 0.1 ? -0.45 : 0.12;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.046 * S, 0.006 * S, 1, 2.8));
  for (const [hTag, hx] of [['l', 0.046 * S], ['r', -0.046 * S]]) {
    const hBrk = makeMesh(`barrel_hinge_bracket_${hTag}`, hingeBracketGeo, matSteel);
    hBrk.position.set(hx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.016 * S);
    animGroup.add(hBrk);
  }
  hingeBracketGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.145 * S, 10);
  const hingePin = markNamedPart(makeMesh('barrel_hinge_pin', hingePinGeo, matBand));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.014 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const valveGroup = makeGroup('barrel_valve_assembly');
  const valveY = L.drumBaseY + L.barrelH * 0.78;
  const valvePipe = makeStrutBetween(
    'barrel_valve_pipe',
    [L.rDrum - 0.025 * S, valveY, 0],
    [L.rDrum + 0.088 * S, valveY, 0],
    0.022 * S,
    matSteel,
    { embed: 0.01 * S, radialSeg: 10, parent: valveGroup }
  );
  markNamedPart(valvePipe);

  const valveWheel = markNamedPart(makeMesh('barrel_valve_wheel', new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 16), matLatch));
  valveWheel.rotation.y = Math.PI * 0.5;
  valveWheel.position.set(L.rDrum + 0.092 * S, valveY, 0);
  valveGroup.add(valveWheel);

  const spokeGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.096 * S, 6);
  for (const [si, rotX] of [[1, 0], [2, Math.PI * 0.5]]) {
    const sp = makeMesh(`barrel_valve_spoke_${si}`, spokeGeo, matLatch);
    sp.rotation.x = rotX;
    sp.position.set(L.rDrum + 0.092 * S, valveY, 0);
    valveGroup.add(sp);
  }
  spokeGeo.dispose();

  const gaugeStem = makeStrutBetween(
    'barrel_gauge_stem',
    [L.rDrum + 0.048 * S, valveY, 0],
    [L.rDrum + 0.048 * S, valveY + 0.068 * S, 0],
    0.012 * S,
    matSteel,
    { embed: 0.01 * S, radialSeg: 8, parent: valveGroup }
  );
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.92, -0.018 * S],
    [L.rGauge, -0.010 * S],
    [L.rGauge, 0.014 * S],
    [L.rGauge * 0.88, 0.018 * S],
    [0, 0.018 * S]
  ], 18, null, 30);
  const gaugeBody = markNamedPart(makeMesh('barrel_pressure_gauge', gaugeBodyGeo, matBand));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(L.rDrum + 0.048 * S, valveY + 0.088 * S, 0);
  valveGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_barrel_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4E8';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.42;
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D93829';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.54, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });
  mountSurfaceDecal('barrel_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: valveGroup
  });

  const gaugeLens = makeMesh('barrel_gauge_lens', new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.006 * S, 16), matGlass, false);
  gaugeLens.rotation.x = Math.PI * 0.5;
  gaugeLens.position.set(L.rDrum + 0.048 * S, valveY + 0.088 * S, 0.022 * S);
  valveGroup.add(gaugeLens);
  animGroup.add(valveGroup);

  const matFrontStencil = makeCanvasDecal('mat_barrel_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B705';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#181B20';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 8);
      ctx2d.lineTo(sx + 18, 8);
      ctx2d.lineTo(sx - 6, 40);
      ctx2d.lineTo(sx - 24, 40);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 40);
      ctx2d.lineTo(sx + 18, h - 40);
      ctx2d.lineTo(sx - 6, h - 8);
      ctx2d.lineTo(sx - 24, h - 8);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B705';
    ctx2d.fillRect(8, 40, w - 16, h - 80);
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.fillStyle = '#181B20';
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI * 0.5 + k * ((Math.PI * 2) / 3) - 0.42;
      const a1 = a0 + 0.84;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, 52, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B705';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 17, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HAZMAT-04', cx, h - 52, w - 36);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('barrel_front_stencil', drumMesh, matFrontStencil, [0.27 * S, L.barrelH * 0.25], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_barrel_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAE4D3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D93829';
    ctx2d.fillRect(14, 14, w - 28, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS 8 CORROSIVE', w * 0.5, 40, w - 36);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UN 1789 · SEALED', w * 0.5, 78, w - 36);
    for (let bx = 28; bx < w - 28; bx += 10) {
      ctx2d.fillRect(bx, 90, (bx % 20 === 0) ? 5 : 2, 24);
    }
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.10 });
  mountSurfaceDecal('barrel_rear_plate', drumMesh, matRearPlate, [0.24 * S, L.barrelH * 0.17], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasContainmentCage) {
    const octPts = [];
    const rSkid = L.rRim + 0.048 * S;
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI * 0.25);
      octPts.push([Math.cos(a) * rSkid, Math.sin(a) * rSkid]);
    }
    const skidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.skidH, 0.008 * S, {
      axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1
    }));
    const skidMesh = markNamedPart(makeMesh('barrel_cage_skid', skidGeo, matBand));
    skidMesh.position.set(0, L.skidH * 0.5, 0);
    animGroup.add(skidMesh);
    skidGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.barrelH - 0.02 * S, 0.034 * S, 0.007 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
    const rPost = L.rRib + 0.018 * S;
    for (const [pIdx, angDeg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
      const aRad = (angDeg * Math.PI) / 180;
      const px = Math.cos(aRad) * rPost;
      const pz = Math.sin(aRad) * rPost;
      const post = makeMesh(`barrel_cage_post_${pIdx}`, postGeo, matSteel);
      post.position.set(px, L.drumBaseY + L.barrelH * 0.49, pz);
      post.rotation.y = -aRad;
      animGroup.add(post);

      for (const [bTag, by] of [['top', L.lidHingeY - 0.06 * S], ['bot', L.drumBaseY + 0.06 * S]]) {
        const bolt = makeMesh(`barrel_cage_bolt_${pIdx}_${bTag}`, boltGeo, matBand);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.rotation.y = -aRad;
        bolt.position.set(Math.cos(aRad) * (rPost + 0.018 * S), by, Math.sin(aRad) * (rPost + 0.018 * S));
        animGroup.add(bolt);
      }
    }
    postGeo.dispose();
    boltGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(rPost, 0.014 * S, 8, 28);
    for (const [rName, ry] of [
      ['barrel_cage_ring_low', L.drumBaseY + L.barrelH * 0.20],
      ['barrel_cage_ring_high', L.drumBaseY + L.barrelH * 0.82]
    ]) {
      const cRing = markNamedPart(makeMesh(rName, cageRingGeo, matSteel));
      cRing.rotation.x = Math.PI * 0.5;
      cRing.position.set(0, ry, 0);
      animGroup.add(cRing);
    }
    cageRingGeo.dispose();

    const handlePts = [
      [0, -0.055 * S, -0.09 * S],
      [0.048 * S, -0.032 * S, -0.065 * S],
      [0.055 * S, 0, 0],
      [0.048 * S, -0.032 * S, 0.065 * S],
      [0, -0.055 * S, 0.09 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8);
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const handle = markNamedPart(makeMesh(`barrel_lift_handle_${sTag}`, handleGeo, matBand));
      handle.position.set(sx * (rPost + 0.004 * S), L.drumBaseY + L.barrelH * 0.52, 0);
      if (sx < 0) handle.rotation.y = Math.PI;
      animGroup.add(handle);
    }
    handleGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidPts = [
    [0, -0.010 * S],
    [L.rInner - 0.005 * S, -0.010 * S],
    [L.rInner - 0.005 * S, 0.006 * S],
    [L.rLid, 0.006 * S],
    [L.rLid, 0.034 * S],
    [L.rLid - 0.014 * S, L.lidH],
    [L.rLid * 0.78, L.lidH],
    [L.rLid * 0.72, L.lidDeckY],
    [0, L.lidDeckY]
  ];
  const lidGeo = makeLatheProfile(lidPts, 28, null, 28);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matDrum));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rLid + 0.004 * S, 0.015 * S, 8, 28);
  const clampRing = markNamedPart(makeMesh('barrel_lid_clamp_ring', clampRingGeo, matSteel));
  clampRing.rotation.x = Math.PI * 0.5;
  clampRing.position.set(0, 0.022 * S, L.rRim);
  lidOffset.add(clampRing);
  clampRingGeo.dispose();

  const bungBigGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.024 * S],
    [0.036 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 14, null, 30);
  const bungBig = markNamedPart(makeMesh('barrel_lid_bung_main', bungBigGeo, matSteel));
  bungBig.position.set(0.125 * S, L.lidDeckY - 0.004 * S, L.rRim - 0.085 * S);
  lidOffset.add(bungBig);
  bungBigGeo.dispose();

  const bungBar = makeMesh('barrel_lid_bung_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5)), matBand);
  bungBar.position.set(0.125 * S, L.lidDeckY + 0.028 * S, L.rRim - 0.085 * S);
  lidOffset.add(bungBar);

  const bungVentGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.026 * S, 8);
  const bungVent = markNamedPart(makeMesh('barrel_lid_vent_plug', bungVentGeo, matSteel));
  bungVent.position.set(-0.135 * S, L.lidDeckY + 0.009 * S, L.rRim - 0.075 * S);
  lidOffset.add(bungVent);
  bungVentGeo.dispose();

  const beaconBase = makeMesh('barrel_lid_beacon_base', new THREE.CylinderGeometry(0.034 * S, 0.040 * S, 0.020 * S, 14), matBand);
  beaconBase.position.set(-0.115 * S, L.lidDeckY + 0.006 * S, L.rRim + 0.095 * S);
  lidOffset.add(beaconBase);

  const beaconCore = markNamedPart(makeMesh('barrel_lid_beacon_led', new THREE.SphereGeometry(0.020 * S, 12, 8), matSludge, false));
  beaconCore.position.set(-0.115 * S, L.lidDeckY + 0.024 * S, L.rRim + 0.095 * S);
  lidOffset.add(beaconCore);

  const beaconDome = makeMesh('barrel_lid_beacon_dome', new THREE.SphereGeometry(0.029 * S, 14, 10), matGlass, false);
  beaconDome.position.set(-0.115 * S, L.lidDeckY + 0.024 * S, L.rRim + 0.095 * S);
  lidOffset.add(beaconDome);

  const matLidDecal = makeCanvasDecal('mat_barrel_lid_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2B705';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 58);
    ctx2d.lineTo(cx + 56, cy + 40);
    ctx2d.lineTo(cx - 56, cy + 40);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B705';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', cx, cy + 28, 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('barrel_lid_emblem', lidMesh, matLidDecal, [L.rLid * 0.52, L.rLid * 0.52], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0.02 * S, -0.02 * S],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.sludgeY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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