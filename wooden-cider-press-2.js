// Asset: wooden_cider_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional orchard wooden screw cider press with slatted oak basket, articulated platen/lever, spout, catch bucket & hanging lantern.
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_cider_press',
  name: 'Wooden Cider Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['cider', 'press', 'wooden', 'crafting', 'orchard', 'farm', 'barrel', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the slatted oak basket for apples, pears, or crushed fruit mash',
    slot_1: 'Front spout catch position for a cider bucket, wooden jug, or small keg',
    top_stack: 'Top cross-beam center for small harvest tools or decorative orchard props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_oak',
      options: ['orchard_oak', 'aged_cellar', 'maple_harvest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    slatCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasCatchBucket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressProgress: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Orchard Oak Cider Press',
      values: { colorway: 'orchard_oak', accentColor: '', scale: 1.0, slatCount: 12, hasCatchBucket: true, pressProgress: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Homestead Press',
      values: { colorway: 'maple_harvest', accentColor: '', scale: 0.80, slatCount: 8, hasCatchBucket: false, pressProgress: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cellar Estate Press',
      values: { colorway: 'aged_cellar', accentColor: '', scale: 1.30, slatCount: 16, hasCatchBucket: true, pressProgress: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Harvest Press',
      values: { colorway: 'aged_cellar', accentColor: '#FF9E2C', scale: 1.05, slatCount: 12, hasCatchBucket: true, pressProgress: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone Dry-Run Press',
      values: { colorway: 'maple_harvest', accentColor: '#D9483B', scale: 1.0, slatCount: 10, hasCatchBucket: false, pressProgress: 0.90, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_apple_crate',
    'oak_cider_barrel',
    'orchard_harvest_basket',
    'rustic_fermentation_jug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_oak', 'aged_cellar', 'maple_harvest'], 'orchard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const slatCount = clampInt(options.slatCount, 8, 16, 12);
  const hasCatchBucket = options.hasCatchBucket !== undefined ? Boolean(options.hasCatchBucket) : true;
  const pressProgress = clamp(options.pressProgress, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, slatCount, hasCatchBucket, pressProgress, nightMode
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
    orchard_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', apple: '#C93B4B', cider: '#D9822B', glow: '#FF9E2C' },
    aged_cellar:   { wood: '#754F32', darkWood: '#4B301B', iron: '#2E333B', brass: '#B98A3C', apple: '#9E2A38', cider: '#C46E22', glow: '#FFB347' },
    maple_harvest: { wood: '#B57E48', darkWood: '#7F522B', iron: '#464E59', brass: '#E0B45A', apple: '#E0533C', cider: '#E69A32', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const appleHex = resolveHex(accentColor, pal.apple);

  const S = scaleVal;
  const skidW = 0.095 * S;
  const skidH = 0.074 * S;
  const skidD = 0.74 * S;
  const postX = 0.34 * S;
  const postW = 0.088 * S;
  const postD = 0.094 * S;
  const frameTopY = 1.04 * S;
  const beamW = 0.88 * S;
  const beamH = 0.112 * S;
  const beamD = 0.124 * S;
  const beamCenterY = frameTopY - beamH * 0.36;
  const tableY = 0.38 * S;
  const trayW = 0.56 * S;
  const trayH = 0.068 * S;
  const trayD = 0.56 * S;
  const basketBotY = tableY + 0.048 * S;
  const basketH = 0.38 * S;
  const rBasket = 0.215 * S;
  const rPlaten = rBasket - 0.036 * S;
  const rScrew = 0.022 * S;
  const pressTravel = 0.16 * S;
  const platenRestY = basketBotY + basketH - 0.018 * S;
  const leverHubY = frameTopY + 0.095 * S;
  const bucketZ = 0.46 * S;
  const rBucket = 0.135 * S;
  const bucketH = 0.25 * S;
  const rApple = 0.042 * S;
  const rLantern = 0.056 * S;

  const L = strictLayout({
    S, skidW, skidH, skidD, postX, postW, postD, frameTopY,
    beamW, beamH, beamD, beamCenterY, tableY, trayW, trayH, trayD,
    basketBotY, basketH, rBasket, rPlaten, rScrew, pressTravel,
    platenRestY, leverHubY, bucketZ, rBucket, bucketH, rApple, rLantern,
    slatCount, hasCatchBucket
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWoodMain = makeMat('mat_press_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_press_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matApple = makeMat('mat_press_apple', 'organic_skin', {
    color: appleHex, roughness: 0.26, metalness: 0.03
  });
  const matLeaf = makeMat('mat_press_leaf', 'cloth_accent', {
    color: '#4E8C3A', roughness: 0.68, metalness: 0.02
  });
  const matCider = makeMat('mat_press_cider', 'glass_clear', {
    color: pal.cider, roughness: 0.12, metalness: 0.08
  });
  const matLanternGlow = makeMat('mat_press_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.apple);
    if (matByName.mat_press_wood_main) matByName.mat_press_wood_main.color.set(p.wood);
    if (matByName.mat_press_wood_dark) matByName.mat_press_wood_dark.color.set(p.darkWood);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_apple) matByName.mat_press_apple.color.set(aHex);
    if (matByName.mat_press_cider) matByName.mat_press_cider.color.set(p.cider);
    if (matByName.mat_press_lantern_glow) {
      matByName.mat_press_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_press_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_press_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Timber Base Skids, Stretchers & Portal Frame
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, smoothVal));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.frameTopY - L.skidH + 0.018 * S, L.postD, 0.014 * S, 2, smoothVal));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`press_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx * L.postX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`press_post_${tag}`, postGeo, matWoodMain));
    post.position.set(sx * L.postX, L.skidH - 0.012 * S + (L.frameTopY - L.skidH + 0.018 * S) * 0.5, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const footPad = makeMesh(`press_foot_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      footPad.position.set(sx * L.postX, 0.009 * S, sz * (L.skidD * 0.5 - 0.065 * S));
      animGroup.add(footPad);

      makeStrutBetween(
        `press_knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * L.postX, L.skidH * 0.65, sz * (L.skidD * 0.36)],
        [sx * L.postX, L.tableY * 0.82, sz * (L.postD * 0.32)],
        [0.026 * S, 0.024 * S],
        matWoodDark,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  skidGeo.dispose(); postGeo.dispose(); footPadGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.skidW + 0.024 * S, L.skidH * 0.78, 0.068 * S, 0.010 * S, 2, smoothVal));
  for (const [sIdx, sz] of [[1, 0.22 * S], [2, -0.22 * S]]) {
    const stretch = makeMesh(`press_stretcher_${sIdx}`, stretcherGeo, matWoodDark);
    stretch.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(stretch);
  }
  stretcherGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW + 0.024 * S, 0.066 * S, 0.062 * S, 0.010 * S, 2, smoothVal));
  for (const [aIdx, az] of [[1, 0.21 * S], [2, -0.21 * S]]) {
    const apron = makeMesh(`press_table_apron_${aIdx}`, apronGeo, matWoodDark);
    apron.position.set(0, L.tableY - 0.032 * S, az);
    animGroup.add(apron);
  }
  apronGeo.dispose();

  // Rear structural iron cross-tie for back-3/4 silhouette richness
  makeStrutBetween('press_rear_tie_a', [-L.postX, L.tableY + 0.08 * S, -L.postD * 0.42], [L.postX, L.beamCenterY - 0.06 * S, -L.postD * 0.42], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('press_rear_tie_b', [L.postX, L.tableY + 0.08 * S, -L.postD * 0.42], [-L.postX, L.beamCenterY - 0.06 * S, -L.postD * 0.42], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

  // Heavy top cross-beam + forged iron brackets + wood-burned front crest decal
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, smoothVal));
  const crossBeam = markNamedPart(makeMesh('press_cross_beam', beamGeo, matWoodDark));
  crossBeam.position.set(0, L.beamCenterY, 0);
  animGroup.add(crossBeam);
  beamGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.beamH + 0.022 * S, L.beamD + 0.018 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`press_beam_strap_${tag}`, bracketGeo, matIron);
    strap.position.set(sx * L.postX, L.beamCenterY, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      for (const sy of [-0.032 * S, 0.032 * S]) {
        const bolt = makeMesh(`press_beam_bolt_${tag}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
        bolt.position.set(sx * L.postX, L.beamCenterY + sy, sz * (L.beamD * 0.5 + 0.011 * S));
        animGroup.add(bolt);
      }
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_press_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.54, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4E8C3A';
    ctx2d.beginPath();
    ctx2d.ellipse(56, h * 0.28, 10, 5, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5DFB8';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CIDER PRESS', 82, h * 0.53, w - 98);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('press_beam_plaque', crossBeam, matBrandDecal, [0.34 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Recessed Juice Tray, Amber Cider Pool & Front Pouring Spout
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.042 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('press_juice_tray', trayGeo, matWoodDark));
  trayMesh.position.set(0, L.tableY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const ciderPoolGeo = makeRoundedBox(L.trayW - 0.095 * S, 0.016 * S, L.trayD - 0.095 * S, 0.005 * S, 1, 2.4);
  const ciderPool = makeMesh('press_tray_cider', ciderPoolGeo, matCider, false);
  ciderPool.position.set(0, L.tableY + 0.036 * S, 0);
  animGroup.add(ciderPool);
  ciderPoolGeo.dispose();

  const spoutGeo = makeRecessedPanel(0.11 * S, 0.046 * S, 0.19 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' });
  const spoutMesh = markNamedPart(makeMesh('press_juice_spout', spoutGeo, matWoodDark));
  spoutMesh.position.set(0, L.tableY + 0.024 * S, L.trayD * 0.5 + 0.072 * S);
  spoutMesh.rotation.x = 0.14;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCiderGeo = makeRoundedBox(0.064 * S, 0.012 * S, 0.16 * S, 0.004 * S, 1, 2.2);
  const spoutCider = makeMesh('press_spout_cider', spoutCiderGeo, matCider, false);
  spoutCider.position.set(0, L.tableY + 0.026 * S, L.trayD * 0.5 + 0.072 * S);
  spoutCider.rotation.x = 0.14;
  animGroup.add(spoutCider);
  spoutCiderGeo.dispose();

  const spoutBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122 * S, 0.052 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const spoutBand = makeMesh('press_spout_band', spoutBandGeo, matIron);
  spoutBand.position.set(0, L.tableY + 0.032 * S, L.trayD * 0.5 + 0.015 * S);
  animGroup.add(spoutBand);
  spoutBandGeo.dispose();

  // 3. Slatted Oak Basket (Parametric slatCount) + Forged Iron Hoops + Crushed Apple Mash
  const grateGeo = makeLatheProfile([
    [0, 0],
    [L.rBasket - 0.015 * S, 0],
    [L.rBasket - 0.012 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const grateMesh = makeMesh('press_basket_grate', grateGeo, matWoodDark);
  grateMesh.position.set(0, L.basketBotY - 0.010 * S, 0);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const staveW = Math.min(0.064 * S, (2 * Math.PI * L.rBasket / L.slatCount) * 0.74);
  const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(staveW, L.basketH, 0.026 * S, 0.006 * S, 1, smoothVal));
  for (let i = 0; i < L.slatCount; i++) {
    const ang = (i / L.slatCount) * Math.PI * 2;
    const stave = makeMesh(`press_basket_stave_${i + 1}`, staveGeo, matWoodMain);
    stave.position.set(Math.sin(ang) * L.rBasket, L.basketBotY + L.basketH * 0.5, Math.cos(ang) * L.rBasket);
    stave.rotation.set((rand() - 0.5) * 0.02, ang, (rand() - 0.5) * 0.02);
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rBasket + 0.013 * S, 0.013 * S, 8, 28);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hFrac] of [[1, 0.26], [2, 0.74]]) {
    const hoop = markNamedPart(makeMesh(`press_basket_hoop_${hIdx}`, hoopGeo, matIron));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.basketBotY + L.basketH * hFrac, 0);
    animGroup.add(hoop);

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`press_hoop_lug_${hIdx}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * (L.rBasket + 0.022 * S), L.basketBotY + L.basketH * hFrac, 0);
      animGroup.add(lug);
    }
  }
  hoopGeo.dispose(); lugGeo.dispose();

  // Crushed apple mash inside basket (compresses slightly with pressProgress)
  const mashH = (0.24 - pressProgress * 0.09) * S;
  const mashGeo = makeSmoothBlob(L.rBasket * 0.76, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: mashH / (L.rBasket * 1.4), scaleZ: 1.0, seed: 19
  });
  const mashMesh = markNamedPart(makeMesh('press_apple_mash', mashGeo, matApple));
  mashMesh.position.set(0, L.basketBotY + mashH * 0.52, 0);
  animGroup.add(mashMesh);
  mashGeo.dispose();

  // 4. Brass Guide Nut + Articulated Pressing Platen (`press_platen_pivot`) & Turn Lever (`lever_pivot`)
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.022 * S],
    [0.052 * S, 0.028 * S],
    [0.048 * S, 0.062 * S],
    [0.058 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 16);
  const bushingMesh = markNamedPart(makeMesh('press_brass_bushing', bushingGeo, matBrass));
  bushingMesh.position.set(0, L.beamCenterY + L.beamH * 0.5 - 0.008 * S, 0);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const pressPlatenPivot = markNamedPart(mountPivotAtLocal('press_platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'press_platen',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressProgress
  }));
  const platenOffset = makeOffsetGroup(pressPlatenPivot, 'platen_slide_offset', {
    pos: [0, -pressProgress * L.pressTravel, 0]
  });

  const platenGeo = makeLatheProfile([
    [0, 0],
    [L.rPlaten, 0],
    [L.rPlaten, 0.036 * S],
    [L.rPlaten * 0.94, 0.044 * S],
    [0, 0.044 * S]
  ], 22);
  const platenMesh = markNamedPart(makeMesh('press_platen_disc', platenGeo, matWoodDark));
  platenMesh.position.set(0, -0.022 * S, 0);
  platenOffset.add(platenMesh);
  platenGeo.dispose();

  const spacerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlaten * 1.42, 0.044 * S, 0.066 * S, 0.008 * S, 1, smoothVal));
  const spacerA = makeMesh('press_platen_block_a', spacerGeo, matWoodMain);
  spacerA.position.set(0, 0.038 * S, 0);
  platenOffset.add(spacerA);
  const spacerB = makeMesh('press_platen_block_b', spacerGeo, matWoodDark);
  spacerB.position.set(0, 0.078 * S, 0);
  spacerB.rotation.y = Math.PI * 0.5;
  platenOffset.add(spacerB);
  spacerGeo.dispose();

  const thrustCollarGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.022 * S],
    [0.040 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  const thrustCollar = makeMesh('press_thrust_collar', thrustCollarGeo, matIron);
  thrustCollar.position.set(0, 0.095 * S, 0);
  platenOffset.add(thrustCollar);
  thrustCollarGeo.dispose();

  // Threaded iron screw rod running from thrust collar up through beam & lever hub
  const screwH = (L.leverHubY - L.platenRestY) + L.pressTravel + 0.14 * S;
  const screwPts = [[0, 0.10 * S], [L.rScrew, 0.10 * S]];
  const threadRings = 16;
  for (let ti = 0; ti < threadRings; ti++) {
    const y0 = 0.12 * S + (ti / threadRings) * (screwH - 0.14 * S);
    const yMid = y0 + ((screwH - 0.14 * S) / threadRings) * 0.5;
    screwPts.push([L.rScrew * 1.24, y0], [L.rScrew * 0.92, yMid]);
  }
  screwPts.push([L.rScrew, 0.10 * S + screwH], [0, 0.10 * S + screwH]);
  const screwGeo = makeLatheProfile(screwPts, 14);
  const screwMesh = markNamedPart(makeMesh('press_screw_rod', screwGeo, matIron));
  platenOffset.add(screwMesh);
  screwGeo.dispose();

  // Stationary-nut top rotating T-bar lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverHubY, 0], {
    role: 'turn_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressProgress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
    rot: [0, pressProgress * Math.PI * 1.65, 0]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.056 * S, -0.048 * S],
    [0.064 * S, -0.020 * S],
    [0.064 * S, 0.032 * S],
    [0.048 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 16);
  const leverHub = markNamedPart(makeMesh('press_lever_hub', hubGeo, matIron));
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const armGeo = makeLatheProfile([
    [0, 0.035 * S],
    [0.022 * S, 0.035 * S],
    [0.019 * S, 0.18 * S],
    [0.026 * S, 0.30 * S],
    [0.022 * S, 0.34 * S],
    [0, 0.34 * S]
  ], 12);
  const capGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`press_lever_arm_${tag}`, armGeo, matWoodMain);
    arm.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    leverOffset.add(arm);

    const cap = makeMesh(`press_lever_cap_${tag}`, capGeo, matBrass);
    cap.position.set(sx * 0.345 * S, 0, 0);
    leverOffset.add(cap);
  }
  armGeo.dispose(); capGeo.dispose();

  // 5. Asymmetric Side Brass Orchard Lantern (-X) & Rear Mallet (+X back)
  const bracketCurve = [
    [-L.postX - L.postW * 0.36, L.frameTopY - 0.16 * S, 0],
    [-L.postX - 0.12 * S, L.frameTopY - 0.08 * S, 0.01 * S],
    [-L.postX - 0.19 * S, L.frameTopY - 0.11 * S, 0.015 * S]
  ];
  const lanternBracketGeo = makeTaperedTube(bracketCurve, [0.014 * S, 0.011 * S, 0.009 * S], 12, 8);
  const lanternBracket = makeMesh('press_lantern_bracket', lanternBracketGeo, matIron);
  animGroup.add(lanternBracket);
  lanternBracketGeo.dispose();

  const lanternX = -L.postX - 0.19 * S;
  const lanternTopY = L.frameTopY - 0.115 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.15, 0],
    [L.rLantern * 0.82, 0.036 * S],
    [0.018 * S, 0.056 * S],
    [0, 0.062 * S]
  ], 14);
  const lanternCap = makeMesh('press_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.064 * S, 0.015 * S);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.95, 0],
    [L.rLantern * 1.08, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const lanternBase = makeMesh('press_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.175 * S, 0.015 * S);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlowGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.72, 0],
    [L.rLantern * 0.84, 0.048 * S],
    [L.rLantern * 0.72, 0.095 * S],
    [0, 0.095 * S]
  ], 14);
  const lanternGlow = markNamedPart(makeMesh('press_lantern_core', lanternGlowGeo, matLanternGlow, false));
  lanternGlow.position.set(lanternX, lanternTopY - 0.156 * S, 0.015 * S);
  animGroup.add(lanternGlow);
  lanternGlowGeo.dispose();

  // Rear hanging wooden masher mallet on +X post back
  const malletHandleGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.28 * S], [0.012 * S, 0.30 * S], [0, 0.30 * S]
  ], 10);
  const malletHandle = makeMesh('press_mallet_handle', malletHandleGeo, matWoodMain);
  malletHandle.position.set(L.postX, L.tableY + 0.18 * S, -L.postD * 0.5 - 0.024 * S);
  animGroup.add(malletHandle);
  malletHandleGeo.dispose();

  const malletHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, smoothVal));
  const malletHead = makeMesh('press_mallet_head', malletHeadGeo, matWoodDark);
  malletHead.position.set(L.postX, L.tableY + 0.18 * S, -L.postD * 0.5 - 0.024 * S);
  animGroup.add(malletHead);
  malletHeadGeo.dispose();

  // 6. Optional Front Catch Bucket, Pouring Cider Stream & Side Orchard Apples
  if (L.hasCatchBucket) {
    const bucketWallGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket, L.bucketH],
      [L.rBucket - 0.016 * S, L.bucketH],
      [L.rBucket * 0.84 - 0.016 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 20);
    const bucketMesh = markNamedPart(makeMesh('press_catch_bucket', bucketWallGeo, matWoodMain));
    bucketMesh.position.set(0, 0, L.bucketZ);
    animGroup.add(bucketMesh);
    bucketWallGeo.dispose();

    for (const [bhIdx, bhFrac, bhR] of [[1, 0.25, L.rBucket * 0.89], [2, 0.78, L.rBucket * 0.975]]) {
      const bHoopGeo = new THREE.TorusGeometry(bhR + 0.005 * S, 0.008 * S, 8, 22);
      const bHoop = makeMesh(`press_bucket_hoop_${bhIdx}`, bHoopGeo, matIron);
      bHoop.rotation.x = Math.PI * 0.5;
      bHoop.position.set(0, L.bucketH * bhFrac, L.bucketZ);
      animGroup.add(bHoop);
      bHoopGeo.dispose();
    }

    const bucketFillH = L.bucketH * (0.48 + pressProgress * 0.34);
    const bucketLiquidGeo = makeLatheProfile([
      [0, 0.026 * S],
      [L.rBucket * 0.86, 0.026 * S],
      [L.rBucket * 0.90, bucketFillH],
      [0, bucketFillH]
    ], 18);
    const bucketLiquid = makeMesh('press_bucket_cider', bucketLiquidGeo, matCider, false);
    bucketLiquid.position.set(0, 0, L.bucketZ);
    animGroup.add(bucketLiquid);
    bucketLiquidGeo.dispose();

    const bailGeo = makeTaperedTube([
      [-L.rBucket, L.bucketH * 0.86, L.bucketZ],
      [-L.rBucket * 1.05, L.bucketH * 0.45, L.bucketZ + L.rBucket * 0.92],
      [0, L.bucketH * 0.28, L.bucketZ + L.rBucket * 1.18],
      [L.rBucket * 1.05, L.bucketH * 0.45, L.bucketZ + L.rBucket * 0.92],
      [L.rBucket, L.bucketH * 0.86, L.bucketZ]
    ], 0.006 * S, 16, 6);
    const bailMesh = makeMesh('press_bucket_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // Flowing amber cider stream from spout tip into bucket
    const streamGeo = makeTaperedTube([
      [0, L.tableY + 0.012 * S, L.trayD * 0.5 + 0.145 * S],
      [0, L.tableY * 0.72, L.bucketZ - 0.015 * S],
      [0, bucketFillH - 0.012 * S, L.bucketZ - 0.005 * S]
    ], [0.011 * S, 0.009 * S, 0.013 * S], 12, 8);
    const streamMesh = makeMesh('press_cider_stream', streamGeo, matCider, false);
    animGroup.add(streamMesh);
    streamGeo.dispose();

    // Cluster of 3 orchard apples resting on right floor skid front
    const appleGeo = makeSmoothBlob(L.rApple, {
      wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 31
    });
    const stemGeo = new THREE.CylinderGeometry(0.003 * S, 0.004 * S, 0.022 * S, 6);
    const leafGeo = makeRoundedBox(0.024 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const appleCoords = [
      [L.postX + 0.10 * S, L.rApple * 0.86, 0.26 * S],
      [L.postX + 0.18 * S, L.rApple * 0.86, 0.22 * S],
      [L.postX + 0.14 * S, L.rApple * 0.86, 0.34 * S]
    ];
    for (const [aIdx, [ax, ay, az]] of appleCoords.entries()) {
      const apple = makeMesh(`press_orchard_apple_${aIdx + 1}`, appleGeo, matApple);
      apple.position.set(ax, ay, az);
      apple.rotation.set(0.1 * aIdx, 0.8 * aIdx, -0.08 * aIdx);
      animGroup.add(apple);

      const stem = makeMesh(`press_apple_stem_${aIdx + 1}`, stemGeo, matWoodDark);
      stem.position.set(ax, ay + L.rApple * 0.92, az);
      animGroup.add(stem);

      const leaf = makeMesh(`press_apple_leaf_${aIdx + 1}`, leafGeo, matLeaf);
      leaf.position.set(ax + 0.012 * S, ay + L.rApple * 0.96, az);
      leaf.rotation.z = 0.35;
      animGroup.add(leaf);
    }
    appleGeo.dispose(); stemGeo.dispose(); leafGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basketBotY + L.basketH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0, L.bucketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.postX * 0.55, L.beamCenterY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_cider_press_frame',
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