// Asset: crystal_fortune_globe | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'crystal_fortune_globe',
  name: 'Crystal Fortune Globe',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interactable_divination', 'ambient_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crystal', 'fortune', 'globe', 'arcane', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crystal sphere for arcane VFX or floating relic cores',
    top_stack: 'Crown apex above the globe or astrolabe finial for status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amethyst_oracle',
      options: ['amethyst_oracle', 'celestial_cobalt', 'emerald_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.12,
      max: 0.22,
      step: 0.01
    },
    hasAstrolabeRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clawCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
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
      label: 'Amethyst Oracle Globe',
      values: { colorway: 'amethyst_oracle', accentColor: '', globeRadius: 0.16, hasAstrolabeRings: true, clawCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Seer Orb',
      values: { colorway: 'celestial_cobalt', accentColor: '', globeRadius: 0.12, hasAstrolabeRings: false, clawCount: 3, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Observatory Sphere',
      values: { colorway: 'emerald_alchemist', accentColor: '', globeRadius: 0.22, hasAstrolabeRings: true, clawCount: 6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Divination Glow',
      values: { colorway: 'amethyst_oracle', accentColor: '#00E5FF', globeRadius: 0.17, hasAstrolabeRings: true, clawCount: 5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Pedestal Orb',
      values: { colorway: 'celestial_cobalt', accentColor: '#FF9E2C', globeRadius: 0.19, hasAstrolabeRings: false, clawCount: 4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_tarot_deck',
    'brass_astrology_lantern',
    'wizard_spellbook_lectern',
    'alchemist_potion_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amethyst_oracle', 'celestial_cobalt', 'emerald_alchemist'], 'amethyst_oracle');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.12, 0.22, 0.16);
  const hasAstrolabeRings = options.hasAstrolabeRings !== undefined ? Boolean(options.hasAstrolabeRings) : true;
  const clawCount = clampInt(options.clawCount, 3, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasAstrolabeRings, clawCount, nightMode, scale: scaleVal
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
    amethyst_oracle: {
      stone: '#3D3A4B',
      velvet: '#5B2552',
      brass: '#D8A64E',
      iron: '#343A46',
      glass: '#B8D8FF',
      core: '#C44BFF',
      mist: '#FF6BD6'
    },
    celestial_cobalt: {
      stone: '#353F4E',
      velvet: '#1E3C72',
      brass: '#E0B85A',
      iron: '#2C3442',
      glass: '#9BE0FF',
      core: '#00E5FF',
      mist: '#5BA8FF'
    },
    emerald_alchemist: {
      stone: '#3A423C',
      velvet: '#1F533A',
      brass: '#D19A45',
      iron: '#2E3631',
      glass: '#A8F0DC',
      core: '#2EE68A',
      mist: '#8CFFB8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amethyst_oracle;
  const coreHex = resolveHex(accentColor, pal.core);
  const mistHex = resolveHex(accentColor, pal.mist);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const footH = 0.024 * S;
  const plinthH = 0.068 * S;
  const rPlinth = Math.max(rGlobe * 1.12, 0.165 * S);
  const pedestalH = 0.142 * S;
  const rChalice = rGlobe * 0.74;
  const cradleY = footH + plinthH + pedestalH;
  const globeCenterY = cradleY + rGlobe * 0.76;
  const rOuterRing = rGlobe + 0.044 * S;
  const rInnerRing = rGlobe + 0.022 * S;
  const rYoke = rOuterRing + 0.026 * S;
  const topApexY = hasAstrolabeRings ? globeCenterY + rYoke + 0.068 * S : globeCenterY + rGlobe;

  const L = strictLayout({
    S,
    rGlobe,
    footH,
    plinthH,
    rPlinth,
    pedestalH,
    rChalice,
    cradleY,
    globeCenterY,
    rOuterRing,
    rInnerRing,
    rYoke,
    topApexY,
    hasAstrolabeRings,
    clawCount
  });

  const matStone = makeMat('mat_globe_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_globe_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_globe_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6,
    transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_globe_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matMist = makeMat('mat_globe_mist', 'emissive_core', {
    color: mistHex,
    roughness: 0.24,
    metalness: 0.08,
    emissive: mistHex,
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: mistHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: mistHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.24] });
  registerMaterialEffect(matMist, { pulseHz: 0.55, pulseAmpRange: [0.75, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amethyst_oracle;
    const cHex = rHex(applied.accentColor, p.core);
    const mHex = rHex(applied.accentColor, p.mist);
    if (matByName.mat_globe_stone) matByName.mat_globe_stone.color.set(p.stone);
    if (matByName.mat_globe_velvet) matByName.mat_globe_velvet.color.set(p.velvet);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_iron) matByName.mat_globe_iron.color.set(p.iron);
    if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(p.glass);
    if (matByName.mat_globe_core) {
      matByName.mat_globe_core.color.set(cHex);
      setDayEmissive(matByName.mat_globe_core, cHex, 0.28);
      setNightEmissive(matByName.mat_globe_core, cHex, 1.55);
    }
    if (matByName.mat_globe_mist) {
      matByName.mat_globe_mist.color.set(mHex);
      setDayEmissive(matByName.mat_globe_mist, mHex, 0.18);
      setNightEmissive(matByName.mat_globe_mist, mHex, 0.95);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth), L.plinthH * 0.62, 0.008 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('globe_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.footH + L.plinthH * 0.31, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth * 0.84), L.plinthH * 0.44, 0.006 * S,
    { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const plinthStep = markNamedPart(makeMesh('globe_plinth_step', plinthStepGeo, matIron));
  plinthStep.position.set(0, L.footH + L.plinthH * 0.78, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.012 * S, 0.068 * S, 0.010 * S, 2, 2.4, 0.82));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rPlinth * 0.78);
    const fz = Math.sin(ang) * (L.rPlinth * 0.78);
    const foot = makeMesh(`globe_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(fx, L.footH * 0.5 + 0.004 * S, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthBrassRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.89, 0],
    [L.rPlinth * 0.91, 0.008 * S],
    [L.rPlinth * 0.88, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(24, 14));
  const plinthBrassRing = makeMesh('globe_plinth_trim_ring', plinthBrassRingGeo, matBrass);
  plinthBrassRing.position.set(0, L.footH + L.plinthH * 0.54, 0);
  animGroup.add(plinthBrassRing);
  plinthBrassRingGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, 0.006 * S],
    [0.029 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10)));
  const frontBoss = markNamedPart(makeMesh('globe_front_medallion', bossGeo, matBrass));
  frontBoss.rotation.x = Math.PI / 2;
  frontBoss.position.set(0, L.footH + L.plinthH * 0.34, L.rPlinth * 0.915);
  animGroup.add(frontBoss);

  const rearBoss = makeMesh('globe_rear_medallion', bossGeo, matBrass);
  rearBoss.rotation.x = -Math.PI / 2;
  rearBoss.position.set(0, L.footH + L.plinthH * 0.34, -L.rPlinth * 0.915);
  animGroup.add(rearBoss);
  bossGeo.dispose();

  const matZodiacDecal = makeCanvasDecal('mat_globe_zodiac_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E1A2E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BC66';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.54, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7DF9C';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.16, cy + Math.sin(a) * r * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFE89E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });

  mountSurfaceDecal('globe_front_zodiac_decal', frontBoss, matZodiacDecal, [0.050 * S, 0.050 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('globe_rear_zodiac_decal', rearBoss, matZodiacDecal, [0.050 * S, 0.050 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideScrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.4));
  const sideScrollBox = makeMesh('globe_side_charm_lug', sideScrollGeo, matBrass);
  sideScrollBox.position.set(L.rPlinth * 0.89, L.footH + L.plinthH * 0.42, 0.014 * S);
  animGroup.add(sideScrollBox);
  sideScrollGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const charmGem = makeMesh('globe_side_charm_gem', charmGemGeo, matCore, false);
  charmGem.position.set(L.rPlinth * 0.99, L.footH + L.plinthH * 0.44, 0.014 * S);
  animGroup.add(charmGem);
  charmGemGeo.dispose();

  const pedestalPairs = [
    [0, 0],
    [L.rPlinth * 0.66, 0],
    [L.rPlinth * 0.64, L.pedestalH * 0.12],
    [L.rPlinth * 0.42, L.pedestalH * 0.26],
    [L.rPlinth * 0.32, L.pedestalH * 0.46],
    [L.rPlinth * 0.46, L.pedestalH * 0.58],
    [L.rPlinth * 0.34, L.pedestalH * 0.70],
    [L.rChalice * 0.88, L.pedestalH * 0.86],
    [L.rChalice * 1.06, L.pedestalH * 1.02],
    [L.rChalice * 0.92, L.pedestalH * 1.08],
    [0, L.pedestalH * 0.94]
  ];
  const pedestalGeo = makeLatheProfile(pedestalPairs, lodSeg(24, 14));
  const pedestalMesh = markNamedPart(makeMesh('globe_pedestal_column', pedestalGeo, matBrass));
  pedestalMesh.position.set(0, L.footH + L.plinthH * 0.92, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const velvetCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rChalice * 0.90, 0],
    [L.rChalice * 0.96, 0.018 * S],
    [L.rChalice * 0.82, 0.032 * S],
    [0, 0.022 * S]
  ], lodSeg(20, 12));
  const velvetCollar = markNamedPart(makeMesh('globe_velvet_cushion', velvetCollarGeo, matVelvet));
  velvetCollar.position.set(0, L.cradleY - 0.010 * S, 0);
  animGroup.add(velvetCollar);
  velvetCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const baseRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  for (let i = 0; i < L.clawCount; i++) {
    const ang = (i / L.clawCount) * Math.PI * 2 + Math.PI / L.clawCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const clawPts = [
      [ca * (L.rChalice * 0.82), L.cradleY - 0.012 * S, sa * (L.rChalice * 0.82)],
      [ca * (L.rGlobe * 1.04), L.cradleY + L.rGlobe * 0.22, sa * (L.rGlobe * 1.04)],
      [ca * (L.rGlobe * 1.09), L.globeCenterY - L.rGlobe * 0.16, sa * (L.rGlobe * 1.09)],
      [ca * (L.rGlobe * 1.03), L.globeCenterY + L.rGlobe * 0.14, sa * (L.rGlobe * 1.03)]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.018 * S, 0.015 * S, 0.012 * S, 0.006 * S], lodSeg(12, 8), lodSeg(8, 6));
    const clawMesh = makeMesh(`globe_cradle_claw_${i + 1}`, clawGeo, matBrass);
    animGroup.add(clawMesh);
    clawGeo.dispose();

    const rivet = makeMesh(`globe_chalice_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(ca * (L.rChalice * 1.01), L.cradleY - 0.016 * S, sa * (L.rChalice * 1.01));
    animGroup.add(rivet);

    const runeGem = makeMesh(`globe_plinth_rune_${i + 1}`, baseRuneGeo, matCore, false);
    runeGem.position.set(ca * (L.rPlinth * 0.72), L.footH + L.plinthH * 0.98, sa * (L.rPlinth * 0.72));
    runeGem.rotation.y = ang;
    animGroup.add(runeGem);
  }
  rivetGeo.dispose();
  baseRuneGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010, bobHz: 0.8 }
  }));

  const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGlobe * 0.34, 1)));
  const coreHeart = markNamedPart(makeMesh('globe_fortune_core', coreHeartGeo, matCore, false));
  coreHeart.userData.allowFloat = true;
  corePivot.add(coreHeart);
  coreHeartGeo.dispose();

  const mistPts = [];
  const mistSteps = 22;
  for (let i = 0; i <= mistSteps; i++) {
    const t = i / mistSteps;
    const a = t * Math.PI * 2;
    const rLoop = L.rGlobe * (0.52 + 0.08 * Math.sin(a * 2));
    mistPts.push([
      Math.cos(a) * rLoop,
      Math.sin(a * 2) * L.rGlobe * 0.24,
      Math.sin(a) * rLoop
    ]);
  }
  const mistGeo = makeTaperedTube(mistPts, 0.014 * S, lodSeg(26, 16), lodSeg(8, 6), {
    closed: true,
    profile: 'ribbon',
    aspect: 0.45
  });
  const mistMesh = markNamedPart(makeMesh('globe_nebula_ribbon', mistGeo, matMist, false));
  mistMesh.userData.allowFloat = true;
  corePivot.add(mistMesh);
  mistGeo.dispose();

  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGlobe * 0.11, 0)));
  const starOffsets = [
    [0.54, 0.32, 0.22],
    [-0.50, -0.26, 0.32],
    [0.24, -0.40, -0.44],
    [-0.28, 0.42, -0.36]
  ];
  for (const [si, [sx, sy, sz]] of starOffsets.entries()) {
    const star = makeMesh(`globe_constellation_star_${si + 1}`, starGeo, matCore, false);
    star.position.set(sx * L.rGlobe, sy * L.rGlobe, sz * L.rGlobe);
    star.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
    star.userData.allowFloat = true;
    corePivot.add(star);
  }
  starGeo.dispose();

  const glassGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(28, 18), lodSeg(20, 14));
  const glassMesh = markNamedPart(makeMesh('globe_crystal_sphere', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.globeCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  if (L.hasAstrolabeRings) {
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const yokePts = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const ang = -Math.PI * 0.42 + t * Math.PI * 0.92;
        const rad = i === 0 ? L.rChalice * 0.86 : L.rYoke;
        const py = i === 0 ? L.cradleY - 0.020 * S : L.globeCenterY + Math.sin(ang) * rad;
        const px = sgn * (i === 0 ? L.rChalice * 0.86 : Math.cos(ang) * rad);
        yokePts.push([px, py, 0]);
      }
      const yokeGeo = makeTaperedTube(yokePts, 0.011 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'd_trim' });
      const yokeArm = markNamedPart(makeMesh(`globe_meridian_yoke_${sideTag}`, yokeGeo, matBrass));
      animGroup.add(yokeArm);
      yokeGeo.dispose();

      const bearingGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 10);
      const bearing = makeMesh(`globe_yoke_bearing_${sideTag}`, bearingGeo, matIron);
      bearing.rotation.z = Math.PI / 2;
      bearing.position.set(sgn * L.rYoke, L.globeCenterY, 0);
      animGroup.add(bearing);
      bearingGeo.dispose();
    }

    const crownBossGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.018 * S],
      [0.012 * S, 0.032 * S],
      [0, 0.038 * S]
    ], lodSeg(14, 10));
    const crownBoss = markNamedPart(makeMesh('globe_yoke_crown', crownBossGeo, matBrass));
    crownBoss.position.set(0, L.globeCenterY + L.rYoke - 0.008 * S, 0);
    animGroup.add(crownBoss);
    crownBossGeo.dispose();

    const crescentPts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const a = -Math.PI * 0.65 + t * Math.PI * 1.30;
      crescentPts.push([Math.sin(a) * 0.030 * S, Math.cos(a) * 0.030 * S, 0]);
    }
    const crescentGeo = makeTaperedTube(crescentPts, [0.004 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.004 * S], 12, 8);
    const crescent = makeMesh('globe_crown_crescent', crescentGeo, matBrass);
    crescent.position.set(0, L.globeCenterY + L.rYoke + 0.044 * S, 0);
    crescent.rotation.z = Math.PI;
    animGroup.add(crescent);
    crescentGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.globeCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [0.36, 0, 0] });

    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.010 * S, lodSeg(10, 8), lodSeg(32, 20));
    const outerRingMesh = markNamedPart(makeMesh('globe_astrolabe_ring_outer', outerRingGeo, matBrass));
    outerRingMesh.rotation.x = Math.PI / 2;
    ringOuterOffset.add(outerRingMesh);
    outerRingGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `globe_outer_trunnion_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * L.rOuterRing, 0, 0],
        [sgn * L.rYoke, 0, 0],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, parent: ringOuterOffset }
      );
    }

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const stud = makeMesh(`globe_outer_ring_stud_${i + 1}`, studGeo, matCore, false);
      stud.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
      ringOuterOffset.add(stud);
    }
    studGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterOffset, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'z' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0, 0, 0.52] });

    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.0075 * S, lodSeg(8, 6), lodSeg(28, 18));
    const innerRingMesh = markNamedPart(makeMesh('globe_astrolabe_ring_inner', innerRingGeo, matIron));
    ringInnerOffset.add(innerRingMesh);
    innerRingGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `globe_inner_trunnion_${sgn > 0 ? 'f' : 'b'}`,
        [0, 0, sgn * L.rInnerRing],
        [0, 0, sgn * L.rOuterRing],
        0.0055 * S,
        matBrass,
        { embed: 0.009 * S, parent: ringOuterOffset }
      );
    }
  }

  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topApexY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_globe_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}