// Asset: arena_skull_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental stylized arena skull statue on stepped plinth with recessed offering alcove,
// optional sweeping horns, twin chained fire braziers, crossed spears, and day/night ember glow.

export const meta = {
  id: 'arena_skull_statue',
  name: 'Arena Skull Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_beacon', 'arena_landmark', 'customizable_colorway'],
  sceneTags: ['arena', 'skull', 'statue', 'monument', 'dungeon', 'gladiator', 'brazier', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of skull cranium crown for floating arena emblems or status VFX',
    slot_1: 'Left pedestal brazier bowl for fire or arcane flame VFX',
    slot_2: 'Right pedestal brazier bowl for fire or arcane flame VFX',
    interior_socket: 'Front recessed offering alcove for arena trophies or relic pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ember',
      options: ['obsidian_ember', 'weathered_limestone', 'cursed_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasHornsAndBraziers: {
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
      label: 'Obsidian Arena Champion',
      values: { colorway: 'obsidian_ember', accentColor: '', plinthHeight: 1.25, hasHornsAndBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Crypt Bust',
      values: { colorway: 'weathered_limestone', accentColor: '', plinthHeight: 0.85, hasHornsAndBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Colosseum Colossus',
      values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', plinthHeight: 1.60, hasHornsAndBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Night Shrine',
      values: { colorway: 'cursed_jade', accentColor: '#00E5FF', plinthHeight: 1.30, hasHornsAndBraziers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Limestone Arena Pillar',
      values: { colorway: 'weathered_limestone', accentColor: '#FF9E2C', plinthHeight: 1.10, hasHornsAndBraziers: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_flame_brazier',
    'gladiator_weapon_rack',
    'colosseum_iron_gate',
    'champion_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_ember', 'weathered_limestone', 'cursed_jade'], 'obsidian_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.85, 1.65, 1.25);
  const hasHornsAndBraziers = options.hasHornsAndBraziers !== undefined ? Boolean(options.hasHornsAndBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasHornsAndBraziers, nightMode, scale: scaleVal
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
    obsidian_ember:      { stone: '#4B515D', darkStone: '#2D313A', skull: '#CFC7B8', iron: '#3A414A', brass: '#D4A24C', glow: '#FF6A1A' },
    weathered_limestone: { stone: '#8E887B', darkStone: '#5B564D', skull: '#E4DEC9', iron: '#444B54', brass: '#C79B4B', glow: '#FF9E2C' },
    cursed_jade:         { stone: '#3E544E', darkStone: '#253330', skull: '#B9CFC4', iron: '#323A42', brass: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const subBaseW = 2.66 * S;
  const subBaseD = 2.24 * S;
  const subBaseH = 0.24 * S;
  const midTierW = 2.18 * S;
  const midTierD = 1.84 * S;
  const midTierH = 0.22 * S;
  const pedW = 1.64 * S;
  const pedD = 1.44 * S;
  const pedH = plinthHeight * S;
  const corniceW = 1.84 * S;
  const corniceD = 1.62 * S;
  const corniceH = 0.16 * S;
  const plinthTopY = subBaseH + midTierH + pedH + corniceH - 0.04 * S;
  const collarH = 0.22 * S;
  const skullCenterY = plinthTopY + collarH + 0.78 * S;
  const skullCrownTopY = skullCenterY + 0.68 * S;

  const L = strictLayout({
    S,
    subBaseW, subBaseD, subBaseH,
    midTierW, midTierD, midTierH,
    pedW, pedD, pedH,
    corniceW, corniceD, corniceH,
    plinthTopY, collarH, skullCenterY, skullCrownTopY,
    hasHornsAndBraziers
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkStone = makeMat('mat_arena_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.90, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matSkull = makeMat('mat_arena_skull', 'stone_mineral', {
    color: pal.skull, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matEmissive = makeMat('mat_arena_ember', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_dark_stone) matByName.mat_arena_dark_stone.color.set(p.darkStone);
    if (matByName.mat_arena_skull) matByName.mat_arena_skull.color.set(p.skull);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_ember) {
      matByName.mat_arena_ember.color.set(g);
      setDayEmissive(matByName.mat_arena_ember, g, 0.38);
      setNightEmissive(matByName.mat_arena_ember, g, 1.65);
    }
    if (matByName.mat_arena_plaque) {
      setDayEmissive(matByName.mat_arena_plaque, g, 0.15);
      setNightEmissive(matByName.mat_arena_plaque, g, 0.95);
    }
  });

  // ---- 1. Stepped Monument Plinth ----
  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const subBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subBaseW, L.subBaseH, L.subBaseD, 0.045 * S, 2, 2.45, 0.96));
  const subBase = markNamedPart(makeMesh('statue_subbase', subBaseGeo, matDarkStone));
  subBase.position.set(0, L.subBaseH * 0.5, 0);
  plinthGroup.add(subBase);
  subBaseGeo.dispose();

  const midTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midTierW, L.midTierH, L.midTierD, 0.04 * S, 2, 2.45, 0.94));
  const midTier = markNamedPart(makeMesh('statue_mid_tier', midTierGeo, matStone));
  midTier.position.set(0, L.subBaseH + L.midTierH * 0.5 - 0.012 * S, 0);
  plinthGroup.add(midTier);
  midTierGeo.dispose();

  const pedBaseY = L.subBaseH + L.midTierH - 0.024 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.90));
  const pedestal = markNamedPart(makeMesh('statue_pedestal', pedGeo, matStone));
  pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
  plinthGroup.add(pedestal);
  pedGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.036 * S, 2, 2.45, 1.06));
  const cornice = markNamedPart(makeMesh('statue_cornice', corniceGeo, matDarkStone));
  cornice.position.set(0, pedBaseY + L.pedH + L.corniceH * 0.5 - 0.016 * S, 0);
  plinthGroup.add(cornice);
  corniceGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pedH * 0.94, 0.22 * S, 0.026 * S, 1, 2.5, 0.92));
  const bandCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.014 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.pedW * 0.45);
      const pz = sz * (L.pedD * 0.45);
      const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDarkStone);
      pil.position.set(px, pedBaseY + L.pedH * 0.48, pz);
      plinthGroup.add(pil);

      const cap = makeMesh(`pedestal_pilaster_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandCapGeo, matIron);
      cap.position.set(px, pedBaseY + L.pedH * 0.86, pz);
      plinthGroup.add(cap);

      const riv = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(px + sx * 0.09 * S, pedBaseY + L.pedH * 0.86, pz + sz * 0.135 * S);
      plinthGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  bandCapGeo.dispose();

  // Front recessed offering alcove (proud of tapered front wall)
  const alcoveD = 0.22 * S;
  const alcoveGeo = makeRecessedPanel(0.76 * S, 0.56 * S, alcoveD, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '+z' });
  const alcove = markNamedPart(makeMesh('statue_offering_alcove', alcoveGeo, matDarkStone));
  alcove.position.set(0, pedBaseY + L.pedH * 0.36, L.pedD * 0.5 + 0.04 * S);
  plinthGroup.add(alcove);
  alcoveGeo.dispose();

  const offeringGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
  const offeringGem = makeMesh('statue_alcove_relic', offeringGemGeo, matEmissive, false);
  offeringGem.position.set(0, pedBaseY + L.pedH * 0.36 - 0.08 * S, L.pedD * 0.5 + 0.06 * S);
  offeringGem.rotation.set(0.18, 0.55, 0.12);
  plinthGroup.add(offeringGem);
  offeringGemGeo.dispose();

  // Front engraved arena plaque decal
  const matPlaque = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = '#EAE4D8';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA OF CHAMPIONS', w * 0.5, h * 0.48, w - 96);
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, 8);
  }, {
    width: 512, height: 192, roughness: 0.36, metalness: 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('statue_front_plaque', pedestal, matPlaque, [0.92 * S, 0.32 * S], {
    face: '+z',
    offsetUV: [0, L.pedH * 0.24],
    surfaceOffset: 0.012 * S,
    parent: plinthGroup
  });

  // Rear pedestal spine rib + iron anchor rings (Back-3/4 polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pedH * 0.82, 0.16 * S, 0.028 * S, 1, 2.5, 0.88));
  const rearRib = makeMesh('pedestal_rear_spine_rib', rearRibGeo, matDarkStone);
  rearRib.position.set(0, pedBaseY + L.pedH * 0.5, -L.pedD * 0.48 - 0.04 * S);
  plinthGroup.add(rearRib);
  rearRibGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.085 * S, 0.018 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const rRing = makeMesh(`pedestal_rear_ring_${sx > 0 ? 'l' : 'r'}`, rearRingGeo, matIron);
    rRing.position.set(sx * 0.38 * S, pedBaseY + L.pedH * 0.58, -L.pedD * 0.48 - 0.04 * S);
    plinthGroup.add(rRing);
  }
  rearRingGeo.dispose();

  // ---- 2. Sculpted Hero Arena Skull ----
  const skullGroup = makeGroup('skull_group');
  animGroup.add(skullGroup);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.64 * S, 0],
    [0.62 * S, 0.07 * S],
    [0.50 * S, 0.14 * S],
    [0.54 * S, L.collarH],
    [0, L.collarH]
  ], 18);
  const neckCollar = markNamedPart(makeMesh('skull_neck_collar', collarGeo, matIron));
  neckCollar.position.set(0, L.plinthTopY - 0.025 * S, 0);
  skullGroup.add(neckCollar);
  collarGeo.dispose();

  // Cranium with carved eye sockets & nasal cavity via implicit metaball CSG
  const craniumGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0.12 * S, -0.06 * S], rx: 0.62 * S, ry: 0.58 * S, rz: 0.66 * S, blend: 0.14 * S },
    { op: 'add', pos: [0, 0.24 * S, 0.22 * S], rx: 0.52 * S, ry: 0.22 * S, rz: 0.36 * S, blend: 0.10 * S },
    { op: 'add', pos: [-0.36 * S, -0.10 * S, 0.28 * S], rx: 0.24 * S, ry: 0.20 * S, rz: 0.26 * S, blend: 0.09 * S },
    { op: 'add', pos: [0.36 * S, -0.10 * S, 0.28 * S], rx: 0.24 * S, ry: 0.20 * S, rz: 0.26 * S, blend: 0.09 * S },
    { op: 'add', pos: [0, -0.22 * S, 0.26 * S], rx: 0.34 * S, ry: 0.24 * S, rz: 0.32 * S, blend: 0.08 * S },
    { op: 'sub', pos: [-0.24 * S, 0.05 * S, 0.54 * S], rx: 0.17 * S, ry: 0.15 * S, rz: 0.24 * S, blend: 0.04 * S },
    { op: 'sub', pos: [0.24 * S, 0.05 * S, 0.54 * S], rx: 0.17 * S, ry: 0.15 * S, rz: 0.24 * S, blend: 0.04 * S },
    { op: 'sub', pos: [0, -0.14 * S, 0.58 * S], rx: 0.085 * S, ry: 0.12 * S, rz: 0.20 * S, blend: 0.03 * S }
  ], { resolution: 26, blend: 0.10 * S, noiseAmp: 0.016 * S, noiseFreq: 3.2, creaseAO: 0.32, seed: 42 });
  const cranium = markNamedPart(makeMesh('skull_cranium', craniumGeo, matSkull));
  cranium.position.set(0, L.skullCenterY, 0);
  skullGroup.add(cranium);
  craniumGeo.dispose();

  // Prominent stylized brow ridge plates
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.18 * S, 0.032 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const brow = makeMesh(`skull_brow_${sx > 0 ? 'l' : 'r'}`, browGeo, matSkull);
    brow.position.set(sx * 0.23 * S, L.skullCenterY + 0.21 * S, 0.44 * S);
    brow.rotation.set(0.18, sx * -0.22, sx * -0.16);
    skullGroup.add(brow);
  }
  browGeo.dispose();

  // Glowing eye cores + dark iron orbital rims
  const eyeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * S, 1)));
  const eyeRimGeo = new THREE.TorusGeometry(0.145 * S, 0.024 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const eyeCore = markNamedPart(makeMesh(`skull_eye_core_${sx > 0 ? 'l' : 'r'}`, eyeCoreGeo, matEmissive, false));
    eyeCore.position.set(sx * 0.235 * S, L.skullCenterY + 0.045 * S, 0.42 * S);
    eyeCore.scale.set(1.0, 0.88, 0.72);
    skullGroup.add(eyeCore);

    const eyeRim = makeMesh(`skull_eye_rim_${sx > 0 ? 'l' : 'r'}`, eyeRimGeo, matIron);
    eyeRim.position.set(sx * 0.235 * S, L.skullCenterY + 0.045 * S, 0.45 * S);
    eyeRim.rotation.set(0.08, sx * 0.22, 0);
    skullGroup.add(eyeRim);
  }
  eyeCoreGeo.dispose();
  eyeRimGeo.dispose();

  // Upper maxilla block, oral shadow & individual sculpted teeth
  const maxillaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.22 * S, 0.42 * S, 0.045 * S, 2, 2.4, 0.88));
  const maxilla = makeMesh('skull_maxilla', maxillaGeo, matSkull);
  maxilla.position.set(0, L.skullCenterY - 0.34 * S, 0.26 * S);
  skullGroup.add(maxilla);
  maxillaGeo.dispose();

  const mouthCavGeo = makeRoundedBox(0.46 * S, 0.22 * S, 0.28 * S, 0.025 * S, 1, 2.5);
  const mouthCav = makeMesh('skull_mouth_cavity', mouthCavGeo, matDarkStone);
  mouthCav.position.set(0, L.skullCenterY - 0.50 * S, 0.24 * S);
  skullGroup.add(mouthCav);
  mouthCavGeo.dispose();

  const mandibleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.20 * S, 0.54 * S, 0.045 * S, 2, 2.45, 0.90));
  const mandible = markNamedPart(makeMesh('skull_mandible', mandibleGeo, matSkull));
  mandible.position.set(0, L.skullCenterY - 0.64 * S, 0.20 * S);
  skullGroup.add(mandible);
  mandibleGeo.dispose();

  const toothUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.135 * S, 0.072 * S, 0.018 * S, 1, 2.4, 0.72));
  const toothLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.115 * S, 0.068 * S, 0.016 * S, 1, 2.4, 1.24));
  for (let ti = 0; ti < 6; ti++) {
    const frac = (ti - 2.5) / 2.5;
    const ang = frac * 0.62;
    const tx = Math.sin(ang) * 0.27 * S;
    const tz = 0.24 * S + Math.cos(ang) * 0.24 * S;
    const isFang = ti === 0 || ti === 5;
    const upperTooth = makeMesh(`skull_tooth_up_${ti + 1}`, toothUpperGeo, matSkull);
    upperTooth.position.set(tx, L.skullCenterY - (isFang ? 0.465 : 0.45) * S, tz);
    upperTooth.scale.set(1, isFang ? 1.22 : 1.0, 1);
    upperTooth.rotation.set(0.06, ang, (rand() - 0.5) * 0.06);
    skullGroup.add(upperTooth);
  }
  for (let ti = 0; ti < 4; ti++) {
    const frac = (ti - 1.5) / 1.5;
    const ang = frac * 0.46;
    const tx = Math.sin(ang) * 0.24 * S;
    const tz = 0.22 * S + Math.cos(ang) * 0.22 * S;
    const lowerTooth = makeMesh(`skull_tooth_low_${ti + 1}`, toothLowerGeo, matSkull);
    lowerTooth.position.set(tx, L.skullCenterY - 0.56 * S, tz);
    lowerTooth.rotation.set(-0.06, ang, (rand() - 0.5) * 0.05);
    skullGroup.add(lowerTooth);
  }
  toothUpperGeo.dispose();
  toothLowerGeo.dispose();

  // Iron gladiator brow band + central crest + crown ring (Top & Back detail)
  const browBandPts = [];
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI * 0.85 + (i / 12) * Math.PI * 1.70;
    browBandPts.push([Math.sin(a) * 0.62 * S, L.skullCenterY + 0.26 * S + Math.cos(a) * 0.04 * S, Math.cos(a) * 0.61 * S - 0.04 * S]);
  }
  const browBandGeo = makeTaperedTube(browBandPts, 0.045 * S, 18, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
  const browBand = markNamedPart(makeMesh('skull_gladiator_band', browBandGeo, matIron));
  skullGroup.add(browBand);
  browBandGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.24 * S], [0.13 * S, 0.04 * S], [0.08 * S, -0.14 * S], [0, -0.20 * S], [-0.08 * S, -0.14 * S], [-0.13 * S, 0.04 * S]
  ], 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }));
  const foreheadCrest = markNamedPart(makeMesh('skull_forehead_crest', crestGeo, matBrass));
  foreheadCrest.position.set(0, L.skullCenterY + 0.34 * S, 0.56 * S);
  foreheadCrest.rotation.x = -0.24;
  skullGroup.add(foreheadCrest);
  crestGeo.dispose();

  const crestGem = makeMesh('skull_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matEmissive, false);
  crestGem.position.set(0, L.skullCenterY + 0.33 * S, 0.60 * S);
  skullGroup.add(crestGem);

  const occiputPts = [
    [0, L.skullCenterY + 0.62 * S, -0.12 * S],
    [0, L.skullCenterY + 0.42 * S, -0.58 * S],
    [0, L.skullCenterY + 0.05 * S, -0.68 * S],
    [0, L.skullCenterY - 0.38 * S, -0.50 * S]
  ];
  const occiputGeo = makeTaperedTube(occiputPts, [0.05 * S, 0.075 * S, 0.07 * S, 0.045 * S], 12, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, -1] });
  const occiputRidge = makeMesh('skull_occiput_crest', occiputGeo, matIron);
  skullGroup.add(occiputRidge);
  occiputGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(0.24 * S, 0.032 * S, 8, 18);
  const crownRing = makeMesh('skull_crown_ring', crownRingGeo, matBrass);
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.skullCrownTopY - 0.02 * S, -0.04 * S);
  skullGroup.add(crownRing);
  crownRingGeo.dispose();

  for (let ri = 0; ri < 6; ri++) {
    const ra = (ri / 6) * Math.PI * 2;
    const crownRiv = makeMesh(`skull_crown_rivet_${ri + 1}`, rivetGeo, matBrass);
    crownRiv.position.set(Math.cos(ra) * 0.24 * S, L.skullCrownTopY + 0.015 * S, -0.04 * S + Math.sin(ra) * 0.24 * S);
    skullGroup.add(crownRiv);
  }
  rivetGeo.dispose();

  // ---- 3. Structure Knob: Sweeping Horns, Twin Chained Braziers & Crossed Spears ----
  let brazierPosL = [-L.subBaseW * 0.36, L.subBaseH + 0.55 * S, L.subBaseD * 0.28];
  let brazierPosR = [L.subBaseW * 0.36, L.subBaseH + 0.55 * S, L.subBaseD * 0.28];

  if (L.hasHornsAndBraziers) {
    const hornCollarGeo = makeLatheProfile([
      [0, 0],
      [0.19 * S, 0],
      [0.18 * S, 0.06 * S],
      [0.16 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const hornPts = [
        [sx * 0.48 * S, L.skullCenterY + 0.30 * S, -0.02 * S],
        [sx * 0.82 * S, L.skullCenterY + 0.38 * S, 0.04 * S],
        [sx * 1.06 * S, L.skullCenterY + 0.62 * S, 0.18 * S],
        [sx * 1.12 * S, L.skullCenterY + 0.94 * S, 0.32 * S],
        [sx * 0.96 * S, L.skullCenterY + 1.16 * S, 0.38 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.16 * S, 0.135 * S, 0.105 * S, 0.065 * S, 0.018 * S], 18, 10, { capEnds: true });
      const horn = markNamedPart(makeMesh(`skull_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matDarkStone));
      skullGroup.add(horn);
      hornGeo.dispose();

      const hCollar = makeMesh(`skull_horn_collar_${sx > 0 ? 'l' : 'r'}`, hornCollarGeo, matBrass);
      hCollar.position.set(sx * 0.52 * S, L.skullCenterY + 0.31 * S, -0.01 * S);
      hCollar.rotation.z = sx * -Math.PI * 0.44;
      skullGroup.add(hCollar);
    }
    hornCollarGeo.dispose();

    // Hero asymmetry: battle-forged brass reinforcement band on right horn
    const hornBandGeo = new THREE.TorusGeometry(0.112 * S, 0.024 * S, 8, 14);
    const hornBand = makeMesh('skull_horn_battle_band_r', hornBandGeo, matBrass);
    hornBand.position.set(-1.04 * S, L.skullCenterY + 0.62 * S, 0.18 * S);
    hornBand.rotation.set(0.35, 0.25, 0.65);
    skullGroup.add(hornBand);
    hornBandGeo.dispose();

    // Twin flanking fire braziers clamped strictly on plinth subbase
    const brazierStandGeo = makeLatheProfile([
      [0, 0],
      [0.24 * S, 0],
      [0.21 * S, 0.10 * S],
      [0.13 * S, 0.34 * S],
      [0.29 * S, 0.52 * S],
      [0.31 * S, 0.62 * S],
      [0.24 * S, 0.62 * S],
      [0.18 * S, 0.50 * S],
      [0, 0.48 * S]
    ], 16);
    const emberMoundGeo = makeSmoothBlob(0.19 * S, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 19
    });
    const rimSpikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.11 * S, 0.05 * S, 0.01 * S, 1, 2.4, 0.55));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const brazierGrp = makeGroup(`arena_brazier_${sideTag}`);
      const stand = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, brazierStandGeo, matIron));
      brazierGrp.add(stand);

      const coals = makeMesh(`brazier_embers_${sideTag}`, emberMoundGeo, matEmissive, false);
      coals.position.set(0, 0.54 * S, 0);
      brazierGrp.add(coals);

      for (let si = 0; si < 4; si++) {
        const sa = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
        const spike = makeMesh(`brazier_spike_${sideTag}_${si + 1}`, rimSpikeGeo, matBrass);
        spike.position.set(Math.cos(sa) * 0.27 * S, 0.63 * S, Math.sin(sa) * 0.27 * S);
        brazierGrp.add(spike);
      }

      placeOnPlinth(brazierGrp, subBase, { xRatio: sx * 0.78, zRatio: 0.66, margin: 0.12 * S, embed: 0.02 * S });
      plinthGroup.add(brazierGrp);

      // Anchor chain strut bridging brazier cleanly to main pedestal
      makeStrutBetween(
        `brazier_chain_${sideTag}`,
        [brazierGrp.position.x - sx * 0.14 * S, brazierGrp.position.y + 0.44 * S, brazierGrp.position.z - 0.10 * S],
        [sx * (L.pedW * 0.44), pedBaseY + L.pedH * 0.42, L.pedD * 0.36],
        0.024 * S,
        matIron,
        { embed: 0.025 * S, radialSeg: 8, parent: plinthGroup }
      );

      if (sx > 0) {
        brazierPosL = [brazierGrp.position.x, brazierGrp.position.y + 0.64 * S, brazierGrp.position.z];
      } else {
        brazierPosR = [brazierGrp.position.x, brazierGrp.position.y + 0.64 * S, brazierGrp.position.z];
      }
    }
    brazierStandGeo.dispose();
    emberMoundGeo.dispose();
    rimSpikeGeo.dispose();

    // Crossed gladiator spears behind the skull (framing front & back silhouettes)
    const spearBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.62 * S, 0.13 * S, 0.18 * S, 0.036 * S, 0.74));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const pBot = [-sx * 0.56 * S, L.plinthTopY - 0.04 * S, -0.44 * S];
      const pTop = [sx * 0.92 * S, L.skullCrownTopY + 0.34 * S, -0.46 * S];
      makeStrutBetween(`arena_spear_shaft_${sideTag}`, pBot, pTop, 0.038 * S, matIron, {
        embed: 0.03 * S, radialSeg: 10, parent: skullGroup
      });

      const blade = markNamedPart(makeMesh(`arena_spear_blade_${sideTag}`, spearBladeGeo, matBrass));
      blade.position.set(pTop[0], pTop[1] - 0.04 * S, pTop[2]);
      blade.rotation.z = -sx * Math.atan2(pTop[0] - pBot[0], pTop[1] - pBot[1]);
      skullGroup.add(blade);
    }
    spearBladeGeo.dispose();
  }

  // ---- 4. Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.skullCrownTopY + 0.03 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, pedBaseY + L.pedH * 0.36 - 0.02 * S, L.pedD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, brazierPosL, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, brazierPosR, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(skullGroup, {
    name: 'col_statue_skull',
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