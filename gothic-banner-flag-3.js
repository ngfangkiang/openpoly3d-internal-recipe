// Asset: gothic_banner_flag | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing gothic cathedral banner standard with carved octagonal plinth, wrought-iron spire mast,
// skinned flowing tapestry cloth, medieval heraldry decal, optional hanging cage lanterns & gold tassels.

export const meta = {
  id: 'gothic_banner_flag',
  name: 'Gothic Banner Flag',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['gothic', 'banner', 'flag', 'dungeon', 'medieval', 'heraldry', 'standard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Spire finial apex for floating status sigils or small perches',
    slot_1: 'Front gothic plinth ledge for candles, offerings, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cathedral',
      options: ['crimson_cathedral', 'obsidian_order', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTasselTrim: {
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
      label: 'Cathedral Crimson Standard',
      values: { colorway: 'crimson_cathedral', accentColor: '', bannerHeight: 2.85, hasSideLanterns: true, hasTasselTrim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Iron Pennant',
      values: { colorway: 'obsidian_order', accentColor: '', bannerHeight: 2.20, hasSideLanterns: false, hasTasselTrim: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Basilica Banner',
      values: { colorway: 'royal_velvet', accentColor: '', bannerHeight: 3.60, hasSideLanterns: true, hasTasselTrim: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturne Vigil Standard',
      values: { colorway: 'obsidian_order', accentColor: '#00E5FF', bannerHeight: 3.00, hasSideLanterns: true, hasTasselTrim: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ceremonial Guild Banner',
      values: { colorway: 'royal_velvet', accentColor: '#FF9E2C', bannerHeight: 2.60, hasSideLanterns: false, hasTasselTrim: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_stone_brazier',
    'wrought_iron_wall_sconce',
    'cathedral_archway_gate',
    'heraldic_wall_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cathedral', 'obsidian_order', 'royal_velvet'], 'crimson_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.85);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasTasselTrim = options.hasTasselTrim !== undefined ? Boolean(options.hasTasselTrim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, hasSideLanterns, hasTasselTrim, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_cathedral: {
      stone: '#6B727E', iron: '#333942', brass: '#D4A24C',
      cloth: '#8F2432', trim: '#E0B45A', glass: '#B8DDF2', glow: '#FF9E2C'
    },
    obsidian_order: {
      stone: '#525864', iron: '#2A2F38', brass: '#9CA6B4',
      cloth: '#2E2B3E', trim: '#C2CBD6', glass: '#9AD4F5', glow: '#00E5FF'
    },
    royal_velvet: {
      stone: '#7A818C', iron: '#3B404C', brass: '#E2B44F',
      cloth: '#2C3E7A', trim: '#F0C860', glass: '#C7E6FA', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cathedral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthLowerH = 0.11 * S;
  const plinthUpperH = 0.21 * S;
  const plinthTopY = plinthLowerH + plinthUpperH;
  const rPlinthBot = 0.34 * S;
  const rPlinthMid = 0.25 * S;
  const rPlinthTop = 0.16 * S;
  const rPole = 0.030 * S;
  const rCrossbar = 0.022 * S;
  const finialH = 0.34 * S;
  const mastTopY = totalH - finialH;
  const crossbarY = mastTopY - 0.14 * S;
  const bannerW = 0.82 * S;
  const bannerH = clamp(totalH - plinthTopY - finialH - 0.56 * S, 1.05 * S, 2.25 * S, 1.55 * S);
  const crossbarHalfW = bannerW * 0.5 + 0.18 * S;
  const bannerZ = rPole + 0.032 * S;
  const bannerTopY = crossbarY - 0.048 * S;
  const rLantern = 0.072 * S;
  const rTassel = 0.032 * S;

  const L = strictLayout({
    S, totalH, plinthLowerH, plinthUpperH, plinthTopY,
    rPlinthBot, rPlinthMid, rPlinthTop, rPole, rCrossbar,
    finialH, mastTopY, crossbarY, bannerW, bannerH,
    crossbarHalfW, bannerZ, bannerTopY, rLantern, rTassel,
    hasSideLanterns, hasTasselTrim
  });

  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.28,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cathedral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // ---- 1. Carved Octagonal Gothic Stone Plinth ----
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthLowerH * 0.62],
    [L.rPlinthBot * 0.88, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_lower_base', plinthLowerGeo, matStone));
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.012 * S],
    [L.rPlinthMid, L.plinthLowerH - 0.012 * S],
    [L.rPlinthMid * 0.94, L.plinthLowerH + L.plinthUpperH * 0.45],
    [L.rPlinthTop * 1.12, L.plinthTopY - 0.032 * S],
    [L.rPlinthTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper_pedestal', plinthUpperGeo, matStone));
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.12 * S, 0],
    [0.105 * S, 0.065 * S],
    [0.055 * S, 0.145 * S],
    [0.018 * S, 0.205 * S],
    [0, 0.215 * S]
  ], 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStone);
    buttress.position.set(
      Math.cos(ang) * (L.rPlinthTop * 0.84),
      L.plinthLowerH - 0.01 * S,
      Math.sin(ang) * (L.rPlinthTop * 0.84)
    );
    buttress.rotation.y = -ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.46, L.rPlinthMid * 0.88);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('plinth_rear_plaque', plaqueGeo, matIron);
  rearPlaque.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.46, -L.rPlinthMid * 0.88);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.72, 0],
    [L.rPlinthTop * 0.66, 0.036 * S],
    [L.rPole * 1.65, 0.068 * S],
    [L.rPole * 1.45, 0.095 * S],
    [0, 0.095 * S]
  ], 8));
  const mastCollar = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  mastCollar.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rPlinthTop * 0.62),
      L.plinthTopY + 0.014 * S,
      Math.sin(ang) * (L.rPlinthTop * 0.62)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // ---- 2. Wrought-Iron Gothic Mast & Spire Finial ----
  const poleStartY = L.plinthTopY - 0.02 * S;
  const mastGeo = makeLatheProfile([
    [0, poleStartY],
    [L.rPole * 1.15, poleStartY],
    [L.rPole * 1.05, poleStartY + (L.mastTopY - poleStartY) * 0.35],
    [L.rPole * 0.96, L.crossbarY],
    [L.rPole * 0.88, L.mastTopY],
    [0, L.mastTopY]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('banner_iron_mast', mastGeo, matIron));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rPole * 1.35, -0.024 * S],
    [L.rPole * 1.68, 0],
    [L.rPole * 1.35, 0.024 * S],
    [0, 0.024 * S]
  ], 10));
  const knuckleFracs = [0.28, 0.58, 0.84];
  for (const [kIdx, frac] of knuckleFracs.entries()) {
    const knuckle = makeMesh(`mast_knuckle_${kIdx + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(0, poleStartY + (L.mastTopY - poleStartY) * frac, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Gothic Spearhead Finial + Fleur-de-lis Scrolls
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.052 * S, 0.055 * S],
    [0.032 * S, 0.115 * S],
    [0.044 * S, 0.165 * S],
    [0, L.finialH],
    [-0.044 * S, 0.165 * S],
    [-0.032 * S, 0.115 * S],
    [-0.052 * S, 0.055 * S]
  ], 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const finialSpear = markNamedPart(makeMesh('finial_gothic_spear', spearGeo, matBrass));
  finialSpear.position.set(0, L.mastTopY - 0.015 * S, 0);
  animGroup.add(finialSpear);
  spearGeo.dispose();

  for (const [sIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const scrollGeo = makeTaperedTube([
      [sx * 0.012 * S, L.mastTopY + 0.02 * S, 0],
      [sx * 0.088 * S, L.mastTopY + 0.075 * S, 0],
      [sx * 0.105 * S, L.mastTopY + 0.155 * S, 0],
      [sx * 0.062 * S, L.mastTopY + 0.195 * S, 0],
      [sx * 0.045 * S, L.mastTopY + 0.145 * S, 0]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 12, 8);
    const scroll = makeMesh(`finial_scroll_${sIdx === 0 ? 'r' : 'l'}`, scrollGeo, matIron);
    animGroup.add(scroll);
    scrollGeo.dispose();
  }

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const finialGem = markNamedPart(makeMesh('finial_core_gem', finialGemGeo, matGlow, false));
  finialGem.position.set(0, L.mastTopY + 0.085 * S, 0.016 * S);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // ---- 3. Horizontal Crossbar, Quatrefoil Hub & Wrought-Iron Braces ----
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.82, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.85],
    [L.rCrossbar * 1.15, 0],
    [L.rCrossbar, L.crossbarHalfW * 0.85],
    [L.rCrossbar * 0.82, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 10);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matIron));
  crossbarMesh.rotation.z = Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.55, 0],
    [L.rCrossbar * 1.85, 0.028 * S],
    [L.rCrossbar * 1.05, 0.068 * S],
    [0.005 * S, 0.135 * S],
    [0, 0.145 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarHalfW - 0.01 * S), L.crossbarY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.082 * S, 0.018 * S, 2, 2.4));
  const crossbarHub = markNamedPart(makeMesh('crossbar_center_hub', hubGeo, matIron));
  crossbarHub.rotation.z = Math.PI * 0.25;
  crossbarHub.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarHub);
  hubGeo.dispose();

  for (const sx of [-1, 1]) {
    const braceGeo = makeTaperedTube([
      [sx * 0.018 * S, L.crossbarY - 0.28 * S, 0],
      [sx * 0.10 * S, L.crossbarY - 0.19 * S, 0],
      [sx * 0.22 * S, L.crossbarY - 0.09 * S, 0],
      [sx * (L.bannerW * 0.36), L.crossbarY - 0.006 * S, 0]
    ], [0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S], 10, 8);
    const brace = makeMesh(`crossbar_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matIron);
    animGroup.add(brace);
    braceGeo.dispose();
  }

  // Suspension Rings & Straps Bridging Crossbar to Banner Header
  const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.056 * S, 0.006 * S, 1, 2.6));
  const ringOffsets = [-0.42, -0.21, 0, 0.21, 0.42];
  for (const [rIdx, frac] of ringOffsets.entries()) {
    const rx = frac * L.bannerW;
    const ring = makeMesh(`banner_hang_ring_${rIdx + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.004 * S, 0.006 * S);
    animGroup.add(ring);

    const strap = makeMesh(`banner_hang_strap_${rIdx + 1}`, strapGeo, matTrim);
    strap.position.set(rx, L.crossbarY - 0.034 * S, L.bannerZ * 0.55);
    animGroup.add(strap);
  }
  ringGeo.dispose();
  strapGeo.dispose();

  // ---- 4. Skinned Flowing Gothic Banner Cloth ----
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.65 }
  }));

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.024 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const headerBar = markNamedPart(makeMesh('banner_header_trim', headerBarGeo, matTrim));
  headerBar.position.set(0, 0, 0);
  flagPivot.add(headerBar);
  headerBarGeo.dispose();

  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.018 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.86,
    curveZ: 0.068 * S,
    slopeZ: 0.024 * S,
    wrapCurvX: 0.35,
    pleatAmp: 0.016 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('gothic_banner_cloth', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  clothGeo.dispose();

  // Heraldic Canvas Decal (Mounted on Plinth Plaque & Optional Banner Escutcheon)
  const matHeraldryDecal = makeCanvasDecal('mat_gothic_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trim,
      accentColor: pal.brass,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24, transparent: false });

  mountSurfaceDecal('plinth_heraldry_decal', frontPlaque, matHeraldryDecal, [0.105 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 5. Optional Tassel Trim & Heraldic Escutcheon (hasTasselTrim) ----
  if (L.hasTasselTrim) {
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.145 * S, 0.165 * S],
      [0.145 * S, 0.165 * S],
      [0.135 * S, -0.025 * S],
      [0.085 * S, -0.135 * S],
      [0, -0.195 * S],
      [-0.085 * S, -0.135 * S],
      [-0.135 * S, -0.025 * S]
    ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const heraldicShield = markNamedPart(makeMesh('banner_heraldic_shield', shieldGeo, matBrass));
    const midBone = flagRig.bones[1] || flagPivot;
    heraldicShield.position.set(0, -0.04 * S, 0.038 * S);
    midBone.add(heraldicShield);
    shieldGeo.dispose();

    mountSurfaceDecal('banner_crest_decal', heraldicShield, matHeraldryDecal, [0.195 * S, 0.225 * S], {
      face: '+z',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.005 * S,
      parent: midBone
    });

    // Gold Bottom Hem Fringe Bar mounted on Tip Bone
    const hemBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.bannerW * 0.43, 0.025 * S],
      [L.bannerW * 0.43, 0.025 * S],
      [L.bannerW * 0.40, -0.045 * S],
      [0, -0.125 * S],
      [-L.bannerW * 0.40, -0.045 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const hemTrim = markNamedPart(makeMesh('banner_hem_chevron', hemBarGeo, matTrim));
    hemTrim.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1] + 0.02 * S, flagRig.tipLocalPos[2] + 0.006 * S);
    flagRig.tipBone.add(hemTrim);
    hemBarGeo.dispose();

    // Twin Braided Side Cord Tassels from Crossbar
    const tasselBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTassel * 1.15, 0],
      [L.rTassel * 0.92, 0.065 * S],
      [L.rTassel * 0.55, 0.095 * S],
      [L.rTassel * 0.72, 0.118 * S],
      [0, 0.132 * S]
    ], 10));
    for (const sx of [-1, 1]) {
      const tx = sx * (L.bannerW * 0.5 + 0.036 * S);
      const cordGeo = makeTaperedTube([
        [tx, L.crossbarY, 0],
        [tx + sx * 0.012 * S, L.crossbarY - 0.18 * S, 0.012 * S],
        [tx + sx * 0.006 * S, L.crossbarY - 0.38 * S, 0.018 * S]
      ], 0.009 * S, 8, 6);
      const cord = makeMesh(`banner_tassel_cord_${sx > 0 ? 'l' : 'r'}`, cordGeo, matTrim);
      animGroup.add(cord);
      cordGeo.dispose();

      const bell = makeMesh(`banner_tassel_bell_${sx > 0 ? 'l' : 'r'}`, tasselBellGeo, matBrass);
      bell.position.set(tx + sx * 0.006 * S, L.crossbarY - 0.50 * S, 0.018 * S);
      animGroup.add(bell);
    }
    tasselBellGeo.dispose();
  }

  // ---- 6. Optional Twin Gothic Hanging Cage Lanterns (hasSideLanterns) ----
  if (L.hasSideLanterns) {
    const lanternCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.25, 0],
      [L.rLantern * 0.92, 0.048 * S],
      [L.rLantern * 0.35, 0.095 * S],
      [0, 0.118 * S]
    ], 6)));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.045 * S],
      [L.rLantern * 0.45, -0.022 * S],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 0.95, 0.022 * S],
      [0, 0.022 * S]
    ], 6)));
    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.78, 0],
      [L.rLantern * 0.88, 0.14 * S],
      [0, 0.14 * S]
    ], 6);
    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0)));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.crossbarHalfW - 0.032 * S);
      const hookBottomY = L.crossbarY - 0.12 * S;
      const cageTopY = hookBottomY - 0.105 * S;
      const cageBotY = cageTopY - 0.145 * S;

      const chain = makeStrutBetween(
        `lantern_chain_${side}`,
        [lx, L.crossbarY, 0],
        [lx, hookBottomY, 0],
        0.008 * S, matIron, { embed: 0.012 * S, parent: animGroup }
      );
      void chain;

      const cap = markNamedPart(makeMesh(`lantern_cap_${side}`, lanternCapGeo, matIron));
      cap.position.set(lx, cageTopY, 0);
      animGroup.add(cap);

      const base = makeMesh(`lantern_base_${side}`, lanternBaseGeo, matIron);
      base.position.set(lx, cageBotY, 0);
      animGroup.add(base);

      const glass = makeMesh(`lantern_glass_${side}`, lanternGlassGeo, matGlass, false);
      glass.position.set(lx, cageBotY + 0.01 * S, 0);
      animGroup.add(glass);

      const core = makeMesh(`lantern_core_${side}`, lanternCoreGeo, matGlow, false);
      core.position.set(lx, cageBotY + 0.075 * S, 0);
      animGroup.add(core);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (Math.PI * 0.25) + ci * (Math.PI * 0.5);
        const rx = Math.cos(ang) * L.rLantern * 0.92;
        const rz = Math.sin(ang) * L.rLantern * 0.92;
        makeStrutBetween(
          `lantern_rib_${side}_${ci + 1}`,
          [lx + rx, cageBotY + 0.005 * S, rz],
          [lx + rx * 1.05, cageTopY + 0.008 * S, rz * 1.05],
          0.006 * S, matBrass, { embed: 0.008 * S, parent: animGroup }
        );
      }
    }
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.totalH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowerH + 0.005 * S, L.rPlinthBot * 0.78], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, crossbarMesh, finialSpear], {
    name: 'col_banner_frame',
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