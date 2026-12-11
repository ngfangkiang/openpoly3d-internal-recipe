// Asset: obsidian_demon_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted stylized obsidian demon shrine statue with tiered basalt plinth, molten core & optional wings/braziers.
export const meta = {
  id: 'obsidian_demon_statue',
  name: 'Obsidian Demon Statue',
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
  affordances: ['placeable_floor', 'interactive_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'statue', 'demon', 'obsidian', 'shrine', 'fantasy', 'boss_room', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    offering_slot: 'Front altar ledge for placing ritual offerings, keys, or cursed relics',
    crown_fx: 'Above horned demon crown for floating arcane status or boss aura VFX',
    top_stack: 'Top crest of rear ritual halo for mounting small dungeon props or wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'molten_obsidian',
      options: ['molten_obsidian', 'abyssal_amethyst', 'cursed_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.10,
      step: 0.05
    },
    hasWingsAndBraziers: {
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
      label: 'Molten Obsidian Shrine',
      values: { colorway: 'molten_obsidian', accentColor: '', pedestalHeight: 0.78, hasWingsAndBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wingless Idol',
      values: { colorway: 'abyssal_amethyst', accentColor: '', pedestalHeight: 0.55, hasWingsAndBraziers: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Overlord Monument',
      values: { colorway: 'molten_obsidian', accentColor: '#FF6B2B', pedestalHeight: 1.10, hasWingsAndBraziers: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Cursed Shrine',
      values: { colorway: 'cursed_jade', accentColor: '#00E5FF', pedestalHeight: 0.85, hasWingsAndBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Abyssal Pillar Idol',
      values: { colorway: 'abyssal_amethyst', accentColor: '#FF3B6B', pedestalHeight: 0.95, hasWingsAndBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cursed_obsidian_brazier',
    'dungeon_ritual_altar',
    'runic_ward_obelisk',
    'gothic_iron_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['molten_obsidian', 'abyssal_amethyst', 'cursed_jade'], 'molten_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.10, 0.78);
  const hasWingsAndBraziers = options.hasWingsAndBraziers !== undefined ? Boolean(options.hasWingsAndBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasWingsAndBraziers, nightMode, scale: scaleVal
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
    molten_obsidian:  { obsidian: '#232630', basalt: '#4A4F5C', bronze: '#C99546', iron: '#343A44', horn: '#3A353E', core: '#FF6A2B' },
    abyssal_amethyst: { obsidian: '#262133', basalt: '#4C465A', bronze: '#A48EC2', iron: '#323040', horn: '#453A52', core: '#D946EF' },
    cursed_jade:      { obsidian: '#1D2928', basalt: '#414F4D', bronze: '#92B086', iron: '#2C3837', horn: '#364542', core: '#2CE8A2' }
  };
  const pal = PALETTES[colorway] || PALETTES.molten_obsidian;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.14 * S;
  const corniceH = 0.11 * S;
  const pedTotalH = pedestalHeight * S;
  const shaftH = Math.max(0.24 * S, pedTotalH - footH - corniceH);
  const pedTopY = footH + shaftH + corniceH;
  const footW = (hasWingsAndBraziers ? 1.56 : 1.18) * S;
  const footD = 1.06 * S;
  const shaftW = 0.90 * S;
  const shaftD = 0.80 * S;
  const corniceW = 1.04 * S;
  const corniceD = 0.92 * S;

  const drapeH = 0.36 * S;
  const waistY = pedTopY + drapeH - 0.02 * S;
  const torsoH = 0.56 * S;
  const torsoW = 0.62 * S;
  const torsoD = 0.38 * S;
  const torsoCenterY = waistY + torsoH * 0.5 - 0.02 * S;
  const shoulderY = waistY + torsoH - 0.08 * S;
  const chestCoreY = torsoCenterY + 0.03 * S;
  const chestCoreZ = torsoD * 0.5 + 0.012 * S;
  const neckH = 0.13 * S;
  const headH = 0.34 * S;
  const headCenterY = waistY + torsoH + neckH + headH * 0.36;
  const haloCenterY = headCenterY + 0.06 * S;
  const rHalo = 0.44 * S;
  const brazierX = shaftW * 0.5 + 0.23 * S;
  const brazierZ = 0.14 * S;

  const L = strictLayout({
    S, footH, corniceH, pedTotalH, shaftH, pedTopY,
    footW, footD, shaftW, shaftD, corniceW, corniceD,
    drapeH, waistY, torsoH, torsoW, torsoD, torsoCenterY,
    shoulderY, chestCoreY, chestCoreZ, neckH, headH, headCenterY,
    haloCenterY, rHalo, brazierX, brazierZ, hasWingsAndBraziers
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matObsidian = makeMat('mat_statue_obsidian', 'primary_surface', {
    color: pal.obsidian,
    roughness: 0.36,
    metalness: 0.14,
    clearcoat: 0.42,
    clearcoatRoughness: 0.24,
    microKind: 'stone',
    aoMode: 'cool',
    weathering: 'subtle'
  });
  const matBasalt = makeMat('mat_statue_basalt', 'stone_mineral', {
    color: pal.basalt,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    aoMode: 'cool',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.35,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matHorn = makeMat('mat_statue_horn', 'secondary_trim', {
    color: pal.horn,
    roughness: 0.52,
    metalness: 0.08,
    microKind: 'horn_bone'
  });
  const matCore = makeMat('mat_statue_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.molten_obsidian;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_statue_obsidian) matByName.mat_statue_obsidian.color.set(p.obsidian);
    if (matByName.mat_statue_basalt) matByName.mat_statue_basalt.color.set(p.basalt);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_horn) matByName.mat_statue_horn.color.set(p.horn);
    if (matByName.mat_statue_core) {
      matByName.mat_statue_core.color.set(cHex);
      setDayEmissive(matByName.mat_statue_core, cHex, 0.32);
      setNightEmissive(matByName.mat_statue_core, cHex, 1.55);
    }
    if (matByName.mat_rune_plaque_decal) {
      setDayEmissive(matByName.mat_rune_plaque_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_rune_plaque_decal, cHex, 0.85);
    }
  });

  const pedGroup = animGroup;
  const pedMeshes = [];
  const bodyMeshes = [];

  // ---- 1. Tiered Basalt & Obsidian Pedestal ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.026 * S, 2, smoothVal, 0.94));
  const footMesh = markNamedPart(makeMesh('pedestal_foot', footGeo, matBasalt));
  footMesh.position.set(0, L.footH * 0.5, 0);
  pedGroup.add(footMesh);
  pedMeshes.push(footMesh);
  footGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH + 0.03 * S, L.shaftD, 0.024 * S, 2, smoothVal, 0.92));
  const shaftMesh = markNamedPart(makeMesh('pedestal_shaft', shaftGeo, matBasalt));
  shaftMesh.position.set(0, L.footH + L.shaftH * 0.5 - 0.01 * S, 0);
  pedGroup.add(shaftMesh);
  pedMeshes.push(shaftMesh);
  shaftGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.022 * S, 2, smoothVal, 1.07));
  const corniceMesh = markNamedPart(makeMesh('pedestal_cornice', corniceGeo, matObsidian));
  corniceMesh.position.set(0, L.footH + L.shaftH + L.corniceH * 0.5, 0);
  pedGroup.add(corniceMesh);
  pedMeshes.push(corniceMesh);
  corniceGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.shaftH + 0.02 * S, 0.088 * S, 0.014 * S, 1, 3.0, 0.95));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pilaster = makeMesh(`pedestal_pilaster_${tag}`, pilasterGeo, matBronze);
      pilaster.position.set(sx * (L.shaftW * 0.5 - 0.016 * S), L.footH + L.shaftH * 0.5, sz * (L.shaftD * 0.5 - 0.016 * S));
      pedGroup.add(pilaster);
      pedMeshes.push(pilaster);

      const rivetTop = makeMesh(`pedestal_rivet_${tag}`, rivetGeo, matIron);
      rivetTop.position.set(sx * (L.shaftW * 0.5 + 0.018 * S), L.footH + L.shaftH * 0.82, sz * (L.shaftD * 0.5 + 0.018 * S));
      pedGroup.add(rivetTop);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Front offering altar ledge & recessed bronze tray
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.075 * S, 0.24 * S, 0.014 * S, 2, 2.5, 0.96));
  const ledgeMesh = markNamedPart(makeMesh('altar_offering_ledge', ledgeGeo, matObsidian));
  ledgeMesh.position.set(0, L.footH + 0.085 * S, L.shaftD * 0.5 + 0.085 * S);
  pedGroup.add(ledgeMesh);
  pedMeshes.push(ledgeMesh);
  ledgeGeo.dispose();

  const trayGeo = makeRecessedPanel(0.32 * S, 0.036 * S, 0.17 * S, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = makeMesh('altar_offering_tray', trayGeo, matBronze);
  trayMesh.position.set(0, L.footH + 0.132 * S, L.shaftD * 0.5 + 0.095 * S);
  pedGroup.add(trayMesh);
  trayGeo.dispose();

  // Front runic inscription decal on pedestal shaft
  const matRuneDecal = makeCanvasDecal('mat_rune_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99546';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      const cx = w * 0.5 + sx * 68;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 28);
      ctx2d.lineTo(cx, h - 28);
      ctx2d.moveTo(cx - 16, h * 0.36);
      ctx2d.lineTo(cx + 16, h * 0.64);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.20,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('pedestal_front_rune_plaque', shaftMesh, matRuneDecal, [0.46 * S, Math.min(0.22 * S, L.shaftH * 0.46)], {
    face: '+z',
    offsetUV: [0, L.shaftH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: pedGroup
  });

  // Back-3/4 detail on pedestal: recessed rear rune niche + twin iron shackle rings
  const rearNicheGeo = makeRecessedPanel(0.46 * S, Math.min(0.36 * S, L.shaftH * 0.68), 0.055 * S, 0.048 * S, 0.032 * S, 0.010 * S, { upAxis: '-z' });
  const rearNiche = makeMesh('pedestal_rear_niche', rearNicheGeo, matObsidian);
  rearNiche.position.set(0, L.footH + L.shaftH * 0.54, -(L.shaftD * 0.5 + 0.012 * S));
  pedGroup.add(rearNiche);
  rearNicheGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.058 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`pedestal_rear_ring_${sx > 0 ? 'l' : 'r'}`, rearRingGeo, matIron);
    ring.position.set(sx * 0.14 * S, L.footH + L.shaftH * 0.54, -(L.shaftD * 0.5 + 0.022 * S));
    ring.rotation.x = 0.25;
    pedGroup.add(ring);
  }
  rearRingGeo.dispose();

  // ---- 2. Demon Lower Draped Base & Asymmetric Ritual Chain ----
  const drapeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.39 * S, 0],
    [0.37 * S, 0.08 * S],
    [0.31 * S, 0.20 * S],
    [0.24 * S, L.drapeH],
    [0, L.drapeH]
  ], 10, [1.06, 1.0, 0.90])));
  const drapeMesh = markNamedPart(makeMesh('demon_lower_drape', drapeGeo, matObsidian));
  drapeMesh.position.set(0, L.pedTopY - 0.025 * S, 0);
  pedGroup.add(drapeMesh);
  bodyMeshes.push(drapeMesh);
  drapeGeo.dispose();

  const girdleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.085 * S, 0.39 * S, 0.022 * S, 2, 2.4, 0.96));
  const girdleMesh = markNamedPart(makeMesh('demon_waist_girdle', girdleGeo, matBronze));
  girdleMesh.position.set(0, L.waistY + 0.015 * S, 0);
  pedGroup.add(girdleMesh);
  bodyMeshes.push(girdleMesh);
  girdleGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.068 * S], [0.062 * S, 0.012 * S], [0.042 * S, -0.068 * S], [0, -0.095 * S], [-0.042 * S, -0.068 * S], [-0.062 * S, 0.012 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const buckleMesh = makeMesh('demon_girdle_buckle', buckleGeo, matIron);
  buckleMesh.position.set(0, L.waistY + 0.01 * S, 0.205 * S);
  pedGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Macro asymmetry: draped iron ritual chain + hanging censer charm on left hip (+X)
  const chainGeo = makeTaperedTube([
    [0.23 * S, L.waistY + 0.01 * S, 0.08 * S],
    [0.29 * S, L.waistY - 0.11 * S, 0.12 * S],
    [0.26 * S, L.waistY - 0.22 * S, 0.02 * S],
    [0.24 * S, L.waistY - 0.02 * S, -0.09 * S]
  ], [0.016 * S, 0.015 * S, 0.015 * S, 0.016 * S], 14, 8);
  const chainMesh = markNamedPart(makeMesh('demon_asymmetric_chain', chainGeo, matIron));
  pedGroup.add(chainMesh);
  chainGeo.dispose();

  const censerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const censerMesh = makeMesh('demon_hip_censer', censerGeo, matBronze);
  censerMesh.position.set(0.28 * S, L.waistY - 0.22 * S, 0.06 * S);
  pedGroup.add(censerMesh);
  censerGeo.dispose();

  // ---- 3. Demon Muscular Torso, Recessed Molten Core & Dorsal Spines ----
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.065 * S, 2, smoothVal, 1.24));
  const torsoMesh = markNamedPart(makeMesh('demon_torso', torsoGeo, matObsidian));
  torsoMesh.position.set(0, L.torsoCenterY, 0);
  pedGroup.add(torsoMesh);
  bodyMeshes.push(torsoMesh);
  torsoGeo.dispose();

  // Chest core recessed bezel & registered core_pivot
  const coreBezelGeo = makeRecessedPanel(0.20 * S, 0.22 * S, 0.068 * S, 0.036 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
  const coreBezel = makeMesh('demon_core_bezel', coreBezelGeo, matBronze);
  coreBezel.position.set(0, L.chestCoreY, L.torsoD * 0.5 - 0.004 * S);
  pedGroup.add(coreBezel);
  coreBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pedGroup, [0, L.chestCoreY, L.chestCoreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('demon_chest_core', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.85, 1.28, 0.68);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Dorsal obsidian spine ridges (back-3/4 silhouette detail)
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const spH = (0.095 - i * 0.014) * S;
    const spGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.034 * S, spH, 5)));
    const spMesh = makeMesh(`demon_dorsal_spine_${i + 1}`, spGeo, matHorn);
    spMesh.position.set(0, L.waistY + 0.14 * S + t * (L.torsoH - 0.20 * S), -(L.torsoD * 0.5 + 0.025 * S));
    spMesh.rotation.x = -Math.PI * 0.36;
    pedGroup.add(spMesh);
    spGeo.dispose();
  }

  // ---- 4. Sculpted Pauldrons, Muscular Arms & Ritual Orb ----
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.22 * S, 0.042 * S, 0.42, 0.28, { segX: 8, segY: 6, oval: 0.65 }));
  const shoulderSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.13 * S, 5)));
  const bracerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.018 * S, 1, 2.6, 0.90));
  const clawGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.075 * S, 5)));

  const orbY = L.waistY + 0.18 * S;
  const orbZ = L.torsoD * 0.5 + 0.21 * S;
  const rOrb = 0.088 * S;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';

    const pauldron = markNamedPart(makeMesh(`demon_pauldron_${side}`, pauldronGeo, matBronze));
    pauldron.position.set(sx * (L.torsoW * 0.5 + 0.065 * S), L.shoulderY + 0.035 * S, 0);
    pauldron.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.32);
    pedGroup.add(pauldron);
    bodyMeshes.push(pauldron);

    const pSpike = makeMesh(`demon_shoulder_spike_${side}`, shoulderSpikeGeo, matHorn);
    pSpike.position.set(sx * (L.torsoW * 0.5 + 0.11 * S), L.shoulderY + 0.12 * S, -0.02 * S);
    pSpike.rotation.z = -sx * 0.42;
    pedGroup.add(pSpike);

    // Sculpted arm curving from shoulder to clasped ritual orb in front of chest
    const armGeo = makeTaperedTube([
      [sx * (L.torsoW * 0.46), L.shoulderY, 0],
      [sx * (L.torsoW * 0.5 + 0.15 * S), L.shoulderY - 0.18 * S, 0.06 * S],
      [sx * (L.torsoW * 0.36), orbY - 0.02 * S, orbZ - 0.06 * S],
      [sx * (rOrb + 0.035 * S), orbY, orbZ]
    ], [0.088 * S, 0.072 * S, 0.058 * S, 0.052 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh(`demon_arm_${side}`, armGeo, matObsidian));
    pedGroup.add(armMesh);
    bodyMeshes.push(armMesh);
    armGeo.dispose();

    const bracer = makeMesh(`demon_bracer_${side}`, bracerGeo, matBronze);
    bracer.position.set(sx * (L.torsoW * 0.32), orbY - 0.015 * S, orbZ - 0.055 * S);
    bracer.rotation.set(0.3, -sx * 0.55, sx * 0.25);
    pedGroup.add(bracer);

    for (let ci = -1; ci <= 1; ci++) {
      const claw = makeMesh(`demon_claw_${side}_${ci + 2}`, clawGeo, matHorn);
      claw.position.set(sx * (rOrb + 0.012 * S), orbY + ci * 0.028 * S, orbZ + 0.028 * S);
      claw.rotation.set(0.25 * ci, 0, sx * Math.PI * 0.44);
      pedGroup.add(claw);
    }
  }
  pauldronGeo.dispose();
  shoulderSpikeGeo.dispose();
  bracerGeo.dispose();
  clawGeo.dispose();

  // Ritual Obsidian-Caged Glowing Orb held firmly between both demon hands
  const orbCradleGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.062 * S, -0.050 * S],
    [0.095 * S, -0.015 * S],
    [0.082 * S, 0.012 * S],
    [0, 0.008 * S]
  ], 10);
  const orbCradle = makeMesh('demon_orb_cradle', orbCradleGeo, matBronze);
  orbCradle.position.set(0, orbY - 0.045 * S, orbZ);
  pedGroup.add(orbCradle);
  orbCradleGeo.dispose();

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rOrb * 0.86, 1)));
  const orbMesh = markNamedPart(makeMesh('demon_ritual_orb', orbGeo, matCore, false));
  orbMesh.position.set(0, orbY + 0.01 * S, orbZ);
  pedGroup.add(orbMesh);
  orbGeo.dispose();

  // ---- 5. Neck, Gorget, Faceted Horned Demon Head & Rear Ritual Halo ----
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.125 * S, L.neckH * 0.55],
    [0.115 * S, L.neckH + 0.03 * S],
    [0, L.neckH + 0.03 * S]
  ], 10);
  const neckMesh = makeMesh('demon_neck', neckGeo, matObsidian);
  neckMesh.position.set(0, L.waistY + L.torsoH - 0.04 * S, 0);
  pedGroup.add(neckMesh);
  neckGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.165 * S, 0.032 * S, 8, 16);
  const collarMesh = markNamedPart(makeMesh('demon_gorget_collar', collarGeo, matBronze));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.waistY + L.torsoH + 0.005 * S, 0.01 * S);
  pedGroup.add(collarMesh);
  collarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * S, L.headH, 0.30 * S, 0.068 * S, 2, 2.3, 0.88)));
  const headMesh = markNamedPart(makeMesh('demon_head', headGeo, matObsidian));
  headMesh.position.set(0, L.headCenterY, 0.015 * S);
  pedGroup.add(headMesh);
  bodyMeshes.push(headMesh);
  headGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.33 * S, 0.072 * S, 0.14 * S, 0.018 * S, 1, 2.6, 1.08));
  const browMesh = makeMesh('demon_brow_ridge', browGeo, matObsidian);
  browMesh.position.set(0, L.headCenterY + 0.055 * S, 0.12 * S);
  browMesh.rotation.x = 0.22;
  pedGroup.add(browMesh);
  browGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.18 * S, 0.022 * S, 1, 2.5, 0.84));
  const jawMesh = makeMesh('demon_jaw', jawGeo, matObsidian);
  jawMesh.position.set(0, L.headCenterY - 0.11 * S, 0.08 * S);
  pedGroup.add(jawMesh);
  jawGeo.dispose();

  const eyeGeo = makeBeveledExtrude(
    [[-0.044 * S, -0.012 * S], [0.046 * S, 0.016 * S], [0.022 * S, -0.024 * S], [-0.032 * S, -0.022 * S]],
    0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  );
  const fangGeo = makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.058 * S, 5));
  const hornRingGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 6, 12);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';

    const eye = makeMesh(`demon_eye_${side}`, eyeGeo, matCore, false);
    eye.position.set(sx * 0.074 * S, L.headCenterY + 0.008 * S, 0.158 * S);
    if (sx < 0) eye.rotation.z = -0.22;
    else eye.rotation.z = 0.22;
    pedGroup.add(eye);

    const fang = makeMesh(`demon_fang_${side}`, fangGeo, matHorn);
    fang.position.set(sx * 0.056 * S, L.headCenterY - 0.075 * S, 0.168 * S);
    fang.rotation.x = -0.18;
    pedGroup.add(fang);

    // Sweeping primary demon horns
    const mainHornGeo = makeTaperedTube([
      [sx * 0.10 * S, L.headCenterY + 0.11 * S, 0.01 * S],
      [sx * 0.24 * S, L.headCenterY + 0.22 * S, -0.05 * S],
      [sx * 0.34 * S, L.headCenterY + 0.36 * S, -0.08 * S],
      [sx * 0.30 * S, L.headCenterY + 0.52 * S, -0.02 * S],
      [sx * 0.24 * S, L.headCenterY + 0.62 * S, 0.06 * S]
    ], [0.056 * S, 0.046 * S, 0.036 * S, 0.024 * S, 0.008 * S], 18, 8);
    const mainHorn = markNamedPart(makeMesh(`demon_horn_main_${side}`, mainHornGeo, matHorn));
    pedGroup.add(mainHorn);
    bodyMeshes.push(mainHorn);
    mainHornGeo.dispose();

    // Secondary temple horns
    const subHornGeo = makeTaperedTube([
      [sx * 0.13 * S, L.headCenterY + 0.03 * S, -0.01 * S],
      [sx * 0.22 * S, L.headCenterY + 0.07 * S, -0.08 * S],
      [sx * 0.26 * S, L.headCenterY + 0.15 * S, -0.11 * S]
    ], [0.032 * S, 0.022 * S, 0.007 * S], 10, 7);
    const subHorn = makeMesh(`demon_horn_sub_${side}`, subHornGeo, matHorn);
    pedGroup.add(subHorn);
    subHornGeo.dispose();
  }
  eyeGeo.dispose();
  fangGeo.dispose();

  // Asymmetric bronze horn-rings on left horn (+X)
  for (let ri = 0; ri < 2; ri++) {
    const hRing = makeMesh(`demon_horn_ring_l_${ri + 1}`, hornRingGeo, matBronze);
    hRing.position.set((0.21 + ri * 0.05) * S, L.headCenterY + (0.20 + ri * 0.06) * S, (-0.04 - ri * 0.02) * S);
    hRing.rotation.set(0.35, 0.45, -0.65);
    pedGroup.add(hRing);
  }
  hornRingGeo.dispose();

  // Rear bronze ritual halo arc with radial spikes
  const haloPts = [];
  for (let i = 0; i <= 14; i++) {
    const ang = -Math.PI * 0.32 + (i / 14) * Math.PI * 1.64;
    haloPts.push([Math.cos(ang) * L.rHalo, L.haloCenterY + Math.sin(ang) * L.rHalo, -(L.torsoD * 0.5 + 0.065 * S)]);
  }
  const haloGeo = makeTaperedTube(haloPts, 0.024 * S, 20, 8);
  const haloMesh = markNamedPart(makeMesh('demon_ritual_halo', haloGeo, matBronze));
  pedGroup.add(haloMesh);
  haloGeo.dispose();

  // Solid strut anchoring halo to upper back
  makeStrutBetween('demon_halo_mount_strut', [0, L.shoulderY + 0.02 * S, -L.torsoD * 0.35], [0, L.haloCenterY - L.rHalo * 0.55, -(L.torsoD * 0.5 + 0.065 * S)], [0.032 * S, 0.026 * S], matIron, {
    embed: 0.025 * S,
    parent: pedGroup
  });

  const haloSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.12 * S, 4)));
  for (let si = 0; si < 5; si++) {
    const ang = Math.PI * 0.14 + (si / 4) * Math.PI * 0.72;
    const hSpike = makeMesh(`demon_halo_spike_${si + 1}`, haloSpikeGeo, matObsidian);
    hSpike.position.set(Math.cos(ang) * (L.rHalo + 0.055 * S), L.haloCenterY + Math.sin(ang) * (L.rHalo + 0.055 * S), -(L.torsoD * 0.5 + 0.065 * S));
    hSpike.rotation.z = ang - Math.PI * 0.5;
    pedGroup.add(hSpike);
  }
  haloSpikeGeo.dispose();

  // ---- 6. Optional Sculpted Obsidian Demon Wings & Flanking Fire Braziers ----
  if (L.hasWingsAndBraziers) {
    const wingWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.02 * S, 0.05 * S],
      [0.34 * S, 0.42 * S],
      [0.64 * S, 0.54 * S],
      [0.72 * S, 0.24 * S],
      [0.52 * S, 0.06 * S],
      [0.44 * S, -0.14 * S],
      [0.24 * S, -0.06 * S],
      [0.14 * S, -0.22 * S],
      [0.02 * S, -0.12 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));

    const wingMountY = L.shoulderY - 0.02 * S;
    const wingMountZ = -(L.torsoD * 0.5 + 0.015 * S);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';

      const wingClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.08 * S, 0.014 * S, 1, 2.5));
      const wingClasp = makeMesh(`demon_wing_clasp_${side}`, wingClaspGeo, matBronze);
      wingClasp.position.set(sx * 0.14 * S, wingMountY, wingMountZ);
      pedGroup.add(wingClasp);
      wingClaspGeo.dispose();

      const sparGeo = makeTaperedTube([
        [sx * 0.12 * S, wingMountY, wingMountZ],
        [sx * 0.42 * S, wingMountY + 0.36 * S, wingMountZ - 0.16 * S],
        [sx * 0.72 * S, wingMountY + 0.48 * S, wingMountZ - 0.26 * S],
        [sx * 0.78 * S, wingMountY + 0.24 * S, wingMountZ - 0.24 * S]
      ], [0.038 * S, 0.032 * S, 0.026 * S, 0.012 * S], 14, 7);
      const sparMesh = markNamedPart(makeMesh(`demon_wing_spar_${side}`, sparGeo, matHorn));
      pedGroup.add(sparMesh);
      bodyMeshes.push(sparMesh);
      sparGeo.dispose();

      const webMesh = markNamedPart(makeMesh(`demon_wing_web_${side}`, wingWebGeo, matObsidian));
      webMesh.position.set(sx * 0.13 * S, wingMountY, wingMountZ - 0.02 * S);
      webMesh.rotation.y = sx > 0 ? -0.34 : Math.PI + 0.34;
      pedGroup.add(webMesh);
      bodyMeshes.push(webMesh);
    }
    wingWebGeo.dispose();

    // Twin flanking forged-iron fire braziers mounted solidly on pedestal foot extensions
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.145 * S, 0.075 * S],
      [0.172 * S, 0.135 * S],
      [0.145 * S, 0.135 * S],
      [0.118 * S, 0.068 * S],
      [0, 0.052 * S]
    ], 12));
    const coalGeo = makeFaceted(makeSmoothBlob(0.105 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 19
    }));
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
    const bowlY = L.footH + 0.28 * S;

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const bz = L.brazierZ;

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, bowlGeo, matBronze));
      bowl.position.set(bx, bowlY, bz);
      pedGroup.add(bowl);
      pedMeshes.push(bowl);

      const coals = makeMesh(`brazier_coals_${side}`, coalGeo, matCore, false);
      coals.position.set(bx, bowlY + 0.095 * S, bz);
      pedGroup.add(coals);

      const ember = makeMesh(`brazier_ember_${side}`, emberGeo, matCore, false);
      ember.position.set(bx + sx * 0.02 * S, bowlY + 0.145 * S, bz);
      ember.rotation.set(0.4, 0.7, 0.2);
      pedGroup.add(ember);

      for (let li = 0; li < 3; li++) {
        const ang = (li / 3) * Math.PI * 2 + 0.4;
        const pBot = [bx + Math.cos(ang) * 0.115 * S, L.footH - 0.015 * S, bz + Math.sin(ang) * 0.115 * S];
        const pTop = [bx + Math.cos(ang) * 0.068 * S, bowlY + 0.035 * S, bz + Math.sin(ang) * 0.068 * S];
        makeStrutBetween(`brazier_leg_${side}_${li + 1}`, pBot, pTop, [0.018 * S, 0.015 * S], matIron, {
          embed: 0.018 * S,
          parent: pedGroup
        });
      }
    }
    bowlGeo.dispose();
    coalGeo.dispose();
    emberGeo.dispose();
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('offering_slot', pedGroup, [0, L.footH + 0.145 * S, L.shaftD * 0.5 + 0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('crown_fx', pedGroup, [0, L.headCenterY + 0.56 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', pedGroup, [0, L.haloCenterY + L.rHalo + 0.11 * S, -(L.torsoD * 0.5 + 0.065 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedMeshes, {
    name: 'col_statue_pedestal',
    type: 'box',
    parentNode: pedGroup,
    layer: 'prop'
  });
  addAutoCollider(bodyMeshes, {
    name: 'col_statue_body',
    type: 'box',
    parentNode: pedGroup,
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