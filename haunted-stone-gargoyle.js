// Asset: haunted_stone_gargoyle | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center (bottom-only)
// Sculpted gothic stone gargoyle perched on a rune-carved plinth with articulated head, jaw, wings, and soul core.

export const meta = {
  id: 'haunted_stone_gargoyle',
  name: 'Haunted Stone Gargoyle',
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
  affordances: ['placeable_floor', 'haunted_statue', 'night_glow_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gargoyle', 'gothic', 'haunted', 'statue', 'stone', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    mouth_fx: 'Inside gargoyle jaws for cursed breath, mist, or fire VFX emitters',
    top_stack: 'Crown of gargoyle head for cursed halos, crowns, or status signifiers',
    slot_1: 'Front-left plinth ledge for candles, offerings, or dungeon pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_crypt', 'weathered_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.50,
      max: 1.15,
      step: 0.05
    },
    hasBrazierAndChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingSpread: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mossy Crypt Sentinel',
      values: { colorway: 'mossy_granite', accentColor: '', plinthHeight: 0.78, hasBrazierAndChains: true, wingSpread: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Dormant Gargoyle',
      values: { colorway: 'weathered_sandstone', accentColor: '', plinthHeight: 0.50, hasBrazierAndChains: false, wingSpread: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Towering Obsidian Guardian',
      values: { colorway: 'obsidian_crypt', accentColor: '', plinthHeight: 1.15, hasBrazierAndChains: true, wingSpread: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Spectral Gargoyle',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', plinthHeight: 0.85, hasBrazierAndChains: true, wingSpread: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unchained Rampart Gargoyle',
      values: { colorway: 'mossy_granite', accentColor: '#FF3B6B', plinthHeight: 0.95, hasBrazierAndChains: false, wingSpread: 1.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'cursed_dungeon_altar',
    'stone_crypt_sarcophagus',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeLoftSurface, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_crypt', 'weathered_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.50, 1.15, 0.78);
  const hasBrazierAndChains = options.hasBrazierAndChains !== undefined ? Boolean(options.hasBrazierAndChains) : true;
  const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasBrazierAndChains, wingSpread, nightMode, scale: scaleVal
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
    mossy_granite: {
      stoneBody: '#6E7682',
      stonePlinth: '#545B66',
      stoneTrim: '#5B6B58',
      hornClaw: '#3A404A',
      iron: '#2F353E',
      brass: '#B8924A',
      core: '#00E5FF',
      runeBg: '#343A44'
    },
    obsidian_crypt: {
      stoneBody: '#3E424D',
      stonePlinth: '#2B2E38',
      stoneTrim: '#4E5466',
      hornClaw: '#23262F',
      iron: '#3A404D',
      brass: '#C99646',
      core: '#FF3B6B',
      runeBg: '#1F222B'
    },
    weathered_sandstone: {
      stoneBody: '#9B8970',
      stonePlinth: '#7C6C56',
      stoneTrim: '#6E7259',
      hornClaw: '#574B3C',
      iron: '#3E3A36',
      brass: '#C79B4C',
      core: '#FF9E2C',
      runeBg: '#4A3F32'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = 0.68 * S;
  const plinthD = 0.68 * S;
  const plinthBaseH = 0.13 * S;
  const plinthCapH = 0.11 * S;
  const plinthShaftH = Math.max(0.24 * S, plinthHeight * S - plinthBaseH - plinthCapH);
  const perchY = plinthBaseH + plinthShaftH + plinthCapH;
  const coreY = plinthBaseH + plinthShaftH * 0.56;
  const coreZ = plinthD * 0.5 + 0.036 * S;
  const torsoBaseY = perchY + 0.17 * S;
  const torsoTopY = perchY + 0.56 * S;
  const headY = perchY + 0.67 * S;
  const headZ = 0.20 * S;
  const headLen = 0.30 * S;
  const craniumW = 0.24 * S;
  const craniumH = 0.22 * S;
  const snoutW = 0.14 * S;
  const snoutH = 0.11 * S;
  const wingBaseX = 0.16 * S;
  const wingBaseY = perchY + 0.52 * S;
  const wingBaseZ = -0.09 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthD,
    plinthBaseH,
    plinthShaftH,
    plinthCapH,
    perchY,
    coreY,
    coreZ,
    torsoBaseY,
    torsoTopY,
    headY,
    headZ,
    headLen,
    craniumW,
    craniumH,
    snoutW,
    snoutH,
    wingBaseX,
    wingBaseY,
    wingBaseZ,
    hasBrazierAndChains: hasBrazierAndChains ? 1 : 0
  });

  const matStoneBody = makeMat('mat_gargoyle_stone', 'stone_mineral', {
    color: pal.stoneBody,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.65,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'cool'
  });
  const matStonePlinth = makeMat('mat_plinth_stone', 'primary_surface', {
    color: pal.stonePlinth,
    roughness: 0.85,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.55,
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.45
  });
  const matHornClaw = makeMat('mat_horn_claw', 'organic_skin', {
    color: pal.hornClaw,
    roughness: 0.48,
    metalness: 0.06,
    microTexture: true,
    microKind: 'horn_bone',
    normalScale: 0.50
  });
  const matIron = makeMat('mat_dungeon_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.40
  });
  const matBrass = makeMat('mat_tarnished_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matSoulCore = makeMat('mat_soul_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.runeBg;
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.68, h * 0.56);
    ctx2d.lineTo(w * 0.32, h * 0.56);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VIGIL', w * 0.5, h * 0.84, w - 44);
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stoneBody);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stonePlinth);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_horn_claw) matByName.mat_horn_claw.color.set(p.hornClaw);
    if (matByName.mat_dungeon_iron) matByName.mat_dungeon_iron.color.set(p.iron);
    if (matByName.mat_tarnished_brass) matByName.mat_tarnished_brass.color.set(p.brass);
    if (matByName.mat_soul_core) {
      matByName.mat_soul_core.color.set(cHex);
      setDayEmissive(matByName.mat_soul_core, cHex, 0.22);
      setNightEmissive(matByName.mat_soul_core, cHex, 1.45);
    }
    if (matByName.mat_plinth_rune_decal) {
      setDayEmissive(matByName.mat_plinth_rune_decal, cHex, 0.08);
      setNightEmissive(matByName.mat_plinth_rune_decal, cHex, 0.85);
    }
  });

  // ---- 1. Gothic Stone Plinth & Rune Niche ----
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 1.22, L.plinthBaseH, L.plinthD * 1.22, 0.022 * S, 2, 2.45, 0.94
  ));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStonePlinth));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthShaftH + 0.016 * S, L.plinthD, 0.020 * S, 2, 2.55, 0.97
  ));
  const plinthShaft = markNamedPart(makeMesh('plinth_shaft', plinthShaftGeo, matStonePlinth));
  plinthShaft.position.set(0, L.plinthBaseH + L.plinthShaftH * 0.5, 0);
  animGroup.add(plinthShaft);
  plinthShaftGeo.dispose();

  const plinthMoldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 1.08, 0.042 * S, L.plinthD * 1.08, 0.010 * S, 2, 2.5
  ));
  const plinthMolding = makeMesh('plinth_neck_molding', plinthMoldingGeo, matStoneTrim);
  plinthMolding.position.set(0, L.perchY - L.plinthCapH - 0.012 * S, 0);
  animGroup.add(plinthMolding);
  plinthMoldingGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 1.18, L.plinthCapH, L.plinthD * 1.18, 0.020 * S, 2, 2.45, 1.05
  ));
  const plinthCap = markNamedPart(makeMesh('plinth_cornice_cap', plinthCapGeo, matStoneBody));
  plinthCap.position.set(0, L.perchY - L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S, L.plinthShaftH - 0.02 * S, 0.095 * S, 0.014 * S, 2, 2.6
  ));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.072 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.8
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.plinthW * 0.5 - 0.018 * S);
      const pz = sz * (L.plinthD * 0.5 - 0.018 * S);
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneTrim);
      pil.position.set(px, L.plinthBaseH + L.plinthShaftH * 0.5, pz);
      animGroup.add(pil);

      const brk = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.5 + 0.016 * S), L.plinthBaseH + 0.024 * S, sz * (L.plinthD * 0.5 + 0.016 * S));
      animGroup.add(brk);
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();

  const nicheW = L.plinthW * 0.52;
  const nicheH = Math.min(L.plinthShaftH * 0.72, 0.34 * S);
  const nicheD = 0.062 * S;
  const frontNicheGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    nicheW, nicheH, nicheD, 0.042 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' }
  ));
  const frontNiche = markNamedPart(makeMesh('plinth_front_niche', frontNicheGeo, matStoneBody));
  frontNiche.position.set(0, L.coreY, L.plinthD * 0.5 + nicheD * 0.5 - 0.008 * S);
  animGroup.add(frontNiche);
  frontNicheGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreCrystal = makeMesh('soul_core_crystal', coreCrystalGeo, matSoulCore, false);
  coreCrystal.scale.set(0.78, 1.38, 0.78);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCradleGeo = new THREE.TorusGeometry(0.058 * S, 0.009 * S, 8, 16);
  const coreCradle = makeMesh('soul_core_cradle', coreCradleGeo, matBrass);
  coreCradle.position.set(0, L.coreY, L.coreZ - 0.004 * S);
  animGroup.add(coreCradle);
  coreCradleGeo.dispose();

  mountSurfaceDecal('plinth_back_rune_seal', plinthShaft, matRuneDecal, [0.24 * S, 0.24 * S], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 2. Perched Gargoyle Torso, Spine & Haunches ----
  const torsoProfile = [
    [-0.85, -0.58], [0, -0.78], [0.85, -0.58],
    [1.02, 0.05], [0.78, 0.72], [0, 0.94],
    [-0.78, 0.72], [-1.02, 0.05]
  ];
  const torsoPath = [
    [0, L.torsoBaseY - 0.04 * S, -0.15 * S],
    [0, L.torsoBaseY + 0.10 * S, -0.07 * S],
    [0, L.torsoBaseY + 0.26 * S, 0.03 * S],
    [0, L.torsoTopY, 0.11 * S]
  ];
  const torsoStations = [
    { t: 0.0, profile: torsoProfile, scaleX: 0.15 * S, scaleY: 0.14 * S },
    { t: 0.34, profile: torsoProfile, scaleX: 0.14 * S, scaleY: 0.13 * S },
    { t: 0.72, profile: torsoProfile, scaleX: 0.22 * S, scaleY: 0.18 * S },
    { t: 1.0, profile: torsoProfile, scaleX: 0.17 * S, scaleY: 0.14 * S }
  ];
  const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 14,
    radialSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStoneBody));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestCrestGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.65, seed: 11
  }));
  const chestCrest = makeMesh('gargoyle_pectoral_plate', chestCrestGeo, matStoneBody);
  chestCrest.position.set(0, L.torsoTopY - 0.07 * S, 0.19 * S);
  animGroup.add(chestCrest);
  chestCrestGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0], [0.028 * S, 0], [0.008 * S, 0.068 * S], [-0.008 * S, 0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const sp = makeMesh(`gargoyle_spine_ridge_${i + 1}`, ridgeGeo, matHornClaw);
    sp.position.set(0, L.torsoBaseY + (0.08 + t * 0.34) * S, (-0.19 + t * 0.16) * S);
    sp.rotation.x = -0.68 - t * 0.12;
    animGroup.add(sp);
  }
  ridgeGeo.dispose();

  // ---- 3. Muscular Forelimbs, Crouched Hind Legs & Stone Claws ----
  const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0, 0], [0, -0.022 * S, 0.048 * S], [0, -0.052 * S, 0.072 * S]],
    [0.020 * S, 0.014 * S, 0.004 * S],
    6, 6, { capEnds: true }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const shoulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.105 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.05, seed: sgn > 0 ? 19 : 23
    }));
    const shoulder = makeMesh(`gargoyle_shoulder_${tag}`, shoulderGeo, matStoneBody);
    shoulder.position.set(sgn * 0.21 * S, L.torsoTopY - 0.04 * S, 0.09 * S);
    animGroup.add(shoulder);
    shoulderGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sgn * 0.21 * S, L.torsoTopY - 0.05 * S, 0.09 * S],
        [sgn * 0.25 * S, L.perchY + 0.28 * S, 0.19 * S],
        [sgn * 0.20 * S, L.perchY + 0.05 * S, 0.27 * S]
      ],
      [0.082 * S, 0.068 * S, 0.058 * S],
      10, 10, { capEnds: true }
    ));
    const armMesh = markNamedPart(makeMesh(`gargoyle_forelimb_${tag}`, armGeo, matStoneBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.125 * S, 0.018 * S, 2, 2.3));
    const paw = makeMesh(`gargoyle_forepaw_${tag}`, pawGeo, matStoneBody);
    paw.position.set(sgn * 0.20 * S, L.perchY + 0.022 * S, 0.29 * S);
    animGroup.add(paw);
    pawGeo.dispose();

    for (let ci = -1; ci <= 1; ci++) {
      const claw = makeMesh(`gargoyle_foreclaw_${tag}_${ci + 2}`, clawGeo, matHornClaw);
      claw.position.set(sgn * 0.20 * S + ci * 0.032 * S, L.perchY + 0.032 * S, 0.34 * S);
      claw.rotation.y = ci * 0.18;
      animGroup.add(claw);
    }

    const thighGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.125 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.22, seed: sgn > 0 ? 31 : 37
    }));
    const thigh = makeMesh(`gargoyle_thigh_${tag}`, thighGeo, matStoneBody);
    thigh.position.set(sgn * 0.17 * S, L.perchY + 0.16 * S, -0.11 * S);
    thigh.rotation.x = 0.25;
    animGroup.add(thigh);
    thighGeo.dispose();

    const shinGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sgn * 0.18 * S, L.perchY + 0.18 * S, -0.06 * S],
        [sgn * 0.21 * S, L.perchY + 0.11 * S, -0.17 * S],
        [sgn * 0.18 * S, L.perchY + 0.026 * S, -0.04 * S]
      ],
      [0.068 * S, 0.054 * S, 0.050 * S],
      10, 8, { capEnds: true }
    ));
    const shin = makeMesh(`gargoyle_hindleg_${tag}`, shinGeo, matStoneBody);
    animGroup.add(shin);
    shinGeo.dispose();

    const hindPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.13 * S, 0.016 * S, 2, 2.3));
    const hindPaw = makeMesh(`gargoyle_hindpaw_${tag}`, hindPawGeo, matStoneBody);
    hindPaw.position.set(sgn * 0.18 * S, L.perchY + 0.018 * S, -0.01 * S);
    animGroup.add(hindPaw);
    hindPawGeo.dispose();

    for (let ci = -1; ci <= 1; ci++) {
      const hClaw = makeMesh(`gargoyle_hindclaw_${tag}_${ci + 2}`, clawGeo, matHornClaw);
      hClaw.position.set(sgn * 0.18 * S + ci * 0.028 * S, L.perchY + 0.026 * S, 0.045 * S);
      hClaw.rotation.set(-0.22, ci * 0.16, 0);
      hClaw.scale.setScalar(0.85);
      animGroup.add(hClaw);
    }
  }
  clawGeo.dispose();

  // ---- 4. Sculpted Neck, Articulated Head, Horns & Haunted Jaw ----
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.torsoTopY - 0.04 * S, 0.08 * S],
      [0, L.torsoTopY + 0.05 * S, 0.14 * S],
      [0, L.headY - 0.01 * S, L.headZ - 0.02 * S]
    ],
    [0.115 * S, 0.095 * S, 0.082 * S],
    8, 10, { capEnds: true }
  ));
  const neckMesh = markNamedPart(makeMesh('gargoyle_neck', neckGeo, matStoneBody));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headY, L.headZ], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-18, 18] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_pose_offset', {
    rot: [0.18 - wingSpread * 0.24, (rand() - 0.5) * 0.06, 0]
  });

  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.022 * S,
    browRidge: 0.032 * S,
    cheekboneFlare: 0.026 * S
  };
  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matStoneBody));
  headOffset.add(headMesh);
  headGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.055 * S, 0.008 * S, 1, 2.6));
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.045 * S, 0.015 * S], [0.125 * S, 0.095 * S], [0.032 * S, 0.072 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const eye = makeMesh(`gargoyle_eye_${tag}`, eyeGeo, matSoulCore, false);
    eye.position.set(sgn * 0.064 * S, 0.022 * S, 0.105 * S);
    eye.scale.set(1.15, 0.72, 0.85);
    eye.rotation.set(0.08, sgn * 0.34, -sgn * 0.24);
    headOffset.add(eye);

    const brow = makeMesh(`gargoyle_brow_${tag}`, browGeo, matStoneBody);
    brow.position.set(sgn * 0.062 * S, 0.054 * S, 0.108 * S);
    brow.rotation.set(0.15, sgn * 0.25, -sgn * 0.34);
    headOffset.add(brow);

    const ear = makeMesh(`gargoyle_ear_${tag}`, earGeo, matStoneBody);
    ear.position.set(sgn * 0.092 * S, 0.028 * S, 0.005 * S);
    ear.rotation.set(-0.22, sgn > 0 ? -0.45 : Math.PI + 0.45, 0);
    headOffset.add(ear);

    // Hero asymmetry: left horn is battle-chipped slightly shorter than right horn
    const hornLenScale = sgn > 0 ? 0.86 : 1.0;
    const hornPts = [
      [sgn * 0.065 * S, 0.075 * S, 0.015 * S],
      [sgn * 0.135 * S, 0.155 * S * hornLenScale, -0.045 * S],
      [sgn * 0.165 * S, 0.225 * S * hornLenScale, -0.145 * S],
      [sgn * 0.125 * S, 0.285 * S * hornLenScale, -0.195 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hornPts,
      [0.036 * S, 0.028 * S, 0.018 * S, sgn > 0 ? 0.012 * S : 0.005 * S],
      10, 8, { capEnds: true }
    ));
    const horn = markNamedPart(makeMesh(`gargoyle_horn_${tag}`, hornGeo, matHornClaw));
    headOffset.add(horn);
    hornGeo.dispose();
  }
  eyeGeo.dispose();
  browGeo.dispose();
  earGeo.dispose();

  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headOffset, [0, -L.craniumH * 0.22, L.headLen * 0.12], {
    role: 'jaw_open',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] }
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [wingSpread * 0.36, 0, 0] });

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.snoutW * 0.92, 0.048 * S, L.headLen * 0.56, 0.014 * S, 2, 2.4, 0.86
  ));
  const jawMesh = makeMesh('gargoyle_lower_jaw', jawGeo, matStoneBody);
  jawMesh.position.set(0, -0.018 * S, L.headLen * 0.24);
  jawOffset.add(jawMesh);
  jawGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0, 0], [0, 0.030 * S, 0.005 * S]],
    [0.009 * S, 0.002 * S],
    4, 6, { capEnds: true }
  ));
  for (const sgn of [-1, 1]) {
    const lFang = makeMesh(`gargoyle_lower_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matHornClaw);
    lFang.position.set(sgn * 0.038 * S, 0.002 * S, L.headLen * 0.44);
    jawOffset.add(lFang);

    const uFang = makeMesh(`gargoyle_upper_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matHornClaw);
    uFang.position.set(sgn * 0.044 * S, -0.025 * S, L.headLen * 0.56);
    uFang.rotation.x = Math.PI;
    headOffset.add(uFang);
  }
  fangGeo.dispose();

  const throatGlowGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
  const throatGlow = makeMesh('gargoyle_throat_glow', throatGlowGeo, matSoulCore, false);
  throatGlow.position.set(0, 0.006 * S, L.headLen * 0.18);
  jawOffset.add(throatGlow);
  throatGlowGeo.dispose();

  // ---- 5. Articulated Sculpted Stone Bat-Wings ----
  const wingMembranePts = [
    [0.02 * S, 0.02 * S],
    [0.24 * S, 0.30 * S],
    [0.54 * S, 0.44 * S],
    [0.72 * S, 0.22 * S],
    [0.56 * S, 0.04 * S],
    [0.44 * S, 0.08 * S],
    [0.32 * S, -0.08 * S],
    [0.20 * S, -0.02 * S],
    [0.06 * S, -0.14 * S]
  ];
  const wingMembraneGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
    wingMembranePts, 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const wingMembraneGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(
    wingMembranePts.map(([x, y]) => [-x, y]), 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [sgn * L.wingBaseX, L.wingBaseY, L.wingBaseZ], {
      role: 'wing_fold',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: {
        y: sgn > 0 ? [-55, 25] : [-25, 55],
        z: sgn > 0 ? [-20, 42] : [-42, 20]
      }
    }));

    const yawAngle = sgn * (-0.78 + wingSpread * 0.62);
    const rollAngle = sgn * (-0.18 + wingSpread * 0.28);
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_spread_offset`, {
      rot: [0.12 - wingSpread * 0.10, yawAngle, rollAngle]
    });

    const wingBossGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.9, seed: sgn > 0 ? 41 : 43
    }));
    const wingBoss = makeMesh(`gargoyle_wing_boss_${tag}`, wingBossGeo, matStoneBody);
    wingBoss.position.set(0, 0, 0);
    wingOffset.add(wingBoss);
    wingBossGeo.dispose();

    const wingArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [0, 0, 0],
        [sgn * 0.24 * S, 0.30 * S, -0.02 * S],
        [sgn * 0.54 * S, 0.44 * S, 0.01 * S],
        [sgn * 0.73 * S, 0.22 * S, 0.03 * S]
      ],
      [0.044 * S, 0.036 * S, 0.028 * S, 0.012 * S],
      12, 8, { capEnds: true }
    ));
    const wingArm = markNamedPart(makeMesh(`gargoyle_wing_arm_${tag}`, wingArmGeo, matStoneBody));
    wingOffset.add(wingArm);
    wingArmGeo.dispose();

    const wingClawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sgn * 0.54 * S, 0.43 * S, 0.01 * S],
        [sgn * 0.57 * S, 0.52 * S, 0.045 * S]
      ],
      [0.020 * S, 0.005 * S],
      5, 6, { capEnds: true }
    ));
    const wingClaw = makeMesh(`gargoyle_wing_claw_${tag}`, wingClawGeo, matHornClaw);
    wingOffset.add(wingClaw);
    wingClawGeo.dispose();

    const ribTargets = [
      [sgn * 0.56 * S, 0.04 * S, 0.0],
      [sgn * 0.32 * S, -0.08 * S, -0.01 * S]
    ];
    for (let ri = 0; ri < ribTargets.length; ri++) {
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[sgn * 0.52 * S, 0.42 * S, 0.01 * S], ribTargets[ri]],
        [0.018 * S, 0.008 * S],
        6, 6, { capEnds: true }
      ));
      const rib = makeMesh(`gargoyle_wing_rib_${tag}_${ri + 1}`, ribGeo, matStoneTrim);
      wingOffset.add(rib);
      ribGeo.dispose();
    }

    const wingMem = makeMesh(
      `gargoyle_wing_membrane_${tag}`,
      sgn > 0 ? wingMembraneGeoL : wingMembraneGeoR,
      matStoneTrim
    );
    wingMem.position.set(0, 0, -0.004 * S);
    wingOffset.add(wingMem);
  }
  wingMembraneGeoL.dispose();
  wingMembraneGeoR.dispose();

  // ---- 6. Curled Stone Tail Wrapping Rear Plinth ----
  const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.torsoBaseY - 0.03 * S, -0.15 * S],
      [-0.08 * S, L.perchY + 0.06 * S, -0.29 * S],
      [-0.24 * S, L.perchY + 0.04 * S, -0.26 * S],
      [-0.31 * S, L.perchY + 0.08 * S, -0.12 * S],
      [-0.29 * S, L.perchY + 0.14 * S, 0.02 * S]
    ],
    [0.046 * S, 0.038 * S, 0.030 * S, 0.024 * S, 0.014 * S],
    14, 8, { capEnds: true }
  ));
  const tailMesh = markNamedPart(makeMesh('gargoyle_tail', tailGeo, matStoneBody));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.012 * S], [0.042 * S, 0.028 * S], [0, 0.095 * S], [-0.042 * S, 0.028 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tailSpade = makeMesh('gargoyle_tail_spade', spadeGeo, matHornClaw);
  tailSpade.position.set(-0.29 * S, L.perchY + 0.14 * S, 0.02 * S);
  tailSpade.rotation.set(0.95, 0.35, -0.20);
  animGroup.add(tailSpade);
  spadeGeo.dispose();

  // ---- 7. Optional Structure Knob: Haunted Braziers & Iron Shackle Chain ----
  if (hasBrazierAndChains) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.062 * S, 0.016 * S],
      [0.026 * S, 0.028 * S],
      [0.024 * S, 0.058 * S],
      [0.072 * S, 0.092 * S],
      [0.078 * S, 0.112 * S],
      [0.058 * S, 0.112 * S],
      [0.042 * S, 0.088 * S],
      [0, 0.084 * S]
    ], 12));
    const flameGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 53
    });

    const brazierPositions = [
      ['fl', L.plinthW * 0.45, L.perchY - 0.008 * S, L.plinthD * 0.45],
      ['br', -L.plinthW * 0.45, L.perchY - 0.008 * S, -L.plinthD * 0.45]
    ];
    for (const [bTag, bx, by, bz] of brazierPositions) {
      const bowl = markNamedPart(makeMesh(`soul_brazier_${bTag}`, bowlGeo, matIron));
      bowl.position.set(bx, by, bz);
      animGroup.add(bowl);

      const flame = makeMesh(`soul_brazier_flame_${bTag}`, flameGeo, matSoulCore, false);
      flame.position.set(bx, by + 0.118 * S, bz);
      animGroup.add(flame);
    }
    bowlGeo.dispose();
    flameGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.064 * S, 0.015 * S, 8, 14);
    const shackle = markNamedPart(makeMesh('gargoyle_wrist_shackle_r', shackleGeo, matIron));
    shackle.position.set(-0.20 * S, L.perchY + 0.075 * S, 0.255 * S);
    shackle.rotation.set(Math.PI * 0.42, 0.18, 0.15);
    animGroup.add(shackle);
    shackleGeo.dispose();

    const ringBoltGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 12);
    const ringBolt = makeMesh('plinth_chain_ringbolt', ringBoltGeo, matIron);
    ringBolt.position.set(-L.plinthW * 0.5 - 0.016 * S, L.plinthBaseH + L.plinthShaftH * 0.68, 0.14 * S);
    ringBolt.rotation.y = Math.PI * 0.5;
    animGroup.add(ringBolt);
    ringBoltGeo.dispose();

    const chainPts = [
      [-0.24 * S, L.perchY + 0.065 * S, 0.25 * S],
      [-0.36 * S, L.perchY - 0.06 * S, 0.23 * S],
      [-0.41 * S, L.plinthBaseH + L.plinthShaftH * 0.78, 0.19 * S],
      [-L.plinthW * 0.5 - 0.018 * S, L.plinthBaseH + L.plinthShaftH * 0.68, 0.14 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.012 * S, 12, 6, { capEnds: true });
    const chainCore = makeMesh('gargoyle_shackle_chain', chainGeo, matIron);
    animGroup.add(chainCore);
    chainGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    for (let li = 1; li <= 4; li++) {
      const f = li / 5;
      const lx = chainPts[0][0] * (1 - f) + chainPts[3][0] * f - Math.sin(f * Math.PI) * 0.055 * S;
      const ly = chainPts[0][1] * (1 - f) + chainPts[3][1] * f - Math.sin(f * Math.PI) * 0.065 * S;
      const lz = chainPts[0][2] * (1 - f) + chainPts[3][2] * f;
      const link = makeMesh(`gargoyle_chain_link_${li}`, linkGeo, matIron);
      link.position.set(lx, ly, lz);
      link.rotation.set(0.4 * li, (li % 2) * Math.PI * 0.5, 0.25);
      animGroup.add(link);
    }
    linkGeo.dispose();

    makeStrutBetween(
      'plinth_rear_sconce_arm',
      [0, L.plinthBaseH + L.plinthShaftH * 0.80, -L.plinthD * 0.5 + 0.01 * S],
      [0, L.plinthBaseH + L.plinthShaftH * 0.84, -L.plinthD * 0.5 - 0.095 * S],
      [0.015 * S, 0.011 * S],
      matBrass,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('mouth_fx', jawOffset, [0, 0.008 * S, L.headLen * 0.42], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_muzzle']
  });
  addSocket('top_stack', headOffset, [0, L.craniumH * 0.52, 0.01 * S], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.perchY, L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.perchY * 0.5, 0],
    halfExtents: [L.plinthW * 0.60, L.perchY * 0.5, L.plinthD * 0.60],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_gargoyle_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.perchY + 0.46 * S, 0.02 * S],
    halfExtents: [0.46 * S, 0.46 * S, 0.38 * S],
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