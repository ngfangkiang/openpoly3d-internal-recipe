// Asset: giant_pearl_oyster | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Sculpted hollow fluted bivalve oyster with articulated lid_pivot, luminous giant pearl core_pivot, and reef coral cluster.

export const meta = {
  id: 'giant_pearl_oyster',
  name: 'Giant Pearl Oyster',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'harvestable_resource', 'customizable_colorway'],
  sceneTags: ['oyster', 'pearl', 'underwater', 'reef', 'shell', 'treasure', 'harvest', 'bioluminescent'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower nacre cavity for pearl pickups or bioluminescent VFX',
    top_stack: 'Crown of upper hinged valve for barnacles, starfish, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_violet',
      options: ['abyssal_violet', 'coral_lagoon', 'gilded_nacre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasCoralCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Abyssal Giant Pearl Oyster',
      values: { colorway: 'abyssal_violet', accentColor: '', shellSpan: 1.05, hasCoralCluster: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Reef Shell',
      values: { colorway: 'coral_lagoon', accentColor: '', shellSpan: 0.80, hasCoralCluster: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Monarch Nacre Oyster',
      values: { colorway: 'gilded_nacre', accentColor: '', shellSpan: 1.35, hasCoralCluster: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyss Pearl',
      values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', shellSpan: 1.10, hasCoralCluster: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Tidepool Oyster',
      values: { colorway: 'coral_lagoon', accentColor: '#FF9E2C', shellSpan: 1.25, hasCoralCluster: false, openAmount: 0.40, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'glowing_coral_cluster',
    'sunken_barnacle_chest',
    'sea_kelp_harvest_node',
    'starfish_tidepool_rock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_violet', 'coral_lagoon', 'gilded_nacre'], 'abyssal_violet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellSpan = clamp(options.shellSpan, 0.80, 1.35, 1.05);
  const hasCoralCluster = options.hasCoralCluster !== undefined ? Boolean(options.hasCoralCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellSpan, hasCoralCluster, openAmount, nightMode, scale: scaleVal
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
    abyssal_violet: {
      shell: '#5A4D78',
      nacre: '#E8DCF5',
      mantle: '#8C3B7E',
      pearl: '#FFF6F0',
      glow: '#7CE8FF',
      rock: '#535C6B',
      coral: '#E86A78',
      kelp: '#2E7D67',
      brass: '#D4A24C'
    },
    coral_lagoon: {
      shell: '#7E8E9E',
      nacre: '#F5EFE6',
      mantle: '#2D8A8A',
      pearl: '#FFF8EC',
      glow: '#FFE082',
      rock: '#6A717D',
      coral: '#F07855',
      kelp: '#3B8C5A',
      brass: '#C99846'
    },
    gilded_nacre: {
      shell: '#6B5648',
      nacre: '#F7E7CE',
      mantle: '#B84B5B',
      pearl: '#FFFDF5',
      glow: '#FFBF47',
      rock: '#5C5852',
      coral: '#D95D6F',
      kelp: '#3D7856',
      brass: '#E2B44B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shellW = shellSpan * S;
  const shellHalfW = shellW * 0.5;
  const shellD = 0.86 * S;
  const reefH = 0.11 * S;
  const lowerDepth = 0.22 * S;
  const upperDepth = 0.26 * S;
  const hingeY = reefH + lowerDepth;
  const hingeZ = -shellD * 0.48;
  const shellCenterZ = hingeZ + shellD * 0.50;
  const cavityFloorY = hingeY - lowerDepth * 0.68;
  const rPearl = 0.135 * S;
  const pearlY = cavityFloorY + rPearl * 0.88;
  const pearlZ = hingeZ + shellD * 0.44;
  const rSeed = 0.036 * S;
  const rRib = 0.028 * S;
  const rBarnacle = 0.034 * S;
  const rCoral = 0.026 * S;

  const L = strictLayout({
    S, shellW, shellHalfW, shellD, reefH, lowerDepth, upperDepth,
    hingeY, hingeZ, shellCenterZ, cavityFloorY,
    rPearl, pearlY, pearlZ, rSeed, rRib, rBarnacle, rCoral
  });

  const matShellOuter = makeMat('mat_oyster_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'cool'
  });
  const matNacreInner = makeMat('mat_oyster_nacre', 'secondary_trim', {
    color: pal.nacre,
    roughness: 0.26,
    metalness: 0.34,
    hdrMetalness: 0.52,
    clearcoat: 0.68,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'satin',
    aoMode: 'warm'
  });
  const matMantle = makeMat('mat_oyster_mantle', 'organic_skin', {
    color: pal.mantle,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matPearl = makeMat('mat_giant_pearl', 'emissive_core', {
    color: pal.pearl,
    roughness: 0.10,
    metalness: 0.18,
    hdrMetalness: 0.35,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matCoral = makeMat('mat_reef_coral', 'cloth_accent', {
    color: pal.coral,
    roughness: 0.64,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matKelp = makeMat('mat_reef_kelp', 'organic_skin', {
    color: pal.kelp,
    roughness: 0.54,
    metalness: 0.02,
    aoMode: 'cool'
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: '#D8D0C0',
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matRelicBrass = makeMat('mat_relic_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oyster_shell) matByName.mat_oyster_shell.color.set(p.shell);
    if (matByName.mat_oyster_nacre) matByName.mat_oyster_nacre.color.set(p.nacre);
    if (matByName.mat_oyster_mantle) matByName.mat_oyster_mantle.color.set(p.mantle);
    if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
    if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
    if (matByName.mat_giant_pearl) {
      matByName.mat_giant_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_giant_pearl, gHex, 0.22);
      setNightEmissive(matByName.mat_giant_pearl, gHex, 1.30);
    }
  });

  const makeHollowValveProfile = (invertY, wallRatio) => {
    const pts = [];
    const segs = 10;
    const sgn = invertY ? -1 : 1;
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI + (i / segs) * Math.PI;
      const x = Math.cos(a);
      const y = sgn * Math.sin(a);
      pts.push([x, y]);
    }
    const innerR = 1.0 - wallRatio;
    for (let i = segs; i >= 0; i--) {
      const a = Math.PI + (i / segs) * Math.PI;
      const x = Math.cos(a) * innerR;
      const y = sgn * (Math.sin(a) * innerR + wallRatio * 0.22);
      pts.push([x, y]);
    }
    return pts;
  };

  // --- 1. Seabed Reef Rock Plinth (Grounded at y = 0) ---
  const reefBaseGeo = makeLatheProfile(
    [
      [0, 0],
      [L.shellHalfW * 0.88, 0],
      [L.shellHalfW * 0.94, L.reefH * 0.35],
      [L.shellHalfW * 0.80, L.reefH * 0.88],
      [L.shellHalfW * 0.56, L.reefH * 1.18],
      [0, L.reefH * 1.24]
    ],
    lodSeg(16, 10),
    [1.0, 1.0, 0.84],
    42
  );
  const reefBase = markNamedPart(makeMesh('oyster_reef_plinth', reefBaseGeo, matRock));
  reefBase.position.set(0, 0, L.shellCenterZ - 0.04 * S);
  animGroup.add(reefBase);
  reefBaseGeo.dispose();

  const stoneOffsets = [
    [-L.shellHalfW * 0.72, 0.055 * S, L.shellCenterZ + 0.14 * S, 0.13 * S, 1.2, 0.55, 1.0, 11],
    [L.shellHalfW * 0.74, 0.060 * S, L.shellCenterZ - 0.08 * S, 0.14 * S, 1.15, 0.60, 0.95, 23],
    [-L.shellHalfW * 0.42, 0.048 * S, L.hingeZ + 0.06 * S, 0.12 * S, 1.3, 0.50, 0.90, 37],
    [L.shellHalfW * 0.36, 0.046 * S, L.shellCenterZ + 0.32 * S, 0.10 * S, 1.1, 0.48, 0.88, 51]
  ];
  for (const [idx, [sx, sy, sz, sr, scx, scy, scz, sd]] of stoneOffsets.entries()) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: scx, scaleY: scy, scaleZ: scz, seed: sd
    })));
    const st = makeMesh(`reef_boulder_${idx + 1}`, sGeo, matRock);
    st.position.set(sx, sy, sz);
    st.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(st);
    sGeo.dispose();
  }

  // --- 2. Lower Oyster Valve (Hollow Fluted Fan Shell) ---
  const lowerProfile = makeHollowValveProfile(false, 0.24);
  const lowerPath = [
    [0, L.hingeY, L.hingeZ],
    [0, L.hingeY - 0.01 * S, L.hingeZ + L.shellD * 0.24],
    [0, L.hingeY - 0.015 * S, L.hingeZ + L.shellD * 0.56],
    [0, L.hingeY - 0.008 * S, L.hingeZ + L.shellD * 0.84],
    [0, L.hingeY + 0.006 * S, L.hingeZ + L.shellD]
  ];
  const lowerStations = [
    { t: 0.00, profile: lowerProfile, scaleX: L.shellHalfW * 0.28, scaleY: L.lowerDepth * 0.38 },
    { t: 0.24, profile: lowerProfile, scaleX: L.shellHalfW * 0.68, scaleY: L.lowerDepth * 0.86 },
    { t: 0.56, profile: lowerProfile, scaleX: L.shellHalfW * 0.98, scaleY: L.lowerDepth * 1.00 },
    { t: 0.84, profile: lowerProfile, scaleX: L.shellHalfW * 0.96, scaleY: L.lowerDepth * 0.72 },
    { t: 1.00, profile: lowerProfile, scaleX: L.shellHalfW * 0.74, scaleY: L.lowerDepth * 0.22 }
  ];
  const lowerShellGeo = makeLoftSurface(lowerPath, lowerStations, {
    tubularSeg: lodSeg(18, 10),
    radialSeg: lowerProfile.length,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const lowerShellMesh = markNamedPart(makeMesh('oyster_lower_shell', lowerShellGeo, matShellOuter));
  animGroup.add(lowerShellMesh);
  lowerShellGeo.dispose();

  // Inner Satin Nacre Bed Lining
  const nacreBedGeo = makeLatheProfile(
    [
      [0, 0],
      [L.shellHalfW * 0.78, 0.025 * S],
      [L.shellHalfW * 0.72, 0.055 * S],
      [L.shellHalfW * 0.42, 0.018 * S],
      [0, 0.012 * S]
    ],
    lodSeg(20, 12),
    [1.0, 1.0, 0.86],
    28
  );
  const nacreBed = markNamedPart(makeMesh('oyster_lower_nacre_bed', nacreBedGeo, matNacreInner));
  nacreBed.position.set(0, L.cavityFloorY + 0.014 * S, L.pearlZ + 0.03 * S);
  animGroup.add(nacreBed);
  nacreBedGeo.dispose();

  // Iridescent Nacre Whorl Decal (Circle Clipped)
  const matNacreDecal = makeCanvasDecal('mat_nacre_whorl_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.04, cx, cy, w * 0.48);
    grad.addColorStop(0.0, 'rgba(255, 248, 240, 0.92)');
    grad.addColorStop(0.45, 'rgba(218, 198, 245, 0.72)');
    grad.addColorStop(0.78, 'rgba(130, 224, 238, 0.55)');
    grad.addColorStop(1.0, 'rgba(255, 232, 210, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx2d.lineWidth = 4;
    for (const rFrac of [0.18, 0.30, 0.41]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * rFrac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.28 });
  mountSurfaceDecal('oyster_nacre_whorl', nacreBed, matNacreDecal, [L.shellHalfW * 0.78, L.shellHalfW * 0.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Lower Scalloped Fleshy Mantle Lip
  const mantlePtsL = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    const ang = -Math.PI * 0.44 + u * Math.PI * 0.88;
    const wave = Math.sin(u * Math.PI * 6) * 0.016 * S;
    const mx = Math.sin(ang) * (L.shellHalfW * 0.82);
    const mz = L.hingeZ + L.shellD * 0.36 + Math.cos(ang) * (L.shellD * 0.56) + wave * 0.5;
    const my = L.hingeY - 0.022 * S + Math.cos(u * Math.PI * 6) * 0.008 * S;
    mantlePtsL.push([mx, my, mz]);
  }
  const mantleLowerGeo = makeTaperedTube(mantlePtsL, 0.028 * S, lodSeg(20, 12), 8, {
    profile: 'ribbon',
    aspect: 1.55,
    normalHint: [0, 1, 0]
  });
  const mantleLower = markNamedPart(makeMesh('oyster_mantle_lower', mantleLowerGeo, matMantle));
  animGroup.add(mantleLower);
  mantleLowerGeo.dispose();

  // Lower Exterior Radial Fluted Ribs (7 Fan Ribs + Scallop Lobes)
  const ribAngles = [-0.62, -0.42, -0.21, 0.0, 0.21, 0.42, 0.62];
  for (const [idx, ang] of ribAngles.entries()) {
    const fanX = Math.sin(ang);
    const fanZ = Math.cos(ang);
    const spanDist = L.shellD * (0.96 - Math.abs(ang) * 0.16);
    const ribPts = [
      [fanX * L.shellHalfW * 0.14, L.hingeY - 0.03 * S, L.hingeZ + 0.02 * S],
      [fanX * L.shellHalfW * 0.52, L.hingeY - L.lowerDepth * 0.72, L.hingeZ + spanDist * 0.36],
      [fanX * L.shellHalfW * 0.86, L.hingeY - L.lowerDepth * 0.78, L.hingeZ + spanDist * 0.72],
      [fanX * L.shellHalfW * 0.94, L.hingeY - 0.025 * S, L.hingeZ + spanDist * fanZ * 1.02]
    ];
    const ribGeo = makeTaperedTube(ribPts, [L.rRib * 0.55, L.rRib * 1.15, L.rRib * 1.35, L.rRib * 0.95], lodSeg(10, 6), 7, {
      profile: 'd_trim',
      normalHint: [0, -1, 0]
    });
    const rib = makeMesh(`oyster_lower_rib_${idx + 1}`, ribGeo, matShellOuter);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // Rear Calcified Hinge Umbo Knuckles (Back-3/4 Polish)
  const umboGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.95, seed: 19
  }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const umbo = makeMesh(`oyster_hinge_umbo_${sideTag}`, umboGeo, matShellOuter);
    umbo.position.set(sx * L.shellHalfW * 0.17, L.hingeY - 0.015 * S, L.hingeZ - 0.018 * S);
    animGroup.add(umbo);
  }
  umboGeo.dispose();

  // --- 3. Giant Luminous Pearl & Mantle Cradle (core_pivot) ---
  const nestGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rPearl * 1.12, 0],
      [L.rPearl * 1.24, 0.028 * S],
      [L.rPearl * 0.92, 0.044 * S],
      [L.rPearl * 0.65, 0.016 * S],
      [0, 0.012 * S]
    ],
    lodSeg(16, 10)
  );
  const pearlNest = markNamedPart(makeMesh('oyster_pearl_cradle', nestGeo, matMantle));
  pearlNest.position.set(0, L.cavityFloorY + 0.020 * S, L.pearlZ);
  animGroup.add(pearlNest);
  nestGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pearlY, L.pearlZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
  }));

  const pearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(24, 14), lodSeg(18, 10));
  const giantPearl = markNamedPart(makeMesh('oyster_giant_pearl', pearlGeo, matPearl));
  corePivot.add(giantPearl);
  pearlGeo.dispose();

  // Nestled Companion Seed Pearls inside the Nacre Bed
  const seedGeo = new THREE.SphereGeometry(L.rSeed, lodSeg(12, 8), lodSeg(10, 6));
  const seedPlacements = [
    [-L.rPearl * 1.38, L.cavityFloorY + L.rSeed * 0.85, L.pearlZ + 0.06 * S, 1.0],
    [L.rPearl * 1.32, L.cavityFloorY + L.rSeed * 0.82, L.pearlZ + 0.04 * S, 0.88],
    [L.rPearl * 0.95, L.cavityFloorY + L.rSeed * 0.78, L.pearlZ + L.rPearl * 1.15, 0.76]
  ];
  for (const [idx, [px, py, pz, psc]] of seedPlacements.entries()) {
    const sp = makeMesh(`oyster_seed_pearl_${idx + 1}`, seedGeo, matPearl);
    sp.position.set(px, py, pz);
    sp.scale.setScalar(psc);
    animGroup.add(sp);
  }
  seedGeo.dispose();

  // --- 4. Hinged Upper Valve (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const upperProfile = makeHollowValveProfile(true, 0.22);
  const upperPath = [
    [0, 0, 0],
    [0, 0.012 * S, L.shellD * 0.24],
    [0, 0.018 * S, L.shellD * 0.56],
    [0, 0.010 * S, L.shellD * 0.84],
    [0, -0.008 * S, L.shellD]
  ];
  const upperStations = [
    { t: 0.00, profile: upperProfile, scaleX: L.shellHalfW * 0.28, scaleY: L.upperDepth * 0.36 },
    { t: 0.24, profile: upperProfile, scaleX: L.shellHalfW * 0.68, scaleY: L.upperDepth * 0.88 },
    { t: 0.56, profile: upperProfile, scaleX: L.shellHalfW * 0.98, scaleY: L.upperDepth * 1.00 },
    { t: 0.84, profile: upperProfile, scaleX: L.shellHalfW * 0.96, scaleY: L.upperDepth * 0.74 },
    { t: 1.00, profile: upperProfile, scaleX: L.shellHalfW * 0.74, scaleY: L.upperDepth * 0.22 }
  ];
  const upperShellGeo = makeLoftSurface(upperPath, upperStations, {
    tubularSeg: lodSeg(18, 10),
    radialSeg: upperProfile.length,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const upperShellMesh = markNamedPart(makeMesh('oyster_upper_shell', upperShellGeo, matShellOuter));
  lidOffset.add(upperShellMesh);
  upperShellGeo.dispose();

  // Upper Inner Nacre Dome Lining (Visible When Open)
  const upperNacreGeo = makeLatheProfile(
    [
      [0, 0],
      [L.shellHalfW * 0.74, -0.025 * S],
      [L.shellHalfW * 0.68, -0.055 * S],
      [L.shellHalfW * 0.36, -0.018 * S],
      [0, -0.010 * S]
    ],
    lodSeg(18, 10),
    [1.0, 1.0, 0.84],
    28
  );
  const upperNacre = markNamedPart(makeMesh('oyster_upper_nacre_lining', upperNacreGeo, matNacreInner));
  upperNacre.position.set(0, L.upperDepth * 0.74, L.shellD * 0.48);
  lidOffset.add(upperNacre);
  upperNacreGeo.dispose();

  // Upper Scalloped Mantle Fringe
  const mantlePtsU = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    const ang = -Math.PI * 0.44 + u * Math.PI * 0.88;
    const wave = Math.sin(u * Math.PI * 6) * 0.015 * S;
    const mx = Math.sin(ang) * (L.shellHalfW * 0.81);
    const mz = L.shellD * 0.36 + Math.cos(ang) * (L.shellD * 0.55) + wave * 0.5;
    const my = 0.020 * S - Math.cos(u * Math.PI * 6) * 0.008 * S;
    mantlePtsU.push([mx, my, mz]);
  }
  const mantleUpperGeo = makeTaperedTube(mantlePtsU, 0.026 * S, lodSeg(18, 10), 8, {
    profile: 'ribbon',
    aspect: 1.50,
    normalHint: [0, 1, 0]
  });
  const mantleUpper = markNamedPart(makeMesh('oyster_mantle_upper', mantleUpperGeo, matMantle));
  lidOffset.add(mantleUpper);
  mantleUpperGeo.dispose();

  // Upper Exterior Radial Fluted Ribs (7 Fan Ribs)
  for (const [idx, ang] of ribAngles.entries()) {
    const fanX = Math.sin(ang);
    const fanZ = Math.cos(ang);
    const spanDist = L.shellD * (0.96 - Math.abs(ang) * 0.16);
    const ribPts = [
      [fanX * L.shellHalfW * 0.14, 0.03 * S, 0.02 * S],
      [fanX * L.shellHalfW * 0.52, L.upperDepth * 0.84, spanDist * 0.36],
      [fanX * L.shellHalfW * 0.86, L.upperDepth * 0.88, spanDist * 0.72],
      [fanX * L.shellHalfW * 0.94, 0.018 * S, spanDist * fanZ * 1.02]
    ];
    const ribGeo = makeTaperedTube(ribPts, [L.rRib * 0.55, L.rRib * 1.25, L.rRib * 1.42, L.rRib * 0.95], lodSeg(10, 6), 7, {
      profile: 'd_trim',
      normalHint: [0, 1, 0]
    });
    const rib = makeMesh(`oyster_upper_rib_${idx + 1}`, ribGeo, matShellOuter);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  // Asymmetric Barnacle Cluster Mounted on Upper Shell Flank (Top-Down & Back-3/4 Focal Accent)
  const barnacleGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rBarnacle * 1.15, 0],
      [L.rBarnacle * 0.92, L.rBarnacle * 0.95],
      [L.rBarnacle * 0.55, L.rBarnacle * 1.35],
      [L.rBarnacle * 0.38, L.rBarnacle * 1.05],
      [0, L.rBarnacle * 0.92]
    ],
    lodSeg(10, 7),
    null,
    36
  );
  const lidBarnacles = [
    [-L.shellHalfW * 0.44, L.upperDepth * 0.78, L.shellD * 0.42, 1.10, 0.22, 0.18],
    [-L.shellHalfW * 0.56, L.upperDepth * 0.66, L.shellD * 0.50, 0.82, 0.30, 0.32],
    [-L.shellHalfW * 0.36, L.upperDepth * 0.82, L.shellD * 0.32, 0.74, -0.14, 0.24]
  ];
  for (const [idx, [bx, by, bz, bsc, rx, rz]] of lidBarnacles.entries()) {
    const bn = makeMesh(`oyster_lid_barnacle_${idx + 1}`, barnacleGeo, matBarnacle);
    bn.position.set(bx, by, bz);
    bn.rotation.set(rx, idx * 0.9, rz);
    bn.scale.setScalar(bsc);
    lidOffset.add(bn);
  }

  // --- 5. Asymmetric Reef Coral, Kelp & Sunken Relic Accents (Structure Knob) ---
  if (hasCoralCluster) {
    // Left Flank (+X): Staghorn Coral Branches (Clear of Hinge Sweep)
    const coralBaseX = L.shellHalfW * 0.86;
    const coralBaseZ = L.shellCenterZ + 0.04 * S;
    const coralTrunkPts = [
      [coralBaseX, L.reefH * 0.45, coralBaseZ],
      [coralBaseX + 0.05 * S, L.reefH + 0.14 * S, coralBaseZ + 0.03 * S],
      [coralBaseX + 0.09 * S, L.reefH + 0.28 * S, coralBaseZ + 0.05 * S],
      [coralBaseX + 0.06 * S, L.reefH + 0.39 * S, coralBaseZ + 0.02 * S]
    ];
    const coralTrunkGeo = makeTaperedTube(coralTrunkPts, [L.rCoral * 1.45, L.rCoral * 1.15, L.rCoral * 0.85, L.rCoral * 0.48], lodSeg(10, 6), 8);
    const coralTrunk = markNamedPart(makeMesh('reef_coral_trunk', coralTrunkGeo, matCoral));
    animGroup.add(coralTrunk);
    coralTrunkGeo.dispose();

    const coralBranch1Pts = [
      [coralBaseX + 0.05 * S, L.reefH + 0.16 * S, coralBaseZ + 0.03 * S],
      [coralBaseX + 0.15 * S, L.reefH + 0.24 * S, coralBaseZ + 0.11 * S],
      [coralBaseX + 0.18 * S, L.reefH + 0.34 * S, coralBaseZ + 0.13 * S]
    ];
    const coralBranch1Geo = makeTaperedTube(coralBranch1Pts, [L.rCoral * 0.92, L.rCoral * 0.72, L.rCoral * 0.42], lodSeg(8, 5), 7);
    const coralBranch1 = makeMesh('reef_coral_branch_1', coralBranch1Geo, matCoral);
    animGroup.add(coralBranch1);
    coralBranch1Geo.dispose();

    const coralBranch2Pts = [
      [coralBaseX + 0.07 * S, L.reefH + 0.21 * S, coralBaseZ + 0.04 * S],
      [coralBaseX + 0.01 * S, L.reefH + 0.29 * S, coralBaseZ + 0.14 * S],
      [coralBaseX - 0.02 * S, L.reefH + 0.37 * S, coralBaseZ + 0.17 * S]
    ];
    const coralBranch2Geo = makeTaperedTube(coralBranch2Pts, [L.rCoral * 0.82, L.rCoral * 0.62, L.rCoral * 0.36], lodSeg(8, 5), 7);
    const coralBranch2 = makeMesh('reef_coral_branch_2', coralBranch2Geo, matCoral);
    animGroup.add(coralBranch2);
    coralBranch2Geo.dispose();

    // Swaying Kelp Ribbons on Left-Front Flank
    for (const [kIdx, kx, kz, kh, leanX] of [[1, coralBaseX - 0.08 * S, coralBaseZ + 0.18 * S, 0.34 * S, 0.06 * S], [2, coralBaseX + 0.02 * S, coralBaseZ + 0.24 * S, 0.26 * S, 0.09 * S]]) {
      const kelpPts = [
        [kx, L.reefH * 0.38, kz],
        [kx + leanX * 0.5, L.reefH + kh * 0.38, kz + 0.03 * S],
        [kx - leanX * 0.3, L.reefH + kh * 0.74, kz + 0.06 * S],
        [kx + leanX, L.reefH + kh, kz + 0.04 * S]
      ];
      const kelpGeo = makeTaperedTube(kelpPts, [0.024 * S, 0.030 * S, 0.022 * S, 0.008 * S], lodSeg(10, 6), 6, {
        profile: 'ribbon',
        aspect: 0.28,
        normalHint: [0, 0, 1]
      });
      const kelp = makeMesh(`reef_kelp_frond_${kIdx}`, kelpGeo, matKelp);
      animGroup.add(kelp);
      kelpGeo.dispose();
    }

    // Right Flank (-X): Seabed Barnacle Cluster & Half-Buried Sunken Brass Relic Coin
    const baseBarnacles = [
      [-L.shellHalfW * 0.80, L.reefH * 0.55, L.shellCenterZ + 0.16 * S, 1.15],
      [-L.shellHalfW * 0.68, L.reefH * 0.52, L.shellCenterZ + 0.24 * S, 0.86]
    ];
    for (const [idx, [bx, by, bz, bsc]] of baseBarnacles.entries()) {
      const bn = makeMesh(`reef_base_barnacle_${idx + 1}`, barnacleGeo, matBarnacle);
      bn.position.set(bx, by, bz);
      bn.rotation.set(0.12, idx * 1.1, -0.18);
      bn.scale.setScalar(bsc);
      animGroup.add(bn);
    }

    const coinGeo = makeLatheProfile(
      [
        [0, 0],
        [0.056 * S, 0],
        [0.062 * S, 0.009 * S],
        [0.056 * S, 0.018 * S],
        [0, 0.018 * S]
      ],
      lodSeg(14, 8)
    );
    const relicCoin = markNamedPart(makeMesh('reef_sunken_coin', coinGeo, matRelicBrass));
    relicCoin.position.set(-L.shellHalfW * 0.56, L.reefH * 0.64, L.shellCenterZ + 0.28 * S);
    relicCoin.rotation.set(0.32, 0.45, -0.24);
    animGroup.add(relicCoin);
    coinGeo.dispose();
  }
  barnacleGeo.dispose();

  // --- 6. Hardware Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.pearlY, L.pearlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperDepth + 0.02 * S, L.shellD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oyster_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_oyster_lid',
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