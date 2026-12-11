// Asset: blacksmith_anvil_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted London-pattern blacksmith anvil mounted on a banded timber/stone block with forging tools and glowing billet.
// Rig: static_diorama | Align: bottom-only | Sockets: top_stack, slot_1, slot_2

export const meta = {
  id: 'blacksmith_anvil_block',
  name: 'Blacksmith Anvil Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'tool_rack', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'anvil', 'forge', 'crafting', 'medieval', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hardened anvil face center for placing ingots, blades, or crafting workpieces',
    slot_1: 'Left side iron tool loop for hanging blacksmith tongs or hammers',
    slot_2: 'Right side iron tool loop for hanging cross-peen hammers or workshop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_oak',
      options: ['forged_oak', 'dwarven_basalt', 'runic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.82,
      step: 0.02
    },
    hasForgeTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHotBillet: {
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
      label: 'Forged Oak Anvil',
      values: { colorway: 'forged_oak', accentColor: '', blockHeight: 0.68, hasForgeTools: true, hasHotBillet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'forged_oak', accentColor: '', blockHeight: 0.56, hasForgeTools: false, hasHotBillet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Block',
      values: { colorway: 'dwarven_basalt', accentColor: '', blockHeight: 0.80, hasForgeTools: true, hasHotBillet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Forge',
      values: { colorway: 'runic_obsidian', accentColor: '#FF6B2B', blockHeight: 0.70, hasForgeTools: true, hasHotBillet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cold Basalt Station',
      values: { colorway: 'dwarven_basalt', accentColor: '#00E5FF', blockHeight: 0.62, hasForgeTools: true, hasHotBillet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_forge_hearth',
    'forging_hammer_tongs',
    'quench_water_barrel',
    'iron_ingot_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_oak', 'dwarven_basalt', 'runic_obsidian'], 'forged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.56, 0.82, 0.68);
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const hasHotBillet = options.hasHotBillet !== undefined ? Boolean(options.hasHotBillet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasForgeTools, hasHotBillet, nightMode, scale: scaleVal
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
    forged_oak:     { block: '#8A5A34', woodHandle: '#A87646', iron: '#383F49', steel: '#B4C0CC', brass: '#D4A24C', ember: '#FF7A24' },
    dwarven_basalt: { block: '#5B626E', woodHandle: '#7C5333', iron: '#2F3640', steel: '#C2CDD8', brass: '#DFAA4E', ember: '#FF9E2C' },
    runic_obsidian: { block: '#3E4250', woodHandle: '#5E3D28', iron: '#262B35', steel: '#9BA8B8', brass: '#C79652', ember: '#FF5A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_oak;
  const emberHex = resolveHex(accentColor, pal.ember);
  const blockSlot = colorway === 'forged_oak' ? 'wood_natural' : 'stone_mineral';
  const blockMicro = colorway === 'forged_oak' ? 'bark' : 'stone';

  const S = scaleVal;
  const blockH = blockHeight * S;
  const rBlockBot = 0.295 * S;
  const rBlockMid = 0.255 * S;
  const rBlockTop = 0.242 * S;
  const bedH = 0.032 * S;
  const bedW = 0.37 * S;
  const bedD = 0.30 * S;
  const anvilBaseY = blockH + bedH - 0.008 * S;
  const anvilH = 0.265 * S;
  const anvilD = 0.175 * S;
  const anvilFaceHalfW = 0.205 * S;
  const anvilTopY = anvilBaseY + anvilH + 0.014 * S;
  const rHornBase = 0.068 * S;
  const rHornTip = 0.014 * S;
  const hornLen = 0.24 * S;
  const hoopLowY = blockH * 0.24;
  const hoopHighY = blockH * 0.76;
  const billetH = 0.028 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, blockH, rBlockBot, rBlockMid, rBlockTop,
    bedH, bedW, bedD, anvilBaseY, anvilH, anvilD,
    anvilFaceHalfW, anvilTopY, rHornBase, rHornTip, hornLen,
    hoopLowY, hoopHighY, billetH, smoothness,
    hasForgeTools, hasHotBillet
  });

  const matBlock = makeMat('mat_anvil_block', blockSlot, {
    color: pal.block,
    roughness: colorway === 'forged_oak' ? 0.78 : 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: blockMicro,
    weathering: 'subtle'
  });
  const matHandle = makeMat('mat_anvil_handle', 'wood_natural', {
    color: pal.woodHandle,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_anvil_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_anvil_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matEmber = makeMat('mat_anvil_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.20,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_anvil_block) matByName.mat_anvil_block.color.set(p.block);
    if (matByName.mat_anvil_handle) matByName.mat_anvil_handle.color.set(p.woodHandle);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_anvil_ember) {
      matByName.mat_anvil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_anvil_ember, eHex, 0.65);
      setNightEmissive(matByName.mat_anvil_ember, eHex, 1.65);
    }
  });

  const blockGroup = makeGroup('anvil_block_group');
  animGroup.add(blockGroup);

  // 1. Primary Stump / Pedestal Block (Watertight Flared Lathe)
  const blockProfile = [
    [0, 0],
    [L.rBlockBot, 0],
    [L.rBlockBot * 0.99, 0.035 * S],
    [L.rBlockMid * 1.04, L.blockH * 0.16],
    [L.rBlockMid, L.blockH * 0.50],
    [L.rBlockTop * 1.01, L.blockH * 0.93],
    [L.rBlockTop * 0.96, L.blockH],
    [0, L.blockH]
  ];
  const blockSeg = colorway === 'forged_oak' ? lodSeg(14, 10) : lodSeg(10, 8);
  const blockGeo = makeLatheProfile(blockProfile, blockSeg, null, 28);
  const blockMesh = markNamedPart(makeMesh('anvil_timber_block', blockGeo, matBlock));
  blockGroup.add(blockMesh);
  blockGeo.dispose();

  // 2. Twin Iron Binding Hoops + 1.5x Rivets + Rear Cinch Bolts (Back-3/4 Polish)
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));

  for (const [hIdx, hy, hr] of [[1, L.hoopLowY, L.rBlockMid + 0.022 * S], [2, L.hoopHighY, L.rBlockTop + 0.018 * S]]) {
    const hoopH = 0.048 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -hoopH * 0.5],
      [hr - 0.012 * S, -hoopH * 0.5],
      [hr, -hoopH * 0.42],
      [hr + 0.004 * S, 0],
      [hr, hoopH * 0.42],
      [hr - 0.012 * S, hoopH * 0.5],
      [0, hoopH * 0.5]
    ], lodSeg(18, 12), null, 32));
    const hoop = markNamedPart(makeMesh(`block_iron_hoop_${hIdx}`, hoopGeo, matIron));
    hoop.position.set(0, hy, 0);
    blockGroup.add(hoop);
    hoopGeo.dispose();

    const rCount = 8;
    for (let ri = 0; ri < rCount; ri++) {
      const ang = (ri / rCount) * Math.PI * 2 + Math.PI / 8;
      const rv = makeMesh(`hoop_${hIdx}_rivet_${ri}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (hr + 0.005 * S), hy, Math.cos(ang) * (hr + 0.005 * S));
      blockGroup.add(rv);
    }

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`hoop_${hIdx}_cinch_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * 0.022 * S, hy, -(hr + 0.014 * S));
      blockGroup.add(lug);
    }
    const cinchBolt = makeMesh(`hoop_${hIdx}_cinch_bolt`, boltGeo, matBrass);
    cinchBolt.position.set(0, hy, -(hr + 0.022 * S));
    blockGroup.add(cinchBolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // 3. Four Floor Anchor L-Brackets at Stump Base
  const anchorFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.6));
  const anchorTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (let ai = 0; ai < 4; ai++) {
    const ang = (ai * Math.PI * 0.5) + Math.PI * 0.25;
    const bracketGrp = makeGroup(`floor_anchor_${ai + 1}`);
    bracketGrp.rotation.y = ang;
    const fMesh = makeMesh(`floor_anchor_foot_${ai + 1}`, anchorFootGeo, matIron);
    fMesh.position.set(0, 0.011 * S, L.rBlockBot + 0.012 * S);
    bracketGrp.add(fMesh);
    const tMesh = makeMesh(`floor_anchor_tab_${ai + 1}`, anchorTabGeo, matIron);
    tMesh.position.set(0, 0.036 * S, L.rBlockBot - 0.012 * S);
    bracketGrp.add(tMesh);
    const bMesh = makeMesh(`floor_anchor_bolt_${ai + 1}`, rivetGeo, matBrass);
    bMesh.position.set(0, 0.024 * S, L.rBlockBot + 0.032 * S);
    bracketGrp.add(bMesh);
    blockGroup.add(bracketGrp);
  }
  anchorFootGeo.dispose();
  anchorTabGeo.dispose();

  // 4. Front Guild Crest Plaque + Decal (Unobstructed +Z face between hoops)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.115 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('block_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.blockH * 0.50, L.rBlockMid + 0.008 * S);
  blockGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_smithy_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAA4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8B858';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.62);
    ctx2d.lineTo(w * 0.70, h * 0.62);
    ctx2d.lineTo(w * 0.62, h * 0.44);
    ctx2d.lineTo(w * 0.74, h * 0.34);
    ctx2d.lineTo(w * 0.28, h * 0.34);
    ctx2d.lineTo(w * 0.36, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4D8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('smithy_crest_decal', plaqueMesh, matCrestDecal, [0.14 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: blockGroup
  });

  // 5. Rear Forged Horseshoe Hanging on -Z Peg (Back-3/4 Storytelling)
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5));
  const rearPeg = makeMesh('rear_horseshoe_peg', pegGeo, matIron);
  rearPeg.position.set(0, L.blockH * 0.56, -(L.rBlockMid + 0.016 * S));
  blockGroup.add(rearPeg);
  pegGeo.dispose();

  const hsPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = -Math.PI * 0.18 + t * Math.PI * 1.36;
    hsPts.push([Math.cos(ang) * 0.062 * S, Math.sin(ang) * 0.072 * S, 0]);
  }
  const hsGeo = bakeConvexEdgeHighlight(makeTaperedTube(hsPts, 0.012 * S, 14, 6, { profile: 'rect', aspect: 0.75 }));
  const horseshoe = markNamedPart(makeMesh('rear_forged_horseshoe', hsGeo, matSteel));
  horseshoe.position.set(0, L.blockH * 0.495, -(L.rBlockMid + 0.032 * S));
  horseshoe.rotation.z = (rand() - 0.5) * 0.08;
  blockGroup.add(horseshoe);
  hsGeo.dispose();

  // 6. Iron Mounting Bedplate + Hold-Down Clamps
  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.010 * S, 2, L.smoothness));
  const bedMesh = markNamedPart(makeMesh('anvil_bedplate', bedGeo, matIron));
  bedMesh.position.set(0, L.blockH + L.bedH * 0.5 - 0.004 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // 7. Hero Sculpted London-Pattern Anvil Body (+X Horn, -X Heel, +Z Front)
  const anvilGroup = makeGroup('anvil_head_group');
  animGroup.add(anvilGroup);

  const fW = L.anvilFaceHalfW;
  const aH = L.anvilH;
  const anvilProfile2D = [
    [-fW * 0.88, 0],
    [fW * 0.86, 0],
    [fW * 0.84, aH * 0.14],
    [fW * 0.54, aH * 0.24],
    [fW * 0.46, aH * 0.54],
    [fW * 0.78, aH * 0.68],
    [fW * 0.94, aH * 0.80],
    [fW * 0.94, aH * 0.96],
    [fW * 0.62, aH],
    [-fW * 1.12, aH],
    [-fW * 1.12, aH * 0.74],
    [-fW * 0.62, aH * 0.64],
    [-fW * 0.48, aH * 0.52],
    [-fW * 0.58, aH * 0.24],
    [-fW * 0.88, aH * 0.14]
  ];
  const anvilBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilProfile2D, L.anvilD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    creaseDeg: 35
  }));
  const anvilBody = markNamedPart(makeMesh('anvil_cast_body', anvilBodyGeo, matIron));
  anvilBody.position.set(0, L.anvilBaseY, 0);
  anvilGroup.add(anvilBody);
  anvilBodyGeo.dispose();

  // Anvil Conical Forging Horn (+X) via watertight LatheProfile
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHornBase, 0],
    [L.rHornBase * 0.88, L.hornLen * 0.25],
    [L.rHornBase * 0.62, L.hornLen * 0.55],
    [L.rHornBase * 0.34, L.hornLen * 0.84],
    [L.rHornTip, L.hornLen * 0.96],
    [0, L.hornLen]
  ], lodSeg(16, 12), [0.88, 1.0, 1.0], 30));
  const anvilHorn = markNamedPart(makeMesh('anvil_forging_horn', hornGeo, matSteel));
  anvilHorn.rotation.z = -Math.PI * 0.5;
  anvilHorn.position.set(fW * 0.80, L.anvilBaseY + aH * 0.84, 0);
  anvilGroup.add(anvilHorn);
  hornGeo.dispose();

  // Stepped Cutting Table Collar bridging Horn & Face
  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.anvilD * 0.84, 0.008 * S, 2, 2.4));
  const cuttingTable = makeMesh('anvil_cutting_table', tableGeo, matIron);
  cuttingTable.position.set(fW * 0.76, L.anvilBaseY + aH * 0.86, 0);
  anvilGroup.add(cuttingTable);
  tableGeo.dispose();

  // Brushed Hardened Steel Top Face Plate (Proud step, zero Z-fighting)
  const faceW = fW * 1.70;
  const faceH = 0.022 * S;
  const faceD = L.anvilD * 0.92;
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW, faceH, faceD, 0.006 * S, 2, 2.4));
  const anvilFace = markNamedPart(makeMesh('anvil_hardened_face', faceGeo, matSteel));
  anvilFace.position.set(-fW * 0.24, L.anvilBaseY + aH + faceH * 0.5 - 0.004 * S, 0);
  anvilGroup.add(anvilFace);
  faceGeo.dispose();

  // Hardy Hole (Square) & Pritchel Hole (Round) on -X Heel (Top-Down Detail)
  const hardyRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  const hardyHole = makeMesh('anvil_hardy_hole', hardyRimGeo, matIron);
  hardyHole.position.set(-fW * 0.82, L.anvilTopY - 0.001 * S, 0);
  anvilGroup.add(hardyHole);
  hardyRimGeo.dispose();

  const pritchelGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
  const pritchelHole = makeMesh('anvil_pritchel_hole', pritchelGeo, matIron);
  pritchelHole.position.set(-fW * 0.62, L.anvilTopY - 0.001 * S, 0.026 * S);
  anvilGroup.add(pritchelHole);
  pritchelGeo.dispose();

  // 4 Forged Hold-Down Clamps Securing Anvil Feet to Bedplate
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cl = makeMesh(`anvil_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
      cl.position.set(sx * (fW * 0.68), L.anvilBaseY + 0.032 * S, sz * (L.anvilD * 0.50));
      anvilGroup.add(cl);
      const clBolt = makeMesh(`anvil_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      clBolt.position.set(sx * (fW * 0.68), L.anvilBaseY + 0.046 * S, sz * (L.anvilD * 0.56));
      anvilGroup.add(clBolt);
    }
  }
  clampGeo.dispose();

  // Front Anvil Cheek Forging Rune / Maker Stamp (Glows softly in nightMode)
  const runeStampGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const runeStamp = makeMesh('anvil_cheek_ember_seal', runeStampGeo, matEmber, false);
  runeStamp.scale.set(1.25, 0.85, 0.42);
  runeStamp.position.set(0, L.anvilBaseY + aH * 0.44, L.anvilD * 0.50 + 0.004 * S);
  anvilGroup.add(runeStamp);
  runeStampGeo.dispose();

  // 8. Optional Forging Tools (Structure Knob: hasForgeTools)
  if (L.hasForgeTools) {
    const toolsGroup = makeGroup('forge_tools_group');
    animGroup.add(toolsGroup);

    // Side Iron Tool Loops mounted cleanly outside upper hoop on -X and +X
    const loopPts = [
      [0, 0, -0.052 * S],
      [0.058 * S, 0, -0.044 * S],
      [0.068 * S, 0, 0],
      [0.058 * S, 0, 0.044 * S],
      [0, 0, 0.052 * S]
    ];
    const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.011 * S, 12, 6, { profile: 'rect', aspect: 0.65 }));

    const leftLoop = markNamedPart(makeMesh('tool_rack_loop_l', loopGeo, matIron));
    leftLoop.position.set(-(L.rBlockTop + 0.008 * S), L.hoopHighY, 0);
    leftLoop.rotation.y = Math.PI;
    toolsGroup.add(leftLoop);

    const rightLoop = markNamedPart(makeMesh('tool_rack_loop_r', loopGeo, matIron));
    rightLoop.position.set(L.rBlockTop + 0.008 * S, L.hoopHighY, 0);
    toolsGroup.add(rightLoop);
    loopGeo.dispose();

    // Right Loop (+X): Cross-Peen Blacksmith Hammer (Head resting atop loop, handle hanging clear above y=0)
    const hammerGrp = makeGroup('forging_hammer_assembly');
    hammerGrp.position.set(L.rBlockTop + 0.046 * S, L.hoopHighY + 0.022 * S, 0);
    hammerGrp.rotation.z = -0.05;
    toolsGroup.add(hammerGrp);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.135 * S, 0.009 * S, 2, 2.4));
    const hHead = markNamedPart(makeMesh('forging_hammer_head', hHeadGeo, matSteel));
    hHead.position.set(0, 0.016 * S, 0);
    hammerGrp.add(hHead);
    hHeadGeo.dispose();

    const hPeenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.020 * S], [0.022 * S, -0.020 * S], [0.008 * S, 0.028 * S], [-0.008 * S, 0.028 * S]],
      0.044 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const hPeen = makeMesh('forging_hammer_peen', hPeenGeo, matIron);
    hPeen.rotation.x = -Math.PI * 0.5;
    hPeen.position.set(0, 0.016 * S, -0.072 * S);
    hammerGrp.add(hPeen);
    hPeenGeo.dispose();

    const handleLen = Math.min(0.36 * S, L.hoopHighY - 0.09 * S);
    const hShaftGeo = makeLatheProfile([
      [0, -handleLen],
      [0.016 * S, -handleLen],
      [0.018 * S, -handleLen * 0.72],
      [0.013 * S, -handleLen * 0.25],
      [0.015 * S, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(10, 8), [0.85, 1.0, 1.18]);
    const hShaft = makeMesh('forging_hammer_handle', hShaftGeo, matHandle);
    hammerGrp.add(hShaft);
    hShaftGeo.dispose();

    const hCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.5));
    const hCollar = makeMesh('forging_hammer_collar', hCollarGeo, matBrass);
    hCollar.position.set(0, -0.016 * S, 0);
    hammerGrp.add(hCollar);
    hCollarGeo.dispose();

    // Left Loop (-X): Blacksmith Tongs (Dual Reins + Pivot Rivet + Curved Jaws)
    const tongsGrp = makeGroup('blacksmith_tongs_assembly');
    tongsGrp.position.set(-(L.rBlockTop + 0.046 * S), L.hoopHighY + 0.018 * S, 0);
    tongsGrp.rotation.z = 0.05;
    toolsGroup.add(tongsGrp);

    const tongDrop = Math.min(0.34 * S, L.hoopHighY - 0.10 * S);
    for (const [ti, sz] of [[1, -1], [2, 1]]) {
      const reinPts = [
        [0, 0.088 * S, sz * 0.018 * S],
        [0, 0.052 * S, sz * 0.030 * S],
        [0, 0.0, 0],
        [0, -tongDrop * 0.55, sz * 0.024 * S],
        [0, -tongDrop, sz * 0.034 * S]
      ];
      const reinGeo = bakeConvexEdgeHighlight(makeTaperedTube(reinPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.009 * S, 0.008 * S], 12, 6, { profile: 'round' }));
      const rein = makeMesh(`blacksmith_tongs_rein_${ti}`, reinGeo, matIron);
      tongsGrp.add(rein);
      reinGeo.dispose();
    }
    const tongsPin = makeMesh('blacksmith_tongs_rivet', rivetGeo, matBrass);
    tongsPin.position.set(-0.010 * S, 0, 0);
    tongsGrp.add(tongsPin);

    // Hardy Hot-Cut Chisel Seated in -X Anvil Hardy Hole
    const hardyStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    const hardyStem = makeMesh('hardy_chisel_stem', hardyStemGeo, matIron);
    hardyStem.position.set(-fW * 0.82, L.anvilTopY + 0.012 * S, 0);
    toolsGroup.add(hardyStem);
    hardyStemGeo.dispose();

    const hardyWedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0], [0.024 * S, 0], [0.006 * S, 0.068 * S], [-0.006 * S, 0.068 * S]],
      0.054 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const hardyWedge = markNamedPart(makeMesh('hardy_chisel_blade', hardyWedgeGeo, matSteel));
    hardyWedge.position.set(-fW * 0.82, L.anvilTopY + 0.024 * S, 0);
    toolsGroup.add(hardyWedge);
    hardyWedgeGeo.dispose();
  }

  // 9. Optional Glowing Heated Iron Billet on Anvil Face (Structure Knob: hasHotBillet)
  if (L.hasHotBillet) {
    const billetGrp = makeGroup('hot_billet_group');
    billetGrp.position.set(0.015 * S, L.anvilTopY + L.billetH * 0.5 - 0.002 * S, 0.006 * S);
    billetGrp.rotation.y = 0.24;
    animGroup.add(billetGrp);

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.billetH * 0.86, 0.038 * S, 0.006 * S, 1, 2.5));
    const billetTang = makeMesh('hot_billet_tang', tangGeo, matIron);
    billetTang.position.set(-0.072 * S, 0, 0);
    billetGrp.add(billetTang);
    tangGeo.dispose();

    const glowBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.billetH, 0.046 * S, 0.008 * S, 2, 2.3));
    const billetGlow = markNamedPart(makeMesh('hot_billet_glow_bar', glowBarGeo, matEmber, false));
    billetGlow.position.set(0.042 * S, 0, 0);
    billetGrp.add(billetGlow);
    glowBarGeo.dispose();

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const [si, sx, sz] of [[1, 0.09, 0.042], [2, 0.03, -0.048], [3, -0.02, 0.045]]) {
      const sp = makeMesh(`forge_ember_chip_${si}`, sparkGeo, matEmber, false);
      sp.position.set(sx * S, -L.billetH * 0.28, sz * S);
      sp.rotation.set(0.4 * si, 0.9 * si, 0.2 * si);
      billetGrp.add(sp);
    }
    sparkGeo.dispose();
  }

  rivetGeo.dispose();

  // 10. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.anvilTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee', 'tool']
  });
  addSocket('slot_1', animGroup, [-(L.rBlockTop + 0.046 * S), L.hoopHighY + 0.018 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [L.rBlockTop + 0.046 * S, L.hoopHighY + 0.018 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(blockGroup, {
    name: 'col_anvil_block',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(anvilGroup, {
    name: 'col_anvil_head',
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