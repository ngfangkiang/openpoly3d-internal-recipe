// Asset: crystal_skull_curio | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Faceted quartz crystal skull curio on an octagonal mahogany & brass plinth with glowing inner core, optional gimbaled astrolabe halo, and hanging catalog tag.

export const meta = {
  id: 'crystal_skull_curio',
  name: 'Crystal Skull Curio',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'inspectable_relic', 'customizable_colorway'],
  sceneTags: ['curio', 'crystal', 'skull', 'relic', 'mystery', 'detective', 'occult', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for hand inspection, inventory grab, or display shelf mounting'
  },
  parameters: {
    crystalType: {
      type: 'select',
      group: 'style',
      default: 'clear_quartz',
      options: ['clear_quartz', 'amethyst_relic', 'obsidian_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.09,
      min: 0.06,
      max: 0.14,
      step: 0.02
    },
    hasAstrolabeHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxCatalogTag: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Quartz Astrolabe Curio',
      values: { crystalType: 'clear_quartz', accentColor: '', plinthHeight: 0.09, hasAstrolabeHalo: true, hasWaxCatalogTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Jade Relic',
      values: { crystalType: 'obsidian_jade', accentColor: '', plinthHeight: 0.06, hasAstrolabeHalo: false, hasWaxCatalogTag: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Amethyst Curio',
      values: { crystalType: 'amethyst_relic', accentColor: '', plinthHeight: 0.14, hasAstrolabeHalo: true, hasWaxCatalogTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Astral Skull',
      values: { crystalType: 'amethyst_relic', accentColor: '#00E5FF', plinthHeight: 0.10, hasAstrolabeHalo: true, hasWaxCatalogTag: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cataloged Quartz Pedestal',
      values: { crystalType: 'clear_quartz', accentColor: '#FF9E2C', plinthHeight: 0.12, hasAstrolabeHalo: false, hasWaxCatalogTag: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'antique_brass_magnifier',
    'occult_tarot_deck_box',
    'detective_evidence_tray',
    'victorian_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const crystalType = pick(options.crystalType, ['clear_quartz', 'amethyst_relic', 'obsidian_jade'], 'clear_quartz');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.06, 0.14, 0.09);
  const hasAstrolabeHalo = options.hasAstrolabeHalo !== undefined ? Boolean(options.hasAstrolabeHalo) : true;
  const hasWaxCatalogTag = options.hasWaxCatalogTag !== undefined ? Boolean(options.hasWaxCatalogTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    crystalType, accentColor, plinthHeight, hasAstrolabeHalo, hasWaxCatalogTag, nightMode, scale: scaleVal
  });

  const rarityMap = { clear_quartz: 'rare', amethyst_relic: 'epic', obsidian_jade: 'legendary' };
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: rarityMap[crystalType] || 'epic'
  });

  const PALETTES = {
    clear_quartz: {
      wood: '#6E4726', velvet: '#7A1F2E', brass: '#D4A24C', bronze: '#5A4332',
      crystal: '#D6F2FF', core: '#00E5FF', wax: '#B8293D', parchment: '#EFE3C8'
    },
    amethyst_relic: {
      wood: '#4A312C', velvet: '#3A2254', brass: '#E0B45A', bronze: '#4A3D4D',
      crystal: '#D8B4FF', core: '#C04DFF', wax: '#9E2648', parchment: '#EADCC2'
    },
    obsidian_jade: {
      wood: '#3A322D', velvet: '#1F4B3B', brass: '#C89B46', bronze: '#383F47',
      crystal: '#7FE6C6', core: '#32E89B', wax: '#A83232', parchment: '#E6DBC4'
    }
  };
  const pal = PALETTES[crystalType] || PALETTES.clear_quartz;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthH = plinthHeight * S;
  const rPlinthBase = 0.132 * S;
  const rPlinthTop = 0.106 * S;
  const cushionH = 0.024 * S;
  const skullBaseY = plinthH + cushionH * 0.65;
  const craniumCenterY = skullBaseY + 0.128 * S;
  const rCraniumMax = 0.124 * S;
  const rHaloInner = rCraniumMax + 0.036 * S;
  const rHaloOuter = rHaloInner + 0.011 * S;
  const rMeridian = rHaloOuter + 0.018 * S;

  const L = strictLayout({
    S, plinthH, rPlinthBase, rPlinthTop, cushionH,
    skullBaseY, craniumCenterY, rCraniumMax,
    rHaloInner, rHaloOuter, rMeridian,
    hasAstrolabeHalo, hasWaxCatalogTag
  });

  const matWood = makeMat('mat_curio_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_curio_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_curio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matBronze = makeMat('mat_curio_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCrystal = makeMat('mat_curio_crystal', 'glass_clear', {
    color: pal.crystal, roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matCore = makeMat('mat_curio_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWax = makeMat('mat_curio_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matParchment = makeMat('mat_curio_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.crystalType] || PALETTES.clear_quartz;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_curio_wood) matByName.mat_curio_wood.color.set(p.wood);
    if (matByName.mat_curio_velvet) matByName.mat_curio_velvet.color.set(p.velvet);
    if (matByName.mat_curio_brass) matByName.mat_curio_brass.color.set(p.brass);
    if (matByName.mat_curio_bronze) matByName.mat_curio_bronze.color.set(p.bronze);
    if (matByName.mat_curio_crystal) matByName.mat_curio_crystal.color.set(p.crystal);
    if (matByName.mat_curio_wax) matByName.mat_curio_wax.color.set(p.wax);
    if (matByName.mat_curio_parchment) matByName.mat_curio_parchment.color.set(p.parchment);
    if (matByName.mat_curio_core) {
      matByName.mat_curio_core.color.set(cHex);
      setDayEmissive(matByName.mat_curio_core, cHex, 0.28);
      setNightEmissive(matByName.mat_curio_core, cHex, 1.45);
    }
  });

  // 1. Octagonal Mahogany & Brass Curio Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBase * 0.96, 0],
    [L.rPlinthBase, L.plinthH * 0.14],
    [L.rPlinthBase * 0.94, L.plinthH * 0.30],
    [L.rPlinthTop * 1.06, L.plinthH * 0.42],
    [L.rPlinthTop * 0.98, L.plinthH * 0.78],
    [L.rPlinthTop * 1.04, L.plinthH * 0.90],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('plinth_wood_base', plinthGeo, matWood));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlinthTop * 0.94, L.plinthH * 0.80],
    [L.rPlinthTop * 1.09, L.plinthH * 0.83],
    [L.rPlinthTop * 1.09, L.plinthH * 0.95],
    [L.rPlinthTop * 0.94, L.plinthH * 0.98]
  ], 8));
  const collarMesh = markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matBrass));
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const cushionGeo = makeLatheProfile([
    [0, L.plinthH - 0.004 * S],
    [L.rPlinthTop * 0.82, L.plinthH - 0.004 * S],
    [L.rPlinthTop * 0.85, L.plinthH + L.cushionH * 0.55],
    [L.rPlinthTop * 0.68, L.plinthH + L.cushionH],
    [0, L.plinthH + L.cushionH * 0.88]
  ], 16);
  const cushionMesh = markNamedPart(makeMesh('plinth_velvet_pad', cushionGeo, matVelvet));
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBronze);
    foot.position.set(Math.cos(ang) * L.rPlinthBase * 0.84, 0.011 * S, Math.sin(ang) * L.rPlinthBase * 0.84);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Brass Museum Nameplate + Engraved Decal
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.016 * S], [0.044 * S, 0.016 * S], [0.038 * S, -0.016 * S], [-0.038 * S, -0.016 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const plaqueFrame = markNamedPart(makeMesh('plinth_nameplate_frame', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.plinthH * 0.48, L.rPlinthTop * 0.98);
  plaqueFrame.rotation.x = -0.14;
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_curio_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CURIO XIII', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42, transparent: false });

  mountSurfaceDecal('plinth_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.072 * S, 0.025 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Serial Medallion + Twin Brass Rivets
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.024 * S, -0.006 * S], [0.024 * S, 0.006 * S], [0.016 * S, 0.010 * S], [0, 0.010 * S]
  ], 10));
  const rearMedallion = markNamedPart(makeMesh('plinth_rear_medallion', medallionGeo, matBrass));
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, L.plinthH * 0.50, -L.rPlinthTop * 0.99);
  animGroup.add(rearMedallion);
  medallionGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [rTag, rx] of [['l', 0.036 * S], ['r', -0.036 * S]]) {
    const rv = makeMesh(`plinth_rear_rivet_${rTag}`, rivetGeo, matBrass);
    rv.position.set(rx, L.plinthH * 0.50, -L.rPlinthTop * 0.98);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Sculpted Faceted Crystal Skull (Implicit Boolean Sculpt -> Faceted Quartz)
  const skullImplicit = makeImplicitBlob([
    // Cranium dome
    { op: 'add', pos: [0, 0.020 * S, -0.014 * S], rx: 0.098 * S, ry: 0.104 * S, rz: 0.114 * S },
    // Forehead / brow ridge
    { op: 'add', pos: [0, 0.034 * S, 0.068 * S], rx: 0.074 * S, ry: 0.036 * S, rz: 0.044 * S },
    // Zygomatic cheekbones
    { op: 'add', pos: [0.056 * S, -0.020 * S, 0.054 * S], r: 0.038 * S },
    { op: 'add', pos: [-0.056 * S, -0.020 * S, 0.054 * S], r: 0.038 * S },
    // Upper maxilla / nasal bridge
    { op: 'add', pos: [0, -0.046 * S, 0.074 * S], rx: 0.052 * S, ry: 0.036 * S, rz: 0.046 * S },
    // Occipital lower back skull
    { op: 'add', pos: [0, -0.032 * S, -0.064 * S], rx: 0.072 * S, ry: 0.052 * S, rz: 0.056 * S },
    // Subtracted eye sockets
    { op: 'sub', pos: [0.038 * S, 0.002 * S, 0.094 * S], r: 0.033 * S },
    { op: 'sub', pos: [-0.038 * S, 0.002 * S, 0.094 * S], r: 0.033 * S },
    // Subtracted nasal cavity
    { op: 'sub', pos: [0, -0.026 * S, 0.108 * S], rx: 0.015 * S, ry: 0.022 * S, rz: 0.022 * S },
    // Subtle temple indents
    { op: 'sub', pos: [0.096 * S, 0.012 * S, 0.032 * S], r: 0.028 * S },
    { op: 'sub', pos: [-0.096 * S, 0.012 * S, 0.032 * S], r: 0.028 * S }
  ], { resolution: 22, blend: 0.022 * S, seed: 13 });

  const skullGeo = bakeConvexEdgeHighlight(makeFaceted(skullImplicit, true), 0.18);
  const skullMesh = markNamedPart(makeMesh('skull_cranium_crystal', skullGeo, matCrystal, false));
  skullMesh.position.set(0, L.craniumCenterY, 0);
  animGroup.add(skullMesh);
  skullGeo.dispose();

  // Faceted Lower Mandible / Chin Block seated into cushion
  const jawGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.094 * S, 0.044 * S, 0.102 * S, 0.014 * S, 1, 2.4, 0.88), true), 0.16);
  const jawMesh = markNamedPart(makeMesh('skull_jaw_crystal', jawGeo, matCrystal, false));
  jawMesh.position.set(0, L.skullBaseY + 0.026 * S, 0.044 * S);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  // Chunky Stylized Crystal Teeth along front maxilla/mandible seam
  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.015 * S, 0.022 * S, 0.016 * S, 0.003 * S, 1, 2.2), true), 0.14);
  for (let ti = 0; ti < 4; ti++) {
    const frac = (ti - 1.5) / 1.5;
    const ang = frac * 0.42;
    const tooth = makeMesh(`skull_tooth_${ti + 1}`, toothGeo, matCrystal, false);
    tooth.position.set(Math.sin(ang) * 0.056 * S, L.skullBaseY + 0.052 * S, 0.046 * S + Math.cos(ang) * 0.054 * S);
    tooth.rotation.y = ang;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Recessed Opaque Glowing Eye Socket Embers (Zero Z-sort flicker inside translucent sockets)
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0), true), 0.16);
  for (const [eTag, ex] of [['l', 0.036 * S], ['r', -0.036 * S]]) {
    const ember = markNamedPart(makeMesh(`skull_eye_ember_${eTag}`, emberGeo, matCore, false));
    ember.position.set(ex, L.craniumCenterY + 0.001 * S, 0.072 * S);
    ember.rotation.set(0.25, 0.45 * (eTag === 'l' ? 1 : -1), 0.15);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // Top-Down & Back-3/4 Polish: Brass Sagittal Filigree Band + Occipital Gem
  const crownPts = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    const theta = -0.32 * Math.PI + t * 0.92 * Math.PI;
    crownPts.push([
      0,
      L.craniumCenterY + 0.020 * S + Math.cos(theta) * 0.106 * S,
      -0.014 * S - Math.sin(theta) * 0.116 * S
    ]);
  }
  const crownBandGeo = makeTaperedTube(crownPts, [0.005 * S, 0.008 * S, 0.005 * S], 14, 6, { profile: 'strap', aspect: 0.45 });
  const crownBand = markNamedPart(makeMesh('skull_crown_band', crownBandGeo, matBrass));
  animGroup.add(crownBand);
  crownBandGeo.dispose();

  const occiputGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0), true), 0.18);
  const occiputGem = makeMesh('skull_occiput_gem', occiputGemGeo, matCore, false);
  occiputGem.position.set(0, L.craniumCenterY + 0.014 * S, -0.130 * S);
  animGroup.add(occiputGem);
  occiputGemGeo.dispose();

  // 3. Levitating Inner Energy Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.craniumCenterY + 0.016 * S, -0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
  }));

  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.046 * S], [0.028 * S, -0.012 * S], [0.032 * S, 0.014 * S], [0, 0.052 * S]
  ], 6), true), 0.20);
  const corePrism = markNamedPart(makeMesh('core_crystal_prism', prismGeo, matCore, false));
  corePrism.userData.allowFloat = true;
  corePivot.add(corePrism);
  prismGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0), true), 0.16);
  for (const [si, sx, sy, sz] of [[1, 0.026 * S, 0.018 * S, 0.016 * S], [2, -0.024 * S, -0.016 * S, -0.018 * S]]) {
    const sh = makeMesh(`core_shard_${si}`, shardGeo, matCore, false);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(0.5 * si, 0.9 * si, 0.3 * si);
    sh.userData.allowFloat = true;
    corePivot.add(sh);
  }
  shardGeo.dispose();

  // 4. Optional Astrolabe Halo & Brass Claw Cradle (`hasAstrolabeHalo`)
  if (hasAstrolabeHalo) {
    // 4 Brass Claw Prongs rising from plinth collar to cradle the crystal skull
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const c = Math.cos(ang), sn = Math.sin(ang);
      const clawPts = [
        [c * L.rPlinthTop * 0.92, L.plinthH * 0.88, sn * L.rPlinthTop * 0.92],
        [c * 0.112 * S, L.skullBaseY + 0.032 * S, sn * 0.112 * S],
        [c * 0.104 * S, L.skullBaseY + 0.072 * S, sn * 0.104 * S],
        [c * 0.092 * S, L.skullBaseY + 0.088 * S, sn * 0.092 * S]
      ];
      const clawGeo = makeTaperedTube(clawPts, [0.008 * S, 0.0065 * S, 0.004 * S], 10, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`skull_cradle_claw_${i + 1}`, clawGeo, matBrass));
      clawGeo.dispose();
    }

    // Stationary Outer Meridian Arch anchored solidly into plinth sides
    const archPts = [];
    for (let k = 0; k <= 16; k++) {
      const a = -Math.PI * 0.62 + (k / 16) * (Math.PI * 1.24);
      archPts.push([
        Math.sin(a) * L.rMeridian,
        L.craniumCenterY + Math.cos(a) * L.rMeridian,
        0
      ]);
    }
    const archGeo = makeTaperedTube(archPts, 0.0065 * S, 20, 8, { profile: 'strap', aspect: 0.55 });
    const meridianArch = markNamedPart(makeMesh('halo_meridian_arch', archGeo, matBronze));
    animGroup.add(meridianArch);
    archGeo.dispose();

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const aEnd = sx * Math.PI * 0.62;
      makeStrutBetween(
        `halo_arch_bracket_${sTag}`,
        [sx * L.rPlinthTop * 0.94, L.plinthH * 0.68, 0],
        [Math.sin(aEnd) * L.rMeridian, L.craniumCenterY + Math.cos(aEnd) * L.rMeridian, 0],
        [0.009 * S, 0.007 * S],
        matBrass,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    // Crown Finial Spire atop Meridian Arch
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0.006 * S], [0.009 * S, 0.022 * S], [0.012 * S, 0.032 * S], [0, 0.052 * S]
    ], 10));
    const crownFinial = markNamedPart(makeMesh('halo_crown_finial', finialGeo, matBrass));
    crownFinial.position.set(0, L.craniumCenterY + L.rMeridian - 0.004 * S, 0);
    animGroup.add(crownFinial);
    finialGeo.dispose();

    // Rotating Tilted Astrolabe Ring (`ring_1_pivot` strictly zeroed; tilt sunk into offset group)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.craniumCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));
    const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.22] });

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry((L.rHaloInner + L.rHaloOuter) * 0.5, (L.rHaloOuter - L.rHaloInner) * 0.5, 8, 28));
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = markNamedPart(makeMesh('halo_astrolabe_ring', ringGeo, matBrass));
    ringMesh.userData.allowFloat = true;
    ring1Tilt.add(ringMesh);
    ringGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0), true), 0.16);
    for (let ni = 0; ni < 4; ni++) {
      const a = ni * Math.PI * 0.5;
      const rMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
      const node = makeMesh(`halo_cardinal_node_${ni + 1}`, nodeGeo, ni % 2 === 0 ? matCore : matBrass, false);
      node.position.set(Math.cos(a) * rMid, 0, Math.sin(a) * rMid);
      node.userData.allowFloat = true;
      ring1Tilt.add(node);
    }
    nodeGeo.dispose();
  }

  // 5. Optional Asymmetric Hanging Museum Wax-Sealed Catalog Tag (`hasWaxCatalogTag`)
  if (hasWaxCatalogTag) {
    const tagAng = 0.28 * Math.PI;
    const anchorX = Math.cos(tagAng) * (L.rPlinthTop * 1.04);
    const anchorZ = Math.sin(tagAng) * (L.rPlinthTop * 1.04);
    const tagX = Math.cos(tagAng) * (L.rPlinthBase + 0.022 * S);
    const tagZ = Math.sin(tagAng) * (L.rPlinthBase + 0.022 * S);
    const tagY = Math.max(0.026 * S, L.plinthH * 0.42);

    const cordGeo = makeTaperedTube([
      [anchorX, L.plinthH * 0.88, anchorZ],
      [(anchorX + tagX) * 0.5, L.plinthH * 0.72, (anchorZ + tagZ) * 0.5],
      [tagX, tagY + 0.018 * S, tagZ]
    ], 0.0028 * S, 8, 6);
    animGroup.add(makeMesh('catalog_tag_cord', cordGeo, matBrass));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(0.036 * S, 0.048 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const tagMesh = markNamedPart(makeMesh('catalog_parchment_tag', tagGeo, matParchment));
    tagMesh.position.set(tagX, tagY, tagZ);
    tagMesh.rotation.set(0.08 + (rand() - 0.5) * 0.05, Math.atan2(tagX, tagZ), -0.10);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.012 * S, 0.003 * S], [0.008 * S, 0.005 * S], [0, 0.005 * S]
    ], 10);
    const waxSeal = markNamedPart(makeMesh('catalog_wax_seal', waxGeo, matWax));
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, -0.010 * S, 0.0045 * S);
    tagMesh.add(waxSeal);
    waxGeo.dispose();
  }

  // 6. Standard Pickup Socket & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.craniumCenterY - 0.02 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_crystal_skull_curio',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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