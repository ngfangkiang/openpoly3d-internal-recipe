// Asset: giant_glass_marble | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted translucent cat's-eye giant glass marble with internal helical swirl ribbons, glowing faceted core, micro-bubbles, and optional oak-and-brass display cradle.
export const meta = {
  id: 'giant_glass_marble',
  name: 'Giant Glass Marble',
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
  affordances: ['placeable_floor', 'rolling_obstacle', 'collectible_trophy', 'customizable_colorway'],
  sceneTags: ['marble', 'glass', 'minigame', 'casual', 'rolling', 'prop', 'trophy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the glass marble for stacking crowns, flags, or status icons',
    vfx_core: 'Center of the luminous inner core for aura or trail VFX',
    base_mount: 'Bottom center anchor for track cradles or floor triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_catseye',
      options: ['ocean_catseye', 'solar_amber', 'nebula_prism']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    marbleRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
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
      label: 'Ocean Catseye Trophy',
      values: { colorway: 'ocean_catseye', accentColor: '', marbleRadius: 0.56, swirlCount: 4, hasDisplayCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rolling Marble',
      values: { colorway: 'solar_amber', accentColor: '', marbleRadius: 0.44, swirlCount: 3, hasDisplayCradle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nebula Orb',
      values: { colorway: 'nebula_prism', accentColor: '', marbleRadius: 0.70, swirlCount: 6, hasDisplayCradle: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Night Marble',
      values: { colorway: 'nebula_prism', accentColor: '#00E5FF', marbleRadius: 0.58, swirlCount: 5, hasDisplayCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Free-Rolling Solar Shooter',
      values: { colorway: 'solar_amber', accentColor: '#FF9E2C', marbleRadius: 0.62, swirlCount: 5, hasDisplayCradle: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'marble_run_booster_gate',
    'wooden_marble_bumper_post',
    'brass_trophy_pedestal',
    'minigame_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_catseye', 'solar_amber', 'nebula_prism'], 'ocean_catseye');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const marbleRadius = clamp(options.marbleRadius, 0.42, 0.72, 0.56);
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
    ocean_catseye: {
      glass: '#8FD3F4',
      innerGlass: '#B8ECFF',
      swirlPrimary: '#1D74D6',
      swirlSecondary: '#FFF6E5',
      core: '#00E5FF',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      rubber: '#3A414A'
    },
    solar_amber: {
      glass: '#FFE0A3',
      innerGlass: '#FFF0C2',
      swirlPrimary: '#D9482B',
      swirlSecondary: '#FFF6E5',
      core: '#FF9E2C',
      wood: '#6E4726',
      brass: '#E2B44F',
      rubber: '#3E3630'
    },
    nebula_prism: {
      glass: '#C9B3FF',
      innerGlass: '#E4D4FF',
      swirlPrimary: '#7B3FE4',
      swirlSecondary: '#EEF5FB',
      core: '#FF3B6B',
      wood: '#5A4338',
      brass: '#C9D2DC',
      rubber: '#2E333B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_catseye;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rOrb = marbleRadius * S;
  const rInner = rOrb * 0.90;
  const rCore = rOrb * 0.19;
  const rCradleOuter = rOrb * 0.86;
  const rCradleInner = rOrb * 0.56;
  const cradleFootH = 0.042 * S;
  const cradleH = 0.16 * S;
  const cradleBowlY = cradleFootH + cradleH * 0.34;
  const orbCenterY = hasDisplayCradle ? (cradleBowlY + rOrb * 0.94) : rOrb;
  const L = strictLayout({
    S, rOrb, rInner, rCore, rCradleOuter, rCradleInner,
    cradleFootH, cradleH, cradleBowlY, orbCenterY, swirlCount, hasDisplayCradle
  });

  const matGlass = makeMat('mat_marble_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.14,
    hdrMetalness: 0.18,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });

  const matInnerGlass = makeMat('mat_marble_inner', 'glass_clear', {
    color: pal.innerGlass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'inner',
    renderOrder: 4
  });

  const matSwirlPrimary = makeMat('mat_swirl_primary', 'primary_surface', {
    color: pal.swirlPrimary,
    roughness: 0.18,
    metalness: 0.16,
    hdrClearcoat: 0.8,
    hdrClearcoatRoughness: 0.12
  });

  const matSwirlSecondary = makeMat('mat_swirl_secondary', 'stone_mineral', {
    color: pal.swirlSecondary,
    roughness: 0.48,
    metalness: 0.04
  });

  const matCore = makeMat('mat_marble_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBubble = makeMat('mat_marble_bubble', 'secondary_trim', {
    color: '#EEF5FB',
    roughness: 0.10,
    metalness: 0.24
  });

  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });

  const matBrass = makeMat('mat_cradle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });

  const matRubber = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_catseye;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_marble_glass) matByName.mat_marble_glass.color.set(p.glass);
    if (matByName.mat_marble_inner) matByName.mat_marble_inner.color.set(p.innerGlass);
    if (matByName.mat_swirl_primary) matByName.mat_swirl_primary.color.set(p.swirlPrimary);
    if (matByName.mat_swirl_secondary) matByName.mat_swirl_secondary.color.set(p.swirlSecondary);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_cradle_brass) matByName.mat_cradle_brass.color.set(p.brass);
    if (matByName.mat_cradle_rubber) matByName.mat_cradle_rubber.color.set(p.rubber);
    if (matByName.mat_marble_core) {
      matByName.mat_marble_core.color.set(cHex);
      setDayEmissive(matByName.mat_marble_core, cHex, 0.28);
      setNightEmissive(matByName.mat_marble_core, cHex, 1.45);
    }
  });

  const marbleRollPivot = markNamedPart(mountPivotAtLocal('marble_roll_pivot', animGroup, [0, L.orbCenterY, 0], {
    role: 'marble_roll',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', marbleRollPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('marble_energy_core', coreGeo, matCore, false));
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const buildOrbitalRing = (name, rRing, rTube, tiltX, tiltZ, mat) => {
    const pts = [];
    const segs = lodSeg(22, 14);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
    }
    const geo = makeTaperedTube(pts, rTube, { closed: true, tubularSeg: segs, radialSeg: 6 });
    const mesh = makeMesh(name, geo, mat, false);
    mesh.rotation.set(tiltX, 0, tiltZ);
    mesh.userData.allowFloat = true;
    corePivot.add(mesh);
    geo.dispose();
    return mesh;
  };
  markNamedPart(buildOrbitalRing('marble_core_ring', L.rCore * 1.48, 0.011 * S, 0.42, 0.25, matBrass));
  buildOrbitalRing('marble_core_ring_cross', L.rCore * 1.32, 0.008 * S, -0.58, -0.35, matSwirlSecondary);

  const anchorGeo = makeSmoothBlob(L.rOrb * 0.09, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 11
  });
  for (const [label, sy] of [['top', 1], ['bot', -1]]) {
    const anchor = makeMesh(`marble_polar_anchor_${label}`, anchorGeo, matSwirlSecondary, false);
    anchor.position.set(0, sy * L.rOrb * 0.76, 0);
    anchor.userData.allowFloat = true;
    marbleRollPivot.add(anchor);
  }
  anchorGeo.dispose();

  const ribbonSteps = 14;
  for (let i = 0; i < L.swirlCount; i++) {
    const baseAngle = (i / L.swirlCount) * Math.PI * 2;
    const ptsMain = [];
    const radiiMain = [];
    const ptsAccent = [];
    const radiiAccent = [];

    for (let k = 0; k <= ribbonSteps; k++) {
      const t = k / ribbonSteps;
      const y = (t * 2 - 1) * L.rOrb * 0.76;
      const env = Math.sin(t * Math.PI);
      const twist = baseAngle + (t - 0.5) * Math.PI * 1.45;
      const rMain = L.rOrb * (0.12 + 0.52 * Math.pow(env, 0.78));
      ptsMain.push([Math.cos(twist) * rMain, y, Math.sin(twist) * rMain]);
      radiiMain.push(L.rOrb * (0.045 + 0.088 * env));

      const twistAcc = twist + 0.34;
      const rAcc = L.rOrb * (0.10 + 0.44 * Math.pow(env, 0.85));
      ptsAccent.push([Math.cos(twistAcc) * rAcc, y * 0.94, Math.sin(twistAcc) * rAcc]);
      radiiAccent.push(L.rOrb * (0.024 + 0.046 * env));
    }

    const mainGeo = makeTaperedTube(ptsMain, radiiMain, {
      profile: 'ribbon', aspect: 0.28, tubularSeg: lodSeg(20, 12), radialSeg: 8, normalHint: [0, 1, 0]
    });
    const mainMesh = makeMesh(`marble_swirl_${i + 1}`, mainGeo, i % 2 === 0 ? matSwirlPrimary : matSwirlSecondary, false);
    if (i === 0) markNamedPart(mainMesh);
    marbleRollPivot.add(mainMesh);
    mainGeo.dispose();

    const accGeo = makeTaperedTube(ptsAccent, radiiAccent, {
      profile: 'ribbon', aspect: 0.34, tubularSeg: lodSeg(16, 10), radialSeg: 6, normalHint: [0, 1, 0]
    });
    const accMesh = makeMesh(`marble_ribbon_accent_${i + 1}`, accGeo, i % 2 === 0 ? matSwirlSecondary : matSwirlPrimary, false);
    marbleRollPivot.add(accMesh);
    accGeo.dispose();
  }

  const bubbleCoords = [
    [0.34, 0.42, 0.38, 0.044],
    [-0.44, 0.24, 0.36, 0.036],
    [0.46, -0.22, -0.34, 0.040],
    [-0.32, -0.38, -0.40, 0.032],
    [0.14, 0.56, -0.38, 0.028],
    [-0.52, -0.10, 0.26, 0.030]
  ];
  for (let b = 0; b < bubbleCoords.length; b++) {
    const [bx, by, bz, br] = bubbleCoords[b];
    const bGeo = makeSmoothBlob(L.rOrb * br, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, seed: 20 + b });
    const bubble = makeMesh(`marble_bubble_${b + 1}`, bGeo, matBubble, false);
    bubble.position.set(bx * L.rOrb, by * L.rOrb, bz * L.rOrb);
    bubble.userData.allowFloat = true;
    marbleRollPivot.add(bubble);
    bGeo.dispose();
  }

  const buildSphereLathe = (rSphere, vSteps, radialSeg) => {
    const profile = [];
    for (let i = 0; i <= vSteps; i++) {
      const theta = (i / vSteps) * Math.PI;
      const r = i === 0 || i === vSteps ? 0 : Math.sin(theta) * rSphere;
      const y = -Math.cos(theta) * rSphere;
      profile.push([r, y]);
    }
    return makeLatheProfile(profile, radialSeg);
  };

  const innerGeo = buildSphereLathe(L.rInner, lodSeg(14, 10), lodSeg(22, 16));
  const innerShell = makeMesh('marble_inner_shell', innerGeo, matInnerGlass, false);
  marbleRollPivot.add(innerShell);
  innerGeo.dispose();

  const outerGeo = buildSphereLathe(L.rOrb, lodSeg(18, 12), lodSeg(28, 20));
  const outerShell = markNamedPart(makeMesh('marble_outer_shell', outerGeo, matGlass, true));
  marbleRollPivot.add(outerShell);
  outerGeo.dispose();

  if (L.hasDisplayCradle) {
    const cradleGroup = markNamedPart(makeGroup('cradle_assembly'));
    animGroup.add(cradleGroup);

    const cradleProfile = [
      [0, L.cradleFootH],
      [L.rCradleOuter, L.cradleFootH],
      [L.rCradleOuter * 1.02, L.cradleFootH + L.cradleH * 0.25],
      [L.rCradleOuter * 0.96, L.cradleFootH + L.cradleH * 0.86],
      [L.rCradleOuter * 0.88, L.cradleFootH + L.cradleH],
      [L.rCradleInner * 1.06, L.cradleFootH + L.cradleH],
      [L.rCradleInner * 0.84, L.cradleBowlY + L.cradleH * 0.16],
      [L.rCradleInner * 0.42, L.cradleBowlY + L.cradleH * 0.03],
      [0, L.cradleBowlY]
    ];
    const cradleGeo = makeLatheProfile(cradleProfile, lodSeg(28, 20));
    const cradleBase = markNamedPart(makeMesh('cradle_base_ring', cradleGeo, matWood));
    cradleGroup.add(cradleBase);
    cradleGeo.dispose();

    const cushionPts = [];
    const cushionSegs = lodSeg(24, 16);
    const rCushion = L.rCradleInner * 0.92;
    const yCushion = L.cradleFootH + L.cradleH * 0.88;
    for (let i = 0; i < cushionSegs; i++) {
      const a = (i / cushionSegs) * Math.PI * 2;
      cushionPts.push([Math.cos(a) * rCushion, yCushion, Math.sin(a) * rCushion]);
    }
    const cushionGeo = makeTaperedTube(cushionPts, 0.024 * S, { closed: true, tubularSeg: cushionSegs, radialSeg: 8 });
    const cushionMesh = markNamedPart(makeMesh('cradle_inner_cushion', cushionGeo, matRubber));
    cradleGroup.add(cushionMesh);
    cushionGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.cradleFootH + 0.012 * S, 0.11 * S, 0.016 * S, 2, 2.4));
    const padGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 5 });
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const foot = makeMesh(`cradle_foot_${c + 1}`, footGeo, matBrass);
      foot.position.set(cosA * (L.rCradleOuter * 0.82), (L.cradleFootH + 0.012 * S) * 0.5, sinA * (L.rCradleOuter * 0.82));
      foot.rotation.y = -ang;
      cradleGroup.add(foot);

      const prongPts = [
        [cosA * (L.rCradleOuter * 0.86), L.cradleFootH + L.cradleH * 0.58, sinA * (L.rCradleOuter * 0.86)],
        [cosA * (L.rCradleOuter * 0.98), L.cradleFootH + L.cradleH * 1.15, sinA * (L.rCradleOuter * 0.98)],
        [cosA * (L.rOrb * 0.98), L.orbCenterY - L.rOrb * 0.44, sinA * (L.rOrb * 0.98)],
        [cosA * (L.rOrb * 0.94), L.orbCenterY - L.rOrb * 0.26, sinA * (L.rOrb * 0.94)]
      ];
      const prongGeo = makeTaperedTube(prongPts, [0.028 * S, 0.025 * S, 0.021 * S, 0.017 * S], {
        profile: 'd_trim', tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0]
      });
      const prong = makeMesh(`cradle_prong_${c + 1}`, prongGeo, matBrass);
      if (c === 0) markNamedPart(prong);
      cradleGroup.add(prong);
      prongGeo.dispose();

      const pad = makeMesh(`cradle_pad_${c + 1}`, padGeo, matRubber);
      pad.position.set(cosA * (L.rOrb * 0.94), L.orbCenterY - L.rOrb * 0.26, sinA * (L.rOrb * 0.94));
      cradleGroup.add(pad);

      const rivet = makeMesh(`cradle_rivet_${c + 1}`, rivetGeo, matBrass);
      rivet.position.set(cosA * (L.rCradleOuter * 0.99), L.cradleFootH + L.cradleH * 0.52, sinA * (L.rCradleOuter * 0.99));
      cradleGroup.add(rivet);
    }
    footGeo.dispose();
    padGeo.dispose();
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('cradle_plaque_plate', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.cradleFootH + L.cradleH * 0.52, L.rCradleOuter * 0.98);
    cradleGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B44F';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRAND MARBLE', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28, transparent: false });

    mountSurfaceDecal('cradle_front_decal', plaqueMesh, matPlaqueDecal, [0.20 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: cradleGroup
    });

    addAutoCollider(cradleGroup, {
      name: 'col_cradle_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', marbleRollPivot, [0, L.rOrb, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('base_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(marbleRollPivot, {
    name: 'col_marble_sphere',
    type: 'sphere',
    parentNode: marbleRollPivot,
    layer: 'prop'
  });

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