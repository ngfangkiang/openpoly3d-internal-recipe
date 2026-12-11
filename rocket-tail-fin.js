// Asset: rocket_tail_fin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Swept aerodynamic rocket stabilizer fin with root bulkhead flange, articulated elevon flap,
// thermal leading edge, avionics bay, and toggleable outboard vernier thruster pod.

export const meta = {
  id: 'rocket_tail_fin',
  name: 'Rocket Tail Fin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_component', 'articulated_flap', 'customizable_colorway'],
  sceneTags: ['rocket', 'tail_fin', 'space', 'aerospace', 'crafting', 'component', 'thruster', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    root_mount: 'Fuselage bulkhead mounting rail on -X face for rocket hull or pipe coupling',
    thruster_fx: 'Outboard vernier nozzle exit or wingtip port for attitude thruster VFX',
    top_stack: 'Upper root bulkhead shoulder for attaching telemetry beacons or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apollo_crimson',
      options: ['apollo_crimson', 'orbital_white', 'cobalt_booster']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasVernierPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flapDeflection: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -1.0,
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apollo Crimson Stabilizer',
      values: { colorway: 'apollo_crimson', accentColor: '', finSpan: 1.05, hasVernierPod: true, flapDeflection: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Orbital Stub Fin',
      values: { colorway: 'orbital_white', accentColor: '', finSpan: 0.80, hasVernierPod: false, flapDeflection: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Cobalt Booster Fin',
      values: { colorway: 'cobalt_booster', accentColor: '', finSpan: 1.32, hasVernierPod: true, flapDeflection: 0.45, nightMode: false, scale: 1.24 }
    },
    night_or_state: {
      label: 'Night Launch Ready Fin',
      values: { colorway: 'apollo_crimson', accentColor: '#00E5FF', finSpan: 1.10, hasVernierPod: true, flapDeflection: -0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Swept Delta Fin',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', finSpan: 1.20, hasVernierPod: false, flapDeflection: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_thruster_nozzle',
    'orbital_fuel_tank',
    'spacecraft_nose_cone',
    'launch_pad_fuel_hose'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apollo_crimson', 'orbital_white', 'cobalt_booster'], 'apollo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finSpan = clamp(options.finSpan, 0.80, 1.35, 1.05);
  const hasVernierPod = options.hasVernierPod !== undefined ? Boolean(options.hasVernierPod) : true;
  const flapDeflection = clamp(options.flapDeflection, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, finSpan, hasVernierPod, flapDeflection, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    apollo_crimson: { primary: '#C93B4B', thermal: '#323842', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262B33', glow: '#FF9E2C', stripe: '#FFF6E5' },
    orbital_white:  { primary: '#E4EAF0', thermal: '#2E343E', metal: '#9AA6B5', brass: '#D4A24C', rubber: '#232830', glow: '#00E5FF', stripe: '#C93B4B' },
    cobalt_booster: { primary: '#2F6FD6', thermal: '#2B313B', metal: '#C2CDD8', brass: '#E2B24E', rubber: '#22262E', glow: '#00E5FF', stripe: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.apollo_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = finSpan * S;
  const rootX = -span * 0.45;
  const tipX = span * 0.55;
  const footH = 0.062 * S;
  const flangeW = 0.14 * S;
  const flangeH = 1.18 * S;
  const flangeD = 0.34 * S;
  const elevonY = 0.185 * S;
  const elevonH = 0.105 * S;
  const elevonSpan = span * 0.64;
  const elevonCenterX = rootX + span * 0.48;
  const rPod = 0.088 * S;
  const rNozzle = 0.072 * S;
  const rBolt = 0.015 * S;
  const rBeacon = 0.036 * S;
  const L = strictLayout({
    S, span, rootX, tipX, footH, flangeW, flangeH, flangeD,
    elevonY, elevonH, elevonSpan, elevonCenterX,
    rPod, rNozzle, rBolt, rBeacon,
    hasVernierPod, flapDeflection
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matPrimary = makeMat('mat_fin_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matThermal = makeMat('mat_fin_thermal', 'secondary_trim', {
    color: pal.thermal, roughness: 0.86, metalness: 0.04, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_fin_titanium', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_fin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_fin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fin_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
  });
  const matGlow = makeMat('mat_fin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apollo_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fin_primary) matByName.mat_fin_primary.color.set(p.primary);
    if (matByName.mat_fin_thermal) matByName.mat_fin_thermal.color.set(p.thermal);
    if (matByName.mat_fin_titanium) matByName.mat_fin_titanium.color.set(p.metal);
    if (matByName.mat_fin_brass) matByName.mat_fin_brass.color.set(p.brass);
    if (matByName.mat_fin_rubber) matByName.mat_fin_rubber.color.set(p.rubber);
    if (matByName.mat_fin_glow) {
      matByName.mat_fin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fin_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_fin_glow, gHex, 1.55);
    }
  });

  // 1. Root Mounting Cradle Foot & Fuselage Bulkhead Flange (-X)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.footH, 0.42 * S, 0.016 * S, 2, smoothVal));
  const footMesh = markNamedPart(makeMesh('fin_root_foot', footGeo, matThermal));
  footMesh.position.set(L.rootX + 0.04 * S, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = makeRoundedBox(0.30 * S, 0.018 * S, 0.36 * S, 0.006 * S, 1, 2.5);
  const footPad = makeMesh('fin_root_damper_pad', padGeo, matRubber);
  footPad.position.set(L.rootX + 0.04 * S, 0.009 * S, 0);
  animGroup.add(footPad);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.022 * S, 2, smoothVal, 0.92));
  const flangeMesh = markNamedPart(makeMesh('fin_root_flange', flangeGeo, matMetal));
  flangeMesh.position.set(L.rootX - 0.03 * S, L.footH + L.flangeH * 0.5 - 0.01 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const collarProfile = [
    [-0.08 * S, -0.52 * S], [0.06 * S, -0.48 * S], [0.08 * S, 0.44 * S],
    [-0.04 * S, 0.52 * S], [-0.08 * S, 0.52 * S]
  ];
  const rootSaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarProfile, L.flangeD * 0.72, 0.012 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const rootSaddle = markNamedPart(makeMesh('fin_root_saddle', rootSaddleGeo, matThermal));
  rootSaddle.position.set(L.rootX + 0.05 * S, L.footH + L.flangeH * 0.52, 0);
  animGroup.add(rootSaddle);
  rootSaddleGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.032 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);
  const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.045 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const [bIdx, by] of [0.24, 0.56, 0.88, 1.14].entries()) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`fin_flange_bolt_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(L.rootX - L.flangeW * 0.5 - 0.025 * S, by * S, sz * (L.flangeD * 0.34));
      animGroup.add(bolt);
    }
  }
  for (const [pIdx, py] of [0.40, 1.02].entries()) {
    const pin = makeMesh(`fin_align_pin_${pIdx + 1}`, pinGeo, matBrass);
    pin.position.set(L.rootX - L.flangeW * 0.5 - 0.038 * S, py * S, 0);
    animGroup.add(pin);
  }
  boltGeo.dispose();
  pinGeo.dispose();

  // 2. Primary Swept Airfoil Fin Blade (Lofted NACA-style symmetric airfoil along +X)
  const airfoilPts = [
    [0.50, 0.0], [0.36, 0.28], [0.14, 0.48], [-0.14, 0.46],
    [-0.38, 0.26], [-0.50, 0.0], [-0.38, -0.26], [-0.14, -0.46],
    [0.14, -0.48], [0.36, -0.28]
  ];
  const finPath = [
    [L.rootX + 0.01 * S, 0.72 * S, 0],
    [L.rootX + L.span * 0.38, 0.60 * S, 0],
    [L.rootX + L.span * 0.76, 0.46 * S, 0],
    [L.tipX, 0.36 * S, 0]
  ];
  const finStations = [
    { t: 0.0,  profile: airfoilPts, scaleX: 1.06 * S, scaleY: 0.165 * S },
    { t: 0.40, profile: airfoilPts, scaleX: 0.80 * S, scaleY: 0.128 * S },
    { t: 0.78, profile: airfoilPts, scaleX: 0.56 * S, scaleY: 0.095 * S },
    { t: 1.0,  profile: airfoilPts, scaleX: 0.40 * S, scaleY: 0.072 * S }
  ];
  const finBladeGeo = makeLoftSurface(finPath, finStations, {
    tubularSeg: 16, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const finBlade = markNamedPart(makeMesh('fin_aerofoil_blade', finBladeGeo, matPrimary));
  animGroup.add(finBlade);
  finBladeGeo.dispose();

  // 3. Swept Thermal Heat-Shield Leading Edge (+Y swept spine)
  const leadPts = [
    [L.rootX + 0.01 * S, 1.24 * S, 0],
    [L.rootX + L.span * 0.38, 0.99 * S, 0],
    [L.rootX + L.span * 0.76, 0.73 * S, 0],
    [L.tipX + 0.01 * S, 0.55 * S, 0]
  ];
  const leadGeo = makeTaperedTube(leadPts, [0.044 * S, 0.036 * S, 0.030 * S, 0.024 * S], 14, 10, {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
  });
  const leadEdge = markNamedPart(makeMesh('fin_thermal_leading_edge', leadGeo, matThermal));
  animGroup.add(leadEdge);
  leadGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.115 * S, 0.010 * S, 1, 2.5));
  for (const [cIdx, u] of [0.22, 0.52, 0.80].entries()) {
    const cx = L.rootX + L.span * u;
    const cy = (1.24 - 0.69 * u) * S;
    const tileClamp = makeMesh(`fin_leading_clamp_${cIdx + 1}`, clampGeo, matMetal);
    tileClamp.position.set(cx, cy - 0.015 * S, 0);
    tileClamp.rotation.z = -Math.atan2(0.69 * S, L.span);
    animGroup.add(tileClamp);
  }
  clampGeo.dispose();

  // 4. Dual-Side Structural Spar Ribs, Gusset Struts & Asymmetric Detailing
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.span * 0.68, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const upperRib = makeMesh(`fin_spar_rib_upper_${sz > 0 ? 'f' : 'b'}`, ribGeo, matMetal);
    upperRib.position.set(L.rootX + L.span * 0.42, 0.68 * S, sz * 0.068 * S);
    upperRib.rotation.z = -0.34;
    animGroup.add(upperRib);

    const lowerRib = makeMesh(`fin_spar_rib_lower_${sz > 0 ? 'f' : 'b'}`, ribGeo, matMetal);
    lowerRib.position.set(L.rootX + L.span * 0.42, 0.34 * S, sz * 0.064 * S);
    lowerRib.rotation.z = -0.06;
    animGroup.add(lowerRib);

    makeStrutBetween(
      `fin_root_gusset_${sz > 0 ? 'f' : 'b'}`,
      [L.rootX + 0.04 * S, 0.16 * S, sz * 0.12 * S],
      [L.rootX + L.span * 0.24, 0.38 * S, sz * 0.072 * S],
      [0.022 * S, 0.016 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  ribGeo.dispose();

  // Asymmetric +Z Front Avionics Telemetry Bay
  const avBayGeo = makeRecessedPanel(0.24 * S, 0.16 * S, 0.055 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const avBay = markNamedPart(makeMesh('fin_avionics_bay', avBayGeo, matThermal));
  avBay.position.set(L.rootX + L.span * 0.28, 0.56 * S, 0.074 * S);
  animGroup.add(avBay);
  avBayGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const statusBar = makeMesh('fin_avionics_status_bar', statusBarGeo, matGlow, false);
  statusBar.position.set(L.rootX + L.span * 0.28, 0.56 * S, 0.095 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Asymmetric -Z Rear Cryo-Propellant Feed Line & Brass Collars (back_34 polish)
  const cryoPts = [
    [L.rootX + 0.02 * S, 0.88 * S, -0.095 * S],
    [L.rootX + L.span * 0.30, 0.62 * S, -0.092 * S],
    [L.rootX + L.span * 0.64, 0.44 * S, -0.078 * S],
    [L.tipX - 0.02 * S, 0.38 * S, -0.055 * S]
  ];
  const cryoGeo = makeTaperedTube(cryoPts, 0.016 * S, 12, 8, { capEnds: true });
  const cryoLine = markNamedPart(makeMesh('fin_rear_cryo_line', cryoGeo, matBrass));
  animGroup.add(cryoLine);
  cryoGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.021 * S, 0.007 * S, 6, 10);
  for (const [kIdx, pt] of [[1, cryoPts[1]], [2, cryoPts[2]]]) {
    const col = makeMesh(`fin_cryo_collar_${kIdx}`, collarGeo, matMetal);
    col.position.set(pt[0], pt[1], pt[2]);
    col.rotation.y = Math.PI * 0.5;
    animGroup.add(col);
  }
  collarGeo.dispose();

  // 5. Aerospace Stencil Decals (Front +Z & Back -Z)
  const matFrontDecal = makeCanvasDecal('mat_fin_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(16, 18, w - 32, 16);
    ctx2d.fillRect(16, h - 34, w - 32, 10);
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(24, 48, w - 48, h - 96);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 48, w - 48, h - 96);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIN-04', w * 0.5, h * 0.46, w - 72);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AERO-STAB', w * 0.5, h * 0.68, w - 72);
  }, { width: 256, height: 192, roughness: 0.44, metalness: 0.08 });
  mountSurfaceDecal('fin_front_stencil', finBlade, matFrontDecal, [0.30 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [L.span * 0.12, -0.06 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_fin_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(24, 28, w - 48, h - 56);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.42, w - 68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO STEP', w * 0.5, h * 0.66, w - 68);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });
  mountSurfaceDecal('fin_rear_warning', finBlade, matRearDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [-L.span * 0.08, -0.10 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Articulated Trailing-Edge Elevon Control Flap (Zeroed Rest Pose)
  const elevonPivot = markNamedPart(mountPivotAtLocal('elevon_pivot', animGroup, [L.elevonCenterX, L.elevonY, 0], {
    role: 'control_surface',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: (flapDeflection + 1) * 0.5
  }));
  const elevonOffset = makeOffsetGroup(elevonPivot, 'elevon_deflect_offset', { rot: [flapDeflection * 0.52, 0, 0] });

  const elevonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.elevonSpan, L.elevonH, 0.048 * S, 0.012 * S, 2, smoothVal, 0.88));
  const elevonMesh = markNamedPart(makeMesh('fin_elevon_flap', elevonGeo, matThermal));
  elevonMesh.position.set(0, -L.elevonH * 0.52, 0);
  elevonOffset.add(elevonMesh);
  elevonGeo.dispose();

  const trimTabGeo = makeRoundedBox(L.elevonSpan * 0.42, 0.022 * S, 0.054 * S, 0.006 * S, 1, 2.4);
  const trimTab = makeMesh('fin_elevon_trim_tab', trimTabGeo, matBrass);
  trimTab.position.set(L.elevonSpan * 0.16, -L.elevonH * 0.86, 0);
  elevonOffset.add(trimTab);
  trimTabGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.086 * S, 0.010 * S, 1, 2.5));
  for (const [hIdx, hx] of [-L.elevonSpan * 0.34, L.elevonSpan * 0.34].entries()) {
    const knuckle = makeMesh(`fin_elevon_hinge_${hIdx + 1}`, knuckleGeo, matMetal);
    knuckle.position.set(L.elevonCenterX + hx, L.elevonY + 0.008 * S, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Outboard Wingtip Vernier Thruster Pod OR Clean Wingtip Fairing (Structure Toggle)
  let thrusterHost = animGroup;
  let thrusterLocalPos = [L.tipX + 0.04 * S, 0.24 * S, 0];

  if (hasVernierPod) {
    const podX = L.tipX + 0.025 * S;
    const podProfile = [
      [0, 0.14 * S], [L.rPod * 0.72, 0.14 * S], [L.rPod * 0.96, 0.22 * S],
      [L.rPod, 0.56 * S], [L.rPod * 0.84, 0.68 * S], [L.rPod * 0.42, 0.76 * S], [0, 0.79 * S]
    ];
    const podGeo = makeLatheProfile(podProfile, 16);
    const podMesh = markNamedPart(makeMesh('fin_vernier_pod', podGeo, matPrimary));
    podMesh.position.set(podX, 0, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podBandGeo = new THREE.TorusGeometry(L.rPod * 0.99, 0.014 * S, 8, 16);
    podBandGeo.rotateX(Math.PI * 0.5);
    for (const [rIdx, ry] of [0.28, 0.52].entries()) {
      const band = makeMesh(`fin_pod_collar_${rIdx + 1}`, podBandGeo, matMetal);
      band.position.set(podX, ry * S, 0);
      animGroup.add(band);
    }
    podBandGeo.dispose();

    const nozzleProfile = [
      [0, 0.055 * S], [L.rNozzle, 0.055 * S], [L.rNozzle * 0.88, 0.095 * S],
      [L.rNozzle * 0.56, 0.145 * S], [L.rNozzle * 0.68, 0.175 * S], [0, 0.175 * S]
    ];
    const nozzleGeo = makeLatheProfile(nozzleProfile, 16);
    const nozzleMesh = markNamedPart(makeMesh('fin_vernier_nozzle', nozzleGeo, matThermal));
    nozzleMesh.position.set(podX, 0, 0);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [podX, 0.072 * S, 0], {
      role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const throatGeo = makeLatheProfile([[0, -0.012 * S], [L.rNozzle * 0.64, -0.012 * S], [L.rNozzle * 0.52, 0.025 * S], [0, 0.025 * S]], 12);
    corePivot.add(makeMesh('fin_vernier_throat_glow', throatGeo, matGlow, false));
    throatGeo.dispose();

    const beaconBase = makeMesh('fin_tip_beacon_collar', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.035 * S], [0, 0.035 * S]], 12), matBrass);
    beaconBase.position.set(podX, 0.76 * S, 0);
    const beaconCore = makeMesh('fin_tip_nav_strobe', new THREE.SphereGeometry(L.rBeacon * 0.66, 10, 8), matGlow, false);
    beaconCore.position.set(podX, 0.805 * S, 0);
    const beaconLens = makeMesh('fin_tip_nav_lens', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlass, false);
    beaconLens.position.set(podX, 0.805 * S, 0);
    animGroup.add(beaconBase, beaconCore, beaconLens);

    thrusterHost = corePivot;
    thrusterLocalPos = [0, -0.02 * S, 0];
  } else {
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.42 * S, 0.088 * S, 0.022 * S, 2, smoothVal, 0.84));
    const tipCap = markNamedPart(makeMesh('fin_wingtip_fairing', tipCapGeo, matThermal));
    tipCap.position.set(L.tipX + 0.015 * S, 0.36 * S, 0);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    const tipLed = makeMesh('fin_wingtip_led', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    tipLed.position.set(L.tipX + 0.052 * S, 0.48 * S, 0);
    animGroup.add(tipLed);
  }

  // 8. Standard Sockets & Colliders
  addSocket('root_mount', animGroup, [L.rootX - L.flangeW * 0.5 - 0.03 * S, L.footH + L.flangeH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });
  addSocket('thruster_fx', thrusterHost, thrusterLocalPos, [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_thruster']
  });
  addSocket('top_stack', animGroup, [L.rootX - 0.02 * S, L.footH + L.flangeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rocket_tail_fin',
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