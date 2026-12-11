// Asset: glowing_bifrost_crystal_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Role: Asgardian Bifrost Crystal Luminaire (interactive_prop · static_diorama)
// Features: Octagonal basalt plinth, prismatic crystal core, articulated astrolabe rings & runic chains

export const meta = {
  id: 'glowing_bifrost_crystal_lamp',
  name: 'Glowing Bifrost Crystal Lamp',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'crystal', 'bifrost', 'nordic', 'arcane', 'lighting', 'fantasy', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the Bifrost crystal chamber for ambient aura or particle VFX',
    top_stack: 'Finial apex above the Nordic crown spire for arcane wisps or status VFX',
    slot_1: 'Front basalt pedestal ledge for small rune stones, charms, or offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'asgard_gold',
      options: ['asgard_gold', 'frost_jotun', 'obsidian_rune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.80,
      min: 2.40,
      max: 3.60,
      step: 0.10
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasRunicChains: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Asgardian Bifrost Lamp',
      values: { colorway: 'asgard_gold', accentColor: '', lampHeight: 2.80, ringCount: 2, hasRunicChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waystone Lamp',
      values: { colorway: 'frost_jotun', accentColor: '', lampHeight: 2.40, ringCount: 0, hasRunicChains: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Rainbow Spire Lamp',
      values: { colorway: 'asgard_gold', accentColor: '', lampHeight: 3.60, ringCount: 3, hasRunicChains: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Twilight Bifrost Beacon',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', lampHeight: 2.90, ringCount: 2, hasRunicChains: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frost Astrolabe Pillar',
      values: { colorway: 'frost_jotun', accentColor: '#FF3B6B', lampHeight: 3.10, ringCount: 1, hasRunicChains: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'nordic_wall_rune_sconce',
    'bifrost_crystal_brazier',
    'asgard_hanging_chandelier',
    'runic_pathway_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['asgard_gold', 'frost_jotun', 'obsidian_rune'], 'asgard_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.40, 3.60, 2.80);
  const ringCount = clampInt(options.ringCount, 0, 3, 2);
  const hasRunicChains = options.hasRunicChains !== undefined ? Boolean(options.hasRunicChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, ringCount, hasRunicChains, nightMode, scale: scaleVal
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
    asgard_gold: {
      stone: '#5E6572',
      iron: '#363C47',
      brass: '#D8A94B',
      glass: '#A4E5FF',
      core: '#00E5FF',
      prismA: '#FF3B6B',
      prismB: '#FF9E2C',
      plaqueBg: '#272D38'
    },
    frost_jotun: {
      stone: '#738294',
      iron: '#3E4C5E',
      brass: '#BCC9D8',
      glass: '#C2F0FF',
      core: '#38E8FF',
      prismA: '#A86BFF',
      prismB: '#5CF2C2',
      plaqueBg: '#223142'
    },
    obsidian_rune: {
      stone: '#3D414B',
      iron: '#262A32',
      brass: '#C99642',
      glass: '#9BD4FF',
      core: '#00E5FF',
      prismA: '#FF3B6B',
      prismB: '#FFB03B',
      plaqueBg: '#1B1E26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.asgard_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.44 * S;
  const plinthStepY = 0.14 * S;
  const rPlinth = 0.34 * S;
  const rPlinthTop = 0.21 * S;
  const rShaftBot = 0.125 * S;
  const rShaftMid = 0.095 * S;
  const rShaftTop = 0.115 * S;
  const lanternH = 0.68 * S;
  const crownH = 0.34 * S;
  const finialH = 0.24 * S;
  const shaftH = Math.max(0.70 * S, totalH - plinthH - lanternH - crownH - finialH);
  const cradleY = plinthH + shaftH;
  const lanternCenterY = cradleY + lanternH * 0.52;
  const crownY = cradleY + lanternH;
  const finialY = crownY + crownH;
  const rCradle = 0.24 * S;
  const rCage = 0.27 * S;
  const rGlass = 0.185 * S;
  const rCrown = 0.33 * S;
  const rCore = 0.088 * S;
  const crystalH = lanternH * 0.66;
  const rRing1 = 0.34 * S;
  const rRing2 = 0.40 * S;
  const rRing3 = 0.46 * S;
  const plaqueW = 0.20 * S;
  const plaqueH = 0.115 * S;
  const plaqueD = 0.028 * S;
  const rDial = 0.068 * S;

  const L = strictLayout({
    S, totalH, plinthH, plinthStepY, rPlinth, rPlinthTop,
    rShaftBot, rShaftMid, rShaftTop, shaftH,
    cradleY, lanternH, lanternCenterY, crownY, crownH, finialY, finialH,
    rCradle, rCage, rGlass, rCrown, rCore, crystalH,
    rRing1, rRing2, rRing3, plaqueW, plaqueH, plaqueD, rDial,
    ringCount, hasRunicChains
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';
  const matStone = makeMat('mat_bifrost_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: weatherMode
  });
  const matIron = makeMat('mat_bifrost_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.46,
    metalness: 0.48,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: weatherMode
  });
  const matBrass = makeMat('mat_bifrost_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_bifrost_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_bifrost_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matPrismA = makeMat('mat_bifrost_prism_a', 'emissive_core', {
    color: pal.prismA,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pal.prismA,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: pal.prismA,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.prismA,
    nightEmissiveIntensity: 1.40
  });
  const matPrismB = makeMat('mat_bifrost_prism_b', 'emissive_core', {
    color: pal.prismB,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pal.prismB,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: pal.prismB,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.prismB,
    nightEmissiveIntensity: 1.40
  });

  registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

  const matRunePlaque = makeCanvasDecal('mat_bifrost_rune_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.14, w - 26, h * 0.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.prismA;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(36, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.26, w - 36, h * 0.78);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIFROST', w * 0.5, h * 0.54, w - 40);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.24,
    transparent: false,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matRuneDial = makeCanvasDecal('mat_bifrost_rune_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.prismB;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.32,
    clipCircle: true,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.asgard_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_bifrost_stone) matByName.mat_bifrost_stone.color.set(p.stone);
    if (matByName.mat_bifrost_iron) matByName.mat_bifrost_iron.color.set(p.iron);
    if (matByName.mat_bifrost_brass) matByName.mat_bifrost_brass.color.set(p.brass);
    if (matByName.mat_bifrost_glass) matByName.mat_bifrost_glass.color.set(p.glass);
    if (matByName.mat_bifrost_core) {
      matByName.mat_bifrost_core.color.set(cHex);
      setDayEmissive(matByName.mat_bifrost_core, cHex, 0.35);
      setNightEmissive(matByName.mat_bifrost_core, cHex, 1.65);
    }
    if (matByName.mat_bifrost_prism_a) {
      matByName.mat_bifrost_prism_a.color.set(p.prismA);
      setDayEmissive(matByName.mat_bifrost_prism_a, p.prismA, 0.28);
      setNightEmissive(matByName.mat_bifrost_prism_a, p.prismA, 1.40);
    }
    if (matByName.mat_bifrost_prism_b) {
      matByName.mat_bifrost_prism_b.color.set(p.prismB);
      setDayEmissive(matByName.mat_bifrost_prism_b, p.prismB, 0.28);
      setNightEmissive(matByName.mat_bifrost_prism_b, p.prismB, 1.40);
    }
    if (matByName.mat_bifrost_rune_plaque) {
      setDayEmissive(matByName.mat_bifrost_rune_plaque, cHex, 0.16);
      setNightEmissive(matByName.mat_bifrost_rune_plaque, cHex, 0.92);
    }
    if (matByName.mat_bifrost_rune_dial) {
      setDayEmissive(matByName.mat_bifrost_rune_dial, cHex, 0.14);
      setNightEmissive(matByName.mat_bifrost_rune_dial, cHex, 0.85);
    }
  });

  // 1. Octagonal Basalt Plinth & Buttress Claws
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthStepY * 0.72],
    [L.rPlinth * 0.90, L.plinthStepY],
    [L.rPlinth * 0.80, L.plinthStepY + 0.014 * S],
    [L.rPlinthTop * 1.14, L.plinthH * 0.78],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('lamp_basalt_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.045 * S],
    [L.rPlinthTop * 1.14, L.plinthH - 0.045 * S],
    [L.rPlinthTop * 1.20, L.plinthH - 0.018 * S],
    [L.rPlinthTop * 1.06, L.plinthH + 0.022 * S],
    [0, L.plinthH + 0.022 * S]
  ], 12));
  const plinthCollar = markNamedPart(makeMesh('lamp_plinth_collar', plinthCollarGeo, matBrass));
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.13 * S, 0],
    [0.11 * S, 0.08 * S],
    [0.045 * S, 0.28 * S],
    [0, 0.30 * S]
  ], 0.064 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const claw = makeMesh(`lamp_buttress_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(Math.cos(ang) * (L.rPlinth * 0.64), 0.006 * S, Math.sin(ang) * (L.rPlinth * 0.64));
    claw.rotation.y = -ang;
    animGroup.add(claw);

    const rivet = makeMesh(`lamp_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rPlinthTop * 1.17), L.plinthH - 0.016 * S, Math.sin(ang) * (L.rPlinthTop * 1.17));
    animGroup.add(rivet);
  }
  clawGeo.dispose();
  rivetGeo.dispose();

  // Front Rune Plaque (+Z) & Rear Astrolabe Tuning Dial (-Z)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' })
  );
  const plaqueFrame = markNamedPart(makeMesh('lamp_front_plaque_frame', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.plinthH * 0.58, L.rPlinthTop * 1.16);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('lamp_front_rune_decal', plaqueFrame, matRunePlaque, [L.plaqueW - 0.036 * S, L.plaqueH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const dialBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial * 1.14, 0],
    [L.rDial * 1.14, 0.022 * S],
    [L.rDial * 0.98, 0.032 * S],
    [0, 0.032 * S]
  ], 16));
  const dialBezel = markNamedPart(makeMesh('lamp_rear_dial_bezel', dialBezelGeo, matBrass));
  dialBezel.rotation.x = -Math.PI * 0.5;
  dialBezel.position.set(0, L.plinthH * 0.58, -(L.rPlinthTop * 1.10));
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('lamp_rear_dial_decal', dialBezel, matRuneDial, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Fluted Nordic Column Shaft, Mid Collar & Asymmetric Wayfinder Scroll
  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rShaftBot, L.plinthH - 0.02 * S],
    [L.rShaftBot * 0.92, L.plinthH + L.shaftH * 0.14],
    [L.rShaftMid, L.plinthH + L.shaftH * 0.52],
    [L.rShaftTop * 0.95, L.plinthH + L.shaftH * 0.86],
    [L.rShaftTop * 1.12, L.cradleY + 0.02 * S],
    [0, L.cradleY + 0.02 * S]
  ], 8)));
  const shaftMesh = markNamedPart(makeMesh('lamp_column_shaft', shaftGeo, matStone));
  shaftMesh.rotation.y = Math.PI / 8;
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeStrutBetween(
      `lamp_shaft_rib_${i + 1}`,
      [Math.cos(ang) * (L.rShaftBot * 0.96), L.plinthH, Math.sin(ang) * (L.rShaftBot * 0.96)],
      [Math.cos(ang) * (L.rShaftTop * 0.96), L.cradleY, Math.sin(ang) * (L.rShaftTop * 0.96)],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    rib.castShadow = true;
  }

  const midCollarY = L.plinthH + L.shaftH * 0.54;
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, midCollarY - 0.055 * S],
    [L.rShaftMid * 1.24, midCollarY - 0.055 * S],
    [L.rShaftMid * 1.42, midCollarY],
    [L.rShaftMid * 1.24, midCollarY + 0.055 * S],
    [0, midCollarY + 0.055 * S]
  ], 12));
  const midCollar = markNamedPart(makeMesh('lamp_mid_collar', midCollarGeo, matBrass));
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const smallGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const spectrumMats = [matCore, matPrismA, matPrismB, matCore];
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const gem = makeMesh(`lamp_collar_gem_${i + 1}`, smallGemGeo, spectrumMats[i], false);
    gem.position.set(Math.cos(ang) * (L.rShaftMid * 1.44), midCollarY, Math.sin(ang) * (L.rShaftMid * 1.44));
    gem.rotation.y = ang + Math.PI * 0.25;
    animGroup.add(gem);
  }

  // Asymmetric Side Wayfinder Scroll Arm (+X focal silhouette break)
  const scrollPts = [
    [L.rShaftMid * 0.85, midCollarY + 0.02 * S, 0],
    [L.rShaftMid + 0.11 * S, midCollarY + 0.14 * S, 0.01 * S],
    [L.rShaftMid + 0.21 * S, midCollarY + 0.16 * S, 0.015 * S],
    [L.rShaftMid + 0.24 * S, midCollarY + 0.08 * S, 0.015 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S], 12, 8, {
    profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
  }));
  const scrollArm = markNamedPart(makeMesh('lamp_wayfinder_scroll', scrollGeo, matBrass));
  animGroup.add(scrollArm);
  scrollGeo.dispose();

  const charmTop = [L.rShaftMid + 0.23 * S, midCollarY + 0.08 * S, 0.015 * S];
  const charmBot = [L.rShaftMid + 0.23 * S, midCollarY - 0.10 * S, 0.015 * S];
  makeStrutBetween('lamp_wayfinder_chain', charmTop, charmBot, 0.007 * S, matIron, {
    embed: 0.012 * S, radialSeg: 6, parent: animGroup
  });
  const wayfinderGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const wayfinderGem = makeMesh('lamp_wayfinder_prism', wayfinderGemGeo, matPrismB, false);
  wayfinderGem.position.set(charmBot[0], charmBot[1] - 0.022 * S, charmBot[2]);
  wayfinderGem.scale.set(0.85, 1.45, 0.85);
  animGroup.add(wayfinderGem);
  wayfinderGemGeo.dispose();

  // 3. Lantern Cradle, Sweeping Nordic Cage Ribs & Glass Enclosure
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cradleY - 0.04 * S],
    [L.rShaftTop * 1.12, L.cradleY - 0.04 * S],
    [L.rCradle * 0.78, L.cradleY + 0.02 * S],
    [L.rCradle, L.cradleY + 0.075 * S],
    [L.rCradle * 1.05, L.cradleY + 0.105 * S],
    [L.rCradle * 0.90, L.cradleY + 0.125 * S],
    [0, L.cradleY + 0.125 * S]
  ], 8));
  const cradleMesh = markNamedPart(makeMesh('lamp_lantern_cradle', cradleGeo, matBrass));
  cradleMesh.rotation.y = Math.PI / 8;
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.cradleY + 0.095 * S],
    [L.rGlass * 0.86, L.cradleY + 0.095 * S],
    [L.rGlass, L.lanternCenterY],
    [L.rGlass * 0.90, L.crownY + 0.015 * S],
    [0, L.crownY + 0.015 * S]
  ], 8);
  const glassMesh = markNamedPart(makeMesh('lamp_prism_glass', glassGeo, matGlass, false));
  glassMesh.rotation.y = Math.PI / 8;
  glassMesh.renderOrder = 4;
  animGroup.add(glassMesh);
  glassGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const ribPts = [
      [c * (L.rCradle * 0.94), L.cradleY + 0.08 * S, s * (L.rCradle * 0.94)],
      [c * (L.rCage * 1.06), L.cradleY + L.lanternH * 0.34, s * (L.rCage * 1.06)],
      [c * (L.rCage * 1.08), L.cradleY + L.lanternH * 0.68, s * (L.rCage * 1.08)],
      [c * (L.rCrown * 0.84), L.crownY + 0.02 * S, s * (L.rCrown * 0.84)]
    ];
    const cageRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.024 * S, 0.020 * S, 0.020 * S, 0.022 * S], 12, 8, {
      profile: 'd_trim', normalHint: [c, 0, s], capEnds: true
    }));
    const cageRib = makeMesh(`lamp_cage_rib_${i + 1}`, cageRibGeo, matIron);
    animGroup.add(cageRib);
    cageRibGeo.dispose();
  }

  // 4. Hero Bifrost Crystal Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cradleY + 0.115 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
  }));

  const emitterCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rCore * 1.25, -0.012 * S],
    [L.rCore * 1.38, 0.032 * S],
    [L.rCore * 1.08, 0.068 * S],
    [0, 0.055 * S]
  ], 8));
  const emitterCup = markNamedPart(makeMesh('lamp_crystal_emitter_cup', emitterCupGeo, matBrass));
  corePivot.add(emitterCup);
  emitterCupGeo.dispose();

  const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0.025 * S],
    [L.rCore * 0.72, 0.045 * S],
    [L.rCore, L.crystalH * 0.42],
    [L.rCore * 0.86, L.crystalH * 0.76],
    [0, L.crystalH]
  ], 6)));
  const mainCrystal = markNamedPart(makeMesh('lamp_bifrost_crystal_core', mainCrystalGeo, matCore, false));
  corePivot.add(mainCrystal);
  mainCrystalGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCore * 0.42, 0.02 * S],
    [L.rCore * 0.50, L.crystalH * 0.36],
    [0, L.crystalH * 0.64]
  ], 5)));
  const shardSpecs = [
    { ang: 0.2, tilt: 0.24, mat: matPrismA, sc: 0.92 },
    { ang: 2.3, tilt: 0.22, mat: matPrismB, sc: 0.88 },
    { ang: 4.4, tilt: 0.26, mat: matCore, sc: 0.82 }
  ];
  for (let i = 0; i < shardSpecs.length; i++) {
    const sp = shardSpecs[i];
    const shard = makeMesh(`lamp_bifrost_shard_${i + 1}`, shardGeo, sp.mat, false);
    shard.position.set(Math.cos(sp.ang) * (L.rCore * 0.56), 0.032 * S, Math.sin(sp.ang) * (L.rCore * 0.56));
    shard.rotation.set(Math.sin(sp.ang) * sp.tilt, sp.ang, -Math.cos(sp.ang) * sp.tilt);
    shard.scale.setScalar(sp.sc);
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 5. Structural Knob: Articulated Bifrost Astrolabe Rings (`ringCount`: 0..3)
  const ringRadii = [L.rRing1, L.rRing2, L.rRing3];
  const ringTilts = [
    [0.42, 0.25, 0.22],
    [-0.50, -0.35, 0.38],
    [0.24, 0.62, -0.46]
  ];
  const ringGemMats = [matCore, matPrismA, matPrismB];

  for (let rIdx = 0; rIdx < L.ringCount; rIdx++) {
    const rVal = ringRadii[rIdx];
    const rPivot = markNamedPart(mountPivotAtLocal(`ring_${rIdx + 1}_pivot`, animGroup, [0, L.lanternCenterY, 0], {
      role: 'astrolabe_ring',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: (rIdx % 2 === 0 ? 1 : -1) * (14 - rIdx * 3), spinAxis: 'y' }
    }));
    const rTilt = ringTilts[rIdx];
    const rOffset = makeOffsetGroup(rPivot, `ring_${rIdx + 1}_tilt_offset`, { rot: rTilt });

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rVal, 0.015 * S, 8, 28));
    const ringMesh = makeMesh(`lamp_astrolabe_ring_${rIdx + 1}`, ringGeo, rIdx === 1 ? matIron : matBrass);
    ringMesh.userData.allowFloat = true;
    rOffset.add(ringMesh);
    ringGeo.dispose();

    for (const sgn of [-1, 1]) {
      const nodeGem = makeMesh(`lamp_ring_${rIdx + 1}_gem_${sgn > 0 ? 'l' : 'r'}`, smallGemGeo, ringGemMats[rIdx], false);
      nodeGem.position.set(sgn * rVal, 0, 0);
      nodeGem.scale.setScalar(1.08);
      nodeGem.userData.allowFloat = true;
      rOffset.add(nodeGem);
    }

    if (rIdx === 0) {
      const trunnionAng = Math.PI * 0.25;
      for (const sgn of [-1, 1]) {
        makeStrutBetween(
          `lamp_ring_1_trunnion_${sgn > 0 ? 'l' : 'r'}`,
          [sgn * Math.cos(trunnionAng) * (L.rCage * 1.04), L.lanternCenterY, sgn * Math.sin(trunnionAng) * (L.rCage * 1.04)],
          [sgn * Math.cos(trunnionAng) * (L.rRing1 - 0.01 * S), L.lanternCenterY, sgn * Math.sin(trunnionAng) * (L.rRing1 - 0.01 * S)],
          0.010 * S,
          matBrass,
          { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }
  smallGemGeo.dispose();

  // 6. Flared Nordic Crown Canopy & Finial Spire
  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.crownY - 0.015 * S],
    [L.rCrown * 1.04, L.crownY - 0.015 * S],
    [L.rCrown, L.crownY + 0.032 * S],
    [L.rCrown * 0.72, L.crownY + L.crownH * 0.42],
    [L.rCrown * 0.46, L.crownY + L.crownH * 0.78],
    [L.rCrown * 0.26, L.finialY],
    [0, L.finialY]
  ], 8)));
  const crownMesh = markNamedPart(makeMesh('lamp_nordic_crown', crownGeo, matIron));
  crownMesh.rotation.y = Math.PI / 8;
  animGroup.add(crownMesh);
  crownGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    makeStrutBetween(
      `lamp_crown_ridge_${i + 1}`,
      [c * (L.rCrown * 1.02), L.crownY + 0.022 * S, s * (L.rCrown * 1.02)],
      [c * (L.rCrown * 0.22), L.finialY + 0.01 * S, s * (L.rCrown * 0.22)],
      [0.018 * S, 0.012 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialY - 0.02 * S],
    [0.088 * S, L.finialY - 0.02 * S],
    [0.068 * S, L.finialY + 0.04 * S],
    [0.042 * S, L.finialY + L.finialH * 0.52],
    [0.016 * S, L.finialY + L.finialH * 0.85],
    [0, L.totalH - 0.035 * S]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const finialStar = markNamedPart(makeMesh('lamp_finial_star', finialStarGeo, matCore, false));
  finialStar.position.set(0, L.totalH - 0.042 * S, 0);
  finialStar.scale.set(0.85, 1.35, 0.85);
  animGroup.add(finialStar);
  finialStarGeo.dispose();

  // 7. Structural Knob: Hanging Runic Chains & Under-Cradle Corbels (`hasRunicChains`)
  if (L.hasRunicChains) {
    const pendantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.075 * S, 0.008 * S, 1, 2.8));
    const pendantMats = [matCore, matPrismA, matPrismB, matCore];

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const eavePt = [c * (L.rCrown * 0.96), L.crownY - 0.005 * S, s * (L.rCrown * 0.96)];
      const dropLen = (0.20 + (rand() - 0.5) * 0.02) * S;
      const tipPt = [c * (L.rCrown * 0.96), L.crownY - dropLen, s * (L.rCrown * 0.96)];

      makeStrutBetween(`lamp_eave_chain_${i + 1}`, eavePt, tipPt, 0.007 * S, matBrass, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });

      const pendant = makeMesh(`lamp_eave_pendant_${i + 1}`, pendantGeo, pendantMats[i], false);
      pendant.position.set(tipPt[0], tipPt[1] - 0.022 * S, tipPt[2]);
      pendant.scale.set(0.80, 1.45, 0.80);
      animGroup.add(pendant);

      const corbel = makeMesh(`lamp_cradle_corbel_${i + 1}`, corbelGeo, matIron);
      corbel.position.set(c * (L.rShaftTop * 1.15), L.cradleY - 0.065 * S, s * (L.rShaftTop * 1.15));
      corbel.rotation.y = -ang + Math.PI * 0.5;
      corbel.rotation.x = 0.24;
      animGroup.add(corbel);
    }
    pendantGeo.dispose();
    corbelGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, L.crystalH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthStepY, L.rPlinth * 0.86], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_lamp_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.rPlinth * 1.04, L.plinthH * 0.5, L.rPlinth * 1.04],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_spire',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + (L.totalH - L.plinthH) * 0.5, 0],
    radius: Math.max(L.rCrown, L.ringCount > 0 ? ringRadii[L.ringCount - 1] : L.rCage),
    height: L.totalH - L.plinthH,
    axis: 'y',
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