// Asset: stone_fire_pit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Multi-tier sculpted cobble stone fire pit with ember hearth, split firewood tepee, optional forged iron cooking grate, and spare kindling stack.
// Archetype: interactive_prop | Rig: static_diorama | Align: bottom-only

export const meta = {
  id: 'stone_fire_pit',
  name: 'Stone Fire Pit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'cooking_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'firepit', 'campfire', 'stone', 'hearth', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center cooking surface above the grate or hearth for kettles, skillets, or stew pots',
    interior_socket: 'Center of the glowing ember bed for fire, smoke, or spark particle emitters',
    slot_1: 'Flat front hearth flagstone ledge for placing a camp mug, tinderbox, or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'river_cobble',
      options: ['river_cobble', 'granite_hearth', 'volcanic_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    stoneTiers: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCookingGrate: {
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
      label: 'River Cobble Campfire',
      values: { colorway: 'river_cobble', accentColor: '', pitRadius: 0.68, stoneTiers: 2, hasCookingGrate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Trail Fire Ring',
      values: { colorway: 'granite_hearth', accentColor: '', pitRadius: 0.52, stoneTiers: 1, hasCookingGrate: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lodge Hearth Pit',
      values: { colorway: 'granite_hearth', accentColor: '', pitRadius: 0.86, stoneTiers: 3, hasCookingGrate: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Ember Hearth',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF6A1A', pitRadius: 0.72, stoneTiers: 2, hasCookingGrate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Basalt Brazier',
      values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', pitRadius: 0.64, stoneTiers: 3, hasCookingGrate: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_cast_iron_pot',
    'split_firewood_rack',
    'wooden_camp_log_bench',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['river_cobble', 'granite_hearth', 'volcanic_basalt'], 'river_cobble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.52, 0.88, 0.68);
  const stoneTiers = clampInt(options.stoneTiers, 1, 3, 2);
  const hasCookingGrate = options.hasCookingGrate !== undefined ? Boolean(options.hasCookingGrate) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, stoneTiers, hasCookingGrate, nightMode, scale: scaleVal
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
    river_cobble:    { stoneA: '#858B94', stoneB: '#6E7278', soil: '#6D5843', ash: '#383A3F', wood: '#8E5E36', char: '#322924', iron: '#383E46', brass: '#D4A24C', ember: '#FF6B1A', flame: '#FF9E2C' },
    granite_hearth:  { stoneA: '#9DA3AB', stoneB: '#7D848F', soil: '#75634D', ash: '#3E4147', wood: '#9C6B3F', char: '#362D27', iron: '#434B54', brass: '#DFB054', ember: '#FF7A24', flame: '#FFB338' },
    volcanic_basalt: { stoneA: '#555A63', stoneB: '#3F444D', soil: '#4D443E', ash: '#2B2D32', wood: '#70492B', char: '#272220', iron: '#2E333B', brass: '#C99642', ember: '#FF5714', flame: '#FF8C1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.river_cobble;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const padH = 0.028 * S;
  const rPad = rPit + 0.24 * S;
  const tierH = 0.135 * S;
  const stoneDepth = 0.175 * S;
  const wallTopY = padH + stoneTiers * (tierH - 0.014 * S) + 0.014 * S;
  const rInner = Math.max(0.24 * S, rPit - stoneDepth * 0.56);
  const emberTopY = padH + 0.075 * S;
  const grateY = wallTopY + 0.16 * S;
  const rGrate = Math.min(rInner * 0.92, 0.34 * S);
  const postX = -rPit * 0.82;
  const postZ = -rPit * 0.62;
  const postTopY = grateY + 0.28 * S;
  const stoneSmooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rPit, padH, rPad, tierH, stoneDepth, wallTopY, rInner,
    emberTopY, grateY, rGrate, postX, postZ, postTopY, stoneSmooth,
    stoneTiers, hasCookingGrate
  });

  const matStoneA = makeMat('mat_pit_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_pit_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_pit_soil', 'primary_surface', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_pit_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.94, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_pit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matChar = makeMat('mat_pit_char', 'wood_natural', {
    color: pal.char, roughness: 0.85, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_pit_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_pit_ember', 'emissive_core', {
    color: emberHex, roughness: 0.50, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_pit_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.10 : 0.68,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.68,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.river_cobble;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_pit_stone_a) matByName.mat_pit_stone_a.color.set(p.stoneA);
    if (matByName.mat_pit_stone_b) matByName.mat_pit_stone_b.color.set(p.stoneB);
    if (matByName.mat_pit_soil) matByName.mat_pit_soil.color.set(p.soil);
    if (matByName.mat_pit_ash) matByName.mat_pit_ash.color.set(p.ash);
    if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
    if (matByName.mat_pit_char) matByName.mat_pit_char.color.set(p.char);
    if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
    if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
    if (matByName.mat_pit_ember) {
      matByName.mat_pit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pit_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_pit_ember, eHex, 1.85);
    }
    if (matByName.mat_pit_flame_core) {
      matByName.mat_pit_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_pit_flame_core, fHex, 0.68);
      setNightEmissive(matByName.mat_pit_flame_core, fHex, 2.10);
    }
  });

  // 1. Ground Earth Apron & Ash Bed
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.97, L.padH * 0.65],
    [L.rPad * 0.88, L.padH],
    [0, L.padH]
  ], 20);
  const earthPad = markNamedPart(makeMesh('pit_earth_pad', padGeo, matSoil));
  animGroup.add(earthPad);
  padGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rInner * 0.98, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('pit_ash_bed', ashGeo, matAsh));
  ashBed.position.set(0, L.padH + 0.025 * S, 0);
  animGroup.add(ashBed);
  ashGeo.dispose();

  // 2. Multi-Tier Staggered Cobble Stone Masonry Ring
  const stonesPerRing = Math.max(9, Math.min(13, Math.round((2 * Math.PI * L.rPit) / (0.36 * S))));
  const arcStep = (Math.PI * 2) / stonesPerRing;
  const stoneWBase = (2 * Math.PI * L.rPit) / stonesPerRing * 0.96;

  for (let tier = 0; tier < L.stoneTiers; tier++) {
    const tierY = L.padH + tier * (L.tierH - 0.014 * S) + L.tierH * 0.5 - 0.010 * S;
    const tierRadius = L.rPit - tier * 0.010 * S;
    const angleOffset = (tier % 2) * (arcStep * 0.5);

    for (let i = 0; i < stonesPerRing; i++) {
      const ang = angleOffset + i * arcStep + (rand() - 0.5) * 0.05;
      const wVar = stoneWBase * (0.90 + rand() * 0.16);
      const hVar = L.tierH * (0.92 + rand() * 0.14);
      const dVar = L.stoneDepth * (0.92 + rand() * 0.16);
      const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(wVar, hVar, dVar, 0.032 * S, 1, L.stoneSmooth, 0.93));
      const matPick = (i + tier) % 2 === 0 ? matStoneA : matStoneB;
      const stone = makeMesh(`pit_stone_t${tier + 1}_${i + 1}`, sGeo, matPick);
      stone.position.set(Math.sin(ang) * tierRadius, tierY, Math.cos(ang) * tierRadius);
      stone.rotation.set((rand() - 0.5) * 0.07, ang, (rand() - 0.5) * 0.06);
      if (tier === 0 && i === 0) markNamedPart(stone);
      animGroup.add(stone);
      sGeo.dispose();
    }
  }

  // Asymmetric Front Hearth Flagstone Ledge (+Z, slightly right)
  const slabW = 0.44 * S;
  const slabH = 0.088 * S;
  const slabD = 0.26 * S;
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabD, 0.022 * S, 1, 2.45, 0.96));
  const hearthSlab = markNamedPart(makeMesh('pit_hearth_slab', slabGeo, matStoneA));
  hearthSlab.position.set(0.14 * S, L.padH + slabH * 0.5 - 0.008 * S, L.rPit + L.stoneDepth * 0.36);
  hearthSlab.rotation.y = 0.18;
  animGroup.add(hearthSlab);
  slabGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_pit_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3A2E24';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.50, w * 0.5, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.50, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.87, w * 0.54);
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.45, clipCircle: true });
  mountSurfaceDecal('pit_emblem_decal', hearthSlab, matEmblemDecal, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.11 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Glowing Ember Chunks & Criss-Crossed Split Firewood Tepee
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  const emberCoords = [
    [0.00, 0.02, 0.00, 1.25],
    [-0.12, 0.01, 0.08, 0.95],
    [0.13, 0.01, 0.06, 1.05],
    [-0.08, 0.01, -0.11, 0.90],
    [0.10, 0.01, -0.09, 1.00],
    [0.02, 0.02, 0.13, 0.85]
  ];
  for (let ei = 0; ei < emberCoords.length; ei++) {
    const [ex, ey, ez, es] = emberCoords[ei];
    const coal = makeMesh(`pit_ember_coal_${ei + 1}`, emberGeo, matEmber, false);
    coal.position.set(ex * S, L.emberTopY + ey * S, ez * S);
    coal.scale.set(es * 1.15, es * 0.65, es);
    coal.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(coal);
  }
  emberGeo.dispose();

  const logCount = 5;
  const rLogSpan = L.rInner * 0.78;
  for (let li = 0; li < logCount; li++) {
    const ang = (li / logCount) * Math.PI * 2 + 0.35;
    const xOut = Math.sin(ang) * rLogSpan;
    const zOut = Math.cos(ang) * rLogSpan;
    const xTip = Math.sin(ang + Math.PI * 0.88) * (0.07 * S);
    const zTip = Math.cos(ang + Math.PI * 0.88) * (0.07 * S);
    const yTip = L.emberTopY + (0.20 + (li % 2) * 0.045) * S;
    const logPts = [
      [xOut, L.padH + 0.028 * S, zOut],
      [(xOut + xTip) * 0.5, L.emberTopY + 0.10 * S, (zOut + zTip) * 0.5],
      [xTip, yTip, zTip]
    ];
    const logGeo = makeTaperedTube(logPts, [0.044 * S, 0.040 * S, 0.032 * S], 8, 8, { capEnds: true });
    const logMesh = makeMesh(`pit_firewood_log_${li + 1}`, logGeo, li % 2 === 0 ? matWood : matChar);
    if (li === 0) markNamedPart(logMesh);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 4. Energy Core Pivot + Stylized Sculpted Flames
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emberTopY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 1.6 }
  }));

  const flameSpecs = [
    { name: 'pit_flame_main', pts: [[0, 0, 0], [0.025 * S, 0.14 * S, 0.015 * S], [-0.018 * S, 0.28 * S, -0.012 * S], [0.008 * S, 0.38 * S, 0.006 * S]], r: [0.068 * S, 0.076 * S, 0.038 * S, 0.006 * S] },
    { name: 'pit_flame_l', pts: [[0.065 * S, 0, 0.025 * S], [0.095 * S, 0.10 * S, 0.035 * S], [0.055 * S, 0.22 * S, 0.015 * S]], r: [0.045 * S, 0.048 * S, 0.006 * S] },
    { name: 'pit_flame_r', pts: [[-0.060 * S, 0, -0.030 * S], [-0.088 * S, 0.11 * S, -0.020 * S], [-0.045 * S, 0.24 * S, -0.008 * S]], r: [0.044 * S, 0.046 * S, 0.006 * S] }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeTaperedTube(fs.pts, fs.r, 8, 7, { capEnds: true });
    const fMesh = makeMesh(fs.name, fGeo, matFlame, false);
    if (fs.name === 'pit_flame_main') markNamedPart(fMesh);
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  // 5. Optional Forged Iron Swivel Cooking Grate
  if (L.hasCookingGrate) {
    const rPost = 0.024 * S;
    const postGeo = makeLatheProfile([
      [0, L.padH * 0.5],
      [rPost * 1.45, L.padH * 0.5],
      [rPost * 1.30, L.wallTopY + 0.03 * S],
      [rPost, L.wallTopY + 0.06 * S],
      [rPost, L.postTopY - 0.05 * S],
      [rPost * 1.55, L.postTopY - 0.03 * S],
      [rPost * 1.35, L.postTopY],
      [0, L.postTopY + 0.025 * S]
    ], 12);
    const gratePost = markNamedPart(makeMesh('pit_grate_post', postGeo, matIron));
    gratePost.position.set(L.postX, 0, L.postZ);
    animGroup.add(gratePost);
    postGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.022 * S],
      [rPost * 1.65, -0.022 * S],
      [rPost * 1.75, 0],
      [rPost * 1.65, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const postCollar = makeMesh('pit_grate_collar', collarGeo, matBrass);
    postCollar.position.set(L.postX, L.grateY, L.postZ);
    animGroup.add(postCollar);
    collarGeo.dispose();

    const armGeo = makeTaperedTube([
      [L.postX, L.grateY, L.postZ],
      [L.postX * 0.52, L.grateY, L.postZ * 0.52],
      [-L.rGrate * 0.72, L.grateY, -L.rGrate * 0.54]
    ], [0.018 * S, 0.015 * S, 0.014 * S], 8, 8, { capEnds: true });
    const grateArm = markNamedPart(makeMesh('pit_grate_arm', armGeo, matIron));
    animGroup.add(grateArm);
    armGeo.dispose();

    // Diagonal brace strut from upper post to cantilever arm
    makeStrutBetween(
      'pit_grate_brace',
      [L.postX, L.postTopY - 0.06 * S, L.postZ],
      [L.postX * 0.45, L.grateY, L.postZ * 0.45],
      [0.011 * S, 0.011 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const ringMesh = markNamedPart(makeMesh('pit_grate_ring', new THREE.TorusGeometry(L.rGrate, 0.013 * S, 8, 22), matIron));
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, L.grateY, 0);
    animGroup.add(ringMesh);

    const barCount = 5;
    for (let bi = 0; bi < barCount; bi++) {
      const frac = (bi / (barCount - 1)) * 2 - 1;
      const offsetX = frac * (L.rGrate * 0.74);
      const halfChord = Math.sqrt(Math.max(0.001, L.rGrate * L.rGrate - offsetX * offsetX));
      makeStrutBetween(
        `pit_grate_bar_${bi + 1}`,
        [offsetX, L.grateY, -halfChord],
        [offsetX, L.grateY, halfChord],
        [0.0075 * S, 0.0075 * S],
        matIron,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Swivel handle with wooden grip extending over front-right rim
    makeStrutBetween(
      'pit_grate_handle_rod',
      [L.rGrate * 0.94, L.grateY, 0],
      [L.rGrate + 0.16 * S, L.grateY + 0.03 * S, 0],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const gripGeo = makeLatheProfile([
      [0, -0.065 * S],
      [0.019 * S, -0.060 * S],
      [0.022 * S, 0],
      [0.019 * S, 0.060 * S],
      [0, 0.065 * S]
    ], 10);
    const handleGrip = makeMesh('pit_grate_handle_grip', gripGeo, matWood);
    handleGrip.rotation.z = -Math.PI * 0.5 + 0.18;
    handleGrip.position.set(L.rGrate + 0.21 * S, L.grateY + 0.04 * S, 0);
    animGroup.add(handleGrip);
    gripGeo.dispose();
  }

  // 6. Back-Right Spare Kindling Stack (Pyramid Packed) + Forged Fire Poker
  const rSpare = 0.044 * S;
  const spareLen = 0.34 * S;
  const stackCx = L.rPit * 0.78;
  const stackCz = -L.rPit * 0.84;
  const stackYaw = -0.58;
  const spareOffsets = [
    [-rSpare * 1.05, rSpare],
    [rSpare * 1.05, rSpare],
    [0, rSpare + rSpare * Math.sqrt(3)]
  ];
  const spareGeo = makeLatheProfile([
    [0, -spareLen * 0.5],
    [rSpare, -spareLen * 0.48],
    [rSpare * 0.96, 0],
    [rSpare, spareLen * 0.48],
    [0, spareLen * 0.5]
  ], 10);
  const cosY = Math.cos(stackYaw);
  const sinY = Math.sin(stackYaw);

  for (let si = 0; si < spareOffsets.length; si++) {
    const [lx, ly] = spareOffsets[si];
    const log = makeMesh(`pit_spare_log_${si + 1}`, spareGeo, matWood);
    log.position.set(stackCx + lx * cosY, L.padH + ly - 0.006 * S, stackCz - lx * sinY);
    log.rotation.set(Math.PI * 0.5, 0, -stackYaw);
    if (si === 0) markNamedPart(log);
    animGroup.add(log);
  }
  spareGeo.dispose();

  const strapPts = [];
  const strapCount = 12;
  for (let k = 0; k < strapCount; k++) {
    const a = (k / strapCount) * Math.PI * 2;
    const sx = Math.cos(a) * (rSpare * 2.15);
    const sy = Math.sin(a) * (rSpare * 1.65) + rSpare * 1.55;
    strapPts.push([stackCx + sx * cosY, L.padH + Math.max(0.01 * S, sy), stackCz - sx * sinY]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45 });
  const strapMesh = makeMesh('pit_spare_strap', strapGeo, matLeather);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // Forged Iron Fire Poker leaning cleanly against front-left stone rim
  const pokerBot = [-L.rPit * 0.92, L.padH + 0.012 * S, L.rPit * 0.68];
  const pokerTop = [-L.rPit * 0.58, L.wallTopY + 0.14 * S, L.rPit * 0.56];
  const pokerShaft = markNamedPart(makeStrutBetween('pit_fire_poker', pokerBot, pokerTop, [0.009 * S, 0.009 * S], matIron, {
    embed: 0.006 * S, radialSeg: 8, parent: animGroup
  }));
  const pommelGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  const pokerPommel = makeMesh('pit_poker_pommel', pommelGeo, matBrass);
  pokerPommel.position.set(pokerTop[0], pokerTop[1], pokerTop[2]);
  animGroup.add(pokerPommel);
  pommelGeo.dispose();
  if (!pokerShaft) markNamedPart(pokerPommel);

  // 7. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.hasCookingGrate ? L.grateY + 0.015 * S : L.emberTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.emberTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.22 * S, L.padH + slabH - 0.008 * S, L.rPit + L.stoneDepth * 0.36], [0, 0.18, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fire_pit_base',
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