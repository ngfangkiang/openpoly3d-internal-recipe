// Asset: two_person_dome_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy two-person vinyl-stylized camping dome tent with hollow interior, articulated split entrance flaps,
// crossed fiberglass/aluminum dome poles, optional rainfly awning with guy-lines/stakes, and warm camp lanterns.

export const meta = {
  id: 'two_person_dome_tent',
  name: 'Two-Person Dome Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_shelter', 'camp_rest_point', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'dome', 'shelter', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of tent interior bathtub floor for sleeping gear or camp relics',
    slot_1: 'Left sleeping mat position inside the two-person tent',
    slot_2: 'Right sleeping mat position inside the two-person tent',
    top_stack: 'Crown hub apex for weather vanes, camp pennants, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'ranger_pine', 'summit_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasRainfly: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.50,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Trail Dome Tent',
      values: { colorway: 'alpine_orange', accentColor: '', tentWidth: 1.60, hasRainfly: true, openAmount: 0.50, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bivouac Shell',
      values: { colorway: 'ranger_pine', accentColor: '', tentWidth: 1.35, hasRainfly: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Basecamp Summit Dome',
      values: { colorway: 'summit_cobalt', accentColor: '', tentWidth: 1.95, hasRainfly: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Camp Night',
      values: { colorway: 'alpine_orange', accentColor: '#FF9E2C', tentWidth: 1.65, hasRainfly: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stargazer Mesh Tent',
      values: { colorway: 'ranger_pine', accentColor: '#00E5FF', tentWidth: 1.75, hasRainfly: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_bonfire_pit',
    'wooden_camp_stool',
    'camping_backpack_gear',
    'portable_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'ranger_pine', 'summit_cobalt'], 'alpine_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 1.35, 1.95, 1.60);
  const hasRainfly = options.hasRainfly !== undefined ? Boolean(options.hasRainfly) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.50);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, hasRainfly, openAmount, nightMode, scale: scaleVal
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
    alpine_orange: {
      fabric: '#D96B27',
      rainfly: '#F2E5CE',
      tub: '#3A414A',
      pole: '#C2CCD6',
      brass: '#D4A24C',
      leather: '#6E4726',
      bagA: '#2F6FD6',
      bagB: '#3B8C5A',
      pillow: '#FFF6E5',
      pad: '#C93B4B',
      glow: '#FF9E2C'
    },
    ranger_pine: {
      fabric: '#3B7A57',
      rainfly: '#E2D2B4',
      tub: '#343A40',
      pole: '#B8C4D0',
      brass: '#D4A24C',
      leather: '#5A3A22',
      bagA: '#D96B27',
      bagB: '#C93B4B',
      pillow: '#F7EFE0',
      pad: '#D4A24C',
      glow: '#FF9E2C'
    },
    summit_cobalt: {
      fabric: '#2F6FD6',
      rainfly: '#EDF3F8',
      tub: '#2E3540',
      pole: '#D4A24C',
      brass: '#E2B45A',
      leather: '#6E4726',
      bagA: '#D96B27',
      bagB: '#3B8C5A',
      pillow: '#FFF6E5',
      pad: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tentW = tentWidth * S;
  const tentD = Math.max(tentWidth * 1.32, 2.05) * S;
  const halfW = tentW * 0.5;
  const halfD = tentD * 0.5;
  const tubH = 0.14 * S;
  const tubWall = 0.055 * S;
  const domeH = 1.24 * S;
  const wallThick = 0.032 * S;
  const frontWallZ = halfD - 0.05 * S;
  const rearWallZ = -halfD + 0.05 * S;
  const doorHalfW = halfW * 0.64;
  const doorH = (domeH - tubH) * 0.78;
  const rPole = 0.018 * S;
  const rStake = 0.012 * S;
  const rRoll = 0.115 * S;
  const rLantern = 0.068 * S;
  const L = strictLayout({
    S, tentW, tentD, halfW, halfD, tubH, tubWall, domeH, wallThick,
    frontWallZ, rearWallZ, doorHalfW, doorH, rPole, rStake, rRoll, rLantern
  });

  const matFabric = makeMat('mat_tent_fabric', 'primary_surface', {
    color: pal.fabric, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matRainfly = makeMat('mat_tent_rainfly', 'cloth_accent', {
    color: pal.rainfly, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTub = makeMat('mat_tent_tub', 'secondary_trim', {
    color: pal.tub, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matPole = makeMat('mat_tent_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_tent_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBagA = makeMat('mat_tent_bag_a', 'cloth_accent', {
    color: pal.bagA, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matBagB = makeMat('mat_tent_bag_b', 'cloth_accent', {
    color: pal.bagB, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matPillow = makeMat('mat_tent_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matPad = makeMat('mat_tent_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStone = makeMat('mat_tent_stone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matMeshScreen = makeMat('mat_tent_screen', 'secondary_trim', {
    color: '#2A3038', roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_tent_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_fabric) matByName.mat_tent_fabric.color.set(p.fabric);
    if (matByName.mat_tent_rainfly) matByName.mat_tent_rainfly.color.set(p.rainfly);
    if (matByName.mat_tent_tub) matByName.mat_tent_tub.color.set(p.tub);
    if (matByName.mat_tent_pole) matByName.mat_tent_pole.color.set(p.pole);
    if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_bag_a) matByName.mat_tent_bag_a.color.set(p.bagA);
    if (matByName.mat_tent_bag_b) matByName.mat_tent_bag_b.color.set(p.bagB);
    if (matByName.mat_tent_pillow) matByName.mat_tent_pillow.color.set(p.pillow);
    if (matByName.mat_tent_pad) matByName.mat_tent_pad.color.set(p.pad);
    if (matByName.mat_tent_glow) {
      matByName.mat_tent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tent_glow, gHex, 1.55);
    }
  });

  const tentBodyGroup = makeGroup('tent_body_group');
  animGroup.add(tentBodyGroup);

  // 1. Recessed Waterproof Bathtub Groundsheet
  const tubGeo = makeRecessedPanel(L.tentW, L.tubH, L.tentD, L.tubWall, L.tubH * 0.68, 0.018 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('tent_groundsheet', tubGeo, matTub));
  tubMesh.position.set(0, L.tubH * 0.5, 0);
  tentBodyGroup.add(tubMesh);
  tubGeo.dispose();

  const floorTopY = L.tubH * 0.34;

  // 2. Hollow Sculpted Dome Shell (thickened inverted-U arch loft along Z)
  const makeArchSection = (archHalfW, archH, thick, segs = 10) => {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI - (i / segs) * Math.PI;
      const sx = Math.cos(a) * archHalfW;
      const sy = Math.pow(Math.max(0, Math.sin(a)), 0.82) * archH;
      pts.push([sx, sy]);
    }
    const innerW = Math.max(0.08 * S, archHalfW - thick);
    const innerH = Math.max(0.08 * S, archH - thick);
    for (let i = segs; i >= 0; i--) {
      const a = Math.PI - (i / segs) * Math.PI;
      const sx = Math.cos(a) * innerW;
      const sy = Math.pow(Math.max(0, Math.sin(a)), 0.82) * innerH;
      pts.push([sx, sy]);
    }
    return pts;
  };

  const domeStations = [];
  const domeZSteps = 8;
  const domeBaseY = L.tubH * 0.78;
  const domeSpanH = L.domeH - domeBaseY;
  const domePath = [
    [0, domeBaseY, L.rearWallZ],
    [0, domeBaseY, 0],
    [0, domeBaseY, L.frontWallZ]
  ];
  for (let i = 0; i <= domeZSteps; i++) {
    const t = i / domeZSteps;
    const zNorm = t * 2 - 1;
    const domeFactor = Math.sqrt(Math.max(0.28, 1 - 0.52 * zNorm * zNorm));
    const stW = L.halfW * (0.76 + 0.24 * domeFactor);
    const stH = domeSpanH * (0.70 + 0.30 * domeFactor);
    domeStations.push({ t, profile: makeArchSection(stW, stH, L.wallThick, 10) });
  }
  const domeShellGeo = makeLoftSurface(domePath, domeStations, {
    tubularSeg: 14,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const domeShellMesh = markNamedPart(makeMesh('tent_dome_shell', domeShellGeo, matFabric));
  tentBodyGroup.add(domeShellMesh);
  domeShellGeo.dispose();

  // 3. Rear Apse Closure Wall + Back-3/4 Ventilation Mesh Window & Hood
  const rearArchW = L.halfW * (0.76 + 0.24 * Math.sqrt(0.48));
  const rearArchH = domeSpanH * (0.70 + 0.30 * Math.sqrt(0.48));
  const rearPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI - (i / 10) * Math.PI;
    rearPts.push([Math.cos(a) * (rearArchW - 0.008 * S), Math.pow(Math.max(0, Math.sin(a)), 0.82) * (rearArchH - 0.008 * S)]);
  }
  const rearWallGeo = makeBeveledExtrude(rearPts, L.wallThick * 1.2, 0.008 * S, {
    axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S
  });
  const rearWallMesh = markNamedPart(makeMesh('tent_rear_wall', rearWallGeo, matFabric));
  rearWallMesh.position.set(0, domeBaseY, L.rearWallZ + 0.006 * S);
  tentBodyGroup.add(rearWallMesh);
  rearWallGeo.dispose();

  const rearWinW = rearArchW * 0.88;
  const rearWinH = rearArchH * 0.36;
  const rearWinGeo = makeRecessedPanel(rearWinW, rearWinH, 0.042 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearWinMesh = markNamedPart(makeMesh('tent_rear_vent_frame', rearWinGeo, matTub));
  rearWinMesh.position.set(0, domeBaseY + rearArchH * 0.44, L.rearWallZ - 0.018 * S);
  tentBodyGroup.add(rearWinMesh);
  rearWinGeo.dispose();

  const rearScreenGeo = makeRoundedBox(rearWinW - 0.056 * S, rearWinH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const rearScreenMesh = makeMesh('tent_rear_vent_mesh', rearScreenGeo, matMeshScreen);
  rearScreenMesh.position.set(0, domeBaseY + rearArchH * 0.44, L.rearWallZ - 0.022 * S);
  tentBodyGroup.add(rearScreenMesh);
  rearScreenGeo.dispose();

  const rearHoodGeo = makeRoundedBox(rearWinW + 0.05 * S, 0.026 * S, 0.14 * S, 0.009 * S, 2, 2.4);
  const rearHoodMesh = makeMesh('tent_rear_vent_hood', rearHoodGeo, matRainfly);
  rearHoodMesh.position.set(0, domeBaseY + rearArchH * 0.44 + rearWinH * 0.5 + 0.018 * S, L.rearWallZ - 0.068 * S);
  rearHoodMesh.rotation.x = 0.28;
  tentBodyGroup.add(rearHoodMesh);
  rearHoodGeo.dispose();

  // 4. Crossed External Dome Arch Poles, Corner Ferrules & Crown Apex Hub
  const buildPoleArch = (name, startX, startZ, endX, endZ) => {
    const pts = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = startX + (endX - startX) * u;
      const pz = startZ + (endZ - startZ) * u;
      const archSin = Math.sin(u * Math.PI);
      const py = L.tubH * 0.55 + Math.pow(Math.max(0, archSin), 0.78) * (L.domeH - L.tubH * 0.55 + 0.024 * S);
      pts.push([px, py, pz]);
    }
    const geo = makeTaperedTube(pts, L.rPole, 18, 8, { profile: 'round', capEnds: true });
    const mesh = markNamedPart(makeMesh(name, geo, matPole));
    tentBodyGroup.add(mesh);
    geo.dispose();
  };
  buildPoleArch('tent_pole_arch_a', -L.halfW + 0.02 * S, L.halfD - 0.02 * S, L.halfW - 0.02 * S, -L.halfD + 0.02 * S);
  buildPoleArch('tent_pole_arch_b', L.halfW - 0.02 * S, L.halfD - 0.02 * S, -L.halfW + 0.02 * S, -L.halfD + 0.02 * S);

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.074 * S, 0.022 * S], [0.048 * S, 0.048 * S], [0, 0.054 * S]
  ], 14));
  const crownHub = markNamedPart(makeMesh('tent_crown_hub', hubGeo, matBrass));
  crownHub.position.set(0, L.domeH + 0.008 * S, 0);
  tentBodyGroup.add(crownHub);
  hubGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.072 * S, 0.012 * S, 1, 2.8));
  const grommetGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const ferrule = makeMesh(`tent_corner_ferrule_${tag}`, ferruleGeo, matLeather);
      ferrule.position.set(sx * (L.halfW - 0.018 * S), L.tubH * 0.55, sz * (L.halfD - 0.018 * S));
      tentBodyGroup.add(ferrule);

      const grommet = makeMesh(`tent_corner_loop_${tag}`, grommetGeo, matBrass);
      grommet.rotation.x = Math.PI * 0.5;
      grommet.position.set(sx * (L.halfW + 0.012 * S), 0.026 * S, sz * (L.halfD + 0.012 * S));
      tentBodyGroup.add(grommet);
    }
  }
  ferruleGeo.dispose();
  grommetGeo.dispose();

  // 5. Front Entrance Arch Zipper Frame & Articulated Split Door Flaps (door_l_pivot / door_r_pivot)
  const frontArchW = rearArchW;
  const frontArchH = rearArchH;
  const archFramePts = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI - (i / 10) * Math.PI;
    archFramePts.push([
      Math.cos(a) * (frontArchW - 0.014 * S),
      domeBaseY + Math.pow(Math.max(0, Math.sin(a)), 0.82) * (frontArchH - 0.014 * S),
      L.frontWallZ + 0.006 * S
    ]);
  }
  const archFrameGeo = makeTaperedTube(archFramePts, 0.024 * S, 16, 8, { profile: 'round', capEnds: true });
  const archFrameMesh = markNamedPart(makeMesh('tent_front_arch_trim', archFrameGeo, matTub));
  tentBodyGroup.add(archFrameMesh);
  archFrameGeo.dispose();

  const buildDoorFlap = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const flapW = frontArchW - 0.024 * S;
    const flapH = frontArchH - 0.024 * S;
    const hingeX = sgn * flapW;
    const hingeY = domeBaseY;
    const hingeZ = L.frontWallZ + 0.012 * S;

    const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
      role: 'door_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const openOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAmount * 1.65, 0]
    });

    const pts = [[0, 0]];
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * (Math.PI * 0.5);
      const ux = -sgn * (flapW - Math.cos(a) * flapW);
      const uy = Math.pow(Math.max(0, Math.sin(a)), 0.82) * flapH;
      pts.push([ux, uy]);
    }
    pts.push([-sgn * (flapW - 0.004 * S), 0]);

    const flapGeo = makeBeveledExtrude(pts, 0.022 * S, 0.006 * S, {
      axis: 'z', bevelSegments: 1, cornerRadius: 0.008 * S
    });
    const flapMesh = markNamedPart(makeMesh(`tent_door_flap_${side}`, flapGeo, matFabric));
    openOffset.add(flapMesh);
    flapGeo.dispose();

    const zipEdgeGeo = makeRoundedBox(0.026 * S, flapH * 0.90, 0.028 * S, 0.006 * S, 1, 2.4);
    const zipEdge = makeMesh(`tent_door_zipper_${side}`, zipEdgeGeo, matTub);
    zipEdge.position.set(-sgn * (flapW - 0.018 * S), flapH * 0.46, 0.004 * S);
    openOffset.add(zipEdge);
    zipEdgeGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.6));
    const pull = makeMesh(`tent_door_pull_${side}`, pullGeo, matBrass);
    pull.position.set(-sgn * (flapW - 0.026 * S), flapH * 0.42, 0.022 * S);
    openOffset.add(pull);
    pullGeo.dispose();
  };
  buildDoorFlap('l');
  buildDoorFlap('r');

  // 6. Cozy Interior: Two Quilted Sleeping Bags, Pillows & Hanging Brass Camp Lantern
  const bagW = L.tentW * 0.34;
  const bagD = L.tentD * 0.68;
  const bagH = 0.095 * S;
  const bagGeo = makeRoundedBox(bagW, bagH, bagD, 0.036 * S, 2, 2.35);
  const cuffGeo = makeRoundedBox(bagW + 0.012 * S, bagH * 0.82, 0.16 * S, 0.024 * S, 2, 2.3);
  const pillowGeo = makeRoundedBox(bagW * 0.78, 0.088 * S, 0.24 * S, 0.036 * S, 2, 2.2);

  for (const [idx, sx, bMat] of [[1, 1, matBagA], [2, -1, matBagB]]) {
    const bx = sx * (L.tentW * 0.215);
    const tiltY = (rand() - 0.5) * 0.06;
    const bag = markNamedPart(makeMesh(`tent_sleeping_bag_${idx}`, bagGeo, bMat));
    bag.position.set(bx, floorTopY + bagH * 0.46, -0.04 * S);
    bag.rotation.y = tiltY;
    tentBodyGroup.add(bag);

    const cuff = makeMesh(`tent_sleeping_cuff_${idx}`, cuffGeo, matPillow);
    cuff.position.set(bx, floorTopY + bagH * 0.52, -bagD * 0.28);
    cuff.rotation.y = tiltY;
    tentBodyGroup.add(cuff);

    const pillow = makeMesh(`tent_pillow_${idx}`, pillowGeo, matPillow);
    pillow.position.set(bx, floorTopY + bagH * 0.72, -bagD * 0.42);
    pillow.rotation.set(0.14, tiltY * 1.4, 0);
    tentBodyGroup.add(pillow);
  }
  bagGeo.dispose();
  cuffGeo.dispose();
  pillowGeo.dispose();

  // Hanging Interior Lantern
  const buildCampLantern = (prefix, parent, basePos, hanging) => {
    const lanternGroup = makeGroup(`${prefix}_group`);
    lanternGroup.position.set(basePos[0], basePos[1], basePos[2]);
    parent.add(lanternGroup);

    const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.96, 0.042 * S], [0, 0.042 * S]
    ], 12));
    const baseCap = makeMesh(`${prefix}_base`, baseCapGeo, matBrass);
    lanternGroup.add(baseCap);
    baseCapGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0.040 * S], [L.rLantern * 0.78, 0.040 * S], [L.rLantern * 0.86, 0.105 * S],
      [L.rLantern * 0.74, 0.168 * S], [0, 0.168 * S]
    ], 12);
    const glass = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
    lanternGroup.add(glass);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0.062 * S], [L.rLantern * 0.36, 0.075 * S], [L.rLantern * 0.42, 0.108 * S],
      [L.rLantern * 0.24, 0.145 * S], [0, 0.152 * S]
    ], 10);
    const core = makeMesh(`${prefix}_core`, coreGeo, matGlow, false);
    lanternGroup.add(core);
    coreGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.165 * S], [L.rLantern * 1.08, 0.165 * S], [L.rLantern * 0.82, 0.205 * S],
      [L.rLantern * 0.36, 0.222 * S], [0, 0.228 * S]
    ], 12));
    const topCap = makeMesh(`${prefix}_cap`, topCapGeo, matBrass);
    lanternGroup.add(topCap);
    topCapGeo.dispose();

    if (hanging) {
      makeStrutBetween(`${prefix}_hook`, [0, 0.215 * S, 0], [0, 0.31 * S, 0], 0.008 * S, matPole, {
        embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
      });
    } else {
      const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.72, 0.007 * S, 6, 12, Math.PI);
      const bail = makeMesh(`${prefix}_bail`, bailGeo, matPole);
      bail.position.set(0, 0.212 * S, 0);
      lanternGroup.add(bail);
      bailGeo.dispose();
    }
  };
  buildCampLantern('interior_lantern', tentBodyGroup, [0, L.domeH - 0.31 * S, 0.06 * S], true);

  // 7. Structure Knob: Waterproof Rainfly Canopy, Vestibule Awning Brow, Guy-Lines & Stakes
  if (hasRainfly) {
    const flyBaseY = domeBaseY + domeSpanH * 0.34;
    const flySpanH = L.domeH - flyBaseY + 0.048 * S;
    const flyPath = [
      [0, flyBaseY, L.rearWallZ - 0.08 * S],
      [0, flyBaseY, 0.04 * S],
      [0, flyBaseY, L.frontWallZ + 0.36 * S]
    ];
    const flyStations = [];
    const flySteps = 8;
    for (let i = 0; i <= flySteps; i++) {
      const t = i / flySteps;
      const zNorm = t * 2 - 1;
      const archF = Math.sqrt(Math.max(0.32, 1 - 0.44 * zNorm * zNorm));
      const fW = (L.halfW + 0.055 * S) * (0.76 + 0.24 * archF);
      const fH = flySpanH * (0.74 + 0.26 * archF) + (t > 0.72 ? (t - 0.72) * 0.08 * S : 0);
      flyStations.push({ t, profile: makeArchSection(fW, fH, 0.026 * S, 10) });
    }
    const rainflyGeo = makeLoftSurface(flyPath, flyStations, {
      tubularSeg: 14,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
    const rainflyMesh = markNamedPart(makeMesh('tent_rainfly_canopy', rainflyGeo, matRainfly));
    tentBodyGroup.add(rainflyMesh);
    rainflyGeo.dispose();

    const browPts = [];
    const browW = (L.halfW + 0.05 * S) * 0.88;
    const browH = flySpanH * 0.88;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI - (i / 10) * Math.PI;
      browPts.push([
        Math.cos(a) * browW,
        flyBaseY + Math.pow(Math.max(0, Math.sin(a)), 0.82) * browH,
        L.frontWallZ + 0.36 * S
      ]);
    }
    const browPoleGeo = makeTaperedTube(browPts, L.rPole * 0.85, 14, 8, { profile: 'round', capEnds: true });
    const browPole = markNamedPart(makeMesh('tent_awning_brow_pole', browPoleGeo, matBrass));
    tentBodyGroup.add(browPole);
    browPoleGeo.dispose();

    const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.065 * S, 0.28 * S, 0.024 * S, 2, 2.35, 0.82));
    const ventCap = markNamedPart(makeMesh('tent_rainfly_vent_cap', ventCapGeo, matFabric));
    ventCap.position.set(0, L.domeH + 0.052 * S, -0.04 * S);
    tentBodyGroup.add(ventCap);
    ventCapGeo.dispose();

    // 4 Tensioned Guy-Lines & Angled Aluminum Ground Stakes
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStake * 1.9, 0.16 * S, L.rStake * 1.4, 0.004 * S, 1, 2.6, 0.72));
    const stakeAnchors = [
      ['fl', L.halfW * 0.86, flyBaseY + 0.08 * S, L.frontWallZ + 0.24 * S, L.halfW + 0.34 * S, L.halfD + 0.30 * S],
      ['fr', -L.halfW * 0.86, flyBaseY + 0.08 * S, L.frontWallZ + 0.24 * S, -(L.halfW + 0.34 * S), L.halfD + 0.30 * S],
      ['bl', L.halfW * 0.86, flyBaseY + 0.06 * S, L.rearWallZ - 0.04 * S, L.halfW + 0.34 * S, -(L.halfD + 0.26 * S)],
      ['br', -L.halfW * 0.86, flyBaseY + 0.06 * S, L.rearWallZ - 0.04 * S, -(L.halfW + 0.34 * S), -(L.halfD + 0.26 * S)]
    ];
    for (const [tag, ax, ay, az, gx, gz] of stakeAnchors) {
      const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matPole);
      stake.position.set(gx, 0.068 * S, gz);
      stake.rotation.z = gx > 0 ? -0.32 : 0.32;
      stake.rotation.x = gz > 0 ? 0.22 : -0.22;
      animGroup.add(stake);

      makeStrutBetween(`tent_guyline_${tag}`, [ax, ay, az], [gx, 0.105 * S, gz], 0.0055 * S, matBrass, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
    }
    stakeGeo.dispose();
  }

  // 8. Asymmetric Storytelling Props & Trail Expedition Emblem Decal
  // Front woven entrance mat (flush on y = 0)
  const matWelcomeGeo = makeRoundedBox(L.doorHalfW * 1.48, 0.024 * S, 0.42 * S, 0.010 * S, 2, 2.4);
  const matWelcome = markNamedPart(makeMesh('tent_entrance_mat', matWelcomeGeo, matLeather));
  matWelcome.position.set(0, 0.012 * S, L.halfD + 0.24 * S);
  animGroup.add(matWelcome);
  matWelcomeGeo.dispose();

  // Right-flank (-X) rolled sleeping pad with twin leather cinch straps (spaced clear of tent wall)
  const rollLen = 0.64 * S;
  const rollX = -(L.halfW + L.rRoll + 0.055 * S);
  const rollZ = -0.06 * S;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5], [L.rRoll, -rollLen * 0.5], [L.rRoll * 1.03, 0],
    [L.rRoll, rollLen * 0.5], [0, rollLen * 0.5]
  ], 14);
  const rollMesh = markNamedPart(makeMesh('camp_bedroll_pad', rollGeo, matPad));
  rollMesh.rotation.x = Math.PI * 0.5;
  rollMesh.rotation.z = 0.05;
  rollMesh.position.set(rollX, L.rRoll, rollZ);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(L.rRoll + 0.004 * S, 0.012 * S, 6, 14);
  for (const [sIdx, szOff] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
    const strap = makeMesh(`camp_bedroll_strap_${sIdx}`, strapGeo, matLeather);
    strap.position.set(rollX, L.rRoll, rollZ + szOff);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Front-left (+X, +Z) flat river stone + exterior brass camp lantern (asymmetric focal accent)
  const stoneX = L.halfW * 0.84;
  const stoneZ = L.halfD + 0.24 * S;
  const stoneH = 0.064 * S;
  const stoneGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.44, scaleZ: 1.05, seed: 19
  });
  const stoneMesh = markNamedPart(makeMesh('camp_lantern_stone', stoneGeo, matStone));
  stoneMesh.position.set(stoneX, stoneH * 0.52, stoneZ);
  animGroup.add(stoneMesh);
  stoneGeo.dispose();

  buildCampLantern('exterior_lantern', animGroup, [stoneX, stoneH * 0.92, stoneZ], false);

  // Stitched side trail badge plaque + 256px circular Alpine Trail decal (unobstructed below rainfly)
  const badgePlateGeo = makeRoundedBox(0.022 * S, 0.14 * S, 0.14 * S, 0.008 * S, 1, 2.4);
  const badgePlate = markNamedPart(makeMesh('tent_trail_badge_plate', badgePlateGeo, matLeather));
  badgePlate.position.set(L.halfW + 0.004 * S, L.tubH + 0.16 * S, L.halfD * 0.34);
  tentBodyGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_tent_trail_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E4052';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.66);
    ctx2d.lineTo(w * 0.44, h * 0.30);
    ctx2d.lineTo(w * 0.60, h * 0.52);
    ctx2d.lineTo(w * 0.70, h * 0.38);
    ctx2d.lineTo(w * 0.82, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.25, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP 02', w * 0.5, h * 0.84, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('tent_trail_badge_decal', badgePlate, matBadgeDecal, [0.115 * S, 0.115 * S], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: tentBodyGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, floorTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tentW * 0.215, floorTopY + 0.08 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.tentW * 0.215, floorTopY + 0.08 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.domeH + (hasRainfly ? 0.095 : 0.062) * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(tentBodyGroup, {
    name: 'col_tent_hull',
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