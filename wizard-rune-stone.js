// Asset: wizard_rune_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wizard_rune_stone',
  name: 'Wizard Rune Stone',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_waypoint', 'mana_recharge', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wizard', 'rune', 'stone', 'monolith', 'arcane', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Above the rune stone apex for floating arcane sigils or status VFX',
    interior_socket: 'Center of the arcane crystal focus cavity for energy VFX emitters',
    slot_1: 'Front altar offering ledge for grimoires, potions, or relic pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cobalt',
      options: ['arcane_cobalt', 'elder_amethyst', 'solstice_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monolithHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.70,
      max: 2.80,
      step: 0.05
    },
    hasFloatingCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferingAltar: {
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
      label: 'Arcane Cobalt Monolith',
      values: { colorway: 'arcane_cobalt', accentColor: '', monolithHeight: 2.25, hasFloatingCrown: true, hasOfferingAltar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: { colorway: 'elder_amethyst', accentColor: '', monolithHeight: 1.75, hasFloatingCrown: false, hasOfferingAltar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Archmage Obelisk',
      values: { colorway: 'solstice_amber', accentColor: '', monolithHeight: 2.75, hasFloatingCrown: true, hasOfferingAltar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Spire',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', monolithHeight: 2.35, hasFloatingCrown: true, hasOfferingAltar: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Altar Runestone Shrine',
      values: { colorway: 'elder_amethyst', accentColor: '#FF3B6B', monolithHeight: 2.05, hasFloatingCrown: false, hasOfferingAltar: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcane_spell_pedestal',
    'wizard_crystal_brazier',
    'dungeon_mana_potion',
    'runic_teleport_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLoftSurface,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cobalt', 'elder_amethyst', 'solstice_amber'], 'arcane_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monolithHeight = clamp(options.monolithHeight, 1.70, 2.80, 2.25);
  const hasFloatingCrown = options.hasFloatingCrown !== undefined ? Boolean(options.hasFloatingCrown) : true;
  const hasOfferingAltar = options.hasOfferingAltar !== undefined ? Boolean(options.hasOfferingAltar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, monolithHeight, hasFloatingCrown, hasOfferingAltar, nightMode, scale: scaleVal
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
    arcane_cobalt:  { stone: '#687382', stoneDark: '#47505E', bronze: '#D4A24C', iron: '#38404B', moss: '#4C8B52', tome: '#2E4C8A', rune: '#00E5FF' },
    elder_amethyst: { stone: '#6E697A', stoneDark: '#4A4557', bronze: '#C8A56B', iron: '#3A3647', moss: '#5A7F58', tome: '#6B3478', rune: '#C75CFF' },
    solstice_amber: { stone: '#7C7468', stoneDark: '#554E45', bronze: '#E0AA46', iron: '#433B34', moss: '#5D8A46', tome: '#8C3B34', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPlinth = 0.62 * S;
  const plinthBaseH = 0.14 * S;
  const rUpper = 0.48 * S;
  const plinthUpperH = 0.12 * S;
  const plinthTopY = plinthBaseH + plinthUpperH;
  const stoneH = (monolithHeight - 0.26) * S;
  const stoneBaseW = 0.56 * S;
  const stoneBaseD = 0.36 * S;
  const monolithTopY = plinthTopY + stoneH;
  const coreY = plinthTopY + stoneH * 0.62;
  const coreZ = stoneBaseD * 0.44;
  const rCore = 0.088 * S;
  const rHalo = 0.34 * S;
  const altarW = 0.52 * S;
  const altarH = 0.095 * S;
  const altarD = 0.32 * S;
  const altarTopY = plinthTopY + 0.32 * S;
  const altarZ = stoneBaseD * 0.5 + altarD * 0.44;
  const topSocketY = hasFloatingCrown ? monolithTopY + 0.46 * S : monolithTopY + 0.18 * S;
  const slotY = hasOfferingAltar ? altarTopY + 0.01 * S : plinthTopY + 0.01 * S;
  const slotZ = hasOfferingAltar ? altarZ : rUpper * 0.68;

  const L = strictLayout({
    S, rPlinth, plinthBaseH, rUpper, plinthUpperH, plinthTopY,
    stoneH, stoneBaseW, stoneBaseD, monolithTopY,
    coreY, coreZ, rCore, rHalo,
    altarW, altarH, altarD, altarTopY, altarZ,
    topSocketY, slotY, slotZ
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const sMid = [
    [-0.50, -0.34], [-0.34, -0.50], [0.34, -0.50], [0.50, -0.34],
    [0.50,  0.34], [0.34,  0.50], [-0.34,  0.50], [-0.50,  0.34]
  ];

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_rune_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_rune_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_rune_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.0
  });
  const matTome = makeMat('mat_rune_tome', 'cloth_accent', {
    color: pal.tome,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matWax = makeMat('mat_rune_wax', 'organic_skin', {
    color: '#F5EAD4',
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_rune_glass', 'glass_clear', {
    color: '#B8ECFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCrystal = makeMat('mat_rune_crystal', 'emissive_core', {
    color: runeHex,
    roughness: 0.10,
    metalness: 0.20,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRuneInlay = makeMat('mat_rune_inlay', 'emissive_core', {
    color: runeHex,
    roughness: 0.16,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const drawFrontRuneGlyphs = (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.fillStyle = runeHex;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 8;

    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.25, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.08);
    ctx2d.lineTo(w * 0.66, h * 0.25);
    ctx2d.lineTo(w * 0.5, h * 0.42);
    ctx2d.lineTo(w * 0.34, h * 0.25);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.moveTo(w * 0.32, h * 0.56);
    ctx2d.lineTo(w * 0.5, h * 0.49);
    ctx2d.lineTo(w * 0.68, h * 0.56);
    ctx2d.moveTo(w * 0.35, h * 0.69);
    ctx2d.lineTo(w * 0.65, h * 0.69);
    ctx2d.moveTo(w * 0.32, h * 0.80);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.lineTo(w * 0.68, h * 0.80);
    ctx2d.stroke();

    for (const py of [0.14, 0.36, 0.62, 0.76]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.22, h * py, 7, 0, Math.PI * 2);
      ctx2d.arc(w * 0.78, h * py, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  };

  const drawBackInscription = (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.fillStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.10);
    ctx2d.lineTo(w * 0.5, h * 0.90);
    ctx2d.stroke();
    for (let i = 0; i < 4; i++) {
      const y = h * (0.20 + i * 0.20);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, y, w * 0.18, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, y);
      ctx2d.lineTo(w * 0.78, y);
      ctx2d.stroke();
    }
  };

  const drawPlinthCircle = (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * w * 0.35);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * w * 0.44);
      ctx2d.stroke();
    }
  };

  const matFrontDecal = makeCanvasDecal('mat_rune_front_decal', drawFrontRuneGlyphs, {
    width: 256,
    height: 512,
    roughness: 0.22,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matBackDecal = makeCanvasDecal('mat_rune_back_decal', drawBackInscription, {
    width: 256,
    height: 512,
    roughness: 0.24,
    metalness: 0.14,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matPlinthDecal = makeCanvasDecal('mat_rune_plinth_decal', drawPlinthCircle, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.14,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.05 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_stone_dark) matByName.mat_rune_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rune_bronze) matByName.mat_rune_bronze.color.set(p.bronze);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_moss) matByName.mat_rune_moss.color.set(p.moss);
    if (matByName.mat_rune_tome) matByName.mat_rune_tome.color.set(p.tome);
    if (matByName.mat_rune_crystal) {
      matByName.mat_rune_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_rune_crystal, gHex, 0.35);
      setNightEmissive(matByName.mat_rune_crystal, gHex, 1.55);
    }
    if (matByName.mat_rune_inlay) {
      matByName.mat_rune_inlay.color.set(gHex);
      setDayEmissive(matByName.mat_rune_inlay, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_inlay, gHex, 1.40);
    }
    if (matByName.mat_rune_front_decal) {
      setDayEmissive(matByName.mat_rune_front_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_rune_front_decal, gHex, 1.30);
    }
    if (matByName.mat_rune_back_decal) {
      setDayEmissive(matByName.mat_rune_back_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_rune_back_decal, gHex, 1.15);
    }
    if (matByName.mat_rune_plinth_decal) {
      setDayEmissive(matByName.mat_rune_plinth_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_rune_plinth_decal, gHex, 1.05);
    }
  });

  // ---- Primary Massing: Stepped Octagonal Plinth ----
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth), L.plinthBaseH, 0.016 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStoneDark));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rUpper), L.plinthUpperH, 0.014 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  mountSurfaceDecal('plinth_magic_circle', plinthUpper, matPlinthDecal, [L.rUpper * 1.62, L.rUpper * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.16 * S, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.68 }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.055 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const dist = L.rUpper * 0.78;
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.position.set(Math.cos(ang) * dist, L.plinthBaseH + 0.11 * S, Math.sin(ang) * dist);
    buttress.rotation.set((rand() - 0.5) * 0.04, -ang + Math.PI / 2, (rand() - 0.5) * 0.04);
    animGroup.add(buttress);

    const bClamp = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matBronze);
    bClamp.position.set(Math.cos(ang) * (dist + 0.03 * S), L.plinthBaseH + 0.16 * S, Math.sin(ang) * (dist + 0.03 * S));
    bClamp.rotation.y = -ang + Math.PI / 2;
    animGroup.add(bClamp);

    const bRivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matIron);
    bRivet.position.set(Math.cos(ang) * (dist + 0.078 * S), L.plinthBaseH + 0.16 * S, Math.sin(ang) * (dist + 0.078 * S));
    animGroup.add(bRivet);
  }
  buttressGeo.dispose();
  clampGeo.dispose();

  // ---- Primary Massing: Tapered Sculpted Wizard Monolith ----
  const monolithPath = [
    [0, L.plinthTopY - 0.04 * S, 0],
    [0, L.plinthTopY + L.stoneH * 0.22, 0.005 * S],
    [0, L.plinthTopY + L.stoneH * 0.58, 0.008 * S],
    [0, L.plinthTopY + L.stoneH * 0.84, 0],
    [0, L.monolithTopY, -0.01 * S]
  ];
  const monolithStations = [
    { t: 0.00, profile: sMid, scaleX: L.stoneBaseW * 1.06, scaleY: L.stoneBaseD * 1.06 },
    { t: 0.22, profile: sMid, scaleX: L.stoneBaseW * 0.96, scaleY: L.stoneBaseD * 0.96 },
    { t: 0.58, profile: sMid, scaleX: L.stoneBaseW * 1.04, scaleY: L.stoneBaseD * 0.94 },
    { t: 0.84, profile: sMid, scaleX: L.stoneBaseW * 0.72, scaleY: L.stoneBaseD * 0.68 },
    { t: 1.00, profile: sMid, scaleX: L.stoneBaseW * 0.22, scaleY: L.stoneBaseD * 0.22 }
  ];
  const monolithGeo = bakeConvexEdgeHighlight(makeLoftSurface(monolithPath, monolithStations, {
    tubularSeg: 14,
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: false
  }));
  const monolithMesh = markNamedPart(makeMesh('monolith_body', monolithGeo, matStone));
  animGroup.add(monolithMesh);
  monolithGeo.dispose();

  // Front & Back Rune Decals
  mountSurfaceDecal('monolith_front_runes', monolithMesh, matFrontDecal, [L.stoneBaseW * 0.66, L.stoneH * 0.44], {
    face: '+z',
    offsetUV: [0, -L.stoneH * 0.14],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('monolith_back_runes', monolithMesh, matBackDecal, [L.stoneBaseW * 0.56, L.stoneH * 0.56], {
    face: '-z',
    offsetUV: [0, -L.stoneH * 0.02],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- Secondary Massing: Recessed Arcane Focus Niche & Energy Core ----
  const nicheGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.stoneBaseW * 0.56, L.stoneH * 0.28, 0.11 * S, 0.042 * S, 0.068 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const nicheMesh = markNamedPart(makeMesh('monolith_niche', nicheGeo, matStoneDark));
  nicheMesh.position.set(0, L.coreY, L.stoneBaseD * 0.43);
  animGroup.add(nicheMesh);
  nicheGeo.dispose();

  const nicheFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.stoneBaseW * 0.30, -L.stoneH * 0.14],
      [ L.stoneBaseW * 0.30, -L.stoneH * 0.14],
      [ L.stoneBaseW * 0.32,  L.stoneH * 0.08],
      [ 0,                    L.stoneH * 0.19],
      [-L.stoneBaseW * 0.32,  L.stoneH * 0.08]
    ],
    0.032 * S, 0.008 * S,
    {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2,
      holes: [[
        [-L.stoneBaseW * 0.20, -L.stoneH * 0.09],
        [ L.stoneBaseW * 0.20, -L.stoneH * 0.09],
        [ L.stoneBaseW * 0.21,  L.stoneH * 0.05],
        [ 0,                    L.stoneH * 0.13],
        [-L.stoneBaseW * 0.21,  L.stoneH * 0.05]
      ]]
    }
  ));
  const nicheFrame = markNamedPart(makeMesh('niche_bronze_arch', nicheFrameGeo, matBronze));
  nicheFrame.position.set(0, L.coreY, L.stoneBaseD * 0.49);
  animGroup.add(nicheFrame);
  nicheFrameGeo.dispose();

  const coreCradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S], [0.072 * S, -0.02 * S], [0.056 * S, 0.018 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]
  ], 8));
  const coreCradle = makeMesh('core_cradle', coreCradleGeo, matBronze);
  coreCradle.position.set(0, L.coreY - L.stoneH * 0.11, L.coreZ + 0.045 * S);
  animGroup.add(coreCradle);
  coreCradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.055 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.rCore * 1.75],
    [L.rCore * 0.85, -L.rCore * 0.28],
    [L.rCore, 0.08 * L.rCore],
    [L.rCore * 0.62, L.rCore * 1.15],
    [0, L.rCore * 1.95]
  ], 6)));
  const coreCrystal = markNamedPart(makeMesh('core_crystal', coreCrystalGeo, matCrystal, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.011 * S, 8, 20);
  const coreRing = makeMesh('core_filigree_ring', coreRingGeo, matBronze);
  coreRing.rotation.set(Math.PI * 0.32, 0.25, 0.18);
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const coreLensGeo = new THREE.SphereGeometry(L.rCore * 1.52, 14, 10);
  const coreLens = makeMesh('core_focus_halo', coreLensGeo, matGlass, false);
  coreLens.scale.set(0.88, 1.32, 0.88);
  coreLens.userData.allowFloat = true;
  corePivot.add(coreLens);
  coreLensGeo.dispose();

  // ---- Secondary Massing: Twin Bronze Binding Collars & Side Finials ----
  const lowBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stoneBaseW * 1.07, 0.095 * S, L.stoneBaseD * 1.06, 0.014 * S, { segments: 2, smoothness: 2.5 }
  ));
  const lowBand = markNamedPart(makeMesh('monolith_band_low', lowBandGeo, matBronze));
  lowBand.position.set(0, L.plinthTopY + L.stoneH * 0.20, 0);
  animGroup.add(lowBand);
  lowBandGeo.dispose();

  const highBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stoneBaseW * 0.90, 0.085 * S, L.stoneBaseD * 0.90, 0.014 * S, { segments: 2, smoothness: 2.5 }
  ));
  const highBand = markNamedPart(makeMesh('monolith_band_high', highBandGeo, matBronze));
  highBand.position.set(0, L.plinthTopY + L.stoneH * 0.81, 0);
  animGroup.add(highBand);
  highBandGeo.dispose();

  const sideClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.16 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const claspLow = makeMesh(`band_clasp_low_${sx > 0 ? 'l' : 'r'}`, sideClaspGeo, matIron);
    claspLow.position.set(sx * (L.stoneBaseW * 0.54), L.plinthTopY + L.stoneH * 0.20, 0);
    animGroup.add(claspLow);

    const claspHigh = makeMesh(`band_clasp_high_${sx > 0 ? 'l' : 'r'}`, sideClaspGeo, matIron);
    claspHigh.position.set(sx * (L.stoneBaseW * 0.45), L.plinthTopY + L.stoneH * 0.81, 0);
    animGroup.add(claspHigh);

    const rvt = makeMesh(`band_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
    rvt.position.set(sx * (L.stoneBaseW * 0.565), L.plinthTopY + L.stoneH * 0.20, 0);
    animGroup.add(rvt);
  }
  sideClaspGeo.dispose();

  // Asymmetric Side Accents (Left: Hanging Arcane Lantern Arm; Right: Embedded Crystal Cluster)
  const leftArmY = L.plinthTopY + L.stoneH * 0.72;
  const armBasePos = [L.stoneBaseW * 0.44, leftArmY, 0];
  const armTipPos = [L.stoneBaseW * 0.78, leftArmY + 0.06 * S, 0.04 * S];
  makeStrutBetween('side_lantern_arm', armBasePos, armTipPos, [0.026 * S, 0.018 * S], matIron, { embed: 0.025 * S, parent: animGroup });
  makeStrutBetween('side_lantern_brace', [L.stoneBaseW * 0.46, leftArmY - 0.16 * S, 0], [L.stoneBaseW * 0.68, leftArmY + 0.03 * S, 0.025 * S], [0.016 * S, 0.014 * S], matBronze, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('side_lantern_chain', armTipPos, [armTipPos[0], armTipPos[1] - 0.16 * S, armTipPos[2]], 0.009 * S, matIron, { embed: 0.01 * S, parent: animGroup });

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.056 * S, 0.035 * S], [0.024 * S, 0.068 * S], [0, 0.078 * S]
  ], 6));
  const lanternY = armTipPos[1] - 0.24 * S;
  const lanternCap = markNamedPart(makeMesh('side_lantern_cap', lanternCapGeo, matBronze));
  lanternCap.position.set(armTipPos[0], lanternY + 0.055 * S, armTipPos[2]);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const lanternCore = makeMesh('side_lantern_core', lanternCoreGeo, matRuneInlay, false);
  lanternCore.position.set(armTipPos[0], lanternY, armTipPos[2]);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S], [0.028 * S, -0.032 * S], [0.062 * S, 0], [0, 0]
  ], 6));
  const lanternBase = makeMesh('side_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(armTipPos[0], lanternY - 0.045 * S, armTipPos[2]);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Right Flank Asymmetric Crystal Outcrop
  const sideShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.048 * S, 0.02 * S], [0.038 * S, 0.18 * S], [0, 0.26 * S]
  ], 5)));
  const sideShards = [
    [-L.stoneBaseW * 0.44, L.plinthTopY + L.stoneH * 0.36, 0.04 * S, 0.22, 0.15, 0.68, 1.0],
    [-L.stoneBaseW * 0.45, L.plinthTopY + L.stoneH * 0.31, -0.05 * S, -0.18, -0.22, 0.92, 0.72],
    [-L.stoneBaseW * 0.42, L.plinthTopY + L.stoneH * 0.42, -0.02 * S, 0.10, 0.40, 0.48, 0.62]
  ];
  for (let i = 0; i < sideShards.length; i++) {
    const [sx, sy, sz, rx, ry, rz, sc] = sideShards[i];
    const sh = makeMesh(`right_crystal_outcrop_${i + 1}`, sideShardGeo, matCrystal, false);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(rx, ry, rz);
    sh.scale.setScalar(sc);
    animGroup.add(sh);
  }
  sideShardGeo.dispose();

  // ---- Back-3/4 Polish: Conduit Spine, Grounding Shoe & Rear Rune Pips ----
  const backSpineZ = -L.stoneBaseD * 0.50;
  makeStrutBetween(
    'back_conduit_spine',
    [0, L.plinthTopY + L.stoneH * 0.81, backSpineZ * 0.84],
    [0, L.plinthTopY + 0.02 * S, backSpineZ * 1.12],
    [0.028 * S, 0.038 * S],
    matBronze,
    { embed: 0.025 * S, parent: animGroup }
  );
  const backShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.14 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.76 }));
  const backShoe = markNamedPart(makeMesh('back_grounding_shoe', backShoeGeo, matIron));
  backShoe.position.set(0, L.plinthTopY + 0.045 * S, backSpineZ * 1.16);
  animGroup.add(backShoe);
  backShoeGeo.dispose();

  const backPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [idx, frac] of [[1, 0.34], [2, 0.52], [3, 0.70]]) {
    const pip = makeMesh(`back_rune_pip_${idx}`, backPipGeo, matRuneInlay, false);
    pip.position.set(0, L.plinthTopY + L.stoneH * frac, backSpineZ * 0.98);
    animGroup.add(pip);
  }
  backPipGeo.dispose();

  // ---- Grounding Detail: Moss Clumps & Weathered Basalt Scatter ----
  const mossGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.05, seed: 13 });
  const mossSpots = [
    [L.rUpper * 0.62, L.plinthTopY + 0.01 * S, -L.rUpper * 0.42, 0.3],
    [-L.rUpper * 0.58, L.plinthTopY + 0.01 * S, L.rUpper * 0.46, 1.4],
    [-L.rPlinth * 0.74, L.plinthBaseH + 0.01 * S, -L.rPlinth * 0.25, 2.2]
  ];
  for (let i = 0; i < mossSpots.length; i++) {
    const [mx, my, mz, rotY] = mossSpots[i];
    const moss = makeMesh(`moss_tuft_${i + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = rotY;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.5, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 29 })));
  const rockSpots = [
    [-L.rPlinth * 0.88, 0.042 * S, L.rPlinth * 0.42, 0.6, 1.0],
    [L.rPlinth * 0.85, 0.036 * S, -L.rPlinth * 0.48, 1.9, 0.82],
    [L.rPlinth * 0.42, 0.032 * S, -L.rPlinth * 0.86, 2.7, 0.74]
  ];
  for (let i = 0; i < rockSpots.length; i++) {
    const [rx, ry, rz, rotY, sc] = rockSpots[i];
    const rock = makeMesh(`ground_rock_${i + 1}`, rockGeo, matStoneDark);
    rock.position.set(rx, ry, rz);
    rock.rotation.y = rotY;
    rock.scale.setScalar(sc);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  // ---- Structure Knob 1: Floating Arcane Crown vs. Grounded Apex Finial ----
  if (hasFloatingCrown) {
    const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [0, L.monolithTopY + 0.16 * S, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.65 }
    }));

    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.018 * S, 8, 28);
    const haloMesh = markNamedPart(makeMesh('crown_astrolabe_halo', haloGeo, matBronze));
    haloMesh.rotation.set(Math.PI * 0.44, 0, 0.16);
    haloMesh.userData.allowFloat = true;
    crownPivot.add(haloMesh);
    haloGeo.dispose();

    const innerHaloGeo = new THREE.TorusGeometry(L.rHalo * 0.66, 0.012 * S, 8, 24);
    const innerHalo = makeMesh('crown_inner_ring', innerHaloGeo, matRuneInlay, false);
    innerHalo.rotation.set(Math.PI * 0.56, 0, -0.22);
    innerHalo.userData.allowFloat = true;
    crownPivot.add(innerHalo);
    innerHaloGeo.dispose();

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.11 * S], [0.064 * S, -0.015 * S], [0.052 * S, 0.065 * S], [0, 0.21 * S]
    ], 6)));
    const apexGem = markNamedPart(makeMesh('crown_apex_crystal', apexGemGeo, matCrystal, false));
    apexGem.position.set(0, 0.06 * S, 0);
    apexGem.userData.allowFloat = true;
    crownPivot.add(apexGem);
    apexGemGeo.dispose();

    const orbitShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.10 * S], [0.044 * S, -0.02 * S], [0.040 * S, 0.06 * S], [0, 0.13 * S]
    ], 5)));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + 0.35;
      const orbDist = L.rHalo * 1.18;
      const orb = makeMesh(`crown_orbit_shard_${i + 1}`, orbitShardGeo, matStone);
      orb.position.set(Math.cos(ang) * orbDist, -0.12 * S + (i % 2) * 0.08 * S, Math.sin(ang) * orbDist);
      orb.rotation.set(0.18, -ang, 0.12 * (i - 1));
      orb.userData.allowFloat = true;
      crownPivot.add(orb);

      const stud = makeMesh(`crown_orbit_gem_${i + 1}`, rivetGeo, matRuneInlay, false);
      stud.position.set(Math.cos(ang) * (orbDist - 0.036 * S), -0.11 * S + (i % 2) * 0.08 * S, Math.sin(ang) * (orbDist - 0.036 * S));
      stud.userData.allowFloat = true;
      crownPivot.add(stud);
    }
    orbitShardGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.04 * S], [0.11 * S, -0.04 * S], [0.12 * S, 0.03 * S], [0.06 * S, 0.12 * S], [0, 0.16 * S]
    ], 6));
    const apexCap = markNamedPart(makeMesh('monolith_apex_cap', capGeo, matBronze));
    apexCap.position.set(0, L.monolithTopY - 0.01 * S, -0.01 * S);
    animGroup.add(apexCap);
    capGeo.dispose();
  }

  // ---- Structure Knob 2: Front Offering Altar, Grimoire & Candles ----
  if (hasOfferingAltar) {
    const altarSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.altarW, L.altarH, L.altarD, 0.014 * S, { segments: 2, smoothness: 2.4 }
    ));
    const altarSlab = markNamedPart(makeMesh('offering_altar', altarSlabGeo, matStone));
    altarSlab.position.set(0, L.altarTopY - L.altarH * 0.5, L.altarZ);
    animGroup.add(altarSlab);
    altarSlabGeo.dispose();

    const altarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.altarW + 0.024 * S, 0.026 * S, L.altarD + 0.024 * S, 0.008 * S, 1, 2.8
    ));
    const altarTrim = makeMesh('offering_altar_trim', altarTrimGeo, matBronze);
    altarTrim.position.set(0, L.altarTopY - L.altarH * 0.5, L.altarZ);
    animGroup.add(altarTrim);
    altarTrimGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.085 * S, L.altarTopY - L.plinthTopY - L.altarH * 0.5, 0.18 * S, 0.012 * S, { segments: 2, smoothness: 2.5, taper: 1.18 }
    ));
    for (const sx of [-1, 1]) {
      const corbel = makeMesh(`altar_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matStoneDark);
      corbel.position.set(sx * (L.altarW * 0.32), (L.plinthTopY + L.altarTopY - L.altarH * 0.5) * 0.5, L.altarZ - 0.03 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const tomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.046 * S, 0.22 * S, 0.008 * S, 1, 2.8));
    const tome = markNamedPart(makeMesh('altar_grimoire', tomeGeo, matTome));
    tome.position.set(-0.08 * S, L.altarTopY + 0.021 * S, L.altarZ + 0.01 * S);
    tome.rotation.y = 0.24;
    animGroup.add(tome);
    tomeGeo.dispose();

    const pagesGeo = makeRoundedBox(0.164 * S, 0.032 * S, 0.204 * S, 0.004 * S, 1, 3.0);
    const pages = makeMesh('altar_grimoire_pages', pagesGeo, matWax);
    pages.position.set(-0.076 * S, L.altarTopY + 0.021 * S, L.altarZ + 0.014 * S);
    pages.rotation.y = 0.24;
    animGroup.add(pages);
    pagesGeo.dispose();

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.062 * S, 0.014 * S], [0.048 * S, 0.018 * S], [0, 0.014 * S]
    ], 10));
    const flameGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.032 * S], [0, 0.048 * S]
    ], 8);
    const candles = [
      [0.14 * S, L.altarZ - 0.02 * S, 0.115 * S, 0.026 * S],
      [0.19 * S, L.altarZ + 0.055 * S, 0.072 * S, 0.022 * S]
    ];
    for (let i = 0; i < candles.length; i++) {
      const [cx, cz, ch, cr] = candles[i];
      const saucer = makeMesh(`altar_saucer_${i + 1}`, saucerGeo, matBronze);
      saucer.position.set(cx, L.altarTopY - 0.002 * S, cz);
      animGroup.add(saucer);

      const cGeo = makeLatheProfile([
        [0, 0], [cr, 0], [cr * 0.94, ch * 0.85], [cr * 0.84, ch], [0, ch]
      ], 10);
      const candle = makeMesh(`altar_candle_${i + 1}`, cGeo, matWax);
      candle.position.set(cx, L.altarTopY + 0.008 * S, cz);
      animGroup.add(candle);
      cGeo.dispose();

      const flame = makeMesh(`altar_flame_${i + 1}`, flameGeo, matRuneInlay, false);
      flame.position.set(cx, L.altarTopY + ch + 0.010 * S, cz);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.slotY, L.slotZ], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });

  addCollider({
    name: 'col_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, hasOfferingAltar ? 0.06 * S : 0],
    halfExtents: [L.rPlinth, L.plinthTopY * 0.5, L.rPlinth + (hasOfferingAltar ? 0.08 * S : 0)],
    layer: 'prop'
  });
  addCollider({
    name: 'col_monolith',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + L.stoneH * 0.5, 0],
    halfExtents: [L.stoneBaseW * 0.56, L.stoneH * 0.5, L.stoneBaseD * 0.56],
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