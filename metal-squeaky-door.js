// Asset: metal_squeaky_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial steel corridor doorway with rusted barrel hinges, louver panel, and recessed vestibule
// Rig: hinge_mechanism (door_l_pivot) | Grid-locked 2.000m seamless tiling

export const meta = {
  id: 'metal_squeaky_door',
  name: 'Metal Squeaky Door',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['door', 'metal', 'squeaky', 'rusted', 'industrial', 'warehouse', 'modular', 'corridor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating plane at X = -1.0m',
    snap_right: 'Right 2.0m modular mating plane at X = +1.0m',
    wall_mount: 'Front right wall surface beside doorway for keypads, signage, or intercoms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_slate',
      options: ['rusted_slate', 'hazard_olive', 'oxidized_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasGrilleWindow: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Slate Corridor Door',
      values: { colorway: 'rusted_slate', accentColor: '', wallHeight: 3.0, hasGrilleWindow: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Solid Steel Bulkhead',
      values: { colorway: 'rusted_slate', accentColor: '', wallHeight: 2.6, hasGrilleWindow: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Hazard Door',
      values: { colorway: 'hazard_olive', accentColor: '', wallHeight: 3.4, hasGrilleWindow: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Ajar Vault',
      values: { colorway: 'oxidized_teal', accentColor: '#FF9E2C', wallHeight: 3.0, hasGrilleWindow: false, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bunker Olive Grille Door',
      values: { colorway: 'hazard_olive', accentColor: '#00E5FF', wallHeight: 3.2, hasGrilleWindow: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'industrial_cargo_wall',
    'rusted_vent_duct_module',
    'warehouse_safety_barrier',
    'flickering_bulkhead_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_slate', 'hazard_olive', 'oxidized_teal'], 'rusted_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasGrilleWindow = options.hasGrilleWindow !== undefined ? Boolean(options.hasGrilleWindow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, hasGrilleWindow, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    rusted_slate:  { wall: '#727A84', dado: '#4E555E', door: '#5A6774', frame: '#363D46', rust: '#7D4A32', steel: '#B4C0CC', lamp: '#FF9E2C' },
    hazard_olive:  { wall: '#7C7D72', dado: '#52544B', door: '#5E6B52', frame: '#343A34', rust: '#855031', steel: '#B8C2B8', lamp: '#FF9E2C' },
    oxidized_teal: { wall: '#66757A', dado: '#445056', door: '#456E70', frame: '#2E393F', rust: '#884C35', steel: '#AFC2C8', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_slate;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const wallW = 2.0;
  const wallD = 0.32;
  const dadoH = 0.44;
  const corniceH = 0.20;
  const doorW = 1.06;
  const doorH = 2.08;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallHeight - corniceH - doorH;
  const frameThick = 0.065;
  const leafW = doorW - frameThick * 2;
  const leafH = doorH - 0.08;
  const leafD = 0.066;
  const hingeX = -doorW * 0.5 + frameThick;
  const hingeZ = wallD * 0.5 - 0.032;
  const vestibuleD = 0.22;

  const L = strictLayout({
    wallW, wallH: wallHeight, wallD, dadoH, corniceH,
    doorW, doorH, sidePierW, headerH, frameThick,
    leafW, leafH, leafD, hingeX, hingeZ, vestibuleD,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matWall = makeMat('mat_door_wall', 'stone_mineral', {
    color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matDado = makeMat('mat_door_dado', 'stone_mineral', {
    color: pal.dado, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matDoor = makeMat('mat_door_leaf', 'primary_surface', {
    color: pal.door, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.74,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_door_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matRust = makeMat('mat_door_rust', 'metal_hardware', {
    color: pal.rust, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.78, weathering: 'worn'
  });
  const matSteel = makeMat('mat_door_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#8FB8C8', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLamp = makeMat('mat_door_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_slate;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_door_wall) matByName.mat_door_wall.color.set(p.wall);
    if (matByName.mat_door_dado) matByName.mat_door_dado.color.set(p.dado);
    if (matByName.mat_door_leaf) matByName.mat_door_leaf.color.set(p.door);
    if (matByName.mat_door_frame) matByName.mat_door_frame.color.set(p.frame);
    if (matByName.mat_door_rust) matByName.mat_door_rust.color.set(p.rust);
    if (matByName.mat_door_steel) matByName.mat_door_steel.color.set(p.steel);
    if (matByName.mat_door_lamp) {
      matByName.mat_door_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_door_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_door_lamp, lHex, 1.65);
    }
  });

  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smoothness);
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.doorH, L.wallD + 0.032, 0.008, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matDado);
    dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matFrame));
    jamb.position.set(sgn * (L.doorW * 0.5 - L.frameThick * 0.5), L.doorH * 0.5, 0);
    animGroup.add(jamb);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  jambGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.056, 0.014, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matDado));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, 0.095, L.wallD + 0.044, 0.010, 1, 2.8));
  const lintelMesh = markNamedPart(makeMesh('door_lintel', lintelGeo, matFrame));
  lintelMesh.position.set(0, L.doorH + 0.042, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.frameThick * 1.6, 0.026, L.wallD + 0.044, 0.006, 1, 3.0));
  const thresholdMesh = markNamedPart(makeMesh('door_threshold', thresholdGeo, matRust));
  thresholdMesh.position.set(0, 0.013, 0);
  animGroup.add(thresholdMesh);
  thresholdGeo.dispose();

  const vestibuleGeo = makeRecessedPanel(L.doorW - L.frameThick * 1.9, L.doorH - 0.02, L.vestibuleD, 0.052, 0.19, 0.008, { upAxis: '+z' });
  const vestibuleMesh = markNamedPart(makeMesh('door_vestibule', vestibuleGeo, matFrame));
  vestibuleMesh.position.set(0, L.doorH * 0.5, -0.045);
  vestibuleMesh.userData.aoOccluder = false;
  animGroup.add(vestibuleMesh);
  vestibuleGeo.dispose();

  const conduitPts = [
    [0.78, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.026],
    [0.78, 1.48, L.wallD * 0.5 + 0.026],
    [0.78, 0.48, L.wallD * 0.5 + 0.026]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018, 10, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('wall_conduit_pipe', conduitGeo, matRust));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.028, 0.036, 0.005, 1, 2.8));
  for (const [ci, cy] of [[1, 0.85], [2, 1.92], [3, L.wallH - 0.38]]) {
    const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matFrame);
    cl.position.set(0.78, cy, L.wallD * 0.5 + 0.022);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.068, 0.010, 1, 2.6));
  const jboxFront = markNamedPart(makeMesh('wall_status_box', jboxGeo, matFrame));
  jboxFront.position.set(0.76, 1.32, L.wallD * 0.5 + 0.028);
  animGroup.add(jboxFront);
  const jboxRear = makeMesh('wall_junction_rear', jboxGeo, matFrame);
  jboxRear.position.set(-0.76, 1.36, -L.wallD * 0.5 - 0.026);
  animGroup.add(jboxRear);
  jboxGeo.dispose();

  const statusLensGeo = makeRoundedBox(0.052, 0.028, 0.020, 0.006, 1, 2.4);
  const statusLens = markNamedPart(makeMesh('wall_status_led', statusLensGeo, matLamp, false));
  statusLens.position.set(0.76, 1.355, L.wallD * 0.5 + 0.058);
  animGroup.add(statusLens);
  statusLensGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const leafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, 2.5);
  const doorLeaf = markNamedPart(makeMesh('metal_door_leaf', leafGeo, matDoor));
  doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5 + 0.028, -L.leafD * 0.5);
  doorOff.add(doorLeaf);
  leafGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.04, 0.24, 0.014, 0.004, 1, 3.0));
  const kickPlate = markNamedPart(makeMesh('door_kickplate', kickGeo, matSteel));
  kickPlate.position.set(L.leafW * 0.5, 0.16, 0.005);
  doorOff.add(kickPlate);
  kickGeo.dispose();

  const lowerPanelGeo = makeRecessedPanel(L.leafW * 0.72, 0.54, 0.026, 0.046, 0.015, 0.006, { upAxis: '+z' });
  const lowerPanel = markNamedPart(makeMesh('door_lower_louver_bay', lowerPanelGeo, matFrame));
  lowerPanel.position.set(L.leafW * 0.5, 0.62, 0.006);
  doorOff.add(lowerPanel);
  lowerPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.58, 0.016, 0.032, 0.003, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`door_louver_slat_${i + 1}`, louverGeo, matRust);
    slat.position.set(L.leafW * 0.5, 0.45 + i * 0.105, 0.009);
    slat.rotation.x = 0.42;
    doorOff.add(slat);
  }
  louverGeo.dispose();

  const midBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.03, 0.072, 0.022, 0.006, 1, 2.8));
  const midBrace = markNamedPart(makeMesh('door_mid_brace', midBraceGeo, matFrame));
  midBrace.position.set(L.leafW * 0.5, 1.02, 0.008);
  doorOff.add(midBrace);
  midBraceGeo.dispose();

  const rearPushGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.76, 0.062, 0.046, 0.008, 1, 2.8));
  const rearPush = markNamedPart(makeMesh('door_rear_pushbar', rearPushGeo, matSteel));
  rearPush.position.set(L.leafW * 0.5, 1.02, -L.leafD - 0.026);
  doorOff.add(rearPush);
  rearPushGeo.dispose();

  const rearBracketGeo = makeRoundedBox(0.045, 0.085, 0.042, 0.006, 1, 2.8);
  for (const [bi, bx] of [[1, L.leafW * 0.16], [2, L.leafW * 0.84]]) {
    const rb = makeMesh(`door_pushbar_mount_${bi}`, rearBracketGeo, matFrame);
    rb.position.set(bx, 1.02, -L.leafD - 0.014);
    doorOff.add(rb);
  }
  rearBracketGeo.dispose();

  const hingeBarrelProfile = [
    [0, -0.068], [0.016, -0.068], [0.022, -0.056], [0.020, -0.018],
    [0.024, 0.0], [0.020, 0.018], [0.022, 0.056], [0.016, 0.068], [0, 0.068]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(hingeBarrelProfile, 12));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.078, 0.016, 0.005, 1, 2.8));
  const jambLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.082, 0.018, 0.005, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const [hi, hy] of [[1, 0.34], [2, 1.04], [3, 1.74]]) {
    const barrel = markNamedPart(makeMesh(`squeaky_hinge_barrel_${hi}`, barrelGeo, matRust));
    barrel.position.set(0, hy, 0.018);
    doorOff.add(barrel);

    const strap = makeMesh(`squeaky_hinge_strap_${hi}`, strapGeo, matRust);
    strap.position.set(0.095, hy, 0.008);
    doorOff.add(strap);

    const jLeaf = makeMesh(`jamb_hinge_leaf_${hi}`, jambLeafGeo, matRust);
    jLeaf.position.set(L.hingeX - 0.024, hy, L.hingeZ + 0.016);
    animGroup.add(jLeaf);

    for (const [ri, rx] of [[1, 0.07], [2, 0.145]]) {
      const rv = makeMesh(`hinge_rivet_${hi}_${ri}`, rivetGeo, matSteel);
      rv.position.set(rx, hy, 0.017);
      doorOff.add(rv);
    }
  }
  barrelGeo.dispose();
  strapGeo.dispose();
  jambLeafGeo.dispose();
  rivetGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.22, 0.016, 0.006, 1, 2.8));
  const escFront = markNamedPart(makeMesh('door_lock_escutcheon', escutcheonGeo, matFrame));
  escFront.position.set(L.leafW - 0.095, 1.02, 0.010);
  doorOff.add(escFront);
  escutcheonGeo.dispose();

  const leverPtsFront = [
    [L.leafW - 0.095, 1.01, 0.010],
    [L.leafW - 0.095, 1.01, 0.064],
    [L.leafW - 0.215, 1.01, 0.068],
    [L.leafW - 0.235, 1.00, 0.056]
  ];
  const leverFrontGeo = makeTaperedTube(leverPtsFront, [0.015, 0.014, 0.013, 0.011], 10, 8, { profile: 'round', capEnds: true });
  const leverFront = markNamedPart(makeMesh('door_lever_front', leverFrontGeo, matSteel));
  doorOff.add(leverFront);
  leverFrontGeo.dispose();

  const deadboltGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.020], [0.016, 0.024], [0, 0.024]], 10);
  const deadbolt = makeMesh('door_deadbolt_cylinder', deadboltGeo, matSteel);
  deadbolt.rotation.x = Math.PI * 0.5;
  deadbolt.position.set(L.leafW - 0.095, 1.085, 0.014);
  doorOff.add(deadbolt);
  deadboltGeo.dispose();

  const matStencil = makeCanvasDecal('mat_door_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3036';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x, 18);
      ctx2d.lineTo(x - 14, 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 22, w - 12, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04', w * 0.5, h * 0.54, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('KEEP SHUT', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

  mountSurfaceDecal('door_warning_stencil', doorLeaf, matStencil, [0.46, 0.22], {
    face: '+z',
    offsetUV: [0, 0.16],
    surfaceOffset: 0.005,
    parent: doorOff
  });

  if (hasGrilleWindow) {
    const vpW = 0.44;
    const vpH = 0.34;
    const vpY = 1.62;
    const vpFrameGeo = makeRecessedPanel(vpW, vpH, 0.032, 0.038, 0.022, 0.006, { upAxis: '+z' });
    const vpFront = markNamedPart(makeMesh('door_viewport_frame', vpFrameGeo, matFrame));
    vpFront.position.set(L.leafW * 0.5, vpY, 0.008);
    doorOff.add(vpFront);

    const vpRear = makeMesh('door_viewport_frame_rear', vpFrameGeo, matFrame);
    vpRear.rotation.y = Math.PI;
    vpRear.position.set(L.leafW * 0.5, vpY, -L.leafD - 0.008);
    doorOff.add(vpRear);
    vpFrameGeo.dispose();

    const vpGlassGeo = makeRoundedBox(vpW - 0.072, vpH - 0.072, 0.012, 0.003, 1, 2.4);
    const vpGlass = makeMesh('door_viewport_glass', vpGlassGeo, matGlass, false);
    vpGlass.position.set(L.leafW * 0.5, vpY, 0.006);
    doorOff.add(vpGlass);
    vpGlassGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.008, 0.008, vpH - 0.06, 6);
    for (const [bi, bx] of [[1, -0.09], [2, 0.0], [3, 0.09]]) {
      const bar = makeMesh(`door_viewport_bar_${bi}`, barGeo, matRust);
      bar.position.set(L.leafW * 0.5 + bx, vpY, 0.018);
      doorOff.add(bar);
    }
    barGeo.dispose();

    const closerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.065, 0.055, 0.008, 1, 2.8));
    const closerBody = markNamedPart(makeMesh('door_closer_body', closerBodyGeo, matRust));
    closerBody.position.set(0.24, L.leafH - 0.04, 0.026);
    doorOff.add(closerBody);
    closerBodyGeo.dispose();

    makeStrutBetween(
      'door_closer_arm',
      [0.16, L.leafH - 0.02, 0.048],
      [0.34, L.leafH + 0.035, 0.024],
      0.010, matSteel, { embed: 0.012, radialSeg: 6, parent: doorOff }
    );

    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.11, 0.064, 0.012, 1, 2.6));
    const lampBase = markNamedPart(makeMesh('bulkhead_lamp_housing', lampBaseGeo, matFrame));
    lampBase.position.set(0, L.doorH + 0.24, L.wallD * 0.5 + 0.028);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampLensGeo = makeRoundedBox(0.18, 0.068, 0.044, 0.014, 2, 2.2);
    const lampLens = markNamedPart(makeMesh('bulkhead_lamp_lens', lampLensGeo, matLamp, false));
    lampLens.position.set(0, L.doorH + 0.24, L.wallD * 0.5 + 0.056);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    const cageGeo = makeRoundedBox(0.20, 0.012, 0.016, 0.003, 1, 2.6);
    for (const [ci, cy] of [[1, -0.018], [2, 0.018]]) {
      const cg = makeMesh(`bulkhead_lamp_cage_${ci}`, cageGeo, matRust);
      cg.position.set(0, L.doorH + 0.24 + cy, L.wallD * 0.5 + 0.078);
      animGroup.add(cg);
    }
    cageGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', animGroup, [0.76, 1.56, L.wallD * 0.5 + 0.005], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([headerMesh, corniceMesh, lintelMesh, thresholdMesh], {
    name: 'col_door_surround',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorLeaf, {
    name: 'col_door_leaf',
    type: 'box',
    parentNode: doorOff,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}