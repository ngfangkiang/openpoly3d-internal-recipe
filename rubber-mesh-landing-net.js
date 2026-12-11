// Asset: rubber_mesh_landing_net | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan folding landing net with 3D diamond-lattice rubber mesh, cork/wood grip & magnetic lanyard.
// Zeroed hinge_mechanism pivots (hoop_pivot, lever_pivot) with bottom-only dock contact & night markers.

export const meta = {
  id: 'rubber_mesh_landing_net',
  name: 'Rubber Mesh Landing Net',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_tool', 'catch_container', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'landing_net', 'rubber_mesh', 'outdoor', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rubber mesh basket for caught fish or bobber pickups',
    top_stack: 'Top center of the landing net hoop opening',
    grip: 'Ergonomic handle grip center for handheld equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'trout_walnut',
      options: ['trout_walnut', 'river_sage', 'sunset_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopLength: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasMagneticLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Trout Walnut Net',
      values: { colorway: 'trout_walnut', accentColor: '', hoopLength: 0.54, hasMagneticLanyard: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stream Net',
      values: { colorway: 'river_sage', accentColor: '', hoopLength: 0.44, hasMagneticLanyard: false, foldAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Salmon Net',
      values: { colorway: 'sunset_coral', accentColor: '', hoopLength: 0.64, hasMagneticLanyard: true, foldAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pier Net',
      values: { colorway: 'river_sage', accentColor: '#00E5FF', hoopLength: 0.56, hasMagneticLanyard: true, foldAmount: 0.15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Travel Net',
      values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', hoopLength: 0.50, hasMagneticLanyard: false, foldAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cozy_wooden_tackle_box',
    'bamboo_bobber_fishing_rod',
    'galvanized_bait_bucket',
    'dockside_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['trout_walnut', 'river_sage', 'sunset_coral'], 'trout_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopLength = clamp(options.hoopLength, 0.44, 0.64, 0.54);
  const hasMagneticLanyard = options.hasMagneticLanyard !== undefined ? Boolean(options.hasMagneticLanyard) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopLength, hasMagneticLanyard, foldAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    trout_walnut: {
      wood: '#8C5B34', hoop: '#A8B5C2', yoke: '#38404A', hardware: '#D4A24C',
      rubber: '#2B3038', wrap: '#4E3422', lever: '#C93B4B', cord: '#3B6E52', glow: '#FF9E2C'
    },
    river_sage: {
      wood: '#B89262', hoop: '#4C8470', yoke: '#2F3840', hardware: '#C4CCD4',
      rubber: '#29484E', wrap: '#3E4A44', lever: '#E07A38', cord: '#2F6FD6', glow: '#00E5FF'
    },
    sunset_coral: {
      wood: '#6E4229', hoop: '#C85A44', yoke: '#3A3438', hardware: '#E2B252',
      rubber: '#2A3140', wrap: '#4A2C24', lever: '#F2B83B', cord: '#C94A38', glow: '#FF7B42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.trout_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hoopLen = hoopLength * S;
  const hoopW = hoopLen * 0.76;
  const bagDepth = 0.24 * S;
  const handleLen = 0.48 * S;
  const yYoke = bagDepth + 0.008 * S;
  const rButt = 0.028 * S;
  const handlePitch = Math.atan2(yYoke - rButt, handleLen);

  const L = strictLayout({
    S,
    hoopLen,
    hoopW,
    bagDepth,
    handleLen,
    yYoke,
    yokeZ: 0.0,
    hingeZ: 0.036 * S,
    rHoop: 0.0115 * S,
    rShaft: 0.0155 * S,
    rGrip: 0.0245 * S,
    rButt,
    rStrand: 0.0046 * S,
    rCord: 0.0065 * S,
    handlePitch,
    hasMagneticLanyard
  });

  const matWood = makeMat('mat_net_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'cork', weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_net_hoop', 'primary_surface', {
    color: pal.hoop, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matYoke = makeMat('mat_net_yoke', 'metal_hardware', {
    color: pal.yoke, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_net_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWrap = makeMat('mat_net_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matLever = makeMat('mat_net_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.42, metalness: 0.08
  });
  const matCord = makeMat('mat_net_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.trout_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_wood) matByName.mat_net_wood.color.set(p.wood);
    if (matByName.mat_net_hoop) matByName.mat_net_hoop.color.set(p.hoop);
    if (matByName.mat_net_yoke) matByName.mat_net_yoke.color.set(p.yoke);
    if (matByName.mat_net_hardware) matByName.mat_net_hardware.color.set(p.hardware);
    if (matByName.mat_net_rubber) matByName.mat_net_rubber.color.set(p.rubber);
    if (matByName.mat_net_wrap) matByName.mat_net_wrap.color.set(p.wrap);
    if (matByName.mat_net_lever) matByName.mat_net_lever.color.set(p.lever);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(gHex);
      setDayEmissive(matByName.mat_net_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_net_glow, gHex, 1.35);
    }
  });

  // --- 1. Machined Yoke Block & Release Lever ---
  const yokePts = [
    [-0.022 * S, -0.052 * S],
    [0.022 * S, -0.052 * S],
    [0.044 * S, 0.012 * S],
    [0.048 * S, 0.054 * S],
    [-0.048 * S, 0.054 * S],
    [-0.044 * S, 0.012 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(yokePts, 0.040 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }),
    0.14
  );
  const yokeMesh = markNamedPart(makeMesh('net_yoke_block', yokeGeo, matYoke));
  yokeMesh.position.set(0, L.yYoke, L.yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.106 * S, 8);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axleMesh = makeMesh('net_yoke_axle', axleGeo, matHardware);
  axleMesh.position.set(0, L.yYoke, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const boltCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.010 * S, 6);
  boltCapGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`net_axle_bolt_${sx > 0 ? 'l' : 'r'}`, boltCapGeo, matHardware);
    cap.position.set(sx * 0.054 * S, L.yYoke, L.hingeZ);
    animGroup.add(cap);
  }
  boltCapGeo.dispose();

  const badgeMat = makeCanvasDecal('mat_net_yoke_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY CAST', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('RUBBER NET', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('net_yoke_badge', yokeMesh, badgeMat, [0.052 * S, 0.032 * S], {
    face: '+y',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yYoke + 0.022 * S, -0.026 * S], {
    role: 'lever_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: foldAmount > 0.05 ? 0.75 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_latch_offset', { rot: [foldAmount > 0.05 ? -0.42 : 0, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.048 * S, 0.005 * S, 2, 2.4));
  const leverMesh = makeMesh('net_release_lever', leverGeo, matLever);
  leverMesh.position.set(0, 0.008 * S, 0.018 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverRidgeGeo = makeRoundedBox(0.026 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (let ri = 0; ri < 3; ri++) {
    const ridge = makeMesh(`net_lever_ridge_${ri + 1}`, leverRidgeGeo, matHardware);
    ridge.position.set(0, 0.017 * S, (0.008 + ri * 0.010) * S);
    leverOffset.add(ridge);
  }
  leverRidgeGeo.dispose();

  // --- 2. Ergonomic Handle Assembly (angled down to rest butt-cap cleanly on y = 0) ---
  const handleGroup = markNamedPart(makeGroup('net_handle_group'));
  handleGroup.position.set(0, L.yYoke, L.yokeZ);
  handleGroup.rotation.set(-L.handlePitch, 0, 0);
  animGroup.add(handleGroup);

  const shaftProfile = [
    [0, 0.0],
    [L.rShaft * 1.15, 0.0],
    [L.rShaft * 1.15, 0.042 * S],
    [L.rShaft * 1.38, 0.048 * S],
    [L.rShaft * 1.38, 0.072 * S],
    [L.rShaft, 0.078 * S],
    [L.rShaft, 0.165 * S],
    [0, 0.165 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 16);
  shaftGeo.rotateX(-Math.PI * 0.5);
  const shaftMesh = markNamedPart(makeMesh('net_upper_shaft', shaftGeo, matHoop));
  handleGroup.add(shaftMesh);
  shaftGeo.dispose();

  const gripProfile = [
    [0, 0.152 * S],
    [L.rShaft * 1.12, 0.152 * S],
    [L.rGrip * 0.94, 0.172 * S],
    [L.rGrip * 1.06, 0.245 * S],
    [L.rGrip * 0.90, 0.315 * S],
    [L.rGrip * 1.04, 0.388 * S],
    [L.rGrip * 0.96, 0.422 * S],
    [0, 0.422 * S]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 18);
  gripGeo.rotateX(-Math.PI * 0.5);
  const gripMesh = markNamedPart(makeMesh('net_cork_grip', gripGeo, matWood));
  handleGroup.add(gripMesh);
  gripGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - 0.185 * S) / (0.215 * S);
      return L.rGrip * (0.96 + 0.08 * Math.sin(t * Math.PI));
    },
    0.185 * S, 0.400 * S,
    { turns: 4.5, samples: 44, thickness: 0.0045 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
  );
  wrapGeo.rotateX(-Math.PI * 0.5);
  const wrapMesh = makeMesh('net_grip_wrap', wrapGeo, matWrap);
  handleGroup.add(wrapMesh);
  wrapGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rGrip * 0.98, 0.0055 * S, 8, 16);
  for (const [ti, tz] of [[1, -0.165 * S], [2, -0.418 * S]]) {
    const ring = makeMesh(`net_grip_trim_${ti}`, trimRingGeo, matHardware);
    ring.position.set(0, 0, tz);
    handleGroup.add(ring);
  }
  trimRingGeo.dispose();

  const buttProfile = [
    [0, 0.416 * S],
    [L.rGrip * 0.98, 0.416 * S],
    [L.rButt, 0.438 * S],
    [L.rButt * 0.96, 0.472 * S],
    [L.rButt * 0.72, L.handleLen],
    [0, L.handleLen]
  ];
  const buttGeo = makeLatheProfile(buttProfile, 16);
  buttGeo.rotateX(-Math.PI * 0.5);
  const buttMesh = markNamedPart(makeMesh('net_rubber_buttcap', buttGeo, matRubber));
  handleGroup.add(buttMesh);
  buttGeo.dispose();

  const buttGlowRingGeo = new THREE.TorusGeometry(L.rButt * 0.88, 0.0038 * S, 6, 16);
  const buttGlowRing = makeMesh('net_butt_glow_ring', buttGlowRingGeo, matGlow, false);
  buttGlowRing.position.set(0, 0, -0.448 * S);
  handleGroup.add(buttGlowRing);
  buttGlowRingGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
  eyeRingGeo.rotateY(Math.PI * 0.5);
  const eyeRing = makeMesh('net_butt_eyelet', eyeRingGeo, matHardware);
  eyeRing.position.set(0, 0, -(L.handleLen + 0.010 * S));
  handleGroup.add(eyeRing);
  eyeRingGeo.dispose();

  // --- 3. Folding Teardrop Hoop & 3D Diamond-Lattice Rubber Mesh Basket ---
  const hoopPivot = markNamedPart(mountPivotAtLocal('hoop_pivot', animGroup, [0, L.yYoke, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-150, 0] },
    defaultOpenRatio: foldAmount
  }));
  const hoopOffset = makeOffsetGroup(hoopPivot, 'hoop_fold_offset', { rot: [-foldAmount * 2.25, 0, 0] });

  const evalHoopXZ = (angleRad, radialScale = 1.0) => {
    const u = 0.5 * (1.0 + Math.cos(angleRad));
    const zBase = u * L.hoopLen;
    const widthEnv = 0.56 + 0.44 * Math.sin(Math.min(1.0, u * 1.15) * Math.PI * 0.78);
    const xBase = Math.sin(angleRad) * (L.hoopW * 0.5) * widthEnv;
    const zCenter = L.hoopLen * 0.52;
    return [
      xBase * radialScale,
      zCenter + (zBase - zCenter) * radialScale
    ];
  };

  const hoopPts = [[-0.024 * S, 0, -0.018 * S]];
  const hoopSamples = 32;
  for (let i = 0; i <= hoopSamples; i++) {
    const a = -0.92 * Math.PI + (i / hoopSamples) * (1.84 * Math.PI);
    const [hx, hz] = evalHoopXZ(a, 1.0);
    hoopPts.push([hx, 0, hz]);
  }
  hoopPts.push([0.024 * S, 0, -0.018 * S]);

  const hoopGeo = makeTaperedTube(hoopPts, L.rHoop, {
    tubularSeg: 40, radialSeg: 10, profile: 'd_trim', aspect: 1.32, normalHint: [0, 1, 0], capEnds: true
  });
  const hoopMesh = markNamedPart(makeMesh('net_hoop_frame', hoopGeo, matHoop));
  hoopOffset.add(hoopMesh);
  hoopGeo.dispose();

  // Front rubber nose scuff-guard
  const bumperPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = -0.22 * Math.PI + (i / 10) * (0.44 * Math.PI);
    const [bx, bz] = evalHoopXZ(a, 1.0);
    bumperPts.push([bx, 0, bz]);
  }
  const bumperGeo = makeTaperedTube(bumperPts, L.rHoop * 1.38, {
    tubularSeg: 12, radialSeg: 8, profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
  });
  const bumperMesh = markNamedPart(makeMesh('net_nose_bumper', bumperGeo, matRubber));
  hoopOffset.add(bumperMesh);
  bumperGeo.dispose();

  // Twin yoke-arm brass ferrule collars + localized night-marker bands
  const sleeveGeo = new THREE.CylinderGeometry(L.rHoop * 1.38, L.rHoop * 1.48, 0.036 * S, 10);
  sleeveGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sleeve = makeMesh(`net_hoop_collar_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matHardware);
    sleeve.position.set(sx * 0.028 * S, 0, 0.016 * S);
    sleeve.rotation.y = sx * 0.24;
    hoopOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  const markerBandGeo = new THREE.TorusGeometry(L.rHoop * 1.22, 0.0042 * S, 6, 12);
  for (const [mi, ang] of [[1, -0.34 * Math.PI], [2, 0.34 * Math.PI]]) {
    const [mx, mz] = evalHoopXZ(ang, 1.0);
    const [nx, nz] = evalHoopXZ(ang + 0.04, 1.0);
    const band = makeMesh(`net_night_marker_${mi}`, markerBandGeo, matGlow, false);
    band.position.set(mx, 0, mz);
    band.rotation.y = Math.atan2(nx - mx, nz - mz);
    hoopOffset.add(band);
  }
  markerBandGeo.dispose();

  // 3D Rubber Mesh Basket: 3 horizontal lattice tiers + 12 crisscrossing diagonal strands + bottom floor + 12 rim grommets
  const meshGroup = markNamedPart(makeGroup('net_rubber_mesh_basket'));
  hoopOffset.add(meshGroup);

  const tierSpecs = [
    { fracY: 0.32, rScale: 0.90 },
    { fracY: 0.66, rScale: 0.74 },
    { fracY: 0.96, rScale: 0.48 }
  ];

  for (let ti = 0; ti < tierSpecs.length; ti++) {
    const { fracY, rScale } = tierSpecs[ti];
    const tierPts = [];
    const segs = 24;
    for (let j = 0; j < segs; j++) {
      const a = -Math.PI + (j / segs) * Math.PI * 2;
      const [tx, tz] = evalHoopXZ(a, rScale);
      const sag = Math.sin((j / segs) * Math.PI * 6) * 0.004 * S;
      tierPts.push([tx, -L.bagDepth * fracY + sag, tz]);
    }
    const tierGeo = makeTaperedTube(tierPts, L.rStrand * (ti === 2 ? 1.25 : 1.0), {
      tubularSeg: 24, radialSeg: 6, closed: true
    });
    meshGroup.add(makeMesh(`net_mesh_tier_${ti + 1}`, tierGeo, matRubber));
    tierGeo.dispose();
  }

  // 12 crisscrossing helical strands (6 CW + 6 CCW) forming true 3D diamond rubber mesh
  const strandCount = 6;
  const twistRad = 0.42;
  for (const dir of [-1, 1]) {
    for (let si = 0; si < strandCount; si++) {
      const baseAng = -0.82 * Math.PI + (si / (strandCount - 1)) * (1.64 * Math.PI);
      const strandPts = [];
      const steps = 6;
      for (let k = 0; k <= steps; k++) {
        const f = k / steps;
        const ang = baseAng + dir * f * twistRad;
        const rScale = 1.0 - 0.52 * Math.pow(f, 1.35);
        const [px, pz] = evalHoopXZ(ang, rScale);
        const py = -L.bagDepth * Math.sin(f * Math.PI * 0.5) * 0.98;
        strandPts.push([px, py, pz]);
      }
      const strandGeo = makeTaperedTube(strandPts, L.rStrand, {
        tubularSeg: 10, radialSeg: 5, capEnds: true
      });
      meshGroup.add(makeMesh(`net_mesh_strand_${dir > 0 ? 'cw' : 'ccw'}_${si + 1}`, strandGeo, matRubber));
      strandGeo.dispose();
    }
  }

  // Bottom oval floor cross-ribs so the rubber basket bottom is woven and solid
  const zFloorCenter = L.hoopLen * 0.52;
  const floorHalfW = L.hoopW * 0.22;
  const floorHalfL = L.hoopLen * 0.22;
  const yFloor = -L.bagDepth * 0.985;
  const floorRibDefs = [
    [[-floorHalfW, yFloor, zFloorCenter - floorHalfL * 0.45], [0, yFloor - 0.005 * S, zFloorCenter - floorHalfL * 0.45], [floorHalfW, yFloor, zFloorCenter - floorHalfL * 0.45]],
    [[-floorHalfW, yFloor, zFloorCenter + floorHalfL * 0.45], [0, yFloor - 0.005 * S, zFloorCenter + floorHalfL * 0.45], [floorHalfW, yFloor, zFloorCenter + floorHalfL * 0.45]],
    [[-floorHalfW * 0.45, yFloor, zFloorCenter - floorHalfL], [-floorHalfW * 0.45, yFloor - 0.005 * S, zFloorCenter], [-floorHalfW * 0.45, yFloor, zFloorCenter + floorHalfL]],
    [[floorHalfW * 0.45, yFloor, zFloorCenter - floorHalfL], [floorHalfW * 0.45, yFloor - 0.005 * S, zFloorCenter], [floorHalfW * 0.45, yFloor, zFloorCenter + floorHalfL]]
  ];
  for (let fi = 0; fi < floorRibDefs.length; fi++) {
    const fGeo = makeTaperedTube(floorRibDefs[fi], L.rStrand * 1.05, { tubularSeg: 6, radialSeg: 5, capEnds: true });
    meshGroup.add(makeMesh(`net_mesh_floor_rib_${fi + 1}`, fGeo, matRubber));
    fGeo.dispose();
  }

  // 12 rubber binding grommets looping mesh onto the aluminum hoop
  const grommetGeo = new THREE.TorusGeometry(L.rHoop * 1.18, 0.0038 * S, 6, 8);
  for (let gi = 0; gi < 12; gi++) {
    const a = -0.84 * Math.PI + (gi / 11) * (1.68 * Math.PI);
    const [gx, gz] = evalHoopXZ(a, 1.0);
    const [nx, nz] = evalHoopXZ(a + 0.05, 1.0);
    const grom = makeMesh(`net_rim_grommet_${gi + 1}`, grommetGeo, matRubber);
    grom.position.set(gx, -0.002 * S, gz);
    grom.rotation.y = Math.atan2(nx - gx, nz - gz);
    meshGroup.add(grom);
  }
  grommetGeo.dispose();

  // --- 4. Optional Structure Knob: Magnetic Quick-Release Clasp, Coiled Bungee & Carabiner ---
  if (L.hasMagneticLanyard) {
    const lanyardGroup = markNamedPart(makeGroup('net_magnetic_lanyard'));
    animGroup.add(lanyardGroup);

    const buttWorldZ = -(L.handleLen + 0.012 * S) * Math.cos(L.handlePitch);
    const buttWorldY = Math.max(0.022 * S, L.yYoke - (L.handleLen + 0.012 * S) * Math.sin(L.handlePitch));

    const magProfile = [
      [0, 0],
      [0.013 * S, 0],
      [0.015 * S, 0.008 * S],
      [0.015 * S, 0.022 * S],
      [0.012 * S, 0.026 * S],
      [0.015 * S, 0.030 * S],
      [0.015 * S, 0.046 * S],
      [0.012 * S, 0.054 * S],
      [0, 0.054 * S]
    ];
    const magGeo = makeLatheProfile(magProfile, 14);
    magGeo.rotateX(-Math.PI * 0.5);
    const magClasp = markNamedPart(makeMesh('net_magnetic_clasp', magGeo, matHardware));
    magClasp.position.set(0.014 * S, buttWorldY, buttWorldZ - 0.008 * S);
    magClasp.rotation.y = -0.35;
    lanyardGroup.add(magClasp);
    magGeo.dispose();

    const magGlowRing = makeMesh('net_mag_glow_band', new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 6, 12), matGlow, false);
    magGlowRing.position.set(0.023 * S, buttWorldY, buttWorldZ - 0.032 * S);
    magGlowRing.rotation.y = -0.35;
    lanyardGroup.add(magGlowRing);

    // Coiled bungee resting cleanly along the dock floor (y >= 0.012 * S)
    const coilPts = [];
    const coilSamples = 36;
    for (let ci = 0; ci <= coilSamples; ci++) {
      const t = ci / coilSamples;
      const theta = t * Math.PI * 7.0;
      const cx = (0.032 + t * 0.145) * S + Math.cos(theta) * 0.016 * S;
      const cz = buttWorldZ - 0.055 * S - Math.sin(t * Math.PI) * 0.055 * S + Math.sin(theta) * 0.010 * S;
      const cy = Math.max(0.012 * S, (1.0 - t) * buttWorldY * 0.45 + 0.014 * S + Math.sin(theta) * 0.004 * S);
      coilPts.push([cx, cy, cz]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rCord, { tubularSeg: 36, radialSeg: 6, capEnds: true });
    const coilMesh = markNamedPart(makeMesh('net_bungee_coil', coilGeo, matCord));
    lanyardGroup.add(coilMesh);
    coilGeo.dispose();

    // Sculpted D-carabiner resting flat on dock floor at the end of the coil
    const endPt = coilPts[coilPts.length - 1];
    const caraPts = [
      [0, 0, 0], [0.022 * S, 0, -0.004 * S], [0.048 * S, 0, -0.014 * S],
      [0.056 * S, 0, 0.004 * S], [0.042 * S, 0, 0.024 * S], [0.014 * S, 0, 0.020 * S]
    ];
    const caraGeo = makeTaperedTube(caraPts, 0.0052 * S, { tubularSeg: 18, radialSeg: 6, closed: true });
    const caraMesh = markNamedPart(makeMesh('net_carabiner_clip', caraGeo, matLever));
    caraMesh.position.set(endPt[0] - 0.004 * S, 0.008 * S, endPt[2]);
    lanyardGroup.add(caraMesh);
    caraGeo.dispose();
  }

  // --- 5. Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('interior_socket', hoopOffset, [0, -L.bagDepth * 0.55, L.hoopLen * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', hoopOffset, [0, 0.018 * S, L.hoopLen * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip', handleGroup, [0, 0, -0.28 * S], [-Math.PI * 0.5, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_net_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoopOffset, {
    name: 'col_net_hoop',
    type: 'box',
    parentNode: hoopOffset,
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