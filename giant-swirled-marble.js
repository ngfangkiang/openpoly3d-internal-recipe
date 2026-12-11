// Asset: giant_swirled_marble | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Glass Swirl Obstacle & Cradle

export const meta = {
  id: 'giant_swirled_marble',
  name: 'Giant Swirled Marble',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'rolling_obstacle', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'marble', 'glass', 'swirl', 'obstacle', 'arcade', 'toy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole of the giant marble for stacking flags, trophies, or status VFX',
    vfx_origin: 'Center of the glass marble for rolling trails, sparkles, or impact bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_galaxy',
      options: ['ocean_galaxy', 'sunset_agate', 'emerald_nebula']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    marbleRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.40,
      max: 0.80,
      step: 0.04
    },
    swirlCount: {
      type: 'integer',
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
      label: 'Ocean Galaxy Marble',
      values: { colorway: 'ocean_galaxy', accentColor: '', marbleRadius: 0.58, swirlCount: 4, hasDisplayCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rolling Agate',
      values: { colorway: 'sunset_agate', accentColor: '', marbleRadius: 0.44, swirlCount: 3, hasDisplayCradle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nebula Sphere',
      values: { colorway: 'emerald_nebula', accentColor: '', marbleRadius: 0.76, swirlCount: 6, hasDisplayCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Starlight Orb',
      values: { colorway: 'ocean_galaxy', accentColor: '#00E5FF', marbleRadius: 0.60, swirlCount: 5, hasDisplayCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Free-Roll Bumper Marble',
      values: { colorway: 'sunset_agate', accentColor: '#FF9E2C', marbleRadius: 0.64, swirlCount: 4, hasDisplayCradle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_bumper_post',
    'marble_launch_ramp',
    'giant_domino_block',
    'spinning_pinwheel_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_galaxy', 'sunset_agate', 'emerald_nebula'], 'ocean_galaxy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const marbleRadius = clamp(options.marbleRadius, 0.40, 0.80, 0.58);
  const swirlCount = clampInt(options.swirlCount, 3, 6, 4);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, marbleRadius, swirlCount, hasDisplayCradle, nightMode, scale: scaleVal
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
    ocean_galaxy: {
      swirlA: '#2F6FD6',
      swirlB: '#FFF6E5',
      vein: '#D4A24C',
      nucleus: '#4E5D73',
      glass: '#A8E2FF',
      cradle: '#3A414A',
      brass: '#D4A24C',
      core: '#00E5FF'
    },
    sunset_agate: {
      swirlA: '#C93B4B',
      swirlB: '#FF9E2C',
      vein: '#FFF6E5',
      nucleus: '#6E4726',
      glass: '#FFE0B8',
      cradle: '#4A3A2E',
      brass: '#E2B455',
      core: '#FF9E2C'
    },
    emerald_nebula: {
      swirlA: '#3B8C5A',
      swirlB: '#8FD3F4',
      vein: '#E6C25A',
      nucleus: '#3F524A',
      glass: '#C2F5E0',
      cradle: '#2E363B',
      brass: '#D4A24C',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_galaxy;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rMarble = marbleRadius * S;
  const rInner = rMarble * 0.87;
  const rSwirl = rMarble * 0.66;
  const rNucleus = rMarble * 0.25;
  const rCore = rMarble * 0.16;
  const rPontil = rMarble * 0.18;
  const rCradleIn = rMarble * 0.60;
  const rCradleOut = rMarble * 0.88;
  const cradleLipY = Math.max(0.16 * S, rMarble * 0.28);
  const cradleBaseH = cradleLipY * 0.86;
  const seatDrop = Math.sqrt(Math.max(0.01, rMarble * rMarble - rCradleIn * rCradleIn));
  const marbleCenterY = hasDisplayCradle ? (cradleLipY + seatDrop - 0.018 * S) : rMarble;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    rMarble,
    rInner,
    rSwirl,
    rNucleus,
    rCore,
    rPontil,
    rCradleIn,
    rCradleOut,
    cradleLipY,
    cradleBaseH,
    marbleCenterY,
    smoothness,
    swirlCount,
    hasDisplayCradle
  });

  const matGlass = makeMat('mat_marble_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.05
  });

  const matSwirlA = makeMat('mat_swirl_primary', 'primary_surface', {
    color: pal.swirlA,
    roughness: 0.14,
    metalness: 0.08,
    hdrClearcoat: 0.75,
    hdrClearcoatRoughness: 0.08
  });

  const matSwirlB = makeMat('mat_swirl_secondary', 'cloth_accent', {
    color: pal.swirlB,
    roughness: 0.18,
    metalness: 0.06,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.10
  });

  const matVein = makeMat('mat_swirl_vein', 'metal_hardware', {
    color: pal.vein,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matNucleus = makeMat('mat_marble_nucleus', 'stone_mineral', {
    color: pal.nucleus,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });

  const matCradle = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: pal.cradle,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });

  const matBrass = makeMat('mat_cradle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matCore = makeMat('mat_marble_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_galaxy;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_marble_glass) matByName.mat_marble_glass.color.set(p.glass);
    if (matByName.mat_swirl_primary) matByName.mat_swirl_primary.color.set(p.swirlA);
    if (matByName.mat_swirl_secondary) matByName.mat_swirl_secondary.color.set(p.swirlB);
    if (matByName.mat_swirl_vein) matByName.mat_swirl_vein.color.set(p.vein);
    if (matByName.mat_marble_nucleus) matByName.mat_marble_nucleus.color.set(p.nucleus);
    if (matByName.mat_cradle_rubber) matByName.mat_cradle_rubber.color.set(p.cradle);
    if (matByName.mat_cradle_brass) matByName.mat_cradle_brass.color.set(p.brass);
    if (matByName.mat_marble_core) {
      matByName.mat_marble_core.color.set(cHex);
      setDayEmissive(matByName.mat_marble_core, cHex, 0.20);
      setNightEmissive(matByName.mat_marble_core, cHex, 1.35);
    }
  });

  const marbleRollPivot = markNamedPart(mountPivotAtLocal('marble_roll_pivot', animGroup, [0, L.marbleCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y' }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', marbleRollPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  // 1. Central mineral nucleus + polar connecting spindle (watertight connected internal frame)
  const nucleusGeo = makeSmoothBlob(L.rNucleus, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.8, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 11
  });
  const nucleusMesh = markNamedPart(makeMesh('marble_inner_nucleus', nucleusGeo, matNucleus));
  marbleRollPivot.add(nucleusMesh);
  nucleusGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, -L.rInner * 0.98],
    [L.rPontil * 0.42, -L.rInner * 0.96],
    [L.rMarble * 0.045, -L.rInner * 0.55],
    [L.rMarble * 0.065, 0],
    [L.rMarble * 0.045, L.rInner * 0.55],
    [L.rPontil * 0.42, L.rInner * 0.96],
    [0, L.rInner * 0.98]
  ], lodSeg(12, 8));
  const spindleMesh = makeMesh('marble_core_spindle', spindleGeo, matSwirlB);
  marbleRollPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 2. Faceted luminous core crystal + twin twisted energy rings inside core_pivot
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('marble_core_crystal', coreGeo, matCore, false));
  coreMesh.scale.set(1.0, 1.45, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const buildCoreRing = (idx, tiltX, tiltZ) => {
    const pts = [];
    const segs = 20;
    const rOrbit = L.rNucleus * 1.02;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rOrbit, Math.sin(a * 2) * L.rMarble * 0.05, Math.sin(a) * rOrbit]);
    }
    const ringGeo = makeTaperedTube(pts, L.rMarble * 0.022, lodSeg(22, 14), 6, {
      closed: true, profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0]
    });
    const ringMesh = makeMesh(`marble_core_ring_${idx}`, ringGeo, matCore, false);
    ringMesh.rotation.set(tiltX, 0, tiltZ);
    corePivot.add(ringMesh);
    ringGeo.dispose();
  };
  buildCoreRing(1, 0.58, 0.32);
  buildCoreRing(2, -0.58, -0.44);

  // 3. Polar glass-blown pontil caps + brass collars (anchor all swirl ribbons at both poles)
  const pontilGeo = makeLatheProfile([
    [0, 0],
    [L.rPontil * 0.92, 0.005 * S],
    [L.rPontil * 0.78, 0.032 * S],
    [L.rPontil * 0.35, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(16, 10));
  const collarGeo = makeLatheProfile([
    [L.rPontil * 0.62, 0],
    [L.rPontil * 1.06, 0.004 * S],
    [L.rPontil * 1.02, 0.024 * S],
    [L.rPontil * 0.62, 0.026 * S]
  ], lodSeg(16, 10));

  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const cap = makeMesh(`pontil_cap_${tag}`, pontilGeo, matNucleus);
    cap.position.set(0, sy * (L.rInner * 0.95), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    marbleRollPivot.add(cap);

    const collar = makeMesh(`pontil_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(0, sy * (L.rInner * 0.96), 0);
    if (sy < 0) collar.rotation.x = Math.PI;
    marbleRollPivot.add(collar);
  }
  pontilGeo.dispose();
  collarGeo.dispose();

  // 4. Sculpted 3D cat's-eye swirl ribbons + metallic aventurine veins + embedded inclusion beads
  const beadGeo = new THREE.SphereGeometry(L.rMarble * 0.042, 8, 6);
  const twistTurns = 1.15;
  const ribbonSamples = 18;

  for (let i = 0; i < L.swirlCount; i++) {
    const baseAng = (i / L.swirlCount) * Math.PI * 2;
    const isPrimary = i % 2 === 0;
    const matRib = isPrimary ? matSwirlA : matSwirlB;
    const rPeak = L.rSwirl * (isPrimary ? 1.04 : 0.88);
    const ribPts = [];
    const ribRadii = [];
    const veinPts = [];

    for (let s = 0; s <= ribbonSamples; s++) {
      const t = s / ribbonSamples;
      const phi = (t - 0.5) * Math.PI;
      const env = Math.pow(Math.max(0, Math.cos(phi)), 0.78);
      const ang = baseAng + t * Math.PI * 2 * twistTurns;
      const rad = L.rMarble * 0.05 + rPeak * env;
      const y = Math.sin(phi) * L.rInner * 0.96;
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      ribPts.push([x, y, z]);
      ribRadii.push(L.rMarble * (0.028 + 0.068 * env));

      const vAng = ang + 0.16;
      const vRad = rad + L.rMarble * 0.032 * env;
      veinPts.push([Math.cos(vAng) * vRad, y, Math.sin(vAng) * vRad]);
    }

    const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(26, 16), 8, {
      profile: 'ribbon', aspect: 2.4, normalHint: [0, 1, 0], capEnds: true
    });
    const ribMesh = markNamedPart(makeMesh(`swirl_ribbon_${i + 1}`, ribGeo, matRib));
    marbleRollPivot.add(ribMesh);
    ribGeo.dispose();

    const veinGeo = makeTaperedTube(veinPts, L.rMarble * 0.018, lodSeg(22, 14), 6, {
      profile: 'round', capEnds: true
    });
    const veinMesh = makeMesh(`swirl_vein_${i + 1}`, veinGeo, matVein);
    marbleRollPivot.add(veinMesh);
    veinGeo.dispose();

    // Two glossy inclusion beads embedded directly onto each swirl ribbon
    for (const [bIdx, sampleIdx] of [[1, 6], [2, 12]]) {
      const bp = ribPts[sampleIdx];
      const bead = makeMesh(`swirl_bead_${i + 1}_${bIdx}`, beadGeo, isPrimary ? matSwirlB : matSwirlA);
      bead.position.set(bp[0], bp[1], bp[2]);
      marbleRollPivot.add(bead);
    }
  }
  beadGeo.dispose();

  // 5. Outer closed crystal-clear glass shell (watertight lathe sphere, FrontSide, depthWrite: false)
  const glassProfile = [];
  const latSteps = 18;
  for (let i = 0; i <= latSteps; i++) {
    const a = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const rx = i === 0 || i === latSteps ? 0 : Math.cos(a) * L.rMarble;
    const ry = Math.sin(a) * L.rMarble;
    glassProfile.push([rx, ry]);
  }
  const glassGeo = makeLatheProfile(glassProfile, lodSeg(28, 16));
  const glassMesh = markNamedPart(makeMesh('marble_glass_shell', glassGeo, matGlass, false));
  marbleRollPivot.add(glassMesh);
  glassGeo.dispose();

  // 6. Optional chunky vinyl_chibi display / launch cradle ring with bumper feet, struts, rivets & decal plaque
  if (L.hasDisplayCradle) {
    const cradleProfile = [
      [L.rCradleIn * 0.88, 0],
      [L.rCradleOut, 0],
      [L.rCradleOut * 1.03, L.cradleBaseH * 0.35],
      [L.rCradleOut * 0.96, L.cradleBaseH],
      [L.rCradleIn * 1.06, L.cradleLipY],
      [L.rCradleIn * 0.96, L.cradleLipY * 0.82],
      [L.rCradleIn * 0.84, L.cradleBaseH * 0.25],
      [L.rCradleIn * 0.88, 0]
    ];
    const cradleGeo = makeLatheProfile(cradleProfile, lodSeg(28, 16));
    const cradleMesh = markNamedPart(makeMesh('cradle_base_ring', cradleGeo, matCradle));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const lipGeo = makeLatheProfile([
      [L.rCradleIn * 0.98, L.cradleLipY * 0.86],
      [L.rCradleIn * 1.12, L.cradleLipY * 0.92],
      [L.rCradleIn * 1.10, L.cradleLipY + 0.018 * S],
      [L.rCradleIn * 0.97, L.cradleLipY + 0.012 * S]
    ], lodSeg(28, 16));
    const lipMesh = markNamedPart(makeMesh('cradle_trim_lip', lipGeo, matBrass));
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const glowRingGeo = makeLatheProfile([
      [L.rCradleOut * 0.965, L.cradleBaseH * 0.48],
      [L.rCradleOut * 1.015, L.cradleBaseH * 0.50],
      [L.rCradleOut * 1.015, L.cradleBaseH * 0.64],
      [L.rCradleOut * 0.965, L.cradleBaseH * 0.66]
    ], lodSeg(28, 16));
    const glowRing = makeMesh('cradle_glow_ring', glowRingGeo, matCore, false);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.cradleBaseH * 0.78, 0.16 * S, 0.022 * S, 2, L.smoothness));
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

    for (let f = 0; f < 4; f++) {
      const a = Math.PI * 0.25 + f * Math.PI * 0.5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rFoot = L.rCradleOut * 0.96;

      const foot = makeMesh(`cradle_foot_${f + 1}`, footGeo, matCradle);
      foot.position.set(ca * rFoot, L.cradleBaseH * 0.39, sa * rFoot);
      foot.rotation.y = -a + Math.PI * 0.5;
      animGroup.add(foot);

      const rivet = makeMesh(`cradle_rivet_${f + 1}`, rivetGeo, matBrass);
      rivet.position.set(ca * (rFoot + 0.032 * S), L.cradleBaseH * 0.76, sa * (rFoot + 0.032 * S));
      animGroup.add(rivet);

      makeStrutBetween(
        `cradle_strut_${f + 1}`,
        [ca * (rFoot + 0.015 * S), L.cradleBaseH * 0.55, sa * (rFoot + 0.015 * S)],
        [ca * (L.rCradleIn * 1.05), L.cradleLipY * 0.96, sa * (L.rCradleIn * 1.05)],
        [0.024 * S, 0.018 * S],
        matBrass,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    footGeo.dispose();
    rivetGeo.dispose();

    // Front plaque (+Z) with crisp 256x128 decal + rear badge (-Z) for 4-view polish
    const plaqueW = 0.28 * S;
    const plaqueH = L.cradleBaseH * 0.76;
    const plaqueD = 0.044 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.010 * S, 2, L.smoothness));
    const frontPlaque = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matBrass));
    frontPlaque.position.set(0, L.cradleBaseH * 0.44, L.rCradleOut * 0.98);
    animGroup.add(frontPlaque);

    const backBadge = makeMesh('cradle_back_badge', plaqueGeo, matBrass);
    backBadge.position.set(0, L.cradleBaseH * 0.44, -L.rCradleOut * 0.98);
    backBadge.scale.set(0.75, 0.75, 0.85);
    animGroup.add(backBadge);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_marble_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252B34';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO. 01', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

    mountSurfaceDecal('cradle_front_decal', frontPlaque, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.marbleCenterY + L.rMarble, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', marbleRollPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_impact', 'vfx_status']
  });

  addAutoCollider(marbleRollPivot, {
    name: 'col_marble_sphere',
    type: 'sphere',
    parentNode: marbleRollPivot,
    layer: 'prop'
  });
  if (L.hasDisplayCradle) {
    addAutoCollider(animGroup, {
      name: 'col_cradle_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}