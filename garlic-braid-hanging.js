// Asset: garlic_braid_hanging | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted braided heirloom garlic garland with forged iron hook, ribbon bow, optional herb sprigs & apothecary ward vial.

export const meta = {
  id: 'garlic_braid_hanging',
  name: 'Hanging Garlic Braid',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'crafting_ingredient', 'kitchen_decor', 'customizable_colorway'],
  sceneTags: ['garlic', 'braid', 'hanging', 'kitchen', 'tavern', 'herb', 'crafting', 'farmhouse', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting contact point on the plaque or bracket (+Z outward normal)',
    slot_1: 'Lower twine loop anchor for hanging an herb charm, tag, or dried bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_cream',
      options: ['heirloom_cream', 'purple_stripe', 'smoked_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bulbTiers: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasHerbSprigs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWallPlaque: {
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
      label: 'Heirloom Kitchen Braid',
      values: { colorway: 'heirloom_cream', accentColor: '', bulbTiers: 5, hasHerbSprigs: true, hasWallPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron-Peg Braid',
      values: { colorway: 'purple_stripe', accentColor: '', bulbTiers: 3, hasHerbSprigs: false, hasWallPlaque: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harvest Garland',
      values: { colorway: 'smoked_tavern', accentColor: '', bulbTiers: 6, hasHerbSprigs: true, hasWallPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Apothecary Ward Braid',
      values: { colorway: 'purple_stripe', accentColor: '#FF9E2C', bulbTiers: 5, hasHerbSprigs: true, hasWallPlaque: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Pantry Braid',
      values: { colorway: 'smoked_tavern', accentColor: '#C93B4B', bulbTiers: 4, hasHerbSprigs: false, hasWallPlaque: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dried_herb_bundle_rack',
    'apothecary_spice_jar_set',
    'cast_iron_hearth_skillet',
    'rustic_bread_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_cream', 'purple_stripe', 'smoked_tavern'], 'heirloom_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bulbTiers = clampInt(options.bulbTiers, 3, 6, 5);
  const hasHerbSprigs = options.hasHerbSprigs !== undefined ? Boolean(options.hasHerbSprigs) : true;
  const hasWallPlaque = options.hasWallPlaque !== undefined ? Boolean(options.hasWallPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bulbTiers, hasHerbSprigs, hasWallPlaque, nightMode, scale: scaleVal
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
    heirloom_cream: { garlic: '#F4ECDC', stalk: '#C9AE7E', wood: '#8E5E36', cloth: '#C93B4B', glow: '#FF9E2C', chili: '#B8292F', herb: '#4E6E46' },
    purple_stripe:  { garlic: '#E8D8E6', stalk: '#BCA584', wood: '#6E4A2E', cloth: '#6F428E', glow: '#FFB84D', chili: '#A82438', herb: '#476A52' },
    smoked_tavern:  { garlic: '#DFC7A0', stalk: '#9E7D52', wood: '#563720', cloth: '#B24B2C', glow: '#FF8C24', chili: '#8F241E', herb: '#5A693E' }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_cream;
  const bowHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plaqueW = 0.165 * S;
  const plaqueH = 0.215 * S;
  const plaqueD = hasWallPlaque ? 0.026 * S : 0.0;
  const hookBaseZ = hasWallPlaque ? plaqueD : 0.0;
  const hookCradleY = 0.74 * S;
  const hookCradleZ = hookBaseZ + 0.068 * S;
  const loopDrop = 0.088 * S;
  const tierStep = 0.078 * S;
  const braidLen = loopDrop + bulbTiers * tierStep + 0.075 * S;
  const rBulb = 0.036 * S;
  const rPlait = 0.0085 * S;
  const rHook = 0.0075 * S;
  const rVial = 0.017 * S;

  const L = strictLayout({
    S, bulbTiers, hasHerbSprigs, hasWallPlaque,
    plaqueW, plaqueH, plaqueD, hookBaseZ,
    hookCradleY, hookCradleZ, loopDrop, tierStep, braidLen,
    rBulb, rPlait, rHook, rVial
  });

  const matGarlic = makeMat('mat_garlic_skin', 'organic_skin', {
    color: pal.garlic, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matStalk = makeMat('mat_braid_stalk', 'cloth_accent', {
    color: pal.stalk, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matRoot = makeMat('mat_garlic_root', 'stone_mineral', {
    color: '#5B4737', roughness: 0.90, metalness: 0.0
  });
  const matWood = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: '#A98258', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matCloth = makeMat('mat_bow_cloth', 'cloth_accent', {
    color: bowHex, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChili = makeMat('mat_dried_chili', 'primary_surface', {
    color: pal.chili, roughness: 0.28, metalness: 0.04
  });
  const matHerb = makeMat('mat_dried_herb', 'secondary_trim', {
    color: pal.herb, roughness: 0.84, metalness: 0.0
  });
  const matParchment = makeMat('mat_tag_parchment', 'secondary_trim', {
    color: '#F2E5C6', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#DCEFF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlowCore = makeMat('mat_vial_core', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_cream;
    const bHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_garlic_skin) matByName.mat_garlic_skin.color.set(p.garlic);
    if (matByName.mat_braid_stalk) matByName.mat_braid_stalk.color.set(p.stalk);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.wood);
    if (matByName.mat_bow_cloth) matByName.mat_bow_cloth.color.set(bHex);
    if (matByName.mat_dried_chili) matByName.mat_dried_chili.color.set(p.chili);
    if (matByName.mat_dried_herb) matByName.mat_dried_herb.color.set(p.herb);
    if (matByName.mat_vial_core) {
      matByName.mat_vial_core.color.set(gHex);
      setDayEmissive(matByName.mat_vial_core, gHex, 0.22);
      setNightEmissive(matByName.mat_vial_core, gHex, 1.45);
    }
  });

  // --- 1. Wall Plaque & Wrought-Iron Hook Assembly ---
  if (L.hasWallPlaque) {
    const pw = L.plaqueW * 0.5;
    const ph = L.plaqueH * 0.5;
    const plaquePts = [
      [-pw * 0.72, ph], [pw * 0.72, ph],
      [pw, ph * 0.56], [pw, -ph * 0.62],
      [pw * 0.62, -ph], [-pw * 0.62, -ph],
      [-pw, -ph * 0.62], [-pw, ph * 0.56]
    ];
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.006 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const plaqueMesh = markNamedPart(makeMesh('wall_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(0, L.hookCradleY + 0.032 * S, L.plaqueD * 0.5);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [ri, rx, ry] of [
      [1, -pw * 0.66, ph * 0.68], [2, pw * 0.66, ph * 0.68],
      [3, -pw * 0.66, -ph * 0.68], [4, pw * 0.66, -ph * 0.68]
    ]) {
      const stud = makeMesh(`plaque_stud_${ri}`, rivetGeo, matBrass);
      stud.position.set(rx, L.hookCradleY + 0.032 * S + ry, L.plaqueD + 0.002 * S);
      animGroup.add(stud);
    }
    rivetGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.roundRect(10, 10, w - 20, h - 20, 16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F4ECDC';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ALLIUM', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, roughness: 0.45, metalness: 0.18 });
    mountSurfaceDecal('plaque_crest_decal', plaqueMesh, matPlaqueDecal, [0.105 * S, 0.040 * S], {
      face: '+z',
      offsetUV: [0, 0.062 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.092 * S, 0.016 * S, 0.006 * S, 2, 2.4));
  const flangeMesh = markNamedPart(makeMesh('hook_back_flange', flangeGeo, matIron));
  flaquePosZ(flangeMesh, L.hookBaseZ + 0.004 * S, L.hookCradleY + 0.016 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  function flaquePosZ(node, zVal, yVal) {
    node.position.set(0, yVal, zVal);
  }

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [si, sy] of [[1, 0.046 * S], [2, -0.014 * S]]) {
    const screw = makeMesh(`hook_screw_${si}`, screwGeo, matBrass);
    screw.position.set(0, L.hookCradleY + sy, L.hookBaseZ + 0.012 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const hookPts = [
    [0, L.hookCradleY + 0.016 * S, L.hookBaseZ - 0.002 * S],
    [0, L.hookCradleY + 0.010 * S, L.hookBaseZ + 0.032 * S],
    [0, L.hookCradleY - 0.008 * S, L.hookCradleZ],
    [0, L.hookCradleY + 0.008 * S, L.hookCradleZ + 0.024 * S],
    [0, L.hookCradleY + 0.030 * S, L.hookCradleZ + 0.028 * S]
  ];
  const hookBarGeo = makeTaperedTube(hookPts, [L.rHook * 1.15, L.rHook, L.rHook * 0.95, L.rHook * 0.85, L.rHook * 0.65], 18, 8);
  const hookBar = markNamedPart(makeMesh('wall_hook_bar', hookBarGeo, matIron));
  animGroup.add(hookBar);
  hookBarGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(L.rHook * 1.25, 8, 6);
  const finial = makeMesh('wall_hook_finial', finialGeo, matBrass);
  finial.position.set(0, L.hookCradleY + 0.032 * S, L.hookCradleZ + 0.028 * S);
  animGroup.add(finial);
  finialGeo.dispose();

  // --- 2. Hanging Garlic Braid Pivot ---
  const braidPivot = markNamedPart(mountPivotAtLocal('braid_pivot', animGroup, [0, L.hookCradleY, L.hookCradleZ], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-16, 16], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.7 }
  }));

  // Hanging braided straw loop resting directly on hook cradle
  const loopPts = [
    [0, 0.008 * S, 0],
    [0.018 * S, -0.018 * S, 0.004 * S],
    [0.013 * S, -0.056 * S, 0.003 * S],
    [0, -L.loopDrop, 0],
    [-0.013 * S, -0.056 * S, -0.003 * S],
    [-0.018 * S, -0.018 * S, -0.004 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.008 * S, 20, 8, { closed: true });
  const loopMesh = markNamedPart(makeMesh('braid_hang_loop', loopGeo, matStalk));
  braidPivot.add(loopMesh);
  loopGeo.dispose();

  // Top twine binding collar
  const collarPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const ang = t * Math.PI * 6;
    const rC = 0.022 * S;
    collarPts.push([Math.cos(ang) * rC, -L.loopDrop + 0.008 * S - t * 0.034 * S, Math.sin(ang) * rC]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.0048 * S, 28, 6);
  const collarMesh = markNamedPart(makeMesh('braid_top_collar', collarGeo, matStalk));
  braidPivot.add(collarMesh);
  collarGeo.dispose();

  // Decorative linen ribbon bow at top collar (+Z front)
  const bowY = -L.loopDrop - 0.008 * S;
  const bowZ = 0.024 * S;
  const knotGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.2);
  const bowKnot = markNamedPart(makeMesh('ribbon_bow_knot', knotGeo, matCloth));
  bowKnot.position.set(0, bowY, bowZ);
  braidPivot.add(bowKnot);
  knotGeo.dispose();

  for (const [sideIdx, sx] of [[1, 1], [2, -1]]) {
    const bowLoopPts = [
      [sx * 0.006 * S, bowY, bowZ - 0.002 * S],
      [sx * 0.038 * S, bowY + 0.026 * S, bowZ + 0.014 * S],
      [sx * 0.056 * S, bowY + 0.004 * S, bowZ + 0.008 * S],
      [sx * 0.034 * S, bowY - 0.018 * S, bowZ + 0.012 * S],
      [sx * 0.006 * S, bowY - 0.004 * S, bowZ - 0.002 * S]
    ];
    const bowLoopGeo = makeTaperedTube(bowLoopPts, [0.007 * S, 0.012 * S, 0.014 * S, 0.011 * S, 0.007 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.42
    });
    braidPivot.add(makeMesh(`ribbon_bow_loop_${sideIdx}`, bowLoopGeo, matCloth));
    bowLoopGeo.dispose();

    const tailDrop = sx > 0 ? 0.088 * S : 0.116 * S;
    const tailPts = [
      [sx * 0.006 * S, bowY - 0.006 * S, bowZ],
      [sx * 0.022 * S, bowY - tailDrop * 0.45, bowZ + 0.014 * S],
      [sx * 0.034 * S, bowY - tailDrop, bowZ + 0.006 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.012 * S, 0.013 * S], 10, 6, {
      profile: 'ribbon', aspect: 0.35
    });
    braidPivot.add(makeMesh(`ribbon_bow_tail_${sideIdx}`, tailGeo, matCloth));
    tailGeo.dispose();
  }

  // --- 3. Three-Strand Interwoven Plait Spine ---
  const plaitTopY = -L.loopDrop - 0.010 * S;
  const plaitBotY = -L.braidLen;
  const plaitSegs = 28;
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const phase = (sIdx * Math.PI * 2) / 3;
    const pts = [];
    for (let i = 0; i <= plaitSegs; i++) {
      const t = i / plaitSegs;
      const y = plaitTopY + (plaitBotY - plaitTopY) * t;
      const ampX = (0.016 - 0.005 * t) * S;
      const ampZ = (0.011 - 0.003 * t) * S;
      const ang = t * Math.PI * (L.bulbTiers * 1.45) + phase;
      pts.push([Math.sin(ang) * ampX, y, Math.cos(ang) * ampZ]);
    }
    const strandGeo = makeTaperedTube(pts, [L.rPlait * 1.15, L.rPlait * 1.0, L.rPlait * 0.72], 26, 7);
    const strandMesh = makeMesh(`braid_plait_strand_${sIdx + 1}`, strandGeo, matStalk);
    braidPivot.add(strandMesh);
    strandGeo.dispose();
  }

  // Bottom twine tie & frayed straw tassel
  const botTieGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 7, 14);
  const botTie = makeMesh('braid_bottom_tie', botTieGeo, matStalk);
  botTie.rotation.x = Math.PI * 0.5;
  botTie.position.set(0, plaitBotY + 0.018 * S, 0);
  braidPivot.add(botTie);
  botTieGeo.dispose();

  for (let ti = 0; ti < 3; ti++) {
    const ang = (ti * Math.PI * 2) / 3 + 0.4;
    const tPts = [
      [0, plaitBotY + 0.022 * S, 0],
      [Math.cos(ang) * 0.014 * S, plaitBotY - 0.016 * S, Math.sin(ang) * 0.014 * S],
      [Math.cos(ang) * 0.024 * S, plaitBotY - 0.048 * S, Math.sin(ang) * 0.022 * S]
    ];
    const tGeo = makeTaperedTube(tPts, [0.0055 * S, 0.004 * S, 0.0018 * S], 8, 6);
    braidPivot.add(makeMesh(`braid_tassel_${ti + 1}`, tGeo, matStalk));
    tGeo.dispose();
  }

  // --- 4. Sculpted Multi-Clove Garlic Bulbs (Shared Implicit Clove Geo + Per-Bulb Roots & Stems) ---
  const clovePrimitives = [];
  const cloveCount = 6;
  for (let c = 0; c < cloveCount; c++) {
    const a = (c / cloveCount) * Math.PI * 2;
    const ringR = L.rBulb * 0.42;
    clovePrimitives.push({
      op: 'add',
      pos: [Math.cos(a) * ringR, 0, Math.sin(a) * ringR],
      rx: L.rBulb * 0.58,
      ry: L.rBulb * 0.74,
      rz: L.rBulb * 0.58
    });
  }
  clovePrimitives.push({
    op: 'add',
    pos: [0, L.rBulb * 0.62, 0],
    rx: L.rBulb * 0.34,
    ry: L.rBulb * 0.56,
    rz: L.rBulb * 0.34
  });
  const sharedBulbGeo = makeImplicitBlob(clovePrimitives, {
    resolution: 13,
    blend: L.rBulb * 0.24,
    noiseAmp: 0.03,
    noiseFreq: 4.0,
    creaseAO: 0.28,
    seed: 19
  });

  const sharedRootGeo = makeLatheProfile([
    [0, -0.007 * S],
    [0.010 * S, -0.006 * S],
    [0.013 * S, 0.0],
    [0.008 * S, 0.007 * S],
    [0, 0.008 * S]
  ], 8);

  let bulbIdx = 0;
  for (let tier = 0; tier < L.bulbTiers; tier++) {
    const frac = tier / Math.max(1, L.bulbTiers - 1);
    const tierY = -L.loopDrop - 0.056 * S - tier * L.tierStep;
    const sizeScale = 1.08 - 0.22 * frac;
    const xSpread = (0.044 - 0.008 * frac) * S;

    for (const sx of [-1, 1]) {
      bulbIdx += 1;
      const yJitter = (sx > 0 ? 0.016 : -0.012) * S + (rand() - 0.5) * 0.006 * S;
      const zOff = (0.026 + (tier % 2 === 0 ? 0.008 : -0.004) + (sx > 0 ? 0.004 : -0.003)) * S;
      const bx = sx * xSpread;
      const by = tierY + yJitter;
      const bz = zOff;

      const tiltZ = -sx * (0.42 + (rand() - 0.5) * 0.14);
      const tiltX = 0.24 + (rand() - 0.5) * 0.10;
      const yawY = rand() * Math.PI * 2;

      const bMesh = makeMesh(`garlic_bulb_${bulbIdx}`, sharedBulbGeo, matGarlic);
      bMesh.position.set(bx, by, bz);
      bMesh.rotation.set(tiltX, yawY, tiltZ);
      bMesh.scale.set(sizeScale, sizeScale * (0.96 + rand() * 0.10), sizeScale);
      braidPivot.add(bMesh);

      const rMesh = makeMesh(`garlic_root_${bulbIdx}`, sharedRootGeo, matRoot);
      const downVec = new THREE.Vector3(0, -L.rBulb * 0.68 * sizeScale, 0).applyEuler(new THREE.Euler(tiltX, 0, tiltZ));
      rMesh.position.set(bx + downVec.x, by + downVec.y, bz + downVec.z);
      rMesh.rotation.set(tiltX, 0, tiltZ);
      rMesh.scale.setScalar(sizeScale);
      braidPivot.add(rMesh);

      const neckVec = new THREE.Vector3(0, L.rBulb * 0.72 * sizeScale, 0).applyEuler(new THREE.Euler(tiltX, 0, tiltZ));
      const stemPts = [
        [bx + neckVec.x * 0.65, by + neckVec.y * 0.65, bz + neckVec.z * 0.65],
        [bx * 0.45, by + 0.036 * S, bz * 0.45],
        [0, by + 0.056 * S, 0]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0085 * S * sizeScale, 0.0065 * S, 0.005 * S], 8, 6);
      braidPivot.add(makeMesh(`garlic_stem_${bulbIdx}`, stemGeo, matStalk));
      stemGeo.dispose();
    }
  }

  // Hero center-front crown bulb at the bottom of the braid
  bulbIdx += 1;
  const heroBulbY = plaitBotY + 0.058 * S;
  const heroBulbZ = 0.030 * S;
  const heroBulb = markNamedPart(makeMesh(`garlic_bulb_${bulbIdx}`, sharedBulbGeo, matGarlic));
  heroBulb.position.set(0, heroBulbY, heroBulbZ);
  heroBulb.rotation.set(0.32, 0.5, 0.04);
  heroBulb.scale.setScalar(0.92);
  braidPivot.add(heroBulb);

  const heroRoot = makeMesh(`garlic_root_${bulbIdx}`, sharedRootGeo, matRoot);
  heroRoot.position.set(0, heroBulbY - L.rBulb * 0.62, heroBulbZ + 0.009 * S);
  heroRoot.rotation.set(0.32, 0, 0.04);
  braidPivot.add(heroRoot);

  const heroStemGeo = makeTaperedTube([
    [0, heroBulbY + L.rBulb * 0.48, heroBulbZ - 0.006 * S],
    [0, heroBulbY + 0.038 * S, heroBulbZ * 0.45],
    [0, heroBulbY + 0.062 * S, 0]
  ], [0.0075 * S, 0.006 * S, 0.0045 * S], 8, 6);
  braidPivot.add(makeMesh(`garlic_stem_${bulbIdx}`, heroStemGeo, matStalk));
  heroStemGeo.dispose();

  sharedBulbGeo.dispose();
  sharedRootGeo.dispose();

  // --- 5. Optional Dried Chili Peppers, Rosemary Sprigs & Botanical Tag ---
  if (L.hasHerbSprigs) {
    const chiliConfigs = [
      { sx: -1, y: -L.loopDrop - 0.095 * S, z: 0.022 * S, len: 0.088 * S },
      { sx: 1,  y: -L.loopDrop - 0.165 * S, z: 0.024 * S, len: 0.092 * S },
      { sx: -1, y: -L.loopDrop - 0.235 * S, z: 0.018 * S, len: 0.080 * S }
    ];
    for (let ci = 0; ci < chiliConfigs.length; ci++) {
      const cfg = chiliConfigs[ci];
      const cPts = [
        [0, cfg.y + 0.016 * S, 0],
        [cfg.sx * 0.044 * S, cfg.y - cfg.len * 0.18, cfg.z + 0.012 * S],
        [cfg.sx * 0.064 * S, cfg.y - cfg.len * 0.62, cfg.z + 0.020 * S],
        [cfg.sx * 0.046 * S, cfg.y - cfg.len, cfg.z + 0.014 * S]
      ];
      const cGeo = makeTaperedTube(cPts, [0.003 * S, 0.011 * S, 0.0085 * S, 0.0018 * S], 12, 7);
      braidPivot.add(makeMesh(`dried_chili_${ci + 1}`, cGeo, matChili));
      cGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, -0.004 * S], [0.0085 * S, -0.003 * S], [0.007 * S, 0.005 * S], [0.0025 * S, 0.010 * S], [0, 0.011 * S]
      ], 7);
      const cap = makeMesh(`chili_calyx_${ci + 1}`, capGeo, matHerb);
      cap.position.set(cfg.sx * 0.036 * S, cfg.y - 0.008 * S, cfg.z + 0.008 * S);
      cap.rotation.set(0.2, 0, -cfg.sx * 0.72);
      braidPivot.add(cap);
      capGeo.dispose();
    }

    const leafGeo = makeSmoothBlob(0.010 * S, {
      wSeg: 6, hSeg: 5, amp: 0.06, freq: 2.5, scaleX: 0.45, scaleY: 1.55, scaleZ: 0.28, seed: 31
    });
    for (const [si, sx, sy] of [[1, 1, -L.loopDrop - 0.115 * S], [2, -1, -L.loopDrop - 0.195 * S]]) {
      const sPts = [
        [0, sy + 0.015 * S, 0],
        [sx * 0.046 * S, sy - 0.018 * S, 0.014 * S],
        [sx * 0.072 * S, sy - 0.056 * S, 0.018 * S]
      ];
      const sGeo = makeTaperedTube(sPts, [0.0035 * S, 0.0028 * S, 0.0016 * S], 8, 5);
      braidPivot.add(makeMesh(`rosemary_stem_${si}`, sGeo, matHerb));
      sGeo.dispose();

      for (let li = 0; li < 4; li++) {
        const lt = 0.35 + li * 0.2;
        const leaf = makeMesh(`rosemary_leaf_${si}_${li + 1}`, leafGeo, matHerb);
        leaf.position.set(sx * (0.028 + lt * 0.044) * S, sy - lt * 0.052 * S, (0.008 + lt * 0.012) * S);
        leaf.rotation.set(0.35 * (li % 2 ? 1 : -1), sx * 0.5, -sx * (0.45 + li * 0.15));
        braidPivot.add(leaf);
      }
    }
    leafGeo.dispose();

    // Right-side hanging botanical parchment tag (+X)
    const tagTopY = bowY - 0.042 * S;
    const tagX = 0.056 * S;
    const tagZ = 0.032 * S;
    makeStrutBetween('tag_twine_cord', [0.018 * S, bowY - 0.004 * S, 0.014 * S], [tagX, tagTopY + 0.004 * S, tagZ], 0.0022 * S, matStalk, {
      embed: 0.004 * S, radialSeg: 6, parent: braidPivot
    });
    const tagGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.005 * S, 0.003 * S, 1, 2.2);
    const tagMesh = markNamedPart(makeMesh('botanical_tag', tagGeo, matParchment));
    tagMesh.position.set(tagX, tagTopY - 0.016 * S, tagZ);
    tagMesh.rotation.set(0.08, -0.22, -0.14);
    braidPivot.add(tagMesh);
    tagGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0045 * S, 0.0015 * S, 6, 10);
    const eyelet = makeMesh('tag_brass_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(tagX, tagTopY - 0.002 * S, tagZ + 0.001 * S);
    eyelet.rotation.set(0.08, -0.22, -0.14);
    braidPivot.add(eyelet);
    eyeletGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_botanical_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E5C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4A2E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#4A2F1B';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GARLIC', w * 0.5, h * 0.42, w - 24);
      ctx2d.font = '18px Georgia, serif';
      ctx2d.fillText('NO. 07', w * 0.5, h * 0.72, w - 24);
    }, { width: 192, height: 128, roughness: 0.82, metalness: 0.0 });
    mountSurfaceDecal('botanical_tag_label', tagMesh, matTagDecal, [0.044 * S, 0.026 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: braidPivot
    });
  }

  // --- 6. Left-Side Apothecary Ward Vial Charm (-X Focal Accent & Night Glow) ---
  const vialX = -0.056 * S;
  const vialY = bowY - 0.056 * S;
  const vialZ = 0.032 * S;
  makeStrutBetween('vial_hang_cord', [-0.018 * S, bowY - 0.004 * S, 0.014 * S], [vialX, vialY + 0.024 * S, vialZ], 0.0024 * S, matStalk, {
    embed: 0.004 * S, radialSeg: 6, parent: braidPivot
  });

  const vialRingGeo = new THREE.TorusGeometry(0.0065 * S, 0.0018 * S, 6, 10);
  const vialRing = makeMesh('vial_brass_ring', vialRingGeo, matBrass);
  vialRing.position.set(vialX, vialY + 0.023 * S, vialZ);
  braidPivot.add(vialRing);
  vialRingGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0.008 * S], [0.007 * S, 0.008 * S], [0.0085 * S, 0.022 * S], [0, 0.022 * S]
  ], 8);
  const corkMesh = makeMesh('vial_cork', corkGeo, matCork);
  corkMesh.position.set(vialX, vialY, vialZ);
  braidPivot.add(corkMesh);
  corkGeo.dispose();

  const vialCollarGeo = new THREE.TorusGeometry(0.0095 * S, 0.0026 * S, 6, 12);
  const vialCollar = makeMesh('vial_neck_collar', vialCollarGeo, matBrass);
  vialCollar.rotation.x = Math.PI * 0.5;
  vialCollar.position.set(vialX, vialY + 0.011 * S, vialZ);
  braidPivot.add(vialCollar);
  vialCollarGeo.dispose();

  const vialGlassGeo = makeLatheProfile([
    [0, -L.rVial * 1.18],
    [L.rVial * 0.72, -L.rVial * 1.12],
    [L.rVial, -L.rVial * 0.45],
    [L.rVial * 0.96, L.rVial * 0.25],
    [L.rVial * 0.46, L.rVial * 0.65],
    [L.rVial * 0.52, L.rVial * 0.82],
    [0, L.rVial * 0.82]
  ], 12);
  const vialGlass = markNamedPart(makeMesh('apothecary_vial_glass', vialGlassGeo, matGlass, false));
  vialGlass.position.set(vialX, vialY, vialZ);
  braidPivot.add(vialGlass);
  vialGlassGeo.dispose();

  const coreGeo = makeSmoothBlob(L.rVial * 0.62, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 3.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 42
  });
  const vialCore = markNamedPart(makeMesh('apothecary_vial_core', coreGeo, matGlowCore, false));
  vialCore.position.set(vialX, vialY - L.rVial * 0.28, vialZ);
  braidPivot.add(vialCore);
  coreGeo.dispose();

  // --- 7. Sockets & Collider ---
  addSocket('wall_mount', animGroup, [0, L.hookCradleY + 0.016 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', braidPivot, [0, plaitBotY - 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_garlic_braid_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}