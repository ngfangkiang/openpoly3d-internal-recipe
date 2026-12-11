// Asset: arena_pouch_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized arena leather pouch rack with stone plinth, recessed lower tray, hanging drawstring pouches, and optional side lantern & pennant.

export const meta = {
  id: 'arena_pouch_stand',
  name: 'Arena Pouch Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'supply_rack', 'customizable_colorway'],
  sceneTags: ['arena', 'pouch', 'stand', 'rack', 'dungeon', 'gladiator', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hanging hook position on the upper crossbar for pouches or small gear',
    slot_2: 'Center hanging hook position on the upper crossbar for pouches or small gear',
    slot_3: 'Right hanging hook position on the upper crossbar for pouches or small gear',
    interior_socket: 'Inside lower wooden catch tray for extra pouches, chalk, or arena tokens',
    top_stack: 'Top center of upper crossbar for trophies, lanterns, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pit',
      options: ['crimson_pit', 'cobalt_champion', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    pouchCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasSideLantern: {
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
      label: 'Crimson Pit Stand',
      values: { colorway: 'crimson_pit', accentColor: '', standWidth: 1.20, pouchCount: 3, hasSideLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Rack',
      values: { colorway: 'emerald_ranger', accentColor: '', standWidth: 0.95, pouchCount: 2, hasSideLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Rack',
      values: { colorway: 'cobalt_champion', accentColor: '', standWidth: 1.55, pouchCount: 5, hasSideLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon',
      values: { colorway: 'crimson_pit', accentColor: '#00E5FF', standWidth: 1.25, pouchCount: 4, hasSideLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bannerless Rack',
      values: { colorway: 'cobalt_champion', accentColor: '#FF9E2C', standWidth: 1.40, pouchCount: 4, hasSideLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_chalk_bowl',
    'arena_brazier_stand',
    'gold_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pit', 'cobalt_champion', 'emerald_ranger'], 'crimson_pit');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.95, 1.55, 1.20);
  const pouchCount = clampInt(options.pouchCount, 2, 5, 3);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, pouchCount, hasSideLantern, nightMode, scale: scaleVal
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
    crimson_pit: {
      wood: '#946239',
      darkWood: '#6B4324',
      stone: '#8B877E',
      leather: '#734527',
      cloth: '#C93B4B',
      iron: '#3A414A',
      brass: '#D4A24C',
      core: '#FF9E2C'
    },
    cobalt_champion: {
      wood: '#885D3B',
      darkWood: '#5D3C22',
      stone: '#7A828E',
      leather: '#5E3B25',
      cloth: '#2F6FD6',
      iron: '#363E49',
      brass: '#E2B454',
      core: '#00E5FF'
    },
    emerald_ranger: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      stone: '#838982',
      leather: '#6A4024',
      cloth: '#3B8C5A',
      iron: '#3D444C',
      brass: '#CCA04E',
      core: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pit;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const standW = standWidth * S;
  const standH = 1.62 * S;
  const standD = 0.54 * S;
  const plinthW = standW + 0.16 * S;
  const plinthH = 0.085 * S;
  const plinthD = standD + 0.10 * S;
  const plinthTopW = plinthW - 0.07 * S;
  const plinthTopH = 0.048 * S;
  const plinthTopD = plinthD - 0.07 * S;
  const plinthTopY = plinthH + plinthTopH;
  const postW = 0.088 * S;
  const postD = 0.098 * S;
  const postX = standW * 0.5 - 0.068 * S;
  const postH = standH - plinthTopY - 0.085 * S;
  const barW = standW + 0.22 * S;
  const barH = 0.092 * S;
  const barD = 0.108 * S;
  const barY = plinthTopY + postH - 0.015 * S;
  const trayW = (postX - postW * 0.5) * 2 + 0.024 * S;
  const trayH = 0.175 * S;
  const trayD = 0.34 * S;
  const trayY = plinthTopY + 0.30 * S;
  const innerSpan = Math.max(0.45 * S, (postX - postW * 0.5) * 2 - 0.12 * S);
  const pouchStep = innerSpan / pouchCount;
  const rPouch = Math.min(0.084 * S, pouchStep * 0.42);
  const pouchH = rPouch * 2.55;

  const L = strictLayout({
    S, standW, standH, standD,
    plinthW, plinthH, plinthD, plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    postW, postD, postX, postH,
    barW, barH, barD, barY,
    trayW, trayH, trayD, trayY,
    innerSpan, pouchStep, rPouch, pouchH
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A9DFF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pit;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_core, cHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, cHex, 1.65);
    }
  });

  // 1. Primary Structure: Stepped Stone Plinth + Corner Iron Feet
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.96));
  const plinthBase = markNamedPart(makeMesh('stand_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.014 * S, 2, smooth, 0.97));
  const plinthTop = markNamedPart(makeMesh('stand_plinth_cap', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const footBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH * 0.85, 0.085 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fb = makeMesh(`plinth_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footBracketGeo, matIron);
      fb.position.set(
        sx * (L.plinthW * 0.5 - 0.026 * S),
        L.plinthH * 0.44,
        sz * (L.plinthD * 0.5 - 0.026 * S)
      );
      animGroup.add(fb);
    }
  }
  footBracketGeo.dispose();

  // 2. Twin Timber Posts, Base Collars, Crossbar, Finials & Rear X-Braces
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postD, 0.015 * S, 2, smooth, 0.94));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.068 * S, L.postD + 0.036 * S, 0.012 * S, 1, 2.8));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.044 * S, L.postD + 0.024 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.plinthTopY + L.postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`post_base_collar_${tag}`, collarGeo, matIron);
    baseCollar.position.set(sx * L.postX, L.plinthTopY + 0.028 * S, 0);
    animGroup.add(baseCollar);

    const topCap = makeMesh(`post_top_cap_${tag}`, postCapGeo, matIron);
    topCap.position.set(sx * L.postX, L.barY + L.barH * 0.5 + 0.012 * S, 0);
    animGroup.add(topCap);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`post_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.postX, L.plinthTopY + 0.032 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(rv);

      const rvTop = makeMesh(`bar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvTop.position.set(sx * L.postX, L.barY, sz * (L.barD * 0.5 + 0.008 * S));
      animGroup.add(rvTop);
    }
  }
  postGeo.dispose();
  collarGeo.dispose();
  postCapGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.018 * S, 2, smooth));
  const topBar = markNamedPart(makeMesh('stand_top_crossbar', barGeo, matDarkWood));
  topBar.position.set(0, L.barY, 0);
  animGroup.add(topBar);
  barGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.052 * S, 0.022 * S],
    [0.036 * S, 0.048 * S],
    [0.046 * S, 0.068 * S],
    [0.022 * S, 0.095 * S],
    [0, 0.112 * S]
  ], lodSeg(12, 8)));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`bar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.barW * 0.5 - 0.012 * S), L.barY, 0);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Rear diagonal X-braces offset cleanly in Z so they never coplanar-clip
  const braceA = makeStrutBetween(
    'rear_brace_a',
    [-L.postX, L.trayY + 0.05 * S, -L.postD * 0.25],
    [L.postX, L.barY - 0.08 * S, -L.postD * 0.25],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  const braceB = makeStrutBetween(
    'rear_brace_b',
    [L.postX, L.trayY + 0.05 * S, -L.postD * 0.52],
    [-L.postX, L.barY - 0.08 * S, -L.postD * 0.52],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(braceA);
  markNamedPart(braceB);

  const braceHub = makeMesh('rear_brace_hub', rivetGeo, matBrass);
  braceHub.scale.set(1.6, 1.6, 1.6);
  braceHub.position.set(0, (L.trayY + 0.05 * S + L.barY - 0.08 * S) * 0.5, -L.postD * 0.39);
  animGroup.add(braceHub);
  rivetGeo.dispose();

  // 3. Lower Recessed Supply Tray + Supporting Corbel Beams + Arena Emblem Decal
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.036 * S, L.trayH * 0.62, 0.012 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('stand_lower_tray', trayGeo, matDarkWood));
  trayMesh.position.set(0, L.trayY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.02 * S, 0.046 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const beam = makeMesh(`tray_support_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matIron);
    beam.position.set(0, L.trayY - L.trayH * 0.5 - 0.020 * S, sz * (L.trayD * 0.5 - 0.055 * S));
    animGroup.add(beam);
  }
  beamGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C5B2B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C56D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA GEAR', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('tray_front_plaque', trayMesh, matPlaqueDecal, [Math.min(0.42 * S, L.trayW * 0.55), L.trayH * 0.62], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sculpted Hanging Drawstring Pouches along Crossbar
  const buildPouchGeo = (rVal, hVal) => makeLatheProfile([
    [0, 0],
    [rVal * 0.66, 0.01 * hVal],
    [rVal * 0.96, 0.18 * hVal],
    [rVal * 1.04, 0.42 * hVal],
    [rVal * 0.88, 0.66 * hVal],
    [rVal * 0.42, 0.80 * hVal],
    [rVal * 0.58, 0.94 * hVal],
    [rVal * 0.48, 1.00 * hVal],
    [0, 0.92 * hVal]
  ], lodSeg(14, 10));

  const heroPouchGeo = buildPouchGeo(L.rPouch, L.pouchH);
  const ringLoopGeo = new THREE.TorusGeometry(L.barD * 0.58, 0.011 * S, 8, 14);
  const cinchGeo = new THREE.TorusGeometry(L.rPouch * 0.45, 0.012 * S, 8, 14);
  const claspGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.014 * S, 10));
  const cordGeo = makeTaperedTube(
    [[0, 0, 0], [0.018 * S, -0.045 * S, 0.018 * S], [0.028 * S, -0.095 * S, 0.010 * S]],
    [0.007 * S, 0.006 * S, 0.009 * S],
    8, 6
  );

  const slotPositions = [];
  for (let i = 0; i < pouchCount; i++) {
    const px = -L.innerSpan * 0.5 + L.pouchStep * (i + 0.5);
    const dropLen = (0.095 + (i % 2 === 1 ? 0.025 : 0)) * S;
    const pouchTopY = L.barY - L.barH * 0.5 - dropLen;
    const pouchBotY = pouchTopY - L.pouchH;
    const useCloth = i % 2 === 1;
    const tiltZ = (rand() - 0.5) * 0.08;
    const tiltX = (rand() - 0.5) * 0.06;

    const ring = makeMesh(`pouch_bar_ring_${i + 1}`, ringLoopGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(px, L.barY, 0);
    animGroup.add(ring);

    makeStrutBetween(
      `pouch_hook_${i + 1}`,
      [px, L.barY - L.barH * 0.42, 0],
      [px, pouchTopY - 0.022 * S, 0],
      [0.009 * S, 0.008 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const pouch = markNamedPart(makeMesh(`hanging_pouch_${i + 1}`, heroPouchGeo, useCloth ? matCloth : matLeather));
    pouch.position.set(px, pouchBotY, 0);
    pouch.rotation.set(tiltX, (rand() - 0.5) * 0.25, tiltZ);
    animGroup.add(pouch);

    const cinch = makeMesh(`pouch_cinch_${i + 1}`, cinchGeo, matBrass);
    cinch.rotation.x = Math.PI * 0.5;
    cinch.position.set(px, pouchBotY + L.pouchH * 0.80, 0);
    animGroup.add(cinch);

    const cord = makeMesh(`pouch_cord_${i + 1}`, cordGeo, matDarkWood);
    cord.position.set(px, pouchBotY + L.pouchH * 0.80, L.rPouch * 0.36);
    animGroup.add(cord);

    const clasp = makeMesh(`pouch_clasp_${i + 1}`, claspGeo, matBrass);
    clasp.rotation.x = Math.PI * 0.5;
    clasp.position.set(px, pouchBotY + L.pouchH * 0.48, L.rPouch * 0.98);
    animGroup.add(clasp);

    slotPositions.push([px, pouchTopY, 0]);
  }
  heroPouchGeo.dispose();
  ringLoopGeo.dispose();
  cinchGeo.dispose();
  claspGeo.dispose();
  cordGeo.dispose();

  // 5. Lower Tray Contents: Spare Resting Pouches + Brass Arena Tokens
  const trayFloorY = L.trayY - L.trayH * 0.5 + L.trayH * 0.38;
  const spareGeo = buildPouchGeo(0.068 * S, 0.145 * S);
  const spareL = markNamedPart(makeMesh('tray_spare_pouch_l', spareGeo, matLeather));
  spareL.position.set(-L.trayW * 0.24, trayFloorY - 0.006 * S, 0.015 * S);
  spareL.rotation.set(0.08, 0.4, 0.14);
  animGroup.add(spareL);

  const spareR = makeMesh('tray_spare_pouch_r', spareGeo, matCloth);
  spareR.position.set(L.trayW * 0.22, trayFloorY - 0.006 * S, -0.025 * S);
  spareR.rotation.set(-0.06, -0.5, -0.10);
  animGroup.add(spareR);
  spareGeo.dispose();

  const tokenGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.012 * S, 12));
  for (let t = 0; t < 3; t++) {
    const token = makeMesh(`tray_arena_token_${t + 1}`, tokenGeo, matBrass);
    token.position.set((t - 1) * 0.018 * S, trayFloorY + 0.006 * S + t * 0.013 * S, 0.02 * S - t * 0.008 * S);
    animGroup.add(token);
  }
  tokenGeo.dispose();

  // 6. Hero Asymmetric Accent: Optional Side Lantern (+X) & Arena Pennant (-X)
  if (hasSideLantern) {
    const armX0 = L.postX + L.postW * 0.35;
    const armX1 = L.postX + 0.25 * S;
    const armY = L.barY - 0.10 * S;

    const bracketArmGeo = makeTaperedTube(
      [[armX0, armY, 0], [armX0 + 0.12 * S, armY + 0.03 * S, 0], [armX1, armY - 0.01 * S, 0]],
      [0.016 * S, 0.013 * S, 0.011 * S],
      10, 8
    );
    const bracketArm = markNamedPart(makeMesh('lantern_bracket_arm', bracketArmGeo, matIron));
    animGroup.add(bracketArm);
    bracketArmGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_strut',
      [armX0, armY - 0.16 * S, 0],
      [armX0 + 0.13 * S, armY + 0.015 * S, 0],
      [0.011 * S, 0.010 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternTopY = armY - 0.095 * S;
    makeStrutBetween(
      'lantern_chain',
      [armX1, armY - 0.005 * S, 0],
      [armX1, lanternTopY + 0.015 * S, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.068 * S, 0.028 * S],
      [0.032 * S, 0.064 * S],
      [0.016 * S, 0.082 * S],
      [0, 0.088 * S]
    ], lodSeg(10, 8)));
    const lanternCap = markNamedPart(makeMesh('side_lantern_cap', capGeo, matIron));
    lanternCap.position.set(armX1, lanternTopY - 0.06 * S, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const glassH = 0.145 * S;
    const glassY = lanternTopY - 0.06 * S - glassH * 0.5;
    const glassGeo = new THREE.CylinderGeometry(0.056 * S, 0.048 * S, glassH, 10, 1, false);
    const lanternGlass = makeMesh('side_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(armX1, glassY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('side_lantern_core', coreGeo, matCore, false));
    lanternCore.scale.set(0.85, 1.35, 0.85);
    lanternCore.position.set(armX1, glassY, 0);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    const basePanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.008 * S],
      [0.066 * S, 0.028 * S],
      [0.062 * S, 0.040 * S],
      [0, 0.040 * S]
    ], lodSeg(10, 8)));
    const lanternPan = makeMesh('side_lantern_pan', basePanGeo, matIron);
    lanternPan.position.set(armX1, glassY - glassH * 0.5 - 0.032 * S, 0);
    animGroup.add(lanternPan);
    basePanGeo.dispose();

    // Asymmetric opposite-side (-X) arena pennant
    const penX = -L.postX - L.postW * 0.5 - 0.085 * S;
    const penTopY = L.barY - 0.14 * S;
    makeStrutBetween(
      'pennant_rod',
      [-L.postX - L.postW * 0.3, penTopY, 0],
      [penX - 0.075 * S, penTopY, 0],
      [0.011 * S, 0.010 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    const penGeo = makeSubdividedSheet(0.14 * S, 0.34 * S, 0.010 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.55, curveZ: 0.024 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('arena_side_pennant', penGeo, matCloth));
    pennant.position.set(penX, penTopY - 0.006 * S, 0);
    animGroup.add(pennant);
    penGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  for (let sIdx = 0; sIdx < Math.min(3, slotPositions.length); sIdx++) {
    addSocket(`slot_${sIdx + 1}`, animGroup, slotPositions[sIdx], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barY + L.barH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_pouch_stand',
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