// Asset: jade_dragon_statue | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Imperial carved jade dragon sculpture coiled atop a tiered granite-and-rosewood plinth
// with luminous dragon pearl (core_pivot), auspicious cloud halo, and optional censer & temple lantern.

export const meta = {
  id: 'jade_dragon_statue',
  name: 'Jade Dragon Statue',
  pack: 'ancient_china',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_glow', 'customizable_colorway'],
  sceneTags: ['ancient_china', 'dragon', 'jade', 'statue', 'temple', 'sculpture', 'shrine', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering point on the ground before the carved plinth',
    roof_mount: 'Crown anchor above the dragon crest or auspicious halo for status VFX',
    mouth_fx: 'Dragon snout breath emitter anchor for mist or fire VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_jade',
      options: ['imperial_jade', 'celadon_mist', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.3,
      max: 2.4,
      step: 0.1
    },
    hasIncenseAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCloudHalo: {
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
      label: 'Imperial Jade Guardian',
      values: { colorway: 'imperial_jade', accentColor: '', statueHeight: 1.8, hasIncenseAndLantern: true, hasCloudHalo: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Shrine Celadon Figurine',
      values: { colorway: 'celadon_mist', accentColor: '', statueHeight: 1.3, hasIncenseAndLantern: false, hasCloudHalo: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Palace Monument',
      values: { colorway: 'imperial_jade', accentColor: '', statueHeight: 2.4, hasIncenseAndLantern: true, hasCloudHalo: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Moonlit Obsidian Dragon',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', statueHeight: 1.9, hasIncenseAndLantern: true, hasCloudHalo: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Haloed Celadon Idol',
      values: { colorway: 'celadon_mist', accentColor: '#FF9E2C', statueHeight: 2.0, hasIncenseAndLantern: false, hasCloudHalo: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ancient_china_stone_lantern',
    'imperial_bronze_incense_burner',
    'carved_jade_guardian_lion',
    'pagoda_courtyard_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint, makeSculptedPawOrHoof, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_jade', 'celadon_mist', 'obsidian_gold'], 'imperial_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.3, 2.4, 1.8);
  const hasIncenseAndLantern = options.hasIncenseAndLantern !== undefined ? Boolean(options.hasIncenseAndLantern) : true;
  const hasCloudHalo = options.hasCloudHalo !== undefined ? Boolean(options.hasCloudHalo) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasIncenseAndLantern, hasCloudHalo, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_jade: {
      jade: '#2E8B63', jadePale: '#7BC9A4', stone: '#6E747E', wood: '#5E3224',
      gold: '#D8A848', lacquer: '#8C282B', glow: '#FF9E2C'
    },
    celadon_mist: {
      jade: '#6BA89B', jadePale: '#B8DDD3', stone: '#838992', wood: '#6E472A',
      gold: '#D4AF5A', lacquer: '#3B5C5A', glow: '#FFB84D'
    },
    obsidian_gold: {
      jade: '#2D3A3E', jadePale: '#567072', stone: '#494E58', wood: '#3E241C',
      gold: '#E2B44C', lacquer: '#242933', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = statueHeight * S;
  const baseW = 1.18 * S;
  const baseD = 1.12 * S;
  const tier1H = 0.14 * S;
  const tier2H = 0.24 * S;
  const tier3H = 0.08 * S;
  const plinthTopY = tier1H + tier2H + tier3H;
  const dragonH = Math.max(0.85 * S, H - plinthTopY);
  const rBodyBase = 0.115 * S;
  const rPearl = 0.078 * S;
  const rHalo = 0.44 * S;

  const L = strictLayout({
    S, H, baseW, baseD, tier1H, tier2H, tier3H, plinthTopY, dragonH,
    rBodyBase, rPearl, rHalo,
    plinthMidW: baseW * 0.84,
    plinthMidD: baseD * 0.84,
    plinthTopW: baseW * 0.90,
    plinthTopD: baseD * 0.90,
    headY: plinthTopY + dragonH * 0.78,
    headZ: 0.16 * S,
    pearlX: -0.22 * S,
    pearlY: plinthTopY + dragonH * 0.50,
    pearlZ: 0.28 * S,
    crownTopY: plinthTopY + dragonH + (hasCloudHalo ? 0.16 * S : 0.06 * S)
  });

  const matJade = makeMat('mat_dragon_jade', 'stone_mineral', {
    color: pal.jade, roughness: 0.28, metalness: 0.04,
    clearcoat: 0.52, clearcoatRoughness: 0.18,
    microKind: 'scales', normalScale: 0.45, aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matJadePale = makeMat('mat_dragon_jade_pale', 'secondary_trim', {
    color: pal.jadePale, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.24, aoMode: 'warm'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matGold = makeMat('mat_imperial_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_pearl_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_jade;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dragon_jade) matByName.mat_dragon_jade.color.set(p.jade);
    if (matByName.mat_dragon_jade_pale) matByName.mat_dragon_jade_pale.color.set(p.jadePale);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_imperial_gold) matByName.mat_imperial_gold.color.set(p.gold);
    if (matByName.mat_pearl_glow) {
      matByName.mat_pearl_glow.color.set(g);
      setDayEmissive(matByName.mat_pearl_glow, g, 0.22);
      setNightEmissive(matByName.mat_pearl_glow, g, 1.55);
    }
  });

  // 1. Tiered Granite & Rosewood Plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.tier1H, L.baseD, 0.024 * S, 2, 2.45, 0.95));
  const plinthBase = markNamedPart(makeMesh('plinth_granite_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.tier1H * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthWaistGeo = makeRoundedBox(L.plinthMidW, L.tier2H, L.plinthMidD, 0.02 * S, 2, 2.5, 0.94);
  const plinthWaist = markNamedPart(makeMesh('plinth_carved_waist', plinthWaistGeo, matStone));
  plinthWaist.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthWaist);
  plinthWaistGeo.dispose();

  const plinthWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.tier3H, L.plinthTopD, 0.018 * S, 2, 2.4, 1.03));
  const plinthWood = markNamedPart(makeMesh('plinth_rosewood_deck', plinthWoodGeo, matWood));
  plinthWood.position.set(0, L.tier1H + L.tier2H + L.tier3H * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthWood);
  plinthWoodGeo.dispose();

  // Corner brass brackets on plinth waist
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.tier2H + 0.014 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matGold);
      cb.position.set(sx * (L.plinthMidW * 0.47), L.tier1H + L.tier2H * 0.5 - 0.008 * S, sz * (L.plinthMidD * 0.47));
      animGroup.add(cb);
    }
  }
  cornerBracketGeo.dispose();

  // Front & back recessed imperial plaques + 512px East Asian wadang medallions
  const plaqueGeo = makeRecessedPanel(L.plinthMidW * 0.54, L.tier2H * 0.74, 0.048 * S, 0.022 * S, 0.022 * S, 0.008 * S);
  const plaqueFront = markNamedPart(makeMesh('plinth_plaque_front', plaqueGeo, matWood));
  plaqueFront.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.008 * S, L.plinthMidD * 0.49);
  animGroup.add(plaqueFront);

  const plaqueBack = makeMesh('plinth_plaque_back', plaqueGeo, matWood);
  plaqueBack.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.008 * S, -L.plinthMidD * 0.49);
  plaqueBack.rotation.y = Math.PI;
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const wadangDecalMat = makeCanvasDecal('mat_imperial_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.lacquer, primaryColor: pal.gold, accentColor: pal.jadePale
    });
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('plinth_front_medallion', plaqueFront, wadangDecalMat, [L.tier2H * 0.56, L.tier2H * 0.56], {
    face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_back_medallion', plaqueBack, wadangDecalMat, [L.tier2H * 0.56, L.tier2H * 0.56], {
    face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Carved jade cloud-wave base mound anchoring the dragon firmly to the rosewood deck
  const cloudBaseGeo = makeSmoothBlob(0.32 * S, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.8, scaleX: 1.28, scaleY: 0.36, scaleZ: 1.15, seed: 11
  });
  const cloudBase = markNamedPart(makeMesh('dragon_cloud_base', cloudBaseGeo, matJadePale));
  cloudBase.position.set(0, L.plinthTopY + 0.045 * S, -0.02 * S);
  animGroup.add(cloudBase);
  cloudBaseGeo.dispose();

  // 2. Coiling Serpentine Dragon Body (3D S-coil helix rising to proud head)
  const y0 = L.plinthTopY;
  const dH = L.dragonH;
  const spinePts = [
    [-0.24 * S, y0 + 0.07 * S, -0.22 * S],
    [-0.30 * S, y0 + 0.09 * S,  0.04 * S],
    [-0.18 * S, y0 + 0.11 * S,  0.24 * S],
    [ 0.10 * S, y0 + 0.13 * S,  0.25 * S],
    [ 0.29 * S, y0 + 0.18 * S,  0.08 * S],
    [ 0.28 * S, y0 + 0.28 * S, -0.16 * S],
    [ 0.08 * S, y0 + dH * 0.34, -0.26 * S],
    [-0.16 * S, y0 + dH * 0.42, -0.18 * S],
    [-0.22 * S, y0 + dH * 0.52,  0.04 * S],
    [-0.08 * S, y0 + dH * 0.62,  0.14 * S],
    [ 0.10 * S, y0 + dH * 0.70,  0.04 * S],
    [ 0.04 * S, y0 + dH * 0.77, -0.04 * S],
    [ 0.00 * S, L.headY,         L.headZ - 0.12 * S]
  ];
  const spineRadii = [
    0.032 * S, 0.052 * S, 0.078 * S, 0.096 * S, 0.112 * S,
    L.rBodyBase, 0.112 * S, 0.104 * S, 0.096 * S, 0.088 * S,
    0.080 * S, 0.074 * S, 0.068 * S
  ];

  const bodyGeo = makeTaperedTube(spinePts, spineRadii, 44, 12, {
    capEnds: true, normalHint: [0, 1, 0], aspect: 1.08
  });
  const dragonBody = markNamedPart(makeMesh('dragon_coiled_body', bodyGeo, matJade));
  animGroup.add(dragonBody);
  bodyGeo.dispose();

  // Graduated dorsal jade ridge spines along the coiled body
  const spineCurve = new THREE.CatmullRomCurve3(spinePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.055 * S, 0.015 * S], [0.018 * S, 0.088 * S], [-0.035 * S, 0.042 * S]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S }
  ));
  const finCount = 14;
  for (let i = 1; i <= finCount; i++) {
    const t = 0.08 + (i / (finCount + 1)) * 0.84;
    const pt = spineCurve.getPoint(t);
    const tan = spineCurve.getTangent(t);
    const fin = makeMesh(`dragon_dorsal_fin_${i}`, spineFinGeo, i % 3 === 0 ? matGold : matJadePale);
    const finScale = 0.65 + 0.45 * Math.sin(t * Math.PI);
    fin.position.set(pt.x, pt.y + 0.065 * S * finScale, pt.z);
    fin.rotation.y = Math.atan2(tan.x, tan.z);
    fin.scale.set(finScale, finScale, finScale);
    animGroup.add(fin);
  }
  spineFinGeo.dispose();

  // Tail flame-tuft fan at the rear-left coil end
  const tailFanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.09 * S, 0.04 * S], [0.16 * S, 0.14 * S], [0.04 * S, 0.16 * S], [-0.06 * S, 0.09 * S]],
    0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S }
  ));
  const tailFan = markNamedPart(makeMesh('dragon_tail_plume', tailFanGeo, matJadePale));
  tailFan.position.set(-0.26 * S, y0 + 0.08 * S, -0.25 * S);
  tailFan.rotation.set(0.15, -2.35, 0.12);
  animGroup.add(tailFan);
  tailFanGeo.dispose();

  // 3. Sculpted Imperial Dragon Head (facing +Z)
  const headSpec = {
    headProfile: 'draconic',
    headLen: 0.34 * S,
    craniumW: 0.105 * S,
    craniumH: 0.095 * S,
    snoutW: 0.072 * S,
    snoutH: 0.062 * S,
    snoutDrop: 0.018 * S,
    browRidge: 0.024 * S,
    orbitIndent: 0.012 * S,
    cheekboneFlare: 0.026 * S,
    tubularSeg: 14,
    radialSeg: 12
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headGroup = new THREE.Group();
  headGroup.name = 'dragon_head_group';
  headGroup.position.set(0, L.headY, L.headZ - 0.11 * S);
  headGroup.rotation.set(0.08, 0, 0);
  animGroup.add(headGroup);

  const headMesh = markNamedPart(makeMesh('dragon_head', headGeo, matJade));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Lower jaw & imperial beard tuft
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.19 * S, 0.012 * S, 2, 2.5, 0.85));
  const jawMesh = makeMesh('dragon_lower_jaw', jawGeo, matJadePale);
  jawMesh.position.set(0, -0.046 * S, 0.12 * S);
  jawMesh.rotation.x = 0.22;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  // Sweeping imperial antlers/horns, glowing eyes, brows & flowing whiskers
  const eyeGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.075 * S, 0.008 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hornBase = evalCreatureHeadPoint(headSpec, 0.22, sgn > 0 ? 42 : -42, -0.008 * S);
    const hornPts = [
      hornBase,
      [hornBase[0] + sgn * 0.055 * S, hornBase[1] + 0.085 * S, hornBase[2] - 0.075 * S],
      [hornBase[0] + sgn * 0.095 * S, hornBase[1] + 0.155 * S, hornBase[2] - 0.165 * S],
      [hornBase[0] + sgn * 0.075 * S, hornBase[1] + 0.215 * S, hornBase[2] - 0.215 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.017 * S, 0.012 * S, 0.005 * S], 14, 8, { capEnds: true });
    headGroup.add(makeMesh(`dragon_horn_${tag}`, hornGeo, matGold));
    hornGeo.dispose();

    const tinePts = [
      hornPts[1],
      [hornPts[1][0] + sgn * 0.048 * S, hornPts[1][1] + 0.052 * S, hornPts[1][2] - 0.015 * S]
    ];
    const tineGeo = makeTaperedTube(tinePts, [0.011 * S, 0.004 * S], 6, 6, { capEnds: true });
    headGroup.add(makeMesh(`dragon_horn_tine_${tag}`, tineGeo, matGold));
    tineGeo.dispose();

    const eyePt = evalCreatureHeadPoint(headSpec, 0.44, sgn > 0 ? 58 : -58, 0.004 * S);
    const eye = makeMesh(`dragon_eye_${tag}`, eyeGeo, matGlow, false);
    eye.position.set(eyePt[0], eyePt[1], eyePt[2]);
    headGroup.add(eye);

    const brow = makeMesh(`dragon_brow_${tag}`, browGeo, matJadePale);
    brow.position.set(eyePt[0] + sgn * 0.006 * S, eyePt[1] + 0.024 * S, eyePt[2] + 0.006 * S);
    brow.rotation.set(0.18, sgn * 0.28, -sgn * 0.22);
    headGroup.add(brow);

    const whiskBase = evalCreatureHeadPoint(headSpec, 0.78, sgn > 0 ? 72 : -72, -0.004 * S);
    const whiskPts = [
      whiskBase,
      [whiskBase[0] + sgn * 0.095 * S, whiskBase[1] - 0.015 * S, whiskBase[2] + 0.045 * S],
      [whiskBase[0] + sgn * 0.165 * S, whiskBase[1] - 0.065 * S, whiskBase[2] - 0.025 * S],
      [whiskBase[0] + sgn * 0.195 * S, whiskBase[1] - 0.035 * S, whiskBase[2] - 0.105 * S]
    ];
    const whiskGeo = makeTaperedTube(whiskPts, [0.010 * S, 0.008 * S, 0.006 * S, 0.003 * S], 14, 6, { capEnds: true });
    headGroup.add(makeMesh(`dragon_whisker_${tag}`, whiskGeo, matGold));
    whiskGeo.dispose();
  }
  eyeGeo.dispose();
  browGeo.dispose();

  // Flowing jade mane collar around nape (enriches back_34 & top_down views)
  const maneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.065 * S, 0.02 * S], [0.025 * S, 0.115 * S], [-0.045 * S, 0.055 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S }
  ));
  for (let m = 0; m < 5; m++) {
    const ang = -1.1 + m * 0.55;
    const mane = makeMesh(`dragon_mane_tuft_${m + 1}`, maneGeo, matJadePale);
    mane.position.set(Math.sin(ang) * 0.095 * S, Math.cos(ang) * 0.055 * S - 0.01 * S, -0.03 * S);
    mane.rotation.set(-0.55, ang, -ang * 0.45);
    headGroup.add(mane);
  }
  maneGeo.dispose();

  // 4. Sculpted Clawed Limbs (Asymmetric Pose: Right Foreclaw Raised Toward Pearl)
  const limbDefs = [
    {
      name: 'dragon_leg_fl',
      pts: [[0.14 * S, y0 + dH * 0.36, 0.08 * S], [0.26 * S, y0 + dH * 0.24, 0.22 * S], [0.22 * S, y0 + 0.06 * S, 0.28 * S]],
      pawPos: [0.22 * S, y0 + 0.035 * S, 0.30 * S],
      pawRot: [0, 0.35, 0]
    },
    {
      name: 'dragon_leg_fr',
      pts: [[-0.14 * S, y0 + dH * 0.44, 0.04 * S], [-0.28 * S, y0 + dH * 0.46, 0.15 * S], [L.pearlX + 0.02 * S, L.pearlY - 0.085 * S, L.pearlZ - 0.02 * S]],
      pawPos: [L.pearlX + 0.01 * S, L.pearlY - 0.08 * S, L.pearlZ],
      pawRot: [-0.65, -0.35, 0.25]
    },
    {
      name: 'dragon_leg_bl',
      pts: [[0.22 * S, y0 + 0.19 * S, -0.08 * S], [0.34 * S, y0 + 0.14 * S, -0.18 * S], [0.30 * S, y0 + 0.045 * S, -0.22 * S]],
      pawPos: [0.30 * S, y0 + 0.03 * S, -0.22 * S],
      pawRot: [0, 2.2, 0]
    },
    {
      name: 'dragon_leg_br',
      pts: [[-0.22 * S, y0 + 0.15 * S, -0.02 * S], [-0.34 * S, y0 + 0.12 * S, -0.10 * S], [-0.30 * S, y0 + 0.045 * S, -0.14 * S]],
      pawPos: [-0.30 * S, y0 + 0.03 * S, -0.14 * S],
      pawRot: [0, -2.1, 0]
    }
  ];
  for (const ld of limbDefs) {
    const legGeo = makeTaperedTube(ld.pts, [0.056 * S, 0.044 * S, 0.034 * S], 14, 8, { capEnds: true });
    animGroup.add(makeMesh(ld.name, legGeo, matJade));
    legGeo.dispose();

    const paw = makeSculptedPawOrHoof(`${ld.name}_talon`, 'reptile_talon', {
      primary: matJade, claw: matGold, trim: matJadePale
    }, { scale: 0.72 * S });
    paw.position.set(ld.pawPos[0], ld.pawPos[1], ld.pawPos[2]);
    paw.rotation.set(ld.pawRot[0], ld.pawRot[1], ld.pawRot[2]);
    animGroup.add(paw);
  }

  // 5. Luminous Imperial Dragon Pearl (core_pivot) with Sculpted Brass Cloud Cradle
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.pearlX, L.pearlY, L.pearlZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.6 }
  }));
  const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rPearl, 1)));
  const pearlMesh = markNamedPart(makeMesh('dragon_pearl_core', pearlGeo, matGlow, false));
  corePivot.add(pearlMesh);
  pearlGeo.dispose();

  const pearlRingGeo = new THREE.TorusGeometry(L.rPearl * 1.24, 0.012 * S, 8, 20);
  const pearlRing = makeMesh('dragon_pearl_ring', pearlRingGeo, matGold);
  pearlRing.rotation.set(0.45, 0.35, 0.25);
  corePivot.add(pearlRing);
  pearlRingGeo.dispose();

  // 6. Optional Structure Knob 1: Auspicious Cloud Halo Arch behind the dragon
  if (hasCloudHalo) {
    const haloY = y0 + dH * 0.62;
    const haloZ = -0.18 * S;
    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.026 * S, 10, 28);
    const haloRing = markNamedPart(makeMesh('imperial_cloud_halo', haloRingGeo, matGold));
    haloRing.position.set(0, haloY, haloZ);
    animGroup.add(haloRing);
    haloRingGeo.dispose();

    // Physical brass struts bridging halo cleanly into dragon spine and plinth
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `halo_support_strut_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.22 * S, y0 + 0.04 * S, haloZ],
        [sgn * L.rHalo * 0.66, haloY - L.rHalo * 0.72, haloZ],
        0.022 * S, matGold, { parent: animGroup, embed: 0.025 * S }
      );
    }

    const cloudScrollGeo = makeSmoothBlob(0.072 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.45, scaleY: 0.78, scaleZ: 0.62, seed: 23
    });
    for (let c = 0; c < 6; c++) {
      const ca = -0.35 + (c / 5) * (Math.PI + 0.70);
      const cs = makeMesh(`halo_cloud_scroll_${c + 1}`, cloudScrollGeo, matJadePale);
      cs.position.set(Math.cos(ca) * (L.rHalo + 0.03 * S), haloY + Math.sin(ca) * (L.rHalo + 0.03 * S), haloZ);
      cs.rotation.z = ca - Math.PI * 0.5;
      animGroup.add(cs);
    }
    cloudScrollGeo.dispose();
  }

  // 7. Optional Structure Knob 2: Asymmetric Bronze Incense Burner & Miniature Temple Lantern
  if (hasIncenseAndLantern) {
    // Front-left bronze ding censer (clamped inside plinth deck)
    const censerX = L.plinthTopW * 0.34;
    const censerZ = L.plinthTopD * 0.32;
    const censerGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0.005 * S], [0.088 * S, 0.045 * S], [0.074 * S, 0.092 * S],
      [0.092 * S, 0.105 * S], [0.066 * S, 0.108 * S], [0, 0.088 * S]
    ], 14);
    const censer = markNamedPart(makeMesh('plinth_bronze_censer', censerGeo, matGold));
    censer.position.set(censerX, L.plinthTopY + 0.024 * S, censerZ);
    animGroup.add(censer);
    censerGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ka = (k * Math.PI * 2) / 3 + 0.3;
      makeStrutBetween(
        `censer_leg_${k + 1}`,
        [censerX + Math.cos(ka) * 0.052 * S, L.plinthTopY - 0.01 * S, censerZ + Math.sin(ka) * 0.052 * S],
        [censerX + Math.cos(ka) * 0.044 * S, L.plinthTopY + 0.045 * S, censerZ + Math.sin(ka) * 0.044 * S],
        0.012 * S, matGold, { parent: animGroup, embed: 0.008 * S }
      );
    }
    const emberGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.45, seed: 5 });
    const ember = makeMesh('censer_glow_ember', emberGeo, matGlow, false);
    ember.position.set(censerX, L.plinthTopY + 0.122 * S, censerZ);
    animGroup.add(ember);
    emberGeo.dispose();

    // Back-right stone courtyard lantern (clamped inside plinth deck)
    const lantX = -L.plinthTopW * 0.34;
    const lantZ = -L.plinthTopD * 0.32;
    const lantPostGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.058 * S, 0.04 * S], [0.036 * S, 0.06 * S],
      [0.034 * S, 0.20 * S], [0.068 * S, 0.23 * S], [0, 0.235 * S]
    ], 10);
    const lantPost = markNamedPart(makeMesh('plinth_stone_lantern', lantPostGeo, matStone));
    lantPost.position.set(lantX, L.plinthTopY - 0.008 * S, lantZ);
    animGroup.add(lantPost);
    lantPostGeo.dispose();

    const lantCoreGeo = makeRoundedBox(0.088 * S, 0.105 * S, 0.088 * S, 0.012 * S, 1, 2.5);
    const lantCore = makeMesh('plinth_lantern_glow', lantCoreGeo, matGlow, false);
    lantCore.position.set(lantX, L.plinthTopY + 0.278 * S, lantZ);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    const lantRoofGeo = makeLatheProfile([
      [0, 0], [0.115 * S, 0.01 * S], [0.082 * S, 0.058 * S], [0.026 * S, 0.095 * S], [0, 0.115 * S]
    ], 6);
    const lantRoof = makeMesh('plinth_lantern_roof', lantRoofGeo, matStone);
    lantRoof.position.set(lantX, L.plinthTopY + 0.325 * S, lantZ);
    animGroup.add(lantRoof);
    lantRoofGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('mouth_fx', headGroup, [0, -0.01 * S, 0.28 * S], [0, 0, 0], {
    accepts: ['vfx_breath']
  });

  addAutoCollider([plinthBase, plinthWaist, plinthWood], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([dragonBody, headMesh], {
    name: 'col_statue_dragon',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'architecture'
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