// Asset: climbable_vine_rune | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tapered ancient rune monolith with recessed glowing sigil, climbable vine ladder rungs,
// forged iron anchor clamps, mossy plinth/back buttresses, and optional crown crystal.

export const meta = {
  id: 'climbable_vine_rune',
  name: 'Climbable Vine Rune',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'climbable_surface', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ruin', 'rune', 'vine', 'climbable', 'trigger', 'fantasy', 'nature'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Lower front climbing grip entry point on the vine ladder face',
    top_stack: 'Top capstone perch for perched props, torches, or status VFX',
    wall_mount: 'Rear flat masonry anchor for flush cliff or dungeon wall mounting',
    slot_1: 'Mid-height vine rung anchor for traversal prompts or glowing spores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_sanctuary',
      options: ['moss_sanctuary', 'obsidian_crypt', 'sunlit_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.0,
      max: 3.4,
      step: 0.2
    },
    vineDensity: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasCrownCrystal: {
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
      label: 'Moss Sanctuary Rune',
      values: { colorway: 'moss_sanctuary', accentColor: '', slabHeight: 2.6, vineDensity: 4, hasCrownCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Sunlit Marker',
      values: { colorway: 'sunlit_ruin', accentColor: '', slabHeight: 2.0, vineDensity: 2, hasCrownCrystal: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Overgrown Monolith',
      values: { colorway: 'moss_sanctuary', accentColor: '', slabHeight: 3.4, vineDensity: 5, hasCrownCrystal: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Crypt Rune',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', slabHeight: 2.8, vineDensity: 4, hasCrownCrystal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Weathered Pillar',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', slabHeight: 2.4, vineDensity: 3, hasCrownCrystal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ancient_rune_pressure_plate',
    'overgrown_dungeon_archway',
    'glowing_spore_lantern',
    'carved_stone_lever_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_sanctuary', 'obsidian_crypt', 'sunlit_ruin'], 'moss_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabHeight = clamp(options.slabHeight, 2.0, 3.4, 2.6);
  const vineDensity = clampInt(options.vineDensity, 2, 5, 4);
  const hasCrownCrystal = options.hasCrownCrystal !== undefined ? Boolean(options.hasCrownCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabHeight, vineDensity, hasCrownCrystal, nightMode, scale: scaleVal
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
    moss_sanctuary: {
      stone: '#76808A',
      trim: '#525B66',
      vine: '#6B4A2E',
      leaf: '#4E9A44',
      iron: '#383F48',
      brass: '#D4A24C',
      glow: '#3BFFB8'
    },
    obsidian_crypt: {
      stone: '#4B505C',
      trim: '#323640',
      vine: '#523B2B',
      leaf: '#367A52',
      iron: '#2A3038',
      brass: '#C49A48',
      glow: '#00E5FF'
    },
    sunlit_ruin: {
      stone: '#A8987E',
      trim: '#7D6F5A',
      vine: '#7E5634',
      leaf: '#68AA42',
      iron: '#48433E',
      brass: '#DFAA46',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_sanctuary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.10 * S;
  const plinthTotalH = plinthH1 + plinthH2;
  const plinthW1 = 1.28 * S;
  const plinthD1 = 0.68 * S;
  const plinthW2 = 1.12 * S;
  const plinthD2 = 0.56 * S;
  const slabW = 0.96 * S;
  const slabH = (slabHeight - 0.38) * S;
  const slabD = 0.34 * S;
  const slabBaseY = plinthTotalH - 0.025 * S;
  const slabTopY = slabBaseY + slabH;
  const capH = 0.18 * S;
  const capW = slabW * 1.12;
  const capD = slabD * 1.18;
  const topCapY = slabTopY + capH - 0.02 * S;
  const nicheW = slabW * 0.72;
  const nicheH = slabH * 0.78;
  const nicheD = 0.068 * S;
  const nicheCenterY = slabBaseY + slabH * 0.51;
  const nicheCenterZ = slabD * 0.5 + 0.012 * S;
  const nicheFrontZ = nicheCenterZ + nicheD * 0.5;
  const rVine = 0.036 * S;
  const rRung = 0.024 * S;
  const rRivet = 0.013 * S;

  const L = strictLayout({
    S,
    plinthH1, plinthH2, plinthTotalH, plinthW1, plinthD1, plinthW2, plinthD2,
    slabW, slabH, slabD, slabBaseY, slabTopY,
    capH, capW, capD, topCapY,
    nicheW, nicheH, nicheD, nicheCenterY, nicheCenterZ, nicheFrontZ,
    rVine, rRung, rRivet, vineDensity, hasCrownCrystal
  });

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matVine = makeMat('mat_vine_bark', 'wood_natural', {
    color: pal.vine,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matLeaf = makeMat('mat_vine_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.48,
    metalness: 0.02
  });
  const matIron = makeMat('mat_iron_clamp', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.fillStyle = glowHex;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.12);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.stroke();

    for (const cy of [0.26, 0.48, 0.70]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.25, h * (cy + 0.11));
      ctx2d.lineTo(w * 0.5, h * (cy - 0.05));
      ctx2d.lineTo(w * 0.75, h * (cy + 0.11));
      ctx2d.stroke();
    }

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();

    for (const [px, py] of [[0.2, 0.16], [0.8, 0.16], [0.2, 0.84], [0.8, 0.84]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * px, h * py, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256,
    height: 512,
    roughness: 0.22,
    metalness: 0.1,
    alphaTest: 0.25,
    transparent: true,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_sanctuary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
    if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.vine);
    if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
    if (matByName.mat_iron_clamp) matByName.mat_iron_clamp.color.set(p.iron);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_rune_decal) {
      matByName.mat_rune_decal.color.set(gHex);
      setDayEmissive(matByName.mat_rune_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_rune_decal, gHex, 1.15);
    }
  });

  const plinth1Geo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.94 })
  );
  const plinth1 = markNamedPart(makeMesh('rune_plinth_base', plinth1Geo, matTrim));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.93 })
  );
  const plinth2 = markNamedPart(makeMesh('rune_plinth_tier', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.044 * S, { segments: 2, smoothness: 2.35, taper: 0.91 })
  );
  const slabMesh = markNamedPart(makeMesh('rune_slab_core', slabGeo, matStone));
  slabMesh.position.set(0, L.slabBaseY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const nicheGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.056 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' })
  );
  const nicheMesh = markNamedPart(makeMesh('rune_front_niche', nicheGeo, matTrim));
  nicheMesh.position.set(0, L.nicheCenterY, L.nicheCenterZ);
  animGroup.add(nicheMesh);
  nicheGeo.dispose();

  mountSurfaceDecal('rune_sigil_decal', nicheMesh, matRuneDecal, [L.nicheW * 0.72, L.nicheH * 0.80], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.032 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const capProfile = [
    [-L.capW * 0.5, -L.capH * 0.45],
    [L.capW * 0.5, -L.capH * 0.45],
    [L.capW * 0.45, L.capH * 0.25],
    [L.capW * 0.22, L.capH * 0.55],
    [-L.capW * 0.22, L.capH * 0.55],
    [-L.capW * 0.45, L.capH * 0.25]
  ];
  const capGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(capProfile, L.capD, 0.018 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 })
  );
  const capstone = markNamedPart(makeMesh('rune_capstone', capGeo, matTrim));
  capstone.position.set(0, L.slabTopY + L.capH * 0.34, 0);
  animGroup.add(capstone);
  capGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.14 * S, L.slabH * 0.86, 0.08 * S, 0.018 * S, { segments: 1, smoothness: 2.4, taper: 0.88 })
  );
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`rune_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matTrim);
    rib.position.set(sx * (L.slabW * 0.27), L.slabBaseY + L.slabH * 0.46, -L.slabD * 0.5 - 0.018 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [[0, 0.16 * S], [0.14 * S, 0.06 * S], [0.11 * S, -0.14 * S], [-0.11 * S, -0.14 * S], [-0.14 * S, 0.06 * S]],
      0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    )
  );
  const backMedallion = markNamedPart(makeMesh('rune_back_medallion', backMedallionGeo, matStone));
  backMedallion.position.set(0, L.slabBaseY + L.slabH * 0.56, -L.slabD * 0.5 - 0.018 * S);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const py = L.nicheCenterY + (i - 1) * (L.nicheH * 0.27);
    const pip = makeMesh(`rune_inlay_node_${i + 1}`, pipGeo, matGlow, false);
    pip.scale.set(0.85, 1.35, 0.45);
    pip.position.set(0, py, L.nicheFrontZ - 0.024 * S);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const leftTrunkPts = [
    [-L.plinthW2 * 0.46, L.plinthH1 * 0.65, L.plinthD2 * 0.34],
    [-L.slabW * 0.47, L.slabBaseY + L.slabH * 0.16, L.nicheFrontZ + 0.035 * S],
    [-L.slabW * 0.43, L.slabBaseY + L.slabH * 0.38, L.nicheFrontZ + 0.046 * S],
    [-L.slabW * 0.48, L.slabBaseY + L.slabH * 0.62, L.nicheFrontZ + 0.032 * S],
    [-L.slabW * 0.41, L.slabBaseY + L.slabH * 0.86, L.nicheFrontZ + 0.044 * S],
    [-L.capW * 0.36, L.topCapY - 0.01 * S, L.capD * 0.22],
    [-L.capW * 0.24, L.topCapY - 0.06 * S, -L.capD * 0.36]
  ];
  const leftTrunkGeo = makeTaperedTube(leftTrunkPts, [L.rVine * 1.28, L.rVine * 1.05, L.rVine * 0.96, L.rVine * 0.92, L.rVine * 0.86, L.rVine * 0.72, L.rVine * 0.46], 20, 7);
  const leftTrunk = markNamedPart(makeMesh('vine_trunk_l', leftTrunkGeo, matVine));
  animGroup.add(leftTrunk);
  leftTrunkGeo.dispose();

  const rightTrunkPts = [
    [L.plinthW2 * 0.44, L.plinthH1 * 0.65, L.plinthD2 * 0.28],
    [L.slabW * 0.46, L.slabBaseY + L.slabH * 0.18, L.nicheFrontZ + 0.040 * S],
    [L.slabW * 0.41, L.slabBaseY + L.slabH * 0.44, L.nicheFrontZ + 0.044 * S],
    [L.slabW * 0.47, L.slabBaseY + L.slabH * 0.70, L.nicheFrontZ + 0.034 * S],
    [L.slabW * 0.40, L.slabBaseY + L.slabH * 0.92, L.nicheFrontZ + 0.025 * S],
    [L.capW * 0.34, L.topCapY - 0.04 * S, -L.capD * 0.32],
    [L.slabW * 0.38, L.slabBaseY + L.slabH * 0.56, -L.slabD * 0.5 - 0.038 * S]
  ];
  const rightTrunkGeo = makeTaperedTube(rightTrunkPts, [L.rVine * 1.24, L.rVine * 1.02, L.rVine * 0.95, L.rVine * 0.88, L.rVine * 0.78, L.rVine * 0.66, L.rVine * 0.44], 20, 7);
  const rightTrunk = markNamedPart(makeMesh('vine_trunk_r', rightTrunkGeo, matVine));
  animGroup.add(rightTrunk);
  rightTrunkGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const leafProfile = [
    [0, 0],
    [0.046 * S, 0.032 * S],
    [0.052 * S, 0.095 * S],
    [0, 0.155 * S],
    [-0.052 * S, 0.095 * S],
    [-0.046 * S, 0.032 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafProfile, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });

  const rungSpanBot = L.slabBaseY + L.slabH * 0.16;
  const rungSpanTop = L.slabBaseY + L.slabH * 0.84;
  let midRungY = L.nicheCenterY;

  for (let i = 0; i < L.vineDensity; i++) {
    const t = L.vineDensity === 1 ? 0.5 : i / (L.vineDensity - 1);
    const ry = rungSpanBot + t * (rungSpanTop - rungSpanBot);
    if (i === Math.floor(L.vineDensity * 0.5)) midRungY = ry;

    const tiltY = (i % 2 === 0 ? 1 : -1) * 0.028 * S;
    const archZ = L.nicheFrontZ + 0.058 * S;
    const xEdge = L.slabW * 0.45;
    const rungPts = [
      [-xEdge, ry - tiltY, L.nicheFrontZ + 0.032 * S],
      [-xEdge * 0.45, ry - tiltY * 0.3 + 0.014 * S, archZ],
      [0, ry + 0.020 * S, archZ + 0.012 * S],
      [xEdge * 0.45, ry + tiltY * 0.3 + 0.012 * S, archZ],
      [xEdge, ry + tiltY, L.nicheFrontZ + 0.032 * S]
    ];
    const rungGeo = makeTaperedTube(rungPts, [L.rRung * 1.15, L.rRung, L.rRung * 0.94, L.rRung, L.rRung * 1.15], 12, 6);
    const rungMesh = markNamedPart(makeMesh(`vine_rung_${i + 1}`, rungGeo, matVine));
    animGroup.add(rungMesh);
    rungGeo.dispose();

    for (const sx of [-1, 1]) {
      const clampY = ry + sx * tiltY;
      const clampMesh = makeMesh(`iron_clamp_${i + 1}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (xEdge + 0.014 * S), clampY, L.nicheFrontZ + 0.010 * S);
      animGroup.add(clampMesh);

      const rivet = makeMesh(`brass_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (xEdge + 0.014 * S), clampY, L.nicheFrontZ + 0.048 * S);
      animGroup.add(rivet);

      const leaf = makeMesh(`vine_leaf_${i + 1}_${sx > 0 ? 'l' : 'r'}`, leafGeo, matLeaf);
      leaf.position.set(sx * (xEdge - 0.02 * S), clampY + 0.025 * S, L.nicheFrontZ + 0.042 * S);
      leaf.rotation.set(
        -0.35 + (rand() - 0.5) * 0.22,
        sx * (0.48 + (rand() - 0.5) * 0.25),
        sx * (-0.52 + (rand() - 0.5) * 0.28)
      );
      animGroup.add(leaf);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  for (const [li, lx, ly, lz, rx, ry, rz] of [
    [1, -L.capW * 0.34, L.topCapY + 0.005 * S, L.capD * 0.14, -0.75, -0.3, 0.45],
    [2, L.capW * 0.30, L.topCapY - 0.02 * S, -L.capD * 0.22, 0.70, 0.4, -0.55],
    [3, L.slabW * 0.36, L.slabBaseY + L.slabH * 0.62, -L.slabD * 0.5 - 0.042 * S, 0.45, Math.PI - 0.35, -0.4],
    [4, -L.slabW * 0.36, L.slabBaseY + L.slabH * 0.28, L.nicheFrontZ + 0.048 * S, -0.45, -0.4, 0.65]
  ]) {
    const extraLeaf = makeMesh(`vine_crown_leaf_${li}`, leafGeo, matLeaf);
    extraLeaf.position.set(lx, ly, lz);
    extraLeaf.rotation.set(rx, ry, rz);
    animGroup.add(extraLeaf);
  }
  leafGeo.dispose();

  for (const [mi, mx, my, mz, rMoss, sx, sy, sz] of [
    [1, -L.plinthW2 * 0.42, L.plinthTotalH + 0.015 * S, L.plinthD2 * 0.30, 0.11 * S, 1.35, 0.52, 0.95],
    [2, L.plinthW2 * 0.40, L.plinthTotalH + 0.012 * S, -L.plinthD2 * 0.24, 0.10 * S, 1.25, 0.48, 0.90],
    [3, -L.capW * 0.28, L.topCapY + 0.010 * S, 0.02 * S, 0.095 * S, 1.45, 0.44, 0.85],
    [4, L.slabW * 0.30, L.plinthTotalH + 0.012 * S, L.plinthD2 * 0.32, 0.085 * S, 1.20, 0.46, 0.88]
  ]) {
    const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi * 7 });
    const moss = makeMesh(`moss_cushion_${mi}`, mossGeo, matLeaf);
    moss.position.set(mx, my, mz);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  if (L.hasCrownCrystal) {
    const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.20 * S, 0.010 * S, 1, 2.8));
    const pedestal = markNamedPart(makeMesh('crystal_cradle_base', pedestalGeo, matIron));
    pedestal.position.set(0, L.topCapY + 0.015 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    for (const sx of [-1, 1]) {
      const clawPts = [
        [sx * 0.095 * S, L.topCapY + 0.02 * S, 0],
        [sx * 0.155 * S, L.topCapY + 0.14 * S, 0],
        [sx * 0.115 * S, L.topCapY + 0.28 * S, 0]
      ];
      const clawGeo = makeTaperedTube(clawPts, [0.020 * S, 0.016 * S, 0.010 * S], 10, 6);
      const claw = makeMesh(`crystal_cradle_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matIron);
      animGroup.add(claw);
      clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topCapY + 0.21 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.65 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    const crystalMesh = markNamedPart(makeMesh('rune_crown_crystal', crystalGeo, matGlow, false));
    crystalMesh.scale.set(0.76, 1.38, 0.76);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const brassBandGeo = new THREE.TorusGeometry(0.098 * S, 0.010 * S, 8, 16);
    const brassBand = makeMesh('crystal_orbit_band', brassBandGeo, matBrass, false);
    brassBand.rotation.x = Math.PI * 0.42;
    brassBand.userData.allowFloat = true;
    corePivot.add(brassBand);
    brassBandGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, rungSpanBot, L.nicheFrontZ + 0.08 * S], [0, 0, 0], {
    accepts: ['character_foot_ik', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasCrownCrystal ? L.topCapY + 0.38 * S : L.topCapY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.slabBaseY + L.slabH * 0.5, -L.slabD * 0.5 - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, midRungY, L.nicheFrontZ + 0.075 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([plinth1, plinth2, slabMesh, capstone], {
    name: 'col_vine_rune_monolith',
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