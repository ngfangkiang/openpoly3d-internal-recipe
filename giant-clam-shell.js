// Asset: giant_clam_shell | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi giant pearl clam with hinged vaulted shell, radial fluted ribs, ruffled mantle, luminous core pearl, and asymmetric reef accents.
export const meta = {
  id: 'giant_clam_shell',
  name: 'Giant Pearl Clam Shell',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.74,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['ocean', 'underwater', 'clam', 'shell', 'pearl', 'reef', 'treasure', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower clam mantle cavity for giant pearl, loot drops, or glowing pickups',
    top_stack: 'Top crest of upper clam shell valve for stacking starfish, lanterns, or small reef props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_nacre',
      options: ['coral_nacre', 'abyssal_amethyst', 'golden_reef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.36,
      step: 0.04
    },
    hasPearlAndCoral: {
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
      label: 'Coral Nacre Pearl Clam',
      values: { colorway: 'coral_nacre', accentColor: '', shellWidth: 1.08, hasPearlAndCoral: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Abyssal Clam',
      values: { colorway: 'abyssal_amethyst', accentColor: '', shellWidth: 0.80, hasPearlAndCoral: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Reef Clam',
      values: { colorway: 'golden_reef', accentColor: '', shellWidth: 1.36, hasPearlAndCoral: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Clam',
      values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', shellWidth: 1.12, hasPearlAndCoral: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reef Shell',
      values: { colorway: 'golden_reef', accentColor: '#FF9E2C', shellWidth: 1.24, hasPearlAndCoral: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sunken_barnacle_anchor',
    'glowing_reef_lantern',
    'woven_shell_basket',
    'coastal_driftwood_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_nacre', 'abyssal_amethyst', 'golden_reef'], 'coral_nacre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 0.80, 1.36, 1.08);
  const hasPearlAndCoral = options.hasPearlAndCoral !== undefined ? Boolean(options.hasPearlAndCoral) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasPearlAndCoral, openAmount, nightMode, scale: scaleVal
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
    coral_nacre: {
      shellOuter: '#E6D4BE',
      shellRib: '#D7BEA2',
      shellInner: '#FFEAE3',
      mantle: '#D95B7A',
      reefRock: '#6E7A84',
      sand: '#DFC08A',
      coral: '#FF6B5A',
      brass: '#D4A24C',
      pearl: '#FFF8EE',
      dayGlow: '#FF9E2C',
      nightGlow: '#FF3B6B'
    },
    abyssal_amethyst: {
      shellOuter: '#61567E',
      shellRib: '#4B4166',
      shellInner: '#DFD6FF',
      mantle: '#4C3E99',
      reefRock: '#434B5C',
      sand: '#7C8596',
      coral: '#35B8AE',
      brass: '#A0AEBF',
      pearl: '#EBFBFF',
      dayGlow: '#4AC8FF',
      nightGlow: '#00E5FF'
    },
    golden_reef: {
      shellOuter: '#D9B67E',
      shellRib: '#C29A5C',
      shellInner: '#FFF4D8',
      mantle: '#C65A3A',
      reefRock: '#7A7263',
      sand: '#E4C788',
      coral: '#48A868',
      brass: '#E6B84C',
      pearl: '#FFF9DE',
      dayGlow: '#FFB84D',
      nightGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_nacre;
  const nightGlowHex = resolveHex(accentColor, pal.nightGlow);
  const dayGlowHex = resolveHex(accentColor, pal.dayGlow);

  const S = scaleVal;
  const halfW = shellWidth * 0.5 * S;
  const halfD = shellWidth * 0.42 * S;
  const plinthH = 0.085 * S;
  const rPlinth = Math.max(halfW, halfD) * 1.12;
  const lowerDepth = 0.24 * S;
  const upperDepth = 0.26 * S;
  const rimY = plinthH + lowerDepth - 0.032 * S;
  const hingeY = rimY + 0.008 * S;
  const hingeZ = -halfD * 0.90;
  const hingeForwardZ = halfD * 0.90;
  const cavityFloorY = rimY - lowerDepth * 0.72;
  const rPearl = 0.135 * S;
  const pearlY = cavityFloorY + rPearl * 0.96 + 0.025 * S;
  const pearlZ = 0.02 * S;
  const ribCount = 7;

  const L = strictLayout({
    S, halfW, halfD, plinthH, rPlinth, lowerDepth, upperDepth,
    rimY, hingeY, hingeZ, hingeForwardZ, cavityFloorY, rPearl, pearlY, pearlZ, ribCount
  });

  const matShellOuter = makeMat('mat_clam_shell_outer', 'stone_mineral', {
    color: pal.shellOuter, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matShellRib = makeMat('mat_clam_shell_rib', 'secondary_trim', {
    color: pal.shellRib, roughness: 0.76, metalness: 0.03, microKind: 'stone'
  });
  const matShellInner = makeMat('mat_clam_nacre', 'primary_surface', {
    color: pal.shellInner, roughness: 0.28, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.16, surfaceFinish: 'glossy'
  });
  const matMantle = makeMat('mat_clam_mantle', 'organic_skin', {
    color: pal.mantle, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
  });
  const matReefRock = makeMat('mat_reef_rock', 'stone_mineral', {
    color: pal.reefRock, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.92, metalness: 0.01, microKind: 'stone'
  });
  const matCoral = makeMat('mat_reef_coral', 'cloth_accent', {
    color: pal.coral, roughness: 0.60, metalness: 0.02, microKind: 'cork'
  });
  const matBrass = makeMat('mat_clam_hinge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPearl = makeMat('mat_clam_pearl', 'emissive_core', {
    color: pal.pearl,
    roughness: 0.10,
    metalness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    emissive: nightMode ? nightGlowHex : dayGlowHex,
    emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: dayGlowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: nightGlowHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_nacre;
    const dHex = rHex(applied.accentColor, p.dayGlow);
    const nHex = rHex(applied.accentColor, p.nightGlow);
    if (matByName.mat_clam_shell_outer) matByName.mat_clam_shell_outer.color.set(p.shellOuter);
    if (matByName.mat_clam_shell_rib) matByName.mat_clam_shell_rib.color.set(p.shellRib);
    if (matByName.mat_clam_nacre) matByName.mat_clam_nacre.color.set(p.shellInner);
    if (matByName.mat_clam_mantle) matByName.mat_clam_mantle.color.set(p.mantle);
    if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.reefRock);
    if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_clam_hinge_brass) matByName.mat_clam_hinge_brass.color.set(p.brass);
    if (matByName.mat_clam_pearl) {
      matByName.mat_clam_pearl.color.set(p.pearl);
      setDayEmissive(matByName.mat_clam_pearl, dHex, 0.22);
      setNightEmissive(matByName.mat_clam_pearl, nHex, 1.30);
    }
  });

  // 1. Seabed Plinth & Reef Stones (flat bottom seated strictly at y = 0)
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.95, L.plinthH * 0.72],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH * 0.98]
  ], lodSeg(24, 16), [1.0, 1.0, 0.92]);
  const plinthMesh = markNamedPart(makeMesh('reef_sand_plinth', plinthGeo, matSand));
  plinthMesh.position.set(0, 0, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneSpecs = [
    [-L.halfW * 0.82, 0.055 * S, -L.halfD * 0.56, 0.115 * S, 1.25, 0.65, 1.05, 11],
    [L.halfW * 0.84, 0.062 * S, -L.halfD * 0.42, 0.125 * S, 1.15, 0.72, 1.10, 17],
    [-L.halfW * 0.76, 0.048 * S, L.halfD * 0.66, 0.095 * S, 1.30, 0.58, 0.92, 23],
    [L.halfW * 0.72, 0.052 * S, L.halfD * 0.68, 0.105 * S, 1.18, 0.62, 1.00, 29],
    [0, 0.068 * S, -L.halfD * 0.98, 0.13 * S, 1.45, 0.68, 0.85, 37]
  ];
  for (const [idx, sp] of stoneSpecs.entries()) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp[3], {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: sp[4], scaleY: sp[5], scaleZ: sp[6], seed: sp[7]
    })));
    const rock = makeMesh(`reef_stone_${idx + 1}`, rockGeo, matReefRock);
    rock.position.set(sp[0], sp[1], sp[2]);
    rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // 2. Lower Clam Valve (Watertight Double-Walled Hollow Concave Bowl)
  const lowerShellGeo = makeLatheProfile([
    [0, -L.lowerDepth],
    [0.26, -L.lowerDepth * 0.97],
    [0.58, -L.lowerDepth * 0.82],
    [0.84, -L.lowerDepth * 0.50],
    [0.98, -L.lowerDepth * 0.16],
    [1.00, 0.0],
    [0.96, 0.022 * S],
    [0.89, 0.008 * S],
    [0.76, -L.lowerDepth * 0.30],
    [0.50, -L.lowerDepth * 0.58],
    [0.22, -L.lowerDepth * 0.71],
    [0, -L.lowerDepth * 0.74]
  ], lodSeg(26, 18), [L.halfW, 1.0, L.halfD]);
  const lowerShellMesh = markNamedPart(makeMesh('clam_lower_shell', lowerShellGeo, matShellOuter));
  lowerShellMesh.position.set(0, L.rimY, 0);
  animGroup.add(lowerShellMesh);
  lowerShellGeo.dispose();

  // Lower Nacre Inner Dish Lining (stepped cleanly inside cavity, zero Z-fighting)
  const lowerNacreGeo = makeLatheProfile([
    [0, -L.lowerDepth * 0.69],
    [0.24, -L.lowerDepth * 0.66],
    [0.50, -L.lowerDepth * 0.53],
    [0.74, -L.lowerDepth * 0.25],
    [0.85, -0.004 * S],
    [0.82, 0.008 * S],
    [0.68, -L.lowerDepth * 0.21],
    [0.44, -L.lowerDepth * 0.48],
    [0.18, -L.lowerDepth * 0.61],
    [0, -L.lowerDepth * 0.64]
  ], lodSeg(22, 16), [L.halfW * 0.99, 1.0, L.halfD * 0.99]);
  const lowerNacreMesh = markNamedPart(makeMesh('clam_lower_nacre', lowerNacreGeo, matShellInner));
  lowerNacreMesh.position.set(0, L.rimY, 0);
  animGroup.add(lowerNacreMesh);
  lowerNacreGeo.dispose();

  // Ruffled Velvet Mantle Ring hugging inner lower rim
  const mantlePts = [];
  const mantleRadii = [];
  const mantleSamples = 28;
  for (let i = 0; i < mantleSamples; i++) {
    const theta = (i / mantleSamples) * Math.PI * 2;
    const wave = Math.sin(theta * 7);
    const rx = L.halfW * (0.83 + 0.045 * wave);
    const rz = L.halfD * (0.82 + 0.045 * wave);
    const my = L.rimY - 0.012 * S + 0.018 * S * Math.cos(theta * 7);
    mantlePts.push([Math.sin(theta) * rx, my, Math.cos(theta) * rz]);
    mantleRadii.push((0.030 + 0.008 * Math.abs(wave)) * S);
  }
  const mantleGeo = makeTaperedTube(mantlePts, mantleRadii, lodSeg(32, 20), lodSeg(8, 6), {
    closed: true, profile: 'round'
  });
  const mantleMesh = markNamedPart(makeMesh('clam_mantle_ruffle', mantleGeo, matMantle));
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  // Lower Radial Fluted Shell Ribs + Scalloped Rim Scutes
  const lobeGeo = makeSmoothBlob(0.048 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 5
  });
  const halfRibSpan = Math.floor(L.ribCount / 2);
  for (let i = -halfRibSpan; i <= halfRibSpan; i++) {
    const frac = i / halfRibSpan;
    const ang = frac * 1.12;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const ribPts = [
      [sinA * L.halfW * 0.14, L.rimY - L.lowerDepth * 0.56, -L.halfD * 0.84],
      [sinA * L.halfW * 0.42, L.rimY - L.lowerDepth * 0.82, -L.halfD * 0.34 + cosA * L.halfD * 0.25],
      [sinA * L.halfW * 0.72, L.rimY - L.lowerDepth * 0.64, -L.halfD * 0.12 + cosA * L.halfD * 0.72],
      [sinA * L.halfW * 0.94, L.rimY - L.lowerDepth * 0.24, cosA * L.halfD * 0.96],
      [sinA * L.halfW * 1.01, L.rimY + 0.004 * S, cosA * L.halfD * 1.02]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.032 * S, 0.044 * S, 0.052 * S, 0.042 * S], lodSeg(10, 6), lodSeg(8, 6), {
      profile: 'd_trim', aspect: 0.78, capEnds: true
    });
    const rib = makeMesh(`clam_lower_rib_${i + halfRibSpan + 1}`, ribGeo, matShellRib);
    animGroup.add(rib);
    ribGeo.dispose();

    const lobe = makeMesh(`clam_lower_scute_${i + halfRibSpan + 1}`, lobeGeo, matShellOuter);
    lobe.position.set(sinA * L.halfW * 0.99, L.rimY + 0.008 * S, cosA * L.halfD * 1.00);
    lobe.rotation.y = ang;
    animGroup.add(lobe);
  }

  // Rear Umbo Boss & Twin Brass Hinge Knuckles (Back-3/4 Detail)
  const umboLowerGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.55, scaleY: 0.75, scaleZ: 0.95, seed: 13
  });
  const umboLower = markNamedPart(makeMesh('clam_lower_umbo', umboLowerGeo, matShellRib));
  umboLower.position.set(0, L.rimY - 0.065 * S, L.hingeZ - 0.015 * S);
  animGroup.add(umboLower);
  umboLowerGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.058 * S, 0.072 * S, 0.014 * S, 2, 2.5));
  for (const [kIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const kn = makeMesh(`clam_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matBrass);
    kn.position.set(sx[0] * L.halfW * 0.24, L.hingeY - 0.016 * S, L.hingeZ - 0.010 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 3. Giant Luminous Pearl + Asymmetric Coral & Starfish (Structure Toggle)
  if (hasPearlAndCoral) {
    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rPearl * 0.85, 0],
      [L.rPearl * 0.96, 0.028 * S],
      [L.rPearl * 0.84, 0.056 * S],
      [L.rPearl * 0.56, 0.040 * S],
      [0, 0.032 * S]
    ], lodSeg(16, 12));
    const cradleMesh = markNamedPart(makeMesh('clam_pearl_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.cavityFloorY + 0.008 * S, L.pearlZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pearlY, L.pearlZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    }));
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, lodSeg(20, 14), lodSeg(14, 10));
    const pearlMesh = markNamedPart(makeMesh('clam_hero_pearl', pearlGeo, matPearl));
    corePivot.add(pearlMesh);
    pearlGeo.dispose();

    const rMiniPearl = L.rPearl * 0.30;
    const miniPearlGeo = new THREE.SphereGeometry(rMiniPearl, 12, 8);
    for (const [mIdx, mx, mz] of [[1, -L.rPearl * 1.18, 0.06 * S], [2, L.rPearl * 1.12, 0.04 * S], [3, -L.rPearl * 0.35, L.rPearl * 1.15]]) {
      const mp = makeMesh(`clam_mini_pearl_${mIdx}`, miniPearlGeo, matShellInner);
      mp.position.set(mx, L.cavityFloorY + rMiniPearl + 0.018 * S, L.pearlZ + mz);
      animGroup.add(mp);
    }
    miniPearlGeo.dispose();

    // Asymmetric Left-Side Staghorn Coral Cluster on Plinth
    const coralBaseX = L.halfW * 0.88;
    const coralBaseZ = L.halfD * 0.16;
    const coralBranches = [
      [[coralBaseX, L.plinthH * 0.65, coralBaseZ], [coralBaseX + 0.04 * S, L.plinthH + 0.14 * S, coralBaseZ + 0.02 * S], [coralBaseX + 0.09 * S, L.plinthH + 0.25 * S, coralBaseZ + 0.05 * S]],
      [[coralBaseX, L.plinthH * 0.65, coralBaseZ], [coralBaseX - 0.03 * S, L.plinthH + 0.12 * S, coralBaseZ - 0.05 * S], [coralBaseX - 0.06 * S, L.plinthH + 0.21 * S, coralBaseZ - 0.09 * S]],
      [[coralBaseX + 0.02 * S, L.plinthH * 0.68, coralBaseZ + 0.02 * S], [coralBaseX + 0.07 * S, L.plinthH + 0.09 * S, coralBaseZ - 0.04 * S], [coralBaseX + 0.11 * S, L.plinthH + 0.16 * S, coralBaseZ - 0.06 * S]]
    ];
    for (const [cIdx, pts] of coralBranches.entries()) {
      const brGeo = makeTaperedTube(pts, [0.032 * S, 0.024 * S, 0.016 * S], 8, 7, { capEnds: true });
      const br = makeMesh(`reef_coral_branch_${cIdx + 1}`, brGeo, matCoral);
      animGroup.add(br);
      brGeo.dispose();
    }

    // Asymmetric Right-Front Chunky Vinyl Starfish
    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const r = (k % 2 === 0 ? 0.092 : 0.042) * S;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const starfish = markNamedPart(makeMesh('reef_starfish', starGeo, matCoral));
    starfish.position.set(-L.halfW * 0.72, L.plinthH + 0.016 * S, L.halfD * 0.66);
    starfish.rotation.set(0.18, 0.42, -0.14);
    animGroup.add(starfish);
    starGeo.dispose();
  }

  // 4. Hinged Upper Clam Valve (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  // Upper Hollow Vaulted Shell (Watertight, outward-facing normals, zero negative scale)
  const upperShellGeo = makeLatheProfile([
    [0, L.upperDepth * 0.74],
    [0.22, L.upperDepth * 0.71],
    [0.50, L.upperDepth * 0.58],
    [0.76, L.upperDepth * 0.30],
    [0.89, -0.008 * S],
    [0.96, -0.022 * S],
    [1.00, 0.0],
    [0.98, L.upperDepth * 0.16],
    [0.84, L.upperDepth * 0.50],
    [0.58, L.upperDepth * 0.82],
    [0.26, L.upperDepth * 0.97],
    [0, L.upperDepth]
  ], lodSeg(26, 18), [L.halfW, 1.0, L.halfD]);
  const upperShellMesh = markNamedPart(makeMesh('clam_upper_shell', upperShellGeo, matShellOuter));
  upperShellMesh.position.set(0, 0, L.hingeForwardZ);
  lidOffset.add(upperShellMesh);
  upperShellGeo.dispose();

  // Upper Inner Nacre Ceiling Lining
  const upperNacreGeo = makeLatheProfile([
    [0, L.upperDepth * 0.64],
    [0.18, L.upperDepth * 0.61],
    [0.44, L.upperDepth * 0.48],
    [0.68, L.upperDepth * 0.21],
    [0.82, -0.008 * S],
    [0.85, 0.004 * S],
    [0.74, L.upperDepth * 0.25],
    [0.50, L.upperDepth * 0.53],
    [0.24, L.upperDepth * 0.66],
    [0, L.upperDepth * 0.69]
  ], lodSeg(22, 16), [L.halfW * 0.99, 1.0, L.halfD * 0.99]);
  const upperNacreMesh = markNamedPart(makeMesh('clam_upper_nacre', upperNacreGeo, matShellInner));
  upperNacreMesh.position.set(0, 0, L.hingeForwardZ);
  lidOffset.add(upperNacreMesh);
  upperNacreGeo.dispose();

  // Upper Radial Fluted Ribs + Interlocking Scalloped Margin Scutes
  for (let i = -halfRibSpan; i <= halfRibSpan; i++) {
    const frac = i / halfRibSpan;
    const ang = frac * 1.12;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const ribPts = [
      [sinA * L.halfW * 0.14, L.upperDepth * 0.52, L.hingeForwardZ - L.halfD * 0.84],
      [sinA * L.halfW * 0.42, L.upperDepth * 0.84, L.hingeForwardZ - L.halfD * 0.34 + cosA * L.halfD * 0.25],
      [sinA * L.halfW * 0.72, L.upperDepth * 0.66, L.hingeForwardZ - L.halfD * 0.12 + cosA * L.halfD * 0.72],
      [sinA * L.halfW * 0.94, L.upperDepth * 0.24, L.hingeForwardZ + cosA * L.halfD * 0.96],
      [sinA * L.halfW * 1.01, -0.004 * S, L.hingeForwardZ + cosA * L.halfD * 1.02]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.032 * S, 0.044 * S, 0.052 * S, 0.042 * S], lodSeg(10, 6), lodSeg(8, 6), {
      profile: 'd_trim', aspect: 0.78, capEnds: true
    });
    const rib = makeMesh(`clam_upper_rib_${i + halfRibSpan + 1}`, ribGeo, matShellRib);
    lidOffset.add(rib);
    ribGeo.dispose();

    const lobe = makeMesh(`clam_upper_scute_${i + halfRibSpan + 1}`, lobeGeo, matShellOuter);
    lobe.position.set(sinA * L.halfW * 0.99, -0.008 * S, L.hingeForwardZ + cosA * L.halfD * 1.00);
    lobe.rotation.y = ang;
    lidOffset.add(lobe);
  }
  lobeGeo.dispose();

  // Upper Rear Umbo & Twin Brass Hinge Straps
  const umboUpperGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.55, scaleY: 0.78, scaleZ: 0.95, seed: 19
  });
  const umboUpper = markNamedPart(makeMesh('clam_upper_umbo', umboUpperGeo, matShellRib));
  umboUpper.position.set(0, 0.062 * S, -0.012 * S);
  lidOffset.add(umboUpper);
  umboUpperGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, 0.145 * S, 0.009 * S, 2, 2.6));
  for (const [sIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const strap = makeMesh(`clam_upper_hinge_strap_${sIdx + 1}`, strapGeo, matBrass);
    strap.position.set(sx[0] * L.halfW * 0.24, 0.058 * S, 0.048 * S);
    strap.rotation.x = -0.34;
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Asymmetric Barnacle Cluster on Upper-Left Flank (Top-Down & Back-3/4 Polish)
  if (hasPearlAndCoral) {
    const rBarnacle = 0.044 * S;
    const barnacleGeo = makeLatheProfile([
      [0, 0],
      [rBarnacle, 0],
      [rBarnacle * 0.88, rBarnacle * 0.55],
      [rBarnacle * 0.62, rBarnacle * 1.05],
      [rBarnacle * 0.44, rBarnacle * 1.05],
      [rBarnacle * 0.34, rBarnacle * 0.58],
      [0, rBarnacle * 0.52]
    ], 10);
    const b1 = makeMesh('clam_upper_barnacle_1', barnacleGeo, matReefRock);
    b1.position.set(L.halfW * 0.46, L.upperDepth * 0.72, L.hingeForwardZ - L.halfD * 0.24);
    b1.rotation.set(-0.22, 0.3, -0.45);
    lidOffset.add(b1);

    const b2 = makeMesh('clam_upper_barnacle_2', barnacleGeo, matReefRock);
    b2.position.set(L.halfW * 0.56, L.upperDepth * 0.60, L.hingeForwardZ - L.halfD * 0.14);
    b2.scale.setScalar(0.72);
    b2.rotation.set(-0.18, 1.1, -0.58);
    lidOffset.add(b2);
    barnacleGeo.dispose();
  }

  // Circular Nautical Pearl Seal Decal on Upper Shell Crown
  const matShellCrest = makeCanvasDecal('mat_clam_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.46);
    grad.addColorStop(0, '#FFF8E8');
    grad.addColorStop(0.55, '#D4A24C');
    grad.addColorStop(1, '#7A5424');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF3D4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#6B481B';
    ctx2d.lineWidth = 5;
    for (let r = -3; r <= 3; r++) {
      const a = -Math.PI * 0.5 + r * 0.26;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + w * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.04, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('clam_crown_crest', upperShellMesh, matShellCrest, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, L.pearlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperDepth, L.hingeForwardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clam_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_clam_lid',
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