// Asset: forged_iron_spike | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy chiseled octagonal stone plinth + bolted forged-iron baseplate + collared square-chamfered main spike,
// reinforced corner gussets, optional triad/barricade flanking spikes, draped shackle chain, and day/night forge-rune veins.

export const meta = {
  id: 'forged_iron_spike',
  name: 'Forged Iron Spike',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_obstacle', 'dungeon_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spike', 'iron', 'forged', 'trap', 'hazard', 'blacksmith', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the central forged iron spike for status or impact VFX',
    slot_1: 'Front baseplate deck anchor for small dungeon props or warning tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'quenched_iron',
      options: ['quenched_iron', 'ember_forged', 'runic_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spikeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.65,
      max: 1.55,
      step: 0.05
    },
    spikeCluster: {
      type: 'select',
      group: 'structure',
      default: 'triad',
      options: ['single', 'triad', 'barricade']
    },
    hasChainShackle: {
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
      label: 'Quenched Dungeon Spike',
      values: { colorway: 'quenched_iron', accentColor: '', spikeHeight: 1.05, spikeCluster: 'triad', hasChainShackle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Iron Piton',
      values: { colorway: 'quenched_iron', accentColor: '', spikeHeight: 0.65, spikeCluster: 'single', hasChainShackle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Spike Barricade',
      values: { colorway: 'ember_forged', accentColor: '#FF6A1A', spikeHeight: 1.50, spikeCluster: 'barricade', hasChainShackle: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Molten Rune Spike',
      values: { colorway: 'runic_crypt', accentColor: '#00E5FF', spikeHeight: 1.15, spikeCluster: 'triad', hasChainShackle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Solo Obelisk Spike',
      values: { colorway: 'ember_forged', accentColor: '#FF9E2C', spikeHeight: 1.40, spikeCluster: 'single', hasChainShackle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_dungeon_chain',
    'blacksmith_anvil_block',
    'spiked_floor_grate',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['quenched_iron', 'ember_forged', 'runic_crypt'], 'quenched_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spikeHeight = clamp(options.spikeHeight, 0.65, 1.55, 1.05);
  const spikeCluster = pick(options.spikeCluster, ['single', 'triad', 'barricade'], 'triad');
  const hasChainShackle = options.hasChainShackle !== undefined ? Boolean(options.hasChainShackle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spikeHeight, spikeCluster, hasChainShackle, nightMode, scale: scaleVal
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
    quenched_iron: { stone: '#6F7782', iron: '#3A414A', darkIron: '#2A3038', brass: '#D4A24C', rune: '#FF9E2C' },
    ember_forged:  { stone: '#585358', iron: '#35383E', darkIron: '#23262B', brass: '#C98A42', rune: '#FF5A1F' },
    runic_crypt:   { stone: '#646E7B', iron: '#343D4B', darkIron: '#222833', brass: '#9FB0C4', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.quenched_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPlinth = 0.40 * S;
  const plinthH = 0.11 * S;
  const rPlate = 0.30 * S;
  const plateH = 0.052 * S;
  const plateTopY = plinthH + plateH;
  const rCollar = 0.145 * S;
  const collarH = 0.095 * S;
  const collarTopY = plateTopY + collarH;
  const mainSpikeH = spikeHeight * S;
  const rSpikeBase = 0.095 * S;
  const spikeStartY = plateTopY + 0.02 * S;
  const spikeTopY = spikeStartY + mainSpikeH;
  const rBolt = 0.028 * S;
  const rChainTube = 0.013 * S;
  const L = strictLayout({
    S, rPlinth, plinthH, rPlate, plateH, plateTopY,
    rCollar, collarH, collarTopY, mainSpikeH, rSpikeBase,
    spikeStartY, spikeTopY, rBolt, rChainTube
  });

  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.darkIron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_ember_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.quenched_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_ember_rune) {
      matByName.mat_ember_rune.color.set(gHex);
      setDayEmissive(matByName.mat_ember_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_ember_rune, gHex, 1.45);
    }
  });

  // 1. Octagonal chiseled stone plinth (ground contact y = 0)
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const jitter = 0.97 + rand() * 0.05;
    plinthPts.push([Math.cos(ang) * L.rPlinth * jitter, Math.sin(ang) * L.rPlinth * jitter]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    plinthPts, L.plinthH, 0.018 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  )));
  const plinthMesh = markNamedPart(makeMesh('stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 chiseled corner rubble wedges framing the plinth perimeter
  const wedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, 2.2, 0.82)));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const dist = L.rPlinth * 0.88;
    const wedge = makeMesh(`stone_wedge_${i + 1}`, wedgeGeo, matStone);
    wedge.position.set(Math.cos(ang) * dist, 0.028 * S, Math.sin(ang) * dist);
    wedge.rotation.set(0, -ang + (rand() - 0.5) * 0.14, 0);
    animGroup.add(wedge);
  }
  wedgeGeo.dispose();

  // 2. Heavy forged iron baseplate bolted onto the stone plinth
  const platePts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    platePts.push([Math.cos(ang) * L.rPlate, Math.sin(ang) * L.rPlate]);
  }
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    platePts, L.plateH, 0.012 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const plateMesh = markNamedPart(makeMesh('iron_baseplate', plateGeo, matDarkIron));
  plateMesh.position.set(0, L.plinthH + L.plateH * 0.5 - 0.004 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // 4 forged corner anchor bolts + chunky brass washers
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.032 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.48, 0], [L.rBolt * 1.42, 0.014 * S], [0, 0.014 * S]
  ], 10);

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const dist = L.rPlate * 0.72;
    const bx = Math.cos(ang) * dist;
    const bz = Math.sin(ang) * dist;

    const washer = makeMesh(`base_washer_${i + 1}`, washerGeo, matBrass);
    washer.position.set(bx, L.plateTopY - 0.004 * S, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`base_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(bx, L.plateTopY + 0.016 * S, bz);
    bolt.rotation.y = ang + rand() * 0.5;
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 3. Forged iron bolster collar gripping the central spike root + 4 perimeter rivets
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.12, 0],
    [L.rCollar * 1.06, L.collarH * 0.35],
    [L.rCollar * 0.96, L.collarH * 0.78],
    [L.rCollar * 0.84, L.collarH],
    [0, L.collarH]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('spike_bolster_collar', collarGeo, matDarkIron));
  collarMesh.position.set(0, L.plateTopY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const rDist = L.rCollar * 0.98;
    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * rDist, L.plateTopY + L.collarH * 0.50, Math.sin(ang) * rDist);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4 forged iron gusset fins bracing the collar to the baseplate
  const gussetPts = [
    [-0.012 * S, 0],
    [0.095 * S, 0],
    [0.075 * S, 0.026 * S],
    [0.014 * S, L.collarH * 1.25],
    [-0.012 * S, L.collarH * 1.25]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const g = makeMesh(`spike_gusset_${i + 1}`, gussetGeo, matIron);
    g.position.set(Math.cos(ang) * (L.rCollar * 0.78), L.plateTopY - 0.004 * S, Math.sin(ang) * (L.rCollar * 0.78));
    g.rotation.y = -ang;
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // Shared chamfered-square forged iron cross-section for hero & flanking spikes
  const chamfer = 0.28;
  const spikeProfile = [
    [1.0, chamfer],
    [chamfer, 1.0],
    [-chamfer, 1.0],
    [-1.0, chamfer],
    [-1.0, -chamfer],
    [-chamfer, -1.0],
    [chamfer, -1.0],
    [1.0, -chamfer]
  ];

  // 4. Hero central forged iron spike shaft (lofted square-chamfered blacksmith taper)
  const mainSpikePath = [
    [0, 0, 0],
    [0, L.mainSpikeH * 0.16, 0],
    [0, L.mainSpikeH * 0.52, 0],
    [0, L.mainSpikeH * 0.84, 0],
    [0, L.mainSpikeH, 0]
  ];
  const mainSpikeGeo = bakeConvexEdgeHighlight(makeLoftSurface(mainSpikePath, [
    { t: 0.00, profile: spikeProfile, scale: L.rSpikeBase * 1.04 },
    { t: 0.16, profile: spikeProfile, scale: L.rSpikeBase * 0.92 },
    { t: 0.52, profile: spikeProfile, scale: L.rSpikeBase * 0.62 },
    { t: 0.84, profile: spikeProfile, scale: L.rSpikeBase * 0.26 },
    { t: 1.00, profile: spikeProfile, scale: L.rSpikeBase * 0.03 }
  ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
  const mainSpikeMesh = markNamedPart(makeMesh('main_forged_spike', mainSpikeGeo, matIron));
  mainSpikeMesh.position.set(0, L.spikeStartY, 0);
  animGroup.add(mainSpikeMesh);
  mainSpikeGeo.dispose();

  // Forged reinforcement ring halfway up the main spike shaft
  const midRingY = L.spikeStartY + L.mainSpikeH * 0.34;
  const midRingR = L.rSpikeBase * 0.84;
  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [midRingR, 0], [midRingR * 1.08, 0.022 * S], [midRingR, 0.044 * S], [0, 0.044 * S]
  ], 8));
  const midRingMesh = markNamedPart(makeMesh('spike_mid_band', midRingGeo, matBrass));
  midRingMesh.position.set(0, midRingY, 0);
  midRingMesh.rotation.y = Math.PI / 8;
  animGroup.add(midRingMesh);
  midRingGeo.dispose();

  // Front & back localized forge-ember / arcane rune veins (<= 10% surface budget)
  const runeH = L.mainSpikeH * 0.42;
  const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, runeH, 0.016 * S, 0.004 * S, 1, 2.4, 0.55));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const runeVein = markNamedPart(makeMesh(`spike_rune_vein_${rTag}`, runeGeo, matRune, false));
    const runeCenterY = L.spikeStartY + L.mainSpikeH * 0.54;
    runeVein.position.set(0, runeCenterY, sz * (L.rSpikeBase * 0.56));
    runeVein.rotation.x = -sz * Math.atan2(L.rSpikeBase * 0.72, L.mainSpikeH * 0.82);
    animGroup.add(runeVein);
  }
  runeGeo.dispose();

  // Forged smithy crest decal on front face of stone plinth
  const matForgeDecal = makeCanvasDecal('mat_forge_mark_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.62, h * 0.52);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.38, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.5, h * 0.52, w - 48);
  }, { width: 128, height: 64, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('plinth_forge_mark', plinthMesh, matForgeDecal, [0.16 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Structure Variant: Flanking spikes ('triad' = 2 spikes, 'barricade' = 4 spikes)
  const flankSpecs = spikeCluster === 'barricade'
    ? [
        { tag: 'fl', x: -0.17 * S, z: 0.14 * S, rotX: 0.26, rotZ: 0.34, hRatio: 0.60 },
        { tag: 'fr', x: 0.17 * S, z: 0.14 * S, rotX: 0.26, rotZ: -0.34, hRatio: 0.58 },
        { tag: 'bl', x: -0.16 * S, z: -0.15 * S, rotX: -0.28, rotZ: 0.32, hRatio: 0.64 },
        { tag: 'br', x: 0.16 * S, z: -0.15 * S, rotX: -0.28, rotZ: -0.32, hRatio: 0.62 }
      ]
    : spikeCluster === 'triad'
      ? [
          { tag: 'l', x: -0.18 * S, z: -0.04 * S, rotX: -0.08, rotZ: 0.34, hRatio: 0.62 },
          { tag: 'r', x: 0.18 * S, z: 0.05 * S, rotX: 0.10, rotZ: -0.32, hRatio: 0.56 }
        ]
      : [];

  if (flankSpecs.length > 0) {
    const flankCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.056 * S, 0.042 * S], [0, 0.042 * S]
    ], 10));

    for (const fs of flankSpecs) {
      const fH = L.mainSpikeH * fs.hRatio;
      const fR = L.rSpikeBase * 0.58;
      const fGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0], [0, fH * 0.22, 0], [0, fH * 0.62, 0], [0, fH, 0]],
        [
          { t: 0.00, profile: spikeProfile, scale: fR },
          { t: 0.22, profile: spikeProfile, scale: fR * 0.85 },
          { t: 0.62, profile: spikeProfile, scale: fR * 0.48 },
          { t: 1.00, profile: spikeProfile, scale: fR * 0.03 }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
      ));
      const fSpike = markNamedPart(makeMesh(`flank_spike_${fs.tag}`, fGeo, matIron));
      fSpike.position.set(fs.x, L.plateTopY - 0.016 * S, fs.z);
      fSpike.rotation.set(fs.rotX, 0, fs.rotZ);
      animGroup.add(fSpike);
      fGeo.dispose();

      const fCollar = makeMesh(`flank_collar_${fs.tag}`, flankCollarGeo, matDarkIron);
      fCollar.position.set(fs.x, L.plateTopY - 0.012 * S, fs.z);
      fCollar.rotation.set(fs.rotX * 0.5, 0, fs.rotZ * 0.5);
      animGroup.add(fCollar);
    }
    flankCollarGeo.dispose();
  }

  // 6. Structure Variant: Side forged iron shackle lug + draped 3-link heavy chain (macro asymmetry)
  if (hasChainShackle) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.4));
    const lug = markNamedPart(makeMesh('shackle_mount_lug', lugGeo, matDarkIron));
    lug.position.set(L.rCollar * 0.96, L.plateTopY + L.collarH * 0.56, 0.03 * S);
    animGroup.add(lug);
    lugGeo.dispose();

    const shackleRingGeo = new THREE.TorusGeometry(0.042 * S, L.rChainTube, 8, 14);
    const shackleRing = markNamedPart(makeMesh('shackle_ring', shackleRingGeo, matBrass));
    shackleRing.position.set(L.rCollar * 1.18, L.plateTopY + L.collarH * 0.42, 0.05 * S);
    shackleRing.rotation.set(0.35, 0.45, 0.55);
    animGroup.add(shackleRing);

    const linkGeo = new THREE.TorusGeometry(0.036 * S, L.rChainTube * 0.92, 8, 12);
    const chainPos = [
      [L.rCollar * 1.48, L.plateTopY + 0.012 * S, 0.10 * S, 1.15, 0.25, 0.42],
      [L.rCollar * 1.72, L.plinthH + 0.026 * S, 0.16 * S, 0.45, 0.85, 0.22],
      [L.rCollar * 2.02, L.plinthH + 0.016 * S, 0.21 * S, 1.52, 0.12, -0.35]
    ];
    for (let i = 0; i < chainPos.length; i++) {
      const [cx, cy, cz, rx, ry, rz] = chainPos[i];
      const link = makeMesh(`shackle_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.set(cx, cy, cz);
      link.rotation.set(rx, ry, rz);
      link.scale.set(1.22, 0.86, 1.0);
      animGroup.add(link);
    }
    shackleRingGeo.dispose();
    linkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.spikeTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.plateTopY, L.rPlate * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_forged_iron_spike',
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