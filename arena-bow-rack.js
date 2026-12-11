// Asset: arena_bow_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi arena archery rack with articulated locking bar, sliding ammo drawer, recurve bows, quiver, and lantern.

export const meta = {
  id: 'arena_bow_rack',
  name: 'Arena Bow Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'weapon_storage', 'openable_container', 'customizable_colorway'],
  sceneTags: ['arena', 'archery', 'bow', 'rack', 'dungeon', 'armory', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left bow cradle station for ranged weapons or quivers',
    slot_2: 'Center bow cradle station for ranged weapons or quivers',
    slot_3: 'Right bow cradle station for ranged weapons or quivers',
    interior_socket: 'Inside sliding lower ammo maintenance drawer for small pickups',
    top_stack: 'Top center of header beam for banners, torches, or trophies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_oak',
      options: ['colosseum_oak', 'iron_gladiator', 'royal_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.26,
      min: 1.05,
      max: 1.50,
      step: 0.05
    },
    bowCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasQuiverAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Colosseum Oak Rack',
      values: { colorway: 'colosseum_oak', accentColor: '', rackWidth: 1.26, bowCount: 3, hasQuiverAndLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Arena Stand',
      values: { colorway: 'iron_gladiator', accentColor: '', rackWidth: 1.05, bowCount: 2, hasQuiverAndLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Champion Armory',
      values: { colorway: 'royal_champion', accentColor: '', rackWidth: 1.50, bowCount: 4, hasQuiverAndLantern: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Torchlight Rack',
      values: { colorway: 'iron_gladiator', accentColor: '#FF9E2C', rackWidth: 1.30, bowCount: 3, hasQuiverAndLantern: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Bow Wall',
      values: { colorway: 'royal_champion', accentColor: '#00E5FF', rackWidth: 1.40, bowCount: 4, hasQuiverAndLantern: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_archery_target',
    'gladiator_recurve_bow',
    'leather_arrow_quiver',
    'arena_weapon_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_oak', 'iron_gladiator', 'royal_champion'], 'colosseum_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.50, 1.26);
  const bowCount = clampInt(options.bowCount, 2, 4, 3);
  const hasQuiverAndLantern = options.hasQuiverAndLantern !== undefined ? Boolean(options.hasQuiverAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, bowCount, hasQuiverAndLantern, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    colosseum_oak:  { wood: '#9C6B3F', darkWood: '#6E4726', bowWood: '#B8844A', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', fletch: '#C93B4B', glow: '#FF9E2C' },
    iron_gladiator: { wood: '#6A5848', darkWood: '#463A30', bowWood: '#8E6B47', leather: '#433226', iron: '#2F3640', brass: '#B89B5E', fletch: '#D9534F', glow: '#FF9E2C' },
    royal_champion: { wood: '#7E4A2A', darkWood: '#522E1A', bowWood: '#C9985A', leather: '#4D2C1E', iron: '#384252', brass: '#E6B84C', fletch: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.075;
  const footW = 0.135;
  const footD = 0.56;
  const plinthW = rackWidth - 0.08;
  const plinthH = 0.27;
  const plinthD = 0.42;
  const plinthY = footH - 0.012 + plinthH * 0.5;
  const plinthTopY = footH - 0.012 + plinthH;
  const deckH = 0.036;
  const deckTopY = plinthTopY + deckH - 0.008;
  const postW = 0.095;
  const postD = 0.105;
  const postH = 1.38;
  const postX = rackWidth * 0.5 - 0.095;
  const postZ = -0.025;
  const postBotY = deckTopY - 0.018;
  const postTopY = postBotY + postH;
  const headerH = 0.115;
  const headerD = 0.145;
  const headerY = postTopY + headerH * 0.5 - 0.018;
  const upperRailY = postBotY + postH * 0.74;
  const lowerRailY = postBotY + postH * 0.22;
  const barPivotY = upperRailY - 0.24;
  const barPivotZ = postZ + postD * 0.5 + 0.016;
  const barArmLen = 0.155;
  const drawerMaxSlide = 0.20;
  const bowSpanHalf = Math.max(0.24, postX - postW * 0.5 - 0.12);
  const bowZ = 0.085;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    rackWidth, bowCount, hasQuiverAndLantern, openAmount,
    footH, footW, footD,
    plinthW, plinthH, plinthD, plinthY, plinthTopY, deckH, deckTopY,
    postW, postD, postH, postX, postZ, postBotY, postTopY,
    headerH, headerD, headerY,
    upperRailY, lowerRailY,
    barPivotY, barPivotZ, barArmLen,
    drawerMaxSlide, bowSpanHalf, bowZ, smoothness
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matBowWood = makeMat('mat_bow_wood', 'wood_natural', {
    color: pal.bowWood, roughness: 0.62, metalness: 0.04
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.bowWood);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.fletch);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  // 1. Primary Base: Sled Feet + Hollow Recessed Ammo Plinth + Deck Cap
  const sledGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.016, { segments: 2, smoothness: L.smoothness, taper: 0.90 });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.016, L.footH * 0.78, 0.045, 0.010, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`rack_foot_${side}`, sledGeo, matDarkWood));
    foot.position.set(sx * L.postX, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_foot_cap_${side}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
      cap.position.set(sx * L.postX, L.footH * 0.44, sz * (L.footD * 0.5 - 0.014));
      animGroup.add(cap);
    }
  }
  sledGeo.dispose();
  capGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.044, 0.26, 0.014, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('rack_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW + 0.044, L.deckH, L.plinthD + 0.044, 0.012, { segments: 2, smoothness: L.smoothness });
  const deckMesh = markNamedPart(makeMesh('rack_plinth_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.008, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Prismatic Sliding Ammo Maintenance Drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.plinthY, L.plinthD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerMaxSlide] });

  const drwW = L.plinthW - 0.105;
  const drwH = L.plinthH - 0.102;
  const drwD = 0.24;
  const drwBoxGeo = makeRecessedPanel(drwW, drwH, drwD, 0.022, drwH * 0.72, 0.008, { upAxis: '+y' });
  const drwBox = markNamedPart(makeMesh('ammo_drawer_box', drwBoxGeo, matDarkWood));
  drwBox.position.set(0, 0, -drwD * 0.5 - 0.008);
  drawerOffset.add(drwBox);
  drwBoxGeo.dispose();

  const drwFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW + 0.026, drwH + 0.018, 0.026, 0.008, { segments: 1, smoothness: 2.6 }));
  const drwFace = makeMesh('ammo_drawer_face', drwFaceGeo, matWood);
  drwFace.position.set(0, 0, 0.005);
  drawerOffset.add(drwFace);
  drwFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.056, 0.014, 0.006, { segments: 1, smoothness: 2.8 }));
  const pullPlate = makeMesh('ammo_drawer_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, 0.020);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('ammo_drawer_handle', new THREE.TorusGeometry(0.028, 0.007, 8, 14), matIron);
  pullRing.position.set(0, -0.012, 0.032);
  drawerOffset.add(pullRing);

  const spoolMesh = makeMesh('drawer_string_spool', new THREE.TorusGeometry(0.038, 0.014, 8, 14), matLeather);
  spoolMesh.rotation.x = Math.PI / 2;
  spoolMesh.position.set(-drwW * 0.22, -drwH * 0.16, -drwD * 0.52);
  drawerOffset.add(spoolMesh);

  const waxGeo = makeRoundedBox(0.075, 0.036, 0.052, 0.008, { segments: 1, smoothness: 2.2 });
  const waxMesh = makeMesh('drawer_bow_wax', waxGeo, matBrass);
  waxMesh.position.set(0.02, -drwH * 0.18, -drwD * 0.48);
  waxMesh.rotation.y = 0.22;
  drawerOffset.add(waxMesh);
  waxGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));
  for (let i = 0; i < 3; i++) {
    const ah = makeMesh(`drawer_broadhead_${i + 1}`, headGeo, matIron);
    ah.scale.set(0.7, 0.45, 1.55);
    ah.position.set(drwW * 0.22 + (i - 1) * 0.032, -drwH * 0.22, -drwD * 0.52 + (i % 2) * 0.024);
    ah.rotation.y = (i - 1) * 0.28;
    drawerOffset.add(ah);
  }
  headGeo.dispose();

  // 3. Twin Upright Posts, Iron Straps, Rivets & Rear X-Bracing
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016, { segments: 2, smoothness: L.smoothness, taper: 0.90 });
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020, 0.058, L.postD + 0.020, 0.010, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rack_post_${side}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.postBotY + L.postH * 0.5, L.postZ);
    animGroup.add(post);

    for (const [bIdx, by] of [[1, L.postBotY + 0.08], [2, L.postTopY - 0.11]]) {
      const band = makeMesh(`post_band_${side}_${bIdx}`, bandGeo, matIron);
      band.position.set(sx * L.postX, by, L.postZ);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`post_rivet_${side}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * L.postX, by, L.postZ + sz * (L.postD * 0.5 + 0.012));
        animGroup.add(rv);
      }
    }
  }
  postGeo.dispose();
  bandGeo.dispose();

  const braceYLo = L.lowerRailY + 0.03;
  const braceYHi = L.upperRailY - 0.03;
  const braceZ = L.postZ - L.postD * 0.28;
  makeStrutBetween('rear_brace_a', [-L.postX, braceYLo, braceZ], [L.postX, braceYHi, braceZ], 0.020, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_brace_b', [L.postX, braceYLo, braceZ - 0.024], [-L.postX, braceYHi, braceZ - 0.024], 0.020, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022], [0.052, -0.022], [0.056, 0.0], [0.042, 0.020], [0, 0.026]
  ], 12));
  const rearBoss = makeMesh('rear_brace_boss', bossGeo, matBrass);
  rearBoss.rotation.x = -Math.PI / 2;
  rearBoss.position.set(0, (braceYLo + braceYHi) * 0.5, braceZ - 0.024);
  animGroup.add(rearBoss);
  bossGeo.dispose();

  // 4. Header Beam, Finials & Arena Crest Shield + Decal
  const headerGeo = makeRoundedBox(L.rackWidth + 0.14, L.headerH, L.headerD, 0.018, { segments: 2, smoothness: L.smoothness, taper: 1.06 });
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.headerY, L.postZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.046, 0], [0.052, 0.032], [0.032, 0.070], [0.014, 0.105], [0, 0.118]
  ], 10));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`header_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    fin.position.set(sx * ((L.rackWidth + 0.14) * 0.5 - 0.012), L.headerY, L.postZ);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const shieldPts = [
    [-0.14, 0.095], [0.14, 0.095], [0.155, 0.015], [0.11, -0.068], [0, -0.115], [-0.11, -0.068], [-0.155, 0.015]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
  const shieldMesh = markNamedPart(makeMesh('arena_crest_shield', shieldGeo, matBrass));
  shieldMesh.position.set(0, L.headerY + 0.012, L.postZ + L.headerD * 0.5 + 0.008);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F5D576';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h - 34);
    ctx2d.lineTo(w - 46, 30);
    ctx2d.moveTo(w - 46, h - 34);
    ctx2d.lineTo(46, 30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('arena_crest_decal', shieldMesh, matCrestDecal, [0.21, 0.105], {
    face: '+z',
    offsetUV: [0, 0.012],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.072, 0.018, 0.006, { segments: 1, smoothness: 2.6 }));
  const rearPlate = makeMesh('header_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.headerY, L.postZ - L.headerD * 0.5 - 0.004);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 5. Horizontal Bow Cradle Rails, Forked Pegs & Sculpted Arena Recurve Bows
  const railSpan = L.postX * 2 + 0.02;
  const railGeo = makeRoundedBox(railSpan, 0.072, 0.068, 0.012, { segments: 2, smoothness: L.smoothness });
  const upperRail = markNamedPart(makeMesh('rack_rail_upper', railGeo, matWood));
  upperRail.position.set(0, L.upperRailY, L.postZ + 0.012);
  animGroup.add(upperRail);

  const lowerRail = markNamedPart(makeMesh('rack_rail_lower', railGeo, matWood));
  lowerRail.position.set(0, L.lowerRailY, L.postZ + 0.030);
  animGroup.add(lowerRail);
  railGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014, 0], [0.012, 0.095], [0.017, 0.112], [0.009, 0.128], [0, 0.132]
  ], 10));

  const rBowMid = 0.022;
  const rBowTip = 0.009;
  const bowLimbPts = [
    [0, -0.58, -0.055],
    [0, -0.46, 0.028],
    [0, -0.24, 0.052],
    [0, 0.0, 0.018],
    [0, 0.24, 0.052],
    [0, 0.46, 0.028],
    [0, 0.58, -0.055]
  ];
  const bowLimbRadii = [rBowTip, 0.014, 0.018, rBowMid, 0.018, 0.014, rBowTip];
  const bowLimbGeo = makeTaperedTube(bowLimbPts, bowLimbRadii, 22, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] });
  const bowGripGeo = makeTaperedTube([[0, -0.105, 0.026], [0, 0.0, 0.018], [0, 0.105, 0.026]], [0.024, 0.026, 0.024], 8, 8, { profile: 'round' });
  const bowCollarGeo = new THREE.TorusGeometry(0.023, 0.006, 6, 12);

  for (let i = 0; i < L.bowCount; i++) {
    const t = L.bowCount === 1 ? 0.5 : i / (L.bowCount - 1);
    const bx = -L.bowSpanHalf + t * (L.bowSpanHalf * 2);

    for (const ps of [-1, 1]) {
      const pegUp = makeMesh(`cradle_peg_up_${i + 1}_${ps > 0 ? 'l' : 'r'}`, pegGeo, matBrass);
      pegUp.rotation.x = Math.PI / 2;
      pegUp.position.set(bx + ps * 0.036, L.upperRailY, L.postZ + 0.032);
      animGroup.add(pegUp);
    }

    const pegLo = makeMesh(`cradle_peg_lo_${i + 1}`, pegGeo, matIron);
    pegLo.rotation.x = Math.PI / 2;
    pegLo.position.set(bx, L.lowerRailY, L.postZ + 0.048);
    animGroup.add(pegLo);

    const bowGroup = makeOffsetGroup(animGroup, `arena_bow_${i + 1}`, {
      rot: [-0.04, 0.06 * (i % 2 === 0 ? 1 : -1), (rand() - 0.5) * 0.05],
      pos: [bx, (L.upperRailY + L.lowerRailY) * 0.5 + 0.04, L.bowZ]
    });

    const limbs = markNamedPart(makeMesh(`arena_bow_${i + 1}_limbs`, bowLimbGeo, matBowWood));
    bowGroup.add(limbs);

    const grip = makeMesh(`arena_bow_${i + 1}_grip`, bowGripGeo, matLeather);
    bowGroup.add(grip);

    for (const cy of [-0.105, 0.105]) {
      const collar = makeMesh(`arena_bow_${i + 1}_collar_${cy > 0 ? 't' : 'b'}`, bowCollarGeo, matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, cy, 0.026);
      bowGroup.add(collar);
    }

    makeStrutBetween(`arena_bow_${i + 1}_string`, [0, -0.57, -0.052], [0, 0.57, -0.052], 0.004, matLeather, { embed: 0.005, radialSeg: 6, parent: bowGroup });
  }
  pegGeo.dispose();
  bowLimbGeo.dispose();
  bowGripGeo.dispose();
  bowCollarGeo.dispose();

  // 6. Articulated Security Locking Bar (Zeroed Hinge Pivot)
  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.068, 0.052, 0.010, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lock_hinge_lug_${sx > 0 ? 'l' : 'r'}`, hingeLugGeo, matIron);
    lug.position.set(sx * L.postX, L.barPivotY, L.postZ + L.postD * 0.5 + 0.010);
    animGroup.add(lug);
  }
  hingeLugGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.barPivotY, L.barPivotZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.036, L.barArmLen + 0.024, 0.008, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`lock_bar_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
    arm.position.set(sx * L.postX, 0, L.barArmLen * 0.5);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const lockBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.04, 0.044, 0.032, 0.009, { segments: 2, smoothness: 2.6 }));
  const lockBeam = markNamedPart(makeMesh('lock_bar_beam', lockBeamGeo, matIron));
  lockBeam.position.set(0, 0, L.barArmLen);
  leverOffset.add(lockBeam);
  lockBeamGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.076, 0.042, 0.010, { segments: 1, smoothness: 2.8 }));
  const claspMesh = makeMesh('lock_bar_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, 0, L.barArmLen + 0.008);
  leverOffset.add(claspMesh);
  claspGeo.dispose();

  const lockGem = markNamedPart(makeMesh('lock_bar_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0))), matGlow, false));
  lockGem.position.set(0, 0, L.barArmLen + 0.032);
  leverOffset.add(lockGem);

  // 7. Asymmetric Hero Details: Side Quiver + Arrows (+X) & Hanging Arena Lantern (-X)
  if (L.hasQuiverAndLantern) {
    const qX = L.postX + L.postW * 0.5 + 0.095;
    const qY = L.postBotY + 0.34;
    const quiverGroup = makeOffsetGroup(animGroup, 'arena_side_quiver', { rot: [0.05, 0, -0.10], pos: [qX, qY, L.postZ + 0.02] });

    const rQuiverBot = 0.068;
    const rQuiverTop = 0.092;
    const quiverGeo = makeLatheProfile([
      [0, 0], [rQuiverBot, 0], [rQuiverBot + 0.010, 0.06], [rQuiverTop, 0.46],
      [rQuiverTop - 0.014, 0.46], [rQuiverTop - 0.018, 0.38], [0, 0.38]
    ], 14);
    const quiverMesh = markNamedPart(makeMesh('side_quiver_body', quiverGeo, matLeather));
    quiverGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qRingGeo = new THREE.TorusGeometry(rQuiverTop + 0.004, 0.011, 8, 16);
    const qRingTop = makeMesh('side_quiver_rim', qRingGeo, matBrass);
    qRingTop.rotation.x = Math.PI / 2;
    qRingTop.position.set(0, 0.445, 0);
    quiverGroup.add(qRingTop);
    qRingGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(rQuiverBot + 0.014, 0.010, 8, 16);
    const qBandBot = makeMesh('side_quiver_band', qBandGeo, matBrass);
    qBandBot.rotation.x = Math.PI / 2;
    qBandBot.position.set(0, 0.14, 0);
    quiverGroup.add(qBandBot);
    qBandGeo.dispose();

    makeStrutBetween('quiver_strap_top', [L.postX, qY + 0.36, L.postZ + 0.02], [qX - 0.04, qY + 0.36, L.postZ + 0.02], 0.018, matLeather, { embed: 0.02, radialSeg: 8, parent: animGroup });
    makeStrutBetween('quiver_strap_bot', [L.postX, qY + 0.12, L.postZ + 0.02], [qX - 0.02, qY + 0.12, L.postZ + 0.02], 0.018, matLeather, { embed: 0.02, radialSeg: 8, parent: animGroup });

    const fletchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026, -0.055], [0.026, -0.055], [0.018, 0.055], [0, 0.042], [-0.018, 0.055]],
      0.008, 0.002, { axis: 'z', bevelSegments: 1 }
    ));
    const arrowOffsets = [[0, 0], [0.032, 0.024], [-0.030, 0.022], [0.024, -0.028], [-0.026, -0.024]];
    for (let a = 0; a < arrowOffsets.length; a++) {
      const [ax, az] = arrowOffsets[a];
      const topX = ax * 1.45;
      const topZ = az * 1.45;
      const tipY = 0.62 + (a % 3) * 0.028;
      makeStrutBetween(`quiver_arrow_${a + 1}`, [ax * 0.5, 0.34, az * 0.5], [topX, tipY, topZ], 0.007, matBowWood, { embed: 0.01, radialSeg: 6, parent: quiverGroup });

      const fl = makeMesh(`quiver_fletch_${a + 1}`, fletchGeo, matFletch);
      fl.position.set(topX, tipY - 0.035, topZ);
      fl.rotation.y = a * 0.9;
      quiverGroup.add(fl);
    }
    fletchGeo.dispose();

    // Right Side (-X): Forged Crane Bracket + Chain + Arena Lantern
    const lanX = -(L.postX + 0.23);
    const craneY = L.postTopY - 0.07;
    const cranePts = [
      [-(L.postX - 0.01), craneY - 0.10, L.postZ],
      [-(L.postX + 0.09), craneY - 0.02, L.postZ],
      [lanX + 0.03, craneY + 0.04, L.postZ],
      [lanX, craneY, L.postZ]
    ];
    const craneGeo = makeTaperedTube(cranePts, [0.022, 0.018, 0.015, 0.014], 14, 8, { profile: 'rect', aspect: 1.1 });
    const craneMesh = markNamedPart(makeMesh('lantern_crane_arm', craneGeo, matIron));
    animGroup.add(craneMesh);
    craneGeo.dispose();

    const lanTopY = craneY - 0.13;
    makeStrutBetween('lantern_chain_a', [lanX, craneY, L.postZ], [lanX, lanTopY, L.postZ], 0.008, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.088], [0.032, 0.072], [0.095, 0.022], [0.102, 0.0], [0, 0.0]
    ], 8));
    const lanCap = markNamedPart(makeMesh('arena_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.068, L.postZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanH = 0.175;
    const lanMidY = lanTopY - 0.068 - lanH * 0.5;
    const lanBotY = lanTopY - 0.068 - lanH;

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032], [0.056, -0.022], [0.088, 0.0], [0.082, 0.018], [0, 0.018]
    ], 8));
    const lanBase = makeMesh('arena_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanBotY, L.postZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.118, lanH - 0.012, 0.118, 0.014, { segments: 1, smoothness: 2.2 });
    const lanGlass = makeMesh('arena_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanMidY, L.postZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `lantern_cage_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
          [lanX + cx * 0.064, lanBotY + 0.008, L.postZ + cz * 0.064],
          [lanX + cx * 0.068, lanTopY - 0.064, L.postZ + cz * 0.068],
          0.007, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup }
        );
      }
    }

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const flameCore = markNamedPart(makeMesh('arena_lantern_core', flameGeo, matGlow, false));
    flameCore.scale.set(0.85, 1.38, 0.85);
    flameCore.position.set(lanX, lanMidY - 0.008, L.postZ);
    animGroup.add(flameCore);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  const slotXs = [-L.bowSpanHalf, 0, L.bowSpanHalf];
  for (let s = 0; s < 3; s++) {
    addSocket(`slot_${s + 1}`, animGroup, [slotXs[s], (L.upperRailY + L.lowerRailY) * 0.5, L.bowZ], [0, 0, 0], {
      accepts: ['weapon_ranged', 'ammo_quiver', 'prop_small']
    });
  }
  addSocket('interior_socket', drawerOffset, [0, -drwH * 0.12, -drwD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.5, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_ammo_drawer',
    type: 'box',
    parentNode: drawerOffset,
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