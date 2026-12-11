// Asset: round_glass_bauble | Pack: holiday | OpenPoly3D V1.0 Recipe
// Stylized blown-glass holiday bauble with gilded crown, meridian ribs, snow-bed fairy core, optional silk bow & turned stand.

export const meta = {
  id: 'round_glass_bauble',
  name: 'Round Glass Bauble',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hangable_ornament', 'night_glow', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'ornament', 'bauble', 'glass', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hang_loop: 'Top brass hanging eyelet for tree branches, hooks, or festive garlands',
    interior_socket: 'Center inside the glass globe for miniature dioramas or glowing cores',
    top_stack: 'Crown finial rim for clip-on toppers or festive ribbon tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gold',
      options: ['crimson_gold', 'frost_sapphire', 'emerald_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.20,
      step: 0.01
    },
    hasRibbonBow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStand: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Gold Showcase Bauble',
      values: { colorway: 'crimson_gold', accentColor: '', globeRadius: 0.14, hasRibbonBow: true, hasStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sapphire Hanging Bauble',
      values: { colorway: 'frost_sapphire', accentColor: '', globeRadius: 0.10, hasRibbonBow: false, hasStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Emerald Pine Bauble',
      values: { colorway: 'emerald_pine', accentColor: '', globeRadius: 0.20, hasRibbonBow: true, hasStand: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Frost Lantern Bauble',
      values: { colorway: 'frost_sapphire', accentColor: '#00E5FF', globeRadius: 0.15, hasRibbonBow: true, hasStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Ribbon Ornament',
      values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', globeRadius: 0.17, hasRibbonBow: true, hasStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_pine_wreath',
    'festive_gift_box',
    'brass_holiday_bell',
    'star_tree_topper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gold', 'frost_sapphire', 'emerald_pine'], 'crimson_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.10, 0.20, 0.14);
  const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
  const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasRibbonBow, hasStand, nightMode, scale: scaleVal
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
    crimson_gold:   { glass: '#D94B5C', brass: '#D9A74A', bronze: '#8C6239', ribbon: '#C93B4B', wood: '#6E4726', glow: '#FFAE38' },
    frost_sapphire: { glass: '#7CC6F2', brass: '#C8D4E3', bronze: '#5A6B82', ribbon: '#2F6FD6', wood: '#5A4A3E', glow: '#00E5FF' },
    emerald_pine:   { glass: '#4DA674', brass: '#D4A24C', bronze: '#735834', ribbon: '#2E6F40', wood: '#7A5230', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const standH = hasStand ? 0.048 * S : 0;
  const rStandBase = rGlobe * 0.74;
  const rStandTop = rGlobe * 0.44;
  const rCradle = rGlobe * 0.38;
  const botCapH = 0.022 * S;
  const globeY = hasStand ? (standH + rGlobe * 0.93) : (rGlobe + botCapH * 0.55);
  const rNeck = rGlobe * 0.28;
  const crownBaseY = globeY + rGlobe * 0.90;
  const crownH = 0.046 * S;
  const rCrown = rGlobe * 0.32;
  const finialTopY = crownBaseY + crownH + 0.018 * S;
  const rLoop = 0.024 * S;
  const rLoopTube = 0.0055 * S;
  const loopTopY = finialTopY + rLoop * 1.85;
  const rMedallion = rGlobe * 0.25;
  const rCore = rGlobe * 0.22;

  const L = strictLayout({
    S, rGlobe, standH, rStandBase, rStandTop, rCradle, botCapH, globeY,
    rNeck, crownBaseY, crownH, rCrown, finialTopY, rLoop, rLoopTube, loopTopY,
    rMedallion, rCore, hasRibbonBow, hasStand
  });

  const matGlass = makeMat('mat_bauble_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.46,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const matBrass = makeMat('mat_bauble_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_bauble_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matRibbon = makeMat('mat_bauble_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_bauble_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matSnow = makeMat('mat_bauble_snow', 'stone_mineral', {
    color: '#EEF5FB',
    roughness: 0.88,
    metalness: 0.02
  });
  const matCore = makeMat('mat_bauble_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bauble_glass) matByName.mat_bauble_glass.color.set(p.glass);
    if (matByName.mat_bauble_brass) matByName.mat_bauble_brass.color.set(p.brass);
    if (matByName.mat_bauble_bronze) matByName.mat_bauble_bronze.color.set(p.bronze);
    if (matByName.mat_bauble_ribbon) matByName.mat_bauble_ribbon.color.set(p.ribbon);
    if (matByName.mat_bauble_wood) matByName.mat_bauble_wood.color.set(p.wood);
    if (matByName.mat_bauble_core) {
      matByName.mat_bauble_core.color.set(gHex);
      setDayEmissive(matByName.mat_bauble_core, gHex, 0.22);
      setNightEmissive(matByName.mat_bauble_core, gHex, 1.45);
    }
  });

  // 1. Primary Blown-Glass Globe (closed watertight lathe with integral neck)
  const globePts = [[0, -L.rGlobe]];
  const globeSteps = lodSeg(18, 12);
  for (let i = 1; i <= globeSteps; i++) {
    const phi = Math.PI - (i / globeSteps) * (Math.PI * 0.89);
    globePts.push([Math.sin(phi) * L.rGlobe, Math.cos(phi) * L.rGlobe]);
  }
  globePts.push([L.rNeck * 0.94, L.rGlobe * 0.94]);
  globePts.push([L.rNeck * 0.96, L.rGlobe * 1.05]);
  globePts.push([0, L.rGlobe * 1.05]);
  const globeGeo = makeLatheProfile(globePts, lodSeg(28, 16));
  const globeMesh = markNamedPart(makeMesh('bauble_glass_globe', globeGeo, matGlass, false));
  globeMesh.position.set(0, L.globeY, 0);
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 2. Interior Frosted Snow Bed + Central Chandelier Stem + Glowing Star Core
  const snowR = L.rGlobe * 0.72;
  const snowPts = [
    [0, -L.rGlobe * 0.92],
    [snowR * 0.55, -L.rGlobe * 0.80],
    [snowR * 0.94, -L.rGlobe * 0.54],
    [snowR * 0.88, -L.rGlobe * 0.44],
    [snowR * 0.42, -L.rGlobe * 0.38],
    [0, -L.rGlobe * 0.36]
  ];
  const snowGeo = makeLatheProfile(snowPts, lodSeg(18, 12));
  const snowMesh = markNamedPart(makeMesh('bauble_inner_snow_bed', snowGeo, matSnow, false));
  snowMesh.position.set(0, L.globeY, 0);
  animGroup.add(snowMesh);
  snowGeo.dispose();

  const stemGeo = makeTaperedTube(
    [[0, L.crownBaseY + L.crownH * 0.45, 0], [0, L.globeY, 0], [0, L.globeY - L.rGlobe * 0.82, 0]],
    [0.0045 * S, 0.0038 * S, 0.0055 * S],
    lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' }
  );
  const stemMesh = markNamedPart(makeMesh('bauble_inner_stem', stemGeo, matBrass, false));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreStar = markNamedPart(makeMesh('bauble_core_star', coreStarGeo, matCore, false));
  coreStar.scale.set(0.88, 1.22, 0.88);
  corePivot.add(coreStar);
  coreStarGeo.dispose();

  const fairyBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.013 * S, 0)));
  const fairyOrbitR = L.rGlobe * 0.44;
  for (let i = 0; i < 4; i++) {
    const az = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const dy = (i % 2 === 0 ? 0.14 : -0.10) * L.rGlobe;
    const pStart = [0, L.globeY + dy * 0.4, 0];
    const pEnd = [Math.cos(az) * fairyOrbitR, L.globeY + dy, Math.sin(az) * fairyOrbitR];
    makeStrutBetween(`bauble_fairy_arm_${i + 1}`, pStart, pEnd, [0.0028 * S, 0.0022 * S], matBrass, {
      embed: 0.004 * S, radialSeg: 6, shadow: false, parent: animGroup
    });
    const bead = makeMesh(`bauble_fairy_bead_${i + 1}`, fairyBeadGeo, matCore, false);
    bead.position.set(pEnd[0], pEnd[1], pEnd[2]);
    animGroup.add(bead);
  }
  fairyBeadGeo.dispose();

  // 3. Ornate Gilded Crown Collar, Scalloped Petal Rim, Finial & Hanging Loop
  const collarPts = [
    [0, 0],
    [L.rCrown * 1.06, 0],
    [L.rCrown * 1.08, L.crownH * 0.22],
    [L.rCrown * 0.92, L.crownH * 0.52],
    [L.rCrown * 0.98, L.crownH * 0.78],
    [L.rCrown * 0.84, L.crownH],
    [0, L.crownH]
  ];
  const collarGeo = makeLatheProfile(collarPts, lodSeg(20, 12));
  const collarMesh = markNamedPart(makeMesh('bauble_crown_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.crownBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const scallopPts = makeCogPoints(12, L.rCrown * 1.24, L.rCrown * 0.92, 0.56);
  const scallopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scallopPts, 0.011 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const scallopMesh = markNamedPart(makeMesh('bauble_crown_scallop_ring', scallopGeo, matBronze));
  scallopMesh.position.set(0, L.crownBaseY + 0.004 * S, 0);
  animGroup.add(scallopMesh);
  scallopGeo.dispose();

  const finialPts = [
    [0, 0],
    [L.rCrown * 0.62, 0],
    [L.rCrown * 0.54, 0.010 * S],
    [L.rCrown * 0.34, 0.018 * S],
    [0, 0.022 * S]
  ];
  const finialGeo = makeLatheProfile(finialPts, lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('bauble_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.crownBaseY + L.crownH - 0.003 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(L.rLoop, L.rLoopTube, 8, lodSeg(18, 12));
  const loopMesh = markNamedPart(makeMesh('bauble_hang_eyelet', loopGeo, matBrass));
  loopMesh.position.set(0, L.finialTopY + L.rLoop * 0.72, 0);
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // 4. South-Pole Finial Cap, Equatorial Filigree Band, Meridian Ribs & Studs
  const botCapPts = [
    [0, -L.botCapH],
    [L.rNeck * 0.32, -L.botCapH * 0.78],
    [L.rNeck * 0.78, -L.botCapH * 0.25],
    [L.rNeck * 0.88, 0.004 * S],
    [0, 0.008 * S]
  ];
  const botCapGeo = makeLatheProfile(botCapPts, lodSeg(16, 10));
  const botCapMesh = markNamedPart(makeMesh('bauble_bottom_cap', botCapGeo, matBrass));
  botCapMesh.position.set(0, L.globeY - L.rGlobe + 0.002 * S, 0);
  animGroup.add(botCapMesh);
  botCapGeo.dispose();

  const eqPts = [];
  const eqSteps = lodSeg(24, 14);
  const rEq = L.rGlobe + 0.0035 * S;
  for (let i = 0; i < eqSteps; i++) {
    const a = (i / eqSteps) * Math.PI * 2;
    eqPts.push([Math.cos(a) * rEq, L.globeY, Math.sin(a) * rEq]);
  }
  const eqGeo = makeTaperedTube(eqPts, 0.0068 * S, eqSteps, 8, { profile: 'd_trim', closed: true });
  const eqMesh = markNamedPart(makeMesh('bauble_equator_band', eqGeo, matBrass));
  animGroup.add(eqMesh);
  eqGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const rArc = L.rGlobe + 0.004 * S;
  for (let i = 0; i < 4; i++) {
    const az = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ribPts = [];
    for (let k = 0; k <= 12; k++) {
      const phi = 0.20 + (k / 12) * (Math.PI - 0.34);
      ribPts.push([
        Math.sin(phi) * Math.cos(az) * rArc,
        L.globeY + Math.cos(phi) * rArc,
        Math.sin(phi) * Math.sin(az) * rArc
      ]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0048 * S, lodSeg(14, 10), 6, { profile: 'round' });
    const ribMesh = makeMesh(`bauble_meridian_rib_${i + 1}`, ribGeo, matBronze);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const stud = makeMesh(`bauble_equator_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(az) * (rEq + 0.003 * S), L.globeY, Math.sin(az) * (rEq + 0.003 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 5. Front & Back Equator Medallions + 256px Circular Snowflake Crest Decal
  const medH = 0.015 * S;
  const medPts = [
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, medH * 0.62],
    [L.rMedallion * 0.84, medH],
    [0, medH]
  ];
  const medGeo = makeLatheProfile(medPts, lodSeg(18, 12));
  const frontMed = markNamedPart(makeMesh('bauble_front_medallion', medGeo, matBrass));
  frontMed.rotation.x = Math.PI * 0.5;
  frontMed.position.set(0, L.globeY, L.rGlobe - 0.003 * S);
  animGroup.add(frontMed);

  const backMed = markNamedPart(makeMesh('bauble_back_medallion', medGeo, matBronze));
  backMed.rotation.x = -Math.PI * 0.5;
  backMed.position.set(0, L.globeY, -(L.rGlobe - 0.003 * S));
  animGroup.add(backMed);
  medGeo.dispose();

  const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rMedallion * 0.42, 0)));
  const backGem = makeMesh('bauble_back_gem', backGemGeo, matCore, false);
  backGem.position.set(0, L.globeY, -(L.rGlobe + medH * 0.85));
  animGroup.add(backGem);
  backGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bauble_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B1E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rOuter = i % 2 === 0 ? w * 0.32 : w * 0.22;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });

  const decalDiam = L.rMedallion * 1.48;
  mountSurfaceDecal('bauble_front_crest_decal', frontMed, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Sculpted Silk Ribbon Bow & Asymmetric Draped Tails
  if (L.hasRibbonBow) {
    const bowY = L.crownBaseY + L.crownH * 0.32;
    const bowZ = L.rCrown * 1.02;
    const knotGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.009 * S, 2, 2.3);
    const knotMesh = markNamedPart(makeMesh('bauble_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, bowY, bowZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const pinMesh = makeMesh('bauble_bow_pin', pinGeo, matBrass);
    pinMesh.position.set(0, bowY, bowZ + 0.011 * S);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    for (const side of [-1, 1]) {
      const tag = side > 0 ? 'l' : 'r';
      const loopPts = [
        [side * 0.008 * S, bowY, bowZ],
        [side * 0.048 * S, bowY + 0.026 * S, bowZ + 0.012 * S],
        [side * 0.072 * S, bowY + 0.004 * S, bowZ - 0.004 * S],
        [side * 0.046 * S, bowY - 0.018 * S, bowZ + 0.006 * S],
        [side * 0.008 * S, bowY - 0.004 * S, bowZ]
      ];
      const bowLoopGeo = makeTaperedTube(loopPts, 0.0095 * S, lodSeg(14, 10), 8, {
        profile: 'ribbon', aspect: 1.55, closed: true, normalHint: [0, 0, 1]
      });
      const bowLoop = markNamedPart(makeMesh(`bauble_bow_loop_${tag}`, bowLoopGeo, matRibbon));
      animGroup.add(bowLoop);
      bowLoopGeo.dispose();

      const tailLenScale = side > 0 ? 1.0 : 0.84;
      const tailPts = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const phi = 0.28 + u * 0.62 * tailLenScale;
        const az = Math.PI * 0.5 - side * (0.28 + u * 0.34);
        const rTail = L.rGlobe + 0.013 * S;
        tailPts.push([
          Math.sin(phi) * Math.cos(az) * rTail,
          L.globeY + Math.cos(phi) * rTail,
          Math.sin(phi) * Math.sin(az) * rTail
        ]);
      }
      const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.009 * S, 0.010 * S], lodSeg(10, 6), 6, {
        profile: 'ribbon', aspect: 1.85, normalHint: [0, 0, 1]
      });
      const tailMesh = makeMesh(`bauble_bow_tail_${tag}`, tailGeo, matRibbon);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }
  }

  // 7. Optional Turned Wood & Brass Display Stand with Cradle Claws
  if (L.hasStand) {
    const basePts = [
      [0, 0],
      [L.rStandBase, 0],
      [L.rStandBase, L.standH * 0.24],
      [L.rStandBase * 0.84, L.standH * 0.44],
      [L.rStandTop * 1.12, L.standH * 0.72],
      [L.rStandTop, L.standH],
      [0, L.standH]
    ];
    const standGeo = makeLatheProfile(basePts, lodSeg(24, 14));
    const standMesh = markNamedPart(makeMesh('bauble_stand_base', standGeo, matWood));
    animGroup.add(standMesh);
    standGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(L.rStandBase * 0.85, 0.0055 * S, 8, lodSeg(20, 12));
    const trimRing = makeMesh('bauble_stand_trim_ring', trimRingGeo, matBrass);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(0, L.standH * 0.42, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const cradlePts = [
      [0, L.standH - 0.004 * S],
      [L.rCradle * 0.86, L.standH - 0.004 * S],
      [L.rCradle, L.standH + 0.016 * S],
      [L.rCradle * 0.82, L.standH + 0.016 * S],
      [L.rCradle * 0.56, L.standH + 0.004 * S],
      [0, L.standH + 0.004 * S]
    ];
    const cradleGeo = makeLatheProfile(cradlePts, lodSeg(20, 12));
    const cradleMesh = markNamedPart(makeMesh('bauble_stand_cradle', cradleGeo, matBrass));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const az = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
      const clawPts = [
        [Math.cos(az) * L.rCradle * 0.90, L.standH + 0.010 * S, Math.sin(az) * L.rCradle * 0.90],
        [Math.cos(az) * L.rGlobe * 0.52, L.globeY - L.rGlobe * 0.84, Math.sin(az) * L.rGlobe * 0.52],
        [Math.cos(az) * L.rGlobe * 0.64, L.globeY - L.rGlobe * 0.75, Math.sin(az) * L.rGlobe * 0.64]
      ];
      const clawGeo = makeTaperedTube(clawPts, [0.0055 * S, 0.0042 * S, 0.0030 * S], 8, 6, { profile: 'round' });
      const clawMesh = makeMesh(`bauble_stand_claw_${i + 1}`, clawGeo, matBrass);
      animGroup.add(clawMesh);
      clawGeo.dispose();
    }
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('hang_loop', animGroup, [0, L.loopTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, L.globeY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bauble_body',
    type: L.hasStand ? 'box' : 'sphere',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}