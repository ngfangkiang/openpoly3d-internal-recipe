// Asset: cloth_pennant_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cloth_pennant_banner',
  name: 'Cloth Pennant Banner',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['banner', 'pennant', 'cloth', 'flag', 'signage', 'medieval', 'festival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front stone plinth ledge for placing small lanterns, offerings, or props',
    slot_1: 'Upper crossbar junction mount for status VFX or decorative crests'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_herald',
      options: ['crimson_herald', 'royal_cobalt', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    pennantStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'pointed_lance', 'royal_square']
    },
    hasSideLanterns: {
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
      label: 'Crimson Herald Pennant',
      values: { colorway: 'crimson_herald', accentColor: '', poleHeight: 2.8, pennantStyle: 'swallowtail', hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ranger Pennant',
      values: { colorway: 'emerald_ranger', accentColor: '', poleHeight: 2.2, pennantStyle: 'pointed_lance', hasSideLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Standard',
      values: { colorway: 'royal_cobalt', accentColor: '', poleHeight: 3.6, pennantStyle: 'royal_square', hasSideLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Banner',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', poleHeight: 3.0, pennantStyle: 'swallowtail', hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tournament Lance Banner',
      values: { colorway: 'crimson_herald', accentColor: '#FF9E2C', poleHeight: 2.6, pennantStyle: 'pointed_lance', hasSideLanterns: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_town_signpost',
    'wrought_iron_street_lamp',
    'festival_bunting_arch',
    'stone_heraldic_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_herald', 'royal_cobalt', 'emerald_ranger'], 'crimson_herald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const pennantStyle = pick(options.pennantStyle, ['swallowtail', 'pointed_lance', 'royal_square'], 'swallowtail');
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, pennantStyle, hasSideLanterns, nightMode, scale: scaleVal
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
    crimson_herald: {
      cloth: '#B8323F', trim: '#D9A74A', wood: '#7C512E', stone: '#7C848F',
      iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', crestBg: '#5C1820'
    },
    royal_cobalt: {
      cloth: '#2B5EB8', trim: '#E5BE5C', wood: '#6A472B', stone: '#75808E',
      iron: '#37404B', brass: '#DFB153', glow: '#00E5FF', crestBg: '#19356E'
    },
    emerald_ranger: {
      cloth: '#2F7D50', trim: '#D2A24B', wood: '#8A5C35', stone: '#818782',
      iron: '#3F454B', brass: '#C99844', glow: '#FFB84D', crestBg: '#1D4D32'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_herald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mastH = poleHeight * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.52 * S;
  const plinthH = 0.14 * S;
  const collarH = 0.16 * S;
  const rMastBot = 0.052 * S;
  const rMastTop = 0.036 * S;
  const crossbarY = mastH - 0.34 * S;
  const bannerW = (pennantStyle === 'royal_square' ? 0.86 : 0.76) * S;
  const crossbarHalfW = bannerW * 0.5 + (hasSideLanterns ? 0.24 : 0.14) * S;
  const rCrossbar = 0.026 * S;
  const bannerTopY = crossbarY - 0.055 * S;
  const bannerH = clamp(mastH * 0.56, 1.15 * S, 1.95 * S, 1.55 * S);
  const bannerZ = rMastTop + 0.038 * S;
  const rLantern = 0.068 * S;
  const lanternH = 0.16 * S;
  const lanternDropY = 0.14 * S;
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;

  const L = strictLayout({
    S, mastH, plinthW, plinthD, plinthH, collarH,
    rMastBot, rMastTop, crossbarY, bannerW, crossbarHalfW, rCrossbar,
    bannerTopY, bannerH, bannerZ, rLantern, lanternH, lanternDropY
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherMode
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: weatherMode
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.14,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_herald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.55);
    }
  });

  // 1. Grounded Stone Plinth & Iron Anchor Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('banner_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.20 * S, 0.045 * S],
    [0.165 * S, 0.075 * S],
    [0.14 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 8, null, 25));
  const plinthStep = makeMesh('banner_plinth_pedestal', plinthStepGeo, matStone);
  plinthStep.position.set(0, L.plinthH - 0.012 * S, 0);
  plinthStep.rotation.y = Math.PI / 8;
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const socketBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.115 * S, 0],
    [0.112 * S, 0.032 * S],
    [0.086 * S, 0.072 * S],
    [0.074 * S, L.collarH],
    [0.062 * S, L.collarH + 0.025 * S],
    [0, L.collarH + 0.025 * S]
  ], 14, null, 30));
  const socketBase = markNamedPart(makeMesh('banner_iron_socket', socketBaseGeo, matIron));
  socketBase.position.set(0, L.plinthH + 0.068 * S, 0);
  animGroup.add(socketBase);
  socketBaseGeo.dispose();

  const clampBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.024 * S, 0.068 * S], [-0.024 * S, 0.068 * S]],
    0.046 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const brk = makeMesh(`plinth_clamp_${idx}`, clampBracketGeo, matIron);
    brk.position.set(sx * (L.plinthW * 0.36), L.plinthH * 0.42, sz * (L.plinthD * 0.36));
    brk.rotation.y = Math.atan2(sx, sz);
    animGroup.add(brk);

    const riv = makeMesh(`plinth_rivet_${idx}`, rivetGeo, matBrass);
    riv.position.set(sx * (L.plinthW * 0.39), L.plinthH * 0.62, sz * (L.plinthD * 0.39));
    animGroup.add(riv);
  }
  clampBracketGeo.dispose();

  // Diagonal iron gusset struts (left, right, and rear spine for back-3/4 richness)
  for (const [tag, bx, bz] of [['l', 0.16 * S, 0], ['r', -0.16 * S, 0], ['back', 0, -0.16 * S]]) {
    makeStrutBetween(
      `base_gusset_${tag}`,
      [bx, L.plinthH + 0.055 * S, bz],
      [bx * 0.18, L.plinthH + L.collarH + 0.24 * S, bz * 0.18],
      [0.015 * S, 0.012 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Sculpted Timber Mast & Forged Collars
  const mastBaseY = L.plinthH + 0.08 * S;
  const mastLen = L.mastH - mastBaseY;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot, 0],
    [L.rMastBot * 0.96, mastLen * 0.35],
    [L.rMastBot * 0.86, mastLen * 0.72],
    [L.rMastTop, mastLen],
    [0, mastLen]
  ], 14, null, 45);
  const mastMesh = markNamedPart(makeMesh('banner_main_mast', mastGeo, matWood));
  mastMesh.position.set(0, mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  for (const [bIdx, frac] of [[1, 0.28], [2, 0.58], [3, 0.82]]) {
    const bandY = mastBaseY + mastLen * frac;
    const rBand = (L.rMastBot + (L.rMastTop - L.rMastBot) * frac) + 0.009 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [rBand, -0.026 * S],
      [rBand + 0.005 * S, 0],
      [rBand, 0.026 * S],
      [0, 0.026 * S]
    ], 14, null, 28));
    const band = makeMesh(`mast_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, bandY, 0);
    animGroup.add(band);
    bandGeo.dispose();

    const backStud = makeMesh(`mast_back_stud_${bIdx}`, rivetGeo, matBrass);
    backStud.position.set(0, bandY, -(rBand + 0.006 * S));
    animGroup.add(backStud);
  }

  // Rear structural spine rib on -Z for back-3/4 silhouette detail
  makeStrutBetween(
    'mast_back_spine_brace',
    [0, mastBaseY + mastLen * 0.28, -(L.rMastBot + 0.012 * S)],
    [0, L.crossbarY, -(L.rMastTop + 0.012 * S)],
    0.011 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Crossbar Junction Hub, Crossbar, Braces & Glowing Spear Finial
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.12 * S, 0.022 * S, {
    segments: 2, smoothness: 2.4
  }));
  const hubMesh = markNamedPart(makeMesh('banner_crossbar_hub', hubGeo, matBrass));
  hubMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.85, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.72],
    [L.rCrossbar * 1.06, 0],
    [L.rCrossbar, L.crossbarHalfW * 0.72],
    [L.rCrossbar * 0.85, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12, null, 40);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.38, 0],
    [L.rCrossbar * 1.48, 0.028 * S],
    [L.rCrossbar * 1.12, 0.068 * S],
    [L.rCrossbar * 1.24, 0.098 * S],
    [L.rCrossbar * 0.55, 0.145 * S],
    [0, 0.185 * S]
  ], 12, null, 26));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarHalfW - 0.015 * S), L.crossbarY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.022 * S, L.crossbarY - 0.24 * S, -0.012 * S],
      [sx * (L.crossbarHalfW * 0.56), L.crossbarY - 0.012 * S, -0.012 * S],
      0.012 * S,
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capGeo.dispose();

  // Top Heraldic Spear Finial with Localized Emissive Gem
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastTop * 1.65, 0],
    [L.rMastTop * 1.85, 0.032 * S],
    [L.rMastTop * 1.35, 0.085 * S],
    [L.rMastTop * 1.15, 0.115 * S],
    [0, 0.115 * S]
  ], 12, null, 28));
  const finialCollar = makeMesh('banner_finial_collar', finialCollarGeo, matBrass);
  finialCollar.position.set(0, L.mastH - 0.025 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const finialBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.085 * S, 0.075 * S],
    [0.055 * S, 0.145 * S],
    [0.072 * S, 0.195 * S],
    [0, 0.34 * S],
    [-0.072 * S, 0.195 * S],
    [-0.055 * S, 0.145 * S],
    [-0.085 * S, 0.075 * S]
  ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const finialBlade = markNamedPart(makeMesh('banner_top_finial', finialBladeGeo, matBrass));
  finialBlade.position.set(0, L.mastH + 0.072 * S, 0);
  animGroup.add(finialBlade);
  finialBladeGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const finialGem = markNamedPart(makeMesh('banner_finial_gem', finialGemGeo, matGlow, false));
  finialGem.scale.set(0.85, 1.32, 0.72);
  finialGem.position.set(0, L.mastH + 0.195 * S, 0);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // 4. Hanging Cloth Pennant (Skinned Cloth Chain: flag_pivot -> flag_1..4_bone)
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 14);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1);
    const rx = (u - 0.5) * (L.bannerW * 0.86);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.024 * S, L.bannerZ * 0.48);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 28], y: [-14, 14], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 6.5, swayHz: 0.85 }
  }));

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.03 * S, 0.056 * S, 0.034 * S, 0.012 * S, {
    segments: 2, smoothness: 2.3
  }));
  const headerBar = makeMesh('banner_cloth_header', headerBarGeo, matTrim);
  headerBar.position.set(0, -0.012 * S, 0);
  flagPivot.add(headerBar);
  headerBarGeo.dispose();

  const bottomWidthRatio = pennantStyle === 'pointed_lance' ? 0.24 : (pennantStyle === 'royal_square' ? 0.96 : 0.82);
  const clothGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.015 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio,
    curveZ: 0.085 * S,
    slopeZ: 0.032 * S,
    wrapCurvX: 0.42,
    pleatAmp: 0.020 * S,
    pleatCount: 3,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_cloth_sheet', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  clothGeo.dispose();
  if (clothRig && clothRig.mesh) {
    clothRig.mesh.receiveShadow = false;
    markNamedPart(clothRig.mesh);
  }

  // Sculpted Side Gold Trim Piping (attached to bone[1] so it sways with the upper-mid banner)
  const midBone = (clothRig && clothRig.bones && clothRig.bones[1]) ? clothRig.bones[1] : flagPivot;
  const tipBone = (clothRig && clothRig.tipBone) ? clothRig.tipBone : flagPivot;

  // Heraldic Crest Plaque + 512px Procedural Canvas Decal on Mid-Banner Bone
  const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.17 * S, 0.19 * S],
    [0.17 * S, 0.19 * S],
    [0.16 * S, -0.04 * S],
    [0, -0.22 * S],
    [-0.16 * S, -0.04 * S]
  ], 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const crestShield = markNamedPart(makeMesh('banner_heraldic_shield', crestShieldGeo, matBrass));
  crestShield.position.set(0, -0.04 * S, 0.068 * S);
  midBone.add(crestShield);
  crestShieldGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_banner_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.trim,
      accentColor: '#FFF6E5',
      transparentBg: false
    });
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(w * 0.14, h * 0.76, w * 0.72, h * 0.13);
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VANGUARD', w * 0.5, h * 0.825, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('banner_heraldry_decal', crestShield, matHeraldryDecal, [0.24 * S, 0.26 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: midBone
  });

  // Back-side brass reinforcement clasp on -Z so back_34 has crisp heraldic backing
  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.018 * S, 0.016 * S, {
    segments: 1, smoothness: 2.5
  }));
  const backClasp = makeMesh('banner_back_clasp', backClaspGeo, matBrass);
  backClasp.rotation.z = Math.PI * 0.25;
  backClasp.position.set(0, -0.04 * S, 0.032 * S);
  midBone.add(backClasp);
  backClaspGeo.dispose();

  // Style-Specific Lower Hem Tail / Trim Meshes on tipBone
  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.022 * S, -0.032 * S],
    [0.014 * S, -0.052 * S],
    [0.030 * S, -0.14 * S],
    [0.024 * S, -0.17 * S],
    [0, -0.185 * S]
  ], 10, null, 28));

  if (pennantStyle === 'swallowtail') {
    const tailGeo = makeBeveledExtrude([
      [-0.14 * S, 0.03 * S],
      [0.14 * S, 0.03 * S],
      [0.02 * S, -0.34 * S],
      [-0.08 * S, -0.34 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    for (const sx of [-1, 1]) {
      const tail = makeMesh(`banner_swallowtail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matCloth);
      tail.position.set(sx * (L.bannerW * 0.24), 0.015 * S, 0.028 * S);
      tail.rotation.y = sx * 0.08;
      tipBone.add(tail);

      const tassel = makeMesh(`banner_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matTrim);
      tassel.position.set(sx * (L.bannerW * 0.24), -0.32 * S, 0.032 * S);
      tipBone.add(tassel);
    }
    tailGeo.dispose();
  } else if (pennantStyle === 'pointed_lance') {
    const chevronGeo = makeBeveledExtrude([
      [-0.12 * S, 0.04 * S],
      [0.12 * S, 0.04 * S],
      [0, -0.28 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const chevron = makeMesh('banner_lance_tip', chevronGeo, matTrim);
    chevron.position.set(0, 0.02 * S, 0.028 * S);
    tipBone.add(chevron);
    chevronGeo.dispose();

    const centerTassel = makeMesh('banner_lance_tassel', tasselGeo, matBrass);
    centerTassel.scale.set(1.25, 1.25, 1.25);
    centerTassel.position.set(0, -0.25 * S, 0.032 * S);
    tipBone.add(centerTassel);

    for (const sx of [-1, 1]) {
      const cordGeo = makeTaperedTube([
        [sx * L.bannerW * 0.10, 0.05 * S, 0.034 * S],
        [sx * L.bannerW * 0.05, -0.10 * S, 0.042 * S],
        [0, -0.24 * S, 0.034 * S]
      ], 0.009 * S, 8, 6);
      const cord = makeMesh(`banner_lance_cord_${sx > 0 ? 'l' : 'r'}`, cordGeo, matBrass);
      tipBone.add(cord);
      cordGeo.dispose();
    }
  } else {
    const hemBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.bannerW * 0.50],
      [0.022 * S, -L.bannerW * 0.50],
      [0.018 * S, -L.bannerW * 0.44],
      [0.018 * S, L.bannerW * 0.44],
      [0.022 * S, L.bannerW * 0.50],
      [0, L.bannerW * 0.50]
    ], 10, null, 30));
    const hemBar = makeMesh('banner_royal_hem_bar', hemBarGeo, matBrass);
    hemBar.rotation.z = -Math.PI * 0.5;
    hemBar.position.set(0, 0.005 * S, 0.026 * S);
    tipBone.add(hemBar);
    hemBarGeo.dispose();

    for (let fi = 0; fi < 5; fi++) {
      const fu = fi / 4;
      const fx = (fu - 0.5) * (L.bannerW * 0.84);
      const fringe = makeMesh(`banner_royal_tassel_${fi + 1}`, tasselGeo, matTrim);
      fringe.scale.set(0.82, 0.85, 0.82);
      fringe.position.set(fx, -0.01 * S, 0.026 * S);
      tipBone.add(fringe);
    }
  }
  tasselGeo.dispose();

  // 5. Optional Hanging Brass Trail Lanterns (Structure Knob)
  if (hasSideLanterns) {
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.05, 0.026 * S],
      [L.rLantern * 0.55, 0.068 * S],
      [L.rLantern * 0.25, 0.088 * S],
      [0, 0.095 * S]
    ], 8, null, 25));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.45, 0],
      [L.rLantern * 1.08, 0.036 * S],
      [L.rLantern * 1.12, 0.055 * S],
      [0, 0.055 * S]
    ], 8, null, 25));
    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.78, 0],
      [L.rLantern * 0.86, L.lanternH * 0.5],
      [L.rLantern * 0.78, L.lanternH],
      [0, L.lanternH]
    ], 10, null, 45);
    const lanternFlameGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.36, 0.015 * S],
      [L.rLantern * 0.32, L.lanternH * 0.48],
      [0, L.lanternH * 0.74]
    ], 10, null, 45);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.crossbarHalfW - 0.085 * S);
      const topY = L.crossbarY - L.lanternDropY;
      const tiltZ = (rand() - 0.5) * 0.04;

      makeStrutBetween(
        `lantern_chain_${sideTag}`,
        [lx, L.crossbarY - 0.008 * S, 0],
        [lx, topY + 0.075 * S, 0],
        0.008 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );

      const cap = makeMesh(`lantern_cap_${sideTag}`, lanternCapGeo, matBrass);
      cap.position.set(lx, topY, 0);
      cap.rotation.z = tiltZ;
      animGroup.add(cap);

      const glass = makeMesh(`lantern_glass_${sideTag}`, lanternGlassGeo, matGlass, false);
      glass.position.set(lx, topY - L.lanternH + 0.006 * S, 0);
      animGroup.add(glass);

      const flame = markNamedPart(makeMesh(`lantern_core_${sideTag}`, lanternFlameGeo, matGlow, false));
      flame.position.set(lx, topY - L.lanternH + 0.022 * S, 0);
      animGroup.add(flame);

      const base = makeMesh(`lantern_base_${sideTag}`, lanternBaseGeo, matBrass);
      base.position.set(lx, topY - L.lanternH - 0.046 * S, 0);
      animGroup.add(base);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = lx + Math.cos(ang) * (L.rLantern * 0.94);
        const pz = Math.sin(ang) * (L.rLantern * 0.94);
        makeStrutBetween(
          `lantern_rib_${sideTag}_${ci + 1}`,
          [px, topY + 0.005 * S, pz],
          [px, topY - L.lanternH + 0.002 * S, pz],
          0.0055 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternFlameGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthH, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.crossbarY + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.mastH * 0.55, 0],
    radius: L.crossbarHalfW * 0.45,
    height: L.mastH * 0.95,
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