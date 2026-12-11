// Asset: harbor_fish_barrel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coopered harbor fish barrel with forged iron hoops, hinged lid, crushed ice & fresh catch, and dock lantern.
export const meta = {
  id: 'harbor_fish_barrel',
  name: 'Harbor Fish Barrel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['harbor', 'fishing', 'barrel', 'fish', 'dock', 'cozy', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel rim over crushed ice for fish, crabs, or harbor pickups',
    top_stack: 'Top center of closed barrel lid for stacking baskets, ropes, or lanterns',
    slot_1: 'Side iron hook bracket for hanging extra dock gear or fishing tackle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'tarred_harbor', 'painted_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasFishCatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Catch Barrel',
      values: { colorway: 'weathered_oak', accentColor: '', barrelHeight: 0.86, hoopCount: 4, hasFishCatch: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Small Sealed Keg',
      values: { colorway: 'tarred_harbor', accentColor: '', barrelHeight: 0.68, hoopCount: 2, hasFishCatch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Pier Hogshead',
      values: { colorway: 'painted_blue', accentColor: '', barrelHeight: 1.08, hoopCount: 4, hasFishCatch: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Dock Lantern Barrel',
      values: { colorway: 'tarred_harbor', accentColor: '#FF9E2C', barrelHeight: 0.90, hoopCount: 3, hasFishCatch: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Salting Cask',
      values: { colorway: 'painted_blue', accentColor: '#00E5FF', barrelHeight: 0.78, hoopCount: 3, hasFishCatch: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'harbor_rope_bollard',
    'brass_dock_lantern',
    'wicker_bait_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'tarred_harbor', 'painted_blue'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.68, 1.08, 0.86);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 4);
  const hasFishCatch = options.hasFishCatch !== undefined ? Boolean(options.hasFishCatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasFishCatch, openAmount, nightMode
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
    weathered_oak: { wood: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A878', fishA: '#5E9BB8', fishB: '#E06E53', glow: '#FF9E2C' },
    tarred_harbor: { wood: '#574234', trim: '#3B2C22', iron: '#2F353E', brass: '#C99640', rope: '#B8986A', fishA: '#4E8CA8', fishB: '#D9644A', glow: '#FFAE3B' },
    painted_blue:  { wood: '#3E6E91', trim: '#294C66', iron: '#38414C', brass: '#DEB052', rope: '#D4B98A', fishA: '#6FA9C4', fishB: '#EB7B5C', glow: '#4DE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.86;
  const H = barrelHeight;
  const rBot = 0.255 * S;
  const rBelly = 0.325 * S;
  const rTop = 0.270 * S;
  const wallT = 0.032 * S;
  const floorY = H * 0.46;
  const iceTopY = H * 0.80;
  const lidThick = 0.034 * S;
  const lidHingeY = H + 0.004 * S;
  const lidHingeZ = -rTop;
  const L = strictLayout({
    S, H, rBot, rBelly, rTop, wallT, floorY, iceTopY, lidThick, lidHingeY, lidHingeZ,
    hoopCount, hasFishCatch
  });

  const evalBarrelR = (yVal) => {
    const t = Math.max(0, Math.min(1, yVal / L.H));
    const baseLinear = L.rBot + (L.rTop - L.rBot) * t;
    const bulge = Math.sin(t * Math.PI) * (L.rBelly - (L.rBot + L.rTop) * 0.5);
    return baseLinear + bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_barrel_trim_wood', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_harbor_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_barrel_cork', 'primary_surface', {
    color: '#B88B5A', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matIce = makeMat('mat_crushed_ice', 'stone_mineral', {
    color: '#D8F2FC', roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matFishA = makeMat('mat_fish_mackerel', 'organic_skin', {
    color: pal.fishA, roughness: 0.30, metalness: 0.22, microTexture: true, microKind: 'scales'
  });
  const matFishB = makeMat('mat_fish_snapper', 'organic_skin', {
    color: pal.fishB, roughness: 0.34, metalness: 0.14, microTexture: true, microKind: 'scales'
  });
  const matFishEye = makeMat('mat_fish_eye', 'primary_surface', {
    color: '#19202A', roughness: 0.10, metalness: 0.12
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D2F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_trim_wood) matByName.mat_barrel_trim_wood.color.set(p.trim);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_harbor_rope) matByName.mat_harbor_rope.color.set(p.rope);
    if (matByName.mat_fish_mackerel) matByName.mat_fish_mackerel.color.set(p.fishA);
    if (matByName.mat_fish_snapper) matByName.mat_fish_snapper.color.set(p.fishB);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Hollow coopered wooden barrel shell (watertight lathe from [0,0] to [0, floorY])
  const barrelProfile = [[0, 0], [L.rBot - 0.008 * S, 0], [L.rBot, 0.012 * S]];
  const profileSteps = 10;
  for (let i = 1; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.H;
    barrelProfile.push([evalBarrelR(y), y]);
  }
  barrelProfile.push([L.rTop - L.wallT * 0.35, L.H + 0.005 * S]);
  barrelProfile.push([L.rTop - L.wallT, L.H - 0.004 * S]);
  barrelProfile.push([L.rBelly - L.wallT * 1.15, L.H * 0.65]);
  barrelProfile.push([L.rBot - L.wallT * 1.1, L.floorY]);
  barrelProfile.push([0, L.floorY]);

  const barrelGeo = makeLatheProfile(barrelProfile, 22, null, 38);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  barrelMesh.userData._isConcave = true;
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Base chime reinforcement ring
  const chimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBot - 0.014 * S, 0],
    [L.rBot + 0.007 * S, 0],
    [L.rBot + 0.008 * S, 0.030 * S],
    [L.rBot - 0.006 * S, 0.036 * S],
    [L.rBot - 0.014 * S, 0.030 * S],
    [L.rBot - 0.014 * S, 0]
  ], 22, null, 45));
  const chimeMesh = makeMesh('barrel_base_chime', chimeGeo, matTrimWood);
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  // 2. Forged iron hoops (2..4) with lap-joints and 1.5x domed rivets
  const hoopFracsMap = {
    2: [0.16, 0.84],
    3: [0.14, 0.50, 0.86],
    4: [0.12, 0.34, 0.68, 0.89]
  };
  const hoopFracs = hoopFracsMap[L.hoopCount] || hoopFracsMap[4];
  const hoopBandH = 0.044 * S;
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, hoopBandH * 1.06, 0.014 * S, 0.003 * S, 1, 2.5));

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yC = hoopFracs[hi] * L.H;
    const y0 = yC - hoopBandH * 0.5;
    const y1 = yC + hoopBandH * 0.5;
    const r0 = evalBarrelR(y0);
    const r1 = evalBarrelR(y1);
    const rIn0 = r0 - 0.006 * S;
    const rIn1 = r1 - 0.006 * S;
    const rOut0 = r0 + 0.009 * S;
    const rOut1 = r1 + 0.009 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn0, y0],
      [rOut0, y0],
      [rOut0 + 0.002 * S, y0 + hoopBandH * 0.22],
      [rOut1 + 0.002 * S, y1 - hoopBandH * 0.22],
      [rOut1, y1],
      [rIn1, y1],
      [rIn0, y0]
    ], 22, null, 45));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMid = evalBarrelR(yC) + 0.010 * S;
    const rivetCount = 6;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (hi % 2) * 0.28;
      const rv = makeMesh(`hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * rMid, yC, Math.cos(ang) * rMid);
      animGroup.add(rv);
    }

    // Back-side forged lap joint seam for back_34 detail
    const lapAng = Math.PI + (hi % 2 === 0 ? 0.22 : -0.22);
    const lap = makeMesh(`hoop_${hi + 1}_lap`, lapGeo, matIron);
    lap.position.set(Math.sin(lapAng) * (rMid + 0.002 * S), yC, Math.cos(lapAng) * (rMid + 0.002 * S));
    lap.rotation.y = lapAng;
    animGroup.add(lap);
  }
  rivetGeo.dispose();
  lapGeo.dispose();

  // 3. Front wooden harbor stencil plaque + decal (unobstructed flat host)
  const plaqueY = L.H * 0.52;
  const rPlaque = evalBarrelR(plaqueY);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.135 * S, 0.026 * S, 0.006 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matTrimWood));
  plaqueMesh.position.set(0, plaqueY, rPlaque + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matHarborStencil = makeCanvasDecal('mat_harbor_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR CATCH', w * 0.5, h * 0.37, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PIER 07 • FRESH', w * 0.5, h * 0.70, w - 38);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('barrel_front_stencil', plaqueMesh, matHarborStencil, [0.21 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Cork bunghole & iron collar on back-left belly for 360-degree craft
  const bungY = L.H * 0.52;
  const bungAng = -Math.PI * 0.72;
  const rBungHost = evalBarrelR(bungY);
  const bungCollarGeo = makeLatheProfile([
    [0.024 * S, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.024 * S, 0.018 * S], [0.024 * S, 0]
  ], 14, null, 45);
  const bungCollar = makeMesh('barrel_bung_collar', bungCollarGeo, matIron);
  bungCollar.position.set(Math.sin(bungAng) * (rBungHost - 0.006 * S), bungY, Math.cos(bungAng) * (rBungHost - 0.006 * S));
  bungCollar.rotation.set(Math.PI * 0.5, 0, -bungAng);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, 0], [0.023 * S, 0], [0.027 * S, 0.032 * S], [0.021 * S, 0.036 * S], [0, 0.036 * S]
  ], 14, null, 45);
  const bungPlug = makeMesh('barrel_bung_plug', bungPlugGeo, matCork);
  bungPlug.position.set(Math.sin(bungAng) * (rBungHost - 0.004 * S), bungY, Math.cos(bungAng) * (rBungHost - 0.004 * S));
  bungPlug.rotation.set(Math.PI * 0.5, 0, -bungAng);
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  // 5. Twin side iron cleats & braided hemp rope handles (±X)
  const handleY = L.H * 0.64;
  const rHandleHost = evalBarrelR(handleY);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.135 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cleat = makeMesh(`barrel_cleat_${tag}`, cleatGeo, matIron);
    cleat.position.set(sx * (rHandleHost - 0.002 * S), handleY, 0);
    animGroup.add(cleat);

    const ropePts = [
      [sx * (rHandleHost + 0.004 * S), handleY + 0.008 * S, -0.044 * S],
      [sx * (rHandleHost + 0.034 * S), handleY - 0.036 * S, -0.036 * S],
      [sx * (rHandleHost + 0.044 * S), handleY - 0.068 * S, 0],
      [sx * (rHandleHost + 0.034 * S), handleY - 0.036 * S, 0.036 * S],
      [sx * (rHandleHost + 0.004 * S), handleY + 0.008 * S, 0.044 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 14, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`barrel_rope_handle_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();

  // 6. Asymmetric side-mounted wrought-iron hook & brass dock lantern (front-right +X/+Z)
  const hookAng = Math.PI * 0.28;
  const hookBaseY = L.H * 0.72;
  const rHookHost = evalBarrelR(hookBaseY);
  const hx0 = Math.sin(hookAng) * (rHookHost - 0.012 * S);
  const hz0 = Math.cos(hookAng) * (rHookHost - 0.012 * S);
  const ux = Math.sin(hookAng);
  const uz = Math.cos(hookAng);

  const hookPts = [
    [hx0, hookBaseY, hz0],
    [hx0 + ux * 0.065 * S, hookBaseY + 0.025 * S, hz0 + uz * 0.065 * S],
    [hx0 + ux * 0.110 * S, hookBaseY + 0.015 * S, hz0 + uz * 0.110 * S],
    [hx0 + ux * 0.115 * S, hookBaseY - 0.014 * S, hz0 + uz * 0.115 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 8, { profile: 'round' });
  const hookMesh = markNamedPart(makeMesh('dock_lantern_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lx = hx0 + ux * 0.112 * S;
  const lz = hz0 + uz * 0.112 * S;
  const lyTop = hookBaseY - 0.012 * S;
  const rLantern = 0.048 * S;
  const lanternBodyH = 0.105 * S;

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.052 * S], [0.014 * S, 0.048 * S], [0.022 * S, 0.032 * S],
    [rLantern * 1.15, 0.010 * S], [rLantern * 1.18, 0], [0, 0]
  ], 14, null, 45));
  const lanternCap = markNamedPart(makeMesh('dock_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lx, lyTop - 0.048 * S, lz);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rLantern * 1.12, 0], [rLantern * 1.16, 0.014 * S],
    [rLantern * 0.96, 0.028 * S], [0, 0.028 * S]
  ], 14, null, 45));
  const lanternBase = makeMesh('dock_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lx, lyTop - 0.048 * S - lanternBodyH - 0.022 * S, lz);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const glassGeo = makeLatheProfile([
    [rLantern * 0.78, 0], [rLantern * 0.92, lanternBodyH * 0.5], [rLantern * 0.78, lanternBodyH]
  ], 14, null, 45);
  const glassMesh = makeMesh('dock_lantern_glass', glassGeo, matLanternGlass, false);
  glassMesh.position.set(lx, lyTop - 0.048 * S - lanternBodyH, lz);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.012 * S], [0.015 * S, 0.038 * S], [0.006 * S, 0.056 * S], [0, 0.064 * S]
  ], 10, null, 45);
  const flameMesh = markNamedPart(makeMesh('dock_lantern_core', flameGeo, matLanternGlow, false));
  flameMesh.position.set(lx, lyTop - 0.048 * S - lanternBodyH * 0.76, lz);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  const cageStrutGeo = makeLatheProfile([
    [0, 0], [0.0045 * S, 0], [0.0045 * S, lanternBodyH + 0.012 * S], [0, lanternBodyH + 0.012 * S]
  ], 6, null, 45);
  for (let ci = 0; ci < 3; ci++) {
    const cAng = (ci / 3) * Math.PI * 2 + 0.4;
    const strut = makeMesh(`dock_lantern_cage_${ci + 1}`, cageStrutGeo, matIron);
    strut.position.set(lx + Math.sin(cAng) * rLantern * 0.98, lyTop - 0.048 * S - lanternBodyH - 0.006 * S, lz + Math.cos(cAng) * rLantern * 0.98);
    animGroup.add(strut);
  }
  cageStrutGeo.dispose();

  // 7. Interior Crushed Ice & 5 Sculpted Harbor Fish (when hasFishCatch is true)
  if (L.hasFishCatch) {
    const rInner = L.rTop - L.wallT - 0.006 * S;
    const iceBedGeo = makeSmoothBlob(rInner * 0.98, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
    });
    const iceBed = markNamedPart(makeMesh('barrel_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, L.iceTopY - 0.025 * S, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const chunkCoords = [
      [-0.12, 0.02, 0.09], [0.11, 0.015, 0.08], [-0.08, 0.025, -0.10],
      [0.10, 0.02, -0.09], [0.0, 0.03, 0.13], [-0.14, 0.01, -0.02], [0.02, 0.028, -0.13]
    ];
    for (let ci = 0; ci < chunkCoords.length; ci++) {
      const [cx, cy, cz] = chunkCoords[ci];
      const chunk = makeMesh(`ice_chunk_${ci + 1}`, chunkGeo, matIce);
      chunk.position.set(cx * S, L.iceTopY + cy * S, cz * S);
      chunk.rotation.set(0.5 * ci, 1.1 * ci, 0.3 * ci);
      chunk.scale.set(1.15, 0.72, 0.95);
      animGroup.add(chunk);
    }
    chunkGeo.dispose();

    // Sculpted fusiform fish loft + forked tail + dorsal fin + glossy bead eyes
    const fishLen = 0.25 * S;
    const fishBodyGeo = makeLoftSurface(
      [[0, 0, -fishLen * 0.5], [0, 0, -fishLen * 0.12], [0, 0, fishLen * 0.22], [0, 0, fishLen * 0.5]],
      [
        { t: 0.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.018 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.044 * S },
        { t: 0.65, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.012 * S }
      ],
      { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const fishTailGeo = makeBeveledExtrude(
      [[0, 0], [-0.068 * S, 0.048 * S], [-0.046 * S, 0], [-0.068 * S, -0.048 * S]],
      0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const fishDorsalGeo = makeBeveledExtrude(
      [[-0.045 * S, 0], [0.035 * S, 0], [0.015 * S, 0.028 * S], [-0.032 * S, 0.022 * S]],
      0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const fishEyeGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    // Keep fish safely below rim when lid is nearly closed; perk slightly higher when open
    const openLift = openAmount > 0.2 ? 0.038 * S : 0.0;
    const fishSpecs = [
      { x: -0.07 * S, y: L.iceTopY + 0.042 * S + openLift, z: 0.03 * S, rx: -0.34, ry: 0.45, rz: 0.18, mat: matFishA },
      { x: 0.075 * S, y: L.iceTopY + 0.038 * S + openLift, z: -0.02 * S, rx: -0.28, ry: -0.95, rz: -0.15, mat: matFishB },
      { x: 0.01 * S,  y: L.iceTopY + 0.052 * S + openLift, z: 0.08 * S, rx: -0.22, ry: 1.75, rz: 0.12, mat: matFishA },
      { x: -0.04 * S, y: L.iceTopY + 0.035 * S + openLift, z: -0.08 * S, rx: -0.30, ry: -2.35, rz: -0.10, mat: matFishB },
      { x: 0.09 * S,  y: L.iceTopY + 0.030 * S + openLift, z: 0.07 * S, rx: -0.18, ry: 2.65, rz: 0.22, mat: matFishA }
    ];

    for (let fi = 0; fi < fishSpecs.length; fi++) {
      const sp = fishSpecs[fi];
      const fGrp = new THREE.Group();
      fGrp.name = `harbor_fish_${fi + 1}`;
      fGrp.position.set(sp.x, sp.y, sp.z);
      fGrp.rotation.set(sp.rx + (rand() - 0.5) * 0.06, sp.ry, sp.rz);

      const fBody = markNamedPart(makeMesh(`fish_${fi + 1}_body`, fishBodyGeo, sp.mat));
      fGrp.add(fBody);

      const fTail = makeMesh(`fish_${fi + 1}_tail`, fishTailGeo, sp.mat);
      fTail.position.set(0, 0, -fishLen * 0.46);
      fGrp.add(fTail);

      const fDorsal = makeMesh(`fish_${fi + 1}_dorsal`, fishDorsalGeo, sp.mat);
      fDorsal.position.set(0, 0.034 * S, 0.005 * S);
      fGrp.add(fDorsal);

      for (const es of [-1, 1]) {
        const fEye = makeMesh(`fish_${fi + 1}_eye_${es > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
        fEye.position.set(es * 0.017 * S, 0.010 * S, fishLen * 0.30);
        fGrp.add(fEye);
      }
      animGroup.add(fGrp);
    }
    fishBodyGeo.dispose();
    fishTailGeo.dispose();
    fishDorsalGeo.dispose();
    fishEyeGeo.dispose();
  }

  // 8. Hinged wooden barrel lid (Zeroed lid_pivot at rear rim Z = -rTop)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const rLid = L.rTop * 1.035;
  const lidDiscGeo = makeLatheProfile([
    [0, 0], [rLid - 0.010 * S, 0], [rLid, 0.008 * S],
    [rLid, L.lidThick - 0.008 * S], [rLid - 0.010 * S, L.lidThick], [0, L.lidThick]
  ], 22, null, 45);
  const lidMesh = markNamedPart(makeMesh('barrel_lid_disc', lidDiscGeo, matWood));
  lidMesh.position.set(0, 0, L.rTop);
  lidOffset.add(lidMesh);
  lidDiscGeo.dispose();

  // Lid iron strap hinges + cross battens + front grab handle
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, rLid * 1.52, 0.003 * S, 1, 2.5));
  const lidRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`lid_iron_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * rLid * 0.42, L.lidThick + 0.004 * S, rLid * 0.78);
    lidOffset.add(strap);

    for (const [ri, rz] of [[1, rLid * 0.34], [2, rLid * 1.24]]) {
      const lrv = makeMesh(`lid_rivet_${tag}_${ri}`, lidRivetGeo, matBrass);
      lrv.position.set(sx * rLid * 0.42, L.lidThick + 0.011 * S, rz);
      lidOffset.add(lrv);
    }
  }
  strapGeo.dispose();
  lidRivetGeo.dispose();

  // Rear iron hinge knuckle bridging lid to rear rim
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -rLid * 0.56], [0.018 * S, -rLid * 0.56], [0.018 * S, rLid * 0.56], [0, rLid * 0.56]
  ], 10, null, 45));
  const knuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matIron);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, 0.006 * S, 0);
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  // Front lid iron grab handle
  const lidHandlePts = [
    [-0.068 * S, L.lidThick - 0.004 * S, L.rTop + rLid * 0.62],
    [-0.056 * S, L.lidThick + 0.044 * S, L.rTop + rLid * 0.62],
    [0,          L.lidThick + 0.054 * S, L.rTop + rLid * 0.62],
    [0.056 * S,  L.lidThick + 0.044 * S, L.rTop + rLid * 0.62],
    [0.068 * S,  L.lidThick - 0.004 * S, L.rTop + rLid * 0.62]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.010 * S, 12, 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('lid_grab_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.iceTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lx, lyTop - 0.01 * S, lz], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelMesh, {
    name: 'col_barrel_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_barrel_lid',
    type: 'box',
    parentNode: lidOffset,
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