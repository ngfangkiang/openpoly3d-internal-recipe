// Asset: round_brass_porthole | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z front)
export const meta = {
  id: 'round_brass_porthole',
  name: 'Round Brass Porthole',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_window', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['maritime', 'nautical', 'porthole', 'brass', 'ship', 'window', 'wall', 'fishing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed porthole bore for hanging charms, lanterns, or status effects',
    top_stack: 'Upper brass crown eye for hanging tags, cords, or small nautical ornaments',
    wall_mount: 'Front center of the swinging glass sash for decals or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'verdigris_bronze', 'deep_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portholeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    boltCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasProtectiveGrille: {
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
      label: 'Polished Brass Porthole',
      values: { colorway: 'polished_brass', accentColor: '', portholeRadius: 0.36, boltCount: 8, hasProtectiveGrille: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Deep Iron Hatch',
      values: { colorway: 'deep_iron', accentColor: '', portholeRadius: 0.26, boltCount: 6, hasProtectiveGrille: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Captain Porthole',
      values: { colorway: 'polished_brass', accentColor: '', portholeRadius: 0.48, boltCount: 12, hasProtectiveGrille: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Warm Cabin Glow Night',
      values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', portholeRadius: 0.38, boltCount: 8, hasProtectiveGrille: false, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Verdigris Storm Glass',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', portholeRadius: 0.42, boltCount: 10, hasProtectiveGrille: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ship_bell',
    'wooden_ship_wheel',
    'nautical_brass_lantern',
    'coiled_mooring_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'verdigris_bronze', 'deep_iron'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portholeRadius = clamp(options.portholeRadius, 0.26, 0.48, 0.36);
  const rawBolts = clampInt(options.boltCount, 6, 12, 8);
  const boltCount = rawBolts % 2 === 0 ? rawBolts : Math.min(12, rawBolts + 1);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portholeRadius, boltCount, hasProtectiveGrille, openAmount, nightMode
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
    polished_brass:   { wood: '#6E4726', brass: '#D4A24C', brassDark: '#8F6A2E', brassBright: '#E8C06A', gasket: '#2B3038', glass: '#8FD3F4', glow: '#FF9E2C', cabin: '#2B4A66' },
    verdigris_bronze: { wood: '#5A4332', brass: '#8E8B52', brassDark: '#4D6B5E', brassBright: '#C7A95B', gasket: '#262C33', glass: '#7CC6D9', glow: '#00E5FF', cabin: '#1E3C4C' },
    deep_iron:        { wood: '#4A3628', brass: '#545E6B', brassDark: '#363D47', brassBright: '#9AA7B8', gasket: '#23272E', glass: '#9AD4EE', glow: '#FF9E2C', cabin: '#25374A' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rFlange = portholeRadius;
  const S = rFlange / 0.36;
  const hullBackD = 0.036 * S;
  const flangeBackZ = 0.032 * S;
  const flangeFaceZ = 0.098 * S;
  const seatFaceZ = 0.118 * S;
  const gasketFaceZ = 0.124 * S;
  const rHullOut = rFlange * 1.055;
  const rBore = rFlange * 0.60;
  const rSeatOut = rFlange * 0.765;
  const rBoltRing = rFlange * 0.885;
  const rSashIn = rFlange * 0.555;
  const rSashOut = rFlange * 0.745;
  const rGlass = rFlange * 0.575;
  const sashDepth = 0.052 * S;
  const hingeX = rFlange * 0.765;
  const hingeZ = gasketFaceZ + 0.010 * S;
  const dogPivotX = rFlange * 0.775;
  const dogPivotZ = flangeFaceZ + 0.018 * S;
  const ringSeg = lodSeg(36, 20);
  const L = strictLayout({
    S, rFlange, hullBackD, flangeBackZ, flangeFaceZ, seatFaceZ, gasketFaceZ,
    rHullOut, rBore, rSeatOut, rBoltRing, rSashIn, rSashOut, rGlass,
    sashDepth, hingeX, hingeZ, dogPivotX, dogPivotZ, ringSeg,
    boltCount, hasProtectiveGrille
  });

  const matWood = makeMat('mat_porthole_hull_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_porthole_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_porthole_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_porthole_brass_dark', 'metal_hardware', {
    color: pal.brassDark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBrassBright = makeMat('mat_porthole_brass_bright', 'metal_hardware', {
    color: pal.brassBright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_porthole_glow', 'emissive_core', {
    color: pal.cabin, roughness: 0.24, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.cabin, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_porthole_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.cabin,
      primaryColor: pal.brassBright,
      accentColor: glowHex,
      transparentBg: false
    });
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.10,
    dayEmissive: pal.cabin,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_porthole_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C06A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT NO. 04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_porthole_hull_wood) matByName.mat_porthole_hull_wood.color.set(p.wood);
    if (matByName.mat_porthole_gasket) matByName.mat_porthole_gasket.color.set(p.gasket);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.brass);
    if (matByName.mat_porthole_brass_dark) matByName.mat_porthole_brass_dark.color.set(p.brassDark);
    if (matByName.mat_porthole_brass_bright) matByName.mat_porthole_brass_bright.color.set(p.brassBright);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_glow) {
      matByName.mat_porthole_glow.color.set(p.cabin);
      setDayEmissive(matByName.mat_porthole_glow, p.cabin, 0.14);
      setNightEmissive(matByName.mat_porthole_glow, gHex, 1.45);
    }
    if (matByName.mat_porthole_compass_decal) {
      setDayEmissive(matByName.mat_porthole_compass_decal, p.cabin, 0.10);
      setNightEmissive(matByName.mat_porthole_compass_decal, gHex, 0.95);
    }
  });

  // 1. Rear Wooden Hull Collar + Rear Spigot + Recessed Cabin Glow Backing
  const hullCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBore, 0],
    [L.rHullOut - 0.012 * S, 0],
    [L.rHullOut, 0.010 * S],
    [L.rHullOut, L.hullBackD - 0.008 * S],
    [L.rHullOut - 0.010 * S, L.hullBackD],
    [L.rBore, L.hullBackD],
    [L.rBore, 0]
  ], L.ringSeg, null, 38));
  const hullCollar = markNamedPart(makeMesh('porthole_hull_collar', hullCollarGeo, matWood));
  hullCollar.rotation.x = Math.PI * 0.5;
  animGroup.add(hullCollar);
  hullCollarGeo.dispose();

  const rearSpigotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBore * 0.92, 0.002 * S],
    [L.rBore * 1.03, 0.002 * S],
    [L.rBore * 1.03, 0.028 * S],
    [L.rBore * 0.92, 0.028 * S],
    [L.rBore * 0.92, 0.002 * S]
  ], L.ringSeg, null, 38));
  const rearSpigot = makeMesh('porthole_rear_spigot', rearSpigotGeo, matBrassDark);
  rearSpigot.rotation.x = Math.PI * 0.5;
  animGroup.add(rearSpigot);
  rearSpigotGeo.dispose();

  const bulkheadGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBore * 0.95, 0.006 * S],
    [L.rBore * 0.95, 0.032 * S],
    [0, 0.032 * S]
  ], L.ringSeg, null, 38);
  const bulkhead = makeMesh('porthole_rear_bulkhead', bulkheadGeo, matBrassDark);
  bulkhead.rotation.x = Math.PI * 0.5;
  animGroup.add(bulkhead);
  bulkheadGeo.dispose();

  const glowDiscGeo = makeLatheProfile([
    [0, 0.030 * S],
    [L.rBore * 0.96, 0.030 * S],
    [L.rBore * 0.96, 0.048 * S],
    [0, 0.048 * S]
  ], L.ringSeg, null, 38);
  const glowDisc = markNamedPart(makeMesh('porthole_interior_glow', glowDiscGeo, matGlow, false));
  glowDisc.rotation.x = Math.PI * 0.5;
  animGroup.add(glowDisc);
  glowDiscGeo.dispose();

  const compassDiam = L.rBore * 1.68;
  mountSurfaceDecal('porthole_compass_decal', glowDisc, matCompassDecal, [compassDiam, compassDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Main Cast Brass Outer Flange & Vulcanized Rubber Gasket
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBore, L.flangeBackZ],
    [L.rFlange - 0.014 * S, L.flangeBackZ],
    [L.rFlange, L.flangeBackZ + 0.014 * S],
    [L.rFlange, L.flangeFaceZ - 0.012 * S],
    [L.rFlange - 0.014 * S, L.flangeFaceZ],
    [L.rSeatOut + 0.008 * S, L.flangeFaceZ],
    [L.rSeatOut, L.flangeFaceZ + 0.008 * S],
    [L.rSeatOut, L.seatFaceZ - 0.005 * S],
    [L.rSeatOut - 0.006 * S, L.seatFaceZ],
    [L.rBore + 0.010 * S, L.seatFaceZ],
    [L.rBore, L.seatFaceZ - 0.010 * S],
    [L.rBore, L.flangeBackZ]
  ], L.ringSeg, null, 36));
  const outerFlange = markNamedPart(makeMesh('porthole_outer_flange', flangeGeo, matBrass));
  outerFlange.rotation.x = Math.PI * 0.5;
  animGroup.add(outerFlange);
  flangeGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rBore + 0.012 * S, L.seatFaceZ - 0.006 * S],
    [L.rSeatOut - 0.022 * S, L.seatFaceZ - 0.006 * S],
    [L.rSeatOut - 0.022 * S, L.gasketFaceZ - 0.003 * S],
    [L.rSeatOut - 0.028 * S, L.gasketFaceZ],
    [L.rBore + 0.018 * S, L.gasketFaceZ],
    [L.rBore + 0.012 * S, L.gasketFaceZ - 0.003 * S],
    [L.rBore + 0.012 * S, L.seatFaceZ - 0.006 * S]
  ], L.ringSeg, null, 34);
  const rubberGasket = markNamedPart(makeMesh('porthole_rubber_gasket', gasketGeo, matGasket));
  rubberGasket.rotation.x = Math.PI * 0.5;
  animGroup.add(rubberGasket);
  gasketGeo.dispose();

  // 3. Perimeter Hex Mounting Bolts & Washers
  const washerGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.006 * S],
    [0.022 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12, null, 36);
  const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.019 * S, 0.014 * S],
    [0.014 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 6, null, 32));
  for (let i = 0; i < L.boltCount; i++) {
    const ang = (i + 0.5) * ((Math.PI * 2) / L.boltCount);
    const bx = Math.cos(ang) * L.rBoltRing;
    const by = Math.sin(ang) * L.rBoltRing;
    const washer = makeMesh(`porthole_washer_${i + 1}`, washerGeo, matBrassDark);
    washer.position.set(bx, by, L.flangeFaceZ - 0.002 * S);
    washer.rotation.x = Math.PI * 0.5;
    animGroup.add(washer);

    const bolt = makeMesh(`porthole_bolt_${i + 1}`, boltHeadGeo, matBrassBright);
    bolt.position.set(bx, by, L.flangeFaceZ + 0.005 * S);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.rotation.z = ang;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltHeadGeo.dispose();

  // 4. Heavy Brass Hinge Base & Turned Pin (-X Side)
  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.102 * S, 0.054 * S, 0.010 * S, 2, 2.5));
  const hingeBase = markNamedPart(makeMesh('porthole_hinge_base', hingeLugGeo, matBrassDark));
  hingeBase.position.set(-L.hingeX - 0.016 * S, 0, L.flangeFaceZ + 0.018 * S);
  animGroup.add(hingeBase);
  hingeLugGeo.dispose();

  const hingePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S],
    [0.016 * S, -0.066 * S],
    [0.020 * S, -0.056 * S],
    [0.013 * S, -0.050 * S],
    [0.013 * S, 0.050 * S],
    [0.020 * S, 0.056 * S],
    [0.016 * S, 0.066 * S],
    [0, 0.072 * S]
  ], 14, null, 34));
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', hingePinGeo, matBrassBright));
  hingePin.position.set(-L.hingeX, 0, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Top Crown Storm-Latch Eye & Bottom Maker's Brass Nameplate
  const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.5));
  const crownPlinth = makeMesh('porthole_crown_plinth', crownPlinthGeo, matBrassDark);
  crownPlinth.position.set(0, L.rFlange - 0.008 * S, L.flangeBackZ + 0.034 * S);
  animGroup.add(crownPlinth);
  crownPlinthGeo.dispose();

  const crownEyeGeo = new THREE.TorusGeometry(0.028 * S, 0.0085 * S, 8, 16);
  const crownEye = markNamedPart(makeMesh('porthole_crown_eye', crownEyeGeo, matBrassBright));
  crownEye.position.set(0, L.rFlange + 0.026 * S, L.flangeBackZ + 0.034 * S);
  animGroup.add(crownEye);
  crownEyeGeo.dispose();

  const plaquePts = [
    [-0.105 * S, 0.026 * S],
    [0.105 * S, 0.026 * S],
    [0.092 * S, -0.028 * S],
    [-0.092 * S, -0.028 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('porthole_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, -L.rFlange - 0.004 * S, L.flangeFaceZ - 0.012 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('porthole_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.165 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hinged Brass Sash Assembly (door_l_pivot -> porthole_sash_offset)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const sashOffset = makeOffsetGroup(doorLPivot, 'porthole_sash_offset', { rot: [0, -openAmount * 1.48, 0] });

  const sashFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSashIn, -0.010 * S],
    [L.rSashOut - 0.008 * S, -0.010 * S],
    [L.rSashOut, -0.002 * S],
    [L.rSashOut, L.sashDepth - 0.016 * S],
    [L.rSashOut - 0.016 * S, L.sashDepth],
    [L.rSashIn + 0.016 * S, L.sashDepth],
    [L.rSashIn, L.sashDepth - 0.014 * S],
    [L.rSashIn, -0.010 * S]
  ], L.ringSeg, null, 34));
  const sashFrame = markNamedPart(makeMesh('porthole_sash_frame', sashFrameGeo, matBrass));
  sashFrame.position.set(L.hingeX, 0, 0);
  sashFrame.rotation.x = Math.PI * 0.5;
  sashOffset.add(sashFrame);
  sashFrameGeo.dispose();

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.038 * S, 0.009 * S, 2, 2.5));
  const hingeArm = makeMesh('porthole_sash_hinge_arm', hingeArmGeo, matBrass);
  hingeArm.position.set(0.024 * S, 0, 0.012 * S);
  sashOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rGlass, 0.008 * S],
    [L.rGlass, 0.022 * S],
    [L.rGlass * 0.65, 0.027 * S],
    [0, 0.030 * S]
  ], L.ringSeg, null, 36);
  const glassPane = markNamedPart(makeMesh('porthole_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(L.hingeX, 0, 0);
  glassPane.rotation.x = Math.PI * 0.5;
  sashOffset.add(glassPane);
  glassGeo.dispose();

  const glazingBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSashIn - 0.008 * S, 0.024 * S],
    [L.rSashIn + 0.012 * S, 0.024 * S],
    [L.rSashIn + 0.012 * S, 0.038 * S],
    [L.rSashIn - 0.004 * S, 0.038 * S],
    [L.rSashIn - 0.008 * S, 0.024 * S]
  ], L.ringSeg, null, 36));
  const glazingBead = makeMesh('porthole_glazing_bead', glazingBeadGeo, matBrassBright);
  glazingBead.position.set(L.hingeX, 0, 0);
  glazingBead.rotation.x = Math.PI * 0.5;
  sashOffset.add(glazingBead);
  glazingBeadGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (let c = 0; c < 4; c++) {
    const cAng = (c + 0.5) * (Math.PI * 0.5);
    const clip = makeMesh(`porthole_glazing_clip_${c + 1}`, clipGeo, matBrassDark);
    clip.position.set(
      L.hingeX + Math.cos(cAng) * (L.rSashIn + 0.002 * S),
      Math.sin(cAng) * (L.rSashIn + 0.002 * S),
      0.038 * S
    );
    clip.rotation.z = cAng;
    sashOffset.add(clip);
  }
  clipGeo.dispose();

  // Catch ear on the +X side of the swinging sash (pairs with dog clamp)
  const catchEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const catchEar = markNamedPart(makeMesh('porthole_catch_ear', catchEarGeo, matBrass));
  catchEar.position.set(L.hingeX + L.rSashOut + 0.006 * S, 0, 0.022 * S);
  sashOffset.add(catchEar);
  catchEarGeo.dispose();

  if (L.hasProtectiveGrille) {
    const rGrilleSpan = L.rSashIn + 0.018 * S;
    const zGrilleBase = 0.034 * S;
    const zGrilleApex = 0.056 * S;
    const hBarGeo = makeTaperedTube(
      [
        [L.hingeX - rGrilleSpan, 0, zGrilleBase],
        [L.hingeX - rGrilleSpan * 0.45, 0, zGrilleApex],
        [L.hingeX + rGrilleSpan * 0.45, 0, zGrilleApex],
        [L.hingeX + rGrilleSpan, 0, zGrilleBase]
      ],
      0.0105 * S, 14, 8, { profile: 'round' }
    );
    const grilleBarH = markNamedPart(makeMesh('porthole_grille_bar_h', hBarGeo, matBrassBright));
    sashOffset.add(grilleBarH);
    hBarGeo.dispose();

    const vBarGeo = makeTaperedTube(
      [
        [L.hingeX, -rGrilleSpan, zGrilleBase],
        [L.hingeX, -rGrilleSpan * 0.45, zGrilleApex],
        [L.hingeX, rGrilleSpan * 0.45, zGrilleApex],
        [L.hingeX, rGrilleSpan, zGrilleBase]
      ],
      0.0105 * S, 14, 8, { profile: 'round' }
    );
    const grilleBarV = markNamedPart(makeMesh('porthole_grille_bar_v', vBarGeo, matBrassBright));
    sashOffset.add(grilleBarV);
    vBarGeo.dispose();

    const spiderRingGeo = new THREE.TorusGeometry(L.rSashIn * 0.44, 0.0085 * S, 8, 22);
    const spiderRing = makeMesh('porthole_grille_ring', spiderRingGeo, matBrass);
    spiderRing.position.set(L.hingeX, 0, zGrilleApex - 0.005 * S);
    sashOffset.add(spiderRing);
    spiderRingGeo.dispose();

    const rosetteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const rosette = markNamedPart(makeMesh('porthole_grille_rosette', rosetteGeo, matBrassBright));
    rosette.position.set(L.hingeX, 0, zGrilleApex + 0.004 * S);
    rosette.scale.set(1.0, 1.0, 0.55);
    sashOffset.add(rosette);
    rosetteGeo.dispose();
  }

  // 7. Articulated Maritime Dog-Clamp / T-Handle Latch (+X Side, swings clear when sash opens)
  const dogLugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.044 * S, 0.009 * S, 2, 2.5));
  const dogLugBase = makeMesh('porthole_dog_lug_base', dogLugBaseGeo, matBrassDark);
  dogLugBase.position.set(L.dogPivotX + 0.016 * S, 0, L.flangeFaceZ + 0.014 * S);
  animGroup.add(dogLugBase);
  dogLugBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.dogPivotX + 0.022 * S, 0, L.dogPivotZ], {
    role: 'latch_dog',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount > 0.02 ? 1.0 : 0.0
  }));
  const dogOffset = makeOffsetGroup(leverPivot, 'dog_latch_offset', { rot: [0, openAmount > 0.02 ? 1.15 : 0, 0] });

  const dogScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.046 * S],
    [0.022 * S, 0.050 * S],
    [0.022 * S, 0.068 * S],
    [0.012 * S, 0.074 * S],
    [0, 0.074 * S]
  ], 12, null, 34));
  const dogScrew = markNamedPart(makeMesh('porthole_dog_screw', dogScrewGeo, matBrassDark));
  dogScrew.rotation.x = Math.PI * 0.5;
  dogOffset.add(dogScrew);
  dogScrewGeo.dispose();

  const dogBarGeo = makeTaperedTube(
    [[0, -0.058 * S, 0.060 * S], [0, 0, 0.060 * S], [0, 0.058 * S, 0.060 * S]],
    [0.010 * S, 0.013 * S, 0.010 * S], 10, 8, { profile: 'round' }
  );
  const dogHandle = markNamedPart(makeMesh('porthole_dog_handle', dogBarGeo, matBrassBright));
  dogOffset.add(dogHandle);
  dogBarGeo.dispose();

  const dogKnobGeo = new THREE.SphereGeometry(0.0165 * S, 10, 8);
  for (const [kIdx, ky] of [[1, -0.062 * S], [2, 0.062 * S]]) {
    const knob = makeMesh(`porthole_dog_knob_${kIdx}`, dogKnobGeo, matBrassBright);
    knob.position.set(0, ky, 0.060 * S);
    dogOffset.add(knob);
  }
  dogKnobGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, 0.064 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rFlange + 0.048 * S, L.flangeBackZ + 0.034 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', sashOffset, [L.hingeX, 0, L.sashDepth + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_porthole_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sashOffset, {
    name: 'col_porthole_sash',
    type: 'box',
    parentNode: sashOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}