// Asset: giant_terracotta_pot | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_terracotta_pot',
  name: 'Giant Terracotta Pot',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'courtyard_planter', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['terracotta', 'pot', 'planter', 'courtyard', 'mediterranean', 'greco_roman', 'garden', 'vinyl_chibi'],
  region: ['mediterranean'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the potting soil basin for planting custom shrubs, trees, or decorative props',
    front_entry: 'Front center of the courtyard stone plinth facing +Z',
    rim_perch: 'Upper rolled terracotta rim perch for small birds, vines, or glowing status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tuscan_clay',
      options: ['tuscan_clay', 'aged_ochre', 'cobalt_glaze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasFoliage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandlesAndLantern: {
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
      label: 'Tuscan Olive Planter',
      values: { colorway: 'tuscan_clay', accentColor: '', bellyFullness: 1.0, hasFoliage: true, hasHandlesAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Ochre Vessel',
      values: { colorway: 'aged_ochre', accentColor: '', bellyFullness: 0.85, hasFoliage: false, hasHandlesAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Courtyard Amphora',
      values: { colorway: 'tuscan_clay', accentColor: '', bellyFullness: 1.20, hasFoliage: true, hasHandlesAndLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Cobalt Urn',
      values: { colorway: 'cobalt_glaze', accentColor: '#FF9E2C', bellyFullness: 1.05, hasFoliage: true, hasHandlesAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Glazed Amphora',
      values: { colorway: 'cobalt_glaze', accentColor: '#00E5FF', bellyFullness: 0.82, hasFoliage: false, hasHandlesAndLantern: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'greco_roman_marble_column',
    'mediterranean_stone_fountain',
    'terracotta_amphora_cluster',
    'courtyard_cypress_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween, makeBranchingTree,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
    mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tuscan_clay', 'aged_ochre', 'cobalt_glaze'], 'tuscan_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyFullness = clamp(options.bellyFullness, 0.80, 1.25, 1.0);
  const hasFoliage = options.hasFoliage !== undefined ? Boolean(options.hasFoliage) : true;
  const hasHandlesAndLantern = options.hasHandlesAndLantern !== undefined ? Boolean(options.hasHandlesAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyFullness, hasFoliage, hasHandlesAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tuscan_clay: {
      clay: '#C4633E', rim: '#B45534', clayRough: 0.78,
      plinth: '#D9CCB8', soil: '#4E3829', bronze: '#B88A44',
      bark: '#6E4F35', foliage: '#4C8244', foliageHi: '#6FA35A',
      fruit: '#F29F24', glow: '#FF9E2C', crestBg: '#7A3822'
    },
    aged_ochre: {
      clay: '#C9894B', rim: '#B5763C', clayRough: 0.82,
      plinth: '#DFD4BF', soil: '#523C2B', bronze: '#565D66',
      bark: '#75563B', foliage: '#5A8554', foliageHi: '#7DA86E',
      fruit: '#E56B38', glow: '#FFB347', crestBg: '#6B4824'
    },
    cobalt_glaze: {
      clay: '#2D609E', rim: '#B86A47', clayRough: 0.42,
      plinth: '#E6E2DA', soil: '#473427', bronze: '#D4A24C',
      bark: '#664830', foliage: '#3B8C5A', foliageHi: '#5CB078',
      fruit: '#F7C948', glow: '#00E5FF', crestBg: '#1C3F6E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tuscan_clay;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const potH = 1.32 * S;
  const plinthH = 0.12 * S;
  const plinthCapH = 0.048 * S;
  const footH = 0.056 * S;
  const rBase = 0.34 * bellyFullness * S;
  const rBelly = 0.56 * bellyFullness * S;
  const rNeck = 0.44 * bellyFullness * S;
  const rRim = 0.52 * bellyFullness * S;
  const rInnerRim = 0.40 * bellyFullness * S;
  const plinthW = Math.max(1.24 * S, rBelly * 2.18 + 0.24 * S);
  const plinthD = plinthW;
  const plinthTopY = plinthH + plinthCapH - 0.008 * S;
  const potBaseY = plinthTopY + footH - 0.014 * S;
  const rimTopY = potBaseY + potH;
  const soilY = potBaseY + potH * 0.82;

  const L = strictLayout({
    S, potH, plinthH, plinthCapH, footH,
    rBase, rBelly, rNeck, rRim, rInnerRim,
    plinthW, plinthD, plinthTopY, potBaseY, rimTopY, soilY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matClay = makeMat('mat_pot_clay', 'primary_surface', {
    color: pal.clay, roughness: pal.clayRough, metalness: 0.03,
    microKind: 'stone', weathering: 'subtle'
  });
  const matRim = makeMat('mat_pot_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.76, metalness: 0.03,
    microKind: 'stone', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_pot_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0,
    microKind: 'stone', aoBottom: 0.52
  });
  const matBronze = makeMat('mat_pot_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBark = makeMat('mat_pot_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
  });
  const matFoliage = makeMat('mat_pot_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.68, metalness: 0.02
  });
  const matFoliageHi = makeMat('mat_pot_foliage_hi', 'cloth_accent', {
    color: pal.foliageHi, roughness: 0.62, metalness: 0.02
  });
  const matFruit = makeMat('mat_pot_fruit', 'organic_skin', {
    color: pal.fruit, roughness: 0.22, metalness: 0.04
  });
  const matGlass = makeMat('mat_pot_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_pot_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tuscan_clay;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_clay) {
      matByName.mat_pot_clay.color.set(p.clay);
      setBasePbr(matByName.mat_pot_clay, { roughness: p.clayRough });
    }
    if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.rim);
    if (matByName.mat_pot_plinth) matByName.mat_pot_plinth.color.set(p.plinth);
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_pot_bronze) matByName.mat_pot_bronze.color.set(p.bronze);
    if (matByName.mat_pot_bark) matByName.mat_pot_bark.color.set(p.bark);
    if (matByName.mat_pot_foliage) matByName.mat_pot_foliage.color.set(p.foliage);
    if (matByName.mat_pot_foliage_hi) matByName.mat_pot_foliage_hi.color.set(p.foliageHi);
    if (matByName.mat_pot_fruit) matByName.mat_pot_fruit.color.set(p.fruit);
    if (matByName.mat_pot_lantern_core) {
      matByName.mat_pot_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_pot_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_pot_lantern_core, gHex, 1.55);
    }
  });

  const outerStops = [
    [L.rBase * 0.92, 0.00],
    [L.rBase * 1.03, 0.04],
    [L.rBase * 0.98, 0.09],
    [L.rBase * 1.07, 0.17],
    [L.rBelly * 0.86, 0.30],
    [L.rBelly * 0.98, 0.44],
    [L.rBelly * 1.00, 0.56],
    [L.rBelly * 0.94, 0.68],
    [L.rNeck * 1.04, 0.78],
    [L.rNeck * 1.00, 0.84],
    [L.rRim * 0.97, 0.89],
    [L.rRim * 1.02, 0.94],
    [L.rRim * 0.97, 0.985]
  ];
  const evalPotOuterR = (yFrac) => {
    const t = Math.max(0, Math.min(0.985, yFrac));
    for (let i = 0; i < outerStops.length - 1; i++) {
      const [r0, f0] = outerStops[i];
      const [r1, f1] = outerStops[i + 1];
      if (t >= f0 && t <= f1) {
        const u = (t - f0) / Math.max(1e-5, f1 - f0);
        return r0 + (r1 - r0) * u;
      }
    }
    return outerStops[outerStops.length - 1][0];
  };

  // 1. Stepped Travertine Courtyard Plinth & Terracotta Feet
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smoothness, 0.96));
  const plinthBase = markNamedPart(makeMesh('pot_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, L.plinthCapH, L.plinthD - 0.10 * S, 0.018 * S, 2, L.smoothness, 0.95));
  const plinthCap = markNamedPart(makeMesh('pot_plinth_cap', plinthCapGeo, matPlinth));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const plinthGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const plinthGem = makeMesh('pot_plinth_marker_gem', plinthGemGeo, matGlow, false);
  plinthGem.position.set(0, L.plinthH * 0.56, L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(plinthGem);
  plinthGemGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.016 * S, 0.16 * S, 0.022 * S, 2, 2.4, 0.88));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rFoot = L.rBase * 0.82;
    const foot = makeMesh(`pot_foot_${i + 1}`, footGeo, matRim);
    foot.position.set(Math.cos(ang) * rFoot, L.plinthTopY + L.footH * 0.5 - 0.004 * S, Math.sin(ang) * rFoot);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Watertight Hollow-Basin Terracotta Vessel
  const lathePairs = [[0, 0]];
  for (const [r, f] of outerStops) lathePairs.push([r, f * L.potH]);
  lathePairs.push([L.rInnerRim + 0.042 * S, 1.00 * L.potH]);
  lathePairs.push([L.rInnerRim, 0.975 * L.potH]);
  lathePairs.push([L.rInnerRim * 0.96, 0.90 * L.potH]);
  lathePairs.push([L.rInnerRim * 0.94, 0.74 * L.potH]);
  lathePairs.push([0, 0.72 * L.potH]);

  const potGeo = makeLatheProfile(lathePairs, lodSeg(32, 20), null, 36);
  const potMesh = markNamedPart(makeMesh('terracotta_pot_body', potGeo, matClay));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  // 3. Sculpted Relief Bands, Shoulder Bosses & Front Civilization Crest
  for (const [bIdx, yFrac, rTube] of [[1, 0.34, 0.022 * S], [2, 0.69, 0.024 * S]]) {
    const rRing = evalPotOuterR(yFrac) - 0.006 * S;
    const bandGeo = new THREE.TorusGeometry(rRing, rTube, 8, lodSeg(28, 16));
    const band = markNamedPart(makeMesh(`pot_relief_band_${bIdx}`, bandGeo, matRim));
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.potBaseY + L.potH * yFrac, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const studGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.65, seed: 5
  }));
  const rStudRing = evalPotOuterR(0.75) - 0.005 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const stud = makeMesh(`pot_shoulder_boss_${i + 1}`, studGeo, matRim);
    stud.position.set(Math.sin(ang) * rStudRing, L.potBaseY + L.potH * 0.75, Math.cos(ang) * rStudRing);
    stud.rotation.y = ang;
    animGroup.add(stud);
  }
  studGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_front_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.crestBg,
      primaryColor: '#E6B84C',
      accentColor: pal.plinth,
      transparentBg: true
    });
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.18 });
  mountSurfaceDecal('pot_front_medallion', potMesh, matCrestDecal, [0.32 * S, 0.32 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Twin Amphora Handles, Neck Rope Wrap & Courtyard Garden Lantern
  if (hasHandlesAndLantern) {
    const yHi = L.potBaseY + L.potH * 0.80;
    const yMid = L.potBaseY + L.potH * 0.66;
    const yLo = L.potBaseY + L.potH * 0.48;
    const rHi = evalPotOuterR(0.80);
    const rMid = evalPotOuterR(0.66);
    const rLo = evalPotOuterR(0.48);

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.022 * S], [0.036 * S, 0.038 * S], [0, 0.042 * S]
    ], 12));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const hPts = [
        [sgn * (rHi - 0.032 * S), yHi, 0],
        [sgn * (rHi + 0.095 * S), yHi + 0.035 * S, 0],
        [sgn * (rMid + 0.135 * S), yMid + 0.02 * S, 0],
        [sgn * (rLo + 0.085 * S), yLo + 0.065 * S, 0],
        [sgn * (rLo - 0.032 * S), yLo, 0]
      ];
      const hRadii = [0.038 * S, 0.044 * S, 0.042 * S, 0.044 * S, 0.040 * S];
      const handleGeo = makeTaperedTube(hPts, hRadii, {
        tubularSeg: 14, radialSeg: 10, profile: 'd_trim', aspect: 1.28, normalHint: [0, 0, 1]
      });
      const handle = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matRim));
      animGroup.add(handle);
      handleGeo.dispose();

      for (const [mTag, rx, ry] of [['top', rHi, yHi], ['bot', rLo, yLo]]) {
        const bMesh = makeMesh(`pot_handle_boss_${tag}_${mTag}`, bossGeo, matBronze);
        bMesh.position.set(sgn * (rx - 0.008 * S), ry, 0);
        bMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bMesh);
      }
    }
    bossGeo.dispose();

    const ropeGeo = wrapRibbonOnSurface(
      (y) => evalPotOuterR((y - L.potBaseY) / L.potH),
      L.potBaseY + L.potH * 0.81,
      L.potBaseY + L.potH * 0.865,
      { turns: 2.0, samples: 44, thickness: 0.020 * S, width: 0.026 * S, embed: 0.006 * S, profile: 'round' }
    );
    const rope = markNamedPart(makeMesh('pot_neck_rope', ropeGeo, matBronze));
    animGroup.add(rope);
    ropeGeo.dispose();

    // Asymmetric Bronze Courtyard Garden Lantern (clamped strictly inside plinth corner)
    const lanX = -(L.plinthW * 0.5 - 0.14 * S);
    const lanZ = L.plinthD * 0.5 - 0.14 * S;
    const lanBaseY = L.plinthTopY - 0.006 * S;
    const lanTopY = L.potBaseY + L.potH * 0.84;
    const hookX = lanX + 0.075 * S;
    const hookZ = lanZ - 0.055 * S;

    const lanFootGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.024 * S], [0.036 * S, 0.052 * S], [0.026 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const lanFoot = makeMesh('lantern_post_base', lanFootGeo, matBronze);
    lanFoot.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanFoot);
    lanFootGeo.dispose();

    const postPts = [
      [lanX, lanBaseY + 0.02 * S, lanZ],
      [lanX, lanBaseY + (lanTopY - lanBaseY) * 0.55, lanZ],
      [lanX - 0.015 * S, lanTopY - 0.06 * S, lanZ + 0.012 * S],
      [lanX + 0.028 * S, lanTopY + 0.045 * S, lanZ - 0.020 * S],
      [hookX, lanTopY - 0.02 * S, hookZ]
    ];
    const postGeo = makeTaperedTube(postPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], { tubularSeg: 14, radialSeg: 8 });
    const lanPost = markNamedPart(makeMesh('lantern_post_arm', postGeo, matBronze));
    animGroup.add(lanPost);
    postGeo.dispose();

    const lanHangY = lanTopY - 0.14 * S;
    makeStrutBetween('lantern_hang_link', [hookX, lanTopY - 0.015 * S, hookZ], [hookX, lanHangY + 0.085 * S, hookZ], 0.008 * S, matBronze, { parent: animGroup, embed: 0.012 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.072 * S, 0.042 * S], [0.022 * S, 0.078 * S], [0, 0.085 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBronze));
    lanCap.position.set(hookX, lanHangY + 0.035 * S, hookZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanTrayGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.076 * S, 0.028 * S], [0.076 * S, 0.046 * S], [0, 0.046 * S]
    ], 8);
    const lanTray = makeMesh('lantern_tray', lanTrayGeo, matBronze);
    lanTray.position.set(hookX, lanHangY - 0.115 * S, hookZ);
    animGroup.add(lanTray);
    lanTrayGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.068 * S, 0.115 * S], [0, 0.115 * S]
    ], 10);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookX, lanHangY - 0.072 * S, hookZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 3 });
    const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(hookX, lanHangY - 0.018 * S, hookZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = c * Math.PI * 0.5 + Math.PI * 0.25;
      const rBot = 0.064 * S;
      const rTop = 0.076 * S;
      makeStrutBetween(
        `lantern_bar_${c + 1}`,
        [hookX + Math.cos(ca) * rBot, lanHangY - 0.072 * S, hookZ + Math.sin(ca) * rBot],
        [hookX + Math.cos(ca) * rTop, lanHangY + 0.040 * S, hookZ + Math.sin(ca) * rTop],
        0.006 * S, matBronze, { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  // 5. Potting Soil Mound & River Pebbles
  const soilGeo = makeSmoothBlob(L.rInnerRim * 0.98, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 19
  });
  const pebbleCoords = [
    [0.20, 0.075, 0.14, 1.05],
    [-0.22, 0.072, 0.12, 0.85],
    [0.14, 0.074, -0.20, 0.92],
    [-0.16, 0.076, -0.18, 1.12],
    [0.02, 0.082, 0.24, 0.78]
  ];
  for (let i = 0; i < pebbleCoords.length; i++) {
    const [px, py, pz, ps] = pebbleCoords[i];
    const peb = makeMesh(`pot_pebble_${i + 1}`, pebbleGeo, matPlinth);
    peb.position.set(px * bellyFullness * S, L.soilY + py * S, pz * bellyFullness * S);
    peb.scale.setScalar(ps);
    peb.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 6. Optional Dwarf Mediterranean Olive/Citrus Tree & Cascading Rim Vine
  if (hasFoliage) {
    const tree = makeBranchingTree('pot_olive_tree', matBark, {
      trunkHeight: 0.84 * S,
      baseRadius: 0.088 * S,
      rootFlare: 1.58,
      branchCount: 4,
      subBranches: 1,
      lean: 0.08,
      seed: 23
    });
    tree.group.position.set(0, L.soilY + 0.02 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const canopyNodes = [
      { pos: [tree.canopyCenter[0], tree.canopyCenter[1] + 0.14 * S, tree.canopyCenter[2]], r: 0.34 * S, hi: true },
      ...tree.branchTips.slice(0, 4).map((bt, idx) => ({
        pos: [bt.pos[0], bt.pos[1] + 0.04 * S, bt.pos[2]],
        r: (0.26 + (idx % 2) * 0.04) * S,
        hi: idx % 2 === 1
      }))
    ];
    for (let i = 0; i < canopyNodes.length; i++) {
      const cn = canopyNodes[i];
      const puffGeo = makeSmoothBlob(cn.r, {
        wSeg: 12, hSeg: 9, amp: 0.13, freq: 2.6, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.12, seed: 31 + i * 7
      });
      const puff = markNamedPart(makeMesh(`pot_canopy_puff_${i + 1}`, puffGeo, cn.hi ? matFoliageHi : matFoliage));
      puff.position.set(cn.pos[0], L.soilY + 0.02 * S + cn.pos[1], cn.pos[2]);
      puff.rotation.y = i * 1.1;
      animGroup.add(puff);
      puffGeo.dispose();
    }

    const fruitGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.08, scaleZ: 1.0, seed: 41 });
    for (let i = 0; i < 6; i++) {
      const fa = (i / 6) * Math.PI * 2 + 0.35;
      const fr = (0.34 + (i % 2) * 0.08) * S;
      const fy = L.soilY + 0.78 * S + (i % 3) * 0.14 * S;
      const fruit = makeMesh(`pot_citrus_fruit_${i + 1}`, fruitGeo, matFruit);
      fruit.position.set(Math.cos(fa) * fr, fy, Math.sin(fa) * fr);
      animGroup.add(fruit);
    }
    fruitGeo.dispose();

    // Cascading Ivy Vine draping over front-left (+X, +Z) rolled rim
    const vineAng = Math.PI * 0.24;
    const vx = Math.sin(vineAng);
    const vz = Math.cos(vineAng);
    const rRimOut = L.rRim * 1.04;
    const vinePts = [
      [vx * L.rInnerRim * 0.55, L.soilY + 0.05 * S, vz * L.rInnerRim * 0.55],
      [vx * (L.rInnerRim + 0.04 * S), L.rimTopY + 0.032 * S, vz * (L.rInnerRim + 0.04 * S)],
      [vx * (rRimOut + 0.018 * S), L.rimTopY - 0.04 * S, vz * (rRimOut + 0.018 * S)],
      [vx * (evalPotOuterR(0.84) + 0.045 * S) + 0.03 * S, L.potBaseY + L.potH * 0.80, vz * (evalPotOuterR(0.84) + 0.045 * S)],
      [vx * (evalPotOuterR(0.66) + 0.035 * S) + 0.05 * S, L.potBaseY + L.potH * 0.62, vz * (evalPotOuterR(0.66) + 0.035 * S)]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.008 * S], { tubularSeg: 14, radialSeg: 6 });
    const vineMesh = markNamedPart(makeMesh('pot_cascading_vine', vineGeo, matBark));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.95, seed: 53 });
    for (let i = 1; i < vinePts.length; i++) {
      const [lx, ly, lz] = vinePts[i];
      const leaf = makeMesh(`pot_vine_leaf_${i}`, leafGeo, i % 2 === 0 ? matFoliageHi : matFoliage);
      leaf.position.set(lx + (i % 2 === 0 ? 0.025 * S : -0.022 * S), ly, lz + 0.018 * S);
      leaf.rotation.set(0.35, vineAng + i * 0.4, (i % 2 === 0 ? 0.25 : -0.25));
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('rim_perch', animGroup, [L.rRim * 0.68, L.rimTopY, -L.rRim * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, potMesh], {
    name: 'col_terracotta_pot_body',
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