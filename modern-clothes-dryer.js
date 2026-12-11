// Asset: modern_clothes_dryer | Pack: interior | OpenPoly3D V1.0 Recipe
// Front-load tumble dryer with hollow drum cavity, articulated porthole door, rotary dial, condenser & pedestal drawers
export const meta = {
  id: 'modern_clothes_dryer',
  name: 'Modern Clothes Dryer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['appliance', 'laundry', 'dryer', 'interior', 'home', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of dryer top surface for folding laundry or placing detergent bottles',
    top_stack: 'Top stacking mount for laundry baskets or stacked appliances',
    interior_socket: 'Inside the stainless tumbling drum for clothes or small pickup props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_white',
      options: ['glacier_white', 'titanium_slate', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.56,
      max: 0.72,
      step: 0.04
    },
    hasPedestalDrawer: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Glacier White Dryer',
      values: { colorway: 'glacier_white', accentColor: '', bodyWidth: 0.62, hasPedestalDrawer: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Dryer',
      values: { colorway: 'mint_retro', accentColor: '', bodyWidth: 0.56, hasPedestalDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Titanium Pedestal Open',
      values: { colorway: 'titanium_slate', accentColor: '', bodyWidth: 0.72, hasPedestalDrawer: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cycle Active',
      values: { colorway: 'titanium_slate', accentColor: '#00E5FF', bodyWidth: 0.64, hasPedestalDrawer: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Mint Pedestal',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', bodyWidth: 0.66, hasPedestalDrawer: true, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'front_load_washing_machine',
    'woven_laundry_basket',
    'folding_ironing_board',
    'laundry_detergent_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_white', 'titanium_slate', 'mint_retro'], 'glacier_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.56, 0.72, 0.62);
  const hasPedestalDrawer = options.hasPedestalDrawer !== undefined ? Boolean(options.hasPedestalDrawer) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyWidth, hasPedestalDrawer, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    glacier_white:  { body: '#EEF3F7', trim: '#2E343E', chrome: '#C4CFD9', drum: '#9BA6B2', cloth: '#4C8CD4', glow: '#00E5FF' },
    titanium_slate: { body: '#464E59', trim: '#22262E', chrome: '#B8C4D0', drum: '#8D98A5', cloth: '#E07A5F', glow: '#38BDF8' },
    mint_retro:     { body: '#A8D8C8', trim: '#344147', chrome: '#D9C28E', drum: '#9FAAB5', cloth: '#F4A261', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.032 * S;
  const pedestalH = hasPedestalDrawer ? 0.27 * S : 0;
  const bodyW = bodyWidth * S;
  const bodyH = 0.788 * S;
  const bodyD = 0.62 * S;
  const topCapH = 0.024 * S;
  const panelH = 0.16 * S;
  const lowerH = bodyH - panelH - topCapH;
  const bodyBaseY = footH + pedestalH;
  const topY = bodyBaseY + bodyH;
  const drumCenterY = bodyBaseY + lowerH * 0.50;
  const rDoorOuter = Math.min(bodyW * 0.37, lowerH * 0.43);
  const rDoorGlass = rDoorOuter * 0.73;
  const rDrumInner = rDoorOuter * 0.83;
  const drumDepth = bodyD * 0.68;
  const doorHingeX = rDoorOuter + 0.014 * S;
  const rDial = 0.044 * S;
  const rExhaust = 0.052 * S;
  const condenserW = bodyW * 0.27;
  const condenserH = panelH * 0.64;
  const condenserD = bodyD * 0.42;
  const condenserStroke = 0.18 * S;
  const pedDrawerW = bodyW - 0.08 * S;
  const pedDrawerH = pedestalH > 0 ? pedestalH - 0.055 * S : 0.18 * S;
  const pedDrawerD = bodyD - 0.08 * S;
  const pedStroke = 0.26 * S;

  const L = strictLayout({
    S, footH, pedestalH, bodyW, bodyH, bodyD, topCapH, panelH, lowerH,
    bodyBaseY, topY, drumCenterY, rDoorOuter, rDoorGlass, rDrumInner,
    drumDepth, doorHingeX, rDial, rExhaust,
    condenserW, condenserH, condenserD, condenserStroke,
    pedDrawerW, pedDrawerH, pedDrawerD, pedStroke
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_dryer_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_dryer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_dryer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDrum = makeMat('mat_dryer_drum', 'metal_hardware', {
    color: pal.drum, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matCloth = makeMat('mat_dryer_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_dryer_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_dryer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_dryer_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253344';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:45', 22, h * 0.44, w * 0.52);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COTTON DRY', 24, h * 0.78, w * 0.55);
    const barColors = ['#00E5FF', '#00E5FF', '#00E5FF', '#2C3D4F'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(w * 0.64 + i * 20, h * 0.32, 14, h * 0.36);
    }
  }, {
    width: 256, height: 128, roughness: 0.14, metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSpecPlate = makeCanvasDecal('mat_dryer_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DFE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C48';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HEAT PUMP DRYER', 12, 26, w - 24);
    ctx2d.font = '12px monospace';
    ctx2d.fillText('240V ~ 50Hz  9.0kg', 12, 46, w - 24);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.fillRect(12, 56, w - 24, 10);
  }, { width: 160, height: 80, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dryer_body) matByName.mat_dryer_body.color.set(p.body);
    if (matByName.mat_dryer_trim) matByName.mat_dryer_trim.color.set(p.trim);
    if (matByName.mat_dryer_chrome) matByName.mat_dryer_chrome.color.set(p.chrome);
    if (matByName.mat_dryer_drum) matByName.mat_dryer_drum.color.set(p.drum);
    if (matByName.mat_dryer_cloth) matByName.mat_dryer_cloth.color.set(p.cloth);
    if (matByName.mat_dryer_glow) {
      matByName.mat_dryer_glow.color.set(g);
      setDayEmissive(matByName.mat_dryer_glow, g, 0.26);
      setNightEmissive(matByName.mat_dryer_glow, g, 1.45);
    }
    if (matByName.mat_dryer_display_decal) {
      setDayEmissive(matByName.mat_dryer_display_decal, g, 0.32);
      setNightEmissive(matByName.mat_dryer_display_decal, g, 1.25);
    }
  });

  // 1. Leveling Feet (4 corners resting at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S],
    [0.018 * S, 0.016 * S], [0.018 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dryer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.065 * S), 0, sz * (L.bodyD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Optional Pedestal Base + Sliding Laundry Storage Drawer
  if (hasPedestalDrawer) {
    const pedHousingGeo = makeRecessedPanel(L.bodyW, L.pedestalH, L.bodyD, 0.036 * S, L.bodyD * 0.84, 0.014 * S, { upAxis: '+z' });
    const pedHousing = markNamedPart(makeMesh('dryer_pedestal_housing', pedHousingGeo, matBody));
    pedHousing.position.set(0, L.footH + L.pedestalH * 0.5, 0);
    animGroup.add(pedHousing);
    pedHousingGeo.dispose();

    const pedSeam = makeMesh('dryer_pedestal_trim', makeRoundedBox(L.bodyW - 0.014 * S, 0.014 * S, L.bodyD - 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
    pedSeam.position.set(0, L.bodyBaseY, 0);
    animGroup.add(pedSeam);

    const pedPivot = markNamedPart(mountPivotAtLocal('drawer_pedestal_pivot', animGroup, [0, L.footH + L.pedestalH * 0.5, L.bodyD * 0.5 - 0.02 * S], {
      role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
      limitsMeters: { z: [0, L.pedStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const pedOff = makeOffsetGroup(pedPivot, 'drawer_pedestal_offset', { pos: [0, 0, openAmount * 0.65 * L.pedStroke] });

    const pedBoxGeo = makeRecessedPanel(L.pedDrawerW, L.pedDrawerH, L.pedDrawerD, 0.022 * S, L.pedDrawerH * 0.78, 0.006 * S, { upAxis: '+y' });
    const pedBox = markNamedPart(makeMesh('dryer_pedestal_drawer_box', pedBoxGeo, matTrim));
    pedBox.position.set(0, 0, -L.pedDrawerD * 0.5);
    pedBoxGeo.dispose();

    const pedFront = makeMesh('dryer_pedestal_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.pedestalH - 0.028 * S, 0.026 * S, 0.009 * S, 2, smoothVal)), matBody);
    pedFront.position.set(0, 0, 0.010 * S);

    const pedHandle = makeMesh('dryer_pedestal_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matChrome);
    pedHandle.position.set(0, L.pedestalH * 0.24, 0.026 * S);

    const towel1 = makeMesh('dryer_pedestal_towel_1', makeRoundedBox(L.pedDrawerW * 0.42, 0.048 * S, L.pedDrawerD * 0.58, 0.018 * S, 2, 2.2), matCloth);
    towel1.position.set(-L.pedDrawerW * 0.16, -L.pedDrawerH * 0.18, -L.pedDrawerD * 0.48);
    const towel2 = makeMesh('dryer_pedestal_towel_2', makeRoundedBox(L.pedDrawerW * 0.38, 0.044 * S, L.pedDrawerD * 0.54, 0.016 * S, 2, 2.2), matBody);
    towel2.position.set(-L.pedDrawerW * 0.15, -L.pedDrawerH * 0.18 + 0.048 * S, -L.pedDrawerD * 0.48);
    towel2.rotation.y = 0.05;

    pedOff.add(pedBox, pedFront, pedHandle, towel1, towel2);
  }

  // 3. Lower Main Cabinet with True Hollow Front Cavity (Zero BLIND_SEALED_DOOR)
  const bayBorder = Math.max(0.036 * S, (L.bodyW - L.rDrumInner * 2) * 0.38);
  const lowerBodyGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, bayBorder, L.drumDepth, 0.016 * S, { upAxis: '+z' });
  const lowerBody = markNamedPart(makeMesh('dryer_lower_cabinet', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.bodyBaseY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  // Front circular aperture fascia plate (watertight beveled extrude with circular cutout)
  const hw = L.bodyW * 0.5 - 0.008 * S;
  const hh = L.lowerH * 0.5 - 0.008 * S;
  const circleHole = [];
  const holeSegs = 28;
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    circleHole.push([Math.cos(a) * L.rDrumInner, Math.sin(a) * L.rDrumInner]);
  }
  const frontShroudGeo = makeBeveledExtrude(
    [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
    0.018 * S, 0.006 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1, holes: [circleHole] }
  );
  const frontShroud = markNamedPart(makeMesh('dryer_front_shroud', frontShroudGeo, matBody));
  frontShroud.position.set(0, L.drumCenterY, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(frontShroud);
  frontShroudGeo.dispose();

  // Rubber door gasket bellows around the drum opening
  const gasketMesh = makeMesh('dryer_door_gasket', new THREE.TorusGeometry(L.rDrumInner + 0.006 * S, 0.018 * S, 10, 28), matTrim);
  gasketMesh.position.set(0, L.drumCenterY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(gasketMesh);

  // Lint filter cartridge seated inside bottom of drum rim
  const lintFilter = makeMesh('dryer_lint_filter', makeRoundedBox(L.rDrumInner * 0.62, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
  lintFilter.position.set(0, L.drumCenterY - L.rDrumInner + 0.016 * S, L.bodyD * 0.5 - 0.035 * S);
  animGroup.add(lintFilter);

  // 4. Rotary Interior Stainless Tumbling Drum + 3 Baffles
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumCenterY, L.bodyD * 0.5 - L.drumDepth * 0.5], {
    role: 'drum_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));

  const drumHalfD = L.drumDepth * 0.46;
  const drumGeo = makeLatheProfile([
    [0, -drumHalfD],
    [L.rDrumInner * 0.96, -drumHalfD],
    [L.rDrumInner * 0.96, drumHalfD],
    [L.rDrumInner * 0.91, drumHalfD],
    [L.rDrumInner * 0.91, -drumHalfD + 0.022 * S],
    [0, -drumHalfD + 0.022 * S]
  ], 24);
  const drumShell = markNamedPart(makeMesh('dryer_drum_shell', drumGeo, matDrum));
  drumShell.rotation.x = Math.PI * 0.5;
  drumPivot.add(drumShell);
  drumGeo.dispose();

  const baffleGeo = makeRoundedBox(0.036 * S, 0.042 * S, L.drumDepth * 0.72, 0.012 * S, 2, 2.4);
  for (let bi = 0; bi < 3; bi++) {
    const ang = (bi * Math.PI * 2) / 3 + Math.PI * 0.16;
    const baffle = makeMesh(`dryer_drum_baffle_${bi + 1}`, baffleGeo, matChrome);
    const rBaf = L.rDrumInner * 0.84;
    baffle.position.set(Math.cos(ang) * rBaf, Math.sin(ang) * rBaf, 0.01 * S);
    baffle.rotation.z = ang - Math.PI * 0.5;
    drumPivot.add(baffle);
  }
  baffleGeo.dispose();

  // Interior drum LED lamp (illuminates inside drum in nightMode)
  const drumLamp = makeMesh('dryer_interior_lamp', makeRoundedBox(0.056 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.6), matGlow, false);
  drumLamp.position.set(0, L.drumCenterY + L.rDrumInner - 0.018 * S, L.bodyD * 0.5 - 0.055 * S);
  animGroup.add(drumLamp);

  // 5. Articulated Circular Porthole Door (Hinged at +X, swings OUTWARD toward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.drumCenterY, L.bodyD * 0.5 + 0.018 * S], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 115] }, defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const hingeKnuckle = makeMesh('dryer_door_hinge', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.088 * S, 0.028 * S, 0.008 * S, 1, 2.8)), matChrome);
  hingeKnuckle.position.set(-0.006 * S, 0, -0.004 * S);
  doorOff.add(hingeKnuckle);

  // Outer door frame bezel (chrome ring + dark inner rim)
  const bezelOuter = markNamedPart(makeMesh('dryer_door_bezel', new THREE.TorusGeometry(L.rDoorOuter * 0.87, L.rDoorOuter * 0.14, 12, 28), matChrome));
  bezelOuter.position.set(-L.doorHingeX, 0, 0.012 * S);
  bezelOuter.scale.set(1, 1, 0.65);

  const bezelInner = makeMesh('dryer_door_inner_rim', new THREE.TorusGeometry(L.rDoorGlass + 0.010 * S, 0.016 * S, 10, 26), matTrim);
  bezelInner.position.set(-L.doorHingeX, 0, 0.006 * S);

  // Curved clear porthole glass dome
  const domeGeo = makeLatheProfile([
    [0, 0.044 * S],
    [L.rDoorGlass * 0.55, 0.040 * S],
    [L.rDoorGlass * 0.88, 0.024 * S],
    [L.rDoorGlass, 0.004 * S],
    [L.rDoorGlass * 0.94, 0.002 * S],
    [L.rDoorGlass * 0.82, 0.018 * S],
    [L.rDoorGlass * 0.50, 0.033 * S],
    [0, 0.036 * S]
  ], 24);
  const doorGlass = markNamedPart(makeMesh('dryer_door_glass', domeGeo, matGlass, false));
  doorGlass.rotation.x = Math.PI * 0.5;
  doorGlass.position.set(-L.doorHingeX, 0, 0.008 * S);
  domeGeo.dispose();

  // Door grip handle on -X side (opposite hinge) + inner latch tab
  const handleGeo = makeRoundedBox(0.028 * S, 0.115 * S, 0.034 * S, 0.010 * S, 2, 2.4);
  const doorHandle = markNamedPart(makeMesh('dryer_door_handle', bakeConvexEdgeHighlight(handleGeo), matChrome));
  doorHandle.position.set(-L.doorHingeX - L.rDoorOuter * 0.94, 0, 0.026 * S);
  handleGeo.dispose();

  const doorLatch = makeMesh('dryer_door_latch', makeRoundedBox(0.016 * S, 0.034 * S, 0.026 * S, 0.004 * S, 1, 2.8), matTrim);
  doorLatch.position.set(-L.doorHingeX - L.rDoorOuter * 0.84, 0, -0.008 * S);

  doorOff.add(bezelOuter, bezelInner, doorGlass, doorHandle, doorLatch);

  // 6. Upper Control Console Fascia, Condenser Drawer, Rotary Dial & LED Display
  const panelCenterY = L.bodyBaseY + L.lowerH + L.panelH * 0.5;
  const consoleBody = markNamedPart(makeMesh('dryer_control_console', makeRoundedBox(L.bodyW, L.panelH, L.bodyD, 0.016 * S, 2, smoothVal), matBody));
  consoleBody.position.set(0, panelCenterY, 0);
  animGroup.add(consoleBody);

  // Dark accent band across front control fascia
  const fasciaBand = makeMesh('dryer_fascia_band', makeRoundedBox(L.bodyW - 0.036 * S, L.panelH * 0.72, 0.016 * S, 0.008 * S, 2, 2.6), matTrim);
  fasciaBand.position.set(0, panelCenterY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(fasciaBand);

  // Top overhang countertop cap + rear lip guard
  const topCap = markNamedPart(makeMesh('dryer_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.topCapH, L.bodyD + 0.018 * S, 0.009 * S, 2, smoothVal)), matBody));
  topCap.position.set(0, L.topY - L.topCapH * 0.5, 0.004 * S);
  const rearLip = makeMesh('dryer_top_rear_lip', makeRoundedBox(L.bodyW - 0.02 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6), matChrome);
  rearLip.position.set(0, L.topY + 0.008 * S, -L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(topCap, rearLip);

  // Condenser water tank drawer (upper left +X, prismatic_slide)
  const condX = L.bodyW * 0.5 - L.condenserW * 0.5 - 0.034 * S;
  const condPivot = markNamedPart(mountPivotAtLocal('drawer_condenser_pivot', animGroup, [condX, panelCenterY, L.bodyD * 0.5 + 0.006 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.condenserStroke] }, defaultOpenRatio: openAmount * 0.45
  }));
  const condOff = makeOffsetGroup(condPivot, 'drawer_condenser_offset', { pos: [0, 0, openAmount * 0.45 * L.condenserStroke] });

  const condTrayGeo = makeRecessedPanel(L.condenserW * 0.86, L.condenserH * 0.78, L.condenserD, 0.012 * S, L.condenserH * 0.58, 0.004 * S, { upAxis: '+y' });
  const condTray = makeMesh('dryer_condenser_tray', condTrayGeo, matDrum);
  condTray.position.set(0, 0, -L.condenserD * 0.5);
  condTrayGeo.dispose();

  const condFace = markNamedPart(makeMesh('dryer_condenser_face', bakeConvexEdgeHighlight(makeRoundedBox(L.condenserW, L.condenserH, 0.018 * S, 0.007 * S, 2, smoothVal)), matBody));
  condFace.position.set(0, 0, 0.008 * S);
  const condPull = makeMesh('dryer_condenser_pull', makeRoundedBox(L.condenserW * 0.58, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6), matChrome);
  condPull.position.set(0, -L.condenserH * 0.24, 0.018 * S);
  condOff.add(condTray, condFace, condPull);

  // Center Rotary Cycle Dial
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, panelCenterY, L.bodyD * 0.5 + 0.014 * S], {
    role: 'selector_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dialGlowRing = makeMesh('dryer_dial_led_ring', new THREE.TorusGeometry(L.rDial + 0.006 * S, 0.005 * S, 8, 22), matGlow, false);
  dialGlowRing.position.set(0, 0, 0.002 * S);

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S],
    [L.rDial * 0.86, 0.030 * S], [0, 0.030 * S]
  ], 18);
  const dialKnob = markNamedPart(makeMesh('dryer_cycle_dial', dialGeo, matChrome));
  dialKnob.rotation.x = Math.PI * 0.5;
  dialGeo.dispose();

  const dialMarker = makeMesh('dryer_dial_marker', makeRoundedBox(0.008 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.8), matGlow, false);
  dialMarker.position.set(0, L.rDial * 0.52, 0.031 * S);
  dialPivot.add(dialGlowRing, dialKnob, dialMarker);

  // Right Digital LED Screen + Tactile Control Buttons
  const dispX = -(L.bodyW * 0.5 - 0.115 * S);
  const dispFrame = markNamedPart(makeMesh('dryer_display_frame', makeRoundedBox(0.15 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.6), matTrim));
  dispFrame.position.set(dispX, panelCenterY + 0.012 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(dispFrame);

  mountSurfaceDecal('dryer_display_screen', dispFrame, matDisplayDecal, [0.132 * S, 0.054 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const btnGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 10);
  for (let i = 0; i < 3; i++) {
    const bx = dispX - 0.044 * S + i * 0.044 * S;
    const btn = makeMesh(`dryer_btn_${i + 1}`, btnGeo, i === 2 ? matGlow : matChrome, false);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(bx, panelCenterY - 0.036 * S, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 7. Rear Service Panel, 4" Exhaust Duct Collar, Louvers & Power Cord (BACK 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.78, L.lowerH * 0.78, 0.022 * S, 0.026 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('dryer_rear_service_panel', rearPanelGeo, matDrum));
  rearPanel.position.set(0, L.drumCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Exhaust vent flange collar (bottom rear right)
  const exhaustGeo = makeLatheProfile([
    [0, 0], [L.rExhaust * 1.25, 0], [L.rExhaust * 1.25, 0.012 * S],
    [L.rExhaust, 0.014 * S], [L.rExhaust, 0.056 * S],
    [L.rExhaust * 0.86, 0.056 * S], [L.rExhaust * 0.86, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const exhaustCollar = markNamedPart(makeMesh('dryer_rear_exhaust_vent', exhaustGeo, matChrome));
  exhaustCollar.rotation.x = -Math.PI * 0.5;
  exhaustCollar.position.set(-L.bodyW * 0.20, L.bodyBaseY + 0.12 * S, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(exhaustCollar);
  exhaustGeo.dispose();

  // Rear ventilation louvers
  const louverGeo = makeRoundedBox(L.bodyW * 0.34, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const slat = makeMesh(`dryer_rear_louver_${li + 1}`, louverGeo, matTrim);
    slat.position.set(L.bodyW * 0.16, L.drumCenterY + 0.16 * S - li * 0.026 * S, -L.bodyD * 0.5 - 0.014 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Coiled power cord loop on rear cable cleats
  const cordX = L.bodyW * 0.18;
  const cordY = L.bodyBaseY + 0.18 * S;
  const cordZ = -L.bodyD * 0.5 - 0.024 * S;
  const cordPts = [];
  for (let ci = 0; ci <= 16; ci++) {
    const a = (ci / 16) * Math.PI * 2;
    cordPts.push([cordX + Math.cos(a) * 0.068 * S, cordY + Math.sin(a) * 0.088 * S, cordZ - Math.sin(a * 2) * 0.006 * S]);
  }
  const cordMesh = makeMesh('dryer_rear_power_cord', makeTaperedTube(cordPts, 0.008 * S, 20, 6, { closed: true }), matTrim);
  const cleatGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.6);
  const cleatTop = makeMesh('dryer_cord_cleat_top', cleatGeo, matTrim);
  cleatTop.position.set(cordX, cordY + 0.072 * S, -L.bodyD * 0.5 - 0.014 * S);
  const cleatBot = makeMesh('dryer_cord_cleat_bot', cleatGeo, matTrim);
  cleatBot.position.set(cordX, cordY - 0.072 * S, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(cordMesh, cleatTop, cleatBot);
  cleatGeo.dispose();

  mountSurfaceDecal('dryer_rear_spec_decal', consoleBody, matSpecPlate, [0.13 * S, 0.065 * S], {
    face: '-z', offsetUV: [-L.bodyW * 0.24, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drumPivot, [0, -L.rDrumInner * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dryer_main',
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