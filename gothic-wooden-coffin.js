// Asset: gothic_wooden_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Classic octagonal gothic timber coffin with hollow velvet cavity, rear strap hinges, gothic cross & optional relics.

export const meta = {
  id: 'gothic_wooden_coffin',
  name: 'Gothic Wooden Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'coffin', 'wood', 'crypt', 'dungeon', 'horror', 'prop', 'vampire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined coffin cavity for relics, pickups, or eerie mist VFX',
    top_stack: 'Top center of coffin lid for stacking candelabras, skulls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'ebony_crypt', 'mahogany_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ironworkStyle: {
      type: 'select',
      group: 'structure',
      default: 'ornate_gothic',
      options: ['ornate_gothic', 'chained_crypt', 'plain_timber']
    },
    hasInteriorRelics: {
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
      label: 'Ornate Gothic Oak Coffin',
      values: { colorway: 'weathered_oak', accentColor: '', ironworkStyle: 'ornate_gothic', hasInteriorRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Timber Casket',
      values: { colorway: 'weathered_oak', accentColor: '', ironworkStyle: 'plain_timber', hasInteriorRelics: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Mahogany Sarcophagus',
      values: { colorway: 'mahogany_royal', accentColor: '', ironworkStyle: 'ornate_gothic', hasInteriorRelics: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cursed Chained Crypt Coffin',
      values: { colorway: 'ebony_crypt', accentColor: '#00E5FF', ironworkStyle: 'chained_crypt', hasInteriorRelics: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sealed Ebony Chain Coffin',
      values: { colorway: 'ebony_crypt', accentColor: '#FF9E2C', ironworkStyle: 'chained_crypt', hasInteriorRelics: false, openAmount: 0.2, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'wrought_iron_graveyard_fence',
    'dungeon_skull_reliquary'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'ebony_crypt', 'mahogany_royal'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ironworkStyle = pick(options.ironworkStyle, ['ornate_gothic', 'chained_crypt', 'plain_timber'], 'ornate_gothic');
  const hasInteriorRelics = options.hasInteriorRelics !== undefined ? Boolean(options.hasInteriorRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ironworkStyle, hasInteriorRelics, openAmount, nightMode, scale: scaleVal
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
    weathered_oak:  { wood: '#6E4A2F', woodDark: '#4B311E', velvet: '#7A1F33', iron: '#363C45', brass: '#CFA049', gem: '#FF3B6B', wax: '#F2E6CE' },
    ebony_crypt:    { wood: '#3A3236', woodDark: '#262024', velvet: '#4A1E4F', iron: '#2C313A', brass: '#9AA6B5', gem: '#00E5FF', wax: '#DFD8CC' },
    mahogany_royal: { wood: '#5E2B24', woodDark: '#3E1A16', velvet: '#8C1D2E', iron: '#3A3432', brass: '#E2B44B', gem: '#FF9E2C', wax: '#FFF3DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const halfLen = 0.88 * S;
  const shoulderX = 0.36 * S;
  const midRearX = 0.24 * S;
  const headHalfW = 0.23 * S;
  const shoulderHalfW = 0.38 * S;
  const footHalfW = 0.19 * S;
  const wallThick = 0.052 * S;
  const footH = 0.044 * S;
  const floorThick = 0.042 * S;
  const bodyH = 0.34 * S;
  const lidRimH = 0.056 * S;
  const lidCapH = 0.072 * S;
  const lidHingeY = footH + floorThick + bodyH;
  const hingeSpanL = -shoulderX + 0.08 * S;
  const hingeSpanR = midRearX - 0.08 * S;

  const L = strictLayout({
    S, halfLen, shoulderX, midRearX, headHalfW, shoulderHalfW, footHalfW,
    wallThick, footH, floorThick, bodyH, lidRimH, lidCapH, lidHingeY,
    hingeSpanL, hingeSpanR
  });

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_coffin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_coffin_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_dark) matByName.mat_coffin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_wax) matByName.mat_coffin_wax.color.set(p.wax);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.40);
    }
  });

  const makeCoffinPoly = (inset = 0) => [
    [-(L.halfLen - inset), -(L.headHalfW - inset)],
    [-(L.shoulderX - inset * 0.25), -(L.shoulderHalfW - inset)],
    [L.midRearX - inset * 0.25, -(L.shoulderHalfW - inset)],
    [L.halfLen - inset, -(L.footHalfW - inset)],
    [L.halfLen - inset, L.footHalfW - inset],
    [L.midRearX - inset * 0.25, L.shoulderHalfW - inset],
    [-(L.shoulderX - inset * 0.25), L.shoulderHalfW - inset],
    [-(L.halfLen - inset), L.headHalfW - inset]
  ];

  // 1. Primary Base: Stepped Floor Plinth & Claw Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.095 * S, 0.014 * S, 2, 2.5, 0.88));
  const footCoords = [
    [-L.halfLen * 0.68, -L.headHalfW * 0.82],
    [-L.halfLen * 0.68, L.headHalfW * 0.82],
    [-L.shoulderX * 0.72, -L.shoulderHalfW * 0.78],
    [-L.shoulderX * 0.72, L.shoulderHalfW * 0.78],
    [L.halfLen * 0.68, -L.footHalfW * 0.82],
    [L.halfLen * 0.68, L.footHalfW * 0.82]
  ];
  for (const [idx, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`coffin_foot_${idx + 1}`, footGeo, matIron);
    foot.position.set(fx, L.footH * 0.5, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCoffinPoly(-0.022 * S), L.floorThick, 0.012 * S,
    { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('coffin_floor_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.floorThick * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary Hollow Body Walls (True Concave Cavity)
  const bodyWallsGeo = makeBeveledExtrude(
    makeCoffinPoly(0), L.bodyH, 0.011 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [makeCoffinPoly(L.wallThick)] }
  );
  const bodyWallsMesh = markNamedPart(makeMesh('coffin_body_walls', bodyWallsGeo, matWood));
  bodyWallsMesh.position.set(0, L.footH + L.floorThick + L.bodyH * 0.5, 0);
  bodyWallsMesh.userData.aoOccluder = false;
  animGroup.add(bodyWallsMesh);
  bodyWallsGeo.dispose();

  // Horizontal gothic plank seam ribs along front & back straight spans
  const plankRibGeo = makeRoundedBox(L.midRearX + L.shoulderX - 0.06 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    for (const [rIdx, yFrac] of [0.28, 0.72].entries()) {
      const rib = makeMesh(`coffin_plank_rib_${sz > 0 ? 'f' : 'b'}_${rIdx + 1}`, plankRibGeo, matWoodDark);
      rib.position.set((L.midRearX - L.shoulderX) * 0.5, L.footH + L.floorThick + L.bodyH * yFrac, sz * (L.shoulderHalfW + 0.006 * S));
      animGroup.add(rib);
    }
  }
  plankRibGeo.dispose();

  // Vertical corner ribs & rivets at key coffin vertices
  const cornerVerts = makeCoffinPoly(-0.004 * S);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH + 0.012 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const cornerMat = ironworkStyle === 'plain_timber' ? matWoodDark : matIron;
  for (const [ci, [cx, cz]] of cornerVerts.entries()) {
    const post = makeMesh(`coffin_corner_rib_${ci + 1}`, cornerPostGeo, cornerMat);
    post.position.set(cx, L.footH + L.floorThick + L.bodyH * 0.5, cz);
    animGroup.add(post);

    if (ironworkStyle !== 'plain_timber') {
      const rTop = makeMesh(`coffin_corner_rivet_${ci + 1}`, rivetGeo, matBrass);
      rTop.position.set(cx * 1.01, L.footH + L.floorThick + L.bodyH * 0.84, cz * 1.02);
      animGroup.add(rTop);
    }
  }
  cornerPostGeo.dispose();

  // Front & back carrying handles (iron rings + backplates)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.018 * S, 0.007 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  for (const sz of [-1, 1]) {
    for (const [hi, hx] of [L.hingeSpanL, L.hingeSpanR].entries()) {
      const plate = makeMesh(`coffin_handle_plate_${sz > 0 ? 'f' : 'b'}_${hi + 1}`, handlePlateGeo, matIron);
      plate.position.set(hx, L.footH + L.floorThick + L.bodyH * 0.50, sz * (L.shoulderHalfW + 0.007 * S));
      animGroup.add(plate);

      const ring = makeMesh(`coffin_handle_ring_${sz > 0 ? 'f' : 'b'}_${hi + 1}`, handleRingGeo, matBrass);
      ring.position.set(hx, L.footH + L.floorThick + L.bodyH * 0.45, sz * (L.shoulderHalfW + 0.022 * S));
      ring.rotation.x = sz * 0.24;
      animGroup.add(ring);
    }
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Front gothic lock escutcheon + glowing rune gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.060 * S], [0.065 * S, 0.060 * S], [0.050 * S, -0.052 * S], [0, -0.092 * S], [-0.050 * S, -0.052 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockX = (L.midRearX - L.shoulderX) * 0.5;
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(lockX, L.lidHingeY - 0.062 * S, L.shoulderHalfW + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false));
  lockGem.position.set(lockX, L.lidHingeY - 0.058 * S, L.shoulderHalfW + 0.024 * S);
  animGroup.add(lockGem);

  // Front gothic heraldic plaque decal
  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8C6226';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#CFA049';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('coffin_front_plaque', bodyWallsMesh, matCrestDecal, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [lockX, -0.075 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Interior Velvet Lining, Quilted Pillow & Optional Gothic Relics
  const velvetFloorY = L.footH + L.floorThick + 0.016 * S;
  const velvetLinerGeo = makeBeveledExtrude(
    makeCoffinPoly(L.wallThick + 0.008 * S), 0.026 * S, 0.006 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  const velvetLiner = markNamedPart(makeMesh('coffin_velvet_liner', velvetLinerGeo, matVelvet));
  velvetLiner.position.set(0, velvetFloorY, 0);
  animGroup.add(velvetLiner);
  velvetLinerGeo.dispose();

  const pillowGeo = makeRoundedBox(0.24 * S, 0.078 * S, 0.34 * S, 0.032 * S, 2, 2.15);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(-L.halfLen + 0.24 * S, velvetFloorY + 0.044 * S, 0);
  pillowMesh.rotation.z = -0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const pillowBtnGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [bi, bz] of [-0.08 * S, 0.08 * S].entries()) {
    const btn = makeMesh(`coffin_pillow_button_${bi + 1}`, pillowBtnGeo, matBrass);
    btn.position.set(-L.halfLen + 0.24 * S, velvetFloorY + 0.080 * S, bz);
    animGroup.add(btn);
  }
  pillowBtnGeo.dispose();

  if (hasInteriorRelics) {
    // Sculpted Gothic Chalice (watertight lathe)
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.048 * S, 0.016 * S],
      [0.016 * S, 0.032 * S],
      [0.022 * S, 0.068 * S],
      [0.014 * S, 0.095 * S],
      [0.062 * S, 0.125 * S],
      [0.068 * S, 0.175 * S],
      [0.054 * S, 0.178 * S],
      [0.044 * S, 0.135 * S],
      [0, 0.125 * S]
    ], 14));
    const chalice = markNamedPart(makeMesh('coffin_relic_chalice', chaliceGeo, matBrass));
    chalice.position.set(0.06 * S, velvetFloorY + 0.016 * S, -0.09 * S);
    chalice.rotation.z = Math.PI * 0.48;
    chalice.rotation.y = 0.35;
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Leather-bound Grimoire Tome + glowing rune gem
    const tomeGeo = makeRoundedBox(0.24 * S, 0.058 * S, 0.18 * S, 0.012 * S, 2, 2.6);
    const tomeMesh = markNamedPart(makeMesh('coffin_relic_grimoire', tomeGeo, matWoodDark));
    tomeMesh.position.set(-0.08 * S, velvetFloorY + 0.040 * S, 0.09 * S);
    tomeMesh.rotation.y = -0.22;
    animGroup.add(tomeMesh);
    tomeGeo.dispose();

    const tomePagesGeo = makeRoundedBox(0.21 * S, 0.044 * S, 0.155 * S, 0.006 * S, 1, 2.8);
    const tomePages = makeMesh('coffin_relic_pages', tomePagesGeo, matWax);
    tomePages.position.set(-0.075 * S, velvetFloorY + 0.040 * S, 0.095 * S);
    tomePages.rotation.y = -0.22;
    animGroup.add(tomePages);
    tomePagesGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const shardCoords = [
      [0.34 * S, 0.044 * S, 0.05 * S],
      [0.42 * S, 0.038 * S, -0.06 * S],
      [-0.08 * S, 0.074 * S, 0.09 * S]
    ];
    for (const [si, [gx, gy, gz]] of shardCoords.entries()) {
      const shard = makeMesh(`coffin_relic_shard_${si + 1}`, shardGeo, matGem, false);
      shard.position.set(gx, velvetFloorY + gy, gz);
      shard.rotation.set(0.35 * (si + 1), 0.7 * (si + 1), 0.25 * si);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  // 4. Hinged Gothic Lid Assembly (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.shoulderHalfW], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Hollow lower lid rim so interior relics never clip lid underside
  const lidRimGeo = makeBeveledExtrude(
    makeCoffinPoly(-0.018 * S), L.lidRimH, 0.011 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [makeCoffinPoly(L.wallThick + 0.004 * S)] }
  );
  const lidRimMesh = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matWoodDark));
  lidRimMesh.position.set(0, L.lidRimH * 0.5, L.shoulderHalfW);
  lidRimMesh.userData.aoOccluder = false;
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  // Upper beveled coffin lid cap
  const lidCapGeo = makeBeveledExtrude(
    makeCoffinPoly(0.014 * S), L.lidCapH, 0.026 * S,
    { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2, bevelDepth: 0.024 * S }
  );
  const lidCapMesh = markNamedPart(makeMesh('coffin_lid_cap', lidCapGeo, matWood));
  lidCapMesh.position.set(0, L.lidRimH + L.lidCapH * 0.5, L.shoulderHalfW);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  // Raised top gothic border molding frame (for top-down relief)
  const lidFrameTopY = L.lidRimH + L.lidCapH;
  const lidFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCoffinPoly(0.088 * S), 0.018 * S, 0.005 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [makeCoffinPoly(0.132 * S)] }
  ));
  const lidFrameMesh = makeMesh('coffin_lid_molding', lidFrameGeo, matWoodDark);
  lidFrameMesh.position.set(0, lidFrameTopY + 0.008 * S, L.shoulderHalfW);
  lidOffset.add(lidFrameMesh);
  lidFrameGeo.dispose();

  // Rear wrought-iron strap hinges anchored right at lid_pivot (z = 0 in lidOffset)
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.18 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hx] of [L.hingeSpanL, L.hingeSpanR].entries()) {
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hi + 1}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, -0.006 * S);
    lidOffset.add(knuckle);

    const strap = makeMesh(`coffin_hinge_strap_${hi + 1}`, strapGeo, matIron);
    strap.position.set(hx, L.lidRimH + L.lidCapH * 0.52, 0.085 * S);
    lidOffset.add(strap);
  }
  knuckleGeo.dispose();
  strapGeo.dispose();

  // Front lid hasp dropping over the lock plate
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const haspMesh = makeMesh('coffin_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(lockX, -0.004 * S, L.shoulderHalfW * 2 + 0.018 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Ornate Gothic Cross + Corner Rivets + Optional Chained Crypt Straps
  if (ironworkStyle !== 'plain_timber') {
    const crossMat = ironworkStyle === 'ornate_gothic' ? matBrass : matIron;
    const crossStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.6));
    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.34 * S, 0.008 * S, 2, 2.6));
    const crossStem = markNamedPart(makeMesh('coffin_gothic_cross_stem', crossStemGeo, crossMat));
    crossStem.position.set(-0.04 * S, lidFrameTopY + 0.014 * S, L.shoulderHalfW);
    lidOffset.add(crossStem);

    const crossBar = makeMesh('coffin_gothic_cross_bar', crossBarGeo, crossMat);
    crossBar.position.set(-0.22 * S, lidFrameTopY + 0.014 * S, L.shoulderHalfW);
    lidOffset.add(crossBar);
    crossStemGeo.dispose();
    crossBarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.030 * S, 0.054 * S, 0.009 * S, 1, 2.4));
    const finialPts = [
      [-0.48 * S, L.shoulderHalfW],
      [0.40 * S, L.shoulderHalfW],
      [-0.22 * S, L.shoulderHalfW - 0.18 * S],
      [-0.22 * S, L.shoulderHalfW + 0.18 * S]
    ];
    for (const [fi, [fx, fz]] of finialPts.entries()) {
      const fin = makeMesh(`coffin_cross_finial_${fi + 1}`, finialGeo, matBrass);
      fin.position.set(fx, lidFrameTopY + 0.016 * S, fz);
      fin.rotation.y = Math.PI * 0.25;
      lidOffset.add(fin);
    }
    finialGeo.dispose();

    const centerGem = makeMesh('coffin_cross_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGem, false);
    centerGem.position.set(-0.22 * S, lidFrameTopY + 0.032 * S, L.shoulderHalfW);
    centerGem.scale.set(1.0, 0.65, 1.0);
    lidOffset.add(centerGem);

    const lidCornerVerts = makeCoffinPoly(0.022 * S);
    for (const [li, [lx, lz]] of lidCornerVerts.entries()) {
      const lr = makeMesh(`coffin_lid_rivet_${li + 1}`, rivetGeo, matBrass);
      lr.position.set(lx, lidFrameTopY + 0.006 * S, lz + L.shoulderHalfW);
      lidOffset.add(lr);
    }
  }

  if (ironworkStyle === 'chained_crypt') {
    // Twin heavy wrought-iron sealing straps draped across the lid
    for (const [ci, cx] of [-0.46 * S, 0.34 * S].entries()) {
      const halfSpanZ = ci === 0 ? L.shoulderHalfW * 0.88 : L.shoulderHalfW * 0.86;
      const chainGeo = makeTaperedTube([
        [cx, L.lidRimH * 0.35, L.shoulderHalfW - halfSpanZ - 0.015 * S],
        [cx, lidFrameTopY + 0.024 * S, L.shoulderHalfW - halfSpanZ * 0.65],
        [cx, lidFrameTopY + 0.032 * S, L.shoulderHalfW],
        [cx, lidFrameTopY + 0.024 * S, L.shoulderHalfW + halfSpanZ * 0.65],
        [cx, L.lidRimH * 0.35, L.shoulderHalfW + halfSpanZ + 0.015 * S]
      ], 0.018 * S, 14, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] });
      const chainMesh = markNamedPart(makeMesh(`coffin_lid_chain_${ci + 1}`, chainGeo, matIron));
      lidOffset.add(chainMesh);
      chainGeo.dispose();
    }

    // Melted wax vigil candle perched asymmetrically near the head corner of the lid
    const candleGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.032 * S, 0.014 * S],
      [0.024 * S, 0.018 * S],
      [0.022 * S, 0.092 * S],
      [0.026 * S, 0.100 * S],
      [0, 0.095 * S]
    ], 10);
    const candle = markNamedPart(makeMesh('coffin_lid_candle', candleGeo, matWax));
    candle.position.set(-0.58 * S, lidFrameTopY + 0.002 * S, L.shoulderHalfW + 0.11 * S);
    candle.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
    lidOffset.add(candle);
    candleGeo.dispose();

    const flameGeo = makeFaceted(new THREE.ConeGeometry(0.013 * S, 0.036 * S, 6));
    const flame = makeMesh('coffin_candle_flame', flameGeo, matGem, false);
    flame.position.set(-0.58 * S, lidFrameTopY + 0.116 * S, L.shoulderHalfW + 0.11 * S);
    lidOffset.add(flame);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, velvetFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidFrameTopY + 0.028 * S, L.shoulderHalfW], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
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