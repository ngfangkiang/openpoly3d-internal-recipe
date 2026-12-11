// Asset: giant_clay_flower_pot | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant terracotta flower pot with glazed relief band, saucer, trailing ivy, botanical stake, and blooming hero plant.

export const meta = {
  id: 'giant_clay_flower_pot',
  name: 'Giant Clay Flower Pot',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'courtyard_planter', 'night_glow_blooms', 'customizable_colorway'],
  sceneTags: ['pot', 'flower_pot', 'clay', 'terracotta', 'planter', 'garden', 'nature', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    soil_center: 'Center of the potting soil bed for planting custom flora, saplings, or garden props',
    rim_front: 'Front terracotta rim ledge for perching small garden creatures or lantern props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_classic',
      options: ['terracotta_classic', 'cobalt_mediterranean', 'mossy_stoneware']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasBloomingPlant: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      label: 'Classic Terracotta Planter',
      values: { colorway: 'terracotta_classic', accentColor: '', potWidth: 1.15, hasBloomingPlant: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Clay Starter Pot',
      values: { colorway: 'mossy_stoneware', accentColor: '', potWidth: 0.85, hasBloomingPlant: false, hasSideHandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Courtyard Amphora',
      values: { colorway: 'cobalt_mediterranean', accentColor: '', potWidth: 1.45, hasBloomingPlant: true, hasSideHandles: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Firefly Blossom Planter',
      values: { colorway: 'cobalt_mediterranean', accentColor: '#FF9E2C', potWidth: 1.20, hasBloomingPlant: true, hasSideHandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Urn',
      values: { colorway: 'terracotta_classic', accentColor: '#FF3B6B', potWidth: 1.35, hasBloomingPlant: false, hasSideHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_copper_watering_can',
    'wooden_garden_potting_bench',
    'stacked_terracotta_pots',
    'stone_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'cobalt_mediterranean', 'mossy_stoneware'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.85, 1.45, 1.15);
  const hasBloomingPlant = options.hasBloomingPlant !== undefined ? Boolean(options.hasBloomingPlant) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasBloomingPlant, hasSideHandles, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    terracotta_classic:   { clay: '#C86D44', glaze: '#2F6FD6', soil: '#4A3423', leaf: '#56A846', leafDark: '#2E6F40', petal: '#FF6B7A', glow: '#FF9E2C', brass: '#D4A24C', wood: '#9C6B3F' },
    cobalt_mediterranean: { clay: '#D48358', glaze: '#1E52A8', soil: '#453122', leaf: '#4FA348', leafDark: '#2B683E', petal: '#FFF1C9', glow: '#00E5FF', brass: '#E0B253', wood: '#8B5E38' },
    mossy_stoneware:      { clay: '#9E785D', glaze: '#3B7A57', soil: '#3E2D20', leaf: '#62AD4A', leafDark: '#31693B', petal: '#FFB547', glow: '#FF9E2C', brass: '#B89452', wood: '#7D5532' }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rMax = (potWidth * 0.5) * S;
  const potH = 1.08 * S;
  const saucerH = 0.13 * S;
  const saucerFloorY = 0.042 * S;
  const potBaseY = saucerFloorY + 0.022 * S;
  const rSaucerBot = rMax * 0.72;
  const rSaucerTop = rMax * 0.88;
  const rBot = rMax * 0.60;
  const rBelly = rMax * 0.96;
  const rNeck = rMax * 0.85;
  const rRimOuter = rMax * 1.02;
  const rRimInner = rMax * 0.80;
  const rimTopY = potBaseY + potH;
  const soilY = rimTopY - 0.11 * S;

  const L = strictLayout({
    S, potWidth, hasBloomingPlant, hasSideHandles,
    rMax, potH, saucerH, saucerFloorY, potBaseY,
    rSaucerBot, rSaucerTop, rBot, rBelly, rNeck, rRimOuter, rRimInner,
    rimTopY, soilY
  });

  const matClay = makeMat('mat_pot_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.84, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGlaze = makeMat('mat_pot_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.26, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matPebble = makeMat('mat_pot_pebble', 'stone_mineral', {
    color: '#888F99', roughness: 0.86, metalness: 0.02
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matLeaf = makeMat('mat_pot_leaf', 'primary_surface', {
    color: pal.leaf, roughness: 0.50, metalness: 0.02
  });
  const matLeafDark = makeMat('mat_pot_leaf_dark', 'secondary_trim', {
    color: pal.leafDark, roughness: 0.56, metalness: 0.02
  });
  const matPetal = makeMat('mat_pot_petal', 'cloth_accent', {
    color: pal.petal, roughness: 0.42, metalness: 0.02
  });
  const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.clay);
    if (matByName.mat_pot_glaze) matByName.mat_pot_glaze.color.set(p.glaze);
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_leaf) matByName.mat_pot_leaf.color.set(p.leaf);
    if (matByName.mat_pot_leaf_dark) matByName.mat_pot_leaf_dark.color.set(p.leafDark);
    if (matByName.mat_pot_petal) matByName.mat_pot_petal.color.set(p.petal);
    if (matByName.mat_pot_glow) {
      matByName.mat_pot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pot_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_pot_glow, gHex, 1.40);
    }
  });

  // 1. Watertight Terracotta Saucer
  const saucerPairs = [
    [0, 0],
    [L.rSaucerBot, 0],
    [L.rSaucerBot + 0.04 * S, 0.025 * S],
    [L.rSaucerTop, L.saucerH],
    [L.rSaucerTop - 0.014 * S, L.saucerH + 0.018 * S],
    [L.rSaucerTop - 0.042 * S, L.saucerH + 0.012 * S],
    [L.rSaucerBot - 0.02 * S, L.saucerFloorY],
    [0, L.saucerFloorY]
  ];
  const saucerGeo = makeLatheProfile(saucerPairs, 28, null, 45);
  const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matClay));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 4 chunky clay drainage feet bridging saucer floor and pot base
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`pot_foot_${i + 1}`, footGeo, matClay);
    foot.position.set(Math.cos(ang) * L.rBot * 0.80, L.saucerFloorY + 0.016 * S, Math.sin(ang) * L.rBot * 0.80);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Giant Clay Flower Pot Body (Watertight Hollow-Cavity Lathe)
  const potPairs = [
    [0, L.potBaseY],
    [L.rBot, L.potBaseY],
    [L.rBot + 0.03 * S, L.potBaseY + L.potH * 0.08],
    [L.rBelly * 0.82, L.potBaseY + L.potH * 0.26],
    [L.rBelly * 0.96, L.potBaseY + L.potH * 0.48],
    [L.rBelly, L.potBaseY + L.potH * 0.62],
    [L.rNeck, L.potBaseY + L.potH * 0.80],
    [L.rRimOuter * 0.97, L.potBaseY + L.potH * 0.84],
    [L.rRimOuter, L.potBaseY + L.potH * 0.92],
    [L.rRimOuter - 0.015 * S, L.rimTopY],
    [L.rRimInner + 0.025 * S, L.rimTopY + 0.008 * S],
    [L.rRimInner, L.rimTopY - 0.025 * S],
    [L.rRimInner * 0.92, L.potBaseY + L.potH * 0.68],
    [0, L.potBaseY + L.potH * 0.68]
  ];
  const potGeo = makeLatheProfile(potPairs, 32, null, 42);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matClay));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 3. Stepped Glazed Ceramic Band & Brass Studs (Clear of Clay Surface to Prevent Z-Fighting)
  const bandBotY = L.potBaseY + L.potH * 0.54;
  const bandMidY = L.potBaseY + L.potH * 0.62;
  const bandTopY = L.potBaseY + L.potH * 0.71;
  const bandPairs = [
    [L.rBelly * 0.95, bandBotY],
    [L.rBelly * 0.98 + 0.016 * S, bandBotY + 0.016 * S],
    [L.rBelly + 0.020 * S, bandMidY],
    [L.rBelly * 0.94 + 0.016 * S, bandTopY - 0.014 * S],
    [L.rBelly * 0.91, bandTopY]
  ];
  const bandGeo = makeLatheProfile(bandPairs, 32, null, 38);
  const bandMesh = markNamedPart(makeMesh('pot_glaze_band', bandGeo, matGlaze));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`pot_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rBelly + 0.022 * S), bandMidY, Math.sin(ang) * (L.rBelly + 0.022 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front Ceramic Botanical Crest Medallion + 512px Decal
  const rMedallion = 0.14 * S;
  const medGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rMedallion, rMedallion * 1.06, 0.042 * S, 20));
  medGeo.rotateX(Math.PI * 0.5);
  const medMesh = markNamedPart(makeMesh('pot_front_medallion', medGeo, matGlaze));
  medMesh.position.set(0, bandMidY, L.rBelly + 0.012 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.glaze, primaryColor: '#FFF6E5', accentColor: pal.brass
    });
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('pot_front_crest', medMesh, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Optional Sculpted Clay Side Ear Handles (Structure Knob 2)
  if (hasSideHandles) {
    for (const [hTag, sgn] of [['l', 1], ['r', -1]]) {
      const hPts = [
        [sgn * (L.rNeck - 0.03 * S), L.potBaseY + L.potH * 0.78, 0],
        [sgn * (L.rBelly + 0.12 * S), L.potBaseY + L.potH * 0.74, 0],
        [sgn * (L.rBelly + 0.15 * S), L.potBaseY + L.potH * 0.60, 0],
        [sgn * (L.rBelly + 0.08 * S), L.potBaseY + L.potH * 0.47, 0],
        [sgn * (L.rBelly * 0.90), L.potBaseY + L.potH * 0.44, 0]
      ];
      const hGeo = makeTaperedTube(hPts, [0.052 * S, 0.044 * S, 0.042 * S, 0.046 * S, 0.054 * S], 14, 10, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
      });
      const handleMesh = markNamedPart(makeMesh(`pot_handle_${hTag}`, hGeo, matClay));
      animGroup.add(handleMesh);
      hGeo.dispose();
    }
  }

  // 5. Rich Potting Soil Mound & River Pebbles
  const soilGeo = makeSmoothBlob(L.rRimInner * 0.98, {
    wSeg: 16, hSeg: 10, amp: 0.045, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95, seed: 19 }));
  for (const [pi, px, pz, pr] of [
    [1, -0.22, 0.24, 0.4],
    [2, 0.26, 0.14, 1.3],
    [3, -0.14, -0.26, 2.2],
    [4, 0.19, -0.20, 0.9]
  ]) {
    const peb = makeMesh(`pot_pebble_${pi}`, pebbleGeo, matPebble);
    peb.position.set(px * L.rRimInner, L.soilY + 0.06 * S, pz * L.rRimInner);
    peb.rotation.set(0.15 * pi, pr, -0.1 * pi);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 6. Hero Asymmetric Accents: Wooden Botanical Label Stake (+X/+Z) & Trailing Ivy (-X/-Z)
  const stakeX = L.rRimInner * 0.52;
  const stakeZ = L.rRimInner * 0.44;
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const stakeMesh = markNamedPart(makeMesh('pot_label_stake', stakeGeo, matWood));
  stakeMesh.position.set(stakeX, L.soilY + 0.15 * S, stakeZ);
  stakeMesh.rotation.set(0.08, -0.35, -0.10);
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.028 * S, 0.010 * S, 2, 2.5));
  const boardMesh = markNamedPart(makeMesh('pot_label_board', boardGeo, matWood));
  boardMesh.position.set(stakeX + 0.015 * S, L.soilY + 0.31 * S, stakeZ + 0.012 * S);
  boardMesh.rotation.set(0.08, -0.35, -0.10);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_pot_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.70, w - 64);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('pot_label_text', boardMesh, matLabelDecal, [0.20 * S, 0.10 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Mini Brass Garden Lantern Stake (Localized Night Accent on Front-Left Rim)
  const lantX = -L.rRimInner * 0.56;
  const lantZ = L.rRimInner * 0.36;
  const lantPostGeo = makeTaperedTube([
    [lantX, L.soilY - 0.02 * S, lantZ],
    [lantX - 0.04 * S, L.soilY + 0.24 * S, lantZ + 0.04 * S],
    [lantX - 0.09 * S, L.soilY + 0.36 * S, lantZ + 0.09 * S],
    [lantX - 0.13 * S, L.soilY + 0.32 * S, lantZ + 0.13 * S]
  ], 0.014 * S, 10, 6);
  const lantPost = makeMesh('pot_lantern_hook', lantPostGeo, matBrass);
  animGroup.add(lantPost);
  lantPostGeo.dispose();

  const lantCap = makeMesh('pot_lantern_cap', new THREE.ConeGeometry(0.052 * S, 0.042 * S, 8), matBrass);
  lantCap.position.set(lantX - 0.13 * S, L.soilY + 0.30 * S, lantZ + 0.13 * S);
  animGroup.add(lantCap);

  const lantOrb = markNamedPart(makeMesh('pot_lantern_orb', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
  lantOrb.position.set(lantX - 0.13 * S, L.soilY + 0.255 * S, lantZ + 0.13 * S);
  animGroup.add(lantOrb);

  // Trailing Ivy Vines Draping Over Back-Left Rim (Back-3/4 & Top-Down Polish)
  const ivyLeafGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.15, scaleY: 0.40, scaleZ: 1.35, seed: 23 });
  for (const [vi, vAng, vDrop] of [[1, Math.PI * 0.78, 0.42], [2, Math.PI * 1.08, 0.34]]) {
    const cx = Math.cos(vAng);
    const cz = Math.sin(vAng);
    const vPts = [
      [cx * L.rRimInner * 0.55, L.soilY + 0.04 * S, cz * L.rRimInner * 0.55],
      [cx * (L.rRimOuter + 0.015 * S), L.rimTopY + 0.035 * S, cz * (L.rRimOuter + 0.015 * S)],
      [cx * (L.rRimOuter + 0.035 * S), L.rimTopY - vDrop * 0.50 * S, cz * (L.rRimOuter + 0.035 * S)],
      [cx * (L.rBelly + 0.045 * S), L.rimTopY - vDrop * S, cz * (L.rBelly + 0.045 * S)]
    ];
    const vineGeo = makeTaperedTube(vPts, [0.020 * S, 0.017 * S, 0.014 * S, 0.008 * S], 10, 6);
    const vineMesh = makeMesh(`pot_ivy_vine_${vi}`, vineGeo, matLeafDark);
    animGroup.add(vineMesh);
    vineGeo.dispose();

    for (let li = 0; li < 3; li++) {
      const p = vPts[li + 1];
      const leaf = makeMesh(`pot_ivy_leaf_${vi}_${li + 1}`, ivyLeafGeo, li % 2 === 0 ? matLeaf : matLeafDark);
      leaf.position.set(p[0] + (rand() - 0.5) * 0.03 * S, p[1], p[2] + (rand() - 0.5) * 0.03 * S);
      leaf.rotation.set(0.4 + li * 0.25, vAng + (li - 1) * 0.5, 0.2);
      animGroup.add(leaf);
    }
  }
  ivyLeafGeo.dispose();

  // 7. Lush Stylized Blooming Plant (Structure Knob 1)
  const plantNodes = [];
  if (hasBloomingPlant) {
    const bushLeafGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 31 });
    for (const [bi, bx, by, bz, bs, isDark] of [
      [1,  0.00, 0.20,  0.00, 1.15, true],
      [2, -0.22, 0.24,  0.12, 0.92, false],
      [3,  0.24, 0.22, -0.10, 0.95, false],
      [4, -0.14, 0.25, -0.22, 0.88, true],
      [5,  0.16, 0.28,  0.18, 0.84, false]
    ]) {
      const bush = makeMesh(`pot_foliage_cluster_${bi}`, bushLeafGeo, isDark ? matLeafDark : matLeaf);
      bush.position.set(bx * S, L.soilY + by * S, bz * S);
      bush.scale.setScalar(bs);
      bush.rotation.set((rand() - 0.5) * 0.14, bi * 1.1, (rand() - 0.5) * 0.14);
      animGroup.add(bush);
      plantNodes.push(bush);
    }
    bushLeafGeo.dispose();

    // 3 Giant Vinyl-Chibi Stems & Layered Blossoms
    const petalGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.88, scaleY: 0.36, scaleZ: 1.45, seed: 41 });
    const coreGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);
    const stemSpecs = [
      { id: 1, tip: [ 0.02 * S, L.soilY + 0.82 * S,  0.04 * S], mid: [ 0.08 * S, L.soilY + 0.48 * S,  0.06 * S], tilt: [ 0.28,  0.15, -0.10], scale: 1.12 },
      { id: 2, tip: [-0.28 * S, L.soilY + 0.66 * S,  0.14 * S], mid: [-0.16 * S, L.soilY + 0.42 * S,  0.10 * S], tilt: [ 0.42, -0.45,  0.34], scale: 0.92 },
      { id: 3, tip: [ 0.26 * S, L.soilY + 0.62 * S, -0.16 * S], mid: [ 0.16 * S, L.soilY + 0.38 * S, -0.10 * S], tilt: [-0.36,  0.65, -0.28], scale: 0.88 }
    ];

    for (const st of stemSpecs) {
      const stemGeo = makeTaperedTube(
        [[0, L.soilY + 0.04 * S, 0], st.mid, st.tip],
        [0.036 * S, 0.026 * S, 0.020 * S],
        10, 8
      );
      const stemMesh = makeMesh(`pot_flower_stem_${st.id}`, stemGeo, matLeafDark);
      animGroup.add(stemMesh);
      plantNodes.push(stemMesh);
      stemGeo.dispose();

      const headGroup = new THREE.Group();
      headGroup.name = `pot_flower_head_${st.id}`;
      headGroup.position.set(st.tip[0], st.tip[1], st.tip[2]);
      headGroup.rotation.set(st.tilt[0], st.tilt[1], st.tilt[2]);
      animGroup.add(headGroup);

      const core = markNamedPart(makeMesh(`pot_flower_core_${st.id}`, coreGeo, matGlow, false));
      core.scale.set(st.scale, st.scale * 0.72, st.scale);
      headGroup.add(core);
      plantNodes.push(core);

      for (let pIdx = 0; pIdx < 6; pIdx++) {
        const pAng = (pIdx / 6) * Math.PI * 2;
        const petal = makeMesh(`pot_flower_${st.id}_petal_${pIdx + 1}`, petalGeo, matPetal);
        petal.position.set(Math.sin(pAng) * 0.11 * S * st.scale, -0.01 * S, Math.cos(pAng) * 0.11 * S * st.scale);
        petal.rotation.set(0.24, pAng, 0);
        petal.scale.setScalar(st.scale);
        headGroup.add(petal);
        plantNodes.push(petal);
      }
    }
    petalGeo.dispose();
    coreGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('soil_center', animGroup, [0, L.soilY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status', 'pickup']
  });
  addSocket('rim_front', animGroup, [0, L.rimTopY + 0.008 * S, L.rRimOuter * 0.90], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([saucerMesh, potMesh, bandMesh], {
    name: 'col_pot_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasBloomingPlant && plantNodes.length > 0) {
    addAutoCollider(plantNodes, {
      name: 'col_pot_foliage',
      type: 'sphere',
      parentNode: animGroup,
      layer: 'foliage'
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