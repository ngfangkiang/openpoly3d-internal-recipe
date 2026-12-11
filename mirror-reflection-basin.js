// Asset: mirror_reflection_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal stone-and-brass scrying basin with concave mirror pool, optional crescent arch & hovering focus crystal.
export const meta = {
  id: 'mirror_reflection_basin',
  name: 'Mirror Reflection Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_scrying', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mirror', 'basin', 'reflection', 'scrying', 'arcane', 'shrine', 'fountain', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the mirror reflection water surface for floating relics or scrying VFX',
    top_stack: 'Apex of the crescent mirror arch or basin rim center for status beacons',
    front_entry: 'Front floor approach anchor facing the basin inscription plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_marble',
      options: ['celestial_marble', 'obsidian_eclipse', 'elven_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.40,
      max: 0.68,
      step: 0.02
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasMirrorArch: {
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
      label: 'Celestial Marble Basin',
      values: { colorway: 'celestial_marble', accentColor: '', basinRadius: 0.52, pedestalHeight: 0.86, hasMirrorArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Elven Bowl',
      values: { colorway: 'elven_jade', accentColor: '', basinRadius: 0.40, pedestalHeight: 0.68, hasMirrorArch: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Arch Basin',
      values: { colorway: 'celestial_marble', accentColor: '#FF9E2C', basinRadius: 0.68, pedestalHeight: 1.08, hasMirrorArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Eclipse Scryer',
      values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', basinRadius: 0.56, pedestalHeight: 0.90, hasMirrorArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Obsidian Altar Basin',
      values: { colorway: 'obsidian_eclipse', accentColor: '#FF3B6B', basinRadius: 0.62, pedestalHeight: 0.76, hasMirrorArch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_scrying_orb',
    'celestial_astrolabe_stand',
    'runic_stone_brazier',
    'temple_offering_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_marble', 'obsidian_eclipse', 'elven_jade'], 'celestial_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.40, 0.68, 0.52);
  const pedestalHeight = clamp(options.pedestalHeight, 0.68, 1.08, 0.86);
  const hasMirrorArch = options.hasMirrorArch !== undefined ? Boolean(options.hasMirrorArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, pedestalHeight, hasMirrorArch, nightMode, scale: scaleVal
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
    celestial_marble: {
      stone: '#D6DCE6',
      trimStone: '#7C8798',
      brass: '#D4A24C',
      iron: '#3B424D',
      water: '#7AD4F5',
      accent: '#00E5FF',
      plaqueBg: '#2B313C'
    },
    obsidian_eclipse: {
      stone: '#3D4350',
      trimStone: '#262B36',
      brass: '#C99B50',
      iron: '#1F232C',
      water: '#6D8DF2',
      accent: '#FF3B6B',
      plaqueBg: '#191D26'
    },
    elven_jade: {
      stone: '#C6D5CC',
      trimStone: '#5B7A6D',
      brass: '#DFB65C',
      iron: '#364942',
      water: '#5EE0C8',
      accent: '#3AF0A8',
      plaqueBg: '#22342E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_marble;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rBowlOuter = basinRadius * S;
  const rBowlInner = rBowlOuter - 0.068 * S;
  const rWater = rBowlInner - 0.005 * S;
  const rPlinthBot = Math.max(rBowlOuter * 0.98, 0.44 * S);
  const rPlinthTop = rPlinthBot * 0.80;
  const plinthBotH = 0.095 * S;
  const plinthTopH = 0.088 * S;
  const plinthY = plinthBotH + plinthTopH;
  const bowlH = 0.22 * S;
  const totalBasinTopY = Math.max(pedestalHeight * S, plinthY + bowlH + 0.24 * S);
  const bowlBotY = totalBasinTopY - bowlH;
  const bowlInnerFloorY = bowlBotY + 0.062 * S;
  const waterY = totalBasinTopY - 0.044 * S;
  const colBotY = plinthY - 0.012 * S;
  const colTopY = bowlBotY + 0.025 * S;
  const rColBase = rPlinthTop * 0.56;
  const rColWaist = rPlinthTop * 0.34;
  const rColCap = rBowlOuter * 0.58;
  const waistY = colBotY + (colTopY - colBotY) * 0.46;
  const archPierH = 0.14 * S;
  const archSpanR = rBowlOuter * 0.86;
  const archApexY = totalBasinTopY + archPierH + archSpanR * 0.88;
  const archZ = -rBowlOuter * 0.54;
  const coreY = totalBasinTopY + archPierH + archSpanR * 0.34;
  const L = strictLayout({
    S,
    rBowlOuter,
    rBowlInner,
    rWater,
    rPlinthBot,
    rPlinthTop,
    plinthBotH,
    plinthTopH,
    plinthY,
    bowlH,
    bowlBotY,
    bowlTopY: totalBasinTopY,
    bowlInnerFloorY,
    waterY,
    colBotY,
    colTopY,
    rColBase,
    rColWaist,
    rColCap,
    waistY,
    archPierH,
    archSpanR,
    archApexY,
    archZ,
    coreY
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrimStone = makeMat('mat_basin_trim_stone', 'stone_mineral', {
    color: pal.trimStone,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMirrorWater = makeMat('mat_mirror_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.08,
    metalness: 0.42,
    hdrMetalness: 0.88,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.52 : 0.12,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matMirrorWater, {
    pulseHz: 0.45,
    pulseAmpRange: [0.88, 1.12]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_marble;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_trim_stone) matByName.mat_basin_trim_stone.color.set(p.trimStone);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_mirror_water) {
      matByName.mat_mirror_water.color.set(p.water);
      setDayEmissive(matByName.mat_mirror_water, p.water, 0.12);
      setNightEmissive(matByName.mat_mirror_water, gHex, 0.52);
    }
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.45);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('basin_plinth_lower', plinthBotGeo, matTrimStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH + 0.010 * S, 0.012 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('basin_plinth_upper', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.005 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    const rv = makeMesh(`plinth_rivet_${i}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rPlinthTop * 0.88), L.plinthY + 0.004 * S, Math.sin(a) * (L.rPlinthTop * 0.88));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const colSpan = L.colTopY - L.colBotY;
  const pedProfile = [
    [0, L.colBotY],
    [L.rColBase, L.colBotY],
    [L.rColBase * 1.04, L.colBotY + colSpan * 0.08],
    [L.rColBase * 0.86, L.colBotY + colSpan * 0.16],
    [L.rColWaist * 1.12, L.colBotY + colSpan * 0.32],
    [L.rColWaist, L.waistY],
    [L.rColWaist * 1.10, L.colBotY + colSpan * 0.62],
    [L.rColCap * 0.82, L.colBotY + colSpan * 0.82],
    [L.rColCap, L.colTopY],
    [0, L.colTopY]
  ];
  const pedGeo = makeLatheProfile(pedProfile, 24);
  const pedMesh = markNamedPart(makeMesh('basin_pedestal_column', pedGeo, matStone));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarH = 0.052 * S;
  const collarProfile = [
    [0, L.waistY - collarH * 0.5],
    [L.rColWaist + 0.012 * S, L.waistY - collarH * 0.5],
    [L.rColWaist + 0.028 * S, L.waistY - collarH * 0.18],
    [L.rColWaist + 0.032 * S, L.waistY],
    [L.rColWaist + 0.028 * S, L.waistY + collarH * 0.18],
    [L.rColWaist + 0.012 * S, L.waistY + collarH * 0.5],
    [0, L.waistY + collarH * 0.5]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 24));
  const collarMesh = markNamedPart(makeMesh('pedestal_waist_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rColCap * 0.92, L.bowlBotY],
    [L.rBowlOuter * 0.74, L.bowlBotY + L.bowlH * 0.24],
    [L.rBowlOuter * 0.94, L.bowlBotY + L.bowlH * 0.58],
    [L.rBowlOuter, L.bowlBotY + L.bowlH * 0.84],
    [L.rBowlOuter * 0.985, L.bowlTopY],
    [L.rBowlInner + 0.016 * S, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY - 0.018 * S],
    [L.rBowlInner * 0.94, L.bowlTopY - L.bowlH * 0.42],
    [L.rBowlInner * 0.66, L.bowlInnerFloorY + 0.016 * S],
    [0, L.bowlInnerFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 32);
  const bowlMesh = markNamedPart(makeMesh('basin_bowl_shell', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandProfile = [
    [0, L.bowlTopY - 0.055 * S],
    [L.rBowlOuter - 0.010 * S, L.bowlTopY - 0.055 * S],
    [L.rBowlOuter + 0.018 * S, L.bowlTopY - 0.038 * S],
    [L.rBowlOuter + 0.022 * S, L.bowlTopY - 0.020 * S],
    [L.rBowlOuter + 0.010 * S, L.bowlTopY - 0.004 * S],
    [L.rBowlInner + 0.026 * S, L.bowlTopY - 0.004 * S],
    [L.rBowlInner + 0.026 * S, L.bowlTopY - 0.055 * S],
    [0, L.bowlTopY - 0.055 * S]
  ];
  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimBandProfile, 32));
  const rimBandMesh = markNamedPart(makeMesh('basin_rim_molding', rimBandGeo, matBrass));
  animGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  const waterProfile = [
    [0, L.waterY - 0.016 * S],
    [L.rWater, L.waterY - 0.016 * S],
    [L.rWater, L.waterY],
    [0, L.waterY]
  ];
  const waterGeo = makeLatheProfile(waterProfile, 32);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matMirrorWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const matPoolDecal = makeCanvasDecal('mat_mirror_pool_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.47;
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    grad.addColorStop(0.45, 'rgba(140, 230, 255, 0.22)');
    grad.addColorStop(0.82, 'rgba(70, 165, 235, 0.14)');
    grad.addColorStop(1, 'rgba(20, 60, 110, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255, 245, 210, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(255, 245, 210, 0.50)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rIn = i % 3 === 0 ? rMax * 0.56 : rMax * 0.72;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.88, cy + Math.sin(a) * rMax * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(255, 252, 235, 0.82)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(cx - rMax * 0.22, cy - rMax * 0.18, rMax * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(cx + rMax * 0.24, cy + rMax * 0.14, rMax * 0.032, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 512,
    clipCircle: true,
    transparent: true,
    roughness: 0.10,
    metalness: 0.28,
    dayEmissive: '#B8F0FF',
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('mirror_pool_decal', waterMesh, matPoolDecal, [L.rWater * 1.80, L.rWater * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const buttressH = (L.bowlBotY + L.bowlH * 0.42) - L.plinthY;
  const buttressPts = [
    [0, 0],
    [L.rPlinthTop * 0.54, 0],
    [L.rPlinthTop * 0.44, buttressH * 0.36],
    [L.rBowlOuter * 0.56, buttressH * 0.82],
    [L.rBowlOuter * 0.48, buttressH],
    [0, buttressH]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buttressPts, 0.068 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.048 * S, 0.086 * S, 0.010 * S, 2, 2.4));

  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const bGrp = makeGroup(`basin_buttress_grp_${i}`);
    bGrp.rotation.y = ang;
    const bMesh = markNamedPart(makeMesh(`basin_buttress_${i}`, buttressGeo, matTrimStone));
    bMesh.position.set(0, L.plinthY - 0.012 * S, L.rColWaist * 0.68);
    bGrp.add(bMesh);

    const clasp = makeMesh(`buttress_clasp_${i}`, claspGeo, matBrass);
    clasp.position.set(0, L.plinthY + buttressH * 0.56, L.rColWaist * 0.68 + L.rPlinthTop * 0.36);
    bGrp.add(clasp);
    animGroup.add(bGrp);
  }
  buttressGeo.dispose();
  claspGeo.dispose();

  const medBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.4));
  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const mGrp = makeGroup(`rim_medallion_grp_${i}`);
    mGrp.rotation.y = ang;
    const bezel = markNamedPart(makeMesh(`rim_medallion_${i}`, medBezelGeo, matBrass));
    bezel.position.set(0, L.bowlTopY - 0.032 * S, L.rBowlOuter + 0.014 * S);
    mGrp.add(bezel);

    const gem = makeMesh(`rim_rune_gem_${i}`, medGemGeo, matRuneCore, false);
    gem.position.set(0, L.bowlTopY - 0.032 * S, L.rBowlOuter + 0.028 * S);
    mGrp.add(gem);
    animGroup.add(mGrp);
  }
  medBezelGeo.dispose();
  medGemGeo.dispose();

  const plaqueW = L.rPlinthTop * 0.56;
  const plaqueH = L.plinthTopH * 0.72;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('basin_front_plaque', plaqueGeo, matBrass));
  const frontFlatZ = L.rPlinthTop * Math.cos(Math.PI / 8);
  plaqueMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, frontFlatZ + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_basin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E6BE';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPECULUM', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('basin_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backReliefW = L.rPlinthTop * 0.52;
  const backReliefH = L.plinthTopH * 0.76;
  const backReliefGeo = makeRecessedPanel(backReliefW, backReliefH, 0.026 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const backReliefMesh = markNamedPart(makeMesh('basin_back_relief', backReliefGeo, matTrimStone));
  backReliefMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, -frontFlatZ - 0.008 * S);
  animGroup.add(backReliefMesh);
  backReliefGeo.dispose();

  const backSigilGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const backSigil = makeMesh('basin_back_sigil', backSigilGeo, matBrass);
  backSigil.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, -frontFlatZ - 0.014 * S);
  animGroup.add(backSigil);
  backSigilGeo.dispose();

  const crystalShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const shardA = makeMesh('plinth_crystal_a', crystalShardGeo, matRuneCore, false);
  shardA.scale.set(0.65, 1.55, 0.65);
  shardA.position.set(-L.rPlinthTop * 0.84, L.plinthBotH + 0.036 * S, L.rPlinthTop * 0.42);
  shardA.rotation.set(0.18, 0.4, 0.22);
  animGroup.add(shardA);
  const shardB = makeMesh('plinth_crystal_b', crystalShardGeo, matRuneCore, false);
  shardB.scale.set(0.48, 1.05, 0.48);
  shardB.position.set(-L.rPlinthTop * 0.90, L.plinthBotH + 0.022 * S, L.rPlinthTop * 0.34);
  shardB.rotation.set(-0.14, 0.9, 0.36);
  animGroup.add(shardB);
  crystalShardGeo.dispose();

  if (basinRadius >= 0.48) {
    const chaliceProfile = [
      [0, 0],
      [0.028 * S, 0],
      [0.024 * S, 0.010 * S],
      [0.010 * S, 0.022 * S],
      [0.010 * S, 0.048 * S],
      [0.034 * S, 0.072 * S],
      [0.038 * S, 0.098 * S],
      [0.030 * S, 0.098 * S],
      [0.024 * S, 0.068 * S],
      [0, 0.062 * S]
    ];
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile(chaliceProfile, 16));
    const chalice = markNamedPart(makeMesh('offering_chalice', chaliceGeo, matBrass));
    const chaliceAng = Math.PI * 0.22;
    const rChaliceRing = (L.rBowlOuter + L.rBowlInner) * 0.5;
    chalice.position.set(Math.sin(chaliceAng) * rChaliceRing, L.bowlTopY - 0.004 * S, Math.cos(chaliceAng) * rChaliceRing);
    animGroup.add(chalice);
    chaliceGeo.dispose();
  }

  let archGroup = null;
  if (hasMirrorArch) {
    archGroup = makeGroup('mirror_arch_group');
    animGroup.add(archGroup);

    const pierAng = 0.88;
    const rPierMount = (L.rBowlOuter + L.rBowlInner) * 0.5;
    const pierX = Math.sin(pierAng) * rPierMount;
    const pierZ = -Math.cos(pierAng) * rPierMount;

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.archPierH, 0.082 * S, 0.014 * S, 2, 2.4));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.036 * S, 0.104 * S, 0.010 * S, 2, 2.4));
    const sconceGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));

    for (const [sx, sideTag] of [[1, 'l'], [-1, 'r']]) {
      const pier = markNamedPart(makeMesh(`arch_pier_${sideTag}`, pierGeo, matStone));
      pier.position.set(sx * pierX, L.bowlTopY + L.archPierH * 0.5 - 0.016 * S, pierZ);
      archGroup.add(pier);

      const cap = makeMesh(`arch_pier_cap_${sideTag}`, pierCapGeo, matBrass);
      cap.position.set(sx * pierX, L.bowlTopY + L.archPierH - 0.016 * S, pierZ);
      archGroup.add(cap);

      const pA = [sx * pierX, L.bowlTopY + L.archPierH * 0.65, pierZ];
      const pB = [sx * (pierX + 0.10 * S), L.bowlTopY + L.archPierH * 0.88, pierZ + 0.04 * S];
      makeStrutBetween(`arch_sconce_arm_${sideTag}`, pA, pB, [0.013 * S, 0.010 * S], matIron, {
        embed: 0.014 * S, parent: archGroup
      });

      const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.038 * S, 0.026 * S], [0.032 * S, 0.032 * S], [0, 0.018 * S]
      ], 14));
      const cup = makeMesh(`arch_sconce_cup_${sideTag}`, cupGeo, matBrass);
      cup.position.set(pB[0], pB[1] - 0.008 * S, pB[2]);
      archGroup.add(cup);
      cupGeo.dispose();

      const sGem = makeMesh(`arch_sconce_gem_${sideTag}`, sconceGemGeo, matRuneCore, false);
      sGem.position.set(pB[0], pB[1] + 0.026 * S, pB[2]);
      archGroup.add(sGem);
    }
    pierGeo.dispose();
    pierCapGeo.dispose();
    sconceGemGeo.dispose();

    const archPts = [];
    const archSegs = 18;
    const archBaseY = L.bowlTopY + L.archPierH - 0.024 * S;
    for (let i = 0; i <= archSegs; i++) {
      const t = i / archSegs;
      const theta = Math.PI * (1 - t);
      const x = Math.cos(theta) * pierX;
      const y = archBaseY + Math.sin(theta) * (L.archApexY - archBaseY);
      const z = pierZ + Math.sin(theta) * 0.04 * S;
      archPts.push([x, y, z]);
    }
    const archRadii = archPts.map((_, idx) => {
      const u = Math.sin((idx / archSegs) * Math.PI);
      return (0.034 + 0.014 * u) * S;
    });
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 24, 10, {
      profile: 'd_trim',
      normalHint: [0, 0, 1]
    }));
    const archMesh = markNamedPart(makeMesh('mirror_arch_frame', archGeo, matTrimStone));
    archGroup.add(archMesh);
    archGeo.dispose();

    const archTrimPts = archPts.map(([x, y, z], idx) => {
      const u = Math.sin((idx / archSegs) * Math.PI);
      return [x * 1.04, y + 0.016 * u * S, z - 0.014 * S];
    });
    const archTrimGeo = bakeConvexEdgeHighlight(makeTaperedTube(archTrimPts, 0.016 * S, 20, 8, {
      profile: 'round'
    }));
    const archTrimMesh = makeMesh('mirror_arch_brass_rib', archTrimGeo, matBrass);
    archGroup.add(archTrimMesh);
    archTrimGeo.dispose();

    const crestPts = [
      [-0.085 * S, 0.065 * S],
      [-0.062 * S, 0.012 * S],
      [0, -0.012 * S],
      [0.062 * S, 0.012 * S],
      [0.085 * S, 0.065 * S],
      [0.052 * S, 0.040 * S],
      [0, 0.024 * S],
      [-0.052 * S, 0.040 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      crestPts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ));
    const crestMesh = markNamedPart(makeMesh('arch_moon_finial', crestGeo, matBrass));
    crestMesh.position.set(0, L.archApexY + 0.036 * S, pierZ + 0.04 * S);
    archGroup.add(crestMesh);
    crestGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, pierZ + 0.04 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.65 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crystalMesh = markNamedPart(makeMesh('mirror_focus_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.scale.set(0.72, 1.42, 0.72);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const ringGeoA = new THREE.TorusGeometry(0.115 * S, 0.008 * S, 8, 24);
    const ringA = makeMesh('astrolabe_ring_a', ringGeoA, matBrass, false);
    ringA.rotation.set(0.42, 0.25, 0.18);
    ringA.userData.allowFloat = true;
    corePivot.add(ringA);
    ringGeoA.dispose();

    const ringGeoB = new THREE.TorusGeometry(0.148 * S, 0.007 * S, 8, 24);
    const ringB = makeMesh('astrolabe_ring_b', ringGeoB, matBrass, false);
    ringB.rotation.set(-0.55, 0.72, -0.28);
    ringB.userData.allowFloat = true;
    corePivot.add(ringB);
    ringGeoB.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.waterY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [
    0,
    hasMirrorArch ? L.archApexY + 0.095 * S : L.bowlTopY + 0.01 * S,
    hasMirrorArch ? L.archZ : 0
  ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh, pedMesh, bowlMesh, rimBandMesh], {
    name: 'col_basin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archGroup) {
    addAutoCollider(archGroup, {
      name: 'col_mirror_arch',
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