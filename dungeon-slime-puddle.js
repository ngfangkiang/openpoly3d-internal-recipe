// Asset: dungeon_slime_puddle | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Grounded dungeon floor slime hazard with faceted flagstones, bubbling ooze, and sunken relics.

export const meta = {
  id: 'dungeon_slime_puddle',
  name: 'Dungeon Slime Puddle',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_zone', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'slime', 'puddle', 'acid', 'hazard', 'ooze', 'trap', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center surface of the slime puddle for rising poison fumes or status VFX',
    interior_socket: 'Submerged slime core anchor for bubbling splash FX or floating loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'toxic_emerald',
      options: ['toxic_emerald', 'arcane_violet', 'magma_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    puddleRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    bubbleCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    hasSunkenLoot: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Toxic Emerald Puddle',
      values: { colorway: 'toxic_emerald', accentColor: '', puddleRadius: 0.78, bubbleCount: 6, hasSunkenLoot: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Dormant Ooze',
      values: { colorway: 'toxic_emerald', accentColor: '', puddleRadius: 0.55, bubbleCount: 3, hasSunkenLoot: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Boiling Mire',
      values: { colorway: 'magma_amber', accentColor: '', puddleRadius: 1.05, bubbleCount: 9, hasSunkenLoot: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Arcane Pool',
      values: { colorway: 'arcane_violet', accentColor: '#00E5FF', puddleRadius: 0.85, bubbleCount: 7, hasSunkenLoot: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Acid Spill',
      values: { colorway: 'magma_amber', accentColor: '#FF9E2C', puddleRadius: 0.95, bubbleCount: 8, hasSunkenLoot: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_slime_cube',
    'dungeon_floor_spike_trap',
    'alchemical_acid_flask',
    'dungeon_skull_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['toxic_emerald', 'arcane_violet', 'magma_amber'], 'toxic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const puddleRadius = clamp(options.puddleRadius, 0.55, 1.05, 0.78);
  const bubbleCount = clampInt(options.bubbleCount, 3, 9, 6);
  const hasSunkenLoot = options.hasSunkenLoot !== undefined ? Boolean(options.hasSunkenLoot) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, puddleRadius, bubbleCount, hasSunkenLoot, nightMode, scale: scaleVal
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
    toxic_emerald: {
      stone: '#6D7684',
      sludge: '#334238',
      slime: '#3FD654',
      core: '#A6FF4D',
      gel: '#8BFF9E',
      bone: '#E6DEC8',
      iron: '#3E4652',
      gold: '#E5B449',
      leather: '#5C3B24',
      rune: '#72FF80'
    },
    arcane_violet: {
      stone: '#5E6478',
      sludge: '#33294A',
      slime: '#8C44E8',
      core: '#E06BFF',
      gel: '#C294FF',
      bone: '#E2DCE8',
      iron: '#363C4D',
      gold: '#D8B25C',
      leather: '#4B3242',
      rune: '#00E5FF'
    },
    magma_amber: {
      stone: '#5B565C',
      sludge: '#452C24',
      slime: '#E86A28',
      core: '#FFB838',
      gel: '#FFD17A',
      bone: '#DDD2BE',
      iron: '#3B373C',
      gold: '#F0BC42',
      leather: '#523422',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.toxic_emerald;
  const coreHex = resolveHex(accentColor, pal.core);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPuddle = puddleRadius * S;
  const rBed = rPuddle * 0.94;
  const stoneH = 0.056 * S;
  const slimeThick = 0.048 * S;
  const slimeTopY = 0.024 * S + slimeThick;
  const coreY = slimeTopY + 0.008 * S;
  const L = strictLayout({
    S,
    rPuddle,
    rBed,
    stoneH,
    slimeThick,
    slimeTopY,
    coreY,
    bubbleCount,
    hasSunkenLoot
  });

  const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSludge = makeMat('mat_sludge_bed', 'stone_mineral', {
    color: pal.sludge,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matSlimeBody = makeMat('mat_slime_body', 'organic_skin', {
    color: pal.slime,
    roughness: 0.18,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    emissive: pal.slime,
    emissiveIntensity: nightMode ? 0.32 : 0.06,
    dayEmissive: pal.slime,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.slime,
    nightEmissiveIntensity: 0.32
  });
  const matSlimeCore = makeMat('mat_slime_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matSlimeGel = makeMat('mat_slime_gel', 'glass_clear', {
    color: pal.gel,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });
  const matBone = makeMat('mat_sunken_bone', 'secondary_trim', {
    color: pal.bone,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matSocketDark = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: '#252930',
    roughness: 0.90,
    metalness: 0.02
  });
  const matIron = makeMat('mat_sunken_metal', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGold = makeMat('mat_sunken_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_hilt_leather', 'wood_natural', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });

  registerMaterialEffect(matSlimeCore, {
    pulseHz: 0.8,
    pulseAmpRange: [0.82, 1.24]
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.42;
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.58);
    ctx2d.lineTo(cx + rOuter * 0.50, cy + rOuter * 0.34);
    ctx2d.lineTo(cx - rOuter * 0.50, cy + rOuter * 0.34);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + rOuter * 0.05, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.12,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.toxic_emerald;
    const cHex = rHex(applied.accentColor, p.core);
    const rnHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
    if (matByName.mat_sludge_bed) matByName.mat_sludge_bed.color.set(p.sludge);
    if (matByName.mat_slime_body) {
      matByName.mat_slime_body.color.set(p.slime);
      setDayEmissive(matByName.mat_slime_body, p.slime, 0.06);
      setNightEmissive(matByName.mat_slime_body, p.slime, 0.32);
    }
    if (matByName.mat_slime_core) {
      matByName.mat_slime_core.color.set(cHex);
      setDayEmissive(matByName.mat_slime_core, cHex, 0.24);
      setNightEmissive(matByName.mat_slime_core, cHex, 1.40);
    }
    if (matByName.mat_slime_gel) matByName.mat_slime_gel.color.set(p.gel);
    if (matByName.mat_sunken_bone) matByName.mat_sunken_bone.color.set(p.bone);
    if (matByName.mat_sunken_metal) matByName.mat_sunken_metal.color.set(p.iron);
    if (matByName.mat_sunken_gold) matByName.mat_sunken_gold.color.set(p.gold);
    if (matByName.mat_hilt_leather) matByName.mat_hilt_leather.color.set(p.leather);
    if (matByName.mat_rune_decal) {
      setDayEmissive(matByName.mat_rune_decal, rnHex, 0.18);
      setNightEmissive(matByName.mat_rune_decal, rnHex, 1.25);
    }
  });

  // 1. Grounded Dark Sludge Bed
  const bedGeo = makeLatheProfile([
    [0, 0],
    [L.rBed * 0.98, 0],
    [L.rBed, 0.016 * S],
    [L.rBed * 0.92, 0.028 * S],
    [0, 0.030 * S]
  ], 18);
  const bedMesh = markNamedPart(makeMesh('sludge_bed', bedGeo, matSludge));
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // 2. Perimeter Faceted Dungeon Flagstones
  const stoneSpecs = [
    { name: 'flagstone_1', ang: 0.42, dist: 0.88, w: 0.46, d: 0.34, h: 1.08, yaw: 0.35 },
    { name: 'flagstone_2', ang: 1.52, dist: 0.92, w: 0.42, d: 0.30, h: 0.92, yaw: 1.42 },
    { name: 'flagstone_3', ang: 2.58, dist: 0.86, w: 0.48, d: 0.32, h: 1.02, yaw: 2.45 },
    { name: 'flagstone_4', ang: 3.65, dist: 0.90, w: 0.44, d: 0.34, h: 0.96, yaw: 3.55 },
    { name: 'flagstone_5', ang: 4.78, dist: 0.87, w: 0.40, d: 0.30, h: 1.05, yaw: 4.70 },
    { name: 'flagstone_6', ang: 5.68, dist: 0.91, w: 0.38, d: 0.28, h: 0.88, yaw: 5.62 }
  ];
  let heroFlagstone = null;
  for (const [idx, st] of stoneSpecs.entries()) {
    const sh = L.stoneH * st.h;
    const rawStone = makeRoundedBox(st.w * S, sh, st.d * S, 0.016 * S, {
      segments: 1,
      smoothness: 2.4,
      taper: 0.92
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone), 0.14);
    const stoneMesh = markNamedPart(makeMesh(st.name, stoneGeo, matStone));
    const px = Math.cos(st.ang) * L.rPuddle * st.dist;
    const pz = Math.sin(st.ang) * L.rPuddle * st.dist;
    stoneMesh.position.set(px, sh * 0.5, pz);
    stoneMesh.rotation.set(0, st.yaw + (rand() - 0.5) * 0.08, 0);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();
    if (idx === 0) heroFlagstone = stoneMesh;
  }

  if (heroFlagstone) {
    mountSurfaceDecal('flagstone_rune_decal', heroFlagstone, matRuneDecal, [0.20 * S, 0.20 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Main Organic Multi-Lobed Slime Puddle
  const lobePts = [];
  const lobeSteps = 22;
  for (let i = 0; i < lobeSteps; i++) {
    const a = (i / lobeSteps) * Math.PI * 2;
    const wave =
      1.0 +
      0.16 * Math.sin(a * 3.0 + 0.4) +
      0.10 * Math.cos(a * 5.0 - 0.7) +
      0.06 * Math.sin(a * 2.0 + 1.2);
    const r = L.rPuddle * 0.86 * wave;
    lobePts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const puddleGeo = makeBeveledExtrude(lobePts, L.slimeThick, 0.018 * S, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true
  });
  const puddleMesh = markNamedPart(makeMesh('slime_puddle_main', puddleGeo, matSlimeBody));
  puddleMesh.position.set(0, 0.024 * S + L.slimeThick * 0.5, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  // Central undulating ooze mound
  const moundGeo = makeSmoothBlob(L.rPuddle * 0.48, {
    wSeg: 14,
    hSeg: 10,
    amp: 0.09,
    freq: 2.6,
    scaleX: 1.15,
    scaleY: 0.20,
    scaleZ: 0.96,
    seed: 13
  });
  const moundMesh = markNamedPart(makeMesh('slime_central_mound', moundGeo, matSlimeBody));
  moundMesh.position.set(-0.04 * S, L.slimeTopY - 0.014 * S, 0.03 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 4. Pulsing Central Slime Core Pivot + Bioluminescent Core + Glossy Gel Sheen
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));

  const coreGeo = makeSmoothBlob(L.rPuddle * 0.25, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.07,
    freq: 3.2,
    scaleX: 1.12,
    scaleY: 0.16,
    scaleZ: 0.94,
    seed: 29
  });
  const coreMesh = markNamedPart(makeMesh('slime_glow_core', coreGeo, matSlimeCore, false));
  coreMesh.position.set(0, -0.004 * S, 0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const gelGeo = makeSmoothBlob(L.rPuddle * 0.34, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.06,
    freq: 2.4,
    scaleX: 1.10,
    scaleY: 0.22,
    scaleZ: 0.98,
    seed: 41
  });
  const gelMesh = markNamedPart(makeMesh('slime_gel_sheen', gelGeo, matSlimeGel, false));
  gelMesh.position.set(0, 0.010 * S, 0);
  corePivot.add(gelMesh);
  gelGeo.dispose();

  // 5. Bubbling Slime Blisters (Structure Knob: bubbleCount 3..9)
  const bubbleLayout = [
    { x: 0.14, z: 0.16, r: 0.095, glowing: true },
    { x: -0.22, z: -0.10, r: 0.082, glowing: false },
    { x: 0.06, z: -0.24, r: 0.068, glowing: true },
    { x: -0.10, z: 0.28, r: 0.074, glowing: false },
    { x: 0.30, z: -0.06, r: 0.062, glowing: false },
    { x: -0.30, z: 0.14, r: 0.056, glowing: true },
    { x: 0.22, z: 0.28, r: 0.050, glowing: false },
    { x: -0.18, z: -0.28, r: 0.058, glowing: false },
    { x: 0.02, z: 0.05, r: 0.072, glowing: true }
  ];
  for (let i = 0; i < L.bubbleCount; i++) {
    const b = bubbleLayout[i % bubbleLayout.length];
    const rBubble = b.r * S;
    const bubbleGeo = makeLatheProfile([
      [0, -rBubble * 0.35],
      [rBubble * 0.78, -rBubble * 0.20],
      [rBubble * 1.02, rBubble * 0.15],
      [rBubble * 0.96, rBubble * 0.55],
      [rBubble * 0.62, rBubble * 0.90],
      [0, rBubble * 1.02]
    ], 12);
    const bubbleMat = b.glowing ? matSlimeCore : matSlimeBody;
    const bubbleMesh = makeMesh(`slime_bubble_${i + 1}`, bubbleGeo, bubbleMat, !b.glowing);
    const bx = b.x * L.rPuddle;
    const bz = b.z * L.rPuddle;
    bubbleMesh.position.set(bx, L.slimeTopY - rBubble * 0.12, bz);
    animGroup.add(bubbleMesh);
    bubbleGeo.dispose();
  }

  // 6. Creeping Ooze Tendrils & Satellite Droplets
  const tendrilSpecs = [
    { ang: 0.98, len: 0.42 },
    { ang: 3.12, len: 0.38 },
    { ang: 5.20, len: 0.40 }
  ];
  for (const [ti, td] of tendrilSpecs.entries()) {
    const c = Math.cos(td.ang);
    const sn = Math.sin(td.ang);
    const r0 = L.rPuddle * 0.68;
    const r1 = L.rPuddle * (0.86 + td.len * 0.42);
    const pts = [
      [c * r0, L.slimeTopY - 0.012 * S, sn * r0],
      [c * ((r0 + r1) * 0.5) - sn * 0.04 * S, 0.042 * S, sn * ((r0 + r1) * 0.5) + c * 0.04 * S],
      [c * r1, 0.018 * S, sn * r1]
    ];
    const tendrilGeo = makeTaperedTube(pts, [0.044 * S, 0.032 * S, 0.018 * S], 10, 8, {
      capEnds: true,
      profile: 'd_trim',
      normalHint: [0, 1, 0]
    });
    const tendrilMesh = makeMesh(`slime_tendril_${ti + 1}`, tendrilGeo, matSlimeBody);
    animGroup.add(tendrilMesh);
    tendrilGeo.dispose();
  }

  const dropSpecs = [
    { ang: 0.12, dist: 1.04, r: 0.068 },
    { ang: 2.08, dist: 1.06, r: 0.056 },
    { ang: 4.18, dist: 1.02, r: 0.062 },
    { ang: 5.38, dist: 1.08, r: 0.048 }
  ];
  for (const [di, dp] of dropSpecs.entries()) {
    const rDrop = dp.r * S;
    const dropGeo = makeSmoothBlob(rDrop, {
      wSeg: 10,
      hSeg: 6,
      amp: 0.08,
      freq: 2.5,
      scaleX: 1.15,
      scaleY: 0.32,
      scaleZ: 0.92,
      seed: 51 + di * 7
    });
    const dropMesh = makeMesh(`slime_droplet_${di + 1}`, dropGeo, matSlimeBody);
    dropMesh.position.set(
      Math.cos(dp.ang) * L.rPuddle * dp.dist,
      rDrop * 0.28,
      Math.sin(dp.ang) * L.rPuddle * dp.dist
    );
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 7. Sunken Dungeon Relics & Bones (Structure Knob: hasSunkenLoot)
  if (L.hasSunkenLoot) {
    // Half-submerged stylized skull
    const skullGroup = markNamedPart(new THREE.Group());
    skullGroup.name = 'sunken_skull_cluster';
    skullGroup.position.set(-L.rPuddle * 0.34, L.slimeTopY + 0.018 * S, L.rPuddle * 0.22);
    skullGroup.rotation.set(-0.28, 0.58, 0.22);
    animGroup.add(skullGroup);

    const craniumGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 12,
      hSeg: 10,
      amp: 0.04,
      freq: 2.2,
      scaleX: 0.94,
      scaleY: 1.02,
      scaleZ: 1.06,
      seed: 73
    });
    const cranium = makeMesh('sunken_skull_cranium', craniumGeo, matBone);
    cranium.position.set(0, 0.032 * S, 0);
    skullGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(0.11 * S, 0.065 * S, 0.095 * S, 0.018 * S, 1, 2.4);
    const jaw = makeMesh('sunken_skull_jaw', jawGeo, matBone);
    jaw.position.set(0, -0.025 * S, 0.048 * S);
    skullGroup.add(jaw);
    jawGeo.dispose();

    const eyeGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.65 });
    for (const [eTag, ex] of [['l', 0.038 * S], ['r', -0.038 * S]]) {
      const eyeSocket = makeMesh(`sunken_skull_eye_${eTag}`, eyeGeo, matSocketDark, false);
      eyeSocket.position.set(ex, 0.022 * S, 0.096 * S);
      skullGroup.add(eyeSocket);
    }
    eyeGeo.dispose();

    // Sunken femur bone
    const bonePts = [
      [-0.14 * S, 0, 0],
      [0, 0.012 * S, 0.008 * S],
      [0.14 * S, 0, 0]
    ];
    const boneShaftGeo = makeTaperedTube(bonePts, [0.022 * S, 0.016 * S, 0.022 * S], 8, 8, { capEnds: true });
    const boneShaft = markNamedPart(makeMesh('sunken_femur_shaft', boneShaftGeo, matBone));
    boneShaft.position.set(L.rPuddle * 0.24, L.slimeTopY + 0.008 * S, L.rPuddle * 0.34);
    boneShaft.rotation.set(0.10, -0.65, -0.14);
    animGroup.add(boneShaft);
    boneShaftGeo.dispose();

    const condyleGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.25 });
    for (const [ci, cx] of [[1, -0.135 * S], [2, 0.135 * S]]) {
      const knob = makeMesh(`sunken_femur_end_${ci}`, condyleGeo, matBone);
      knob.position.set(cx, 0, 0);
      boneShaft.add(knob);
    }
    condyleGeo.dispose();

    // Sunken rusted sword hilt sticking asymmetrically out of the ooze
    const hiltGroup = markNamedPart(new THREE.Group());
    hiltGroup.name = 'sunken_sword_hilt';
    hiltGroup.position.set(L.rPuddle * 0.30, L.slimeTopY - 0.010 * S, -L.rPuddle * 0.20);
    hiltGroup.rotation.set(-0.34, -0.45, -0.26);
    animGroup.add(hiltGroup);

    const bladeStubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.030 * S, 0], [0.030 * S, 0], [0.026 * S, 0.11 * S], [-0.026 * S, 0.11 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const bladeStub = makeMesh('sunken_sword_blade', bladeStubGeo, matIron);
    bladeStub.position.set(0, -0.025 * S, 0);
    hiltGroup.add(bladeStub);
    bladeStubGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const guard = makeMesh('sunken_sword_guard', guardGeo, matIron);
    guard.position.set(0, 0.095 * S, 0);
    hiltGroup.add(guard);
    guardGeo.dispose();

    const gripGeo = makeTaperedTube([[0, 0.105 * S, 0], [0, 0.255 * S, 0]], [0.020 * S, 0.017 * S], 6, 8, { capEnds: true });
    const grip = makeMesh('sunken_sword_grip', gripGeo, matLeather);
    hiltGroup.add(grip);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.16);
    const pommel = makeMesh('sunken_sword_pommel', pommelGeo, matGold);
    pommel.position.set(0, 0.278 * S, 0);
    hiltGroup.add(pommel);
    pommelGeo.dispose();

    // Sunken gold coins near the slime edge
    const coinGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.036 * S, 0.006 * S],
      [0.034 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 12);
    const coinOffsets = [
      [0.08 * S, L.slimeTopY - 0.003 * S, 0.40 * L.rPuddle, 0.12, 0.20],
      [0.14 * S, L.slimeTopY - 0.002 * S, 0.34 * L.rPuddle, -0.15, 0.45],
      [-0.08 * S, L.slimeTopY - 0.003 * S, -0.36 * L.rPuddle, 0.18, -0.30]
    ];
    for (const [ci, [cx, cy, cz, rx, rz]] of coinOffsets.entries()) {
      const coin = makeMesh(`sunken_gold_coin_${ci + 1}`, coinGeo, matGold);
      coin.position.set(cx, cy, cz);
      coin.rotation.set(rx, ci * 0.9, rz);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.slimeTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_slime_puddle',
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