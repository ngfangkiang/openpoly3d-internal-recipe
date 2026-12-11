// Asset: stone_wellhead_cover | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stone_wellhead_cover',
  name: 'Stone Wellhead Cover',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_luminaire'],
  sceneTags: ['dungeon', 'well', 'wellhead', 'stone', 'cover', 'hatch', 'medieval', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow stone well shaft above the waterline for buckets, relics, or status VFX',
    top_stack: 'Center top of the hinged wellhead cover for stacking small props or lanterns',
    slot_1: 'Front-right stone plinth ledge for resting a bucket, jug, or small pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'crypt_basalt', 'sandstone_courtyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.74,
      step: 0.02
    },
    hasLanternPost: {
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
      label: 'Mossy Granite Wellhead',
      values: { colorway: 'mossy_granite', accentColor: '', wellRadius: 0.58, hasLanternPost: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Hatch',
      values: { colorway: 'crypt_basalt', accentColor: '', wellRadius: 0.48, hasLanternPost: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Courtyard Wellhead',
      values: { colorway: 'sandstone_courtyard', accentColor: '', wellRadius: 0.74, hasLanternPost: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Well',
      values: { colorway: 'crypt_basalt', accentColor: '#00E5FF', wellRadius: 0.60, hasLanternPost: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Sandstone Wellhead',
      values: { colorway: 'sandstone_courtyard', accentColor: '#FF9E2C', wellRadius: 0.66, hasLanternPost: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_well_bucket',
    'dungeon_iron_grate',
    'cobblestone_lantern_post',
    'mossy_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'crypt_basalt', 'sandstone_courtyard'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wellRadius = clamp(options.wellRadius, 0.48, 0.74, 0.58);
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wellRadius, hasLanternPost, openAmount, nightMode, scale: scaleVal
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
      stone: '#7A828E', stoneDark: '#58606C', wood: '#8A5B36', iron: '#3A414A',
      brass: '#D4A24C', moss: '#4A8C4A', water: '#1E4E68', gem: '#FF9E2C', rope: '#C8A978'
    },
    crypt_basalt: {
      stone: '#525964', stoneDark: '#383E47', wood: '#5C4332', iron: '#2C323B',
      brass: '#9EA8B8', moss: '#3B6E5C', water: '#173A52', gem: '#00E5FF', rope: '#9E8B70'
    },
    sandstone_courtyard: {
      stone: '#C6A87D', stoneDark: '#9A7D56', wood: '#9C6B3F', iron: '#433D38',
      brass: '#E2B252', moss: '#658F46', water: '#24667A', gem: '#FF9E2C', rope: '#D8BC8E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const accentHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rOuter = wellRadius * S;
  const wallThick = Math.max(0.11 * S, rOuter * 0.22);
  const rInner = rOuter - wallThick;
  const rPlinth = rOuter + 0.095 * S;
  const plinthH = 0.095 * S;
  const curbH = 0.56 * S;
  const copingH = 0.09 * S;
  const curbTopY = plinthH + curbH;
  const rimTopY = curbTopY + copingH;
  const rCoping = rOuter + 0.052 * S;
  const rCover = rOuter + 0.014 * S;
  const lidThick = 0.044 * S;
  const plankThick = 0.028 * S;
  const strapThick = 0.016 * S;
  const bossH = 0.028 * S;
  const rBoss = rCover * 0.27;
  const lidTopY = lidThick + plankThick + bossH;
  const lidHingeY = rimTopY;
  const lidHingeZ = -rCover;
  const waterY = plinthH + 0.14 * S;
  const postX = rOuter + 0.095 * S;
  const postZ = -0.06 * S;
  const postTopY = rimTopY + 0.74 * S;
  const L = strictLayout({
    S, rOuter, wallThick, rInner, rPlinth, plinthH, curbH, copingH,
    curbTopY, rimTopY, rCoping, rCover, lidThick, plankThick, strapThick,
    bossH, rBoss, lidTopY, lidHingeY, lidHingeZ, waterY, postX, postZ, postTopY,
    hasLanternPost
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_well_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_well_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_well_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_well_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matMoss = makeMat('mat_well_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matRope = makeMat('mat_well_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matWater = makeMat('mat_well_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.24,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.35 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.35
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_well_gem', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const aHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
    if (matByName.mat_well_iron) matByName.mat_well_iron.color.set(p.iron);
    if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
    if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
    if (matByName.mat_well_rope) matByName.mat_well_rope.color.set(p.rope);
    if (matByName.mat_well_water) {
      matByName.mat_well_water.color.set(p.water);
      setDayEmissive(matByName.mat_well_water, p.water, 0.04);
      setNightEmissive(matByName.mat_well_water, p.water, 0.35);
    }
    if (matByName.mat_well_gem) {
      matByName.mat_well_gem.color.set(aHex);
      setDayEmissive(matByName.mat_well_gem, aHex, 0.20);
      setNightEmissive(matByName.mat_well_gem, aHex, 1.45);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(aHex);
      setDayEmissive(matByName.mat_lantern_flame, aHex, 0.25);
      setNightEmissive(matByName.mat_lantern_flame, aHex, 1.65);
    }
  });

  // 1. Stepped stone plinth & hollow masonry wellhead drum (watertight lathe)
  const segRadial = lodSeg(24, 14);
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth - 0.022 * S, L.plinthH],
    [L.rInner, L.plinthH],
    [0, L.plinthH]
  ], segRadial, null, 38));
  const plinthMesh = markNamedPart(makeMesh('well_stone_plinth', plinthGeo, matStoneDark));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rOuter + 0.016 * S, L.plinthH - 0.01 * S],
    [L.rOuter, L.plinthH + L.curbH * 0.16],
    [L.rOuter - 0.008 * S, L.plinthH + L.curbH * 0.85],
    [L.rOuter + 0.010 * S, L.curbTopY + 0.012 * S],
    [L.rInner, L.curbTopY + 0.012 * S],
    [L.rInner, L.waterY - 0.02 * S],
    [0, L.waterY - 0.02 * S]
  ], segRadial, null, 40));
  const drumMesh = markNamedPart(makeMesh('well_masonry_drum', drumGeo, matStone));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.006 * S, 0],
    [L.rInner - 0.006 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(18, 12));
  const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 2. Sculpted ashlar masonry courses around the drum (big-medium-small stone relief)
  const blockCount = 10;
  const blockW = (2 * Math.PI * L.rOuter) / blockCount * 0.84;
  const blockH = L.curbH * 0.36;
  const blockD = 0.068 * S;
  const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW, blockH, blockD, 0.014 * S, 2, smooth));
  for (let row = 0; row < 2; row++) {
    const rowY = L.plinthH + (row === 0 ? L.curbH * 0.25 : L.curbH * 0.68);
    const angleShift = row === 1 ? Math.PI / blockCount : 0;
    for (let i = 0; i < blockCount; i++) {
      const ang = (i / blockCount) * Math.PI * 2 + angleShift;
      const radialJitter = (rand() - 0.5) * 0.010 * S;
      const rPos = L.rOuter - blockD * 0.24 + radialJitter;
      const stoneMat = (i + row) % 3 === 0 ? matStoneDark : matStone;
      const blk = makeMesh(`well_ashlar_r${row}_${i}`, ashlarGeo, stoneMat);
      blk.position.set(Math.sin(ang) * rPos, rowY, Math.cos(ang) * rPos);
      blk.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
      animGroup.add(blk);
    }
  }
  ashlarGeo.dispose();

  // 3. Carved stone coping rim ring with recessed cover seat
  const copingSegs = 8;
  const copingBlockW = (2 * Math.PI * L.rCoping) / copingSegs * 0.90;
  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingBlockW, L.copingH, L.wallThick + 0.062 * S, 0.015 * S, 2, smooth));
  const rCopingMid = (L.rCoping + L.rInner) * 0.5;
  for (let i = 0; i < copingSegs; i++) {
    const ang = (i / copingSegs) * Math.PI * 2 + Math.PI / copingSegs;
    const cap = makeMesh(`well_coping_stone_${i}`, copingGeo, i % 2 === 0 ? matStone : matStoneDark);
    cap.position.set(Math.sin(ang) * rCopingMid, L.curbTopY + L.copingH * 0.5, Math.cos(ang) * rCopingMid);
    cap.rotation.set(0, ang, (rand() - 0.5) * 0.02);
    animGroup.add(cap);
  }
  copingGeo.dispose();

  // 4. Forged iron tension hoops, rivets & rear turnbuckle clasp
  const hoopGeo = new THREE.TorusGeometry(L.rOuter + 0.022 * S, 0.014 * S, 8, lodSeg(26, 16));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [hIdx, hy] of [[1, L.plinthH + L.curbH * 0.46], [2, L.plinthH + L.curbH * 0.88]]) {
    const hoop = markNamedPart(makeMesh(`well_iron_hoop_${hIdx}`, hoopGeo, matIron));
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    for (let r = 0; r < 8; r++) {
      const ang = (r / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`well_hoop_${hIdx}_rivet_${r}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(ang) * (L.rOuter + 0.032 * S), hy, Math.cos(ang) * (L.rOuter + 0.032 * S));
      animGroup.add(riv);
    }
  }
  hoopGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rearClasp = markNamedPart(makeMesh('well_rear_turnbuckle', claspGeo, matIron));
  rearClasp.position.set(0, L.plinthH + L.curbH * 0.46, -(L.rOuter + 0.022 * S));
  animGroup.add(rearClasp);
  claspGeo.dispose();

  // 5. Front carved stone nameplate + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.052 * S, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('well_front_plaque', plaqueGeo, matStoneDark));
  plaqueMesh.position.set(0, L.plinthH + L.curbH * 0.46, L.rOuter + 0.018 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_well_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A404A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELL IV', w * 0.5, h * 0.42, w - 40);
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.37, h * 0.62, w * 0.50, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.63, h * 0.82, w * 0.76, h * 0.72);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.12 });
  mountSurfaceDecal('well_front_plaque_decal', plaqueMesh, matPlaqueDecal, [0.22 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear coping hinge knuckles (mechanical bridge into lid_pivot)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.088 * S, 0.010 * S, 1, 2.8));
  const pinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.095 * S, 10);
  const hingeOffsetX = L.rCover * 0.42;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knk = makeMesh(`well_hinge_knuckle_${tag}`, knuckleGeo, matIron);
    knk.position.set(sx * hingeOffsetX, L.rimTopY - 0.018 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(knk);

    const pin = makeMesh(`well_hinge_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * hingeOffsetX, L.rimTopY + 0.006 * S, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // 7. Hinged heavy timber-and-iron wellhead cover (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const slabGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCover - 0.018 * S, 0],
    [L.rCover, L.lidThick * 0.25],
    [L.rCover, L.lidThick * 0.78],
    [L.rCover - 0.016 * S, L.lidThick],
    [0, L.lidThick]
  ], segRadial, null, 38));
  const slabMesh = markNamedPart(makeMesh('well_cover_slab', slabGeo, matStoneDark));
  slabMesh.position.set(0, 0, L.rCover);
  lidOffset.add(slabMesh);
  slabGeo.dispose();

  // Cross-braced oak cover planks trimmed strictly inside the circular iron rim
  const plankCount = 5;
  const plankD = L.rCover * 0.25;
  const plankSpan = L.rCover * 0.86;
  const rPlankLimit = L.rCover * 0.93;
  for (let p = 0; p < plankCount; p++) {
    const frac = (p / (plankCount - 1)) * 2 - 1;
    const zOff = frac * plankSpan * 0.76;
    const outerZ = Math.abs(zOff) + plankD * 0.5;
    const halfW = Math.sqrt(Math.max(0.01, rPlankLimit * rPlankLimit - outerZ * outerZ));
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(halfW * 2, L.plankThick, plankD * 0.90, 0.008 * S, 1, 2.6));
    const pMesh = makeMesh(`well_cover_plank_${p + 1}`, pGeo, matWood);
    pMesh.position.set(0, L.lidThick + L.plankThick * 0.5 - 0.004 * S, L.rCover + zOff);
    lidOffset.add(pMesh);
    pGeo.dispose();
  }

  // Outer forged iron rim band around cover perimeter
  const rimBandGeo = new THREE.TorusGeometry(L.rCover - 0.004 * S, 0.022 * S, 8, lodSeg(26, 16));
  const rimBand = markNamedPart(makeMesh('well_cover_iron_rim', rimBandGeo, matIron));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.lidThick * 0.65, L.rCover);
  lidOffset.add(rimBand);
  rimBandGeo.dispose();

  // Twin forged hinge straps spanning across the planks
  const strapLen = L.rCover * 1.56;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.strapThick, strapLen, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`well_cover_strap_${tag}`, strapGeo, matIron));
    strap.position.set(sx * hingeOffsetX, L.lidThick + L.plankThick + L.strapThick * 0.5 - 0.004 * S, strapLen * 0.5 + 0.02 * S);
    lidOffset.add(strap);

    for (const rFrac of [0.16, 0.42, 0.68, 0.90]) {
      const riv = makeMesh(`well_strap_${tag}_rivet_${Math.round(rFrac * 100)}`, rivetGeo, matBrass);
      riv.position.set(sx * hingeOffsetX, L.lidThick + L.plankThick + L.strapThick, strapLen * rFrac + 0.02 * S);
      lidOffset.add(riv);
    }
  }
  strapGeo.dispose();

  // Center circular carved stone/brass medallion boss + circular decal (top-down focal detail)
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss, L.bossH * 0.68],
    [L.rBoss - 0.012 * S, L.bossH],
    [0, L.bossH]
  ], lodSeg(18, 12), null, 38));
  const bossMesh = markNamedPart(makeMesh('well_cover_boss', bossGeo, matBrass));
  bossMesh.position.set(0, L.lidThick + L.plankThick - 0.004 * S, L.rCover);
  lidOffset.add(bossMesh);
  bossGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_well_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2E343E',
      primaryColor: '#D4A24C',
      accentColor: '#8FD3F4'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });
  const medallionDiam = (L.rBoss - 0.012 * S) * 1.78;
  mountSurfaceDecal('well_cover_medallion_decal', bossMesh, matMedallion, [medallionDiam, medallionDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Front heavy pull ring, escutcheon hasp & glowing ward gem (high-contrast affordance)
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.048 * S], [0.062 * S, 0.048 * S], [0.048 * S, -0.056 * S], [0, -0.082 * S], [-0.048 * S, -0.056 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const haspMesh = markNamedPart(makeMesh('well_cover_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, L.lidThick * 0.35, L.rCover * 2 + 0.010 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  const pullRing = markNamedPart(makeMesh('well_cover_pull_ring', pullRingGeo, matIron));
  pullRing.rotation.x = 0.28;
  pullRing.position.set(0, -0.032 * S, L.rCover * 2 + 0.032 * S);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('well_cover_ward_gem', gemGeo, matGem, false));
  lockGem.position.set(0, L.lidThick * 0.48, L.rCover * 2 + 0.026 * S);
  lidOffset.add(lockGem);
  gemGeo.dispose();

  // 8. Conditional wrought-iron side lantern post & hanging luminaire (outside lid sweep arc!)
  if (L.hasLanternPost) {
    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.095 * S, 0.012 * S, 1, 2.8));
    const postBase = markNamedPart(makeMesh('well_lantern_post_base', baseCollarGeo, matIron));
    postBase.position.set(L.postX, L.plinthH + 0.045 * S, L.postZ);
    animGroup.add(postBase);
    baseCollarGeo.dispose();

    const goosePoints = [
      [L.postX, L.plinthH + 0.02 * S, L.postZ],
      [L.postX, L.rimTopY + 0.18 * S, L.postZ],
      [L.postX + 0.01 * S, L.postTopY - 0.10 * S, L.postZ],
      [L.postX + 0.10 * S, L.postTopY + 0.02 * S, L.postZ + 0.04 * S],
      [L.postX + 0.22 * S, L.postTopY - 0.04 * S, L.postZ + 0.07 * S]
    ];
    const postGeo = makeTaperedTube(goosePoints, [0.028 * S, 0.024 * S, 0.020 * S, 0.017 * S, 0.014 * S], 18, 10, {
      capEnds: true
    });
    const postMesh = markNamedPart(makeMesh('well_lantern_stanchion', postGeo, matIron));
    animGroup.add(postMesh);
    postGeo.dispose();

    makeStrutBetween(
      'well_post_wall_brace',
      [L.rOuter - 0.02 * S, L.curbTopY - 0.06 * S, L.postZ],
      [L.postX, L.curbTopY - 0.02 * S, L.postZ],
      0.016 * S, matIron, { embed: 0.016 * S, parent: animGroup }
    );

    const hookPos = [L.postX + 0.22 * S, L.postTopY - 0.04 * S, L.postZ + 0.07 * S];
    const lanTopY = hookPos[1] - 0.09 * S;
    const lanH = 0.21 * S;
    const rLantern = 0.068 * S;

    makeStrutBetween('well_lantern_chain', hookPos, [hookPos[0], lanTopY, hookPos[2]], 0.008 * S, matBrass, {
      embed: 0.012 * S, parent: animGroup
    });

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.72, 0.055 * S],
      [0.018 * S, 0.082 * S],
      [0, 0.082 * S]
    ], 8, null, 35));
    const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(hookPos[0], lanTopY - 0.072 * S, hookPos[2]);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 0.92, 0],
      [rLantern * 1.06, 0.036 * S],
      [0, 0.036 * S]
    ], 8, null, 35));
    const lanBase = makeMesh('well_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(hookPos[0], lanTopY - 0.072 * S - lanH, hookPos[2]);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.78, 0],
      [rLantern * 0.88, lanH * 0.5],
      [rLantern * 0.78, lanH],
      [0, lanH]
    ], 10);
    const lanGlass = markNamedPart(makeMesh('well_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(hookPos[0], lanTopY - 0.072 * S - lanH + 0.018 * S, hookPos[2]);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(rLantern * 0.42, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.78, scaleY: 1.42, scaleZ: 0.78, seed: 13
    });
    const flameMesh = markNamedPart(makeMesh('well_lantern_flame', flameGeo, matFlame, false));
    flameMesh.position.set(hookPos[0], lanTopY - 0.072 * S - lanH * 0.48, hookPos[2]);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = hookPos[0] + Math.cos(ca) * rLantern * 0.96;
      const cz = hookPos[2] + Math.sin(ca) * rLantern * 0.96;
      makeStrutBetween(
        `well_lantern_bar_${c + 1}`,
        [cx, lanTopY - 0.072 * S - lanH + 0.02 * S, cz],
        [cx, lanTopY - 0.072 * S, cz],
        0.007 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
      );
    }

    // Coiled rope bundle resting on the opposite plinth ledge for asymmetric storytelling
    const ropeX = -(L.rPlinth - 0.075 * S) * 0.56;
    const ropeZ = (L.rPlinth - 0.075 * S) * 0.80;
    const ropeGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16);
    for (let t = 0; t < 2; t++) {
      const coil = makeMesh(`well_rope_coil_${t + 1}`, ropeGeo, matRope);
      coil.rotation.x = Math.PI / 2;
      coil.position.set(ropeX, L.plinthH + 0.014 * S + t * 0.028 * S, ropeZ);
      animGroup.add(coil);
    }
    ropeGeo.dispose();
  }

  // 9. Stylized moss tufts along the plinth-to-drum seam
  const mossSpots = [
    [0.52, 0.14, 0.068],
    [2.18, 0.12, 0.075],
    [4.05, 0.15, 0.062],
    [5.35, 0.11, 0.056]
  ];
  for (const [mIdx, [ang, hScale, mRad]] of mossSpots.entries()) {
    const mGeo = makeSmoothBlob(mRad * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 21 + mIdx
    });
    const moss = makeMesh(`well_moss_tuft_${mIdx + 1}`, mGeo, matMoss);
    moss.position.set(Math.sin(ang) * (L.rOuter + 0.018 * S), L.plinthH + hScale * 0.18 * S, Math.cos(ang) * (L.rOuter + 0.018 * S));
    moss.rotation.y = ang;
    animGroup.add(moss);
    mGeo.dispose();
  }

  rivetGeo.dispose();

  // 10. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.rCover], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rPlinth - 0.05 * S) * 0.72, L.plinthH, -(L.rPlinth - 0.05 * S) * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wellhead_body',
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