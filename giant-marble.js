// Asset: giant_marble | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized giant cat's-eye glass marble obstacle with internal helical swirl ribbons, glowing core, and optional display cradle.
export const meta = {
  id: 'giant_marble',
  name: 'Giant Cat\'s-Eye Marble',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.8,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rolling_obstacle', 'customizable_colorway', 'night_glow'],
  sceneTags: ['marble', 'glass', 'sphere', 'toy', 'minigame', 'obstacle', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the giant marble for stacking flags, crowns, or status VFX',
    interior_socket: 'Center core of the marble for internal energy aura or pickup VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_catseye',
      options: ['ocean_catseye', 'emerald_dragon', 'cosmic_nebula']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    marbleDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.80,
      max: 1.50,
      step: 0.05
    },
    swirlCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitBands: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ocean Cat\'s-Eye Marble',
      values: { colorway: 'ocean_catseye', accentColor: '', marbleDiameter: 1.10, swirlCount: 4, hasDisplayCradle: true, hasOrbitBands: false, nightMode: false }
    },
    compact_min: {
      label: 'Free-Rolling Emerald Marble',
      values: { colorway: 'emerald_dragon', accentColor: '', marbleDiameter: 0.80, swirlCount: 3, hasDisplayCradle: false, hasOrbitBands: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Nebula Bumper Sphere',
      values: { colorway: 'cosmic_nebula', accentColor: '', marbleDiameter: 1.50, swirlCount: 6, hasDisplayCradle: true, hasOrbitBands: true, nightMode: false }
    },
    night_or_state: {
      label: 'Luminous Galaxy Marble',
      values: { colorway: 'cosmic_nebula', accentColor: '#00E5FF', marbleDiameter: 1.15, swirlCount: 5, hasDisplayCradle: true, hasOrbitBands: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Armored Arena Roller',
      values: { colorway: 'emerald_dragon', accentColor: '#FF9E2C', marbleDiameter: 1.25, swirlCount: 5, hasDisplayCradle: false, hasOrbitBands: true, nightMode: false }
    }
  },
  relatedAssets: [
    'marble_run_ramp_track',
    'bumper_pinball_post',
    'checkered_finish_arch',
    'gold_star_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_catseye', 'emerald_dragon', 'cosmic_nebula'], 'ocean_catseye');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const marbleDiameter = clamp(options.marbleDiameter, 0.80, 1.50, 1.10);
  const swirlCount = clampInt(options.swirlCount, 3, 6, 4);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hasOrbitBands = Boolean(options.hasOrbitBands);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, marbleDiameter, swirlCount, hasDisplayCradle, hasOrbitBands, nightMode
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
    ocean_catseye: {
      glass: '#BCEBFF',
      ribbonA: '#1E73E8',
      ribbonB: '#FFF5E1',
      filament: '#FF6B4A',
      core: '#00E5FF',
      cradle: '#8F5E38',
      brass: '#D9A74A',
      iron: '#3A434F'
    },
    emerald_dragon: {
      glass: '#C9F7E4',
      ribbonA: '#249E62',
      ribbonB: '#F7E7B4',
      filament: '#F29F3D',
      core: '#52FF9A',
      cradle: '#6E4726',
      brass: '#E0B24C',
      iron: '#343D46'
    },
    cosmic_nebula: {
      glass: '#D6CCFF',
      ribbonA: '#7038D4',
      ribbonB: '#FF4F87',
      filament: '#40E8FF',
      core: '#FF3B9A',
      cradle: '#4C5262',
      brass: '#C9D2E0',
      iron: '#2C313C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_catseye;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = marbleDiameter / 1.10;
  const rSphere = marbleDiameter * 0.5;
  const rInner = rSphere * 0.84;
  const rCore = rSphere * 0.17;
  const cradleH = 0.16 * S;
  const rCradleOuter = rSphere * 0.78;
  const rCradleInner = rSphere * 0.52;
  const bandClear = 0.016 * S;
  const rBand = rSphere + bandClear;
  const cradleSeatY = cradleH * 0.56 + Math.sqrt(Math.max(0.01, rSphere * rSphere - rCradleInner * rCradleInner));
  const sphereCenterY = hasDisplayCradle ? cradleSeatY : (rSphere + (hasOrbitBands ? bandClear * 0.85 : 0));
  const plaqueW = 0.28 * S;
  const plaqueH = 0.105 * S;

  const L = strictLayout({
    S,
    rSphere,
    rInner,
    rCore,
    cradleH,
    rCradleOuter,
    rCradleInner,
    bandClear,
    rBand,
    cradleSeatY,
    sphereCenterY,
    plaqueW,
    plaqueH,
    swirlCount,
    hasDisplayCradle,
    hasOrbitBands
  });

  const matGlass = makeMat('mat_marble_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    hdrMetalness: 0.18,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matRibbonA = makeMat('mat_marble_ribbon_a', 'primary_surface', {
    color: pal.ribbonA,
    roughness: 0.16,
    metalness: 0.08,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.12,
    aoAxis: 'radial'
  });
  const matRibbonB = makeMat('mat_marble_ribbon_b', 'cloth_accent', {
    color: pal.ribbonB,
    roughness: 0.22,
    metalness: 0.04,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.18,
    aoAxis: 'radial'
  });
  const matFilament = makeMat('mat_marble_filament', 'secondary_trim', {
    color: pal.filament,
    roughness: 0.18,
    metalness: 0.14,
    hdrClearcoat: 0.8,
    hdrClearcoatRoughness: 0.14
  });
  const matCore = makeMat('mat_marble_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCradle = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.cradle,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'cosmic_nebula' ? 'stone' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_marble_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_marble_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.82
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_catseye;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_marble_glass) matByName.mat_marble_glass.color.set(p.glass);
    if (matByName.mat_marble_ribbon_a) matByName.mat_marble_ribbon_a.color.set(p.ribbonA);
    if (matByName.mat_marble_ribbon_b) matByName.mat_marble_ribbon_b.color.set(p.ribbonB);
    if (matByName.mat_marble_filament) matByName.mat_marble_filament.color.set(p.filament);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.cradle);
    if (matByName.mat_marble_brass) matByName.mat_marble_brass.color.set(p.brass);
    if (matByName.mat_marble_iron) matByName.mat_marble_iron.color.set(p.iron);
    if (matByName.mat_marble_core) {
      matByName.mat_marble_core.color.set(cHex);
      setDayEmissive(matByName.mat_marble_core, cHex, 0.24);
      setNightEmissive(matByName.mat_marble_core, cHex, 1.45);
    }
  });

  const sphereRollPivot = markNamedPart(mountPivotAtLocal('sphere_roll_pivot', animGroup, [0, L.sphereCenterY, 0], {
    role: 'rolling_sphere',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x' }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', sphereRollPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  // Inner luminous faceted core crystal + twin orbit rings
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('marble_core_crystal', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.015 * L.S, 8, lodSeg(20, 12));
  for (const [rIdx, tiltX, tiltZ] of [[1, 0.62, 0.25], [2, -0.58, 1.15]]) {
    const coreRing = makeMesh(`marble_core_ring_${rIdx}`, coreRingGeo, matBrass, false);
    coreRing.rotation.set(tiltX, 0, tiltZ);
    corePivot.add(coreRing);
  }
  coreRingGeo.dispose();

  // Internal glass axis mantle connecting poles through the core
  const mantlePairs = [
    [0, -L.rInner * 0.92],
    [L.rCore * 0.36, -L.rInner * 0.84],
    [L.rCore * 0.24, -L.rInner * 0.42],
    [L.rCore * 0.56, 0],
    [L.rCore * 0.24, L.rInner * 0.42],
    [L.rCore * 0.36, L.rInner * 0.84],
    [0, L.rInner * 0.92]
  ];
  const mantleGeo = makeLatheProfile(mantlePairs, lodSeg(14, 10));
  const mantleMesh = markNamedPart(makeMesh('marble_inner_mantle', mantleGeo, matRibbonB, false));
  sphereRollPivot.add(mantleMesh);
  mantleGeo.dispose();

  // Cat's-eye helical glass ribbons & secondary contrast filaments
  const beadGeo = new THREE.SphereGeometry(0.026 * L.S, 10, 8);
  const segCount = 12;
  for (let i = 0; i < L.swirlCount; i++) {
    const baseAz = (i / L.swirlCount) * Math.PI * 2;
    const ribbonPts = [];
    const ribbonRadii = [];
    const filPts = [];
    const filRadii = [];

    for (let j = 0; j <= segCount; j++) {
      const t = j / segCount;
      const lat = (t - 0.5) * Math.PI * 0.90;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const twist = Math.sin(t * Math.PI) * 1.15 + (t - 0.5) * 1.65;
      const rad = L.rInner * (0.28 + 0.64 * Math.pow(cosLat, 0.72));
      const ang = baseAz + twist;

      ribbonPts.push([
        Math.cos(ang) * rad,
        sinLat * L.rInner * 0.92,
        Math.sin(ang) * rad
      ]);
      const env = Math.sin(t * Math.PI);
      ribbonRadii.push((0.024 + 0.048 * env) * L.S);

      const filAng = ang + 0.28;
      const filRad = rad * 0.78;
      filPts.push([
        Math.cos(filAng) * filRad,
        sinLat * L.rInner * 0.86,
        Math.sin(filAng) * filRad
      ]);
      filRadii.push((0.012 + 0.018 * env) * L.S);
    }

    const rMat = i % 2 === 0 ? matRibbonA : matRibbonB;
    const rGeo = makeTaperedTube(ribbonPts, ribbonRadii, lodSeg(20, 12), 8, {
      profile: 'ribbon',
      aspect: 2.5,
      capEnds: true
    });
    const rMesh = markNamedPart(makeMesh(`marble_swirl_${i + 1}`, rGeo, rMat, false));
    sphereRollPivot.add(rMesh);
    rGeo.dispose();

    const fGeo = makeTaperedTube(filPts, filRadii, lodSeg(16, 10), 6, {
      profile: 'round',
      capEnds: true
    });
    const fMesh = makeMesh(`marble_filament_${i + 1}`, fGeo, matFilament, false);
    sphereRollPivot.add(fMesh);
    fGeo.dispose();

    // Embedded iridescent seed beads seated along each swirl spine
    const midPt = ribbonPts[Math.floor(segCount * 0.5)];
    const bead = makeMesh(`marble_bead_${i + 1}`, beadGeo, i % 2 === 0 ? matFilament : matCore, false);
    bead.position.set(midPt[0], midPt[1], midPt[2]);
    sphereRollPivot.add(bead);
  }
  beadGeo.dispose();

  // Polar glassmaker pontil caps embedded at north & south poles
  const pontilPairs = [
    [0, 0],
    [0.068 * L.S, 0.004 * L.S],
    [0.056 * L.S, 0.018 * L.S],
    [0, 0.024 * L.S]
  ];
  const pontilGeo = makeLatheProfile(pontilPairs, lodSeg(14, 10));
  const pontilTop = makeMesh('marble_pontil_top', pontilGeo, matRibbonA, false);
  pontilTop.position.set(0, L.rInner * 0.90, 0);
  sphereRollPivot.add(pontilTop);

  const pontilBot = makeMesh('marble_pontil_bot', pontilGeo, matRibbonA, false);
  pontilBot.rotation.x = Math.PI;
  pontilBot.position.set(0, -L.rInner * 0.90, 0);
  sphereRollPivot.add(pontilBot);
  pontilGeo.dispose();

  // Subtle interior etched equatorial glass ring
  const etchRingGeo = new THREE.TorusGeometry(L.rInner * 0.94, 0.008 * L.S, 6, lodSeg(28, 16));
  const etchRing = makeMesh('marble_equator_etch', etchRingGeo, matRibbonB, false);
  etchRing.rotation.x = Math.PI * 0.5 + 0.14;
  etchRing.rotation.y = 0.22;
  sphereRollPivot.add(etchRing);
  etchRingGeo.dispose();

  // Watertight polished outer crystal glass shell (makeLatheProfile closed at both poles)
  const shellPts = [];
  const latSteps = lodSeg(18, 12);
  for (let k = 0; k <= latSteps; k++) {
    const u = k / latSteps;
    const phi = (u - 0.5) * Math.PI;
    const rx = (k === 0 || k === latSteps) ? 0 : Math.cos(phi) * L.rSphere;
    const ry = Math.sin(phi) * L.rSphere;
    shellPts.push([rx, ry]);
  }
  const glassShellGeo = makeLatheProfile(shellPts, lodSeg(28, 18));
  const glassShellMesh = markNamedPart(makeMesh('marble_glass_shell', glassShellGeo, matGlass, true));
  sphereRollPivot.add(glassShellMesh);
  glassShellGeo.dispose();

  // Optional armored brass gyro bumper bands for minigame arena silhouette
  if (L.hasOrbitBands) {
    const bandSegs = lodSeg(32, 18);
    const eqPts = [];
    const merPts = [];
    for (let k = 0; k < bandSegs; k++) {
      const a = (k / bandSegs) * Math.PI * 2;
      eqPts.push([Math.cos(a) * L.rBand, 0, Math.sin(a) * L.rBand]);
      merPts.push([Math.cos(a) * (L.rBand + 0.012 * L.S), Math.sin(a) * (L.rBand + 0.012 * L.S), 0]);
    }
    const eqGeo = bakeConvexEdgeHighlight(makeTaperedTube(eqPts, 0.022 * L.S, bandSegs, 8, {
      closed: true,
      profile: 'd_trim',
      aspect: 1.4,
      normalHint: [0, 1, 0]
    }));
    const eqBand = markNamedPart(makeMesh('marble_band_equator', eqGeo, matBrass));
    sphereRollPivot.add(eqBand);
    eqGeo.dispose();

    const merGeo = bakeConvexEdgeHighlight(makeTaperedTube(merPts, 0.018 * L.S, bandSegs, 8, {
      closed: true,
      profile: 'd_trim',
      aspect: 1.3,
      normalHint: [0, 0, 1]
    }));
    const merBand = markNamedPart(makeMesh('marble_band_meridian', merGeo, matIron));
    merBand.rotation.y = Math.PI * 0.25;
    sphereRollPivot.add(merBand);
    merGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, 0.068 * L.S, 0.044 * L.S, 0.014 * L.S, 2, 2.4));
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * L.S, 0)));
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const ang = sIdx * Math.PI * 0.5 + Math.PI * 0.25;
      const stud = makeMesh(`marble_bumper_stud_${sIdx + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(ang) * L.rBand, 0, Math.sin(ang) * L.rBand);
      stud.rotation.y = -ang + Math.PI * 0.5;
      sphereRollPivot.add(stud);

      if (sIdx % 2 === 0) {
        const lens = makeMesh(`marble_speed_lens_${sIdx + 1}`, lensGeo, matCore, false);
        lens.position.set(Math.cos(ang) * (L.rBand + 0.026 * L.S), 0, Math.sin(ang) * (L.rBand + 0.026 * L.S));
        sphereRollPivot.add(lens);
      }
    }
    studGeo.dispose();
    lensGeo.dispose();
  }

  // Optional chunky wooden & brass trophy display cradle
  let cradleBaseMesh = null;
  if (L.hasDisplayCradle) {
    const cradlePairs = [
      [0, 0],
      [L.rCradleOuter * 1.04, 0],
      [L.rCradleOuter * 1.06, L.cradleH * 0.24],
      [L.rCradleOuter * 0.96, L.cradleH * 0.78],
      [L.rCradleOuter * 0.86, L.cradleH],
      [L.rCradleInner * 1.02, L.cradleH * 0.92],
      [L.rCradleInner * 0.88, L.cradleH * 0.44],
      [0, L.cradleH * 0.36]
    ];
    const cradleGeo = makeLatheProfile(cradlePairs, lodSeg(28, 16));
    cradleBaseMesh = markNamedPart(makeMesh('cradle_ring_base', cradleGeo, matCradle));
    animGroup.add(cradleBaseMesh);
    cradleGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(L.rCradleOuter * 0.98, 0.015 * L.S, 8, lodSeg(28, 16));
    const trimRing = makeMesh('cradle_brass_trim', trimRingGeo, matBrass);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(0, L.cradleH * 0.26, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const clawProfile = [
      [-0.036 * L.S, 0],
      [0.036 * L.S, 0],
      [0.028 * L.S, L.cradleH * 0.92],
      [0.014 * L.S, L.cradleH * 1.38],
      [-0.014 * L.S, L.cradleH * 1.38],
      [-0.028 * L.S, L.cradleH * 0.92]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawProfile, 0.042 * L.S, 0.008 * L.S, {
      axis: 'z',
      cornerRadius: 0.008 * L.S,
      bevelSegments: 2
    }));
    const rivetGeo = new THREE.SphereGeometry(0.013 * L.S, 8, 6);
    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const ang = cIdx * Math.PI * 0.5 + Math.PI * 0.25;
      const microTilt = (rand() - 0.5) * 0.03;
      const claw = makeMesh(`cradle_claw_${cIdx + 1}`, clawGeo, matBrass);
      claw.position.set(Math.cos(ang) * (L.rCradleOuter * 0.92), L.cradleH * 0.14, Math.sin(ang) * (L.rCradleOuter * 0.92));
      claw.rotation.y = -ang + Math.PI * 0.5;
      claw.rotation.x = -0.18 + microTilt;
      animGroup.add(claw);

      const rivet = makeMesh(`cradle_rivet_${cIdx + 1}`, rivetGeo, matIron);
      rivet.position.set(Math.cos(ang) * (L.rCradleOuter * 0.99), L.cradleH * 0.44, Math.sin(ang) * (L.rCradleOuter * 0.99));
      animGroup.add(rivet);
    }
    clawGeo.dispose();
    rivetGeo.dispose();

    // Front brass nameplate with crisp canvas decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.032 * L.S, 0.009 * L.S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.cradleH * 0.48, L.rCradleOuter * 0.96);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B241E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAT\'S EYE', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('cradle_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * L.S,
      parent: animGroup
    });

    // Asymmetric side trophy medallion pin for silhouette interest
    const pinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.044 * L.S, 0.048 * L.S, 0.022 * L.S, 8)));
    const pinMesh = makeMesh('cradle_side_medallion', pinGeo, matCore, false);
    pinMesh.rotation.z = Math.PI * 0.5;
    pinMesh.position.set(L.rCradleOuter * 0.96, L.cradleH * 0.54, 0.06 * L.S);
    animGroup.add(pinMesh);
    pinGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.sphereCenterY + L.rSphere + (L.hasOrbitBands ? L.bandClear + 0.012 * L.S : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addCollider({
    name: 'col_marble_sphere',
    type: 'sphere',
    parentNode: sphereRollPivot,
    center: [0, 0, 0],
    radius: L.hasOrbitBands ? L.rBand + 0.015 * L.S : L.rSphere,
    layer: 'prop'
  });
  if (cradleBaseMesh) {
    addAutoCollider(cradleBaseMesh, {
      name: 'col_marble_cradle',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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