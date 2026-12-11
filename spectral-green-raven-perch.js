// Asset: spectral_green_raven_perch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Gothic obsidian-iron raven perch with stepped rune plinth, spectral soul crystal cradle, optional perched spirit raven & hanging lantern.
// Rig: static_diorama + core_pivot (energy_core) + lantern_pivot (pendulum_swing), zeroed rest pose, localized day/night spectral emerald emissives.

export const meta = {
  id: 'spectral_green_raven_perch',
  name: 'Spectral Green Raven Perch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_light_source', 'familiar_perch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'spectral', 'raven', 'perch', 'arcane', 'lantern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    familiar_perch: 'Top center of leather-wrapped perch crossbar for familiars, ravens, or perched props',
    slot_1: 'Front plinth offering ledge for candles, scrolls, or small arcane pickups',
    vfx_core_fx: 'Central spectral soul crystal anchor for arcane aura or wisp VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ectoplasm_iron',
      options: ['ectoplasm_iron', 'verdigris_crypt', 'moonlit_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    perchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.58,
      min: 1.20,
      max: 2.05,
      step: 0.05
    },
    hasSpectralRaven: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spectral Raven Perch',
      values: { colorway: 'ectoplasm_iron', accentColor: '', perchHeight: 1.58, hasSpectralRaven: true, hasHangingLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Crypt Stand',
      values: { colorway: 'verdigris_crypt', accentColor: '', perchHeight: 1.25, hasSpectralRaven: false, hasHangingLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Necromancer Spire',
      values: { colorway: 'moonlit_obsidian', accentColor: '', perchHeight: 2.00, hasSpectralRaven: true, hasHangingLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Spectral Vigil',
      values: { colorway: 'ectoplasm_iron', accentColor: '#2BFF9A', perchHeight: 1.65, hasSpectralRaven: true, hasHangingLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris Lantern Perch',
      values: { colorway: 'verdigris_crypt', accentColor: '#00E5CC', perchHeight: 1.75, hasSpectralRaven: false, hasHangingLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spectral_soul_brazier',
    'gothic_grimoire_lectern',
    'iron_raven_cage_lamp',
    'arcane_rune_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeFeatherGeo,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ectoplasm_iron', 'verdigris_crypt', 'moonlit_obsidian'], 'ectoplasm_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const perchHeight = clamp(options.perchHeight, 1.20, 2.05, 1.58);
  const hasSpectralRaven = options.hasSpectralRaven !== undefined ? Boolean(options.hasSpectralRaven) : true;
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, perchHeight, hasSpectralRaven, hasHangingLantern, nightMode, scale: scaleVal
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
    ectoplasm_iron:   { stone: '#3D444E', iron: '#2B323A', brass: '#9E9A68', wrap: '#49352A', raven: '#1E3831', ravenSec: '#2A4E44', glass: '#7CE8C0', glow: '#26F08E' },
    verdigris_crypt:  { stone: '#4B5558', iron: '#324242', brass: '#7FA88C', wrap: '#543D2C', raven: '#21403C', ravenSec: '#315C55', glass: '#8FF0DE', glow: '#1CE8B5' },
    moonlit_obsidian: { stone: '#313542', iron: '#232734', brass: '#C2A05A', wrap: '#3F2D28', raven: '#192E32', ravenSec: '#24454B', glass: '#88F5C8', glow: '#38FF88' }
  };
  const pal = PALETTES[colorway] || PALETTES.ectoplasm_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = perchHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.22 * S;
  const shaftBotY = plinthH - 0.02 * S;
  const perchY = totalH;
  const rShaftBase = 0.072 * S;
  const rShaftMid = 0.044 * S;
  const rShaftTop = 0.056 * S;
  const barHalfW = 0.36 * S;
  const rBar = 0.024 * S;
  const ringCenterY = perchY - 0.22 * S;
  const rRing = 0.125 * S;
  const rOrb = 0.056 * S;
  const lanternX = barHalfW + 0.14 * S;
  const crookTipY = perchY - 0.02 * S;
  const lanternHookY = crookTipY - 0.11 * S;
  const rLantern = 0.076 * S;
  const lanternH = 0.22 * S;
  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, shaftBotY, perchY,
    rShaftBase, rShaftMid, rShaftTop, barHalfW, rBar, ringCenterY, rRing, rOrb,
    lanternX, crookTipY, lanternHookY, rLantern, lanternH,
    hasSpectralRaven, hasHangingLantern
  });

  const matStone = makeMat('mat_perch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_perch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_perch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWrap = makeMat('mat_perch_wrap', 'cloth_accent', {
    color: pal.wrap, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRaven = makeMat('mat_raven_body', 'organic_skin', {
    color: pal.raven, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRavenSec = makeMat('mat_raven_plumage', 'secondary_trim', {
    color: pal.ravenSec, roughness: 0.38, metalness: 0.10
  });
  const matGlass = makeMat('mat_spectral_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_spectral_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ectoplasm_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_perch_stone) matByName.mat_perch_stone.color.set(p.stone);
    if (matByName.mat_perch_iron) matByName.mat_perch_iron.color.set(p.iron);
    if (matByName.mat_perch_brass) matByName.mat_perch_brass.color.set(p.brass);
    if (matByName.mat_perch_wrap) matByName.mat_perch_wrap.color.set(p.wrap);
    if (matByName.mat_raven_body) matByName.mat_raven_body.color.set(p.raven);
    if (matByName.mat_raven_plumage) matByName.mat_raven_plumage.color.set(p.ravenSec);
    if (matByName.mat_spectral_glass) matByName.mat_spectral_glass.color.set(p.glass);
    if (matByName.mat_spectral_core) {
      matByName.mat_spectral_core.color.set(gHex);
      setDayEmissive(matByName.mat_spectral_core, gHex, 0.28);
      setNightEmissive(matByName.mat_spectral_core, gHex, 1.55);
    }
  });

  // --- Primary: Stepped Octagonal Gothic Stone Plinth ---
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.98, 0.055 * S],
    [L.rPlinthBot * 0.84, 0.075 * S],
    [L.rPlinthBot * 0.78, 0.165 * S],
    [L.rPlinthTop, 0.195 * S],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('perch_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rShaftBase * 1.85, L.plinthH - 0.015 * S],
    [L.rShaftBase * 1.72, L.plinthH + 0.032 * S],
    [L.rShaftBase * 1.25, L.plinthH + 0.058 * S],
    [0, L.plinthH + 0.058 * S]
  ], 10));
  const plinthCollar = markNamedPart(makeMesh('perch_plinth_collar', plinthCollarGeo, matIron));
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.125 * S, 0.05 * S],
    [0.065 * S, 0.19 * S],
    [0, 0.215 * S]
  ], 0.052 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bMesh = makeMesh(`perch_buttress_${i + 1}`, buttressGeo, matIron);
    bMesh.position.set(Math.cos(ang) * (L.rPlinthTop * 0.86), 0.004 * S, Math.sin(ang) * (L.rPlinthTop * 0.86));
    bMesh.rotation.y = -ang;
    animGroup.add(bMesh);
  }
  buttressGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('perch_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.125 * S, L.rPlinthBot * 0.78 + 0.004 * S);
  plaqueMesh.rotation.x = -0.14;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_perch_rune_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: '#1E2528',
      primaryColor: '#26F08E',
      accentColor: '#C2A05A',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#26F08E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.66, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.34, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.30, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('perch_plaque_decal', plaqueMesh, matRuneDecal, [0.115 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Primary: Fluted Gothic Column & Spiral Vine ---
  const shaftSpan = L.ringCenterY - L.rRing - L.shaftBotY + 0.03 * S;
  const shaftTopY = L.shaftBotY + shaftSpan;
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBase, L.shaftBotY],
    [L.rShaftBase * 0.92, L.shaftBotY + shaftSpan * 0.14],
    [L.rShaftMid * 1.18, L.shaftBotY + shaftSpan * 0.28],
    [L.rShaftMid, L.shaftBotY + shaftSpan * 0.52],
    [L.rShaftMid * 1.32, L.shaftBotY + shaftSpan * 0.58],
    [L.rShaftMid * 0.96, L.shaftBotY + shaftSpan * 0.64],
    [L.rShaftTop * 0.92, L.shaftBotY + shaftSpan * 0.88],
    [L.rShaftTop * 1.28, shaftTopY],
    [0, shaftTopY]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('perch_shaft_main', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const ribPts = [
      [Math.cos(ang) * (L.rShaftBase * 0.92), L.shaftBotY + 0.04 * S, Math.sin(ang) * (L.rShaftBase * 0.92)],
      [Math.cos(ang) * (L.rShaftMid * 1.05), L.shaftBotY + shaftSpan * 0.45, Math.sin(ang) * (L.rShaftMid * 1.05)],
      [Math.cos(ang) * (L.rShaftTop * 1.02), shaftTopY - 0.02 * S, Math.sin(ang) * (L.rShaftTop * 1.02)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.011 * S, 0.013 * S], 10, 6);
    animGroup.add(makeMesh(`perch_shaft_rib_${i + 1}`, ribGeo, matBrass));
    ribGeo.dispose();
  }

  const vineGeo = wrapRibbonOnSurface(
    (_y, t) => L.rShaftBase * (1 - t * 0.36) + Math.sin(t * Math.PI) * 0.008 * S,
    L.shaftBotY + 0.06 * S,
    shaftTopY - 0.05 * S,
    { turns: 2.2, samples: 28, thickness: 0.010 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const vineMesh = markNamedPart(makeMesh('perch_shaft_vine', vineGeo, matBrass));
  animGroup.add(vineMesh);
  vineGeo.dispose();

  // --- Secondary: Arcane Halo Ring & Spectral Soul Crystal Cradle ---
  const ringMesh = markNamedPart(makeMesh('perch_ring_frame', new THREE.TorusGeometry(L.rRing, 0.020 * S, 10, 24), matIron));
  ringMesh.position.set(0, L.ringCenterY, 0);
  animGroup.add(ringMesh);

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.095 * S, 0.016 * S, 2, 2.4));
  const hubMesh = markNamedPart(makeMesh('perch_junction_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.perchY - 0.045 * S, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const backCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.09 * S], [0.065 * S, -0.02 * S], [0.042 * S, 0.075 * S], [0, 0.11 * S], [-0.042 * S, 0.075 * S], [-0.065 * S, -0.02 * S]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const backCrest = markNamedPart(makeMesh('perch_back_crest', backCrestGeo, matBrass));
  backCrest.position.set(0, L.perchY - 0.042 * S, -0.048 * S);
  animGroup.add(backCrest);
  backCrestGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rMesh = makeMesh(`perch_rivet_${tag}`, rivetGeo, matBrass);
    rMesh.position.set(sx * 0.036 * S, L.perchY - 0.045 * S, 0.046 * S);
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const prongPts = [
      [Math.cos(ang) * L.rRing, L.ringCenterY + Math.sin(ang) * L.rRing, 0],
      [Math.cos(ang) * (L.rRing * 0.72), L.ringCenterY + Math.sin(ang) * (L.rRing * 0.72), 0.018 * S * (i % 2 === 0 ? 1 : -1)],
      [Math.cos(ang) * (L.rOrb * 1.15), L.ringCenterY + Math.sin(ang) * (L.rOrb * 1.15), 0]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.009 * S, 0.005 * S], 8, 6);
    animGroup.add(makeMesh(`perch_cradle_prong_${i + 1}`, prongGeo, matBrass));
    prongGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const crystalMesh = markNamedPart(makeMesh('spectral_soul_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // --- Primary: Curved Raven Crossbar, Leather Grip & Gothic Scroll Brackets ---
  const barPts = [
    [-L.barHalfW, L.perchY + 0.022 * S, 0],
    [-L.barHalfW * 0.5, L.perchY - 0.006 * S, 0],
    [0, L.perchY, 0],
    [L.barHalfW * 0.5, L.perchY - 0.006 * S, 0],
    [L.barHalfW, L.perchY + 0.022 * S, 0]
  ];
  const barGeo = makeTaperedTube(barPts, [L.rBar * 0.88, L.rBar, L.rBar * 1.12, L.rBar, L.rBar * 0.88], 18, 10);
  const barMesh = markNamedPart(makeMesh('perch_crossbar_main', barGeo, matIron));
  animGroup.add(barMesh);
  barGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.14 * S],
    [L.rBar * 1.24, -0.14 * S],
    [L.rBar * 1.28, -0.07 * S],
    [L.rBar * 1.26, 0.07 * S],
    [L.rBar * 1.24, 0.14 * S],
    [0, 0.14 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('perch_grip_wrap', gripGeo, matWrap));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.perchY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rBar * 1.44, -0.016 * S],
    [L.rBar * 1.52, 0],
    [L.rBar * 1.44, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [L.rBar * 1.35, -0.02 * S],
    [L.rBar * 1.48, 0.015 * S],
    [L.rBar * 0.72, 0.042 * S],
    [L.rBar * 1.05, 0.070 * S],
    [0, 0.115 * S]
  ], 10));

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const col = makeMesh(`perch_grip_collar_${tag}`, collarGeo, matBrass);
    col.rotation.z = Math.PI * 0.5;
    col.position.set(sx * 0.145 * S, L.perchY, 0);
    animGroup.add(col);

    const fin = markNamedPart(makeMesh(`perch_finial_${tag}`, finialGeo, matBrass));
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fin.position.set(sx * L.barHalfW, L.perchY + 0.022 * S, 0);
    animGroup.add(fin);

    const bracePts = [
      [sx * (L.rRing * 0.85), L.ringCenterY - 0.03 * S, 0],
      [sx * (L.barHalfW * 0.52), L.ringCenterY + 0.03 * S, 0],
      [sx * (L.barHalfW * 0.68), L.perchY - 0.008 * S, 0]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.015 * S, 0.012 * S, 0.014 * S], 12, 8);
    animGroup.add(makeMesh(`perch_scroll_brace_${tag}`, braceGeo, matIron));
    braceGeo.dispose();
  }
  collarGeo.dispose();
  finialGeo.dispose();

  // --- Structure Knob 1: Suspended Spectral Green Lantern (+X Asymmetry) ---
  if (hasHangingLantern) {
    const crookPts = [
      [L.rRing * 0.92, L.ringCenterY + 0.02 * S, 0],
      [L.barHalfW * 0.82, L.ringCenterY + 0.14 * S, 0],
      [L.lanternX - 0.04 * S, L.crookTipY + 0.07 * S, 0],
      [L.lanternX, L.crookTipY, 0]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 8);
    const crookMesh = markNamedPart(makeMesh('perch_lantern_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    makeStrutBetween(
      'perch_lantern_chain',
      [L.lanternX, L.crookTipY + 0.008 * S, 0],
      [L.lanternX, L.lanternHookY - 0.012 * S, 0],
      [0.008 * S, 0.008 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
    }));

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.012 * S],
      [0.024 * S, -0.008 * S],
      [L.rLantern * 1.24, -0.058 * S],
      [L.rLantern * 1.04, -0.068 * S],
      [0, -0.068 * S]
    ], 8));
    const capMesh = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
    lanternPivot.add(capMesh);
    capGeo.dispose();

    const baseSaucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.lanternH + 0.032 * S],
      [L.rLantern * 0.98, -L.lanternH + 0.032 * S],
      [L.rLantern * 1.06, -L.lanternH + 0.016 * S],
      [L.rLantern * 0.42, -L.lanternH - 0.018 * S],
      [0, -L.lanternH - 0.042 * S]
    ], 8));
    const saucerMesh = markNamedPart(makeMesh('lantern_base_saucer', baseSaucerGeo, matIron));
    lanternPivot.add(saucerMesh);
    baseSaucerGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const rTop = L.rLantern * 0.94;
      const rBot = L.rLantern * 0.82;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [Math.cos(ang) * rTop, -0.062 * S, Math.sin(ang) * rTop],
        [Math.cos(ang) * rBot, -L.lanternH + 0.026 * S, Math.sin(ang) * rBot],
        [0.007 * S, 0.006 * S],
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
    }

    const glassGeo = makeLatheProfile([
      [0, -0.064 * S],
      [L.rLantern * 0.80, -0.064 * S],
      [L.rLantern * 0.72, -L.lanternH + 0.030 * S],
      [0, -L.lanternH + 0.030 * S]
    ], 8);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_body', glassGeo, matGlass, false));
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.34, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 0.82, scaleY: 1.65, scaleZ: 0.82, seed: 19
    });
    const flameMesh = markNamedPart(makeMesh('lantern_spectral_flame', flameGeo, matCore, false));
    flameMesh.position.set(0, -L.lanternH * 0.58, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();
  }

  // --- Structure Knob 2: Sculpted Spectral Green Raven Perched on Crossbar ---
  if (hasSpectralRaven) {
    const ravenGroup = makeGroup('spectral_raven_group');
    ravenGroup.position.set(-0.025 * S, L.perchY + L.rBar * 0.95, 0);
    ravenGroup.rotation.y = 0.18;
    animGroup.add(ravenGroup);

    const talonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const talon = makeMesh(`raven_talon_${tag}`, talonGeo, matBrass);
      talon.position.set(sx * 0.038 * S, -0.004 * S, 0.008 * S);
      ravenGroup.add(talon);

      makeStrutBetween(
        `raven_leg_${tag}`,
        [sx * 0.038 * S, -0.002 * S, 0.004 * S],
        [sx * 0.034 * S, 0.072 * S, -0.012 * S],
        [0.010 * S, 0.012 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: ravenGroup }
      );
    }
    talonGeo.dispose();

    const bodyGeo = makeLatheProfile([
      [0, -0.14 * S],
      [0.042 * S, -0.12 * S],
      [0.088 * S, -0.05 * S],
      [0.098 * S, 0.03 * S],
      [0.078 * S, 0.11 * S],
      [0.048 * S, 0.16 * S],
      [0, 0.175 * S]
    ], 14, [0.92, 1.0, 1.08]);
    const bodyMesh = markNamedPart(makeMesh('raven_body', bodyGeo, matRaven));
    bodyMesh.position.set(0, 0.145 * S, -0.018 * S);
    bodyMesh.rotation.x = 0.56;
    ravenGroup.add(bodyMesh);
    bodyGeo.dispose();

    const chestRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    chestRuneGeo.scale(0.85, 1.35, 0.45);
    const chestRune = makeMesh('raven_chest_rune', chestRuneGeo, matCore, false);
    chestRune.position.set(0, 0.175 * S, 0.082 * S);
    chestRune.rotation.x = -0.22;
    ravenGroup.add(chestRune);
    chestRuneGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 8, amp: 0.11, freq: 4.0, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.08, seed: 11
    });
    const ruffMesh = makeMesh('raven_neck_ruff', ruffGeo, matRavenSec);
    ruffMesh.position.set(0, 0.255 * S, 0.045 * S);
    ravenGroup.add(ruffMesh);
    ruffGeo.dispose();

    const headGeo = makeSmoothBlob(0.066 * S, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.12, seed: 5
    });
    const headMesh = markNamedPart(makeMesh('raven_head', headGeo, matRaven));
    headMesh.position.set(0, 0.315 * S, 0.068 * S);
    ravenGroup.add(headMesh);
    headGeo.dispose();

    const crestGeo = makeFeatherGeo(0.095 * S, 0.026 * S, 0.010 * S, { droop: 0.015 * S, style: 'avian_organic' });
    const crestMesh = makeMesh('raven_head_crest', crestGeo, matRavenSec);
    crestMesh.position.set(0, 0.365 * S, 0.052 * S);
    crestMesh.rotation.set(-0.35, Math.PI, 0);
    ravenGroup.add(crestMesh);
    crestGeo.dispose();

    const beakUpperGeo = makeTaperedTube([
      [0, 0.314 * S, 0.115 * S],
      [0, 0.310 * S, 0.168 * S],
      [0, 0.292 * S, 0.215 * S]
    ], [0.024 * S, 0.016 * S, 0.004 * S], 10, 8);
    const beakUpper = markNamedPart(makeMesh('raven_beak_upper', beakUpperGeo, matIron));
    ravenGroup.add(beakUpper);
    beakUpperGeo.dispose();

    const beakLowerGeo = makeTaperedTube([
      [0, 0.295 * S, 0.112 * S],
      [0, 0.292 * S, 0.162 * S],
      [0, 0.290 * S, 0.194 * S]
    ], [0.016 * S, 0.011 * S, 0.003 * S], 8, 6);
    const beakLower = makeMesh('raven_beak_lower', beakLowerGeo, matIron);
    ravenGroup.add(beakLower);
    beakLowerGeo.dispose();

    const rEye = 0.014 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const wingCovertGeo = makeSmoothBlob(0.075 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.42, scaleY: 1.55, scaleZ: 0.95, seed: 23
    });
    const wingFeatherGeo = makeFeatherGeo(0.21 * S, 0.044 * S, 0.012 * S, { droop: 0.025 * S, style: 'avian_organic' });

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const eyeMesh = makeMesh(`raven_eye_${tag}`, eyeGeo, matCore, false);
      eyeMesh.position.set(sx * 0.046 * S, 0.324 * S, 0.114 * S);
      ravenGroup.add(eyeMesh);

      const wingCovert = markNamedPart(makeMesh(`raven_wing_${tag}`, wingCovertGeo, matRavenSec));
      wingCovert.position.set(sx * 0.088 * S, 0.155 * S, -0.025 * S);
      wingCovert.rotation.set(0.58, sx * 0.14, sx * -0.18);
      ravenGroup.add(wingCovert);

      const wingTip = makeMesh(`raven_wing_tip_${tag}`, wingFeatherGeo, matRaven);
      wingTip.position.set(sx * 0.086 * S, 0.125 * S, -0.055 * S);
      wingTip.rotation.set(0.76, Math.PI + sx * 0.18, sx * 0.16);
      ravenGroup.add(wingTip);
    }
    eyeGeo.dispose();
    wingCovertGeo.dispose();
    wingFeatherGeo.dispose();

    const tailFeatherGeo = makeFeatherGeo(0.22 * S, 0.046 * S, 0.010 * S, { droop: 0.028 * S, style: 'avian_organic' });
    for (const [ti, yawOff, matT] of [[1, -0.22, matRavenSec], [2, 0, matRaven], [3, 0.22, matRavenSec]]) {
      const tf = makeMesh(`raven_tail_${ti}`, tailFeatherGeo, matT);
      tf.position.set(yawOff * 0.05 * S, 0.062 * S, -0.105 * S);
      tf.rotation.set(0.72 + (rand() - 0.5) * 0.05, Math.PI + yawOff, 0);
      ravenGroup.add(tf);
    }
    tailFeatherGeo.dispose();
  }

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('familiar_perch', animGroup, [0, L.perchY + L.rBar * 1.25, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinthTop * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_core_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_perch_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_perch_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.perchY, 0],
    halfExtents: [L.barHalfW + 0.08 * S, 0.06 * S, 0.06 * S],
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