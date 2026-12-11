// Asset: giant_pearl_clam | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi fluted giant clam with hollow double-walled valves, zeroed rear umbo hinge,
// ruffled interior mantle, luminous pearl with day/night glow, and asymmetric coastal barnacles & kelp.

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
    clearanceRadius: 0.64,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['clam', 'pearl', 'shell', 'coastal', 'fishing', 'ocean', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower shell cavity for pearls, gems, or small coastal loot',
    top_stack: 'Top center of upper shell valve for stacking crabs, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_lagoon',
      options: ['coral_lagoon', 'abyssal_nacre', 'golden_atoll']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    hasPearlAndBarnacles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.40,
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
      label: 'Coral Lagoon Pearl Clam',
      values: { colorway: 'coral_lagoon', accentColor: '', shellWidth: 0.92, hasPearlAndBarnacles: true, openAmount: 0.40, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Abyssal Shell',
      values: { colorway: 'abyssal_nacre', accentColor: '', shellWidth: 0.70, hasPearlAndBarnacles: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Atoll Giant Clam',
      values: { colorway: 'golden_atoll', accentColor: '', shellWidth: 1.20, hasPearlAndBarnacles: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyssal Clam',
      values: { colorway: 'abyssal_nacre', accentColor: '#00E5FF', shellWidth: 0.95, hasPearlAndBarnacles: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Golden Valve',
      values: { colorway: 'golden_atoll', accentColor: '#FF9E2C', shellWidth: 1.10, hasPearlAndBarnacles: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'coastal_driftwood_lantern',
    'wooden_fishing_crate',
    'woven_crab_trap',
    'barnacle_sea_anchor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_lagoon', 'abyssal_nacre', 'golden_atoll'], 'coral_lagoon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 0.70, 1.20, 0.92);
  const hasPearlAndBarnacles = options.hasPearlAndBarnacles !== undefined ? Boolean(options.hasPearlAndBarnacles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.40);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasPearlAndBarnacles, openAmount, nightMode, scale: scaleVal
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
      shell: '#E8B9A6',
      shellRib: '#D48872',
      nacre: '#F8F0E8',
      mantle: '#C94A6A',
      sandStone: '#9E9382',
      kelp: '#3B8C5A',
      brass: '#D4A24C',
      pearl: '#FFF6E5',
      pearlGlow: '#FF9E2C'
    },
    abyssal_nacre: {
      shell: '#5A6D84',
      shellRib: '#3F4F66',
      nacre: '#DCEEFB',
      mantle: '#624E9E',
      sandStone: '#626B75',
      kelp: '#2E6F5E',
      brass: '#92A0B0',
      pearl: '#E8FAFF',
      pearlGlow: '#00E5FF'
    },
    golden_atoll: {
      shell: '#E2C285',
      shellRib: '#C2934A',
      nacre: '#FFF8EB',
      mantle: '#D96B43',
      sandStone: '#8F8370',
      kelp: '#4F8C46',
      brass: '#E6B84C',
      pearl: '#FFF4D6',
      pearlGlow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_lagoon;
  const glowHex = resolveHex(accentColor, pal.pearlGlow);

  const S = scaleVal;
  const w = shellWidth * S;
  const d = w * 0.78;
  const plinthH = 0.056 * S;
  const baseH = 0.24 * S;
  const lidH = 0.22 * S;
  const hingeY = plinthH + baseH * 0.88;
  const hingeZ = -d * 0.44;
  const rPearl = Math.min(w, d) * 0.145;
  const rBarnacle = 0.036 * S;
  const rPebble = 0.048 * S;
  const openRad = openAmount * 1.12;
  const L = strictLayout({
    S, w, d, plinthH, baseH, lidH, hingeY, hingeZ,
    rPearl, rBarnacle, rPebble, openRad, hasPearlAndBarnacles
  });

  const matShell = makeMat('mat_clam_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone', normalScale: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matShellRib = makeMat('mat_clam_rib', 'secondary_trim', {
    color: pal.shellRib, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone', normalScale: 0.36
  });
  const matNacre = makeMat('mat_clam_nacre', 'glass_clear', {
    color: pal.nacre, roughness: 0.18, metalness: 0.26, hdrMetalness: 0.52,
    clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matMantle = makeMat('mat_clam_mantle', 'organic_skin', {
    color: pal.mantle, roughness: 0.44, metalness: 0.02,
    aoMode: 'warm'
  });
  const matStone = makeMat('mat_clam_stone', 'stone_mineral', {
    color: pal.sandStone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.45
  });
  const matKelp = makeMat('mat_clam_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.68, metalness: 0.02
  });
  const matBrass = makeMat('mat_clam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPearl = makeMat('mat_clam_pearl', 'emissive_core', {
    color: pal.pearl, roughness: 0.10, metalness: 0.20, hdrMetalness: 0.42,
    clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_lagoon;
    const gHex = rHex(applied.accentColor, p.pearlGlow);
    if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.shell);
    if (matByName.mat_clam_rib) matByName.mat_clam_rib.color.set(p.shellRib);
    if (matByName.mat_clam_nacre) matByName.mat_clam_nacre.color.set(p.nacre);
    if (matByName.mat_clam_mantle) matByName.mat_clam_mantle.color.set(p.mantle);
    if (matByName.mat_clam_stone) matByName.mat_clam_stone.color.set(p.sandStone);
    if (matByName.mat_clam_kelp) matByName.mat_clam_kelp.color.set(p.kelp);
    if (matByName.mat_clam_brass) matByName.mat_clam_brass.color.set(p.brass);
    if (matByName.mat_clam_pearl) {
      matByName.mat_clam_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_clam_pearl, gHex, 0.22);
      setNightEmissive(matByName.mat_clam_pearl, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(26, 16);

  // Grounded coastal seabed plinth so the curved lower valve seats stably on y = 0
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [0.94, 0],
    [1.00, L.plinthH * 0.42],
    [0.92, L.plinthH * 0.88],
    [0.74, L.plinthH],
    [0, L.plinthH]
  ], radialSeg, [L.w * 0.42, 1, L.d * 0.42]);
  const plinthMesh = markNamedPart(makeMesh('clam_seabed_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Coastal pebbles tucked around plinth perimeter
  const pebbleGeo = makeSmoothBlob(L.rPebble, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 11
  });
  const pebbleSpots = [
    [-L.w * 0.34, L.d * 0.24, 0.92],
    [L.w * 0.36, L.d * 0.20, 1.08],
    [-L.w * 0.32, -L.d * 0.28, 0.84],
    [L.w * 0.30, -L.d * 0.30, 0.96]
  ];
  for (const [idx, spot] of pebbleSpots.entries()) {
    const peb = makeMesh(`clam_pebble_${idx + 1}`, pebbleGeo, matStone);
    const sc = spot[2];
    peb.scale.set(sc, sc, sc);
    peb.position.set(spot[0], L.rPebble * 0.46 * sc, spot[1]);
    peb.rotation.set((rand() - 0.5) * 0.10, idx * 1.15, (rand() - 0.5) * 0.10);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Hollow watertight double-walled lower shell valve
  const lowerBowlGeo = makeLatheProfile([
    [0, L.plinthH * 0.55],
    [0.42, L.plinthH * 0.62],
    [0.76, L.plinthH + L.baseH * 0.26],
    [0.96, L.plinthH + L.baseH * 0.64],
    [1.00, L.plinthH + L.baseH * 0.92],
    [0.95, L.plinthH + L.baseH * 1.00],
    [0.86, L.plinthH + L.baseH * 0.94],
    [0.78, L.plinthH + L.baseH * 0.56],
    [0.52, L.plinthH + L.baseH * 0.28],
    [0, L.plinthH + L.baseH * 0.22]
  ], radialSeg, [L.w * 0.50, 1, L.d * 0.50]);
  const lowerBowlMesh = markNamedPart(makeMesh('clam_lower_shell', lowerBowlGeo, matShell));
  animGroup.add(lowerBowlMesh);
  lowerBowlGeo.dispose();

  // Gleaming mother-of-pearl inner lining basin (stepped cleanly inside lower bowl)
  const lowerNacreGeo = makeLatheProfile([
    [0, L.plinthH + L.baseH * 0.25],
    [0.50, L.plinthH + L.baseH * 0.31],
    [0.74, L.plinthH + L.baseH * 0.58],
    [0.83, L.plinthH + L.baseH * 0.91],
    [0.77, L.plinthH + L.baseH * 0.92],
    [0.68, L.plinthH + L.baseH * 0.58],
    [0.45, L.plinthH + L.baseH * 0.35],
    [0, L.plinthH + L.baseH * 0.30]
  ], radialSeg, [L.w * 0.49, 1, L.d * 0.49]);
  const lowerNacreMesh = markNamedPart(makeMesh('clam_lower_nacre', lowerNacreGeo, matNacre));
  animGroup.add(lowerNacreMesh);
  lowerNacreGeo.dispose();

  // 7 radial fluted shell ribs + chunky scalloped rim beads on lower valve
  const rimBeadGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 23
  });
  const ribAngles = [-1.05, -0.70, -0.35, 0.0, 0.35, 0.70, 1.05];
  for (const [i, ang] of ribAngles.entries()) {
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const rxRim = L.w * 0.49 * sinA;
    const rzRim = L.d * 0.49 * cosA;
    const ribPts = [
      [sinA * L.w * 0.07, L.hingeY - 0.06 * S, L.hingeZ + 0.03 * S],
      [rxRim * 0.42, L.plinthH + L.baseH * 0.14, L.hingeZ * 0.45 + rzRim * 0.38],
      [rxRim * 0.80, L.plinthH + L.baseH * 0.40, rzRim * 0.80],
      [rxRim * 0.98, L.plinthH + L.baseH * 0.86, rzRim * 0.98]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.018 * S, 0.028 * S, 0.034 * S, 0.030 * S], lodSeg(12, 8), lodSeg(8, 6));
    const ribMesh = makeMesh(`clam_lower_rib_${i + 1}`, ribGeo, matShellRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const bead = makeMesh(`clam_lower_scallop_${i + 1}`, rimBeadGeo, matShellRib);
    bead.position.set(rxRim * 0.99, L.plinthH + L.baseH * 0.91, rzRim * 0.99);
    bead.rotation.y = ang;
    animGroup.add(bead);
  }
  rimBeadGeo.dispose();

  // Rear umbo beak, twin hinge ears, and brushed coastal hinge bridge
  const umboGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.5, scaleX: 1.45, scaleY: 0.88, scaleZ: 0.95, seed: 31
  });
  const lowerUmbo = markNamedPart(makeMesh('clam_umbo_lower', umboGeo, matShellRib));
  lowerUmbo.position.set(0, L.hingeY - 0.055 * S, L.hingeZ - 0.025 * S);
  animGroup.add(lowerUmbo);
  umboGeo.dispose();

  const hingeEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.075 * S, 0.078 * S, 0.018 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`clam_hinge_ear_${sx > 0 ? 'l' : 'r'}`, hingeEarGeo, matBrass);
    ear.position.set(sx * L.w * 0.16, L.hingeY - 0.01 * S, L.hingeZ - 0.008 * S);
    animGroup.add(ear);
  }
  hingeEarGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.w * 0.21],
    [0.022 * S, -L.w * 0.21],
    [0.026 * S, -L.w * 0.16],
    [0.026 * S, L.w * 0.16],
    [0.022 * S, L.w * 0.21],
    [0, L.w * 0.21]
  ], 12);
  const hingePin = markNamedPart(makeMesh('clam_hinge_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ - 0.008 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Interior velvety mantle cushion + scalloped vinyl frills
  const mantleBedGeo = makeSmoothBlob(L.w * 0.28, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.18, scaleY: 0.34, scaleZ: 0.88, seed: 41
  });
  const mantleBed = markNamedPart(makeMesh('clam_mantle_bed', mantleBedGeo, matMantle));
  mantleBed.position.set(0, L.plinthH + L.baseH * 0.44, 0.02 * S);
  animGroup.add(mantleBed);
  mantleBedGeo.dispose();

  const frillGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.32, scaleY: 0.55, scaleZ: 0.92, seed: 53
  });
  const frillAngles = [-0.95, -0.62, -0.30, 0.0, 0.30, 0.62, 0.95];
  for (const [fi, fang] of frillAngles.entries()) {
    const frill = makeMesh(`clam_mantle_frill_${fi + 1}`, frillGeo, matMantle);
    frill.position.set(
      Math.sin(fang) * L.w * 0.35,
      L.plinthH + L.baseH * 0.68,
      Math.cos(fang) * L.d * 0.34
    );
    frill.rotation.set(0.18 + (rand() - 0.5) * 0.08, fang, (rand() - 0.5) * 0.10);
    animGroup.add(frill);
  }
  frillGeo.dispose();

  // Reusable watertight barnacle cone geometry for structure toggle
  const barnacleGeo = makeLatheProfile([
    [0, 0],
    [L.rBarnacle, 0],
    [L.rBarnacle * 0.86, L.rBarnacle * 0.58],
    [L.rBarnacle * 0.62, L.rBarnacle * 1.10],
    [L.rBarnacle * 0.44, L.rBarnacle * 1.06],
    [L.rBarnacle * 0.36, L.rBarnacle * 0.68],
    [0, L.rBarnacle * 0.62]
  ], 10);

  if (L.hasPearlAndBarnacles) {
    // Fluted nacre cradle + luminous hero pearl + filigree collar
    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rPearl * 0.82, 0],
      [L.rPearl * 1.04, L.rPearl * 0.38],
      [L.rPearl * 0.92, L.rPearl * 0.54],
      [L.rPearl * 0.68, L.rPearl * 0.32],
      [0, L.rPearl * 0.24]
    ], 16);
    const cradleMesh = markNamedPart(makeMesh('clam_pearl_cradle', cradleGeo, matNacre));
    cradleMesh.position.set(0, L.plinthH + L.baseH * 0.46, 0.02 * S);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(22, 14), lodSeg(16, 12));
    const pearlMesh = markNamedPart(makeMesh('clam_pearl_core', pearlGeo, matPearl, false));
    pearlMesh.position.set(0, L.plinthH + L.baseH * 0.56 + L.rPearl * 0.68, 0.02 * S);
    animGroup.add(pearlMesh);
    pearlGeo.dispose();

    const pearlRingGeo = new THREE.TorusGeometry(L.rPearl * 0.86, 0.010 * S, 8, 18);
    const pearlRing = makeMesh('clam_pearl_collar', pearlRingGeo, matBrass);
    pearlRing.rotation.x = Math.PI * 0.5;
    pearlRing.position.set(0, L.plinthH + L.baseH * 0.53, 0.02 * S);
    animGroup.add(pearlRing);
    pearlRingGeo.dispose();

    // Asymmetric lower-flank barnacle cluster
    const lowerBarnacles = [
      [-L.w * 0.41, L.plinthH + L.baseH * 0.34, L.d * 0.12, 1.05, 0.15, 0.62],
      [-L.w * 0.36, L.plinthH + L.baseH * 0.22, L.d * 0.22, 0.78, 0.24, 0.52],
      [L.w * 0.37, L.plinthH + L.baseH * 0.16, -L.d * 0.18, 0.88, -0.22, -0.48]
    ];
    for (const [bi, b] of lowerBarnacles.entries()) {
      const bm = makeMesh(`clam_lower_barnacle_${bi + 1}`, barnacleGeo, matStone);
      bm.position.set(b[0], b[1], b[2]);
      bm.scale.set(b[3], b[3], b[3]);
      bm.rotation.set(b[4], bi * 0.9, b[5]);
      animGroup.add(bm);
    }

    // Asymmetric coastal kelp fronds tucked beside right-rear plinth (clear of lid arc)
    const kelpPtsA = [
      [L.w * 0.36, L.plinthH * 0.5, -L.d * 0.22],
      [L.w * 0.46, L.plinthH + 0.10 * S, -L.d * 0.20],
      [L.w * 0.50, L.plinthH + 0.22 * S, -L.d * 0.14],
      [L.w * 0.47, L.plinthH + 0.31 * S, -L.d * 0.08]
    ];
    const kelpGeoA = makeTaperedTube(kelpPtsA, [0.024 * S, 0.032 * S, 0.026 * S, 0.008 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    });
    const kelpA = markNamedPart(makeMesh('clam_kelp_frond_1', kelpGeoA, matKelp));
    animGroup.add(kelpA);
    kelpGeoA.dispose();

    const kelpPtsB = [
      [L.w * 0.39, L.plinthH * 0.5, -L.d * 0.15],
      [L.w * 0.49, L.plinthH + 0.08 * S, -L.d * 0.10],
      [L.w * 0.53, L.plinthH + 0.17 * S, -L.d * 0.02]
    ];
    const kelpGeoB = makeTaperedTube(kelpPtsB, [0.020 * S, 0.026 * S, 0.007 * S], 10, 6, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    });
    const kelpB = makeMesh('clam_kelp_frond_2', kelpGeoB, matKelp);
    animGroup.add(kelpB);
    kelpGeoB.dispose();
  }

  // Zeroed rear hinge pivot for upper clam valve (opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });
  const lidCenterZ = -L.hingeZ;

  // Hollow watertight double-walled upper shell dome (generous interior clearance over pearl)
  const upperDomeGeo = makeLatheProfile([
    [0, L.lidH * 0.74],
    [0.46, L.lidH * 0.68],
    [0.74, L.lidH * 0.44],
    [0.86, L.lidH * 0.10],
    [0.95, 0.0],
    [1.00, L.lidH * 0.08],
    [0.94, L.lidH * 0.42],
    [0.72, L.lidH * 0.78],
    [0.38, L.lidH * 0.96],
    [0, L.lidH * 1.00]
  ], radialSeg, [L.w * 0.50, 1, L.d * 0.50]);
  const upperDomeMesh = markNamedPart(makeMesh('clam_upper_shell', upperDomeGeo, matShell));
  upperDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(upperDomeMesh);
  upperDomeGeo.dispose();

  // Inner nacre ceiling under upper dome
  const upperNacreGeo = makeLatheProfile([
    [0, L.lidH * 0.68],
    [0.42, L.lidH * 0.62],
    [0.68, L.lidH * 0.40],
    [0.80, L.lidH * 0.11],
    [0.84, L.lidH * 0.12],
    [0.72, L.lidH * 0.43],
    [0.46, L.lidH * 0.66],
    [0, L.lidH * 0.71]
  ], radialSeg, [L.w * 0.49, 1, L.d * 0.49]);
  const upperNacreMesh = markNamedPart(makeMesh('clam_upper_nacre', upperNacreGeo, matNacre));
  upperNacreMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(upperNacreMesh);
  upperNacreGeo.dispose();

  // 7 sculpted radial fluted ribs + scalloped rim beads on upper valve
  const upperBeadGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 67
  });
  for (const [i, ang] of ribAngles.entries()) {
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const rxRim = L.w * 0.49 * sinA;
    const rzRim = lidCenterZ + L.d * 0.49 * cosA;
    const uRibPts = [
      [sinA * L.w * 0.07, 0.03 * S, 0.02 * S],
      [rxRim * 0.40, L.lidH * 0.90, lidCenterZ * 0.52 + (rzRim - lidCenterZ) * 0.36],
      [rxRim * 0.78, L.lidH * 0.62, lidCenterZ + (rzRim - lidCenterZ) * 0.78],
      [rxRim * 0.98, L.lidH * 0.12, rzRim]
    ];
    const uRibGeo = makeTaperedTube(uRibPts, [0.018 * S, 0.030 * S, 0.034 * S, 0.030 * S], lodSeg(12, 8), lodSeg(8, 6));
    const uRibMesh = makeMesh(`clam_upper_rib_${i + 1}`, uRibGeo, matShellRib);
    lidOffset.add(uRibMesh);
    uRibGeo.dispose();

    const uBead = makeMesh(`clam_upper_scallop_${i + 1}`, upperBeadGeo, matShellRib);
    uBead.position.set(rxRim * 0.99, L.lidH * 0.08, rzRim);
    uBead.rotation.y = ang;
    lidOffset.add(uBead);
  }
  upperBeadGeo.dispose();

  // Upper rear umbo crest for back_34 richness
  const upperUmboGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 1.42, scaleY: 0.80, scaleZ: 0.92, seed: 73
  });
  const upperUmbo = markNamedPart(makeMesh('clam_umbo_upper', upperUmboGeo, matShellRib));
  upperUmbo.position.set(0, 0.045 * S, -0.015 * S);
  lidOffset.add(upperUmbo);
  upperUmboGeo.dispose();

  // Asymmetric upper-valve barnacles moving with lid
  if (L.hasPearlAndBarnacles) {
    const upperBarnacles = [
      [-L.w * 0.24, L.lidH * 0.72, lidCenterZ - L.d * 0.08, 0.85, -0.18, 0.38],
      [-L.w * 0.30, L.lidH * 0.56, lidCenterZ + L.d * 0.04, 0.64, 0.14, 0.48]
    ];
    for (const [ubi, ub] of upperBarnacles.entries()) {
      const ubm = makeMesh(`clam_upper_barnacle_${ubi + 1}`, barnacleGeo, matStone);
      ubm.position.set(ub[0], ub[1], ub[2]);
      ubm.scale.set(ub[3], ub[3], ub[3]);
      ubm.rotation.set(ub[4], ubi * 1.2, ub[5]);
      lidOffset.add(ubm);
    }
  }
  barnacleGeo.dispose();

  // Circular iridescent shell crest medallion mounted on upper dome crown
  const matShellDecal = makeCanvasDecal('mat_clam_crest_decal', (ctx2d, cw, ch) => {
    const cx = cw * 0.5;
    const cy = ch * 0.5;
    const rMax = cw * 0.46;
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.12, cx, cy, rMax);
    grad.addColorStop(0, '#FFF6E5');
    grad.addColorStop(0.55, '#E8B9A6');
    grad.addColorStop(1, '#B86E58');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 7; k++) {
      const a = -Math.PI * 0.82 + (k / 6) * Math.PI * 0.64;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + rMax * 0.45);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.68, cy + Math.sin(a) * rMax * 0.68);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.22 });

  const decalDiam = Math.min(L.w, L.d) * 0.26;
  mountSurfaceDecal('clam_crown_medallion', upperDomeMesh, matShellDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Strongly-bound sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.baseH * 0.56, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, lidCenterZ], [0, 0, 0], {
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