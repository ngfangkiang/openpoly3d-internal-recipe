// Asset: giant_pearl_clam | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Vinyl-chibi articulated giant pearl clam with hollow fluted bivalve shells, ruffled mantle, luminous core pearl, and asymmetric reef cluster.

export const meta = {
  id: 'giant_pearl_clam',
  name: 'Giant Pearl Clam',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['ocean', 'underwater', 'clam', 'pearl', 'shell', 'treasure', 'fishing', 'reef', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower shell mantle cradle for the giant pearl or oceanic loot pickups',
    top_stack: 'Top crown of the upper shell for stacking barnacles, starfish, or small reef props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_lagoon',
      options: ['coral_lagoon', 'abyssal_nacre', 'golden_reef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasReefCluster: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coral Lagoon Clam',
      values: { colorway: 'coral_lagoon', accentColor: '', shellWidth: 1.04, hasReefCluster: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Tidepool Shell',
      values: { colorway: 'abyssal_nacre', accentColor: '', shellWidth: 0.80, hasReefCluster: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Reef Clam',
      values: { colorway: 'golden_reef', accentColor: '', shellWidth: 1.32, hasReefCluster: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyssal Clam',
      values: { colorway: 'abyssal_nacre', accentColor: '#00E5FF', shellWidth: 1.12, hasReefCluster: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Wide Pearl Shell',
      values: { colorway: 'golden_reef', accentColor: '#FF9E2C', shellWidth: 1.24, hasReefCluster: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cozy_fishing_bobber',
    'wooden_tackle_box',
    'harbor_glass_lantern',
    'pirate_rum_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_lagoon', 'abyssal_nacre', 'golden_reef'], 'coral_lagoon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 0.80, 1.32, 1.04);
  const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasReefCluster, openAmount, nightMode, scale: scaleVal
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
    coral_lagoon: {
      shellOuter: '#E8D6C3',
      shellRib: '#D7B9A0',
      nacre: '#FFF3E8',
      mantle: '#8C4D8C',
      mantleFrill: '#D96B98',
      pearl: '#FFF8EC',
      pearlGlow: '#FFE6B8',
      sand: '#D9BC8C',
      pebble: '#7A828E',
      coral: '#F26B5E',
      starfish: '#F59B42',
      barnacle: '#C4BBAE',
      gold: '#D4A24C'
    },
    abyssal_nacre: {
      shellOuter: '#5D6E87',
      shellRib: '#45546B',
      nacre: '#C7E8F5',
      mantle: '#344973',
      mantleFrill: '#46A6C8',
      pearl: '#E6FCFF',
      pearlGlow: '#00E5FF',
      sand: '#5A6675',
      pebble: '#3E4754',
      coral: '#7E57C2',
      starfish: '#FF6E91',
      barnacle: '#8B97A8',
      gold: '#8FAAC4'
    },
    golden_reef: {
      shellOuter: '#E6C792',
      shellRib: '#C89B5C',
      nacre: '#FFF7D6',
      mantle: '#B85A4B',
      mantleFrill: '#F29C50',
      pearl: '#FFF5D1',
      pearlGlow: '#FFCA57',
      sand: '#E2C285',
      pebble: '#8D8475',
      coral: '#E85D75',
      starfish: '#3BA38F',
      barnacle: '#D2C2A8',
      gold: '#E6B84C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_lagoon;
  const pearlGlowHex = resolveHex(accentColor, pal.pearlGlow);

  const S = scaleVal;
  const shellW = shellWidth * S;
  const shellRx = shellW * 0.5;
  const shellRz = shellW * 0.43;
  const plinthRx = shellRx * 1.12;
  const plinthRz = shellRz * 1.14;
  const plinthH = 0.095 * S;
  const shellBaseY = plinthH - 0.025 * S;
  const lowerCupH = 0.205 * S;
  const upperCupH = 0.225 * S;
  const shellWallT = 0.042 * S;
  const hingeY = shellBaseY + lowerCupH;
  const hingeZ = -shellRz * 0.86;
  const rPearl = 0.128 * S;
  const mantleTopY = shellBaseY + 0.094 * S;
  const pearlY = mantleTopY + rPearl * 0.72;
  const pearlZ = 0.03 * S;
  const ribCount = 7;

  const L = strictLayout({
    S, shellW, shellRx, shellRz, plinthRx, plinthRz, plinthH,
    shellBaseY, lowerCupH, upperCupH, shellWallT,
    hingeY, hingeZ, rPearl, mantleTopY, pearlY, pearlZ, ribCount
  });

  const matSand = makeMat('mat_clam_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone', aoBottom: 0.56
  });
  const matPebble = makeMat('mat_clam_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matShellOuter = makeMat('mat_clam_shell_outer', 'primary_surface', {
    color: pal.shellOuter, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone',
    weathering: roleProfile.weatheringPreset
  });
  const matShellRib = makeMat('mat_clam_shell_rib', 'primary_surface', {
    color: pal.shellRib, roughness: 0.68, metalness: 0.03, microKind: 'horn_bone'
  });
  const matNacre = makeMat('mat_clam_nacre', 'secondary_trim', {
    color: pal.nacre, roughness: 0.22, metalness: 0.32,
    hdrMetalness: 0.52, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14
  });
  const matMantle = makeMat('mat_clam_mantle', 'organic_skin', {
    color: pal.mantle, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
  });
  const matMantleFrill = makeMat('mat_clam_mantle_frill', 'organic_skin', {
    color: pal.mantleFrill, roughness: 0.42, metalness: 0.04,
    emissive: pearlGlowHex, emissiveIntensity: nightMode ? 0.45 : 0.04,
    dayEmissive: pearlGlowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: pearlGlowHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matPearl = makeMat('mat_clam_pearl', 'emissive_core', {
    color: pal.pearl, roughness: 0.10, metalness: 0.22,
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06,
    emissive: pearlGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pearlGlowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: pearlGlowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matPearl, { pulseHz: 0.65, pulseAmpRange: [0.88, 1.12] });

  const matCoral = makeMat('mat_clam_coral', 'cloth_accent', {
    color: pal.coral, roughness: 0.58, metalness: 0.02
  });
  const matStarfish = makeMat('mat_clam_starfish', 'cloth_accent', {
    color: pal.starfish, roughness: 0.54, metalness: 0.02
  });
  const matBarnacle = makeMat('mat_clam_barnacle', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.82, metalness: 0.02, microKind: 'stone'
  });
  const matGoldTrim = makeMat('mat_clam_gold_trim', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_lagoon;
    const gHex = rHex(applied.accentColor, p.pearlGlow);
    if (matByName.mat_clam_sand) matByName.mat_clam_sand.color.set(p.sand);
    if (matByName.mat_clam_pebble) matByName.mat_clam_pebble.color.set(p.pebble);
    if (matByName.mat_clam_shell_outer) matByName.mat_clam_shell_outer.color.set(p.shellOuter);
    if (matByName.mat_clam_shell_rib) matByName.mat_clam_shell_rib.color.set(p.shellRib);
    if (matByName.mat_clam_nacre) matByName.mat_clam_nacre.color.set(p.nacre);
    if (matByName.mat_clam_mantle) matByName.mat_clam_mantle.color.set(p.mantle);
    if (matByName.mat_clam_coral) matByName.mat_clam_coral.color.set(p.coral);
    if (matByName.mat_clam_starfish) matByName.mat_clam_starfish.color.set(p.starfish);
    if (matByName.mat_clam_barnacle) matByName.mat_clam_barnacle.color.set(p.barnacle);
    if (matByName.mat_clam_gold_trim) matByName.mat_clam_gold_trim.color.set(p.gold);
    if (matByName.mat_clam_mantle_frill) {
      matByName.mat_clam_mantle_frill.color.set(p.mantleFrill);
      setDayEmissive(matByName.mat_clam_mantle_frill, gHex, 0.04);
      setNightEmissive(matByName.mat_clam_mantle_frill, gHex, 0.45);
    }
    if (matByName.mat_clam_pearl) {
      matByName.mat_clam_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_clam_pearl, gHex, 0.22);
      setNightEmissive(matByName.mat_clam_pearl, gHex, 1.35);
    }
  });

  // 1. Seafloor Sand Plinth & Grounded Pebbles
  const sandProfile = [
    [0, 0],
    [0.94, 0],
    [1.00, L.plinthH * 0.28],
    [0.95, L.plinthH * 0.68],
    [0.76, L.plinthH * 0.94],
    [0.40, L.plinthH],
    [0, L.plinthH]
  ];
  const sandGeo = makeLatheProfile(sandProfile, lodSeg(24, 14), [L.plinthRx, 1.0, L.plinthRz]);
  const sandMesh = markNamedPart(makeMesh('clam_sand_base', sandGeo, matSand));
  sandMesh.position.set(0, 0, 0);
  animGroup.add(sandMesh);
  sandGeo.dispose();

  const pebbleSpecs = [
    [0.78, 0.42, 0.056],
    [-0.82, 0.34, 0.062],
    [-0.64, -0.66, 0.052],
    [0.68, -0.62, 0.048],
    [0.12, 0.84, 0.046]
  ];
  for (const [idx, [pxFrac, pzFrac, rPebBase]] of pebbleSpecs.entries()) {
    const rPebble = rPebBase * S;
    const pebGeo = makeSmoothBlob(rPebble, {
      wSeg: 10, hSeg: 7, amp: 0.07, freq: 2.4, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 11 + idx * 5
    });
    const peb = makeMesh(`clam_pebble_${idx + 1}`, pebGeo, matPebble);
    peb.position.set(
      pxFrac * L.plinthRx * 0.88,
      Math.max(rPebble * 0.52, L.plinthH * 0.42),
      pzFrac * L.plinthRz * 0.88
    );
    peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // 2. Lower Hollow Concave Bivalve Shell + Inner Nacre Lining + Fluted Ribs
  const lowerShellProfile = [
    [0, 0],
    [0.34, L.lowerCupH * 0.04],
    [0.68, L.lowerCupH * 0.22],
    [0.92, L.lowerCupH * 0.58],
    [1.00, L.lowerCupH * 0.88],
    [0.985, L.lowerCupH],
    [0.93, L.lowerCupH],
    [0.88, L.lowerCupH * 0.82],
    [0.74, L.lowerCupH * 0.48],
    [0.45, L.lowerCupH * 0.27],
    [0, L.shellWallT]
  ];
  const lowerShellGeo = makeLatheProfile(lowerShellProfile, lodSeg(26, 16), [L.shellRx, 1.0, L.shellRz]);
  const lowerShellMesh = markNamedPart(makeMesh('clam_lower_shell', lowerShellGeo, matShellOuter));
  lowerShellMesh.position.set(0, L.shellBaseY, 0);
  animGroup.add(lowerShellMesh);
  lowerShellGeo.dispose();

  const lowerNacreProfile = [
    [0, L.shellWallT + 0.007 * S],
    [0.42, L.lowerCupH * 0.30],
    [0.72, L.lowerCupH * 0.52],
    [0.87, L.lowerCupH * 0.84],
    [0.91, L.lowerCupH * 0.96],
    [0.88, L.lowerCupH * 0.97],
    [0.70, L.lowerCupH * 0.57],
    [0.38, L.lowerCupH * 0.35],
    [0, L.shellWallT + 0.017 * S]
  ];
  const lowerNacreGeo = makeLatheProfile(lowerNacreProfile, lodSeg(22, 14), [L.shellRx, 1.0, L.shellRz]);
  const lowerNacreMesh = markNamedPart(makeMesh('clam_lower_nacre', lowerNacreGeo, matNacre));
  lowerNacreMesh.position.set(0, L.shellBaseY, 0);
  animGroup.add(lowerNacreMesh);
  lowerNacreGeo.dispose();

  for (let i = 0; i < L.ribCount; i++) {
    const t = (i / (L.ribCount - 1)) * 2 - 1;
    const az = t * 1.18;
    const sinA = Math.sin(az);
    const cosA = Math.cos(az);
    const pts = [
      [sinA * L.shellRx * 0.14, L.shellBaseY + L.lowerCupH * 0.72, L.hingeZ + 0.02 * S],
      [sinA * L.shellRx * 0.42, L.shellBaseY + L.lowerCupH * 0.10, (L.hingeZ * 0.45) + cosA * L.shellRz * 0.34],
      [sinA * L.shellRx * 0.78, L.shellBaseY + L.lowerCupH * 0.32, cosA * L.shellRz * 0.76],
      [sinA * L.shellRx * 0.99, L.shellBaseY + L.lowerCupH * 0.78, cosA * L.shellRz * 0.99],
      [sinA * L.shellRx * 0.995, L.shellBaseY + L.lowerCupH * 0.96, cosA * L.shellRz * 0.995]
    ];
    const ribGeo = makeTaperedTube(
      pts,
      [0.018 * S, 0.028 * S, 0.034 * S, 0.036 * S, 0.024 * S],
      lodSeg(10, 6), lodSeg(6, 5),
      { profile: 'd_trim', normalHint: [0, -1, 0], capEnds: true }
    );
    const ribMesh = makeMesh(`clam_lower_rib_${i + 1}`, ribGeo, matShellRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Rear Hinge Umbo & Mechanical Knuckle Bridge (Back-3/4 Polish)
  const umboGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.65, scaleY: 0.92, scaleZ: 0.95, seed: 19
  });
  const umboLower = markNamedPart(makeMesh('clam_umbo_rear', umboGeo, matShellRib));
  umboLower.position.set(0, L.hingeY - 0.036 * S, L.hingeZ - 0.028 * S);
  animGroup.add(umboLower);
  umboGeo.dispose();

  const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellW * 0.32, 0.044 * S, 0.056 * S, 0.014 * S, 2, 2.4));
  const hingeBar = markNamedPart(makeMesh('clam_hinge_bridge', hingeBarGeo, matGoldTrim));
  hingeBar.position.set(0, L.hingeY, L.hingeZ - 0.012 * S);
  animGroup.add(hingeBar);
  hingeBarGeo.dispose();

  const knuckleGeo = makeLatheProfile(
    [[0, -0.032 * S], [0.024 * S, -0.028 * S], [0.028 * S, 0], [0.024 * S, 0.028 * S], [0, 0.032 * S]],
    lodSeg(10, 8)
  );
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`clam_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matGoldTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.shellW * 0.145, L.hingeY, L.hingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 3. Velvety Inner Mantle Cushion, Wavy Rim Frills & Pearl Cradle
  const mantleGeo = makeSmoothBlob(L.shellRx * 0.62, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.12, scaleY: 0.24, scaleZ: 0.96, seed: 23
  });
  const mantleMesh = markNamedPart(makeMesh('clam_mantle_bed', mantleGeo, matMantle));
  mantleMesh.position.set(0, L.shellBaseY + 0.072 * S, 0.02 * S);
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  for (let i = 0; i < 7; i++) {
    const t = (i / 6) * 2 - 1;
    const ang0 = t * 1.18 - 0.14;
    const ang1 = t * 1.18;
    const ang2 = t * 1.18 + 0.14;
    const rX = L.shellRx * 0.84;
    const rZ = L.shellRz * 0.84;
    const frillPts = [
      [Math.sin(ang0) * rX, L.shellBaseY + L.lowerCupH * 0.78, Math.cos(ang0) * rZ],
      [Math.sin(ang1) * (rX + 0.026 * S), L.shellBaseY + L.lowerCupH * 0.94, Math.cos(ang1) * (rZ + 0.026 * S)],
      [Math.sin(ang2) * rX, L.shellBaseY + L.lowerCupH * 0.78, Math.cos(ang2) * rZ]
    ];
    const frillGeo = makeTaperedTube(frillPts, [0.016 * S, 0.026 * S, 0.016 * S], 8, 6, { capEnds: true });
    const frill = makeMesh(`clam_mantle_frill_${i + 1}`, frillGeo, matMantleFrill);
    animGroup.add(frill);
    frillGeo.dispose();
  }

  const cradleProfile = [
    [0, 0],
    [L.rPearl * 1.05, 0],
    [L.rPearl * 1.12, 0.032 * S],
    [L.rPearl * 0.96, 0.056 * S],
    [L.rPearl * 0.78, 0.044 * S],
    [L.rPearl * 0.54, 0.018 * S],
    [0, 0.016 * S]
  ];
  const cradleGeo = makeLatheProfile(cradleProfile, lodSeg(18, 12));
  const cradleMesh = markNamedPart(makeMesh('clam_pearl_cradle', cradleGeo, matGoldTrim));
  cradleMesh.position.set(0, L.mantleTopY - 0.016 * S, L.pearlZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 4. Giant Luminous Pearl under Standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pearlY, L.pearlZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));
  const pearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(24, 14), lodSeg(18, 12));
  const pearlMesh = markNamedPart(makeMesh('clam_giant_pearl', pearlGeo, matPearl, false));
  corePivot.add(pearlMesh);
  pearlGeo.dispose();

  // 5. Articulated Upper Valve (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const upperCenterZ = -L.hingeZ;
  const upperShellProfile = [
    [0, L.upperCupH - L.shellWallT],
    [0.46, L.upperCupH * 0.72],
    [0.74, L.upperCupH * 0.50],
    [0.88, L.upperCupH * 0.18],
    [0.93, 0],
    [0.985, 0],
    [1.00, L.upperCupH * 0.14],
    [0.92, L.upperCupH * 0.48],
    [0.68, L.upperCupH * 0.80],
    [0.34, L.upperCupH * 0.96],
    [0, L.upperCupH]
  ];
  const upperShellGeo = makeLatheProfile(upperShellProfile, lodSeg(26, 16), [L.shellRx * 1.01, 1.0, L.shellRz * 1.01]);
  const upperShellMesh = markNamedPart(makeMesh('clam_upper_shell', upperShellGeo, matShellOuter));
  upperShellMesh.position.set(0, 0, upperCenterZ);
  lidOffset.add(upperShellMesh);
  upperShellGeo.dispose();

  const upperNacreProfile = [
    [0, L.upperCupH - L.shellWallT - 0.017 * S],
    [0.38, L.upperCupH * 0.66],
    [0.70, L.upperCupH * 0.44],
    [0.88, L.upperCupH * 0.04],
    [0.91, L.upperCupH * 0.05],
    [0.87, L.upperCupH * 0.18],
    [0.72, L.upperCupH * 0.49],
    [0.42, L.upperCupH * 0.71],
    [0, L.upperCupH - L.shellWallT - 0.007 * S]
  ];
  const upperNacreGeo = makeLatheProfile(upperNacreProfile, lodSeg(22, 14), [L.shellRx * 1.005, 1.0, L.shellRz * 1.005]);
  const upperNacreMesh = markNamedPart(makeMesh('clam_upper_nacre', upperNacreGeo, matNacre));
  upperNacreMesh.position.set(0, 0, upperCenterZ);
  lidOffset.add(upperNacreMesh);
  upperNacreGeo.dispose();

  const scallopGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
  });
  for (let i = 0; i < L.ribCount; i++) {
    const t = (i / (L.ribCount - 1)) * 2 - 1;
    const az = t * 1.18;
    const sinA = Math.sin(az);
    const cosA = Math.cos(az);
    const pts = [
      [sinA * L.shellRx * 0.14, 0.036 * S, 0.02 * S],
      [sinA * L.shellRx * 0.44, L.upperCupH * 0.90, upperCenterZ + cosA * L.shellRz * 0.34 - L.shellRz * 0.24],
      [sinA * L.shellRx * 0.78, L.upperCupH * 0.72, upperCenterZ + cosA * L.shellRz * 0.77],
      [sinA * L.shellRx * 1.00, L.upperCupH * 0.24, upperCenterZ + cosA * L.shellRz * 1.00],
      [sinA * L.shellRx * 1.005, 0.018 * S, upperCenterZ + cosA * L.shellRz * 1.005]
    ];
    const ribGeo = makeTaperedTube(
      pts,
      [0.018 * S, 0.030 * S, 0.036 * S, 0.038 * S, 0.026 * S],
      lodSeg(10, 6), lodSeg(6, 5),
      { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    const ribMesh = makeMesh(`clam_upper_rib_${i + 1}`, ribGeo, matShellRib);
    lidOffset.add(ribMesh);
    ribGeo.dispose();

    const scallop = makeMesh(`clam_rim_scallop_${i + 1}`, scallopGeo, matShellOuter);
    scallop.position.set(sinA * L.shellRx * 1.01, 0.014 * S, upperCenterZ + cosA * L.shellRz * 1.01);
    scallop.rotation.y = az;
    lidOffset.add(scallop);
  }
  scallopGeo.dispose();

  const upperUmboGeo = makeSmoothBlob(0.076 * S, {
    wSeg: 10, hSeg: 7, amp: 0.05, freq: 2.2, scaleX: 1.55, scaleY: 0.85, scaleZ: 0.92, seed: 37
  });
  const upperUmbo = makeMesh('clam_umbo_upper', upperUmboGeo, matShellRib);
  upperUmbo.position.set(0, 0.042 * S, -0.018 * S);
  lidOffset.add(upperUmbo);
  upperUmboGeo.dispose();

  // 256px Circular Shell Growth-Ring Crest Decal on Upper Crown
  const matShellDecal = makeCanvasDecal('mat_clam_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(138, 98, 62, 0.36)';
    for (let r = 24; r <= 108; r += 20) {
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.72)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.16 });
  mountSurfaceDecal('clam_shell_emblem', upperShellMesh, matShellDecal, [L.shellRx * 0.64, L.shellRz * 0.64], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 6. Asymmetric Reef Cluster (Structure Knob: Coral Branches, Starfish, Barnacles & Glow Buds)
  if (hasReefCluster) {
    const coralBaseX = -L.plinthRx * 0.70;
    const coralBaseZ = -L.plinthRz * 0.44;
    const coralBranches = [
      [
        [coralBaseX, L.plinthH * 0.55, coralBaseZ],
        [coralBaseX - 0.05 * S, L.plinthH + 0.12 * S, coralBaseZ - 0.03 * S],
        [coralBaseX - 0.09 * S, L.plinthH + 0.25 * S, coralBaseZ - 0.05 * S]
      ],
      [
        [coralBaseX - 0.03 * S, L.plinthH + 0.08 * S, coralBaseZ - 0.02 * S],
        [coralBaseX + 0.02 * S, L.plinthH + 0.18 * S, coralBaseZ - 0.07 * S],
        [coralBaseX + 0.05 * S, L.plinthH + 0.27 * S, coralBaseZ - 0.10 * S]
      ],
      [
        [coralBaseX - 0.02 * S, L.plinthH + 0.06 * S, coralBaseZ],
        [coralBaseX - 0.10 * S, L.plinthH + 0.14 * S, coralBaseZ + 0.05 * S],
        [coralBaseX - 0.15 * S, L.plinthH + 0.21 * S, coralBaseZ + 0.08 * S]
      ]
    ];
    for (const [cIdx, cPts] of coralBranches.entries()) {
      const cGeo = makeTaperedTube(cPts, [0.026 * S, 0.020 * S, 0.013 * S], 8, 6, { capEnds: true });
      const cMesh = makeMesh(`reef_coral_branch_${cIdx + 1}`, cGeo, matCoral);
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    // Chunky Vinyl Starfish on Right-Front Sand Slope
    const starX = L.plinthRx * 0.62;
    const starZ = L.plinthRz * 0.52;
    const starY = L.plinthH * 0.76;
    const starCenterGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.55, seed: 41 });
    const starCenter = markNamedPart(makeMesh('reef_starfish_center', starCenterGeo, matStarfish));
    starCenter.position.set(starX, starY, starZ);
    animGroup.add(starCenter);
    starCenterGeo.dispose();

    for (let a = 0; a < 5; a++) {
      const ang = a * ((Math.PI * 2) / 5) + 0.32;
      const armPts = [
        [starX, starY, starZ],
        [starX + Math.cos(ang) * 0.055 * S, starY - 0.008 * S, starZ + Math.sin(ang) * 0.055 * S],
        [starX + Math.cos(ang) * 0.105 * S, starY - 0.024 * S, starZ + Math.sin(ang) * 0.105 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.018 * S, 0.008 * S], 6, 6, { capEnds: true });
      const armMesh = makeMesh(`reef_starfish_arm_${a + 1}`, armGeo, matStarfish);
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    // Barnacle Clusters (Asymmetric Upper-Left Lid Shoulder + Rear-Right Plinth)
    const barnacleProfile = [
      [0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.032 * S],
      [0.010 * S, 0.030 * S], [0.007 * S, 0.016 * S], [0, 0.014 * S]
    ];
    const barnacleGeo = makeLatheProfile(barnacleProfile, lodSeg(10, 7));
    const lidBarnacles = [
      [-L.shellRx * 0.44, L.upperCupH * 0.72, upperCenterZ - L.shellRz * 0.24, 1.05, 0.22],
      [-L.shellRx * 0.54, L.upperCupH * 0.64, upperCenterZ - L.shellRz * 0.14, 0.78, 0.30]
    ];
    for (const [bIdx, [bx, by, bz, bScale, bTilt]] of lidBarnacles.entries()) {
      const bm = makeMesh(`reef_barnacle_lid_${bIdx + 1}`, barnacleGeo, matBarnacle);
      bm.position.set(bx, by, bz);
      bm.scale.setScalar(bScale);
      bm.rotation.set(-0.14, bIdx * 1.1, bTilt);
      lidOffset.add(bm);
    }
    const baseBarnacles = [
      [L.plinthRx * 0.54, L.plinthH * 0.74, -L.plinthRz * 0.56, 1.10],
      [L.plinthRx * 0.64, L.plinthH * 0.64, -L.plinthRz * 0.46, 0.82]
    ];
    for (const [bIdx, [bx, by, bz, bScale]] of baseBarnacles.entries()) {
      const bm = makeMesh(`reef_barnacle_base_${bIdx + 1}`, barnacleGeo, matBarnacle);
      bm.position.set(bx, by, bz);
      bm.scale.setScalar(bScale);
      bm.rotation.set(0.08, bIdx * 1.4, -0.15);
      animGroup.add(bm);
    }
    barnacleGeo.dispose();

    // Bioluminescent Sea-Buds nestled beside Coral Base
    const budGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const budCoords = [
      [coralBaseX + 0.04 * S, L.plinthH + 0.015 * S, coralBaseZ + 0.07 * S],
      [coralBaseX - 0.06 * S, L.plinthH + 0.012 * S, coralBaseZ + 0.06 * S],
      [L.plinthRx * 0.42, L.plinthH + 0.012 * S, L.plinthRz * 0.66]
    ];
    for (const [gIdx, [gx, gy, gz]] of budCoords.entries()) {
      const bud = makeMesh(`reef_glow_bud_${gIdx + 1}`, budGeo, matPearl, false);
      bud.position.set(gx, gy, gz);
      animGroup.add(bud);
    }
    budGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.pearlY, L.pearlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperCupH, upperCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_clam_body',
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