// Asset: ribbed_metal_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Open-head 55-gallon ribbed steel drum with hinged clamp-ring lid, dual bungs, valve boss & spill base.
export const meta = {
  id: 'ribbed_metal_drum',
  name: 'Ribbed Metal Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['industrial', 'drum', 'barrel', 'metal', 'hazard', 'container', 'warehouse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside open drum cavity for chemical cores, loot pickups, or status VFX',
    top_stack: 'Top center of hinged lid for stacking crates, tools, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'industrial_blue', 'chemical_yellow', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.02
    },
    hasContainmentBase: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Red Industrial Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 0.94, hasContainmentBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Surplus Drum',
      values: { colorway: 'military_olive', accentColor: '', drumHeight: 0.78, hasContainmentBase: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Open Chemical Vat',
      values: { colorway: 'chemical_yellow', accentColor: '', drumHeight: 1.12, hasContainmentBase: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bio-Coolant Drum',
      values: { colorway: 'industrial_blue', accentColor: '#00E5FF', drumHeight: 0.96, hasContainmentBase: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Bare Utility Drum',
      values: { colorway: 'chemical_yellow', accentColor: '#FF9E2C', drumHeight: 0.86, hasContainmentBase: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'hazard_barrier_cone',
    'industrial_gas_cylinder',
    'steel_ammo_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'industrial_blue', 'chemical_yellow', 'military_olive'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.78, 1.12, 0.94);
  const hasContainmentBase = options.hasContainmentBase !== undefined ? Boolean(options.hasContainmentBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasContainmentBase, openAmount, nightMode, scale: scaleVal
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
    hazard_red:      { body: '#C43B33', band: '#B8C4D0', dark: '#323842', brass: '#D4A24C', glow: '#FF9E2C', labelBg: '#F2B83B' },
    industrial_blue: { body: '#2B5EA7', band: '#C4CFD9', dark: '#2C333D', brass: '#CFA04A', glow: '#00E5FF', labelBg: '#E8EFF5' },
    chemical_yellow: { body: '#D9A426', band: '#9AA6B4', dark: '#2E333B', brass: '#B8893A', glow: '#39FF88', labelBg: '#232830' },
    military_olive:  { body: '#556647', band: '#8A9486', dark: '#2E342D', brass: '#C49A48', glow: '#FF6B35', labelBg: '#D8C99B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = drumHeight * S;
  const rDrum = 0.305 * S;
  const baseLiftY = hasContainmentBase ? 0.058 * S : 0.0;
  const topY = baseLiftY + H;
  const rib1Y = baseLiftY + H * 0.34;
  const rib2Y = baseLiftY + H * 0.66;
  const midY = baseLiftY + H * 0.50;
  const innerFloorY = baseLiftY + H * 0.22;
  const liquidY = topY - 0.145 * S;
  const lidThick = 0.036 * S;
  const lidHingeZ = -(rDrum + 0.020 * S);

  const L = strictLayout({
    S, H, rDrum, baseLiftY, topY, rib1Y, rib2Y, midY, innerFloorY, liquidY, lidThick, lidHingeZ, hasContainmentBase
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.band,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matDark = makeMat('mat_drum_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.78,
    metalness: 0.12,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_drum_liner', 'secondary_trim', {
    color: '#262B33',
    roughness: 0.84,
    metalness: 0.08
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.band);
    if (matByName.mat_drum_dark) matByName.mat_drum_dark.color.set(p.dark);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.45);
    }
  });

  const bodyPairs = [
    [0, L.baseLiftY],
    [L.rDrum * 0.90, L.baseLiftY],
    [L.rDrum * 0.95, L.baseLiftY + 0.012 * S],
    [L.rDrum + 0.016 * S, L.baseLiftY + 0.018 * S],
    [L.rDrum + 0.019 * S, L.baseLiftY + 0.042 * S],
    [L.rDrum + 0.005 * S, L.baseLiftY + 0.056 * S],
    [L.rDrum, L.baseLiftY + 0.070 * S],
    [L.rDrum, L.rib1Y - 0.036 * S],
    [L.rDrum + 0.022 * S, L.rib1Y - 0.014 * S],
    [L.rDrum + 0.025 * S, L.rib1Y],
    [L.rDrum + 0.022 * S, L.rib1Y + 0.014 * S],
    [L.rDrum, L.rib1Y + 0.036 * S],
    [L.rDrum, L.rib2Y - 0.036 * S],
    [L.rDrum + 0.022 * S, L.rib2Y - 0.014 * S],
    [L.rDrum + 0.025 * S, L.rib2Y],
    [L.rDrum + 0.022 * S, L.rib2Y + 0.014 * S],
    [L.rDrum, L.rib2Y + 0.036 * S],
    [L.rDrum, L.topY - 0.054 * S],
    [L.rDrum + 0.016 * S, L.topY - 0.036 * S],
    [L.rDrum + 0.018 * S, L.topY - 0.012 * S],
    [L.rDrum + 0.006 * S, L.topY],
    [L.rDrum - 0.020 * S, L.topY],
    [L.rDrum - 0.024 * S, L.topY - 0.024 * S],
    [L.rDrum - 0.024 * S, L.innerFloorY + 0.014 * S],
    [L.rDrum - 0.038 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyPairs, 32, null, 28);
  const bodyMesh = markNamedPart(makeMesh('drum_body_shell', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const ribBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDrum + 0.020 * S, -0.012 * S],
    [L.rDrum + 0.031 * S, -0.009 * S],
    [L.rDrum + 0.033 * S, 0],
    [L.rDrum + 0.031 * S, 0.009 * S],
    [L.rDrum + 0.020 * S, 0.012 * S],
    [L.rDrum + 0.019 * S, 0],
    [L.rDrum + 0.020 * S, -0.012 * S]
  ], 32, null, 24));
  for (const [idx, ry] of [[1, L.rib1Y], [2, L.rib2Y]]) {
    const band = markNamedPart(makeMesh(`drum_rib_band_${idx}`, ribBandGeo, matSteel));
    band.position.y = ry;
    animGroup.add(band);
  }
  ribBandGeo.dispose();

  const linerRingGeo = makeLatheProfile([
    [L.rDrum - 0.026 * S, L.innerFloorY],
    [L.rDrum - 0.026 * S, L.topY - 0.032 * S],
    [L.rDrum - 0.034 * S, L.topY - 0.032 * S],
    [L.rDrum - 0.034 * S, L.innerFloorY],
    [L.rDrum - 0.026 * S, L.innerFloorY]
  ], 24, null, 24);
  const linerRing = makeMesh('drum_inner_liner', linerRingGeo, matLiner, false);
  animGroup.add(linerRing);
  linerRingGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, L.liquidY - 0.018 * S],
    [L.rDrum - 0.032 * S, L.liquidY - 0.018 * S],
    [L.rDrum - 0.030 * S, L.liquidY + 0.006 * S],
    [L.rDrum * 0.72, L.liquidY],
    [L.rDrum * 0.36, L.liquidY + 0.004 * S],
    [0, L.liquidY + 0.006 * S]
  ], 24, null, 20);
  const liquidMesh = markNamedPart(makeMesh('drum_liquid_surface', liquidGeo, matDark, false));
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const glowCoreGeo = makeLatheProfile([
    [0, L.liquidY + 0.004 * S],
    [L.rDrum * 0.38, L.liquidY + 0.004 * S],
    [L.rDrum * 0.42, L.liquidY + 0.012 * S],
    [L.rDrum * 0.24, L.liquidY + 0.018 * S],
    [0, L.liquidY + 0.020 * S]
  ], 20, null, 18);
  const glowCore = markNamedPart(makeMesh('drum_glow_core', glowCoreGeo, matGlow, false));
  animGroup.add(glowCore);
  glowCoreGeo.dispose();

  const seamStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.H * 0.84, 0.018 * S, 0.005 * S, 1, 2.8));
  const seamStrip = markNamedPart(makeMesh('drum_rear_seam_strip', seamStripGeo, matSteel));
  seamStrip.position.set(0, L.midY, -(L.rDrum + 0.004 * S));
  animGroup.add(seamStrip);
  seamStripGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [ri, ry] of [[1, 0.18], [2, 0.44], [3, 0.56], [4, 0.82]]) {
    const rv = makeMesh(`drum_rear_rivet_${ri}`, rivetGeo, matBrass, false);
    rv.position.set(0, L.baseLiftY + L.H * ry, -(L.rDrum + 0.014 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const valveY = L.baseLiftY + L.H * 0.20;
  const valveMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const valveMount = markNamedPart(makeMesh('drum_valve_boss', valveMountGeo, matSteel));
  valveMount.position.set(L.rDrum + 0.004 * S, valveY, 0);
  animGroup.add(valveMount);
  valveMountGeo.dispose();

  const valvePipeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.068 * S], [0.028 * S, 0.074 * S], [0.028 * S, 0.088 * S], [0, 0.088 * S]
  ], 14, null, 24);
  const valvePipe = makeMesh('drum_valve_pipe', valvePipeGeo, matBrass);
  valvePipe.rotation.z = -Math.PI * 0.5;
  valvePipe.position.set(L.rDrum + 0.006 * S, valveY, 0);
  animGroup.add(valvePipe);
  valvePipeGeo.dispose();

  const valveStemGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.054 * S], [0, 0.054 * S]], 10, null, 24);
  const valveStem = makeMesh('drum_valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(L.rDrum + 0.058 * S, valveY + 0.010 * S, 0);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valveWheel = markNamedPart(makeMesh('drum_valve_wheel', new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 16), matBody));
  valveWheel.rotation.x = Math.PI * 0.5;
  valveWheel.position.set(L.rDrum + 0.058 * S, valveY + 0.062 * S, 0);
  animGroup.add(valveWheel);

  const gaugeY = L.baseLiftY + L.H * 0.78;
  const gaugeStubGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.058 * S], [0, 0.058 * S]], 12, null, 24);
  const gaugeStub = makeMesh('drum_gauge_stub', gaugeStubGeo, matBrass);
  gaugeStub.rotation.z = Math.PI * 0.5;
  gaugeStub.position.set(-(L.rDrum - 0.006 * S), gaugeY, 0.04 * S);
  animGroup.add(gaugeStub);
  gaugeStubGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.052 * S, -0.022 * S],
    [0.056 * S, -0.014 * S],
    [0.056 * S, 0.018 * S],
    [0.050 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 20, null, 26);
  const gaugeBody = markNamedPart(makeMesh('drum_pressure_gauge', gaugeBodyGeo, matSteel));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(-(L.rDrum + 0.054 * S), gaugeY, 0.056 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const gaugeLed = makeMesh('drum_gauge_led', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
  gaugeLed.position.set(-(L.rDrum + 0.054 * S), gaugeY + 0.054 * S, 0.056 * S);
  animGroup.add(gaugeLed);

  const matGaugeDial = makeCanvasDecal('mat_drum_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1C2128';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });
  mountSurfaceDecal('drum_gauge_dial_decal', gaugeBody, matGaugeDial, [0.084 * S, 0.084 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i - 6, 38);
      ctx2d.lineTo(i - 28, 38);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 38);
      ctx2d.lineTo(i + 22, h - 38);
      ctx2d.lineTo(i - 6, h);
      ctx2d.lineTo(i - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D93829';
    ctx2d.beginPath();
    ctx2d.moveTo(104, 62);
    ctx2d.lineTo(164, 128);
    ctx2d.lineTo(104, 194);
    ctx2d.lineTo(44, 128);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 104, 130, 80);
    ctx2d.fillStyle = colorway === 'chemical_yellow' ? '#F4F6F8' : '#1E232A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DRUM-55', 194, 108, 286);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('UN 1A2 / STEEL', 194, 158, 286);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('drum_front_hazard_decal', bodyMesh, matHazardDecal, [L.rDrum * 1.12, L.H * 0.21], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasContainmentBase) {
    const baseTrayGeo = makeLatheProfile([
      [0, 0],
      [L.rDrum + 0.056 * S, 0],
      [L.rDrum + 0.068 * S, 0.014 * S],
      [L.rDrum + 0.068 * S, L.baseLiftY + 0.022 * S],
      [L.rDrum + 0.054 * S, L.baseLiftY + 0.028 * S],
      [L.rDrum + 0.032 * S, L.baseLiftY + 0.028 * S],
      [L.rDrum + 0.024 * S, L.baseLiftY + 0.004 * S],
      [0, L.baseLiftY + 0.004 * S]
    ], 24, null, 24);
    const baseTray = markNamedPart(makeMesh('drum_containment_base', baseTrayGeo, matDark));
    animGroup.add(baseTray);
    baseTrayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.088 * S, 0.010 * S, 1, 2.8));
    const boltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 6, null, 20);
    for (let fi = 0; fi < 4; fi++) {
      const ang = Math.PI * 0.25 + fi * Math.PI * 0.5;
      const fx = Math.cos(ang) * (L.rDrum + 0.044 * S);
      const fz = Math.sin(ang) * (L.rDrum + 0.044 * S);
      const foot = makeMesh(`drum_base_foot_${fi + 1}`, footGeo, matSteel);
      foot.position.set(fx, 0.026 * S, fz);
      foot.rotation.y = -ang;
      animGroup.add(foot);

      const bolt = makeMesh(`drum_base_bolt_${fi + 1}`, boltGeo, matBrass, false);
      bolt.position.set(fx, 0.050 * S, fz);
      animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.11 * S, 0.006 * S, 1, 2.8));
    const handleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const brk = makeMesh(`drum_handle_bracket_${tag}`, handleBracketGeo, matSteel);
      brk.position.set(sx * (L.rDrum + 0.004 * S), L.baseLiftY + L.H * 0.52, 0);
      animGroup.add(brk);

      const ring = makeMesh(`drum_lift_handle_${tag}`, handleRingGeo, matDark);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.rDrum + 0.022 * S), L.baseLiftY + L.H * 0.49, 0);
      animGroup.add(ring);
    }
    handleBracketGeo.dispose();
    handleRingGeo.dispose();
  }

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const hingeBracket = markNamedPart(makeMesh('drum_rear_hinge_mount', hingeBracketGeo, matSteel));
  hingeBracket.position.set(0, L.topY - 0.018 * S, L.lidHingeZ + 0.012 * S);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, -0.068 * S], [0.014 * S, -0.068 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]], 12, null, 24);
  const hingePin = makeMesh('drum_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.topY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const lidStrap = makeMesh('lid_hinge_strap', lidStrapGeo, matSteel);
  lidStrap.position.set(0, 0.014 * S, 0.036 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const lidCapGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rDrum - 0.028 * S, -0.010 * S],
    [L.rDrum - 0.022 * S, 0.004 * S],
    [L.rDrum + 0.018 * S, 0.004 * S],
    [L.rDrum + 0.020 * S, L.lidThick],
    [L.rDrum - 0.004 * S, L.lidThick + 0.008 * S],
    [L.rDrum - 0.024 * S, L.lidThick - 0.006 * S],
    [L.rDrum * 0.78, L.lidThick - 0.006 * S],
    [L.rDrum * 0.72, L.lidThick + 0.004 * S],
    [L.rDrum * 0.64, L.lidThick - 0.004 * S],
    [0, L.lidThick - 0.004 * S]
  ], 32, null, 24);
  const lidCap = markNamedPart(makeMesh('drum_lid_cap', lidCapGeo, matBody));
  lidCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const clampRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDrum + 0.016 * S, -0.008 * S],
    [L.rDrum + 0.032 * S, -0.004 * S],
    [L.rDrum + 0.034 * S, L.lidThick * 0.55],
    [L.rDrum + 0.030 * S, L.lidThick + 0.010 * S],
    [L.rDrum + 0.014 * S, L.lidThick + 0.010 * S],
    [L.rDrum + 0.014 * S, -0.008 * S]
  ], 32, null, 24));
  const clampRing = markNamedPart(makeMesh('lid_clamp_ring', clampRingGeo, matSteel));
  clampRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(clampRing);
  clampRingGeo.dispose();

  const latchLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.026 * S], [0.044 * S, 0.026 * S], [0.036 * S, -0.038 * S], [-0.036 * S, -0.038 * S]],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchLug = markNamedPart(makeMesh('lid_clamp_latch', latchLugGeo, matBrass));
  latchLug.position.set(0, 0.004 * S, lidCenterZ + L.rDrum + 0.026 * S);
  lidOffset.add(latchLug);
  latchLugGeo.dispose();

  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const latchHandle = makeMesh('lid_latch_lever', latchHandleGeo, matDark);
  latchHandle.position.set(0.046 * S, -0.020 * S, lidCenterZ + L.rDrum + 0.040 * S);
  latchHandle.rotation.z = -0.22;
  lidOffset.add(latchHandle);
  latchHandleGeo.dispose();

  const bungLargeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.018 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 16, null, 24));
  const bungLarge = markNamedPart(makeMesh('lid_bung_large', bungLargeGeo, matBrass));
  bungLarge.position.set(-0.145 * S, L.lidThick - 0.008 * S, lidCenterZ + 0.115 * S);
  lidOffset.add(bungLarge);
  bungLargeGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const bungBar = makeMesh('lid_bung_bar', bungBarGeo, matSteel);
  bungBar.position.set(-0.145 * S, L.lidThick + 0.022 * S, lidCenterZ + 0.115 * S);
  bungBar.rotation.y = 0.55;
  lidOffset.add(bungBar);
  bungBarGeo.dispose();

  const bungSmallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 12, null, 24));
  const bungSmall = markNamedPart(makeMesh('lid_bung_small', bungSmallGeo, matSteel));
  bungSmall.position.set(0.155 * S, L.lidThick - 0.008 * S, lidCenterZ - 0.095 * S);
  lidOffset.add(bungSmall);
  bungSmallGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_drum_top_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('55 GAL', cx, cy - 18, 170);
    ctx2d.fillStyle = '#E8EFF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX 250KG', cx, cy + 28, 170);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('lid_top_stencil_decal', lidCap, matTopStencil, [0.21 * S, 0.21 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_drum_body',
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