// Asset: arena_mana_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'arena_mana_shrine',
  name: 'Arena Mana Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'mana_restore_source', 'customizable_colorway'],
  sceneTags: ['arena', 'mana', 'shrine', 'arcane', 'trigger', 'crystal', 'fantasy', 'moba'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the levitating mana crystal for status halos or buff icons',
    interior_socket: 'Center of the glowing mana basin for channeling VFX or relic offerings',
    front_entry: 'Front stair interaction point (+Z) for player activation rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'azure_sanctum',
      options: ['azure_sanctum', 'amethyst_void', 'emerald_grove']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 2
    },
    hasRunicRing: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Azure Mana Sanctum',
      values: { colorway: 'azure_sanctum', accentColor: '', shrineHeight: 2.4, pillarCount: 4, hasRunicRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Twin-Pylon Wayshrine',
      values: { colorway: 'emerald_grove', accentColor: '', shrineHeight: 1.8, pillarCount: 2, hasRunicRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arena Obelisk',
      values: { colorway: 'amethyst_void', accentColor: '', shrineHeight: 3.1, pillarCount: 4, hasRunicRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Surging Night Shrine',
      values: { colorway: 'azure_sanctum', accentColor: '#00E5FF', shrineHeight: 2.5, pillarCount: 4, hasRunicRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Void Twin Conduit',
      values: { colorway: 'amethyst_void', accentColor: '#FF3B6B', shrineHeight: 2.7, pillarCount: 2, hasRunicRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_health_fountain',
    'arcane_rune_pedestal',
    'arena_brazier_pillar',
    'floating_mana_crystal_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['azure_sanctum', 'amethyst_void', 'emerald_grove'], 'azure_sanctum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.8, 3.2, 2.4);
  const rawPillar = clampInt(options.pillarCount, 2, 4, 4);
  const pillarCount = rawPillar <= 2 ? 2 : 4;
  const hasRunicRing = options.hasRunicRing !== undefined ? Boolean(options.hasRunicRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pillarCount, hasRunicRing, nightMode, scale: scaleVal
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
    azure_sanctum: { stone: '#7C8694', trim: '#4F5866', brass: '#D6A64F', iron: '#38404B', mana: '#00D8FF', pool: '#1B8EDB' },
    amethyst_void: { stone: '#645D73', trim: '#3D374A', brass: '#CFA05A', iron: '#2B2835', mana: '#B84DFF', pool: '#6B2BD6' },
    emerald_grove: { stone: '#78847B', trim: '#49544C', brass: '#D4A853', iron: '#353E38', mana: '#2BE89A', pool: '#179E6A' }
  };
  const pal = PALETTES[colorway] || PALETTES.azure_sanctum;
  const manaHex = resolveHex(accentColor, pal.mana);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const rBase = 0.82 * S;
  const plinthH = 0.20 * S;
  const rDais = 0.64 * S;
  const daisH = 0.22 * S;
  const daisTopY = plinthH + daisH;
  const rBasinOuter = 0.44 * S;
  const rPool = 0.31 * S;
  const basinH = 0.36 * S;
  const basinTopY = daisTopY + basinH;
  const rPylon = 0.56 * S;
  const pylonH = Math.max(0.88 * S, totalH * 0.54);
  const coreY = Math.max(basinTopY + 0.56 * S, totalH * 0.69);
  const crystalH = Math.min(0.68 * S, totalH * 0.26);
  const rCrystal = crystalH * 0.34;
  const rRing = Math.max(rCrystal * 1.95, 0.34 * S);
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBase, plinthH, rDais, daisH, daisTopY,
    rBasinOuter, rPool, basinH, basinTopY,
    rPylon, pylonH, coreY, crystalH, rCrystal, rRing,
    pillarCount, hasRunicRing
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_shrine_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'stone', aoMode: 'cool'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matMana = makeMat('mat_mana_crystal', 'emissive_core', {
    color: manaHex, roughness: 0.12, metalness: 0.18,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.35,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matPool = makeMat('mat_mana_pool', 'emissive_core', {
    color: pal.pool, roughness: 0.10, metalness: 0.12,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.22,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_brazier_glass', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });

  const matBasinDecal = makeCanvasDecal('mat_basin_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = manaHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rA = i % 2 === 0 ? rOut * 0.70 : rOut * 0.34;
      const px = cx + Math.cos(a) * rA;
      const py = cy + Math.sin(a) * rA;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6FBFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.20, metalness: 0.10,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.4 : 0.32,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.32,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_front_sigil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A64F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00D8FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.62, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.38, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.fillText('MANA', w * 0.20, h * 0.52, w * 0.28);
    ctx2d.fillText('FLUX', w * 0.80, h * 0.52, w * 0.28);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.24,
    emissive: manaHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.12,
    nightEmissive: manaHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.azure_sanctum;
    const mHex = rHex(applied.accentColor, p.mana);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_trim) matByName.mat_shrine_trim.color.set(p.trim);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_mana_crystal) {
      matByName.mat_mana_crystal.color.set(mHex);
      setDayEmissive(matByName.mat_mana_crystal, mHex, 0.35);
      setNightEmissive(matByName.mat_mana_crystal, mHex, 1.65);
    }
    if (matByName.mat_mana_pool) {
      matByName.mat_mana_pool.color.set(p.pool);
      setDayEmissive(matByName.mat_mana_pool, mHex, 0.22);
      setNightEmissive(matByName.mat_mana_pool, mHex, 1.15);
    }
    if (matByName.mat_basin_rune_decal) {
      setDayEmissive(matByName.mat_basin_rune_decal, mHex, 0.32);
      setNightEmissive(matByName.mat_basin_rune_decal, mHex, 1.4);
    }
    if (matByName.mat_front_sigil_decal) {
      setDayEmissive(matByName.mat_front_sigil_decal, mHex, 0.12);
      setNightEmissive(matByName.mat_front_sigil_decal, mHex, 0.85);
    }
  });

  // 1. Tiered Octagonal Sanctuary Dais
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.plinthH * 0.72],
    [L.rBase * 0.94, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('shrine_plinth_base', plinthGeo, matTrim));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const daisGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rDais * 1.04, L.plinthH - 0.012 * S],
    [L.rDais, L.daisTopY * 0.92],
    [L.rDais * 0.96, L.daisTopY],
    [0, L.daisTopY]
  ], 8)));
  const daisMesh = markNamedPart(makeMesh('shrine_dais_upper', daisGeo, matStone));
  daisMesh.rotation.y = Math.PI / 8;
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [L.rDais * 0.95, L.daisTopY - 0.055 * S],
    [L.rDais * 1.035, L.daisTopY - 0.048 * S],
    [L.rDais * 1.035, L.daisTopY - 0.012 * S],
    [L.rDais * 0.95, L.daisTopY - 0.008 * S]
  ], 8)));
  const collarMesh = makeMesh('shrine_dais_collar', collarGeo, matBrass);
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Front entry steps (+Z)
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.13 * S, 0.24 * S, 0.016 * S, 2, smoothK));
  const step1 = markNamedPart(makeMesh('shrine_front_step_1', step1Geo, matStone));
  step1.position.set(0, 0.065 * S, L.rBase * 0.90);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.20 * S, 0.014 * S, 2, smoothK));
  const step2 = makeMesh('shrine_front_step_2', step2Geo, matStone);
  step2.position.set(0, 0.195 * S, L.rBase * 0.72);
  animGroup.add(step2);
  step2Geo.dispose();

  const nosingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const nosing1 = makeMesh('shrine_step_nosing_1', nosingGeo, matBrass);
  nosing1.position.set(0, 0.125 * S, L.rBase * 0.90 + 0.112 * S);
  animGroup.add(nosing1);
  const nosing2 = makeMesh('shrine_step_nosing_2', nosingGeo, matBrass);
  nosing2.scale.set(0.84, 1, 1);
  nosing2.position.set(0, 0.260 * S, L.rBase * 0.72 + 0.092 * S);
  animGroup.add(nosing2);
  nosingGeo.dispose();

  // Front plinth sigil tablet + decal (+Z)
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.145 * S, 0.048 * S, 0.010 * S, 2, smoothK));
  const tabletMesh = markNamedPart(makeMesh('shrine_front_tablet', tabletGeo, matTrim));
  tabletMesh.position.set(0, L.daisTopY - 0.095 * S, L.rDais * 0.96);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('shrine_front_sigil_decal', tabletMesh, matFrontDecal, [0.26 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear sculpted buttress (-Z) for back_34 visual depth
  const rearButtressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.24 * S, 0],
    [0.24 * S, 0],
    [0.17 * S, L.daisTopY + 0.18 * S],
    [0, L.daisTopY + 0.28 * S],
    [-0.17 * S, L.daisTopY + 0.18 * S]
  ], 0.16 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const rearButtress = markNamedPart(makeMesh('shrine_rear_buttress', rearButtressGeo, matStone));
  rearButtress.position.set(0, 0.01 * S, -L.rDais * 0.96);
  animGroup.add(rearButtress);
  rearButtressGeo.dispose();

  const rearEmblemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
  const rearEmblem = makeMesh('shrine_rear_emblem', rearEmblemGeo, matBrass);
  rearEmblem.position.set(0, L.daisTopY + 0.12 * S, -L.rDais * 0.96 - 0.085 * S);
  animGroup.add(rearEmblem);
  rearEmblemGeo.dispose();

  // 2. Sunken Mana Basin & Glowing Pool
  const basinSeg = lodSeg(12, 8);
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.daisTopY - 0.016 * S],
    [L.rBasinOuter * 0.72, L.daisTopY - 0.016 * S],
    [L.rBasinOuter * 0.62, L.daisTopY + L.basinH * 0.34],
    [L.rBasinOuter * 1.02, L.daisTopY + L.basinH * 0.80],
    [L.rBasinOuter, L.basinTopY],
    [L.rPool + 0.028 * S, L.basinTopY],
    [L.rPool + 0.016 * S, L.basinTopY - 0.11 * S],
    [0, L.basinTopY - 0.12 * S]
  ], basinSeg));
  const basinMesh = markNamedPart(makeMesh('shrine_mana_basin', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, L.basinTopY - 0.09 * S],
    [L.rPool, L.basinTopY - 0.09 * S],
    [L.rPool, L.basinTopY - 0.048 * S],
    [L.rPool * 0.45, L.basinTopY - 0.036 * S],
    [0, L.basinTopY - 0.032 * S]
  ], lodSeg(16, 10));
  const poolMesh = markNamedPart(makeMesh('shrine_mana_pool', poolGeo, matPool, false));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  mountSurfaceDecal('shrine_basin_rune_decal', poolMesh, matBasinDecal, [L.rPool * 1.72, L.rPool * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const cx = Math.sin(ang) * (L.rBasinOuter * 0.99);
    const cz = Math.cos(ang) * (L.rBasinOuter * 0.99);
    const clampMesh = makeMesh(`shrine_basin_clamp_${i + 1}`, clampGeo, matBrass);
    clampMesh.position.set(cx, L.basinTopY - 0.038 * S, cz);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const rivet = makeMesh(`shrine_basin_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(Math.sin(ang) * (L.rBasinOuter * 1.06), L.basinTopY - 0.038 * S, Math.cos(ang) * (L.rBasinOuter * 1.06));
    animGroup.add(rivet);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // 3. Carved Obelisk Pylons (2 or 4)
  const pylonAngles = L.pillarCount === 2
    ? [-Math.PI * 0.5, Math.PI * 0.5]
    : [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];

  const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.016 * S, 2, smoothK, 0.88));
  const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, L.pylonH, 0.165 * S, 0.018 * S, 2, smoothK, 0.62));
  const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.055 * S, 0.155 * S, 0.010 * S, 1, 2.8));
  const pylonRuneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, L.pylonH * 0.42, 0.032 * S, 0.008 * S, 1, 2.6)));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.052 * S, 0.09 * S],
    [0, 0.22 * S]
  ], 6)));

  for (let i = 0; i < pylonAngles.length; i++) {
    const ang = pylonAngles[i];
    const px = Math.sin(ang) * L.rPylon;
    const pz = Math.cos(ang) * L.rPylon;
    const idx = i + 1;

    const foot = makeMesh(`shrine_pylon_foot_${idx}`, pylonFootGeo, matTrim);
    foot.position.set(px, L.daisTopY + 0.055 * S, pz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const leanIn = 0.065;
    const shaftY = L.daisTopY + 0.10 * S + L.pylonH * 0.5;
    const shiftR = Math.sin(leanIn) * (L.pylonH * 0.5);
    const sx = Math.sin(ang) * (L.rPylon - shiftR);
    const sz = Math.cos(ang) * (L.rPylon - shiftR);

    const shaft = markNamedPart(makeMesh(`shrine_pylon_shaft_${idx}`, pylonShaftGeo, matStone));
    shaft.position.set(sx, shaftY, sz);
    shaft.rotation.order = 'YXZ';
    shaft.rotation.set(-leanIn, ang + (rand() - 0.5) * 0.04, 0);
    animGroup.add(shaft);

    const collarR = L.rPylon - Math.sin(leanIn) * (L.pylonH * 0.80);
    const collarY = L.daisTopY + 0.10 * S + L.pylonH * 0.80;
    const pCollar = makeMesh(`shrine_pylon_collar_${idx}`, pylonCollarGeo, matBrass);
    pCollar.position.set(Math.sin(ang) * collarR, collarY, Math.cos(ang) * collarR);
    pCollar.rotation.order = 'YXZ';
    pCollar.rotation.set(-leanIn, ang, 0);
    animGroup.add(pCollar);

    const runeR = L.rPylon - shiftR - 0.068 * S;
    const pRune = makeMesh(`shrine_pylon_rune_${idx}`, pylonRuneGeo, matMana, false);
    pRune.position.set(Math.sin(ang) * runeR, shaftY + 0.04 * S, Math.cos(ang) * runeR);
    pRune.rotation.order = 'YXZ';
    pRune.rotation.set(-leanIn, ang, 0);
    animGroup.add(pRune);

    const capR = L.rPylon - Math.sin(leanIn) * (L.pylonH + 0.01 * S);
    const capY = L.daisTopY + 0.09 * S + L.pylonH;
    const pCap = makeMesh(`shrine_pylon_cap_${idx}`, pylonCapGeo, matBrass);
    pCap.position.set(Math.sin(ang) * capR, capY, Math.cos(ang) * capR);
    pCap.rotation.order = 'YXZ';
    pCap.rotation.set(-leanIn, ang, 0);
    animGroup.add(pCap);

    makeStrutBetween(
      `shrine_pylon_brace_${idx}`,
      [Math.sin(ang) * (L.rPylon - 0.05 * S), L.daisTopY + 0.34 * S, Math.cos(ang) * (L.rPylon - 0.05 * S)],
      [Math.sin(ang) * (L.rBasinOuter * 0.88), L.basinTopY - 0.08 * S, Math.cos(ang) * (L.rBasinOuter * 0.88)],
      0.018 * S,
      matIron,
      { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
    );
  }
  pylonFootGeo.dispose();
  pylonShaftGeo.dispose();
  pylonCollarGeo.dispose();
  pylonRuneGeo.dispose();
  pylonCapGeo.dispose();

  // 4. Asymmetric Side Offering Brazier (+X, +Z outer plinth)
  const bx = 0.58 * S;
  const bz = 0.36 * S;
  const brazierTopY = L.plinthH + 0.56 * S;
  const brazierStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [0.095 * S, L.plinthH - 0.015 * S],
    [0.055 * S, L.plinthH + 0.06 * S],
    [0.036 * S, brazierTopY - 0.14 * S],
    [0.105 * S, brazierTopY - 0.04 * S],
    [0.092 * S, brazierTopY],
    [0, brazierTopY]
  ], 10));
  const brazierStem = markNamedPart(makeMesh('shrine_side_brazier', brazierStemGeo, matIron));
  brazierStem.position.set(bx, 0, bz);
  animGroup.add(brazierStem);
  brazierStemGeo.dispose();

  const lanternLensGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0.02 * S],
    [0.082 * S, 0.10 * S],
    [0.058 * S, 0.17 * S],
    [0, 0.19 * S]
  ], 10);
  const lanternLens = makeMesh('shrine_brazier_glass', lanternLensGeo, matGlass, false);
  lanternLens.position.set(bx, brazierTopY - 0.01 * S, bz);
  animGroup.add(lanternLens);
  lanternLensGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const emberMesh = makeMesh('shrine_brazier_ember', emberGeo, matMana, false);
  emberMesh.position.set(bx, brazierTopY + 0.075 * S, bz);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const brazierCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.096 * S, 0],
    [0.045 * S, 0.065 * S],
    [0, 0.11 * S]
  ], 8));
  const brazierCap = makeMesh('shrine_brazier_cap', brazierCapGeo, matBrass);
  brazierCap.position.set(bx, brazierTopY + 0.17 * S, bz);
  animGroup.add(brazierCap);
  brazierCapGeo.dispose();

  for (let leg = 0; leg < 3; leg++) {
    const la = (leg * Math.PI * 2) / 3 + 0.4;
    makeStrutBetween(
      `shrine_brazier_leg_${leg + 1}`,
      [bx + Math.cos(la) * 0.04 * S, L.plinthH + 0.20 * S, bz + Math.sin(la) * 0.04 * S],
      [bx + Math.cos(la) * 0.11 * S, L.plinthH - 0.01 * S, bz + Math.sin(la) * 0.11 * S],
      0.012 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 5. Levitating Mana Crystal Core (core_pivot, Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.7 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.54],
    [L.rCrystal * 0.84, -L.crystalH * 0.18],
    [L.rCrystal, L.crystalH * 0.08],
    [L.rCrystal * 0.68, L.crystalH * 0.34],
    [0, L.crystalH * 0.58]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('mana_crystal_core', crystalGeo, matMana, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.032 * S, -0.095 * S],
    [0.032 * S, -0.095 * S],
    [0.052 * S, 0],
    [0.028 * S, 0.11 * S],
    [-0.028 * S, 0.11 * S],
    [-0.052 * S, 0]
  ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const clasp = makeMesh(`mana_crystal_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sgn * (L.rCrystal * 0.86), 0.01 * S, 0);
    clasp.rotation.y = Math.PI * 0.5;
    clasp.userData.allowFloat = true;
    corePivot.add(clasp);
  }
  claspGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.10 * S],
    [0.042 * S, 0],
    [0, 0.13 * S]
  ], 5)));
  for (const [si, sx, sy, sz, rx, rz] of [
    [1, L.rCrystal * 1.38, -0.12 * S, 0.08 * S, 0.18, -0.24],
    [2, -L.rCrystal * 1.32, 0.14 * S, -0.09 * S, -0.16, 0.22]
  ]) {
    const shard = makeMesh(`mana_crystal_shard_${si}`, shardGeo, matMana, false);
    shard.position.set(sx, sy, sz);
    shard.rotation.set(rx, si * 1.1, rz);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 6. Optional Orbiting Arcane Astrolabe Ring (ring_outer_pivot)
  if (L.hasRunicRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.5 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.26, 0, -0.18] });

    const outerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.024 * S, 10, lodSeg(28, 16)));
    const outerRing = markNamedPart(makeMesh('shrine_astrolabe_ring', outerRingGeo, matBrass));
    outerRing.rotation.x = Math.PI * 0.5;
    outerRing.userData.allowFloat = true;
    ringOffset.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rRing * 0.78, 0.012 * S, 8, lodSeg(24, 14));
    const innerRing = makeMesh('shrine_inner_halo_ring', innerRingGeo, matIron);
    innerRing.rotation.set(Math.PI * 0.5 + 0.42, 0, 0.25);
    innerRing.userData.allowFloat = true;
    ringOffset.add(innerRing);
    innerRingGeo.dispose();

    const nodeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.058 * S, 0.010 * S, 1, 2.8));
    const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    for (let k = 0; k < 4; k++) {
      const ka = (k * Math.PI) / 2;
      const nx = Math.cos(ka) * L.rRing;
      const nz = Math.sin(ka) * L.rRing;
      const bezel = makeMesh(`shrine_ring_bezel_${k + 1}`, nodeBezelGeo, matIron);
      bezel.position.set(nx, 0, nz);
      bezel.rotation.y = -ka;
      bezel.userData.allowFloat = true;
      ringOffset.add(bezel);

      const gem = makeMesh(`shrine_ring_node_${k + 1}`, nodeGemGeo, matMana, false);
      gem.position.set(nx, 0.022 * S, nz);
      gem.userData.allowFloat = true;
      ringOffset.add(gem);
    }
    nodeBezelGeo.dispose();
    nodeGemGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('top_stack', corePivot, [0, L.crystalH * 0.68, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.basinTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, daisMesh, basinMesh], {
    name: 'col_shrine_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_mana_core',
    type: 'sphere',
    parentNode: corePivot,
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